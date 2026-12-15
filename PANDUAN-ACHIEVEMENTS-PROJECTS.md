# 🏆 Panduan Menambah Halaman Achievements & Projects

Panduan ini menambah 2 halaman baru ke portfolio, mengikuti gaya proyek yang sudah ada (React 18 + Vite + Tailwind v4 + React Router v7 + lucide-react):

| Route | Isi |
|---|---|
| `/projects` | Daftar project + filter **Frontend / Backend / Vibecoded** |
| `/projects/:slug` | Detail project. Khusus **Vibecoded**: ada bagian *Business Analysis*, *Infrastructure*, dan *AI Workflow* |
| `/achievements` | Daftar sertifikat + search + filter type/category + **modal detail** (seperti di satriabahari.my.id) |

Semua konten disimpan di file **data** (`src/data/*.js`), jadi nanti menambah project/sertifikat cukup edit data saja, tidak perlu menyentuh komponen.

---

## 📂 Struktur File yang Akan Dibuat / Diubah

```text
src/
├── data/
│   ├── projects.js              🆕 data semua project
│   └── achievements.js          🆕 data semua sertifikat
├── components/
│   ├── PageLayout.jsx           🆕 layout bersama (Navbar, background, footer)
│   ├── ProjectCard.jsx          🆕 kartu project (dipakai Home & /projects)
│   ├── DetailSection.jsx        🆕 judul section di halaman detail
│   ├── VibecodedAnalysis.jsx    🆕 analisis bisnis + infrastruktur
│   ├── AchievementModal.jsx     🆕 popup detail sertifikat
│   ├── Navbar.jsx               ✏️ link ke halaman baru
│   ├── ProjectsSection.jsx      ✏️ ambil data dari src/data/projects.js
│   └── Footer.jsx               ✏️ tombol "ke atas" bisa dipakai di semua halaman
├── pages/
│   ├── Projects.jsx             🆕
│   ├── ProjectDetail.jsx        🆕
│   └── Achievements.jsx         🆕
├── lib/utils.js                 ✏️ tambah formatMonth & formatIDR
├── index.css                    ✏️ tambah warna muted/secondary
└── App.jsx                      ✏️ tambah route
public/
├── projects/                    (sudah ada) gambar project
└── achievements/                🆕 gambar sertifikat
```

Urutan pengerjaan yang disarankan: **Langkah 1 → 12** sesuai urutan di bawah. Setelah tiap langkah, simpan file dan cek `npm run dev` tidak error.

---

## Langkah 1 — Perbaiki token warna di `src/index.css`

Komponen yang sudah ada memakai class `text-muted-foreground`, `bg-secondary`, dan `text-secondary-foreground`, tapi warnanya **belum didefinisikan** di `@theme`, sehingga class tersebut tidak berefek. Halaman baru juga memakai class ini, jadi tambahkan dulu.

Di dalam blok `@theme { ... }`, tambahkan di bawah `--color-card`:

```css
  --color-card: hsl(var(--card));

  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
```

Di dalam `:root { ... }` (light mode), tambahkan:

```css
    --muted-foreground: 215 16% 47%;
    --secondary: 210 40% 94%;
    --secondary-foreground: 222 47% 11%;
```

Di dalam `.dark { ... }`, tambahkan:

```css
    --muted-foreground: 215 20% 65%;
    --secondary: 217 33% 17%;
    --secondary-foreground: 213 31% 91%;
```

> ⚠️ Setelah ini, teks deskripsi dan tag di halaman Home juga akan ikut berubah warna (menjadi abu-abu sesuai desain aslinya). Itu memang perilaku yang benar.

---

## Langkah 2 — Helper di `src/lib/utils.js`

Tambahkan 2 fungsi di bawah `cn`:

```js
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => {
  return twMerge(clsx(inputs));
};

// "2025-07" -> "July 2025". Pakai new Date(tahun, bulan) agar tidak bergeser zona waktu.
export const formatMonth = (yearMonth) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return new Date(year, month - 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

// 150000 -> "Rp 150.000"
export const formatIDR = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
```

