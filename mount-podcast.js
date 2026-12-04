import { h, render } from '/vendor/preact.mjs';
import App from '/podcast.js';
const el = document.getElementById('app'); el.textContent = ''; render(h(App, {}), el);
