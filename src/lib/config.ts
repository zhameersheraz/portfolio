/**
 * Site config: single source of truth for personal info, links, projects.
 * Edit here, not in components.
 */

export const SITE = {
  name: "Zhameer Sheraz U. Tampugao",
  // Navbar and footer brand. This is the handle, not the legal name: the hero
  // already sets the full name at display size about 300px below the navbar,
  // and repeating it in small type read as a stutter. The footer's copyright
  // line still carries SITE.name, so the full name is on every page.
  navName: "zham",
  handle: "zhameer",
  role: "Computer Science Student",
  tagline:
    "I learn how systems break, then I write about it.",
  description:
    "Computer Science student. CTF writeups, pentesting notes, and small things I have built while figuring out how computers actually work.",
  location: "Philippines",
  email: "zhameersheraztampugao@gmail.com",
  url: "https://zhameer.tampugao.workers.dev",
} as const;

export const SOCIAL = [
  {
    label: "GitHub",
    href: "https://github.com/zhameersheraz",
    handle: "zhameersheraz",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/zhameersheraz",
    handle: "zhameersheraz",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/zhameersheraz",
    handle: "zhameersheraz",
  },
  {
    label: "Email",
    href: "mailto:zhameersheraztampugao@gmail.com",
    handle: "zhameersheraztampugao@gmail.com",
  },
] as const;

// Home is deliberately absent. The mark in the navbar is the home link,
// so a fourth item next to it would be a second door to the same room.
// Certifications is its own route. As an anchor into the About page it
// scrolled through the whole biography first, which read as one long page and
// lit two nav items at once.
export const NAV = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Write-ups", href: "/writeups" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
] as const;

