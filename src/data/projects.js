export const projectsCategories = [
    { id : "all", label : "All"},
    { id : "frontend", label : "Frontend"},
    { id : "backend", label : "Backend"},
    { id : "fullstack", label : "Fullstack"},
    { id : "vibecoded", label : "Vibecoded"},
];

export const CategoryStyles = {
     frontend: 'border-sky-500/40 text-sky-500',
     backend: 'border-rose-500/40 text-rose-500',
     fullstack: 'border-emerald-500/40 text-emerald-500',
     vibecoded: 'border-fuchsia-500/40 text-fuchsia-500',
}

export const projects = [
    {
        slug: "laundry-dfour-smart-system",
        title: "",
        category: "",
        featured: true,
        summary: "",
        image: "",
        tags: ["","",""],
          githubUrl: "https://github.com/qifor27/laundry-D-four-system",
    demoUrl: "",
    year: 2025,
    role: "Backend Developer",
    overview:
      "Tulis latar belakang project di sini: untuk siapa, masalah apa yang diselesaikan, dan hasil akhirnya.",
    features: [
      "Manajemen order laundry (masuk, proses, selesai, diambil)",
      "Notifikasi status ke pelanggan",
      "Laporan pendapatan harian & bulanan",
    ],
    challenges: [
      {
        problem: "Contoh: status order sering tidak sinkron antar kasir.",
        solution:
          "Contoh: memakai database transaction dan validasi status di sisi server.",
      },
    ],
    endpoints: [
      { method: "GET", path: "/api/orders", description: "List semua order" },
      { method: "POST", path: "/api/orders", description: "Buat order baru" },
      {
        method: "PATCH",
        path: "/api/orders/{id}/status",
        description: "Update status order",
      },
    ],

    },
     {
    slug: "portfolio-website",
    title: "Roficool Portfolio",
    category: "frontend",
    featured: true,
    summary: "Personal portfolio built with React, Vite, and Tailwind CSS v4.",
    image: "/projects/project1.png",
    tags: ["React", "Vite", "TailwindCSS"],
    githubUrl: "https://github.com/qifor27",
    demoUrl: "",
    year: 2025,
    role: "Frontend Developer",
    overview: "Ganti dengan cerita project frontend kamu.",
    features: [
      "Dark / light mode",
      "Animasi bintang & meteor di background",
      "Halaman projects & achievements dengan filter",
    ],
    challenges: [
      {
        problem: "Contoh: animasi background berat di HP.",
        solution: "Contoh: jumlah bintang dihitung dari ukuran layar.",
      },
    ],
  },

 {
    slug: "kasir-umkm",
    title: "Kasir UMKM (contoh)",
    category: "vibecoded",
    featured: true,
    summary:
      "Aplikasi kasir sederhana untuk UMKM, dibangun dengan bantuan AI dan divalidasi manual.",
    image: "/projects/project2.png",
    tags: ["Next.js", "Supabase", "Vercel", "Claude"],
    githubUrl: "",
    demoUrl: "",
    year: 2026,
    role: "Product Owner & Developer",
    overview:
      "Ceritakan ide awal, kenapa kamu membangunnya, dan hasilnya (jumlah user, feedback, dll).",
    features: [
      "Input transaksi cepat",
      "Stok otomatis berkurang saat transaksi",
      "Laporan penjualan harian",
    ],

    // ---------- Analisis Bisnis ----------
    business: {
      problem:
        "UMKM masih mencatat penjualan di buku, sehingga stok dan omzet sulit dipantau.",
      targetUsers: "Warung & toko kelontong dengan 1–3 kasir.",
      valueProposition:
        "Kasir yang bisa dipakai di HP tanpa install, gratis untuk 1 toko.",
      revenueModel:
        "Freemium: gratis 1 toko, Rp 29.000/bulan untuk multi-toko & export laporan.",
      competitors: [
        {
          name: "Kompetitor A",
          strength: "Fitur lengkap",
          weakness: "Mahal untuk warung kecil",
        },
        {
          name: "Kompetitor B",
          strength: "Gratis",
          weakness: "Tidak ada laporan stok",
        },
      ],
      metrics: [
        { label: "Target user 3 bulan", value: "50 toko" },
        { label: "Konversi ke berbayar", value: "5%" },
        { label: "Waktu input 1 transaksi", value: "< 10 detik" },
      ],
    },

    // ---------- Infrastruktur ----------
    infrastructure: {
      // Alur request dari user sampai database, dibaca dari kiri ke kanan
      architecture: [
        "User (Browser / HP)",
        "Vercel (Next.js)",
        "Supabase Auth",
        "Supabase Postgres",
      ],
      stack: [
        {
          layer: "Frontend",
          tech: "Next.js + Tailwind",
          reason: "SSR cepat, deploy gratis di Vercel",
        },
        {
          layer: "Database",
          tech: "Supabase Postgres",
          reason: "Relasional (stok ↔ transaksi), ada Row Level Security",
        },
        {
          layer: "Auth",
          tech: "Supabase Auth",
          reason: "Login email tanpa membangun sistem auth sendiri",
        },
      ],
      costs: [
        { item: "Vercel Hobby", monthly: 0 },
        { item: "Supabase Free Tier", monthly: 0 },
        { item: "Domain .my.id (per bulan)", monthly: 1500 },
      ],
      scaling:
        "Free tier cukup untuk ±500 user aktif. Jika lebih, upgrade Supabase Pro dan tambah index di tabel transaksi.",
      security: [
        "Row Level Security: setiap toko hanya bisa membaca datanya sendiri",
        "API key rahasia hanya di environment variable server",
        "Validasi input di server, bukan hanya di form",
      ],
    },

    // ---------- Cara kerja dengan AI ----------
    aiWorkflow: {
      tools: ["Claude Code", "v0", "ChatGPT"],
      steps: [
        "Menulis PRD singkat (masalah, user, fitur MVP) sebelum prompt pertama",
        "Generate kerangka UI & skema database dengan AI",
        "Review manual setiap query database dan aturan RLS",
        "Uji manual di HP dengan data transaksi asli",
      ],
      manualReview:
        "Bagian yang saya tulis/periksa sendiri: aturan keamanan database, perhitungan stok, dan alur pembayaran.",
    },
  },
];
    
export const getProjectBySlug = (slug) => {
    projects.find((project) => project.slug === slug);
}
  