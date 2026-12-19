import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './RestoPreview.css'

const imageBasePath = '/assets/img/resto'

const githubUrl =
  'https://github.com/revaldyramadhanidev/bildy-resto'

// =========================================
// TRANSLATIONS
// =========================================

const translations = {
  id: {
    portfolio: 'Portfolio',
    websiteProjects: 'Proyek Website',
    back: 'Kembali ke Proyek Website',

    eyebrow: 'PREVIEW PROYEK WEBSITE',
    description:
      'Dokumentasi tampilan aplikasi manajemen restoran RevBil Resto berdasarkan hak akses Admin dan Pelanggan.',

    sourceCode: 'Lihat Source Code',
    exploreFeatures: 'Jelajahi Fitur',

    demoNotice:
      'Halaman ini merupakan galeri dokumentasi tampilan aplikasi, bukan aplikasi restoran yang sedang berjalan.',

    admin: 'Admin',
    customer: 'Pelanggan',
    adminDescription: 'Administrasi dan operasional restoran',
    customerDescription: 'Pemilihan menu dan proses pemesanan',

    database: 'MySQL',
    databaseDescription: 'Penyimpanan data',
    backend: 'PHP Native',
    backendDescription: 'Teknologi backend',

    galleryEyebrow: 'DOKUMENTASI BERDASARKAN ROLE',
    galleryTitle: 'Jelajahi Tampilan Aplikasi',
    galleryDescription:
      'Pilih kategori pengguna untuk melihat dokumentasi halaman dan fitur RevBil Resto.',

    screenshots: 'screenshot',
    viewImage: 'Lihat gambar',
    imageUnavailable: 'Screenshot tidak tersedia',
    preview: 'Preview',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    close: 'Tutup',

    projectInformation: 'INFORMASI PROYEK',
    projectHeading: 'Mendukung operasional restoran dalam satu sistem',
    projectDescription:
      'RevBil Resto merupakan aplikasi web untuk mendukung pengelolaan restoran, mulai dari pengelolaan menu dan stok, manajemen meja, pemesanan pelanggan, konfirmasi pembayaran, hingga laporan penjualan dan struk transaksi.',

    fullSourceCode: 'Lihat Seluruh Source Code',
    footer: 'Resto · Proyek Website',
  },

  en: {
    portfolio: 'Portfolio',
    websiteProjects: 'Website Projects',
    back: 'Back to Website Projects',

    eyebrow: 'WEBSITE PROJECT PREVIEW',
    description:
      'A visual showcase of the RevBil Resto restaurant management application, organized by Admin and Customer access.',

    sourceCode: 'View Source Code',
    exploreFeatures: 'Explore Features',

    demoNotice:
      'This page is an application screenshot gallery, not a live restaurant application.',

    admin: 'Admin',
    customer: 'Customer',
    adminDescription: 'Restaurant administration and operations',
    customerDescription: 'Menu browsing and ordering workflow',

    database: 'MySQL',
    databaseDescription: 'Data storage',
    backend: 'PHP Native',
    backendDescription: 'Backend technology',

    galleryEyebrow: 'DOCUMENTATION BY USER ROLE',
    galleryTitle: 'Explore Application Screens',
    galleryDescription:
      'Select a user category to explore the RevBil Resto pages and features.',

    screenshots: 'screenshots',
    viewImage: 'View image',
    imageUnavailable: 'Screenshot unavailable',
    preview: 'Preview',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',

    projectInformation: 'PROJECT INFORMATION',
    projectHeading: 'Restaurant operations in one system',
    projectDescription:
      'RevBil Resto is a web application designed to support restaurant operations, including menu and inventory management, table management, customer ordering, payment confirmation, sales reports, and transaction receipts.',

    fullSourceCode: 'View Full Source Code',
    footer: 'Resto · Website Project',
  },
}

// =========================================
// SCREENSHOT DATA
// Original filenames from the uploaded ZIP
// =========================================

