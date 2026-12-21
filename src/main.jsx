import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Home from './pages/Home.jsx';
// import About from './pages/About.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} /> */}
      </Routes>
      <SpeedInsights />
    </BrowserRouter>
  </StrictMode>
);