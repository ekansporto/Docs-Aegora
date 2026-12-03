import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Database,
  FileText,
  Layers,
  Mic,
  ShieldCheck,
  Terminal,
  Webhook,
} from 'lucide-react';

const docSections = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    description:
      'Instalasi Next.js 16, konfigurasi PostgreSQL + Prisma ORM, environment variables, dan seeding data hotel awal.',
    href: '/docs/getting-started/installation',
  },
  {
    icon: Layers,
    title: 'System Architecture',
    description:
      'Struktur App Router, alur intent detection deterministik, LLM fallback via Netra Runtime, dan keamanan sesi JWT.',
    href: '/docs/architecture/system-overview',
  },
  {
    icon: Bot,
    title: 'AI Concierge Engine',
    description:
      'Deteksi darurat, eskalasi komplain empatik, tiket housekeeping, folio room order, proactive upsell, dan PDF RAG.',
    href: '/docs/core-features/ai-concierge',
  },
  {
    icon: Mic,
    title: 'Deepgram Voice Agent',
    description:
      'Streaming audio full-duplex WebSocket (Nova-3 STT, Think-Fast LLM, Flux Dewi TTS), function calling, dan Web Speech fallback.',
    href: '/docs/core-features/voice-agent',
  },
  {
    icon: Database,
    title: 'Database & Prisma Schema',
    description:
      'Skema 10 tabel PostgreSQL lengkap: User, Conversation, Message, Room, HotelKnowledge, Booking, Ticket, Order, Escalation.',
    href: '/docs/database/schema',
  },
  {
    icon: Webhook,
    title: 'REST API Reference',
    description:
      'Spesifikasi lengkap 13 endpoint API: Auth, Chat, PDF Upload, Booking, Voice Settings/Function-Call, Profile, dan Admin.',
    href: '/docs/api/overview',
  },
];

export default function HomePage() {
  return (
    <main className="relative flex-1 overflow-hidden">
      {/* Subtle Laravel-style top ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(255,45,32,0.10),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,45,32,0.16),transparent_65%)]"
      />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff2d20]/25 bg-[#ff2d20]/8 px-3.5 py-1 text-xs font-semibold text-[#e02418] dark:text-[#ff6b61]">
            <span className="size-2 rounded-full bg-[#ff2d20]" />
            <span>PT Aegora Hospitality • Product Documentation v3.0</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-fd-foreground sm:text-5xl lg:text-6xl leading-[1.1]">
            Dokumentasi Resmi{' '}
            <span className="text-[#ff2d20]">Aegora Assist</span>
          </h1>

          <p className="text-base sm:text-lg text-fd-muted-foreground leading-relaxed">
            Panduan arsitektur, referensi API, skema database PostgreSQL, dan alur kerja AI Concierge berbasis{' '}
            <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-sm text-fd-foreground">
              Next.js 16
            </code>
            ,{' '}
            <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-sm text-fd-foreground">
              Prisma
            </code>
            ,{' '}
            <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-sm text-fd-foreground">
              Netra DeepSeek
            </code>
            , dan{' '}
            <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-sm text-fd-foreground">
              Deepgram Voice Agent
            </code>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff2d20] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e02418]"
            >
              <span>Baca Dokumentasi</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs/api/overview"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-semibold text-fd-foreground transition hover:bg-fd-muted"
            >
              <Terminal className="size-4 text-[#ff2d20]" />
              <span>REST API Reference</span>
            </Link>
          </div>
        </div>

        {/* Quick Stack Badges */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-fd-border pt-8">
          {[
            { label: 'Framework', value: 'Next.js 16.5 (Turbopack)' },
            { label: 'Database & ORM', value: 'PostgreSQL + Prisma 6' },
            { label: 'Text AI Engine', value: 'Netra / DeepSeek v4.1' },
            { label: 'Voice AI Engine', value: 'Deepgram Nova-3 + Flux' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-fd-muted-foreground">
                {stat.label}
              </p>
              <p className="text-sm font-semibold text-fd-foreground">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section Grid (Laravel Ecosystem Cards Style) */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-fd-foreground">
              Jelajahi Modul Dokumentasi
            </h2>
            <p className="text-sm text-fd-muted-foreground mt-1">
              Seluruh komponen kode sumber PT Aegora Assist v3 terdokumentasi secara terstruktur.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docSections.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex flex-col justify-between rounded-xl border border-fd-border bg-fd-card p-6 transition hover:border-[#ff2d20]/45 hover:shadow-sm"
              >
                <div className="space-y-3">
                  <div className="inline-flex size-10 items-center justify-center rounded-lg border border-[#ff2d20]/20 bg-[#ff2d20]/8 text-[#ff2d20]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-base font-semibold text-fd-foreground group-hover:text-[#ff2d20] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-fd-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff2d20]">
                  <span>Pelajari lebih lanjut</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Security & Operations Highlight Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/docs/frontend/admin-dashboard"
            className="flex items-start gap-4 rounded-xl border border-fd-border bg-fd-muted/40 p-5 transition hover:border-[#ff2d20]/40"
          >
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#ff2d20]" />
            <div>
              <h3 className="text-sm font-semibold text-fd-foreground">
                Staff Operations &amp; AI Persona Control
              </h3>
              <p className="mt-1 text-xs text-fd-muted-foreground leading-relaxed">
                Kelola tiket housekeeping, eskalasi komplain kritis, pesanan folio F&amp;B/Spa, reservasi kamar, serta persona AI hotel dari satu dashboard.
              </p>
            </div>
          </Link>
          <Link
            href="/docs/core-features/pdf-rag"
            className="flex items-start gap-4 rounded-xl border border-fd-border bg-fd-muted/40 p-5 transition hover:border-[#ff2d20]/40"
          >
            <FileText className="mt-0.5 size-5 shrink-0 text-[#ff2d20]" />
            <div>
              <h3 className="text-sm font-semibold text-fd-foreground">
                PDF Voucher &amp; Document Context (RAG)
              </h3>
              <p className="mt-1 text-xs text-fd-muted-foreground leading-relaxed">
                Unggah tiket atau voucher PDF langsung di obrolan, ekstraksi teks otomatis dengan <code className="font-mono">pdf-parse</code>, dan injeksi konteks ke LLM.
              </p>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