const screenshotGroups = [
  {
    id: 'admin',
    folder: 'Admin',
    icon: 'bi-shield-check',

    name: {
      id: 'Admin',
      en: 'Admin',
    },

    description: {
      id: 'Pengelolaan menu, stok, meja, pembayaran, dan laporan operasional restoran.',
      en: 'Management of menus, inventory, tables, payments, and restaurant operational reports.',
    },

    features: [
      {
        filename: 'Dashboard_admin1.png',
        icon: 'bi-speedometer2',
        title: { id: 'Dashboard Admin 1', en: 'Admin Dashboard 1' },
      },
      {
        filename: 'Dashboard_admin2.png',
        icon: 'bi-speedometer2',
        title: { id: 'Dashboard Admin 2', en: 'Admin Dashboard 2' },
      },
      {
        filename: 'Dashboard_admin3.png',
        icon: 'bi-speedometer2',
        title: { id: 'Dashboard Admin 3', en: 'Admin Dashboard 3' },
      },
      {
        filename: 'Kelolamenu_admin1.png',
        icon: 'bi-egg-fried',
        title: { id: 'Kelola Menu 1', en: 'Menu Management 1' },
      },
      {
        filename: 'Kelolamenu_admin2.png',
        icon: 'bi-egg-fried',
        title: { id: 'Kelola Menu 2', en: 'Menu Management 2' },
      },
      {
        filename: 'Konfirmasipembayaran_admin1.png',
        icon: 'bi-cash-coin',
        title: { id: 'Konfirmasi Pembayaran 1', en: 'Payment Confirmation 1' },
      },
      {
        filename: 'Konfirmasipembayaran_admin2.png',
        icon: 'bi-cash-coin',
        title: { id: 'Konfirmasi Pembayaran 2', en: 'Payment Confirmation 2' },
      },
      {
        filename: 'Manajemenmeja_admin.png',
        icon: 'bi-grid-3x3',
        title: { id: 'Manajemen Meja', en: 'Table Management' },
      },
      {
        filename: 'Kelolastok_admin1.png',
        icon: 'bi-box-seam',
        title: { id: 'Kelola Stok 1', en: 'Inventory Management 1' },
      },
      {
        filename: 'Kelolastok_admin2.png',
        icon: 'bi-box-seam',
        title: { id: 'Kelola Stok 2', en: 'Inventory Management 2' },
      },
      {
        filename: 'Kelolastok_admin3.png',
        icon: 'bi-box-seam',
        title: { id: 'Kelola Stok 3', en: 'Inventory Management 3' },
      },
      {
        filename: 'Kelolastok_admin4.png',
        icon: 'bi-box-seam',
        title: { id: 'Kelola Stok 4', en: 'Inventory Management 4' },
      },
      {
        filename: 'Laporan_admin1.png',
        icon: 'bi-bar-chart-line',
        title: { id: 'Laporan Penjualan 1', en: 'Sales Report 1' },
      },
      {
        filename: 'Laporan_admin2.png',
        icon: 'bi-bar-chart-line',
        title: { id: 'Laporan Penjualan 2', en: 'Sales Report 2' },
      },
      {
        filename: 'Laporan_admin3.png',
        icon: 'bi-bar-chart-line',
        title: { id: 'Laporan Penjualan 3', en: 'Sales Report 3' },
      },
      {
        filename: 'Struk_admin1.png',
        icon: 'bi-receipt',
        title: { id: 'Detail Struk Pesanan 1', en: 'Order Receipt Details 1' },
      },
      {
        filename: 'Struk_admin2.png',
        icon: 'bi-receipt',
        title: { id: 'Detail Struk Pesanan 2', en: 'Order Receipt Details 2' },
      },
    ],
  },

  {
    id: 'customer',
    folder: 'Pelanggan',
    icon: 'bi-person-badge',

    name: {
      id: 'Pelanggan',
      en: 'Customer',
    },

    description: {
      id: 'Pengalaman pelanggan dalam melihat menu, memilih meja, memeriksa pesanan, dan menyimpan struk.',
      en: 'Customer workflow for browsing menus, choosing a table, reviewing orders, and accessing receipts.',
    },

    features: [
      {
        filename: 'Dashboard_pelanggan1.png',
        icon: 'bi-house',
        title: { id: 'Beranda Pelanggan 1', en: 'Customer Home 1' },
      },
      {
        filename: 'Dashboard_pelanggan2.png',
        icon: 'bi-menu-button-wide',
        title: { id: 'Pemilihan Menu 1', en: 'Menu Selection 1' },
      },
      {
        filename: 'Dashboard_pelanggan3.png',
        icon: 'bi-menu-button-wide',
        title: { id: 'Pemilihan Menu 2', en: 'Menu Selection 2' },
      },
      {
        filename: 'Pemesanmeja_pelanggan1.png',
        icon: 'bi-grid-3x3',
        title: { id: 'Pemilihan Meja 1', en: 'Table Selection 1' },
      },
      {
        filename: 'Pemesanmeja_pelanggan2.png',
        icon: 'bi-grid-3x3',
        title: { id: 'Pemilihan Meja 2', en: 'Table Selection 2' },
      },
      {
        filename: 'Rincianpesanan_pelanggan1.png',
        icon: 'bi-receipt',
        title: { id: 'Rincian Pesanan 1', en: 'Order Details 1' },
      },
      {
        filename: 'Rincianpesanan_pelanggan2.png',
        icon: 'bi-receipt',
        title: { id: 'Rincian Pesanan 2', en: 'Order Details 2' },
      },
      {
        filename: 'Rincianpesanan_pelanggan3.png',
        icon: 'bi-receipt',
        title: { id: 'Rincian Pesanan 3', en: 'Order Details 3' },
      },
      {
        filename: 'Struk_pelanggan1.png',
        icon: 'bi-ticket-perforated',
        title: { id: 'Struk Pemesanan 1', en: 'Order Receipt 1' },
      },
      {
        filename: 'Struk_pelanggan2.png',
        icon: 'bi-ticket-perforated',
        title: { id: 'Struk Pemesanan 2', en: 'Order Receipt 2' },
      },
    ],
  },
]

