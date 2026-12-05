import type { CorridorId } from '@/i18n/types';
import type { FaqEntry, HeroBlock, IncludedBlock, IntroBlock } from './types';

/**
 * Long-form copy for the inter-city route pages.
 *
 * Rule for editing: every page must say something only that corridor can say —
 * distance, travel time, the specific road, the specific access problem. If a
 * paragraph could be copy-pasted onto another route, it belongs in the shared
 * sections instead, not here. Six near-identical pages would compete with each
 * other and help none of them.
 *
 * Prices are never typed here. `routeEstimate()` reads the corridor's zone from
 * `pricing.ts`, so the hero and the `Service` schema always match the estimator.
 */

export interface RouteContent {
  id: CorridorId;
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  /** schema.org `Service.serviceType`. */
  serviceType: string;
  /** Destination city as written in prose, e.g. "Jakarta" or "Yogyakarta". */
  destination: string;
  /**
   * Qualitative opening sentence of the answer-first summary. The price band is
   * added by `routeSummary()` from this corridor's pricing zone.
   */
  summaryLead: string;
  /** H2 above the page-specific FAQ accordion. */
  faqTitle: string;
  estimate: {
    label: string;
    note: string;
  };
  /**
   * Scannable route summary rendered directly under the hero. These are the
   * four questions every caller asks first — how far, how long, which road,
   * which truck — so they get a strip of their own instead of being buried in
   * prose.
   */
  facts: readonly { label: string; value: string }[];
  hero: HeroBlock;
  intro: IntroBlock;
  included: IncludedBlock;
  faq: readonly FaqEntry[];
  related: readonly CorridorId[];
}