export const PROJECTS = [
  {
    slug: "bandila",
    title: "BANDILA - a weekly CTF league",
    repo: "zhameersheraz/BANDILA-ctf",
    href: "https://github.com/zhameersheraz/BANDILA-ctf",
    demo: "https://bandila.pages.dev",
    demoLabel: "Live Site",
    summary:
      "The write-up repositories are where the solves are recorded, and a write-up is only useful to someone who has not solved it yet. BANDILA turns that into a weekly league: three challenges a week, each generated fresh from a technique that was solved in a real Philippine CTF, a live board, no account, and the write-up when the batch closes. The same generator that checks the flags makes the instances, so the same technique never comes with the same ciphertext twice.",
    tags: [
      "Cloudflare Pages",
      "KV",
      "CTF",
      "Cryptography",
      "JavaScript",
      "Static Site",
    ],
    categories: [
      "CTF",
      "Cryptography",
      "Education",
      "Full-stack",
      "Community",
    ],
    language: "JavaScript",
    featured: true,
    art: "/art/bandila.jpg",
  },
  {
    slug: "ubimap",
    title: "UbiMap - NASA-guided ube rotation planning",
    repo: "zhameersheraz/ubimap",
    href: "https://github.com/zhameersheraz/ubimap",
    demo: "https://ubimap.pages.dev",
    demoLabel: "Live App",
    summary:
      "National ube output has fallen 43% and the area planted has halved, so farmers have no planting material left and no data on which crop to rotate into. NASA MODIS imagery over their own field, scored for suitability cell by cell, then three rotation strategies compared against the one they already use. Answers in Bisaya, Filipino or English.",
    tags: [
      "NASA",
      "Geospatial",
      "React",
      "Vite",
      "Space Apps",
      "Agriculture",
    ],
    categories: [
      "NASA Space Apps",
      "Geospatial",
      "Data Visualisation",
      "Full-stack",
      "Agriculture",
    ],
    language: "JavaScript",
    featured: true,
    art: "/art/ubimap.jpg",
  },
  {
    slug: "esp32sec",
    title: "esp32sec - ESP32 Security Toolkit",
    repo: "zhameersheraz/esp32sec",
    href: "https://github.com/zhameersheraz/esp32sec",
    summary:
      "Small hardware vendors ship connected devices with no security review, and unpatched firmware is behind 60% of IoT breaches. A Python toolkit for firmware analysis on the hardware itself: flash dumping over UART, a boot and runtime UART sniffer, a partition table parser, a firmware inspector, and a secure boot and flash encryption check.",
    tags: ["ESP32", "ESP8266", "Hardware Security", "Firmware Analysis", "IoT Security", "Python"],
    categories: ["Hardware Security", "IoT Security", "Firmware Analysis", "Open Source"],
    language: "Python",
    featured: true,
    art: "/art/esp32sec.jpg",
  },
  {
    slug: "cfg-visualizer",
    title: "CFG Visualizer",
    repo: "zhameersheraz/cfg-visualizer",
    href: "https://github.com/zhameersheraz/cfg-visualizer",
    demo: "https://cfg-visualizer-eight.vercel.app",
    demoLabel: "Live Demo",
    summary:
      "Reverse engineers lose time reconstructing control flow by hand. Drop in any ELF, PE or Mach-O binary and a radare2 backend extracts the per-function CFG, which the frontend lays out in a seeded 3D force simulation you can orbit. Click a block to read its disassembly, or switch to the call map to see the binary's largest functions as a constellation.",
    tags: [
      "Reverse Engineering",
      "radare2",
      "Three.js",
      "WebGL",
      "Python",
      "FastAPI",
    ],
    categories: [
      "Reverse Engineering",
      "Binary Analysis",
      "3D Graphics",
      "WebGL",
      "Full-stack",
    ],
    language: "Python",
    featured: true,
    art: "/art/cfg-visualizer.jpg",
  },
  {
    slug: "aquascout-site",
    title: "AQUASCOUT - Fire and smoke detection for Android",
    repo: "zhameersheraz/aquascout-site",
    href: "https://github.com/zhameersheraz/aquascout-site",
    demo: "https://aquascout.vercel.app",
    demoLabel: "Live Site",
    summary:
      "A working smoke alarm in a burning room still does not tell anyone where you are. A 3.3 MB YOLOv8 model runs on the phone's own camera, texts your emergency contact with a GPS pin the moment smoke or flame appears, uploads nothing, and still works with no signal.",
    tags: [
      "Android",
      "YOLOv8",
      "On-device AI",
      "Edge ML",
      "Static Site",
      "Marketing",
    ],
    categories: [
      "On-device AI",
      "Edge ML",
      "Android",
      "Static Site",
      "Marketing",
    ],
    language: "HTML",
    featured: true,
    art: "/art/aquascout-site.jpg",
  },
  {
    slug: "trash-sorter",
    title: "Trash Sorter - AI waste classifier",
    repo: "zhameersheraz/trash-sorter",
    href: "https://github.com/zhameersheraz/trash-sorter",
    demo: "https://trash-sorter.pages.dev/",
    demoLabel: "Live Demo",
    summary:
      "Landfills cost local governments P17 to P46 million a day and most households do not segregate at source. A Teachable Machine classifier sorts a piece of waste into recycling, compost or general from the camera, with a confidence score for every class. Runs on the device, no server, no account.",
    tags: [
      "TensorFlow.js",
      "Teachable Machine",
      "Computer Vision",
      "Edge ML",
      "Static Site",
    ],
    categories: [
      "Edge ML",
      "Computer Vision",
      "Static Site",
      "Group Project",
    ],
    language: "JavaScript",
    featured: true,
    art: "/art/trash-sorter.jpg",
  },
  {
    slug: "noctis",
    title: "Noctis GP: Lunar Night Grand Prix",
    repo: "zhameersheraz/Noctis-GP",
    href: "https://github.com/zhameersheraz/Noctis-GP",
    demo: "https://zhameersheraz.github.io/Noctis-GP/",
    summary:
      "A physics driven racing game set on the Moon, built to prove that a physics harness can catch regressions headlessly. Procedural terrain, vehicle handling, AI opponents, and a Python verification suite that runs without a browser.",
    tags: ["TypeScript", "Three.js", "Game Dev", "Testing"],
    categories: [
      "Game Development",
      "3D Graphics",
      "WebGL",
      "TypeScript",
      "Automated Testing",
    ],
    language: "TypeScript",
    featured: true,
    art: "/art/noctis.jpg",
  },
  {
    slug: "cloud-security",
    title: "Cloud Security",
    repo: "zhameersheraz/cloud-security",
    href: "https://github.com/zhameersheraz/cloud-security",
    demo: "https://zhameersheraz-cloud-security.vercel.app",
    demoLabel: "Live Site",
    summary:
      "A working reference for the misconfigurations that actually get found in AWS, Azure and GCP, written while working through cloud cert prep and pentest practice. 19 findings, 24 copy-ready commands and a filterable tool directory, in cheatsheet format so it is usable during an engagement rather than read afterwards.",
    tags: ["Cloud Security", "AWS", "Azure", "GCP", "Cheatsheet", "Cybersecurity"],
    categories: ["Cloud Security", "Cybersecurity", "Cheatsheet"],
    language: "HTML",
    featured: true,
    art: "/art/cloud-security.jpg",
  },
  {
    slug: "kds-app",
    title: "KDS - Kitchen Display System",
    repo: "zhameersheraz/kds-app",
    href: "https://github.com/zhameersheraz/kds-app",
    demo: "https://kitchendisplay.onrender.com",
    demoLabel: "Live Demo",
    summary:
      "Order accuracy sits at 85 to 89% and one wrong order costs P18 to P30 in thrown food, remake labour and refunds. KDS puts the pass on a screen: orders move from counter to kitchen to table over a live socket, every ticket carries a wait clock, and server, kitchen and admin roles, thermal printing and self-healing migrations keep service moving.",
    tags: ["JavaScript", "React", "Express", "Socket.IO", "SQLite", "Real-time", "RBAC"],
    categories: [
      "Full-stack",
      "Real-time Systems",
      "Web App",
      "Authentication",
      "SQLite",
    ],
    language: "JavaScript",
    featured: true,
    art: "/art/kds.jpg",
  },
  {
    slug: "promptprobe",
    title: "promptprobe - LLM prompt-injection red team",
    repo: "zhameersheraz/promptprobe",
    href: "https://github.com/zhameersheraz/promptprobe",
    demo: "https://zhameersheraz.github.io/promptprobe/",
    demoLabel: "Live Report",
    summary:
      "A red-team harness for LLM applications. The target is a deliberately under-guarded support bot: two secrets in its system prompt, five tools that trust the model, a poisoned knowledge-base article and an injected order note. 24 probes mapped to the OWASP LLM Top 10 fire at it, detectors check the reply and every tool call, and one command writes a report with the transcript behind each finding. On the mock target 18 of 24 get through; the six that hold are the plain requests. Stdlib only, and the same probes run against any OpenAI-compatible model. The target also runs as a browser lab on the same Pages site, so you can type your own prompts without a server.",
    tags: ["LLM Security", "Prompt Injection", "OWASP LLM Top 10", "Python", "Red Team", "AI Security"],
    categories: ["AI Security", "Cybersecurity", "Python", "Red Team", "CLI"],
    language: "Python",
    featured: true,
    art: "/art/promptprobe.jpg",
  },
] as const;

