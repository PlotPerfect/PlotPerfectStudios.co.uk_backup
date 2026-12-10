module.exports = project => {
  const base = `/assets/images/projects/${project.slug}`;
  const [desktopWidth, desktopHeight] = project.desktopAlt ? [1280, 800] : [1270, 714];
  const [mobileWidth, mobileHeight] = project.mobileSize || [390, 844];
  const desktopAlt = project.desktopAlt || `${project.name} desktop website preview`;
  const mobileAlt = project.mobileAlt || `${project.name} mobile website preview`;
  const caption = project.desktopAlt
    ? `View full screenshots <a href="${base}-desktop.webp">Desktop screenshot</a> <span aria-hidden="true">·</span> <a href="${base}-mobile.webp">Mobile screenshot</a>`
    : 'Real website captures. Switch devices to explore the presentation.';

  return `<div class="case-showcase" aria-label="${project.name} interactive device previews"><div class="case-preview-bar"><span>PROJECT / ${project.name.toUpperCase()}</span><span>↗</span></div><div class="case-stage"><div class="case-assembly"><div class="case-laptop"><div class="laptop"><div class="screen case-desktop-screen" tabindex="0" role="region" aria-label="${project.name} desktop screenshot"><img src="${base}-desktop.webp" alt="${desktopAlt}" width="${desktopWidth}" height="${desktopHeight}"${project.desktopAlt ? ' decoding="async"' : ''}></div></div><div class="laptop-base"></div></div><div class="case-phone"><div class="case-phone-camera" aria-hidden="true"></div><div class="case-phone-screen" tabindex="0" role="region" aria-label="${project.name} mobile screenshot"><img src="${base}-mobile.webp" alt="${mobileAlt}" width="${mobileWidth}" height="${mobileHeight}"${project.mobileAlt ? ' decoding="async"' : ''}></div></div></div><div class="case-floor" aria-hidden="true"></div></div><div class="case-preview-footer"><div class="case-device-options" role="group" aria-label="Choose ${project.name} device view"><button type="button" data-case-device="desktop" aria-pressed="true">Desktop</button><button type="button" data-case-device="mobile" aria-pressed="false">Mobile</button></div><span class="case-preview-status" aria-live="polite">Desktop view selected</span></div><p class="case-preview-caption">${caption}</p></div>`;
};
