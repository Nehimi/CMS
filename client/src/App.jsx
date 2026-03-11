import LandingPage from './pages/LandingPage'
import HomePage from './pages/HomePage'
import RegistrationPage from './pages/RegistrationPage'
import VisionPage from './pages/VisionPage'
import ServicesPage from './pages/ServicesPage'
import NewsPage from './pages/NewsPage'
import EventsPage from './pages/EventsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import OfferingsPage from './pages/OfferingsPage'
import AboutPage from './pages/AboutPage'
import TestimoniesPage from './pages/TestimoniesPage'
import ChoirPage from './pages/ChoirPage'
import YouthPage from './pages/YouthPage'
import ChildrenPage from './pages/ChildrenPage'
import PrayerPage from './pages/PrayerPage'
import TestimonyDetailPage from './pages/TestimonyDetailPage'
import NewsDetailPage from './pages/NewsDetailPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsOfServicePage from './pages/TermsOfServicePage'
import CookiesPolicyPage from './pages/CookiesPolicyPage'
import ContactPage from './pages/ContactPage'
import Dashboard from './pages/Dashboard'
import AdminRoute from './components/AdminRoute'
import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/login/*" element={<LoginPage />} />
        <Route path="/signup/*" element={<SignupPage />} />
        <Route path="/offerings" element={<OfferingsPage />} />

        {/* Newly added pages from footer */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/testimonies" element={<TestimoniesPage />} />
        <Route path="/testimonies/:id" element={<TestimonyDetailPage />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path="/choir" element={<ChoirPage />} />
        <Route path="/youth" element={<YouthPage />} />
        <Route path="/children" element={<ChildrenPage />} />
        <Route path="/prayer" element={<PrayerPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/cookies" element={<CookiesPolicyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
      </Routes>
      <ScrollToTop />
    </>
  )
}


export default App
