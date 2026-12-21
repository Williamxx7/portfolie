import { mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const publicDir = new URL("public/", root);
const outDir = new URL("fotografi/", publicDir);
const mainOrigin = "https://williamlarsen.dk";
const fotoOrigin = "https://foto.williamlarsen.dk";
const lastmod = "2026-12-21";

const gallery = JSON.parse(await readFile(new URL("data/gallery.json", publicDir), "utf8"));

const categories = [
  {
    key: "Bryllup",
    slug: "bryllup",
    label: "Bryllup",
    alt: "Bryllupsfotografi",
    title: "Bryllupsfotografi",
    description: "Bryllupper for private kunder i København og omegn."
  },
  {
    key: "Forlovelser",
    slug: "forlovelser",
    label: "Forlovelser",
    alt: "Forlovelsesfotografi",
    title: "Forlovelsesfotografi",
    description: "Forlovelsesfotografering i København i naturligt lys."
  },
  {
    key: "Sport",
    slug: "sport",
    label: "Sport",
    alt: "Sportfotografi",
    title: "Sport og event",
    description: "Sport og events, blandt andet løb og kampe."
  },
  {
    key: "portræt",
    slug: "portraet",
    label: "Portræt",
    alt: "Portrætfotografi",
    title: "Portrætfotografi",
    description: "Portrætter til privat brug, LinkedIn og virksomheder."
  },
  {
    key: "Street_Photography",
    slug: "street",
    label: "Street",
    alt: "Streetfotografi",
    title: "Street photography",
    description: "Gadebilleder fra København."
  },
  {
    key: "landscape",
    slug: "landskab",
    label: "Landskab",
    alt: "Landskabsfotografi",
    title: "Landskab og arkitektur",
    description: "Bygninger og landskaber fra Danmark og rejser."
  }
];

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

const captionFor = (category, index) => `${category.label} ${String(index + 1).padStart(2, "0")}`;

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

const shell = ({ title, description, canonicalPath, ogImage, ogAlt, ogWidth, ogHeight, body, jsonLd = [], script = "" }) => {
  const canonical = fotoAbsolute(canonicalPath);
  return `<!DOCTYPE html>
<html lang="da">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="${ogWidth}">
  <meta property="og:image:height" content="${ogHeight}">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="da_DK">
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

<a class="skip-link" href="#indhold">Spring til indhold</a>

<header class="wx-header">
  <div class="wx-header-inner">
    <a class="wx-logo" href="${mainOrigin}/">WX7<span aria-hidden="true">.</span></a>
    <button class="wx-menu-btn" type="button" aria-expanded="false" aria-controls="wx-nav" aria-label="Åbn menu">
      <span></span><span></span><span></span>
    </button>
    <nav class="wx-nav" id="wx-nav" aria-label="Primær navigation">
      <a href="${mainOrigin}/">Forside</a>
      <a href="${mainOrigin}/projekter/">Projekter</a>
      <a href="${mainOrigin}/certifikater/">Certifikater</a>
      <a href="${mainOrigin}/ctf/">CTF</a>
      <a href="/" class="is-active" aria-current="page">Fotografi</a>
    </nav>
  </div>
</header>
${body}
<footer class="site-footer">
  <div class="footer-inner">
    <p>© 2026 William Larsen</p>
    <nav class="footer-links" aria-label="Navigation i sidefoden">
      <a href="${mainOrigin}/projekter/">Projekter</a>
      <a href="${mainOrigin}/certifikater/">Certifikater</a>
      <a href="${mainOrigin}/ctf/">CTF</a>
      <a href="/">Fotografi</a>
      <a href="https://github.com/Williamxx7">GitHub</a>
      <a href="https://linkedin.com/in/william-larsen-5b12002a0/">LinkedIn</a>
      <a href="mailto:william@aekko.com">Email</a>
      <a href="tel:+4522417026">+45 22 41 70 26</a>
    </nav>
  </div>
</footer>

<div class="pixel-chat">
  <div class="pixel-chat-bubble" role="status" aria-hidden="true">Stil spørgsmål om William</div>
  <div data-pixel-william data-chat-trigger="true" data-scale="3"></div>
</div>
<script src="/pixel-william.js" defer></script>
<script src="/widget.js" data-endpoint="https://william-chat.williamlarsen2005.workers.dev" data-contact="${mainOrigin}/#kontakt" data-hide-button="true" data-pixel-trigger="true" defer></script>
</body>
</html>
`;
};

const lightbox = `
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Fotogalleri" hidden>
  <button class="lb-close" type="button" aria-label="Luk galleri">×</button>
  <button class="lb-prev" type="button" aria-label="Forrige billede">‹</button>
  <figure>
    <img id="lightbox-img" alt="">
    <figcaption id="lightbox-caption"></figcaption>
  </figure>
  <button class="lb-next" type="button" aria-label="Næste billede">›</button>
</div>`;

await mkdir(outDir, { recursive: true });

const categoryCards = categories.map((category, index) => {
  const images = gallery[category.key] || [];
  const first = images[0];
  const { width, height } = sizeFor(first);
  const loading = index < 2 ? "eager" : "lazy";
  const priority = index === 0 ? ' fetchpriority="high"' : "";
  return `<a class="category-card" href="/${category.slug}/">
  <div class="category-media">
    <picture>
      <source type="image/avif" srcset="${esc(first.avifSrcset)}" sizes="(max-width: 760px) 100vw, 50vw">
      <source type="image/webp" srcset="${esc(first.webpSrcset)}" sizes="(max-width: 760px) 100vw, 50vw">
      <img src="${esc(srcLast(first.webpSrcset))}" alt="${esc(category.alt)}" width="${width}" height="${height}" loading="${loading}"${priority} decoding="async">
    </picture>
  </div>
  <div class="category-copy">
    <div class="category-head">
      <h2>${esc(category.label)}</h2>
      <span class="category-count">${images.length} billeder</span>
    </div>
    <p>${esc(category.description)}</p>
  </div>
</a>`;
}).join("\n");

const indexBody = `
<main id="indhold" class="wrap">
  <nav class="breadcrumbs" aria-label="Brødkrumme">
    <a href="${mainOrigin}/">Forside</a><span aria-hidden="true">/</span><span>Fotografi</span>
  </nav>
  <h1>Fotografi</h1>
  <p class="lead">Et udvalg af forlovelser, bryllupper, sport, portrætter, street og landskab. Alle billeder er taget af William Larsen.</p>
  <p class="photo-about">Jeg driver PHO2ONE ved siden af studiet og fotograferer bryllupper, forlovelser og portrætter for private samt opgaver for blandt andet Løberen, Campfire Security og Verpan.</p>
  <div class="category-grid">
${categoryCards}
  </div>
</main>`;

const indexHtml = shell({
  title: "Fotografi | William Larsen",
  description: "Se et udvalg af William Larsens fotografi: forlovelser, bryllupper, sport, portrætter, street og landskab. Fotograferet i København og omegn.",
  canonicalPath: "/",
  ogImage: mainAbsolute("/image.png"),
  ogAlt: "William Larsen, fotografi",
  ogWidth: 2400,
  ogHeight: 1260,
  body: indexBody,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Fotografi",
      url: fotoAbsolute("/"),
      description: "Et udvalg af forlovelser, bryllupper, sport, portrætter, street og landskab.",
      hasPart: categories.map(category => ({
        "@type": "ImageGallery",
        name: category.label,
        url: fotoAbsolute(`/${category.slug}/`)
      }))
    },
    breadcrumbData([
      { name: "Forside", url: `${mainOrigin}/` },
      { name: "Fotografi", url: fotoAbsolute("/") }
    ])
  ]
});

