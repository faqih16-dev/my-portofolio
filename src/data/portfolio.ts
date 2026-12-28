export type Project = {
  number: string
  title: string
  category: string
  description: string
  tags: string[]
  year: string
  href?: string
  repo?: string
  appId?: "task-manager"
}

export type SkillItem = { name: string; level: number }
export type SkillGroup = { name: string; items: SkillItem[] }
export type TimelineItem = {
  title: string
  org: string
  period: string
  description: string
  highlights: string[]
}
export type EducationItem = {
  title: string
  institution: string
  period: string
  summary: string
}

export type StatItem = {
  value: string
  label: string
}

export const profile = {
  name: "Faqih Rizki P",
  initials: "FRP",
  role: "Junior Web Developer",
  email: "rizkyprayudina@gmail.com",
  location: "Indonesia",
  timeZone: "Asia/Jakarta",
  available: true,
  bio: "Junior web developer yang suka membangun website bersih, responsif, dan mudah digunakan. Terus belajar dan mengejar detail kecil yang bikin produk terasa lebih baik.",
  about: [
    "Halo, saya Faqih Rizki P. Saya fokus pada pengembangan web modern — mulai dari struktur halaman yang rapi, tampilan responsif, hingga interaksi sederhana yang nyaman dipakai.",
    "Saya percaya website yang baik tidak harus ramai: cukup jelas, cepat, dan konsisten. Saat ini saya terus memperdalam React, TypeScript, Tailwind CSS, dan animasi web dengan GSAP.",
    "Selain ngoding, saya juga senang mengeksplorasi layout editorial, micro-interaction, dan praktik terbaik aksesibilitas agar setiap halaman terasa ringan sekaligus berkarakter.",
  ],
  stats: [
    { value: "6+", label: "Proyek Dummy & Latihan" },
    { value: "2+ thn", label: "Belajar Pengembangan Web" },
    { value: "100%", label: "Fokus UI Bersih & Responsif" },
  ] as StatItem[],
  socials: [
    { label: "GitHub", href: "https://github.com/faqih-rizki" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/faqih-rizki-p" },
    { label: "Instagram", href: "https://instagram.com/faqih.rizki" },
    { label: "Email", href: "mailto:rizkyprayudina@gmail.com" },
  ],
}

export const keySkills = [
  "HTML & CSS",
  "JavaScript",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Responsive Design",
  "Git & GitHub",
]

export const projects: Project[] = [
  {
    number: "01",
    title: "Website Portofolio Pribadi",
    category: "Web App",
    description:
      "Situs portofolio pribadi untuk menampilkan profil, keahlian, dan karya dengan tampilan editorial minimalis, mode gelap, serta animasi GSAP.",
    tags: ["React", "TypeScript", "Tailwind CSS", "GSAP"],
    year: "2025",
    href: "https://example.com/portfolio-demo",
    repo: "https://github.com/faqih-rizki",
  },
  {
    number: "02",
    title: "Landing Page UMKM Kopi",
    category: "Landing Page",
    description:
      "Dummy landing page untuk kedai kopi lokal: hero section interaktif, katalog menu, jam operasional, dan tombol pemesanan WhatsApp.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    year: "2024",
    href: "https://example.com/kopi-demo",
    repo: "https://github.com/faqih-rizki",
  },
  {
    number: "03",
    title: "Task Manager Web App",
    category: "Productivity",
    description:
      "Aplikasi Task Manager interaktif untuk mengelola daftar tugas harian lengkap dengan prioritas, kategori, pencarian, progres otomatis, dan penyimpanan localStorage.",
    tags: ["React", "TypeScript", "localStorage"],
    year: "2025",
    appId: "task-manager",
    repo: "https://github.com/faqih16-dev/my-portofolio",
  },
  {
    number: "04",
    title: "CuacaKini — Weather Dashboard",
    category: "Web App",
    description:
      "Dummy dashboard prakiraan cuaca berbasis REST API publik dengan pencarian kota, indikator suhu real-time, dan tampilan responsif.",
    tags: ["JavaScript", "REST API", "CSS", "Responsive Design"],
    year: "2024",
    href: "https://example.com/cuacakini-demo",
    repo: "https://github.com/faqih-rizki",
  },
  {
    number: "05",
    title: "Studio Ruang — Company Profile",
    category: "Landing Page",
    description:
      "Dummy website profil studio arsitektur & interior dengan galeri proyek grid, transisi halus GSAP, dan formulir konsultasi.",
    tags: ["React", "Tailwind CSS", "GSAP"],
    year: "2025",
    href: "https://example.com/studioruang-demo",
    repo: "https://github.com/faqih-rizki",
  },
  {
    number: "06",
    title: "DevNotes — Markdown Snippet",
    category: "Tools",
    description:
      "Dummy aplikasi catatan kode ringan untuk menyimpan snippet HTML, CSS, dan TypeScript dengan fitur salin cepat dan filter kategori.",
    tags: ["React", "TypeScript", "Git & GitHub"],
    year: "2025",
    href: "https://example.com/devnotes-demo",
    repo: "https://github.com/faqih-rizki",
  },
]

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    items: [
      { name: "HTML & CSS", level: 88 },
      { name: "JavaScript", level: 78 },
      { name: "React", level: 74 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    name: "Tools & Animasi",
    items: [
      { name: "GSAP & ScrollTrigger", level: 70 },
      { name: "Git & GitHub", level: 75 },
      { name: "Responsive Design", level: 84 },
      { name: "REST API (dasar)", level: 62 },
    ],
  },
  {
    name: "Backend & Data (Dasar)",
    items: [
      { name: "Node.js & Express", level: 58 },
      { name: "JSON & Fetch API", level: 74 },
      { name: "PostgreSQL (dasar)", level: 52 },
      { name: "localStorage & State", level: 78 },
    ],
  },
  {
    name: "Workflow & Soft Skills",
    items: [
      { name: "UI Slicing (Figma to Code)", level: 82 },
      { name: "Clean Code & Struktur", level: 76 },
      { name: "Problem Solving", level: 78 },
      { name: "Komunikasi & Kerja Tim", level: 84 },
    ],
  },
]

export const timeline: TimelineItem[] = [
  {
    title: "Junior Web Developer (Proyek Mandiri)",
    org: "Freelance & Portofolio",
    period: "2024 — Sekarang",
    description: "Membangun berbagai proyek web dummy dan eksplorasi antarmuka modern untuk mengasah kemampuan frontend.",
    highlights: [
      "Membangun komponen UI yang reusable dengan React, TypeScript, dan Tailwind CSS",
      "Mengimplementasikan animasi scroll dan transisi halaman menggunakan GSAP",
      "Memastikan layout tetap nyaman di desktop, tablet, dan mobile",
    ],
  },
  {
    title: "Frontend Practice & Mini Projects",
    org: "Studi Kasus UMKM & UI",
    period: "2023 — 2024",
    description: "Mengerjakan latihan slicing desain ke kode dan membangun landing page sederhana.",
    highlights: [
      "Mengubah mockup statis menjadi halaman web interaktif dengan HTML, CSS, dan JS",
      "Mengelola versi kode dan kolaborasi dasar menggunakan Git & GitHub",
    ],
  },
  {
    title: "Web Design & HTML/CSS Exploration",
    org: "Latihan Mandiri & Komunitas",
    period: "2022 — 2023",
    description: "Memulai perjalanan dari dasar struktur HTML semantik, CSS Flexbox/Grid, serta tata letak halaman web.",
    highlights: [
      "Membuat berbagai template kartu, navbar, dan halaman profil sederhana",
      "Mempelajari prinsip kontras warna, tipografi, dan layout mobile-first",
    ],
  },
]

export const education: EducationItem[] = [
  {
    title: "Belajar Pengembangan Web Modern",
    institution: "Kursus Online & Pembelajaran Mandiri",
    period: "2023 — Sekarang",
    summary: "Mendalami frontend development mulai dari HTML semantik, CSS layouting, JavaScript modern, React, hingga animasi web.",
  },
  {
    title: "Sertifikat JavaScript & React Dasar",
    institution: "Bootcamp / Kelas Online (Dummy)",
    period: "2024",
    summary: "Menyelesaikan modul pemrograman JavaScript ES6+, manipulasi DOM, komponen React, serta pengelolaan state.",
  },
  {
    title: "Fundamental UI/UX & Responsive Web",
    institution: "Workshop & Latihan Desain Antarmuka",
    period: "2023",
    summary: "Mempelajari hierarki tipografi, kontras warna, aksesibilitas dasar, dan konsistensi komponen UI.",
  },
]
