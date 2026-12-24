import { mkdir, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const publicDir = new URL("public/", root);
const origin = "https://williamlarsen.dk";
const fotoOrigin = "https://foto.williamlarsen.dk";

const UI = {
  da: {
    locale: "da_DK",
    altLocale: "en_US",
    inLanguage: "da-DK",
    ogImageAlt: "William Larsen, cybersikkerhed og systemudvikling",
    skipId: "indhold",
    skipLabel: "Spring til indhold",
    homeHref: "/",
    home: "Forside",
    projectsHref: "/projekter/",
    projects: "Projekter",
    certificatesHref: "/certifikater/",
    certificates: "Certifikater",
    ctfHref: "/ctf/",
    ctf: "CTF",
    photographyHref: `${fotoOrigin}/`,
    photography: "Fotografi",
    navLabel: "Primær navigation",
    footerNavLabel: "Navigation i sidefoden",
    breadcrumbLabel: "Brødkrumme",
    langGroupLabel: "Sprog",
    switchHrefLang: "en",
    switchAriaLabel: "Switch to English",
    menuAriaLabel: "Åbn menu",
    featuresHeading: "Funktioner",
    backToProjects: "Tilbage til projekter",
    lightboxLabel: "Billede i fuld størrelse",
    lightboxClose: "Luk billedet",
    chatBubble: "Stil spørgsmål om William",
    contactUrl: `${origin}/#kontakt`
  },
  en: {
    locale: "en_US",
    altLocale: "da_DK",
    inLanguage: "en",
    ogImageAlt: "William Larsen, cybersecurity and software development",
    skipId: "content",
    skipLabel: "Skip to content",
    homeHref: "/en/",
    home: "Home",
    projectsHref: "/en/projects/",
    projects: "Projects",
    certificatesHref: "/en/certificates/",
    certificates: "Certificates",
    ctfHref: "/en/ctf/",
    ctf: "CTF",
    photographyHref: `${fotoOrigin}/en/`,
    photography: "Photography",
    navLabel: "Primary navigation",
    footerNavLabel: "Footer navigation",
    breadcrumbLabel: "Breadcrumb",
    langGroupLabel: "Language",
    switchHrefLang: "da",
    switchAriaLabel: "Skift til dansk",
    menuAriaLabel: "Open menu",
    featuresHeading: "Features",
    backToProjects: "Back to projects",
    lightboxLabel: "Image in full size",
    lightboxClose: "Close image",
    chatBubble: "Ask about William",
    contactUrl: `${origin}/en/#contact`
  }
};

const cases = [
  {
    slug: "sentinel",
    statusClass: "live",
    applicationCategory: "SecurityApplication",
    tech: ["Astro", "TypeScript", "Cloudflare Workers", "D1", "Tailwind"],
    figures: [
      {
        src: "/projekter/sentinel/sentinel-enheder.png",
        srcset: "/projekter/sentinel/sentinel-enheder.png 1x, /projekter/sentinel/sentinel-enheder-2x.png 2x",
        href: "/projekter/sentinel/sentinel-enheder-2x.png",
        width: 1440,
        height: 775,
        da: {
          alt: "Enhedsregister i Sentinel med status, porte og godkendelse af enheder på netværket",
          caption: "Enhedsregister i Sentinel med status, åbne porte og godkendelse. IP-adresser, MAC-adresser og værtsnavne er udskiftet med eksempelværdier. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "Device inventory in Sentinel showing status, ports, and approval of devices on the network",
          caption: "Device inventory in Sentinel with status, open ports, and approval. IP addresses, MAC addresses, and hostnames have been replaced with example values. Click to open in full size."
        }
      },
      {
        src: "/projekter/sentinel/sentinel-lab.png",
        srcset: "/projekter/sentinel/sentinel-lab.png 1x, /projekter/sentinel/sentinel-lab-2x.png 2x",
        href: "/projekter/sentinel/sentinel-lab-2x.png",
        width: 1440,
        height: 775,
        da: {
          alt: "Proxmox-inventar i Sentinel med containere, virtuelle maskiner, netværk og porte",
          caption: "Proxmox-inventar i Sentinel med overblik over containere, virtuelle maskiner og netværksbroer. Alle adresser og navne er eksempelværdier."
        },
        en: {
          alt: "Proxmox inventory in Sentinel showing containers, virtual machines, networks, and ports",
          caption: "Proxmox inventory in Sentinel with an overview of containers, virtual machines, and network bridges. All addresses and names are example values."
        }
      }
    ],
    da: {
      tag: "Cybersikkerhed",
      title: "Sentinel",
      displayTitle: "Sentinel: sikkerhedsdashboard",
      description: "Et personligt dashboard til enheder, uptime, hændelser, breach-check og krypterede noter. Bygget til at give overblik over hjemmelabbet uden at samle data i løse regneark.",
      period: "2025 til 2026",
      status: "Live",
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Jeg ville have ét samlet sted til status på enheder, tjenester og hændelser i hjemmelabbet, uden at sprede data i løse regneark."
          ]
        },
        {
          title: "Løsningen",
          paragraphs: [
            "En agent på Proxmox scanner netværket hvert tiende minut og uploader nye og forsvundne enheder, porte og sårbarheder til dashboardet, hvor hændelser, uptime og krypterede noter samles."
          ]
        },
        {
          title: "Arkitektur",
          paragraphs: [
            "Frontend er bygget med Astro og Tailwind. Data og API kører på Cloudflare Workers med D1. Agenten kører på Proxmox og sender kun de data, dashboardet har brug for."
          ]
        },
        {
          title: "Sikkerhed",
          paragraphs: [
            "Adgang kræver login. Hemmeligheder håndteres via Cloudflare secrets, og dashboardet er personligt og ikke beregnet til følsomme kundedata."
          ]
        },
        {
          title: "Status",
          paragraphs: [
            "Sentinel kører på sentinel.williamlarsen2005.workers.dev og bruges løbende til at holde styr på hjemmelabbet."
          ]
        }
      ],
      features: [
        "Enhedsregister med status",
        "Uptime og hændelseslog",
        "Breach-check",
        "Krypterede noter",
        "Automatisk netværksscanning fra Proxmox"
      ],
      links: [
        { label: "Åbn dashboard (kræver login)", href: "https://sentinel.williamlarsen2005.workers.dev/", primary: true }
      ],
      note: "Projektet er personligt og kræver login. Derfor er der ingen offentlig demo."
    },
    en: {
      tag: "Cybersecurity",
      title: "Sentinel",
      displayTitle: "Sentinel: security dashboard",
      description: "A personal dashboard for devices, uptime, incidents, breach checks, and encrypted notes. Built to keep an overview of the homelab without scattering data across loose spreadsheets.",
      period: "2025 to 2026",
      status: "Live",
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "I wanted one place for the status of devices, services, and events in my homelab, without spreading data across loose spreadsheets."
          ]
        },
        {
          title: "The solution",
          paragraphs: [
            "An agent on Proxmox scans the network every ten minutes and uploads new and missing devices, ports, and vulnerabilities to the dashboard, where events, uptime, and encrypted notes are gathered."
          ]
        },
        {
          title: "Architecture",
          paragraphs: [
            "The frontend is built with Astro and Tailwind. Data and API run on Cloudflare Workers with D1. The agent runs on Proxmox and only sends the data the dashboard needs."
          ]
        },
        {
          title: "Security",
          paragraphs: [
            "Access requires login. Secrets are handled via Cloudflare secrets, and the dashboard is personal and not intended for sensitive client data."
          ]
        },
        {
          title: "Status",
          paragraphs: [
            "Sentinel runs at sentinel.williamlarsen2005.workers.dev and is used regularly to keep track of the homelab."
          ]
        }
      ],
      features: [
        "Device inventory with status",
        "Uptime and event log",
        "Breach check",
        "Encrypted notes",
        "Automated network scanning from Proxmox"
      ],
      links: [
        { label: "Open dashboard (login required)", href: "https://sentinel.williamlarsen2005.workers.dev/", primary: true }
      ],
      note: "This project is personal and requires login, so there is no public demo."
    }
  },
  {
    slug: "egalitarian",
    statusClass: "study",
    applicationCategory: "SecurityApplication",
    tech: ["Java", "Spring Boot", "PostgreSQL", "React Native", "TypeScript", "C++", "ESP32", "BLE", "JWT"],
    da: {
      tag: "P1 og P2, AAU",
      title: "Egalitarian",
      displayTitle: "Egalitarian: Digital Management System",
      description: "Et internationalt studieprojekt om affaldsindsamlere i Brasilien. P1 var en ESP32-vægtenhed med Bluetooth, og P2 var en multi-kooperativ platform med rollebaseret adgang og JWT.",
      period: "2025 til 2026",
      status: "Studieprojekt",
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Projektet skulle styrke gennemsigtighed og indtjening for affaldsindsamlere i Brasilien. Løsningen blev udviklet i et internationalt samarbejde med universiteter i Brasilien, Portugal og Holland."
          ]
        },
        {
          title: "P1: Vægtenhed og mobilapp",
          paragraphs: [
            "Første fase var en ESP32-baseret vægtenhed, der sender vægtdata til en mobilapp via Bluetooth. Løsningen gjorde det muligt at registrere indsamlede mængder digitalt i stedet for på papir."
          ]
        },
        {
          title: "P2: Multi-kooperativ platform",
          paragraphs: [
            "Anden fase var en platform med rollebaseret adgang, tenant-isolation og JWT-autentificering. Platformen samlede kooperativer, brugere og indsamlinger i én løsning."
          ]
        },
        {
          title: "Test og resultat",
          paragraphs: [
            "Løsningen opfyldte 13 funktionelle krav og blev valideret med acceptance-, funktionelle og integrationstest. Projektet blev udviklet i studiegruppen på AAU."
          ]
        }
      ],
      features: [
        "ESP32-vægtenhed",
        "Bluetooth til mobilappen",
        "Multi-kooperativ platform",
        "Rollebaseret adgang",
        "Tenant-isolation",
        "JWT-autentificering",
        "13 funktionelle krav",
        "Acceptance- og integrationstest"
      ],
      links: [
        { label: "GitHub", href: "https://github.com/Williamxx7/Brasilien-p1" }
      ],
      note: "Gruppeprojekt på AAU. P1 og P2 er samlet her, fordi de udgør samme løsning."
    },
    en: {
      tag: "P1 and P2, AAU",
      title: "Egalitarian",
      displayTitle: "Egalitarian: Digital Management System",
      description: "An international study project focused on waste pickers in Brazil. P1 was an ESP32 weighing unit with Bluetooth, and P2 was a multi-cooperative platform with role-based access and JWT.",
      period: "2025 to 2026",
      status: "Study project",
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "The project aimed to improve transparency and income for waste pickers in Brazil. The solution was developed in an international collaboration with universities in Brazil, Portugal, and the Netherlands."
          ]
        },
        {
          title: "P1: Weighing unit and mobile app",
          paragraphs: [
            "The first phase was an ESP32-based weighing unit that sends weight data to a mobile app over Bluetooth. It made it possible to log collected amounts digitally instead of on paper."
          ]
        },
        {
          title: "P2: Multi-cooperative platform",
          paragraphs: [
            "The second phase was a platform with role-based access control, tenant isolation, and JWT authentication. It brought cooperatives, users, and collections together in one system."
          ]
        },
        {
          title: "Testing and results",
          paragraphs: [
            "The solution met 13 functional requirements and was validated with acceptance, functional, and integration tests. The project was built with my study group at AAU."
          ]
        }
      ],
      features: [
        "ESP32 weighing unit",
        "Bluetooth to the mobile app",
        "Multi-cooperative platform",
        "Role-based access control",
        "Tenant isolation",
        "JWT authentication",
        "13 functional requirements",
        "Acceptance and integration testing"
      ],
      links: [
        { label: "GitHub", href: "https://github.com/Williamxx7/Brasilien-p1" }
      ],
      note: "Group project at AAU. P1 and P2 are grouped here because they form one solution."
    }
  },
  {
    slug: "p3",
    statusClass: "study",
    applicationCategory: "SecurityApplication",
    figures: [
      {
        type: "video",
        src: "/projekter/p3/p3-demo.mp4",
        mime: "video/mp4",
        poster: "/projekter/p3/p3-demo-poster.jpg",
        width: 1280,
        height: 720,
        da: {
          ariaLabel: "Video af den færdige prototype der optager tastetryk på et frakoblet tastatur og gætter adgangskoden password",
          caption: "Demo af den færdige prototype. Tastaturet er ikke tilsluttet computeren. Knappen på breadboardet starter og stopper optagelsen, modellen gætter pasxwzrd, og ordlisteopslaget finder password som første bud. Slå lyd til for at høre tastetrykkene."
        },
        en: {
          ariaLabel: "Video of the final prototype recording keystrokes on an unplugged keyboard and predicting the password",
          caption: "Demo of the final prototype. The keyboard is unplugged from the computer. The button on the breadboard starts and stops recording, the model predicts pasxwzrd, and dictionary matching returns password as the top guess. Turn on sound to hear the keystrokes."
        }
      },
      {
        src: "/projekter/p3/p3-spectrogram.png",
        srcset: "/projekter/p3/p3-spectrogram.png 1x, /projekter/p3/p3-spectrogram-2x.png 2x",
        href: "/projekter/p3/p3-spectrogram-2x.png",
        width: 1440,
        height: 520,
        da: {
          alt: "Mel-spektrogram over otte sekunders tastetryk fra en P3-optagelse med markerede taster",
          caption: "Mel-spektrogram over otte sekunders tastetryk fra en P3-optagelse. Hvert tastetryk ses som to tydelige udslag: et ved nedtryk og et ved slip. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "Mel spectrogram of an eight-second typing recording from P3 with labeled keystrokes",
          caption: "Mel spectrogram of eight seconds of typing from a P3 recording. Each keystroke appears as two distinct peaks: one when pressed down and one when released. Click to open in full size."
        }
      },
      {
        src: "/projekter/p3/p3-prototype.jpg",
        srcset: "/projekter/p3/p3-prototype.jpg 1x, /projekter/p3/p3-prototype-2x.jpg 2x",
        href: "/projekter/p3/p3-prototype-2x.jpg",
        width: 900,
        height: 675,
        da: {
          alt: "Raspberry Pi 5 forbundet til et breadboard med INMP441-mikrofon, fysisk knap og rød status-LED",
          caption: "Hardwareopstillingen med Raspberry Pi 5 og breadboard med INMP441-mikrofon, optageknap og status-LED. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "Raspberry Pi 5 wired to a breadboard with an INMP441 microphone, push button, and red status LED",
          caption: "The hardware setup with a Raspberry Pi 5 wired to a breadboard holding the INMP441 microphone, record button, and status LED. Click to open in full size."
        }
      },
      {
        src: "/projekter/p3/p3-skematik.jpg",
        srcset: "/projekter/p3/p3-skematik.jpg 1x, /projekter/p3/p3-skematik-2x.jpg 2x",
        href: "/projekter/p3/p3-skematik-2x.jpg",
        width: 1200,
        height: 848,
        da: {
          alt: "KiCad-skematik over forbindelserne mellem Raspberry Pi 5, INMP441-mikrofon, knap, LED, LCD-modul og USB-C-strømforsyning",
          caption: "KiCad-skematik for forbindelserne på Raspberry Pi 5 (I2S til INMP441, GPIO til knap og status-LED samt I2C til LCD-modul). Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "KiCad wiring schematic connecting the Raspberry Pi 5, INMP441 microphone, button, LED, LCD module, and USB-C power supply",
          caption: "KiCad schematic showing the Raspberry Pi 5 wiring (I2S for the INMP441 microphone, GPIO for the button and status LED, and I2C for the LCD module). Click to open in full size."
        }
      }
    ],
    da: {
      tag: "P3, AAU",
      title: "P3",
      displayTitle: "Akustisk tastetryk",
      description: "En prototype der lytter til et tastatur og gætter, hvilke taster der bliver trykket på. Bygget til P3 med Raspberry Pi 5, INMP441-mikrofon, C og et neuralt netværk i PyTorch.",
      period: "September til december 2026",
      status: "Studieprojekt",
      tech: ["C", "Python", "PyTorch", "Raspberry Pi 5", "INMP441", "Signalbehandling"],
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Hver tast på et tastatur lyder en smule forskelligt. I vores P3-projekt på 3. semester på AAU København undersøgte vi, om lyden alene kan bruges til at afgøre, hvad der bliver skrevet. Det er et sikkerhedsprojekt om akustiske side-channels, hvor lyd afslører indtastninger uden adgang til selve computeren."
          ]
        },
        {
          title: "Sådan virker det",
          paragraphs: [
            "Prototypen består af en Raspberry Pi 5 koblet til et breadboard med en INMP441-mikrofon, en fysisk knap og en status-LED. Man trykker på knappen, skriver på tastaturet og trykker igen for at stoppe optagelsen. Optagelse og hardwarestyring er skrevet i C.",
            "I Python bliver lydoptagelsen klippet op i ét udsnit for hvert tastetryk, hvor både nedtryk og slip ses i signalet. Hvert udsnit omdannes til et mel-spektrogram, som et convolutional neural network (CNN) i PyTorch klassificerer til sandsynligheder for de enkelte taster.",
            "Til sidst matcher en post-processing-del tastsandsynlighederne mod en ordliste over almindelige adgangskoder for at finde det mest sandsynlige ord."
          ]
        },
        {
          title: "Resultater",
          paragraphs: [
            "På den færdige prototype var første gæt rigtigt for 76,3 % af tastetrykkene, og den rigtige tast lå i top tre for 86,8 %. Tallene er målt på fem testoptagelser af almindelige adgangskoder (abc123, blink182, password, princess og sunshine).",
            "Når sandsynlighederne blev matchet mod en liste over almindelige adgangskoder, kom den rigtige adgangskode først hver gang, så længe alle tastetryk blev fundet i opdelingen og adgangskoden stod på listen. Selv når enkelte bogstaver blev gættet forkert, for eksempel to forkerte bogstaver i password, rettede opslaget det tilbage til det rigtige ord."
          ]
        },
        {
          title: "Begrænsninger",
          paragraphs: [
            "Modellen var stærkt afhængig af akustikken i rummet. En model trænet i ét rum ramte 58,1 % af tasterne rigtigt i samme rum, men faldt til 12,9 % på biblioteket. Hvert nyt rum krævede derfor sine egne træningsoptagelser.",
            "Gendannelse af hele adgangskoder kræver desuden, at segmenteringen fanger alle tastetryk, og at adgangskoden findes på ordlisten. Systemet er en studieprototype til at belyse risikoen ved akustiske side-channels."
          ]
        }
      ],
      features: [
        "Raspberry Pi 5 med INMP441-mikrofon og optageknap",
        "Lydoptagelse og hardwarestyring i C",
        "Opdeling i enkelte tastetryk og mel-spektrogrammer",
        "CNN-klassifikation i Python og PyTorch",
        "Post-processing med opslag mod adgangskodeliste",
        "76,3 % top-1 og 86,8 % top-3 nøjagtighed på prototypen"
      ],
      links: [],
      note: "Gruppeprojekt på 3. semester på AAU København. Koden ligger i et privat gruppe-repo, så der er ingen offentlig demo eller repo-link."
    },
    en: {
      tag: "P3, AAU",
      title: "P3",
      displayTitle: "Acoustic keystroke recognition",
      description: "A prototype that listens to someone typing and predicts the keys pressed. Built for P3 with a Raspberry Pi 5, an INMP441 microphone, C, and a neural network in PyTorch.",
      period: "September to December 2026",
      status: "Study project",
      tech: ["C", "Python", "PyTorch", "Raspberry Pi 5", "INMP441", "Signal processing"],
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "Every key on a keyboard sounds slightly different. For our 3rd semester P3 project at Aalborg University Copenhagen, we investigated whether sound alone is enough to determine what was typed. It is a security project exploring acoustic side-channels, where audio leaks input without access to the computer itself."
          ]
        },
        {
          title: "How it works",
          paragraphs: [
            "The prototype consists of a Raspberry Pi 5 wired to a breadboard with an INMP441 microphone, a physical button, and a status LED. You press the button, type on the keyboard, and press it again to stop recording. Audio capture and hardware control are written in C.",
            "In Python, the recording is segmented into one clip per keystroke, where both the key press and release show up in the signal. Each clip is converted into a mel spectrogram and passed to a convolutional neural network (CNN) in PyTorch that outputs probabilities for each key.",
            "Finally, a post-processing step matches the per-key probabilities against a list of common passwords to find the most likely candidate."
          ]
        },
        {
          title: "Results",
          paragraphs: [
            "On the final prototype, the first guess was right for 76.3% of keystrokes, and the right key was among the top three for 86.8%. These numbers were measured across five test recordings of common passwords (abc123, blink182, password, princess, and sunshine).",
            "Matched against a list of common passwords, the right password ranked first every time, as long as every keystroke was detected during segmentation and the password appeared in the list. Even when individual letters were misclassified, such as two wrong letters in password, dictionary matching recovered the right word."
          ]
        },
        {
          title: "Limitations",
          paragraphs: [
            "The model depended heavily on room acoustics. A model trained in one room predicted 58.1% of keys correctly there, but dropped to 12.9% in the library. Each new room therefore required its own training recordings.",
            "Full password recovery also requires segmentation to catch every key press and the password to be present in the wordlist. The system is a study prototype built to evaluate acoustic side-channel risk."
          ]
        }
      ],
      features: [
        "Raspberry Pi 5 with INMP441 microphone and record button",
        "Audio capture and hardware control in C",
        "Per-keystroke segmentation and mel spectrograms",
        "CNN classification in Python and PyTorch",
        "Post-processing with common password list matching",
        "76.3% top-1 and 86.8% top-3 accuracy on the final prototype"
      ],
      links: [],
      note: "3rd semester group project at AAU Copenhagen. The code lives in a private group repository, so there is no public demo or repository link."
    }
  },
  {
    slug: "skat",
    statusClass: "live",
    applicationCategory: "FinanceApplication",
    tech: ["HTML", "CSS", "JavaScript", "xlsx", "jsPDF", "Cloudflare Workers"],
    figures: [
      {
        src: "/projekter/skat/skat.png",
        srcset: "/projekter/skat/skat.png 1x, /projekter/skat/skat-2x.png 2x",
        href: "/projekter/skat/skat-2x.png",
        width: 1440,
        height: 900,
        da: {
          alt: "Skatteberegner 2026 med mellemregninger, effektiv skattesats og estimeret udbetaling",
          caption: "Eksempelberegning i Skatteberegner 2026 med fiktive tal. Alt regnes lokalt i browseren. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "Danish Tax Calculator 2026 showing intermediate calculations, effective tax rate, and estimated net pay",
          caption: "Example calculation in the Danish Tax Calculator 2026 with fictional figures. Everything is calculated locally in the browser. Click to open in full size."
        }
      }
    ],
    da: {
      tag: "Finans",
      title: "Skatteberegner 2026",
      displayTitle: "Skatteberegner 2026",
      description: "En dansk skatteberegner med mellemregninger, effektiv skattesats, SU, studiejob, sammenligning og eksport.",
      period: "2026",
      status: "Live",
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Skatteberegning bliver hurtigt uoverskuelig, når fradrag, AM-bidrag og kommuneskat skal lægges sammen. Mange beregnere viser kun resultatet."
          ]
        },
        {
          title: "Løsningen",
          paragraphs: [
            "Beregneren viser mellemregninger og den effektive skattesats. Den kan håndtere løn, SU, studiejob, baglæns beregning og sammenligning af to indkomster."
          ]
        },
        {
          title: "Sådan virker det",
          paragraphs: [
            "Alt regnes lokalt i browseren. Der er ingen server, der modtager indtastede tal, og resultatet kan eksporteres til regneark eller PDF."
          ]
        },
        {
          title: "Afgrænsning",
          paragraphs: [
            "Beregningen er vejledende og ikke økonomisk eller juridisk rådgivning. Satser og regler kan ændre sig."
          ]
        }
      ],
      features: [
        "Indkomst, AM-bidrag og kommuneskat",
        "SU og studiejob",
        "Sammenligning af to indkomster",
        "Baglæns beregning",
        "Månedligt budget",
        "Eksport til regneark og PDF"
      ],
      links: [
        { label: "Åbn beregner", href: "https://lab.williamlarsen.dk/skat/", primary: true },
        { label: "GitHub", href: "https://github.com/Williamxx7/Dansk_skat_beregner" }
      ],
      note: "Beregneren er et hjælpeværktøj og erstatter ikke en konkret vurdering fra Skattestyrelsen."
    },
    en: {
      tag: "Finance",
      title: "Danish Tax Calculator 2026",
      displayTitle: "Danish Tax Calculator 2026",
      description: "A Danish tax calculator with step-by-step calculations, effective tax rate, SU (student grant), student jobs, comparisons, and export.",
      period: "2026",
      status: "Live",
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "Tax calculations quickly become hard to follow once deductions, AM-bidrag (labor market contribution), and municipal taxes are combined. Most calculators only show the final number."
          ]
        },
        {
          title: "The solution",
          paragraphs: [
            "The calculator shows every intermediate step and the effective tax rate. It handles regular salary, SU, student jobs, reverse net-to-gross calculation, and comparing two incomes."
          ]
        },
        {
          title: "How it works",
          paragraphs: [
            "Everything is computed locally in the browser. No server receives any entered figures, and results can be exported to spreadsheets or PDF."
          ]
        },
        {
          title: "Scope",
          paragraphs: [
            "The calculation is indicative and not financial or legal advice. Tax rates and rules can change."
          ]
        }
      ],
      features: [
        "Income, AM-bidrag, and municipal tax",
        "SU and student jobs",
        "Side-by-side comparison of two incomes",
        "Reverse calculation",
        "Monthly budget",
        "Export to spreadsheet and PDF"
      ],
      links: [
        { label: "Open calculator", href: "https://lab.williamlarsen.dk/skat/", primary: true },
        { label: "GitHub", href: "https://github.com/Williamxx7/Dansk_skat_beregner" }
      ],
      note: "The calculator is a helper tool and does not replace an official assessment from the Danish Tax Agency."
    }
  },
  {
    slug: "exif",
    statusClass: "live",
    applicationCategory: "UtilitiesApplication",
    tech: ["HTML", "CSS", "JavaScript", "exif-js", "JSZip", "Cloudflare Workers"],
    figures: [
      {
        src: "/projekter/exif/exif.png",
        srcset: "/projekter/exif/exif.png 1x, /projekter/exif/exif-2x.png 2x",
        href: "/projekter/exif/exif-2x.png",
        width: 1440,
        height: 900,
        da: {
          alt: "EXIF Inspector i browseren med lokal filvælger til metadata og filkonvertering",
          caption: "Startskærmen i EXIF Inspector. Filer læses og konverteres lokalt i browseren uden upload. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "EXIF Inspector in the browser with a local file picker for metadata and file conversion",
          caption: "The start screen of EXIF Inspector. Files are read and converted locally in the browser without uploading. Click to open in full size."
        }
      }
    ],
    da: {
      tag: "Privatliv",
      title: "EXIF Inspector",
      displayTitle: "EXIF Inspector",
      description: "Et browserbaseret værktøj til at læse EXIF-metadata og konvertere billedfiler uden upload.",
      period: "2026",
      status: "Live",
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Billeder indeholder ofte skjult metadata som kamera, tidspunkt og GPS. Det kan være nyttigt, men også privat."
          ]
        },
        {
          title: "Løsningen",
          paragraphs: [
            "EXIF Inspector viser metadata og gør det muligt at konvertere filer. Alt behandles i browseren, så billederne ikke forlader enheden."
          ]
        },
        {
          title: "Afgrænsning",
          paragraphs: [
            "Ikke alle filformater og metadatafelter understøttes. Værktøjet er lavet til almindelige billedfiler."
          ]
        }
      ],
      features: [
        "EXIF metadata og GPS",
        "Kamera og optagelsestid",
        "Filkonvertering i browseren",
        "Batch og ZIP-download",
        "Ingen upload til server"
      ],
      links: [
        { label: "Åbn værktøj", href: "https://lab.williamlarsen.dk/exif/", primary: true }
      ],
      note: "Billederne behandles lokalt i browseren og uploades ikke."
    },
    en: {
      tag: "Privacy",
      title: "EXIF Inspector",
      displayTitle: "EXIF Inspector",
      description: "A browser-based tool for reading EXIF metadata and converting image files without uploading anything.",
      period: "2026",
      status: "Live",
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "Images often contain hidden metadata such as camera model, timestamp, and GPS coordinates. That can be useful, but also sensitive."
          ]
        },
        {
          title: "The solution",
          paragraphs: [
            "EXIF Inspector displays metadata and lets you convert files. Everything is processed in the browser, so images never leave your device."
          ]
        },
        {
          title: "Scope",
          paragraphs: [
            "Not all file formats and metadata fields are supported. The tool is designed for common image files."
          ]
        }
      ],
      features: [
        "EXIF metadata and GPS",
        "Camera and capture time",
        "In-browser file conversion",
        "Batch processing and ZIP download",
        "No server upload"
      ],
      links: [
        { label: "Open tool", href: "https://lab.williamlarsen.dk/exif/", primary: true }
      ],
      note: "Images are processed locally in the browser and are never uploaded."
    }
  },
  {
    slug: "homelab",
    statusClass: "live",
    applicationCategory: "SecurityApplication",
    tech: ["Proxmox VE", "Wazuh", "Kali Linux", "Ubuntu", "Docker", "Tailscale", "Hydra", "SSH"],
    figures: [
      {
        src: "/projekter/homelab/homelab-v4.png",
        srcset: "/projekter/homelab/homelab-v4.png 1x, /projekter/homelab/homelab-v4-2x.png 2x",
        href: "/projekter/homelab/homelab-v4-2x.png",
        width: 1880,
        height: 1190,
        da: {
          alt: "Netværksdiagram over hjemmelabbet med Proxmox, LAN, lab-segment og isoleret målesegment",
          caption: "Netværksdiagram for hjemmelabbet. Adresserne er dokumentationsadresser eller placeholders, ikke de faktiske. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "Network diagram of the homelab showing Proxmox, LAN, lab segment, and isolated target segment",
          caption: "Network diagram for the homelab. Addresses are documentation addresses or placeholders, not the actual ones. Click to open in full size."
        }
      }
    ],
    da: {
      tag: "Hjemmelab",
      title: "Homelab og Wazuh-lab",
      displayTitle: "Homelab og Wazuh-lab",
      description: "Et selvbygget hjemmelab på Proxmox med isolerede netværkssegmenter, Wazuh SIEM, Kali og et Ubuntu-mål. Brugt til at øve angreb og se, hvordan de samme hændelser ser ud i logs og alarmer.",
      period: "2025 til 2026",
      status: "I drift",
      sections: [
        {
          title: "Baggrund",
          paragraphs: [
            "Labbet startede som et sted at øve sig uden at røre produktion eller andre folks systemer. Målet var at få praktisk erfaring med virtualisering, netværksopdeling, logindsamling og detektion i et lukket miljø.",
            "Det er bygget på eget udstyr og bruges løbende til små øvelser, hvor jeg både kan følge angrebet fra Kali og se konsekvenserne i Wazuh bagefter."
          ]
        },
        {
          title: "Arkitektur",
          paragraphs: [
            "Proxmox VE kører på en Lenovo Legion Y520 med 8 vCPU, 23 GB RAM og en 256 GB NVMe. Der er tre bridges: LAN til hjemmenetværket, et lab-segment med NAT til internettet og et isoleret målesegment uden gateway.",
            "Wazuh kører som all-in-one i en VM med manager, indexer, filebeat og dashboard. Kali står i lab-segmentet, og Ubuntu-target står i målesegmentet, så angrebsmaskinen kan nå målet, men målet ikke kan nå internettet.",
            "Management på Proxmox og SSH er kun åbent via Tailscale, og lab-broen dropper resten. Der er taget snapshots efter hver milepæl, så en øvelse kan rulles tilbage."
          ]
        },
        {
          title: "Wazuh-setup",
          paragraphs: [
            "Target kører en Wazuh-agent, auditd med execve og whodata på /etc og /home. Det giver både netværks- og loghændelser og et billede af, hvilken bruger eller proces der ændrede noget.",
            "Juice Shop kører i Docker på port 3000 som et ekstra øvelsesmål. Agenttrafikken går på port 1514 og 1515 internt i målesegmentet, og Wazuh-manageren henter selv CVE-feeds og opdateringer via sit andet netkort."
          ]
        },
        {
          title: "Angrebsøvelse: Hydra mod SSH",
          paragraphs: [
            "Øvelsen var at se, hvad en brute force mod SSH efterlader sig. Fra Kali kørte jeg Hydra mod target med en ordliste og en bevidst svag testkonto. Der blev ikke brugt rigtige adgangskoder eller data fra andre systemer.",
            "Da Hydra fandt et match, loggede jeg ind over SSH som den konto for at give Wazuh noget at korrelere: mange mislykkede forsøg fra samme kilde efterfulgt af en vellykket session."
          ]
        },
        {
          title: "Loganalyse i Wazuh",
          paragraphs: [
            "I Wazuh gav forsøgene flere lag. sshd-logs viste gentagne Failed password og forsøg på ikke-eksisterende brugere, og Wazuh samlede dem til en brute force-detektion med kilden og antallet af forsøg.",
            "Det vellykkede SSH-login kunne ses som en separat hændelse, og auditd og whodata viste hvilke processer der blev startet, og om der blev skrevet i /etc eller /home. Det gjorde det muligt at følge rækkefølgen: scanning, brute force, login og aktivitet på maskinen.",
            "Øvelsen viste, hvor tidligt et brute force-angreb kan opdages, og hvilke spor man går glip af ved kun at kigge på én logkilde."
          ]
        },
        {
          title: "Afgrænsning",
          paragraphs: [
            "Alt foregår på eget udstyr i et isoleret segment uden adgang til internettet. Der ligger ingen kundedata, og testkonti og adgangskoder er kun beregnet til labbet.",
            "Labbet er privat og kan ikke tilgås udefra. Diagrammet er lavet til dokumentation og viser derfor ikke de faktiske adresser."
          ]
        },
        {
          title: "Næste skridt",
          paragraphs: [
            "Disken har været ustabil, så næste skridt er en ekstern backup og bedre køling. Derefter vil jeg arbejde videre med Active Response og Suricata for at koble netværksdetektion tættere på Wazuh."
          ]
        }
      ],
      features: [
        "Tre netværkssegmenter med isoleret mål",
        "Wazuh all-in-one SIEM",
        "Agent på target med auditd og whodata",
        "Hydra mod SSH i lukket lab",
        "Loganalyse af sshd, auth og procesaktivitet",
        "Snapshots før og efter øvelser"
      ],
      links: [],
      note: "Labbet er privat og har ingen offentlig demo. Diagram og IP-adresser er til dokumentation."
    },
    en: {
      tag: "Homelab",
      title: "Homelab and Wazuh lab",
      displayTitle: "Homelab and Wazuh lab",
      description: "A self-built homelab on Proxmox with isolated network segments, Wazuh SIEM, Kali, and an Ubuntu target. Used to practice attacks and see how the same events appear in logs and alerts.",
      period: "2025 to 2026",
      status: "Running",
      sections: [
        {
          title: "Background",
          paragraphs: [
            "The lab started as a place to practice without touching production or anyone else's systems. The goal was to gain hands-on experience with virtualization, network segmentation, log collection, and detection in a closed environment.",
            "It runs on my own hardware and is used regularly for small exercises where I can both execute an attack from Kali and follow the aftermath in Wazuh."
          ]
        },
        {
          title: "Architecture",
          paragraphs: [
            "Proxmox VE runs on a Lenovo Legion Y520 with 8 vCPU, 23 GB RAM, and a 256 GB NVMe. There are three bridges: LAN for the home network, a lab segment with NAT to the internet, and an isolated target segment without a gateway.",
            "Wazuh runs as an all-in-one VM with manager, indexer, filebeat, and dashboard. Kali sits on the lab segment and the Ubuntu target sits on the target segment, so the attack machine can reach the target while the target cannot reach the internet.",
            "Proxmox management and SSH are only accessible via Tailscale, and the lab bridge drops everything else. Snapshots are taken after each milestone so any exercise can be rolled back."
          ]
        },
        {
          title: "Wazuh setup",
          paragraphs: [
            "The target runs a Wazuh agent, auditd with execve logging, and whodata monitoring on /etc and /home. That provides both network and log events plus visibility into which user or process modified a file.",
            "OWASP Juice Shop runs in Docker on port 3000 as an extra practice target. Agent traffic runs on ports 1514 and 1515 inside the target segment, and the Wazuh manager pulls CVE feeds and updates through its second network interface."
          ]
        },
        {
          title: "Attack exercise: Hydra against SSH",
          paragraphs: [
            "The exercise aimed to observe what an SSH brute-force attack leaves behind. From Kali, I ran Hydra against the target with a wordlist and a deliberately weak test account. No real passwords or data from other systems were used.",
            "Once Hydra found a match, I logged in over SSH as that account to give Wazuh something to correlate: many failed attempts from the same source followed by a successful session."
          ]
        },
        {
          title: "Log analysis in Wazuh",
          paragraphs: [
            "In Wazuh, the attempts surfaced across several layers. sshd logs showed repeated Failed password entries and attempts against non-existent users, which Wazuh grouped into a brute-force detection with source IP and attempt count.",
            "The successful SSH login appeared as a separate event, and auditd and whodata showed which processes were spawned and whether anything was written under /etc or /home. That made it possible to trace the full sequence: scanning, brute force, login, and post-login activity.",
            "The exercise showed how early a brute-force attack can be detected, and what signals you miss if you only monitor a single log source."
          ]
        },
        {
          title: "Scope",
          paragraphs: [
            "Everything runs on my own hardware in an isolated segment without internet access. No client data is stored, and test accounts and passwords exist strictly for the lab.",
            "The lab is private and cannot be reached externally. The diagram is meant for documentation and therefore omits real addresses."
          ]
        },
        {
          title: "Next steps",
          paragraphs: [
            "The disk has been unstable, so the next step is external backup and better cooling. After that, I plan to explore Active Response and Suricata to tie network detection closer to Wazuh."
          ]
        }
      ],
      features: [
        "Three network segments with an isolated target",
        "Wazuh all-in-one SIEM",
        "Agent on the target with auditd and whodata",
        "Hydra against SSH in a closed lab",
        "Log analysis of sshd, auth, and process activity",
        "Snapshots before and after exercises"
      ],
      links: [],
      note: "The lab is private and has no public demo. The diagram and IP addresses are for documentation."
    }
  },
  {
    slug: "lon",
    statusClass: "live",
    applicationCategory: "FinanceApplication",
    tech: ["Astro", "TypeScript", "Cloudflare Workers", "D1"],
    figures: [
      {
        src: "/projekter/lon/lon-overblik.png",
        srcset: "/projekter/lon/lon-overblik.png 1x, /projekter/lon/lon-overblik-2x.png 2x",
        href: "/projekter/lon/lon-overblik-2x.png",
        width: 1440,
        height: 900,
        da: {
          alt: "Udbetalingsoverblik i Løn med forventet nettobeløb, AM-bidrag, skat, feriepenge og fordeling på jobs og SU",
          caption: "Udbetalingsoverblik i Løn med forventet nettobeløb, AM-bidrag, skat og feriepenge. Tallene er fiktive eksempeldata. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "Pay overview in Løn showing expected net amount, AM-bidrag, tax, holiday pay, and breakdown across jobs and SU",
          caption: "Pay overview in Løn showing expected net amount, AM-bidrag, tax, and holiday pay. Figures are fictional sample data. Click to open in full size."
        }
      },
      {
        src: "/projekter/lon/lon-vagter.png",
        srcset: "/projekter/lon/lon-vagter.png 1x, /projekter/lon/lon-vagter-2x.png 2x",
        href: "/projekter/lon/lon-vagter-2x.png",
        width: 1440,
        height: 900,
        da: {
          alt: "Vagtoversigt i Løn med formular til vagtregistrering, jobfilter og beregnede tillæg pr. vagt",
          caption: "Vagtoversigt i Løn med hurtig registrering, jobfilter og beregnede tillæg. Alle vagter er fiktive eksempeldata."
        },
        en: {
          alt: "Shift overview in Løn with shift entry form, job filter, and calculated supplements per shift",
          caption: "Shift overview in Løn with quick entry, job filter, and calculated supplements. All shifts are fictional sample data."
        }
      }
    ],
    da: {
      tag: "Finans",
      title: "Løn",
      displayTitle: "Løn: vagter, tillæg og udbetaling",
      description: "Et multi-user lønsystem til vagter, tillæg, overarbejde, skattekort og SU. Henter vagter fra et read-only kalenderlink og beregner forventet udbetaling pr. måned.",
      period: "2026",
      status: "Kræver login",
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Når man har studiejob, forskellige tillæg, skiftende vagter og SU ved siden af, er det svært at se, hvad man faktisk får udbetalt næste måned. En almindelig skatteberegner regner ikke lønperioder, tillæg og flere skattekort sammen."
          ]
        },
        {
          title: "Løsningen",
          paragraphs: [
            "Løn samler jobs, vagter, tillægsregler og SU ét sted. Hvert job har sin egen lønperiode, udbetalingsdag, timeløn eller fast månedsløn, hovedkort eller bikort samt regler for aften, weekend, helligdage og overarbejde."
          ]
        },
        {
          title: "Kalender og import",
          paragraphs: [
            "Vagter kan registreres manuelt eller hentes automatisk hver time fra et read-only ICS-link fra blandt andet iCloud, Google Kalender eller Outlook. Slettede og flyttede vagter opdateres ved næste import, uden at man skal dele Apple-adgangskoder."
          ]
        },
        {
          title: "Sikkerhed",
          paragraphs: [
            "Hver bruger har sin egen konto, og alle data er adskilt pr. bruger i D1. Adgangskoder hashes med PBKDF2-SHA256, sessioner bruger HttpOnly-cookies, og kalenderlinks gemmes krypteret på serveren."
          ]
        },
        {
          title: "Afgrænsning",
          paragraphs: [
            "Beregningen er et estimat og erstatter ikke den officielle lønseddel. Billederne på denne side er taget med en fiktiv demokonto uden rigtige løntal."
          ]
        }
      ],
      features: [
        "Flere jobs med egen lønperiode og udbetalingsdag",
        "Aften, weekend, helligdags- og overarbejdstillæg",
        "Hovedkort, bikort, AM-bidrag og SU",
        "Automatisk import fra read-only kalenderlink",
        "Multi-user adskillelse i Cloudflare D1",
        "Krypterede kalenderlinks og PBKDF2-SHA256"
      ],
      links: [
        { label: "Åbn Løn", href: "https://lon.williamlarsen.dk/", primary: true }
      ],
      note: "Systemet kræver brugerkonto. Billederne viser kun fiktive eksempeldata."
    },
    en: {
      tag: "Finance",
      title: "Løn",
      displayTitle: "Løn: shifts, supplements, and net pay",
      description: "A multi-user payroll tracker for shifts, supplements, overtime, Danish tax cards, and SU. Imports shifts from a read-only calendar link and estimates monthly net pay.",
      period: "2026",
      status: "Login required",
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "When juggling a student job, shift supplements, irregular hours, and SU (Danish student grant), it is hard to know what you will actually be paid next month. A regular tax calculator does not combine pay periods, supplements, and multiple tax cards."
          ]
        },
        {
          title: "The solution",
          paragraphs: [
            "Løn brings jobs, shifts, supplement rules, and SU together in one place. Each job has its own pay period, payday, hourly rate or fixed monthly salary, primary or secondary tax card, and rules for evenings, weekends, public holidays, and overtime."
          ]
        },
        {
          title: "Calendar import",
          paragraphs: [
            "Shifts can be entered manually or synced automatically every hour from a read-only ICS link from iCloud, Google Calendar, or Outlook. Deleted and moved shifts update on the next import without sharing Apple passwords."
          ]
        },
        {
          title: "Security",
          paragraphs: [
            "Each user has their own account, and all records are isolated per user in D1. Passwords are hashed with PBKDF2-SHA256, sessions use HttpOnly cookies, and calendar links are stored encrypted on the server."
          ]
        },
        {
          title: "Scope",
          paragraphs: [
            "The calculation is an estimate and does not replace an official payslip. The screenshots on this page were captured with a fictional demo account containing no real salary figures."
          ]
        }
      ],
      features: [
        "Multiple jobs with separate pay periods and paydays",
        "Evening, weekend, holiday, and overtime supplements",
        "Primary and secondary tax cards, AM-bidrag, and SU",
        "Automatic import from a read-only calendar link",
        "Multi-user isolation in Cloudflare D1",
        "Encrypted calendar links and PBKDF2-SHA256"
      ],
      links: [
        { label: "Open Løn", href: "https://lon.williamlarsen.dk/", primary: true }
      ],
      note: "The system requires a user account. Screenshots show fictional sample data only."
    }
  },
  {
    slug: "pixel",
    statusClass: "live",
    applicationCategory: "SecurityApplication",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Workers"],
    figures: [
      {
        src: "/projekter/pixel/pixel-chat.png",
        srcset: "/projekter/pixel/pixel-chat.png 1x, /projekter/pixel/pixel-chat-2x.png 2x",
        href: "/projekter/pixel/pixel-chat-2x.png",
        width: 1440,
        height: 900,
        da: {
          alt: "Pixel-figuren med åbent chatpanel på forsiden af williamlarsen.dk",
          caption: "Pixel-figuren og det åbne chatpanel på forsiden af williamlarsen.dk. Klik for at åbne i fuld størrelse."
        },
        en: {
          alt: "The Pixel character with the chat panel open on the front page of williamlarsen.dk",
          caption: "The Pixel character and open chat panel on the front page of williamlarsen.dk. Click to open in full size."
        }
      }
    ],
    da: {
      tag: "Web",
      title: "Pixel-assistent",
      displayTitle: "Pixel: AI-assistent på siden",
      description: "En lille pixelfigur i ren JavaScript, der viser hvad chat-assistenten laver. Figuren skifter tema efter siden og reagerer, når chatten tænker eller svarer.",
      period: "2026",
      status: "Live",
      sections: [
        {
          title: "Problemet",
          paragraphs: [
            "Chat-assistenten på siden havde brug for at vise, at den lyttede, tænkte og svarede. En anonym tænkeboble gav ingen fornemmelse af, hvad der foregik, og figuren skulle samtidig kunne bruges overalt uden at gøre siderne tungere."
          ]
        },
        {
          title: "Figuren",
          paragraphs: [
            "Pixel er en sprite på 16 x 24 felter, der tegnes på et canvas-element i ren JavaScript uden billeder eller eksterne biblioteker. Figuren fylder næsten ingenting og skaleres skarpt.",
            "Figuren har temaer, som vælges ud fra stien og domænet: kamera på foto.williamlarsen.dk, certifikat på /certifikater og laptop på /projekter. Temaet kan overstyres med et data-attribut, hvis en side skal vise noget andet."
          ]
        },
        {
          title: "Animationer",
          paragraphs: [
            "Animationerne er blink, vejrtrækning, blik til siderne, nik, hop, vink, skrivning på laptop, snak, kamera og certifikat. De køres som små tilstande med egne intervaller, så figuren virker levende uden at kræve en animationspakke.",
            "Chat-widgeten sender events som williamchat:open, williamchat:thinking, williamchat:reply og williamchat:done. Figuren lytter på dem, vinker når panelet åbnes, skriver mens svaret bliver hentet og snakker et øjeblik, når svaret er kommet."
          ]
        },
        {
          title: "Chatten",
          paragraphs: [
            "Selve chatten er en lille widget i vanilla JavaScript. Den viser samtalen i et flydende panel, holder styr på historikken og sender beskeder til en Cloudflare Worker, som står for svarene.",
            "Der er sat grænser for længden på beskeder og antallet af udvekslinger, og der er timeout, hvis serveren ikke svarer. Fejl vises i panelet med et link videre til kontaktsektionen i stedet for en teknisk fejlmeddelelse."
          ]
        },
        {
          title: "Tilgængelighed",
          paragraphs: [
            "Hvis systemet er sat til reduceret bevægelse, står figuren stille. Panelet kan lukkes med Escape, knapperne har aria-expanded, og fokus flyttes tilbage til figuren, når chatten lukkes, så den også kan bruges med tastatur."
          ]
        },
        {
          title: "Afgrænsning",
          paragraphs: [
            "Assistenten svarer kun om Williams uddannelse, projekter, erfaring og fotografi. Den er ikke en generel chatbot, og når samtalen rammer sin grænse, henviser den til kontaktsektionen."
          ]
        }
      ],
      features: [
        "Pixelfigur uden billeder eller biblioteker",
        "Tema efter side: kamera, certifikat og laptop",
        "Reagerer på chat-events",
        "Reduceret bevægelse respekteres",
        "Chat-widget i vanilla JavaScript",
        "Svar via Cloudflare Worker"
      ],
      links: [
        { label: "Se siden", href: "https://williamlarsen.dk/", primary: true },
        { label: "GitHub", href: "https://github.com/Williamxx7/portfolie" }
      ],
      note: "Koden ligger i portfolie-repoet som pixel-william.js og widget.js."
    },
    en: {
      tag: "Web",
      title: "Pixel assistant",
      displayTitle: "Pixel: on-site AI assistant",
      description: "A small pixel character in plain JavaScript that shows what the chat assistant is doing. It switches themes per page and reacts when the chat is thinking or replying.",
      period: "2026",
      status: "Live",
      sections: [
        {
          title: "The problem",
          paragraphs: [
            "The chat assistant on the site needed to show when it was listening, thinking, and replying. A plain typing indicator gave little sense of state, and the character needed to work everywhere without making pages heavier."
          ]
        },
        {
          title: "The character",
          paragraphs: [
            "Pixel is a 16 x 24 sprite drawn on a canvas element in plain JavaScript with no images or external libraries. The character has a tiny footprint and scales crisply.",
            "It has themes chosen automatically from the path and host: camera on foto.williamlarsen.dk, certificate on /certifikater and /en/certificates, and laptop on /projekter and /en/projects. The theme can be overridden with a data attribute if a page needs something else."
          ]
        },
        {
          title: "Animations",
          paragraphs: [
            "Animations include blinking, breathing, looking around, nodding, jumping, waving, typing on a laptop, talking, snapping a photo, and holding a certificate. They run as small states on separate intervals so the character feels alive without an animation library.",
            "The chat widget dispatches events such as williamchat:open, williamchat:thinking, williamchat:reply, and williamchat:done. The character listens to them, waves when the panel opens, types while fetching the answer, and talks briefly once the reply arrives."
          ]
        },
        {
          title: "The chat",
          paragraphs: [
            "The chat itself is a small vanilla JavaScript widget. It renders the conversation in a floating panel, tracks history, and sends messages to a Cloudflare Worker that generates the replies.",
            "Limits are enforced on message length and number of turns, along with a timeout if the server does not respond. Errors appear inline with a link to the contact section instead of a raw technical message."
          ]
        },
        {
          title: "Accessibility",
          paragraphs: [
            "If reduced motion is enabled in the operating system, the character stays still. The panel closes with Escape, buttons expose aria-expanded, and focus returns to the character when the chat closes so keyboard navigation works cleanly."
          ]
        },
        {
          title: "Scope",
          paragraphs: [
            "The assistant only answers questions about William's education, projects, experience, and photography. It is not a general chatbot, and once the conversation reaches its limit it points to the contact section."
          ]
        }
      ],
      features: [
        "Pixel character with no images or libraries",
        "Per-page themes: camera, certificate, and laptop",
        "Reacts to chat events",
        "Respects reduced motion settings",
        "Vanilla JavaScript chat widget",
        "Replies powered by a Cloudflare Worker"
      ],
      links: [
        { label: "Visit site", href: "https://williamlarsen.dk/en/", primary: true },
        { label: "GitHub", href: "https://github.com/Williamxx7/portfolie" }
      ],
      note: "The code lives in the portfolie repository as pixel-william.js and widget.js."
    }
  }
];

