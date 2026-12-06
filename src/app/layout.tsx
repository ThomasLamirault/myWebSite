import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { MotionProvider } from '@/components/MotionProvider';
import { siteMetadata } from '@/content';
import './globals.css';

const metadataBaseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl),
  title: siteMetadata.title,
  description: siteMetadata.description,
  authors: [{ name: siteMetadata.author }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: siteMetadata.title,
    description: siteMetadata.description,
    siteName: siteMetadata.author,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    description: siteMetadata.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
