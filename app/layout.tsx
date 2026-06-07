import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Scout — Meet people building things',
  description: 'A free builder network. Share what you\'re building. Find the people you need.',
  openGraph: {
    title: 'Scout — Meet people building things',
    description: 'A free builder network. Share what you\'re building. Find the people you need.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-white">
        <Nav />
        <main className="pt-14">
          {children}
        </main>
      </body>
    </html>
  );
}
