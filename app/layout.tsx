import type { Metadata } from 'next';
import { Inter, Poppins, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });

export const metadata: Metadata = {
  title: 'Perfect AutoCAD Academy | 2D AutoCAD & EDM Wire Cut Training',
  description: 'Learn industry-focused 2D AutoCAD drafting, EDM Wire Cut machine operation, and CNC Wire Cut programming through practical, hands-on training and real manufacturing projects.',
  openGraph: {
    title: 'Perfect AutoCAD Academy',
    description: 'Professional 2D AutoCAD & EDM Wire Cut Training',
    url: 'https://perfectautocadacademy.com',
    siteName: 'Perfect AutoCAD Academy',
    images: [
      {
        url: 'https://picsum.photos/seed/autocad/1200/630',
        width: 1200,
        height: 630,
        alt: 'Perfect AutoCAD Academy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-slate-50 bg-[#0F172A]" suppressHydrationWarning>
        <Navbar />
        <main className="min-h-screen flex flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
