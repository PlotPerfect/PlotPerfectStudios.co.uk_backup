module.exports = ({ page, button, arrow, escape }) => {
  const email = 'info@plotperfectstudios.co.uk';
  const enquiries = [
    {
      kind: 'project',
      file: 'contact.html',
      crumb: 'Contact',
      title: 'Contact Plot Perfect Studios | Website & SEO Enquiries',
      description: 'Talk to Plot Perfect Studios about a website, SEO project or digital system. Prepare an enquiry or contact the studio directly by email.',
      heading: 'Tell us about<br><span class="orange">your project.</span>',
      intro: 'Planning a new website, a redesign or SEO improvements? Let us know what you want to achieve and share your existing site if you have one.',
      start: 'Start an enquiry',
      direct: 'Open email',
      message: 'What would you like to achieve?',
      subject: 'Website or SEO enquiry',
      qr: 'contact-qr.svg'
    },
    {
      kind: 'concept',
      file: 'free-homepage-design.html',
      crumb: 'Free homepage concept',
      title: 'Free Homepage Design Concept | Plot Perfect Studios',
      description: 'Request a free homepage design concept from Plot Perfect Studios. Share your business, website and goals to see a possible direction before a full build.',
      heading: 'Request a free<br><span class="orange">homepage concept.</span>',
      intro: 'Tell us what your business does and what you’d like your homepage to achieve. We’ll use that brief to explore a design direction for you.',
      start: 'Tell us about your business',
      direct: 'Request your concept',
      message: 'What should the new homepage achieve?',
      subject: 'Free homepage concept',
      qr: 'concept-qr.svg'
    }
  ];

  for (const enquiry of enquiries) {
    const concept = enquiry.kind === 'concept';
    const mailto = 'mailto:' + email + (concept
      ? '?subject=' + encodeURIComponent(enquiry.subject) + '&body=' + encodeURIComponent('Business:\nWebsite:\nGoals:')
      : '');
    const href = escape(mailto);
    const hero = `
      <section class="page-hero enquiry-hero"><div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${enquiry.crumb}</span></nav>
        <h1>${enquiry.heading}</h1><p>${enquiry.intro}</p>
        <div class="actions">
          <a class="button primary" href="${href}">${enquiry.direct} ${arrow}</a>
          ${button(enquiry.start, '#request', false)}
        </div>
      </div></section>`;
    const options = `
      <aside class="local-brief enquiry-options" aria-label="Email and QR contact options">
        <h2>Email the studio</h2>
        <p><a class="text-link" href="${href}">${email}</a></p>
        <button class="button small" type="button" data-copy-email="${email}">Copy email</button>
        <p class="qr-copy-status" role="status"></p>
        <details>
          <summary>Scan the QR code</summary>
          <a href="${href}"><img src="/assets/images/${enquiry.qr}" width="640" height="640" loading="lazy" alt="Open an email to Plot Perfect Studios. Scan the code on another device to open the same email there."></a>
        </details>
        <p>${concept
          ? 'The free offer covers a homepage concept. We quote separately for a complete website and any ongoing work.'
          : 'Include your existing website if you have one, and tell us if there’s a date you’re working towards.'}</p>
      </aside>`;
    const body = `
      <section class="section" id="request"><div class="wrap detail-grid enquiry-layout">
        <div class="local-brief">
          <h2>${concept ? 'Draft your homepage brief' : 'Draft your enquiry'}</h2>
          <form class="studio-enquiry" data-enquiry="${enquiry.kind}" data-email="${email}" data-subject="${enquiry.subject}" hidden>
            <p>Fill in the essentials, then open or copy the draft to send it from your email app.</p>
            <label>Your name <input name="name" autocomplete="name" maxlength="100" required></label>
            <label>Business name${concept ? '' : ' (optional)'} <input name="business" autocomplete="organization" maxlength="140"${concept ? ' required' : ''}></label>
            <label>Current website (optional) <input name="website" autocomplete="url" inputmode="url" maxlength="220"></label>
            <label>${enquiry.message} <textarea name="message" rows="5" maxlength="1600" required></textarea></label>
            <p class="enquiry-privacy">Read how we handle enquiries in our <a href="/privacy-policy.html">privacy notice</a>.</p>
            <button type="submit" class="button primary">Prepare email ${arrow}</button>
            <p class="enquiry-form-status" role="status"></p>
            <div class="actions enquiry-draft-actions" hidden>
              <a class="button primary" data-draft-link><span data-draft-link-label>Open email draft</span> ${arrow}</a>
              <button type="button" class="button" data-copy-draft>Copy draft</button>
            </div>
            <label class="enquiry-draft-fallback" hidden>Draft to copy <textarea rows="6" readonly></textarea></label>
          </form>
          <noscript><p>Use the email link above to tell us about your business, current website and goals.</p></noscript>
        </div>
        ${options.trim()}
      </div></section>`;
    page(enquiry.file, enquiry.title, enquiry.description, hero + body, 'Contact', {
      scripts: '<link rel="stylesheet" href="/assets/css/enquiries.css"><script src="/assets/js/studio-enquiry.js" defer></script>'
    });
  }
};
