import type { CopyBlock, FaqEntry, HeroBlock } from './types';

/**
 * Copy for `/tentang`.
 *
 * Written as the answer to a question a cautious customer actually asks before
 * handing a stranger their wardrobe: who are you, and who do I complain to if
 * it breaks? Every claim on this page is either already published elsewhere on
 * the site (crew size per job, fleet class, coverage, 24-hour hours) or a fact
 * the owner supplied. No headcounts or fleet totals are invented — those are
 * checkable claims, and checking one and finding it false costs more trust than
 * never claiming it.
 */

export interface AboutPageContent {
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  hero: HeroBlock;
  /** Qualitative opening sentence; numbers are appended by `localSummary()`. */
  summaryLead: string;
  story: {
    title: string;
    paragraphs: readonly string[];
  };
  facts: {
    title: string;
    labels: {
      brand: string;
      legalName: string;
      founded: string;
      base: string;
      hours: string;
      languages: string;
      services: string;
      contact: string;
    };
    /** Short list for the fact table; the six page titles are too long here. */
    servicesValue: string;
  };
  team: {
    title: string;
    paragraphs: readonly string[];
    highlights: readonly CopyBlock[];
  };
  pricing: {
    title: string;
    paragraphs: readonly string[];
  };
  faq: readonly FaqEntry[];
}

