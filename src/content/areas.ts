import type { ServiceId } from '@/i18n/types';
import { AREA_CITY, type AreaId } from '@/config/areas';
import type { FaqEntry, HeroBlock, IncludedBlock, IntroBlock } from './types';

/**
 * Long-form content for the local area pages.
 *
 * One page per place, not per place × service. The copy has to earn the page:
 * each one names the actual access pattern of that place (a gated cluster in
 * Ungaran, a walk-up kos in Salatiga, a warehouse in Kendal, a narrow shop
 * house in Demak) instead of swapping the city name in one template. Google's
 * doorway-page policy is the reason; a customer deciding whether to book is the
 * better reason.
 *
 * Rule for editing: never type a rupiah figure here. The hero band comes from
 * `areaEstimate()` / `pricing.ts`; the prose stays qualitative.
 */

export interface AreaContent {
  id: AreaId;
  city: string;
  /** Card/breadcrumb label, e.g. "Jasa Pindah Ungaran". */
  title: string;
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  /** schema.org `Service.serviceType`. */
  serviceType: string;
  hero: HeroBlock;
  /** Qualitative summary; the hero already shows the zone's price band. */
  summary: string;
  intro: IntroBlock;
  included: IncludedBlock;
  estimate: {
    label: string;
    note: string;
  };
  faqTitle: string;
  faq: readonly FaqEntry[];
  related: readonly ServiceId[];
}

