import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/globals.css';

/* index.html ships with class="no-js", which forces every data-reveal element
   to stay visible. Removing it here hands control to the animations — so if
   this bundle ever fails to load, the page still reads correctly. */
document.documentElement.classList.remove('no-js');

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
