import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './HRISPreview.css'

const imageBasePath = '/assets/img/hris_app'
const githubUrl = 'https://github.com/revaldyramadhanidev/hris_app'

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
      'Halaman ini merupakan dokumentasi tampilan aplikasi, bukan demo HRIS yang sedang berjalan.',

    roleCount: '4 Role Pengguna',
    roleCountDescription: 'Pembagian hak akses',
    screenshotCount: '64 Screenshot',
    screenshotCountDescription: 'Dokumentasi aplikasi',
    database: 'MySQL',
    databaseDescription: 'Penyimpanan data',
    backend: 'PHP Native',
    backendDescription: 'Teknologi backend',

    superadmin: 'Superadmin',
    hrd: 'HRD',
    manager: 'Manager',
    employee: 'Karyawan',

    superadminTab: 'SISI SUPERADMIN',
    hrdTab: 'SISI HRD',
    managerTab: 'SISI MANAGER',
    employeeTab: 'SISI KARYAWAN',

    superadminHeading: 'Preview Panel Superadmin',
    hrdHeading: 'Preview Panel HRD',
    managerHeading: 'Preview Panel Manager',
    employeeHeading: 'Preview Panel Karyawan',

    superadminDescription:
      'Dokumentasi halaman untuk administrasi utama dan pemantauan seluruh sistem HRIS.',
    hrdDescription:
      'Dokumentasi halaman untuk pengelolaan data karyawan dan administrasi sumber daya manusia.',
    managerDescription:
      'Dokumentasi halaman untuk pemantauan informasi karyawan dan proses persetujuan.',
    employeeDescription:
      'Dokumentasi halaman layanan mandiri yang digunakan karyawan.',

    screenshot: 'Screenshot',
    screenshots: 'Screenshots',
    preview: 'Preview',
    viewImage: 'Lihat screenshot',
    openImage: 'Buka gambar ukuran penuh',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    close: 'Tutup',
    imageUnavailable: 'Gambar tidak tersedia',

    projectInformation: 'INFORMASI PROYEK',
    projectHeading: 'Satu sistem untuk mendukung pengelolaan SDM',
    projectDescription:
      'HRIS mengintegrasikan pengelolaan data karyawan, absensi, pengajuan cuti, penggajian, dan pemantauan aktivitas dengan pembagian akses berdasarkan peran pengguna.',
    fullSourceCode: 'Lihat Seluruh Source Code',
    footer: 'HRIS · Proyek Website',
  },

  en: {
    portfolio: 'Portfolio',
    websiteProjects: 'Website Projects',
    back: 'Back to Website Projects',
    eyebrow: 'WEBSITE PROJECT PREVIEW',
    sourceCode: 'View Source Code',
    exploreFeatures: 'Explore Features',
    demoNotice:
      'This page is an application documentation gallery, not a live HRIS demo.',

    roleCount: '4 User Roles',
    roleCountDescription: 'Role-based permissions',
    screenshotCount: '64 Screenshots',
    screenshotCountDescription: 'Application documentation',
    database: 'MySQL',
    databaseDescription: 'Data storage',
    backend: 'PHP Native',
    backendDescription: 'Backend technology',

    superadmin: 'Superadmin',
    hrd: 'HRD',
    manager: 'Manager',
    employee: 'Employee',

    superadminTab: 'SUPERADMIN SIDE',
    hrdTab: 'HRD SIDE',
    managerTab: 'MANAGER SIDE',
    employeeTab: 'EMPLOYEE SIDE',

    superadminHeading: 'Superadmin Panel Preview',
    hrdHeading: 'HRD Panel Preview',
    managerHeading: 'Manager Panel Preview',
    employeeHeading: 'Employee Panel Preview',

    superadminDescription:
      'Screenshots of the main administration and HRIS system monitoring pages.',
    hrdDescription:
      'Screenshots of employee data management and human resource administration pages.',
    managerDescription:
      'Screenshots of employee information monitoring and approval pages.',
    employeeDescription:
      'Screenshots of the self-service pages available to employees.',

    screenshot: 'Screenshot',
    screenshots: 'Screenshots',
    preview: 'Preview',
    viewImage: 'View screenshot',
    openImage: 'Open full-size image',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    imageUnavailable: 'Image unavailable',

    projectInformation: 'PROJECT INFORMATION',
    projectHeading: 'One system to support human resource management',
    projectDescription:
      'HRIS integrates employee records, attendance, leave requests, payroll, and activity monitoring with access separated by user role.',
    fullSourceCode: 'View Full Source Code',
    footer: 'HRIS · Website Project',
  },
}

