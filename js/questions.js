(function (global) {
  'use strict';

  var PACKAGES = [
    {
      id: 'adab_all',
      title: 'Adab Sehari-hari',
      subtitle: 'Adab Orang Tua, Guru, Makan & Masjid',
      icon: '🤲',
      countLabel: '20 Soal',
      accent: '#0d9488',
      bg: '#ccfbf1'
    },
    {
      id: 'banjar_all',
      title: 'Bahasa Banjar',
      subtitle: 'Keluarga, Warna, Benda Sekitar & Sopan',
      icon: '🛶',
      countLabel: '30 Soal',
      accent: '#ea580c',
      bg: '#ffedd5'
    },
    {
      id: 'pas_all',
      title: 'Pendidikan Agama Islam (PAI)',
      subtitle: 'Pilihan Ganda, Isian & Uraian (PAS 1)',
      icon: '🕌',
      countLabel: '20 Soal',
      accent: '#059669',
      bg: '#d1fae5'
    },
    {
      id: 'bi_all',
      title: 'Bahasa Indonesia',
      subtitle: 'Huruf, Suku Kata, Kalimat & Bacaan',
      icon: '📕',
      countLabel: '20 Soal',
      accent: '#dc2626',
      bg: '#fee2e2'
    },
    {
      id: 'gabungan_adab_banjar',
      title: 'Gabungan (Adab Sehari-hari + B. Banjar)',
      subtitle: 'Latihan 2 Mapel Baru Sekaligus',
      icon: '✨',
      countLabel: '50 Soal',
      accent: '#7c3aed',
      bg: '#f3e8ff',
      isAll: true
    },
    {
      id: 'gabungan_all',
      title: 'Semua Mapel PAS 1 (4 Mapel)',
      subtitle: 'Adab Sehari-hari, B. Banjar, PAI & B. Indonesia',
      icon: '📚',
      countLabel: '90 Soal',
      accent: '#0284c7',
      bg: '#e0f2fe',
      isAll: true
    }
  ];

  var QUESTIONS = [
    // ==================== BAGIAN I: PILIHAN GANDA (1 - 10) ====================
    {
      id: 1,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 1',
      visualHtml:
        '<div class="q-visual-card">' +
          '<div class="q-visual-emoji" aria-hidden="true">🧕📖</div>' +
          '<div class="q-visual-caption">Ilustrasi: Fatimah duduk rapi membaca Al-Qur\'an di atas rehal</div>' +
        '</div>',
      questionText: 'Perhatikan gambar! Fatimah sedang mengaji. Di hadapan Fatimah adalah ...',
      options: [
        { letter: 'A', text: 'kitab suci manusia' },
        { letter: 'B', text: 'pedoman untuk belajar' },
        { letter: 'C', text: 'kitab suci Umat Islam' }
      ],
      answerIndex: 2,
      explanation: 'Al-Qur\'an yang sedang dibaca Fatimah adalah kitab suci umat Islam.'
    },
    {
      id: 2,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 2',
      visualHtml:
        '<div class="q-visual-card">' +
          '<div class="arabic-big" dir="rtl" lang="ar">بُ</div>' +
          '<div class="q-visual-caption">Huruf ba berharakat dammah</div>' +
        '</div>',
      questionText: 'Huruf hijaiah tersebut dibaca ....',
      narration: [
        { lang: 'id-ID', text: 'Perhatikan huruf hijaiah ba berharakat dammah. Huruf hijaiah tersebut dibaca?' }
      ],
      options: [
        { letter: 'A', text: 'bi' },
        { letter: 'B', text: 'ba' },
        { letter: 'C', text: 'bu' }
      ],
      answerIndex: 2,
      explanation: 'Huruf ba (ب) yang diberi harakat dammah ( ُ ) dibaca "bu".'
    },
    {
      id: 3,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 3',
      questionText: 'Iman artinya ....',
      options: [
        { letter: 'A', text: 'yakin' },
        { letter: 'B', text: 'ikhlas' },
        { letter: 'C', text: 'rela' }
      ],
      answerIndex: 0,
      explanation: 'Iman artinya percaya atau yakin dengan sepenuh hati.'
    },
    {
      id: 4,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 4',
      questionText: 'Rukun iman berjumlah ....',
      options: [
        { letter: 'A', text: 'lima' },
        { letter: 'B', text: 'enam' },
        { letter: 'C', text: 'tujuh' }
      ],
      answerIndex: 1,
      explanation: 'Rukun iman berjumlah enam (6) perkara.'
    },
    {
      id: 5,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 5',
      visualHtml:
        '<div class="q-visual-card">' +
          '<div class="q-visual-emoji" aria-hidden="true">👨‍👩‍👧‍👦🤲🍽️</div>' +
          '<div class="q-visual-caption">Ilustrasi: Keluarga Ahmad duduk di meja makan dan berdoa sebelum makan</div>' +
        '</div>',
      questionText: 'Perhatikan gambar! Ahmad hendak makan. Yang dibaca Ahmad adalah ...',
      options: [
        { letter: 'A', text: 'basmalah' },
        { letter: 'B', text: 'hamdalah' },
        { letter: 'C', text: 'takbir' }
      ],
      answerIndex: 0,
      explanation: 'Sebelum makan atau memulai pekerjaan baik, kita membaca basmalah (Bismillahirrahmanirrahim).'
    },
    {
      id: 6,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 6',
      questionText: '"Dengan nama Allah Yang Maha Pengasih, ...." lanjutan arti lafal basmalah tersebut adalah ...',
      options: [
        { letter: 'A', text: 'Tuhan seluruh manusia' },
        { letter: 'B', text: 'yang menguasai segala alam' },
        { letter: 'C', text: 'Maha Penyayang' }
      ],
      answerIndex: 2,
      explanation: 'Arti Bismillahirrahmanirrahim adalah "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang".'
    },
    {
      id: 7,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 7',
      questionText: 'Rukun Islam berjumlah ....',
      options: [
        { letter: 'A', text: 'empat' },
        { letter: 'B', text: 'lima' },
        { letter: 'C', text: 'enam' }
      ],
      answerIndex: 1,
      explanation: 'Rukun Islam berjumlah lima (5) perkara.'
    },
    {
      id: 8,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 8',
      questionText: 'Syahadat artinya ....',
      options: [
        { letter: 'A', text: 'persaksian' },
        { letter: 'B', text: 'yakin' },
        { letter: 'C', text: 'ikhlas' }
      ],
      answerIndex: 0,
      explanation: 'Syahadat artinya persaksian atau pengakuan.'
    },
    {
      id: 9,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 9',
      questionText: 'Percaya pada nabi dan rasul adalah rukun iman yang ke ....',
      options: [
        { letter: 'A', text: 'dua' },
        { letter: 'B', text: 'tiga' },
        { letter: 'C', text: 'empat' }
      ],
      answerIndex: 2,
      explanation: 'Rukun iman ke-4 adalah iman kepada nabi dan rasul Allah.'
    },
    {
      id: 10,
      topic: 'bagian_1',
      topicBadge: '✏️ Bagian I • Nomor 10',
      visualHtml:
        '<div class="q-visual-card" style="text-align:left;">' +
          '<div style="font-weight:800; margin-bottom:6px;">Perhatikan pernyataan berikut!</div>' +
          '<ul class="statement-list">' +
            '<li>manusia biasa</li>' +
            '<li>seorang laki-laki</li>' +
            '<li>menerima wahyu</li>' +
            '<li>menyuruh umat untuk menyembah Allah</li>' +
            '<li>mempunyai mukjizat</li>' +
          '</ul>' +
        '</div>',
      questionText: 'Yang sesuai dengan pernyataan tersebut adalah ....',
      narration: [
        { lang: 'id-ID', text: 'Perhatikan pernyataan berikut: manusia biasa, seorang laki-laki, menerima wahyu, menyuruh umat untuk menyembah Allah, dan mempunyai mukjizat. Yang sesuai dengan pernyataan tersebut adalah?' }
      ],
      options: [
        { letter: 'A', text: 'malaikat Allah' },
        { letter: 'B', text: 'utusan Allah' },
        { letter: 'C', text: 'kitab-kitab Allah' }
      ],
      answerIndex: 1,
      explanation: 'Nabi dan rasul adalah utusan Allah yang merupakan manusia biasa laki-laki, menerima wahyu, dan mempunyai mukjizat.'
    },

    // ==================== BAGIAN II: ISIAN (11 - 15) ====================
    {
      id: 11,
      topic: 'bagian_2',
      topicBadge: '📖 Bagian II • Nomor 11',
      questionText: 'Al-Fatihah artinya ....',
      options: [
        { letter: 'A', text: 'pembukaan' },
        { letter: 'B', text: 'penutupan' },
        { letter: 'C', text: 'pertolongan' }
      ],
      answerIndex: 0,
      explanation: 'Surah Al-Fatihah artinya pembukaan, karena menjadi surah pembuka dalam Al-Qur\'an.'
    },
    {
      id: 12,
      topic: 'bagian_2',
      topicBadge: '📖 Bagian II • Nomor 12',
      questionText: 'Pelangi diciptakan oleh ....',
      options: [
        { letter: 'A', text: 'manusia' },
        { letter: 'B', text: 'Allah Swt.' },
        { letter: 'C', text: 'malaikat' }
      ],
      answerIndex: 1,
      explanation: 'Pelangi dan seluruh alam semesta diciptakan oleh Allah Swt.'
    },
    {
      id: 13,
      topic: 'bagian_2',
      topicBadge: '📖 Bagian II • Nomor 13',
      questionText: 'Cara bersyukur dengan mengucapkan ....',
      options: [
        { letter: 'A', text: 'basmalah (Bismillah)' },
        { letter: 'B', text: 'istighfar (Astaghfirullah)' },
        { letter: 'C', text: 'hamdalah (Alhamdulillah)' }
      ],
      answerIndex: 2,
      explanation: 'Cara bersyukur atas nikmat Allah adalah dengan mengucapkan hamdalah (Alhamdulillah).'
    },
    {
      id: 14,
      topic: 'bagian_2',
      topicBadge: '📖 Bagian II • Nomor 14',
      questionText: 'Syahadat ada dua yaitu, syahadat .... dan syahadat ....',
      options: [
        { letter: 'A', text: 'tauhid dan rasul' },
        { letter: 'B', text: 'iman dan islam' },
        { letter: 'C', text: 'wajib dan sunah' }
      ],
      answerIndex: 0,
      explanation: 'Dua kalimat syahadat terdiri dari syahadat tauhid (bersaksi tiada Tuhan selain Allah) dan syahadat rasul (bersaksi Nabi Muhammad utusan Allah).'
    },
    {
      id: 15,
      topic: 'bagian_2',
      topicBadge: '📖 Bagian II • Nomor 15',
      questionText: 'Perkara luar biasa yang diberikan Allah Swt. kepada nabi dan rasul disebut ....',
      options: [
        { letter: 'A', text: 'ilmu' },
        { letter: 'B', text: 'mukjizat' },
        { letter: 'C', text: 'amanah' }
      ],
      answerIndex: 1,
      explanation: 'Mukjizat adalah kejadian luar biasa yang diberikan Allah Swt. kepada nabi dan rasul.'
    },

    // ==================== BAGIAN III: URAIAN (16 - 20) ====================
    {
      id: 16,
      topic: 'bagian_3',
      topicBadge: '🌟 Bagian III • Nomor 16',
      questionText: 'Tulislah kata "banu" dengan huruf hijaiah!',
      narration: [
        { lang: 'id-ID', text: 'Tulislah kata banu dengan huruf hijaiah!' }
      ],
      options: [
        { letter: 'A', text: 'بَ نُ  (ba fathah, nu dammah)', speech: 'ba fathah, nu dammah' },
        { letter: 'B', text: 'بِ نَ  (bi kasrah, na fathah)', speech: 'bi kasrah, na fathah' },
        { letter: 'C', text: 'بُ نِ  (bu dammah, ni kasrah)', speech: 'bu dammah, ni kasrah' }
      ],
      answerIndex: 0,
      explanation: 'Kata "banu" ditulis dengan huruf ba berharakat fathah (بَ) dan nun berharakat dammah (نُ) → بَ نُ.'
    },
    {
      id: 17,
      topic: 'bagian_3',
      topicBadge: '🌟 Bagian III • Nomor 17',
      questionText: 'Sebutkan 3 ciptaan Allah Swt.!',
      options: [
        { letter: 'A', text: 'Meja, kursi, dan pensil' },
        { letter: 'B', text: 'Matahari, bulan, dan tumbuhan' },
        { letter: 'C', text: 'Sepeda, rumah, dan buku' }
      ],
      answerIndex: 1,
      explanation: 'Matahari, bulan, dan tumbuhan adalah ciptaan Allah Swt., sedangkan meja, sepeda, dan rumah dibuat oleh manusia.'
    },
    {
      id: 18,
      topic: 'bagian_3',
      topicBadge: '🌟 Bagian III • Nomor 18',
      questionText: 'Sebutkan 3 nikmat Allah Swt. yang diberikan pada kalian!',
      options: [
        { letter: 'A', text: 'Rasa malas, marah, dan sedih' },
        { letter: 'B', text: 'Mainan rusak dan nilai jelek' },
        { letter: 'C', text: 'Kesehatan, udara untuk bernapas, dan keluarga' }
      ],
      answerIndex: 2,
      explanation: 'Kesehatan, udara segar untuk bernapas, dan keluarga yang menyayangi adalah contoh nikmat Allah Swt.'
    },
    {
      id: 19,
      topic: 'bagian_3',
      topicBadge: '🌟 Bagian III • Nomor 19',
      questionText: 'Sebutkan apa saja yang termasuk Rukun Islam!',
      options: [
        { letter: 'A', text: 'Syahadat, salat, zakat, puasa, dan haji bagi yang mampu' },
        { letter: 'B', text: 'Iman kepada Allah, malaikat, kitab, rasul, hari akhir, dan takdir' },
        { letter: 'C', text: 'Membaca basmalah, hamdalah, dan tasbih saja' }
      ],
      answerIndex: 0,
      explanation: 'Lima Rukun Islam adalah: (1) syahadat, (2) salat, (3) zakat, (4) puasa Ramadan, dan (5) haji ke Baitullah bagi yang mampu.'
    },
    {
      id: 20,
      topic: 'bagian_3',
      topicBadge: '🌟 Bagian III • Nomor 20',
      questionText: 'Sebutkan perbedaan nabi dan rasul!',
      options: [
        { letter: 'A', text: 'Nabi adalah malaikat, sedangkan rasul adalah manusia' },
        { letter: 'B', text: 'Nabi menerima wahyu untuk dirinya sendiri, sedangkan rasul wajib menyampaikan wahyu kepada umatnya' },
        { letter: 'C', text: 'Nabi tidak menerima wahyu, sedangkan rasul tidak mempunyai mukjizat' }
      ],
      answerIndex: 1,
      explanation: 'Nabi menerima wahyu untuk dirinya sendiri (tidak wajib disampaikan kepada umat), sedangkan rasul menerima wahyu dan wajib menyampaikannya kepada umat.'
    },

    // ==================== BAHASA INDONESIA: HURUF, SUKU KATA & KATA (21 - 30) ====================
    {
      id: 21,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Huruf Vokal',
      questionText: 'Huruf vokal (huruf hidup) terdiri dari lima huruf, yaitu...',
      options: [
        { letter: 'A', text: 'a, i, u, e, o' },
        { letter: 'B', text: 'b, c, d, f, g' },
        { letter: 'C', text: 'k, l, m, n, p' }
      ],
      answerIndex: 0,
      explanation: 'Lima huruf vokal adalah a, i, u, e, dan o.'
    },
    {
      id: 22,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Huruf Awal',
      questionText: 'Kata "bola" diawali dengan huruf...',
      options: [
        { letter: 'A', text: 'd' },
        { letter: 'B', text: 'b' },
        { letter: 'C', text: 'p' }
      ],
      answerIndex: 1,
      explanation: 'Kata "bola" dimulai dengan huruf b.'
    },
    {
      id: 23,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Suku Kata',
      questionText: 'Pemenggalan suku kata yang tepat untuk kata "buku" adalah...',
      options: [
        { letter: 'A', text: 'buk - u' },
        { letter: 'B', text: 'b - uku' },
        { letter: 'C', text: 'bu - ku' }
      ],
      answerIndex: 2,
      explanation: 'Kata "buku" terdiri dari dua suku kata, yaitu bu - ku.'
    },
    {
      id: 24,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Suku Kata',
      questionText: 'Suku kata awal pada kata "kucing" adalah...',
      options: [
        { letter: 'A', text: 'ku' },
        { letter: 'B', text: 'cing' },
        { letter: 'C', text: 'ka' }
      ],
      answerIndex: 0,
      explanation: 'Kata "ku-cing" diawali oleh suku kata "ku".'
    },
    {
      id: 25,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Menyusun Huruf',
      questionText: 'Huruf acak "p - e - n - a" jika disusun menjadi kata yang benar adalah...',
      options: [
        { letter: 'A', text: 'pane' },
        { letter: 'B', text: 'pena' },
        { letter: 'C', text: 'nepa' }
      ],
      answerIndex: 1,
      explanation: 'Huruf p, e, n, a tersusun menjadi kata "pena" (alat tulis).'
    },
    {
      id: 26,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Kosakata Benda',
      visualHtml:
        '<div class="q-visual-card">' +
          '<div class="q-visual-emoji" aria-hidden="true">✏️📏🎒</div>' +
          '<div class="q-visual-caption">Alat-alat yang dibawa anak ke sekolah</div>' +
        '</div>',
      questionText: 'Benda yang digunakan untuk menghapus tulisan pensil yang salah adalah...',
      options: [
        { letter: 'A', text: 'penggaris' },
        { letter: 'B', text: 'rautan' },
        { letter: 'C', text: 'penghapus' }
      ],
      answerIndex: 2,
      explanation: 'Penghapus digunakan untuk membersihkan atau menghapus tulisan pensil.'
    },
    {
      id: 27,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Jumlah Suku Kata',
      questionText: 'Kata "se - ko - lah" memiliki jumlah suku kata sebanyak...',
      options: [
        { letter: 'A', text: '3 suku kata' },
        { letter: 'B', text: '2 suku kata' },
        { letter: 'C', text: '4 suku kata' }
      ],
      answerIndex: 0,
      explanation: 'Kata "se-ko-lah" terdiri dari 3 suku kata.'
    },
    {
      id: 28,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Huruf Kapital',
      questionText: 'Penulisan nama orang yang benar menggunakan huruf kapital di awal adalah...',
      options: [
        { letter: 'A', text: 'alvin' },
        { letter: 'B', text: 'Alvin' },
        { letter: 'C', text: 'aLvin' }
      ],
      answerIndex: 1,
      explanation: 'Nama orang selalu diawali huruf kapital (huruf besar), yaitu "Alvin".'
    },
    {
      id: 29,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Lawan Kata',
      questionText: 'Lawan kata dari "bersih" adalah...',
      options: [
        { letter: 'A', text: 'rapi' },
        { letter: 'B', text: 'wangi' },
        { letter: 'C', text: 'kotor' }
      ],
      answerIndex: 2,
      explanation: 'Lawan kata (antonim) dari bersih adalah kotor.'
    },
    {
      id: 30,
      subject: 'bi',
      topic: 'bi_huruf_kata',
      topicBadge: '🔤 B. Indonesia • Nama Hewan',
      questionText: 'Hewan berkaki empat yang biasa dipelihara dan suka makan ikan adalah...',
      options: [
        { letter: 'A', text: 'kucing' },
        { letter: 'B', text: 'burung' },
        { letter: 'C', text: 'ayam' }
      ],
      answerIndex: 0,
      explanation: 'Kucing adalah hewan berkaki empat yang suka makan ikan.'
    },

    // ==================== BAHASA INDONESIA: KALIMAT, TANDA BACA & BACAAN (31 - 40) ====================
    {
      id: 31,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Tanda Baca',
      questionText: 'Di akhir kalimat tanya seperti "Siapa namamu..." harus diberi tanda...',
      options: [
        { letter: 'A', text: 'titik (.)' },
        { letter: 'B', text: 'tanya (?)' },
        { letter: 'C', text: 'koma (,)' }
      ],
      answerIndex: 1,
      explanation: 'Kalimat tanya selalu diakhiri dengan tanda tanya (?).'
    },
    {
      id: 32,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Tanda Baca',
      questionText: 'Kalimat berita "Ibu memasak nasi di dapur..." diakhiri dengan tanda...',
      options: [
        { letter: 'A', text: 'tanya (?)' },
        { letter: 'B', text: 'seru (!)' },
        { letter: 'C', text: 'titik (.)' }
      ],
      answerIndex: 2,
      explanation: 'Kalimat berita diakhiri dengan tanda titik (.).'
    },
    {
      id: 33,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Kata Ajaib',
      questionText: 'Jika kita tidak sengaja menjatuhkan pensil teman, kita harus mengucapkan...',
      options: [
        { letter: 'A', text: 'maaf' },
        { letter: 'B', text: 'terima kasih' },
        { letter: 'C', text: 'permisi' }
      ],
      answerIndex: 0,
      explanation: 'Saat berbuat salah atau tidak sengaja merepotkan orang lain, kita mengucapkan "maaf".'
    },
    {
      id: 34,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Kata Ajaib',
      questionText: 'Saat ingin meminta bantuan kakak mengambilkan buku, kita sebaiknya memakai kata...',
      options: [
        { letter: 'A', text: 'maaf' },
        { letter: 'B', text: 'tolong' },
        { letter: 'C', text: 'awas' }
      ],
      answerIndex: 1,
      explanation: 'Saat meminta bantuan kepada orang lain, ucapkan kata "tolong" dengan sopan.'
    },
    {
      id: 35,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Kata Ajaib',
      questionText: 'Ketika melewati orang yang lebih tua yang sedang duduk, kita mengucapkan...',
      options: [
        { letter: 'A', text: 'selamat tidur' },
        { letter: 'B', text: 'sampai jumpa' },
        { letter: 'C', text: 'permisi' }
      ],
      answerIndex: 2,
      explanation: 'Mengucapkan "permisi" saat lewat di depan orang lain menunjukkan sikap sopan santun.'
    },
    {
      id: 36,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Menyusun Kalimat',
      questionText: 'Susunan kalimat yang benar dari kata "membaca - Budi - buku" adalah...',
      options: [
        { letter: 'A', text: 'Budi membaca buku' },
        { letter: 'B', text: 'Membaca buku Budi' },
        { letter: 'C', text: 'Buku Budi membaca' }
      ],
      answerIndex: 0,
      explanation: 'Susunan kalimat yang benar adalah subjek (Budi) + predikat (membaca) + objek (buku).'
    },
    {
      id: 37,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Memahami Bacaan',
      visualHtml:
        '<div class="q-visual-card" style="text-align:left;">' +
          '<div style="font-weight:800; margin-bottom:4px;">Bacalah cerita singkat ini!</div>' +
          '<p style="margin:0; font-weight:700; color:#1e293b;">Pagi hari Rani menyiram bunga mawar di halaman rumah. Bunga mawar Rani berwarna merah dan harum.</p>' +
        '</div>',
      questionText: 'Kapan Rani menyiram bunga mawar?',
      narration: [
        { lang: 'id-ID', text: 'Bacalah cerita singkat ini. Pagi hari Rani menyiram bunga mawar di halaman rumah. Bunga mawar Rani berwarna merah dan harum. Pertanyaannya: Kapan Rani menyiram bunga mawar?' }
      ],
      options: [
        { letter: 'A', text: 'Malam hari' },
        { letter: 'B', text: 'Pagi hari' },
        { letter: 'C', text: 'Siang hari' }
      ],
      answerIndex: 1,
      explanation: 'Pada cerita tertulis: "Pagi hari Rani menyiram bunga mawar di halaman rumah."'
    },
    {
      id: 38,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Memahami Bacaan',
      visualHtml:
        '<div class="q-visual-card" style="text-align:left;">' +
          '<div style="font-weight:800; margin-bottom:4px;">Bacalah cerita singkat ini!</div>' +
          '<p style="margin:0; font-weight:700; color:#1e293b;">Pagi hari Rani menyiram bunga mawar di halaman rumah. Bunga mawar Rani berwarna merah dan harum.</p>' +
        '</div>',
      questionText: 'Apa warna bunga mawar milik Rani?',
      narration: [
        { lang: 'id-ID', text: 'Berdasarkan cerita Rani menyiram bunga mawar di halaman rumah, apa warna bunga mawar milik Rani?' }
      ],
      options: [
        { letter: 'A', text: 'Kuning' },
        { letter: 'B', text: 'Putih' },
        { letter: 'C', text: 'Merah' }
      ],
      answerIndex: 2,
      explanation: 'Dalam bacaan disebutkan bahwa bunga mawar Rani berwarna merah.'
    },
    {
      id: 39,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Menjaga Kesehatan',
      questionText: 'Agar gigi tetap bersih dan tidak berlubang, kita harus rajin...',
      options: [
        { letter: 'A', text: 'menggosok gigi' },
        { letter: 'B', text: 'makan permen terus' },
        { letter: 'C', text: 'tidur larut malam' }
      ],
      answerIndex: 0,
      explanation: 'Menggosok gigi secara teratur menjaga gigi tetap bersih dan sehat.'
    },
    {
      id: 40,
      subject: 'bi',
      topic: 'bi_kalimat_baca',
      topicBadge: '💬 B. Indonesia • Memperkenalkan Diri',
      questionText: 'Kalimat yang tepat saat memperkenalkan nama diri di depan kelas adalah...',
      options: [
        { letter: 'A', text: 'Rumahku sangat besar.' },
        { letter: 'B', text: 'Halo teman-teman, namaku Alvin.' },
        { letter: 'C', text: 'Ayo kita bermain bola!' }
      ],
      answerIndex: 1,
      explanation: 'Saat berkenalan, kita menyapa dan menyebutkan nama diri dengan sopan.'
    },

    // ==================== ADAB & BUDI PEKERTI (41 - 60) ====================
    // Indikator 1: Menyebutkan kebiasaan baik sebelum makan
    {
      id: 41,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🍽️ Adab • Kebiasaan Sebelum Makan',
      questionText: 'Kebiasaan baik yang harus kita lakukan sebelum makan adalah...',
      options: [
        { letter: 'A', text: 'mencuci tangan dengan sabun dan berdoa' },
        { letter: 'B', text: 'langsung makan dengan tangan kotor' },
        { letter: 'C', text: 'berlari-lari di sekitar meja makan' }
      ],
      answerIndex: 0,
      explanation: 'Kebiasaan baik sebelum makan adalah mencuci tangan hingga bersih, duduk rapi, dan membaca doa.'
    },
    {
      id: 42,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🍽️ Adab • Kebiasaan Sebelum Makan',
      questionText: 'Alvin baru selesai bermain bola dan merasa lapar. Sebelum mengambil nasi, sebaiknya Alvin...',
      options: [
        { letter: 'A', text: 'langsung menyuap makanan' },
        { letter: 'B', text: 'mencuci tangan terlebih dahulu dan duduk dengan tenang' },
        { letter: 'C', text: 'makan sambil berdiri di pintu' }
      ],
      answerIndex: 1,
      explanation: 'Mencuci tangan sebelum makan menjaga kuman tidak masuk ke perut dan merupakan adab yang baik.'
    },
    // Indikator 2: Menentukan penggunaan tangan yang benar saat makan
    {
      id: 43,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤚 Adab • Tangan Saat Makan',
      questionText: 'Saat makan dan minum, tangan yang benar untuk menyuap makanan adalah...',
      options: [
        { letter: 'A', text: 'tangan kiri' },
        { letter: 'B', text: 'kedua tangan sekaligus' },
        { letter: 'C', text: 'tangan kanan' }
      ],
      answerIndex: 2,
      explanation: 'Rasulullah saw. mengajarkan kita untuk makan dan minum selalu menggunakan tangan kanan.'
    },
    {
      id: 44,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤚 Adab • Tangan Saat Makan',
      questionText: 'Jika tangan kanan kita sedang memegang sendok, maka tangan yang digunakan untuk minum adalah...',
      options: [
        { letter: 'A', text: 'tangan kanan juga (letakkan sendok sebentar)' },
        { letter: 'B', text: 'tangan kiri' },
        { letter: 'C', text: 'kaki' }
      ],
      answerIndex: 0,
      explanation: 'Baik makan maupun minum, keduanya dianjurkan menggunakan tangan kanan.'
    },
    // Indikator 3: Menyebutkan doa sebelum makan
    {
      id: 45,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤲 Adab • Doa Sebelum Makan',
      questionText: 'Doa sebelum makan dimulai dengan bacaan...',
      options: [
        { letter: 'A', text: 'Bismika Allahumma ahya wa bismika amut' },
        { letter: 'B', text: 'Allahumma barik lana fima razaqtana wa qina adzabannar' },
        { letter: 'C', text: 'Alhamdulillahilladzi ahyana ba\'da ma amatana' }
      ],
      answerIndex: 1,
      explanation: 'Doa sebelum makan berbunyi: Allahumma barik lana fima razaqtana wa qina \'adzabannar.'
    },
    {
      id: 46,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤲 Adab • Doa Sebelum Makan',
      questionText: 'Lanjutan doa sebelum makan "Allahumma barik lana fima razaqtana wa qina..." adalah...',
      options: [
        { letter: 'A', text: 'birohmatika ya arhamar rahimin' },
        { letter: 'B', text: 'rabbighfirli waliwalidayya' },
        { letter: 'C', text: 'adzabannar' }
      ],
      answerIndex: 2,
      explanation: 'Lengkapnya adalah "Allahumma barik lana fima razaqtana wa qina \'adzabannar" (Ya Allah berkahilah rezeki yang Engkau berikan kepada kami dan jauhkanlah kami dari siksa api neraka).'
    },
    // Indikator 4: Menentukan sikap yang tepat ketika makanan masih panas
    {
      id: 47,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🍲 Adab • Makanan Masih Panas',
      questionText: 'Ketika sup atau makanan yang disajikan masih sangat panas, sikap yang tepat adalah...',
      options: [
        { letter: 'A', text: 'menunggu sebentar sampai hangat dan tidak meniupnya' },
        { letter: 'B', text: 'meniupnya kuat-kuat agar cepat dingin' },
        { letter: 'C', text: 'langsung memakannya meski lidah kepanasan' }
      ],
      answerIndex: 0,
      explanation: 'Adab makan yang baik adalah tidak meniup makanan atau minuman panas, melainkan menunggu sebentar sampai hangat.'
    },
    {
      id: 48,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🍲 Adab • Makanan Masih Panas',
      questionText: 'Mengapa kita tidak boleh meniup makanan atau minuman yang masih panas?',
      options: [
        { letter: 'A', text: 'supaya makanan cepat habis' },
        { letter: 'B', text: 'karena tidak sopan dan bisa menularkan kuman dari napas' },
        { letter: 'C', text: 'supaya piring tidak pecah' }
      ],
      answerIndex: 1,
      explanation: 'Meniup makanan/minuman tidak diajarkan dalam adab Islam dan kurang sehat karena udara napas mengandung kuman.'
    },
    // Indikator 5: Menentukan tempat yang tepat untuk meludah
    {
      id: 49,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🚰 Adab • Tempat Meludah',
      questionText: 'Jika ingin meludah, tempat yang tepat dan bersih adalah di...',
      options: [
        { letter: 'A', text: 'lantai teras rumah' },
        { letter: 'B', text: 'halaman bermain teman' },
        { letter: 'C', text: 'kamar mandi atau wastafel lalu disiram bersih' }
      ],
      answerIndex: 2,
      explanation: 'Meludah harus di tempat yang semestinya, seperti kamar mandi/wastafel (lalu disiram) atau menggunakan tisu yang dibuang ke tempat sampah.'
    },
    {
      id: 50,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🚰 Adab • Tempat Meludah',
      questionText: 'Saat berada di luar rumah dan tidak ada kamar mandi, kita boleh meludah ke dalam tisu lalu...',
      options: [
        { letter: 'A', text: 'membuang tisu tersebut ke tempat sampah' },
        { letter: 'B', text: 'melempar tisu ke jalan raya' },
        { letter: 'C', text: 'meludah langsung di dekat tempat duduk orang' }
      ],
      answerIndex: 0,
      explanation: 'Tisu bekas ludah harus dibungkus rapi dan dibuang ke tempat sampah agar lingkungan tetap bersih.'
    },
    // Indikator 6: Menjelaskan akibat meludah sembarangan
    {
      id: 51,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '⚠️ Adab • Akibat Meludah Sembarangan',
      questionText: 'Salah satu akibat buruk jika kita meludah sembarangan di lantai atau jalan adalah...',
      options: [
        { letter: 'A', text: 'lingkungan menjadi wangi dan indah' },
        { letter: 'B', text: 'lingkungan menjadi kotor, jorok, dan menyebarkan kuman penyakit' },
        { letter: 'C', text: 'lantai menjadi makin mengkilap' }
      ],
      answerIndex: 1,
      explanation: 'Meludah sembarangan membuat lingkungan kotor, bau, dan bisa menularkan kuman penyakit.'
    },
    {
      id: 52,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '⚠️ Adab • Akibat Meludah Sembarangan',
      questionText: 'Selain membuat tempat menjadi jorok, meludah sembarangan juga dapat mengakibatkan...',
      options: [
        { letter: 'A', text: 'teman makin senang bermain di situ' },
        { letter: 'B', text: 'udara terasa lebih segar' },
        { letter: 'C', text: 'orang lain terganggu dan bisa terpeleset atau tertular sakit' }
      ],
      answerIndex: 2,
      explanation: 'Ludah yang dibuang sembarangan bisa membahayakan kesehatan dan membuat orang lain merasa tidak nyaman.'
    },
    // Indikator 7: Mengetahui perasaan orang lain ketika terkena ludah
    {
      id: 53,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '😔 Adab • Perasaan Orang Lain',
      questionText: 'Bagaimana perasaan orang lain jika tidak sengaja atau sengaja terkena ludah?',
      options: [
        { letter: 'A', text: 'merasa jijik, sedih, dan tidak nyaman' },
        { letter: 'B', text: 'merasa sangat senang dan gembira' },
        { letter: 'C', text: 'merasa bangga dan tertawa' }
      ],
      answerIndex: 0,
      explanation: 'Terkena ludah membuat orang lain merasa jijik, kesal, sedih, dan tidak nyaman.'
    },
    {
      id: 54,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '😔 Adab • Perasaan Orang Lain',
      questionText: 'Karena terkena ludah membuat orang lain merasa jijik dan sakit hati, maka kita harus...',
      options: [
        { letter: 'A', text: 'meludah di dekat teman' },
        { letter: 'B', text: 'menjaga agar ludah tidak mengenai siapa pun' },
        { letter: 'C', text: 'tertawa jika ada yang terkena ludah' }
      ],
      answerIndex: 1,
      explanation: 'Menjaga perasaan orang lain dengan tidak meludah sembarangan adalah wujud akhlak mulia.'
    },
    // Indikator 8: Menentukan cara menutup mulut dan hidung saat bersin
    {
      id: 55,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤧 Adab • Menutup Saat Bersin',
      questionText: 'Cara yang tepat untuk menutup mulut dan hidung saat bersin adalah menggunakan...',
      options: [
        { letter: 'A', text: 'buku pelajaran' },
        { letter: 'B', text: 'ujung baju teman' },
        { letter: 'C', text: 'tisu atau sapu tangan sambil memalingkan wajah dari orang lain' }
      ],
      answerIndex: 2,
      explanation: 'Saat bersin, tutuplah mulut dan hidung dengan tisu atau sapu tangan serta palingkan wajah dari orang sekitar.'
    },
    {
      id: 56,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤧 Adab • Menutup Saat Bersin',
      questionText: 'Saat bersin di dekat teman, selain menutup mulut dan hidung dengan tisu kita juga harus...',
      options: [
        { letter: 'A', text: 'memalingkan wajah ke arah lain dan merendahkan suara' },
        { letter: 'B', text: 'mengarahkan bersin ke wajah teman' },
        { letter: 'C', text: 'berteriak sekeras mungkin' }
      ],
      answerIndex: 0,
      explanation: 'Memalingkan wajah dan menutup mulut dengan tisu mencegah percikan kuman mengenai teman.'
    },
    // Indikator 9: Menyebutkan tindakan setelah bersin
    {
      id: 57,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🤲 Adab • Tindakan Setelah Bersin',
      questionText: 'Setelah selesai bersin, bacaan syukur yang kita ucapkan adalah...',
      options: [
        { letter: 'A', text: 'Subhanallah' },
        { letter: 'B', text: 'Alhamdulillah' },
        { letter: 'C', text: 'Allahu Akbar' }
      ],
      answerIndex: 1,
      explanation: 'Adab setelah bersin adalah mengucapkan "Alhamdulillah", dan orang yang mendengar menjawab "Yarhamukallah".'
    },
    {
      id: 58,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '🧼 Adab • Tindakan Setelah Bersin',
      questionText: 'Setelah bersin menggunakan tisu dan mengucap Alhamdulillah, tindakan kebersihan berikutnya adalah...',
      options: [
        { letter: 'A', text: 'menyimpan tisu kotor di atas meja makan' },
        { letter: 'B', text: 'membuang tisu di lantai kelas' },
        { letter: 'C', text: 'membuang tisu ke tempat sampah lalu mencuci tangan' }
      ],
      answerIndex: 2,
      explanation: 'Tisu bekas bersin dibuang ke tempat sampah dan tangan dicuci agar kuman tidak menempel.'
    },
    // Indikator 10: Menentukan bagian tubuh untuk menutup bersin jika tidak membawa tisu
    {
      id: 59,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '💪 Adab • Menutup Bersin Tanpa Tisu',
      questionText: 'Jika kita tiba-tiba bersin dan tidak membawa tisu atau sapu tangan, bagian tubuh yang tepat untuk menutup mulut dan hidung adalah...',
      options: [
        { letter: 'A', text: 'lipatan siku (lengan bagian dalam)' },
        { letter: 'B', text: 'telapak kaki' },
        { letter: 'C', text: 'lutut' }
      ],
      answerIndex: 0,
      explanation: 'Jika tidak membawa tisu, tutup bersin dengan lipatan siku bagian dalam agar kuman tidak menempel di telapak tangan.'
    },
    {
      id: 60,
      subject: 'adab',
      topic: 'adab_all',
      topicBadge: '💪 Adab • Menutup Bersin Tanpa Tisu',
      questionText: 'Mengapa menutup bersin saat tidak ada tisu lebih baik memakai lipatan siku daripada telapak tangan?',
      options: [
        { letter: 'A', text: 'karena siku lebih harum daripada tangan' },
        { letter: 'B', text: 'agar kuman tidak menempel di tangan saat kita memegang benda atau bersalaman' },
        { letter: 'C', text: 'karena tangan tidak boleh ditekuk' }
      ],
      answerIndex: 1,
      explanation: 'Menutup bersin dengan lipatan siku mencegah kuman berpindah dari tangan ke mainan, buku, atau teman.'
    },

    // ==================== BAHASA BANJAR (61 - 80) ====================
    {
      id: 61,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Keluarga',
      questionText: 'Dalam bahasa Banjar, panggilan untuk "Ayah" adalah...',
      options: [
        { letter: 'A', text: 'Abah' },
        { letter: 'B', text: 'Uma' },
        { letter: 'C', text: 'Ading' }
      ],
      answerIndex: 0,
      explanation: 'Dalam bahasa Banjar, Abah artinya Ayah.'
    },
    {
      id: 62,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Keluarga',
      questionText: 'Panggilan untuk "Ibu" dalam bahasa Banjar adalah...',
      options: [
        { letter: 'A', text: 'Nini' },
        { letter: 'B', text: 'Uma' },
        { letter: 'C', text: 'Kai' }
      ],
      answerIndex: 1,
      explanation: 'Uma dalam bahasa Banjar artinya Ibu.'
    },
    {
      id: 63,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Keluarga',
      questionText: 'Dalam bahasa Banjar, "Kai" artinya adalah...',
      options: [
        { letter: 'A', text: 'Nenek' },
        { letter: 'B', text: 'Paman' },
        { letter: 'C', text: 'Kakek' }
      ],
      answerIndex: 2,
      explanation: 'Kai artinya Kakek, sedangkan Nini artinya Nenek.'
    },
    {
      id: 64,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Keluarga',
      questionText: 'Sebutan untuk "Adik" dalam bahasa Banjar adalah...',
      options: [
        { letter: 'A', text: 'Ading' },
        { letter: 'B', text: 'Kaka' },
        { letter: 'C', text: 'Julak' }
      ],
      answerIndex: 0,
      explanation: 'Ading artinya Adik, sedangkan Kaka artinya Kakak.'
    },
    {
      id: 65,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Kata Ganti Sopan',
      questionText: 'Kata "Ulun" dalam bahasa Banjar yang sopan artinya adalah...',
      options: [
        { letter: 'A', text: 'Kamu' },
        { letter: 'B', text: 'Saya / Aku' },
        { letter: 'C', text: 'Mereka' }
      ],
      answerIndex: 1,
      explanation: 'Ulun artinya Saya (bahasa sopan saat berbicara dengan orang tua atau guru).'
    },
    {
      id: 66,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Kata Ganti Sopan',
      questionText: 'Saat berbicara sopan kepada guru atau orang tua, kata "Kamu / Anda" dalam bahasa Banjar adalah...',
      options: [
        { letter: 'A', text: 'Ikam' },
        { letter: 'B', text: 'Inya' },
        { letter: 'C', text: 'Pian' }
      ],
      answerIndex: 2,
      explanation: 'Pian adalah kata ganti "Anda / Kamu" yang sopan dalam bahasa Banjar.'
    },
    {
      id: 67,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Anggota Tubuh',
      questionText: 'Dalam bahasa Banjar, anggota tubuh yang disebut "Batis" artinya adalah...',
      options: [
        { letter: 'A', text: 'Kaki' },
        { letter: 'B', text: 'Tangan' },
        { letter: 'C', text: 'Telinga' }
      ],
      answerIndex: 0,
      explanation: 'Batis dalam bahasa Banjar artinya Kaki.'
    },
    {
      id: 68,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Anggota Tubuh',
      questionText: 'Kata "Muha" dalam bahasa Banjar artinya adalah...',
      options: [
        { letter: 'A', text: 'Rambut' },
        { letter: 'B', text: 'Wajah / Muka' },
        { letter: 'C', text: 'Perut' }
      ],
      answerIndex: 1,
      explanation: 'Muha artinya Wajah atau Muka.'
    },
    {
      id: 69,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Warna',
      questionText: 'Warna "Merah" dalam bahasa Banjar disebut...',
      options: [
        { letter: 'A', text: 'Hirang' },
        { letter: 'B', text: 'Kuning' },
        { letter: 'C', text: 'Habang' }
      ],
      answerIndex: 2,
      explanation: 'Habang dalam bahasa Banjar artinya warna Merah.'
    },
    {
      id: 70,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Warna',
      questionText: 'Warna "Hirang" dalam bahasa Banjar artinya adalah warna...',
      options: [
        { letter: 'A', text: 'Hitam' },
        { letter: 'B', text: 'Putih' },
        { letter: 'C', text: 'Hijau' }
      ],
      answerIndex: 0,
      explanation: 'Hirang artinya warna Hitam.'
    },
    {
      id: 71,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Angka',
      questionText: 'Dalam berhitung bahasa Banjar: Asa, Dua, Talu, Ampat. Kata "Talu" artinya angka...',
      options: [
        { letter: 'A', text: 'Dua (2)' },
        { letter: 'B', text: 'Tiga (3)' },
        { letter: 'C', text: 'Empat (4)' }
      ],
      answerIndex: 1,
      explanation: 'Urutan angka Banjar: Asa (1), Dua (2), Talu (3), Ampat (4), Lima (5).'
    },
    {
      id: 72,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Angka',
      questionText: 'Angka "Satu" dalam bahasa Banjar adalah...',
      options: [
        { letter: 'A', text: 'Ampat' },
        { letter: 'B', text: 'Anam' },
        { letter: 'C', text: 'Asa' }
      ],
      answerIndex: 2,
      explanation: 'Asa artinya Satu dalam bahasa Banjar.'
    },
    {
      id: 73,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Benda & Alam',
      questionText: 'Kita minum setiap hari supaya tidak haus. Dalam bahasa Banjar, "Air" disebut...',
      options: [
        { letter: 'A', text: 'Banyu' },
        { letter: 'B', text: 'Wadai' },
        { letter: 'C', text: 'Iwak' }
      ],
      answerIndex: 0,
      explanation: 'Banyu artinya Air.'
    },
    {
      id: 74,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Makanan',
      questionText: 'Dalam bahasa Banjar, kata "Iwak" artinya adalah...',
      options: [
        { letter: 'A', text: 'Kue' },
        { letter: 'B', text: 'Ikan' },
        { letter: 'C', text: 'Nasi' }
      ],
      answerIndex: 1,
      explanation: 'Iwak artinya Ikan (atau lauk).'
    },
    {
      id: 75,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Makanan',
      questionText: 'Ibu membeli "Wadai" di pasar tradisional. "Wadai" artinya adalah...',
      options: [
        { letter: 'A', text: 'Sayur' },
        { letter: 'B', text: 'Buah' },
        { letter: 'C', text: 'Kue' }
      ],
      answerIndex: 2,
      explanation: 'Wadai dalam bahasa Banjar artinya Kue atau jajanan pasar.'
    },
    {
      id: 76,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Kegiatan Sehari-hari',
      questionText: 'Malam hari saat mengantuk, kita masuk kamar untuk "Guring". "Guring" artinya...',
      options: [
        { letter: 'A', text: 'Tidur' },
        { letter: 'B', text: 'Mandi' },
        { letter: 'C', text: 'Belajar' }
      ],
      answerIndex: 0,
      explanation: 'Guring artinya Tidur.'
    },
    {
      id: 77,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Kegiatan Sehari-hari',
      questionText: 'Kata "Bulik" dalam bahasa Banjar artinya adalah...',
      options: [
        { letter: 'A', text: 'Berangkat' },
        { letter: 'B', text: 'Pulang' },
        { letter: 'C', text: 'Duduk' }
      ],
      answerIndex: 1,
      explanation: 'Bulik artinya Pulang, sedangkan Tulak artinya Berangkat atau Pergi.'
    },
    {
      id: 78,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Kegiatan Sehari-hari',
      questionText: 'Pagi hari Alvin "Tulak" ke sekolah bersama Abah. "Tulak" artinya...',
      options: [
        { letter: 'A', text: 'Pulang' },
        { letter: 'B', text: 'Tidur' },
        { letter: 'C', text: 'Berangkat / Pergi' }
      ],
      answerIndex: 2,
      explanation: 'Tulak artinya Berangkat atau Pergi.'
    },
    {
      id: 79,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Ungkapan Sopan',
      questionText: 'Saat melewati orang yang lebih tua yang sedang duduk, dalam bahasa Banjar kita mengucapkan...',
      options: [
        { letter: 'A', text: 'Umpat lalu' },
        { letter: 'B', text: 'Handak guring' },
        { letter: 'C', text: 'Sudah makan' }
      ],
      answerIndex: 0,
      explanation: '"Umpat lalu" artinya permisi / numpang lewat dengan sopan.'
    },
    {
      id: 80,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Ungkapan Sehari-hari',
      questionText: 'Kalimat "Ulun handak belajar" artinya adalah...',
      options: [
        { letter: 'A', text: 'Saya sudah tidur' },
        { letter: 'B', text: 'Saya ingin belajar' },
        { letter: 'C', text: 'Kamu mau pulang' }
      ],
      answerIndex: 1,
      explanation: '"Ulun" artinya saya, dan "handak" artinya ingin/mau. Jadi "Ulun handak belajar" artinya Saya ingin belajar.'
    },

    // ==================== BAHASA BANJAR: BENDA DI SEKITAR KITA (81 - 90) ====================
    {
      id: 81,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🚪 Bahasa Banjar • Benda di Rumah',
      questionText: 'Sebelum masuk ke rumah, kita membuka pintu terlebih dahulu. Dalam bahasa Banjar, "Pintu" disebut...',
      options: [
        { letter: 'A', text: 'Lawang' },
        { letter: 'B', text: 'Lalungkang' },
        { letter: 'C', text: 'Tawing' }
      ],
      answerIndex: 0,
      explanation: 'Dalam bahasa Banjar, pintu disebut "Lawang".'
    },
    {
      id: 82,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🪟 Bahasa Banjar • Benda di Rumah',
      questionText: 'Di pagi hari, Uma membuka "Lalungkang" agar udara segar masuk ke kamar. "Lalungkang" artinya...',
      options: [
        { letter: 'A', text: 'Pintu' },
        { letter: 'B', text: 'Jendela' },
        { letter: 'C', text: 'Atap' }
      ],
      answerIndex: 1,
      explanation: 'Lalungkang dalam bahasa Banjar artinya jendela.'
    },
    {
      id: 83,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🏠 Bahasa Banjar • Benda di Rumah',
      questionText: 'Kata "Tawing" dalam bahasa Banjar artinya adalah...',
      options: [
        { letter: 'A', text: 'Lantai' },
        { letter: 'B', text: 'Tangga' },
        { letter: 'C', text: 'Dinding rumah' }
      ],
      answerIndex: 2,
      explanation: 'Tawing artinya dinding rumah.'
    },
    {
      id: 84,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛏️ Bahasa Banjar • Benda di Kamar',
      questionText: 'Tempat tidur yang empuk untuk berbaring dalam bahasa Banjar disebut...',
      options: [
        { letter: 'A', text: 'Tilam' },
        { letter: 'B', text: 'Sasapu' },
        { letter: 'C', text: 'Kuali' }
      ],
      answerIndex: 0,
      explanation: 'Tilam dalam bahasa Banjar artinya kasur atau alas tidur.'
    },
    {
      id: 85,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🧹 Bahasa Banjar • Benda Kebersihan',
      questionText: 'Alat untuk membersihkan lantai rumah yang berdebu dalam bahasa Banjar adalah...',
      options: [
        { letter: 'A', text: 'Lading' },
        { letter: 'B', text: 'Sasapu' },
        { letter: 'C', text: 'Salawar' }
      ],
      answerIndex: 1,
      explanation: 'Sasapu artinya sapu dalam bahasa Banjar.'
    },
    {
      id: 86,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🔪 Bahasa Banjar • Benda di Dapur',
      questionText: 'Saat memotong buah di dapur, Uma menggunakan "Lading". "Lading" artinya adalah...',
      options: [
        { letter: 'A', text: 'Sendok' },
        { letter: 'B', text: 'Piring' },
        { letter: 'C', text: 'Pisau' }
      ],
      answerIndex: 2,
      explanation: 'Lading dalam bahasa Banjar artinya pisau.'
    },
    {
      id: 87,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🍳 Bahasa Banjar • Benda di Dapur',
      questionText: 'Alat masak di dapur untuk menggoreng ikan dalam bahasa Banjar disebut...',
      options: [
        { letter: 'A', text: 'Kuali' },
        { letter: 'B', text: 'Lawang' },
        { letter: 'C', text: 'Tilam' }
      ],
      answerIndex: 0,
      explanation: 'Kuali artinya wajan atau penggorengan.'
    },
    {
      id: 88,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '👖 Bahasa Banjar • Pakaian',
      questionText: 'Dalam bahasa Banjar, pakaian "Celana" disebut...',
      options: [
        { letter: 'A', text: 'Kupiah' },
        { letter: 'B', text: 'Salawar' },
        { letter: 'C', text: 'Tapih' }
      ],
      answerIndex: 1,
      explanation: 'Salawar artinya celana dalam bahasa Banjar.'
    },
    {
      id: 89,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🧢 Bahasa Banjar • Pakaian',
      questionText: 'Abah memakai "Kupiah" saat hendak pergi salat ke masjid. "Kupiah" artinya...',
      options: [
        { letter: 'A', text: 'Sepatu' },
        { letter: 'B', text: 'Kemeja' },
        { letter: 'C', text: 'Peci / Kopiah' }
      ],
      answerIndex: 2,
      explanation: 'Kupiah dalam bahasa Banjar artinya peci atau kopiah.'
    },
    {
      id: 90,
      subject: 'banjar',
      topic: 'banjar_all',
      topicBadge: '🛶 Bahasa Banjar • Kendaraan Sungai',
      questionText: 'Alat transportasi tradisional di sungai Kalimantan Selatan yang didayung disebut...',
      options: [
        { letter: 'A', text: 'Jukung' },
        { letter: 'B', text: 'Sasapu' },
        { letter: 'C', text: 'Lalungkang' }
      ],
      answerIndex: 0,
      explanation: 'Jukung adalah perahu tradisional masyarakat Banjar untuk menyusuri sungai dan pasar terapung.'
    }
  ];

  global.QUIZ_DATA = {
    PACKAGES: PACKAGES,
    QUESTIONS: QUESTIONS
  };
})(window);
