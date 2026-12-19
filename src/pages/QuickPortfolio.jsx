
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { projects as projectData } from '../data/projects.js'
import './QuickPortfolio.css'

const projects = Object.values(projectData)

// =========================================
// TRANSLATIONS
// =========================================

const translations = {
  id: {
    navAbout: 'Tentang',
    navSkills: 'Keahlian',
    navProjects: 'Proyek',
    navContact: 'Kontak',
    fullPortfolio: 'Portfolio Lengkap',

    badge: 'WEB DEVELOPER PORTFOLIO',
    greeting: 'Halo, saya',
    heroDescription:
      'Lulusan Sistem Informasi dengan pengalaman magang sebagai Fullstack Developer. Saya berfokus pada pengembangan aplikasi web dan sistem informasi.',
    viewProjects: 'Lihat Proyek',
    contactMe: 'Hubungi Saya',

    aboutTitle: 'Tentang Saya',
    aboutDescription:
      'Saya memiliki pengalaman mengembangkan aplikasi web menggunakan PHP Native, MySQL, Bootstrap, HTML, CSS, dan JavaScript. Saya juga memahami perancangan database dan analisis kebutuhan sistem.',

    skillsTitle: 'Keahlian',
    frontend: 'Frontend',
    backend: 'Backend',
    tools: 'Tools',

    projectsTitle: 'Proyek Pilihan',
    projectsDescription:
      'Beberapa aplikasi web yang telah saya kembangkan untuk berbagai kebutuhan sistem informasi.',
    projectDetails: 'Detail Proyek',
    fullDetails: 'Lihat Portfolio Lengkap',

    contactTitle: 'Mari Terhubung',
    contactDescription:
      'Terbuka untuk peluang kerja, kolaborasi, dan pengembangan project.',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',

    footer: 'Semua hak dilindungi.',
    previewLabel: 'Project Preview',
  },

  en: {
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navContact: 'Contact',
    fullPortfolio: 'Full Portfolio',

    badge: 'WEB DEVELOPER PORTFOLIO',
    greeting: "Hello, I'm",
    heroDescription:
      'An Information Systems graduate with Fullstack Developer internship experience. I focus on web application and information system development.',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',

    aboutTitle: 'About Me',
    aboutDescription:
      'I have experience developing web applications using PHP Native, MySQL, Bootstrap, HTML, CSS, and JavaScript. I also understand database design and system requirements analysis.',

    skillsTitle: 'Skills',
    frontend: 'Frontend',
    backend: 'Backend',
    tools: 'Tools',

    projectsTitle: 'Selected Projects',
    projectsDescription:
      'A selection of web applications I have developed for various information system needs.',
    projectDetails: 'Project Details',
    fullDetails: 'Explore Full Portfolio',

    contactTitle: "Let's Connect",
    contactDescription:
      'Open to job opportunities, collaboration, and project development.',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',

    footer: 'All rights reserved.',
    previewLabel: 'Project Preview',
  },
}

// =========================================
// QUICK PORTFOLIO
// =========================================

