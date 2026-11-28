/**
 * LexConnect – Script Utama
 * Platform konsultasi hukum online
 *
 * Struktur:
 * 1. Data dummy (lawyers, categories, steps, testimonials, faq)
 * 2. State & helpers
 * 3. Render functions
 * 4. Filter & search logic
 * 5. Modal handlers (lawyer detail, booking, chat)
 * 6. UI interaksi (navbar, scroll, FAQ accordion, contact form)
 * 7. Init
 */

'use strict';

// ============================================================
// 1. DATA DUMMY
// ============================================================

/** Data kategori bidang hukum */
const categories = [
  { id: 'pidana',      label: 'Hukum Pidana',              icon: '⚖️',  color: 'bg-red-50 text-red-700 border-red-100' },
  { id: 'perdata',     label: 'Hukum Perdata',             icon: '📋',  color: 'bg-blue-50 text-blue-700 border-blue-100' },
  { id: 'keluarga',    label: 'Hukum Keluarga',            icon: '👨‍👩‍👧',  color: 'bg-pink-50 text-pink-700 border-pink-100' },
  { id: 'tenagakerja', label: 'Hukum Ketenagakerjaan',     icon: '👷',  color: 'bg-orange-50 text-orange-700 border-orange-100' },
  { id: 'properti',    label: 'Hukum Properti',            icon: '🏠',  color: 'bg-green-50 text-green-700 border-green-100' },
  { id: 'bisnis',      label: 'Hukum Bisnis & Korporasi',  icon: '💼',  color: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
  { id: 'ki',          label: 'Kekayaan Intelektual',      icon: '💡',  color: 'bg-yellow-50 text-yellow-700 border-yellow-100' },
  { id: 'pertanahan',  label: 'Hukum Pertanahan',          icon: '🗺️',  color: 'bg-teal-50 text-teal-700 border-teal-100' },
];

/** Data lawyer dummy (minimum 8 dengan keahlian bervariasi) */
const lawyers = [
  {
    id: 1,
    name: 'Dr. Rahayu Susanti, S.H., M.H.',
    photo: null,
    initials: 'RS',
    specialty: ['Hukum Keluarga', 'Hukum Perdata'],
    experience: 15,
    rating: 4.9,
    reviewCount: 312,
    price: 250000,
    isOnline: true,
    isVerified: true,
    education: 'Universitas Indonesia',
    license: 'PERADI No. 2301/ADV/2009',
    location: 'Jakarta Selatan',
    bio: 'Dr. Rahayu adalah advokat senior spesialis hukum keluarga dengan pengalaman lebih dari 15 tahun menangani kasus perceraian, hak asuh anak, warisan, dan sengketa keluarga. Beliau dikenal dengan pendekatan mediasi yang humanis dan solusi win-win bagi para pihak.',
    consultationCount: 1240,
    badges: ['Mediator Bersertifikat', 'Top Rated'],
    autoReplies: [
      'Halo! Saya Dr. Rahayu. Terima kasih telah menghubungi saya. Silakan ceritakan masalah hukum keluarga Anda, saya siap membantu.',
      'Masalah ini memang memerlukan analisis mendalam. Bisakah Anda ceritakan lebih detail situasinya?',
      'Berdasarkan informasi yang Anda sampaikan, ada beberapa langkah hukum yang bisa kita ambil. Mari kita diskusikan lebih lanjut.',
    ],
  },
  {
    id: 2,
    name: 'Ahmad Fauzi, S.H., M.Kn.',
    photo: null,
    initials: 'AF',
    specialty: ['Hukum Pertanahan', 'Hukum Properti'],
    experience: 12,
    rating: 4.8,
    reviewCount: 198,
    price: 300000,
    isOnline: true,
    isVerified: true,
    education: 'Universitas Gadjah Mada',
    license: 'PERADI No. 1876/ADV/2012',
    location: 'Yogyakarta',
    bio: 'Ahmad Fauzi adalah notaris dan advokat yang ahli dalam sengketa pertanahan, agraria, dan properti. Berpengalaman menangani kasus sertifikat ganda, PPJB, AJB, dan sengketa batas tanah di seluruh Indonesia.',
    consultationCount: 876,
    badges: ['Notaris PPAT', 'Spesialis Agraria'],
    autoReplies: [
      'Selamat datang! Saya Ahmad Fauzi, spesialis hukum pertanahan. Ada masalah terkait tanah atau properti yang ingin Anda konsultasikan?',
      'Kasus pertanahan memang kompleks. Apakah Anda sudah memiliki dokumen kepemilikan seperti SHM, SHGB, atau SPPT?',
      'Berdasarkan situasi Anda, saya sarankan langkah pertama adalah melakukan pengecekan sertifikat di BPN setempat. Saya bisa bantu prosesnya.',
    ],
  },
  {
    id: 3,
    name: 'Dinda Kartika, S.H., M.H.',
    photo: null,
    initials: 'DK',
    specialty: ['Hukum Bisnis & Korporasi', 'Kekayaan Intelektual'],
    experience: 9,
    rating: 4.9,
    reviewCount: 267,
    price: 450000,
    isOnline: false,
    isVerified: true,
    education: 'Universitas Padjadjaran',
    license: 'PERADI No. 3012/ADV/2015',
    location: 'Bandung',
    bio: 'Dinda Kartika adalah corporate lawyer berpengalaman dengan spesialisasi di merger & akuisisi, pendirian perusahaan, pembuatan kontrak bisnis, serta perlindungan merek dan hak cipta. Kliennya mencakup startup teknologi hingga korporasi multinasional.',
    consultationCount: 653,
    badges: ['Corporate Expert', 'IP Specialist'],
    autoReplies: [
      'Halo! Saya Dinda Kartika. Siap membantu Anda dengan kebutuhan hukum bisnis dan kekayaan intelektual. Apa yang bisa saya bantu?',
      'Untuk perlindungan bisnis Anda, penting sekali memastikan semua aspek legal sudah tertata dengan baik. Mari kita mulai dari mana?',
      'Saya mengerti kekhawatiran Anda. Ini adalah situasi yang umum di dunia bisnis. Ada beberapa opsi legal yang bisa kita pertimbangkan.',
    ],
  },
  {
    id: 4,
    name: 'Budi Santoso, S.H.',
    photo: null,
    initials: 'BS',
    specialty: ['Hukum Pidana'],
    experience: 20,
    rating: 4.7,
    reviewCount: 445,
    price: 500000,
    isOnline: true,
    isVerified: true,
    education: 'Universitas Airlangga',
    license: 'PERADI No. 0987/ADV/2004',
    location: 'Surabaya',
    bio: 'Budi Santoso adalah advokat pidana senior dengan rekam jejak lebih dari 20 tahun. Beliau telah menangani ratusan kasus pidana mulai dari pidana umum, tipikor, narkotika, hingga siber. Dikenal sebagai litigator tangguh yang berdedikasi tinggi pada kliennya.',
    consultationCount: 2103,
    badges: ['Senior Litigator', 'Pakar Tipikor'],
    autoReplies: [
      'Halo, saya Budi Santoso. Sebagai advokat pidana senior, saya siap memberikan pendampingan hukum terbaik. Ceritakan permasalahan Anda.',
      'Dalam hukum pidana, setiap detail sangat penting. Mohon ceritakan kronologi kejadian secara lengkap agar saya bisa memberikan analisis yang tepat.',
      'Saya mengerti ini situasi yang berat. Hak Anda sebagai tersangka/terdakwa dilindungi oleh hukum. Kita akan tempuh jalur yang benar.',
    ],
  },
  {
    id: 5,
    name: 'Siti Nurhaliza, S.H., M.H.',
    photo: null,
    initials: 'SN',
    specialty: ['Hukum Ketenagakerjaan'],
    experience: 8,
    rating: 4.8,
    reviewCount: 183,
    price: 200000,
    isOnline: true,
    isVerified: true,
    education: 'Universitas Diponegoro',
    license: 'PERADI No. 4521/ADV/2016',
    location: 'Semarang',
    bio: 'Siti Nurhaliza adalah advokat muda yang berspesialisasi di hukum ketenagakerjaan dan hubungan industrial. Beliau aktif mendampingi buruh maupun pengusaha dalam sengketa PHK, perjanjian kerja, upah minimum, dan kasus di Pengadilan Hubungan Industrial (PHI).',
    consultationCount: 421,
    badges: ['Spesialis PHI', 'Pro Bono Aktif'],
    autoReplies: [
      'Halo! Saya Siti Nurhaliza, spesialis hukum ketenagakerjaan. Apakah Anda menghadapi masalah dengan perusahaan atau karyawan?',
      'Hak-hak pekerja sangat penting untuk dilindungi. Bisakah Anda ceritakan detail situasi ketenagakerjaan yang Anda hadapi?',
      'Berdasarkan UU Ketenagakerjaan dan UU Cipta Kerja, ada beberapa hak yang bisa Anda perjuangkan. Mari saya jelaskan langkah-langkahnya.',
    ],
  },
  {
    id: 6,
    name: 'Hendra Kusuma, S.H., LL.M.',
    photo: null,
    initials: 'HK',
    specialty: ['Hukum Bisnis & Korporasi', 'Hukum Perdata'],
    experience: 11,
    rating: 4.6,
    reviewCount: 129,
    price: 400000,
    isOnline: false,
    isVerified: true,
    education: 'Universitas Indonesia – Utrecht University',
    license: 'PERADI No. 2234/ADV/2013',
    location: 'Jakarta Pusat',
    bio: 'Hendra Kusuma memiliki gelar LL.M. dari Utrecht University Belanda dan berpengalaman di hukum kontrak internasional, arbitrase, serta sengketa bisnis. Beliau sering ditunjuk sebagai arbitrator independen dalam sengketa komersial.',
    consultationCount: 389,
    badges: ['International Law', 'Arbitrator'],
    autoReplies: [
      'Selamat datang! Saya Hendra Kusuma. Saya siap membantu Anda dengan hukum bisnis internasional maupun domestik. Apa kebutuhan Anda?',
      'Ini adalah permasalahan hukum yang menarik. Dari perspektif hukum perdata dan bisnis, ada beberapa pendekatan yang bisa kita ambil.',
      'Saya sarankan kita memulai dengan menelaah dokumen-dokumen relevan terlebih dahulu. Apakah ada kontrak atau perjanjian yang terlibat?',
    ],
  },
  {
    id: 7,
    name: 'Maya Wijaya, S.H., M.H.',
    photo: null,
    initials: 'MW',
    specialty: ['Kekayaan Intelektual', 'Hukum Bisnis & Korporasi'],
    experience: 7,
    rating: 4.9,
    reviewCount: 94,
    price: 350000,
    isOnline: true,
    isVerified: true,
    education: 'Universitas Brawijaya',
    license: 'PERADI No. 5678/ADV/2017',
    location: 'Malang',
    bio: 'Maya Wijaya adalah spesialis kekayaan intelektual yang passionate membantu para kreator, pelaku UMKM, dan startup melindungi merek, hak cipta, paten, dan desain industri mereka. Aktif sebagai konsultan KI terdaftar di DJKI Kemenkumham.',
    consultationCount: 287,
    badges: ['Konsultan KI DJKI', 'Startup Friendly'],
    autoReplies: [
      'Hai! Saya Maya Wijaya, konsultan kekayaan intelektual. Produk atau karya apa yang ingin Anda lindungi?',
      'Perlindungan KI sangat penting, terutama untuk bisnis digital. Merek yang tidak terdaftar sangat rentan disalahgunakan.',
      'Baik, saya akan bantu menjelaskan proses pendaftaran dan apa saja yang perlu Anda siapkan. Ini relatif mudah jika ditangani dengan benar.',
    ],
  },
  {
    id: 8,
    name: 'Rony Halim, S.H., M.H.',
    photo: null,
    initials: 'RH',
    specialty: ['Hukum Pertanahan', 'Hukum Perdata', 'Hukum Properti'],
    experience: 18,
    rating: 4.7,
    reviewCount: 356,
    price: 350000,
    isOnline: false,
    isVerified: true,
    education: 'Universitas Hasanuddin',
    license: 'PERADI No. 1123/ADV/2006',
    location: 'Makassar',
    bio: 'Rony Halim adalah advokat senior dengan pengalaman 18 tahun menangani kasus pertanahan kompleks di wilayah Indonesia Timur. Beliau ahli dalam sengketa tanah adat, reforma agraria, dan sertifikasi lahan.',
    consultationCount: 1567,
    badges: ['Pakar Pertanahan Timur', 'Hukum Adat'],
    autoReplies: [
      'Selamat datang! Saya Rony Halim dari Makassar. Saya siap membantu masalah pertanahan dan properti Anda, khususnya di wilayah Indonesia Timur.',
      'Kasus pertanahan memerlukan kehati-hatian. Sudahkah Anda mengumpulkan semua bukti kepemilikan yang ada?',
      'Saya paham situasi ini cukup rumit. Namun percayalah, setiap masalah tanah ada solusi hukumnya. Mari kita analisis bersama.',
    ],
  },
  {
    id: 9,
    name: 'Fitri Handayani, S.H.',
    photo: null,
    initials: 'FH',
    specialty: ['Hukum Keluarga', 'Hukum Pidana'],
    experience: 6,
    rating: 4.8,
    reviewCount: 112,
    price: 150000,
    isOnline: true,
    isVerified: true,
    education: 'Universitas Sebelas Maret',
    license: 'PERADI No. 6789/ADV/2018',
    location: 'Solo',
    bio: 'Fitri Handayani adalah advokat muda bersemangat yang fokus pada kasus hukum keluarga dan pidana ringan. Dikenal ramah, sabar, dan mudah dihubungi. Menyediakan tarif yang terjangkau untuk memastikan akses hukum bagi semua kalangan.',
    consultationCount: 198,
    badges: ['Affordable', 'Responsive'],
    autoReplies: [
      'Hai, saya Fitri! Jangan ragu ceritakan masalah Anda. Saya di sini untuk membantu dengan sepenuh hati.',
      'Terima kasih sudah mempercayai saya. Situasi seperti ini memang berat, tapi kita akan hadapi bersama-sama ya.',
      'Baik, dari yang Anda ceritakan, ada beberapa hal yang perlu kita perhatikan. Saya akan jelaskan step by step.',
    ],
  },
];

/** Langkah cara kerja */
const steps = [
  { icon: '🔍', step: '01', title: 'Pilih Lawyer', desc: 'Cari dan pilih advokat sesuai kebutuhan hukum Anda berdasarkan keahlian, rating, dan harga.' },
  { icon: '📅', step: '02', title: 'Pilih Jadwal', desc: 'Tentukan waktu konsultasi yang sesuai dengan jadwal Anda, tersedia 7 hari seminggu.' },
  { icon: '💳', step: '03', title: 'Bayar Aman', desc: 'Pembayaran 100% aman melalui berbagai metode. Dana dijamin kembali jika konsultasi gagal.' },
  { icon: '💬', step: '04', title: 'Mulai Konsultasi', desc: 'Konsultasi via chat, telepon, atau video call sesuai pilihan Anda langsung dengan lawyer.' },
];

/** Data testimoni */
const testimonials = [
  { name: 'Bapak Suharto', role: 'Klien Hukum Keluarga', rating: 5, text: 'Saya sangat terbantu dengan konsultasi bersama Dr. Rahayu. Proses perceraian yang awalnya sangat membingungkan menjadi jauh lebih jelas. Responsif dan sangat profesional.', initials: 'SH', date: '2 minggu lalu' },
  { name: 'PT. Maju Bersama', role: 'Klien Hukum Bisnis', rating: 5, text: 'LexConnect sangat membantu startup kami dalam memahami aspek legal perusahaan. Lawyer yang kami pilih, Dinda, sangat detail dan knowledge-nya luar biasa. Highly recommended!', initials: 'MB', date: '1 bulan lalu' },
  { name: 'Ibu Sari Dewi', role: 'Klien Hukum Pertanahan', rating: 5, text: 'Sempat panik dengan masalah sertifikat tanah ganda. Ahmad Fauzi membantu saya memahami alur penyelesaiannya dengan sangat sabar. Masalah selesai dalam 2 bulan!', initials: 'SD', date: '3 minggu lalu' },
  { name: 'Rizky Pratama', role: 'Klien Hukum Ketenagakerjaan', rating: 5, text: 'Dipecat tanpa prosedur yang benar, saya tidak tahu harus berbuat apa. Siti Nurhaliza membantu saya mendapatkan hak pesangon yang seharusnya. Platform ini luar biasa.', initials: 'RP', date: '1 minggu lalu' },
  { name: 'Dewi Rahayu', role: 'Klien Kekayaan Intelektual', rating: 5, text: 'Merek usaha saya hampir dipakai orang lain. Maya Wijaya menangani proses pendaftaran dengan cepat dan transparan. Sekarang merek saya sudah aman terdaftar di DJKI!', initials: 'DR', date: '2 bulan lalu' },
  { name: 'Pak Joko Susilo', role: 'Klien Hukum Pidana', rating: 4, text: 'Budi Santoso adalah advokat yang sangat berpengalaman. Beliau langsung paham situasi saya dan memberikan arahan yang tepat. Sangat profesional dan amanah.', initials: 'JS', date: '5 hari lalu' },
];

/** Data FAQ */
const faqs = [
  { q: 'Apakah semua lawyer di LexConnect sudah terverifikasi?', a: 'Ya, semua lawyer telah melalui proses verifikasi ketat meliputi pengecekan lisensi PERADI, sertifikat pendidikan, rekam jejak profesional, dan wawancara langsung. Badge "Terverifikasi" hanya diberikan kepada lawyer yang memenuhi standar kami.' },
  { q: 'Berapa lama sesi konsultasi berlangsung?', a: 'Durasi konsultasi bergantung pada metode yang dipilih: Chat (tidak terbatas selama sesi aktif), Telepon (30–60 menit), Video Call (30–60 menit). Lawyer akan memberitahu Anda jika waktu hampir habis dan Anda dapat memperpanjang dengan biaya tambahan.' },
  { q: 'Bagaimana jika saya tidak puas dengan konsultasi?', a: 'LexConnect menyediakan garansi kepuasan. Jika konsultasi tidak sesuai ekspektasi, Anda dapat mengajukan komplain dalam 24 jam setelah sesi. Tim kami akan mengevaluasi dan memberikan solusi termasuk pengembalian dana atau sesi ulang gratis.' },
  { q: 'Apakah konsultasi di LexConnect bersifat rahasia?', a: 'Kerahasiaan adalah prioritas kami. Semua komunikasi dienkripsi end-to-end. Lawyer terikat oleh Kode Etik Advokat Indonesia yang melarang pengungkapan informasi klien tanpa izin.' },
  { q: 'Metode pembayaran apa saja yang tersedia?', a: 'Kami menerima transfer bank (semua bank), kartu kredit/debit, GoPay, OVO, Dana, ShopeePay, dan QRIS. Dana ditahan oleh sistem escrow dan hanya diteruskan ke lawyer setelah konsultasi selesai.' },
  { q: 'Bisakah konsultasi di LexConnect digunakan sebagai dasar gugatan di pengadilan?', a: 'Konsultasi LexConnect bersifat sebagai informasi dan edukasi hukum awal. Untuk perkara yang memerlukan representasi di pengadilan, Anda perlu menunjuk advokat secara resmi melalui surat kuasa. Lawyer kami dapat membantu proses tersebut.' },
  { q: 'Apakah bisa konsultasi untuk masalah hukum di luar Indonesia?', a: 'Sebagian lawyer kami memiliki keahlian dalam hukum internasional dan dapat memberikan pandangan umum. Namun untuk masalah hukum di negara lain, kami menyarankan konsultasi dengan pengacara lokal di negara tersebut.' },
];

// ============================================================
// 2. STATE & HELPERS
// ============================================================

/** State filter aktif */
const state = {
  search: '',
  category: '',
  rating: 0,
  priceMin: 50000,
  priceMax: 1000000,
  sort: 'rating',
  viewMode: 'grid',  // 'grid' | 'list'
  activeLawyer: null, // lawyer yang sedang dibuka modal-nya
};

/** Format angka ke Rupiah */
const formatRupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

/** Render bintang rating */
const renderStars = (rating) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
};

