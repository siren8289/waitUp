import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import '@/app/global.css';

export const metadata: Metadata = {
  title: 'Waitup Admin',
  description: 'Admin Web',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
