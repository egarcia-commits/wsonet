#!/usr/bin/env node
/* WSO – wsonet.com static site builder. Zero runtime dependencies (esbuild optional for minifying).
   node build.js          -> dist/       draft preview (GitHub Pages /wsonet/, noindex, draft bar, placeholders visible)
   PROD=1 node build.js   -> dist-prod/  production for https://wsonet.com (indexable, no draft bar, no placeholders) */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
let esbuild = null; for (const p of ['esbuild', '../tools/node_modules/esbuild']) { try { esbuild = require(p); break; } catch (e) {} }

const PROD = !!process.env.PROD;
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'site.config.json'), 'utf8'));
const T = require('./content/site.js');
const LOGO_PATH = fs.readFileSync(path.join(__dirname, 'content/logo-path.txt'), 'utf8').trim();
const OUT = path.join(__dirname, PROD ? 'dist-prod' : 'dist');
const SITE = PROD ? cfg.siteUrl : cfg.draftUrl;          // absolute origin+base, no trailing slash
const BASE = PROD ? '/' : cfg.draftBase;                  // path prefix for internal links
const LANGS = ['es', 'en'];
const DEF = cfg.defaultLang;                              // 'es' lives at /, 'en' at /en/
const C = cfg.contact;

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const prefix = l => (l === DEF ? '' : l + '/');
const PAGES = { home: { es: '', en: '' }, legal: { es: 'aviso-legal/', en: 'legal/' } };
const rel = (l, page) => prefix(l) + (PAGES[page] || PAGES.home)[l];       // path relative to site root
const u = (l, page) => BASE + rel(l, page);                // internal href
const abs = (l, page) => SITE + '/' + rel(l, page);        // canonical URL
const a = p => BASE + p;                                   // asset href
function write(p, data) { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); }
function copyDir(src, dst) { if (!fs.existsSync(src)) return; for (const e of fs.readdirSync(src, { withFileTypes: true })) { const s = path.join(src, e.name), d = path.join(dst, e.name); if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copyDir(s, d); } else fs.copyFileSync(s, d); } }
const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const addrLine = l => `${C.street}, ${C.postalCode} ${C.city}, ${T[l].contact.country}`;
const mailHref = 'mailto:' + C.email;
const telHref = 'tel:' + C.phoneE164;
const phoneTxt = esc(C.phone).replace(/ /g, '&nbsp;');

/* ---------- assets ---------- */
function minCSS(css) { if (esbuild) return esbuild.transformSync(css, { loader: 'css', minify: true }).code; return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim(); }
function minJS(js) { if (esbuild) return esbuild.transformSync(js, { loader: 'js', minify: true, target: 'es2017' }).code; return js; }

/* ---------- SVG bits ---------- */
const logoMark = cls => `<svg class="${cls}" viewBox="-20 -470 4886 1930" aria-hidden="true" focusable="false"><path fill="currentColor" d="${LOGO_PATH}"/><circle cx="4706" cy="-250" r="150" fill="#c9453c"/></svg>`;
const arrowR = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrowD = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 2v11M4 9l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const logo = (l, light) => `<a class="logo${light ? ' logo--light' : ''}" href="${u(l, 'home')}" aria-label="${esc(T[l].homeLabel)}">${logoMark('logo__mark')}<span class="logo__sub" aria-hidden="true">${T[l].logoSub.map(esc).join('<br>')}</span></a>`;

