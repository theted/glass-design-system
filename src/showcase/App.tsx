import { useEffect } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { GlassBackdrop, glassVars } from 'glass-design-system';
import { Header } from './site/Header';
import { Footer } from './site/Footer';
import { ThemeProvider, backdropProps, useTheme } from './site/theme';
import { useVisitCounter } from './site/useVisitCounter';
import Home from './pages/Home';
import GetStarted from './pages/GetStarted';
import Foundations from './pages/Foundations';
import ComponentsIndex from './pages/ComponentsIndex';
import ComponentPage from './pages/ComponentPage';
import Examples from './pages/Examples';
import Backdrops from './pages/Backdrops';
import Playground from './pages/Playground';
import NotFound from './pages/NotFound';
import Studio from './studio/Studio';

/** New page: start at the top, or at the anchor the link names. */
const ScrollRestore = () => {
  const { pathname, hash } = useLocation();
  // Braces, not `return window.scrollTo()`: Chromium's scroll methods now
  // return a Promise, and React would call it as the effect's cleanup.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

/** The header, a page of the docs, and the footer. */
const Docs = () => (
  <div className="site">
    <a href="#main" className="skip-link">
      Skip to the content
    </a>
    <Header />
    <main className="site-main" id="main" tabIndex={-1}>
      <Outlet />
    </main>
    <Footer />
  </div>
);

const Site = () => {
  useVisitCounter();
  const { theme } = useTheme();
  const { palette, texture, grain, motion, ...knobs } = theme;

  // The site's knobs go on :root, so everything follows them: toasts in
  // document.body, the page background, the scrollbars.
  useEffect(() => {
    const root = document.documentElement.style;
    for (const [name, value] of Object.entries(glassVars(knobs))) root.setProperty(name, value);
  });

  return (
    <>
      <GlassBackdrop fixed {...backdropProps(theme)} />
      <ScrollRestore />
      <Routes>
        <Route path="/studio" element={<Studio />} />
        <Route element={<Docs />}>
          <Route path="/" element={<Home />} />
          <Route path="/start" element={<GetStarted />} />
          <Route path="/foundations" element={<Foundations />} />
          <Route path="/components" element={<ComponentsIndex />} />
          <Route path="/components/:slug" element={<ComponentPage />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/backdrops" element={<Backdrops />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
};

const App = () => (
  <ThemeProvider>
    <Site />
  </ThemeProvider>
);

export default App;
