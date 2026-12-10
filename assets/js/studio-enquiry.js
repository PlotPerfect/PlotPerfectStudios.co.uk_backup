(() => {
  const form = document.querySelector('[data-enquiry]');
  if (!form) return;

  const actions = form.querySelector('.enquiry-draft-actions');
  const openDraft = form.querySelector('[data-draft-link]');
  const openLabel = openDraft.querySelector('[data-draft-link-label]');
  const copy = form.querySelector('[data-copy-draft]');
  const status = form.querySelector('.enquiry-form-status');
  const fallback = form.querySelector('.enquiry-draft-fallback');
  const preview = fallback.querySelector('textarea');
  let draft = '';

  function referringPage() {
    const prior = new URL(document.referrer || location.origin);
    if (!document.referrer || prior.origin !== location.origin) return '';

    const sources = {
      '/': 'Homepage',
      '/web-design-epping.html': 'Web design in Epping',
      '/web-design-essex.html': 'Web design in Essex',
      '/web-development.html': 'Web development',
      '/seo.html': 'SEO services',
      '/web-apps-automation.html': 'Web apps and automation',
      '/website-care.html': 'Website care',
      '/services.html': 'Services',
      '/work/': 'Portfolio',
      '/work/bark-lane-daycare.html': 'Bark Lane Daycare case study',
      '/work/bark-lane-grooming.html': 'Bark Lane Grooming case study'
    };
    return sources[prior.pathname] || (prior.pathname.startsWith('/insights/') ? 'Insights' : '');
  }

  function clearDraft() {
    draft = '';
    preview.value = '';
    openDraft.removeAttribute('href');
    actions.hidden = true;
    fallback.hidden = true;
    status.textContent = '';
  }

  form.addEventListener('input', clearDraft);
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelectorAll('[required]').forEach(field => { field.value = field.value.trim(); });
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const source = referringPage();
    const details = [
      'Name: ' + fields.get('name').trim(),
      fields.get('business').trim() && 'Business: ' + fields.get('business').trim(),
      fields.get('website').trim() && 'Website: ' + fields.get('website').trim()
    ].filter(Boolean);
    const attribution = source ? ['', 'Page I came from: ' + source] : [];
    draft = [...details, '', fields.get('message').trim(), ...attribution].join('\n').replace(/\r?\n/g, '\r\n');
    const email = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(form.dataset.subject);
    const completeDraft = email + '&body=' + encodeURIComponent(draft);
    const copyFirst = completeDraft.length > 2000;
    openDraft.href = copyFirst ? email : completeDraft;
    openLabel.textContent = copyFirst ? 'Open email app' : 'Open email draft';
    preview.value = draft;
    actions.hidden = false;
    status.textContent = copyFirst
      ? 'Your draft is ready. Copy it first, then paste it into your email app or webmail.'
      : 'Your draft is ready. Open it in your email app or copy it into webmail to send it.';
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft);
      status.textContent = 'Draft copied. Paste it into an email to ' + form.dataset.email + '.';
    } catch {
      fallback.hidden = false;
      preview.focus();
      preview.select();
      status.textContent = 'Select and copy the draft below.';
    }
  });
  form.hidden = false;
})();
