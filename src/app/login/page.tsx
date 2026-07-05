import { Metadata } from 'next';
import { SectionWrapper } from '@/components/shared/SectionWrapper';

export const metadata: Metadata = {
  title: 'Admin Login | Dandevan',
  robots: 'noindex, nofollow',
};

export default function LoginPage() {
  return (
    <SectionWrapper className="min-h-[70vh] flex items-center justify-center bg-slate-50">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold font-poppins mb-2">Admin Login</h1>
          <p className="text-slate-600 text-sm">Sign in to access the Dandevan CMS and view submissions.</p>
        </div>
        
        <form className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
            <input
              id="email"
              type="email"
              className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="admin@dandevancleaninggroup.co.uk"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">Password</label>
            <input
              id="password"
              type="password"
              className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <button 
            type="button" 
            className="w-full bg-primary text-white h-11 rounded-md font-medium hover:bg-primary/90 transition-colors mt-6"
          >
            Sign In
          </button>
        </form>
      </div>
    </SectionWrapper>
  );
}
