import RegistrationPage from './pages/RegistrationPage'
import VisionPage from './pages/VisionPage'
import SermonsPage from './pages/SermonsPage'
import NewsPage from './pages/NewsPage'
import EventsPage from './pages/EventsPage'
import AuthPage from './pages/AuthPage'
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
import SermonPlayPage from './pages/SermonPlayPage'
import ChannelPage from './pages/ChannelPage'
import SubscriptionsPage from './pages/SubscriptionsPage'
import CharityPage from './pages/CharityPage'
import CharityRegistrationPage from './pages/CharityRegistrationPage'
import { Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/news" replace />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/sermons" element={<SermonsPage />} />
        <Route path="/sermons/play/:id" element={<SermonPlayPage />} />
        <Route path="/channel/:name" element={<ChannelPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/auth/*" element={<AuthPage />} />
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
        <Route path="/charity" element={<CharityPage />} />
        <Route path="/charity/register" element={<CharityRegistrationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
      </Routes>
      <ScrollToTop />
    </>
  )
}


export default App
