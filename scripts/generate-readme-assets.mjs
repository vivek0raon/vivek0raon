import fs from "node:fs";
import path from "node:path";
import { profile } from "../data/profile.mjs";

const OUT_DIR = path.resolve("readme");
fs.mkdirSync(OUT_DIR, { recursive: true });

const THEME = {
  bg: "#101A17",
  card: "#17231F",
  cardAlt: "#202F28",
  border: "#34463B",
  borderBright: "#526A5A",
  text: "#F3F4E8",
  muted: "#B5C0B4",
  cyan: "#69D9C1",
  emerald: "#B7DE7A",
  amber: "#FF9C7A",
  violet: "#A5B6FF",
  fontDisplay: "Georgia, 'Times New Roman', serif",
  fontSans: "'Trebuchet MS', 'Segoe UI', sans-serif",
  fontMono: "'Courier New', Consolas, monospace",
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
<svg width="880" height="230" viewBox="0 0 880 230" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="mapDots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#405349"/>
    </pattern>
  </defs>

  <rect width="880" height="230" rx="4" fill="${THEME.bg}" stroke="${THEME.border}"/>
  <path d="M0 204 C140 178 215 225 348 197 S537 176 653 203 787 224 880 188" fill="none" stroke="#34463B" stroke-width="1"/>
  <path d="M0 214 C136 188 230 236 360 207 S540 188 660 214 793 235 880 200" fill="none" stroke="#34463B" stroke-width="1"/>
  <rect x="0" y="0" width="880" height="230" fill="url(#mapDots)" opacity="0.4"/>
  <path d="M0 0 H880" stroke="${THEME.emerald}" stroke-width="5"/>

  <text x="38" y="39" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="11" font-weight="700" letter-spacing="1.2">FIELD ATLAS  /  ${esc(profile.location.toUpperCase())}</text>
  <text x="36" y="105" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="51" font-weight="700">${esc(profile.name)}</text>
  <path d="M39 119 H112" stroke="${THEME.amber}" stroke-width="3"/>
  <text x="38" y="150" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="15" font-weight="700">${esc(profile.role)}</text>
  <rect x="32" y="162" width="478" height="42" rx="4" fill="${THEME.card}" stroke="${THEME.border}"/>
  <text x="46" y="178" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="8.5" font-weight="700">CURRENT FOCUS / DESCRIPTION</text>
  <text x="46" y="194" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="10">${esc(profile.about.focus)}</text>
  <rect x="285" y="184" width="2" height="12" fill="${THEME.amber}">
    <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/>
  </rect>
  <text x="38" y="211" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="10.5" font-weight="700">RNC / 23°22'N  ·  BIT MESRA / '27</text>

  <path d="M540 18 H862 V210 H540 Z" fill="url(#mapDots)" opacity="0.55"/>
  <path d="M568 157 C602 151 604 111 641 112 S685 164 720 143 759 81 798 92 827 128 847 119" fill="none" stroke="${THEME.emerald}" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M568 157 C602 151 604 111 641 112 S685 164 720 143 759 81 798 92 827 128 847 119" fill="none" stroke="${THEME.bg}" stroke-width="1" stroke-dasharray="2 7"/>
  <path d="M568 157 C602 151 604 111 641 112 S685 164 720 143 759 81 798 92 827 128 847 119" fill="none" stroke="${THEME.emerald}" stroke-width="1" stroke-dasharray="3 18" opacity="0.8">
    <animate attributeName="stroke-dashoffset" values="0;-42" dur="3.2s" repeatCount="indefinite"/>
  </path>
  <circle r="3" fill="${THEME.text}">
    <animateMotion dur="9s" repeatCount="indefinite" path="M568 157 C602 151 604 111 641 112 S685 164 720 143 759 81 798 92 827 128 847 119"/>
  </circle>
  <path d="M641 112 C661 77 701 62 740 69 S797 53 830 36" fill="none" stroke="${THEME.amber}" stroke-width="1.5" stroke-dasharray="4 5"/>
  <circle cx="568" cy="157" r="7" fill="${THEME.amber}" stroke="${THEME.bg}" stroke-width="3"/>
  <circle cx="641" cy="112" r="5" fill="${THEME.cyan}" stroke="${THEME.bg}" stroke-width="2"/>
  <circle cx="720" cy="143" r="5" fill="${THEME.violet}" stroke="${THEME.bg}" stroke-width="2"/>
  <circle cx="798" cy="92" r="5" fill="${THEME.cyan}" stroke="${THEME.bg}" stroke-width="2"/>
  <circle cx="847" cy="119" r="7" fill="${THEME.amber}" stroke="${THEME.bg}" stroke-width="3"/>
  <text x="552" y="181" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="9.5" font-weight="700">ORIGIN</text>
  <text x="617" y="96" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">BUILD</text>
  <text x="700" y="166" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">CONNECT</text>
  <text x="782" y="76" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">EXPLORE</text>
  <text x="819" y="141" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="9.5" font-weight="700">SHIP</text>
  <text x="842" y="31" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">01 / 04</text>
</svg>`;
}

// 2. Divider (880 x 16)
function buildDivider() {
  return `
<svg width="880" height="16" viewBox="0 0 880 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 8 H880" stroke="${THEME.border}" stroke-width="1"/>
  <path d="M0 8 H138" stroke="${THEME.emerald}" stroke-width="2"/>
  <path d="M0 8 H138" stroke="${THEME.text}" stroke-width="1" stroke-dasharray="12 20">
    <animate attributeName="stroke-dashoffset" values="0;-32" dur="1.8s" repeatCount="indefinite"/>
  </path>
  <circle cx="138" cy="8" r="3" fill="${THEME.amber}"/>
  <circle cx="880" cy="8" r="2" fill="${THEME.violet}"/>
</svg>`;
}

// 3. Section Header (880 x 42)
function buildSectionHeader(label, cmd, accent) {
  const sectionNumber =
    {
      about: "01",
      stack: "02",
      projects: "03",
      milestones: "04",
      links: "05",
    }[cmd] || "00";
  return `
<svg width="880" height="42" viewBox="0 0 880 42" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="2" y="27" fill="${accent}" font-family="${THEME.fontMono}" font-size="11" font-weight="700">${sectionNumber}</text>
  <text x="38" y="29" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="20" font-weight="700">${esc(label)}</text>
  <path d="M250 25 H876" stroke="${THEME.border}" stroke-width="1"/>
  <path d="M250 25 H876" stroke="${accent}" stroke-width="1" stroke-dasharray="18 160" opacity="0.75">
    <animate attributeName="stroke-dashoffset" values="0;-178" dur="5s" repeatCount="indefinite"/>
  </path>
  <circle cx="250" cy="25" r="3" fill="${accent}"/>
  <text x="876" y="16" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">FIELD NOTE / ${esc(cmd.toUpperCase())}</text>
</svg>`;
}

// 4. About Card (880 x 175)
function buildAbout() {
  const { about } = profile;
  const termLines = about.terminal
    .map((item, idx) => {
      const y = 62 + idx * 25;
      return `<text x="516" y="${y}" font-family="${THEME.fontMono}" font-size="11"><tspan fill="${THEME.emerald}" font-weight="700">"${esc(item.key)}"</tspan><tspan fill="${THEME.muted}">: </tspan><tspan fill="${THEME.text}">${esc(item.value.replace(/\"/g, ""))}</tspan></text>`;
    })
    .join("\n  ");

  return `
<svg width="880" height="190" viewBox="0 0 880 190" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="878" height="188" rx="5" fill="${THEME.card}" stroke="${THEME.border}"/>
  <rect x="2" y="2" width="876" height="32" rx="4" fill="${THEME.cardAlt}"/>
  <circle cx="20" cy="18" r="4" fill="${THEME.amber}"/>
  <circle cx="35" cy="18" r="4" fill="${THEME.emerald}"/>
  <circle cx="50" cy="18" r="4" fill="${THEME.cyan}"/>
  <text x="68" y="22" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="10">vivek@ranchi: ~/profile/about</text>
  <text x="856" y="22" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">BASH</text>
  <path d="M490 35 V189" stroke="${THEME.border}" stroke-width="1"/>

  <text x="24" y="58" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="11">$ whoami</text>
  <text x="24" y="77" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="11">${esc(profile.role)}</text>
  <text x="24" y="103" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="11">$ education</text>
  <text x="24" y="122" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="11">${esc(about.education)}</text>
  <text x="24" y="148" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="11">$ focus</text>
  <text x="24" y="167" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="11">${esc(about.focus)}</text>
  <rect x="291" y="156" width="7" height="13" fill="${THEME.emerald}">
    <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/>
  </rect>

  <text x="516" y="51" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">$ cat profile.json</text>
  ${termLines}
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
    <rect x="${pillX}" y="${y}" width="${w}" height="28" rx="4" fill="${THEME.bg}" stroke="${THEME.border}" stroke-width="1"/>
    <text x="${pillX + w / 2}" y="${y + 18}" text-anchor="middle" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="11.5" font-weight="500">${esc(item)}</text>`;
          pillX += w + 10;
          return svg;
        })
        .join("");
      return `
  <text x="24" y="${y + 18}" fill="${group.color}" font-family="${THEME.fontMono}" font-size="10" font-weight="700">${esc(group.category)}</text>
  <path d="M24 ${y + 32} H142" stroke="${THEME.border}" stroke-width="1"/>
  ${pills}`;
    })
    .join("\n");

  return `
<svg width="880" height="205" viewBox="0 0 880 205" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="1" width="880" height="203" fill="${THEME.card}"/>
  <path d="M0 1 H880 M0 204 H880" stroke="${THEME.border}" stroke-width="1"/>
  ${rows}
</svg>`;
}

