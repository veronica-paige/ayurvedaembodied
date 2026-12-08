import { h, render } from '/vendor/preact.mjs';
import App from '/bodymap.js';
const el = document.getElementById('app'); el.textContent = ''; render(h(App, {}), el);
