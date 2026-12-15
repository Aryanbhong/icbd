

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/layout/Header';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTop from './components/layout/BackToTop';

import Home from './pages/Home';
import BankDetails from './components/sections/BankDetails';
import UploadPaymentProof from './pages/UploadProof';
import RegistrationForm from './pages/RegistrationForm';

function AppLayout() {
  const location = useLocation();

  // Hide all global layout elements on the payment proof page
  const isUploadProofPage =
    location.pathname === '/upload-payment-proof';

  return (
    <>
      {/* Skip-to-content link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header */}
      {!isUploadProofPage && <Header />}

      {/* Navbar */}
      {!isUploadProofPage && <Navbar />}

      {/* Main Dynamic View Area */}
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bank-details" element={<BankDetails />} />
          <Route
            path="/upload-payment-proof"
            element={<UploadPaymentProof />}
          />
          <Route
            path="/register/:categoryId"
            element={<RegistrationForm />}
          />
        </Routes>
      </main>

      {/* Footer */}
      {!isUploadProofPage && <Footer />}

      {/* Back To Top */}
      {!isUploadProofPage && <BackToTop />}
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