// 6. Project Card (430 x 175)
function buildProjectCard(p) {
  let sx = 22;
  const marks = {
    "01": `<path d="M6 38 L24 10 L46 38 M6 38 H46 M24 10 V38" fill="none" stroke="${p.accent}" stroke-width="1.5"/><circle cx="24" cy="10" r="4" fill="${THEME.card}" stroke="${p.accent}" stroke-width="2"/><circle cx="6" cy="38" r="4" fill="${p.accent}"/><circle cx="46" cy="38" r="4" fill="${p.accent}"/>`,
    "02": `<path d="M4 28 H13 L19 14 L27 40 L34 21 L40 28 H49" fill="none" stroke="${p.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 45 H49" stroke="${THEME.borderBright}" stroke-width="1"/>`,
    "03": `<path d="M5 38 C11 34 12 13 23 14 S35 42 46 27" fill="none" stroke="${p.accent}" stroke-width="2" stroke-linecap="round"/><circle cx="5" cy="38" r="4" fill="${THEME.amber}"/><circle cx="23" cy="14" r="3" fill="${THEME.card}" stroke="${p.accent}" stroke-width="2"/><circle cx="46" cy="27" r="4" fill="${THEME.emerald}"/>`,
    "04": `<path d="M5 10 H42 Q47 10 47 15 V29 Q47 34 42 34 H22 L13 41 V34 H10 Q5 34 5 29 Z" fill="${THEME.card}" stroke="${p.accent}" stroke-width="1.6"/><circle cx="17" cy="22" r="2" fill="${p.accent}"/><circle cx="26" cy="22" r="2" fill="${p.accent}"/><circle cx="35" cy="22" r="2" fill="${p.accent}"/>`,
  };
  const stackPills = p.stack
    .map((tech) => {
      const w = Math.max(52, tech.length * 7.2 + 16);
      const pill = `
  <rect x="${sx}" y="130" width="${w}" height="24" rx="4" fill="${THEME.bg}" stroke="${THEME.border}" stroke-width="1"/>
  <text x="${sx + w / 2}" y="146" text-anchor="middle" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="10.5">${esc(tech)}</text>`;
      sx += w + 8;
      return pill;
    })
    .join("");

  return `
<svg width="430" height="175" viewBox="0 0 430 175" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="428" height="173" rx="4" fill="${THEME.card}" stroke="${THEME.border}" stroke-width="1"/>
  <rect x="1" y="1" width="4" height="173" rx="2" fill="${p.accent}"/>
  <path d="M6 2 H424" stroke="${p.accent}" stroke-width="1.5" stroke-dasharray="42 376">
    <animate attributeName="stroke-dashoffset" values="0;-418" dur="4.8s" repeatCount="indefinite"/>
  </path>

  <text x="22" y="28" fill="${p.accent}" font-family="${THEME.fontMono}" font-size="9.5" font-weight="700">MISSION ${esc(p.id)}  /  ${esc(p.tag)}</text>

  <text x="22" y="58" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="19" font-weight="700">${esc(p.title)}</text>
  <text x="22" y="84" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="11.5">${esc(p.line1)}</text>
  <text x="22" y="102" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="11.5">${esc(p.line2)}</text>

  <g transform="translate(356, 69)">${marks[p.id] || ""}</g>
  ${stackPills}
</svg>`;
}