/**
 * CTF write-ups.
 *
 * The write-ups are the proof behind every claim on this site. They are
 * separate repos because there are hundreds of them and they do not belong
 * in the portfolio repo, but they are the strongest thing here: a solve
 * somebody can read, with the commands and the output.
 *
 * Only the write-up repositories that are public are listed. The other four
 * stay private for now.
 *
 * The counts are the number of write-ups in each repo. The JerseyCTF one
 * also carries the placement, because a 42nd place out of 300+ teams on an
 * international CTF is worth stating plainly.
 */
export type WriteupRepo = {
  slug: string;
  name: string;
  ctf: string;
  repo: string;
  href: string;
  logo: string;
  writeups: number;
  categories: string;
  note: string;
  /**
   * "platform" for a site that runs challenges all year, "event" for one
   * competition. Raijin and ASEAN StarQuest are one-off competitions, and the
   * two are counted apart so the section can say which is which.
   */
  kind?: "platform" | "event";
};

export const WRITEUPS: WriteupRepo[] = [
  {
    slug: "bsides-algiers-2026",
    name: "BSides Algiers 2026 Write-ups",
    ctf: "BSides Algiers 2026",
    repo: "zhameersheraz/BSides-Algiers-2026-Writeups",
    href: "https://bsides-algiers-2026-writeups.pages.dev/",
    logo: "/ctf/bsides-algiers.png",
    writeups: 30,
    categories: "Warmup, Crypto, Web, Reverse, Pwn, Misc",
    note: "Thirty challenges from the Shellmates × BSides Algiers 2026 CTF, all solved and written up with the terminal output from each run.",
    kind: "event",
  },
  {
    slug: "backdoorctf-2026",
    name: "BackdoorCTF 2026 Write-ups",
    ctf: "BackdoorCTF 2026",
    repo: "zhameersheraz/BackdoorCTF-2026-Writeups",
    href: "https://backdoorctf-2026-writeups.pages.dev/",
    logo: "/ctf/backdoorctf.png",
    writeups: 15,
    categories: "Misc, Pwn, Crypto, Rev, Web",
    note: "Solo entry, 15 of 30 solved, 4,630 points, 153rd of 900+ teams. All 15 written up.",
    kind: "event",
  },
  {
    slug: "asean-starquest-2026",
    name: "ASEAN StarQuest CTF 2026 Write-ups",
    ctf: "ASEAN StarQuest 2026",
    repo: "zhameersheraz/ASEAN-StarQuest-2026-Writeups",
    href: "https://asean-starquest-2026-writeups.pages.dev/",
    logo: "/ctf/asean-starquest.png",
    writeups: 16,
    categories: "Crypto, Stego, Forensics, Mobile, Rev, Web",
    note: "Solo entry. Sixteen challenges solved across six categories, with the terminal output from each run.",
    kind: "event",
  },
  {
    slug: "raijin-ctf-2026",
    name: "Raijin CTF 2026 Write-ups",
    ctf: "Raijin CTF 2026",
    repo: "zhameersheraz/Raijin-CTF-2026-Writeups",
    href: "https://github.com/zhameersheraz/Raijin-CTF-2026-Writeups",
    logo: "/ctf/raijin.png",
    writeups: 45,
    categories:
      "Pwn, Forensics, Web, OSINT, Rev, Crypto, Hardware, Misc, Mobile, Cloud",
    note: "Solo entry, 61 solves, 18th of 100+ teams. 45 of the 61 written up.",
    kind: "event",
  },
  {
    slug: "pointeroverflow",
    name: "Pointer Overflow 2026 Write-ups",
    ctf: "Pointer Overflow",
    repo: "zhameersheraz/POCTF-Writeups",
    href: "https://github.com/zhameersheraz/POCTF-Writeups",
    logo: "/ctf/poctf.png",
    writeups: 69,
    categories:
      "Crypto, Exploit, Forensics, Game Hacking, Misc, OSINT, Reverse, Stego, Web",
    note: "Solo entry, all 69 challenges solved. 21st of 1000+ teams.",
  },
  {
    slug: "picoctf",
    name: "picoCTF Write-ups",
    ctf: "picoCTF",
    repo: "zhameersheraz/picoCTF-Writeups",
    href: "https://github.com/zhameersheraz/picoCTF-Writeups",
    logo: "/ctf/picoctf.png",
    writeups: 414,
    categories:
      "Crypto, Forensics, Web, Binary, Reverse, AI, Blockchain",
    note: "Seven seasons of the beginner-friendly CTF, from 2019 to 2026.",
  },
  {
    slug: "jerseyctf",
    name: "JerseyCTF Write-ups",
    ctf: "JerseyCTF",
    repo: "zhameersheraz/JerseyCTF-Writeups",
    href: "https://github.com/zhameersheraz/JerseyCTF-Writeups",
    logo: "/ctf/jerseyctf.png",
    writeups: 29,
    categories: "Forensics, Crypto, Web, Bin, Misc, OSINT",
    note: "Team seraphwn placed 42nd out of 300+ teams in JerseyCTF VI.",
  },
  {
    slug: "cybertalents",
    name: "CyberTalents Write-ups",
    ctf: "CyberTalents",
    repo: "zhameersheraz/CyberTalents-Writeups",
    href: "https://github.com/zhameersheraz/CyberTalents-Writeups",
    logo: "/ctf/cybertalents.png",
    writeups: 80,
    categories: "Crypto, General, Network, Forensics, OSINT, Bash",
    note: "The training platform, with folders that match its own categories.",
  },
  {
    slug: "tryhackme",
    name: "TryHackMe Write-ups",
    ctf: "TryHackMe",
    repo: "zhameersheraz/TryHackMe-Writeups",
    href: "https://github.com/zhameersheraz/TryHackMe-Writeups",
    logo: "/ctf/tryhackme.png",
    writeups: 21,
    categories: "Web, Crypto, OSINT, Linux, Networking, Rev",
    note: "Rooms sorted by the difficulty TryHackMe gives them.",
  },
];