---

## Langkah 3 — Data project: `src/data/projects.js`

Ini "database" project kamu. Ada 3 contoh, satu per kategori. **Ganti isinya dengan project asli kamu.**

Field yang dipakai:

| Field | Wajib? | Keterangan |
|---|---|---|
| `slug` | ✅ | ID unik untuk URL, huruf kecil + tanda `-` (contoh: `laundry-dfour`) |
| `title`, `summary`, `image`, `tags`, `category` | ✅ | `category` harus salah satu: `frontend`, `backend`, `vibecoded` |
| `featured` | ❌ | `true` = tampil di Home + badge "Featured" |
| `year`, `role`, `githubUrl`, `demoUrl` | ❌ | kosongkan / hapus jika tidak ada |
| `overview`, `features`, `challenges` | ❌ | isi halaman detail |
| `endpoints` | ❌ | biasanya untuk backend: daftar API |
| `business`, `infrastructure`, `aiWorkflow` | ❌ | **khusus vibecoded** |

```js
export const projectCategories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "vibecoded", label: "Vibecoded" },
];

// Warna badge per kategori
export const categoryStyles = {
  frontend: "border-sky-500/40 text-sky-500",
  backend: "border-emerald-500/40 text-emerald-500",
  vibecoded: "border-fuchsia-500/40 text-fuchsia-500",
};

export const projects = [
  // ===================== BACKEND =====================
  {
    slug: "laundry-dfour-smart-system",
    title: "Laundry D'four's Smart System",
    category: "backend",
    featured: true,
    summary:
      "A website for Laundry D'four's Smart System using Laravel and Tailwind.",
    image: "/projects/dfour.jpeg",
    tags: ["PHP", "Laravel", "TailwindCSS", "MySQL"],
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

  // ===================== FRONTEND =====================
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

  // ===================== VIBECODED =====================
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

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
```

---

## Langkah 4 — Data sertifikat: `src/data/achievements.js`

Simpan gambar sertifikat di folder `public/achievements/` (buat foldernya). Path di data ditulis **tanpa** `public`, contoh: `/achievements/parto.png`.

`type` dan `category` bebas diisi. Pilihan filter di halaman otomatis dibuat dari data ini.

```js
export const achievements = [
  {
    id: 1,
    title: "Backend Developer Internship - Parto.id",
    issuer: "Affan Technology Indonesia",
    credentialId: "196/EKS/HCLGA/ATI/VIII/2025",
    type: "Profesional",
    category: "Backend",
    issueDate: "2025-07", // format: TAHUN-BULAN
    image: "/achievements/parto.png",
    credentialUrl: "", // link verifikasi, kosongkan jika tidak ada
    description:
      "Magang 2 bulan: perancangan API service absensi dengan Clean Architecture menggunakan Golang Gin.",
  },
  {
    id: 2,
    title: "Belajar Membuat Aplikasi Android dengan Jetpack Compose",
    issuer: "Dicoding Indonesia",
    credentialId: "81P2LGL38ZOY",
    type: "Course",
    category: "Mobile",
    issueDate: "2025-01",
    image: "/achievements/dicoding-compose.png",
    credentialUrl: "https://www.dicoding.com/certificates/81P2LGL38ZOY",
    description: "",
  },
];
```

---

## Langkah 5 — Layout bersama: `src/components/PageLayout.jsx`

Halaman Home sudah memakai `ThemeToggle`, `StarBackground`, `Navbar`, `Footer`. Agar halaman baru tidak menulis ulang semua itu, kita bungkus dalam satu komponen.

`text-left` diperlukan karena `#root` di `index.css` memakai `text-align: center`.

```jsx
import { Navbar } from "./Navbar";
import { ThemeToggle } from "./ThemeToggle";
import { StarBackground } from "./StarBackground";
import { Footer } from "./Footer";

export const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarBackground />
      <Navbar />
      <main className="relative pt-28 pb-16 px-4 text-left">{children}</main>
      <Footer />
    </div>
  );
};
```

