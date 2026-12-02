import { Project, Experience } from "@/types/portfolio";

export const featuredProjects: Project[] = [
  {
    id: "1",
    title: "Visit Suluttenggo Tourism Web Platform",
    slug: "visit-suluttenggo",
    role: "Back-End & Full-Stack Web Developer Intern",
    timeline: "2025 • PT Media Makasiow",
    description:
      "Mengembangkan portal informasi pariwisata regional berbasis arsitektur decoupled menggunakan Vanilla JavaScript (Fetch API) di sisi klien, serta RESTful API Express.js di atas Firebase Cloud Functions dan Cloud Firestore.",
    techStack: [
      "JavaScript",
      "Express.js",
      "Firebase Cloud Functions",
      "Cloud Firestore",
    ],
    githubUrl: "https://github.com/TmpstLord/visit-suluttenggo-web",
    featured: true,
    // Aktifkan (hapus //) setelah upload file ke public/projects/
    coverImage: "/projects/sulut.png",
    // gallery: [
    //   {
    //     src: "/projects/visit-suluttenggo-cover.jpg",
    //     caption: "Halaman utama portal Visit Suluttenggo yang memuat berita dan katalog destinasi secara dinamis via REST API.",
    //   },
    //   {
    //     src: "/projects/visit-suluttenggo-admin.jpg",
    //     caption: "Dashboard CMS Admin untuk pengelolaan operasi CRUD koleksi wisata, hotel, restoran, agen, dan berita di Cloud Firestore.",
    //   },
    // ],
    problem:
      "Portal informasi pariwisata regional membutuhkan penyajian katalog destinasi, akomodasi, kuliner, dan berita yang cepat dimuat serta mudah diperbarui melalui panel admin tanpa mengubah kode tampilan secara manual.",
    solution:
      "Membangun layanan RESTful API terstruktur menggunakan Express.js yang dijalankan di atas Firebase Cloud Functions dan terhubung ke Cloud Firestore, serta mengintegrasikannya dengan antarmuka web dan dashboard CMS berbasis Fetch API asinkron.",
    architectureHighlights: [
      "Perancangan dan implementasi endpoint RESTful API (GET, POST, PUT, DELETE) menggunakan Express.js pada Firebase Cloud Functions untuk mengelola 5 koleksi utama: wisata, hotel, resto, agent, dan berita.",
      "Integrasi asinkron pada antarmuka publik dan panel admin (CMS) menggunakan JavaScript Fetch API untuk konsumsi data dinamis, pencarian berbasis slug, serta agregasi statistik dashboard secara real-time.",
      "Penerapan konfigurasi CORS, pemisahan modul frontend statis (Firebase Hosting) dengan layanan backend serverless, serta pengujian lokal menggunakan Firebase Emulator Suite.",
    ],
    metrics: [
      {
        label: "Backend API",
        value: "Express.js",
        note: "Serverless REST API on Cloud Functions",
      },
      {
        label: "Database",
        value: "Firestore",
        note: "5 Structured NoSQL Collections",
      },
      {
        label: "Client Fetch",
        value: "Vanilla JS",
        note: "Async REST Integration & Admin CMS",
      },
    ],
  },
  {
    id: "2",
    title: "RUSDI - Digital Waste Bank Platform",
    slug: "rusdi-waste-bank",
    role: "Mobile App & Data Flow Developer",
    timeline: "2024 • Abdidaya PPK Ormawa National Finalist",
    description:
      "Aplikasi mobile Android (Rumah Sampah Digital) berbasis Kodular dan Spreadsheet yang dikembangkan sebagai salah satu luaran program bank sampah dan perencanaan desa bersih Tim HIMSIFOR di Desa Kolongan, Kec. Kombi (Finalis Nasional Abdidaya PPK Ormawa 2024).",
    techStack: ["Kodular", "Spreadsheet / Excel", "Block Logic", "Data Flow"],
    githubUrl: "https://github.com/TmpstLord/rusdi-waste-bank",
    featured: true,
    // Aktifkan (hapus //) setelah upload file ke public/projects/
    coverImage: "/projects/Kodular.png",
    gallery: [
      {
        src: "/projects/Kodular2.png",
        caption:
          "Arsitektur Kodular Blocks pada Menu Admin untuk sinkronisasi API Google Sheets, validasi sesi, dan navigasi transaksi.",
      },
      //   {
      //     src: "/projects/rusdi-ledger.jpg",
      //     caption: "Struktur tabel Spreadsheet terpusat untuk log transaksi penimbangan dan rekap volume sampah.",
      //   },
    ],
    problem:
      "Pencatatan setoran sampah, konversi berat ke saldo nasabah, dan rekapitulasi operasional bank sampah masih berjalan manual di buku catatan sehingga rawan selisih data dan lambat direkap saat pelaporan.",
    solution:
      "Merancang aplikasi mobile Android menggunakan Kodular yang terhubung langsung ke Spreadsheet sebagai basis data terpusat, mengotomatiskan kalkulasi nilai tukar sampah dan rekap saldo tanpa biaya infrastruktur server berat.",
    architectureHighlights: [
      "Perancangan logika blok aplikasi Android di Kodular untuk input penimbangan sampah, kalkulasi harga per kategori secara otomatis, dan pengecekan saldo nasabah.",
      "Strukturisasi skema tabel Spreadsheet (Master Nasabah, Daftar Harga Sampah, dan Log Transaksi) agar mudah diaudit oleh pengurus bank sampah di lapangan.",
      "Alur sinkronisasi baca/tulis data antara aplikasi Kodular dan Spreadsheet untuk rekapitulasi volume sampah terkelola secara langsung.",
    ],
    metrics: [
      {
        label: "Pencapaian",
        value: "National Finalist",
        note: "Abdidaya PPK Ormawa 2024",
      },
      {
        label: "Client App",
        value: "Kodular",
        note: "Android Mobile Interface",
      },
      {
        label: "Database",
        value: "Spreadsheet",
        note: "Zero-Cost Cloud Ledger",
      },
    ],
  },
  {
    id: "3",
    title: "Ocean Hero Performance Benchmark",
    slug: "ocean-hero-benchmark",
    role: "Game Systems & Performance Engineer",
    timeline: "2026 • Undergraduate Thesis Research",
    description:
      "Studi kasus empiris membandingkan performa arsitektur Unity DOTS/ECS melawan MonoBehaviour OOP dalam skenario game 2D, difokuskan pada optimalisasi frame rate dan memori.",
    techStack: ["Unity DOTS", "C#", "ECS Architecture", "Profiling"],
    githubUrl: "https://github.com/TmpstLord/ocean-hero-dots-benchmark",
    featured: true,
    coverImage: "/projects/ocean-hero.jpg",
    gallery: [
      {
        src: "/projects/ocean-hero.jpg",
        caption:
          "Arsitektur scene GameMenu Ocean Hero pada Unity 6 dengan implementasi SystemBase ECS (GameLogicSystem.cs).",
      },
      {
        src: "/projects/profiler-ecs.jpg",
        caption:
          "Pengujian Stress Test dengan Entities 1.4.4 & Burst Compiler (1.500–3.000 entitas aktif) dipantau langsung via Unity Profiler.",
      },
    ],
    problem:
      "Pada skenario game 2D mobile dengan ratusan hingga ribuan entitas aktif secara bersamaan, pendekatan tradisional MonoBehaviour OOP memicu overhead garbage collection dan penurunan frame rate (FPS drop).",
    solution:
      "Mengimplementasikan ulang sistem inti menggunakan Data-Oriented Technology Stack (Unity DOTS/ECS) dengan tata letak memori kontigu (Archetypes/Chunks) dan melakukan pengujian langsung di perangkat mobile.",
    architectureHighlights: [
      "Transformasi struktur data dari referensi objek OOP menjadi komponen ECS berbasis struct.",
      "Eksekusi logika simulasi entitas secara paralel untuk memaksimalkan pemanfaatan CPU multi-core.",
      "Pengujian profiling langsung di perangkat target (Samsung Galaxy A15) menggunakan Unity Profiler.",
    ],
    metrics: [
      {
        label: "Arsitektur Uji",
        value: "DOTS vs OOP",
        note: "Head-to-Head Benchmark",
      },
      {
        label: "Target Device",
        value: "Mobile Android",
        note: "Real-device USB Profiling",
      },
      {
        label: "Metrik Utama",
        value: "FPS & Memory",
        note: "Frame Time & GC Allocation",
      },
    ],
  },
  {
    id: "4",
    title: "2D Educational Game Systems & Backend (Godot)",
    slug: "godot-game-systems",
    role: "Game Gameplay & Backend Engineer",
    timeline: "2026 • Godot Engine Project",
    description:
      "Perancangan arsitektur backend, mekanik minigame interaktif, serta manajemen state misi multi-region (Solara & Riverfall) menggunakan Godot Engine.",
    techStack: ["Godot Engine", "GDScript", "State Management", "Backend API"],
    githubUrl: "https://github.com/TmpstLord/eco-heroes-godot",
    featured: true,
    // Aktifkan (hapus //) setelah upload file ke public/projects/
    coverImage: "/projects/eco-heroes-cover.png",
    // gallery: [
    //   {
    //     src: "/projects/eco-heroes-solara.jpg",
    //     caption: "Mekanik misi region Solara dengan manajemen countdown timer HUD dan reset mesin interaktif.",
    //   },
    //   {
    //     src: "/projects/eco-heroes-riverfall.jpg",
    //     caption: "Sinkronisasi Global State Manager dan percabangan dialog NPC dinamis di region Riverfall.",
    //   },
    // ],
    problem:
      "Transisi antar-scene misi, sinkronisasi timer HUD saat misi gagal atau selesai, serta pemicu dialog NPC lintas wilayah sering mengalami desinkronisasi state yang merusak alur permainan.",
    solution:
      "Membangun arsitektur Global State Manager terpusat di GDScript untuk melacak progres tiap region secara konsisten, dilengkapi manajemen siklus hidup timer, reset objek interaktif, dan integrasi backend.",
    architectureHighlights: [
      "Sentralisasi flag progres permainan menggunakan Global Autoload Singleton agar status misi tetap sinkron saat berpindah scene.",
      "Pengelolaan siklus hidup Mission Manager, sinkronisasi countdown timer HUD, serta reset state mesin/objek saat misi diulang.",
      "Perancangan logika percabangan dialog NPC dinamis berdasarkan status penyelesaian misi di tiap wilayah.",
    ],
    metrics: [
      { label: "Engine", value: "Godot Engine", note: "2D Modular GDScript" },
      {
        label: "Arsitektur",
        value: "State-Driven",
        note: "Global Singleton & Signals",
      },
      {
        label: "Cakupan",
        value: "Systems & API",
        note: "Minigames & Backend Sync",
      },
    ],
  },
  {
    id: "5",
    title: "Sistem Dashboard Akreditasi Program Studi",
    slug: "accreditation-dashboard",
    role: "Full-Stack Web Developer",
    timeline: "2026 • Sistem Informasi UNSRAT",
    description:
      "Platform manajemen dokumen dan pemantauan kelengkapan data akreditasi (LKPS & LED) Program Studi Sistem Informasi UNSRAT dengan pelacakan progres otomatis dan mode tinjauan asesor.",
    techStack: ["Laravel", "MySQL", "JavaScript", "Tailwind CSS"],
    githubUrl: "https://github.com/TmpstLord/akreditasi-si-dashboard",
    featured: true,
    // Aktifkan (hapus //) setelah upload file ke public/projects/
    coverImage: "/projects/akreditasi-cover.png",
    // gallery: [
    //   {
    //     src: "/projects/akreditasi-progress.jpg",
    //     caption: "Dashboard pemantauan kelengkapan instrumen LKPS & LED dengan progress bar otomatis per kriteria.",
    //   },
    //   {
    //     src: "/projects/akreditasi-pdf-viewer.jpg",
    //     caption: "Dynamic table builder dan integrated PDF viewer untuk verifikasi bukti fisik pada mode asesor.",
    //   },
    // ],
    problem:
      "Pengelolaan ratusan tabel instrumen LKPS, dokumen pendukung LED, dan pengecekan kelengkapan bukti fisik per kriteria akreditasi membutuhkan sistem terpusat agar tim penyusun dan asesor dapat menelusuri dokumen secara cepat dan terukur.",
    solution:
      "Membangun dashboard web terintegrasi dengan pembangun tabel/kolom dinamis, kalkulasi persentase kelengkapan kriteria secara otomatis berbasis database, pencarian global lintas instrumen, serta pratinjau dokumen PDF langsung di dalam aplikasi.",
    architectureHighlights: [
      "Logika agregasi database untuk menghitung rasio kelengkapan data dan dokumen per kriteria akreditasi secara otomatis dengan indikator status berwarna.",
      "Dynamic column builder dan drag-and-drop row sorting untuk menyesuaikan struktur tabel instrumen LKPS yang bervariasi tanpa mengubah skema inti.",
      "Pencarian global lintas tabel, integrated PDF viewer untuk verifikasi bukti fisik, serta pemisahan hak akses antara tim penyusun dan mode tinjauan asesor.",
    ],
    metrics: [
      {
        label: "Domain Sistem",
        value: "LKPS & LED",
        note: "Manajemen Instrumen Akreditasi",
      },
      {
        label: "Otomasi",
        value: "Auto-Progress",
        note: "Kalkulasi Kelengkapan Kriteria",
      },
      {
        label: "Fitur Utama",
        value: "Dynamic Table",
        note: "PDF Viewer & Assessor Mode",
      },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    period: "2025",
    role: "Web Developer Intern (PKL)",
    organization: "PT Media Makasiow",
    type: "Internship",
    description:
      "Mengembangkan fitur web dinamis menggunakan JavaScript, EJS templating, dan integrasi database Firebase untuk portal informasi pariwisata regional Visit Suluttenggo.",
    highlights: [
      "JavaScript & EJS Templating",
      "Firebase Database Integration",
      "Web Content Management",
    ],
    proofUrl: "/credentials/pkl-media-makasiow.pdf",
    proofLabel: "Lihat surat keterangan PKL",
  },
  {
    id: "exp-2",
    period: "2024",
    role: "National Finalist — Tim HIMSIFOR",
    organization: "Abdidaya PPK Ormawa 2024",
    type: "Competition",
    description:
      "Berkontribusi dalam program pemberdayaan masyarakat dan perencanaan desa bersih berbasis bank sampah di Desa Kolongan, Kec. Kombi, Sulawesi Utara, dengan mengembangkan aplikasi RUSDI (Rumah Sampah Digital) berbasis Kodular & Spreadsheet sebagai salah satu luaran sistem pencatatan.",
    highlights: [
      "Community Empowerment (Desa Kolongan)",
      "Kodular & Spreadsheet Digital Ledger",
    ],
    proofUrl: "/credentials/finalis-abdidaya-himsifor.pdf",
    proofLabel: "Lihat sertifikat nasional",
  },
  {
    id: "exp-3",
    period: "2024",
    role: "1st Place — Divisi ITDP (Tim RAMBUTAN)",
    organization: "LIDM-PT 2024 (Tingkat Universitas Sam Ratulangi)",
    type: "Competition",
    description:
      "Meraih Juara 1 tingkat universitas melalui pengembangan aplikasi inovasi teknologi pendidikan SiPanca berdasarkan SK Rektor UNSRAT No. 870/UN12/KM/2024.",
    highlights: ["Educational App Development", "Digital Learning Innovation"],
    proofUrl: "/credentials/sk-rektor-lidm-2024.pdf",
    proofLabel: "Lihat SK Rektor pemenang",
  },
  {
    id: "exp-4",
    period: "2024",
    role: "University Delegate — Divisi Pengembangan Perangkat Lunak",
    organization: "GEMASTIK XVII 2024 (Universitas Sam Ratulangi)",
    type: "Competition",
    description:
      "Terpilih sebagai delegasi resmi Universitas Sam Ratulangi bersama Tim TINUTUAN pada Divisi Pengembangan Perangkat Lunak melalui pengembangan proyek SIP5.",
    highlights: ["Software Engineering", "System Architecture"],
    proofUrl: "/credentials/surat-delegasi-gemastik-2024.pdf",
    proofLabel: "Lihat surat tugas delegasi",
  },
  {
    id: "exp-5",
    period: "Certified",
    role: "Junior Web Developer (JWD)",
    organization: "Sertifikasi Kompetensi Nasional (BNSP)",
    type: "Certification",
    description:
      "Tersertifikasi secara nasional dalam standar pengembangan web, struktur data, dan implementasi antarmuka aplikasi.",
    highlights: ["Web Standards", "Clean Code Implementation"],
    proofUrl: "/credentials/sertifikat-bnsp-jwd.pdf",
    proofLabel: "Lihat sertifikat BNSP",
  },
];