// 7. Highlights Strip (880 x 135)
function buildHighlights() {
  const cards = profile.highlights
    .map((h) => {
      return `
  <rect x="0" y="1" width="880" height="108" fill="${THEME.card}"/>
  <path d="M0 1 H880 M0 109 H880" stroke="${THEME.border}" stroke-width="1"/>
  <path d="M0 1 H880" stroke="${h.color}" stroke-width="1.5" stroke-dasharray="48 220">
    <animate attributeName="stroke-dashoffset" values="0;-268" dur="6s" repeatCount="indefinite"/>
  </path>
  <path d="M0 1 H12 V109 H0 Z" fill="${h.color}"/>
  <text x="34" y="73" fill="${h.color}" font-family="${THEME.fontDisplay}" font-size="48" font-weight="700">${esc(h.metric)}</text>
  <path d="M154 24 V86" stroke="${THEME.borderBright}" stroke-width="1"/>
  <text x="184" y="50" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="21" font-weight="700">${esc(h.label)}</text>
  <text x="185" y="75" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">${esc(h.sub)}</text>
  <text x="846" y="53" text-anchor="end" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="9" font-weight="700">VIEW PROFILE</text>
  <path d="M834 61 L846 61 M842 57 L846 61 L842 65" fill="none" stroke="${THEME.emerald}" stroke-width="1.2"/>`;
    })
    .join("\n");

  return `
<svg width="880" height="110" viewBox="0 0 880 110" fill="none" xmlns="http://www.w3.org/2000/svg">
  ${cards}
</svg>`;
}

// 8. Contact Pill (280 x 64)
function buildContactPill(label, sub, accent) {
  return `
<svg width="280" height="64" viewBox="0 0 280 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 1 H280 M0 63 H280" stroke="${THEME.border}" stroke-width="1"/>
  <circle cx="15" cy="32" r="4" fill="${accent}"/>
  <text x="30" y="28" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="15" font-weight="700">${esc(label)}</text>
  <text x="30" y="46" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="10">${esc(sub)}</text>
  <path d="M256 32 H269 M265 28 L269 32 L265 36" fill="none" stroke="${accent}" stroke-width="1.4"/>
</svg>`;
}

// 9. Footer (880 x 64)
function buildFooter() {
  return `
<svg width="880" height="64" viewBox="0 0 880 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 1 H880" stroke="${THEME.border}" stroke-width="1"/>
  <text x="0" y="30" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="10" font-weight="700">END OF ROUTE / ${esc(profile.location.toUpperCase())}</text>
  <text x="880" y="30" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="10">@${esc(profile.username)}  ·  KEEP BUILDING</text>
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