const esc = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const absolute = path => `${origin}${path}`;

const breadcrumb = (ui, currentTitle, canonical) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: ui.home, item: absolute(ui.homeHref) },
    { "@type": "ListItem", position: 2, name: ui.projects, item: absolute(ui.projectsHref) },
    { "@type": "ListItem", position: 3, name: currentTitle, item: canonical }
  ]
});

const langSwitcher = (ui, otherUrl) => ui.switchHrefLang === "en"
  ? `<div class="wx-lang" role="group" aria-label="${esc(ui.langGroupLabel)}">
      <span class="wx-lang-current" aria-current="true">DA</span>
      <span class="wx-lang-sep" aria-hidden="true">/</span>
      <a href="${esc(otherUrl)}" hreflang="en" lang="en" aria-label="${esc(ui.switchAriaLabel)}">EN</a>
    </div>`
  : `<div class="wx-lang" role="group" aria-label="${esc(ui.langGroupLabel)}">
      <a href="${esc(otherUrl)}" hreflang="da" lang="da" aria-label="${esc(ui.switchAriaLabel)}">DA</a>
      <span class="wx-lang-sep" aria-hidden="true">/</span>
      <span class="wx-lang-current" aria-current="true">EN</span>
    </div>`;

const page = (item, lang) => {
  const ui = UI[lang];
  const copy = item[lang];
  const tech = copy.tech || item.tech;
  const daPath = `/projekter/${item.slug}/`;
  const enPath = `/en/projects/${item.slug}/`;
  const canonicalPath = lang === "da" ? daPath : enPath;
  const otherPath = lang === "da" ? enPath : daPath;
  const canonical = absolute(canonicalPath);
  const daUrl = absolute(daPath);
  const enUrl = absolute(enPath);
  const description = copy.description;

  const sections = copy.sections.map(section => `<section class="case-section">
  <h2>${esc(section.title)}</h2>
  ${section.paragraphs.map(paragraph => `<p>${esc(paragraph)}</p>`).join("\n  ")}
</section>`).join("\n");

  const figures = item.figures && item.figures.length ? item.figures.map((figure, index) => {
    const fcopy = figure[lang];
    if (figure.type === "video") {
      const dims = figure.width && figure.height ? ` width="${figure.width}" height="${figure.height}"` : "";
      const poster = figure.poster ? ` poster="${esc(figure.poster)}"` : "";
      const aria = fcopy.ariaLabel ? ` aria-label="${esc(fcopy.ariaLabel)}"` : "";
      return `<figure class="case-figure">
  <video controls playsinline preload="metadata"${poster}${dims}${aria}>
    <source src="${esc(figure.src)}" type="${esc(figure.mime || "video/mp4")}">
  </video>
  ${fcopy.caption ? `<figcaption>${esc(fcopy.caption)}</figcaption>` : ""}
</figure>`;
    }
    const dims = figure.width && figure.height ? ` width="${figure.width}" height="${figure.height}"` : "";
    const priority = index === 0 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    const img = `<img src="${esc(figure.src)}"${figure.srcset ? ` srcset="${esc(figure.srcset)}"` : ""} alt="${esc(fcopy.alt)}"${dims}${priority} decoding="async">`;
    const media = figure.href ? `<a class="case-figure-link" href="${esc(figure.href)}" data-lightbox-src="${esc(figure.href)}" data-lightbox-alt="${esc(fcopy.alt)}">${img}</a>` : img;
    return `<figure class="case-figure">
  ${media}
  ${fcopy.caption ? `<figcaption>${esc(fcopy.caption)}</figcaption>` : ""}
</figure>`;
  }).join("\n") + "\n" : "";

  const lightbox = item.figures && item.figures.some(figure => figure.type !== "video" && figure.href) ? `<div class="case-lightbox" id="case-lightbox" role="dialog" aria-modal="true" aria-label="${esc(ui.lightboxLabel)}" hidden>
  <button class="case-lightbox-close" type="button" aria-label="${esc(ui.lightboxClose)}">&times;</button>
  <img alt="">
</div>
<script>
(function () {
  var box = document.getElementById('case-lightbox');
  if (!box) return;
  var img = box.querySelector('img');
  var closeBtn = box.querySelector('.case-lightbox-close');
  var lastFocus = null;
  function open(src, alt) {
    lastFocus = document.activeElement;
    img.src = src;
    img.alt = alt || '';
    box.hidden = false;
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  }
  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.body.classList.remove('lightbox-open');
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('[data-lightbox-src]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      open(link.getAttribute('data-lightbox-src'), link.getAttribute('data-lightbox-alt'));
    });
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (event) {
    if (event.target === box) close();
  });
  document.addEventListener('keydown', function (event) {
    if (!box.hidden && event.key === 'Escape') close();
  });
})();
</script>` : "";

  const features = copy.features && copy.features.length ? `<section class="case-section">
  <h2>${esc(ui.featuresHeading)}</h2>
  <ul class="feature-list">
    ${copy.features.map(feature => `<li>${esc(feature)}</li>`).join("\n    ")}
  </ul>
</section>` : "";

  const links = copy.links.length ? `<div class="case-links">
    ${copy.links.map(link => `<a class="btn${link.primary ? " btn-primary" : ""}" href="${esc(link.href)}"${link.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(link.label)}</a>`).join("\n    ")}
  </div>` : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: copy.title,
    url: canonical,
    description,
    applicationCategory: item.applicationCategory,
    operatingSystem: "Web",
    isAccessibleForFree: true,
    inLanguage: ui.inLanguage,
    author: {
      "@type": "Person",
      name: "William Larsen",
      url: `${origin}/`
    }
  };

  const crumbs = breadcrumb(ui, copy.displayTitle, canonical);

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "1673078505244c2d84f6eac9004c266e"}'></script><!-- End Cloudflare Web Analytics -->
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="da" href="${daUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${daUrl}">
  <meta property="og:title" content="${esc(copy.displayTitle)} | William Larsen">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${absolute("/image.png")}">
  <meta property="og:image:width" content="2400">
  <meta property="og:image:height" content="1260">
  <meta property="og:image:alt" content="${esc(ui.ogImageAlt)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="${ui.locale}">
  <meta property="og:locale:alternate" content="${ui.altLocale}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(copy.displayTitle)} | William Larsen">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${absolute("/image.png")}">
  <meta name="twitter:image:alt" content="${esc(ui.ogImageAlt)}">
  <meta name="theme-color" content="#131517">
  <title>${esc(copy.displayTitle)} | William Larsen</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/nav.css">
  <link rel="stylesheet" href="/site.css">
  <script src="/nav.js" defer></script>
  <script type="application/ld+json">${JSON.stringify(jsonLd, null, 2)}</script>
  <script type="application/ld+json">${JSON.stringify(crumbs, null, 2)}</script>