// =========================================
// SCREENSHOT DATA
// File names match the uploaded ZIP exactly.
// Place each role folder inside:
// public/assets/img/hris_app/{Role}/
// =========================================

const screenshotGroups = [
  {
    id: 'superadmin',
    folder: 'SuperAdmin',
    nameKey: 'superadmin',
    tabKey: 'superadminTab',
    headingKey: 'superadminHeading',
    descriptionKey: 'superadminDescription',
    icon: 'bi-shield-check',
    files: [
      'DashboardSA_1.png',
      'DashboardSA_2.png',
      'DashboardSA_3.png',
      'DashboardSA_4.png',
      'DataKaryawanSA_1.png',
      'DataKaryawanSA_2.png',
      'AbsensiSA_1.png',
      'AbsensiSA_2.png',
      'QRAbsensiSA.png',
      'PenggajianSA_1.png',
      'PenggajianSA_2.png',
      'SlipGajiSA.png',
      'CutiSA_1.png',
      'CutiSA_2.png',
      'ScanQRAbsenSA.png',
      'AprovalCutiSA.png',
      'ManajemenUserSA_1.png',
      'ManajemenUserSA_2.png',
      'RekapBulananSA.png',
      'NotifikasiSA.png',
      'ProfilSayaSA.png',
      'EditProfilSA.png',
      'LogAktivitasSA_1.png',
      'LogAktivitasSA_2.png',
    ],
  },
  {
    id: 'hrd',
    folder: 'HRD',
    nameKey: 'hrd',
    tabKey: 'hrdTab',
    headingKey: 'hrdHeading',
    descriptionKey: 'hrdDescription',
    icon: 'bi-people',
    files: [
      'DashboardHRD_1.png',
      'DashboardHRD_2.png',
      'DashboardHRD_3.png',
      'DataKaryawanHRD_1.png',
      'DataKaryawanHRD_2.png',
      'AbsensiHRD_1.png',
      'AbsensiHRD_2.png',
      'QRAbsensiHRD.png',
      'PenggajianHRD_1.png',
      'PenggajianHRD_2.png',
      'CutiHRD_1.png',
      'CutiHRD_2.png',
      'AproveCutiHRD.png',
      'RekapBulananHRD.png',
      'NotifikasiHRD.png',
      'ProfilSayaHRD.png',
      'EditProfilHRD.png',
      'LogAktivitasHRD_1.png',
      'LogAktivitasHRD_2.png',
    ],
  },
  {
    id: 'manager',
    folder: 'Manager',
    nameKey: 'manager',
    tabKey: 'managerTab',
    headingKey: 'managerHeading',
    descriptionKey: 'managerDescription',
    icon: 'bi-briefcase',
    files: [
      'DashboardManager_1.png',
      'DashboardManager_2.png',
      'DashboardManager_3.png',
      'DataKaryawanManager_1.png',
      'DataKaryawanManager_2.png',
      'AbsensiManager_1.png',
      'AbsensiManager_2.png',
      'ApprovalCutiManager_1.png',
      'ApprovalCutiManager_2.png',
      'RekapBulananManager.png',
      'NotifikasiManager.png',
      'ProfilSayaManager.png',
      'EditProfilManager.png',
    ],
  },
  {
    id: 'employee',
    folder: 'Karyawan',
    nameKey: 'employee',
    tabKey: 'employeeTab',
    headingKey: 'employeeHeading',
    descriptionKey: 'employeeDescription',
    icon: 'bi-person-badge',
    files: [
      'DashboardK_1.png',
      'DashboardK_2.png',
      'DashboardK_3.png',
      'AjukanCutiK_1.png',
      'AjukanCutiK_2.png',
      'NotifikasiK.png',
      'ProfilSayaK.png',
      'EditProfilK.png',
    ],
  },
]