// =========================================
// IMAGE PATH
// =========================================

function getImagePath(folder, filename) {
  return `${imageBasePath}/${folder}/${filename}`
}

// =========================================
// SCREENSHOT CARD
// =========================================

function ScreenshotCard({
  feature,
  folder,
  index,
  role,
  lang,
  t,
  onOpen,
}) {
  const [imageError, setImageError] = useState(false)

  const title = feature.title[lang] || feature.title.id
  const image = getImagePath(folder, feature.filename)

  return (
    <article className="resto-shot-card">

      {/* CARD HEADER */}
      <div className="resto-shot-top">
        <span className="resto-shot-number">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="resto-shot-icon">
          <i className={`bi ${feature.icon}`} aria-hidden="true"></i>
        </span>
      </div>

      {/* SCREENSHOT */}
      <button
        type="button"
        className={`resto-shot-image-button ${
          imageError ? 'image-error' : ''
        }`}
        onClick={onOpen}
        aria-label={`${t.viewImage}: ${title}`}
      >
        {!imageError && (
          <img
            src={image}
            alt={`${title} - ${role}`}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        )}

        {imageError && (
          <span className="resto-shot-image-fallback">
            <i className="bi bi-image" aria-hidden="true"></i>
            <span>{t.imageUnavailable}</span>
          </span>
        )}

        {!imageError && (
          <span className="resto-shot-zoom" aria-hidden="true">
            <i className="bi bi-arrows-fullscreen"></i>
          </span>
        )}
      </button>

      {/* CARD CONTENT */}
      <div className="resto-shot-content">

        <h3>{title}</h3>

        <span className="resto-shot-role">
          {role}
        </span>

        <button
          type="button"
          className="resto-shot-preview-button"
          onClick={onOpen}
          disabled={imageError}
        >
          <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
          {t.preview}
        </button>

      </div>
    </article>
  )
}

// =========================================
// RESTO PREVIEW PAGE
// =========================================

