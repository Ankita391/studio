import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/app/components/header';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/app/context/auth-context';
import { OrderProvider } from '@/app/context/order-context';
import { Footer } from '@/app/components/footer';

export const metadata: Metadata = {
  title: 'OrderFlow',
  description: 'Streamlined Order Management',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased min-h-screen flex flex-col bg-background/80')}>
        <AuthProvider>
          <OrderProvider>
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <Toaster />
          </OrderProvider>
        </AuthProvider>
      </body>
    </html>
  );

}
