
import './Website.css'

const designs = [
  {
    number: '01',
    name: 'BilDyMoney',
    category: 'Personal Finance App',
    description:
      'Konsep desain aplikasi pencatatan keuangan pribadi yang membantu pengguna mengelola pemasukan, pengeluaran, anggaran, dan target tabungan.',
    tools: ['Figma', 'UI Design', 'Mobile App'],
    status: 'UI/UX Concept',
  },
  {
    number: '02',
    name: 'TalentTrack',
    category: 'Recruitment Management',
    description:
      'Konsep antarmuka sistem rekrutmen untuk membantu pengelolaan lowongan pekerjaan, pelamar, proses seleksi, dan jadwal wawancara.',
    tools: ['Figma', 'Dashboard UI', 'Web Design'],
    status: 'UI/UX Design',
  },
  {
    number: '03',
    name: 'HRIS Dashboard',
    category: 'Human Resource Information System',
    description:
      'Konsep tampilan dashboard sistem informasi SDM untuk pengelolaan data karyawan, absensi, dan penggajian.',
    tools: ['Figma', 'Admin Dashboard', 'Web Design'],
    status: 'UI/UX Concept',
  },
]

function Figma() {
  return (
    <main className="website-page">
      <nav className="website-navbar">
        <a href="/" className="website-brand">
          REVALDY<span>RAMADHANI</span>
        </a>

        <a href="/" className="back-home">
          <i className="bi bi-arrow-left"></i>
          Kembali ke Portfolio
        </a>
      </nav>

      <section className="website-hero">
        <div className="website-container">
          <p className="website-label">
            <span></span>
            UI/UX DESIGN COLLECTION
          </p>

          <h1>
            Figma <span>Designs.</span>
          </h1>

          <p className="website-intro">
            Kumpulan konsep desain antarmuka dan pengalaman pengguna
            untuk aplikasi web maupun mobile.
          </p>

          <div className="website-summary">
            <div>
              <strong>03</strong>
              <span>Design Concepts</span>
            </div>

            <div>
              <strong>UI/UX</strong>
              <span>Design Focus</span>
            </div>

            <div>
              <strong>Figma</strong>
              <span>Design Tool</span>
            </div>
          </div>
        </div>
      </section>

      <section className="website-projects">
        <div className="website-container">
          <div className="website-section-heading">
            <div>
              <p className="website-label">DESIGN PORTFOLIO</p>
              <h2>Selected Designs</h2>
            </div>

            <span className="project-count">01 — 03</span>
          </div>

          <div className="website-project-grid">
            {designs.map((design) => (
              <article
                className="website-project-card"
                key={design.number}
              >
                <div
                  className={`website-project-preview preview-figma-${design.number}`}
                >
                  <div className="preview-topbar">
                    <div className="preview-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                    <span>DESIGN_{design.number}</span>
                  </div>

                  <div className="preview-content">
                    <span className="preview-category">
                      {design.category}
                    </span>

                    <h3>{design.name}</h3>

                    <p>{design.status}</p>
                  </div>

                  <span className="preview-watermark">
                    {design.number}
                  </span>
                </div>

                <div className="website-project-info">
                  <div className="project-title-row">
                    <div>
                      <span className="project-number">
                        DESIGN {design.number}
                      </span>

                      <h3>{design.name}</h3>
                    </div>

                    <i className="bi bi-palette-fill"></i>
                  </div>

                  <p className="project-description">
                    {design.description}
                  </p>

                  <div className="website-project-tags">
                    {design.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>

                  <div className="website-project-actions">
                    <span className="project-status">
                      <span></span>
                      {design.status}
                    </span>

                    <button
                      type="button"
                      className="project-detail-button"
                      onClick={() =>
                        alert(
                          `Detail desain ${design.name} akan ditambahkan setelah tautan Figma tersedia.`
                        )
                      }
                    >
                      Detail Design
                      <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="website-footer">
        <a href="/" className="website-brand">
          REVALDY<span>RAMADHANI</span>
        </a>

        <p>
          © {new Date().getFullYear()} Revaldy Ramadhani. All rights reserved.
        </p>

        <a href="/#projects">
          Portfolio Utama <i className="bi bi-arrow-up-right"></i>
        </a>
      </footer>
    </main>
  )
}

export default Figma
