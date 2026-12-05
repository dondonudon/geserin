import type { CopyBlock, FaqEntry, HeroBlock, IncludedBlock } from './types';

/**
 * Copy for the price reference page at `/harga-jasa-pindah-semarang`.
 *
 * This page exists because "harga pindah rumah semarang" and "biaya pindah kos
 * semarang" are asked far more often than "jasa pindah rumah semarang", and the
 * site only answered them sideways — inside an interactive estimator that a
 * crawler cannot read and an answer engine cannot quote.
 *
 * Rule for editing: never type a rupiah figure here. Prices come from
 * `pricing.ts` through the placeholders below (`{kos}`, `{rumah1}`, `{antarKota}`,
 * …) via `fillPriceTokens()`, and the table is generated from the same matrix.
 * If you need a new number, add a token — do not paste an amount. Cells with no
 * published band are "Hubungi kami": write those sentences without any figure.
 */

export interface PricePageContent {
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  hero: HeroBlock;
  /** Qualitative opening sentence; the numbers are appended by `localSummary()`. */
  summaryLead: string;
  table: {
    title: string;
    description: string;
    note: string;
  };
  factors: {
    title: string;
    description: string;
    items: readonly CopyBlock[];
  };
  included: IncludedBlock;
  faq: readonly FaqEntry[];
}

