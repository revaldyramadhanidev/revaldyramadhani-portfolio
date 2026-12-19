import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './SistemKeuanganPreview.css'

const imageBasePath = '/assets/img/sistem-keuangan'
const githubUrl = 'https://github.com/revaldyramadhanidev/sistem-keuangan'

// =========================================
// TRANSLATIONS
// =========================================

const translations = {
  id: {
    portfolio: 'Portfolio',
    websiteProjects: 'Website Projects',
    back: 'Kembali ke Proyek Website',
    eyebrow: 'PREVIEW PROYEK WEBSITE',
    sourceCode: 'Lihat Source Code',
    exploreFeatures: 'Jelajahi Fitur',
    demoNotice:
      'Halaman ini merupakan dokumentasi tampilan aplikasi, bukan demo Sistem Keuangan yang sedang berjalan.',

    roleCount: '2 Role Pengguna',
    roleCountDescription: 'Pembagian hak akses',
    database: 'MySQL',
    databaseDescription: 'Penyimpanan data',
    backend: 'PHP Native',
    backendDescription: 'Teknologi backend',

    admin: 'Admin',
    user: 'User',
    adminTab: 'SISI ADMIN',
    userTab: 'SISI USER',
    adminHeading: 'Preview Panel Admin',
    userHeading: 'Preview Panel User',
    adminDescription:
      'Dokumentasi halaman untuk pengelolaan pengguna, transaksi, kategori, dan pemantauan laporan keuangan.',
    userDescription:
      'Dokumentasi halaman untuk pencatatan transaksi, pengelolaan keuangan, dan pemantauan laporan pribadi.',

    screenshots: 'Screenshot',
    preview: 'Preview',
    viewImage: 'Lihat screenshot',
    openImage: 'Buka gambar ukuran penuh',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    close: 'Tutup',
    imageUnavailable: 'Gambar tidak tersedia',

    projectInformation: 'INFORMASI PROYEK',
    projectHeading: 'Satu sistem untuk mendukung pengelolaan keuangan',
    projectDescription:
      'Sistem Keuangan membantu pencatatan pemasukan dan pengeluaran, pengelolaan kategori, manajemen pengguna, serta penyajian laporan keuangan. Laporan dilengkapi ringkasan dan visualisasi data, serta mendukung ekspor PDF dan Excel.',
    fullSourceCode: 'Lihat Seluruh Source Code',
    footer: 'Sistem Keuangan · Proyek Website',
  },

  en: {
    portfolio: 'Portfolio',
    websiteProjects: 'Website Projects',
    back: 'Back to Website Projects',
    eyebrow: 'WEBSITE PROJECT PREVIEW',
    sourceCode: 'View Source Code',
    exploreFeatures: 'Explore Features',
    demoNotice:
      'This page is an application screenshot gallery, not a live Financial Management System demo.',

    roleCount: '2 User Roles',
    roleCountDescription: 'Role-based permissions',
    database: 'MySQL',
    databaseDescription: 'Data storage',
    backend: 'PHP Native',
    backendDescription: 'Backend technology',

    admin: 'Admin',
    user: 'User',
    adminTab: 'ADMIN SIDE',
    userTab: 'USER SIDE',
    adminHeading: 'Admin Panel Preview',
    userHeading: 'User Panel Preview',
    adminDescription:
      'Screenshots of user management, transactions, categories, and financial monitoring pages.',
    userDescription:
      'Screenshots of transaction recording, personal financial management, and report pages.',

    screenshots: 'Screenshots',
    preview: 'Preview',
    viewImage: 'View screenshot',
    openImage: 'Open full-size image',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    imageUnavailable: 'Image unavailable',

    projectInformation: 'PROJECT INFORMATION',
    projectHeading: 'One system to support financial management',
    projectDescription:
      'The Financial Management System supports income and expense recording, category management, user administration, and financial reporting. Reports include summaries and data visualization, with PDF and Excel export options.',
    fullSourceCode: 'View Full Source Code',
    footer: 'Financial Management System · Website Project',
  },
}