---

## Langkah 6 — Kartu project: `src/components/ProjectCard.jsx`

Seluruh kartu adalah link ke halaman detail. Link GitHub/demo dipindah ke halaman detail (link di dalam link tidak valid di HTML).

```jsx
import { Link } from "react-router-dom";
import { ArrowRight, Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import { categoryStyles } from "@/data/projects";

export const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover border border-border flex flex-col text-left"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {project.featured && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md bg-primary text-primary-foreground">
            <Pin size={12} /> Featured
          </span>
        )}

        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
          View Project <ArrowRight size={16} />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <span
          className={cn(
            "w-fit px-2 py-0.5 mb-3 text-xs font-medium capitalize border rounded-full",
            categoryStyles[project.category]
          )}
        >
          {project.category}
        </span>

        <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};
```

---

## Langkah 7 — Halaman list: `src/pages/Projects.jsx`

Filter disimpan di URL (`/projects?category=vibecoded`), jadi saat user menekan tombol *Back* dari halaman detail, filter yang dipilih tidak hilang dan link-nya bisa dibagikan.

```jsx
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { PageLayout } from "@/components/PageLayout";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, projectCategories } from "@/data/projects";

export const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get("category") ?? "all";

  const filtered =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  const countOf = (id) =>
    id === "all"
      ? projects.length
      : projects.filter((project) => project.category === id).length;

  return (
    <PageLayout>
      <div className="container max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          My <span className="text-primary">Projects</span>
        </h1>
        <p className="text-muted-foreground mb-8">
          A showcase of frontend, backend, and AI-assisted (vibecoded) projects
          I've built.
        </p>

        <div className="border-t border-dashed border-border mb-8" />

        <div className="flex flex-wrap gap-2 mb-10">
          {projectCategories.map((category) => (
            <button
              key={category.id}
              aria-pressed={active === category.id}
              onClick={() =>
                setSearchParams(
                  category.id === "all" ? {} : { category: category.id }
                )
              }
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium border transition-colors duration-300",
                active === category.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground/80 border-border hover:text-primary"
              )}
            >
              {category.label}{" "}
              <span className="opacity-60">({countOf(category.id)})</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-center py-16">
            No projects in this category yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
};
```

---

## Langkah 8 — Judul section: `src/components/DetailSection.jsx`

Dipakai berulang di halaman detail dan analisis vibecoded.

```jsx
export const DetailSection = ({ title, children }) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {children}
    </section>
  );
};
```

---

## Langkah 9 — Analisis vibecoded: `src/components/VibecodedAnalysis.jsx`

Bagian inilah yang membedakan project vibecoded: menunjukkan bahwa kamu **memahami bisnis dan infrastruktur**, bukan hanya menyuruh AI menulis kode. Setiap blok hanya tampil jika datanya diisi.

