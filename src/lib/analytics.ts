/**
 * Google Analytics 4.
 * The measurement id lives here so it can be changed in one place.
 * BaseLayout includes gtag.js only when Netlify's CONTEXT is "production"
 * (not local dev, deploy-preview, or branch-deploy).
 *
 * generate_lead fires once on the thank-you page after a form submit.
 * Parameters are form_name, form_type, community (only when the form has one),
 * and page_path. page_path is the page that held the form when that path
 * was passed through. No name, email, phone, address, or message is sent.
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
 * normal form POST. The stored value is the form name, form type, community
 * slug, and page path. Field values are never stored.
 * A thank-you refresh does not send the event again.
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

  function validSlug(value) {
    return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
  }

  function validPath(value) {
    return typeof value === 'string' && /^\\/[a-z0-9/_-]{0,180}$/.test(value);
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

  function hiddenValue(form, name) {
    var el = form.querySelector('input[type="hidden"][name="' + name + '"]');
    return el && typeof el.value === 'string' ? el.value : '';
  }

  function actionParams(form) {
    var empty = { type: '', community: '', page: '' };
    try {
      var action = form.getAttribute('action') || '';
      var url = new URL(action, window.location.origin);
      return {
        type: url.searchParams.get('type') || '',
        community: url.searchParams.get('community') || '',
        page: url.searchParams.get('page') || ''
      };
    } catch (err) {
      return empty;
    }
  }

  function leadContext(form, formName) {
    var fromAction = actionParams(form);
    var formType = hiddenValue(form, 'form_type') || fromAction.type || formName;
    var community = hiddenValue(form, 'community') || fromAction.community;
    var pagePath = hiddenValue(form, 'page_path') || fromAction.page || window.location.pathname;
    return {
      form_name: formName,
      form_type: formType,
      community: community,
      page_path: pagePath
    };
  }

  function buildPayload(ctx) {
    if (!ctx || !validSlug(ctx.form_name)) return null;
    var payload = { form_name: ctx.form_name };
    var formType = validSlug(ctx.form_type) ? ctx.form_type : ctx.form_name;
    payload.form_type = formType;
    if (validSlug(ctx.community)) payload.community = ctx.community;
    payload.page_path = validPath(ctx.page_path) ? ctx.page_path : window.location.pathname;
    return payload;
  }

  function trackGenerateLead(ctx) {
    var payload = buildPayload(ctx);
    if (!payload) return;
    if (debugOn()) {
      console.log('generate_lead', payload);
      return;
    }
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'generate_lead', payload);
  }

  window.dshTrackLeadForm = function (form) {
    var formName = netlifyFormName(form);
    if (!formName) {
      var hidden = form && form.querySelector ? form.querySelector('input[name="form-name"]') : null;
      var fromHidden = hidden && hidden.value;
      var fromAttr = form && form.getAttribute ? form.getAttribute('name') || '' : '';
      formName = validSlug(fromHidden) ? fromHidden : validSlug(fromAttr) ? fromAttr : '';
    }
    if (!formName) return;
    trackGenerateLead(leadContext(form, formName));
  };

  // Netlify removes the netlify and data-netlify attributes from the
  // published HTML. The form name and the thank-you action stay.
  function netlifyFormName(form) {
    if (!form || String(form.nodeName).toUpperCase() !== 'FORM') return '';
    var hidden = form.querySelector('input[name="form-name"]');
    var fromHidden = hidden && hidden.value;
    var fromAttr = form.getAttribute('name') || '';
    var formName = validSlug(fromHidden) ? fromHidden : (validSlug(fromAttr) ? fromAttr : '');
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
      sessionStorage.setItem(FORM_KEY, JSON.stringify(leadContext(form, formName)));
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
  var stored = null;
  try {
    var raw = sessionStorage.getItem(FORM_KEY) || '';
    sessionStorage.removeItem(FORM_KEY);
    if (raw.charAt(0) === '{') stored = JSON.parse(raw);
    else if (validSlug(raw)) stored = { form_name: raw };
  } catch (err) {
    stored = null;
  }

  if (!stored || !validSlug(stored.form_name)) {
    var navType = 'navigate';
    try {
      var nav = performance.getEntriesByType('navigation')[0];
      if (nav && nav.type) navType = nav.type;
    } catch (err) {}
    if (navType !== 'navigate' || !validSlug(params.get('form'))) return;
    stored = {
      form_name: params.get('form'),
      form_type: params.get('type') || '',
      community: params.get('community') || '',
      page_path: params.get('page') || ''
    };
  }

  trackGenerateLead(stored);
})();
`.trim();

/**
 * Click events for buyer calls to action.
 * Listens for [data-track] and sends a slug event with page_path.
 * Optional data-track-location and data-pathway are included when they
 * are short slugs. No name, email, phone, or message is read.
 * ?ga_debug=1 logs the event and does not send it.
 */
