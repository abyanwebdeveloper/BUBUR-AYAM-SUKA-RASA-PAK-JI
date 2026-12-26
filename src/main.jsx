import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource/fraunces/latin-600.css';
import '@fontsource/fraunces/latin-700.css';
import '@fontsource/fraunces/latin-900.css';
import '@fontsource/fraunces/latin-700-italic.css';
import '@fontsource/fraunces/latin-900-italic.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/caveat/latin-700.css';

import App from './App.jsx';
import './styles/base.css';
import './styles/header-hero.css';
import './styles/sections-a.css';
import './styles/sections-b.css';
import './styles/drawer.css';
import './styles/responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
