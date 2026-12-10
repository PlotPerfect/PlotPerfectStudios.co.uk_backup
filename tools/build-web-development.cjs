module.exports = ({ page, origin, button, arrow, cta, projects, projectCard, serviceCards }) => {
  const builds = [
    ['New business website', 'For a service business that needs a professional first site. We map the main services, build a clear homepage and make it easy for customers to enquire from their phone.'],
    ['Website redesign and migration', 'For a site that no longer reflects your offer or is difficult to use. We review useful content and existing URLs before deciding what to retain, rewrite or redirect.'],
    ['Booking and enquiry journeys', 'For businesses that need customers to do something specific. We can design a service selector, connect an existing booking platform or plan an enquiry journey around the information your team needs.']
  ];
  const deliverables = [
    ['Design and content structure', 'We agree what visitors need to know, which pages answer those questions, and what each page asks them to do. We design a homepage direction and apply it across the agreed pages.'],
    ['Responsive front-end development', 'We hand-code the layouts and check navigation, forms and important actions across desktop and mobile. We use semantic HTML, optimise images and check that key controls work with a keyboard.'],
    ['Search and migration checks', 'We set up page titles, descriptions, canonical URLs and a sitemap where appropriate. For a redesign, we map important old URLs and check redirects, links and indexability before launch.'],
    ['Launch and handover', 'We run through the agreed enquiries or booking handoffs, check the main pages at their live addresses and explain how future updates will be handled.']
  ];
  const steps = [
    ['Agree the brief', 'Tell us the services you want to promote, what the current site does and what a good enquiry looks like. We agree the pages, functionality and who will provide the content.'],
    ['Review and build', 'Review the design direction before we build the agreed pages. We then test your customer journeys on a preview and resolve issues before launch.'],
    ['Launch and review', 'Approve the site ahead of launch. We check the live URLs and contact routes, and agree any ongoing website care or SEO work separately.']
  ];
  const faq = [
    ['How much does a custom website cost?', 'We quote after agreeing the pages, content, functionality and any migration work. A straightforward service website and a redesign with booking or several service areas have different scopes. The homepage concept is free, and you can review a quote before commissioning the full build.'],
    ['How long does development take?', 'We agree a schedule after reviewing the scope, the availability of copy and images, and any third-party integrations. Review rounds, content readiness and the amount of migration work can affect the launch date.'],
    ['Can you keep my existing domain and important pages?', 'Yes. We can build around your existing domain and retain useful URLs where practical. If a URL must change, we plan a relevant redirect and verify it after deployment.'],
    ['Can the site work with my booking provider?', 'We can review your existing platform and agree the handoff or integration before development. For Bark Lane Grooming, visitors choose a service on the site and complete the appointment journey on Square.'],
    ['What happens after launch?', 'We agree the handover as part of the project. If you want help with future fixes, content changes or new features, we can scope ongoing website care separately.']
  ];
  const chosenProjects = ['bark-lane-daycare', 'bark-lane-grooming', 'f7-coaching']
    .map(slug => projects.find(project => project.slug === slug));
  const title = 'Custom Web Development in Essex | Plot Perfect Studios';
  const description = 'Bespoke web development for Essex small businesses. Explore hand-coded websites, redesigns, migration checks and booking journeys. Discuss your project.';
  const cards = items => items.map(([heading, copy]) =>
    `<article class="local-scenario"><h3>${heading}</h3><p>${copy}</p></article>`).join('');
  const content = `
    <section class="page-hero"><div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services.html">Services</a><span aria-hidden="true">/</span><span aria-current="page">Web development</span></nav>
      <span class="eyebrow">Bespoke websites · Essex</span>
      <h1>Custom web development<br><span class="orange">for small businesses.</span></h1>
      <p>We design and hand-code websites for service businesses from our studio in Epping, Essex. Get a new site, plan a redesign or make it easier for customers to enquire and book.</p>
      <div class="actions">${button('Discuss your website', '/contact.html')}${button('Get a free homepage concept', '/free-homepage-design.html', false)}</div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><h2>What can we build for you?</h2></div>
      <div class="local-scenario-grid local-scenario-grid--plain">${cards(builds)}</div>
    </div></section>
    <section class="section"><div class="wrap studio-split">
      <div>
        <h2>What’s included in the build?</h2>
        <p class="lead">Know which pages and features you’re paying for, how the site will launch, and what your team will need to provide.</p>
        <a class="text-link" href="/insights/how-much-should-a-website-cost-uk.html">Read what affects the cost of a website ${arrow}</a>
      </div>
      <div class="development-deliverables">${deliverables.map(([heading, copy]) => `<div class="principle"><h3>${heading}</h3><p>${copy}</p></div>`).join('')}</div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><h2>Websites we’ve built</h2><a class="text-link" href="/work/">See all projects ${arrow}</a></div>
      <div class="project-grid">${chosenProjects.map(projectCard).join('')}</div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><h2>How the project works</h2></div>
      <div class="local-scenario-grid local-scenario-grid--plain">${cards(steps)}</div>
      <div class="actions">${button('Talk through your brief', '/contact.html')}</div>
    </div></section>
    <section class="section"><div class="wrap">
      <h2>Common web development questions</h2>
      <div class="faq">${faq.map(([question, answer]) => `<details class="faq-item"><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div>
      <div class="local-guide-link"><span>Working with a local studio</span><a href="/web-design-epping.html">Explore web design for Epping businesses ${arrow}</a></div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><h2>Related services</h2></div>
      ${serviceCards}
    </div></section>
  `;

  page('web-development.html', title, description, content + cta, 'Services', {
    service: 'Custom website development',
    serviceArea: 'Essex',
    breadcrumbs: [
      { '@type': 'ListItem', position: 2, name: 'Services', item: origin + '/services.html' },
      { '@type': 'ListItem', position: 3, name: 'Web development', item: origin + '/web-development.html' }
    ]
  });
};
