import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/fraunces';        // display typeface (self-hosted)
import '@fontsource-variable/source-sans-3';   // body typeface (self-hosted)
import './styles/tokens.css';
import './styles/global.css';
import './styles/a11y.css';
import App from './App.jsx';
import './styles/responsive.css';              // keep this AFTER App so it loads last and wins ties

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// In production the page arrives already rendered, so React attaches to it ("hydrates").
// In development the container is empty, so React renders from scratch.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
