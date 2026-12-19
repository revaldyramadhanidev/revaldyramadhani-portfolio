
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './Website.css'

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

const projects = projectOrder
  .map((id) => projectData[id])
  .filter(Boolean)

// =========================================
// TRANSLATIONS
// =========================================

const translations = {
  id: {
    label: 'KARYA SAYA',
    titleFirst: 'Proyek',
    titleSecond: 'Website.',
    intro:
      'Kumpulan aplikasi web yang saya rancang dan kembangkan untuk berbagai kebutuhan menggunakan teknologi web.',

    sectionTitle: 'Proyek Pilihan',
    projectCount: 'PROYEK',

    back: 'Kembali ke Portfolio',
    detail: 'Lihat Detail Proyek',
    footer: 'Semua hak dilindungi.',
    portfolio: 'Portfolio Utama',

    imageAlt: 'Tampilan project',
    imageUnavailable: 'Preview belum tersedia',
    webApplication: 'Aplikasi Web',
    development: 'Dalam Pengembangan',
  },

  en: {
    label: 'MY WORK',
    titleFirst: 'Website',
    titleSecond: 'Projects.',
    intro:
      'A collection of web applications I have designed and developed for different purposes using web technologies.',

    sectionTitle: 'Selected Projects',
    projectCount: 'PROJECTS',

    back: 'Back to Portfolio',
    detail: 'View Project Details',
    footer: 'All rights reserved.',
    portfolio: 'Main Portfolio',

    imageAlt: 'Project preview',
    imageUnavailable: 'Preview not available',
    webApplication: 'Web Application',
    development: 'In Progress',
  },
}

// =========================================
// PROJECT CARD
// =========================================

function WebsiteProjectCard({ project, lang, t }) {
  const [imageError, setImageError] = useState(false)

  const localizedProject = {
    ...project,
    ...(project.translations?.[lang] || {}),
  }

  const hasImage =
    Boolean(project.coverImage) && !imageError

  const technologies =
    localizedProject.technologies || []

  return (
    <article className="website-project-card">

      {/* =================================
          PROJECT COVER
      ================================= */}

      <Link
        to={`/website/${project.id}`}
        className="website-project-preview website-project-preview-image"
        aria-label={`${t.detail}: ${localizedProject.name}`}
      >

        {hasImage ? (
          <img
            src={project.coverImage}
            alt={`${localizedProject.name} - ${t.imageAlt}`}
            className="website-project-cover"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="website-project-image-fallback">
            <i className="bi bi-window-stack" aria-hidden="true"></i>
            <span>{t.imageUnavailable}</span>
          </div>
        )}

        <span className="website-project-number">
          {project.number}
        </span>

        {localizedProject.developmentStatus && (
          <span className="website-cover-stage">
            <i
              className="bi bi-hourglass-split"
              aria-hidden="true"
            ></i>
            {localizedProject.developmentStatus}
          </span>
        )}

      </Link>

      {/* =================================
          PROJECT INFORMATION
      ================================= */}

      <div className="website-project-info">

        <div className="website-project-meta">

          <span className="website-project-category">
            {localizedProject.category || t.webApplication}
          </span>

          {localizedProject.developmentStatus && (
            <span className="website-project-stage">
              <i
                className="bi bi-hourglass-split"
                aria-hidden="true"
              ></i>
              {localizedProject.developmentStatus}
            </span>
          )}

        </div>

        <div className="project-title-row">

          <h3>{localizedProject.name}</h3>

          <i
            className="bi bi-arrow-up-right"
            aria-hidden="true"
          ></i>

        </div>

        <p className="project-description">
          {localizedProject.description ||
            localizedProject.subtitle ||
            ''}
        </p>

        {/* TECHNOLOGY TAGS */}

        {technologies.length > 0 && (
          <div className="website-project-tags">
            {technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>
        )}

        {/* PROJECT ACTION */}

        <div className="website-project-actions">

          <span className="project-status">
            <span></span>
            {localizedProject.status || t.webApplication}
          </span>

          <Link
            to={`/website/${project.id}`}
            className="project-detail-button"
          >
            {t.detail}

            <i
              className="bi bi-arrow-right"
              aria-hidden="true"
            ></i>
          </Link>

        </div>

      </div>

    </article>
  )
}

// =========================================
// WEBSITE PROJECTS PAGE
// =========================================

function Website() {
  const { lang } = useLanguage()

  const t = translations[lang] || translations.id

  return (
    <main className="website-page">

      {/* =================================
          NAVBAR
      ================================= */}

      <nav className="website-navbar">

        <Link to="/" className="website-brand">
          REVALDY<span>RAMADHANI</span>
        </Link>

        <Link to="/" className="back-home">
          <i
            className="bi bi-arrow-left"
            aria-hidden="true"
          ></i>

          {t.back}
        </Link>

      </nav>

      {/* =================================
          HERO
      ================================= */}

      <section className="website-hero">
        <div className="website-container">

          <p className="website-label">
            <span></span>
            {t.label}
          </p>

          <h1>
            {t.titleFirst}{' '}
            <span>{t.titleSecond}</span>
          </h1>

          <p className="website-intro">
            {t.intro}
          </p>

        </div>
      </section>

      {/* =================================
          PROJECT COLLECTION
      ================================= */}

      <section className="website-projects">
        <div className="website-container">

          <div className="website-section-heading">

            <div>
              <h2>{t.sectionTitle}</h2>
            </div>

            <span className="project-count">
              {String(projects.length).padStart(2, '0')}{' '}
              {t.projectCount}
            </span>

          </div>

          {/* PROJECT GRID */}

          <div className="website-project-grid">

            {projects.map((project) => (
              <WebsiteProjectCard
                key={project.id}
                project={project}
                lang={lang}
                t={t}
              />
            ))}

          </div>

        </div>
      </section>

      {/* =================================
          FOOTER
      ================================= */}

      <footer className="website-footer">

        <Link to="/" className="website-brand">
          REVALDY<span>RAMADHANI</span>
        </Link>

        <p>
          © {new Date().getFullYear()} Revaldy Ramadhani.
          {' '}{t.footer}
        </p>

        <Link to="/">
          {t.portfolio}

          <i
            className="bi bi-arrow-up-right"
            aria-hidden="true"
          ></i>
        </Link>

      </footer>

    </main>
  )
}

export default Website
