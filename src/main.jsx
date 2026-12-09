import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/primitives.css';
import './styles/pages/home.css';
import './styles/pages/lessons.css';
import './styles/pages/exams.css';
import './styles/pages/practice.css';
import './styles/legacy.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
