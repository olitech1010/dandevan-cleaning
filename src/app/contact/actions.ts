'use server';

import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';
import { contactFormSchema } from '@/lib/validations/contact';

export async function submitContactForm(data: z.infer<typeof contactFormSchema>) {
  try {
    // Validate the input data
    const validatedData = contactFormSchema.parse(data);

    const supabase = await createClient();

    // Insert into Supabase form_submissions
    const { error: dbError } = await supabase
      .from('form_submissions')
      .insert([
        {
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone,
          service_type: validatedData.serviceType,
          message: validatedData.message,
          status: 'new',
        }
      ]);

    if (dbError) {
      console.error('Database error saving contact form:', dbError);
      return { success: false, error: 'Failed to submit form. Please try again later.' };
    }

    // Stub the email to info@dandevancleaninggroup.co.uk
    // In a real app, you would use Resend, SendGrid, etc.
    console.log(`[EMAIL STUB] To: info@dandevancleaninggroup.co.uk`);
    console.log(`[EMAIL STUB] Subject: New Form Submission from ${validatedData.name}`);
    console.log(`[EMAIL STUB] Body: ${validatedData.message}`);

    return { success: true };
  } catch (error) {
    console.error('Contact form error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Invalid form data.' };
    }
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
