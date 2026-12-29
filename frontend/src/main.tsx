import {StrictMode, lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Halaman tambahan (tentang kami, artikel & admin) dimuat terpisah supaya halaman utama tetap ringan.
const About = lazy(() => import('./pages/About.tsx'));
const Articles = lazy(() => import('./pages/Articles.tsx'));
const Admin = lazy(() => import('./pages/Admin.tsx'));

const path = window.location.pathname;
const Page = /^\/tentang-kami(\/|$)/.test(path)
  ? About
  : /^\/artikel(\/|$)/.test(path)
    ? Articles
    : /^\/admin(\/|$)/.test(path)
      ? Admin
      : App;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>,
);