const screenshotTitles = [
  [/^Absensi/, 'Absensi', 'Attendance'],
  [/^(AprovalCuti|AproveCuti|ApprovalCuti)/, 'Persetujuan Cuti', 'Leave Approval'],
  [/^(Cuti|AjukanCuti)/, 'Pengajuan Cuti', 'Leave Requests'],
  [/^Dashboard/, 'Dashboard', 'Dashboard'],
  [/^DataKaryawan/, 'Data Karyawan', 'Employee Data'],
  [/^EditProfil/, 'Edit Profil', 'Edit Profile'],
  [/^LogAktivitas/, 'Log Aktivitas', 'Activity Log'],
  [/^ManajemenUser/, 'Manajemen User', 'User Management'],
  [/^Notifikasi/, 'Notifikasi', 'Notifications'],
  [/^Penggajian/, 'Penggajian', 'Payroll'],
  [/^ProfilSaya/, 'Profil Saya', 'My Profile'],
  [/^QRAbsensi/, 'QR Absensi', 'QR Attendance'],
  [/^RekapBulanan/, 'Rekap Bulanan', 'Monthly Report'],
  [/^ScanQRAbsen/, 'Scan QR Absensi', 'QR Attendance Scan'],
  [/^SlipGaji/, 'Slip Gaji', 'Payslip'],
]

function getScreenshotTitle(filename, lang) {
  const baseName = filename.replace(/\.png$/i, '')
  const matched = screenshotTitles.find(([pattern]) => pattern.test(baseName))
  const title = matched ? matched[lang === 'en' ? 2 : 1] : baseName
  const sequence = baseName.match(/_(\d+)$/)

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
    <article className="hris-shot-card">
      <div className="hris-shot-top">
        <span className="hris-shot-number">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="hris-shot-icon" aria-hidden="true">
          <i className="bi bi-window" />
        </span>
      </div>

      <button
        type="button"
        className="hris-shot-image-button"
        onClick={onOpen}
        aria-label={`${t.viewImage}: ${title}`}
      >
        <img
          src={image}
          alt={`${title} — HRIS ${roleName}`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.hidden = true
            event.currentTarget.nextElementSibling?.classList.add('is-visible')
          }}
        />
        <span className="hris-shot-image-fallback">
          <i className="bi bi-image" aria-hidden="true"></i>
          <span>{t.imageUnavailable}</span>
        </span>
        <span className="hris-shot-zoom" aria-hidden="true">
          <i className="bi bi-arrows-fullscreen"></i>
        </span>
      </button>

      <div className="hris-shot-content">
        <h3>{title}</h3>
        <span className="hris-shot-role">{roleName}</span>
        <div className="hris-shot-actions">
          <button
            type="button"
            className="hris-shot-preview-button"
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
// HRIS PREVIEW PAGE
// =========================================

