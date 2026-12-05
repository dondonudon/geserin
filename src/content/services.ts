import { ROUTE_ORDER } from '@/config/routes';
import type { CorridorId, ServiceId } from '@/i18n/types';
import type { CopyBlock, FaqEntry, HeroBlock, IncludedBlock, IntroBlock } from './types';

/**
 * Long-form content for the Indonesian service pages.
 *
 * Why this lives outside `src/i18n/`:
 * the dictionaries hold *interface chrome* (labels, buttons, navigation) and
 * must stay structurally identical in both languages. These pages are
 * long-form, Indonesian-only landing copy — EN service pages do not exist yet,
 * so forcing them through `Dictionary` would either break the EN contract or
 * bloat it with copy no English route renders.
 *
 * Rules for editing:
 * - Keep the money ranges aligned with `src/config/pricing.ts`. Numbers are
 *   stored as integers and formatted by `formatIDRRange`, so a price change is
 *   made in one place.
 * - One page = one intent. Do not repeat the same paragraph across pages; the
 *   shared sections (packages, estimator, process, coverage) already carry the
 *   boilerplate.
 */

export interface ServiceContent {
  id: ServiceId;
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  /** schema.org `Service.serviceType`. */
  serviceType: string;
  /**
   * Qualitative opening sentence of the answer-first summary. Numbers are added
   * by `localSummary()` from `pricing.ts` — never type a price here.
   */
  summaryLead: string;
  /**
   * Replaces the summary paragraph when the page has no property-price sentence
   * to append (packing is an add-on, not a move with a published band).
   */
  summaryOverride?: string;
  /**
   * `false` on pages where the property packages are the wrong cross-sell
   * (packing), so the shared package grid is omitted.
   */
  showPackages?: boolean;
  /** H2 above the page-specific FAQ accordion. */
  faqTitle: string;
  /**
   * Copy for the hero price block. The numbers are derived from `pricing.ts`
   * by `serviceEstimate()` — never paste a rupiah figure in this file.
   */
  estimate: {
    label: string;
    note: string;
  };
  hero: HeroBlock;
  intro: IntroBlock;
  included: IncludedBlock;
  faq: readonly FaqEntry[];
  related: readonly ServiceId[];
  /**
   * Set only on the inter-city hub, so it links out to every route page.
   * Route pages are spokes; without this grid nothing points at them except
   * the sitemap.
   */
  routeLinks?: readonly CorridorId[];
}