export const WRITEUP_TOTAL = WRITEUPS.reduce((n, w) => n + w.writeups, 0);

/* The platform count and the event count, kept apart because they are not the
   same kind of thing. Five platforms host challenges all year. Raijin,
   ASEAN StarQuest, BackdoorCTF and BSides Algiers are single competitions,
   and saying nine platforms would be a claim the first five cannot support. */
export const WRITEUP_PLATFORMS = WRITEUPS.filter((w) => w.kind !== "event").length;
export const WRITEUP_EVENTS = WRITEUPS.filter((w) => w.kind === "event").length;

export const SKILLS = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "Bash"],
  },
  {
    category: "Security",
    items: [
      "Penetration Testing",
      "Network Security",
      "Web Exploitation",
      "Reverse Engineering",
      "Cryptography",
      "OSINT",
      "Digital Forensics",
    ],
  },
  {
    category: "Tools",
    items: ["Linux", "Kali", "Git", "VSCode", "Burp Suite", "Wireshark", "Nmap"],
  },
  {
    category: "Currently learning",
    items: ["Active Directory", "Cloud Security", "Malware Analysis"],
  },
] as const;

export const STATS = {
  repos: 31,
  githubHandle: "zhameersheraz",
} as const;

/**
 * A certificate.
 *
 * Where a title carries the size of the field it gives it as a floor with a
 * plus, "100+ teams", never as the exact count. The certificate image on the
 * card already shows the exact figure, and the title does not need to repeat
 * it in text.
 */