function RestoPreview() {
  const { lang } = useLanguage()
  const t = translations[lang] || translations.id

  const project = projectData.resto || {}

  const localizedProject = {
    ...project,
    ...(project.translations?.[lang] || {}),
  }

  const [activeRole, setActiveRole] = useState('admin')
  const [activeImageIndex, setActiveImageIndex] = useState(null)

  const activeGroup =
    screenshotGroups.find((group) => group.id === activeRole) ||
    screenshotGroups[0]

  const activeFeatures = activeGroup.features

  const activeFeature =
    activeImageIndex !== null
      ? activeFeatures[activeImageIndex]
      : null

  const activeImage = activeFeature
    ? getImagePath(activeGroup.folder, activeFeature.filename)
    : null

  const activeTitle = activeFeature
    ? activeFeature.title[lang] || activeFeature.title.id
    : ''

  const roleLabel =
    activeGroup.name[lang] || activeGroup.name.id

  // =======================================
  // LIGHTBOX CONTROLS
  // =======================================

  const closeLightbox = () => {
    setActiveImageIndex(null)
  }

  const showPreviousImage = () => {
    setActiveImageIndex((current) =>
      current === null
        ? null
        : (current - 1 + activeFeatures.length) %
          activeFeatures.length
    )
  }

  const showNextImage = () => {
    setActiveImageIndex((current) =>
      current === null
        ? null
        : (current + 1) % activeFeatures.length
    )
  }

  useEffect(() => {
    if (activeImageIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') showPreviousImage()
      if (event.key === 'ArrowRight') showNextImage()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }

    // The active role determines the current lightbox collection.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeImageIndex, activeRole])

  // =======================================
  // TECHNOLOGIES
  // =======================================

  const technologies =
    project.technologies?.length > 0
      ? project.technologies
      : ['PHP Native', 'MySQL', 'Bootstrap']

  // =======================================
  // RENDER
  // =======================================

  return (
    <main className="resto-preview-page">

      {/* NAVBAR */}
      <nav className="resto-preview-navbar">
        <div className="resto-preview-container resto-navbar-inner">

          <Link to="/" className="resto-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <div className="resto-navbar-links">
            <Link to="/">{t.portfolio}</Link>
            <Link to="/website">{t.websiteProjects}</Link>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="resto-preview-hero">
        <div className="resto-preview-container">

          <Link to="/website" className="resto-back-link">
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            {t.back}
          </Link>

          <div className="resto-hero-content">

            <span className="resto-eyebrow">
              <i className="bi bi-shop" aria-hidden="true"></i>
              {t.eyebrow}
            </span>

            <h1>{localizedProject.name || 'Resto'}</h1>

            <p className="resto-hero-description">
              {translations[lang].description}
            </p>

            <div className="resto-tech-list">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="resto-hero-actions">

              <a
                href={project.githubUrl || githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resto-button resto-button-champagne"
              >
                <i className="bi bi-github" aria-hidden="true"></i>
                {t.sourceCode}
              </a>

              <a
                href="#resto-gallery"
                className="resto-button resto-button-outline"
              >
                {t.exploreFeatures}
                <i className="bi bi-arrow-down" aria-hidden="true"></i>
              </a>

            </div>

            <p className="resto-demo-notice">
              <i className="bi bi-info-circle" aria-hidden="true"></i>
              {t.demoNotice}
            </p>

          </div>

          {/* PROJECT OVERVIEW */}
          <div className="resto-overview">

            <div className="resto-overview-item">
              <i className="bi bi-shield-check" aria-hidden="true"></i>
              <div>
                <strong>{t.admin}</strong>
                <span>{t.adminDescription}</span>
              </div>
            </div>

            <div className="resto-overview-item">
              <i className="bi bi-person-badge" aria-hidden="true"></i>
              <div>
                <strong>{t.customer}</strong>
                <span>{t.customerDescription}</span>
              </div>
            </div>

            <div className="resto-overview-item">
              <i className="bi bi-database" aria-hidden="true"></i>
              <div>
                <strong>{t.database}</strong>
                <span>{t.databaseDescription}</span>
              </div>
            </div>

            <div className="resto-overview-item">
              <i className="bi bi-code-slash" aria-hidden="true"></i>
              <div>
                <strong>{t.backend}</strong>
                <span>{t.backendDescription}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SCREENSHOT GALLERY */}
      <section
        className="resto-gallery-section"
        id="resto-gallery"
      >
        <div className="resto-preview-container">

          <div className="resto-role-tabs" role="tablist" aria-label={t.galleryTitle}>

            {screenshotGroups.map((group) => {
              const active = activeRole === group.id

              return (
                <button
                  type="button"
                  key={group.id}
                  id={`resto-tab-${group.id}`}
                  role="tab"
                  aria-selected={active}
                  aria-controls="resto-gallery-panel"
                  className={`resto-role-tab ${
                    active ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setActiveRole(group.id)
                    setActiveImageIndex(null)
                  }}
                >
                  <i className={`bi ${group.icon}`} aria-hidden="true"></i>
                  <span>{t[group.id === 'admin' ? 'admin' : 'customer']}</span>
                  <small>{group.features.length}</small>
                </button>
              )
            })}

          </div>

          <div
            className="resto-gallery-panel"
            id="resto-gallery-panel"
            role="tabpanel"
            aria-labelledby={`resto-tab-${activeGroup.id}`}
          >

            <div className="resto-gallery-heading">

              <span className="resto-eyebrow">
                {activeGroup.name[lang] || activeGroup.name.id}
              </span>

              <h2>
                {lang === 'en'
                  ? `${roleLabel} Panel Preview`
                  : `Preview Panel ${roleLabel}`}
              </h2>

              <p>
                {activeGroup.description[lang] ||
                  activeGroup.description.id}
              </p>

              <span className="resto-gallery-count">
                {activeFeatures.length} {t.screenshots}
              </span>

            </div>

            {/* SCREENSHOT GRID */}
            <div className="resto-screenshot-grid">

              {activeFeatures.map((feature, index) => (
                <ScreenshotCard
                  key={`${activeGroup.id}-${feature.filename}`}
                  feature={feature}
                  folder={activeGroup.folder}
                  index={index}
                  role={roleLabel}
                  lang={lang}
                  t={t}
                  onOpen={() => setActiveImageIndex(index)}
                />
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* PROJECT INFORMATION */}
      <section className="resto-project-info">
        <div className="resto-preview-container">

          <div className="resto-info-card">

            <div>
              <span className="resto-eyebrow">
                {t.projectInformation}
              </span>

              <h2>{t.projectHeading}</h2>

              <p>{t.projectDescription}</p>
            </div>

            <a
              href={project.githubUrl || githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resto-button resto-button-champagne"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
              {t.fullSourceCode}
            </a>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="resto-preview-footer">
        <div className="resto-preview-container">

          <span>
            © {new Date().getFullYear()} Revaldy Ramadhani
          </span>

          <span>{t.footer}</span>

        </div>
      </footer>

      {/* IMAGE LIGHTBOX */}
      {activeImage && (
        <div
          className="resto-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.viewImage}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox()
            }
          }}
        >

          <button
            type="button"
            className="resto-lightbox-close"
            onClick={closeLightbox}
            aria-label={t.close}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>

          <button
            type="button"
            className="resto-lightbox-nav resto-lightbox-prev"
            onClick={showPreviousImage}
            aria-label={t.previous}
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          <figure className="resto-lightbox-figure">

            <img
              src={activeImage}
              alt={`${activeTitle} - ${roleLabel}`}
            />

            <figcaption>
              <span>{activeTitle}</span>
              <small>
                {activeImageIndex + 1} / {activeFeatures.length}
              </small>
            </figcaption>

          </figure>

          <button
            type="button"
            className="resto-lightbox-nav resto-lightbox-next"
            onClick={showNextImage}
            aria-label={t.next}
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>

        </div>
      )}

    </main>
  )
}

export default RestoPreview