/** Escape HTML untuk mencegah XSS */
const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Tampilkan toast notifikasi */
const showToast = (msg, icon = '✅', duration = 3000) => {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  document.getElementById('toastIcon').textContent = icon;
  toast.classList.remove('hidden');
  toast.classList.add('toast-enter');
  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('toast-enter');
  }, duration);
};

/** Tutup semua modal */
const closeAllModals = () => {
  ['lawyerModal', 'bookingModal', 'chatModal', 'bookingSuccessModal'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.body.classList.remove('overflow-hidden');
};

/** Buka modal (tambah overflow-hidden ke body) */
const openModal = (id) => {
  document.getElementById(id).classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
};

// ============================================================
// 3. RENDER FUNCTIONS
// ============================================================

/** Render kategori ke grid */
const renderCategories = () => {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = categories.map(cat => `
    <button
      class="category-card group flex flex-col items-center gap-3 p-6 rounded-2xl border ${cat.color} hover:shadow-card transition-all duration-200 hover:-translate-y-1 cursor-pointer text-center"
      data-category="${esc(cat.label)}"
    >
      <span class="text-4xl">${cat.icon}</span>
      <span class="font-semibold text-sm leading-tight">${esc(cat.label)}</span>
    </button>
  `).join('');

  // Klik kategori → filter lawyer
  grid.querySelectorAll('.category-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      document.getElementById('filterCategory').value = cat;
      state.category = cat;
      applyFilters();
      document.getElementById('lawyers').scrollIntoView({ behavior: 'smooth' });
    });
  });
};