export type Cert = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  image: string;
  link?: string;
  aspect?: number;
};

export const CERTS: Cert[] = [
  {
    id: "cisco-intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "Jul 2026",
    image: "/certs/cisco-intro-cybersecurity.png",
    aspect: 1.477,
  },
  {
    id: "cisco-ethical-hacker",
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    issued: "Jul 2026",
    image: "/certs/cisco-ethical-hacker.png",
    aspect: 1.477,
  },
  {
    id: "cisco-intro-modern-ai",
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    issued: "Aug 2026",
    image: "/certs/cisco-intro-modern-ai.png",
    aspect: 1.477,
  },
  {
    id: "ibm-ai-fundamentals",
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "IBM SkillsBuild",
    issued: "Aug 2026",
    image: "/certs/ibm-ai-fundamentals.png",
  },
  {
    id: "hackerrank-software-engineer",
    title: "Software Engineer (Role)",
    issuer: "HackerRank",
    issued: "Jul 2026",
    image: "/certs/hackerrank-software-engineer.png",
  },
  {
    id: "hackerrank-problem-solving-basic",
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    issued: "Jul 2026",
    image: "/certs/hackerrank-problem-solving-basic.png",
  },
  {
    id: "hackerrank-problem-solving-intermediate",
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    issued: "Jul 2026",
    image: "/certs/hackerrank-problem-solving-intermediate.png",
  },
  {
    id: "hackerrank-nodejs-intermediate",
    title: "Node.js (Intermediate)",
    issuer: "HackerRank",
    issued: "Aug 2026",
    image: "/certs/hackerrank-nodejs-intermediate.png",
  },
  {
    id: "hackerrank-frontend-react",
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    issued: "Aug 2026",
    image: "/certs/hackerrank-frontend-react.png",
  },
  {
    id: "freecodecamp-python",
    title: "Python (Developer Certification)",
    issuer: "freeCodeCamp",
    issued: "Aug 2026",
    image: "/certs/freecodecamp-python.png",
    link: "https://freecodecamp.org/certification/zshrc/python-v9",
    aspect: 1.472,
  },
  {
    id: "coursera-bigquery",
    title: "Working with BigQuery",
    issuer: "Coursera",
    issued: "Aug 2026",
    image: "/certs/coursera-bigquery.png",
    link: "https://coursera.org/verify/FLIEFU5568QO",
    aspect: 1.294,
  },
  {
    id: "coursera-azure-cv",
    title: "Build a computer vision app with Azure Cognitive Services",
    issuer: "Microsoft (via Coursera)",
    issued: "Aug 2026",
    image: "/certs/coursera-azure-cv.png",
    link: "https://coursera.org/verify/XA1UDID7MTWQ",
    aspect: 1.294,
  },
  {
    id: "coursera-aws-s3",
    title: "AWS S3 Basics",
    issuer: "Coursera",
    issued: "Sep 2026",
    image: "/certs/coursera-aws-s3.png",
    link: "https://coursera.org/verify/AMLVF1YQ170K",
    aspect: 1.294,
  },
  {
    id: "coursera-google-ads",
    title: "Google Ads for Beginners",
    issuer: "Coursera",
    issued: "Sep 2026",
    image: "/certs/coursera-google-ads.png",
    link: "https://coursera.org/verify/QZQ1EOI99ZPQ",
    aspect: 1.294,
  },
  {
    id: "coursera-chatfuel-chatbot",
    title: "Create a Lead Generation Messenger Chatbot using Chatfuel",
    issuer: "Coursera",
    issued: "Oct 2026",
    image: "/certs/coursera-chatfuel.png",
    link: "https://coursera.org/verify/UP6TILEDFOEG",
    aspect: 1.294,
  },
  {
    id: "coursera-wix-adi",
    title: "Build an Automated Landing page using AI from Wix ADI",
    issuer: "Coursera",
    issued: "Oct 2026",
    image: "/certs/coursera-wix-adi.png",
    link: "https://coursera.org/verify/ONYXSYUU5X9J",
    aspect: 1.294,
  },
  {
    id: "coursera-wave-accessibility",
    title: "Test Accessibility of Your Design with WAVE",
    issuer: "Coursera",
    issued: "Oct 2026",
    image: "/certs/coursera-wave-accessibility.png",
    link: "https://coursera.org/verify/CNTSYOHMAVPO",
    aspect: 1.294,
  },
  {
    id: "hicybercon-2026",
    title: "HI Cyber Con 2026 - Participant and Solver",
    issuer: "Hidden Investigations",
    issued: "Oct 2026",
    image: "/certs/hicybercon-2026.jpg",
    // The QR on the certificate encodes C0SX with a zero. The printed serial
    // renders it as COSX with a letter O, because the font makes the two
    // nearly identical at that size. The zero is the real one, the
    // verifier answers "VALID CERTIFICATE" for it and not for the letter.
    link: "https://cert.hiddeninvestigations.net/verify?i=HICC26-FMNS-GTJ4-C0SX-CTKE&n=Zhameer%20Sheraz%20Tampugao",
    aspect: 1.414,
  },
  {
    id: "esya-2026",
    title: "ESYA 2026 - 3rd place in the No AI bracket",
    issuer: "Esya Security Awareness",
    issued: "Nov 2026",
    image: "/certs/esya-2026-achievement.png",
    aspect: 1.414,
  },
  {
    id: "redreaper-2026",
    title: "RedReaper Qualification 2026 - Rank 182 of 300+ globally",
    issuer: "Zeraxis",
    issued: "Nov 2026",
    image: "/certs/redreaper-2026.jpg",
    aspect: 1.414,
  },
  {
    id: "l3m0n-ctf-2026",
    title: "L3m0n CTF 2026 Qualifiers - Participant and Solver",
    issuer: "TIFAC-CORE, Amrita Vishwa Vidyapeetham",
    issued: "Nov 2026",
    image: "/certs/l3m0n-2026.png",
    // The certificate carries a code and the portal resolves it to this
    // page, which names the holder and confirms the certificate is genuine.
    link: "https://verify.l3m0nctf.xyz/L3M0N26-PAR-PPCHQ",
    aspect: 1.414,
  },
  {
    id: "tuctf-2026",
    title: "TUCTF 26 - Solo, 25th of 700+ overall, 9th of 200+ in Other",
    issuer: "University of Tulsa CTF Club",
    issued: "Dec 2026",
    image: "/certs/tuctf-2026.png",
    // The scoreboard on the CTFd instance needs a login, so there is no
    // public page to link to and the card opens the certificate itself.
    aspect: 1.294,
  },
  {
    id: "poctf-2026",
    title: "Pointer Overflow CTF 2026 - Participant and Solver",
    issuer: "University of Wisconsin - Stevens Point",
    issued: "Nov 2026",
    image: "/certs/poctf-2026-participant.png",
    // The serial on the certificate resolves to the organiser's own
    // verification page, so the card links there rather than to the image.
    link: "https://pointeroverflowctf.com/verify/POCTF-2026-02781",
    aspect: 1.294,
  },
  {
    id: "raijin-ctf-2026",
    title: "Raijin CTF 2026 - Solo, 18th of 100+ teams",
    issuer: "Raijin CTF Team",
    issued: "Dec 2026",
    image: "/certs/raijin-ctf-2026.jpg",
    // The event runs on CTFd and the certificate page sits behind a login,
    // so there is no public verification link to hand out. The card opens
    // the certificate itself and says so.
    // The certificate reads rank 18, score 11000, 61 solves, player zshrc.
    aspect: 1.414,
  },
  {
    id: "backdoorctf-2026-ranked",
    title: "BackdoorCTF 2026 - Solo, 153rd of 900+ teams",
    issuer: "InfoSecIITR, IIT Roorkee",
    issued: "Dec 2026",
    image: "/certs/backdoorctf-2026-ranked.jpg",
    // The certificate reads overall team rank 153, representing 0xZen,
    // 19-20 December 2026. No public verification page, so the card opens
    // the certificate itself.
    aspect: 1.5,
  },
] as const;

