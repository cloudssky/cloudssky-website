import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const site = 'https://cloudssky.com';
const earlyAccess = 'https://kubernautic.com/early-access/';
const earlyAccessUrl = locale => locale === 'de' ? 'https://kubernautic.com/de/early-access/' : earlyAccess;
const earlyAccessClaim = { en: 'Kubernetes Anywhere. One AI Platform.', de: 'Kubernetes überall. Eine KI-Plattform.' };
const categories = ['solutions', 'services', 'technologies', 'insights', 'company'];
const labels = {
  en: ['Solutions', 'Services', 'Technologies', 'Insights', 'Company'],
  de: ['Lösungen', 'Leistungen', 'Technologien', 'Insights', 'Unternehmen'],
};
const serviceRoutes = ['', 'managed-kubernetes/', 'managed-sovereign-cloud/', 'security-resilience/',
  'observability-sre/', 'applications-integration/', 'ai-infrastructure/'];
const requiredDestinations = {
  solutions: ['enterprise/', 'enterprise/#cloud-transformation', '#ai-for-infrastructure',
    '#infrastructure-for-ai', 'enterprise/#platform-engineering', 'managed-services/#managed-sovereign-cloud', earlyAccess],
  services: serviceRoutes.map(path => 'managed-services/' + path),
  technologies: ['enterprise/#technology-landscape', 'products/', 'https://openkubes.org/', 'https://kubernautic.com/', earlyAccess],
  insights: ['insights/', 'architecture-decisions/', 'insights/autonomy-in-kubernetes-operations/', 'event-driven-architecture/'],
  company: ['company/', 'work/', 'method/', 'contact/'],
};
const legacy = new Map([
  ['solutions/', 'enterprise/'],
  ['bayer/', 'work/'], ['volkswagen/', 'work/'], ['man-industrial-messaging/', 'work/'],
]);

function checkDestination(url, locale) {
  if (url.origin !== site) {
    if (url.href === earlyAccessUrl(locale)) return earlyAccess;
    assert(['https://openkubes.org/', 'https://kubernautic.com/'].includes(url.href), url.href);
    return url.href;
  }
  assert(url.pathname.startsWith('/' + locale + '/'), 'Wrong locale: ' + url.href);
  const target = read(url.pathname.slice(1) + 'index.html');
  assert(target.includes('<main id="main">'), 'Menu destination must be a published page: ' + url.href);
  assert(!url.hash || target.includes('id="' + url.hash.slice(1) + '"'), 'Missing anchor: ' + url.href);
  return url.pathname.slice(locale.length + 2) + url.hash;
}

function checkLayout(nav, variant, current, locale) {
  const menus = [...nav.matchAll(/<details class="mega-menu" data-mega-menu="([^"]+)" name="([^"]+)"([^>]*)><summary class="mega-trigger" aria-controls="([^"]+)">([^<]+)([\s\S]*?)<\/details>/g)];
  assert.deepEqual(menus.map(menu => menu[1]), categories, current.href);
  assert.deepEqual(menus.map(menu => menu[5]), labels[locale]);
  return menus.map(([, id, name, sectionState, controls, , panel]) => {
    assert.equal(name, variant + '-site-menus');
    assert.equal(controls, variant + '-mega-' + id);
    assert(panel.includes('id="' + controls + '"'));
    assert.equal([...panel.matchAll(/class="mega-feature(?: mega-early-access)?"/g)].length, id === 'solutions' ? 3 : 2);
    if (id === 'solutions') {
      assert(panel.includes('class="mega-feature mega-early-access" href="' + earlyAccessUrl(locale) + '"'));
      assert(panel.includes('assets/ai-capabilities/okai-signet.svg" alt=""'));
      assert(panel.includes('class="mega-description">' + earlyAccessClaim[locale] + '</span>'));
    } else {
      assert(!panel.includes('mega-early-access'));
    }
    if (id === 'technologies') {
      const productWebsites = panel.match(/<p class="mega-group-title"[^>]*>([^<]+)<\/p><ul[^>]*>([\s\S]*?)<\/ul>/);
      assert.equal(productWebsites?.[1], locale === 'de' ? 'Produktwebsites' : 'Product websites');
      assert(productWebsites[2].includes('<a class="mega-link" href="' + earlyAccessUrl(locale) + '"'));
    }
    assert(panel.includes('class="mega-group-title"') && panel.includes('<ul aria-labelledby='));
    const destinations = [...panel.matchAll(/<a class="mega-(?:feature(?: mega-early-access)?|link)" href="([^"]+)"([^>]*)>/g)].map(([, href, attrs]) => {
      const url = new URL(href, current);
      assert.equal(attrs.includes('aria-current="page"'), url.href === current.href);
      if (url.origin !== site) assert(attrs.includes('target="_blank" rel="noopener noreferrer"'));
      return checkDestination(url, locale);
    });
    assert.equal(new Set(destinations).size, destinations.length, id + ' has duplicate menu destinations');
    assert.equal(sectionState.includes('data-current-section'),
      destinations.includes(current.pathname.slice(locale.length + 2)));
    assert.deepEqual(destinations.slice().sort(), requiredDestinations[id].slice().sort(), id);
    return destinations;
  });
}

const inventories = {};
let pages = 0;
let redirects = 0;
for (const locale of ['en', 'de']) {
  const alternate = locale === 'en' ? 'de' : 'en';
  for (const file of readdirSync(locale, { recursive: true }).filter(file => file.endsWith('index.html')).sort()) {
    const route = file.slice(0, -'index.html'.length);
    const current = new URL('/' + locale + '/' + route, site);
    const html = read(locale + '/' + file);
    if (legacy.has(route)) {
      const redirect = new URL('/' + locale + '/' + legacy.get(route), site);
      const target = html.match(/http-equiv="refresh" content="0;\s*url=([^"]+)"/)?.[1];
      assert(target);
      assert.equal(new URL(target, current).href, redirect.href);
      assert(html.includes('name="robots" content="noindex,follow"'));
      assert(html.includes('<link rel="canonical" href="' + redirect.href + '">'));
      redirects++;
      continue;
    }
    const header = html.match(/<header class="header" data-site-navigation>[\s\S]*?<\/header>/)?.[0];
    assert(header, current.href);
    const ids = [...header.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'Duplicate navigation IDs: ' + current.href);
    const desktop = header.match(/<nav class="desktop-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    const mobile = header.match(/<nav class="mobile-nav" id="mobile-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert(desktop && mobile, 'Both layouts must be statically rendered');
    assert(header.includes('class="button header-booking" href="https://calendly.com/cloudssky/30min" target="_blank" rel="noopener noreferrer"'));
    const alternateLink = header.match(new RegExp('<a href="([^"]+)" lang="' + alternate + '" hreflang="' + alternate + '"'))?.[1];
    assert.equal(new URL(alternateLink, current).pathname, '/' + alternate + '/' + route);
    const desktopMap = checkLayout(desktop, 'desktop', current, locale);
    assert.deepEqual(desktopMap, checkLayout(mobile, 'mobile', current, locale));
    if (inventories[locale]) assert.deepEqual(desktopMap, inventories[locale]);
    inventories[locale] = desktopMap;
    pages++;
  }
}
assert.deepEqual(inventories.en, inventories.de);
assert.equal(pages, 40);
assert.equal(redirects, 8);
console.log('Mega navigation passed: 40 rendered routes, 8 localized redirects, 5 menus per layout, EN/DE route and anchor parity.');
