import type { Metadata } from 'next';

export const siteUrl = "https://dandevancleaninggroup.co.uk";

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
}

export function generateMetadata({
  title = "Dandevan Cleaning Services",
  description = "Professional and reliable cleaning services in Nottingham for residential, commercial, and Airbnb properties.",
  path = "",
}: MetadataProps = {}): Metadata {
  const url = `${siteUrl}${path}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | Dandevan Cleaning Services",
    },
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "Dandevan Cleaning Services",
      locale: "en_GB",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}
