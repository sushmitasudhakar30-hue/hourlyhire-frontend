import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './index.css';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/line-loader.css';
import './styles/preloader.css';
import './styles/skeleton.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
