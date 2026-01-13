// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'ADM - Agenciamento e Logística | Sofala, Moçambique',
  description: 'Empresa moçambicana especializada em agenciamento naval e gestão logística. Soluções eficientes para mercadorias em trânsito.',
  keywords: 'logística Moçambique, agenciamento naval, transporte marítimo, gestão de cargas, Sofala',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}