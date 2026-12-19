import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './TalentTrackPreview.css'

const imagePath = '/assets/img/talenttrack/'

const githubPath =
  'https://github.com/revaldyramadhanidev/TalentTrack/blob/main'

// =========================================
// TRANSLATIONS
// =========================================

const translations = {
  id: {
    portfolio: 'Portfolio',
    websiteProjects: 'Proyek Website',
    back: 'Kembali ke Proyek Website',

    eyebrow: 'PREVIEW PROYEK WEBSITE',
    technologies: 'Teknologi yang digunakan',
    sourceCode: 'Lihat Source Code',
    exploreFeatures: 'Jelajahi Fitur',

    demoNotice:
      'Halaman ini merupakan preview dokumentasi proyek, bukan aplikasi rekrutmen yang sedang berjalan.',

    admin: 'Admin',
    adminDescription: 'Pengelolaan sistem',
    applicant: 'Pelamar',
    applicantDescription: 'Akses pencarian kerja',
    database: 'MySQL',
    databaseDescription: 'Penyimpanan data',
    backend: 'PHP Native',
    backendDescription: 'Teknologi backend',

    adminSide: 'SISI ADMIN',
    adminHeading: 'Preview Panel Admin',
    adminDescriptionText:
      'Fitur untuk membantu administrator mengelola proses rekrutmen dan seleksi pelamar.',

    applicantSide: 'SISI PELAMAR',
    applicantHeading: 'Preview Panel Pelamar',
    applicantDescriptionText:
      'Fitur yang dapat digunakan pelamar untuk menemukan lowongan dan mengelola proses lamaran pekerjaan.',

    administrator: 'Administrator',
    preview: 'Preview',
    code: 'Kode',
    viewImage: 'Lihat gambar',
    previewLabel: 'Preview',
    featureCount: 'fitur',
    projectInformation: 'INFORMASI PROYEK',
    projectHeading: 'Dibangun untuk mendukung proses rekrutmen',
    projectDescription:
      'TalentTrack menggabungkan pengelolaan lowongan, data pelamar, lamaran, interview, dan hasil seleksi dalam satu sistem.',
    fullSourceCode: 'Lihat Seluruh Source Code',

    footer: 'TalentTrack · Proyek Website',
  },

  en: {
    portfolio: 'Portfolio',
    websiteProjects: 'Website Projects',
    back: 'Back to Website Projects',

    eyebrow: 'WEBSITE PROJECT PREVIEW',
    technologies: 'Technologies Used',
    sourceCode: 'View Source Code',
    exploreFeatures: 'Explore Features',

    demoNotice:
      'This page is a project documentation preview, not a live recruitment application.',

    admin: 'Admin',
    adminDescription: 'System management',
    applicant: 'Applicant',
    applicantDescription: 'Job search access',
    database: 'MySQL',
    databaseDescription: 'Data storage',
    backend: 'PHP Native',
    backendDescription: 'Backend technology',

    adminSide: 'ADMIN SIDE',
    adminHeading: 'Admin Panel Preview',
    adminDescriptionText:
      'Features that help administrators manage recruitment and applicant selection processes.',

    applicantSide: 'APPLICANT SIDE',
    applicantHeading: 'Applicant Panel Preview',
    applicantDescriptionText:
      'Features that allow applicants to find job vacancies and manage their job applications.',

    administrator: 'Administrator',
    preview: 'Preview',
    code: 'Code',
    viewImage: 'View image',
    previewLabel: 'Preview',
    featureCount: 'features',
    projectInformation: 'PROJECT INFORMATION',
    projectHeading: 'Built to Support Recruitment Processes',
    projectDescription:
      'TalentTrack combines job vacancy management, applicant records, job applications, interviews, and recruitment results in one system.',
    fullSourceCode: 'View Full Source Code',

    footer: 'TalentTrack · Website Project',
  },
}

// =========================================
// ADMIN FEATURES
// =========================================

