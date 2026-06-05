import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

// import.meta.env.BASE_URL is the Vite `base` ("/seo-analyzer/" on GitHub
// Pages, "/" in dev). Passing it as the router basename lets deep links such
// as /seo-analyzer/report/<id> resolve correctly under the subdirectory.
const basename = import.meta.env.BASE_URL;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