/* ---------- images ---------- */
const IMG_W = [480, 800, 1200, 1672];
const srcset = n => IMG_W.map(w => `${a('img/' + n + '-' + w + '.webp')} ${w}w`).join(', ');
const img = (n, alt, sizes, cls, eager) => `<img class="${cls}" src="${a('img/' + n + '-1200.webp')}" srcset="${srcset(n)}" sizes="${sizes}" width="1672" height="941" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

/* ---------- shared layout ---------- */
function head(l, page, title, desc, extraLd) {
  const t = T[l];
  const alts = LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${abs(x, page)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(DEF, page)}">`;
  const robots = PROD ? 'index,follow,max-image-preview:large' : 'noindex,nofollow';
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [orgLd(), websiteLd(), ...extraLd] }).replace(/</g, '\\u003c');
  const preload = page === 'home' ? `<link rel="preload" as="image" type="image/webp" href="${a('img/terminal-1200.webp')}" imagesrcset="${srcset('terminal')}" imagesizes="100vw" fetchpriority="high">` : '';
  return `<!DOCTYPE html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${abs(l, page)}">
${alts}
<meta name="theme-color" content="#092a3b">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(cfg.name)}"><meta property="og:locale" content="${t.locale}"><meta property="og:locale:alternate" content="${T[l === 'es' ? 'en' : 'es'].locale}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${abs(l, page)}">
<meta property="og:image" content="${SITE}/img/og-wso.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(t.seo.ogAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}/img/og-wso.jpg">
<link rel="preload" href="${a('fonts/barlow-condensed-500.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${a('fonts/manrope-400-700.woff2')}" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="${a(ASSET.css)}">
<link rel="icon" href="${a('favicon.ico')}" sizes="32x32"><link rel="icon" href="${a('favicon.svg')}" type="image/svg+xml"><link rel="apple-touch-icon" href="${a('apple-touch-icon.png')}"><link rel="manifest" href="${a('site.webmanifest')}">
<script src="${a(ASSET.js)}" defer></script>
<script type="application/ld+json">${ld}</script>
</head>`;
}
function orgLd() {
  return { '@type': 'Organization', '@id': SITE + '/#organization', name: cfg.name, alternateName: cfg.brand, legalName: cfg.legalName, url: SITE + '/',
    logo: SITE + '/icon-512.png', image: SITE + '/img/og-wso.jpg', email: C.email, telephone: C.phoneE164,
    address: { '@type': 'PostalAddress', streetAddress: C.street, postalCode: C.postalCode, addressLocality: C.city, addressRegion: 'Madrid', addressCountry: C.countryCode },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: C.email, telephone: C.phoneE164, availableLanguage: ['es', 'en'] }],
    areaServed: ['Europe', 'Latin America', 'Middle East'],
    knowsAbout: ['Fuel oil', 'LPG', 'Petroleum coke', 'Green ammonia', 'Lubricants', 'Base oils', 'Petrochemicals', 'Plastic resins', 'Fertilizers', 'Solar glass', 'Industrial sourcing'] };
}
function websiteLd() { return { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: cfg.name, alternateName: cfg.brand, publisher: { '@id': SITE + '/#organization' }, inLanguage: ['es', 'en'] }; }
function pageLd(l, page, name, desc, crumbs) {
  const out = [{ '@type': 'WebPage', '@id': abs(l, page) + '#webpage', url: abs(l, page), name, description: desc, inLanguage: l, isPartOf: { '@id': SITE + '/#website' }, about: { '@id': SITE + '/#organization' },
    ...(page === 'home' ? { primaryImageOfPage: { '@type': 'ImageObject', url: SITE + '/img/terminal-1672.webp', caption: T[l].hero.alt } } : {}) }];
  out.push({ '@type': 'BreadcrumbList', '@id': abs(l, page) + '#breadcrumb', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: c[1] })) });
  return out;
}

