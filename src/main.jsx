import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
console.log('main.jsx: starting app render');

const rootEl = document.getElementById('root');
if (!rootEl) {
  console.error('main.jsx: #root element not found');
} else {
  // Wrap App with an ErrorBoundary to display runtime errors instead of a blank screen
  import('./ErrorBoundary').then(({ default: ErrorBoundary }) => {
    createRoot(rootEl).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>,
    );
  }).catch(err => {
    console.error('Failed to load ErrorBoundary', err);
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
}
