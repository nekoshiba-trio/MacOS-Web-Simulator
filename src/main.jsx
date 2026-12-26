const BASE = '/MacOS-Web-Simulator';
const fix = (url) => (typeof url === 'string' && url.startsWith('/') && !url.startsWith(BASE) && !url.startsWith('//')) ? BASE + url : url;
const origSetAttr = Element.prototype.setAttribute;
Element.prototype.setAttribute = function(name, value) {
  if ((name === 'src' || name === 'href') && this.tagName === 'IMG') value = fix(value);
  return origSetAttr.call(this, name, value);
};
const desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
Object.defineProperty(HTMLImageElement.prototype, 'src', {
  set(v) { desc.set.call(this, fix(v)); },
  get() { return desc.get.call(this); }
});
const origSetProp = CSSStyleDeclaration.prototype.setProperty;
CSSStyleDeclaration.prototype.setProperty = function(prop, val, prio) {
  if (typeof val === 'string' && val.includes('url("/')) val = val.replace(/url\("\/(?!MacOS-Web-Simulator)/g, 'url("' + BASE + '/');
  if (typeof val === 'string' && val.includes("url('/")) val = val.replace(/url\('\/(?!MacOS-Web-Simulator)/g, "url('" + BASE + "/");
  return origSetProp.call(this, prop, val, prio);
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
