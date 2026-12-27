# Faqih Rizki P — Personal Portfolio

![React](https://img.shields.io/badge/React-18-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?style=flat-square&logo=greensock&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)

Website portofolio pribadi **Faqih Rizki P** (*Junior Web Developer*) yang dibangun dengan **React**, **TypeScript**, **Tailwind CSS**, dan **GSAP (ScrollTrigger)** dengan pendekatan desain editorial yang bersih, responsif, dan interaktif.

---

## Fitur Utama

- **Animasi GSAP & ScrollTrigger**:
  - *Hero entrance timeline* bertahap dengan orb dekoratif 3-lapis yang berotasi, mengambang, dan mengikuti gerakan kursor (`gsap.quickTo`).
  - *Scroll progress bar* di bagian atas halaman.
  - Animasi *reveal*, *stagger* kartu proyek & perjalanan, garis vertikal timeline (`scaleY`), serta progress bar + *counter* persentase keahlian.
  - Mendukung `prefers-reduced-motion` untuk aksesibilitas.
- **Cursor Spotlight Cards**: Efek cahaya lembut yang mengikuti posisi kursor pada kartu proyek, keahlian, pendidikan, dan panel kontak.
- **Filter Keahlian Interaktif**: Klik chip keahlian di bagian *Tentang* untuk menyorot proyek yang relevan.
- **Mode Terang & Gelap**: Toggle tema instan dengan transisi warna yang halus.
- **Desain Responsif**: Tampilan tetap rapi di desktop, tablet, maupun mobile.

---

## Struktur Folder

```text
src/
├── components/
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   └── sections/
│       ├── AboutSection.tsx
│       ├── ContactSection.tsx
│       ├── ExperienceSection.tsx
│       ├── HeroSection.tsx
│       ├── ProjectsSection.tsx
│       └── SkillsSection.tsx
├── data/
│   └── portfolio.ts
├── hooks/
│   ├── useLocalTime.ts
│   └── usePortfolioAnimations.ts
├── styles/
│   └── portfolio.css
├── utils/
│   └── spotlight.ts
├── App.tsx
├── index.css
└── main.tsx
```

---

## Menjalankan Secara Lokal

```bash
# 1. Clone repository
git clone https://github.com/faqih16-dev/my-portofolio.git
cd my-portofolio

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Typecheck & build produksi
npm run typecheck
npm run build
```

---

## Kustomisasi Konten

Seluruh data profil, keahlian, daftar proyek, pengalaman, dan pendidikan tersimpan terpusat di [`src/data/portfolio.ts`](src/data/portfolio.ts), sehingga mudah diperbarui tanpa mengubah komponen UI.

---

## Kontak

- **GitHub**: [github.com/faqih-rizki](https://github.com/faqih-rizki)
- **LinkedIn**: [linkedin.com/in/faqih-rizki-p](https://www.linkedin.com/in/faqih-rizki-p)
- **Email**: rizkyprayudina@email.com
