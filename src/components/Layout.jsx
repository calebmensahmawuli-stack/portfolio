import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollToHash from './ScrollToHash.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import { useReveal } from '../hooks/useReveal.js';

export default function Layout() {
  useReveal();
  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollToHash />
    </>
  );
}