const adminFeatures = [
  {
    number: '01',
    title: { id: 'Dashboard Admin', en: 'Admin Dashboard' },
    description: {
      id: 'Menampilkan ringkasan statistik lowongan, pelamar, lamaran, interview, dan hasil seleksi.',
      en: 'Displays statistical summaries of job vacancies, applicants, applications, interviews, and recruitment results.',
    },
    icon: 'bi-speedometer2',
    image: `${imagePath}dashboard.png`,
    codeUrl: `${githubPath}/admin/dashboard.php`,
  },
  {
    number: '02',
    title: { id: 'Data Lowongan', en: 'Job Vacancies' },
    description: {
      id: 'Mengelola informasi lowongan pekerjaan, persyaratan, deskripsi, dan status lowongan.',
      en: 'Manages job vacancy information, requirements, descriptions, and vacancy status.',
    },
    icon: 'bi-briefcase',
    image: `${imagePath}lowongan.png`,
    codeUrl: `${githubPath}/admin/lowongan.php`,
  },
  {
    number: '03',
    title: { id: 'Data Pelamar', en: 'Applicant Management' },
    description: {
      id: 'Melihat dan mengelola data pelamar yang telah mendaftar pada sistem.',
      en: 'Views and manages applicant information registered in the system.',
    },
    icon: 'bi-people',
    image: `${imagePath}pelamar.png`,
    codeUrl: `${githubPath}/admin/pelamar.php`,
  },
  {
    number: '04',
    title: { id: 'Data Lamaran', en: 'Job Applications' },
    description: {
      id: 'Memantau lamaran pekerjaan yang masuk dan status proses rekrutmen.',
      en: 'Monitors submitted job applications and their recruitment process status.',
    },
    icon: 'bi-file-earmark-text',
    image: `${imagePath}lamaran.png`,
    codeUrl: `${githubPath}/admin/lamaran.php`,
  },
  {
    number: '05',
    title: { id: 'Jadwal Interview', en: 'Interview Scheduling' },
    description: {
      id: 'Mengelola jadwal wawancara untuk pelamar yang mengikuti proses seleksi.',
      en: 'Manages interview schedules for applicants participating in the selection process.',
    },
    icon: 'bi-calendar-check',
    image: `${imagePath}interview.png`,
    codeUrl: `${githubPath}/admin/interview.php`,
  },
  {
    number: '06',
    title: { id: 'Hasil Seleksi', en: 'Selection Results' },
    description: {
      id: 'Mencatat hasil seleksi pelamar, termasuk keputusan diterima atau ditolak.',
      en: 'Records applicant selection results, including acceptance or rejection decisions.',
    },
    icon: 'bi-person-check',
    image: `${imagePath}hasil_seleksi.png`,
    codeUrl: `${githubPath}/admin/hasil.php`,
  },
  {
    number: '07',
    title: { id: 'Kelola Admin', en: 'Admin Management' },
    description: {
      id: 'Mengelola akun administrator yang memiliki akses ke sistem.',
      en: 'Manages administrator accounts with access to the system.',
    },
    icon: 'bi-shield-lock',
    image: `${imagePath}kelola_admin.png`,
    codeUrl: `${githubPath}/admin/admin_user.php`,
  },
]

// =========================================
// APPLICANT FEATURES
// =========================================

const applicantFeatures = [
  {
    number: '01',
    title: { id: 'Dashboard Pelamar', en: 'Applicant Dashboard' },
    description: {
      id: 'Melihat ringkasan lowongan, lamaran, dan informasi status proses rekrutmen.',
      en: 'Displays an overview of job vacancies, applications, and recruitment process status.',
    },
    icon: 'bi-grid',
    image: `${imagePath}pelamar_dashboard.png`,
    codeUrl: `${githubPath}/pelamar/dashboard.php`,
  },
  {
    number: '02',
    title: { id: 'Lowongan Aktif', en: 'Available Job Vacancies' },
    description: {
      id: 'Melihat daftar lowongan pekerjaan yang tersedia dan informasi persyaratannya.',
      en: 'Displays available job vacancies and their requirements.',
    },
    icon: 'bi-search',
    image: `${imagePath}pelamar_lowongan.png`,
    codeUrl: `${githubPath}/pelamar/lowongan.php`,
  },
  {
    number: '03',
    title: { id: 'Lamaran Saya', en: 'My Applications' },
    description: {
      id: 'Melihat riwayat lamaran dan memantau status setiap lamaran pekerjaan.',
      en: 'Views application history and tracks the status of each job application.',
    },
    icon: 'bi-send',
    image: `${imagePath}pelamar_lamaran.png`,
    codeUrl: `${githubPath}/pelamar/lamaran_saya.php`,
  },
  {
    number: '04',
    title: { id: 'Profil Pelamar', en: 'Applicant Profile' },
    description: {
      id: 'Mengelola informasi profil dan mengunggah CV dalam format PDF.',
      en: 'Manages profile information and uploads CV files in PDF format.',
    },
    icon: 'bi-person-vcard',
    image: `${imagePath}pelamar_profil.png`,
    codeUrl: `${githubPath}/pelamar/profil.php`,
  },
]