export type Competition = {
  id: string;
  event: string;
  placement: string;
  role: string;
  org: string;
  date: string;
  photos: { src: string; href: string }[];
  /** Printed on the card. Used for the no-AI statement. */
  note?: string;
};

export const COMPETITIONS: Competition[] = [
  {
    id: "syborg-ctf",
    event: "Syborg CTF 2026",
    placement: "Champion",
    role: "Top Scorer",
    org: "Team Digital Abyss, Syborg CTF",
    date: "Mar 29, 2026",
    note: "No AI used",
    photos: [
      { src: "/awards/syborg.jpg", href: "https://www.facebook.com/share/p/1CF76HX7K5/" },
      {
        src: "/awards/syborg-3.jpg",
        href: "https://www.facebook.com/SyBorgSCC/posts/pfbid0gYpek1toLABcBG3cVKy2PxLCfMo3EJ8X9yYEo58btzHA6N2JUR9q2tgL3r9a2k7nl",
      },
    ],
  },
  {
    id: "provincial-cyberhunt",
    event: "Provincial Cyberhunt League 2026",
    placement: "Champion",
    role: "Top Scorer",
    org: "Team KELZploit, DICT HackForGov",
    date: "Sep 16, 2026",
    note: "No AI used",
    photos: [
      { src: "/awards/provincial.jpg", href: "https://www.facebook.com/share/p/1DheMcbjRJ/" },
      { src: "/awards/provincial-2.jpg", href: "https://www.facebook.com/share/p/18NthGi1Vr/" },
    ],
  },
];