</head>
<body>

<a class="skip-link" href="#${ui.skipId}">${esc(ui.skipLabel)}</a>

<header class="wx-header">
  <div class="wx-header-inner">
    <a class="wx-logo" href="${ui.homeHref}">WX7<span aria-hidden="true">.</span></a>
    <nav class="wx-nav" id="wx-nav" aria-label="${esc(ui.navLabel)}">
      <a href="${ui.homeHref}">${esc(ui.home)}</a>
      <a href="${ui.projectsHref}" class="is-active" aria-current="page">${esc(ui.projects)}</a>
      <a href="${ui.certificatesHref}">${esc(ui.certificates)}</a>
      <a href="${ui.ctfHref}">${esc(ui.ctf)}</a>
    </nav>
    ${langSwitcher(ui, otherPath)}
    <button class="wx-menu-btn" type="button" aria-expanded="false" aria-controls="wx-nav" aria-label="${esc(ui.menuAriaLabel)}">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<main id="${ui.skipId}">
  <div class="wrap page-hero">
    <nav class="breadcrumbs" aria-label="${esc(ui.breadcrumbLabel)}">
      <a href="${ui.homeHref}">${esc(ui.home)}</a><span aria-hidden="true">/</span><a href="${ui.projectsHref}">${esc(ui.projects)}</a><span aria-hidden="true">/</span><span>${esc(copy.displayTitle)}</span>
    </nav>
    <div class="case-body">
      <p class="page-kicker">${esc(copy.tag)}</p>
      <h1>${esc(copy.displayTitle)}</h1>
      <p class="lead">${esc(description)}</p>
      <div class="meta-row">
        <span class="meta-chip ${esc(item.statusClass || "live")}">${esc(copy.status)}</span>
        <span class="meta-chip">${esc(copy.period)}</span>
      </div>
      <p class="stack-line">${esc(tech.join(", "))}</p>