```jsx
import { ChevronDown, ChevronRight, ShieldCheck } from "lucide-react";
import { formatIDR } from "@/lib/utils";
import { DetailSection } from "./DetailSection";

const InfoCard = ({ label, children }) => (
  <div className="bg-card border border-border rounded-lg p-5">
    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
      {label}
    </p>
    <p className="text-sm leading-relaxed">{children}</p>
  </div>
);

export const VibecodedAnalysis = ({ project }) => {
  const { business, infrastructure, aiWorkflow } = project;
  const totalCost = infrastructure?.costs?.reduce(
    (sum, cost) => sum + cost.monthly,
    0
  );

  return (
    <>
      {/* ================= BUSINESS ANALYSIS ================= */}
      {business && (
        <DetailSection title="📊 Business Analysis">
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <InfoCard label="Problem">{business.problem}</InfoCard>
            <InfoCard label="Target Users">{business.targetUsers}</InfoCard>
            <InfoCard label="Value Proposition">
              {business.valueProposition}
            </InfoCard>
            <InfoCard label="Revenue Model">{business.revenueModel}</InfoCard>
          </div>

          {business.competitors?.length > 0 && (
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-border rounded-lg">
                <thead className="bg-card">
                  <tr>
                    <th className="p-3 text-left">Competitor</th>
                    <th className="p-3 text-left">Strength</th>
                    <th className="p-3 text-left">Weakness</th>
                  </tr>
                </thead>
                <tbody>
                  {business.competitors.map((competitor) => (
                    <tr key={competitor.name} className="border-t border-border">
                      <td className="p-3 font-medium">{competitor.name}</td>
                      <td className="p-3 text-muted-foreground">
                        {competitor.strength}
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {competitor.weakness}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {business.metrics?.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {business.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="gradient-border p-5 text-center"
                >
                  <p className="text-2xl font-bold text-primary">
                    {metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </DetailSection>
      )}

      {/* ================= INFRASTRUCTURE ================= */}
      {infrastructure && (
        <DetailSection title="🏗️ Infrastructure">
          {infrastructure.architecture?.length > 0 && (
            <div className="flex flex-col md:flex-row md:flex-wrap items-center gap-2 mb-8">
              {infrastructure.architecture.map((node, index) => (
                <div
                  key={node}
                  className="flex flex-col md:flex-row items-center gap-2"
                >
                  <span className="px-4 py-2 rounded-lg bg-card border border-primary/40 text-sm font-medium">
                    {node}
                  </span>
                  {index < infrastructure.architecture.length - 1 && (
                    <>
                      <ChevronRight
                        size={18}
                        className="hidden md:block text-primary"
                      />
                      <ChevronDown size={18} className="md:hidden text-primary" />
                    </>
                  )}
                </div>
              ))}
            </div>
          )}

          {infrastructure.stack?.length > 0 && (
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-border rounded-lg">
                <thead className="bg-card">
                  <tr>
                    <th className="p-3 text-left">Layer</th>
                    <th className="p-3 text-left">Technology</th>
                    <th className="p-3 text-left">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {infrastructure.stack.map((item) => (
                    <tr key={item.layer} className="border-t border-border">
                      <td className="p-3 font-medium">{item.layer}</td>
                      <td className="p-3">{item.tech}</td>
                      <td className="p-3 text-muted-foreground">
                        {item.reason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {infrastructure.costs?.length > 0 && (
              <div className="bg-card border border-border rounded-lg p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Monthly Cost Estimate
                </p>
                <ul className="space-y-2 text-sm">
                  {infrastructure.costs.map((cost) => (
                    <li key={cost.item} className="flex justify-between gap-4">
                      <span>{cost.item}</span>
                      <span>{formatIDR(cost.monthly)}</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-4 border-t border-border pt-2 font-bold">
                    <span>Total</span>
                    <span className="text-primary">{formatIDR(totalCost)}</span>
                  </li>
                </ul>
              </div>
            )}

            {infrastructure.scaling && (
              <InfoCard label="Scaling Plan">{infrastructure.scaling}</InfoCard>
            )}
          </div>

          {infrastructure.security?.length > 0 && (
            <ul className="mt-6 space-y-2">
              {infrastructure.security.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <ShieldCheck
                    size={18}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </DetailSection>
      )}

      {/* ================= AI WORKFLOW ================= */}
      {aiWorkflow && (
        <DetailSection title="🤖 How I Built It with AI">
          <div className="flex flex-wrap gap-2 mb-6">
            {aiWorkflow.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
              >
                {tool}
              </span>
            ))}
          </div>

          <ol className="space-y-3 mb-6">
            {aiWorkflow.steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm">
                <span className="flex items-center justify-center w-6 h-6 shrink-0 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          {aiWorkflow.manualReview && (
            <InfoCard label="Manually Reviewed">
              {aiWorkflow.manualReview}
            </InfoCard>
          )}
        </DetailSection>
      )}
    </>
  );
};
```

---

## Langkah 10 — Halaman detail: `src/pages/ProjectDetail.jsx`

Mengambil `slug` dari URL. Jika slug tidak ditemukan, tampilkan halaman NotFound.

