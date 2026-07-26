/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { BottomNav } from './components/layout/BottomNav';
import { Hero } from './components/home/Hero';
import { EmergencyBar } from './components/home/EmergencyBar';
import { WhatIsCrime } from './components/home/WhatIsCrime';
import { LawSection } from './components/home/LawSection';
import { ReportForm } from './components/report/ReportForm';
import { AboutPage } from './components/pages/AboutPage';
import { RightsPage } from './components/pages/RightsPage';
import { DonationPage } from './components/pages/DonationPage';
import { TransparencyPage } from './components/pages/TransparencyPage';
import { MapPage } from './components/pages/MapPage';
import { Skeleton, PageSkeleton } from './components/ui/Skeleton';
import { FloatingReportButton } from './components/ui/FloatingReportButton';
import { ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'report' | 'about' | 'rights' | 'donations' | 'transparency' | 'map'>('home');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial app load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigate = (page: 'home' | 'report' | 'about' | 'rights' | 'donations' | 'transparency' | 'map') => {
    setIsLoading(true);
    setCurrentPage(page);
    setTimeout(() => setIsLoading(false), 600);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      <Header 
        currentPage={currentPage}
        onNavigate={navigate} 
      />
      
      <main className="flex-grow flex flex-col pb-16 md:pb-0">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PageSkeleton />
            </motion.div>
          ) : (
            <>
              {currentPage === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Hero 
                    onStartReport={() => navigate('report')} 
                    onNavigateRights={() => navigate('rights')}
                  />
                  <EmergencyBar />
                  <WhatIsCrime onSeeAllRights={() => navigate('rights')} />
                  <LawSection />
                </motion.div>
              )}

              {currentPage === 'report' && (
                <motion.div
                  key="report"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="py-8"
                >
                  <ReportForm onCancel={() => navigate('home')} />
                </motion.div>
              )}

              {currentPage === 'about' && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <AboutPage onNavigateTransparency={() => navigate('transparency')} />
                </motion.div>
              )}

              {currentPage === 'rights' && (
                <motion.div
                  key="rights"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <RightsPage />
                </motion.div>
              )}

              {currentPage === 'donations' && (
                <motion.div
                  key="donations"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <DonationPage />
                </motion.div>
              )}

              {currentPage === 'transparency' && (
                <motion.div
                  key="transparency"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <TransparencyPage />
                </motion.div>
              )}

              {currentPage === 'map' && (
                <motion.div
                  key="map"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <MapPage />
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>
      </main>

      {currentPage === 'about' && <Footer onNavigate={navigate} />}
      <BottomNav currentPage={currentPage} onNavigate={navigate} />
      <FloatingReportButton 
        onClick={() => navigate('report')} 
        isVisible={currentPage !== 'report'} 
      />

      {/* Trust Indicator - Sticky Bottom Left */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border border-royal/20">
        <ShieldCheck className="w-5 h-5 text-royal" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-navy opacity-70">
          Site Oficial de Utilidade Pública
        </span>
      </div>
    </div>
  );
}
