/* Homepage calculator, contact forms and their analytics events (click tracking lives in analytics.js). */
(function () {
  'use strict';
  function track(name, details, options) {
    if (typeof window.pssTrack === 'function') window.pssTrack(name, details, options);
    else if (typeof window.gtag === 'function') window.gtag('event', name, details);
  }
  function estimate(counts) {
    if (counts.some(function (n) { return !Number.isSafeInteger(n) || n < 0; })) return {error:'Please enter whole numbers of zero or more.'};
    const [photos, slides, negatives] = counts;
    if (photos + slides + negatives === 0) return {error:'Please enter at least one quantity.'};
    const tiers = [
      [Math.min(photos, 1000), 25],
      [Math.min(Math.max(photos - 1000, 0), 1000), 23],
      [Math.max(photos - 2000, 0), 20]
    ].filter(([count]) => count > 0);
    const subtotal = tiers.reduce((sum, [count, cents]) => sum + count * cents, 0) + (slides + negatives) * 45;
    if (!Number.isSafeInteger(subtotal)) return {error:'Please contact Dan for an estimate for a collection this large.'};
    return {photos, slides, negatives, tiers, subtotal, total:Math.max(5000, subtotal)};
  }
  window.PSSPricing = {estimate};
  const priceForm = document.getElementById('priceForm');
  if (priceForm) priceForm.addEventListener('input', function () {
    document.getElementById('result').replaceChildren();
  });
  if (priceForm) priceForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const result = document.getElementById('result');
    const values = ['photoCount','slideCount','negativeCount'].map(function (id) { return Number(document.getElementById(id).value); });
    const value = estimate(values);
    result.replaceChildren();
    if (value.error) { result.textContent = value.error; return; }
    result.textContent = 'Estimated scanning price: $' + (value.total / 100).toFixed(2);
    const details = document.createElement('span');
    details.className = 'estimate-breakdown';
    const parts = [];
    function line(count, label, cents) {
      parts.push(count.toLocaleString('en-US') + ' ' + label + (count === 1 ? '' : 's') +
        ' \u00d7 $' + (cents / 100).toFixed(2) + ' = $' + (count * cents / 100).toFixed(2));
    }
    for (const [count, cents] of value.tiers) line(count, 'print', cents);
    if (value.slides) line(value.slides, 'slide', 45);
    if (value.negatives) line(value.negatives, 'negative frame', 45);
    if (value.subtotal < 5000) parts.push('One combined $50 minimum applied.');
    parts.forEach(function (part, i) {
      if (i) details.appendChild(document.createElement('br'));
      details.appendChild(document.createTextNode(part));
    });
    result.appendChild(details);
    track('calculate_price', {event_category:'Calculator',event_label:'Homepage Pricing Calculator',value:Math.round(value.total / 100)});
  });
  const contact = document.getElementById('contactForm');
  if (contact) {
    let started = false;
    contact.addEventListener('input', function () {
      if (!started) { started = true; track('form_start', {event_category:'Contact',event_label:'Contact Form Started'}); }
    });
    contact.addEventListener('submit', async function (event) {
      event.preventDefault();
      const button = document.getElementById('contactSubmitBtn');
      if (button.disabled) return;
      const error = document.getElementById('contactError');
      error.hidden = true;
      button.disabled = true;
      button.textContent = 'Sending\u2026';
      track('form_submit_attempt', {event_category:'Contact',event_label:'Contact Form Attempt'});
      try {
        const response = await fetch(contact.action, {method:'POST',body:new FormData(contact),headers:{Accept:'application/json'}});
        if (!response.ok) throw new Error('Message was not accepted');
        track('form_submission', {event_category:'Contact',event_label:'Contact Form Accepted',value:1,transport_type:'beacon'}, {beforeLeaving:true});
        window.location.href = 'thank-you.html';
      } catch (_) {
        error.hidden = false;
        button.disabled = false;
        button.textContent = 'Send My Question';
      }
    });
  }
  const signup = document.getElementById('emailListForm');
  if (signup) signup.addEventListener('submit', async function (event) {
    event.preventDefault();
    const button = document.getElementById('emailListBtn');
    if (button.disabled) return;
    const error = document.getElementById('emailListError');
    error.hidden = true;
    button.disabled = true;
    button.textContent = 'Signing up\u2026';
    try {
      const response = await fetch(signup.action, {method:'POST',body:new FormData(signup),headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Signup was not accepted');
      signup.hidden = true;
      const success = document.getElementById('emailListSuccess');
      success.hidden = false;
      success.focus();
      track('generate_lead', {event_category:'Email List',event_label:'Email List Signup'});
    } catch (_) {
      error.hidden = false;
      button.disabled = false;
      button.textContent = 'Get the Free Guide';
    }
  });
})();
