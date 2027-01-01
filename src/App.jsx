import { useEffect, useLayoutEffect } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Nav } from './components/Chrome.jsx';
import { useReveal } from './components/ui.jsx';
import Catalog from './pages/Catalog.jsx';
import Contact from './pages/Contact.jsx';
import Eye from './pages/Eye.jsx';
import Home from './pages/Home.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import NotFound from './pages/NotFound.jsx';
import OperatorsPage from './pages/OperatorsPage.jsx';
import StudyCase from './pages/StudyCase.jsx';
import { initSmoothScroll, scrollToTarget } from './smooth.js';

function Layout() {
  const { pathname, search, hash } = useLocation();
  useReveal(pathname + search);
  useEffect(() => initSmoothScroll(), []);

  // New page: start at the top, or jump to the #section in the link.
  useLayoutEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    scrollToTarget(el || 0, { immediate: true });
  }, [pathname, search, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="frame" id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="eye" element={<Eye />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="study" element={<StudyCase />} />
        <Route path="operators" element={<OperatorsPage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
