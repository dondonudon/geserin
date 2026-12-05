import type { ServiceId } from '@/i18n/types';
import type { GuideId } from '@/config/guides';
import type { FaqEntry } from './types';

/**
 * Editorial guides under `/panduan`.
 *
 * These are Indonesian-only long-form pages. The rules for editing:
 * - never type a rupiah figure; point at the price page or the estimator;
 * - one guide = one job. A checklist stays a checklist, a cost anatomy stays a
 *   cost anatomy; do not merge them into a generic "moving tips" page;
 * - every guide links to the commercial pages it supports, so reading leads to
 *   a service page rather than a dead end.
 */

export interface GuideSection {
  /** Anchor id; stable so the table of contents and deep links keep working. */
  id: string;
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
}

export interface GuideContent {
  id: GuideId;
  /** H1. */
  title: string;
  /** Lead paragraph under the H1. */
  description: string;
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
  updated: string;
  readingTime: string;
  sections: readonly GuideSection[];
  faqTitle: string;
  faq: readonly FaqEntry[];
  relatedGuides: readonly GuideId[];
  relatedServices: readonly ServiceId[];
}

export const GUIDE_CHROME = {
  eyebrow: 'Panduan',
  hubTitle: 'Panduan Pindahan Semarang',
  hubDescription:
    'Checklist, anatomi biaya, dan cara packing yang bisa dipakai sebelum memesan jasa pindah. Ditulis dari pekerjaan yang benar-benar kami tangani, bukan dari daftar tips umum.',
  hubLabel: 'Panduan',
  relatedHeading: 'Panduan terkait',
  relatedDescription: 'Bacaan lain yang biasanya dibuka bersama halaman ini.',
  readCta: 'Baca panduan',
  updatedLabel: 'Diperbarui',
  allGuides: 'Semua panduan',
} as const;

export const GUIDE_HUB_META = {
  title: 'Panduan Pindahan Semarang — Checklist & Biaya | Geserin',
  description:
    'Panduan pindahan Semarang: checklist kos dan rumah, anatomi biaya, cara packing barang pecah belah, dan rencana pindah kantor tanpa menghentikan operasional.',
  keywords: [
    'panduan pindahan semarang',
    'checklist pindah kos',
    'checklist pindah rumah',
    'biaya pindah semarang',
    'cara packing barang pecah belah',
    'checklist pindah kantor',
  ],
} as const;