/** Buat HTML kartu lawyer (mode grid/list) */
const createLawyerCard = (lawyer) => {
  const isGrid = state.viewMode === 'grid';
  const specialtyBadges = lawyer.specialty.map(s => `<span class="text-xs bg-navy-50 text-navy-900 px-2 py-0.5 rounded-full border border-navy-100 font-medium">${esc(s)}</span>`).join('');

  if (isGrid) {
    return `
    <div class="lawyer-card bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-cardHover transition-all duration-250 hover:-translate-y-1 overflow-hidden flex flex-col cursor-pointer" data-id="${lawyer.id}">
      <!-- Card header -->
      <div class="bg-gradient-to-br from-navy-900 to-navy-500 p-5 relative">
        <!-- Online badge -->
        ${lawyer.isOnline ? '<span class="absolute top-3 right-3 flex items-center gap-1 bg-green-500 text-white text-[10px] font-semibold rounded-full px-2 py-0.5"><span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>Online</span>' : '<span class="absolute top-3 right-3 bg-gray-400 text-white text-[10px] font-semibold rounded-full px-2 py-0.5">Offline</span>'}
        <!-- Avatar -->
        <div class="w-16 h-16 rounded-full bg-white/20 border-2 border-gold flex items-center justify-center text-white text-2xl font-bold mx-auto">
          ${esc(lawyer.initials)}
        </div>
      </div>
      <!-- Card body -->
      <div class="p-5 flex-1 flex flex-col">
        <div class="text-center mb-3">
          <div class="flex items-center justify-center gap-1.5 mb-1">
            <h3 class="font-bold text-navy-900 text-sm leading-tight">${esc(lawyer.name)}</h3>
          </div>
          ${lawyer.isVerified ? '<span class="inline-flex items-center gap-1 text-xs text-teal font-semibold"><svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>Terverifikasi PERADI</span>' : ''}
        </div>
        <div class="flex flex-wrap gap-1 justify-center mb-4">${specialtyBadges}</div>
        <div class="mt-auto space-y-2 text-sm text-gray-600">
          <div class="flex items-center justify-between">
            <span class="text-gold text-base">${renderStars(lawyer.rating)}</span>
            <span class="font-semibold text-gray-800 text-xs">${lawyer.rating} (${lawyer.reviewCount})</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-400 text-xs">Pengalaman</span>
            <span class="font-semibold text-xs">${lawyer.experience} tahun</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-400 text-xs">Konsultasi</span>
            <span class="font-semibold text-xs">${lawyer.consultationCount.toLocaleString('id-ID')}+</span>
          </div>
          <div class="pt-2 border-t border-gray-100">
            <div class="text-xs text-gray-400 mb-0.5">Mulai dari</div>
            <div class="font-extrabold text-navy-900">${formatRupiah(lawyer.price)}<span class="text-xs text-gray-400 font-normal">/sesi</span></div>
          </div>
        </div>
        <button class="btn-book mt-4 w-full bg-navy-900 hover:bg-navy-700 text-white text-sm font-semibold py-2.5 rounded-xl transition" data-id="${lawyer.id}">
          Konsultasi Sekarang
        </button>
      </div>
    </div>`;
  } else {
    // List view
    return `
    <div class="lawyer-card bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-cardHover transition-all duration-250 overflow-hidden flex items-start gap-5 p-5 cursor-pointer" data-id="${lawyer.id}">
      <div class="w-14 h-14 rounded-full bg-gradient-to-br from-navy-900 to-navy-500 border-2 border-gold flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
        ${esc(lawyer.initials)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <h3 class="font-bold text-navy-900 text-sm">${esc(lawyer.name)}</h3>
            <div class="flex flex-wrap gap-1 mt-1">${specialtyBadges}</div>
          </div>
          <div class="flex flex-col items-end gap-1">
            ${lawyer.isOnline ? '<span class="flex items-center gap-1 bg-green-50 text-green-600 text-xs font-semibold rounded-full px-2 py-0.5 border border-green-100"><span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>Online</span>' : '<span class="bg-gray-100 text-gray-500 text-xs rounded-full px-2 py-0.5">Offline</span>'}
            <span class="font-extrabold text-navy-900 text-sm">${formatRupiah(lawyer.price)}<span class="text-xs text-gray-400 font-normal">/sesi</span></span>
          </div>
        </div>
        <div class="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
          <span class="text-gold">${renderStars(lawyer.rating)}</span>
          <span class="font-semibold text-gray-700">${lawyer.rating} (${lawyer.reviewCount} ulasan)</span>
          <span>• ${lawyer.experience} thn pengalaman</span>
          <span>• 📍 ${esc(lawyer.location)}</span>
        </div>
      </div>
      <button class="btn-book flex-shrink-0 bg-navy-900 hover:bg-navy-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition" data-id="${lawyer.id}">
        Konsultasi
      </button>
    </div>`;
  }
};

