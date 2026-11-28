import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './site.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
