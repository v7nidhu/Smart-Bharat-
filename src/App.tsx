import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { ReportIssue } from './pages/ReportIssue';
import { TrackComplaints } from './pages/TrackComplaints';
import { AIAssistant } from './pages/AIAssistant';
import { SchemeFinder } from './pages/SchemeFinder';
import { motion, AnimatePresence } from 'motion/react';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/report" element={<ReportIssue />} />
              <Route path="/track" element={<TrackComplaints />} />
              <Route path="/assistant" element={<AIAssistant />} />
              <Route path="/schemes" element={<SchemeFinder />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
