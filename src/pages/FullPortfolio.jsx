
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'

const WHATSAPP_NUMBER = '6283179671902' 
const WHATSAPP_MESSAGE = 'Halo Revaldy, saya ingin menghubungi Anda melalui portfolio.'
const WHATSAPP_CONFIGURED = /^\d{8,15}$/.test(WHATSAPP_NUMBER)
const WHATSAPP_URL = WHATSAPP_CONFIGURED
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : ''

// =========================================
// TRANSLATION
// =========================================

const content = {
  id: {
    badge: 'Web Developer Portfolio',
    hello: 'Halo, saya',
    description: 'Pengembangan Website',
    location: 'Tangerang, Indonesia',

    projects: 'Lihat Proyek',
    contactMe: 'Hubungi Saya',
    download: 'Unduh CV',
    resume: 'Resume',

    navAbout: 'Tentang',
    navServices: 'Fokus',
    navSkills: 'Pengalaman',
    navProjects: 'Proyek',
    navEducation: 'Pendidikan',
    navCertificates: 'Sertifikat',
    navContact: 'Kontak',

    education: 'Riwayat Pendidikan',
    educationDesc:
      'Latar belakang pendidikan yang menjadi bagian dari perjalanan akademik saya.',
    educationItems: [
      {
        name: 'Universitas Gunadarma',
        level: 'Perguruan Tinggi',
        program: 'S1 Sistem Informasi',
        qualification: 'Lulus — Sarjana Komputer (S.Kom)',
        logo: '/assets/img/education/gunadarma.png',
        logoAlt: 'Logo Universitas Gunadarma',
        logoShort: 'UG',
      },
      {
        name: 'SMAIT Latansa Cendekia',
        level: 'Sekolah Menengah Atas',
        program: 'Pendidikan Menengah',
        qualification: 'Alumni',
        logo: '/assets/img/education/latansa-cendekia.png',
        logoAlt: 'Logo SMAIT Latansa Cendekia',
        logoShort: 'LC',
      },
    ],

    about: 'Tentang Saya',
    about1:
      'Saya adalah lulusan Sistem Informasi dengan pengalaman magang sebagai Full-Stack Developer. Saya berfokus pada pengembangan aplikasi web menggunakan PHP Native, MySQL, Bootstrap, HTML, dan CSS. Untuk portfolio pribadi, saya juga sedang mengembangkan antarmuka menggunakan React dan Vite.',
    about2:
      'Beberapa project yang pernah dan sedang saya kembangkan meliputi sistem rekrutmen karyawan, sistem informasi SDM, sistem manajemen keuangan, aplikasi restoran, dan sistem penilaian siswa.',
    about3:
      'Selain pengembangan website, saya juga memiliki kemampuan dalam perancangan database, analisis kebutuhan sistem, dan pembuatan desain antarmuka menggunakan Figma.',

    services: 'Area Pengembangan',
    servicesDesc:
      'Beberapa area yang pernah saya kerjakan melalui proyek aplikasi web dan pengembangan portfolio pribadi.',

    serviceTitles: [
      'Pengembangan Aplikasi Web',
      'Sistem Informasi & Alur Kerja',
      'Database & Pengelolaan Data',
      'Laporan & Visualisasi Data',
      'Antarmuka & UI/UX Dasar',
    ],

    serviceDescriptions: [
      'Mengembangkan halaman dan fitur aplikasi web menggunakan PHP Native, HTML, CSS, dan Bootstrap, termasuk menghubungkan formulir dengan proses backend.',
      'Mengerjakan fitur CRUD, autentikasi, pembagian hak akses (multi-role), dan alur administrasi pada proyek HRIS, rekrutmen, keuangan, dan restoran.',
      'Menyusun dan mengelola database MySQL, relasi antar tabel, query SQL, serta struktur data yang mendukung fitur aplikasi.',
      'Menyusun laporan transaksi dan ringkasan data, termasuk penggunaan Chart.js, FPDF, serta ekspor PDF dan Excel pada proyek Sistem Keuangan.',
      'Menyusun rancangan tampilan dan wireframe menggunakan Figma serta menerapkan layout responsif dengan Bootstrap. Bagian desain antarmuka masih terus saya kembangkan.',
    ],

    skills: 'Teknologi & Pengalaman Proyek',
    skillsDesc:
      'Ringkasan teknologi dan praktik yang pernah saya gunakan dalam proyek. Tingkat pengalaman pada setiap teknologi berbeda, dan beberapa di antaranya masih terus saya pelajari.',
    skillGroups: [
      {
        icon: 'bi-window-sidebar',
        title: 'Web & Antarmuka Pengguna',
        description:
          'HTML, CSS, dan Bootstrap digunakan pada aplikasi web. JavaScript, React, dan Vite saya gunakan dalam pengembangan portfolio pribadi.',
      },
      {
        icon: 'bi-code-slash',
        title: 'Backend & Aplikasi Web',
        description:
          'PHP Native, dasar OOP, CRUD, autentikasi, session, serta pengaturan hak akses berdasarkan role pada beberapa proyek sistem informasi.',
      },
      {
        icon: 'bi-database',
        title: 'Database & Pengelolaan Data',
        description:
          'MySQL dan SQL, perancangan relasi tabel, ERD, primary key, foreign key, normalisasi, serta pengelolaan query database.',
      },
      {
        icon: 'bi-diagram-3',
        title: 'Fitur & Alur Sistem',
        description:
          'Pernah mengembangkan modul data karyawan, absensi QR, cuti, penggajian, rekrutmen, transaksi keuangan, anggaran, stok, pesanan, dan billing.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'Pelaporan & Visualisasi Data',
        description:
          'Pengalaman menggunakan Chart.js dan FPDF, serta membuat laporan dan ekspor dokumen PDF maupun Excel pada aplikasi.',
      },
      {
        icon: 'bi-phone',
        title: 'Pengalaman Proyek Mobile',
        description:
          'Pernah mengerjakan aplikasi BilDyMoney menggunakan Flutter dan Dart, termasuk SharedPreferences dan Provider.',
      },
      {
        icon: 'bi-palette',
        title: 'Desain & Tools Pengembangan',
        description:
          'Figma untuk wireframe dan rancangan antarmuka, serta Visual Studio Code, XAMPP, Git, dan GitHub dalam alur pengembangan.',
      },
    ],

    selectedProjectsTitle: 'Proyek Pilihan',
    selectedProjectsDesc:
      'Beberapa aplikasi berbasis web yang telah saya rancang dan kembangkan.',

    viewProject: 'Lihat Detail Proyek',
    imagePlaceholder: 'Preview proyek',

    projectsMorePrompt: 'Jelajahi lebih banyak karya saya',
    projectsMoreDescription:
      'Lihat koleksi website project dan rancangan desain UI/UX.',
    viewAllWebProjects: 'Lihat Project Web Lainnya',
    figmaComingSoon: 'Desain Figma Segera Tersedia',
    figmaUnavailable:
      'Halaman desain Figma sedang dipersiapkan.',

    certificates: 'Sertifikat & Pencapaian',
    certificatesDesc:
      'Delapan sertifikat pelatihan Universitas Gunadarma di bidang dasar pemrograman, pengembangan web, Java, Go, dan desain pengembangan aplikasi.',
    certificatesCount: '8 sertifikat pelatihan • 2023–2025',
    viewCertificate: 'Lihat Sertifikat',
    certificateIssuer: 'Penyelenggara',
    certificateFilterAll: 'Semua',
    certificateFilterWeb: 'Pengembangan Web',
    certificateFilterGo: 'Go',
    certificateFilterJava: 'Java',
    certificateFilterFundamentals: 'Dasar Pemrograman',
    certificateFilterApplication: 'Pengembangan Aplikasi',
    certificateEmpty: 'Tidak ada sertifikat dalam kategori ini.',

    contact: 'Kontak',
    contactDesc:
      'Tertarik bekerja sama atau ingin melihat project saya lebih lanjut?',

    backToTop: 'Kembali ke atas ↑',
  },

  en: {
    badge: 'Web Developer Portfolio',
    hello: "Hello, I'm",
    description: 'Web Development',
    location: 'Tangerang, Indonesia',

    projects: 'View Projects',
    contactMe: 'Contact Me',
    download: 'Download CV',
    resume: 'Resume',

    navAbout: 'About',
    navServices: 'Focus',
    navSkills: 'Experience',
    navProjects: 'Projects',
    navEducation: 'Education',
    navCertificates: 'Certificates',
    navContact: 'Contact',

    education: 'Education',
    educationDesc:
      'An overview of the educational background that shaped my academic journey.',
    educationItems: [
      {
        name: 'Universitas Gunadarma',
        level: 'Higher Education',
        program: "Bachelor's Degree in Information Systems",
        qualification: 'Graduated — Sarjana Komputer (S.Kom)',
        logo: '/assets/img/education/gunadarma.png',
        logoAlt: 'Universitas Gunadarma logo',
        logoShort: 'UG',
      },
      {
        name: 'SMAIT Latansa Cendekia',
        level: 'Senior High School',
        program: 'Secondary Education',
        qualification: 'Alumnus',
        logo: '/assets/img/education/latansa-cendekia.png',
        logoAlt: 'SMAIT Latansa Cendekia logo',
        logoShort: 'LC',
      },
    ],

    about: 'About Me',
    about1:
      'I am an Information Systems graduate with internship experience as a Full-Stack Developer. I focus on building web applications using native PHP, MySQL, Bootstrap, HTML, and CSS. For my personal portfolio, I am also developing an interface using React and Vite.',
    about2:
      'Projects I have worked on or am currently developing include an employee recruitment system, a human resource information system, a financial management system, a restaurant application, and a student grading system.',
    about3:
      'Besides web development, I also have skills in database design, system requirements analysis, and interface design using Figma.',

    services: 'Development Areas',
    servicesDesc:
      'Areas I have worked on through web application projects and the development of my personal portfolio.',

    serviceTitles: [
      'Web Application Development',
      'Information Systems & Workflows',
      'Database & Data Management',
      'Reporting & Data Visualization',
      'Basic Interface & UI/UX Design',
    ],

    serviceDescriptions: [
      'Developing web application pages and features using native PHP, HTML, CSS, and Bootstrap, including connecting forms to backend processes.',
      'Working on CRUD features, authentication, role-based access, and administrative workflows across HRIS, recruitment, finance, and restaurant projects.',
      'Creating and managing MySQL databases, table relationships, SQL queries, and data structures that support application features.',
      'Preparing transaction reports and data summaries, including the use of Chart.js, FPDF, and PDF or Excel exports in the Financial Management System project.',
      'Creating interface concepts and wireframes with Figma and implementing responsive layouts with Bootstrap. I am continuing to develop my interface design skills.',
    ],

    skills: 'Technologies & Project Experience',
    skillsDesc:
      'An overview of technologies and practices I have used in projects. My experience varies across technologies, and I am continuing to develop some of these areas.',
    skillGroups: [
      {
        icon: 'bi-window-sidebar',
        title: 'Web & User Interfaces',
        description:
          'HTML, CSS, and Bootstrap used in web applications. JavaScript, React, and Vite used to develop my personal portfolio.',
      },
      {
        icon: 'bi-code-slash',
        title: 'Backend & Web Applications',
        description:
          'Native PHP, OOP fundamentals, CRUD, authentication, sessions, and role-based access control in several information system projects.',
      },
      {
        icon: 'bi-database',
        title: 'Database & Data Management',
        description:
          'MySQL and SQL, table relationships, ERD, primary keys, foreign keys, normalization, and database query management.',
      },
      {
        icon: 'bi-diagram-3',
        title: 'Application Features & Workflows',
        description:
          'Hands-on project work involving employee records, QR attendance, leave, payroll, recruitment, financial transactions, budgets, inventory, orders, and billing.',
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'Reporting & Data Visualization',
        description:
          'Experience with Chart.js and FPDF, as well as building reports and PDF or Excel document exports in applications.',
      },
      {
        icon: 'bi-phone',
        title: 'Mobile Project Experience',
        description:
          'Worked on the BilDyMoney application project using Flutter and Dart, including SharedPreferences and Provider.',
      },
      {
        icon: 'bi-palette',
        title: 'Design & Development Tools',
        description:
          'Figma for wireframes and interface concepts, along with Visual Studio Code, XAMPP, Git, and GitHub in the development workflow.',
      },
    ],

    selectedProjectsTitle: 'Selected Projects',
    selectedProjectsDesc:
      'Some of the web applications I have designed and developed.',

    viewProject: 'View Project Details',
    imagePlaceholder: 'Project preview',

    projectsMorePrompt: 'Explore More of My Work',
    projectsMoreDescription:
      'Explore my website projects and UI/UX design concepts.',
    viewAllWebProjects: 'Explore All Website Projects',
    figmaComingSoon: 'Figma Designs Coming Soon',
    figmaUnavailable:
      'The Figma design page is currently being prepared.',

    certificates: 'Certificates & Achievements',
    certificatesDesc:
      'Eight Universitas Gunadarma training certificates covering programming fundamentals, web development, Java, Go, and application development design.',
    certificatesCount: '8 training certificates • 2023–2025',
    viewCertificate: 'View Certificate',
    certificateIssuer: 'Issuer',
    certificateFilterAll: 'All',
    certificateFilterWeb: 'Web Development',
    certificateFilterGo: 'Go',
    certificateFilterJava: 'Java',
    certificateFilterFundamentals: 'Programming Basics',
    certificateFilterApplication: 'Application Development',
    certificateEmpty: 'There are no certificates in this category.',

    contact: 'Contact',
    contactDesc:
      'Interested in working together or learning more about my projects?',

    backToTop: 'Back to top ↑',
  },
}

