import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './ProjectDetail.css'

// =========================================
// TRANSLATION
// =========================================

const content = {
  id: {
    notFound: 'Project tidak ditemukan.',
    notFoundDescription: 'Silakan kembali ke daftar website project.',
    backToList: 'Kembali ke Website Projects',
    backProjects: 'Kembali ke Projects',
    previewUnavailable: 'Preview belum tersedia',
    demoNote:
      'Demo online belum tersedia. Source code dapat dilihat melalui GitHub jika tersedia.',
    projectType: 'JENIS PROJECT',
    backend: 'BACKEND',
    database: 'DATABASE',
    notSpecified: 'Belum ditentukan',
    overview: '01 — GAMBARAN UMUM',
    projectDescription: 'Deskripsi Project',
    techStack: 'TECH STACK',
    technology: 'Teknologi',
    capabilities: '02 — KEMAMPUAN',
    mainFeatures: 'Fitur Utama',
    featureDescription: 'Fungsi utama yang tersedia dalam project ini.',
    accessControl: '03 — HAK AKSES',
    userRoles: 'Role Pengguna',
    roleDescription: 'Pembagian akses pengguna berdasarkan peran.',
    development: '04 — PENGEMBANGAN',
    challenge: 'Tantangan Project',
    exploreMore: 'JELAJAHI PROJECT LAINNYA',
    nextProject: 'Lihat project lainnya?',
    moreDescription: 'Jelajahi project lain dalam koleksi portfolio saya.',
    allProjects: 'Semua Website Projects',
    preview: 'Preview Website',
    github: 'Lihat GitHub',
    webApplication: 'APLIKASI WEB',
    imageAlt: 'Tampilan aplikasi',
  },

  en: {
    notFound: 'Project not found.',
    notFoundDescription: 'Please return to the website project collection.',
    backToList: 'Back to Website Projects',
    backProjects: 'Back to Projects',
    previewUnavailable: 'Preview not available',
    demoNote:
      'Online demo is not available yet. Source code can be viewed on GitHub when available.',
    projectType: 'PROJECT TYPE',
    backend: 'BACKEND',
    database: 'DATABASE',
    notSpecified: 'Not specified',
    overview: '01 — OVERVIEW',
    projectDescription: 'Project Description',
    techStack: 'TECH STACK',
    technology: 'Technologies',
    capabilities: '02 — CAPABILITIES',
    mainFeatures: 'Key Features',
    featureDescription: 'Main functions available in this project.',
    accessControl: '03 — ACCESS CONTROL',
    userRoles: 'User Roles',
    roleDescription: 'User access permissions based on their roles.',
    development: '04 — DEVELOPMENT',
    challenge: 'Project Challenges',
    exploreMore: 'EXPLORE MORE',
    nextProject: 'Explore more projects?',
    moreDescription: 'Discover other projects in my portfolio collection.',
    allProjects: 'All Website Projects',
    preview: 'Website Preview',
    github: 'View GitHub',
    webApplication: 'WEB APPLICATION',
    imageAlt: 'Application preview',
  },
}

// =========================================
// ROLE ICON HELPER
// =========================================

const getRoleIcon = (roleName = '') => {
  switch (String(roleName).trim().toLowerCase()) {
    case 'superadmin':
      return 'bi-shield-check'
    case 'hrd':
      return 'bi-people'
    case 'manager':
      return 'bi-briefcase'
    case 'karyawan':
    case 'employee':
      return 'bi-person-badge'
    default:
      return 'bi-person-check'
  }
}

// =========================================
// PROJECT DETAIL PAGE
// =========================================

