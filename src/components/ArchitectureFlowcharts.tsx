'use client';

import { ArrowDown } from 'lucide-react';

function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-1.5">
      <div className="h-3 w-px bg-fd-border" />
      {label && (
        <span className="my-0.5 rounded-full border border-fd-border bg-fd-background px-2.5 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
          {label}
        </span>
      )}
      <ArrowDown className="size-4 text-[#ff2d20]" />
    </div>
  );
}

function FlowBox({
  step,
  title,
  subtitle,
  highlight = false,
}: {
  step?: string;
  title: string;
  subtitle: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 text-center ${
        highlight
          ? 'border-[#ff2d20]/40 bg-[#ff2d20]/8'
          : 'border-fd-border bg-fd-card'
      }`}
    >
      {step && (
        <span className="mb-1 inline-block rounded-full bg-[#ff2d20] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          {step}
        </span>
      )}
      <p className="text-sm font-semibold text-fd-foreground">{title}</p>
      <p className="mt-0.5 text-xs text-fd-muted-foreground">{subtitle}</p>
    </div>
  );
}

export function SystemFlowchart() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-fd-border bg-fd-muted/30 p-5 sm:p-7">
      <div className="mx-auto max-w-2xl">
        {/* 1. Pengguna */}
        <FlowBox
          step="Mulai"
          title="Pengguna Membuka Aplikasi"
          subtitle="Tamu membuka halaman Chat / Suara, atau Staf membuka Dashboard"
          highlight
        />

        <FlowArrow label="Login & Cek Peran" />

        {/* 2. Dua Jalur Pengguna */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FlowBox
            title="Jalur Tamu"
            subtitle="Chat AI, Panggilan Suara, Upload PDF, & Booking Kamar"
          />
          <FlowBox
            title="Jalur Staf Hotel"
            subtitle="Pantau Tiket, Komplain, Pesanan, & Atur Gaya Bahasa AI"
          />
        </div>

        <FlowArrow label="Kirim Permintaan ke Server" />

        {/* 3. Server & Layanan */}
        <FlowBox
          step="Proses"
          title="Server & Mesin AI Aegora"
          subtitle="Mengecek aturan layanan hotel, memproses pesan, dan menyiapkan jawaban"
        />

        <FlowArrow label="Terhubung ke" />

        {/* 4. AI Eksternal & Database */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FlowBox
            title="Layanan AI (Teks & Suara)"
            subtitle="Netra AI untuk chat teks & Deepgram untuk panggilan suara"
          />
          <FlowBox
            title="Database Hotel (PostgreSQL)"
            subtitle="Menyimpan riwayat chat, kamar, tiket, pesanan, dan reservasi"
          />
        </div>

        <FlowArrow label="Hasil Dikembalikan" />

        {/* 5. Selesai */}
        <FlowBox
          step="Selesai"
          title="Respon Tampil di Layar / Suara"
          subtitle="Tamu menerima jawaban atau konfirmasi, Staf melihat tiket terbaru"
          highlight
        />
      </div>
    </div>
  );
}

export function AiPipelineFlowchart() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-fd-border bg-fd-muted/30 p-5 sm:p-7">
      <div className="mx-auto max-w-2xl">
        {/* 1. Input */}
        <FlowBox
          step="Input"
          title="Tamu Mengirim Pesan atau Berbicara"
          subtitle="Melalui kolom Chat Teks atau Panggilan Suara (Voice Call)"
          highlight
        />

        <FlowArrow label="1. Cek Kebutuhan Khusus Terlebih Dahulu" />

        {/* 2. 4 Jalur Cepat */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-rose-500/35 bg-rose-500/8 p-3 text-center">
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400">Darurat / Komplain</p>
            <p className="mt-1 text-xs text-fd-foreground">Langsung eskalasi ke Duty Manager</p>
          </div>
          <div className="rounded-xl border border-sky-500/35 bg-sky-500/8 p-3 text-center">
            <p className="text-xs font-bold text-sky-700 dark:text-sky-400">Minta Barang Kamar</p>
            <p className="mt-1 text-xs text-fd-foreground">Otomatis buat Tiket Housekeeping</p>
          </div>
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/8 p-3 text-center">
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Pesan Makan / Spa</p>
            <p className="mt-1 text-xs text-fd-foreground">Catat pesanan ke tagihan kamar</p>
          </div>
          <div className="rounded-xl border border-violet-500/35 bg-violet-500/8 p-3 text-center">
            <p className="text-xs font-bold text-violet-700 dark:text-violet-400">Ingin Pesan Kamar</p>
            <p className="mt-1 text-xs text-fd-foreground">Buka formulir reservasi di layar</p>
          </div>
        </div>

        <FlowArrow label="2. Jika Pertanyaan Umum -> Lanjut ke AI" />

        {/* 3. Kumpulkan Data Hotel */}
        <FlowBox
          step="Konteks"
          title="Ambil Data Resmi Hotel & Dokumen PDF"
          subtitle="Info kamar, fasilitas, gaya bahasa hotel, dan isi PDF yang diunggah tamu"
        />

        <FlowArrow label="3. Proses Jawaban" />

        {/* 4. AI Utama vs Cadangan */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FlowBox
            title="AI Utama Online"
            subtitle="Dijawab oleh Netra AI (chat) atau Deepgram (suara)"
          />
          <FlowBox
            title="Mode Cadangan (Jika Offline)"
            subtitle="Dijawab otomatis oleh sistem lokal & Web Speech browser"
          />
        </div>

        <FlowArrow label="4. Kirim ke Tamu" />

        {/* 5. Output */}
        <FlowBox
          step="Output"
          title="Tamu Menerima Jawaban"
          subtitle="Ditampilkan di layar chat atau dibacakan langsung melalui suara"
          highlight
        />
      </div>
    </div>
  );
}
