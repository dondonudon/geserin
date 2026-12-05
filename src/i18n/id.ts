import type { Dictionary } from './types';

/**
 * Indonesian copy — the canonical dictionary.
 *
 * The site defaults to `id`, so this file is the source of truth: edit wording
 * here first, then mirror the change in `en.ts`.
 */
export const id: Dictionary = {
  locale: 'id',
  htmlLang: 'id',
  ogLocale: 'id_ID',
  path: '/',
  alternatePath: '/en',

  meta: {
    title: 'Jasa Pindah Semarang — Rumah, Kos, Kantor & Antar-Kota | Geserin',
    description:
      'Jasa pindah Semarang untuk rumah, kos, apartemen & kantor: full packing, bongkar pasang furnitur, dan harga pasti di awal. Survei gratis area Semarang.',
    keywords: [
      'jasa pindah semarang',
      'jasa pindah rumah semarang',
      'jasa pindah kantor semarang',
      'jasa pindah kos semarang',
      'jasa pindah apartemen semarang',
      'jasa pindah murah semarang',
      'jasa pindahan antar kota',
      'sewa truk pindahan semarang',
      'pindahan terima beres',
    ],
    ogImageAlt: 'Geserin — Jasa Pindah Semarang, Rumah, Kos, Kantor & Antar-Kota',
    shortDescription: 'Jasa pindah Semarang: rumah, kos, apartemen, kantor & antar-kota.',
  },

  a11y: {
    skipToContent: 'Lewati ke konten utama',
    primaryNav: 'Navigasi utama',
    mobileNav: 'Navigasi seluler',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    backToTop: 'kembali ke atas',
    backToHome: 'kembali ke beranda',
    languageLabel: 'Bahasa situs',
    waChatAria: 'Chat WhatsApp Geserin di {number}',
  },

  nav: {
    why: 'Kenapa Geserin',
    packages: 'Paket Layanan',
    estimator: 'Simulasi Biaya',
    process: 'Cara Kerja',
    coverage: 'Area Layanan',
    faq: 'FAQ',
  },

  cta: {
    consult: 'Konsultasi WA',
    consultLong: 'Konsultasi via WhatsApp',
    survey: 'Survei & Konsultasi Gratis',
    calculate: 'Hitung Estimasi Biaya',
    calculateShort: 'Hitung Biaya',
    chat: 'Chat WhatsApp',
    checkPrice: 'Cek Harga',
    askRoute: 'Tanya Rute via WhatsApp',
    askAdmin: 'Tanya Admin',
  },

  wa: {
    navbar: 'Halo *Geserin*, saya ingin konsultasi jadwal dan biaya pindahan.',
    mobileMenu: 'Halo *Geserin*, saya ingin konsultasi jadwal dan biaya pindahan.',
    hero: 'Halo *Geserin*, saya ingin konsultasi dan menjadwalkan survei gratis untuk pindahan.',
    coverage: 'Halo *Geserin*, saya ingin menanyakan rute pindahan dari dan ke lokasi berikut.',
    faq: 'Halo *Geserin*, saya ingin menanyakan hal lain seputar jasa pindahan.',
    footer: 'Halo *Geserin*, saya ingin konsultasi jadwal dan biaya pindahan.',
    stickyBar: 'Halo *Geserin*, saya ingin konsultasi jadwal & estimasi pindahan.',
    notFound: 'Halo *Geserin*, saya ingin bertanya seputar jasa pindahan.',
  },

  hero: {
    badges: {
      default: 'Jasa Pindah Semarang — Rumah, Kos, Kantor & Antar-Kota',
      kantor: 'Jasa Pindah Kantor, Ruko & Komersial Semarang',
      kos: 'Jasa Pindah Kos & Apartemen Semarang',
      rumah: 'Jasa Pindah Rumah Keluarga Semarang & Luar Kota',
    },
    headlines: {
      default: [
        { text: 'Jasa Pindah Semarang, ' },
        { text: 'Beres', accent: true },
        { text: ' Tanpa ' },
        { text: 'Stres.', accent: true },
      ],
      kantor: [
        { text: 'Relokasi Kantor Rapi ' },
        { text: 'Tanpa Ganggu ', break: true },
        { text: 'Operasional', accent: true },
        { text: ' Bisnis Anda.' },
      ],
      kos: [
        { text: 'Pindahan Kos & Apartemen ' },
        { text: 'Cepat, Praktis', accent: true, break: true },
        { text: ' & Terima Beres.' },
      ],
      rumah: [
        { text: 'Pindahan Rumah Terima Beres, ' },
        { text: 'Dari', break: true },
        { text: ' Kemas', accent: true },
        { text: ' Hingga ' },
        { text: 'Tata Ulang.', accent: true },
      ],
    },
    intro: [
      {
        text: 'Tinggalkan cara pindahan lama yang bikin capek dan khawatir barang lecet. Kru berpengalaman yang bekerja dengan ',
      },
      { text: 'Geserin', strong: true },
      { text: ' menangani ' },
      { text: 'packing', em: true },
      {
        text: ' material tebal, bongkar pasang furnitur, hingga penataan di lokasi baru dengan harga pasti di awal.',
      },
    ],
    microcopy:
      'Gratis konsultasi & survei area Semarang • Respon admin < 5 menit • Harga transparan di awal',
    trustOrder: ['safe', 'fleet', 'price'],
    trust: {
      safe: { title: '100% Aman', caption: 'Garansi & proteksi barang' },
      fleet: { title: 'Armada', caption: 'Blind Van–CDD' },
      price: { title: 'Fix Price', caption: 'Tanpa biaya siluman' },
    },
    card: {
      eyebrow: 'Standar Operasional Geserin',
      title: 'Checklist Pindahan Terima Beres',
      badge: 'Terjadwal',
      origin: 'Banyumanik, Semarang',
      destination: 'Lokasi Baru',
      checklistOrder: ['furniture', 'boxing', 'loading', 'unload'],
      checklist: {
        furniture: {
          title: 'Wrapping & Proteksi Furnitur',
          description: 'Sofa, kasur & lemari dibalut bubble wrap & moving blanket.',
        },
        boxing: {
          title: 'Labeling Kardus Per Ruangan',
          description: 'Setiap boks diberi kode ruangan & daftar isi agar tidak tertukar.',
        },
        loading: {
          title: 'Loading & Penataan Muatan',
          description: 'Barang dimuat dan ditata di armada sesuai volume dan rute pindahan.',
        },
        unload: {
          title: 'Bongkar & Penataan Ulang',
          description: 'Ranjang & lemari dirakit kembali di posisi yang Anda inginkan.',
        },
      },
      crewTitle: 'Kru Terlatih',
      crewCaption: 'Termasuk material packing',
    },
  },

  differentiators: {
    eyebrow: 'Standar Baru Jasa Pindahan',
    title: 'Kenapa Pindahan Pakai Geserin?',
    description:
      'Kami merancang proses pindahan yang rapi dan terukur—bukan sekadar sewa truk lepas kunci tanpa perlindungan barang.',
    order: ['packing', 'price', 'assembly', 'inventory'],
    items: {
      packing: {
        title: 'Terima Beres (Full Packing)',
        description:
          'Kardus tebal, bubble wrap, stretch film, hingga selimut pelindung kami siapkan. Anda tidak perlu repot belanja material kemas sendiri.',
      },
      price: {
        title: 'Harga Transparan di Awal',
        description:
          'Rincian biaya armada, kru, dan material disepakati sebelum hari-H. Bebas drama negosiasi ulang atau pungutan tambahan di lokasi.',
      },
      assembly: {
        title: 'Bongkar Pasang Furnitur',
        description:
          'Tim kami dilengkapi peralatan pertukangan untuk membongkar lemari besar, ranjang, meja kerja, serta memasangnya kembali secara presisi.',
      },
      inventory: {
        title: 'Inventaris & Garansi Aman',
        description:
          'Pencatatan jumlah boks dan barang pecah belah saat muat dan bongkar, didukung jaminan perlindungan untuk ketenangan Anda.',
      },
    },
  },

  packages: {
    eyebrow: 'Pilihan Layanan Fleksibel',
    title: 'Pilih Paket Sesuai Skala Pindahan',
    description:
      'Mulai dari pindahan kamar kos di area kampus Semarang hingga relokasi kantor antar-kota.',
    featuredBadge: 'Paling Favorit',
    footnote: 'Langsung terisi di simulasi biaya',
    priceLink: 'Butuh angka lengkap menurut jenis properti dan zona jarak? Lihat daftar harga.',
    order: ['kos', 'rumah2', 'kantor'],
    items: {
      kos: {
        eyebrow: 'Praktis & Cepat',
        title: 'Geser Kos & Apartemen',
        description: 'Ideal untuk mahasiswa, profesional muda, atau hunian tipe Studio / 1BR.',
        priceLabel: 'Estimasi mulai dari',
        price: '{paketKos}',
        priceNote: '/ trip dalam kota',
        features: [
          'Armada Blind Van / Pick-up Box',
          '2 Kru Angkut sigap & ramah',
          'Gratis 5 kardus standar & stretch film',
          'Bantu angkut hingga ke dalam unit/kamar',
        ],
        cta: 'Simulasikan Paket Ini',
      },
      rumah2: {
        eyebrow: 'Terima Beres Total',
        title: 'Geser Rumah Keluarga',
        description: 'Solusi pindahan lengkap untuk rumah 2–4 kamar tidur beserta seluruh perabot.',
        priceLabel: 'Estimasi mulai dari',
        price: '{paketRumah2}',
        priceNote: '/ paket all-in',
        features: [
          'Armada Truk Engkel / CDD Box berkapasitas besar',
          '4–5 Kru Spesialis packing & teknisi furnitur',
          'Full Material Packing (kardus, bubble wrap, lakban)',
          'Bongkar pasang lemari, tempat tidur & penataan ulang',
        ],
        cta: 'Simulasikan Paket Ini',
      },
      kantor: {
        eyebrow: 'Korporat & B2B',
        title: 'Geser Kantor & Usaha',
        description: 'Relokasi kantor, ruko, klinik, atau gudang tanpa mengganggu jam operasional.',
        priceLabel: 'Penawaran disesuaikan volume',
        price: 'Custom',
        priceNote: '/ gratis survei lokasi',
        features: [
          'Jadwal Fleksibel (malam hari atau akhir pekan)',
          'Sistem Labeling & Inventaris per divisi/meja kerja',
          'Proteksi khusus perangkat IT, server, & arsip dokumen',
          'Dukungan dokumen penawaran resmi & invoice perusahaan',
        ],
        cta: 'Jadwalkan Survei Kantor',
      },
    },
  },

  services: {
    eyebrow: 'Layanan Geserin',
    title: 'Jasa Pindah Semarang untuk Setiap Skala',
    description:
      'Dari satu kamar kos sampai relokasi kantor dan pengiriman antar kota—pilih halaman yang paling sesuai dengan kebutuhan Anda.',
    order: ['rumah', 'kantor', 'kos', 'apartemen', 'murah', 'packing', 'antar-kota'],
    items: {
      rumah: {
        title: 'Jasa Pindah Rumah Semarang',
        description: 'Isi rumah penuh, full packing, dan bongkar pasang furnitur.',
        ctaLabel: 'Lihat layanan rumah',
      },
      kantor: {
        title: 'Jasa Pindah Kantor Semarang',
        description: 'Relokasi ruko, kantor, klinik, dan gudang tanpa stop operasional.',
        ctaLabel: 'Lihat layanan kantor',
      },
      kos: {
        title: 'Jasa Pindah Kos Semarang',
        description: 'Satu kamar atau studio, blind van dan dua kru, mulai {paketKos}.',
        ctaLabel: 'Lihat layanan kos',
      },
      apartemen: {
        title: 'Jasa Pindah Apartemen Semarang',
        description: 'Handling lift, loading dock, dan proteksi koridor gedung.',
        ctaLabel: 'Lihat layanan apartemen',
      },
      murah: {
        title: 'Jasa Pindah Murah Semarang',
        description: 'Angkut standar tanpa packing, atau terima beres—harga jelas di awal.',
        ctaLabel: 'Lihat opsi hemat',
      },
      packing: {
        title: 'Jasa Packing Semarang',
        description: 'Packing barang pecah belah, elektronik, furnitur, dan packing kayu.',
        ctaLabel: 'Lihat jasa packing',
      },
      'antar-kota': {
        title: 'Jasa Pindah Antar Kota',
        description: 'Rute Jawa Tengah–DIY, Jabodetabek, Bandung, Surabaya, dan Malang.',
        ctaLabel: 'Lihat rute antar kota',
      },
    },
    footerHeading: 'Layanan',
    priceLabel: 'Daftar Harga',
    relatedHeading: 'Layanan lain yang sering dibutuhkan',
    relatedDescription:
      'Satu tim yang sama bisa menangani kombinasi layanan dalam satu jadwal—misalnya pindah rumah sekaligus menggeser kantor usaha.',
    breadcrumbHome: 'Beranda',
    breadcrumbLabel: 'Remah roti',
  },

  routes: {
    eyebrow: 'Rute Antar Kota',
    title: 'Rute Pindah Antar Kota dari Semarang',
    description:
      'Tujuh rute yang paling sering kami layani, masing-masing dengan jarak, waktu tempuh, dan kisaran biaya sendiri.',
    factsHeading: 'Ringkasan rute',
    items: {
      jakarta: {
        title: 'Jasa Pindah Semarang – Jakarta',
        description: 'Rute ±450 km lewat tol Trans Jawa, armada box tertutup.',
        ctaLabel: 'Lihat rute Jakarta',
      },
      surabaya: {
        title: 'Jasa Pindah Semarang – Surabaya',
        description: '±300 km, bisa selesai dalam satu hari kerja.',
        ctaLabel: 'Lihat rute Surabaya',
      },
      bandung: {
        title: 'Jasa Pindah Semarang – Bandung',
        description: '±430 km lewat Cipularang, satu malam di jalan.',
        ctaLabel: 'Lihat rute Bandung',
      },
      solo: {
        title: 'Jasa Pindah Semarang – Solo',
        description: '±100 km, berangkat pagi tiba sebelum sore.',
        ctaLabel: 'Lihat rute Solo',
      },
      jogja: {
        title: 'Jasa Pindah Semarang – Yogyakarta',
        description: '±130 km, rute harian yang paling sering kami tempuh.',
        ctaLabel: 'Lihat rute Yogyakarta',
      },
      malang: {
        title: 'Jasa Pindah Semarang – Malang',
        description: '±380 km lewat Surabaya, tiba hari berikutnya.',
        ctaLabel: 'Lihat rute Malang',
      },
      bali: {
        title: 'Jasa Pindah Semarang – Bali',
        description: '±700 km lewat Trans Jawa dan ferry Ketapang–Gilimanuk, tiba dalam dua hari.',
        ctaLabel: 'Lihat rute Bali',
      },
    },
    relatedHeading: 'Rute lain dari Semarang',
    footerHeading: 'Rute Antar Kota',
    relatedDescription:
      'Satu armada yang sama bisa melayani rute berbeda pada minggu yang sama.',
  },

  estimator: {
    eyebrow: 'Kalkulator Cepat',
    title: 'Simulasi Armada & Estimasi Biaya',
    description:
      'Pilih skala properti dan rute pindahan Anda untuk melihat rekomendasi truk, jumlah kru, serta perkiraan biaya secara instan.',
    propertyLegend: 'Jenis & Ukuran Properti',
    routeLegend: 'Zona Rute Pindahan',
    addonsLegend: 'Layanan Tambahan (Opsional)',
    destinationLabel: 'Kota tujuan',
    destinationOptional: '(opsional)',
    destinationPlaceholder: 'Contoh: Jakarta Selatan',
    destinationHelper:
      'Rute di luar pilihan di atas tetap bisa. Tulis kota tujuan Anda — admin memberi penawaran pastinya.',
    dateLabel: 'Perkiraan Tanggal Pindahan',
    dateNote: 'Kosongkan jika belum pasti — admin bantu cek ketersediaan armada.',
    contactLegend: 'Data Kontak',
    contactOptional: '(opsional)',
    contactHelper:
      'Isi nama dan nomor WhatsApp agar tim kami bisa menyiapkan penawaran dan menghubungi Anda, meskipun chat belum sempat terkirim.',
    nameLabel: 'Nama',
    namePlaceholder: 'Nama Anda',
    phoneLabel: 'Nomor WhatsApp',
    phonePlaceholder: '08xxxxxxxxxx',
    addons: {
      packing: {
        title: 'Full Packing & Material Kemas',
        description: 'Kardus tebal, bubble wrap, lakban & jasa kemas oleh kru',
        feeLabel: '+Terima Beres',
      },
      furniture: {
        title: 'Bongkar Pasang Furnitur Besar',
        description: 'Lemari pakaian 2–4 pintu, dipan ranjang, meja kerja',
        feeLabel: 'Teknisi',
      },
    },
    noAddons: 'Angkut Standar',
    resultEyebrow: 'Hasil Simulasi Anda',
    fleetLabel: 'Rekomendasi Armada',
    crewLabel: 'Jumlah Kru',
    protectionLabel: 'Proteksi Barang',
    protectionValue: 'Termasuk',
    priceLabel: 'Perkiraan Rentang Biaya',
    quoteLabel: 'Biaya Menurut Tujuan',
    quoteRange: 'Penawaran sesuai tujuan',
    quoteNote:
      'Rute dan skala properti ini tidak kami patok tarifnya di website. Kirim detail barang lewat WhatsApp — admin membalas dengan penawaran tertulis.',
    quoteCell: 'Hubungi kami',
    quoteMessage: 'Belum ada rentang — mohon penawaran',
    note: '*Estimasi awal berdasarkan rata-rata volume. Harga final dikunci setelah konsultasi daftar barang atau survei gratis.',
    zoneLabel: 'Zona',
    destinationSummaryLabel: 'Tujuan',
    cta: 'Kunci Harga & Jadwal via WhatsApp',
    subtext: 'Admin langsung merespon rincian Anda',
    properties: {
      kos: {
        label: 'Kos / Studio',
        subtitle: '1 ruangan, barang pribadi',
        fleet: 'Blind Van / Pick-up Box',
        crew: '2 Orang',
      },
      rumah1: {
        label: 'Rumah 1–2 Kamar',
        subtitle: 'Perabot keluarga standar',
        fleet: 'Truk Engkel Box (4 Roda)',
        crew: '3 – 4 Orang',
      },
      rumah2: {
        label: 'Rumah 3+ Kamar',
        subtitle: 'Isi rumah penuh & elektronik',
        fleet: 'Truk CDD Box (6 Roda)',
        crew: '4 – 5 Orang',
      },
      kantor: {
        label: 'Kantor / Ruko',
        subtitle: 'Meja kerja, arsip & perangkat',
        fleet: 'Truk Engkel / CDD Box',
        crew: '4 – 6 Orang',
      },
    },
    routes: {
      dalam_kota: {
        label: 'Dalam Kota Semarang & Sekitarnya',
        segmentLabel: 'Dalam Kota',
        hint: 'Ungaran, Mranggen, Kaliwungu, dan seluruh kecamatan Semarang.',
      },
      jateng_diy: {
        label: 'Jawa Tengah & DIY',
        segmentLabel: 'Jateng–DIY',
        hint: 'Solo, Jogja, Magelang, Kudus, Pekalongan, Tegal.',
      },
      antar_provinsi: {
        label: 'Antar Provinsi',
        segmentLabel: 'Antar Provinsi',
        hint: 'Jabodetabek, Bandung, Surabaya, Malang. Rute lain? Tulis kota tujuan Anda.',
      },
    },
    message: {
      intro:
        'Halo *Geserin*, saya sudah menghitung simulasi di website dan ingin konsultasi pindahan:',
      property: 'Properti',
      route: 'Zona Rute',
      destination: 'Kota Tujuan',
      fleet: 'Armada',
      addons: 'Layanan Tambahan',
      date: 'Rencana Tanggal',
      estimate: 'Estimasi Web',
      emptyDestination: 'Belum diisi',
      emptyDate: 'Belum ditentukan',
      outro: 'Mohon info ketersediaan jadwal dan langkah selanjutnya. Terima kasih!',
    },
  },

  process: {
    eyebrow: 'Alur Kerja Sistematis',
    title: '4 Langkah Pindahan Tanpa Ribet',
    order: ['consult', 'lock', 'load', 'deliver'],
    steps: {
      consult: {
        title: 'Konsultasi & Cek Barang',
        description:
          'Kirim foto/video barang via WhatsApp atau jadwalkan survei gratis ke lokasi Anda di Semarang untuk menghitung kebutuhan armada.',
      },
      lock: {
        title: 'Kunci Jadwal & Harga',
        description:
          'Terima penawaran resmi yang transparan. Pilih tanggal dan jam kedatangan tim sesuai kenyamanan Anda.',
      },
      load: {
        title: 'Packing & Muat Armada',
        description:
          'Tim tiba tepat waktu membawa material kemas, membongkar furnitur, melabeli boks, dan menata barang ke dalam armada.',
      },
      deliver: {
        title: 'Antar & Tata di Lokasi Baru',
        description:
          'Barang diturunkan sesuai label ruangan, furnitur dirakit kembali, dan dicek bersama Anda hingga seluruhnya selesai.',
      },
    },
  },

  coverage: {
    eyebrow: 'Jangkauan Operasional',
    title: 'Berbasis di Semarang, Melayani Dalam Kota & Antar-Provinsi',
    description:
      'Kru dan armada yang mengerjakan setiap pindahan berangkat dari Semarang. Dalam kota, antar kabupaten, atau lintas provinsi—rutenya kami hitung terbuka sejak awal.',
    order: ['semarang', 'jateng', 'antar'],
    areas: {
      semarang: { title: 'Dalam Kota Semarang', subtitle: 'Same-day & jadwal harian' },
      jateng: { title: 'Jawa Tengah & DIY', subtitle: 'Rute reguler antar-kota' },
      antar: { title: 'Antar Provinsi', subtitle: 'Armada jarak jauh' },
    },
    fallbackTitle: 'Rute Anda tidak ada di daftar?',
    fallbackDescription: 'Sampaikan lokasi asal & tujuan, admin kami hitung rutenya.',
    mapTitle: 'Geserin di Semarang',
    mapCta: 'Tampilkan Peta',
    mapNote: 'Peta interaktif dari Google Maps',
    mapFrameTitle: 'Peta lokasi Geserin di Semarang',
  },

  faq: {
    eyebrow: 'Pertanyaan Umum',
    title: 'Sering Ditanyakan Calon Pelanggan',
    items: [
      {
        id: 'material-packing',
        question: 'Apakah kardus, bubble wrap, dan lakban sudah disediakan oleh Geserin?',
        answer:
          'Ya. Jika Anda memilih paket Terima Beres (Full Packing), seluruh material mulai dari kardus gelombang ganda, bubble wrap, stretch film, hingga selimut pelindung furnitur sudah kami sediakan dan kerjakan di lokasi. Anda tidak perlu berbelanja material kemas sendiri.',
      },
      {
        id: 'cuaca-hujan',
        question: 'Bagaimana jika cuaca hujan saat proses pindahan berlangsung?',
        answer:
          'Geserin memiliki armada box tertutup dan open box. Untuk barang yang sensitif terhadap hujan atau debu—seperti elektronik, kasur, dan dokumen—sampaikan saat konsultasi agar admin menjadwalkan unit box tertutup sesuai ketersediaan armada dan rute Anda. Pada paket Full Packing, barang juga dibungkus material pelindung sebelum dimuat.',
      },
      {
        id: 'luar-kota',
        question: 'Apakah Geserin melayani pindahan luar kota dari Semarang?',
        answer:
          'Tentu. Selain rute dalam kota Semarang (Tembalang, Banyumanik, Ngaliyan, Pedurungan, Semarang Barat/Timur/Tengah), kami rutin melayani rute Jawa Tengah & DIY (Solo, Jogja, Magelang, Kudus, Tegal) serta antar-provinsi ke Jabodetabek, Bandung, dan Surabaya.',
      },
      {
        id: 'lead-time',
        question: 'Berapa hari sebelumnya saya harus melakukan pemesanan?',
        answer:
          'Untuk pindahan rumah penuh atau kantor, kami menyarankan pemesanan minimal 3–5 hari sebelum hari-H agar jadwal armada dan kru dapat dikunci. Namun untuk pindahan mendadak dalam kota, silakan hubungi WhatsApp kami untuk cek ketersediaan armada same-day.',
      },
      {
        id: 'barang-pecah-belah',
        question: 'Bagaimana keamanan barang pecah belah dan elektronik?',
        answer:
          'Barang pecah belah dan elektronik dibungkus bubble wrap berlapis, diberi label FRAGILE, lalu ditempatkan di posisi khusus agar tidak tertindih. Jumlah kardus dan barang dicatat saat muat dan bongkar sebagai inventaris bersama.',
      },
      {
        id: 'tambah-kru',
        question: 'Apakah bisa menambah kru atau armada sesuai kebutuhan?',
        answer:
          'Bisa. Kebutuhan kru dan armada disesuaikan dengan volume barang Anda, termasuk bila lokasi lama atau baru memiliki tangga, lift terbatas, atau akses parkir yang sempit. Sampaikan kondisinya saat konsultasi atau survei gratis agar tim yang datang sudah lengkap.',
      },
    ],
    helpTitle: 'Masih ada pertanyaan lain?',
    helpDescription: 'Admin kami siap bantu memilih paket dan jadwal yang paling pas.',
  },

  reviews: {
    eyebrow: 'Ulasan Pelanggan',
    title: 'Apa kata pelanggan Geserin',
    description:
      'Ulasan asli dari pelanggan yang pindah bersama kami di Semarang, diambil langsung dari Google.',
    ratingOutOfFive: 'dari 5',
    countSuffix: 'ulasan di Google',
    sourceLabel: 'Ulasan dari Google',
    viewAllLabel: 'Lihat semua ulasan',
    starsAria: '{rating} dari 5 bintang',
  },

  summary: {
    label: 'Ringkasan',
    homeLead:
      'Geserin adalah jasa pindah rumah, kos, apartemen, dan kantor di Semarang dengan full packing, bongkar pasang furnitur, dan harga tetap di awal.',
    localPrices:
      'Pindahan kos mulai {kos}, rumah 1–2 kamar {rumah1}, dan rumah 3 kamar ke atas {rumah2}.',
    routePrices:
      'Untuk rute ini, pindahan kos mulai {min} dan rumah keluarga penuh sampai {max}.',
    routeQuote:
      'Untuk rute ini, biaya dihitung menurut tujuan dan volume barang — minta penawaran tertulis lewat WhatsApp.',
    coverage: 'Melayani {areas}. Buka 24 jam, konsultasi dan survei gratis.',
  },

  footer: {
    aboutLabel: 'Tentang Kami',
    tagline:
      'Partner pindahan rumah, kos, apartemen, dan kantor berbasis di Semarang. Mengutamakan keamanan barang, ketepatan waktu, dan harga yang jujur sejak awal.',
    serviceLine: 'Jasa Pindahan & Packing Profesional Semarang',
    contactHeading: 'Operasional & Kontak',
    mapsLabel: 'Lihat profil Google Maps',
    hours: 'Buka 24 Jam Setiap Hari',
    copyright: '© {year} Geserin (geserin.com). Hak Cipta Dilindungi.',
    operatedBy: 'Dijalankan oleh {legalName}',
    bottomLine: 'Jasa Pindahan & Packing Profesional Semarang • Jawa Tengah • Antar-Kota',
  },

  notFound: {
    title: 'Halaman tidak ditemukan',
    description:
      'Tautan yang Anda buka mungkin sudah dipindahkan. Kembali ke beranda, atau langsung tanyakan kebutuhan pindahan Anda ke admin kami.',
  },

  review: {
    metaTitle: 'Beri Ulasan Geserin di Google',
    metaDescription:
      'Terima kasih sudah mempercayakan pindahan Anda ke Geserin. Luangkan 30 detik untuk menulis ulasan di Google—ulasan Anda membantu warga Semarang lain menemukan jasa pindahan yang bisa dipercaya.',
    ogImageAlt: 'Geserin — beri ulasan di Google',
    eyebrow: 'Ulasan Pelanggan',
    title: 'Terima kasih sudah pindah bersama Geserin',
    description:
      'Ulasan singkat Anda membantu warga Semarang lain menemukan jasa pindahan yang bisa dipercaya. Butuh waktu kurang dari satu menit.',
    cta: 'Tulis Ulasan di Google',
    note: 'Tombol ini membuka formulir ulasan Google Maps untuk Geserin.',
  },
};
