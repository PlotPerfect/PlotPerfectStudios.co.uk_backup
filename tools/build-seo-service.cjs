module.exports = ({ page, origin, button, arrow }) => {
  const services = [
    ['Technical SEO audit', 'We check what Google can reach and index, look for broken links, redirect chains and competing URLs, and review your sitemap, canonicals and mobile page experience. You get fixes ranked by impact and effort.'],
    ['Local SEO and Google Business Profile', 'We review how you describe your services and where you work on your site and, if agreed, on your Google Business Profile. We use genuine coverage, client examples and consistent business details.'],
    ['Service pages and internal links', 'We map searches to the pages that can best answer them, improve the information visitors need before enquiring, and link related guides and case studies to those pages.']
  ];
  const stages = [
    ['Establish the baseline', 'Share your priority services and the areas you want to reach. With access to Search Console, we compare complete date ranges and check which queries and landing pages account for the change.'],
    ['Fix and verify', 'We agree which issues to address first. Where implementation is included, we test the changed pages, internal links and indexing signals before publishing.'],
    ['Report on progress', 'We review clicks, impressions and landing pages against the baseline. Where enquiries can be measured, we check whether those visitors take the next step and use the results to set priorities.']
  ];
  const examples = [
    ['A priority page has impressions and few clicks', 'Compare its position and search intent by query before revising the title, page copy or link from a related guide.'],
    ['Two pages appear for the same service search', 'Decide which page best answers the query, give each page a distinct purpose and check that internal links point to the intended destination.'],
    ['An old URL is still linked after a redesign', 'Find the current equivalent, update the internal link and check whether a permanent redirect from the old address is appropriate.']
  ];
  const questions = [
    ['Can you audit my existing website?', 'Yes. Share your site and the services you want people to find. We can agree an audit first and scope implementation after reviewing the findings.'],
    ['Do you offer ongoing SEO support?', 'Yes. We can agree continuing work on service pages, local search, technical issues and performance reporting where there is a clear need.'],
    ['How long does SEO take to show a change?', 'A fix can be verified as soon as it goes live. Search results depend on when Google revisits the page and how it evaluates the change. We compare complete reporting periods so short-term swings are easier to interpret.'],
    ['Can you help after a website redesign?', 'Yes. We can compare performance before and after the redesign, review the old and new URLs, and look for content or links that should be restored.']
  ];
  const cards = items => items.map(([heading, copy]) =>
    `<article class="local-scenario"><h3>${heading}</h3><p>${copy}</p></article>`).join('');
  const content = `
    <section class="page-hero"><div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services.html">Services</a><span aria-hidden="true">/</span><span aria-current="page">SEO services</span></nav>
      <span class="eyebrow">Technical SEO and local search</span>
      <h1>SEO services in Epping<br><span class="orange">and across Essex.</span></h1>
      <p>Find out what’s holding your website back in search and what to fix first. We help small businesses with technical SEO, service pages and local visibility, with a baseline to measure progress.</p>
      <div class="actions">${button('Discuss an SEO audit', '/contact.html')}${button('See what an audit covers', '#seo-audit', false)}</div>
    </div></section>
    <section class="section" id="seo-audit"><div class="wrap">
      <div class="section-head"><h2>What we can help you improve</h2></div>
      <div class="local-scenario-grid local-scenario-grid--plain">${cards(services)}</div>
    </div></section>
    <section class="section"><div class="wrap studio-split">
      <div>
        <h2>What you get from an SEO audit</h2>
        <p class="lead">A baseline, the affected URLs and a prioritised list of improvements. Each finding explains what we saw, why it matters and how to check the fix.</p>
        <a class="text-link" href="/insights/seo-first-website-structure.html">Read how we structure a site for search ${arrow}</a>
      </div>
      <div class="local-brief">
        <h3>Examples of findings and next steps</h3>
        <ul class="scope-list">${examples.map(([heading, copy]) => `<li><strong>${heading}</strong><br>${copy}</li>`).join('')}</ul>
      </div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="section-head"><h2>How we work and report progress</h2></div>
      <div class="local-scenario-grid local-scenario-grid--plain">${cards(stages)}</div>
    </div></section>
    <section class="section"><div class="wrap studio-split">
      <div>
        <h2>Local SEO for service businesses</h2>
        <p>If you cover Epping, Loughton or other areas in Essex, customers need to see which services are available near them and how to get in touch. We connect that information to the right service page and make your coverage easy to check.</p>
        <p>If a redesign is part of the brief, see how our <a class="orange" href="/web-development.html">web development service handles migration</a>. You can also see our <a class="orange" href="/web-design-epping.html">web design work in Epping</a>.</p>
      </div>
      <div class="local-brief">
        <h3>Help us understand the brief</h3>
        <p>Share your website, the service you want to promote, and the area you cover. If you’ve noticed a drop in enquiries or search traffic, tell us when it started.</p>
        ${button('Talk about your website', '/contact.html')}
      </div>
    </div></section>
    <section class="section"><div class="wrap">
      <h2>Common SEO questions</h2>
      <div class="faq">${questions.map(([question, answer]) => `<details class="faq-item"><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div>
    </div></section>
  `;

  page(
    'seo.html',
    'SEO Services in Epping & Essex | Plot Perfect Studios',
    'Technical SEO audits, local SEO and Search Console reporting for small businesses in Epping and across Essex. Find out what to fix first.',
    content,
    'Services',
    {
      service: 'Technical and local SEO',
      serviceArea: 'Essex',
      breadcrumbs: [
        { '@type': 'ListItem', position: 2, name: 'Services', item: origin + '/services.html' },
        { '@type': 'ListItem', position: 3, name: 'SEO services', item: origin + '/seo.html' }
      ]
    }
  );
};
