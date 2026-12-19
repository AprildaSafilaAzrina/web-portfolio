window.PORTFOLIO_DATA = {
  meta: {
    pageTitle: "Portfolio 2026 — Aprilda Safila Azrina",
    creditText: "Layout inspired by Kero Kotaro (Behance)"
  },

  hero: {
    year: "2026",
    title: "Portfolio",
    handle: "Aprilda Safila Azrina"
  },

  about: {
    headingHighlight: "Welcome,",
    headingRest: "first time with me",
    fullName: "Aprilda Safila Azrina",
    nickname: "April",
    educationShort: "D3 Komputerisasi Akuntansi · Fasilkom UNSRI",
    languageBadge: "JLPT N5",
    languageDetail: "Bahasa Jepang tingkat dasar",
    photo: {
      src: "assets/images/placeholders/profile-3x4.jpeg",
      alt: "Placeholder foto profil 3:4 Aprilda Safila Azrina"
    },
    bioParagraphs: [
      "Mahasiswi Diploma Komputerisasi Akuntansi Universitas Sriwijaya (IPK 3,96/4,00 · 2025 – Sekarang) yang berminat pada manajemen keuangan dan teknologi informasi, aktif dalam organisasi kampus dan kepanitiaan, dan memiliki sertifikasi JLPT N5 (Bahasa Jepang tingkat dasar)."
    ],
    contact: {
      github: "https://github.com/AprildaSafilaAzrina",
      email: "aprildaazrina@gmail.com",
      linkedin: "https://linkedin.com/in/aprilda"
    }
  },

  resume: {
    tagline: "Let's work",
    title: "Together",
    education: [
      {
        institution: "Universitas Sriwijaya (UNSRI)",
        detail: "Mahasiswa Semester 3 D3 Komputerisasi Akuntansi, Fakultas Ilmu Komputer"
      },
      {
        institution: "SMK Farmasi Muhammadiyah Tanjung Raja",
        detail: "Alumni SMK Farmasi Muhammadiyah Tanjung Raja"
      }
    ],
    experiences: [
      {
        period: "2026",
        org: "BEM Fasilkom UNSRI",
        role: "Staff Departemen Akademik (kurasi informasi lomba, webinar, dan pelatihan)"
      },
      {
        period: "2026",
        org: "Technology Euphoria 2026, BEM Fasilkom UNSRI",
        role: "Staff of Publication & Documentation"
      },
      {
        period: "2026",
        org: "Workshop Fullstack Development 2026, BEM Fasilkom UNSRI",
        role: "Kepala Divisi Humas"
      },
      {
        period: "2026",
        org: "Webinar Uxplore 2026, BEM Fasilkom UNSRI",
        role: "Master of Ceremonies (MC) dan Staff Divisi Acara"
      },
      {
        period: "Juli 2026",
        org: "Bootcamp Machine Learning 2026, BEM Fasilkom UNSRI",
        role: "Kepala Divisi Konsumsi"
      },
      {
        period: "Masa SMK Farmasi Muhammadiyah Tanjung Raja",
        org: "Yume Herbs",
        role: "Bendahara"
      }
    ],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Java",
      "C++",
      "Python",
      "PHP",
      "MySQL",
      "ERD",
      "DFD",
      "Use Case & Flowchart",
      "JLPT N5"
    ],
    software: [
      { code: "VS", name: "VS Code" },
      { code: "Git", name: "Git" },
      { code: "NB", name: "NetBeans" },
      { code: "XM", name: "XAMPP" },
      { code: "SQL", name: "MySQL" },
      { code: "AC", name: "Accurate" },
      { code: "ZH", name: "Zahir" },
      { code: "XL", name: "Excel" },
      { code: "DR", name: "Draw.io" },
      { code: "CV", name: "Canva" }
    ]
  },

  tableOfContents: {
    title: "Table of contents",
    nodes: [
      {
        number: 1,
        label: "Web Dev",
        targetId: "showcase-01",
        coords: { x: 410, y: 108 }
      },
      {
        number: 2,
        label: "Java & Sistem",
        targetId: "showcase-02",
        coords: { x: 130, y: 84 }
      }
    ],
    edges: [
      [1, 2]
    ]
  },

  projectCategories: [
    { id: "all", label: "Semua (01–02)" },
    { id: "web-dev", label: "Web Development" },
    { id: "java-sistem", label: "Java & Sistem" }
  ],

  quoteInterlude: {
    lineTop: "I was",
    lineAccent: "created",
    lineBottom: "to create",
    stickerLabel: "keep creating",
    image: {
      src: "assets/images/placeholders/quote-oval.svg",
      alt: "Ilustrasi oval pastel Y2K pada Quote Interlude"
    }
  },

  projects: [
    {
      id: "showcase-01",
      number: "01",
      categoryId: "web-dev",
      sectionHeading: "Web Development",
      categoryLabel: "Web Development",
      badgeCode: "WEB",
      title: "Eisa Florist / aebouquet",
      subtitle: "Prototipe Web Toko Bunga Multi-Halaman",
      summary: "Prototipe web toko bunga multi-halaman dengan keranjang belanja dan cetak struk menggunakan HTML, CSS, dan JavaScript.",
      details: [
        "Menyajikan antarmuka toko bunga multi-halaman untuk katalog produk dan alur pemesanan.",
        "Dilengkapi fitur keranjang belanja interaktif serta cetak struk transaksi di sisi klien menggunakan HTML, CSS, dan JavaScript."
      ],
      highlights: ["Multi-halaman", "Keranjang belanja", "Cetak struk"],
      tools: ["HTML", "CSS", "JavaScript", "VS Code", "Git"],
      repoUrl: "https://github.com/AprildaSafilaAzrina/aebouquet-Premium-Bouquet",
      repoLabel: "Lihat Repository GitHub",
      image: {
        src: "assets/images/placeholders/project-01-aebouquet.png",
        alt: "proyek Eisa Florist / aebouquet"
      },
      layoutVariant: "identity-bento"
    },
    {
      id: "showcase-02",
      number: "02",
      categoryId: "java-sistem",
      sectionHeading: "Java & Sistem",
      categoryLabel: "Java & Analisis Sistem",
      badgeCode: "JVA",
      title: "Sistem Sirkulasi UPT Perpustakaan UNSRI Palembang",
      subtitle: "Perancangan Sistem & Aplikasi Desktop Java (PBO)",
      summary: "Proyek kelompok perancangan Use Case, ERD, wireframe, dan aplikasi desktop Java (PBO).",
      details: [
        "Dikerjakan sebagai proyek kelompok untuk memodelkan alur sirkulasi pada UPT Perpustakaan UNSRI Palembang.",
        "Mencakup perancangan Use Case, Entity Relationship Diagram (ERD), wireframe antarmuka, dan implementasi aplikasi desktop berbasis Java (Pemrograman Berorientasi Objek)."
      ],
      highlights: ["Proyek kelompok", "Use Case & ERD", "Wireframe & Java PBO"],
      tools: ["Java", "Apache NetBeans", "Use Case", "ERD", "Draw.io"],
      repoUrl: "",
      repoLabel: "",
      image: {
        src: "assets/images/placeholders/project-02-perpustakaan.jpeg",
        alt: "proyek Sistem Sirkulasi UPT Perpustakaan UNSRI Palembang"
      },
      layoutVariant: "framed-collage"
    } 
  ],

  documentationBanner: {
    heading: "Dokumentasi",
    pillTitle: "Dokumentasi Organisasi & Kepanitiaan",
    caption: "Dokumentasi kegiatan BEM Fasilkom UNSRI, Technology Euphoria 2026, Workshop Fullstack Development 2026, Bootcamp Machine Learning, Webinar Uxplore 2026.",
    image: {
      src: "assets/images/placeholders/banner-dokumentasi-16x9.jpg",
      alt: "Dokumentasi organisasi dan kepanitiaan"
    }
  },

  footerClosing: {
    titleTop: "Thank",
    titleBottom: "you",
    creditText: "Layout inspired by Kero Kotaro (Behance)"
  }
};