export const SERVICE_CONTENT: Record<ServiceId, ServiceContent> = {
  rumah: {
    id: 'rumah',
    meta: {
      title: 'Jasa Pindah Rumah Semarang — Terima Beres | Geserin',
      description:
        'Jasa pindah rumah Semarang dengan full packing, bongkar pasang furnitur, dan harga pasti di awal. Kru terlatih, armada box tertutup, survei gratis.',
      keywords: [
        'jasa pindah rumah semarang',
        'jasa pindahan rumah semarang',
        'biaya pindah rumah semarang',
        'jasa packing rumah semarang',
        'pindahan rumah terima beres',
      ],
    },
    serviceType: 'Jasa Pindah Rumah',
    summaryLead: 'Jasa pindah rumah di Semarang dengan full packing dan bongkar pasang furnitur, dikerjakan kru yang sama dari pemuatan sampai penataan.',
    faqTitle: 'Pertanyaan seputar jasa pindah rumah',
    estimate: {
      label: 'Estimasi dalam kota Semarang',
      note: 'Dari rumah 1–2 kamar sampai rumah 3 kamar ke atas, termasuk armada, kru, dan material packing dasar.',
    },
    hero: {
      eyebrow: 'Rumah 1–4 Kamar & Barang Keluarga',
      h1: 'Jasa Pindah Rumah Semarang, Terima Beres Sampai Tata Ulang',
      lead:
        'Seluruh isi rumah—dari lemari pakaian sampai pecah belah dapur—dikemas, diangkut, dan ditata ulang oleh satu tim yang sama. Anda cukup menunjuk lokasi baru; sisanya kami kerjakan dalam satu hari kerja.',
      bullets: [
        {
          title: 'Full packing material disediakan',
          body: 'Kardus gelombang ganda, bubble wrap, stretch film, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Bongkar pasang furnitur besar',
          body: 'Lemari 2–4 pintu, dipan, dan meja kerja dirakit kembali oleh teknisi.',
        },
        {
          title: 'Harga dikunci sebelum hari-H',
          body: 'Rincian armada, kru, dan material disepakati di awal, bukan ditagih belakangan.',
        },
      ],
    },
    intro: {
      title: 'Pindahan rumah di Semarang tanpa drama tambahan biaya',
      paragraphs: [
        'Pindahan rumah jarang sesederhana memindahkan barang. Ada furnitur yang harus dibongkar, pecah belah yang harus dibungkus satu per satu, dan label ruangan yang menentukan seberapa cepat rumah baru bisa ditinggali. Geserin menangani ketiganya dalam satu alur kerja, bukan tiga vendor terpisah.',
        'Untuk rumah 1–2 kamar di Banyumanik, Tembalang, atau Pedurungan, satu truk engkel box dengan 3–4 kru biasanya selesai dalam sehari. Rumah 3 kamar ke atas memakai truk CDD box dengan 4–5 kru dan material packing penuh. Estimasi dalam kota Semarang mulai Rp 1,3 juta untuk rumah kecil dan Rp 1,95 juta untuk rumah keluarga.',
      ],
      highlights: [
        {
          title: 'Satu tim, satu penanggung jawab',
          body: 'Kru yang sama mengemas, memuat, mengantar, dan menata. Tidak ada serah-terima antar vendor yang rawan barang tertukar.',
        },
        {
          title: 'Pecah belah dibungkus per item',
          body: 'Gelas, piring, dan peralatan dapur dibungkus bubble wrap lalu disusun dalam kardus berlabel agar tidak ditumpuk.',
        },
        {
          title: 'Furnitur dirakit kembali di posisi Anda',
          body: 'Ranjang, lemari, dan meja kerja dipasang ulang di lokasi baru sesuai denah yang Anda tentukan.',
        },
        {
          title: 'Pengecekan bersama sebelum tim pulang',
          body: 'Jumlah boks dan kondisi furnitur dicocokkan dengan daftar inventaris, lalu Anda menandatangani serah terima.',
        },
      ],
    },
    included: {
      title: 'Yang sudah termasuk dalam jasa pindah rumah',
      description:
        'Tidak ada item kejutan di tengah proses. Enam hal berikut selalu masuk dalam penawaran rumah keluarga.',
      items: [
        {
          title: 'Survei atau konsultasi barang',
          body: 'Kirim foto atau video isi rumah via WhatsApp, atau jadwalkan survei gratis di area Semarang.',
        },
        {
          title: 'Material kemas lengkap',
          body: 'Kardus, bubble wrap, stretch film, lakban, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Pembongkaran furnitur',
          body: 'Lemari, dipan, meja, dan rak dibongkar dengan alat yang sesuai agar tidak rusak.',
        },
        {
          title: 'Pemuatan & penataan muatan',
          body: 'Barang berat di bawah, pecah belah di posisi terlindung, dan ruang kosong diisi bantalan.',
        },
        {
          title: 'Pengangkutan ke lokasi baru',
          body: 'Armada box tertutup untuk barang yang sensitif terhadap hujan dan debu.',
        },
        {
          title: 'Penataan & serah terima',
          body: 'Furnitur dirakit, boks diletakkan per ruangan, lalu dicek bersama Anda.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya jasa pindah rumah di Semarang?',
        answer:
          'Untuk dalam kota Semarang, rumah 1–2 kamar umumnya berada di rentang Rp 1,3–1,6 juta, sedangkan rumah 3 kamar ke atas Rp 1,95–2,5 juta. Angka ini sudah mencakup armada, kru, dan material packing dasar. Harga final dikunci setelah daftar barang atau survei.',
      },
      {
        id: 'kardus',
        question: 'Apakah saya perlu menyiapkan kardus sendiri?',
        answer:
          'Tidak. Pada paket Terima Beres, seluruh material kemas kami sediakan dan kerjakan di lokasi. Jika Anda ingin mengemas sendiri sebagian barang untuk menekan biaya, sampaikan saat konsultasi—penawaran akan disesuaikan.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama proses pindahan rumah biasanya?',
        answer:
          'Rumah 1–2 kamar dengan full packing umumnya selesai 6–8 jam. Rumah 3 kamar ke atas bisa memakan satu hari penuh, atau dua hari bila volume sangat besar. Tim mulai pagi agar penataan di lokasi baru tidak terburu-buru.',
      },
      {
        id: 'elektronik',
        question: 'Apakah barang elektronik dan pecah belah aman?',
        answer:
          'TV, kulkas, dan mesin cuci dibungkus moving blanket dan diikat pada posisi tegak. Pecah belah dibungkus per item dan diberi label khusus. Untuk barang bernilai tinggi, sampaikan lebih awal agar kami siapkan proteksi tambahan.',
      },
      {
        id: 'area',
        question: 'Area mana saja yang dilayani untuk pindah rumah?',
        answer:
          'Seluruh 16 kecamatan Kota Semarang, ditambah Ungaran, Mranggen, dan Kaliwungu. Untuk luar kota, kami melayani rute Jawa Tengah–DIY serta antar provinsi seperti Jabodetabek, Bandung, Surabaya, dan Malang.',
      },
    ],
    related: ['kantor', 'kos', 'apartemen'],
  },

  kantor: {
    id: 'kantor',
    meta: {
      title: 'Jasa Pindah Kantor Semarang — Relokasi Rapi | Geserin',
      description:
        'Relokasi kantor, ruko, klinik, dan gudang di Semarang tanpa menghentikan operasional. Label per divisi, proteksi IT & arsip, jadwal malam atau akhir pekan.',
      keywords: [
        'jasa pindah kantor semarang',
        'jasa pindahan kantor semarang',
        'relokasi kantor semarang',
        'jasa pindah ruko semarang',
        'biaya pindah kantor semarang',
      ],
    },
    serviceType: 'Jasa Pindah Kantor',
    summaryLead: 'Jasa pindah kantor dan ruko di Semarang yang bisa dijadwalkan di luar jam kerja agar operasional tidak berhenti.',
    faqTitle: 'Pertanyaan seputar relokasi kantor',
    estimate: {
      label: 'Penawaran sesuai volume meja & arsip',
      note: 'Dari ruko dan kantor kecil sampai kantor 15–40 meja kerja, termasuk armada, kru, dan material packing dasar.',
    },
    hero: {
      eyebrow: 'Kantor, Ruko, Klinik & Gudang',
      h1: 'Jasa Pindah Kantor Semarang Tanpa Menghentikan Operasional',
      lead:
        'Relokasi kantor paling mahal bukan biaya angkutnya, melainkan hari kerja yang hilang. Geserin menyusun jadwal bertahap—termasuk malam hari dan akhir pekan—sehingga tim Anda hanya berhenti bekerja selama yang benar-benar diperlukan.',
      bullets: [
        {
          title: 'Jadwal malam & akhir pekan',
          body: 'Pindah saat kantor tutup agar Senin pagi tim sudah bisa bekerja.',
        },
        {
          title: 'Label per divisi & meja kerja',
          body: 'Setiap kabel, monitor, dan arsip diberi kode tujuan agar mudah dipasang kembali.',
        },
        {
          title: 'Proteksi perangkat IT & arsip',
          body: 'Monitor, CPU, dan server dibungkus anti-statis dan diangkut terpisah dari furnitur.',
        },
      ],
    },
    intro: {
      title: 'Relokasi kantor Semarang yang terukur, bukan serabutan',
      paragraphs: [
        'Kantor bukan rumah yang diperbesar. Ada meja kerja yang saling terhubung kabel, arsip yang urutan raknya harus dipertahankan, dan perangkat IT yang tidak boleh terguncang. Kami menyusun rencana per divisi sebelum hari-H: apa yang dibongkar malam sebelumnya, apa yang dipindah pagi, dan apa yang harus menyala lebih dulu di lokasi baru.',
        'Untuk ruko atau kantor kecil di Semarang Tengah dan Gajahmungkur, satu truk engkel box dengan 4 kru biasanya cukup. Kantor dengan 15–40 meja kerja memakai CDD box dan tim 5–6 orang. Biaya pindah kantor kami hitung per volume meja, arsip, dan perangkat — kirim daftar inventaris lewat WhatsApp untuk penawaran tertulis. Penawaran resmi dan invoice perusahaan tersedia untuk kebutuhan pengadaan Anda.',
      ],
      highlights: [
        {
          title: 'Rencana per divisi, bukan per barang',
          body: 'Daftar inventaris disusun mengikuti struktur tim Anda, sehingga penataan di lokasi baru mengikuti pembagian kerja yang sudah ada.',
        },
        {
          title: 'Perangkat IT diangkut terpisah',
          body: 'Monitor dan CPU dibungkus anti-statis, diberi nomor aset, dan dimuat di rak khusus—bukan ditumpuk bersama kursi.',
        },
        {
          title: 'Arsip tetap dalam urutan rak',
          body: 'Boks arsip diberi nomor rak dan baris agar tidak perlu disortir ulang setelah tiba.',
        },
        {
          title: 'Serah terima per ruangan',
          body: 'Penanggung jawab tiap divisi mengecek ruangannya sendiri sebelum tim kami meninggalkan lokasi.',
        },
      ],
    },
    included: {
      title: 'Cakupan relokasi kantor',
      description:
        'Disusun agar pengadaan, tim IT, dan pemilik bisnis tahu persis apa yang dikerjakan dan apa yang tetap menjadi tanggung jawab internal.',
      items: [
        {
          title: 'Survei lokasi & denah tujuan',
          body: 'Kami ukur volume, akses lift, dan titik parkir armada di kedua lokasi.',
        },
        {
          title: 'Jadwal bertahap',
          body: 'Pembongkaran malam hari, pemindahan akhir pekan, atau bertahap per lantai.',
        },
        {
          title: 'Packing perangkat & dokumen',
          body: 'Perangkat IT, arsip, dan barang pecah belah dikemas dengan material yang berbeda.',
        },
        {
          title: 'Pembongkaran & perakitan meja',
          body: 'Meja partisi, lemari arsip, dan rak dibongkar lalu dirakit ulang di lokasi baru.',
        },
        {
          title: 'Labeling & inventaris',
          body: 'Kode divisi, nomor ruangan, dan nomor aset dicetak dan ditempel sebelum dimuat.',
        },
        {
          title: 'Dokumen & invoice resmi',
          body: 'Penawaran, berita acara serah terima, dan invoice atas nama perusahaan.',
        },
      ],
    },
    faq: [
      {
        id: 'jadwal',
        question: 'Bisakah pindah kantor dilakukan malam hari atau akhir pekan?',
        answer:
          'Bisa. Sebagian besar klien korporat memilih Jumat malam hingga Sabtu agar Senin pagi operasional sudah normal. Sampaikan tanggal target saat konsultasi karena slot malam dan akhir pekan lebih cepat penuh.',
      },
      {
        id: 'it',
        question: 'Bagaimana perangkat IT dan server ditangani?',
        answer:
          'Monitor dan CPU dibungkus material anti-statis, diberi label nomor aset, dan dimuat di rak terpisah. Untuk server dan perangkat jaringan, koordinasikan dengan tim IT Anda agar urutan mematikan dan menyalakan perangkat tetap aman.',
      },
      {
        id: 'invoice',
        question: 'Apakah tersedia invoice dan dokumen penawaran resmi?',
        answer:
          'Ya. Kami menerbitkan penawaran resmi, berita acara serah terima, dan invoice atas nama perusahaan untuk keperluan pengadaan dan pembukuan.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama relokasi kantor 20 meja kerja?',
        answer:
          'Dengan persiapan malam sebelumnya, pemindahan dan penataan biasanya selesai dalam satu hari penuh. Kantor di atas 40 meja kerja atau dengan gudang arsip besar kami bagi menjadi dua tahap.',
      },
      {
        id: 'gudang',
        question: 'Apakah melayani relokasi gudang dan klinik?',
        answer:
          'Ya. Gudang, klinik, laboratorium kecil, dan ruang praktik termasuk cakupan kami, dengan perhatian khusus pada barang yang memerlukan suhu atau perlakuan tertentu.',
      },
    ],
    related: ['rumah', 'apartemen', 'antar-kota'],
  },

  kos: {
    id: 'kos',
    meta: {
      title: 'Jasa Pindah Kos Semarang — Mulai Rp 650 Ribu | Geserin',
      description:
        'Pindahan kos, studio, dan kamar sewa di Semarang dengan blind van, dua kru, dan kardus gratis. Cocok untuk mahasiswa dan pekerja yang pindah cepat.',
      keywords: [
        'jasa pindah kos semarang',
        'jasa pindahan kos semarang',
        'pindahan kos murah semarang',
        'jasa angkut kos semarang',
        'pindah kamar kos tembalang',
      ],
    },
    serviceType: 'Jasa Pindah Kos',
    summaryLead: 'Jasa pindah kos dan kamar sewa di Semarang, termasuk angkut turun dari lantai atas dan blind van untuk gang sempit.',
    faqTitle: 'Pertanyaan seputar pindah kos & studio',
    estimate: {
      label: 'Estimasi dalam kota Semarang',
      note: 'Satu trip blind van dengan dua kru untuk isi satu kamar kos atau studio, termasuk lima kardus dan stretch film.',
    },
    hero: {
      eyebrow: 'Kos, Studio & Kamar Sewa',
      h1: 'Jasa Pindah Kos Semarang, Cepat dan Tanpa Ribet',
      lead:
        'Pindahan kos biasanya mendadak—kontrak habis, kampus pindah semester, atau dapat kerja di kota lain. Satu blind van, dua kru, dan setengah hari kerja sudah cukup untuk memindahkan seluruh isi kamar Anda.',
      bullets: [
        {
          title: 'Mulai Rp 650 ribu dalam kota',
          body: 'Armada blind van atau pick-up box dipilih sesuai jumlah barang.',
        },
        {
          title: 'Gratis kardus & stretch film',
          body: 'Lima kardus standar untuk pakaian, buku, dan barang kecil.',
        },
        {
          title: 'Diantar sampai ke dalam kamar',
          body: 'Bukan hanya diturunkan di depan kos atau gerbang perumahan.',
        },
      ],
    },
    intro: {
      title: 'Pindahan kos di Semarang dalam hitungan jam',
      paragraphs: [
        'Isi satu kamar kos umumnya tidak butuh truk besar. Yang dibutuhkan adalah armada yang bisa masuk gang, kru yang tidak membuang waktu, dan harga yang jelas sejak awal. Blind van kami muat untuk kasur single, lemari kecil, meja belajar, koper, dan 5–8 kardus—cukup untuk mayoritas kamar kos dan studio.',
        'Area kampus seperti Tembalang, Banyumanik, dan Pedurungan adalah rute harian kami, jadi penjadwalan bisa dilakukan bahkan untuk besok. Untuk pindahan kos yang hanya membawa koper dan kardus tanpa furnitur, sampaikan saat konsultasi agar penawaran bisa lebih ringan.',
      ],
      highlights: [
        {
          title: 'Armada muat gang sempit',
          body: 'Blind van dan pick-up box lebih mudah masuk area kos daripada truk besar.',
        },
        {
          title: 'Dua kru, tanpa Anda angkat sendiri',
          body: 'Kru menaikkan dan menurunkan barang sampai ke dalam unit atau kamar.',
        },
        {
          title: 'Bisa dijadwalkan besok',
          body: 'Untuk rute dalam kota Semarang, ketersediaan armada biasanya masih terbuka.',
        },
        {
          title: 'Harga flat per trip',
          body: 'Tidak ada tambahan biaya per lantai atau per kardus di luar kesepakatan.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk dalam pindah kos',
      description:
        'Paket paling ringkas yang kami sediakan. Jika barang Anda lebih banyak, admin akan menawarkan armada yang lebih besar sebelum booking.',
      items: [
        {
          title: 'Blind van atau pick-up box',
          body: 'Dipilih sesuai volume barang dan akses ke lokasi asal maupun tujuan.',
        },
        {
          title: 'Dua kru angkut',
          body: 'Menaikkan barang dari kamar lama dan menurunkannya di kamar baru.',
        },
        {
          title: 'Lima kardus standar',
          body: 'Untuk pakaian, buku, alat tulis, dan barang kecil lainnya.',
        },
        {
          title: 'Stretch film',
          body: 'Untuk mengikat kardus dan menjaga laci atau rak tetap tertutup.',
        },
        {
          title: 'Bongkar pasang ringan',
          body: 'Rak sederhana dan dipan knock-down bila diperlukan.',
        },
        {
          title: 'Pengangkutan dalam kota',
          body: 'Seluruh kecamatan Semarang, Ungaran, Mranggen, dan Kaliwungu.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah kos di Semarang?',
        answer:
          'Mulai Rp 650 ribu untuk satu trip dalam kota dengan blind van dan dua kru. Jika membawa furnitur besar atau barang lebih dari satu kamar, harga menyesuaikan volume. Simulasi biaya di halaman ini memberi rentang awal.',
      },
      {
        id: 'mendadak',
        question: 'Apakah bisa pindah kos besok atau hari ini?',
        answer:
          'Untuk rute dalam kota Semarang, sering bisa. Kirim daftar barang dan lokasi asal-tujuan via WhatsApp; admin akan mengecek ketersediaan armada terdekat. Untuk akhir bulan—periode tersibuk—sebaiknya pesan 2–3 hari sebelumnya.',
      },
      {
        id: 'sampai-dalam',
        question: 'Apakah barang saya diantar sampai ke dalam kamar?',
        answer:
          'Ya. Kru menurunkan barang sampai ke dalam unit atau kamar, bukan hanya di depan gerbang. Jika kos memiliki aturan jam angkut atau lift khusus, sampaikan agar tim menyesuaikan.',
      },
      {
        id: 'kardus',
        question: 'Apakah kardus benar-benar gratis?',
        answer:
          'Lima kardus standar dan stretch film termasuk dalam paket kos. Jika barang Anda lebih banyak, kardus tambahan tersedia dengan biaya terpisah yang disepakati sebelum hari-H.',
      },
      {
        id: 'luar-kota',
        question: 'Bisa pindah kos ke luar kota?',
        answer:
          'Bisa. Rute Semarang–Solo, Semarang–Jogja, dan Semarang–Jabodetabek termasuk yang sering kami layani, dengan estimasi mulai Rp 1,5 juta untuk Jawa Tengah–DIY.',
      },
    ],
    related: ['apartemen', 'rumah', 'murah'],
  },

  apartemen: {
    id: 'apartemen',
    meta: {
      title: 'Jasa Pindah Apartemen Semarang — Handling Lift | Geserin',
      description:
        'Pindahan apartemen dan kondominium di Semarang dengan pengurusan lift, loading dock, dan proteksi koridor. Studio sampai 3 kamar tidur, kru berpengalaman.',
      keywords: [
        'jasa pindah apartemen semarang',
        'jasa pindahan apartemen semarang',
        'pindahan apartemen murah semarang',
        'jasa angkut apartemen semarang',
        'pindah unit apartemen semarang',
      ],
    },
    serviceType: 'Jasa Pindah Apartemen',
    summaryLead: 'Jasa pindah apartemen di Semarang, termasuk pengurusan izin angkut ke pengelola gedung dan proteksi lift serta koridor.',
    faqTitle: 'Pertanyaan seputar pindah apartemen',
    estimate: {
      label: 'Estimasi dalam kota Semarang',
      note: 'Dari studio dan 1BR sampai unit 2–3BR dengan furnitur lengkap. Biaya lift atau deposit gedung, bila ada, dibayar terpisah ke pengelola.',
    },
    hero: {
      eyebrow: 'Apartemen & Kondominium',
      h1: 'Jasa Pindah Apartemen Semarang dengan Handling Lift & Loading Dock',
      lead:
        'Pindahan apartemen punya aturan main sendiri: jam angkut terbatas, lift harus dipesan, dan koridor tidak boleh lecet. Kami mengurus koordinasi itu dengan pengelola gedung agar barang Anda masuk tanpa denda atau teguran.',
      bullets: [
        {
          title: 'Koordinasi lift & loading dock',
          body: 'Kami ajukan jadwal angkut ke pengelola gedung sebelum hari-H.',
        },
        {
          title: 'Proteksi koridor & lift',
          body: 'Moving blanket dan corner guard dipasang di jalur angkut.',
        },
        {
          title: 'Cocok untuk studio sampai 3BR',
          body: 'Volume barang disesuaikan dengan tipe unit dan akses gedung.',
        },
      ],
    },
    intro: {
      title: 'Pindahan apartemen tanpa benturan aturan gedung',
      paragraphs: [
        'Di apartemen, kendala terbesar sering bukan barang, melainkan akses. Lift penumpang tidak boleh dipakai untuk barang berat, loading dock hanya terbuka pada jam tertentu, dan jaminan koridor kadang diberlakukan. Kami biasa mengurus ini: mengajukan surat izin angkut, memesan lift barang, dan memasang pelindung di jalur yang dilalui.',
        'Untuk unit studio dan 1BR di kawasan Simpang Lima, Pandanaran, atau Tembalang, satu blind van dan dua kru biasanya cukup. Unit 2–3BR dengan furnitur lengkap memakai engkel box dengan 3–4 kru. Estimasi dalam kota mengikuti skala rumah, mulai Rp 1,3 juta untuk unit kecil.',
      ],
      highlights: [
        {
          title: 'Izin angkut diurus lebih dulu',
          body: 'Kami hubungi pengelola gedung untuk memastikan jadwal, lift, dan deposit bila ada.',
        },
        {
          title: 'Koridor dilindungi',
          body: 'Dinding, sudut lift, dan lantai jalur angkut dilapisi pelindung sebelum barang lewat.',
        },
        {
          title: 'Barang besar dibongkar di unit',
          body: 'Lemari dan dipan dibongkar di dalam unit agar tidak menyumbat koridor.',
        },
        {
          title: 'Penataan mengikuti denah unit',
          body: 'Boks diletakkan per ruangan sesuai fungsi, bukan ditumpuk di ruang tamu.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah apartemen',
      description:
        'Termasuk hal-hal administratif yang sering terlewat saat memesan jasa angkut biasa.',
      items: [
        {
          title: 'Survei akses & tipe unit',
          body: 'Kami cek lebar lift, tinggi pintu, dan titik parkir armada.',
        },
        {
          title: 'Pengajuan izin angkut',
          body: 'Koordinasi jadwal dan persyaratan dengan pengelola gedung.',
        },
        {
          title: 'Proteksi jalur angkut',
          body: 'Moving blanket, corner guard, dan pelindung lantai di jalur yang dilalui.',
        },
        {
          title: 'Packing & bongkar furnitur',
          body: 'Dikerjakan di dalam unit untuk menjaga koridor tetap lapang.',
        },
        {
          title: 'Pengangkutan & penataan',
          body: 'Barang diantar ke unit tujuan dan disusun per ruangan.',
        },
        {
          title: 'Pembersihan sisa material',
          body: 'Kardus dan bubble wrap bekas kami rapikan sebelum tim pulang.',
        },
      ],
    },
    faq: [
      {
        id: 'izin',
        question: 'Apakah Geserin mengurus izin angkut ke pengelola apartemen?',
        answer:
          'Ya, koordinasi dengan pengelola gedung termasuk layanan kami. Kami menanyakan jam angkut yang diizinkan, ketersediaan lift barang, dan deposit koridor bila ada, lalu menyesuaikan jadwal kru.',
      },
      {
        id: 'biaya',
        question: 'Berapa biaya pindah apartemen di Semarang?',
        answer:
          'Unit studio dan 1BR umumnya berada di rentang Rp 1,3–1,6 juta untuk dalam kota, sedangkan unit 2–3BR dengan furnitur lengkap Rp 1,95–2,5 juta. Biaya lift atau deposit gedung, bila ada, dibayarkan terpisah kepada pengelola.',
      },
      {
        id: 'jam-lift',
        question: 'Bagaimana jika lift hanya boleh dipakai di jam tertentu?',
        answer:
          'Kami menyesuaikan jadwal kru dengan slot lift yang diberikan gedung. Untuk slot pagi yang sempit, sebagian pembongkaran furnitur dikerjakan di unit pada hari sebelumnya.',
      },
      {
        id: 'koridor',
        question: 'Apakah lantai dan dinding koridor bisa lecet?',
        answer:
          'Kami memasang pelindung pada jalur angkut sebelum barang lewat. Jika gedung mensyaratkan jaminan koridor, kami bantu memastikan kondisi kembali bersih sebelum serah terima.',
      },
      {
        id: 'ke-rumah',
        question: 'Bisa pindah dari apartemen ke rumah?',
        answer:
          'Bisa, dan itu rute yang umum. Tim yang sama menangani pengangkutan dari unit apartemen lalu menata di rumah tujuan, termasuk merakit kembali furnitur.',
      },
    ],
    related: ['kos', 'rumah', 'kantor'],
  },

  murah: {
    id: 'murah',
    meta: {
      title: 'Jasa Pindah Murah Semarang — Harga Jelas | Geserin',
      description:
        'Pilihan jasa pindah murah Semarang dengan rincian biaya di awal: angkut standar mulai Rp 650 ribu atau paket terima beres. Tanpa biaya tambahan mendadak.',
      keywords: [
        'jasa pindah murah semarang',
        'jasa pindahan murah semarang',
        'harga jasa pindah semarang',
        'jasa angkut barang murah semarang',
        'sewa truk pindahan semarang',
      ],
    },
    serviceType: 'Jasa Pindah Hemat',
    summaryLead: 'Opsi pindah paling hemat di Semarang: transportasi dan tenaga angkat tanpa paket packing penuh, untuk barang yang sudah dikemas sendiri.',
    faqTitle: 'Pertanyaan seputar pindah murah',
    estimate: {
      label: 'Estimasi dalam kota Semarang',
      note: 'Dari angkut standar tanpa packing sampai paket terima beres untuk rumah kecil.',
    },
    hero: {
      eyebrow: 'Angkut Standar & Terima Beres',
      h1: 'Jasa Pindah Murah Semarang, Harga Jelas di Awal',
      lead:
        'Murah bukan berarti tanpa perlindungan, dan mahal belum tentu rapi. Kami menurunkan biaya dengan cara yang jujur: memilih armada sesuai volume, tidak menambah kru yang tidak perlu, dan menuliskan seluruh rincian sebelum hari-H.',
      bullets: [
        {
          title: 'Angkut standar mulai Rp 650 ribu',
          body: 'Tanpa packing—Anda mengemas sendiri, kami mengangkut.',
        },
        {
          title: 'Tanpa biaya per lantai',
          body: 'Tidak ada tambahan mendadak saat kru sudah berada di lokasi.',
        },
        {
          title: 'Bisa lebih hemat dengan packing sendiri',
          body: 'Sampaikan saat konsultasi agar penawaran disesuaikan.',
        },
      ],
    },
    intro: {
      title: 'Cara menekan biaya pindahan tanpa mengorbankan barang',
      paragraphs: [
        'Biaya pindahan di Semarang ditentukan oleh tiga hal: volume barang, jarak, dan seberapa banyak pekerjaan yang Anda kerjakan sendiri. Jika Anda sanggup mengemas pakaian dan barang kecil, biaya bisa turun cukup signifikan karena kru hanya fokus pada furnitur, pemuatan, dan pengangkutan.',
        'Sebaliknya, paket terima beres justru lebih hemat waktu untuk rumah dengan banyak pecah belah dan furnitur besar. Kami akan menunjukkan kedua opsi beserta selisihnya, lalu Anda memilih. Yang tidak kami lakukan adalah memasang harga rendah di awal lalu menambah biaya di lokasi.',
      ],
      highlights: [
        {
          title: 'Rincian biaya ditulis, bukan ditaksir lisan',
          body: 'Armada, jumlah kru, material, dan durasi tercantum dalam penawaran.',
        },
        {
          title: 'Armada dipilih sesuai volume',
          body: 'Blind van untuk barang sedikit, engkel atau CDD hanya bila memang perlu.',
        },
        {
          title: 'Packing sendiri diperbolehkan',
          body: 'Anda mengemas, kami memuat dan mengangkut dengan proteksi tetap.',
        },
        {
          title: 'Tidak ada biaya per lantai atau per kardus',
          body: 'Semua yang disepakati di awal adalah yang Anda bayar.',
        },
      ],
    },
    included: {
      title: 'Apa yang membuat harga tetap terkendali',
      description:
        'Enam keputusan di bawah ini yang membedakan penawaran hemat dari penawaran yang terlihat murah di awal.',
      items: [
        {
          title: 'Konsultasi volume via foto',
          body: 'Anda kirim foto barang; kami tentukan armada terkecil yang masih aman.',
        },
        {
          title: 'Opsi angkut standar',
          body: 'Tanpa material packing, cocok bila Anda sudah mengemas sendiri.',
        },
        {
          title: 'Opsi terima beres',
          body: 'Material dan jasa kemas disertakan bila waktu Anda lebih berharga.',
        },
        {
          title: 'Kru sesuai kebutuhan',
          body: 'Dua kru untuk barang sedikit; tambahan hanya bila volume menuntut.',
        },
        {
          title: 'Rute efisien',
          body: 'Kombinasi rute dalam satu hari untuk menekan biaya perjalanan.',
        },
        {
          title: 'Penawaran tertulis',
          body: 'Disepakati sebelum hari-H, tanpa perubahan sepihak.',
        },
      ],
    },
    faq: [
      {
        id: 'seberapa-murah',
        question: 'Seberapa murah jasa pindah di Semarang?',
        answer:
          'Untuk angkut standar dalam kota, harga mulai Rp 650 ribu. Paket terima beres dengan material lengkap mulai Rp 1,3 juta untuk rumah kecil. Selisih terbesar datang dari material packing dan jumlah kru.',
      },
      {
        id: 'beda-paket',
        question: 'Apa bedanya angkut standar dan terima beres?',
        answer:
          'Angkut standar berarti Anda mengemas sendiri; kru hanya memuat, mengangkut, dan menurunkan. Terima beres mencakup material, pengemasan, bongkar pasang furnitur, dan penataan di lokasi baru.',
      },
      {
        id: 'proteksi',
        question: 'Apakah harga murah berarti tanpa proteksi?',
        answer:
          'Tidak. Moving blanket dan pengikatan muatan tetap dipakai pada paket angkut standar. Yang tidak termasuk hanyalah material habis pakai seperti kardus dan bubble wrap.',
      },
      {
        id: 'tambahan',
        question: 'Apakah ada biaya tambahan di lokasi?',
        answer:
          'Tidak, selama daftar barang sesuai dengan yang disampaikan saat konsultasi. Jika ada barang tambahan di hari-H, biayanya disepakati sebelum kru mulai bekerja—bukan ditagih setelah selesai.',
      },
      {
        id: 'waktu',
        question: 'Bisakah dapat harga lebih murah di luar akhir bulan?',
        answer:
          'Akhir bulan dan akhir pekan adalah periode tersibuk. Jika tanggal pindahan fleksibel, memilih hari kerja di pertengahan bulan biasanya memberi ruang negosiasi jadwal dan harga.',
      },
    ],
    related: ['kos', 'rumah', 'antar-kota'],
  },

  'antar-kota': {
    id: 'antar-kota',
    meta: {
      title: 'Jasa Pindah Antar Kota dari Semarang | Geserin',
      description:
        'Pindahan antar kota dari Semarang ke Jabodetabek, Bandung, Surabaya, Solo, dan Jogja. Armada box tertutup, jadwal pasti, dan harga per rute di awal.',
      keywords: [
        'jasa pindah antar kota semarang',
        'jasa pindahan antar kota',
        'pindahan semarang jakarta',
        'jasa pindah luar kota semarang',
        'ekspedisi pindahan semarang',
      ],
    },
    serviceType: 'Jasa Pindah Antar Kota',
    summaryLead: 'Jasa pindah antar kota dari Semarang dengan armada box tertutup, muatan diikat ke rangka, dan jadwal tiba yang disepakati di awal.',
    faqTitle: 'Pertanyaan seputar pindah antar kota',
    estimate: {
      label: 'Estimasi berdasarkan rute & volume',
      note: 'Dari pindahan kos di Jawa Tengah–DIY sampai relokasi kantor ke luar provinsi.',
    },
    hero: {
      eyebrow: 'Jawa Tengah, Jabodetabek, Jawa Timur',
      h1: 'Jasa Pindah Antar Kota dari Semarang, Aman Sampai Tujuan',
      lead:
        'Pindahan jauh menambah satu risiko yang tidak ada di dalam kota: barang berada di jalan selama berjam-jam. Armada box tertutup, pengikatan muatan, dan jadwal yang tidak dikejar membuat barang Anda tiba dalam kondisi yang sama seperti saat dimuat.',
      bullets: [
        {
          title: 'Armada box tertutup',
          body: 'Barang terlindung dari hujan, debu, dan panas sepanjang rute.',
        },
        {
          title: 'Jadwal keberangkatan pasti',
          body: 'Anda tahu kapan barang dimuat dan kapan tiba di kota tujuan.',
        },
        {
          title: 'Harga per rute di awal',
          body: 'Jateng–DIY dan antar provinsi dihitung berbeda, transparan sejak awal.',
        },
      ],
    },
    intro: {
      title: 'Pindahan jauh yang tidak menambah kecemasan',
      paragraphs: [
        'Rute Semarang–Jakarta menempuh lebih dari 400 km, dan Semarang–Surabaya sekitar 300 km. Di perjalanan sepanjang itu, barang yang tidak diikat dengan benar akan bergeser, dan barang yang tidak terlindung akan terkena debu jalan. Kami memuat dengan urutan berat-di-bawah, mengisi celah dengan bantalan, dan mengikat muatan ke titik aman armada.',
        'Untuk rute Jawa Tengah–DIY seperti Solo, Jogja, dan Magelang, perjalanan umumnya selesai di hari yang sama. Rute antar provinsi biasanya memerlukan satu malam di jalan. Estimasi mulai Rp 1,5 juta untuk kos ke Jateng–DIY. Rute antar provinsi dihitung per tujuan dan volume — minta penawaran tertulis lewat WhatsApp.',
      ],
      highlights: [
        {
          title: 'Muatan diikat, bukan hanya ditumpuk',
          body: 'Titik ikat ke rangka armada mencegah barang bergeser saat menikung dan mengerem.',
        },
        {
          title: 'Barang sensitif hujan di dalam box',
          body: 'Tidak ada barang yang diangkut terbuka pada rute jauh.',
        },
        {
          title: 'Jadwal tiba dikomunikasikan',
          body: 'Admin memberi kabar saat armada berangkat dan saat mendekati kota tujuan.',
        },
        {
          title: 'Bongkar dan tata di kota tujuan',
          body: 'Kru yang sama menurunkan dan menata, tidak diserahkan ke pihak lain.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah antar kota',
      description:
        'Rute jauh diperlakukan berbeda dari pindahan dalam kota, terutama pada proteksi dan kepastian jadwal.',
      items: [
        {
          title: 'Konsultasi rute & volume',
          body: 'Kota asal, kota tujuan, dan daftar barang menentukan armada yang dipakai.',
        },
        {
          title: 'Packing untuk perjalanan jauh',
          body: 'Proteksi tambahan pada sudut furnitur dan barang pecah belah.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Barang diikat ke rangka armada dan celah diisi bantalan.',
        },
        {
          title: 'Armada box tertutup',
          body: 'Engkel box atau CDD box sesuai volume dan jarak tempuh.',
        },
        {
          title: 'Jadwal keberangkatan & tiba',
          body: 'Perkiraan waktu tempuh dan titik serah terima disepakati di awal.',
        },
        {
          title: 'Bongkar & penataan',
          body: 'Barang diturunkan dan disusun per ruangan di lokasi tujuan.',
        },
      ],
    },
    faq: [
      {
        id: 'rute',
        question: 'Kota tujuan mana saja yang dilayani dari Semarang?',
        answer:
          'Rute Jawa Tengah–DIY meliputi Solo, Yogyakarta, Magelang, Salatiga, Kudus, Pekalongan, dan Tegal. Antar provinsi mencakup Jabodetabek, Bandung, Surabaya, Malang, dan Bali. Kota lain tetap bisa—tulis tujuan Anda untuk penawaran.',
      },
      {
        id: 'jakarta',
        question: 'Berapa biaya pindah dari Semarang ke Jakarta?',
        answer:
          'Rute antar provinsi tidak kami patok tarifnya di website karena biayanya bergantung pada tujuan dan volume. Kirim daftar barang lewat WhatsApp untuk penawaran tertulis, sudah termasuk armada, kru, dan material packing dasar; harga final setelah daftar barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama barang tiba di kota tujuan?',
        answer:
          'Rute Jateng–DIY umumnya tiba di hari yang sama. Jabodetabek, Bandung, Surabaya, dan Malang biasanya memerlukan satu malam di jalan; Bali sekitar dua hari termasuk penyeberangan ferry, tergantung jadwal dan kondisi lalu lintas.',
      },
      {
        id: 'asuransi',
        question: 'Apakah barang diasuransikan selama perjalanan?',
        answer:
          'Setiap pengiriman memiliki jaminan perlindungan sesuai kesepakatan di penawaran. Untuk barang bernilai khusus, sampaikan nilainya saat konsultasi agar proteksi dan pencatatan inventaris disiapkan lebih detail.',
      },
      {
        id: 'gabung',
        question: 'Bisakah barang saya digabung dengan pengiriman lain?',
        answer:
          'Untuk barang sedikit, opsi muatan gabungan bisa menekan biaya. Namun jadwal tiba menjadi kurang pasti. Jika waktu lebih penting, kami sarankan armada khusus meski biayanya lebih tinggi.',
      },
    ],
    related: ['rumah', 'kantor', 'murah'],
    /**
     * The hub is the only page that lists the corridors, so nothing else on the
     * site would reach them — they would exist only in the sitemap.
     */
    routeLinks: ROUTE_ORDER,
  },
  packing: {
    id: 'packing',
    meta: {
      title: 'Jasa Packing Semarang — Pecah Belah & Packing Kayu | Geserin',
      description:
        'Jasa packing Semarang untuk barang pecah belah, elektronik, furnitur, dan packing kayu. Material tebal, kru datang ke lokasi, harga dihitung per volume.',
      keywords: [
        'jasa packing semarang',
        'jasa packing kayu semarang',
        'jasa packing barang semarang',
        'packing barang pindahan semarang',
        'jasa bungkus barang pindahan',
        'packing elektronik semarang',
      ],
    },
    serviceType: 'Jasa Packing Barang',
    summaryLead:
      'Jasa packing Semarang untuk barang pecah belah, elektronik, dan furnitur, dikerjakan kru yang sama dengan jasa pindah Geserin.',
    summaryOverride:
      'Jasa packing Semarang untuk barang pecah belah, elektronik, dan furnitur, dikerjakan kru yang sama dengan jasa pindah Geserin. Material tebal dan packing kayu tersedia; harga dihitung dari volume dan jenis barang.',
    faqTitle: 'Pertanyaan seputar jasa packing',
    estimate: {
      label: 'Estimasi packing',
      note: 'Dihitung dari volume dan jenis barang; kirim daftar barang untuk penawaran.',
    },
    hero: {
      eyebrow: 'Packing & crating · Semarang',
      h1: 'Jasa Packing Semarang, Barang Aman Sampai Tujuan',
      lead: 'Kardus tebal, bubble wrap, dan packing kayu untuk barang pecah belah, elektronik, dan furnitur. Kru datang ke lokasi, mencatat barang, dan menyerahkan semuanya siap dimuat.',
      bullets: [
        {
          title: 'Packing di lokasi, bukan di gudang',
          body: 'Kru mengemas di tempat Anda, sehingga barang tidak berpindah dua kali sebelum dimuat.',
        },
        {
          title: 'Packing kayu untuk barang rapuh',
          body: 'Peti dibuat sesuai ukuran barang untuk pecah belah, elektronik, atau barang bernilai.',
        },
        {
          title: 'Bisa packing saja',
          body: 'Tidak harus memakai armada Geserin; barang diserahkan siap dimuat.',
        },
      ],
    },
    intro: {
      title: 'Packing yang mengikuti cara barang Anda bergerak',
      paragraphs: [
        'Packing bukan sekadar memasukkan barang ke kardus. Barang pecah belah perlu lapisan tebal dan sekat, elektronik perlu pelindung benturan dan kelembapan, sedangkan furnitur perlu dibongkar sebagian dan dibungkus agar sudutnya tidak merusak barang lain. Kru Geserin memeriksa barang di lokasi sebelum menentukan material yang dipakai.',
        'Layanan ini bisa berdiri sendiri atau menyambung ke jasa pindah rumah dan jasa pindah kantor. Jika Anda hanya butuh barang dikemas, kru datang, mencatat, dan menyerahkan barang siap dimuat oleh armada yang sudah Anda siapkan. Jika Anda memakai jasa pindah Geserin, packing langsung terhubung ke bongkar muat dan pemasangan di lokasi tujuan.',
        'Packing kayu tersedia untuk barang yang tidak boleh tertumpuk atau mudah retak. Peti dibuat sesuai ukuran barang dan dilabeli; barang bernilai khusus dicatat dalam inventaris agar pengecekan di tujuan lebih mudah. Semua material dan volume kerja dihitung sebelum harga disepakati, bukan setelah barang selesai dikemas.',
      ],
      highlights: [
        {
          title: 'Datang ke lokasi',
          body: 'Kru mengemas di tempat, tidak memindahkan barang ke gudang.',
        },
        {
          title: 'Bukan satu ukuran',
          body: 'Material dan jumlah lapisan mengikuti jenis barang.',
        },
        {
          title: 'Bisa packing saja',
          body: 'Tanpa angkut jalan, tanpa biaya tambahan yang tidak dibutuhkan.',
        },
        {
          title: 'Lanjut ke pemasangan',
          body: 'Paket lengkap dengan jasa pindah yang sama.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk dalam jasa packing',
      description:
        'Packing dikerjakan di lokasi dengan material yang dibawa kru. Volume dan jenis barang menentukan jumlah material, bukan daftar paket yang kaku.',
      items: [
        {
          title: 'Pemeriksaan barang dan volume',
          body: 'Kru mencatat barang di lokasi untuk menentukan material dan perkiraan waktu kerja.',
        },
        {
          title: 'Kardus, bubble wrap, dan stretch film',
          body: 'Material tebal untuk pembungkusan per item, termasuk pita perekat dan sekat.',
        },
        {
          title: 'Pembungkusan barang pecah belah',
          body: 'Setiap item diberi lapisan dan sekat agar tidak saling bergesekan di dalam kardus.',
        },
        {
          title: 'Packing kayu',
          body: 'Peti dibuat untuk barang rapuh atau bernilai yang tidak boleh tertumpuk.',
        },
        {
          title: 'Pelabelan dan inventaris',
          body: 'Setiap kardus dan peti diberi label serta dicatat dalam daftar barang.',
        },
        {
          title: 'Koordinasi dengan kru angkut',
          body: 'Jika lanjut ke jasa pindah, barang diserahkan langsung ke kru yang sama.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya jasa packing Semarang?',
        answer:
          'Biaya dihitung dari volume barang, jenis material, dan kebutuhan packing kayu. Kirim daftar atau foto barang lewat WhatsApp; kami beri perkiraan volume dan penawaran sebelum kru datang, sehingga tidak ada biaya yang muncul setelah pekerjaan selesai.',
      },
      {
        id: 'packing-saja',
        question: 'Apakah bisa hanya packing tanpa angkut?',
        answer:
          'Bisa. Kru datang ke lokasi, mengemas barang, dan menyerahkan siap dimuat. Angkut bisa Anda atur sendiri atau lanjutkan dengan jasa pindah Geserin dalam satu jadwal.',
      },
      {
        id: 'kayu',
        question: 'Apakah tersedia packing kayu?',
        answer:
          'Ya. Peti kayu dibuat untuk barang rapuh, barang bernilai, atau barang yang tidak boleh tertumpuk. Ukuran dan jumlah peti disepakati dari hasil pemeriksaan barang, bukan dari daftar standar.',
      },
      {
        id: 'elektronik',
        question: 'Apakah elektronik dan barang pecah belah aman?',
        answer:
          'Barang pecah belah dibungkus per item dengan sekat, sedangkan elektronik memakai pelindung benturan dan kelembapan. Jika barang masih memiliki dus asli, dus tetap dipakai sebagai lapisan pertama agar bentuknya terjaga.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama proses packing?',
        answer:
          'Tergantung volume. Kamar kos atau studio biasanya selesai dalam satu kunjungan; rumah penuh atau kantor bisa butuh satu hari kerja penuh. Jadwal ditentukan setelah volume barang diketahui.',
      },
      {
        id: 'area',
        question: 'Area mana yang dilayani?',
        answer:
          'Semarang, Ungaran, Salatiga, Magelang, Kendal, dan Demak. Untuk luar area tersebut, packing bisa digabung dengan jasa pindah antar kota yang sudah menjangkau rute Jawa Tengah–DIY dan luar kota.',
      },
    ],
    related: ['rumah', 'kantor', 'antar-kota'],
    showPackages: false,
  },
};
