import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DOGUISSIMI — Maison de Couture',
  description:
    "DOGUISSIMI, maison de couture fondée par Annabelle Sodji. L'élégance de se distinguer.",
  keywords: [
    'DOGUISSIMI',
    'maison de couture',
    'Annabelle Sodji',
    'couture sur mesure',
    'collection denim',
    'Cotonou',
  ],
  openGraph: {
    title: 'DOGUISSIMI — Maison de Couture',
    description: "L'élégance de se distinguer.",
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