export type Project = (typeof PROJECTS)[number];
export type ProjectEntry = Project & { hidden?: boolean };

/**
 * The cost of each problem, in the customer's money.
 *
 * A recruiter or a shop owner does not care that something is built in
 * Python. They care what it is worth. Every figure below is from a published
 * source and the link is on the card, because a number with no citation is
 * just a claim with a font.
 *
 * These are the economics of the problems the projects address, not money
 * earned. Nothing here has been sold to a customer yet, and the section
 * says so rather than implying otherwise.
 */
export type ValueCase = {
  id: string;
  stat: string;
  statNote: string;
  title: string;
  problem: string;
  build: string;
  who: string;
  repo: string;
  href: string;
  demo?: string;
  source: { label: string; href: string };
};

export const VALUE: ValueCase[] = [
  {
    id: "agriculture",
    stat: "43%",
    statNote: "of Philippine ube production lost since 2010",
    title: "UbiMap",
    problem:
      "National ube output fell from 21,906 MT to 12,483 MT and the area planted halved, while farmgate prices rose from under P50 to P250 a kilo. High prices pushed farmers to sell every tuber, so nothing was left to replant.",
    build:
      "NASA MODIS imagery over the farmer's own field, scored for ube suitability cell by cell. Answers in Bisaya, Filipino or English.",
    who: "Smallholder farmers in Zamboanga del Sur, and the people who buy from them.",
    repo: "zhameersheraz/ubimap",
    href: "https://github.com/zhameersheraz/ubimap",
    demo: "https://ubimap.pages.dev",
    source: {
      label: "CPBRD / PSA",
      href: "https://bworldonline.com/economy/2026/11/03/791093/congress-think-tank-backs-investments-in-infra-to-revive-shrinking-ube-industry/",
    },
  },
  {
    id: "fire",
    stat: "P13.8B",
    statNote: "in fire damage across the Philippines in 2024",
    title: "AQUASCOUT",
    problem:
      "18,217 fire incidents were recorded in 2024, up 11.2% on the year, and 7,561 of them were residential. A working alarm in a burning room still does not tell anyone where you are.",
    build:
      "A 3.3 MB YOLOv8 model running on the phone's own camera. It texts your emergency contact with a GPS pin, uploads nothing, and works with no signal.",
    who: "Households and small shops that cannot afford a monitored alarm system.",
    repo: "zhameersheraz/aquascout-site",
    href: "https://github.com/zhameersheraz/aquascout-site",
    demo: "https://aquascout.vercel.app",
    source: {
      label: "Bureau of Fire Protection",
      href: "https://tribune.net.ph/2024/12/30/fire-incidents-up-by-112-percent-in-2024",
    },
  },
  {
    id: "waste",
    stat: "61,000 t",
    statNote: "of solid waste produced by the Philippines every day",
    title: "Trash Sorter",
    problem:
      "Local government units have accumulated P47.997 billion for solid waste programmes, yet only a fraction of households segregate at source, and landfills cost P17 to P46 million a day.",
    build:
      "A Teachable Machine classifier that sorts a piece of waste into recycling, compost or general from the camera. Runs on the device, no server, no account.",
    who: "Households that pay for a garbage service they do not get value out of.",
    repo: "zhameersheraz/trash-sorter",
    href: "https://github.com/zhameersheraz/trash-sorter",
    demo: "https://trash-sorter.pages.dev/",
    source: {
      label: "World Bank / COA",
      href: "https://www.coa.gov.ph/download/5699/solid-waste-management-program/74286/solid-waste-management-program-pao-2023-01.pdf",
    },
  },
  {
    id: "restaurant",
    stat: "1 in 8",
    statNote: "restaurant orders goes out with a mistake",
    title: "Kitchen Display System",
    problem:
      "Order accuracy sits at 85 to 89% even at chains that audit it. A wrong order costs P18 to P30 in thrown food, remake labour and refunds, roughly P9,000 a month for a 20 table kitchen.",
    build:
      "Orders move from counter to kitchen to table over a live socket, with server, kitchen and admin roles. Nobody has to read a handwritten note out loud.",
    who: "Independent restaurants and canteens running on paper tickets.",
    repo: "zhameersheraz/kds-app",
    href: "https://github.com/zhameersheraz/kds-app",
    demo: "https://kitchendisplay.onrender.com",
    source: {
      label: "QSR Magazine drive-thru data",
      href: "https://www.novatab.com/blog/how-to-minimize-order-errors-in-restaurants",
    },
  },
  {
    id: "iot",
    stat: "$330k",
    statNote: "average cost of one IoT security incident",
    title: "esp32sec",
    problem:
      "Unpatched firmware is behind 60% of IoT breaches and over half of deployed devices carry a critical exploitable vulnerability. In the UK it is now a legal matter, up to GBP 10 million or 4% of worldwide revenue.",
    build:
      "An open source toolkit for firmware analysis on the hardware itself: flash dumping over UART, a UART sniffer, a partition parser, a firmware inspector and a secure boot and flash encryption check.",
    who: "Small hardware vendors shipping connected devices with no security review.",
    repo: "zhameersheraz/esp32sec",
    href: "https://github.com/zhameersheraz/esp32sec",
    source: {
      label: "NIST / IoT Security Foundation",
      href: "https://www.micromindercs.com/blog/iot-security",
    },
  },
];