// =========================================
// FEATURE CARD
// =========================================

function FeatureCard({ feature, role, lang, t }) {
  const title = feature.title[lang] || feature.title.id
  const description = feature.description[lang] || feature.description.id

  return (
    <article className="tt-feature-card">
      <div className="tt-feature-top">
        <span className="tt-feature-number">{feature.number}</span>
        <span className="tt-feature-icon">
          <i className={`bi ${feature.icon}`} aria-hidden="true"></i>
        </span>
      </div>

      {feature.image ? (
        <a
          href={feature.image}
          target="_blank"
          rel="noreferrer"
          className="tt-feature-image-wrapper"
          aria-label={`${t.viewImage} ${title}`}
        >
          <img
            src={feature.image}
            alt={`${title} TalentTrack screenshot`}
            className="tt-feature-image"
            loading="lazy"
          />
        </a>
      ) : (
        <div className="tt-feature-placeholder">
          <i className={`bi ${feature.icon}`} aria-hidden="true"></i>
          <span>{t.previewLabel}</span>
        </div>
      )}

      <div className="tt-feature-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="tt-feature-role">{role}</span>

        <div className="tt-feature-actions">
          {feature.image ? (
            <a
              href={feature.image}
              target="_blank"
              rel="noreferrer"
              className="tt-feature-button tt-feature-button-gold"
            >
              <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              {t.preview}
            </a>
          ) : (
            <span className="tt-feature-button tt-feature-button-disabled">
              <i className="bi bi-image" aria-hidden="true"></i>
              {t.preview}
            </span>
          )}

          <a
            href={feature.codeUrl}
            target="_blank"
            rel="noreferrer"
            className="tt-feature-button tt-feature-button-code"
          >
            <i className="bi bi-code-slash" aria-hidden="true"></i>
            {t.code}
          </a>
        </div>
      </div>
    </article>
  )
}

// =========================================
// TALENTTRACK PREVIEW PAGE
// =========================================

