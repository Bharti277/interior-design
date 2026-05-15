/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';

// Wrapper to handle scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen selection:bg-luxury-charcoal selection:text-luxury-cream">
        <Navbar />
        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route 
                path="/" 
                element={
                  <PageWrapper>
                    <Home />
                  </PageWrapper>
                } 
              />
              <Route 
                path="/projects" 
                element={
                  <PageWrapper>
                    <Projects />
                  </PageWrapper>
                } 
              />
              <Route 
                path="/project/:id" 
                element={
                  <PageWrapper>
                    <ProjectDetail />
                  </PageWrapper>
                } 
              />
              {/* Fallback for other routes */}
              <Route 
                path="*" 
                element={
                  <div className="pt-40 text-center">
                    <h1 className="text-4xl mb-4">Coming Soon</h1>
                    <p className="opacity-60 uppercase text-[10px] tracking-widest">Section under construction</p>
                  </div>
                } 
              />
            </Routes>
          </AnimatePresence>
        </main>
        
        <footer className="py-24 px-12 border-t border-artistic-text/5 mt-20">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <span className="text-xl font-serif tracking-tighter font-bold uppercase block mb-6">
                Curated Studio
              </span>
              <p className="text-[10px] uppercase tracking-widest leading-relaxed opacity-40 font-bold max-w-[200px]">
                Minimalist explorations of light, shadow, and architectural integrity.
              </p>
            </div>
            
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 block mb-6">Address</span>
              <address className="not-italic text-xs font-serif italic opacity-60 leading-loose">
                Sveavägen 48<br />
                111 34 Stockholm<br />
                Sweden
              </address>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 block mb-6">Dispatch</span>
              <div className="flex flex-col space-y-2 text-xs font-serif italic opacity-60">
                <a href="mailto:studio@curated.arch" className="hover:opacity-100 transition-opacity">studio@curated.arch</a>
                <a href="tel:+460000000" className="hover:opacity-100 transition-opacity">+46 (0) 8 123 45 67</a>
              </div>
            </div>

            <div className="flex flex-col justify-between items-end">
              <div className="flex gap-8 text-[9px] uppercase tracking-[0.3em] font-bold opacity-40">
                <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
                <a href="#" className="hover:opacity-100 transition-opacity">Journal</a>
              </div>
              <div className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-20 mt-12">
                &copy;2024 CURATED ARCHIVE
              </div>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