// =========================================
// SERVICES DATA
// =========================================

const services = [
  { icon: 'bi-code-slash', number: '01' },
  { icon: 'bi-diagram-3', number: '02' },
  { icon: 'bi-database', number: '03' },
  { icon: 'bi-bar-chart-line', number: '04' },
  { icon: 'bi-palette', number: '05' },
]

// =========================================
// PROJECT ORDER
// =========================================

const projectOrder = [
  'hris',
  'sistem-keuangan',
  'talenttrack',
  'resto',
  'edugrade',
]

const selectedProjects = projectOrder
  .map((id) => projectData[id])
  .filter(Boolean)

// =========================================
// SOCIAL LINKS
// LinkedIn sementara disembunyikan sampai profil siap dipublikasikan.
// =========================================

const socialLinks = [
  ...(WHATSAPP_CONFIGURED
    ? [{ icon: 'bi-whatsapp', label: 'WhatsApp', href: WHATSAPP_URL }]
    : []),
  {
    icon: 'bi-github',
    label: 'GitHub',
    href: 'https://github.com/revaldyramadhanidev',
  },
  {
    icon: 'bi-linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/revaldy-ramadhani-750588457/',
  },
  {
    icon: 'bi-envelope-fill',
    label: 'Email',
    href: 'mailto:revaldyramadhani6824@gmail.com',
  },
  {
    icon: 'bi-instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/revaldyramadhani/',
  },
]

