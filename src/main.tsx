import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';

document.documentElement.classList.remove('no-js');
createRoot(document.getElementById('root')!).render(<App />);
