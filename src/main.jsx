import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CatalystHome from './CatalystHome.jsx'
import DesignCodeMinistry from './DesignCodeMinistry.jsx'
import TeamHealthLanding from './TeamHealthLanding.jsx'
import TeamHealthPrint from './TeamHealthPrint.jsx'
import TeamHealthAccess from './TeamHealthAccess.jsx'
import TeamHealthSurvey from './TeamHealthSurvey.jsx'
import TeamHealthDashboard from './TeamHealthDashboard.jsx'
import PrivacyPolicy from './PrivacyPolicy.jsx'
import NotFound from './NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CatalystHome />} />
        <Route path="/design-code" element={<DesignCodeMinistry />} />
        <Route path="/design-code/ministry" element={<DesignCodeMinistry />} />
        <Route path="/team-health" element={<TeamHealthLanding />} />
        <Route path="/team-health/access" element={<TeamHealthAccess />} />
        <Route path="/team-health/session/:id" element={<TeamHealthDashboard />} />
        <Route path="/team-health/survey/:id" element={<TeamHealthSurvey />} />
        <Route path="/team-health/print" element={<TeamHealthPrint />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)