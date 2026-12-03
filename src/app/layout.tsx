import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    template: '%s — Aegora Assist Docs',
    default: 'Aegora Assist — Product & Engineering Documentation',
  },
  description:
    'Dokumentasi teknis lengkap PT Aegora Assist v3: AI Hotel Concierge, Deepgram Voice Agent, Prisma PostgreSQL, PDF RAG, dan Staff Operations Dashboard.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="id" className="font-sans antialiased" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen bg-fd-background text-fd-foreground">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