export const ABOUT_PAGE: AboutPageContent = {
  meta: {
    title: 'Tentang Geserin — Jasa Pindah Semarang oleh PT Pindah Tanpa Drama',
    description:
      'Geserin adalah jasa pindah di Semarang yang dijalankan PT Pindah Tanpa Drama sejak 2026. Kru tetap, armada box tertutup, harga dikunci di awal, dan klaim punya badan usaha yang bisa ditagih.',
    keywords: [
      'tentang geserin',
      'pt pindah tanpa drama',
      'jasa pindah semarang perusahaan',
      'perusahaan jasa pindah semarang',
    ],
  },
  hero: {
    eyebrow: 'Tentang Geserin · Berdiri 2026',
    h1: 'Geserin Dijalankan PT, Bukan Nomor WhatsApp',
    lead: 'Geserin adalah merek jasa pindah di Semarang yang dijalankan PT Pindah Tanpa Drama. Artinya sederhana: penawaran punya dasar hukum, pembayaran punya invoice, dan kalau ada yang rusak, ada pihak yang bisa ditagih — bukan nomor yang bisa tiba-tiba hilang.',
    bullets: [
      {
        title: 'Badan usaha, bukan perorangan',
        body: 'Semua dokumen atas nama PT Pindah Tanpa Drama, termasuk invoice dan klaim.',
      },
      {
        title: 'Kru yang sama dari muat sampai tata',
        body: 'Barang tidak diserahkan ke pihak lain di tengah jalan atau di kota tujuan.',
      },
      {
        title: 'Harga dikunci setelah survei',
        body: 'Angka yang disepakati tidak bergerak di hari-H selama daftar barang tidak berubah.',
      },
    ],
  },
  summaryLead:
    'Geserin dijalankan PT Pindah Tanpa Drama di Semarang sejak 2026, dengan tanggung jawab badan usaha atas setiap pindahan — bukan kesepakatan perorangan.',
  story: {
    title: 'Kenapa nama PT-nya kami tulis di depan',
    paragraphs: [
      'Banyak jasa pindah di Semarang dijalankan perorangan: nomor WhatsApp, kesepakatan lisan, dan harga yang berubah begitu barang sudah naik ke truk. Untuk pindahan satu kamar kos, itu sering cukup. Untuk isi rumah keluarga atau satu lantai kantor, risikonya terlalu besar untuk ditanggung tanpa pihak yang jelas.',
      'Karena itu kami menulis badan usahanya di depan. Geserin adalah merek dari PT Pindah Tanpa Drama. Setiap penawaran keluar atas nama PT, setiap pembayaran punya invoice, dan setiap klaim punya alamat. Kalau kru kami memecahkan kaca lemari, yang Anda hadapi bukan orang yang kebetulan membawa truk hari itu.',
      'Kami juga tidak akan berpura-pura sudah berpuluh tahun di bidang ini. Perusahaan ini berdiri 2026. Yang kami tawarkan bukan rekam jejak panjang, melainkan proses yang bisa diperiksa: daftar barang tertulis, harga yang dikunci, inventaris yang dicocokkan sebelum kru pulang.',
    ],
  },
  facts: {
    title: 'Fakta singkat',
    labels: {
      brand: 'Merek',
      legalName: 'Badan usaha',
      founded: 'Berdiri',
      base: 'Basis operasional',
      hours: 'Jam operasional',
      languages: 'Bahasa',
      services: 'Layanan',
      contact: 'Kontak',
    },
    servicesValue: 'Rumah, kos, apartemen, kantor, dan antar kota',
  },
  team: {
    title: 'Siapa yang mengerjakan pindahan Anda',
    paragraphs: [
      'Jumlah kru menyesuaikan volume, bukan sebaliknya: pindahan kos biasanya dua orang dengan blind van, rumah 1–2 kamar tiga sampai empat orang dengan engkel box, dan rumah besar atau kantor empat sampai enam orang dengan CDD box. Komposisi ini yang kami kutip saat survei, jadi Anda tahu berapa orang yang akan datang ke rumah.',
      'Satu hal yang jarang kami tawar: kru yang memuat di Semarang adalah kru yang menurunkan di lokasi tujuan. Untuk rute antar kota, barang tidak diserahkan ke agen lain di tengah jalan. Itu sebabnya penataan di kota tujuan bisa kami janjikan waktunya.',
    ],
    highlights: [
      {
        title: 'Kru 2–6 orang per pindahan',
        body: 'Menyesuaikan jumlah barang dan armada yang dipakai.',
      },
      {
        title: 'Armada box tertutup',
        body: 'Blind van, engkel box, atau CDD box — bukan bak terbuka.',
      },
      {
        title: 'Muatan diikat ke rangka',
        body: 'Bukan hanya ditumpuk, supaya tidak bergeser di tanjakan dan tikungan.',
      },
      {
        title: 'Inventaris dicocokkan',
        body: 'Jumlah boks dan kondisi furnitur dicek bersama sebelum kru pulang.',
      },
    ],
  },
  pricing: {
    title: 'Cara kami menetapkan harga',
    paragraphs: [
      'Harga ditentukan oleh empat hal: volume barang, akses lokasi, jarak tempuh, dan tambahan layanan yang Anda pilih. Semuanya diperiksa saat survei — gratis untuk area Semarang dan sekitarnya. Setelah itu angkanya dikunci; tidak ada biaya tambahan yang muncul saat barang sudah di atas truk.',
      'Rentang harga per jenis properti dan per zona jarak kami terbitkan terbuka di halaman daftar harga, dengan angka yang sama persis seperti yang keluar dari simulasi biaya di situs ini.',
    ],
  },
  faq: [
    {
      id: 'resmi',
      question: 'Apakah Geserin perusahaan resmi?',
      answer:
        'Ya. Geserin adalah merek dagang dari PT Pindah Tanpa Drama, badan usaha yang beroperasi dari Semarang sejak 2026. Penawaran, invoice, dan klaim dikeluarkan atas nama PT tersebut.',
    },
    {
      id: 'invoice',
      question: 'Bisakah saya minta invoice atas nama perusahaan?',
      answer:
        'Bisa. Invoice diterbitkan atas nama PT Pindah Tanpa Drama, dan kami bisa mencantumkan nama serta NPWP perusahaan Anda untuk keperluan reimbursement atau pembukuan kantor.',
    },
    {
      id: 'rusak',
      question: 'Siapa yang bertanggung jawab kalau barang rusak?',
      answer:
        'PT Pindah Tanpa Drama. Setiap pengiriman memiliki jaminan perlindungan sesuai yang tertulis di penawaran, dan klaim diajukan ke badan usaha — bukan ke kru perorangan. Barang bernilai khusus sebaiknya disebutkan saat survei agar proteksinya disiapkan lebih detail.',
    },
    {
      id: 'baru',
      question: 'Sejak kapan Geserin beroperasi?',
      answer:
        'Sejak 2026. Kami tidak mengklaim pengalaman bertahun-tahun; yang kami tawarkan adalah proses tertulis, harga yang dikunci di awal, dan tanggung jawab badan usaha.',
    },
    {
      id: 'lokasi',
      question: 'Di mana basis operasional Geserin?',
      answer:
        'Di Perum Royal D9, Jl. Aryamukti Bar. V, Pedurungan Lor, Pedurungan, Kota Semarang. Armada dan kru berangkat dari Semarang, dan kami melayani dalam kota, Jawa Tengah–DIY, serta rute antar provinsi.',
    },
  ],
};
