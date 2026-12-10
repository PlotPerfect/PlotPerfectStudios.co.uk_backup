const projects = [
  {
    slug: 'bark-lane-daycare',
    name: 'Bark Lane Daycare',
    category: 'websites',
    type: 'Website design & development',
    sector: 'Dog daycare · Pet care',
    location: 'Epping, Essex',
    url: 'https://barklanedaycare.co.uk/',
    title: 'Dog Daycare Website Design | Plot Perfect Studios',
    description: 'A boutique dog daycare website with dedicated collection information and a clear route to a meet & greet.',
    metaDescription: 'See how Plot Perfect Studios designed the Bark Lane Daycare website around local service information, school bus collection and meet & greet enquiries.',
    intro: 'Bark Lane Daycare provides enrichment-led care for dogs in Epping and selected areas of Essex and East London. We designed its website around what owners want to know before getting in touch: what their dog will do, how collection works and how to arrange a first visit.',
    brief: 'The daycare needed a website that reflected its small-group approach and showed owners what a day at Bark Lane looks like. Collection is part of the service, so the site also needed to explain the school bus and give families a simple way to discuss routes, suitability and availability.',
    solution: 'We paired real Bark Lane photography with warm, editorial layouts and gave daycare, collection and pricing their own pages. The homepage introduces play, enrichment and rest through an interactive preview of the day. Prominent meet & greet links take owners straight to the enquiry form.',
    features: [
      ['Meet & greet enquiry', 'An online form lets owners share their contact details and tell the team about their dog ahead of a first visit.'],
      ['School bus and service areas', 'A dedicated collection page explains the service, with local pages for published coverage areas and a separate pricing page.'],
      ['An inside look at daycare', 'The day preview, photography and gallery show owners the setting and the rhythm of play, enrichment and rest.']
    ],
    scope: ['Bespoke website design and responsive front-end development', 'Service and local-area information architecture', 'Meet & greet enquiry journey and on-page SEO foundations'],
    desktopAlt: 'Bark Lane Daycare homepage with its Epping daycare headline, meet & greet button and a photo of two dachshunds.',
    mobileAlt: 'Bark Lane Daycare mobile homepage with the Epping daycare introduction and meet & greet button.',
    mobileSize: [390, 843]
  },
  {
    slug: 'bark-lane-grooming',
    name: 'Bark Lane Grooming',
    category: 'websites',
    type: 'Website design & development',
    sector: 'Dog grooming · Pet care',
    location: 'Loughton, Essex',
    url: 'https://barklanegroomers.co.uk/',
    title: 'Dog Grooming Website Design | Plot Perfect Studios',
    description: 'A website for a Loughton dog grooming salon, with a service guide and direct appointment links to Square.',
    metaDescription: 'Explore the Bark Lane Grooming website by Plot Perfect Studios, from its Loughton salon identity to coat-specific services and Square booking links.',
    intro: 'Bark Lane Grooming is a dog grooming salon in Loughton and the sister business to Bark Lane Daycare. Its standalone website gives owners a place to explore coat care, find the salon and choose a grooming service before continuing to Square.',
    brief: 'The salon needed a distinct identity within the Bark Lane family. Owners needed to compare grooms by coat type, understand how starting prices and add-ons work, and reach the correct appointment page for the service they chose.',
    solution: 'We carried the warmth of the Bark Lane brand into a softer pink palette, illustrated dog imagery and a responsive layout of its own. A dedicated service-selection page connects each main treatment to its Square listing. The shared Bark Lane Services menu links the sister sites while keeping each customer journey clear.',
    features: [
      ['Coat-specific service selection', 'Separate descriptions help owners compare full grooms, smooth-coat options and bath, brush and blow-dry services, among others.'],
      ['Square appointment links', 'Customers choose a service on the site and continue to Square for current details and appointment options. The grooming site also explains how to add upgrades in Square.'],
      ['Salon information and sister-site navigation', 'FAQs, contact details and directions help owners plan a visit. The Bark Lane Services menu gives them a clear route to daycare.']
    ],
    scope: ['Bespoke website design and responsive front-end development', 'Grooming service and booking journey design', 'Service-specific Square links and sister-site navigation'],
    desktopAlt: 'Bark Lane Grooming homepage with a pink-towel cockapoo illustration and Book your groom button.',
    mobileAlt: 'Bark Lane Grooming mobile homepage with the salon’s Loughton banner and pink-towel cockapoo illustration.',
    mobileSize: [375, 811]
  }
];

function buildCaseStudies({ page, projectShowcase, projectCard, button, arrow, cta, origin, escape }) {
  for (const project of projects) {
    const partner = projects.find(candidate => candidate !== project);
    const file = `work/${project.slug}.html`;
    const images = `/assets/images/projects/${project.slug}`;
    const hero = `<section class="page-hero"><div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/work/">Work</a><span aria-hidden="true">/</span><span aria-current="page">${project.name}</span></nav>
      <span class="eyebrow">${project.sector} · ${project.location}</span>
      <h1>${project.name}</h1>
      <p>${escape(project.description)}</p>
      <div class="actions">${button('Enquire about your website', '/contact.html')}<a class="button" href="${project.url}">Visit live website <span aria-hidden="true">↗</span></a></div>
    </div></section>`;
    const overview = `<section class="section"><div class="wrap detail-grid">
      ${projectShowcase(project)}
      <div class="detail-copy">
        <h2>Project overview</h2><p>${escape(project.intro)}</p>
        <h3>What the business needed</h3><p>${escape(project.brief)}</p>
        <h3>What we delivered</h3><p>${escape(project.solution)}</p>
      </div>
    </div></section>`;
    const features = `<section class="section"><div class="wrap">
      <h2>Key website features</h2>
      <div class="local-scenario-grid">${project.features.map(([heading, body]) => `<article class="local-scenario"><h3>${escape(heading)}</h3><p>${escape(body)}</p></article>`).join('')}</div>
    </div></section>`;
    const services = `<section class="section"><div class="wrap detail-grid">
      <div class="detail-copy">
        <h2>Services provided</h2>
        <ul class="scope-list">${project.scope.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
        <a class="text-link" href="/web-development.html">Explore bespoke website design and development ${arrow}</a>
      </div>
      <div>
        <h2>Explore the sister project</h2>
        ${projectCard(partner)}
      </div>
    </div></section>`;
    page(file, project.title, project.metaDescription, hero + overview + features + services + cta, 'Work', {
      socialImage: `${images}-social.jpg`,
      socialAlt: project.desktopAlt,
      breadcrumbs: [
        { '@type': 'ListItem', position: 2, name: 'Work', item: origin + '/work/' },
        { '@type': 'ListItem', position: 3, name: project.name, item: origin + '/' + file }
      ],
      caseStudy: {
        '@type': 'CreativeWork',
        '@id': origin + '/' + file + '#case-study',
        name: project.name + ' website design case study',
        genre: 'Website design case study',
        description: project.description,
        url: origin + '/' + file,
        creator: { '@id': origin + '/#studio' },
        about: { '@type': 'Organization', name: project.name, url: project.url },
        image: [origin + images + '-desktop.webp', origin + images + '-mobile.webp']
      }
    });
  }
}

module.exports = { projects, buildCaseStudies };
