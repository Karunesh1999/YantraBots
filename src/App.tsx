import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AchievementsPage from './pages/AchievementsPage'
import CoursesPage from './pages/CoursesPage'
import HomePage from './pages/HomePage'
import MorePage from './pages/MorePage'
import PortalPage from './pages/PortalPage'
import RegisterPage from './pages/RegisterPage'
import SchedulePage from './pages/SchedulePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/portal" element={<PortalPage />} />
        <Route path="/more" element={<MorePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