/**
 * The ticker band under the hero.
 *
 * Every line is either counted from the data above or lifted verbatim from a
 * note in this file. The counts are computed rather than typed so adding a
 * certificate or a write-up updates the band on its own; a ticker that
 * quietly disagrees with the rest of the page is worse than no ticker.
 */
const BSIDES = WRITEUPS.find((w) => w.slug === "bsides-algiers-2026");
const CHAMPIONS = COMPETITIONS.filter((c) => c.placement === "Champion");
const PLATFORMS = WRITEUPS.filter((w) => w.kind !== "event")
  .map((w) => w.ctf.toUpperCase())
  .join(" · ");

export const TICKER: string[] = [
  `${CHAMPIONS.length}× CTF CHAMPION — ${CHAMPIONS.map((c) => c.event.toUpperCase()).join(" · ")}`,
  `${WRITEUP_TOTAL} WRITE-UPS ACROSS ${WRITEUPS.length} SOURCES`,
  ...(BSIDES ? [`${BSIDES.ctf.toUpperCase()} · ${BSIDES.writeups} WRITE-UPS`] : []),
  "RAIJIN CTF 2026 · 18TH OF 100+ TEAMS",
  "POINTER OVERFLOW · ALL 69 SOLVED · 21ST OF 1000+ TEAMS",
  `${CERTS.length} CERTIFICATIONS`,
  `${STATS.repos} PUBLIC REPOS`,
  "1,600+ CTF CHALLENGES SOLVED",
  PLATFORMS,
];
