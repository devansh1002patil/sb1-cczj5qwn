import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ThankYou from './pages/ThankYou';
import BookAuditPage from './pages/BookAuditPage';

import WebDevelopmentPackage from './pages/packages/WebDevelopmentPackage';
import MetaAdsPackage from './pages/packages/MetaAdsPackage';
import GoogleAdsPackage from './pages/packages/GoogleAdsPackage';
import SocialMediaPackage from './pages/packages/SocialMediaPackage';
import VideoEditingPackage from './pages/packages/VideoEditingPackage';
import ContentCreationPackage from './pages/packages/ContentCreationPackage';
import PrepaymentPackage from './pages/packages/PrepaymentPackage'; // <-- Add this line

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <Reviews />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/book-audit" element={<BookAuditPage />} />
        <Route path="/packages/website-development" element={<WebDevelopmentPackage />} />
        <Route path="/packages/prepayment" element={<PrepaymentPackage />} /> {/* <-- Add this line */}
        <Route path="/packages/meta-ads" element={<MetaAdsPackage />} />
        <Route path="/packages/google-ads" element={<GoogleAdsPackage />} />
        <Route path="/packages/social-media" element={<SocialMediaPackage />} />
        <Route path="/packages/video-editing" element={<VideoEditingPackage />} />
        <Route path="/packages/content-creation" element={<ContentCreationPackage />} />
      </Routes>
    </Router>
  );
}
export default App;
