import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';

// Surface script errors instead of a silently blank page (ported from the
// original inline guard). Show script errors on the page instead of a silent blank.
window.addEventListener('error', (e) => {
  let d = document.getElementById('err');
  if (!d) {
    d = document.createElement('div');
    d.id = 'err';
    d.setAttribute('role', 'alert');
    d.style.cssText =
      'position:fixed;left:12px;right:12px;bottom:12px;z-index:99;padding:12px 14px;' +
      'border-radius:8px;background:#3B3122;color:#F5EAD3;' +
      'font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap;max-height:40vh;overflow:auto;';
    document.body.appendChild(d);
  }
  d!.textContent = 'Script error: ' + ((e as any).message || 'unknown');
});

// The body "pre" class hides the scene until onReady reveals it.
document.body.classList.add('pre');
createRoot(document.getElementById('root')!).render(<App />);
