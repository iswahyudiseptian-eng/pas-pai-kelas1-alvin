(function (global) {
  'use strict';

  var PACKAGES = [
    {
      id: 'pas_all',
      title: 'PAS Semester 1 Lengkap',
      subtitle: 'Soal Pilihan Ganda, Isian & Uraian',
      icon: '📝',
      countLabel: '20 Soal',
      accent: '#0284c7',
      bg: '#e0f2fe',
      isAll: true
    },
    {
      id: 'bagian_1',
      title: 'Bagian I • Pilihan Ganda',
      subtitle: 'Soal Nomor 1 – 10',
      icon: '✏️',
      countLabel: '10 Soal',
      accent: '#059669',
      bg: '#d1fae5'
    },
    {
      id: 'bagian_2',
      title: 'Bagian II • Isian',
      subtitle: 'Soal Nomor 11 – 15',
      icon: '📖',
      countLabel: '5 Soal',
      accent: '#d97706',
      bg: '#fef3c7'
    },
    {
      id: 'bagian_3',
      title: 'Bagian III • Uraian',
      subtitle: 'Soal Nomor 16 – 20',
      icon: '🌟',
      countLabel: '5 Soal',
      accent: '#7c3aed',
      bg: '#f3e8ff'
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
      options: [
        { letter: 'A', text: 'بَ نُ  (ba fathah, nu dammah)' },
        { letter: 'B', text: 'بِ نَ  (bi kasrah, na fathah)' },
        { letter: 'C', text: 'بُ نِ  (bu dammah, ni kasrah)' }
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
    }
  ];

  global.QUIZ_DATA = {
    PACKAGES: PACKAGES,
    QUESTIONS: QUESTIONS
  };
})(window);
