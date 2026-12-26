const BASE = window.location.pathname.startsWith('/MacOS-Web-Simulator') ? '/MacOS-Web-Simulator' : '';
const fix = (url) => (typeof url === 'string' && url.startsWith('/') && !url.startsWith(BASE) && !url.startsWith('//')) ? BASE + url : url;
const fixCss = (val) => typeof val === 'string' ? val.replace(/url\((['"]?)\/(?!MacOS-Web-Simulator)/g, 'url($1' + BASE + '/') : val;

const origSetAttr = Element.prototype.setAttribute;
Element.prototype.setAttribute = function(name, value) {
  if (name === 'src' || name === 'href') value = fix(value);
  if (name === 'style') value = fixCss(value);
  return origSetAttr.call(this, name, value);
};
const imgDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
Object.defineProperty(HTMLImageElement.prototype, 'src', {
  set(v) { imgDesc.set.call(this, fix(v)); },
  get() { return imgDesc.get.call(this); }
});
const bgDesc = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, 'backgroundImage');
if (bgDesc && bgDesc.set) {
  Object.defineProperty(CSSStyleDeclaration.prototype, 'backgroundImage', {
    set(v) { bgDesc.set.call(this, fixCss(v)); },
    get() { return bgDesc.get.call(this); }
  });
}
const origSetProp = CSSStyleDeclaration.prototype.setProperty;
CSSStyleDeclaration.prototype.setProperty = function(prop, val, prio) {
  return origSetProp.call(this, prop, fixCss(val), prio);
};


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swPath = window.location.pathname.startsWith('/MacOS-Web-Simulator')
      ? '/MacOS-Web-Simulator/sw.js'
      : '/sw.js';
    navigator.serviceWorker.register(swPath).catch(() => {});
  });
}
