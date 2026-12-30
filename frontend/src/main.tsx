import {StrictMode, lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Halaman artikel & admin dimuat terpisah supaya halaman utama tetap ringan.
const Articles = lazy(() => import('./pages/Articles.tsx'));
const Admin = lazy(() => import('./pages/Admin.tsx'));
const About = lazy(() => import('./pages/About.tsx'));

const path = window.location.pathname;
const Page = /^\/artikel(\/|$)/.test(path) ? Articles : /^\/admin(\/|$)/.test(path) ? Admin : /^\/tentang-kami\/?$/.test(path) ? About : App;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>,
);