// =========================================
// SCREENSHOT DATA
// Exact file names from the supplied ZIP.
// Folder structure:
// public/assets/img/sistem-keuangan/{Admin|User}/
// =========================================

const screenshotGroups = [
  {
    id: 'admin',
    folder: 'Admin',
    nameKey: 'admin',
    tabKey: 'adminTab',
    headingKey: 'adminHeading',
    descriptionKey: 'adminDescription',
    icon: 'bi-shield-check',
    files: [
      'Dashboard_admin1.png',
      'Dashboard_admin2.png',
      'Manajemenuser_admin1.png',
      'Manajemenuser_admin2.png',
      'DataTransaksi_admin1.png',
      'DataTransaksi_admin2.png',
      'Kategori_admin.png',
      'Laporan_admin1.png',
      'Laporan_admin2.png',
      'Pengaturan_admin1.png',
      'Pengaturan_admin2.png',
    ],
  },
  {
    id: 'user',
    folder: 'User',
    nameKey: 'user',
    tabKey: 'userTab',
    headingKey: 'userHeading',
    descriptionKey: 'userDescription',
    icon: 'bi-person-badge',
    files: [
      'Dashboard_user1.png',
      'Dashboard_user2.png',
      'Tambahtransaksi_user1.png',
      'Tambahtransaksi_user2.png',
      'Daftartransaksi_user.png',
      'Laporan_user1.png',
      'Laporan_user2.png',
      'Pengaturan_user1.png',
      'Pengaturan_user2.png',
    ],
  },
]

// The display names are generated from the screenshot names.
const screenshotTitles = [
  [/^Dashboard/, 'Dashboard', 'Dashboard'],
  [/^Manajemenuser/, 'Manajemen User', 'User Management'],
  [/^DataTransaksi/, 'Data Transaksi', 'Transaction Records'],
  [/^Kategori/, 'Kategori', 'Categories'],
  [/^Laporan/, 'Laporan', 'Reports'],
  [/^Pengaturan/, 'Pengaturan', 'Settings'],
  [/^Tambahtransaksi/, 'Tambah Transaksi', 'Add Transaction'],
  [/^Daftartransaksi/, 'Daftar Transaksi', 'Transaction List'],
]

function getScreenshotTitle(filename, lang) {
  const baseName = filename.replace(/\.png$/i, '')
  const matched = screenshotTitles.find(([pattern]) => pattern.test(baseName))
  const title = matched ? matched[lang === 'en' ? 2 : 1] : baseName
  const sequence = baseName.match(/(\d+)$/)

  return sequence ? `${title} ${sequence[1]}` : title
}

function getScreenshotPath(folder, filename) {
  return `${imageBasePath}/${folder}/${filename}`
}

// =========================================
// SCREENSHOT CARD
// =========================================

function ScreenshotCard({ screenshot, folder, index, lang, t, roleName, onOpen }) {
  const title = getScreenshotTitle(screenshot, lang)
  const image = getScreenshotPath(folder, screenshot)

  return (
    <article className="finance-shot-card">
      <div className="finance-shot-top">
        <span className="finance-shot-number">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="finance-shot-icon" aria-hidden="true">
          <i className="bi bi-window" />
        </span>
      </div>

      <button
        type="button"
        className="finance-shot-image-button"
        onClick={onOpen}
        aria-label={`${t.viewImage}: ${title}`}
      >
        <img
          src={image}
          alt={`${title} — Sistem Keuangan ${roleName}`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.hidden = true
            event.currentTarget.nextElementSibling?.classList.add('is-visible')
          }}
        />
        <span className="finance-shot-image-fallback">
          <i className="bi bi-image" aria-hidden="true"></i>
          <span>{t.imageUnavailable}</span>
        </span>
        <span className="finance-shot-zoom" aria-hidden="true">
          <i className="bi bi-arrows-fullscreen"></i>
        </span>
      </button>

      <div className="finance-shot-content">
        <h3>{title}</h3>
        <span className="finance-shot-role">{roleName}</span>
        <div className="finance-shot-actions">
          <button
            type="button"
            className="finance-shot-preview-button"
            onClick={onOpen}
          >
            <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
            {t.preview}
          </button>
        </div>
      </div>
    </article>
  )
}