function QuickPortfolio() {
  const { lang, setLang } = useLanguage()
  const t = translations[lang] || translations.id

  return (
    <main className="quick-page">

      {/* NAVBAR */}
      <nav className="quick-navbar">
        <div className="quick-container quick-navbar-inner">

          <Link to="/" className="quick-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <div className="quick-nav-links">
            <a href="#about">{t.navAbout}</a>
            <a href="#skills">{t.navSkills}</a>
            <a href="#projects">{t.navProjects}</a>
            <a href="#contact">{t.navContact}</a>
          </div>

          <Link to="/full" className="quick-full-link">
            {t.fullPortfolio}
            <i className="bi bi-arrow-up-right"></i>
          </Link>

        </div>
      </nav>

      {/* HERO */}
      <section className="quick-hero">
        <div className="quick-container quick-hero-inner">

          <div className="quick-hero-copy">

            {/* LANGUAGE SWITCH */}
            <div className="quick-language-switch">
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

            <span className="quick-badge">
              <span></span>
              {t.badge}
            </span>

            <h1>
              {t.greeting}
              <br />
              <span>Revaldy Ramadhani.</span>
            </h1>

            <p className="quick-hero-description">
              {t.heroDescription}
            </p>

            <div className="quick-hero-actions">
              <a href="#projects" className="quick-button quick-button-gold">
                {t.viewProjects}
                <i className="bi bi-arrow-down"></i>
              </a>

              <a href="#contact" className="quick-button quick-button-outline">
                {t.contactMe}
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>

          </div>

          {/* PROFILE */}
          <div className="quick-profile">
            <div className="quick-profile-image">
              <img
                src="/assets/img/merah.png"
                alt="Revaldy Ramadhani"
              />
            </div>

            <span className="quick-profile-caption">
              INFORMATION SYSTEMS GRADUATE
            </span>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="quick-section" id="about">
        <div className="quick-container quick-about-grid">

          <div>
            <p className="quick-eyebrow">01 — ABOUT</p>
            <h2>{t.aboutTitle}</h2>
          </div>

          <p className="quick-about-description">
            {t.aboutDescription}
          </p>

        </div>
      </section>

      {/* SKILLS */}
      <section className="quick-section quick-section-alt" id="skills">
        <div className="quick-container">

          <div className="quick-section-heading">
            <p className="quick-eyebrow">02 — EXPERTISE</p>
            <h2>{t.skillsTitle}</h2>
          </div>

          <div className="quick-skills-grid">

            <article className="quick-skill-card">
              <i className="bi bi-window-sidebar"></i>
              <h3>{t.frontend}</h3>
              <p>HTML, CSS, Bootstrap, JavaScript</p>
            </article>

            <article className="quick-skill-card">
              <i className="bi bi-code-slash"></i>
              <h3>{t.backend}</h3>
              <p>PHP Native, MySQL</p>
            </article>

            <article className="quick-skill-card">
              <i className="bi bi-tools"></i>
              <h3>{t.tools}</h3>
              <p>VS Code, XAMPP, Git, Figma</p>
            </article>

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="quick-section" id="projects">
        <div className="quick-container">

          <div className="quick-section-heading quick-project-heading">
            <div>
              <p className="quick-eyebrow">03 — SELECTED WORKS</p>
              <h2>{t.projectsTitle}</h2>
              <p>{t.projectsDescription}</p>
            </div>

            <span className="quick-project-count">
              {String(projects.length).padStart(2, '0')} PROJECTS
            </span>
          </div>

          <div className="quick-project-grid">

            {projects.map((project) => {
              const localizedProject = {
                ...project,
                ...(project.translations?.[lang] || {}),
              }

              return (
                <article
                  className="quick-project-card"
                  key={project.id}
                >

                  {/* PROJECT IMAGE / PLACEHOLDER */}
                  <div className={`quick-project-visual ${project.preview || ''}`}>

                    {project.coverImage ? (
                      <img
                        src={project.coverImage}
                        alt={`${localizedProject.name} ${t.previewLabel}`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="quick-project-placeholder">
                        <span>{project.number}</span>
                        <i className="bi bi-window-stack"></i>
                        <strong>{localizedProject.name}</strong>
                        <small>{t.previewLabel}</small>
                      </div>
                    )}

                  </div>

                  {/* PROJECT INFORMATION */}
                  <div className="quick-project-info">

                    <div className="quick-project-title">
                      <span>PROJECT {project.number}</span>
                      <h3>{localizedProject.name}</h3>
                    </div>

                    <p>{localizedProject.description}</p>

                    <div className="quick-project-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <Link
                      to={`/website/${project.id}`}
                      className="quick-project-link"
                    >
                      {t.projectDetails}
                      <i className="bi bi-arrow-up-right"></i>
                    </Link>

                  </div>
                </article>
              )
            })}

          </div>

          {/* FULL PORTFOLIO CTA */}
          <div className="quick-more-projects">
            <div>
              <p className="quick-eyebrow">WANT TO EXPLORE MORE?</p>
              <h3>{t.fullPortfolio}</h3>
            </div>

            <Link to="/full" className="quick-button quick-button-gold">
              {t.fullDetails}
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="quick-section quick-section-alt" id="contact">
        <div className="quick-container quick-contact-inner">

          <div>
            <p className="quick-eyebrow">04 — CONTACT</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactDescription}</p>
          </div>

          <div className="quick-contact-links">

            <a href="mailto:revaldyramadhani6824@gmail.com">
              <i className="bi bi-envelope-fill"></i>
              {t.email}
              <i className="bi bi-arrow-up-right"></i>
            </a>

            <a
              href="https://github.com/revaldyramadhanidev"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-github"></i>
              {t.github}
              <i className="bi bi-arrow-up-right"></i>
            </a>

            <a
              href="https://www.linkedin.com/in/revaldyramadhani"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-linkedin"></i>
              {t.linkedin}
              <i className="bi bi-arrow-up-right"></i>
            </a>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="quick-footer">
        <div className="quick-container quick-footer-inner">

          <Link to="/" className="quick-brand">
            REVALDY<span>RAMADHANI</span>
          </Link>

          <p>
            © {new Date().getFullYear()} Revaldy Ramadhani.
            {' '}{t.footer}
          </p>

          <Link to="/full">
            {t.fullPortfolio}
            <i className="bi bi-arrow-up-right"></i>
          </Link>

        </div>
      </footer>

    </main>
  )
}

export default QuickPortfolio