/**
 * Inline AJAX handler for the content lead forms.
 * Posts the same Netlify Forms payload the other forms use, then shows
 * the thank-you or error line already in the markup. generate_lead fires
 * only after a successful response, through dshTrackLeadForm.
 */
export const contentLeadScript = `
(function () {
  if (window.__dshContentLead) return;
  window.__dshContentLead = true;

  function cardOf(form) {
    return form && form.closest ? form.closest('[data-content-lead]') : null;
  }

  function setHidden(node, hidden) {
    if (!node) return;
    if (hidden) node.setAttribute('hidden', '');
    else node.removeAttribute('hidden');
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    var card = cardOf(form);
    if (!card || String(form.nodeName).toUpperCase() !== 'FORM') return;
    event.preventDefault();

    var success = card.querySelector('[data-lead-success]');
    var error = card.querySelector('[data-lead-error]');
    var button = form.querySelector('button[type="submit"]');
    setHidden(success, true);
    setHidden(error, true);
    if (button) button.disabled = true;

    var body = new URLSearchParams(new FormData(form)).toString();
    fetch(window.location.pathname, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body
    })
      .then(function (res) {
        if (!res.ok) throw new Error('submit failed');
        form.hidden = true;
        setHidden(success, false);
        if (typeof window.dshTrackLeadForm === 'function') window.dshTrackLeadForm(form);
      })
      .catch(function () {
        setHidden(error, false);
        if (button) button.disabled = false;
      });
  }, true);
})();
`.trim();

export const clickTrackingScript = `
(function () {
  if (window.__dshClickTracking) return;
  window.__dshClickTracking = true;

  if (typeof window.gtag !== 'function') {
    window.gtag = function () {};
  }

  function debugOn() {
    try {
      if (new URLSearchParams(window.location.search).get('ga_debug') === '1') {
        sessionStorage.setItem('ga_debug', '1');
        return true;
      }
      return sessionStorage.getItem('ga_debug') === '1';
    } catch (err) {
      return new URLSearchParams(window.location.search).get('ga_debug') === '1';
    }
  }

  function slug(value) {
    return typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,80}$/.test(value);
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var node = target && target.closest ? target.closest('[data-track]') : null;
    if (!node) return;
    var name = node.getAttribute('data-track') || '';
    if (!/^[a-z][a-z0-9_]{0,40}$/.test(name)) return;
    var payload = { page_path: window.location.pathname };
    var locationName = node.getAttribute('data-track-location') || '';
    var pathway = node.getAttribute('data-pathway') || '';
    var sourceId = node.getAttribute('data-source-id') || '';
    if (slug(locationName)) payload.cta_location = locationName;
    if (slug(pathway)) payload.pathway_name = pathway;
    if (slug(sourceId)) payload.source_id = sourceId;
    if (debugOn()) {
      console.log(name, payload);
      return;
    }
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, payload);
  });

  document.addEventListener('play', function (event) {
    var node = event.target;
    if (!node || String(node.nodeName).toUpperCase() !== 'AUDIO') return;
    if ((node.getAttribute('data-track') || '') !== 'audio_play') return;
    var payload = { page_path: window.location.pathname };
    if (debugOn()) {
      console.log('audio_play', payload);
      return;
    }
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'audio_play', payload);
  }, true);
})();
`.trim();
