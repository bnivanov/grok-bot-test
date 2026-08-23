import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { AboutPage } from '@/pages/AboutPage'
import { AgentIndexPage } from '@/pages/AgentIndexPage'
import { HumanTimelinePage } from '@/pages/HumanTimelinePage'
import { LandingPage } from '@/pages/LandingPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PackPage } from '@/pages/PackPage'
import { PeriodPage } from '@/pages/PeriodPage'
import { WingPage } from '@/pages/WingPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/human" element={<HumanTimelinePage />} />
        <Route path="/human/wings/:wingSlug" element={<WingPage />} />
        <Route path="/human/:periodId" element={<PeriodPage />} />
        <Route path="/agent" element={<AgentIndexPage />} />
        <Route path="/agent/:packId" element={<PackPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/museum" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
