import fs from "node:fs";
import path from "node:path";
import { profile } from "../data/profile.mjs";

const OUT_DIR = path.resolve("readme");
fs.mkdirSync(OUT_DIR, { recursive: true });

const THEME = {
  bg: "#0B0F17",
  card: "#111827",
  cardAlt: "#131C2E",
  border: "#1F2937",
  borderBright: "#334155",
  text: "#F8FAFC",
  muted: "#94A3B8",
  cyan: "#22D3EE",
  emerald: "#34D399",
  amber: "#FBBF24",
  violet: "#A78BFA",
  fontSans:
    "'Segoe UI', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontMono:
    "'JetBrains Mono', 'Fira Code', 'SFMono-Regular', Consolas, monospace",
};

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function writeSvg(filename, content) {
  const svg = content.trim().replace(/[ \t]+$/gm, "");
  fs.writeFileSync(path.join(OUT_DIR, filename), svg + "\n", "utf8");
}

// 1. Hero Banner (880 x 210)
function buildHero() {
  return `
<svg width="880" height="210" viewBox="0 0 880 210" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="heroGrad" x1="0" y1="0" x2="880" y2="210" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0B0F17"/>
      <stop offset="55%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#0B1324"/>
    </linearGradient>
    <linearGradient id="accentLine" x1="0" y1="0" x2="880" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#22D3EE"/>
      <stop offset="50%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1E293B" stroke-width="0.7" stroke-opacity="0.45"/>
    </pattern>
    <style>
      .pulse { animation: pulseAnim 2.2s ease-in-out infinite; }
      .blink { animation: blinkAnim 1.1s steps(2, start) infinite; }
      .floatSlow { animation: floatAnim 4.5s ease-in-out infinite; }
      @keyframes pulseAnim { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      @keyframes blinkAnim { to { visibility: hidden; } }
      @keyframes floatAnim { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
    </style>
  </defs>

  <rect width="880" height="210" rx="14" fill="url(#heroGrad)" stroke="${THEME.borderBright}" stroke-width="1.2"/>
  <rect width="880" height="210" rx="14" fill="url(#grid)"/>
  <rect x="0" y="0" width="880" height="3.5" rx="2" fill="url(#accentLine)"/>

  <!-- Status Pill -->
  <rect x="34" y="26" width="218" height="26" rx="13" fill="#0F172A" stroke="#1E293B" stroke-width="1"/>
  <circle cx="50" cy="39" r="4.5" fill="${THEME.emerald}" class="pulse"/>
  <text x="64" y="43" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="11" font-weight="600" letter-spacing="0.8">${esc(profile.status)}</text>

  <!-- Main Title -->
  <text x="34" y="106" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="44" font-weight="800" letter-spacing="-0.8">${esc(profile.name.toUpperCase())}</text>
  <rect x="346" y="72" width="14" height="36" rx="2" fill="${THEME.cyan}" class="blink"/>

  <!-- Role Subtitle -->
  <text x="36" y="138" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="15" font-weight="600">&gt; ${esc(profile.role)}</text>

  <!-- Location & Handle -->
  <text x="36" y="172" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="12.5">${esc(profile.location)}  ·  github.com/${esc(profile.username)}  ·  Click to connect on LinkedIn ↗</text>

  <!-- Right Decorative Terminal Graphic (outer group holds position, inner group animates) -->
  <g transform="translate(650, 34)">
    <g class="floatSlow">
      <rect width="194" height="142" rx="10" fill="#0D1422" stroke="#1E293B" stroke-width="1.2"/>
      <circle cx="18" cy="16" r="4" fill="#EF4444"/>
      <circle cx="32" cy="16" r="4" fill="#F59E0B"/>
      <circle cx="46" cy="16" r="4" fill="#10B981"/>
      <line x1="0" y1="28" x2="194" y2="28" stroke="#1E293B" stroke-width="1"/>
      <text x="14" y="49" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">$ whoami</text>
      <text x="14" y="69" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="11">vivek0raon</text>
      <text x="14" y="91" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">$ stack --top</text>
      <text x="14" y="111" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="11">Next.js · Node · AI</text>
      <text x="14" y="131" fill="${THEME.amber}" font-family="${THEME.fontMono}" font-size="11">status: building</text>
    </g>
  </g>
</svg>`;
}