await writeFile(new URL("index.html", outDir), indexHtml);

const imageEntries = [];

for (const category of categories) {
  const images = gallery[category.key] || [];
  const pagePath = `/${category.slug}/`;
  const canonical = fotoAbsolute(pagePath);
  const first = images[0];
  const col = Math.ceil(images.length / 3);
  const imageMarkup = images.map((image, index) => {
    const { width, height } = sizeFor(image);
    const caption = captionFor(category, index);
    const full = srcLast(image.webpSrcset);
    const eager = index === 0 || index === 1 || index === col || index === col * 2;
    return `<figure class="photo-card">
  <a class="photo-link" href="${esc(full)}" data-full="${esc(full)}" data-caption="${esc(caption)}" aria-label="Åbn ${esc(caption)}">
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
<main id="indhold" class="wrap">
  <nav class="breadcrumbs" aria-label="Brødkrumme">
    <a href="${mainOrigin}/">Forside</a><span aria-hidden="true">/</span><a href="/">Fotografi</a><span aria-hidden="true">/</span><span>${esc(category.label)}</span>
  </nav>
  <h1>${esc(category.title)}</h1>
  <p class="lead">${esc(category.description)}</p>
  <div class="photo-grid">
${imageMarkup}
  </div>
  <a class="back-link" href="/">Alle kategorier</a>
</main>
${lightbox}`;

  const html = shell({
    title: `${category.title} | William Larsen`,
    description: category.description,
    canonicalPath: pagePath,
    ogImage: mainAbsolute(srcLast(first.webpSrcset)),
    ogAlt: `${category.alt} af William Larsen`,
    ogWidth: 1600,
    ogHeight: Math.round(1600 / (first.aspectRatio || 0.75)),
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: category.title,
        url: canonical,
        description: category.description,
        image: imagesAbsolute,
        author: {
          "@type": "Person",
          name: "William Larsen",
          url: `${mainOrigin}/`
        }
      },
      breadcrumbData([
        { name: "Forside", url: `${mainOrigin}/` },
        { name: "Fotografi", url: fotoAbsolute("/") },
        { name: category.label, url: canonical }
      ])
    ],
    script: '<script src="/gallery.js" defer></script>'
  });

  await mkdir(new URL(`${category.slug}/`, outDir), { recursive: true });
  await writeFile(new URL(`${category.slug}/index.html`, outDir), html);
  imageEntries.push({
    page: canonical,
    images: images.map((image, index) => ({
      loc: mainAbsolute(srcLast(image.webpSrcset)),
      title: captionFor(category, index)
    }))
  });
}

const fotoSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${fotoOrigin}/</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
${categories.map(category => `  <url><loc>${fotoAbsolute(`/${category.slug}/`)}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join("\n")}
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

console.log(`Generated ${categories.length} category pages and ${imageEntries.reduce((sum, entry) => sum + entry.images.length, 0)} image entries.`);
