/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppProvider, useApp } from './context/AppContext';
import { LandingView } from './components/LandingView';
import { motion, useScroll, useSpring } from 'framer-motion';
import { initGA, logPageView } from './utils/analytics';

// Lazy-loaded route views & non-critical widgets for fast initial FCP/LCP
const BookingView = lazy(() => import('./components/BookingView').then(m => ({ default: m.BookingView })));
const AdminView = lazy(() => import('./components/AdminView').then(m => ({ default: m.AdminView })));
const AdminLogin = lazy(() => import('./components/AdminLogin').then(m => ({ default: m.AdminLogin })));
const EditorLogin = lazy(() => import('./components/EditorLogin').then(m => ({ default: m.EditorLogin })));
const ChatAgent = lazy(() => import('./components/ChatAgent').then(m => ({ default: m.ChatAgent })));
const SkinAnalyzer = lazy(() => import('./components/SkinAnalyzer').then(m => ({ default: m.SkinAnalyzer })));
const VideoRoom = lazy(() => import('./components/VideoRoom').then(m => ({ default: m.VideoRoom })));
const PatientPortal = lazy(() => import('./components/PatientPortal').then(m => ({ default: m.PatientPortal })));
const BlogDetailView = lazy(() => import('./components/BlogDetailView').then(m => ({ default: m.BlogDetailView })));
const TestimonialsView = lazy(() => import('./components/TestimonialsView').then(m => ({ default: m.TestimonialsView })));
const AboutView = lazy(() => import('./components/AboutView').then(m => ({ default: m.AboutView })));
const AboutDermElixirView = lazy(() => import('./components/AboutDermElixirView').then(m => ({ default: m.AboutDermElixirView })));
const AboutGyandeepMedicareView = lazy(() => import('./components/AboutGyandeepMedicareView').then(m => ({ default: m.AboutGyandeepMedicareView })));
const GalleryView = lazy(() => import('./components/GalleryView').then(m => ({ default: m.GalleryView })));
const FaqView = lazy(() => import('./components/FaqView').then(m => ({ default: m.FaqView })));
const TreatmentsView = lazy(() => import('./components/TreatmentsView').then(m => ({ default: m.TreatmentsView })));
const TreatmentDetailView = lazy(() => import('./components/TreatmentDetailView').then(m => ({ default: m.TreatmentDetailView })));

// Initialize Google Analytics
initGA();

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
      <div className="w-8 h-8 rounded-full border-2 border-[var(--terracotta)] border-t-transparent animate-spin" />
    </div>
  );
}

// Helper to scroll to top and log page views on route changes
function RouteChangeTracker() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    logPageView(location.pathname);
  }, [location]);

  return null;
}

// Protected Route for Admin
const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    if (localStorage.getItem('dermelixir_editor_token')) {
      return <Navigate to="/editor" replace />;
    }
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

// Protected Route for Staff / Content Editor
const EditorRoute = ({ children }: { children: React.ReactNode }) => {
  const isEditorAuth = !!localStorage.getItem('dermelixir_editor_token') || !!localStorage.getItem('dermelixir_admin_token');
  if (!isEditorAuth) return <Navigate to="/editor/login" replace />;
  return <>{children}</>;
};

// Layout with ChatAgent and Scroll Progress
function AppLayout({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const location = useLocation();
  const navigate = useNavigate();
  const isAdminArea = location.pathname.startsWith('/admin') || location.pathname.startsWith('/editor') || location.pathname.startsWith('/staff');

  return (
    <>
      <motion.div
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'var(--rose)',
          transformOrigin: '0%',
          zIndex: 9999,
        }}
      />
      {!isAdminArea && (
        <Suspense fallback={null}>
          <ChatAgent onStartBooking={() => navigate('/booking')} />
        </Suspense>
      )}
      <div className={isAdminArea ? '' : 'overflow-x-hidden'}>
        {children}
      </div>
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        <BrowserRouter>
          <RouteChangeTracker />
          <AppLayout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<LandingView />} />
                <Route path="/booking" element={<><LandingView /><BookingView /></>} />
                <Route path="/best-dermatologist-in-varanasi-dr-megha-singh-pundir" element={<AboutView />} />
                <Route path="/about-derm-elixir" element={<AboutDermElixirView />} />
                <Route path="/about-gyandeep-medicare" element={<AboutGyandeepMedicareView />} />
                <Route path="/about" element={<Navigate to="/best-dermatologist-in-varanasi-dr-megha-singh-pundir" replace />} />
                <Route path="/gallery" element={<GalleryView />} />
                <Route path="/testimonials" element={<TestimonialsView />} />
                <Route path="/faqs" element={<FaqView />} />
                <Route path="/treatments" element={<TreatmentsView />} />
                <Route path="/treatments/:slug" element={<TreatmentDetailView />} />
                <Route path="/skin-analyzer" element={<SkinAnalyzer />} />
                <Route path="/patient-portal" element={<PatientPortal />} />
                <Route path="/video-room" element={<VideoRoom />} />
                <Route path="/blog/:slug" element={<BlogDetailView />} />

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminRoute><AdminView /></AdminRoute>} />

                {/* Staff / Content Editor Routes */}
                <Route path="/editor/login" element={<EditorLogin />} />
                <Route path="/editor" element={<EditorRoute><AdminView isEditor={true} /></EditorRoute>} />
                <Route path="/staff" element={<Navigate to="/editor" replace />} />
                <Route path="/staff/login" element={<Navigate to="/editor/login" replace />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </AppLayout>
        </BrowserRouter>
      </AppProvider>
    </HelmetProvider>
  );
}