function header(l, page) {
  const t = T[l], n = t.nav, id = t.ids, home = page === 'home' ? '' : u(l, 'home');
  const other = l === 'es' ? 'en' : 'es';
  const langs = (l === 'es' ? ['es', 'en'] : ['en', 'es']).map(x => x === l ? `<span class="lang__cur" aria-current="true">${x.toUpperCase()}</span>` : `<a href="${u(x, page)}" hreflang="${x}" lang="${x}" title="${x === 'es' ? 'Español' : 'English'}">${x.toUpperCase()}</a>`).join('<span class="lang__sep" aria-hidden="true">/</span>');
  const draft = PROD ? '' : `<div class="draftbar" role="note">${esc(t.draftBar)}</div>`;
  return `<body class="page-${page}">
<a class="skip" href="#main">${esc(t.skip)}</a>
${draft}<header class="hdr" id="top">
  <div class="hdr__in">
    ${logo(l)}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-open="${esc(n.menu)}" data-close="${esc(n.close)}" aria-label="${esc(n.menu)}"><span class="menu-btn__bars" aria-hidden="true"></span><span class="menu-btn__txt">${esc(n.menu)}</span></button>
    <div class="hdr__panel" id="site-nav">
      <nav class="nav" aria-label="${esc(n.main)}"><ul>
        <li><a href="${home}#${id.products}">${esc(n.products)}</a></li>
        <li><a href="${home}#${id.producers}">${esc(n.producers)}</a></li>
        <li><a href="${home}#${id.how}">${esc(n.how)}</a></li>
        <li><a href="${home}#${id.compliance}">${esc(n.compliance)}</a></li>
      </ul></nav>
      <div class="lang" role="group" aria-label="${esc(n.lang)}">${langs}</div>
      <a class="btn btn--navy hdr__cta" href="${home}#${id.contact}">${esc(t.cta)}</a>
    </div>
  </div>
</header>`;
}
function footer(l, page) {
  const t = T[l], n = t.nav, id = t.ids, home = page === 'home' ? '' : u(l, 'home');
  return `<footer class="ftr">
  <div class="wrap ftr__top">
    ${logo(l, true)}
    <p class="ftr__tag">${t.footer.tagline.map(esc).join('<br>')}</p>
    <nav class="ftr__nav" aria-label="${esc(t.footer.nav)}"><ul>
      <li><a href="${home}#${id.products}">${esc(n.products)}</a></li>
      <li><a href="${home}#${id.producers}">${esc(n.producers)}</a></li>
      <li><a href="${home}#${id.compliance}">${esc(n.compliance)}</a></li>
      <li><a href="${home}#${id.contact}">${esc(n.contact)}</a></li>
    </ul></nav>
  </div>
  <div class="wrap ftr__bot">
    <p>© ${cfg.year} ${esc(cfg.legalName)}</p>
    <p><a href="${u(l, 'legal')}">${esc(t.footer.legal)}</a></p>
    <p>${esc(t.footer.images)}</p>
  </div>
</footer>
</body>
</html>
`;
}
const eyebrow = (s, cls = '') => `<p class="eyebrow${cls}">${esc(s)}</p>`;
const h2 = (lines, idAttr, cls = '') => `<h2 class="h2${cls}"${idAttr ? ` id="${idAttr}"` : ''}>${lines.map(esc).join('<br>')}</h2>`;

