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
      model: string;
      contact: string;
    };
    /** Short list for the fact table; the six page titles are too long here. */
    servicesValue: string;
    /** Stated plainly: no payroll, no owned fleet. */
    modelValue: string;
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
      'Geserin adalah jasa pindah di Semarang yang dijalankan PT Pindah Tanpa Drama sejak 2026. Kru dan armada dipanggil per pindahan, harga dikunci di awal, dan klaim punya badan usaha yang bisa ditagih.',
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
      'Karena itu kami menulis badan usahanya di depan. Geserin adalah merek dari PT Pindah Tanpa Drama. Setiap penawaran keluar atas nama PT, setiap pembayaran punya invoice, dan setiap klaim punya alamat. Kalau kaca lemari pecah di jalan, yang Anda hadapi bukan orang yang kebetulan membawa truk hari itu.',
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
      model: 'Model operasional',
      contact: 'Kontak',
    },
    servicesValue: 'Rumah, kos, apartemen, kantor, dan antar kota',
    modelValue: 'Kru dan armada dipanggil per pindahan dari jaringan mitra',
  },
  team: {
    title: 'Tidak punya kru tetap, dan itu bagian dari layanannya',
    paragraphs: [
      'Geserin tidak menggaji kru tetap dan tidak memiliki armada sendiri. Setiap pindahan memanggil kru dan armada sesuai volume dari jaringan mitra yang bekerja dengan kami. Kalau kami menyimpan enam kru dan tiga truk untuk berjaga-jaga, biaya menganggurnya tetap harus dibayar — dan itu akan muncul di harga pindahan Anda meski truknya tidak bergerak.',
      'Yang tidak ikut fleksibel adalah tanggung jawabnya. Jumlah kru ditentukan saat survei — dua orang untuk satu kamar, tiga sampai empat untuk rumah 1–2 kamar, empat sampai enam untuk rumah besar atau kantor — dan yang memuat di Semarang adalah kru yang sama yang menurunkan di lokasi tujuan. Kalau ada yang rusak, yang Anda hadapi adalah PT, bukan orang yang kebetulan membawa truk hari itu.',
      'Yang membuat ini bekerja adalah seleksi, bukan kepemilikan. Kru yang kami panggil sudah sering mengerjakan pindahan bersama, tahu cara membungkus lemari dan mengikat muatan, dan tahu bahwa satu pindahan buruk berarti tidak dipanggil lagi. Itu insentif yang lebih tajam daripada absensi kantor.',
    ],
    highlights: [
      {
        title: 'Kru 2–6 orang per pindahan',
        body: 'Dipanggil sesuai volume dan jenis properti, bukan diambil dari daftar karyawan yang menganggur.',
      },
      {
        title: 'Armada sesuai muatan',
        body: 'Blind van, engkel box, atau CDD box — didatangkan per jadwal, seluruhnya box tertutup.',
      },
      {
        title: 'Satu kru dari muat sampai tata',
        body: 'Tidak diserahkan ke agen lain di tengah jalan, termasuk untuk rute antar kota.',
      },
      {
        title: 'Rekam kerja yang harus dijaga',
        body: 'Kru yang merusak barang tidak dipanggil lagi. Itu pengawasan yang tidak perlu rapat.',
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
      id: 'kru-tetap',
      question: 'Apakah kru dan armadanya milik Geserin sendiri?',
      answer:
        'Tidak. Kru dan armada dipanggil per pindahan dari jaringan mitra yang bekerja dengan kami, sesuai volume dan jenis properti. Yang tetap adalah tanggung jawabnya: penawaran, invoice, dan klaim semuanya atas nama PT Pindah Tanpa Drama, dan kru yang sama memuat serta menurunkan barang Anda.',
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