// =========================================
// CERTIFICATE DATA
// Judul dan tanggal disalin dari delapan PDF terbaru yang diberikan.
// =========================================

const certificateItems = [
  {
    id: 'application-development-design',
    title: { id: "Desain Pengembangan Aplikasi", en: "Application Development Design" },
    category: { id: "Pengembangan Aplikasi", en: "Application Development" },
    categoryKey: 'application',
    date: { id: '27 September 2025', en: 'September 27, 2025' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/desain-pengembangan-aplikasi.pdf',
    preview: '/assets/certificates/previews/desain-pengembangan-aplikasi.jpg',
  },
  {
    id: 'go-intermediate',
    title: { id: "Pemrograman Go untuk Tingkat Menengah", en: "Go Programming - Intermediate Level" },
    category: { id: "Pemrograman Go", en: "Go Programming" },
    categoryKey: 'go',
    date: { id: '18 Agustus 2025', en: 'August 18, 2025' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/pemrograman-go-tingkat-menengah.pdf',
    preview: '/assets/certificates/previews/pemrograman-go-tingkat-menengah.jpg',
  },
  {
    id: 'java-intermediate',
    title: { id: "Pemrograman Java (J2SE) untuk Tingkat Menengah", en: "Java (J2SE) Programming - Intermediate Level" },
    category: { id: "Pemrograman Java", en: "Java Programming" },
    categoryKey: 'java',
    date: { id: '20 Februari 2025', en: 'February 20, 2025' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/pemrograman-java-j2se-tingkat-menengah.pdf',
    preview: '/assets/certificates/previews/pemrograman-java-j2se-tingkat-menengah.jpg',
  },
  {
    id: 'go-beginner',
    title: { id: "Pemrograman Go untuk Tingkat Pemula", en: "Go Programming - Beginner Level" },
    category: { id: "Pemrograman Go", en: "Go Programming" },
    categoryKey: 'go',
    date: { id: '19 Agustus 2024', en: 'August 19, 2024' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/pemrograman-go-tingkat-pemula.pdf',
    preview: '/assets/certificates/previews/pemrograman-go-tingkat-pemula.jpg',
  },
  {
    id: 'html5-website',
    title: { id: "Membangun Website Menggunakan HTML 5", en: "Building a Website Using HTML 5" },
    category: { id: "Pengembangan Web", en: "Web Development" },
    categoryKey: 'web',
    date: { id: '23 April 2024', en: 'April 23, 2024' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/membangun-website-html5.pdf',
    preview: '/assets/certificates/previews/membangun-website-html5.jpg',
  },
  {
    id: 'java-beginner',
    title: { id: "Pemrograman Java (J2SE) untuk Tingkat Pemula", en: "Java (J2SE) Programming - Beginner Level" },
    category: { id: "Pemrograman Java", en: "Java Programming" },
    categoryKey: 'java',
    date: { id: '19 Februari 2024', en: 'February 19, 2024' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/pemrograman-java-j2se-tingkat-pemula.pdf',
    preview: '/assets/certificates/previews/pemrograman-java-j2se-tingkat-pemula.jpg',
  },
  {
    id: 'web-programming-fundamentals',
    title: { id: "Dasar Pemrograman Berbasis Web", en: "Fundamental Web Programming" },
    category: { id: "Pengembangan Web", en: "Web Development" },
    categoryKey: 'web',
    date: { id: '21 Agustus 2023', en: 'August 21, 2023' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/dasar-pemrograman-berbasis-web.pdf',
    preview: '/assets/certificates/previews/dasar-pemrograman-berbasis-web.jpg',
  },
  {
    id: 'desktop-programming',
    title: { id: "Dasar Pemrograman Berbasis Desktop", en: "Fundamental Desktop Programming" },
    category: { id: "Dasar Pemrograman", en: "Programming Fundamentals" },
    categoryKey: 'fundamentals',
    date: { id: '21 Agustus 2023', en: 'August 21, 2023' },
    issuer: 'Universitas Gunadarma',
    file: '/assets/certificates/dasar-pemrograman-berbasis-desktop.pdf',
    preview: '/assets/certificates/previews/dasar-pemrograman-berbasis-desktop.jpg',
  },]

const certificateFilters = [
  { id: 'all', labelKey: 'certificateFilterAll' },
  { id: 'web', labelKey: 'certificateFilterWeb' },
  { id: 'go', labelKey: 'certificateFilterGo' },
  { id: 'java', labelKey: 'certificateFilterJava' },
  { id: 'fundamentals', labelKey: 'certificateFilterFundamentals' },
  { id: 'application', labelKey: 'certificateFilterApplication' },
]

// =========================================
// PROJECT CARD
// =========================================

function ProjectCard({ project, index, lang, t }) {
  const localizedProject = {
    ...project,
    ...(project.translations?.[lang] || {}),
  }

  const [imageError, setImageError] = useState(false)

  const image = project.coverImage

  const projectNumber =
    project.number || String(index + 1).padStart(2, '0')

  return (
    <article className="selected-project-card">

      {/* PROJECT IMAGE */}
      <Link
        to={`/website/${project.id}`}
        className={`selected-project-media ${
          imageError || !image ? 'image-missing' : ''
        }`}
        aria-label={`${t.viewProject}: ${localizedProject.name}`}
      >

        {image && !imageError && (
          <img
            src={image}
            alt={`${localizedProject.name} preview`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}

        <div className="selected-project-image-fallback">
          <i className="bi bi-image"></i>
          <span>{t.imagePlaceholder}</span>
        </div>

        <span className="selected-project-number">
          {projectNumber}
        </span>

      </Link>

      {/* PROJECT INFORMATION */}
      <div className="selected-project-content">

        <div className="selected-project-meta">
          <span className="selected-project-category">
            {localizedProject.category || 'Web Application'}
          </span>

          {localizedProject.developmentStatus && (
            <span className="selected-project-stage">
              <i
                className="bi bi-hourglass-split"
                aria-hidden="true"
              ></i>
              {localizedProject.developmentStatus}
            </span>
          )}
        </div>

        <h3>{localizedProject.name}</h3>

        <p className="selected-project-description">
          {localizedProject.description ||
            localizedProject.subtitle ||
            ''}
        </p>

        {/* TECHNOLOGIES */}
        {Array.isArray(localizedProject.technologies) &&
          localizedProject.technologies.length > 0 && (
            <div className="selected-project-technologies">
              {localizedProject.technologies
                .slice(0, 4)
                .map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
            </div>
          )}

        {/* DETAIL LINK */}
        <Link
          to={`/website/${project.id}`}
          className="selected-project-link"
        >
          {t.viewProject}
          <i className="bi bi-arrow-up-right"></i>
        </Link>

      </div>
    </article>
  )
}

// =========================================
// FULL PORTFOLIO PAGE
// =========================================

function FullPortfolio() {
  const { lang, setLang } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [certificateFilter, setCertificateFilter] = useState('all')

  const t = content[lang] || content.id
  const filteredCertificates = certificateFilter === 'all'
    ? certificateItems
    : certificateItems.filter((certificate) => certificate.categoryKey === certificateFilter)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>

      {/* ===================================
          NAVBAR
      =================================== */}

      <nav className="site-navbar">
        <div className="container navbar-inner">

          <a
            href="#home"
            className="navbar-brand"
            onClick={closeMenu}
          >
            REVALDYRAMADHANI
          </a>

          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>

          <div className={`navbar-menu ${menuOpen ? 'menu-open' : ''}`}>

            <a href="#about" onClick={closeMenu}>
              {t.navAbout}
            </a>

            <a href="#services" onClick={closeMenu}>
              {t.navServices}
            </a>

            <a href="#skills" onClick={closeMenu}>
              {t.navSkills}
            </a>

            <a href="#projects" onClick={closeMenu}>
              {t.navProjects}
            </a>

            <a href="#education" onClick={closeMenu}>
              {t.navEducation}
            </a>

            <a href="#certificates" onClick={closeMenu}>
              {t.navCertificates}
            </a>

            <a href="#contact" onClick={closeMenu}>
              {t.navContact}
            </a>

            <a
              href="/assets/cv/CV-Revaldy-Ramadhani.pdf"
              className="resume-button"
              download
            >
              <i className="bi bi-download"></i>
              {t.resume}
            </a>

          </div>
        </div>
      </nav>

      {/* ===================================
          HERO
      =================================== */}

      <section className="hero" id="home">
        <div className="container hero-container">

          <div className="hero-copy">

            {/* LANGUAGE SWITCH */}
            <div className="language-switch">

              <button
                type="button"
                className={lang === 'id' ? 'active' : ''}
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
              >
                ID
              </button>

              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>

            </div>

            <span className="hero-badge">
              {t.badge}
            </span>

            <h1>
              {t.hello} <span>Revaldy Ramadhani</span>
            </h1>

            <p className="hero-description">
              {t.description}
            </p>

            <p className="hero-location">
              <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
              {t.location}
            </p>

            {/* SOCIAL LINKS */}
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  className={social.label === 'WhatsApp' ? 'social-whatsapp' : ''}
                  href={social.href}
                  target={social.label === 'Email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <i className={`bi ${social.icon}`}></i>
                </a>
              ))}
            </div>

            {/* HERO BUTTONS */}
            <div className="hero-buttons">

              <a
                href="#projects"
                className="button button-gold"
              >
                {t.projects}
              </a>

              <a
                href="#contact"
                className="button button-outline"
              >
                {t.contactMe}
              </a>

              <a
                href="/assets/cv/CV-Revaldy-Ramadhani.pdf"
                className="button button-outline"
                download
              >
                {t.download}
              </a>

            </div>
          </div>

          {/* PROFILE */}
          <div className="hero-profile">
            <div className="profile-box">
              <img
                src="/assets/img/merah.png"
                alt="Foto Revaldy Ramadhani"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ===================================
          ABOUT
      =================================== */}

      <section id="about" className="content-section">
        <div className="container">

          <h2 className="section-title">
            {t.about}
          </h2>

          <div className="about-content">
            <p>{t.about1}</p>
            <p>{t.about2}</p>
            <p>{t.about3}</p>
          </div>

        </div>
      </section>

      {/* ===================================
          SERVICES
      =================================== */}

      <section id="services" className="content-section section-alt">
        <div className="container">

          <h2 className="section-title">
            {t.services}
          </h2>

          <p className="section-intro">
            {t.servicesDesc}
          </p>

          <div className="service-list">
            {services.map((service, index) => (
              <article
                className="service-item"
                key={service.number}
              >

                <div className="service-number">
                  {service.number}
                </div>

                <div className="service-title">
                  <i className={`bi ${service.icon}`}></i>
                  <h3>{t.serviceTitles[index]}</h3>
                </div>

                <div className="service-desc">
                  <p>{t.serviceDescriptions[index]}</p>
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ===================================
          SKILLS
      =================================== */}

      <section id="skills" className="content-section">
        <div className="container">

          <h2 className="section-title">
            {t.skills}
          </h2>

          <p className="section-intro">
            {t.skillsDesc}
          </p>

          <div className="skills-grid">
            {t.skillGroups.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <i className={`bi ${skill.icon}`} aria-hidden="true"></i>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================
          SELECTED PROJECTS
      =================================== */}

      <section id="projects" className="content-section section-alt">
        <div className="container">

          <h2 className="section-title">
            {t.selectedProjectsTitle}
          </h2>

          <p className="section-intro">
            {t.selectedProjectsDesc}
          </p>

          <div className="selected-projects-grid">

            {selectedProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                lang={lang}
                t={t}
              />
            ))}

          </div>

          {/* ===================================
              PROJECT EXPLORATION ACTIONS
          =================================== */}

          <div className="projects-explore">

            <div className="projects-explore-copy">
              <p>{t.projectsMorePrompt}</p>
              <span>{t.projectsMoreDescription}</span>
            </div>

            <div className="projects-explore-actions">

              {/* WEBSITE PROJECTS */}
              <Link
                to="/website"
                className="projects-explore-button projects-explore-primary"
              >
                <i className="bi bi-globe" aria-hidden="true"></i>
                {t.viewAllWebProjects}
                <i
                  className="bi bi-arrow-up-right"
                  aria-hidden="true"
                ></i>
              </Link>

              {/* FIGMA — COMING SOON */}
              <button
                type="button"
                className="projects-explore-button projects-explore-disabled"
                disabled
                title={t.figmaUnavailable}
                aria-disabled="true"
              >
                <i className="bi bi-palette" aria-hidden="true"></i>
                {t.figmaComingSoon}
                <i className="bi bi-lock" aria-hidden="true"></i>
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* ===================================
          EDUCATION
      =================================== */}

      <section id="education" className="content-section section-alt">
        <div className="container">

          <h2 className="section-title">
            {t.education}
          </h2>

          <p className="section-intro">
            {t.educationDesc}
          </p>

          <div className="education-grid">
            {t.educationItems.map((item) => (
              <article className="education-card" key={item.name}>
                <div
                  className="education-logo-wrap"
                  data-short-name={item.logoShort}
                  aria-label={item.logoAlt}
                >
                  <img
                    src={item.logo}
                    alt={item.logoAlt}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                      event.currentTarget.parentElement.classList.add('education-logo-fallback')
                    }}
                  />
                </div>

                <div className="education-content">
                  <span className="education-level">{item.level}</span>
                  <h3>{item.name}</h3>
                  <p className="education-program">{item.program}</p>
                  <span className="education-qualification">
                    <i className="bi bi-patch-check-fill" aria-hidden="true"></i>
                    {item.qualification}
                  </span>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ===================================
          CERTIFICATES & ACHIEVEMENTS
      =================================== */}

      <section id="certificates" className="content-section">
        <div className="container">

          <h2 className="section-title">
            {t.certificates}
          </h2>

          <p className="section-intro">
            {t.certificatesDesc}
          </p>

          <div className="certificates-count">
            <i className="bi bi-award-fill" aria-hidden="true"></i>
            <span>{t.certificatesCount}</span>
          </div>

          <div className="certificate-filters" role="group" aria-label={lang === 'id' ? 'Filter sertifikat' : 'Certificate filters'}>
            {certificateFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`certificate-filter-button ${certificateFilter === filter.id ? 'active' : ''}`}
                onClick={() => setCertificateFilter(filter.id)}
                aria-pressed={certificateFilter === filter.id}
              >
                {t[filter.labelKey]}
              </button>
            ))}
          </div>

          {filteredCertificates.length > 0 ? (
            <div className="certificates-grid">
              {filteredCertificates.map((certificate) => (
                <article className="certificate-card" key={certificate.id}>
                  <a
                    className="certificate-preview"
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.viewCertificate}: ${certificate.title[lang]}`}
                  >
                    <img
                      src={certificate.preview}
                      alt={`${lang === 'id' ? 'Pratinjau sertifikat' : 'Certificate preview'}: ${certificate.title[lang]}`}
                      loading="lazy"
                    />
                    <span className="certificate-preview-overlay">
                      <i className="bi bi-eye-fill" aria-hidden="true"></i>
                    </span>
                  </a>

                  <div className="certificate-content">
                    <span className="certificate-category">
                      {certificate.category[lang]}
                    </span>
                    <h3>{certificate.title[lang]}</h3>

                    <div className="certificate-details">
                      <p>
                        <i className="bi bi-calendar3" aria-hidden="true"></i>
                        <span>{certificate.date[lang]}</span>
                      </p>
                      <p>
                        <i className="bi bi-building" aria-hidden="true"></i>
                        <span>{certificate.issuer}</span>
                      </p>
                    </div>

                    <a
                      className="certificate-view-button"
                      href={certificate.file}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-file-earmark-pdf" aria-hidden="true"></i>
                      {t.viewCertificate}
                      <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="certificate-empty">{t.certificateEmpty}</p>
          )}

        </div>
      </section>

      {/* ===================================
          CONTACT
      =================================== */}

      <section id="contact" className="content-section section-alt">
        <div className="container">

          <h2 className="section-title">
            {t.contact}
          </h2>

          <p className="section-intro">
            {t.contactDesc}
          </p>

          <div className="contact-box">

            <p>
              <i className="bi bi-envelope-fill"></i>
              <strong>Email:</strong>{' '}
              <a href="mailto:revaldyramadhani6824@gmail.com">
                revaldyramadhani6824@gmail.com
              </a>
            </p>

            {WHATSAPP_CONFIGURED && (
              <p className="contact-whatsapp-row">
                <i className="bi bi-whatsapp"></i>
                <strong>WhatsApp:</strong>{' '}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hubungi saya melalui WhatsApp
                </a>
              </p>
            )}

            <p>
              <i className="bi bi-github"></i>
              <strong>GitHub:</strong>{' '}
              <a
                href="https://github.com/revaldyramadhanidev"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/revaldyramadhanidev
              </a>
            </p>

            <p className="contact-linkedin-row">
              <i className="bi bi-linkedin"></i>
              <strong>LinkedIn:</strong>{' '}
              <a
                href="https://www.linkedin.com/in/revaldy-ramadhani-750588457/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buka profil LinkedIn Revaldy Ramadhani"
              >
                linkedin.com/in/revaldy-ramadhani-750588457
              </a>
            </p>

          </div>
        </div>
      </section>

      {/* ===================================
          FOOTER
      =================================== */}

      <footer className="site-footer">
        <div className="container footer-inner">

          <p>
            © {new Date().getFullYear()} Revaldy Ramadhani
          </p>

          <a href="#home">
            {t.backToTop}
          </a>

        </div>
      </footer>

    </main>
  )
}

export default FullPortfolio
