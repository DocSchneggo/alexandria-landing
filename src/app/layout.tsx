import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Alexandria – School library catalog and loans',
  description: 'A school library catalog that keeps track of every book and every due date.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}