export const GUIDE_CONTENT: Record<GuideId, GuideContent> = {
  'pindah-kos-checklist': {
    id: 'pindah-kos-checklist',
    title: 'Checklist Pindah Kos Semarang: 14 Hari Sebelum sampai Hari-H',
    description:
      'Urutan kerja yang membuat pindahan kos tidak berakhir dengan barang tertinggal, kunci belum dikembalikan, atau truk datang saat kamar masih penuh.',
    meta: {
      title: 'Checklist Pindah Kos Semarang — 14 Hari Sebelum | Geserin',
      description:
        'Checklist pindah kos Semarang dari H-14 sampai hari-H: bereskan barang, jadwalkan angkut, catat inventaris, dan serahkan kunci tanpa drama.',
      keywords: [
        'checklist pindah kos semarang',
        'pindah kos semarang',
        'tips pindah kos',
        'persiapan pindah kos',
        'jasa pindah kos semarang',
      ],
    },
    updated: '2026-12-05',
    readingTime: '6 menit baca',
    sections: [
      {
        id: 'h-14',
        title: 'H-14: putuskan apa yang ikut dan apa yang tidak',
        paragraphs: [
          'Pindahan kos paling sering kelebihan barang karena semuanya dimasukkan ke kardus tanpa disortir. Mulai dari barang yang tidak pernah dipakai sebulan terakhir: pakaian, alat masak, buku, dan kabel. Pisahkan menjadi tiga kelompok—ikut, disumbangkan atau dijual, dan dibuang.',
          'Ukur juga furnitur besar yang akan ikut. Lemari, ranjang, dan meja kerja menentukan apakah satu blind van cukup atau perlu engkel. Foto barang dan kirim ke jasa pindah agar perkiraan armada tidak berubah di hari-H.',
        ],
        list: [
          'Sortir pakaian, buku, alat masak, dan elektronik yang tidak dipakai.',
          'Ukur furnitur besar; tentukan mana yang dibongkar dan mana yang ditinggal.',
          'Cek tanggal akhir kontrak dan aturan pengembalian kunci.',
        ],
      },
      {
        id: 'h-7',
        title: 'H-7: pesan angkut dan siapkan kotak',
        paragraphs: [
          'Pesan jasa pindah setelah volume barang diketahui. Untuk satu kamar, blind van dengan dua kru biasanya cukup; untuk studio atau kos dengan banyak furnitur, engkel lebih aman. Konfirmasi jam jemput dan apakah biaya sudah termasuk bongkar pasang.',
          'Kardus bisa berasal dari toko atau dari jasa pindah. Yang penting ukurannya konsisten dan tidak terlalu besar: kardus besar yang penuh buku menjadi terlalu berat untuk diangkat satu orang. Beri label ruangan dan isi di sisi kardus, bukan hanya di atas.',
        ],
        list: [
          'Konfirmasi jadwal, alamat jemput, dan alamat tujuan.',
          'Siapkan kardus, bubble wrap, lakban, dan spidol.',
          'Mulai packing barang yang jarang dipakai; sisakan kebutuhan harian.',
        ],
      },
      {
        id: 'h-3',
        title: 'H-3: bereskan administrasi dan barang berharga',
        paragraphs: [
          'Kos biasanya memiliki tagihan listrik, air, atau internet yang harus diselesaikan sebelum kunci dikembalikan. Foto meteran di hari terakhir dan simpan bukti pembayaran. Jika ada deposit, tanyakan syarat pengembaliannya sekarang, bukan setelah truk pergi.',
          'Kumpulkan dokumen, uang tunai, perhiasan, dan elektronik kecil dalam satu tas yang Anda bawa sendiri, jangan dimasukkan ke kardus angkut. Barang seperti ini paling sering tertinggal karena dianggap sudah aman di dalam kotak.',
        ],
        list: [
          'Selesaikan tagihan listrik, air, dan internet.',
          'Foto meteran dan kondisi kamar sebelum dikosongkan.',
          'Siapkan satu tas untuk dokumen, uang, dan barang berharga.',
        ],
      },
      {
        id: 'hari-h',
        title: 'Hari-H: lakukan pengecekan sebelum truk berangkat',
        paragraphs: [
          'Sebelum kru meninggalkan lokasi, cek setiap ruangan—termasuk kamar mandi, dapur, kolong ranjang, dan stopkontak. Cocokkan jumlah kardus dengan daftar inventaris. Jika ada barang yang belum masuk, masukkan sekarang; menyusul setelah truk berangkat biasanya lebih mahal dan lebih rumit.',
          'Setelah truk berangkat, kembalikan kunci dan minta bukti penyerahan. Jika deposit dikembalikan tunai, hitung di tempat. Jangan menunggu sampai Anda sudah di lokasi baru.',
        ],
        list: [
          'Cek ulang setiap ruangan dan stopkontak.',
          'Cocokkan kardus dengan daftar inventaris.',
          'Kembalikan kunci, foto kondisi kamar, dan selesaikan deposit.',
        ],
      },
      {
        id: 'setelah',
        title: 'Setelah tiba: jangan langsung membongkar semuanya',
        paragraphs: [
          'Letakkan kardus di ruangan yang sesuai sebelum membuka. Membuka semua kardus di ruang tamu hanya memindahkan kekacauan ke lokasi baru. Mulai dari kamar mandi, dapur, dan tempat tidur—tiga area yang membuat rumah bisa dipakai tidur pada hari pertama.',
          'Periksa barang pecah belah dan elektronik sebelum kru meninggalkan lokasi. Jika ada kerusakan, laporkan saat itu juga dan foto barangnya; klaim yang diajukan setelah beberapa hari lebih sulit dibuktikan.',
        ],
      },
    ],
    faqTitle: 'Pertanyaan seputar pindah kos',
    faq: [
      {
        id: 'tanpa-jasa',
        question: 'Apakah checklist ini bisa dipakai tanpa memesan jasa pindah?',
        answer:
          'Bisa. Checklist-nya berlaku untuk pindahan yang Anda angkut sendiri. Jika memakai jasa pindah, bagian H-7 dan hari-H tetap berguna: yang berubah hanya siapa yang mengangkat dan mengemudikan truk.',
      },
      {
        id: 'barang-sedikit',
        question: 'Barang saya hanya beberapa kardus. Apakah tetap perlu blind van?',
        answer:
          'Tidak selalu. Jika barang bisa dibawa dengan mobil pribadi, tidak perlu menyewa armada. Blind van masuk akal ketika ada furnitur, kardus besar, atau barang yang tidak muat di bagasi.',
      },
      {
        id: 'furnitur',
        question: 'Apakah lemari dan ranjang dibongkar?',
        answer:
          'Lemari dan ranjang biasanya dibongkar agar bisa melewati pintu dan tangga. Bongkar pasang dihitung sebagai layanan tambahan dan disepakati sebelum hari-H, bukan setelah kru tiba.',
      },
      {
        id: 'deposit',
        question: 'Kapan sebaiknya mengurus deposit kos?',
        answer:
          'Selesaikan sebelum kunci dikembalikan. Foto kondisi kamar dan meteran, lalu minta bukti pengembalian deposit. Jika deposit dipotong, tanyakan rinciannya saat itu juga.',
      },
    ],
    relatedGuides: ['biaya-pindah-semarang', 'packing-barang-pecah-belah', 'pindah-rumah-checklist'],
    relatedServices: ['kos', 'murah', 'packing'],
  },

  'biaya-pindah-semarang': {
    id: 'biaya-pindah-semarang',
    title: 'Biaya Pindah Semarang: Apa Saja yang Masuk dan Apa yang Menambah Harga',
    description:
      'Kerangka membaca penawaran pindahan: komponen yang selalu ada, lima hal yang menggeser angka, dan tanda-tanda penawaran yang perlu dipertanyakan.',
    meta: {
      title: 'Biaya Pindah Semarang — Apa Saja yang Masuk | Geserin',
      description:
        'Panduan biaya pindah Semarang: komponen harga, lima faktor yang menggesernya, cara membaca penawaran, dan cara menekan biaya tanpa merusak barang.',
      keywords: [
        'biaya pindah semarang',
        'harga pindah rumah semarang',
        'rincian biaya pindahan',
        'cara membaca penawaran pindah',
        'harga jasa pindah semarang',
      ],
    },
    updated: '2026-12-05',
    readingTime: '7 menit baca',
    sections: [
      {
        id: 'komponen',
        title: 'Komponen yang selalu ada di penawaran',
        paragraphs: [
          'Penawaran pindahan yang bisa dibandingkan memiliki komponen yang sama: armada, kru, material packing dasar, dan lingkup kerja. Tanpa keempatnya, angka yang lebih murah belum tentu lebih murah—bisa jadi armadanya lebih kecil, kru lebih sedikit, atau packing tidak termasuk.',
          'Armada ditentukan oleh volume, bukan oleh jumlah kamar saja. Kru ditentukan oleh armada dan akses—rumah dengan tangga atau barang berat membutuhkan lebih banyak orang. Material packing dasar biasanya bubble wrap, plastik wrap, dan moving blanket; full packing menambah kardus dan tenaga kerja.',
        ],
        list: [
          'Armada: blind van, engkel box, atau CDD box.',
          'Kru: dua sampai enam orang, sesuai volume dan akses.',
          'Packing dasar: bubble wrap, plastik wrap, moving blanket.',
          'Lingkup: bongkar, muat, angkut, turun, dan penataan.',
        ],
      },
      {
        id: 'lima-faktor',
        title: 'Lima hal yang menggeser harga',
        paragraphs: [
          'Volume barang adalah faktor pertama, tetapi bukan satu-satunya. Akses lokasi—lantai, lift, lebar gang, tinggi gapura—sering mengubah harga setelah survei karena menentukan berapa lama kru bekerja dan armada apa yang bisa masuk. Jarak tempuh menentukan zona tarif: dalam kota Semarang, Jawa Tengah–DIY, atau antar provinsi.',
          'Waktu dan musim juga berpengaruh. Akhir bulan, akhir pekan, dan masa kontrak kos habis membuat jadwal kru padat; tanggal yang fleksibel bisa menurunkan biaya. Terakhir, tambahan layanan—full packing, bongkar pasang furnitur, atau packing kayu—ditambahkan di atas tarif dasar dan harus disebut sejak awal.',
        ],
        list: [
          'Volume barang: isi kamar, rumah, atau gudang.',
          'Akses: lift, tangga, gang, gerbang, dan jarak ke pintu.',
          'Jarak: zona dalam kota, Jawa Tengah–DIY, atau antar provinsi.',
          'Waktu: akhir bulan, akhir pekan, dan musim pindahan.',
          'Tambahan: full packing, bongkar pasang, packing kayu.',
        ],
      },
      {
        id: 'membaca-penawaran',
        title: 'Cara membaca penawaran tanpa terkecoh',
        paragraphs: [
          'Angka total saja tidak cukup. Cari baris yang menyebut armada, jumlah kru, material yang termasuk, dan apakah bongkar pasang sudah dihitung. Jika penawaran hanya menulis "paket pindah" tanpa rincian, tanyakan apa yang tidak termasuk—terutama lantai tinggi, barang besar, dan packing.',
          'Perhatikan juga apakah harga dikunci setelah survei atau masih bisa berubah. Penawaran yang jujur biasanya menyebut kondisi yang bisa mengubah angka, misalnya barang bertambah setelah survei atau akses yang ternyata berbeda. Yang perlu dipertanyakan adalah penawaran yang terlihat murah lalu naik di hari-H tanpa dasar yang jelas.',
        ],
      },
      {
        id: 'tanda-bahaya',
        title: 'Tanda penawaran yang perlu dipertanyakan',
        paragraphs: [
          'Harga yang jauh lebih rendah dari pasar bisa berarti salah satu komponen tidak ada: kru lebih sedikit, packing tidak termasuk, atau armada yang datang lebih kecil dari volume. Tanyakan siapa yang menanggung kerusakan dan apakah ada badan usaha yang bisa ditagih.',
          'Waspadai juga permintaan pembayaran penuh sebelum pekerjaan dimulai tanpa survei, atau penawaran yang tidak menyebut alamat dan tanggal. Pindahan adalah pekerjaan yang bisa diukur; penawaran yang tidak bisa dijelaskan komponennya sebaiknya tidak dipilih hanya karena angkanya paling kecil.',
        ],
      },
      {
        id: 'menekan-biaya',
        title: 'Menekan biaya tanpa merusak barang',
        paragraphs: [
          'Cara termurah adalah mengurangi pekerjaan yang tidak perlu: kemas sendiri barang yang aman, jual atau sumbangkan furnitur yang tidak ikut, dan pilih tanggal yang tidak bertepatan dengan akhir bulan. Untuk barang sedikit, blind van lebih hemat daripada box.',
          'Jangan memotong biaya dengan mengurangi kru untuk barang berat atau melewatkan packing untuk barang pecah belah. Kerusakan satu barang sering menelan selisih harga yang dihemat. Jika anggaran terbatas, kurangi volume—bukan perlindungan.',
        ],
      },
    ],
    faqTitle: 'Pertanyaan seputar biaya pindah',
    faq: [
      {
        id: 'survei',
        question: 'Apakah survei berbayar?',
        answer:
          'Survei dan konsultasi gratis untuk area Semarang dan sekitarnya. Untuk lokasi yang jauh, survei bisa diganti video call dengan menunjukkan akses dan barang.',
      },
      {
        id: 'harga-berubah',
        question: 'Mengapa harga bisa berubah setelah survei?',
        answer:
          'Harga berubah jika faktanya berubah: barang bertambah, akses ternyata berbeda, atau ada layanan tambahan yang sebelumnya tidak diminta. Perubahan itu harus dijelaskan sebelum pekerjaan dimulai, bukan setelah barang di atas truk.',
      },
      {
        id: 'packing',
        question: 'Apakah packing selalu termasuk?',
        answer:
          'Packing dasar untuk furnitur biasanya termasuk. Full packing—kardus, bubble wrap, dan tenaga kerja untuk seluruh barang—adalah layanan tambahan yang dihitung dari volume.',
      },
      {
        id: 'dibandingkan',
        question: 'Bagaimana membandingkan dua penawaran yang berbeda?',
        answer:
          'Samakan dulu lingkupnya: armada, jumlah kru, material packing, bongkar pasang, dan lantai. Setelah itu bandingkan harga. Penawaran tanpa rincian tidak bisa dibandingkan hanya dari angka total.',
      },
    ],
    relatedGuides: ['pindah-kos-checklist', 'pindah-rumah-checklist', 'pindah-kantor-checklist'],
    relatedServices: ['rumah', 'murah', 'kantor'],
  },

  'pindah-rumah-checklist': {
    id: 'pindah-rumah-checklist',
    title: 'Checklist Pindah Rumah Semarang: Barang, Akses, dan Jadwal',
    description:
      'Panduan kerja untuk pindahan rumah: survei, inventaris per ruangan, akses lift dan tangga, packing, sampai pengecekan di rumah baru.',
    meta: {
      title: 'Checklist Pindah Rumah Semarang — Barang & Akses | Geserin',
      description:
        'Checklist pindah rumah Semarang: survei, inventaris per ruangan, akses lift dan tangga, packing, dan pengecekan di rumah baru.',
      keywords: [
        'checklist pindah rumah semarang',
        'persiapan pindah rumah',
        'tips pindah rumah',
        'jasa pindah rumah semarang',
        'akses pindah rumah',
      ],
    },
    updated: '2026-12-05',
    readingTime: '7 menit baca',
    sections: [
      {
        id: 'survei',
        title: 'Mulai dari survei, bukan dari daftar barang',
        paragraphs: [
          'Daftar barang di atas kertas jarang sama dengan isi rumah sebenarnya. Survei menutup selisih itu: kru melihat volume, jumlah tangga, lebar pintu, dan barang yang perlu dibongkar. Dari sini armada dan jumlah kru ditentukan, bukan dari perkiraan "rumah tiga kamar".',
          'Jika Anda belum berada di lokasi, video call bisa menggantikan survei. Tunjukkan setiap ruangan, lemari, dapur, dan akses masuk. Untuk barang yang tidak bisa dipindahkan—piano, brankas, akuarium besar—sebutkan sejak awal agar penanganannya disiapkan.',
        ],
        list: [
          'Tentukan tanggal dan alamat asal-tujuan.',
          'Tunjukkan setiap ruangan dan akses masuk lewat survei atau video call.',
          'Sebutkan barang khusus: piano, brankas, akuarium, barang seni.',
        ],
      },
      {
        id: 'inventaris',
        title: 'Buat inventaris per ruangan',
        paragraphs: [
          'Inventaris yang berguna bukan daftar semua barang, tetapi daftar kardus dan barang besar per ruangan. Beri nomor pada kardus, tulis ruangan tujuan di sisi kardus, dan catat barang bernilai di buku atau ponsel. Di rumah baru, nomor yang sama memandu kru menempatkan kardus di ruangan yang benar.',
          'Pisahkan barang yang tidak ikut pindah: dijual, disumbangkan, atau dibuang. Barang yang masih ada di rumah saat kru datang akan memakan ruang truk dan waktu, meskipun tidak masuk inventaris.',
        ],
        list: [
          'Nomori kardus dan tulis ruangan tujuan di sisinya.',
          'Catat barang bernilai dan barang yang dibongkar.',
          'Sisihkan barang yang dijual, disumbangkan, atau dibuang.',
        ],
      },
      {
        id: 'akses',
        title: 'Periksa akses di kedua ujung',
        paragraphs: [
          'Akses menentukan armada dan waktu kerja. Di rumah asal, periksa lebar gang, tinggi gapura, dan apakah box bisa berhenti dekat pintu. Di rumah tujuan, periksa lift, loading dock, lebar pintu, dan aturan gedung—terutama untuk apartemen yang memerlukan booking lift atau deposit.',
          'Jika akses tidak memungkinkan box, barang bisa dipindahkan dengan blind van atau dipindahkan bertahap ke titik muat. Keputusan ini lebih murah diambil saat survei daripada setelah truk tiba dan tidak bisa masuk.',
        ],
        list: [
          'Ukur lebar gang dan tinggi gapura di rumah asal.',
          'Cek lift, loading dock, dan aturan gedung di rumah tujuan.',
          'Tanyakan izin parkir atau jam bongkar muat.',
        ],
      },
      {
        id: 'packing',
        title: 'Packing: kerjakan yang berisiko lebih dulu',
        paragraphs: [
          'Barang pecah belah, elektronik, dan barang seni dikemas lebih dulu karena membutuhkan waktu dan material lebih banyak. Pakaian, buku, dan barang tahan banting bisa dikemas belakangan. Jangan mencampur barang berat dengan barang pecah belah dalam satu kardus.',
          'Untuk furnitur, bongkar bagian yang memang dirancang untuk dibongkar—lemari, ranjang, meja kerja. Simpan baut dalam kantong berlabel yang ditempel ke bagian furnitur. Kru yang membongkar akan memasang kembali; baut yang hilang memperpanjang pekerjaan di rumah baru.',
        ],
        list: [
          'Kemas barang pecah belah, elektronik, dan seni lebih dulu.',
          'Simpan baut furnitur dalam kantong berlabel.',
          'Jangan mencampur barang berat dan barang pecah belah.',
        ],
      },
      {
        id: 'hari-h',
        title: 'Hari-H dan setelah tiba',
        paragraphs: [
          'Siapkan satu tas untuk dokumen, uang, obat, dan pakaian ganti sehari. Tas ini tidak masuk truk. Sebelum truk berangkat, cek setiap ruangan, kolong tempat tidur, dan stopkontak. Foto kondisi rumah asal setelah kosong untuk bukti jika ada pertanyaan dari pemilik.',
          'Di rumah baru, tunjukkan ruangan tujuan sebelum kardus diturunkan. Periksa barang pecah belah dan elektronik sebelum kru pergi. Jika ada kerusakan, foto dan laporkan saat itu juga; klaim yang diajukan beberapa hari kemudian lebih sulit dibuktikan.',
        ],
        list: [
          'Siapkan tas pribadi yang tidak masuk truk.',
          'Cek ulang seluruh rumah sebelum truk berangkat.',
          'Tunjukkan ruangan tujuan dan periksa barang sebelum kru pergi.',
        ],
      },
    ],
    faqTitle: 'Pertanyaan seputar pindah rumah',
    faq: [
      {
        id: 'survei',
        question: 'Apakah survei perlu dilakukan di kedua rumah?',
        answer:
          'Idealnya ya, terutama untuk rumah tujuan yang memiliki lift, tangga, atau aturan gedung. Jika tidak memungkinkan, video call dengan showing akses dan ruangan bisa dipakai.',
      },
      {
        id: 'packing-sendiri',
        question: 'Bisakah saya packing sendiri untuk menghemat biaya?',
        answer:
          'Bisa. Barang yang sudah dikemas sendiri mengurangi waktu kerja kru. Pastikan kardus tidak terlalu berat dan barang pecah belah tetap dilindungi; kerusakan akibat packing sendiri tidak bisa diklaim sebagai kesalahan kru.',
      },
      {
        id: 'barang-khusus',
        question: 'Bagaimana dengan piano atau brankas?',
        answer:
          'Sebutkan sejak survei. Barang seperti ini membutuhkan alat, jumlah kru, dan kadang jalur khusus. Jika tidak direncanakan, pekerjaan bisa tertunda atau barang tidak bisa dipindahkan pada hari-H.',
      },
      {
        id: 'hari-h',
        question: 'Apakah saya harus berada di lokasi saat pindahan?',
        answer:
          'Sebaiknya ya, atau wakilkan seseorang yang tahu ruangan tujuan dan berwenang mengambil keputusan. Kru perlu konfirmasi untuk penempatan barang dan akses.',
      },
    ],
    relatedGuides: ['biaya-pindah-semarang', 'packing-barang-pecah-belah', 'pindah-kos-checklist'],
    relatedServices: ['rumah', 'apartemen', 'packing'],
  },

  'packing-barang-pecah-belah': {
    id: 'packing-barang-pecah-belah',
    title: 'Cara Packing Barang Pecah Belah untuk Pindahan',
    description:
      'Material, urutan membungkus, dan kesalahan yang paling sering membuat gelas atau piring retak meskipun kardusnya sudah dilakban.',
    meta: {
      title: 'Cara Packing Barang Pecah Belah — Panduan Pindahan | Geserin',
      description:
        'Panduan packing barang pecah belah: material yang tepat, cara membungkus per item, mengisi ruang kosong, memberi label, dan packing kayu untuk barang rapuh.',
      keywords: [
        'cara packing barang pecah belah',
        'packing piring dan gelas',
        'packing barang rapuh pindahan',
        'jasa packing semarang',
        'packing kayu barang pecah belah',
      ],
    },
    updated: '2026-12-05',
    readingTime: '6 menit baca',
    sections: [
      {
        id: 'material',
        title: 'Material yang benar-benar dibutuhkan',
        paragraphs: [
          'Barang pecah belah tidak cukup dilindungi dengan satu lapis bubble wrap. Yang dibutuhkan adalah kardus yang kokoh, bubble wrap atau kertas pembungkus per item, sekat atau pembatas, dan lakban. Untuk barang bernilai, peti kayu lebih aman daripada kardus bertumpuk.',
          'Jangan memakai kardus bekas yang sudah lembap atau penyok. Kardus seperti itu kehilangan kekuatan dan mudah pecah saat diangkat. Jika memakai kardus bekas, pastikan tidak ada sisa cairan atau benda tajam di dalamnya.',
        ],
        list: [
          'Kardus kokoh, bukan kardus lembap atau penyok.',
          'Bubble wrap atau kertas pembungkus per item.',
          'Sekat atau pembatas antarbarang.',
          'Lakban, spidol, dan label FRAGILE.',
        ],
      },
      {
        id: 'per-item',
        title: 'Bungkus per item, bukan per tumpukan',
        paragraphs: [
          'Setiap piring dan gelas dibungkus sendiri-sendiri sebelum dimasukkan ke kardus. Membungkus tumpukan sekaligus membuat barang saling bergesekan di dalam; satu guncangan cukup untuk membuat retak. Untuk piring, bungkus bagian tengah dan tepinya, lalu susun berdiri, bukan bertumpuk datar.',
          'Gelas dan cangkir diisi bagian dalamnya dengan kertas atau bubble wrap agar tidak penyok, lalu dibungkus bagian luarnya. Barang yang memiliki pegangan—teko, cangkir, vas—diberi lapisan tambahan di bagian pegangan karena itulah bagian yang paling mudah patah.',
        ],
        list: [
          'Bungkus setiap item secara terpisah.',
          'Susun piring berdiri, bukan bertumpuk datar.',
          'Isi bagian dalam gelas dan lindungi pegangan.',
        ],
      },
      {
        id: 'kardus',
        title: 'Isi ruang kosong dan jangan terlalu berat',
        paragraphs: [
          'Ruang kosong di dalam kardus membuat barang bergeser. Isi dengan kertas, bubble wrap, atau kain sampai barang tidak bergerak saat kardus digoyang. Namun jangan mengisi terlalu padat sampai kardus tidak bisa ditutup—tutup yang dipaksa akan terbuka saat diangkat.',
          'Jangan mencampur barang pecah belah dengan barang berat seperti buku atau alat. Barang berat menekan barang pecah belah saat kardus ditumpuk. Batasi berat kardus agar masih bisa diangkat satu orang; kardus yang terlalu berat lebih sering jatuh.',
        ],
      },
      {
        id: 'label',
        title: 'Label yang dibaca saat bongkar',
        paragraphs: [
          'Tulis FRAGILE dan arah atas di sisi kardus, bukan hanya di tutup. Saat kardus ditumpuk, tutup tidak terlihat. Tulis juga ruangan tujuan—dapur, kamar mandi, ruang makan—agar kardus tidak dibuka di tempat yang salah.',
          'Buat daftar isi per kardus. Untuk pindahan kecil, daftar ini bisa ditulis di ponsel; untuk pindahan besar, tempel daftar di kardus. Daftar membantu mengecek apakah semuanya tiba dan menemukan barang yang dibutuhkan lebih dulu.',
        ],
        list: [
          'Tulis FRAGILE di sisi kardus, bukan hanya di tutup.',
          'Tulis ruangan tujuan.',
          'Catat isi kardus di ponsel atau tempel daftar.',
        ],
      },
      {
        id: 'kayu',
        title: 'Kapan perlu packing kayu',
        paragraphs: [
          'Packing kayu masuk akal untuk barang yang tidak boleh tertumpuk, barang bernilai tinggi, atau barang yang bentuknya tidak bisa dilindungi kardus—cermin besar, kaca, patung, peralatan musik. Peti dibuat sesuai ukuran barang, bukan satu ukuran untuk semua.',
          'Jika barang masih memiliki dus asli, gunakan dus itu sebagai lapisan pertama, lalu masukkan ke peti atau kardus yang lebih kuat. Jangan membuang dus asli yang masih bagus; dus itu sudah dirancang untuk melindungi barangnya.',
        ],
      },
    ],
    faqTitle: 'Pertanyaan seputar packing pecah belah',
    faq: [
      {
        id: 'koran',
        question: 'Apakah koran bisa dipakai sebagai pengganti bubble wrap?',
        answer:
          'Bisa untuk barang yang tidak terlalu rapuh, tetapi koran tidak melindungi dari benturan sekuat bubble wrap dan tinta bisa menempel pada barang. Untuk piring, gelas, dan elektronik, bubble wrap atau kertas tebal lebih aman.',
      },
      {
        id: 'kayu',
        question: 'Apakah packing kayu selalu diperlukan?',
        answer:
          'Tidak. Packing kayu dipakai untuk barang yang tidak boleh tertumpuk atau bernilai khusus. Untuk piring dan gelas biasa, kardus kokoh dengan sekat dan bubble wrap biasanya cukup.',
      },
      {
        id: 'kardus-bekas',
        question: 'Bolehkah memakai kardus bekas?',
        answer:
          'Boleh, selama kardus masih kokoh dan tidak lembap. Hindari kardus bekas yang pernah berisi cairan atau benda tajam. Untuk barang berat, gunakan kardus baru atau kardus bekas yang masih kuat.',
      },
      {
        id: 'jasa',
        question: 'Apakah Geserin menyediakan jasa packing saja?',
        answer:
          'Ya. Kru datang ke lokasi, mengemas barang, dan menyerahkan siap dimuat. Anda bisa memakai armada sendiri atau melanjutkan dengan jasa pindah Geserin dalam satu jadwal.',
      },
    ],
    relatedGuides: ['pindah-rumah-checklist', 'pindah-kos-checklist', 'biaya-pindah-semarang'],
    relatedServices: ['packing', 'rumah', 'kos'],
  },

  'pindah-kantor-checklist': {
    id: 'pindah-kantor-checklist',
    title: 'Checklist Pindah Kantor Semarang Tanpa Menghentikan Operasional',
    description:
      'Rencana 30 hari untuk memindahkan kantor, toko, atau klinik: dokumen, jaringan, furnitur, akses gedung, dan urutan kerja agar operasional tetap jalan.',
    meta: {
      title: 'Checklist Pindah Kantor Semarang — Rencana 30 Hari | Geserin',
      description:
        'Checklist pindah kantor Semarang: rencana 30 hari, dokumen dan jaringan, furnitur, akses gedung, dan urutan kerja agar operasional tidak berhenti.',
      keywords: [
        'checklist pindah kantor semarang',
        'pindah kantor tanpa henti operasional',
        'relokasi kantor semarang',
        'jasa pindah kantor semarang',
        'pindah toko semarang',
      ],
    },
    updated: '2026-12-05',
    readingTime: '7 menit baca',
    sections: [
      {
        id: 'h-30',
        title: 'H-30: tentukan lingkup dan tanggal',
        paragraphs: [
          'Pindah kantor bukan satu pekerjaan, tetapi beberapa pekerjaan yang berjalan bersamaan: dokumen, peralatan kerja, furnitur, jaringan, dan izin gedung. Tentukan tanggal target dan tanggal cadangan. Jika gedung tujuan memerlukan booking lift atau izin renovasi, ajukan sekarang karena jadwalnya bisa lebih panjang dari perkiraan.',
          'Buat daftar aset per ruangan dan tandai mana yang ikut, dijual, atau dibuang. Untuk kantor kecil, survei bisa dilakukan sambil berjalan; untuk kantor dengan banyak meja dan arsip, perlu perhitungan volume dan jalur bongkar yang lebih rinci.',
        ],
        list: [
          'Tentukan tanggal target dan tanggal cadangan.',
          'Ajukan izin gedung, booking lift, dan akses bongkar muat.',
          'Daftar aset per ruangan: ikut, dijual, atau dibuang.',
        ],
      },
      {
        id: 'h-14',
        title: 'H-14: siapkan dokumen dan jaringan',
        paragraphs: [
          'Dokumen dan arsip adalah bagian yang paling sering terlambat. Pindahkan arsip ke kardus yang diberi label departemen dan tahun, lalu catat di daftar. Untuk dokumen rahasia, gunakan kardus tertutup dan serahkan kepada orang yang bertanggung jawab, bukan ke tumpukan barang umum.',
          'Jadwalkan pemindahan jaringan dan perangkat IT dengan penyedia layanan. Komputer, server, dan printer tidak cukup dimasukkan ke kardus: kabel, konfigurasi, dan urutan pemasangan perlu dicatat. Jika operasional tidak boleh berhenti, siapkan perangkat cadangan atau jadwal kerja shift.',
        ],
        list: [
          'Kemas arsip per departemen dan tahun; buat daftar.',
          'Jadwalkan pemindahan jaringan dan perangkat IT.',
          'Catat kabel, konfigurasi, dan urutan pemasangan.',
        ],
      },
      {
        id: 'h-7',
        title: 'H-7: siapkan furnitur dan area kerja sementara',
        paragraphs: [
          'Bongkar furnitur yang dirancang untuk dibongkar—meja, partisi, rak—dan simpan baut dalam kantong berlabel. Untuk meja besar atau lemari arsip, tentukan apakah bisa melewati pintu dan lift. Barang yang tidak muat harus diketahui sekarang, bukan saat kru sudah di lantai.',
          'Siapkan area kerja sementara untuk tim yang tetap harus bekerja selama pindahan. Tentukan meja, kursi, dan akses listrik yang bisa dipakai pada hari-H. Tim yang tidak punya tempat duduk akan kehilangan waktu kerja meskipun barangnya sudah tiba.',
        ],
        list: [
          'Bongkar furnitur dan simpan baut berlabel.',
          'Ukur pintu, lift, dan jalur untuk meja besar.',
          'Siapkan area kerja sementara untuk hari-H.',
        ],
      },
      {
        id: 'hari-h',
        title: 'Hari-H: urutkan barang, bukan hanya mengangkut',
        paragraphs: [
          'Mulai dari barang yang paling menghambat: arsip, furnitur besar, dan peralatan IT. Barang yang tidak segera dipakai bisa menyusul. Tentukan satu orang di lokasi asal dan satu orang di lokasi tujuan untuk memberi arahan; terlalu banyak orang memberi perintah membuat barang berpindah dua kali.',
          'Tandai area di kantor baru sebelum barang masuk: meja siapa, di mana, dan di mana kardus arsip diletakkan. Kantor yang barangnya ditumpuk di lobi akan membutuhkan waktu lebih lama untuk kembali bekerja.',
        ],
      },
      {
        id: 'setelah',
        title: 'Setelah tiba: uji sebelum menyatakan selesai',
        paragraphs: [
          'Uji jaringan, listrik, dan perangkat utama sebelum tim kembali bekerja. Periksa furnitur yang dipasang ulang dan pastikan tidak ada bagian yang goyang. Untuk arsip, cocokkan jumlah kardus dengan daftar sebelum dibuka.',
          'Buat catatan kerusakan atau kekurangan pada hari yang sama. Klaim yang diajukan setelah beberapa hari lebih sulit dibuktikan, terutama untuk barang yang dipindahkan antar lantai atau antar gedung.',
        ],
        list: [
          'Uji jaringan, listrik, dan perangkat utama.',
          'Periksa furnitur yang dipasang ulang.',
          'Cocokkan kardus arsip dengan daftar.',
        ],
      },
    ],
    faqTitle: 'Pertanyaan seputar pindah kantor',
    faq: [
      {
        id: 'operasional',
        question: 'Bisakah kantor tetap beroperasi saat pindahan?',
        answer:
          'Bisa, dengan perencanaan shift dan area kerja sementara. Untuk tim yang tetap bekerja, siapkan meja dan akses listrik di lokasi tujuan atau lokasi sementara. Pindahan kantor yang memakan waktu lebih lama biasanya karena area kerja belum siap, bukan karena pengangkutan.',
      },
      {
        id: 'it',
        question: 'Apakah kru menangani perangkat IT?',
        answer:
          'Kru dapat mengangkut perangkat yang sudah dimatikan dan dikemas. Pemasangan jaringan, konfigurasi server, dan pengujian aplikasi sebaiknya dilakukan oleh tim IT atau penyedia layanan Anda.',
      },
      {
        id: 'arsip',
        question: 'Bagaimana mengemas arsip agar tidak tercampur?',
        answer:
          'Kemas per departemen dan tahun, beri label di sisi kardus, dan buat daftar isi. Untuk dokumen rahasia, gunakan kardus tertutup dan serahkan kepada orang yang bertanggung jawab.',
      },
      {
        id: 'waktu',
        question: 'Berapa lama pindahan kantor kecil?',
        answer:
          'Kantor kecil dengan satu ruang dan sedikit furnitur bisa selesai dalam satu hari. Kantor dengan banyak arsip, partisi, atau beberapa lantai membutuhkan perencanaan dan kru tambahan; waktunya ditentukan setelah survei.',
      },
    ],
    relatedGuides: ['biaya-pindah-semarang', 'pindah-rumah-checklist', 'packing-barang-pecah-belah'],
    relatedServices: ['kantor', 'packing', 'antar-kota'],
  },
};