function ProjectDetail() {
  const { projectId } = useParams()
  const { lang } = useLanguage()
  const [imageError, setImageError] = useState(false)

  const project = projectData[projectId?.toLowerCase()]
  const labels = content[lang] || content.id

  // =======================================
  // NOT FOUND
  // =======================================

  if (!project) {
    return (
      <main className="project-detail-page">
        <div className="project-detail-container project-not-found">
          <span className="detail-eyebrow">PROJECT NOT FOUND</span>
          <h1>{labels.notFound}</h1>
          <p>{labels.notFoundDescription}</p>
          <Link
            to="/website"
            className="detail-button detail-button-gold"
          >
            <i className="bi bi-arrow-left"></i>
            {labels.backToList}
          </Link>
        </div>
      </main>
    )
  }

  // =======================================
  // LOCALIZED PROJECT
  // =======================================

  const translation = project.translations?.[lang] || {}

  const localizedProject = {
    ...project,
    ...translation,
  }

  // =======================================
  // FEATURES TRANSLATION
  // =======================================

  const features = (project.features || []).map((feature, index) => ({
    ...feature,
    ...(translation.features?.[index] || {}),
  }))

  // =======================================
  // ROLES TRANSLATION
  // =======================================

  const roles = (project.roles || []).map((role, index) => ({
    ...role,
    ...(translation.roles?.[index] || {}),
  }))

  // =======================================
  // PROJECT DATA
  // =======================================

  const technologies = project.technologies || []
  const coverImage = project.coverImage

  const hasCoverImage = Boolean(coverImage) && !imageError
  const hasPreview = Boolean(project.previewUrl)
  const hasGithub = Boolean(project.githubUrl)
  const hasChallenge = Boolean(localizedProject.challenge)

  // =======================================
  // BACKEND & DATABASE
  // =======================================

  const backend = technologies.find((technology) =>
    ['PHP Native', 'Laravel', 'Node.js', 'Express.js', 'Django'].includes(
      technology
    )
  )

  const database = technologies.find((technology) =>
    ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Firebase'].includes(
      technology
    )
  )

  // =======================================
  // HEADING HELPERS
  // =======================================

  const descriptionWords = labels.projectDescription.split(' ')
  const featureWords = labels.mainFeatures.split(' ')
  const roleWords = labels.userRoles.split(' ')
  const challengeWords = labels.challenge.split(' ')

  // Atur jumlah kolom berdasarkan jumlah role project.
  const roleGridClass =
    roles.length === 4
      ? 'detail-role-grid-four'
      : roles.length === 2
        ? 'detail-role-grid-two'
        : ''

  return (
    <main className="project-detail-page">
      {/* ===================================
          NAVBAR
      =================================== */}
      <nav className="detail-navbar">
        <div className="project-detail-container detail-navbar-inner">
          <Link to="/" className="detail-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <Link to="/website" className="detail-back-link">
            <i className="bi bi-arrow-left"></i>
            <span>{labels.backProjects}</span>
          </Link>
        </div>
      </nav>

      {/* ===================================
          HERO PROJECT
      =================================== */}
      <header className="detail-hero">
        <div className="project-detail-container">
          <p className="detail-eyebrow">
            <span></span>
            PROJECT {localizedProject.number} / SELECTED WORKS
          </p>

          <div className="detail-hero-content">
            <div className="detail-hero-copy">
              <div className="detail-project-labels">
                <span className="detail-category">
                  {localizedProject.category}
                </span>

                {localizedProject.developmentStatus && (
                  <span className="detail-stage-badge">
                    <i className="bi bi-hourglass-split" aria-hidden="true"></i>
                    {localizedProject.developmentStatus}
                  </span>
                )}
              </div>

              <h1>
                {localizedProject.name}
                <span>.</span>
              </h1>

              <p className="detail-subtitle">
                {localizedProject.subtitle}
              </p>

              <div className="detail-hero-actions">
                {hasPreview ? (
                  <Link
                    to={project.previewUrl}
                    className="detail-button detail-button-gold"
                  >
                    {labels.preview}
                    <i className="bi bi-arrow-right-circle"></i>
                  </Link>
                ) : (
                  <span
                    className="detail-button detail-button-disabled"
                    title={labels.previewUnavailable}
                  >
                    {labels.previewUnavailable}
                    <i className="bi bi-clock"></i>
                  </span>
                )}

                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    className="detail-button detail-button-outline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-github"></i>
                    {labels.github}
                    <i className="bi bi-box-arrow-up-right"></i>
                  </a>
                )}
              </div>

              {!hasPreview && (
                <p className="detail-preview-note">
                  <i className="bi bi-info-circle"></i>
                  <span>{labels.demoNote}</span>
                </p>
              )}
            </div>

            {/* PROJECT IMAGE */}
            <div
              className={`detail-hero-art ${
                hasCoverImage ? 'has-project-image' : ''
              }`}
            >
              {hasCoverImage ? (
                <img
                  className="detail-hero-project-image"
                  src={coverImage}
                  alt={`${localizedProject.name} - ${labels.imageAlt}`}
                  loading="eager"
                  decoding="async"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  className="detail-project-fallback"
                  aria-label={labels.previewUnavailable}
                >
                  <span className="detail-art-number">
                    {localizedProject.number}
                  </span>

                  <div className="detail-art-center">
                    <i className="bi bi-window-stack"></i>
                    <span>{labels.webApplication}</span>
                  </div>

                  <span className="detail-art-ring detail-art-ring-one"></span>
                  <span className="detail-art-ring detail-art-ring-two"></span>
                </div>
              )}
            </div>
          </div>

          {/* PROJECT METADATA */}
          <div className="detail-hero-meta">
            <div>
              <span>{labels.projectType}</span>
              <strong>
                {localizedProject.status || labels.webApplication}
              </strong>
            </div>

            <div>
              <span>{labels.backend}</span>
              <strong>{backend || labels.notSpecified}</strong>
            </div>

            <div>
              <span>{labels.database}</span>
              <strong>{database || labels.notSpecified}</strong>
            </div>
          </div>
        </div>
      </header>

      {/* ===================================
          PROJECT OVERVIEW
      =================================== */}
      <section className="detail-section">
        <div className="project-detail-container">
          <div
            className={`detail-overview-grid ${
              technologies.length === 0
                ? 'detail-overview-grid-full'
                : ''
            }`}
          >
            <div className="detail-overview-copy">
              <p className="detail-eyebrow">{labels.overview}</p>

              <h2>
                {descriptionWords[0]}{' '}
                <span>{descriptionWords.slice(1).join(' ')}</span>
              </h2>

              <p>{localizedProject.description}</p>
            </div>

            {technologies.length > 0 && (
              <aside className="detail-tech-panel">
                <p className="detail-eyebrow">{labels.techStack}</p>
                <h3>{labels.technology}</h3>

                <div className="detail-tech-list">
                  {technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* ===================================
          FEATURES
      =================================== */}
      {features.length > 0 && (
        <section className="detail-section detail-section-alt">
          <div className="project-detail-container">
            <div className="detail-section-heading">
              <div>
                <p className="detail-eyebrow">{labels.capabilities}</p>

                <h2>
                  {featureWords.slice(0, -1).join(' ')}{' '}
                  <span>{featureWords.slice(-1).join('')}</span>
                </h2>

                <p>{labels.featureDescription}</p>
              </div>

              <span className="detail-section-number">
                {String(features.length).padStart(2, '0')} FEATURES
              </span>
            </div>

            <div className="detail-feature-grid">
              {features.map((feature, index) => (
                <article
                  className="detail-feature-card"
                  key={`${project.id}-feature-${index}`}
                >
                  <div className="detail-feature-top">
                    <span className="detail-feature-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <i className={`bi ${feature.icon || 'bi-grid'}`}></i>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===================================
          USER ROLES
      =================================== */}
      {roles.length > 0 && (
        <section className="detail-section">
          <div className="project-detail-container">
            <div className="detail-section-heading">
              <div>
                <p className="detail-eyebrow">{labels.accessControl}</p>

                <h2>
                  {roleWords[0]}{' '}
                  <span>{roleWords.slice(1).join(' ')}</span>
                </h2>

                <p>{labels.roleDescription}</p>
              </div>
            </div>

            <div className={`detail-role-grid ${roleGridClass}`.trim()}>
              {roles.map((role, index) => (
                <article
                  className="detail-role-card"
                  key={`${project.id}-role-${index}`}
                >
                  <span className="detail-role-number">
                    ROLE {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="detail-role-icon">
                    <i
                      className={`bi ${getRoleIcon(role.name)}`}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h3>{role.name}</h3>
                  <p>{role.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===================================
          DEVELOPMENT CHALLENGE
      =================================== */}
      {hasChallenge && (
        <section className="detail-section detail-section-alt">
          <div className="project-detail-container">
            <div className="detail-challenge">
              <div className="detail-challenge-icon">
                <i className="bi bi-lightbulb"></i>
              </div>

              <div>
                <p className="detail-eyebrow">{labels.development}</p>

                <h2>
                  {challengeWords[0]}{' '}
                  <span>{challengeWords.slice(1).join(' ')}</span>
                </h2>

                <p>{localizedProject.challenge}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===================================
          BOTTOM NAVIGATION
      =================================== */}
      <section className="detail-bottom">
        <div className="project-detail-container detail-bottom-inner">
          <div>
            <p className="detail-eyebrow">{labels.exploreMore}</p>
            <h2>{labels.nextProject}</h2>
            <p>{labels.moreDescription}</p>
          </div>

          <Link
            to="/website"
            className="detail-button detail-button-gold"
          >
            {labels.allProjects}
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

      {/* ===================================
          FOOTER
      =================================== */}
      <footer className="detail-footer">
        <div className="project-detail-container detail-footer-inner">
          <Link to="/" className="detail-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <p>
            © {new Date().getFullYear()} Revaldy Ramadhani.
            All rights reserved.
          </p>

          <Link to="/website">
            {labels.allProjects}
            <i className="bi bi-arrow-up-right"></i>
          </Link>
        </div>
      </footer>
    </main>
  )
}

export default ProjectDetail