function TalentTrackPreview() {
  const { lang } = useLanguage()
  const t = translations[lang] || translations.id
  const [activeRole, setActiveRole] = useState('admin')

  // Mengambil data utama TalentTrack dari projects.js
  const project = projectData.talenttrack
  const localizedProject = {
    ...project,
    ...(project.translations?.[lang] || {}),
  }

  const activeFeatures =
    activeRole === 'admin' ? adminFeatures : applicantFeatures

  const activeHeading =
    activeRole === 'admin' ? t.adminHeading : t.applicantHeading

  const activeDescription =
    activeRole === 'admin'
      ? t.adminDescriptionText
      : t.applicantDescriptionText

  const activeEyebrow =
    activeRole === 'admin' ? t.adminSide : t.applicantSide

  const activeLabel = activeRole === 'admin' ? t.admin : t.applicant

  return (
    <main className="tt-preview-page">
      {/* NAVBAR */}
      <nav className="tt-preview-navbar">
        <div className="tt-preview-container tt-navbar-inner">
          <Link to="/" className="tt-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <div className="tt-navbar-links">
            <Link to="/">{t.portfolio}</Link>
            <Link to="/website">{t.websiteProjects}</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="tt-preview-hero">
        <div className="tt-preview-container">
          <Link to="/website" className="tt-back-link">
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            {t.back}
          </Link>

          <div className="tt-hero-content">
            <span className="tt-eyebrow">
              <i className="bi bi-window-stack" aria-hidden="true"></i>
              {t.eyebrow}
            </span>

            <h1>{localizedProject.name}</h1>

            <p className="tt-hero-description">
              {localizedProject.description}
            </p>

            <div className="tt-tech-list">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="tt-hero-actions">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tt-button tt-button-gold"
              >
                <i className="bi bi-github" aria-hidden="true"></i>
                {t.sourceCode}
              </a>

              <a
                href="#feature-preview"
                className="tt-button tt-button-outline"
              >
                {t.exploreFeatures}
                <i className="bi bi-arrow-down" aria-hidden="true"></i>
              </a>
            </div>

            <p className="tt-demo-notice">
              <i className="bi bi-info-circle" aria-hidden="true"></i>
              {t.demoNotice}
            </p>
          </div>

          {/* PROJECT OVERVIEW */}
          <div className="tt-overview">
            <div className="tt-overview-item">
              <i className="bi bi-person-gear" aria-hidden="true"></i>
              <div>
                <strong>{t.admin}</strong>
                <span>{t.adminDescription}</span>
              </div>
            </div>

            <div className="tt-overview-item">
              <i className="bi bi-person-workspace" aria-hidden="true"></i>
              <div>
                <strong>{t.applicant}</strong>
                <span>{t.applicantDescription}</span>
              </div>
            </div>

            <div className="tt-overview-item">
              <i className="bi bi-database" aria-hidden="true"></i>
              <div>
                <strong>{t.database}</strong>
                <span>{t.databaseDescription}</span>
              </div>
            </div>

            <div className="tt-overview-item">
              <i className="bi bi-code-slash" aria-hidden="true"></i>
              <div>
                <strong>{t.backend}</strong>
                <span>{t.backendDescription}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROLE NAVIGATION + ACTIVE FEATURE GALLERY */}
      <section className="tt-feature-section" id="feature-preview">
        <div className="tt-preview-container">
          <div className="tt-role-tabs" role="group" aria-label="Feature categories">
            <button
              type="button"
              className={`tt-role-tab ${activeRole === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveRole('admin')}
              aria-pressed={activeRole === 'admin'}
            >
              <span className="tt-role-tab-main">
                <i className="bi bi-shield-check" aria-hidden="true"></i>
                <span>{t.adminSide}</span>
              </span>
              <span className="tt-role-tab-count">{adminFeatures.length}</span>
            </button>

            <button
              type="button"
              className={`tt-role-tab ${activeRole === 'applicant' ? 'active' : ''}`}
              onClick={() => setActiveRole('applicant')}
              aria-pressed={activeRole === 'applicant'}
            >
              <span className="tt-role-tab-main">
                <i className="bi bi-person-workspace" aria-hidden="true"></i>
                <span>{t.applicantSide}</span>
              </span>
              <span className="tt-role-tab-count">{applicantFeatures.length}</span>
            </button>
          </div>

          <div className="tt-section-heading">
            <span className="tt-eyebrow">{activeEyebrow}</span>
            <h2>{activeHeading}</h2>
            <p>{activeDescription}</p>
            <span className="tt-section-count">
              {activeFeatures.length} {t.featureCount}
            </span>
          </div>

          <div className="tt-feature-grid" key={activeRole}>
            {activeFeatures.map((feature) => (
              <FeatureCard
                key={`${activeRole}-${feature.number}`}
                feature={feature}
                role={activeLabel}
                lang={lang}
                t={t}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT INFORMATION */}
      <section className="tt-project-info">
        <div className="tt-preview-container">
          <div className="tt-info-card">
            <div>
              <span className="tt-eyebrow">{t.projectInformation}</span>
              <h2>{t.projectHeading}</h2>
              <p>{t.projectDescription}</p>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tt-button tt-button-gold"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
              {t.fullSourceCode}
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="tt-preview-footer">
        <div className="tt-preview-container">
          <span>© {new Date().getFullYear()} Revaldy Ramadhani</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </main>
  )
}

export default TalentTrackPreview