// =========================================
// FINANCIAL SYSTEM PREVIEW PAGE
// Layout follows HRISPreview.jsx.
// =========================================

function SistemKeuanganPreview() {
  const { lang } = useLanguage()
  const t = translations[lang] || translations.id
  const project = projectData['sistem-keuangan']

  const localizedProject = {
    ...project,
    ...(project.translations?.[lang] || {}),
  }

  const [activeRole, setActiveRole] = useState('admin')
  const [activeImageIndex, setActiveImageIndex] = useState(null)

  const activeGroup = useMemo(
    () => screenshotGroups.find((group) => group.id === activeRole) || screenshotGroups[0],
    [activeRole]
  )

  const activeFiles = activeGroup.files
  const activeRoleName = t[activeGroup.nameKey]

  const activeImage = activeImageIndex !== null
    ? getScreenshotPath(activeGroup.folder, activeFiles[activeImageIndex])
    : null

  const activeImageTitle = activeImageIndex !== null
    ? getScreenshotTitle(activeFiles[activeImageIndex], lang)
    : ''

  const totalScreenshots = screenshotGroups.reduce(
    (total, group) => total + group.files.length,
    0
  )

  const closeLightbox = () => setActiveImageIndex(null)

  const showPreviousImage = () => {
    setActiveImageIndex((current) =>
      current === null
        ? null
        : (current - 1 + activeFiles.length) % activeFiles.length
    )
  }

  const showNextImage = () => {
    setActiveImageIndex((current) =>
      current === null
        ? null
        : (current + 1) % activeFiles.length
    )
  }

  useEffect(() => {
    if (activeImageIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveImageIndex(null)
      if (event.key === 'ArrowLeft') {
        setActiveImageIndex((current) =>
          current === null
            ? null
            : (current - 1 + activeFiles.length) % activeFiles.length
        )
      }
      if (event.key === 'ArrowRight') {
        setActiveImageIndex((current) =>
          current === null
            ? null
            : (current + 1) % activeFiles.length
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeImageIndex, activeFiles.length])

  const sourceUrl = project.githubUrl || githubUrl

  return (
    <main className="finance-preview-page">
      {/* NAVBAR */}
      <nav className="finance-preview-navbar">
        <div className="finance-preview-container finance-navbar-inner">
          <Link to="/" className="finance-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <div className="finance-navbar-links">
            <Link to="/">{t.portfolio}</Link>
            <Link to="/website">{t.websiteProjects}</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="finance-preview-hero">
        <div className="finance-preview-container">
          <Link to="/website" className="finance-back-link">
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            {t.back}
          </Link>

          <div className="finance-hero-content">
            <span className="finance-eyebrow">
              <i className="bi bi-window-stack" aria-hidden="true"></i>
              {t.eyebrow}
            </span>

            <h1>{localizedProject.name}</h1>

            <p className="finance-hero-description">
              {localizedProject.subtitle || localizedProject.description}
            </p>

            <div className="finance-tech-list">
              {(project.technologies || []).map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="finance-hero-actions">
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="finance-button finance-button-gold"
              >
                <i className="bi bi-github" aria-hidden="true"></i>
                {t.sourceCode}
              </a>

              <a
                href="#finance-gallery"
                className="finance-button finance-button-outline"
              >
                {t.exploreFeatures}
                <i className="bi bi-arrow-down" aria-hidden="true"></i>
              </a>
            </div>

            <p className="finance-demo-notice">
              <i className="bi bi-info-circle" aria-hidden="true"></i>
              {t.demoNotice}
            </p>
          </div>

          {/* PROJECT OVERVIEW */}
          <div className="finance-overview">
            <div className="finance-overview-item">
              <i className="bi bi-people" aria-hidden="true"></i>
              <div>
                <strong>{t.roleCount}</strong>
                <span>{t.roleCountDescription}</span>
              </div>
            </div>
            <div className="finance-overview-item">
              <i className="bi bi-images" aria-hidden="true"></i>
              <div>
                <strong>{totalScreenshots} {t.screenshots}</strong>
                <span>{lang === 'en' ? 'Application documentation' : 'Dokumentasi aplikasi'}</span>
              </div>
            </div>
            <div className="finance-overview-item">
              <i className="bi bi-database" aria-hidden="true"></i>
              <div>
                <strong>{t.database}</strong>
                <span>{t.databaseDescription}</span>
              </div>
            </div>
            <div className="finance-overview-item">
              <i className="bi bi-code-slash" aria-hidden="true"></i>
              <div>
                <strong>{t.backend}</strong>
                <span>{t.backendDescription}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROLE NAVIGATION + ACTIVE SCREENSHOT GALLERY */}
      <section className="finance-gallery-section" id="finance-gallery">
        <div className="finance-preview-container">
          <div className="finance-role-tabs" role="tablist" aria-label="Financial system roles">
            {screenshotGroups.map((group) => {
              const active = activeRole === group.id

              return (
                <button
                  type="button"
                  key={group.id}
                  role="tab"
                  id={`finance-tab-${group.id}`}
                  aria-selected={active}
                  aria-controls="finance-screenshot-panel"
                  className={`finance-role-tab ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveRole(group.id)
                    setActiveImageIndex(null)
                  }}
                >
                  <span className="finance-role-tab-main">
                    <i className={`bi ${group.icon}`} aria-hidden="true"></i>
                    <span>{t[group.nameKey]}</span>
                  </span>
                  <span className="finance-role-tab-count">{group.files.length}</span>
                </button>
              )
            })}
          </div>

          <div
            className="finance-gallery-panel"
            id="finance-screenshot-panel"
            role="tabpanel"
            aria-labelledby={`finance-tab-${activeGroup.id}`}
          >
            <div className="finance-section-heading">
              <span className="finance-eyebrow">{t[activeGroup.tabKey]}</span>
              <h2>{t[activeGroup.headingKey]}</h2>
              <p>{t[activeGroup.descriptionKey]}</p>
              <span className="finance-section-count">
                {activeFiles.length} {t.screenshots}
              </span>
            </div>

            <div className="finance-screenshot-grid" key={activeRole}>
              {activeFiles.map((filename, index) => (
                <ScreenshotCard
                  key={`${activeGroup.folder}-${filename}`}
                  screenshot={filename}
                  folder={activeGroup.folder}
                  index={index}
                  lang={lang}
                  t={t}
                  roleName={activeRoleName}
                  onOpen={() => setActiveImageIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT INFORMATION */}
      <section className="finance-project-info">
        <div className="finance-preview-container">
          <div className="finance-info-card">
            <div>
              <span className="finance-eyebrow">{t.projectInformation}</span>
              <h2>{t.projectHeading}</h2>
              <p>{t.projectDescription}</p>
            </div>

            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="finance-button finance-button-gold"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
              {t.fullSourceCode}
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="finance-preview-footer">
        <div className="finance-preview-container">
          <span>© {new Date().getFullYear()} Revaldy Ramadhani</span>
          <span>{t.footer}</span>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {activeImage && (
        <div
          className="finance-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.openImage}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="finance-lightbox-close"
            onClick={closeLightbox}
            aria-label={t.close}
            title={t.close}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>

          <button
            type="button"
            className="finance-lightbox-nav"
            onClick={(event) => {
              event.stopPropagation()
              showPreviousImage()
            }}
            aria-label={t.previous}
            title={t.previous}
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          <figure
            className="finance-lightbox-figure"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={`${activeImageTitle} — Sistem Keuangan ${activeRoleName}`}
            />
            <figcaption>
              <span>{activeImageTitle}</span>
              <small>
                {String(activeImageIndex + 1).padStart(2, '0')} / {String(activeFiles.length).padStart(2, '0')}
              </small>
            </figcaption>
          </figure>

          <button
            type="button"
            className="finance-lightbox-nav"
            onClick={(event) => {
              event.stopPropagation()
              showNextImage()
            }}
            aria-label={t.next}
            title={t.next}
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </main>
  )
}

export default SistemKeuanganPreview