export const AREA_CONTENT: Record<AreaId, AreaContent> = {
  ungaran: {
    id: 'ungaran',
    city: AREA_CITY.ungaran,
    title: 'Jasa Pindah Ungaran',
    meta: {
      title: 'Jasa Pindah Ungaran — Rumah, Kos & Kantor | Geserin',
      description:
        'Jasa pindah Ungaran dari Semarang untuk rumah, kos, dan kantor. Kru berangkat dari Semarang, harga dikunci setelah survei, dan packing tersedia.',
      keywords: [
        'jasa pindah ungaran',
        'pindahan ungaran semarang',
        'jasa pindah rumah ungaran',
        'sewa truk pindah ungaran',
        'pindah kos ungaran',
      ],
    },
    serviceType: 'Jasa Pindah Ungaran',
    hero: {
      eyebrow: 'Semarang ↔ Ungaran · Zona Semarang',
      h1: 'Jasa Pindah Ungaran, Barang Aman Sampai Tujuan',
      lead: 'Pindah dari Semarang ke Ungaran atau sebaliknya, dengan kru yang berangkat dari Semarang dan barang yang diikat di dalam box tertutup. Ungaran masuk zona Semarang, jadi kisaran harga di halaman ini sama dengan pindahan dalam kota.',
      bullets: [
        {
          title: 'Kru berangkat dari Semarang',
          body: 'Tidak menunggu armada dari kota lain; jadwal ditentukan dari Semarang.',
        },
        {
          title: 'Akses cluster dan gang',
          body: 'Gerbang perumahan, gang sempit, dan jalan menanjak diperiksa saat survei.',
        },
        {
          title: 'Harga dikunci setelah survei',
          body: 'Angka yang disepakati tidak berubah selama daftar barang tidak berubah.',
        },
      ],
    },
    summary:
      'Jasa pindah Ungaran untuk rumah, kos, dan kantor, sekitar 30–45 menit dari Semarang. Ungaran dihitung dalam zona Semarang, sehingga band harga di hero mengikuti tarif dalam kota; volume, akses cluster, dan layanan tambahan menentukan angka akhir setelah survei.',
    intro: {
      title: 'Ungaran: pindahan yang berhenti di gerbang cluster',
      paragraphs: [
        'Banyak pindahan ke Ungaran berakhir di perumahan atau cluster dengan gerbang, petugas keamanan, dan aturan jam bongkar muat. Kru Geserin menanyakan izin masuk dan lebar gerbang sebelum truk berangkat, karena box yang muat di jalan belum tentu muat melewati gerbang dan gang di dalamnya.',
        'Pola lainnya adalah rumah di jalan menanjak atau gang sempit, terutama di sisi yang lebih dekat ke Bawen. Untuk kondisi ini, armada bisa diturunkan ke blind van atau barang dipindahkan bertahap ke titik muat. Keputusan armada diambil saat survei, bukan saat truk sudah tiba dan tidak bisa masuk.',
        'Kru yang sama memuat di Semarang dan menurunkan di Ungaran. Penawaran, invoice, dan klaim tetap atas nama PT Pindah Tanpa Drama, dan barang dicatat dalam inventaris bersama sebelum dimuat.',
      ],
      highlights: [
        {
          title: 'Satu kru, dua ujung',
          body: 'Kru yang memuat di Semarang adalah kru yang menurunkan di Ungaran.',
        },
        {
          title: 'Gerbang diperiksa',
          body: 'Izin cluster dan lebar akses dicek sebelum hari-H, bukan setelah truk datang.',
        },
        {
          title: 'Box tertutup',
          body: 'Barang tidak terekspos hujan atau debu di rute Semarang–Ungaran.',
        },
        {
          title: 'Bisa lanjut antar kota',
          body: 'Jika tujuan akhirnya keluar Jawa Tengah, rute disambung tanpa ganti kru.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk jasa pindah Ungaran',
      description:
        'Lingkup kerja disepakati setelah survei. Enam hal berikut selalu ada, sekecil apa pun volumenya.',
      items: [
        {
          title: 'Armada sesuai akses',
          body: 'Blind van, engkel box, atau CDD box dipilih menurut volume dan lebar jalan di Ungaran.',
        },
        {
          title: 'Kru angkat dan bongkar',
          body: 'Dua sampai enam orang, sesuai ukuran armada dan jumlah barang.',
        },
        {
          title: 'Material packing dasar',
          body: 'Bubble wrap, plastik wrap, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari dan ranjang dibongkar di asal dan dipasang kembali di tujuan.',
        },
        {
          title: 'Penataan di ruangan',
          body: 'Barang diletakkan di ruangan yang Anda tunjuk, bukan ditumpuk di depan pintu.',
        },
        {
          title: 'Survei dan penawaran tertulis',
          body: 'Gratis untuk Ungaran dan sekitarnya; angka dikunci sebelum hari-H.',
        },
      ],
    },
    estimate: {
      label: 'Kisaran Semarang ↔ Ungaran',
      note: 'Ungaran dihitung dalam zona Semarang. Volume, akses cluster, dan layanan tambahan menentukan harga akhir setelah survei.',
    },
    faqTitle: 'Pertanyaan seputar pindah Ungaran',
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah ke Ungaran?',
        answer:
          'Karena Ungaran masuk zona Semarang, biayanya mengikuti tarif dalam kota: mulai dari satu kamar dengan blind van sampai rumah tiga kamar ke atas dengan box. Angka pasti ditentukan setelah volume dan akses diperiksa; yang disepakati setelah survei tidak berubah pada hari-H.',
      },
      {
        id: 'cluster',
        question: 'Bisa masuk ke cluster atau perumahan dengan gerbang?',
        answer:
          'Bisa. Kami meminta informasi gerbang, jam bongkar muat, dan izin dari pengelola sebelum hari-H. Jika truk besar tidak diizinkan masuk, armada diturunkan ke blind van atau barang dipindahkan ke titik muat terdekat.',
      },
      {
        id: 'survei',
        question: 'Apakah survei di Ungaran gratis?',
        answer:
          'Ya, survei dan konsultasi gratis untuk Ungaran dan sekitarnya. Jika Anda belum berada di lokasi, survei bisa dilakukan lewat video call dengan menunjukkan akses dan barang.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama pindahan Semarang–Ungaran?',
        answer:
          'Perjalanan sekitar 30–45 menit tergantung titik awal, titik tujuan, dan kondisi lalu lintas. Waktu bongkar muat dan penataan ditentukan oleh volume barang; untuk satu kamar biasanya selesai dalam satu kunjungan.',
      },
      {
        id: 'luar-kota',
        question: 'Bisa pindah dari Ungaran ke luar kota?',
        answer:
          'Bisa. Ungaran bisa menjadi titik jemput untuk rute antar kota, misalnya ke Jakarta, Surabaya, atau Bali. Rutenya disambung dengan jasa pindah antar kota yang sama, bukan diserahkan ke agen lain di tengah jalan.',
      },
    ],
    related: ['rumah', 'kos', 'kantor'],
  },

  salatiga: {
    id: 'salatiga',
    city: AREA_CITY.salatiga,
    title: 'Jasa Pindah Salatiga',
    meta: {
      title: 'Jasa Pindah Salatiga — Kos, Rumah & Kantor | Geserin',
      description:
        'Jasa pindah Salatiga dari Semarang untuk kos, rumah, dan kantor. Rute sekitar 1,5 jam, kru berangkat dari Semarang, dan harga dikunci setelah survei.',
      keywords: [
        'jasa pindah salatiga',
        'pindahan semarang salatiga',
        'jasa pindah kos salatiga',
        'sewa truk pindah salatiga',
        'pindah rumah salatiga',
      ],
    },
    serviceType: 'Jasa Pindah Salatiga',
    hero: {
      eyebrow: 'Semarang ↔ Salatiga · Zona Jawa Tengah–DIY',
      h1: 'Jasa Pindah Salatiga, Termasuk Kos dan Rumah',
      lead: 'Pindahan dari Semarang ke Salatiga atau sebaliknya, sekitar 1,5 jam lewat rute Bawen atau tol. Salatiga masuk zona Jawa Tengah–DIY, jadi band harga di halaman ini adalah rute Semarang–Salatiga, bukan tarif dalam kota Semarang.',
      bullets: [
        {
          title: 'Kos dan rumah',
          body: 'Satu kamar dengan blind van, atau rumah penuh dengan box dan kru tambahan.',
        },
        {
          title: 'Rute 1,5 jam',
          body: 'Berangkat pagi, tiba siang, dan penataan selesai di hari yang sama.',
        },
        {
          title: 'Kru yang sama',
          body: 'Kru memuat di Semarang dan menurunkan di Salatiga, bukan berganti di tengah jalan.',
        },
      ],
    },
    summary:
      'Jasa pindah Salatiga untuk kos, rumah, dan kantor, sekitar 1,5 jam dari Semarang. Salatiga dihitung dalam zona Jawa Tengah–DIY, sehingga band harga di hero adalah rute Semarang–Salatiga; volume, akses, dan layanan tambahan menentukan angka akhir setelah survei.',
    intro: {
      title: 'Salatiga: banyak kos, banyak barang kecil yang harus dicatat',
      paragraphs: [
        'Sebagian besar pindahan ke Salatiga adalah kos mahasiswa atau rumah sewa yang kontraknya habis di akhir semester. Barangnya sering kali banyak dan kecil: buku, peralatan dapur, elektronik, dan furnitur rakitan. Untuk pindahan seperti ini, pengepakan per kardus dan daftar inventaris lebih penting daripada truk besar.',
        'Rumah keluarga di Salatiga biasanya berada di jalan yang lebih sempit atau di lereng. Kru memeriksa akses dan jumlah tangga saat survei; jika box tidak bisa masuk, barang dipindahkan dengan blind van atau dipindahkan bertahap ke titik muat. Rute Semarang–Salatiga lewat Bawen atau tol, dan jadwal berangkat pagi biasanya menyelesaikan penataan di hari yang sama.',
        'Kru yang memuat di Semarang ikut menurunkan di Salatiga. Penawaran, invoice, dan klaim tetap atas nama PT Pindah Tanpa Drama; barang yang rusak tidak diselesaikan secara perorangan di lapangan.',
      ],
      highlights: [
        {
          title: 'Pindahan kos',
          body: 'Satu kamar atau studio dengan blind van; barang kecil dikemas dan dicatat.',
        },
        {
          title: 'Akses lereng',
          body: 'Jumlah tangga dan lebar jalan diperiksa sebelum armada ditentukan.',
        },
        {
          title: 'Berangkat pagi',
          body: 'Rute 1,5 jam memungkinkan penataan selesai di hari yang sama.',
        },
        {
          title: 'Lanjut ke rute lain',
          body: 'Salatiga bisa menjadi titik jemput untuk rute antar kota berikutnya.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk jasa pindah Salatiga',
      description:
        'Lingkup kerja disepakati setelah survei. Enam hal berikut selalu ada, baik untuk satu kamar kos maupun rumah.',
      items: [
        {
          title: 'Armada sesuai volume',
          body: 'Blind van untuk kos, engkel atau CDD box untuk rumah dan kantor.',
        },
        {
          title: 'Kru angkat dan bongkar',
          body: 'Dua sampai enam orang, termasuk penanganan tangga dan jalan sempit.',
        },
        {
          title: 'Packing dasar',
          body: 'Bubble wrap, plastik wrap, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari, ranjang, dan meja dibongkar dan dipasang kembali di tujuan.',
        },
        {
          title: 'Penataan',
          body: 'Barang diletakkan di kamar atau ruangan yang Anda tunjuk.',
        },
        {
          title: 'Survei dan penawaran',
          body: 'Gratis di Semarang dan Salatiga; bisa lewat video call jika Anda belum di lokasi.',
        },
      ],
    },
    estimate: {
      label: 'Kisaran Semarang ↔ Salatiga',
      note: 'Salatiga masuk zona Jawa Tengah–DIY. Volume, akses lereng, dan layanan tambahan menentukan harga akhir setelah survei.',
    },
    faqTitle: 'Pertanyaan seputar pindah Salatiga',
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah Semarang–Salatiga?',
        answer:
          'Biaya mengikuti zona Jawa Tengah–DIY, dari satu kamar kos dengan blind van sampai rumah tiga kamar ke atas dengan box. Angka yang disepakati setelah survei tidak berubah pada hari-H selama daftar barang tidak berubah.',
      },
      {
        id: 'kos',
        question: 'Bisa pindah kos hanya dengan beberapa kardus?',
        answer:
          'Bisa. Untuk barang sedikit, blind van dengan dua kru biasanya cukup. Barang kecil tetap dikemas dan dicatat agar tidak tercampur atau tertinggal.',
      },
      {
        id: 'akses',
        question: 'Bagaimana jika rumah berada di lereng atau gang sempit?',
        answer:
          'Kami memeriksa akses saat survei: lebar jalan, jumlah tangga, dan jarak dari titik truk ke pintu. Jika box tidak bisa masuk, armada diturunkan atau barang dipindahkan bertahap ke titik muat.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama perjalanan Semarang–Salatiga?',
        answer:
          'Sekitar 1,5 jam tergantung titik awal, rute, dan lalu lintas. Berangkat pagi biasanya cukup untuk menyelesaikan bongkar dan penataan di hari yang sama.',
      },
      {
        id: 'luar-kota',
        question: 'Bisa lanjut dari Salatiga ke luar kota?',
        answer:
          'Bisa. Salatiga dapat menjadi titik jemput untuk rute antar kota seperti Jakarta, Surabaya, atau Bali. Rute disambung dengan layanan antar kota yang sama, dengan penawaran dan invoice dari PT Pindah Tanpa Drama.',
      },
    ],
    related: ['kos', 'rumah', 'antar-kota'],
  },

  magelang: {
    id: 'magelang',
    city: AREA_CITY.magelang,
    title: 'Jasa Pindah Magelang',
    meta: {
      title: 'Jasa Pindah Magelang — Rumah, Kantor & Toko | Geserin',
      description:
        'Jasa pindah Magelang dari Semarang untuk rumah, kantor, dan toko. Rute sekitar 2 jam, kru berangkat dari Semarang, harga dikunci setelah survei.',
      keywords: [
        'jasa pindah magelang',
        'pindahan semarang magelang',
        'jasa pindah rumah magelang',
        'sewa truk pindah magelang',
        'pindah kantor magelang',
      ],
    },
    serviceType: 'Jasa Pindah Magelang',
    hero: {
      eyebrow: 'Semarang ↔ Magelang · Zona Jawa Tengah–DIY',
      h1: 'Jasa Pindah Magelang untuk Rumah, Kantor, dan Toko',
      lead: 'Pindahan dari Semarang ke Magelang atau sebaliknya, sekitar 2 jam lewat Bawen atau Temanggung. Magelang masuk zona Jawa Tengah–DIY, jadi band harga di halaman ini adalah rute Semarang–Magelang, bukan tarif dalam kota Semarang.',
      bullets: [
        {
          title: 'Rumah dan usaha',
          body: 'Isi rumah, kantor kecil, atau toko dengan barang dagangan yang perlu dicatat.',
        },
        {
          title: 'Rute 2 jam',
          body: 'Berangkat pagi, tiba siang, dan penataan selesai di hari yang sama.',
        },
        {
          title: 'Akses jalan menanjak',
          body: 'Jalan menanjak dan gang sempit diperiksa sebelum armada ditentukan.',
        },
      ],
    },
    summary:
      'Jasa pindah Magelang untuk rumah, kantor, dan toko, sekitar 2 jam dari Semarang. Magelang dihitung dalam zona Jawa Tengah–DIY, sehingga band harga di hero adalah rute Semarang–Magelang; volume, akses, dan layanan tambahan menentukan angka akhir setelah survei.',
    intro: {
      title: 'Magelang: pindahan yang sering membawa barang usaha',
      paragraphs: [
        'Di Magelang, pindahan tidak selalu berhenti di rumah. Toko, kantor kecil, dan gudang ikut berpindah, kadang dalam jadwal yang sama. Barang dagangan perlu dihitung dan dipisahkan dari barang rumah tangga agar tidak tercampur saat bongkar; kru memakai daftar inventaris untuk keduanya.',
        'Rute Semarang–Magelang lewat Bawen atau Temanggung, dengan jalan menanjak di beberapa bagian. Untuk rumah di gang sempit atau jalan yang tidak bisa dilewati box, armada diturunkan ke engkel atau blind van. Keputusan ini diambil dari hasil survei, bukan setelah truk tiba di mulut gang.',
        'Kru yang sama memuat di Semarang dan menurunkan di Magelang. Penawaran, invoice, dan klaim atas nama PT Pindah Tanpa Drama; barang yang rusak ditangani sebagai klaim badan usaha, bukan urusan perorangan di lapangan.',
      ],
      highlights: [
        {
          title: 'Barang usaha',
          body: 'Barang toko dan kantor dihitung terpisah dari barang rumah tangga.',
        },
        {
          title: 'Jalan menanjak',
          body: 'Rute dan akses diperiksa untuk memilih armada yang bisa sampai.',
        },
        {
          title: 'Satu jadwal',
          body: 'Rumah dan toko bisa dipindahkan dalam satu rangkaian kerja.',
        },
        {
          title: 'Bisa lanjut antar kota',
          body: 'Magelang dapat menjadi titik jemput untuk rute antar kota berikutnya.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk jasa pindah Magelang',
      description:
        'Lingkup kerja disepakati setelah survei. Enam hal berikut selalu ada, termasuk untuk barang usaha.',
      items: [
        {
          title: 'Armada sesuai akses',
          body: 'Blind van, engkel box, atau CDD box menurut volume dan lebar jalan di Magelang.',
        },
        {
          title: 'Kru angkat dan bongkar',
          body: 'Dua sampai enam orang, termasuk penanganan jalan menanjak dan tangga.',
        },
        {
          title: 'Packing dasar',
          body: 'Bubble wrap, plastik wrap, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari, ranjang, dan rak toko dibongkar dan dipasang kembali.',
        },
        {
          title: 'Inventaris barang usaha',
          body: 'Barang toko atau kantor dicatat terpisah agar mudah dicek di tujuan.',
        },
        {
          title: 'Survei dan penawaran',
          body: 'Gratis di Semarang dan Magelang; bisa lewat video call jika Anda belum di lokasi.',
        },
      ],
    },
    estimate: {
      label: 'Kisaran Semarang ↔ Magelang',
      note: 'Magelang masuk zona Jawa Tengah–DIY. Volume, akses jalan menanjak, dan layanan tambahan menentukan harga akhir setelah survei.',
    },
    faqTitle: 'Pertanyaan seputar pindah Magelang',
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah Semarang–Magelang?',
        answer:
          'Biaya mengikuti zona Jawa Tengah–DIY, dari satu kamar dengan blind van sampai rumah tiga kamar ke atas dengan box. Angka pasti ditentukan setelah volume dan akses diperiksa; penawaran yang disepakati tidak berubah pada hari-H.',
      },
      {
        id: 'usaha',
        question: 'Bisa pindah toko atau kantor kecil sekaligus?',
        answer:
          'Bisa. Barang usaha dihitung dan dicatat terpisah dari barang rumah tangga, dan bisa dipindahkan dalam satu jadwal. Untuk toko yang tetap harus buka, pengaturan waktu bongkar bisa dibagi menjadi beberapa tahap.',
      },
      {
        id: 'akses',
        question: 'Bagaimana jika jalan ke rumah menanjak atau sempit?',
        answer:
          'Kami memeriksa lebar jalan, tanjakan, dan jarak dari titik truk ke pintu saat survei. Jika box tidak bisa masuk, armada diturunkan ke engkel atau blind van, atau barang dipindahkan bertahap ke titik muat.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama perjalanan Semarang–Magelang?',
        answer:
          'Sekitar 2 jam tergantung titik awal, rute, dan lalu lintas. Berangkat pagi biasanya cukup untuk bongkar dan penataan di hari yang sama.',
      },
      {
        id: 'luar-kota',
        question: 'Bisa lanjut dari Magelang ke luar kota?',
        answer:
          'Bisa. Magelang dapat menjadi titik jemput untuk rute antar kota seperti Jakarta, Surabaya, atau Bali. Rute disambung dengan layanan antar kota yang sama, bukan diserahkan ke agen lain.',
      },
    ],
    related: ['rumah', 'kantor', 'antar-kota'],
  },

  kendal: {
    id: 'kendal',
    city: AREA_CITY.kendal,
    title: 'Jasa Pindah Kendal',
    meta: {
      title: 'Jasa Pindah Kendal — Rumah, Kantor & Gudang | Geserin',
      description:
        'Jasa pindah Kendal dari Semarang untuk rumah, kantor, dan gudang. Kru berangkat dari Semarang, harga dikunci setelah survei, dan packing tersedia.',
      keywords: [
        'jasa pindah kendal',
        'pindahan semarang kendal',
        'jasa pindah rumah kendal',
        'sewa truk pindah kendal',
        'pindah kantor kendal',
      ],
    },
    serviceType: 'Jasa Pindah Kendal',
    hero: {
      eyebrow: 'Semarang ↔ Kendal · Zona Semarang',
      h1: 'Jasa Pindah Kendal untuk Rumah, Kantor, dan Gudang',
      lead: 'Pindahan dari Semarang ke Kendal atau sebaliknya, sekitar 30–40 menit ke barat. Kendal masuk zona Semarang, jadi kisaran harga di halaman ini mengikuti tarif dalam kota, dengan akses kawasan industri sebagai pertimbangan tersendiri.',
      bullets: [
        {
          title: 'Rumah dan kawasan industri',
          body: 'Perumahan, kantor, dan gudang dengan akses yang diperiksa sebelum armada datang.',
        },
        {
          title: 'Kru dari Semarang',
          body: 'Tidak menunggu armada dari kota lain; jadwal ditentukan dari Semarang.',
        },
        {
          title: 'Harga dikunci',
          body: 'Angka yang disepakati setelah survei tidak berubah selama daftar barang tetap.',
        },
      ],
    },
    summary:
      'Jasa pindah Kendal untuk rumah, kantor, dan gudang, sekitar 30–40 menit dari Semarang. Kendal dihitung dalam zona Semarang, sehingga band harga di hero mengikuti tarif dalam kota; volume, akses kawasan industri, dan layanan tambahan menentukan angka akhir setelah survei.',
    intro: {
      title: 'Kendal: dua pola akses dalam satu kabupaten',
      paragraphs: [
        'Kendal punya dua wajah yang berbeda untuk pindahan. Di perumahan dan pusat kota, aksesnya mirip Semarang: gerbang, jalan lingkungan, dan rumah dua lantai. Di kawasan industri, yang dominan adalah gudang, kantor pabrik, dan barang yang harus masuk atau keluar pada jam operasional tertentu.',
        'Untuk gudang, kru memeriksa tinggi pintu, lebar area bongkar, dan apakah ada dock atau forklift di lokasi. Untuk rumah, yang diperiksa adalah lebar gang, jumlah tangga, dan izin lingkungan. Armada yang sama belum tentu cocok untuk keduanya, jadi keputusan box atau engkel diambil dari hasil survei.',
        'Kru yang sama memuat di Semarang dan menurunkan di Kendal. Penawaran, invoice, dan klaim atas nama PT Pindah Tanpa Drama; barang dicatat dalam inventaris bersama sebelum dimuat.',
      ],
      highlights: [
        {
          title: 'Gudang dan kantor',
          body: 'Akses dock, tinggi pintu, dan jam operasional diperiksa sebelum hari-H.',
        },
        {
          title: 'Perumahan',
          body: 'Gerbang, jalan lingkungan, dan tangga diperiksa untuk memilih armada.',
        },
        {
          title: 'Dekat dari Semarang',
          body: 'Rute 30–40 menit membuat pindahan kecil bisa selesai setengah hari.',
        },
        {
          title: 'Satu badan usaha',
          body: 'Invoice dan klaim dari PT, bukan dari kru perorangan.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk jasa pindah Kendal',
      description:
        'Lingkup kerja disepakati setelah survei. Enam hal berikut selalu ada, baik untuk rumah maupun gudang.',
      items: [
        {
          title: 'Armada sesuai akses',
          body: 'Blind van, engkel box, atau CDD box menurut volume dan area bongkar di Kendal.',
        },
        {
          title: 'Kru angkat dan bongkar',
          body: 'Dua sampai enam orang, termasuk penanganan barang berat dan tangga.',
        },
        {
          title: 'Packing dasar',
          body: 'Bubble wrap, plastik wrap, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Bongkar pasang furnitur',
          body: 'Lemari, ranjang, dan rak kantor dibongkar dan dipasang kembali.',
        },
        {
          title: 'Koordinasi akses',
          body: 'Izin gerbang, jam operasional, dan area bongkar dikonfirmasi sebelum hari-H.',
        },
        {
          title: 'Survei dan penawaran',
          body: 'Gratis di Semarang dan Kendal; bisa lewat video call untuk gudang atau kantor.',
        },
      ],
    },
    estimate: {
      label: 'Kisaran Semarang ↔ Kendal',
      note: 'Kendal masuk zona Semarang. Volume, akses kawasan industri, dan layanan tambahan menentukan harga akhir setelah survei.',
    },
    faqTitle: 'Pertanyaan seputar pindah Kendal',
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah ke Kendal?',
        answer:
          'Kendal masuk zona Semarang, jadi biayanya mengikuti tarif dalam kota: mulai dari satu kamar dengan blind van sampai rumah tiga kamar ke atas dengan box. Angka pasti ditentukan setelah volume dan akses diperiksa.',
      },
      {
        id: 'gudang',
        question: 'Bisa pindah gudang atau kantor pabrik?',
        answer:
          'Bisa. Kami memeriksa tinggi pintu, area bongkar, ada atau tidaknya dock, dan jam operasional. Jika barang harus keluar-masuk pada jam tertentu, jadwal kru disesuaikan.',
      },
      {
        id: 'akses',
        question: 'Bagaimana jika lokasi berada di kawasan industri?',
        answer:
          'Akses kawasan industri biasanya memerlukan izin masuk dan memiliki jam operasional. Kami mengonfirmasi keduanya sebelum hari-H agar truk tidak menunggu di pos keamanan.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama pindahan Semarang–Kendal?',
        answer:
          'Perjalanan sekitar 30–40 menit tergantung titik awal dan tujuan. Untuk satu kamar atau kantor kecil, pindahan biasanya selesai dalam setengah hari.',
      },
      {
        id: 'luar-kota',
        question: 'Bisa lanjut dari Kendal ke luar kota?',
        answer:
          'Bisa. Kendal dapat menjadi titik jemput untuk rute antar kota seperti Jakarta, Surabaya, atau Bali. Rute disambung dengan layanan antar kota yang sama.',
      },
    ],
    related: ['kantor', 'rumah', 'murah'],
  },

  demak: {
    id: 'demak',
    city: AREA_CITY.demak,
    title: 'Jasa Pindah Demak',
    meta: {
      title: 'Jasa Pindah Demak — Rumah, Kos & Toko | Geserin',
      description:
        'Jasa pindah Demak dari Semarang untuk rumah, kos, dan toko. Kru berangkat dari Semarang, harga dikunci setelah survei, dan packing tersedia.',
      keywords: [
        'jasa pindah demak',
        'pindahan semarang demak',
        'jasa pindah rumah demak',
        'sewa truk pindah demak',
        'pindah toko demak',
      ],
    },
    serviceType: 'Jasa Pindah Demak',
    hero: {
      eyebrow: 'Semarang ↔ Demak · Zona Semarang',
      h1: 'Jasa Pindah Demak untuk Rumah, Kos, dan Toko',
      lead: 'Pindahan dari Semarang ke Demak atau sebaliknya, sekitar 45–60 menit ke timur. Demak masuk zona Semarang, jadi kisaran harga di halaman ini mengikuti tarif dalam kota, dengan jalan sempit dan rumah toko sebagai pertimbangan akses.',
      bullets: [
        {
          title: 'Rumah dan toko',
          body: 'Barang rumah tangga dan dagangan dihitung terpisah agar tidak tercampur.',
        },
        {
          title: 'Armada sesuai jalan',
          body: 'Blind van atau engkel untuk jalan sempit; box dipakai jika akses memungkinkan.',
        },
        {
          title: 'Kru dari Semarang',
          body: 'Kru memuat di Semarang dan menurunkan di Demak tanpa berganti di tengah jalan.',
        },
      ],
    },
    summary:
      'Jasa pindah Demak untuk rumah, kos, dan toko, sekitar 45–60 menit dari Semarang. Demak dihitung dalam zona Semarang, sehingga band harga di hero mengikuti tarif dalam kota; volume, lebar jalan, dan layanan tambahan menentukan angka akhir setelah survei.',
    intro: {
      title: 'Demak: jalan sempit, rumah toko, dan barang dagangan',
      paragraphs: [
        'Banyak pindahan ke Demak melibatkan rumah toko atau usaha keluarga, di mana barang dagangan dan barang rumah tangga berada di bangunan yang sama. Kru memisahkan keduanya sejak awal: barang dagangan dicatat dan dikemas tersendiri, sementara furnitur dan barang rumah tangga mengikuti alur biasa.',
        'Jalan di beberapa bagian Demak lebih sempit daripada Semarang, terutama di kawasan permukiman dan pasar. Box besar belum tentu bisa masuk sampai depan pintu, jadi armada bisa diturunkan ke engkel atau blind van, atau barang dipindahkan bertahap ke titik muat. Keputusan ini diambil saat survei.',
        'Kru yang sama memuat di Semarang dan menurunkan di Demak. Penawaran, invoice, dan klaim atas nama PT Pindah Tanpa Drama; barang dicatat dalam inventaris bersama sebelum dimuat.',
      ],
      highlights: [
        {
          title: 'Rumah toko',
          body: 'Barang dagangan dipisahkan dan dicatat terpisah dari barang rumah tangga.',
        },
        {
          title: 'Jalan sempit',
          body: 'Lebar jalan dan jarak ke pintu diperiksa untuk memilih armada.',
        },
        {
          title: 'Dekat dari Semarang',
          body: 'Rute 45–60 menit membuat pindahan kecil bisa selesai dalam satu kunjungan.',
        },
        {
          title: 'Satu badan usaha',
          body: 'Invoice dan klaim dari PT, bukan dari kru perorangan.',
        },
      ],
    },
    included: {
      title: 'Yang termasuk jasa pindah Demak',
      description:
        'Lingkup kerja disepakati setelah survei. Enam hal berikut selalu ada, termasuk untuk rumah toko.',
      items: [
        {
          title: 'Armada sesuai jalan',
          body: 'Blind van, engkel, atau box sesuai lebar jalan dan volume barang.',
        },
        {
          title: 'Kru angkat dan bongkar',
          body: 'Dua sampai enam orang, termasuk penanganan barang dagangan.',
        },
        {
          title: 'Packing dasar',
          body: 'Bubble wrap, plastik wrap, dan moving blanket untuk furnitur.',
        },
        {
          title: 'Pemisahan barang usaha',
          body: 'Barang toko dicatat terpisah agar tidak tercampur saat bongkar.',
        },
        {
          title: 'Penataan',
          body: 'Barang diletakkan di ruangan atau area toko yang Anda tunjuk.',
        },
        {
          title: 'Survei dan penawaran',
          body: 'Gratis di Semarang dan Demak; bisa lewat video call jika Anda belum di lokasi.',
        },
      ],
    },
    estimate: {
      label: 'Kisaran Semarang ↔ Demak',
      note: 'Demak masuk zona Semarang. Volume, lebar jalan, dan layanan tambahan menentukan harga akhir setelah survei.',
    },
    faqTitle: 'Pertanyaan seputar pindah Demak',
    faq: [
      {
        id: 'biaya',
        question: 'Berapa biaya pindah ke Demak?',
        answer:
          'Demak masuk zona Semarang, jadi biayanya mengikuti tarif dalam kota: mulai dari satu kamar dengan blind van sampai rumah tiga kamar ke atas dengan box. Angka pasti ditentukan setelah volume dan akses diperiksa.',
      },
      {
        id: 'toko',
        question: 'Bisa pindah rumah toko sekaligus?',
        answer:
          'Bisa. Barang dagangan dipisahkan dan dicatat terpisah dari barang rumah tangga, lalu dipindahkan dalam satu jadwal. Jika toko harus tetap buka, pengaturan waktu bongkar bisa dibagi beberapa tahap.',
      },
      {
        id: 'jalan',
        question: 'Bagaimana jika jalan ke rumah sempit?',
        answer:
          'Kami memeriksa lebar jalan dan jarak dari titik truk ke pintu saat survei. Jika box tidak bisa masuk, armada diturunkan ke engkel atau blind van, atau barang dipindahkan bertahap ke titik muat.',
      },
      {
        id: 'durasi',
        question: 'Berapa lama pindahan Semarang–Demak?',
        answer:
          'Perjalanan sekitar 45–60 menit tergantung titik awal dan lalu lintas. Untuk satu kamar atau toko kecil, pindahan biasanya selesai dalam satu kunjungan.',
      },
      {
        id: 'luar-kota',
        question: 'Bisa lanjut dari Demak ke luar kota?',
        answer:
          'Bisa. Demak dapat menjadi titik jemput untuk rute antar kota seperti Jakarta, Surabaya, atau Bali. Rute disambung dengan layanan antar kota yang sama.',
      },
    ],
    related: ['rumah', 'kos', 'murah'],
  },
};