/** Render daftar lawyer ke grid */
const renderLawyers = (data) => {
  const grid = document.getElementById('lawyersGrid');
  const empty = document.getElementById('emptyState');
  const count = document.getElementById('resultsCount');

  // Update layout class
  if (state.viewMode === 'list') {
    grid.className = 'flex flex-col gap-4';
  } else {
    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
  }

  if (data.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    count.innerHTML = `Menampilkan <span class="font-semibold text-navy-900">0</span> lawyer`;
    return;
  }

  empty.classList.add('hidden');
  count.innerHTML = `Menampilkan <span class="font-semibold text-navy-900">${data.length}</span> lawyer`;
  grid.innerHTML = data.map(createLawyerCard).join('');

  // Event: klik kartu → buka detail
  grid.querySelectorAll('.lawyer-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Jika klik tombol book, jangan buka detail
      if (e.target.closest('.btn-book')) return;
      const id = parseInt(card.dataset.id);
      openLawyerDetail(id);
    });
  });

  // Event: klik tombol "Konsultasi Sekarang"
  grid.querySelectorAll('.btn-book').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      openBookingModal(id);
    });
  });
};

/** Render langkah cara kerja */
const renderSteps = () => {
  const container = document.getElementById('stepsGrid');
  container.innerHTML = steps.map(s => `
    <div class="relative z-10 flex flex-col items-center text-center">
      <div class="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-4xl mb-4 hover:bg-white/20 transition">
        ${s.icon}
      </div>
      <span class="text-gold text-xs font-bold tracking-widest mb-2">LANGKAH ${s.step}</span>
      <h3 class="text-white font-bold text-lg mb-2">${esc(s.title)}</h3>
      <p class="text-blue-200 text-sm leading-relaxed">${esc(s.desc)}</p>
    </div>
  `).join('');
};

