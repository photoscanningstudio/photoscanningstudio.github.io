// January in Hamburg, NY is EST. Also refresh tabs left open overnight.
(() => {
  const until = Date.parse('2027-01-18T00:00:00-05:00');
  const refresh = () => {
    const remaining = until - Date.now();
    if (remaining > 0) {
      setTimeout(refresh, Math.min(remaining, 86400000));
      return;
    }
    document.querySelectorAll('[data-jan18]').forEach(el => el.remove());
  };
  refresh();
  window.addEventListener('pageshow', () => { if (Date.now() >= until) refresh(); });
})();
