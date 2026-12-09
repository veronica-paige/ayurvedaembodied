import { h, render } from '/vendor/preact.mjs';
import App from '/baja.js';
const el = document.getElementById('app'); el.textContent = ''; render(h(App, {}), el);