/** Render testimoni */
const renderTestimonials = () => {
  const grid = document.getElementById('testimonialsGrid');
  grid.innerHTML = testimonials.map(t => `
    <div class="bg-white rounded-2xl p-6 shadow-card border border-gray-100 flex flex-col">
      <div class="flex gap-1 text-gold text-lg mb-3">${'★'.repeat(t.rating)}</div>
      <p class="text-gray-600 text-sm leading-relaxed flex-1 mb-5 italic">"${esc(t.text)}"</p>
      <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div class="w-10 h-10 rounded-full bg-navy-900 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">${esc(t.initials)}</div>
        <div>
          <div class="font-semibold text-navy-900 text-sm">${esc(t.name)}</div>
          <div class="text-xs text-gray-400">${esc(t.role)} · ${esc(t.date)}</div>
        </div>
      </div>
    </div>
  `).join('');
};

/** Render FAQ accordion */
const renderFAQ = () => {
  const list = document.getElementById('faqList');
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item border border-gray-200 rounded-xl overflow-hidden">
      <button class="faq-trigger w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition" aria-expanded="false" data-index="${i}">
        <span class="font-semibold text-navy-900 text-sm pr-4">${esc(f.q)}</span>
        <svg class="faq-icon w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      <div class="faq-answer hidden px-5 pb-5 text-sm text-gray-600 leading-relaxed bg-white">
        ${esc(f.a)}
      </div>
    </div>
  `).join('');

  // Toggle accordion
  list.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // Tutup semua FAQ lain
      list.querySelectorAll('.faq-trigger').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.classList.add('hidden');
        b.querySelector('.faq-icon').classList.remove('rotate-180');
      });
      // Toggle yang diklik
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        btn.nextElementSibling.classList.remove('hidden');
        btn.querySelector('.faq-icon').classList.add('rotate-180');
      }
    });
  });
};

// ============================================================
// 4. FILTER & SEARCH LOGIC
// ============================================================

/** Terapkan semua filter aktif dan render ulang */
const applyFilters = () => {
  let result = [...lawyers];

  // Filter: search teks
  if (state.search) {
    const q = state.search.toLowerCase();
    result = result.filter(l =>
      l.name.toLowerCase().includes(q) ||
      l.specialty.some(s => s.toLowerCase().includes(q)) ||
      l.location.toLowerCase().includes(q) ||
      l.bio.toLowerCase().includes(q)
    );
  }

  // Filter: kategori
  if (state.category) {
    result = result.filter(l => l.specialty.some(s => s === state.category));
  }

  // Filter: rating minimum
  if (state.rating) {
    result = result.filter(l => l.rating >= state.rating);
  }

  // Filter: rentang harga
  result = result.filter(l => l.price >= state.priceMin && l.price <= state.priceMax);

  // Sorting
  switch (state.sort) {
    case 'rating':
      result.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'experience':
      result.sort((a, b) => b.experience - a.experience);
      break;
  }

  renderLawyers(result);
  renderActiveFilterTags();
};

/** Render tag filter aktif */
const renderActiveFilterTags = () => {
  const container = document.getElementById('activeFiltersContainer');
  const resetBtn  = document.getElementById('resetFilters');
  const tags = [];

  if (state.search) tags.push({ label: `Cari: "${state.search}"`, key: 'search' });
  if (state.category) tags.push({ label: state.category, key: 'category' });
  if (state.rating) tags.push({ label: `Rating ≥ ${state.rating}`, key: 'rating' });
  if (state.priceMin > 50000 || state.priceMax < 1000000) {
    tags.push({ label: `${formatRupiah(state.priceMin)} – ${formatRupiah(state.priceMax)}`, key: 'price' });
  }

  container.innerHTML = tags.map(t => `
    <span class="inline-flex items-center gap-1.5 bg-navy-50 text-navy-900 border border-navy-100 text-xs font-medium rounded-full px-3 py-1">
      ${esc(t.label)}
      <button class="filter-tag-remove hover:text-red-500 transition font-bold" data-key="${t.key}" aria-label="Hapus filter">&times;</button>
    </span>
  `).join('');

  // Event hapus tag individual
  container.querySelectorAll('.filter-tag-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      if (key === 'search') { state.search = ''; document.getElementById('filterSearch').value = ''; }
      if (key === 'category') { state.category = ''; document.getElementById('filterCategory').value = ''; }
      if (key === 'rating') { state.rating = 0; document.getElementById('filterRating').value = ''; }
      if (key === 'price') { state.priceMin = 50000; state.priceMax = 1000000; document.getElementById('priceMin').value = 50000; document.getElementById('priceMax').value = 1000000; updatePriceLabel(); }
      applyFilters();
    });
  });

  resetBtn.classList.toggle('hidden', tags.length === 0);
};

/** Update label rentang harga */
const updatePriceLabel = () => {
  document.getElementById('priceLabel').textContent = `${formatRupiah(state.priceMin)} – ${formatRupiah(state.priceMax)}`;
};

/** Inisialisasi semua event listener filter */
const initFilters = () => {
  const filterSearch   = document.getElementById('filterSearch');
  const filterCategory = document.getElementById('filterCategory');
  const filterRating   = document.getElementById('filterRating');
  const filterSort     = document.getElementById('filterSort');
  const priceMin       = document.getElementById('priceMin');
  const priceMax       = document.getElementById('priceMax');
  const resetBtn       = document.getElementById('resetFilters');

  filterSearch.addEventListener('input', (e) => { state.search = e.target.value.trim(); applyFilters(); });
  filterCategory.addEventListener('change', (e) => { state.category = e.target.value; applyFilters(); });
  filterRating.addEventListener('change', (e) => { state.rating = parseFloat(e.target.value) || 0; applyFilters(); });
  filterSort.addEventListener('change', (e) => { state.sort = e.target.value; applyFilters(); });

  priceMin.addEventListener('input', (e) => {
    state.priceMin = parseInt(e.target.value);
    if (state.priceMin > state.priceMax) { state.priceMax = state.priceMin; priceMax.value = state.priceMin; }
    updatePriceLabel();
    applyFilters();
  });

  priceMax.addEventListener('input', (e) => {
    state.priceMax = parseInt(e.target.value);
    if (state.priceMax < state.priceMin) { state.priceMin = state.priceMax; priceMin.value = state.priceMax; }
    updatePriceLabel();
    applyFilters();
  });

  resetBtn.addEventListener('click', () => {
    state.search = ''; state.category = ''; state.rating = 0;
    state.priceMin = 50000; state.priceMax = 1000000; state.sort = 'rating';
    filterSearch.value = ''; filterCategory.value = ''; filterRating.value = '';
    filterSort.value = 'rating'; priceMin.value = 50000; priceMax.value = 1000000;
    updatePriceLabel();
    applyFilters();
  });

  // Hero search
  const heroSearchBtn = document.getElementById('heroSearchBtn');
  const heroSearchInput = document.getElementById('heroSearch');

  const triggerHeroSearch = () => {
    const val = heroSearchInput.value.trim();
    if (val) {
      state.search = val;
      document.getElementById('filterSearch').value = val;
      applyFilters();
      document.getElementById('lawyers').scrollIntoView({ behavior: 'smooth' });
    }
  };

  heroSearchBtn.addEventListener('click', triggerHeroSearch);
  heroSearchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') triggerHeroSearch(); });

  // Quick filter buttons di hero
  document.querySelectorAll('.quick-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      state.category = filter;
      document.getElementById('filterCategory').value = filter;
      applyFilters();
      document.getElementById('lawyers').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // View toggle
  document.getElementById('viewGrid').addEventListener('click', () => {
    state.viewMode = 'grid';
    document.getElementById('viewGrid').className = 'p-2 rounded-lg bg-navy-900 text-white';
    document.getElementById('viewList').className = 'p-2 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition';
    applyFilters();
  });

  document.getElementById('viewList').addEventListener('click', () => {
    state.viewMode = 'list';
    document.getElementById('viewList').className = 'p-2 rounded-lg bg-navy-900 text-white';
    document.getElementById('viewGrid').className = 'p-2 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition';
    applyFilters();
  });
};

// ============================================================
// 5. MODAL: LAWYER DETAIL
// ============================================================

/** Buka modal detail lawyer */
const openLawyerDetail = (id) => {
  const lawyer = lawyers.find(l => l.id === id);
  if (!lawyer) return;
  state.activeLawyer = lawyer;

  const specialtyBadges = lawyer.specialty.map(s => `<span class="text-xs bg-teal/10 text-teal px-3 py-1 rounded-full border border-teal/20 font-medium">${esc(s)}</span>`).join('');
  const badgeList = lawyer.badges.map(b => `<span class="text-xs bg-gold/10 text-gold-dark px-2 py-0.5 rounded-full font-medium">${esc(b)}</span>`).join('');

  document.getElementById('lawyerModalContent').innerHTML = `
    <!-- Header -->
    <div class="bg-gradient-to-br from-navy-900 to-navy-500 p-6 rounded-t-2xl text-center">
      <div class="w-20 h-20 rounded-full bg-white/20 border-4 border-gold flex items-center justify-center text-white text-3xl font-bold mx-auto mb-3">${esc(lawyer.initials)}</div>
      <h2 id="modalLawyerName" class="text-white font-bold text-xl">${esc(lawyer.name)}</h2>
      <div class="flex items-center justify-center gap-2 mt-2 flex-wrap">
        ${lawyer.isVerified ? '<span class="inline-flex items-center gap-1 text-xs bg-teal/20 text-teal-200 border border-teal/30 px-2.5 py-0.5 rounded-full font-semibold"><svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>Terverifikasi PERADI</span>' : ''}
        ${lawyer.isOnline ? '<span class="inline-flex items-center gap-1 text-xs bg-green-500/20 text-green-300 border border-green-500/30 px-2.5 py-0.5 rounded-full font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>Online Sekarang</span>' : '<span class="text-xs bg-gray-500/20 text-gray-300 px-2.5 py-0.5 rounded-full">Offline</span>'}
      </div>
      <div class="flex gap-1.5 mt-3 justify-center flex-wrap">${badgeList}</div>
    </div>
    <!-- Body -->
    <div class="p-6 space-y-5">
      <!-- Stats row -->
      <div class="grid grid-cols-3 gap-3">
        <div class="text-center bg-gray-50 rounded-xl p-3">
          <div class="text-gold text-lg font-bold">${lawyer.rating}</div>
          <div class="text-xs text-gray-500">Rating (${lawyer.reviewCount})</div>
        </div>
        <div class="text-center bg-gray-50 rounded-xl p-3">
          <div class="text-navy-900 text-lg font-bold">${lawyer.experience}</div>
          <div class="text-xs text-gray-500">Tahun Pengalaman</div>
        </div>
        <div class="text-center bg-gray-50 rounded-xl p-3">
          <div class="text-navy-900 text-lg font-bold">${lawyer.consultationCount.toLocaleString('id-ID')}</div>
          <div class="text-xs text-gray-500">Konsultasi</div>
        </div>
      </div>
      <!-- Specialties -->
      <div>
        <h4 class="font-semibold text-navy-900 text-sm mb-2">Bidang Keahlian</h4>
        <div class="flex flex-wrap gap-2">${specialtyBadges}</div>
      </div>
      <!-- Bio -->
      <div>
        <h4 class="font-semibold text-navy-900 text-sm mb-2">Profil Singkat</h4>
        <p class="text-gray-600 text-sm leading-relaxed">${esc(lawyer.bio)}</p>
      </div>
      <!-- Details -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div class="bg-gray-50 rounded-xl p-3">
          <span class="text-xs text-gray-400 block mb-0.5">Pendidikan</span>
          <span class="font-medium text-gray-700">${esc(lawyer.education)}</span>
        </div>
        <div class="bg-gray-50 rounded-xl p-3">
          <span class="text-xs text-gray-400 block mb-0.5">Lisensi</span>
          <span class="font-medium text-gray-700">${esc(lawyer.license)}</span>
        </div>
        <div class="bg-gray-50 rounded-xl p-3">
          <span class="text-xs text-gray-400 block mb-0.5">Lokasi</span>
          <span class="font-medium text-gray-700">📍 ${esc(lawyer.location)}</span>
        </div>
        <div class="bg-gray-50 rounded-xl p-3">
          <span class="text-xs text-gray-400 block mb-0.5">Tarif Konsultasi</span>
          <span class="font-bold text-navy-900">${formatRupiah(lawyer.price)}/sesi</span>
        </div>
      </div>
      <!-- CTA -->
      <div class="flex gap-3 pt-2">
        <button class="flex-1 bg-navy-900 hover:bg-navy-700 text-white font-semibold py-3 rounded-xl transition btn-book-modal" data-id="${lawyer.id}">
          Konsultasi Sekarang
        </button>
        <button class="px-4 py-3 border border-gray-200 hover:bg-gray-50 rounded-xl transition text-gray-600 btn-chat-modal" data-id="${lawyer.id}" title="Chat Langsung">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
        </button>
      </div>
    </div>
  `;

  document.querySelector('.btn-book-modal').addEventListener('click', (e) => {
    openBookingModal(parseInt(e.currentTarget.dataset.id));
  });
  document.querySelector('.btn-chat-modal').addEventListener('click', (e) => {
    openChatModal(parseInt(e.currentTarget.dataset.id));
  });

  document.getElementById('lawyerModal').classList.remove('hidden');
  openModal('lawyerModal');
};

// ============================================================
// 6. MODAL: BOOKING
// ============================================================

/** Generate opsi jam (08:00 – 20:00, interval 1 jam) */
const generateTimeSlots = () => {
  const slots = [];
  for (let h = 8; h <= 20; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
    if (h < 20) slots.push(`${String(h).padStart(2, '0')}:30`);
  }
  return slots;
};

/** Validasi form booking */
const validateBookingForm = () => {
  let valid = true;
  const name    = document.getElementById('bookingName');
  const phone   = document.getElementById('bookingPhone');
  const email   = document.getElementById('bookingEmail');
  const problem = document.getElementById('bookingProblem');
  const date    = document.getElementById('bookingDate');
  const time    = document.getElementById('bookingTime');

  const setError = (el, errId, msg) => {
    el.classList.add('border-red-400');
    document.getElementById(errId).textContent = msg;
    document.getElementById(errId).classList.remove('hidden');
    valid = false;
  };
  const clearError = (el, errId) => {
    el.classList.remove('border-red-400');
    document.getElementById(errId).classList.add('hidden');
  };

  clearError(name, 'bNameErr'); clearError(phone, 'bPhoneErr');
  clearError(email, 'bEmailErr'); clearError(problem, 'bProblemErr');
  clearError(date, 'bDateErr'); clearError(time, 'bTimeErr');

  if (!name.value.trim() || name.value.trim().length < 3) setError(name, 'bNameErr', 'Nama wajib diisi (min. 3 karakter).');
  if (!/^(\+62|08)[0-9]{7,12}$/.test(phone.value.trim())) setError(phone, 'bPhoneErr', 'Masukkan nomor HP yang valid (08xxx / +62xxx).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) setError(email, 'bEmailErr', 'Masukkan alamat email yang valid.');
  if (!problem.value.trim() || problem.value.trim().length < 20) setError(problem, 'bProblemErr', 'Deskripsikan masalah hukum Anda (min. 20 karakter).');
  if (!date.value) setError(date, 'bDateErr', 'Pilih tanggal konsultasi.');
  if (!time.value) setError(time, 'bTimeErr', 'Pilih jam konsultasi.');

  return valid;
};

/** Buka modal booking */
const openBookingModal = (id) => {
  const lawyer = lawyers.find(l => l.id === id);
  if (!lawyer) return;
  state.activeLawyer = lawyer;

  // Tanggal minimum: besok
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const timeSlots = generateTimeSlots();
  const timeOptions = timeSlots.map(t => `<option value="${t}">${t} WIB</option>`).join('');

  document.getElementById('bookingModalContent').innerHTML = `
    <div class="mb-6">
      <h2 id="bookingTitle" class="text-xl font-bold text-navy-900">Pesan Konsultasi</h2>
      <div class="flex items-center gap-3 mt-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
        <div class="w-10 h-10 rounded-full bg-navy-900 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">${esc(lawyer.initials)}</div>
        <div>
          <div class="font-semibold text-navy-900 text-sm">${esc(lawyer.name)}</div>
          <div class="text-xs text-gray-500">${formatRupiah(lawyer.price)}/sesi</div>
        </div>
      </div>
    </div>

    <form id="bookingForm" novalidate class="space-y-4">
      <!-- Metode -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-2">Metode Konsultasi</label>
        <div class="grid grid-cols-3 gap-2" id="methodGroup">
          <label class="method-option flex flex-col items-center gap-1.5 p-3 border-2 rounded-xl cursor-pointer transition has-[:checked]:border-navy-900 has-[:checked]:bg-navy-50 border-gray-200 hover:border-gray-300">
            <input type="radio" name="method" value="chat" class="sr-only" checked />
            <span class="text-2xl">💬</span><span class="text-xs font-semibold text-gray-700">Chat</span>
          </label>
          <label class="method-option flex flex-col items-center gap-1.5 p-3 border-2 rounded-xl cursor-pointer transition has-[:checked]:border-navy-900 has-[:checked]:bg-navy-50 border-gray-200 hover:border-gray-300">
            <input type="radio" name="method" value="phone" class="sr-only" />
            <span class="text-2xl">📞</span><span class="text-xs font-semibold text-gray-700">Telepon</span>
          </label>
          <label class="method-option flex flex-col items-center gap-1.5 p-3 border-2 rounded-xl cursor-pointer transition has-[:checked]:border-navy-900 has-[:checked]:bg-navy-50 border-gray-200 hover:border-gray-300">
            <input type="radio" name="method" value="video" class="sr-only" />
            <span class="text-2xl">🎥</span><span class="text-xs font-semibold text-gray-700">Video Call</span>
          </label>
        </div>
      </div>

      <!-- Nama -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap <span class="text-red-500">*</span></label>
        <input type="text" id="bookingName" class="form-input w-full" placeholder="Nama lengkap Anda" />
        <p id="bNameErr" class="hidden text-xs text-red-500 mt-1"></p>
      </div>

      <!-- Telepon & Email -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Nomor HP <span class="text-red-500">*</span></label>
          <input type="tel" id="bookingPhone" class="form-input w-full" placeholder="08xxxxxxxxxx" />
          <p id="bPhoneErr" class="hidden text-xs text-red-500 mt-1"></p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Email <span class="text-red-500">*</span></label>
          <input type="email" id="bookingEmail" class="form-input w-full" placeholder="email@contoh.com" />
          <p id="bEmailErr" class="hidden text-xs text-red-500 mt-1"></p>
        </div>
      </div>

      <!-- Tanggal & Jam -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Tanggal <span class="text-red-500">*</span></label>
          <input type="date" id="bookingDate" class="form-input w-full" min="${minDate}" />
          <p id="bDateErr" class="hidden text-xs text-red-500 mt-1"></p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">Jam <span class="text-red-500">*</span></label>
          <select id="bookingTime" class="form-input w-full text-gray-700">
            <option value="">Pilih jam</option>
            ${timeOptions}
          </select>
          <p id="bTimeErr" class="hidden text-xs text-red-500 mt-1"></p>
        </div>
      </div>

      <!-- Masalah hukum -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1.5">Deskripsi Masalah Hukum <span class="text-red-500">*</span></label>
        <textarea id="bookingProblem" rows="3" class="form-input w-full resize-none" placeholder="Ceritakan secara singkat masalah hukum yang ingin Anda konsultasikan (min. 20 karakter)..."></textarea>
        <p id="bProblemErr" class="hidden text-xs text-red-500 mt-1"></p>
      </div>

      <!-- Summary harga -->
      <div class="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div class="flex justify-between text-sm mb-1.5">
          <span class="text-gray-500">Tarif konsultasi</span>
          <span class="font-semibold">${formatRupiah(lawyer.price)}</span>
        </div>
        <div class="flex justify-between text-sm mb-1.5">
          <span class="text-gray-500">Biaya layanan (5%)</span>
          <span class="font-semibold">${formatRupiah(lawyer.price * 0.05)}</span>
        </div>
        <div class="flex justify-between text-sm font-bold border-t border-gray-200 pt-2 mt-2">
          <span class="text-navy-900">Total</span>
          <span class="text-navy-900">${formatRupiah(lawyer.price * 1.05)}</span>
        </div>
      </div>

      <button type="submit" class="w-full bg-navy-900 hover:bg-navy-700 text-white font-semibold py-3.5 rounded-xl transition text-sm">
        Konfirmasi &amp; Bayar — ${formatRupiah(lawyer.price * 1.05)}
      </button>
      <p class="text-xs text-gray-400 text-center">🔒 Pembayaran aman. Dana dijamin kembali jika konsultasi gagal.</p>
    </form>
  `;

  // Submit booking form
  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateBookingForm()) return;

    const method = document.querySelector('input[name="method"]:checked').value;
    const methodLabel = { chat: 'Chat', phone: 'Telepon', video: 'Video Call' }[method];
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;

    // Format tanggal ke Indonesia
    const dateFormatted = new Date(date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    document.getElementById('bookingSuccessMsg').textContent =
      `Konsultasi ${methodLabel} dengan ${lawyer.name} dijadwalkan pada ${dateFormatted} pukul ${time} WIB. Detail akan dikirim ke email Anda.`;

    closeAllModals();
    setTimeout(() => openModal('bookingSuccessModal'), 100);

    // Setup tombol mulai chat di success modal
    document.getElementById('bookingSuccessChat').onclick = () => {
      closeAllModals();
      openChatModal(lawyer.id);
    };
  });

  document.getElementById('lawyerModal').classList.add('hidden');
  openModal('bookingModal');
};

// ============================================================
// 7. MODAL: CHAT SIMULATION
// ============================================================

/** Pesan selamat datang dari lawyer */
const autoReplyIndex = {};

/** Tambah pesan ke chat */
const appendMessage = (text, sender, lawyerInitials) => {
  const container = document.getElementById('chatMessages');
  const isUser    = sender === 'user';
  const time      = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  const el = document.createElement('div');
  el.className = `flex ${isUser ? 'justify-end' : 'justify-start'} gap-2`;
  el.innerHTML = isUser ? `
    <div class="max-w-[75%]">
      <div class="bg-navy-900 text-white text-sm rounded-2xl rounded-br-sm px-4 py-2.5">${esc(text)}</div>
      <div class="text-xs text-gray-400 text-right mt-1">${time}</div>
    </div>
  ` : `
    <div class="w-7 h-7 rounded-full bg-navy-900 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1">${esc(lawyerInitials)}</div>
    <div class="max-w-[75%]">
      <div class="bg-white border border-gray-200 text-gray-700 text-sm rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-sm">${esc(text)}</div>
      <div class="text-xs text-gray-400 mt-1">${time}</div>
    </div>
  `;

  container.appendChild(el);
  container.scrollTop = container.scrollHeight;
};

/** Simulasi balasan auto dari lawyer */
const simulateLawyerReply = (lawyer) => {
  if (!autoReplyIndex[lawyer.id]) autoReplyIndex[lawyer.id] = 0;
  const replies = lawyer.autoReplies;
  const idx = autoReplyIndex[lawyer.id] % replies.length;

  // Tampilkan indikator "mengetik..."
  const container = document.getElementById('chatMessages');
  const typing = document.createElement('div');
  typing.className = 'flex justify-start gap-2';
  typing.id = 'typingIndicator';
  typing.innerHTML = `
    <div class="w-7 h-7 rounded-full bg-navy-900 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1">${esc(lawyer.initials)}</div>
    <div class="bg-white border border-gray-200 text-gray-400 text-xs rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-sm italic">Mengetik...</div>
  `;
  container.appendChild(typing);
  container.scrollTop = container.scrollHeight;

  setTimeout(() => {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
    appendMessage(replies[idx], 'lawyer', lawyer.initials);
    autoReplyIndex[lawyer.id] = idx + 1;
  }, 1200 + Math.random() * 800);
};

/** Buka modal chat */
const openChatModal = (id) => {
  const lawyer = lawyers.find(l => l.id === id);
  if (!lawyer) return;
  state.activeLawyer = lawyer;

  document.getElementById('chatLawyerName').textContent = lawyer.name;
  document.getElementById('chatAvatar').textContent = lawyer.initials;

  // Bersihkan pesan lama
  const chatMessages = document.getElementById('chatMessages');
  chatMessages.innerHTML = '';

  // Sapaan awal dari lawyer
  setTimeout(() => simulateLawyerReply(lawyer), 500);

  // Setup send button
  const sendBtn   = document.getElementById('chatSendBtn');
  const chatInput = document.getElementById('chatInput');

  // Hapus event listener lama dengan clone
  const newSendBtn  = sendBtn.cloneNode(true);
  const newChatInput = chatInput.cloneNode(true);
  sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
  chatInput.parentNode.replaceChild(newChatInput, chatInput);

  const doSend = () => {
    const val = document.getElementById('chatInput').value.trim();
    if (!val) return;
    appendMessage(val, 'user', '');
    document.getElementById('chatInput').value = '';
    simulateLawyerReply(lawyer);
  };

  document.getElementById('chatSendBtn').addEventListener('click', doSend);
  document.getElementById('chatInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSend(); });

  document.getElementById('lawyerModal').classList.add('hidden');
  document.getElementById('bookingModal').classList.add('hidden');
  openModal('chatModal');
};

// ============================================================
// 8. CONTACT FORM VALIDATION
// ============================================================

const initContactForm = () => {
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name    = document.getElementById('contactName');
    const email   = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');

    const setErr = (el, errId, show) => {
      el.classList.toggle('border-red-400', show);
      document.getElementById(errId).classList.toggle('hidden', !show);
      if (show) valid = false;
    };

    setErr(name, 'contactNameErr', name.value.trim().length < 2);
    setErr(email, 'contactEmailErr', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
    setErr(message, 'contactMessageErr', message.value.trim().length < 20);

    if (valid) {
      document.getElementById('contactSuccess').classList.remove('hidden');
      e.target.reset();
      showToast('Pesan berhasil dikirim!');
      setTimeout(() => document.getElementById('contactSuccess').classList.add('hidden'), 5000);
    }
  });
};

// ============================================================
// 9. UI: NAVBAR, SCROLL, MODALS CLOSE
// ============================================================

const initNavbar = () => {
  const navbar   = document.getElementById('navbar');
  const menuBtn  = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  // Scroll: ubah warna navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled', 'bg-white', 'shadow-sm');
      navbar.classList.remove('bg-transparent');
    } else {
      navbar.classList.remove('scrolled', 'bg-white', 'shadow-sm');
      navbar.classList.add('bg-transparent');
    }
  }, { passive: true });

  // Mobile menu toggle
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Tutup mobile menu saat klik link
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
};

const initScrollTop = () => {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100');
    }
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
};

const initModals = () => {
  // Tutup modal dengan tombol close
  document.getElementById('closeLawyerModal').addEventListener('click', closeAllModals);
  document.getElementById('closeBookingModal').addEventListener('click', closeAllModals);
  document.getElementById('closeChatModal').addEventListener('click', closeAllModals);
  document.getElementById('bookingSuccessClose').addEventListener('click', closeAllModals);

  // Tutup modal saat klik overlay
  ['lawyerModal', 'bookingModal', 'chatModal', 'bookingSuccessModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target === document.getElementById(id)) closeAllModals();
    });
  });

  // Tutup dengan Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
};

// Smooth scroll untuk anchor link
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
};

// ============================================================
// 10. INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Render semua komponen
  renderCategories();
  renderSteps();
  renderTestimonials();
  renderFAQ();

  // Render awal lawyer (semua, sort by rating)
  applyFilters();

  // Inisialisasi fitur interaktif
  initFilters();
  initNavbar();
  initScrollTop();
  initModals();
  initSmoothScroll();
  initContactForm();

  // Update label harga awal
  updatePriceLabel();

  console.log('✅ LexConnect berhasil dimuat!');
});
