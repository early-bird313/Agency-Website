import type { Metadata } from 'next';
import './globals.css';
import { AGENCY_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${AGENCY_INFO.name} — ${AGENCY_INFO.slogan}`,
  description: AGENCY_INFO.description,
  keywords: [
    'SmartRise Studio',
    'Graphic Design',
    'Video Editing',
    'Web Development',
    'Agency Portfolio',
    'Digital Agency Bangladesh',
  ],
  authors: [{ name: AGENCY_INFO.name }],
  openGraph: {
    title: `${AGENCY_INFO.name} — ${AGENCY_INFO.slogan}`,
    description: AGENCY_INFO.description,
    type: 'website',
    images: ['/images/logo.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