/* ---------- home ---------- */
function home(l) {
  const t = T[l], id = t.ids, f = t.contact.form;
  const stats = PROD ? (Array.isArray(cfg.stats) && cfg.stats.length === 4 ? cfg.stats : null) : ['[X]', '[X]', '[X]', '[X]'];
  return `${head(l, 'home', t.seo.title, t.seo.description, pageLd(l, 'home', t.seo.title, t.seo.description, [[l === 'es' ? 'Inicio' : 'Home', abs(l, 'home')]]))}
${header(l, 'home')}
<main id="main">
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">${img('terminal', t.hero.alt, '100vw', 'hero__img', true)}</div>
  <div class="wrap hero__in">
    ${eyebrow(t.hero.eyebrow, ' eyebrow--light')}
    <h1 class="hero__title" id="hero-title">${t.hero.title.map(esc).join('<br>')}</h1>
    <p class="hero__text">${esc(t.hero.text)}</p>
    <div class="hero__btns">
      <a class="btn btn--white" href="#${id.contact}">${esc(t.cta)} ${arrowR}</a>
      <a class="btn btn--ghost" href="#${id.producers}">${esc(t.hero.secondary)}</a>
    </div>
  </div>
  <div class="hero__foot"><div class="wrap hero__foot-in"><p>${esc(t.hero.foot)}</p><a href="#${id.what}">${esc(t.hero.discover)} ${arrowD}</a></div></div>
</section>

<section class="sec what" id="${id.what}" aria-labelledby="h-what">
  <div class="wrap split">
    <div>${eyebrow(t.what.eyebrow)}${h2(t.what.title, 'h-what')}</div>
    <div class="what__body"><p class="lead">${esc(t.what.lead)}</p>${t.what.paras.map(p => `<p>${esc(p)}</p>`).join('')}</div>
  </div>
</section>

<section class="sec lines dark" id="${id.products}" aria-labelledby="h-lines">
  <div class="wrap">
    <div class="split split--end">${'<div>' + eyebrow(t.lines.eyebrow, ' eyebrow--light') + h2(t.lines.title, 'h-lines') + '</div>'}<p class="side">${esc(t.lines.text)}</p></div>
    <ol class="lines__grid">${t.lines.items.map((it, i) => `<li><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p></li>`).join('')}</ol>
    <p class="lines__note">${esc(t.lines.note)}</p>
  </div>
</section>

<section class="sec partners" aria-labelledby="h-partners">
  <div class="wrap">
    <div class="split split--end"><div>${eyebrow(t.partners.eyebrow)}${h2(t.partners.title, 'h-partners')}</div><p class="side">${esc(t.partners.text)}</p></div>
    <div class="pcards">
      <article class="pcard" id="${id.producers}"><p class="kicker">${esc(t.partners.producers.kicker)}</p><h3>${esc(t.partners.producers.title)}</h3><ul>${t.partners.producers.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
      <article class="pcard pcard--navy"><p class="kicker">${esc(t.partners.buyers.kicker)}</p><h3>${esc(t.partners.buyers.title)}</h3><ul>${t.partners.buyers.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
    </div>
  </div>
</section>

<section class="sec how paper" id="${id.how}" aria-labelledby="h-how">
  <div class="wrap">
    <div class="split split--end"><div>${eyebrow(t.how.eyebrow)}${h2(t.how.title, 'h-how')}</div><p class="side">${esc(t.how.text)}</p></div>
    <ol class="steps">${t.how.steps.map((s, i) => `<li class="step"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><p class="step__tag">${esc(s[2])}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="comp" id="${id.compliance}" aria-labelledby="h-comp">
  <figure class="comp__media">${img('raw-materials', t.compliance.alt, '(max-width: 900px) 100vw, 50vw', 'comp__img')}<figcaption><span>${esc(t.compliance.captionL)}</span><span>${esc(t.compliance.captionR)}</span></figcaption></figure>
  <div class="comp__panel">
    ${eyebrow(t.compliance.eyebrow, ' eyebrow--light')}${h2(t.compliance.title, 'h-comp')}
    <p class="comp__text">${esc(t.compliance.text)}</p>
    <ul class="comp__list">${t.compliance.items.map(x => `<li><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="sec track" id="${id.track}" aria-labelledby="h-track">
  <div class="wrap">
    <div class="split split--end"><div>${eyebrow(t.track.eyebrow)}${h2(t.track.title, 'h-track')}</div><p class="side">${esc(t.track.text)}</p></div>
    ${stats ? `<ul class="stats${PROD ? '' : ' stats--draft'}">${t.track.stats.map((s, i) => `<li><span class="stats__n">${esc(stats[i])}</span><span class="stats__l">${esc(s)}</span></li>`).join('')}</ul>${PROD ? '' : `<p class="stats__note">${esc(t.track.draftNote)}</p>`}` : ''}
    <div class="cards">${t.track.cards.map(c => `<article class="card">${img(c[0], c[4], '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px', 'card__img')}<p class="card__k">${esc(c[1])}</p><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p></article>`).join('')}</div>
  </div>
</section>

<section class="sec contact paper" id="${id.contact}" aria-labelledby="h-contact">
  <div class="wrap contact__grid">
    <div class="contact__info">
      ${eyebrow(t.contact.eyebrow)}${h2(t.contact.title, 'h-contact')}
      <p class="contact__text">${esc(t.contact.text)}</p>
      <p class="contact__mail"><a href="${mailHref}">${esc(C.email)}</a></p>
      <p class="contact__tel"><a href="${telHref}">${phoneTxt}</a></p>
      <address class="contact__addr">${esc(cfg.legalName)}<br>${esc(C.street)}<br>${esc(C.postalCode + ' ' + C.city + ', ' + t.contact.country)}</address>
    </div>
    <form class="form" id="proposal-form" action="${mailHref}" method="post" enctype="text/plain" aria-label="${esc(f.aria)}" data-email="${esc(C.email)}" data-subject="${esc(f.subject)}" novalidate>
      <div class="form__grid">
        <label class="fld"><span>${esc(f.iam)}</span><select name="role">${f.iamOptions.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>
        <label class="fld"><span>${esc(f.line)}</span><select name="line">${t.lines.items.map(o => `<option>${esc(o[0])}</option>`).join('')}<option>${esc(f.lineOther)}</option></select></label>
        <label class="fld"><span>${esc(f.name)}</span><input name="name" type="text" autocomplete="name" required maxlength="120"></label>
        <label class="fld"><span>${esc(f.company)}</span><input name="company" type="text" autocomplete="organization" maxlength="120"></label>
        <label class="fld fld--full"><span>${esc(f.email)}</span><input name="email" type="email" autocomplete="email" required maxlength="160"></label>
        <label class="fld fld--full"><span>${esc(f.message)}</span><textarea name="message" rows="4" placeholder="${esc(f.placeholder)}" required maxlength="3000"></textarea></label>
      </div>
      <p class="form__note">${esc(f.note)} <a href="${u(l, 'legal')}">${esc(f.privacy)}</a></p>
      <button class="btn btn--navy" type="submit">${esc(f.submit)} ${arrowR}</button>
      <p class="form__status" role="status" aria-live="polite" hidden data-msg="${esc(f.sent)}"></p>
    </form>
  </div>
</section>
</main>
${footer(l, 'home')}`;
}

/* ---------- legal ---------- */
function legal(l) {
  const t = T[l], L = t.legal;
  const fill = s => esc(s).replace('{address}', esc(addrLine(l))).replace(/\{email\}/g, `<a href="${mailHref}">${esc(C.email)}</a>`).replace('{phone}', `<a href="${telHref}">${phoneTxt}</a>`);
  const crumbs = [[L.home, abs(l, 'home')], [L.crumb, abs(l, 'legal')]];
  return `${head(l, 'legal', t.seo.legalTitle, t.seo.legalDescription, pageLd(l, 'legal', t.seo.legalTitle, t.seo.legalDescription, crumbs))}
${header(l, 'legal')}
<main id="main" class="legal">
  <div class="wrap legal__in">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${u(l, 'home')}">${esc(L.home)}</a></li><li aria-current="page">${esc(L.crumb)}</li></ol></nav>
    <h1 class="h2">${esc(L.title)}</h1>
    ${L.sections.map(s => `<section><h2>${esc(s[0])}</h2>${s[1].map(p => `<p>${fill(p)}</p>`).join('')}</section>`).join('\n    ')}
    <p><a class="btn btn--navy" href="${u(l, 'home')}">${esc(L.back)}</a></p>
  </div>
</main>
${footer(l, 'legal')}`;
}
function notFound() {
  const l = DEF, t = T[l], e = T.en;
  return `${head(l, 'home', t.seo.notFoundTitle, t.notFound.text, [])
    .replace(/<link rel="canonical"[^>]*>\n/, '').replace(/<link rel="alternate"[^\n]*\n/, '').replace(/content="index,follow[^"]*"/, 'content="noindex,follow"')}
${header(l, '404')}
<main id="main" class="legal"><div class="wrap legal__in">
  <h1 class="h2">${esc(t.notFound.title)}</h1><p>${esc(t.notFound.text)}</p>
  <p><a class="btn btn--navy" href="${u('es', 'home')}">${esc(t.notFound.back)}</a></p>
  <p lang="en">${esc(e.notFound.text)} <a href="${u('en', 'home')}">${esc(e.notFound.back)}</a></p>
</div></main>
${footer(l, '404')}`;
}

/* ---------- security ---------- */
function csp() {
  return ["default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "media-src 'none'", "object-src 'none'",
    "frame-src 'none'", "worker-src 'none'", "manifest-src 'self'", "base-uri 'self'", "form-action 'self' mailto:", "frame-ancestors 'none'", 'upgrade-insecure-requests'].join('; ');
}
function securityHeaders() {
  return {
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Content-Security-Policy': csp(),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), interest-cohort=(), browsing-topics=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'X-Permitted-Cross-Domain-Policies': 'none'
  };
}
function securityTxt() {
  const exp = new Date(Date.now() + 365 * 864e5); exp.setUTCHours(0, 0, 0, 0);
  return `Contact: mailto:${C.email}\nExpires: ${exp.toISOString().replace('.000Z', 'Z')}\nPreferred-Languages: es, en\nCanonical: ${SITE}/.well-known/security.txt\n`;
}
function htaccess() {
  const H = securityHeaders();
  return `# WSO – wsonet.com – Apache configuration (Bluehost / cPanel)
# Generated by build.js. Tested on Apache 2.4.
Options -Indexes -MultiViews
DirectoryIndex index.html
AddDefaultCharset UTF-8
ServerSignature Off
FileETag None

<IfModule mod_mime.c>
  AddType font/woff2 .woff2
  AddType image/webp .webp
  AddType image/svg+xml .svg
  AddType application/manifest+json .webmanifest
  AddCharset UTF-8 .html .css .js .xml .txt .svg .webmanifest
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  # 1. Force HTTPS (also honours a proxy header)
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  # 2. www.wsonet.com -> wsonet.com
  RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
  RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
  # 3. Block hidden files and folders (.git, .env, .DS_Store...) except /.well-known/
  RewriteRule (^|/)\\.(?!well-known(/|$)) - [F,L]
  # 4. Old site URLs -> new pages
  RewriteCond %{THE_REQUEST} \\s/+(en/)?index\\.(php|html?)[\\s?] [NC]
  RewriteRule ^(en/)?index\\.(php|html?)$ https://%{HTTP_HOST}/$1 [R=301,L]
  # 5. Folders without trailing slash -> with slash (keeps https; avoids an http hop)
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^(.*[^/])$ https://%{HTTP_HOST}/$1/ [R=301,L]
  # 6. Old site leftovers (form endpoint, old styles/scripts) are not part of the new site
  RewriteRule ^api(/|$) - [F,L]
</IfModule>

# Deny source, config, backup and archive files if uploaded by mistake
<FilesMatch "(\\.(map|md|markdown|bak|old|orig|save|swp|tmp|sql|sqlite|db|log|sh|bash|ini|env|cfg|conf|config|lock|yml|yaml|ts|scss|less|psd|ai|zip|tar|gz|tgz|7z|rar|py|php~)$|^(_headers|_redirects|package(-lock)?\\.json|composer\\.(json|lock)|site\\.config\\.json|build\\.js|README.*|LEEME.*|Thumbs\\.db|error_log)$)">
  <IfModule mod_authz_core.c>
    Require all denied
  </IfModule>
  <IfModule !mod_authz_core.c>
    Order allow,deny
    Deny from all
  </IfModule>
</FilesMatch>

ErrorDocument 404 /404.html
ErrorDocument 403 /404.html

<IfModule mod_headers.c>
${Object.entries(H).map(([k, v]) => `  Header always set ${k} "${v}"`).join('\n')}
  Header always unset X-Powered-By
  Header unset X-Powered-By
  <FilesMatch "\\.(html|xml|txt|webmanifest)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "\\.(css|js|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(webp|jpg|jpeg|png|svg|ico)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json application/ld+json application/xml application/manifest+json image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType image/webp "access plus 30 days"
  ExpiresByType image/jpeg "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/svg+xml "access plus 30 days"
  ExpiresByType image/x-icon "access plus 30 days"
</IfModule>
`;
}

/* ---------- build ---------- */
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
copyDir(path.join(__dirname, 'public'), OUT);
const css = minCSS(fs.readFileSync(path.join(__dirname, 'src/style.css'), 'utf8').replace(/url\(\.\.\/fonts\//g, 'url(../fonts/'));
const js = minJS(fs.readFileSync(path.join(__dirname, 'src/main.js'), 'utf8'));
const ASSET = { css: `assets/style.${hash(css)}.css`, js: `assets/main.${hash(js)}.js` };
write(ASSET.css, css); write(ASSET.js, js);

for (const l of LANGS) {
  write(rel(l, 'home') + 'index.html', home(l));
  write(rel(l, 'legal') + 'index.html', legal(l));
}
write('404.html', notFound());
write('robots.txt', PROD ? `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['home', 'legal'].flatMap(p => LANGS.map(l => `  <url><loc>${abs(l, p)}</loc><lastmod>${today}</lastmod>${LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${abs(x, p)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(DEF, p)}"/></url>`)).join('\n')}
</urlset>
`);
write('site.webmanifest', JSON.stringify({ name: cfg.name, short_name: cfg.brand, start_url: BASE, scope: BASE, display: 'browser', background_color: '#ffffff', theme_color: '#092a3b',
  icons: [{ src: a('icon-192.png'), sizes: '192x192', type: 'image/png' }, { src: a('icon-512.png'), sizes: '512x512', type: 'image/png' }] }));
write('.well-known/security.txt', securityTxt());
write('_headers', `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  Cache-Control: public, max-age=2592000\n/*\n${Object.entries(securityHeaders()).map(([k, v]) => `  ${k}: ${v}`).join('\n')}${PROD ? '' : '\n  X-Robots-Tag: noindex, nofollow'}\n`);
if (PROD) write('.htaccess', htaccess()); else { write('.nojekyll', ''); }
console.log(`Built ${PROD ? 'PRODUCTION' : 'DRAFT'} -> ${path.relative(__dirname, OUT)}  (${SITE})  css ${css.length}B js ${js.length}B${esbuild ? '' : ' [no esbuild]'}`);