// 2. Divider (880 x 16)
function buildDivider() {
  return `
<svg width="880" height="16" viewBox="0 0 880 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="divGrad" x1="0" y1="0" x2="880" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0B0F17" stop-opacity="0"/>
      <stop offset="25%" stop-color="#22D3EE" stop-opacity="0.6"/>
      <stop offset="50%" stop-color="#34D399" stop-opacity="0.8"/>
      <stop offset="75%" stop-color="#A78BFA" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#0B0F17" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="0" y="7" width="880" height="2" rx="1" fill="url(#divGrad)"/>
  <circle cx="440" cy="8" r="3" fill="${THEME.cyan}">
    <animate attributeName="cx" values="120;760;120" dur="6s" repeatCount="indefinite"/>
  </circle>
</svg>`;
}

// 3. Section Header (880 x 42)
function buildSectionHeader(label, cmd, accent) {
  return `
<svg width="880" height="42" viewBox="0 0 880 42" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="10" width="4" height="22" rx="2" fill="${accent}"/>
  <text x="16" y="27" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="17" font-weight="700" letter-spacing="0.4">${esc(label)}</text>
  <text x="876" y="26" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="12">~/vivek0raon/${esc(cmd)}</text>
</svg>`;
}

// 4. About Card (880 x 175)
function buildAbout() {
  const { about } = profile;
  const termLines = about.terminal
    .map((item, idx) => {
      const y = 58 + idx * 24;
      return `<text x="506" y="${y}" font-family="${THEME.fontMono}" font-size="12"><tspan fill="${THEME.cyan}">"${esc(item.key)}"</tspan><tspan fill="${THEME.muted}">: </tspan><tspan fill="${THEME.emerald}">${esc(item.value)}</tspan></text>`;
    })
    .join("\n  ");

  return `
<svg width="880" height="175" viewBox="0 0 880 175" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="462" height="173" rx="12" fill="${THEME.card}" stroke="${THEME.border}" stroke-width="1.2"/>
  <text x="24" y="34" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="11.5" font-weight="700">EDUCATION</text>
  <text x="24" y="55" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="13.5" font-weight="600">${esc(about.education)}</text>

  <text x="24" y="98" fill="${THEME.amber}" font-family="${THEME.fontMono}" font-size="11.5" font-weight="700">CURRENT FOCUS</text>
  <text x="24" y="120" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="13">${esc(about.focus)}</text>

  <rect x="480" y="1" width="399" height="173" rx="12" fill="#0D131F" stroke="${THEME.borderBright}" stroke-width="1.2"/>
  <text x="506" y="30" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11.5">// whoami.json</text>
  ${termLines}
  <text x="506" y="156" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11.5">}</text>
</svg>`;
}

// 5. Tech Arsenal (880 x 205)
function buildArsenal() {
  const rows = profile.arsenal
    .map((group, rowIdx) => {
      const y = 20 + rowIdx * 45;
      let pillX = 165;
      const pills = group.items
        .map((item) => {
          const w = Math.max(62, item.length * 8.2 + 22);
          const svg = `
    <rect x="${pillX}" y="${y}" width="${w}" height="28" rx="6" fill="#0F172A" stroke="${group.color}" stroke-opacity="0.45" stroke-width="1"/>
    <text x="${pillX + w / 2}" y="${y + 18}" text-anchor="middle" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="11.5" font-weight="500">${esc(item)}</text>`;
          pillX += w + 10;
          return svg;
        })
        .join("");
      return `
  <text x="24" y="${y + 18}" fill="${group.color}" font-family="${THEME.fontMono}" font-size="11.5" font-weight="700">${esc(group.category)}</text>
  ${pills}`;
    })
    .join("\n");

  return `
<svg width="880" height="205" viewBox="0 0 880 205" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="878" height="203" rx="12" fill="${THEME.card}" stroke="${THEME.border}" stroke-width="1.2"/>
  ${rows}
</svg>`;
}

// 6. Project Card (430 x 175)
function buildProjectCard(p) {
  let sx = 22;
  const stackPills = p.stack
    .map((tech) => {
      const w = Math.max(52, tech.length * 7.2 + 16);
      const pill = `
  <rect x="${sx}" y="130" width="${w}" height="24" rx="5" fill="#0B0F17" stroke="${THEME.borderBright}" stroke-width="1"/>
  <text x="${sx + w / 2}" y="146" text-anchor="middle" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="10.5">${esc(tech)}</text>`;
      sx += w + 8;
      return pill;
    })
    .join("");

  return `
<svg width="430" height="175" viewBox="0 0 430 175" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="428" height="173" rx="12" fill="${THEME.card}" stroke="${THEME.borderBright}" stroke-width="1.2"/>
  <rect x="1" y="1" width="428" height="3" rx="1.5" fill="${p.accent}"/>

  <text x="22" y="30" fill="${p.accent}" font-family="${THEME.fontMono}" font-size="10.5" font-weight="700">${esc(p.id)} · ${esc(p.tag)}</text>
  <text x="408" y="30" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">↗</text>

  <text x="22" y="58" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="17" font-weight="700">${esc(p.title)}</text>
  <text x="22" y="84" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="12.5">${esc(p.line1)}</text>
  <text x="22" y="103" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="12.5">${esc(p.line2)}</text>

  ${stackPills}
</svg>`;
}

