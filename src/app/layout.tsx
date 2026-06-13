import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'English Communication Practice',
  description: 'AI-powered platform to improve your English fluency through impromptu speech practice',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 min-h-screen">
        {children}
      </body>
    </html>
  );
}
