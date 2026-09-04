# 🚀 Panduan Lengkap Mengedit Project Portfolio

Project ini dibangun menggunakan ekosistem modern web development dengan performa tinggi. Berikut adalah panduan lengkap untuk memahami struktur, menjalankan, dan memodifikasi isi dari project portfolio ini.

## 🛠️ Teknologi yang Digunakan

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/) (Sangat cepat untuk development)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Utility-first CSS)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/) & `class-variance-authority` (untuk variasi desain komponen)

---

## 🏃‍♂️ Cara Menjalankan Project (Local Development)

Sebelum mulai mengedit, pastikan Anda bisa menjalankan project ini di komputer Anda.

1. **Buka Terminal / Command Prompt** di dalam folder project ini (`e:\beautiful-react-tailwind-portfolio`).
2. **Install Dependencies:**
   Jalankan perintah ini untuk mengunduh semua library yang dibutuhkan (termasuk Vite dan React). Pastikan koneksi internet stabil.
   ```bash
   npm install
   ```
3. **Jalankan Server Development:**
   Setelah instalasi selesai, jalankan perintah:
   ```bash
   npm run dev
   ```
4. **Buka di Browser:**
   Terminal akan menampilkan URL (biasanya `http://localhost:5173`). Buka link tersebut di browser Anda. Setiap kali Anda menyimpan (save) perubahan pada file kode, browser akan otomatis memuat ulang (Hot Module Replacement).

---

## 📂 Memahami Struktur Folder

Semua file yang akan sering Anda edit berada di dalam folder `src/`.

```text
beautiful-react-tailwind-portfolio/
├── public/             # File statis publik (favicon, file yang tidak diproses Vite)
├── src/                # 🌟 FOLDER UTAMA SOURCE CODE
│   ├── assets/         # Tempat menaruh gambar (JPG, PNG, SVG), fonts, dll.
│   ├── components/     # Komponen UI yang bisa digunakan ulang (Navbar, Button, Card, dll.)
│   ├── hooks/          # Custom React Hooks (logika khusus)
│   ├── lib/            # Fungsi bantuan / utilitas (contoh: penggabungan class Tailwind `clsx`)
│   ├── pages/          # Halaman utama aplikasi (Home, About, Contact, dll.)
│   ├── App.jsx         # Konfigurasi routing utama (React Router)
│   ├── index.css       # File CSS global & Konfigurasi utama Tailwind CSS v4
│   └── main.jsx        # Entry point React (File yang pertama kali dijalankan)
├── index.html          # Template HTML utama
├── package.json        # Daftar library dan script (npm run dev/build)
└── vite.config.js      # Konfigurasi Vite
```

---

## 📝 Panduan Mengedit Konten

### 1. Mengubah Halaman / Halaman Utama (Pages)
Jika Anda ingin mengubah teks utama, deskripsi, atau susunan halaman, carilah file di dalam folder `src/pages/`.
- Biasanya halaman utama ada di file seperti `src/pages/Home.jsx`.
- Buka file tersebut dan Anda akan melihat kode HTML/JSX. Anda bisa langsung mengganti teks yang ada di antara tag HTML.

### 2. Mengubah Tampilan & Warna (Styling)
Project ini menggunakan **Tailwind CSS**. Anda tidak perlu menulis kode CSS manual.
- Untuk mengubah warna latar: cari class `bg-blue-500` dan ubah menjadi `bg-red-500`.
- Untuk mengubah warna teks: ubah `text-gray-900` menjadi `text-white`.
- Anda bisa melihat referensi class warna dan ukuran lengkap di [Dokumentasi Tailwind CSS](https://tailwindcss.com/docs).

### 3. Menambah / Mengganti Gambar
1. Siapkan file gambar Anda (misal: `foto-profil.jpg`).
2. Pindahkan gambar tersebut ke dalam folder `src/assets/`.
3. Di dalam file komponen/halaman yang ingin menampilkan gambar (misal `Home.jsx`), import gambar tersebut di bagian paling atas:
   ```jsx
   import FotoProfil from '../assets/foto-profil.jpg';
   ```
4. Gunakan pada tag `<img>`:
   ```jsx
   <img src={FotoProfil} alt="Foto Saya" className="w-64 h-64 rounded-full" />
   ```

### 4. Menambah Icon Baru
Project ini menggunakan **Lucide React**. Sangat mudah untuk menambah icon:
1. Buka [lucide.dev/icons](https://lucide.dev/icons) dan cari icon yang diinginkan (misal: `Github`).
2. Di file React Anda, tambahkan import di atas:
   ```jsx
   import { Github, Mail } from 'lucide-react';
   ```
3. Gunakan icon sebagai komponen:
   ```jsx
   <Github className="w-6 h-6 text-gray-500 hover:text-black" />
   ```

### 5. Menambah Halaman Baru
1. Buat file baru di `src/pages/`, misalnya `Contact.jsx`.
2. Buat komponen dasar:
   ```jsx
   export default function Contact() {
     return (
       <div className="p-8">
         <h1 className="text-3xl font-bold">Hubungi Saya</h1>
       </div>
     );
   }
   ```
3. Buka `src/App.jsx`, import halaman baru tersebut, dan tambahkan di dalam `<Routes>`:
   ```jsx
   import Contact from './pages/Contact';
   
   // ... di dalam komponen App
   <Route path="/contact" element={<Contact />} />
   ```

---

## 🚀 Siap untuk Rilis (Build Production)

Jika Anda sudah selesai mengedit dan project siap dipublikasikan (di-hosting ke Vercel, Netlify, atau GitHub Pages), Anda harus melakukan proses "build".

1. Buka terminal.
2. Jalankan perintah:
   ```bash
   npm run build
   ```
3. Vite akan mengkompresi semua kode Anda dan membuat folder baru bernama **`dist/`**.
4. Isi dari folder `dist/` inilah yang akan Anda upload ke server hosting Anda. (Jangan upload folder `src` atau `node_modules`).
