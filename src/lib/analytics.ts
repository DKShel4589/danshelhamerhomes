/**
 * Google Analytics 4.
 * The measurement id lives here so it can be changed in one place.
 * BaseLayout includes gtag.js only when Netlify's CONTEXT is "production"
 * (not local dev, deploy-preview, or branch-deploy).
 */
export const measurementId = 'G-5KWG8896HT';

/** Inline bootstrap. Kept in the shape Google documents for gtag.js. */
export function gtagConfigSnippet(): string {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${measurementId}');`;
}

/**
 * Site-wide helper for generate_lead.
 * Included on every build so preview and local pages can be checked with
 * ?ga_debug=1. When gtag is absent this installs a no-op stub, and the
 * event helper also bails out unless window.gtag is a function.
 * Debug mode logs the event and does not send it. The flag is remembered
 * in sessionStorage so it still applies on the thank-you page after a
 * normal form POST. The stored value is only the form name, never field
 * values.
 */
export const leadTrackingScript = `
(function () {
  if (window.__dshLeadTracking) return;
  window.__dshLeadTracking = true;

  var DEBUG_KEY = 'ga_debug';
  var FORM_KEY = 'ga_lead_form';

  if (typeof window.gtag !== 'function') {
    window.gtag = function () {};
  }

  function validFormName(value) {
    return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
  }

  function debugRequested() {
    return new URLSearchParams(window.location.search).get('ga_debug') === '1';
  }

  function debugOn() {
    try {
      if (debugRequested()) {
        sessionStorage.setItem(DEBUG_KEY, '1');
        return true;
      }
      return sessionStorage.getItem(DEBUG_KEY) === '1';
    } catch (err) {
      return debugRequested();
    }
  }

  function trackGenerateLead(formName) {
    if (!validFormName(formName)) return;
    var payload = { form_name: formName, page_path: window.location.pathname };
    if (debugOn()) {
      console.log('generate_lead', payload);
      return;
    }
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'generate_lead', payload);
  }

  // Netlify removes the netlify and data-netlify attributes from the
  // published HTML. The form name and the thank-you action stay.
  function netlifyFormName(form) {
    if (!form || String(form.nodeName).toUpperCase() !== 'FORM') return '';
    var hidden = form.querySelector('input[name="form-name"]');
    var fromHidden = hidden && hidden.value;
    var fromAttr = form.getAttribute('name') || '';
    var formName = validFormName(fromHidden) ? fromHidden : (validFormName(fromAttr) ? fromAttr : '');
    if (!formName) return '';
    var action = form.getAttribute('action') || '';
    var postsToThanks = action.indexOf('/thank-you') !== -1;
    var marked = form.hasAttribute('data-netlify') || form.hasAttribute('netlify');
    if (!postsToThanks && !marked) return '';
    return formName;
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    var formName = netlifyFormName(form);
    if (!formName) return;
    try {
      sessionStorage.setItem(FORM_KEY, formName);
    } catch (err) {}
    if (!debugOn()) return;
    try {
      var action = form.getAttribute('action') || '/thank-you/';
      var url = new URL(action, window.location.origin);
      url.searchParams.set('form', formName);
      url.searchParams.set('ga_debug', '1');
      form.setAttribute('action', url.pathname + url.search);
    } catch (err) {}
  }, true);

  var path = window.location.pathname.replace(/\\/+$/, '') || '/';
  if (path !== '/thank-you') return;

  var params = new URLSearchParams(window.location.search);
  var queryForm = params.get('form');
  var storedForm = '';
  try {
    storedForm = sessionStorage.getItem(FORM_KEY) || '';
    sessionStorage.removeItem(FORM_KEY);
  } catch (err) {}

  var formName = '';
  if (validFormName(storedForm)) {
    formName = storedForm;
  } else if (validFormName(queryForm)) {
    var navType = 'navigate';
    try {
      var nav = performance.getEntriesByType('navigation')[0];
      if (nav && nav.type) navType = nav.type;
    } catch (err) {}
    if (navType === 'navigate') formName = queryForm;
  }

  if (formName) trackGenerateLead(formName);
})();
`.trim();
