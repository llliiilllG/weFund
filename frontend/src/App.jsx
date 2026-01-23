import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import ScrollLandingPage from './pages/ScrollLandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import BrowsePage from './pages/BrowsePage.jsx';
import CampaignDetailPage from './pages/CampaignDetailPage.jsx';
import MyDonationsPage from './pages/MyDonationsPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import StartCampaignPage from './pages/StartCampaignPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import ThankYouPage from './pages/ThankYouPage.jsx';

const AppLayout = () => {
  const location = useLocation();
  const isScrollLanding = location.pathname === '/';

  return (
    <div className={`app-shell${isScrollLanding ? ' scroll-mode' : ''}`}>
      <Navbar />
      {isScrollLanding ? (
        <main className="scroll-main">
          <Routes>
            <Route path="/" element={<ScrollLandingPage />} />
          </Routes>
        </main>
      ) : (
        <>
          <div className="app-stage">
            <main className="app-container">
              <Routes>
                <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help" element={<FaqPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/explore" element={<BrowsePage />} />
          <Route path="/campaigns/:id" element={<CampaignDetailPage />} />
          <Route
            path="/thank-you"
            element={
              <ProtectedRoute>
                <ThankYouPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-donations"
            element={
              <ProtectedRoute>
                <MyDonationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/start-campaign"
            element={
              <ProtectedRoute>
                <StartCampaignPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
              </Routes>
            </main>
          </div>
          <Footer />
        </>
      )}
    </div>
  );
};

const App = () => (
  <Router>
    <AuthProvider>
      <AppLayout />
    </AuthProvider>
  </Router>
);

export default App;
