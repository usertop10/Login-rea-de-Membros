import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Acesso Doce',
  description: 'Sua área de acesso para produtos doces!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,700;0,800;0,900;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-gradient-rosa">
        <header className="py-4">
          <nav className="container mx-auto flex justify-center gap-4">
            <Button variant="link" asChild>
              <Link href="/" className="text-primary hover:underline">
                Página de Acesso
              </Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/admin" className="text-primary hover:underline">
                Ferramenta AI
              </Link>
            </Button>
          </nav>
        </header>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
