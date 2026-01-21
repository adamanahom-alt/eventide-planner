import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import TestimonialsPage from './pages/TestimonialsPage';
import BookingPage from './pages/BookingPage';
import PricingPage from './pages/PricingPage';
import VendorsPage from './pages/VendorsPage';
import TimelinePage from './pages/TimelinePage';
import ClientPortalPage from './pages/ClientPortalPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/vendors" element={<VendorsPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/client-portal" element={<ClientPortalPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