```jsx
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, ExternalLink, Github, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProjectBySlug, categoryStyles } from "@/data/projects";
import { PageLayout } from "@/components/PageLayout";
import { DetailSection } from "@/components/DetailSection";
import { VibecodedAnalysis } from "@/components/VibecodedAnalysis";
import { NotFound } from "./NotFound";

const methodStyles = {
  GET: "text-sky-500",
  POST: "text-emerald-500",
  PUT: "text-amber-500",
  PATCH: "text-amber-500",
  DELETE: "text-red-500",
};

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <NotFound />;

  return (
    <PageLayout>
      <article className="container max-w-4xl">
        <Link
          to={`/projects?category=${project.category}`}
          className="inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        {/* ---------- Header ---------- */}
        <span
          className={cn(
            "inline-block px-2 py-0.5 mb-3 text-xs font-medium capitalize border rounded-full",
            categoryStyles[project.category]
          )}
        >
          {project.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{project.title}</h1>
        <p className="text-muted-foreground mb-6">{project.summary}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm mb-8">
          {project.year && (
            <span className="flex items-center gap-2 text-muted-foreground">
              <Calendar size={16} /> {project.year}
            </span>
          )}
          {project.role && (
            <span className="flex items-center gap-2 text-muted-foreground">
              <User size={16} /> {project.role}
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Github size={16} /> Source Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="cosmic-button flex items-center gap-2 text-sm"
            >
              Live Demo <ExternalLink size={14} />
            </a>
          )}
        </div>

        <img
          src={project.image}
          alt={project.title}
          className="w-full rounded-lg border border-border mb-8"
        />

        <div className="flex flex-wrap gap-2 mb-12">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* ---------- Content ---------- */}
        {project.overview && (
          <DetailSection title="Overview">
            <p className="text-muted-foreground leading-relaxed">
              {project.overview}
            </p>
          </DetailSection>
        )}

        {project.features?.length > 0 && (
          <DetailSection title="Key Features">
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </DetailSection>
        )}

        {project.endpoints?.length > 0 && (
          <DetailSection title="API Endpoints">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-lg">
                <tbody>
                  {project.endpoints.map((endpoint) => (
                    <tr
                      key={endpoint.method + endpoint.path}
                      className="border-b border-border last:border-0"
                    >
                      <td
                        className={cn(
                          "p-3 font-mono font-bold w-20",
                          methodStyles[endpoint.method]
                        )}
                      >
                        {endpoint.method}
                      </td>
                      <td className="p-3 font-mono">{endpoint.path}</td>
                      <td className="p-3 text-muted-foreground">
                        {endpoint.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DetailSection>
        )}

        {project.category === "vibecoded" && (
          <VibecodedAnalysis project={project} />
        )}

        {project.challenges?.length > 0 && (
          <DetailSection title="Challenges & Solutions">
            <div className="space-y-4">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge.problem}
                  className="bg-card border border-border rounded-lg p-5"
                >
                  <p className="font-medium mb-2">⚠️ {challenge.problem}</p>
                  <p className="text-sm text-muted-foreground">
                    ✅ {challenge.solution}
                  </p>
                </div>
              ))}
            </div>
          </DetailSection>
        )}
      </article>
    </PageLayout>
  );
};
```

---

## Langkah 11 — Achievements (modal + halaman)

### 11a. `src/components/AchievementModal.jsx`

Popup bisa ditutup dengan tombol ✕, klik area gelap, atau tombol **Esc**. Scroll halaman dikunci selama popup terbuka.