// 7. Highlights Strip (880 x 135)
function buildHighlights() {
  const singleCard = profile.highlights.length === 1;
  const cards = profile.highlights
    .map((h, i) => {
      const cardWidth = singleCard ? 430 : 212;
      const x = singleCard ? (880 - cardWidth) / 2 : i * 222;
      return `
  <rect x="${x}" y="1" width="${cardWidth}" height="133" rx="12" fill="${THEME.card}" stroke="${THEME.borderBright}" stroke-width="1.2"/>
  <text x="${x + 20}" y="46" fill="${h.color}" font-family="${THEME.fontSans}" font-size="28" font-weight="800">${esc(h.metric)}</text>
  <text x="${x + 20}" y="76" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="13.5" font-weight="700">${esc(h.label)}</text>
  <text x="${x + 20}" y="100" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="10">${esc(h.sub)}</text>`;
    })
    .join("\n");

  return `
<svg width="880" height="135" viewBox="0 0 880 135" fill="none" xmlns="http://www.w3.org/2000/svg">
  ${cards}
</svg>`;
}

// 8. Contact Pill (280 x 64)
function buildContactPill(label, sub, accent) {
  return `
<svg width="280" height="64" viewBox="0 0 280 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="278" height="62" rx="10" fill="${THEME.card}" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2"/>
  <circle cx="24" cy="32" r="5" fill="${accent}"/>
  <text x="42" y="28" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="14" font-weight="700">${esc(label)}</text>
  <text x="42" y="46" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">${esc(sub)}</text>
  <text x="258" y="37" text-anchor="end" fill="${accent}" font-family="${THEME.fontMono}" font-size="14">↗</text>
</svg>`;
}

// 9. Footer (880 x 64)
function buildFooter() {
  return `
<svg width="880" height="64" viewBox="0 0 880 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="878" height="62" rx="10" fill="#0D131F" stroke="${THEME.border}" stroke-width="1"/>
  <text x="440" y="29" text-anchor="middle" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11.5">generated by node.js svg pipeline · zero gifs · auto-synced via github actions</text>
  <text x="440" y="47" text-anchor="middle" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="11">@${esc(profile.username)} · ${esc(profile.location)}</text>
</svg>`;
}

// Generate all assets
writeSvg("hero.svg", buildHero());
writeSvg("divider.svg", buildDivider());
writeSvg("sec-about.svg", buildSectionHeader("ABOUT ME", "about", THEME.cyan));
writeSvg("about.svg", buildAbout());
writeSvg(
  "sec-arsenal.svg",
  buildSectionHeader("TECH ARSENAL", "stack", THEME.emerald),
);
writeSvg("arsenal.svg", buildArsenal());
writeSvg(
  "sec-projects.svg",
  buildSectionHeader("FEATURED MISSIONS", "projects", THEME.amber),
);
profile.projects.forEach((p) =>
  writeSvg(`project-${p.id}.svg`, buildProjectCard(p)),
);
writeSvg(
  "sec-highlights.svg",
  buildSectionHeader("HIGHLIGHTS", "milestones", THEME.violet),
);
writeSvg("highlights.svg", buildHighlights());
writeSvg("sec-connect.svg", buildSectionHeader("CONNECT", "links", THEME.cyan));
writeSvg(
  "contact-github.svg",
  buildContactPill("GitHub", "@vivek0raon", THEME.cyan),
);
writeSvg(
  "contact-linkedin.svg",
  buildContactPill("LinkedIn", "in/vivekoraon", THEME.emerald),
);
writeSvg(
  "contact-email.svg",
  buildContactPill("Email", "vivekoraon4321@gmail.com", THEME.amber),
);
writeSvg("footer.svg", buildFooter());

console.log(`Regenerated ${fs.readdirSync(OUT_DIR).length} SVG files.`);
