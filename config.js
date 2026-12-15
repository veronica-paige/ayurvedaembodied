/* Āyurveda Embodied · site settings */
window.AE_CONFIG = {
  // HubSpot account (portal) ID
  hubspotPortalId: '244880885',
  // One HubSpot form per digestive fire. Each form sends its own results email.
  // Paste each form's ID here (HubSpot > Marketing > Forms > form > Share/Embed code, "formId").
  hubspotForms: {
    v: 'd0b02d28-96d3-4d84-9113-fe20ddb01f1e', // The Flickering Fire (Vishama)
    t: 'c2d5b70b-c294-4c46-8253-602dbee4ec11', // The Blazing Fire (Tīkṣṇa)
    m: 'c27d7d9e-014e-4886-b74b-1a7d79636263', // The Slow Fire (Manda)
    s: '51017722-8ad5-41eb-ba68-7795671e8422'  // The Steady Fire (Sama)
  },
  // Contact property for the "Letters from the Kitchen" Substack opt-in (set once the forms include it)
  substackOptInField: ''
};

/* Quiz → HubSpot: adds the person to your HubSpot contacts and triggers that form's results email */
window.aeQuizSubmit = function (d) {
  var c = window.AE_CONFIG || {};
  var formId = c.hubspotForms && c.hubspotForms[d.type];
  if (!c.hubspotPortalId || !formId) return;
  var first = (d.name || '').split(' ')[0];
  var body = {
    fields: [
      { objectTypeId: '0-1', name: 'email', value: d.email },
      { objectTypeId: '0-1', name: 'firstname', value: first }
    ],
    context: { pageUri: location.href, pageName: document.title }
  };
  // "Letters from the Kitchen" (Substack) opt-in, saved on the contact so you can import opted-in emails into Substack
  if (c.substackOptInField) body.fields.push({ objectTypeId: '0-1', name: c.substackOptInField, value: d.consent ? 'true' : 'false' });
  fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + c.hubspotPortalId + '/' + formId, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  }).catch(function () {});
};

/* Cal.com: open booking links as a pop-up on the page instead of a new tab */
(function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
Cal('init', { origin: 'https://cal.com' });
Cal('ui', { theme: 'light', cssVarsPerTheme: { light: { 'cal-brand': '#56222A' } }, hideEventTypeDetails: false });
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="https://cal.com/"]');
  if (!a || !window.Cal) return;
  e.preventDefault();
  try { window.Cal('modal', { calLink: a.getAttribute('href').replace('https://cal.com/', ''), config: { layout: 'month_view' } }); }
  catch (err) { window.open(a.href, '_blank', 'noopener'); }
}, true);
