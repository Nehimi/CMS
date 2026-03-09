import LandingPage from './pages/LandingPage'
import RegistrationPage from './pages/RegistrationPage'
import VisionPage from './pages/VisionPage'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="/vision" element={<VisionPage />} />
    </Routes>
  )
}

export default App
