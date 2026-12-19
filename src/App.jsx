import { Analytics } from '@vercel/analytics/react';
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import {
  LanguageProvider,
  useLanguage,
} from './context/LanguageContext'

import './App.css'

import FullPortfolio from './pages/FullPortfolio.jsx'
import Website from './pages/Website.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import TalentTrackPreview from './preweb/TalentTrackPreview.jsx'
import HRISPreview from './preweb/HRISPreview'
import SistemKeuanganPreview from './preweb/SistemKeuanganPreview.jsx'
import RestoPreview from './preweb/RestoPreview.jsx'
import Figma from './pages/Figma.jsx'

// =========================================
// SCROLL TO TOP
// =========================================

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1))

      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'auto',
      })
    }
  }, [pathname, hash])

  return null
}

// =========================================
// NOT FOUND
// =========================================

function NotFound() {
  const { lang } = useLanguage()
  const isEnglish = lang === 'en'

  return (
    <main className="content-section">
      <div className="container">
        <h1 className="section-title">
          {isEnglish
            ? 'Page Not Found'
            : 'Halaman Tidak Ditemukan'}
        </h1>

        <p className="section-intro">
          {isEnglish
            ? 'The page you are looking for is unavailable.'
            : 'Halaman yang kamu cari tidak tersedia.'}
        </p>

        <a href="/" className="button button-gold">
          {isEnglish
            ? 'Back to Portfolio'
            : 'Kembali ke Portfolio'}
        </a>
      </div>
    </main>
  )
}

// =========================================
// APP ROUTES
// =========================================

function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* MAIN PORTFOLIO HOMEPAGE */}
        <Route
          path="/"
          element={<FullPortfolio />}
        />

        {/* WEBSITE PROJECT COLLECTION */}
        <Route
          path="/website"
          element={<Website />}
        />

        {/* DYNAMIC PROJECT DETAIL */}
        <Route
          path="/website/:projectId"
          element={<ProjectDetail />}
        />

        {/* TALENTTRACK SHOWCASE */}
        <Route
          path="/preweb/talenttrack"
          element={<TalentTrackPreview />}
        />

        {/* HRIS SHOWCASE */}
        <Route
          path="/preweb/hris"
          element={<HRISPreview />}
        />

        {/* SISTEM KEUANGAN SHOWCASE */}
        <Route
          path="/preweb/sistem-keuangan"
          element={<SistemKeuanganPreview />}
        />

        {/* RESTO SHOWCASE */}
        <Route
          path="/preweb/resto"
          element={<RestoPreview />}
        />

        {/* FIGMA */}
        <Route
          path="/figma"
          element={<Figma />}
        />

        {/* NOT FOUND */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  )
}

// =========================================
// APP PROVIDER
// =========================================

function App() {
  return (
    <LanguageProvider>
      <AppRoutes />

      {/* VERCEL WEB ANALYTICS */}
      <Analytics />
    </LanguageProvider>
  )
}

export default App