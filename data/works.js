// FILE: data/works.js
// Semua konten karya & sertifikat ada di sini. Edit teks/angka di file ini, bukan di HTML.
// Urutan array = urutan tampil. Angka disamakan dengan CV terbaru.
//
// Skema karya  : { id, filter, title, category, role, desc, problem, process, result, metrics:[{value,label}],
//                  cover, focus:'top'|'', cols(1-12), rows, icon, media:[...], visit, links:[{label,url}] }
// Tipe media   : { type:'drive', id:'<ID file Google Drive>' }  -> video (Drive harus "Anyone with the link")
//                { type:'image', src:'assets/...', alt:'...' }
(function () {
  'use strict';
  window.FA = window.FA || {};

  var drive = function (id) { return { type: 'drive', id: id }; };
  var img = function (src, alt) { return { type: 'image', src: src, alt: alt || '' }; };

  // ---- Aset Obrolan_Semenit (nama file persis seperti di assets/works; huruf besar/kecil berpengaruh di GitHub Pages) ----
  var OB = {
    tiktok: img('assets/works/Obrolan-semenit-tiktok.png', 'Profil TikTok @obrolan_semenit dengan animasi 3D dan motion graphic'),
    instagram: img('assets/works/obrolan-semenit-instagram.png', 'Profil Instagram @obrolan_semenit dengan Reels animasi 3D'),
    youtube: img('assets/works/obrolan-semenit-youtube.png', 'Channel YouTube Obrolan_Semenit dengan Shorts animasi 3D')
  };
  var OB_ROLE = 'Content Creator & Video Producer · @Obrolan_Semenit · Nov 2026 – sekarang';
  var OB_PROBLEM = 'Penonton short-form video mudah berpindah, sehingga setiap video membutuhkan hook yang kuat, visual yang hidup, dan informasi yang akurat.';
  var OB_PROCESS = 'Menghidupkan karakter 3D melalui rigging, lip-sync viseme sesuai voice-over, blocking gerak, kamera sinematik (dolly, orbit), lighting, dan render 1080×1920 30 fps, dibantu Claude AI, Antigravity, dan Google Flow. Merancang motion graphic berupa kinetic subtitle per kata, overlay UI berita, peta dan infografis, parallax, dan transisi, dengan safe zone agar teks tidak tertutup tombol aplikasi. Menyusun production bible (beat sheet, shot list, bible visual, karakter, dan audio) beralur hook hingga punchline; mengolah voice-over ElevenLabs, ducking BGM, SFX, dan mixing sekitar −14 LUFS. Memastikan akurasi lewat cek fakta dan QC, lalu mendistribusikan ke TikTok, YouTube Shorts, dan Instagram Reels dengan hook, judul, caption, dan hashtag khusus tiap platform.';
  var OB_METRICS_TT = [
    { value: '24+', label: 'video diproduksi' },
    { value: '3', label: 'platform distribusi' },
    { value: '9:16', label: 'format vertikal' }
  ];
  var OB_METRICS = [
    { value: '24+', label: 'video diproduksi' },
    { value: '3', label: 'platform distribusi' },
    { value: '9:16', label: 'format vertikal' }
  ];

  window.FA.works = [
    /* ===== KONTEN, baris 1: akun mandiri ===== */
    {
      id: 'clipper', filter: 'konten', cols: 4, rows: 3, icon: 'arrow-up-right', focus: 'top',
      title: 'Clipper konten viral & film',
      category: 'Konten · TikTok & Instagram',
      role: 'Short-form Video Editor & Content Creator · @cliperpoint_ · Juni 2026 – sekarang',
      desc: 'Mengemas video panjang menjadi klip vertikal singkat dengan CapCut, lengkap dengan hook dan judul yang kuat.',
      problem: 'Banyak orang tidak sempat menonton video panjang seperti podcast, film, dan acara, padahal momen pentingnya menarik untuk dibagikan.',
      process: 'Saya mengemas video berdurasi panjang menjadi klip vertikal yang singkat dengan CapCut: memotong di momen paling kuat, menulis teks judul dan hook, lalu mengunggah secara konsisten di TikTok dan Instagram. Saya merumuskan hook dan judul yang memancing rasa penasaran, dibantu brainstorming dengan Gemini AI dan Claude AI, dan mengikuti campaign clipping di Clippo, Weffluence, dan Ternak Clip.',
      result: 'Akun tumbuh secara organik dari nol, tanpa iklan berbayar, hingga 505 pengikut dan 7.947 suka. Video terbaik mencapai 165,3 ribu views di TikTok dan satu Reels Instagram menembus 14.026 tayangan.',
      metrics: [
        { value: '165,3K', label: 'views video terbaik' },
        { value: '505', label: 'pengikut TikTok' },
        { value: '7,9K', label: 'suka' },
        { value: '14K', label: 'tayangan Reels' }
      ],
      cover: 'assets/works/Clipper-point-new.png',
      media: [img('assets/works/Clipper-point-new.png', 'Profil TikTok @cliperpoint_ dengan 505 pengikut dan 7.947 suka')],
      visit: 'TikTok',
      links: [{ label: 'Buka akun TikTok', url: 'https://www.tiktok.com/@cliperpoint_' }]
    },
    {
      id: 'outfit', filter: 'konten', cols: 4, rows: 3, icon: 'arrow-up-right', focus: 'top',
      title: 'Affiliate fashion dengan tokoh virtual AI',
      category: 'Konten · TikTok Shop',
      role: 'Akun affiliate @OutfitAtMeiraa_ (tokoh virtual buatan AI) · Juni 2026 – sekarang',
      desc: 'Konten OOTD dan styling tips tanpa model dan lokasi: video dibuat dengan AI, dipasangkan ke keranjang kuning.',
      problem: 'Pembeli online sulit membayangkan padu padan outfit sebelum membeli, sementara produksi konten fashion dengan model dan lokasi membutuhkan biaya dan waktu.',
      process: 'Saya merancang konsep konten OOTD dan styling tips, memproduksi video dengan tokoh virtual memakai Google Flow dan Gemini AI, lalu mengeditnya dengan CapCut (transisi, teks, efek visual). Produk fashion dipasangkan lewat keranjang kuning TikTok Shop dan konten diunggah secara konsisten.',
      result: 'Akun tumbuh secara organik hingga 924 pengikut dan 5.814 suka, tanpa biaya model dan produksi lapangan. Tokoh di akun ini adalah karakter virtual buatan AI, bukan orang sungguhan.',
      metrics: [
        { value: '924', label: 'pengikut TikTok' },
        { value: '5,8K', label: 'suka' },
        { value: 'Rp0', label: 'biaya model & lokasi' }
      ],
      cover: 'assets/works/Meira-new.png',
      media: [img('assets/works/Meira-new.png', 'Profil TikTok @OutfitAtMeiraa_ dengan 924 pengikut dan deretan video outfit')],
      visit: 'TikTok',
      links: [{ label: 'Buka akun TikTok', url: 'https://www.tiktok.com/@almeiravalerianareswari_' }]
    },
    {
      id: 'gosh', filter: 'konten', cols: 4, rows: 3, icon: 'arrow-up-right', focus: 'top',
      title: 'Live streaming di GOSH Live',
      category: 'Konten · Live Streaming',
      role: 'Host live streaming game dengan OBS · Sep – Nov 2026',
      desc: 'Siaran rutin dengan jadwal konsisten: 70+ jam dalam 20 hari efektif, melampaui target 60 jam.',
      problem: 'Program streaming GOSH Live menuntut siaran rutin dengan target 60 jam dalam 20 hari efektif dan 50 penonton per hari, sehingga saya perlu membangun audiens dari nol dengan jadwal yang konsisten.',
      process: 'Saya menyiarkan game secara rutin memakai OBS, mengatur jadwal siaran, dan berinteraksi dengan penonton lewat kolom chat. Jam siaran dan pertumbuhan pengikut saya pantau lewat dashboard analisis GOSH.',
      result: 'Menyelesaikan lebih dari 70 jam siaran dalam 20 hari efektif dan mengumpulkan 180+ pengikut. Rekaman siaran terbaik ditonton 9.000+ kali. Program ini sudah berakhir pada November 2026.',
      metrics: [
        { value: '70+', label: 'jam siaran / 20 hari' },
        { value: '180+', label: 'pengikut' },
        { value: '9K+', label: 'tayangan replay terbaik' }
      ],
      cover: 'assets/works/cover-gosh.webp',
      media: [img('assets/works/cover-gosh.webp', 'Profil GOSH Live dengan 180+ pengikut dan rekaman siaran')],
      visit: 'GOSH Live',
      links: [{ label: 'Buka profil GOSH Live', url: 'https://gosh.com/profile/Verday_KNJ05' }]
    },

    /* ===== KONTEN, baris 2: Obrolan_Semenit, satu kartu per platform ===== */
    {
      id: 'obrolan-tiktok', filter: 'konten', cols: 4, rows: 3, icon: 'images', focus: 'top',
      title: 'Obrolan_Semenit di TikTok',
      category: 'Konten · TikTok',
      role: OB_ROLE,
      desc: 'Animasi 3D dan motion graphic 9:16: komedi, berita khayalan, edukasi, dan isu populer.',
      problem: OB_PROBLEM,
      process: OB_PROCESS,
      result: '24+ video diproduksi dari riset hingga tayang dan didistribusikan ke TikTok, YouTube Shorts, dan Instagram Reels.',
      metrics: OB_METRICS_TT,
      cover: 'assets/works/Obrolan-semenit-tiktok.png',
      media: [OB.tiktok, OB.instagram, OB.youtube],
      visit: 'TikTok',
      links: [{ label: 'Buka akun TikTok', url: 'https://www.tiktok.com/@obrolan_semenit' }]
    },
    {
      id: 'obrolan-instagram', filter: 'konten', cols: 4, rows: 3, icon: 'images', focus: 'top',
      title: 'Obrolan_Semenit di Instagram Reels',
      category: 'Konten · Instagram Reels',
      role: OB_ROLE,
      desc: 'Animasi 3D dan motion graphic 9:16: komedi, berita khayalan, edukasi, dan isu populer.',
      problem: OB_PROBLEM,
      process: OB_PROCESS,
      result: '24+ video diproduksi dari riset hingga tayang dan didistribusikan ke TikTok, YouTube Shorts, dan Instagram Reels.',
      metrics: OB_METRICS,
      cover: 'assets/works/obrolan-semenit-instagram.png',
      media: [OB.instagram, OB.tiktok, OB.youtube],
      visit: 'Instagram',
      links: [{ label: 'Buka akun Instagram', url: 'https://www.instagram.com/obrolan_semenit/' }]
    },
    {
      id: 'obrolan-youtube', filter: 'konten', cols: 4, rows: 3, icon: 'images', focus: 'top',
      title: 'Obrolan_Semenit di YouTube Shorts',
      category: 'Konten · YouTube Shorts',
      role: OB_ROLE,
      desc: 'Animasi 3D dan motion graphic 9:16: komedi, berita khayalan, edukasi, dan isu populer.',
      problem: OB_PROBLEM,
      process: OB_PROCESS,
      result: '24+ video diproduksi dari riset hingga tayang dan didistribusikan ke TikTok, YouTube Shorts, dan Instagram Reels.',
      metrics: OB_METRICS,
      cover: 'assets/works/obrolan-semenit-youtube.png',
      media: [OB.youtube, OB.tiktok, OB.instagram],
      visit: 'YouTube',
      links: [{ label: 'Buka channel YouTube', url: 'https://www.youtube.com/@Obrolan_Semenit' }]
    },

    /* ===== VIDEO & IKLAN / EVENT / BRAND & WEB ===== */
    {
      id: 'goodday', filter: 'video', cols: 5, rows: 3, icon: 'play', focus: '',
      title: 'Film iklan “Good Day x Zombie”',
      category: 'Video & Iklan',
      role: 'Talent & pengembang ide · Kelompok MP3C · 30 September 2024',
      desc: 'Film iklan kelompok untuk mata kuliah periklanan, dari konsep sampai produksi.',
      problem: 'Tugas mata kuliah periklanan menuntut kelompok membuat iklan kreatif yang menarik perhatian dan menyampaikan pesan produk dalam waktu singkat, dari konsep hingga produksi.',
      process: 'Saya berperan sebagai talent dan pengembang ide, berkolaborasi dengan tim produksi dalam pengembangan ide dan eksekusi visual, termasuk di lokasi syuting.',
      result: 'Proyek selesai diproduksi dan dipresentasikan sebagai tugas mata kuliah. Pengalaman ini melatih saya tampil di depan kamera, bekerja dalam tim produksi, dan mengubah ide menjadi hasil visual.',
      metrics: [
        { value: '30 Sep', label: 'tanggal rilis 2024' },
        { value: '2', label: 'peran: talent & ide' }
      ],
      cover: 'assets/img/iklan-1.webp',
      media: [
        drive('1MUbcWZMJ1U0ICFRXT0c1irnRFKTq54ii'),
        img('assets/img/iklan-1.webp', 'Tim produksi film iklan Good Day x Zombie berpose dengan busana serba hitam'),
        img('assets/img/iklan-3.webp', 'Suasana syuting di ruangan gelap'),
        img('assets/img/iklan-4.webp', 'Pengambilan gambar dengan clapperboard di dalam lift')
      ],
      links: [{ label: 'Buka video di Google Drive', url: 'https://drive.google.com/file/d/1MUbcWZMJ1U0ICFRXT0c1irnRFKTq54ii/view' }]
    },
    {
      id: 'appfair', filter: 'event', cols: 7, rows: 3, icon: 'play', focus: '',
      title: 'APP Fair 2025: koordinator sponsorship',
      category: 'Event · Sponsorship',
      role: 'Koordinator Sponsorship · Politeknik APP Jakarta · Maret – Juni 2025',
      desc: 'Memimpin tim mencari sponsor dan menjalin kerja sama dengan 20+ sponsor dan media partner.',
      problem: 'Festival kampus APP Fair 2025 membutuhkan dukungan dana dan kerja sama dari pihak luar agar acara dapat berjalan, sehingga panitia perlu menjangkau banyak calon sponsor dan media partner secara terorganisasi.',
      process: 'Sebagai koordinator sponsorship, saya memimpin tim yang menghubungi calon sponsor dari berbagai bidang: makanan dan minuman, perbankan, ritel, kecantikan, hingga media lokal. Saya menyusun proposal, pitch deck, dan presentasi, lalu menjaga hubungan dengan mitra lewat komunikasi yang terbuka dan responsif.',
      result: 'Berhasil menjalin kerja sama dengan 20+ sponsor dan media partner, antara lain Sari Roti, Sosro, Bank Victoria, Popeyes, Hydro Coco, Moko Moko, Theraskin, dan Info Depok.',
      metrics: [
        { value: '20+', label: 'sponsor & media partner' },
        { value: '5', label: 'sektor: F&B, bank, ritel, kecantikan, media' }
      ],
      cover: 'assets/img/appfair-2.webp',
      media: [
        drive('1pf6agUkb8dIFWc4nW_HA2dUhTqr7UzhT'),
        img('assets/img/appfair-2.webp', 'Tim panitia APP Fair 2025 di bawah gapura sponsor Hydro Coco'),
        img('assets/img/appfair-3.webp', 'Pertemuan tim sponsorship di kafe'),
        img('assets/img/appfair-4.webp', 'Bersama pihak Politeknik APP Jakarta di lobi kampus')
      ],
      links: [{ label: 'Buka video di Google Drive', url: 'https://drive.google.com/file/d/1pf6agUkb8dIFWc4nW_HA2dUhTqr7UzhT/view' }]
    },
    {
      id: 'indihome', filter: 'video', cols: 5, rows: 3, icon: 'play', focus: '',
      title: 'Kampanye digital IndiHome Telkom Indonesia',
      category: 'Video & Iklan',
      role: 'Proyek kampus · 2024 – 2025 · konsep hingga pengambilan gambar',
      desc: 'Terlibat dari konsep sampai pengambilan gambar di lokasi syuting.',
      problem: 'Tugas periklanan menuntut kampanye digital yang pesannya jelas dan menarik secara visual, dikerjakan bersama tim produksi.',
      process: 'Saya terlibat dalam kampanye digital IndiHome Telkom Indonesia dari konsep hingga pengambilan gambar, berkolaborasi dengan tim produksi dalam pengembangan ide dan eksekusi visual, termasuk di lokasi syuting.',
      result: 'Kampanye selesai diproduksi dan dipresentasikan sebagai tugas mata kuliah.',
      metrics: [{ value: '2024–25', label: 'periode pengerjaan' }],
      cover: 'assets/img/iklan-2.webp',
      media: [
        drive('1womdiQTelOfidkqQ3jRE4vsfeLp-82BJ'),
        img('assets/img/iklan-2.webp', 'Cuplikan adegan iklan IndiHome')
      ],
      links: [{ label: 'Buka video di Google Drive', url: 'https://drive.google.com/file/d/1womdiQTelOfidkqQ3jRE4vsfeLp-82BJ/view' }]
    },
    {
      id: 'niagamas', filter: 'brand', cols: 7, rows: 3, icon: 'images', focus: '',
      title: 'Identitas brand & website perusahaan',
      category: 'Brand & Web',
      role: 'Digital Marketing Intern · PT Niagamas Setiausaha & PT Power Elektrika Nusantara · Nov 2025 – Mei 2026',
      desc: 'Satu set materi identitas brand yang konsisten dan dua website perusahaan dengan bantuan AI.',
      problem: 'Kedua perusahaan membutuhkan kehadiran digital yang rapi, materi identitas brand yang konsisten, dan dokumentasi kegiatan yang tertata untuk mendukung pemasaran dan laporan internal.',
      process: 'Saya mendesain kalender, kemeja korporat, banner “Sekilas Info Tentang PT Niagamas Setiausaha” untuk Facebook dan Instagram, spanduk, kartu nama, dan proposal dengan gaya visual yang seragam di Canva. Kegiatan perusahaan saya dokumentasikan dalam bentuk foto dan catatan sebagai bahan konten dan laporan internal. Saya juga membuat dua website perusahaan dengan bantuan AI untuk mendukung kebutuhan promosi digital.',
      result: 'Seluruh aset identitas brand selesai, dua website perusahaan selesai, dan dokumentasi kegiatan diserahkan sebagai bahan laporan internal perusahaan.',
      metrics: [
        { value: '2', label: 'website perusahaan' },
        { value: '6', label: 'jenis aset brand' },
        { value: '6 bln', label: 'masa magang' }
      ],
      cover: 'assets/img/niagamas-banner.webp',
      media: [
        img('assets/img/niagamas-banner.webp', 'Banner informasi Sekilas Info Tentang PT Niagamas Setiausaha'),
        img('assets/img/niagamas-shirt.webp', 'Desain kemeja korporat navy dengan logo perusahaan'),
        img('assets/img/niagamas-coding.webp', 'Ferdi menulis kode website perusahaan di laptop')
      ],
      links: []
    }
  ];

  var cert = function (id, title, issuer, date, files) {
    return {
      id: 'cert-' + id, type: 'cert', title: title, issuer: issuer, date: date,
      cover: 'assets/certs/' + files[0] + '.webp',
      media: files.map(function (f, i) { return img('assets/certs/' + f + '.webp', title + (files.length > 1 ? ' (halaman ' + (i + 1) + ')' : '')); })
    };
  };

  window.FA.certs = [
    cert('bnsp', 'BNSP: Penyelia Media Sosial (Marketing)', 'LSP Politeknik APP Jakarta', '13 Mei 2026 – 13 Mei 2029', ['bnsp', 'bnsp-unit']),
    cert('google-display', 'Google Ads Display Certification', 'Google Skillshop', '18 Jun 2026 – 18 Jun 2027', ['google-display']),
    cert('google-ai', 'AI-Powered Performance Ads Certification', 'Google Skillshop', '18 Jun 2026 – 18 Jun 2027', ['google-ai']),
    cert('hubspot-content', 'Content Marketing Certified', 'HubSpot Academy', '27 Jul 2026 – 25 Agu 2028', ['hubspot-content']),
    cert('hubspot-social', 'Social Media Certified', 'HubSpot Academy', '27 Jul 2026 – 25 Agu 2028', ['hubspot-social']),
    cert('magang-niagamas', 'Sertifikat Magang Digital Marketing', 'PT Niagamas Setiausaha', '10 Nov 2025 – 10 Mei 2026', ['magang-niagamas']),
    cert('magang-power', 'Sertifikat Magang Digital Marketing', 'PT Power Elektrika Nusantara', '11 Mei 2026 – 10 Agu 2026', ['magang-power']),
    cert('labyrinth', 'Certificate of Appreciation: Labyrinth of Nightmares Exhibition', 'Politeknik APP Jakarta · APP Fair 2025', '24 – 25 Juni 2025', ['labyrinth']),
    cert('workshop', 'Sertifikat Penghargaan: Workshop From Campus to Corporate', 'Politeknik APP Jakarta', '16 April 2026', ['workshop'])
  ];

  // alias sesuai kontrak brief
  window.FA_WORKS = window.FA.works;
})();