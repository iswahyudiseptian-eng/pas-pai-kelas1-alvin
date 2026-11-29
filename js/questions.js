(function (global) {
  'use strict';

  var PACKAGES = [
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
      id: 'gabungan_all',
      title: 'Gabungan (PAI + Bahasa Indonesia)',
      subtitle: 'Semua Soal PAS Semester 1 Sekaligus',
      icon: '📚',
      countLabel: '40 Soal',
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
    }
  ];

  global.QUIZ_DATA = {
    PACKAGES: PACKAGES,
    QUESTIONS: QUESTIONS
  };
})(window);