${figures}${sections}
${features}
${copy.note ? `<p class="note">${esc(copy.note)}</p>` : ""}
${links}
      <a class="back-link" href="${ui.projectsHref}">${esc(ui.backToProjects)}</a>
    </div>
  </div>
</main>

<footer class="site-footer">
  <div class="wrap footer-inner">
    <p>© 2026 William Larsen</p>
    <nav class="footer-links" aria-label="${esc(ui.footerNavLabel)}">
      <a href="${ui.projectsHref}">${esc(ui.projects)}</a>
      <a href="${ui.certificatesHref}">${esc(ui.certificates)}</a>
      <a href="${ui.ctfHref}">${esc(ui.ctf)}</a>
      <a href="${ui.photographyHref}">${esc(ui.photography)}</a>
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
${lightbox}
</body>
</html>
`;
};

for (const item of cases) {
  const daDir = new URL(`${item.slug}/`, new URL("projekter/", publicDir));
  await mkdir(daDir, { recursive: true });
  await writeFile(new URL("index.html", daDir), page(item, "da"));

  const enDir = new URL(`${item.slug}/`, new URL("en/projects/", publicDir));
  await mkdir(enDir, { recursive: true });
  await writeFile(new URL("index.html", enDir), page(item, "en"));
}

console.log(`Generated ${cases.length} Danish and ${cases.length} English case pages.`);