function HRISPreview() {
  const { lang } = useLanguage()
  const t = translations[lang] || translations.id
  const project = projectData.hris

  const localizedProject = {
    ...project,
    ...(project.translations?.[lang] || {}),
  }

  const [activeRole, setActiveRole] = useState('superadmin')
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

  return (
    <main className="hris-preview-page">
      {/* NAVBAR */}
      <nav className="hris-preview-navbar">
        <div className="hris-preview-container hris-navbar-inner">
          <Link to="/" className="hris-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <div className="hris-navbar-links">
            <Link to="/">{t.portfolio}</Link>
            <Link to="/website">{t.websiteProjects}</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hris-preview-hero">
        <div className="hris-preview-container">
          <Link to="/website" className="hris-back-link">
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            {t.back}
          </Link>

          <div className="hris-hero-content">
            <span className="hris-eyebrow">
              <i className="bi bi-window-stack" aria-hidden="true"></i>
              {t.eyebrow}
            </span>

            <h1>{localizedProject.name}</h1>

            <p className="hris-hero-description">
              {localizedProject.subtitle || localizedProject.description}
            </p>

            <div className="hris-tech-list">
              {(project.technologies || []).map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="hris-hero-actions">
              <a
                href={project.githubUrl || githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hris-button hris-button-gold"
              >
                <i className="bi bi-github" aria-hidden="true"></i>
                {t.sourceCode}
              </a>

              <a
                href="#hris-gallery"
                className="hris-button hris-button-outline"
              >
                {t.exploreFeatures}
                <i className="bi bi-arrow-down" aria-hidden="true"></i>
              </a>
            </div>

            <p className="hris-demo-notice">
              <i className="bi bi-info-circle" aria-hidden="true"></i>
              {t.demoNotice}
            </p>
          </div>

          {/* PROJECT OVERVIEW */}
          <div className="hris-overview">
            <div className="hris-overview-item">
              <i className="bi bi-people" aria-hidden="true"></i>
              <div>
                <strong>{t.roleCount}</strong>
                <span>{t.roleCountDescription}</span>
              </div>
            </div>
            <div className="hris-overview-item">
              <i className="bi bi-images" aria-hidden="true"></i>
              <div>
                <strong>{totalScreenshots} {t.screenshots}</strong>
                <span>{t.screenshotCountDescription}</span>
              </div>
            </div>
            <div className="hris-overview-item">
              <i className="bi bi-database" aria-hidden="true"></i>
              <div>
                <strong>{t.database}</strong>
                <span>{t.databaseDescription}</span>
              </div>
            </div>
            <div className="hris-overview-item">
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
      <section className="hris-gallery-section" id="hris-gallery">
        <div className="hris-preview-container">
          <div className="hris-role-tabs" role="tablist" aria-label={t.galleryTitle || 'HRIS roles'}>
            {screenshotGroups.map((group) => {
              const active = activeRole === group.id

              return (
                <button
                  type="button"
                  key={group.id}
                  role="tab"
                  id={`hris-tab-${group.id}`}
                  aria-selected={active}
                  aria-controls="hris-screenshot-panel"
                  className={`hris-role-tab ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveRole(group.id)
                    setActiveImageIndex(null)
                  }}
                >
                  <span className="hris-role-tab-main">
                    <i className={`bi ${group.icon}`} aria-hidden="true"></i>
                    <span>{t[group.nameKey]}</span>
                  </span>
                  <span className="hris-role-tab-count">{group.files.length}</span>
                </button>
              )
            })}
          </div>

          <div
            className="hris-gallery-panel"
            id="hris-screenshot-panel"
            role="tabpanel"
            aria-labelledby={`hris-tab-${activeGroup.id}`}
          >
            <div className="hris-section-heading">
              <span className="hris-eyebrow">{t[activeGroup.tabKey]}</span>
              <h2>{t[activeGroup.headingKey]}</h2>
              <p>{t[activeGroup.descriptionKey]}</p>
              <span className="hris-section-count">
                {activeFiles.length} {t.screenshots}
              </span>
            </div>

            <div className="hris-screenshot-grid" key={activeRole}>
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
      <section className="hris-project-info">
        <div className="hris-preview-container">
          <div className="hris-info-card">
            <div>
              <span className="hris-eyebrow">{t.projectInformation}</span>
              <h2>{t.projectHeading}</h2>
              <p>{t.projectDescription}</p>
            </div>

            <a
              href={project.githubUrl || githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hris-button hris-button-gold"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
              {t.fullSourceCode}
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="hris-preview-footer">
        <div className="hris-preview-container">
          <span>© {new Date().getFullYear()} Revaldy Ramadhani</span>
          <span>{t.footer}</span>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {activeImage && (
        <div
          className="hris-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.openImage}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="hris-lightbox-close"
            onClick={closeLightbox}
            aria-label={t.close}
            title={t.close}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>

          <button
            type="button"
            className="hris-lightbox-nav"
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
            className="hris-lightbox-figure"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={activeImage} alt={`${activeImageTitle} — HRIS ${activeRoleName}`} />
            <figcaption>
              <span>{activeImageTitle}</span>
              <small>
                {String(activeImageIndex + 1).padStart(2, '0')} / {String(activeFiles.length).padStart(2, '0')}
              </small>
            </figcaption>
          </figure>

          <button
            type="button"
            className="hris-lightbox-nav"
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

export default HRISPreview