```jsx
import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import { formatMonth } from "@/lib/utils";

export const AchievementModal = ({ achievement, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const fields = [
    { label: "Credential ID", value: achievement.credentialId },
    { label: "Type", value: achievement.type },
    { label: "Category", value: achievement.category },
    { label: "Issue Date", value: formatMonth(achievement.issueDate) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-card rounded-xl overflow-hidden w-full max-w-5xl max-h-[90vh] overflow-y-auto grid md:grid-cols-[2fr_1fr] text-left"
      >
        <img
          src={achievement.image}
          alt={achievement.title}
          className="w-full h-full object-contain bg-white"
        />

        <div className="relative p-6">
          <button
            autoFocus
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 p-2 rounded-full bg-background/60 hover:text-primary transition-colors"
          >
            <X size={18} />
          </button>

          <h2 id="achievement-title" className="text-xl font-bold pr-10 mb-1">
            {achievement.title}
          </h2>
          <p className="text-muted-foreground mb-6">{achievement.issuer}</p>

          <dl className="space-y-4">
            {fields
              .filter((field) => field.value)
              .map((field) => (
                <div key={field.label}>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    {field.label}
                  </dt>
                  <dd className="text-sm break-words">{field.value}</dd>
                </div>
              ))}
          </dl>

          {achievement.description && (
            <p className="text-sm text-muted-foreground mt-6 leading-relaxed">
              {achievement.description}
            </p>
          )}

          {achievement.credentialUrl && (
            <a
              href={achievement.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="cosmic-button inline-flex items-center gap-2 mt-6 text-sm"
            >
              Show Credential <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
```

### 11b. `src/pages/Achievements.jsx`

```jsx
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { formatMonth } from "@/lib/utils";
import { achievements } from "@/data/achievements";
import { PageLayout } from "@/components/PageLayout";
import { AchievementModal } from "@/components/AchievementModal";

// Pilihan filter dibuat otomatis dari data
const types = [...new Set(achievements.map((a) => a.type))];
const categories = [...new Set(achievements.map((a) => a.category))];
// Terbaru di atas
const sorted = [...achievements].sort((a, b) =>
  b.issueDate.localeCompare(a.issueDate)
);

const selectClass =
  "w-full px-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-hidden focus:ring-2 focus:ring-primary";

export const Achievements = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState(null);

  const q = query.trim().toLowerCase();
  const filtered = sorted.filter(
    (a) =>
      (!type || a.type === type) &&
      (!category || a.category === category) &&
      (!q ||
        a.title.toLowerCase().includes(q) ||
        a.issuer.toLowerCase().includes(q))
  );

  return (
    <PageLayout>
      <div className="container max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          My <span className="text-primary">Achievements</span>
        </h1>
        <p className="text-muted-foreground mb-8">
          Certificates, courses, internships, and competitions I've completed.
        </p>

        <div className="border-t border-dashed border-border mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4 mb-4">
          <label className="relative">
            <span className="sr-only">Search achievements</span>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              className={`${selectClass} pl-9`}
            />
          </label>

          <select
            aria-label="Filter by type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={selectClass}
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={selectClass}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Total: {filtered.length}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((achievement) => (
            <button
              key={achievement.id}
              onClick={() => setSelected(achievement)}
              className="group bg-card rounded-lg overflow-hidden border border-border shadow-xs card-hover text-left flex flex-col"
            >
              <div className="relative h-44 overflow-hidden bg-white">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
                  View detail <ArrowRight size={16} />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                {achievement.credentialId && (
                  <p className="text-xs text-muted-foreground mb-2 truncate">
                    {achievement.credentialId}
                  </p>
                )}
                <h3 className="font-semibold mb-1 line-clamp-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {achievement.issuer}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {[achievement.type, achievement.category].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-auto pt-4 border-t border-border text-xs uppercase tracking-wider text-muted-foreground">
                  Issued on {formatMonth(achievement.issueDate)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-muted-foreground text-center py-16">
            No achievements found.
          </p>
        )}
      </div>

      {selected && (
        <AchievementModal
          achievement={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </PageLayout>
  );
};
```

---

## Langkah 12 — Sambungkan semuanya

### 12a. `src/App.jsx` — tambah route + scroll otomatis

`ScrollToTop` membuat halaman baru selalu mulai dari atas, dan link seperti `/#about` tetap scroll ke section yang benar di Home.

```jsx
import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Achievements } from "./pages/Achievements";
import { Toaster } from "@/components/ui/toaster";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
```

### 12b. `src/components/Navbar.jsx`

