import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Footer from './components/Footer';
import Home from './pages/Home';
import News from './pages/News';
import Hackathons from './pages/Hackathons';
import Opportunities from './pages/Opportunities';
import Fests from './pages/Fests';
import Clubs from './pages/Clubs';
import Feed from './pages/Feed';
import CampusPulse from './pages/CampusPulse';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Ticker />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/campus-pulse" element={<CampusPulse />} />
        <Route path="/hackathons" element={<Hackathons />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/fests" element={<Fests />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <Router>
        <AppContent />
      </Router>
    </>
  );
}