export const PRICE_PAGE: PricePageContent = {
  meta: {
    title: 'Harga Jasa Pindah Semarang 2026 — Daftar Lengkap | Geserin',
    description:
      'Daftar harga jasa pindah Semarang 2026 untuk kos, rumah, apartemen, kantor, dan antar kota. Armada, kru, dan packing dasar termasuk. Survei gratis.',
    keywords: [
      'harga jasa pindah semarang',
      'biaya pindah rumah semarang',
      'harga pindahan semarang',
      'biaya pindah kos semarang',
      'tarif jasa pindah barang semarang',
      'harga pindah antar kota semarang',
    ],
  },
  hero: {
    eyebrow: 'Daftar Harga 2026 · Semarang & Sekitarnya',
    h1: 'Harga Jasa Pindah Semarang, Jelas Sejak Awal',
    lead: 'Kisaran harga pindah di Semarang untuk kos, rumah, apartemen, dan kantor — angka yang benar-benar kami pakai saat survei, bukan harga teaser. Hanya lima hal yang menggesernya: volume barang, akses lokasi, jarak tempuh, waktu, dan tambahan layanan yang Anda pilih.',
    bullets: [
      {
        title: 'Harga tetap, bukan perkiraan',
        body: 'Angka yang disepakati setelah survei tidak berubah di hari-H selama daftar barang tidak berubah.',
      },
      {
        title: 'Survei dan konsultasi gratis',
        body: 'Tidak ada biaya survei, termasuk untuk area Semarang dan sekitarnya.',
      },
      {
        title: 'Tanpa biaya siluman',
        body: 'Armada, kru, dan material packing dasar sudah termasuk dalam rentang di bawah.',
      },
    ],
  },
  summaryLead:
    'Daftar harga jasa pindah di Semarang menurut jenis properti dan zona jarak, sudah termasuk armada, kru, dan material packing dasar.',
  table: {
    title: 'Daftar harga pindah per jenis properti',
    description:
      'Tarif dasar menurut jenis properti dan zona jarak. Angka ini yang kami kutip saat survei; tambahan hanya untuk full packing dan bongkar pasang furnitur.',
    note: 'Harga berlaku 2026. Sel yang bertuliskan "Hubungi kami" dihitung per tujuan dan volume, jadi tidak kami patok tarifnya di website. Penyimpangan dari rentang ini hanya terjadi pada akses khusus — lantai tinggi tanpa lift, gang yang hanya bisa dilewati oper angkut, atau barang bernilai khusus yang perlu penanganan sendiri.',
  },
  factors: {
    title: 'Apa yang membuat harga naik atau turun',
    description:
      'Ini yang kami tanyakan saat survei. Kalau kelimanya sudah jelas, harga tidak bergerak lagi setelah penawaran.',
    items: [
      {
        title: 'Volume barang',
        body: 'Jumlah kamar, isi gudang, dan perabot besar menentukan armada. Kos satu kamar biasanya cukup blind van.',
      },
      {
        title: 'Akses lokasi',
        body: 'Lantai berapa, ada lift atau tidak, lebar gang, tinggi gapura. Ini yang paling sering mengubah harga setelah survei.',
      },
      {
        title: 'Jarak tempuh',
        body: 'Dalam kota Semarang, Jawa Tengah–DIY, atau antar provinsi. Setiap zona punya tarif dasarnya sendiri.',
      },
      {
        title: 'Waktu dan musim',
        body: 'Akhir bulan, akhir pekan, dan masa kontrak kos habis membuat jadwal kru padat. Tanggal yang lebih fleksibel bisa menurunkan biaya; tanggal yang mengunci satu tim di satu hari menaikkannya.',
      },
      {
        title: 'Tambahan layanan',
        body: 'Full packing dan bongkar pasang furnitur bersifat opsional. Barang yang sudah dikemas sendiri menurunkan biaya.',
      },
    ],
  },
  included: {
    title: 'Yang selalu termasuk dalam harga',
    description:
      'Tidak ada item kejutan di penawaran. Enam hal ini masuk di setiap paket, sekecil apa pun volumenya.',
    items: [
      {
        title: 'Armada sesuai volume',
        body: 'Blind van, engkel box, atau CDD box — dipilih menurut barang dan akses lokasi.',
      },
      {
        title: 'Kru angkat dan bongkar',
        body: 'Dua sampai enam orang menurut ukuran armada yang dipakai.',
      },
      {
        title: 'Material packing dasar',
        body: 'Bubble wrap, plastik wrap, dan moving blanket untuk furnitur.',
      },
      {
        title: 'Pengikatan muatan',
        body: 'Barang diikat ke rangka armada agar tidak bergeser di jalan.',
      },
      {
        title: 'Bongkar dan penataan',
        body: 'Barang diturunkan dan disusun per ruangan di lokasi baru.',
      },
      {
        title: 'Konsultasi dan survei',
        body: 'Gratis, termasuk pengecekan akses sebelum hari-H.',
      },
    ],
  },
  faq: [
    {
      id: 'harga-rumah',
      question: 'Berapa harga jasa pindah rumah di Semarang?',
      answer:
        'Pindahan kos mulai {kos}, rumah 1–2 kamar {rumah1}, dan rumah 3 kamar ke atas {rumah2}. Angka itu sudah termasuk armada, kru, dan material packing dasar untuk perpindahan di dalam kota Semarang.',
    },
    {
      id: 'berubah',
      question: 'Apakah harga bisa berubah setelah survei?',
      answer:
        'Tidak, selama daftar barang dan akses lokasi tidak berubah. Harga dikunci setelah survei. Kalau di hari-H ternyata ada barang tambahan yang tidak disebutkan, admin mengonfirmasi nominalnya sebelum kru mulai bekerja — bukan setelah selesai.',
    },
    {
      id: 'survei',
      question: 'Apakah survei dikenakan biaya?',
      answer:
        'Tidak. Survei dan konsultasi gratis untuk area Semarang dan sekitarnya. Untuk luar kota, cukup kirim video singkat dan daftar barang lewat WhatsApp, lalu kami kirim penawaran tertulis.',
    },
    {
      id: 'antar-kota',
      question: 'Berapa harga pindah antar kota dari Semarang?',
      answer:
        'Rute Jawa Tengah–DIY seperti Solo dan Jogja mulai {antarKota}. Rute antar provinsi seperti Jakarta, Bandung, Surabaya, dan Malang tidak kami patok tarifnya di website — kirim daftar barang lewat WhatsApp untuk penawaran tertulis. Semuanya untuk satu kamar; rumah keluarga penuh dihitung menurut volume.',
    },
    {
      id: 'tidak-termasuk',
      question: 'Apa yang tidak termasuk dalam harga?',
      answer:
        'Full packing seluruh rumah dan bongkar pasang furnitur adalah tambahan opsional. Barang bernilai khusus — piano, brankas, akuarium — perlu penanganan terpisah yang kami hitung setelah melihat kondisinya.',
    },
    {
      id: 'musim',
      question: 'Apakah akhir bulan atau akhir pekan lebih mahal?',
      answer:
        'Tarif dasarnya sama, tetapi jadwal akhir bulan, akhir pekan, dan tanggal favorit seperti awal tahun ajaran lebih cepat penuh. Pilihan jam dan armadanya lebih sempit, jadi sebaiknya pesan lebih awal.',
    },
  ],
};
