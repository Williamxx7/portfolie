# Portfolie

Min personlige portfolio på `williamlarsen.dk` samt fotografisiden på `foto.williamlarsen.dk`. Sitet kører på Cloudflare Workers med statiske filer fra `public/`.

## Udvalgte billeder

### Forside med Pixel chatpanel

![Forside på williamlarsen.dk med åbent Pixel chatpanel](public/projekter/pixel/pixel-chat.png)

### Sentinel (eksempeldata)

![Enhedsregister i Sentinel med eksempelværdier](public/projekter/sentinel/sentinel-enheder.png)

### Løn (fiktive demodata)

![Udbetalingsoverblik i Løn med fiktive demodata](public/projekter/lon/lon-overblik.png)

### Skatteberegner 2026

![Skatteberegner 2026 med eksempelberegning](public/projekter/skat/skat.png)

### EXIF Inspector

![Startskærmen i EXIF Inspector](public/projekter/exif/exif.png)

### Homelab og Wazuh

![Netværksdiagram for homelab og Wazuh](public/projekter/homelab/homelab-v4.png)

## Struktur

- `content/`: råt indhold til fotografisiden
- `public/`: statiske sider, billeder og genererede case-sider
- `scripts/`: byggescripts til case-sider, fotografi og billedbehandling
- `src/`: Cloudflare Worker entry (`worker.js`)
- `test/`: tests af routing i Workeren
- `screenshots/`: lokal arbejdsmappe til rå screenshots (ignoreres i git)

## Kommandoer

```bash
npm run build:cases   # Genererer case-sider under public/projekter/
npm run build:photos  # Genererer fotografisiderne under public/fotografi/
npm test              # Kører routing-tests i test/worker.test.mjs
```