Link `#about` hanya bekerja di Home. Ubah menjadi `/#about` dan pakai `<Link>` dari React Router agar bisa dipakai dari halaman mana pun.

Ubah bagian atas file:

```jsx
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/#hero" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/projects" },
  { name: "Achievements", href: "/achievements" },
  { name: "Contact", href: "/#contact" },
];
```

Lalu di dalam komponen ada **4 perubahan**:

1. **Bug fix** di `handleScroll`: `window.screenY` adalah posisi jendela browser di monitor, bukan posisi scroll. Ganti menjadi `window.scrollY`:
   ```jsx
   setIsScrolled(window.scrollY > 10);
   ```
2. Logo: ganti `<a ... href="#hero">` menjadi `<Link ... to="/">` (dan `</a>` penutupnya menjadi `</Link>`).
3. Desktop nav: ganti `<a key={key} href={item.href} ...>` menjadi `<Link key={key} to={item.href} ...>` dan `</a>` menjadi `</Link>`.
4. Mobile nav: sama seperti nomor 3 (atribut `onClick={() => setIsMenuOpen(false)}` tetap dipertahankan).

### 12c. `src/components/ProjectsSection.jsx` (Home)

Sekarang mengambil data dari `src/data/projects.js` (hanya yang `featured`), memakai `ProjectCard`, dan punya tombol ke halaman `/projects`. Ganti seluruh isi file:

```jsx
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-12">
          <Link
            to="/projects"
            className="cosmic-button w-fit flex items-center gap-2"
          >
            View All Projects <ArrowRight size={16} />
          </Link>
          <a
            className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 w-fit flex items-center gap-2"
            target="_blank"
            rel="noreferrer"
            href="https://github.com/qifor27"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
```

### 12d. `src/components/Footer.jsx`

`href="#hero"` tidak ada di halaman selain Home. Ganti tag `<a>` tombol panah menjadi `<button>`:

```jsx
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
      >
        <ArrowUp size={20} />
      </button>
```

---

## 🚀 Catatan Deploy (penting)

Karena memakai `BrowserRouter`, saat user **refresh** di `/projects/kasir-umkm`, server harus tetap mengirim `index.html`. Jika tidak, muncul error 404.

- **Vercel**: buat file `vercel.json` di root project:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **Netlify**: buat file `public/_redirects` berisi:
  ```text
  /*  /index.html  200
  ```

---

## ✅ Checklist Pengujian Manual

Jalankan `npm run dev`, lalu cek:

- [ ] `/projects` tampil, filter Frontend / Backend / Vibecoded bekerja, angka di tombol sesuai
- [ ] Pilih filter, buka detail, tekan **Back to Projects**: filter masih terpilih
- [ ] Detail project **backend** menampilkan tabel API Endpoints
- [ ] Detail project **vibecoded** menampilkan Business Analysis, Infrastructure (diagram, tabel, biaya + total), dan AI Workflow
- [ ] Buka `/projects/asal-asalan`: muncul halaman NotFound
- [ ] `/achievements`: search, filter type, filter category, dan angka Total bekerja
- [ ] Klik sertifikat: modal muncul; tertutup lewat ✕, klik area gelap, dan tombol Esc
- [ ] Dari `/achievements`, klik **About** di navbar: pindah ke Home dan scroll ke section About
- [ ] Navbar berubah latar saat di-scroll (bug `screenY` sudah diperbaiki)
- [ ] Cek di dark mode & light mode, dan di lebar layar HP (DevTools → toggle device)
- [ ] `npm run build` tidak error

---

## ➕ Cara Menambah Konten Nanti

- **Project baru**: copy salah satu objek di `src/data/projects.js`, ubah `slug` (harus unik) dan isinya. Taruh gambar di `public/projects/`.
- **Project vibecoded**: wajib `category: "vibecoded"`; isi `business`, `infrastructure`, `aiWorkflow` agar bagian analisis muncul.
- **Sertifikat baru**: tambahkan objek di `src/data/achievements.js` dengan `id` unik dan taruh gambar di `public/achievements/`.
