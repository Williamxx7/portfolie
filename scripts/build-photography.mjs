import { mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const publicDir = new URL("public/", root);
const outDir = new URL("fotografi/", publicDir);
const enOutDir = new URL("en/", outDir);
const mainOrigin = "https://williamlarsen.dk";
const fotoOrigin = "https://foto.williamlarsen.dk";
const lastmod = "2026-12-23";

const gallery = JSON.parse(await readFile(new URL("data/gallery.json", publicDir), "utf8"));

const categories = [
  {
    key: "Bryllup",
    da: {
      slug: "bryllup",
      label: "Bryllup",
      alt: "Bryllupsfotografi",
      title: "Bryllupsfotografi",
      description: "Bryllupper for private kunder i København og omegn."
    },
    en: {
      slug: "weddings",
      label: "Weddings",
      alt: "Wedding photography",
      title: "Wedding photography",
      description: "Weddings for private clients in Copenhagen and the surrounding area."
    }
  },
  {
    key: "Forlovelser",
    da: {
      slug: "forlovelser",
      label: "Forlovelser",
      alt: "Forlovelsesfotografi",
      title: "Forlovelsesfotografi",
      description: "Forlovelsesfotografering i København i naturligt lys."
    },
    en: {
      slug: "engagements",
      label: "Engagements",
      alt: "Engagement photography",
      title: "Engagement photography",
      description: "Engagement sessions in Copenhagen in natural light."
    }
  },
  {
    key: "Sport",
    da: {
      slug: "sport",
      label: "Sport",
      alt: "Sportfotografi",
      title: "Sport og event",
      description: "Sport og events, blandt andet løb og kampe."
    },
    en: {
      slug: "sports",
      label: "Sports",
      alt: "Sports photography",
      title: "Sports and events",
      description: "Sports and events, including races and matches."
    }
  },
  {
    key: "portræt",
    da: {
      slug: "portraet",
      label: "Portræt",
      alt: "Portrætfotografi",
      title: "Portrætfotografi",
      description: "Portrætter til privat brug, LinkedIn og virksomheder."
    },
    en: {
      slug: "portraits",
      label: "Portraits",
      alt: "Portrait photography",
      title: "Portrait photography",
      description: "Portraits for private use, LinkedIn, and businesses."
    }
  },
  {
    key: "Street_Photography",
    da: {
      slug: "street",
      label: "Street",
      alt: "Streetfotografi",
      title: "Street photography",
      description: "Gadebilleder fra København."
    },
    en: {
      slug: "street",
      label: "Street",
      alt: "Street photography",
      title: "Street photography",
      description: "Street scenes from Copenhagen."
    }
  },
  {
    key: "landscape",
    da: {
      slug: "landskab",
      label: "Landskab",
      alt: "Landskabsfotografi",
      title: "Landskab og arkitektur",
      description: "Bygninger og landskaber fra Danmark og rejser."
    },
    en: {
      slug: "landscapes",
      label: "Landscapes",
      alt: "Landscape photography",
      title: "Landscapes and architecture",
      description: "Buildings and landscapes from Denmark and travels."
    }
  }
];

const UI = {
  da: {
    locale: "da_DK",
    altLocale: "en_US",
    inLanguage: "da-DK",
    skipId: "indhold",
    skipLabel: "Spring til indhold",
    mainHome: `${mainOrigin}/`,
    projectsUrl: `${mainOrigin}/projekter/`,
    certificatesUrl: `${mainOrigin}/certifikater/`,
    ctfUrl: `${mainOrigin}/ctf/`,
    fotoHome: "/",
    homeLabel: "Forside",
    projectsLabel: "Projekter",
    certificatesLabel: "Certifikater",
    ctfLabel: "CTF",
    fotoLabel: "Fotografi",
    navLabel: "Primær navigation",
    footerNavLabel: "Navigation i sidefoden",
    breadcrumbLabel: "Brødkrumme",
    langGroupLabel: "Sprog",
    switchHrefLang: "en",
    switchAriaLabel: "Switch to English",
    menuAriaLabel: "Åbn menu",
    chatBubble: "Stil spørgsmål om William",
    contactUrl: `${mainOrigin}/#kontakt`,
    indexTitle: "Fotografi | William Larsen",
    indexDescription: "Se et udvalg af William Larsens fotografi: forlovelser, bryllupper, sport, portrætter, street og landskab. Fotograferet i København og omegn.",
    indexOgAlt: "William Larsen, fotografi",
    indexLead: "Et udvalg af forlovelser, bryllupper, sport, portrætter, street og landskab. Alle billeder er taget af William Larsen.",
    indexAbout: "Jeg driver PHO2ONE ved siden af studiet og fotograferer bryllupper, forlovelser og portrætter for private samt opgaver for blandt andet Løberen, Campfire Security og Verpan.",
    indexCollectionDesc: "Et udvalg af forlovelser, bryllupper, sport, portrætter, street og landskab.",
    photoCount: count => `${count} billeder`,
    openLabel: caption => `Åbn ${caption}`,
    byAuthor: alt => `${alt} af William Larsen`,
    allCategories: "Alle kategorier",
    lightboxLabel: "Fotogalleri",
    lbClose: "Luk galleri",
    lbPrev: "Forrige billede",
    lbNext: "Næste billede"
  },
  en: {
    locale: "en_US",
    altLocale: "da_DK",
    inLanguage: "en",
    skipId: "content",
    skipLabel: "Skip to content",
    mainHome: `${mainOrigin}/en/`,
    projectsUrl: `${mainOrigin}/en/projects/`,
    certificatesUrl: `${mainOrigin}/en/certificates/`,
    ctfUrl: `${mainOrigin}/en/ctf/`,
    fotoHome: "/en/",
    homeLabel: "Home",
    projectsLabel: "Projects",
    certificatesLabel: "Certificates",
    ctfLabel: "CTF",
    fotoLabel: "Photography",
    navLabel: "Primary navigation",
    footerNavLabel: "Footer navigation",
    breadcrumbLabel: "Breadcrumb",
    langGroupLabel: "Language",
    switchHrefLang: "da",
    switchAriaLabel: "Skift til dansk",
    menuAriaLabel: "Open menu",
    chatBubble: "Ask about William",
    contactUrl: `${mainOrigin}/en/#contact`,
    indexTitle: "Photography | William Larsen",
    indexDescription: "A selection of William Larsen's photography: engagements, weddings, sports, portraits, street, and landscapes. Photographed in Copenhagen and the surrounding area.",
    indexOgAlt: "William Larsen, photography",
    indexLead: "A selection of engagements, weddings, sports, portraits, street, and landscapes. All photos are taken by William Larsen.",
    indexAbout: "I run PHO2ONE alongside my studies and photograph weddings, engagements, and portraits for private clients as well as assignments for clients including Løberen, Campfire Security, and Verpan.",
    indexCollectionDesc: "A selection of engagements, weddings, sports, portraits, street, and landscapes.",
    photoCount: count => `${count} photos`,
    openLabel: caption => `Open ${caption}`,
    byAuthor: alt => `${alt} by William Larsen`,
    allCategories: "All categories",
    lightboxLabel: "Photo gallery",
    lbClose: "Close gallery",
    lbPrev: "Previous photo",
    lbNext: "Next photo"
  }
};

const esc = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const xml = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const srcLast = srcset => srcset.split(", ").pop().split(" ")[0];
const mainAbsolute = url => `${mainOrigin}${url}`;
const fotoAbsolute = url => `${fotoOrigin}${url}`;

const sizeFor = image => {
  const ratio = image.aspectRatio || 0.75;
  if (ratio >= 1) return { width: 1200, height: Math.round(1200 / ratio) };
  return { width: 800, height: Math.round(800 / ratio) };
};

const captionFor = (categoryCopy, index) => `${categoryCopy.label} ${String(index + 1).padStart(2, "0")}`;

const breadcrumbData = items => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

const langSwitcher = (ui, otherPath) => ui.switchHrefLang === "en"
  ? `<div class="wx-lang" role="group" aria-label="${esc(ui.langGroupLabel)}">
      <span class="wx-lang-current" aria-current="true">DA</span>
      <span class="wx-lang-sep" aria-hidden="true">/</span>
      <a href="${esc(otherPath)}" hreflang="en" lang="en" aria-label="${esc(ui.switchAriaLabel)}">EN</a>
    </div>`
  : `<div class="wx-lang" role="group" aria-label="${esc(ui.langGroupLabel)}">
      <a href="${esc(otherPath)}" hreflang="da" lang="da" aria-label="${esc(ui.switchAriaLabel)}">DA</a>
      <span class="wx-lang-sep" aria-hidden="true">/</span>
      <span class="wx-lang-current" aria-current="true">EN</span>
    </div>`;

const shell = ({ lang, title, description, canonicalPath, daPath, enPath, ogImage, ogAlt, ogWidth, ogHeight, body, jsonLd = [], script = "" }) => {
  const ui = UI[lang];
  const canonical = fotoAbsolute(canonicalPath);
  const daUrl = fotoAbsolute(daPath);
  const enUrl = fotoAbsolute(enPath);
  const otherPath = lang === "da" ? enPath : daPath;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="da" href="${daUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${daUrl}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="${ogWidth}">
  <meta property="og:image:height" content="${ogHeight}">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${ui.locale}">
  <meta property="og:locale:alternate" content="${ui.altLocale}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <meta name="twitter:image:alt" content="${esc(ogAlt)}">
  <meta name="theme-color" content="#f8f8f6">
  <title>${esc(title)}</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/nav.css">
  <link rel="stylesheet" href="/style.css">
  <script src="/nav.js" defer></script>
  ${jsonLd.map(data => `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`).join("\n  ")}
  ${script}
</head>
<body>

<a class="skip-link" href="#${ui.skipId}">${esc(ui.skipLabel)}</a>

<header class="wx-header">
  <div class="wx-header-inner">
    <a class="wx-logo" href="${ui.mainHome}">WX7<span aria-hidden="true">.</span></a>
    <nav class="wx-nav" id="wx-nav" aria-label="${esc(ui.navLabel)}">
      <a href="${ui.mainHome}">${esc(ui.homeLabel)}</a>
      <a href="${ui.projectsUrl}">${esc(ui.projectsLabel)}</a>
      <a href="${ui.certificatesUrl}">${esc(ui.certificatesLabel)}</a>
      <a href="${ui.ctfUrl}">${esc(ui.ctfLabel)}</a>
      <a href="${ui.fotoHome}" class="is-active" aria-current="page">${esc(ui.fotoLabel)}</a>
    </nav>
    ${langSwitcher(ui, otherPath)}
    <button class="wx-menu-btn" type="button" aria-expanded="false" aria-controls="wx-nav" aria-label="${esc(ui.menuAriaLabel)}">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
${body}
<footer class="site-footer">
  <div class="footer-inner">
    <p>© 2026 William Larsen</p>
    <nav class="footer-links" aria-label="${esc(ui.footerNavLabel)}">
      <a href="${ui.projectsUrl}">${esc(ui.projectsLabel)}</a>
      <a href="${ui.certificatesUrl}">${esc(ui.certificatesLabel)}</a>
      <a href="${ui.ctfUrl}">${esc(ui.ctfLabel)}</a>
      <a href="${ui.fotoHome}">${esc(ui.fotoLabel)}</a>
      <a href="https://github.com/Williamxx7">GitHub</a>
      <a href="https://linkedin.com/in/william-larsen-5b12002a0/">LinkedIn</a>
      <a href="mailto:william@aekko.com">Email</a>
      <a href="tel:+4522417026">+45 22 41 70 26</a>
    </nav>
  </div>
</footer>

<div class="pixel-chat">
  <div class="pixel-chat-bubble" role="status" aria-hidden="true">${esc(ui.chatBubble)}</div>
  <div data-pixel-william data-chat-trigger="true" data-scale="3"></div>
</div>
<script src="/pixel-william.js" defer></script>
<script src="/widget.js" data-endpoint="https://william-chat.williamlarsen2005.workers.dev" data-contact="${ui.contactUrl}" data-hide-button="true" data-pixel-trigger="true" defer></script>
</body>
</html>
`;
};

const lightboxFor = ui => `
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="${esc(ui.lightboxLabel)}" hidden>
  <button class="lb-close" type="button" aria-label="${esc(ui.lbClose)}">×</button>
  <button class="lb-prev" type="button" aria-label="${esc(ui.lbPrev)}">‹</button>
  <figure>
    <img id="lightbox-img" alt="">
    <figcaption id="lightbox-caption"></figcaption>
  </figure>
  <button class="lb-next" type="button" aria-label="${esc(ui.lbNext)}">›</button>
</div>`;

const buildIndex = lang => {
  const ui = UI[lang];
  const prefix = lang === "da" ? "/" : "/en/";
  const cards = categories.map((category, index) => {
    const copy = category[lang];
    const images = gallery[category.key] || [];
    const first = images[0];
    const { width, height } = sizeFor(first);
    const loading = index < 2 ? "eager" : "lazy";
    const priority = index === 0 ? ' fetchpriority="high"' : "";
    return `<a class="category-card" href="${prefix}${copy.slug}/">
  <div class="category-media">
    <picture>
      <source type="image/avif" srcset="${esc(first.avifSrcset)}" sizes="(max-width: 760px) 100vw, 50vw">
      <source type="image/webp" srcset="${esc(first.webpSrcset)}" sizes="(max-width: 760px) 100vw, 50vw">
      <img src="${esc(srcLast(first.webpSrcset))}" alt="${esc(copy.alt)}" width="${width}" height="${height}" loading="${loading}"${priority} decoding="async">
    </picture>
  </div>
  <div class="category-copy">
    <div class="category-head">
      <h2>${esc(copy.label)}</h2>
      <span class="category-count">${esc(ui.photoCount(images.length))}</span>
    </div>
    <p>${esc(copy.description)}</p>
  </div>
</a>`;
  }).join("\n");

  const body = `
<main id="${ui.skipId}" class="wrap">
  <nav class="breadcrumbs" aria-label="${esc(ui.breadcrumbLabel)}">
    <a href="${ui.mainHome}">${esc(ui.homeLabel)}</a><span aria-hidden="true">/</span><span>${esc(ui.fotoLabel)}</span>
  </nav>
  <h1>${esc(ui.fotoLabel)}</h1>
  <p class="lead">${esc(ui.indexLead)}</p>
  <p class="photo-about">${esc(ui.indexAbout)}</p>
  <div class="category-grid">
${cards}
  </div>
</main>`;

  return shell({
    lang,
    title: ui.indexTitle,
    description: ui.indexDescription,
    canonicalPath: prefix,
    daPath: "/",
    enPath: "/en/",
    ogImage: mainAbsolute("/image.png"),
    ogAlt: ui.indexOgAlt,
    ogWidth: 2400,
    ogHeight: 1260,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: ui.fotoLabel,
        url: fotoAbsolute(prefix),
        inLanguage: ui.inLanguage,
        description: ui.indexCollectionDesc,
        hasPart: categories.map(category => ({
          "@type": "ImageGallery",
          name: category[lang].label,
          url: fotoAbsolute(`${prefix}${category[lang].slug}/`)
        }))
      },
      breadcrumbData([
        { name: ui.homeLabel, url: ui.mainHome },
        { name: ui.fotoLabel, url: fotoAbsolute(prefix) }
      ])
    ]
  });
};

const buildCategory = (category, lang) => {
  const ui = UI[lang];
  const copy = category[lang];
  const daPath = `/${category.da.slug}/`;
  const enPath = `/en/${category.en.slug}/`;
  const pagePath = lang === "da" ? daPath : enPath;
  const canonical = fotoAbsolute(pagePath);
  const images = gallery[category.key] || [];
  const first = images[0];
  const col = Math.ceil(images.length / 3);
  const imageMarkup = images.map((image, index) => {
    const { width, height } = sizeFor(image);
    const caption = captionFor(copy, index);
    const full = srcLast(image.webpSrcset);
    const eager = index === 0 || index === 1 || index === col || index === col * 2;
    return `<figure class="photo-card">
  <a class="photo-link" href="${esc(full)}" data-full="${esc(full)}" data-caption="${esc(caption)}" aria-label="${esc(ui.openLabel(caption))}">
    <picture>
      <source type="image/avif" srcset="${esc(image.avifSrcset)}" sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw">
      <source type="image/webp" srcset="${esc(image.webpSrcset)}" sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw">
      <img src="${esc(srcLast(image.webpSrcset))}" alt="${esc(caption)}" width="${width}" height="${height}" loading="${eager ? "eager" : "lazy"}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ""}>
    </picture>
  </a>
</figure>`;
  }).join("\n");

  const imagesAbsolute = images.map(image => mainAbsolute(srcLast(image.webpSrcset)));
  const body = `
<main id="${ui.skipId}" class="wrap">
  <nav class="breadcrumbs" aria-label="${esc(ui.breadcrumbLabel)}">
    <a href="${ui.mainHome}">${esc(ui.homeLabel)}</a><span aria-hidden="true">/</span><a href="${ui.fotoHome}">${esc(ui.fotoLabel)}</a><span aria-hidden="true">/</span><span>${esc(copy.label)}</span>
  </nav>
  <h1>${esc(copy.title)}</h1>
  <p class="lead">${esc(copy.description)}</p>
  <div class="photo-grid">
${imageMarkup}
  </div>
  <a class="back-link" href="${ui.fotoHome}">${esc(ui.allCategories)}</a>
</main>
${lightboxFor(ui)}`;

  return shell({
    lang,
    title: `${copy.title} | William Larsen`,
    description: copy.description,
    canonicalPath: pagePath,
    daPath,
    enPath,
    ogImage: mainAbsolute(srcLast(first.webpSrcset)),
    ogAlt: ui.byAuthor(copy.alt),
    ogWidth: 1600,
    ogHeight: Math.round(1600 / (first.aspectRatio || 0.75)),
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: copy.title,
        url: canonical,
        inLanguage: ui.inLanguage,
        description: copy.description,
        image: imagesAbsolute,
        author: {
          "@type": "Person",
          name: "William Larsen",
          url: `${mainOrigin}/`
        }
      },
      breadcrumbData([
        { name: ui.homeLabel, url: ui.mainHome },
        { name: ui.fotoLabel, url: fotoAbsolute(ui.fotoHome) },
        { name: copy.label, url: canonical }
      ])
    ],
    script: '<script src="/gallery.js" defer></script>'
  });
};

await mkdir(outDir, { recursive: true });
await mkdir(enOutDir, { recursive: true });

await writeFile(new URL("index.html", outDir), buildIndex("da"));
await writeFile(new URL("index.html", enOutDir), buildIndex("en"));

const imageEntries = [];
const sitemapPairs = [{ da: "/", en: "/en/", priority: "1.0" }];

for (const category of categories) {
  const daDir = new URL(`${category.da.slug}/`, outDir);
  await mkdir(daDir, { recursive: true });
  await writeFile(new URL("index.html", daDir), buildCategory(category, "da"));

  const enDir = new URL(`${category.en.slug}/`, enOutDir);
  await mkdir(enDir, { recursive: true });
  await writeFile(new URL("index.html", enDir), buildCategory(category, "en"));

  sitemapPairs.push({
    da: `/${category.da.slug}/`,
    en: `/en/${category.en.slug}/`,
    priority: "0.8"
  });

  const images = gallery[category.key] || [];
  imageEntries.push({
    page: fotoAbsolute(`/${category.da.slug}/`),
    images: images.map((image, index) => ({
      loc: mainAbsolute(srcLast(image.webpSrcset)),
      title: captionFor(category.da, index)
    }))
  });
}

const sitemapUrlEntry = (loc, daPath, enPath, priority) => `  <url>
    <loc>${fotoAbsolute(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="da" href="${fotoAbsolute(daPath)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${fotoAbsolute(enPath)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${fotoAbsolute(daPath)}"/>
  </url>`;

const fotoSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapPairs.flatMap(pair => [
  sitemapUrlEntry(pair.da, pair.da, pair.en, pair.priority),
  sitemapUrlEntry(pair.en, pair.da, pair.en, pair.priority)
]).join("\n")}
</urlset>
`;

await writeFile(new URL("sitemap.xml", outDir), fotoSitemapXml);

const imageSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageEntries.map(entry => `  <url>
    <loc>${entry.page}</loc>
${entry.images.map(image => `    <image:image>
      <image:loc>${xml(image.loc)}</image:loc>
      <image:title>${xml(image.title)}</image:title>
    </image:image>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`;

await writeFile(new URL("image-sitemap.xml", publicDir), imageSitemapXml);

console.log(`Generated ${categories.length} Danish and ${categories.length} English category pages and ${imageEntries.reduce((sum, entry) => sum + entry.images.length, 0)} image entries.`);