export const ROUTE_CONTENT: Record<CorridorId, RouteContent> = {
  jakarta: {
    id: 'jakarta',
    meta: {
      title: 'Jasa Pindah Semarang–Jakarta — Box Tertutup | Geserin',
      description:
        'Pindahan Semarang ke Jakarta dengan armada box tertutup, muatan diikat, dan jadwal tiba yang jelas. Rumah, kos, dan kantor. Harga per rute di awal.',
      keywords: [
        'jasa pindah semarang jakarta',
        'pindahan semarang ke jakarta',
        'jasa pindah antar kota semarang jakarta',
        'biaya pindah semarang jakarta',
        'ekspedisi pindahan semarang jakarta',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Jakarta',
    destination: 'Jakarta',
    summaryLead: 'Pindah dari Semarang ke Jakarta ±450 km lewat tol Trans Jawa dalam armada box tertutup, dengan kru yang sama memuat dan menurunkan barang.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Jakarta',
    estimate: {
      label: 'Estimasi rute Semarang–Jakarta',
      note: 'Dari pindahan kos sampai rumah keluarga penuh, termasuk armada, kru, dan material packing dasar.',
    },
    facts: [
      { label: 'Jarak', value: '±450 km' },
      { label: 'Waktu tempuh', value: '8–12 jam' },
      { label: 'Jalur', value: 'Tol Trans Jawa' },
      { label: 'Armada', value: 'Blind van sampai CDD box' },
    ],
    hero: {
      eyebrow: 'Rute ±450 km · Tol Trans Jawa',
      h1: 'Jasa Pindah Semarang ke Jakarta, Aman Sampai Tujuan',
      lead:
        'Sekitar 450 km dan 8–12 jam di jalan memisahkan rumah lama Anda dari yang baru. Barang melewati tol Trans Jawa dalam armada box tertutup, diikat ke rangka, dan diturunkan oleh kru yang sama yang memuatnya di Semarang.',
      bullets: [
        {
          title: 'Box tertutup, bukan terbuka',
          body: 'Debu dan hujan jalan tol tidak menyentuh barang Anda sepanjang rute.',
        },
        {
          title: 'Berangkat malam, tiba pagi',
          body: 'Jadwal keberangkatan dan perkiraan tiba dikabari admin, bukan ditentukan di jalan.',
        },
        {
          title: 'Satu kru dari muat sampai tata',
          body: 'Tidak ada serah-terima ke pihak lain di Jakarta.',
        },
      ],
    },
    intro: {
      title: 'Pindahan Semarang–Jakarta tanpa barang bergeser di jalan',
      paragraphs: [
        'Tol Trans Jawa memangkas waktu tempuh, tapi tidak menghapus risiko utama perjalanan jauh: muatan bergeser. Di tanjakan dan saat mengerem mendadak, barang yang hanya ditumpuk akan bergerak. Kami memuat yang berat di bawah, mengisi celah dengan bantalan, dan mengikat muatan ke titik aman di rangka armada.',
        'Untuk kos atau kamar sewa, satu blind van dengan dua kru biasanya cukup dan bisa tiba di hari yang sama bila berangkat pagi. Rumah 1–2 kamar memakai engkel box; rumah 3 kamar ke atas memakai CDD box dan umumnya tiba keesokan hari.',
      ],
      highlights: [
        {
          title: 'Titik ikat ke rangka armada',
          body: 'Bukan hanya tali rafia: muatan diikat ke rangka agar tidak bergeser di tanjakan dan tikungan tol.',
        },
        {
          title: 'Pecah belah dipisah',
          body: 'Kardus pecah belah diletakkan di posisi yang tidak tertindih dan diberi label khusus.',
        },
        {
          title: 'Alamat tujuan dicek lebih dulu',
          body: 'Akses masuk, tinggi basement, dan aturan parkir kompleks dikonfirmasi sebelum armada berangkat.',
        },
        {
          title: 'Kabar posisi di jalan',
          body: 'Admin memberi update saat armada berangkat dan saat mendekati Jakarta.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Jakarta',
      description:
        'Rute jauh menuntut persiapan yang berbeda dari pindahan dalam kota. Enam hal ini selalu masuk penawaran.',
      items: [
        {
          title: 'Konsultasi volume & alamat',
          body: 'Daftar barang dan alamat lengkap menentukan armada serta jam berangkat.',
        },
        {
          title: 'Packing untuk perjalanan jauh',
          body: 'Proteksi tambahan pada sudut furnitur dan barang pecah belah.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan.',
        },
        {
          title: 'Armada box tertutup',
          body: 'Engkel box atau CDD box sesuai volume dan kebutuhan akses.',
        },
        {
          title: 'Jadwal berangkat & perkiraan tiba',
          body: 'Disepakati sebelum hari-H, bukan diperkirakan saat sudah di jalan.',
        },
        {
          title: 'Bongkar & penataan di Jakarta',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Jakarta?',
        answer:
          'Rute antar provinsi tidak kami patok tarifnya di website karena biayanya bergantung pada tujuan dan volume. Kirim daftar barang lewat WhatsApp untuk penawaran tertulis yang sudah mencakup armada, kru, dan material packing dasar; harga final setelah daftar barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama barang tiba di Jakarta?',
        answer:
          'Sekitar 8–12 jam di jalan, tergantung jam berangkat dan kondisi tol. Armada yang berangkat sore atau malam biasanya tiba pagi berikutnya. Untuk kos dengan blind van, keberangkatan pagi bisa tiba sore hari yang sama.',
      },
      {
        id: 'armada',
        question: 'Armada apa yang dipakai untuk rute ini?',
        answer:
          'Blind van untuk barang satu kamar, truk engkel box untuk rumah 1–2 kamar, dan CDD box untuk rumah 3 kamar ke atas atau kantor kecil. Semuanya box tertutup.',
      },
      {
        id: 'apartemen',
        question: 'Bagaimana kalau alamat tujuan di apartemen atau kompleks berpagar?',
        answer:
          'Sampaikan saat konsultasi. Kami konfirmasi aturan parkir, tinggi basement, dan jam bongkar muat. Untuk apartemen, pengajuan izin angkut ke pengelola gedung bisa kami bantu urus.',
      },
      {
        id: 'gabung',
        question: 'Bisakah barang saya digabung dengan pengiriman lain?',
        answer:
          'Bisa untuk barang sedikit, dan biayanya lebih ringan. Konsekuensinya jadwal tiba kurang pasti. Kalau tanggal kedatangan penting—misalnya kontrak rumah mulai tanggal tertentu—sebaiknya pakai armada khusus.',
      },
    ],
    related: ['bandung', 'surabaya', 'jogja'],
  },

  surabaya: {
    id: 'surabaya',
    meta: {
      title: 'Jasa Pindah Semarang–Surabaya — Sehari Sampai | Geserin',
      description:
        'Pindahan Semarang ke Surabaya ±300 km lewat tol Trans Jawa. Berangkat pagi, tiba sore. Armada box tertutup, muatan diikat, harga per rute di awal.',
      keywords: [
        'jasa pindah semarang surabaya',
        'pindahan semarang ke surabaya',
        'jasa pindah antar kota semarang surabaya',
        'biaya pindah semarang surabaya',
        'ekspedisi pindahan semarang surabaya',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Surabaya',
    destination: 'Surabaya',
    summaryLead: 'Pindah dari Semarang ke Surabaya ±300 km dan sering selesai dalam satu hari kerja bila armada berangkat pagi.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Surabaya',
    estimate: {
      label: 'Estimasi rute Semarang–Surabaya',
      note: 'Dari pindahan kos sampai rumah keluarga penuh, termasuk armada, kru, dan material packing dasar.',
    },
    facts: [
      { label: 'Jarak', value: '±300 km' },
      { label: 'Waktu tempuh', value: '5–7 jam' },
      { label: 'Jalur', value: 'Tol Trans Jawa via Solo–Ngawi' },
      { label: 'Armada', value: 'Blind van sampai CDD box' },
    ],
    hero: {
      eyebrow: 'Rute ±300 km · Bisa Sehari',
      h1: 'Jasa Pindah Semarang ke Surabaya, Berangkat Pagi Tiba Sore',
      lead:
        'Sekitar 300 km lewat tol Trans Jawa, dan inilah rute antar kota yang paling memungkinkan diselesaikan dalam satu hari. Berangkat pagi dari Semarang, sore armada sudah bongkar muat di Surabaya.',
      bullets: [
        {
          title: 'Selesai dalam satu hari',
          body: 'Berangkat pagi, bongkar muat sore bila lalu lintas lancar.',
        },
        {
          title: 'Box tertutup sepanjang rute',
          body: 'Barang tidak terkena debu dan hujan jalan tol.',
        },
        {
          title: 'Kru yang sama memuat & menata',
          body: 'Tidak diserahkan ke pihak lain di Surabaya.',
        },
      ],
    },
    intro: {
      title: 'Rute Semarang–Surabaya yang bisa dikejar dalam sehari',
      paragraphs: [
        'Karena jaraknya paling pendek di antara rute antar provinsi yang kami layani, Semarang–Surabaya cocok untuk pindahan yang tidak bisa menunggu. Kos, rumah kecil, dan kantor kecil sering selesai dalam satu hari kerja bila armada berangkat pagi dan lokasi tujuan tidak macet.',
        'Untuk rumah besar atau kantor dengan banyak meja kerja, kami tetap menyarankan berangkat lebih pagi atau menyiapkan dua hari—supaya penataan di Surabaya tidak dikerjakan dalam keadaan lelah. Perjalanan 5–7 jam tetap punya titik istirahat kru, karena kru yang kelelahan bukan kru yang rapi.',
      ],
      highlights: [
        {
          title: 'Keberangkatan pagi, bukan tengah malam',
          body: 'Untuk jarak ini tidak perlu menginap; kru berangkat pagi dan berusaha tiba sebelum gelap.',
        },
        {
          title: 'Istirahat kru terjadwal',
          body: 'Titik istirahat ditentukan sejak awal, bukan mendadak saat kru sudah lelah.',
        },
        {
          title: 'Muatan diikat untuk jalan tol',
          body: 'Tikungan dan tanjakan tol tetap bisa menggeser barang yang hanya ditumpuk.',
        },
        {
          title: 'Penataan sebelum gelap',
          body: 'Target kami menurunkan barang saat masih ada cahaya agar pengecekan lebih teliti.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Surabaya',
      description:
        'Rute satu hari tetap butuh proteksi yang sama dengan rute jauh. Ini yang selalu masuk penawaran.',
      items: [
        {
          title: 'Konsultasi volume & alamat',
          body: 'Daftar barang dan alamat menentukan armada serta jam berangkat.',
        },
        {
          title: 'Packing untuk perjalanan jauh',
          body: 'Proteksi tambahan pada sudut furnitur dan barang pecah belah.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan.',
        },
        {
          title: 'Armada box tertutup',
          body: 'Engkel box atau CDD box sesuai volume dan akses tujuan.',
        },
        {
          title: 'Jadwal berangkat & perkiraan tiba',
          body: 'Disepakati sebelum hari-H, sudah termasuk perkiraan waktu istirahat.',
        },
        {
          title: 'Bongkar & penataan di Surabaya',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'sehari',
        question: 'Apakah pindahan Semarang–Surabaya benar-benar selesai sehari?',
        answer:
          'Untuk kos, rumah kecil, dan kantor kecil, biasanya ya—selama armada berangkat pagi dan akses di kedua lokasi lancar. Rumah besar dengan furnitur lengkap sering lebih aman dibagi dua hari agar penataan tidak terburu-buru.',
      },
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Surabaya?',
        answer:
          'Rute antar provinsi tidak kami patok tarifnya di website karena biayanya bergantung pada tujuan dan volume. Kirim daftar barang lewat WhatsApp untuk penawaran tertulis. Harga final dikunci setelah daftar barang atau survei.',
      },
      {
        id: 'jam-berangkat',
        question: 'Jam berapa armada sebaiknya berangkat?',
        answer:
          'Umumnya pagi, sekitar pukul 06.00–08.00, supaya bongkar muat di Surabaya masih dilakukan saat terang. Kalau lokasi tujuan baru bisa diakses sore, keberangkatan bisa digeser—sampaikan saat konsultasi.',
      },
      {
        id: 'tol',
        question: 'Lewat jalur mana?',
        answer:
          'Tol Trans Jawa, melewati Semarang–Solo–Ngawi menuju Surabaya. Jalur ini yang membuat rute 300 km bisa ditempuh dalam 5–7 jam tergantung kondisi lalu lintas dan istirahat kru.',
      },
      {
        id: 'gabung',
        question: 'Bisakah barang saya digabung dengan pengiriman lain?',
        answer:
          'Bisa untuk barang sedikit. Namun untuk rute pendek seperti ini, armada khusus biasanya tidak jauh lebih mahal dan jadwalnya jauh lebih pasti.',
      },
    ],
    related: ['malang', 'jakarta', 'solo'],
  },

  bandung: {
    id: 'bandung',
    meta: {
      title: 'Jasa Pindah Semarang–Bandung — Via Cipularang | Geserin',
      description:
        'Pindahan Semarang ke Bandung ±430 km lewat tol Trans Jawa dan Cipularang. Armada box tertutup, muatan diikat, jadwal tiba dikabari admin.',
      keywords: [
        'jasa pindah semarang bandung',
        'pindahan semarang ke bandung',
        'jasa pindah antar kota semarang bandung',
        'biaya pindah semarang bandung',
        'ekspedisi pindahan semarang bandung',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Bandung',
    destination: 'Bandung',
    summaryLead: 'Pindah dari Semarang ke Bandung ±430 km lewat tol Trans Jawa dan Cipularang, dengan muatan yang diikat untuk tanjakan panjang.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Bandung',
    estimate: {
      label: 'Estimasi rute Semarang–Bandung',
      note: 'Dari pindahan kos sampai rumah keluarga penuh, termasuk armada, kru, dan material packing dasar.',
    },
    facts: [
      { label: 'Jarak', value: '±430 km' },
      { label: 'Waktu tempuh', value: '9–12 jam' },
      { label: 'Jalur', value: 'Trans Jawa + Cipularang' },
      { label: 'Armada', value: 'Blind van sampai CDD box' },
    ],
    hero: {
      eyebrow: 'Rute ±430 km · Via Cipularang',
      h1: 'Jasa Pindah Semarang ke Bandung, Rapi Sampai Tujuan',
      lead:
        'Rute Semarang–Bandung menempuh sekitar 430 km, dan bagian terakhirnya—Cipularang—adalah tanjakan panjang yang paling menguji ikatan muatan. Barang Anda melewatinya dalam box tertutup dengan muatan yang diikat ke rangka.',
      bullets: [
        {
          title: 'Siap menghadapi tanjakan Cipularang',
          body: 'Muatan diikat dan celah diisi bantalan agar tidak bergeser di tanjakan panjang.',
        },
        {
          title: 'Tiba keesokan hari',
          body: 'Berangkat sore, tiba pagi, bongkar muat saat udara masih sejuk.',
        },
        {
          title: 'Alamat Bandung dicek lebih dulu',
          body: 'Jalan sempit di area seperti Dago atau Ciumbuleuit dikonfirmasi sebelum berangkat.',
        },
      ],
    },
    intro: {
      title: 'Pindahan Semarang–Bandung yang berani melewati Cipularang',
      paragraphs: [
        'Cipularang punya tanjakan terus-menerus dan tikungan yang menuntut muatan benar-benar diam. Barang yang hanya ditumpuk akan bergeser sedikit demi sedikit, dan furnitur yang bergeser di tanjakan biasanya penyok di sudutnya. Kami memuat berat di dasar, mengikat ke rangka, dan mengisi celah dengan bantalan.',
        'Bandung juga berarti jalan lingkungan yang sempit dan sering satu arah. Untuk area seperti Dago, Ciumbuleuit, atau kawasan sekitar kampus, armada kecil sering lebih berguna daripada truk besar yang akhirnya berhenti jauh dari rumah. Sampaikan kondisi lokasi saat konsultasi agar armadanya tepat sejak awal.',
      ],
      highlights: [
        {
          title: 'Muatan diikat untuk tanjakan panjang',
          body: 'Cipularang tidak memberi ruang bagi barang yang hanya ditumpuk.',
        },
        {
          title: 'Armada menyesuaikan lebar jalan',
          body: 'Gang dan jalan satu arah di Bandung sering menentukan pilihan armada.',
        },
        {
          title: 'Hujan sore dipertimbangkan',
          body: 'Bandung sering hujan menjelang sore; box tertutup melindungi barang sepanjang rute.',
        },
        {
          title: 'Penataan per ruangan',
          body: 'Boks diberi label ruangan agar penataan di rumah baru tidak menebak-nebak.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Bandung',
      description:
        'Rute ini menuntut proteksi ekstra di jalan dan perencanaan akses di kota tujuan.',
      items: [
        {
          title: 'Konsultasi volume & akses',
          body: 'Daftar barang, lebar jalan, dan tinggi gapura menentukan armada.',
        },
        {
          title: 'Packing untuk perjalanan jauh',
          body: 'Proteksi tambahan pada sudut furnitur dan barang pecah belah.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan.',
        },
        {
          title: 'Armada box tertutup',
          body: 'Engkel box atau CDD box, dipilih juga menurut akses jalan.',
        },
        {
          title: 'Jadwal berangkat & perkiraan tiba',
          body: 'Disepakati sebelum hari-H, termasuk perkiraan waktu istirahat kru.',
        },
        {
          title: 'Bongkar & penataan di Bandung',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Bandung?',
        answer:
          'Rute antar provinsi tidak kami patok tarifnya di website karena biayanya bergantung pada tujuan dan volume. Kirim daftar barang lewat WhatsApp untuk penawaran tertulis. Harga final setelah daftar barang atau survei.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama perjalanan Semarang–Bandung?',
        answer:
          'Sekitar 9–12 jam termasuk istirahat kru, tergantung kepadatan di tol dan saat masuk Cipularang. Armada yang berangkat sore biasanya tiba pagi berikutnya.',
      },
      {
        id: 'cipularang',
        question: 'Apakah barang aman melewati tanjakan Cipularang?',
        answer:
          'Aman selama muatan diikat dengan benar. Itu sebabnya pengikatan ke rangka armada dan pengisian celah dengan bantalan termasuk standar kami, bukan tambahan opsional.',
      },
      {
        id: 'akses',
        question: 'Bagaimana kalau rumah tujuan di gang sempit?',
        answer:
          'Sampaikan saat konsultasi. Untuk gang sempit kami memilih armada yang muat masuk—blind van atau engkel box—dan bila perlu melakukan oper angkut dari titik parkir terdekat.',
      },
      {
        id: 'gabung',
        question: 'Bisakah barang saya digabung dengan pengiriman lain?',
        answer:
          'Bisa untuk barang sedikit, dengan biaya lebih ringan tetapi jadwal tiba kurang pasti. Kalau tanggal kedatangan penting, sebaiknya pakai armada khusus.',
      },
    ],
    related: ['jakarta', 'jogja', 'surabaya'],
  },

  solo: {
    id: 'solo',
    meta: {
      title: 'Jasa Pindah Semarang–Solo — Sehari Selesai | Geserin',
      description:
        'Pindahan Semarang ke Solo ±100 km, sekitar 2–3 jam lewat tol. Berangkat pagi, selesai hari itu juga. Armada box tertutup dan harga per rute di awal.',
      keywords: [
        'jasa pindah semarang solo',
        'pindahan semarang ke solo',
        'jasa pindah semarang surakarta',
        'biaya pindah semarang solo',
        'jasa angkut barang semarang solo',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Solo',
    destination: 'Solo',
    summaryLead: 'Pindah dari Semarang ke Solo ±100 km yang hampir selalu selesai dalam sehari, tanpa biaya penginapan kru.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Solo',
    estimate: {
      label: 'Estimasi rute Semarang–Solo',
      note: 'Dari pindahan kos sampai rumah keluarga penuh, termasuk armada, kru, dan material packing dasar.',
    },
    facts: [
      { label: 'Jarak', value: '±100 km' },
      { label: 'Waktu tempuh', value: '2–3 jam' },
      { label: 'Jalur', value: 'Tol Semarang–Solo' },
      { label: 'Armada', value: 'Blind van sampai engkel box' },
    ],
    hero: {
      eyebrow: 'Rute ±100 km · Sehari Selesai',
      h1: 'Jasa Pindah Semarang ke Solo, Selesai Hari Itu Juga',
      lead:
        'Seratus kilometer dan dua sampai tiga jam di tol. Rute Semarang–Solo adalah rute antar kota terpendek kami, dan hampir selalu selesai dalam satu hari—berangkat pagi, sore rumah sudah tertata.',
      bullets: [
        {
          title: 'Berangkat pagi, selesai sore',
          body: 'Tidak perlu menginap dan tidak perlu menunda penataan.',
        },
        {
          title: 'Box tertutup',
          body: 'Barang tetap terlindung meski rutenya pendek.',
        },
        {
          title: 'Harga rute Jawa Tengah–DIY',
          body: 'Lebih ringan dari rute antar provinsi karena jaraknya pendek.',
        },
      ],
    },
    intro: {
      title: 'Rute Semarang–Solo yang selesai sebelum magrib',
      paragraphs: [
        'Karena jaraknya dekat, banyak pelanggan memilih mengerjakan pindahan Semarang–Solo di hari kerja agar akhir pekannya tetap utuh. Armada berangkat pagi, tiba sebelum makan siang, dan penataan selesai sebelum sore.',
        'Yang perlu diperhatikan justru akses di Solo: banyak jalan lingkungan sempit dan gapura kampung yang rendah. Sampaikan kondisi lokasi saat konsultasi agar kami memilih armada yang benar-benar muat masuk—blind van atau engkel box—bukan truk besar yang akhirnya berhenti di jalan utama.',
      ],
      highlights: [
        {
          title: 'Armada disesuaikan lebar jalan',
          body: 'Gapura dan gang sempit di Solo sering menentukan armada, bukan volume barang.',
        },
        {
          title: 'Satu hari, satu kru',
          body: 'Tidak ada biaya penginapan kru yang perlu dibebankan ke Anda.',
        },
        {
          title: 'Bongkar saat masih terang',
          body: 'Penataan selesai di hari yang sama, bukan dilanjutkan besok.',
        },
        {
          title: 'Bisa di hari kerja',
          body: 'Cocok untuk yang tidak ingin kehilangan akhir pekan.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Solo',
      description:
        'Rute pendek, tapi akses di kota tujuan tetap perlu dipikirkan sejak awal.',
      items: [
        {
          title: 'Konsultasi volume & akses',
          body: 'Daftar barang, lebar gang, dan tinggi gapura menentukan armada.',
        },
        {
          title: 'Packing & proteksi',
          body: 'Material kemas dan moving blanket sesuai paket yang dipilih.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan.',
        },
        {
          title: 'Armada box atau blind van',
          body: 'Dipilih menurut volume dan akses jalan di kedua lokasi.',
        },
        {
          title: 'Keberangkatan pagi',
          body: 'Agar bongkar muat dan penataan selesai di hari yang sama.',
        },
        {
          title: 'Bongkar & penataan di Solo',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Solo?',
        answer:
          'Untuk kos atau kamar sewa, estimasi mulai Rp 1,5 juta. Rumah 1–2 kamar sekitar Rp 2,6–3,5 juta, dan rumah 3 kamar ke atas Rp 4–5,8 juta. Harga final setelah daftar barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama pindahan Semarang–Solo?',
        answer:
          'Perjalanan 2–3 jam, dan total pindahan biasanya 6–8 jam termasuk pemuatan, perjalanan, dan penataan. Berangkat pagi berarti selesai sebelum sore.',
      },
      {
        id: 'sehari',
        question: 'Apakah bisa selesai dalam satu hari?',
        answer:
          'Hampir selalu bisa, termasuk untuk rumah keluarga, karena jaraknya pendek. Yang membuatnya molor biasanya akses lokasi atau volume barang yang jauh lebih besar dari perkiraan awal.',
      },
      {
        id: 'akses',
        question: 'Bagaimana kalau gang di Solo sangat sempit?',
        answer:
          'Kami pilih armada yang muat masuk, dan bila perlu melakukan oper angkut dari titik parkir terdekat. Sampaikan kondisi gang saat konsultasi—itu informasi yang paling menentukan armada untuk rute ini.',
      },
      {
        id: 'hari-kerja',
        question: 'Bisakah dilakukan di hari kerja?',
        answer:
          'Bisa, dan itu pilihan yang umum untuk rute ini. Jadwal hari kerja juga biasanya lebih longgar dibanding akhir bulan atau akhir pekan.',
      },
    ],
    related: ['jogja', 'surabaya', 'jakarta'],
  },

  jogja: {
    id: 'jogja',
    meta: {
      title: 'Jasa Pindah Semarang–Jogja — Sehari Selesai | Geserin',
      description:
        'Pindahan Semarang ke Yogyakarta ±130 km, 3–4 jam. Berangkat pagi, tiba siang, selesai hari itu. Armada box tertutup dan harga per rute di awal.',
      keywords: [
        'jasa pindah semarang jogja',
        'pindahan semarang ke yogyakarta',
        'jasa pindah semarang yogyakarta',
        'biaya pindah semarang jogja',
        'jasa angkut barang semarang jogja',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Yogyakarta',
    destination: 'Yogyakarta',
    summaryLead: 'Pindah dari Semarang ke Yogyakarta ±130 km, rute harian kami, dengan bongkar pasang furnitur dan jam tiba yang diatur.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Yogyakarta',
    estimate: {
      label: 'Estimasi rute Semarang–Yogyakarta',
      note: 'Dari pindahan kos sampai rumah keluarga penuh, termasuk armada, kru, dan material packing dasar.',
    },
    facts: [
      { label: 'Jarak', value: '±130 km' },
      { label: 'Waktu tempuh', value: '3–4 jam' },
      { label: 'Jalur', value: 'Tol Semarang–Solo + jalan nasional' },
      { label: 'Armada', value: 'Blind van sampai CDD box' },
    ],
    hero: {
      eyebrow: 'Rute ±130 km · Sehari Selesai',
      h1: 'Jasa Pindah Semarang ke Jogja, Tiba Sebelum Sore',
      lead:
        'Sekitar 130 km dan tiga sampai empat jam. Rute Semarang–Yogyakarta adalah yang paling sering kami tempuh, dan hampir selalu selesai dalam satu hari: berangkat pagi, tiba siang, penataan selesai sebelum sore.',
      bullets: [
        {
          title: 'Rute harian kami',
          body: 'Armada dan kru sudah biasa menempuh jalur Semarang–Jogja.',
        },
        {
          title: 'Tiba siang, selesai sore',
          body: 'Waktu cukup untuk bongkar, rakit furnitur, dan cek bersama.',
        },
        {
          title: 'Harga rute Jawa Tengah–DIY',
          body: 'Mulai Rp 1,5 juta untuk kos, hingga Rp 5,8 juta untuk rumah besar.',
        },
      ],
    },
    intro: {
      title: 'Pindahan Semarang–Jogja yang selesai di hari yang sama',
      paragraphs: [
        'Banyak pindahan Semarang–Jogja berawal dari atau berakhir di kamar kos dan rumah sewa di sekitar kampus—Depok, Sleman, Bantul, dan Kota Yogyakarta. Untuk barang satu kamar, blind van dengan dua kru biasanya cukup dan bisa berangkat pagi, tiba sebelum makan siang.',
        'Untuk rumah keluarga, engkel box atau CDD box dipilih menurut volume. Yang sering jadi kendala bukan jarak, melainkan jalan lingkungan di Jogja yang sempit dan padat saat jam sekolah. Kami mengatur jam tiba agar bongkar muat tidak bertabrakan dengan jam sibuk.',
      ],
      highlights: [
        {
          title: 'Terbiasa dengan rute kampus',
          body: 'Kos dan rumah sewa di sekitar Depok, Sleman, dan Bantul adalah rute yang paling sering kami layani.',
        },
        {
          title: 'Jam tiba diatur',
          body: 'Bongkar muat dihindarkan dari jam sekolah dan jam pulang kerja.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari dan dipan dirakit kembali di lokasi baru.',
        },
        {
          title: 'Cek bersama sebelum pulang',
          body: 'Jumlah boks dan kondisi furnitur dicocokkan dengan daftar inventaris.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Yogyakarta',
      description:
        'Rute pendek yang paling sering kami tempuh, dengan persiapan yang sama rapi dengan rute jauh.',
      items: [
        {
          title: 'Konsultasi volume & akses',
          body: 'Daftar barang, lebar gang, dan aturan kos menentukan armada.',
        },
        {
          title: 'Packing & proteksi',
          body: 'Material kemas dan moving blanket sesuai paket yang dipilih.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan.',
        },
        {
          title: 'Armada box atau blind van',
          body: 'Dipilih menurut volume dan akses jalan di kedua lokasi.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari, dipan, dan meja kerja dirakit kembali di lokasi baru.',
        },
        {
          title: 'Bongkar & penataan di Jogja',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Jogja?',
        answer:
          'Untuk kos atau kamar sewa, estimasi mulai Rp 1,5 juta. Rumah 1–2 kamar sekitar Rp 2,6–3,5 juta, dan rumah 3 kamar ke atas Rp 4–5,8 juta. Harga final setelah daftar barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama pindahan Semarang–Jogja?',
        answer:
          'Perjalanan 3–4 jam, dan total pindahan biasanya 7–9 jam termasuk pemuatan dan penataan. Berangkat pagi berarti selesai sebelum sore.',
      },
      {
        id: 'kos',
        question: 'Apakah bisa pindah kos di area kampus?',
        answer:
          'Bisa, dan itu layanan yang paling sering kami kerjakan untuk rute ini. Blind van dengan dua kru biasanya cukup untuk satu kamar, termasuk bila kos berada di gang sempit.',
      },
      {
        id: 'akses',
        question: 'Bagaimana kalau kos atau rumah tidak bisa dilewati truk?',
        answer:
          'Kami pilih armada yang muat masuk, dan bila perlu melakukan oper angkut dari titik parkir terdekat. Sampaikan kondisi gang saat konsultasi.',
      },
      {
        id: 'sehari',
        question: 'Apakah bisa selesai dalam satu hari?',
        answer:
          'Hampir selalu bisa. Untuk rumah besar dengan banyak furnitur, kami tetap menyiapkan waktu penuh satu hari agar penataan tidak terburu-buru.',
      },
    ],
    related: ['solo', 'bandung', 'jakarta'],
  },

  malang: {
    id: 'malang',
    meta: {
      title: 'Jasa Pindah Semarang–Malang — Box Tertutup | Geserin',
      description:
        'Pindahan Semarang ke Malang ±380 km lewat Surabaya. Armada box tertutup, muatan diikat, tiba hari berikutnya. Harga per rute disepakati di awal.',
      keywords: [
        'jasa pindah semarang malang',
        'pindahan semarang ke malang',
        'jasa pindah antar kota semarang malang',
        'biaya pindah semarang malang',
        'ekspedisi pindahan semarang malang',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Malang',
    destination: 'Malang',
    summaryLead: 'Pindah dari Semarang ke Malang ±380 km lewat Surabaya, dengan muatan diikat untuk jalan mendaki setelah Pandaan.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Malang',
    estimate: {
      label: 'Estimasi rute Semarang–Malang',
      note: 'Dari pindahan kos sampai rumah keluarga penuh, termasuk armada, kru, dan material packing dasar.',
    },
    facts: [
      { label: 'Jarak', value: '±380 km' },
      { label: 'Waktu tempuh', value: '8–10 jam' },
      { label: 'Jalur', value: 'Trans Jawa + Surabaya–Malang' },
      { label: 'Armada', value: 'Blind van sampai CDD box' },
    ],
    hero: {
      eyebrow: 'Rute ±380 km · Lewat Surabaya',
      h1: 'Jasa Pindah Semarang ke Malang, Aman Sampai Kota Dingin',
      lead:
        'Sekitar 380 km lewat Surabaya, dan jalan menuju Malang mendaki setelah Pandaan. Armada box tertutup dengan muatan yang diikat membuat barang Anda tetap di tempatnya sampai tiba.',
      bullets: [
        {
          title: 'Muatan diikat untuk jalan mendaki',
          body: 'Tanjakan menuju Malang menguji ikatan barang lebih dari jalan datar.',
        },
        {
          title: 'Tiba hari berikutnya',
          body: 'Berangkat sore, bongkar muat pagi di Malang.',
        },
        {
          title: 'Proteksi tambahan untuk hujan',
          body: 'Malang sering hujan; box tertutup bukan pilihan, tapi keharusan.',
        },
      ],
    },
    intro: {
      title: 'Pindahan Semarang–Malang yang siap jalan mendaki',
      paragraphs: [
        'Setelah Surabaya, rute menuju Malang mulai menanjak di sekitar Pandaan. Tanjakan dan tikungan itu yang membuat pengikatan muatan menjadi bagian penting, bukan formalitas. Barang yang bergeser di tanjakan biasanya baru ketahuan rusak saat dibongkar.',
        'Malang juga kota dengan banyak kos dan rumah sewa di sekitar kampus—dinamis, padat, dan sering hujan sore. Untuk satu kamar, blind van dengan dua kru sudah cukup. Untuk rumah keluarga, engkel atau CDD box dipilih menurut volume, dengan jadwal tiba pagi agar bongkar muat tidak bertemu hujan sore.',
      ],
      highlights: [
        {
          title: 'Ikatan muatan untuk tanjakan',
          body: 'Rute mendaki menuntut muatan yang benar-benar diam, bukan sekadar ditumpuk.',
        },
        {
          title: 'Tiba pagi, bukan malam',
          body: 'Bongkar muat pagi menghindari hujan sore dan memberi waktu penataan.',
        },
        {
          title: 'Box tertutup untuk kota hujan',
          body: 'Barang tetap kering meski hujan turun di sepanjang rute.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari dan dipan dirakit kembali di lokasi baru.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Malang',
      description:
        'Kombinasi jarak jauh dan jalan mendaki membuat proteksi muatan jadi prioritas.',
      items: [
        {
          title: 'Konsultasi volume & akses',
          body: 'Daftar barang dan kondisi jalan menuju lokasi menentukan armada.',
        },
        {
          title: 'Packing untuk perjalanan jauh',
          body: 'Proteksi tambahan pada sudut furnitur dan barang pecah belah.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan.',
        },
        {
          title: 'Armada box tertutup',
          body: 'Engkel box atau CDD box sesuai volume dan tanjakan yang dilalui.',
        },
        {
          title: 'Jadwal berangkat & perkiraan tiba',
          body: 'Disepakati sebelum hari-H, termasuk perkiraan waktu istirahat kru.',
        },
        {
          title: 'Bongkar & penataan di Malang',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Malang?',
        answer:
          'Rute antar provinsi tidak kami patok tarifnya di website karena biayanya bergantung pada tujuan dan volume. Kirim daftar barang lewat WhatsApp untuk penawaran tertulis. Harga final setelah daftar barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama perjalanan Semarang–Malang?',
        answer:
          'Sekitar 8–10 jam termasuk istirahat, tergantung kepadatan di tol Surabaya–Malang. Armada yang berangkat sore biasanya tiba pagi berikutnya.',
      },
      {
        id: 'tanjakan',
        question: 'Apakah barang aman melewati tanjakan menuju Malang?',
        answer:
          'Aman selama muatan diikat dengan benar. Pengikatan ke rangka armada dan pengisian celah dengan bantalan adalah standar kami, bukan tambahan opsional.',
      },
      {
        id: 'hujan',
        question: 'Bagaimana kalau hujan saat bongkar muat?',
        answer:
          'Barang tetap kering selama perjalanan karena armada box tertutup. Saat bongkar muat, tim memasang pelindung dan memprioritaskan barang sensitif agar tidak terkena hujan.',
      },
      {
        id: 'gabung',
        question: 'Bisakah barang saya digabung dengan pengiriman lain?',
        answer:
          'Bisa untuk barang sedikit, dengan biaya lebih ringan tetapi jadwal tiba kurang pasti. Kalau tanggal kedatangan penting, sebaiknya pakai armada khusus.',
      },
    ],
    related: ['surabaya', 'jakarta', 'bandung'],
  },

  bali: {
    id: 'bali',
    meta: {
      title: 'Jasa Pindah Semarang–Bali — Box Tertutup | Geserin',
      description:
        'Pindahan Semarang ke Bali dengan box tertutup, muatan diikat, dan ferry Ketapang–Gilimanuk. Rumah, kos, dan kantor. Harga per rute di awal.',
      keywords: [
        'jasa pindahan bali',
        'jasa pindah semarang bali',
        'pindahan semarang ke bali',
        'jasa pindah antar kota semarang bali',
        'biaya pindah semarang bali',
        'ekspedisi pindahan semarang bali',
      ],
    },
    serviceType: 'Jasa Pindah Semarang–Bali',
    destination: 'Bali',
    summaryLead:
      'Pindah dari Semarang ke Bali ±700 km lewat Trans Jawa dan ferry Ketapang–Gilimanuk, dengan armada box tertutup dan kru yang sama memuat dan menurunkan barang.',
    faqTitle: 'Pertanyaan seputar pindah Semarang–Bali',
    estimate: {
      label: 'Estimasi rute Semarang–Bali',
      note: 'Dihitung per tujuan dan volume, termasuk penyeberangan ferry. Minta penawaran tertulis lewat WhatsApp.',
    },
    facts: [
      { label: 'Jarak', value: '±700 km' },
      { label: 'Waktu tempuh', value: '16–20 jam termasuk ferry' },
      { label: 'Jalur', value: 'Trans Jawa–Banyuwangi–Gilimanuk' },
      { label: 'Armada', value: 'Blind van sampai CDD box' },
    ],
    hero: {
      eyebrow: 'Rute ±700 km · Ferry Ketapang–Gilimanuk',
      h1: 'Jasa Pindah Semarang ke Bali, Aman Sampai Tujuan',
      lead:
        'Sekitar 700 km, satu penyeberangan ferry, dan 16–20 jam perjalanan memisahkan rumah lama Anda dari Bali. Barang melewati Trans Jawa dan Selat Bali dalam armada box tertutup, diikat ke rangka, dan diturunkan oleh kru yang sama yang memuatnya di Semarang.',
      bullets: [
        {
          title: 'Box tertutup, bukan terbuka',
          body: 'Debu, hujan, dan angin laut selama penyeberangan tidak menyentuh barang Anda.',
        },
        {
          title: 'Ferry tanpa bongkar muat',
          body: 'Armada naik ke ferry dengan barang tetap di dalam box; tidak ada serah-terima di pelabuhan.',
        },
        {
          title: 'Satu kru dari muat sampai tata',
          body: 'Kru yang sama menurunkan dan menyusun barang di Denpasar, Badung, atau Gianyar.',
        },
      ],
    },
    intro: {
      title: 'Pindahan Semarang–Bali tanpa bongkar muat di pelabuhan',
      paragraphs: [
        'Rute ke Bali lebih panjang dari rute Jawa mana pun: Trans Jawa sampai Banyuwangi, lalu ferry Ketapang–Gilimanuk, lalu jalan lintas barat Bali menuju Denpasar dan sekitarnya. Yang membuat rute ini berbeda bukan hanya jaraknya, tetapi penyeberangan. Barang yang tidak diikat akan bergerak saat ferry bergoyang, dan barang yang dibongkar di pelabuhan berisiko hilang atau rusak.',
        'Karena itu kami tidak membongkar muatan di pelabuhan. Armada box naik ke ferry dengan barang tetap terikat di dalamnya, kru mengawal, dan setelah tiba di Gilimanuk perjalanan dilanjutkan ke alamat tujuan. Untuk barang satu kamar, blind van dengan dua kru biasanya cukup; rumah 1–2 kamar memakai engkel box; rumah 3 kamar ke atas atau kantor kecil memakai CDD box.',
      ],
      highlights: [
        {
          title: 'Muatan diikat untuk ferry',
          body: 'Goyangan ferry dan tanjakan Bali membuat pengikatan ke rangka armada wajib, bukan opsional.',
        },
        {
          title: 'Jadwal ferry diperhitungkan',
          body: 'Admin memilih waktu berangkat agar tidak mengejar ferry terakhir dan memberi kabar posisi di Ketapang dan Gilimanuk.',
        },
        {
          title: 'Akses villa & gang Bali dicek',
          body: 'Gang sempit, aturan banjar, dan parkir di sekitar villa dikonfirmasi sebelum armada berangkat.',
        },
        {
          title: 'Pecah belah dipisah',
          body: 'Kardus pecah belah tidak ditindih dan diberi label khusus untuk perjalanan panjang.',
        },
      ],
    },
    included: {
      title: 'Cakupan pindah Semarang–Bali',
      description:
        'Rute antar pulau menuntut persiapan yang berbeda dari pindahan dalam kota. Enam hal ini selalu masuk penawaran.',
      items: [
        {
          title: 'Konsultasi volume & alamat',
          body: 'Daftar barang dan alamat lengkap di Bali menentukan armada, jadwal ferry, dan akses bongkar.',
        },
        {
          title: 'Packing untuk perjalanan jauh',
          body: 'Proteksi tambahan pada sudut furnitur dan barang pecah belah.',
        },
        {
          title: 'Pengikatan muatan',
          body: 'Diikat ke rangka armada, dengan celah diisi bantalan untuk jalan dan ferry.',
        },
        {
          title: 'Armada box tertutup',
          body: 'Blind van, engkel box, atau CDD box sesuai volume dan akses ke alamat tujuan.',
        },
        {
          title: 'Pengurusan ferry',
          body: 'Tiket, jadwal, dan penyeberangan Ketapang–Gilimanuk diurus kru; barang tidak dibongkar.',
        },
        {
          title: 'Bongkar & penataan di Bali',
          body: 'Kru yang sama menurunkan barang dan menyusunnya per ruangan.',
        },
      ],
    },
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah dari Semarang ke Bali?',
        answer:
          'Rute antar provinsi tidak kami patok tarifnya di website karena biayanya bergantung pada tujuan, volume, dan jadwal ferry. Kirim daftar barang lewat WhatsApp untuk penawaran tertulis yang sudah mencakup armada, kru, material packing dasar, dan penyeberangan; harga final setelah daftar barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama barang tiba di Bali?',
        answer:
          'Sekitar 16–20 jam di jalan dan ferry, tergantung jadwal penyeberangan dan kondisi lalu lintas. Umumnya barang tiba dalam dua hari sejak keberangkatan; cuaca dan antrean ferry bisa menambah waktu. Jadwal tiba disepakati sebelum berangkat.',
      },
      {
        id: 'ferry',
        question: 'Apakah barang dibongkar saat menyeberang ferry?',
        answer:
          'Tidak. Armada box naik ke ferry dengan barang tetap terikat di dalamnya, dan kru mengawal. Tidak ada bongkar muat di Ketapang atau Gilimanuk, sehingga risiko barang tertukar atau rusak di pelabuhan berkurang.',
      },
      {
        id: 'armada',
        question: 'Armada apa yang dipakai untuk rute ini?',
        answer:
          'Blind van untuk barang satu kamar, truk engkel box untuk rumah 1–2 kamar, dan CDD box untuk rumah 3 kamar ke atas atau kantor kecil. Semuanya box tertutup dan bisa menyeberang ferry.',
      },
      {
        id: 'akses',
        question: 'Bagaimana kalau alamat tujuan di gang sempit atau villa?',
        answer:
          'Sampaikan saat konsultasi. Kami cek lebar gang, aturan banjar, dan titik parkir armada. Untuk villa atau kompleks dengan aturan khusus, pengajuan izin bongkar muat bisa kami bantu urus.',
      },
      {
        id: 'gabung',
        question: 'Bisakah barang saya digabung dengan pengiriman lain?',
        answer:
          'Bisa untuk barang sedikit, dan biayanya lebih ringan. Konsekuensinya jadwal tiba kurang pasti. Kalau tanggal kedatangan penting, sebaiknya pakai armada khusus.',
      },
    ],
    related: ['surabaya', 'malang', 'jakarta'],
  },
};
