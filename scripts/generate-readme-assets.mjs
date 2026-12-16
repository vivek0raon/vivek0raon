import fs from "node:fs";
import path from "node:path";
import { profile } from "../data/profile.mjs";

const OUT_DIR = path.resolve("readme");
fs.mkdirSync(OUT_DIR, { recursive: true });

const THEME = {
  bg: "#080D18",
  card: "#101A2B",
  cardAlt: "#16233A",
  border: "#283952",
  borderBright: "#465B74",
  text: "#F3F6FC",
  muted: "#9CAEC5",
  cyan: "#78C9EA",
  emerald: "#F2C94C",
  amber: "#FFE18A",
  red: "#D74745",
  violet: "#91A8FF",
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

// 1. Hero Banner (880 x 380)
function buildHero() {
  return `
<svg width="880" height="380" viewBox="0 0 880 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(profile.name)} in a rainy night-watch city">
  <title>${esc(profile.name)} | Night watch</title>
  <desc>A rainy comic-book city at night with a sweeping searchlight, profile details, and an elevated train.</desc>
  <defs>
    <linearGradient id="heroBg" x1="0" y1="0" x2="0.35" y2="1">
      <stop stop-color="#11182B"/>
      <stop offset="0.58" stop-color="${THEME.bg}"/>
      <stop offset="1" stop-color="#03050A"/>
    </linearGradient>
    <linearGradient id="signalBeam" x1="0" y1="0" x2="0.45" y2="1">
      <stop offset="0" stop-color="${THEME.amber}" stop-opacity="0.38"/>
      <stop offset="1" stop-color="${THEME.amber}" stop-opacity="0.1"/>
    </linearGradient>
    <radialGradient id="signalGlow" cx="0.5" cy="0.5" r="0.5">
      <stop stop-color="${THEME.amber}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${THEME.amber}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.8" fill="#FFFFFF" opacity="0.07"/>
      <circle cx="6" cy="6" r="0.8" fill="#FFFFFF" opacity="0.045"/>
    </pattern>
    <pattern id="cityWindows" width="24" height="28" patternUnits="userSpaceOnUse">
      <rect x="5" y="6" width="4" height="7" fill="${THEME.amber}" opacity="0.7"/>
      <rect x="15" y="6" width="4" height="7" fill="${THEME.cyan}" opacity="0.45"/>
      <rect x="5" y="19" width="4" height="6" fill="${THEME.cyan}" opacity="0.35"/>
      <rect x="15" y="19" width="4" height="6" fill="${THEME.amber}" opacity="0.55"/>
    </pattern>
    <pattern id="rainPattern" width="128" height="156" patternUnits="userSpaceOnUse">
      <path d="M22 8 L15 28 M96 66 L88 88 M52 125 L45 145" stroke="#D8E5F8" stroke-width="0.9" stroke-linecap="round" opacity="0.32"/>
      <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 156" dur="2.1s" repeatCount="indefinite"/>
    </pattern>
    <clipPath id="heroRainClip">
      <rect x="0" y="0" width="880" height="34"/>
      <rect x="535" y="34" width="345" height="264"/>
      <rect x="0" y="300" width="880" height="80"/>
    </clipPath>
  </defs>

  <rect width="880" height="380" rx="16" fill="url(#heroBg)"/>
  <rect width="880" height="380" rx="16" fill="url(#halftone)" opacity="0.6"/>
  <path d="M0 0 H880 V380 H0 Z" fill="none" stroke="${THEME.borderBright}" stroke-width="2"/>
  <path d="M0 9 H880" stroke="${THEME.red}" stroke-width="4"/>

  <g opacity="0.94" transform="translate(0 60)">
    <rect x="-10" y="229" width="72" height="91" fill="#050812"/>
    <rect x="70" y="208" width="51" height="112" fill="#070A13"/>
    <rect x="130" y="237" width="62" height="83" fill="#050812"/>
    <rect x="202" y="191" width="69" height="129" fill="#070A13"/>
    <path d="M236 191 V171 M230 191 H242" stroke="${THEME.borderBright}" stroke-width="2"/>
    <rect x="282" y="222" width="49" height="98" fill="#050812"/>
    <rect x="342" y="202" width="72" height="118" fill="#070A13"/>
    <rect x="426" y="235" width="54" height="85" fill="#050812"/>
    <rect x="493" y="211" width="70" height="109" fill="#070A13"/>
    <rect x="576" y="231" width="56" height="89" fill="#050812"/>
    <rect x="646" y="198" width="70" height="122" fill="#070A13"/>
    <rect x="730" y="174" width="60" height="146" fill="#050812"/>
    <path d="M760 174 V153 M754 174 H766" stroke="${THEME.borderBright}" stroke-width="2"/>
    <rect x="804" y="215" width="86" height="105" fill="#070A13"/>
    <path d="M-10 229 H62 V320 H-10 Z M70 208 H121 V320 H70 Z M130 237 H192 V320 H130 Z M202 191 H271 V320 H202 Z M282 222 H331 V320 H282 Z M342 202 H414 V320 H342 Z M426 235 H480 V320 H426 Z M493 211 H563 V320 H493 Z M576 231 H632 V320 H576 Z M646 198 H716 V320 H646 Z M730 174 H790 V320 H730 Z M804 215 H890 V320 H804 Z" fill="url(#cityWindows)" opacity="0.7"/>
  </g>

  <rect width="880" height="380" fill="url(#rainPattern)" opacity="0.58" clip-path="url(#heroRainClip)"/>
  <g>
    <animateTransform attributeName="transform" type="rotate" values="0 753 59;-2 753 59;0 753 59;2 753 59;0 753 59" dur="5s" repeatCount="indefinite"/>
    <path d="M727 55 L779 55 L430 272 L-75 272 Z" fill="url(#signalBeam)" opacity="0.86">
      <animate attributeName="opacity" values="0.58;1;0.72;1;0.58" dur="2.8s" repeatCount="indefinite"/>
    </path>
    <path d="M748 55 L257 154 M760 55 L394 205" stroke="${THEME.amber}" stroke-width="2" opacity="0.58">
      <animate attributeName="stroke-opacity" values="0.25;0.72;0.4;0.72;0.25" dur="2.8s" repeatCount="indefinite"/>
    </path>
  </g>
  <circle cx="753" cy="59" r="48" fill="url(#signalGlow)" opacity="0.72">
    <animate attributeName="r" values="34;54;40;54;34" dur="2.8s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.35;0.85;0.46;0.85;0.35" dur="2.8s" repeatCount="indefinite"/>
  </circle>
  <path d="M739 57 L777 57 L770 71 H746 Z" fill="${THEME.cardAlt}" stroke="${THEME.amber}" stroke-width="2"/>
  <path d="M748 72 L742 82 M767 72 L773 82" stroke="${THEME.muted}" stroke-width="2"/>
  <path d="M747 57 L755 50 L769 57" fill="none" stroke="${THEME.amber}" stroke-width="1"/>
  <circle cx="758" cy="63" r="6" fill="#FFF6C5">
    <animate attributeName="r" values="4;7;5;7;4" dur="2.8s" repeatCount="indefinite"/>
  </circle>
  <text x="837" y="47" text-anchor="end" fill="${THEME.amber}" font-family="${THEME.fontMono}" font-size="10" font-weight="700" letter-spacing="1">SIGNAL ACTIVE</text>

  <text x="48" y="53" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="11" font-weight="700" letter-spacing="1.4">NIGHT WATCH  /  ${esc(profile.location.toUpperCase())}</text>
  <path d="M48 72 H236" stroke="${THEME.red}" stroke-width="3"/>
  <text x="45" y="135" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="54" font-weight="700">${esc(profile.name)}</text>
  <text x="49" y="173" fill="${THEME.text}" font-family="${THEME.fontSans}" font-size="16" font-weight="700">${esc(profile.role)}</text>

  <path d="M42 195 H520 V256 H42 Z" fill="${THEME.card}" fill-opacity="0.96" stroke="${THEME.emerald}" stroke-width="1.5"/>
  <path d="M42 195 H72 L57 205 H42 Z" fill="${THEME.red}"/>
  <text x="57" y="217" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="10" font-weight="700" letter-spacing="0.8">NIGHT WATCH SYSTEMS  /  CURRENT FOCUS</text>
  <text x="57" y="239" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="12">${esc(profile.about.focus)}</text>
  <rect x="381" y="225" width="2" height="14" fill="${THEME.amber}">
    <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/>
  </rect>
  <text x="49" y="286" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="10" font-weight="700">RNC  /  BIT MESRA '27</text>
  <text x="833" y="286" text-anchor="end" fill="${THEME.amber}" font-family="${THEME.fontMono}" font-size="10" font-weight="700">NIGHT LINE  /  01</text>

  <path d="M0 357 H880 M0 365 H880" stroke="${THEME.borderBright}" stroke-width="2"/>
  <path d="M0 361 H880" stroke="${THEME.muted}" stroke-width="1" stroke-dasharray="14 18" opacity="0.55"/>
  <g transform="translate(300 0)">
    <g>
      <animateTransform attributeName="transform" type="translate" additive="sum" from="-300 0" to="320 0" dur="21s" repeatCount="indefinite"/>
      <path d="M0 333 L15 316 H240 L262 333 V352 H0 Z" fill="${THEME.cardAlt}" stroke="${THEME.amber}" stroke-width="2"/>
      <path d="M15 316 H240 L262 333 H0 Z" fill="#26324B" stroke="${THEME.amber}" stroke-width="1"/>
      <rect x="21" y="333" width="39" height="12" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}" stroke-width="1"/>
      <rect x="68" y="333" width="39" height="12" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}" stroke-width="1"/>
      <rect x="115" y="333" width="39" height="12" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}" stroke-width="1"/>
      <rect x="162" y="333" width="39" height="12" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}" stroke-width="1"/>
      <rect x="209" y="333" width="34" height="12" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}" stroke-width="1"/>
      <path d="M6 350 H255" stroke="${THEME.red}" stroke-width="3"/>
      <circle cx="37" cy="355" r="5" fill="${THEME.bg}" stroke="${THEME.muted}" stroke-width="2"/>
      <circle cx="223" cy="355" r="5" fill="${THEME.bg}" stroke="${THEME.muted}" stroke-width="2"/>
      <circle cx="254" cy="336" r="3" fill="${THEME.amber}"/>
    </g>
  </g>
</svg>`;
}

function buildRooftopSentinel() {
  return `
<svg width="240" height="205" viewBox="0 0 240 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Original masked night sentinel watching the city">
  <title>Masked rooftop sentinel</title>
  <defs>
    <linearGradient id="sentinelBg" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#151D33"/>
      <stop offset="1" stop-color="#05070D"/>
    </linearGradient>
    <radialGradient id="moonGlow">
      <stop stop-color="${THEME.amber}" stop-opacity="0.38"/>
      <stop offset="1" stop-color="${THEME.amber}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="sentinelDots" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.7" fill="#FFFFFF" opacity="0.06"/>
    </pattern>
  </defs>
  <rect x="1" y="1" width="238" height="203" rx="8" fill="url(#sentinelBg)" stroke="${THEME.borderBright}"/>
  <rect x="1" y="1" width="238" height="203" rx="8" fill="url(#sentinelDots)"/>
  <circle cx="175" cy="75" r="47" fill="url(#moonGlow)"/>
  <circle cx="175" cy="75" r="26" fill="${THEME.amber}" opacity="0.92"/>
  <circle cx="184" cy="68" r="25" fill="#151D33"/>
  <circle cx="32" cy="60" r="1.5" fill="${THEME.text}"/>
  <circle cx="69" cy="42" r="1" fill="${THEME.text}"/>
  <circle cx="212" cy="112" r="1.4" fill="${THEME.text}"/>
  <path d="M0 153 H26 V125 H52 V153 H72 V111 H99 V153 H121 V136 H144 V153 H170 V121 H194 V153 H214 V137 H240 V205 H0 Z" fill="#080B13" stroke="${THEME.border}"/>
  <path d="M0 153 H26 V125 H52 V153 H72 V111 H99 V153 H121 V136 H144 V153 H170 V121 H194 V153 H214 V137 H240" fill="none" stroke="${THEME.borderBright}" stroke-width="1"/>
  <g transform="translate(-48 -70) scale(1.4)">
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="4.6s" repeatCount="indefinite"/>
      <path d="M106 119 C92 125 86 143 78 163 C95 157 108 155 124 163 C139 157 152 160 167 167 C159 146 151 127 137 118 Z" fill="#03050A" stroke="${THEME.violet}" stroke-width="1"/>
      <path d="M117 117 Q118 101 131 100 Q144 101 145 117 L140 130 H122 Z" fill="#080B13" stroke="${THEME.amber}" stroke-width="1"/>
      <path d="M120 111 L129 108 L128 115 L122 117 Z M134 108 L143 111 L141 117 L135 115 Z" fill="${THEME.amber}"/>
      <path d="M129 115 L132 120 L135 115" fill="none" stroke="${THEME.borderBright}" stroke-width="1"/>
      <path d="M122 130 Q131 125 140 131 L147 151 H114 Z" fill="#0A0E18" stroke="${THEME.borderBright}" stroke-width="1"/>
      <path d="M120 146 L111 160 M140 146 L150 159 M119 133 L105 143 M141 133 L153 142" stroke="#080B13" stroke-width="5" stroke-linecap="round"/>
    </g>
  </g>
  <path d="M15 169 H225" stroke="${THEME.amber}" stroke-width="2"/>
  <text x="16" y="188" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="9" font-weight="700" letter-spacing="0.7">ROOFTOP WATCH  /  23:17</text>
</svg>`;
}

function buildSkyline() {
  return `
<svg width="880" height="190" viewBox="0 0 880 190" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rainy night skyline and elevated train crossing Ranchi">
  <title>Ranchi after dark</title>
  <defs>
    <linearGradient id="skylineBg" x1="0" y1="0" x2="0.2" y2="1">
      <stop stop-color="#11182B"/>
      <stop offset="1" stop-color="#03050A"/>
    </linearGradient>
    <pattern id="skylineDots" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.8" fill="#FFFFFF" opacity="0.055"/>
    </pattern>
    <pattern id="skylineWindows" width="24" height="27" patternUnits="userSpaceOnUse">
      <rect x="5" y="5" width="4" height="7" fill="${THEME.amber}" opacity="0.62"/>
      <rect x="15" y="5" width="4" height="7" fill="${THEME.cyan}" opacity="0.38"/>
      <rect x="5" y="18" width="4" height="6" fill="${THEME.cyan}" opacity="0.34"/>
      <rect x="15" y="18" width="4" height="6" fill="${THEME.amber}" opacity="0.52"/>
    </pattern>
    <pattern id="skylineRain" width="58" height="74" patternUnits="userSpaceOnUse">
      <path d="M11 -7 L2 17 M44 20 L35 44 M26 49 L17 73" stroke="#D8E5F8" stroke-width="1" stroke-linecap="round" opacity="0.48"/>
      <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 74" dur="1.1s" repeatCount="indefinite"/>
    </pattern>
  </defs>
  <rect width="880" height="190" rx="8" fill="url(#skylineBg)" stroke="${THEME.borderBright}"/>
  <rect width="880" height="190" rx="8" fill="url(#skylineDots)"/>
  <text x="28" y="34" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="11" font-weight="700" letter-spacing="1.2">RANCHI  /  AFTER DARK</text>
  <text x="852" y="34" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="10">RANCHI SECTOR  ·  23:17</text>

  <path d="M0 154 H18 V102 H51 V154 H69 V127 H105 V154 H126 V83 H166 V154 H183 V113 H214 V154 H235 V133 H268 V154 H288 V96 H327 V154 H346 V118 H379 V154 H397 V79 H441 V154 H461 V123 H493 V154 H514 V105 H551 V154 H570 V132 H602 V154 H624 V88 H661 V154 H681 V117 H712 V154 H732 V99 H777 V154 H798 V126 H833 V154 H854 V108 H880 V190 H0 Z" fill="#070A13" stroke="${THEME.border}"/>
  <path d="M0 154 H18 V102 H51 V154 H69 V127 H105 V154 H126 V83 H166 V154 H183 V113 H214 V154 H235 V133 H268 V154 H288 V96 H327 V154 H346 V118 H379 V154 H397 V79 H441 V154 H461 V123 H493 V154 H514 V105 H551 V154 H570 V132 H602 V154 H624 V88 H661 V154 H681 V117 H712 V154 H732 V99 H777 V154 H798 V126 H833 V154 H854 V108 H880 V190 H0 Z" fill="url(#skylineWindows)" opacity="0.82"/>
  <rect width="880" height="190" fill="url(#skylineRain)" opacity="0.55"/>
  <path d="M0 142 H880" stroke="${THEME.borderBright}" stroke-width="2"/>
  <path d="M0 146 H880" stroke="${THEME.muted}" stroke-width="1" stroke-dasharray="14 18" opacity="0.55"/>

  <g transform="translate(300 0)">
    <g>
      <animateTransform attributeName="transform" type="translate" additive="sum" from="-300 0" to="320 0" dur="22s" repeatCount="indefinite"/>
      <path d="M0 120 L16 103 H238 L260 120 V139 H0 Z" fill="${THEME.cardAlt}" stroke="${THEME.amber}" stroke-width="2"/>
      <path d="M16 103 H238 L260 120 H0 Z" fill="#26324B" stroke="${THEME.amber}" stroke-width="1"/>
      <rect x="22" y="120" width="38" height="11" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}"/>
      <rect x="68" y="120" width="38" height="11" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}"/>
      <rect x="114" y="120" width="38" height="11" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}"/>
      <rect x="160" y="120" width="38" height="11" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}"/>
      <rect x="206" y="120" width="34" height="11" rx="2" fill="${THEME.bg}" stroke="${THEME.cyan}"/>
      <path d="M6 138 H254" stroke="${THEME.red}" stroke-width="3"/>
      <circle cx="38" cy="143" r="4" fill="${THEME.bg}" stroke="${THEME.muted}" stroke-width="2"/>
      <circle cx="222" cy="143" r="4" fill="${THEME.bg}" stroke="${THEME.muted}" stroke-width="2"/>
      <circle cx="252" cy="123" r="3" fill="${THEME.amber}"/>
    </g>
  </g>
  <path d="M0 164 H880" stroke="${THEME.borderBright}" stroke-width="2"/>
  <text x="28" y="179" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">KEEP THE CITY MOVING  /  ${esc(profile.username.toUpperCase())}</text>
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
  <path d="M865 2 L871 8 L865 14 M875 2 L881 8 L875 14" stroke="${THEME.violet}" stroke-width="1.5"/>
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
  <path d="M0 5 H880 M0 37 H880" stroke="${THEME.border}" stroke-width="1"/>
  <path d="M0 7 H31 L19 35 H0 Z" fill="${THEME.red}"/>
  <text x="7" y="25" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="10" font-weight="700">${sectionNumber}</text>
  <text x="43" y="29" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="21" font-weight="700">${esc(label)}</text>
  <path d="M276 25 H720" stroke="${THEME.borderBright}" stroke-width="1"/>
  <path d="M276 25 H720" stroke="${accent}" stroke-width="2" stroke-dasharray="26 190" opacity="0.9">
    <animate attributeName="stroke-dashoffset" values="0;-216" dur="4.4s" repeatCount="indefinite"/>
  </path>
  <circle cx="276" cy="25" r="3" fill="${accent}"/>
  <path d="M738 7 H876 V32 H738 L746 19 Z" fill="${THEME.cardAlt}" stroke="${THEME.borderBright}"/>
  <text x="864" y="23" text-anchor="end" fill="${accent}" font-family="${THEME.fontMono}" font-size="9" font-weight="700">CASE FILE / ${esc(cmd.toUpperCase())}</text>
</svg>`;
}

// 4. Operator Dual-Monitor Setup (880 x 280)
function buildAbout() {
  const { about } = profile;
  const [roleLine1, roleLine2 = ""] = profile.role.split(" · ");
  const [degree, institute] = about.education.split(" · ");
  const termLines = about.terminal
    .map((item, idx) => {
      const y = 137 + idx * 16;
      return `<text x="280" y="${y}" font-family="${THEME.fontMono}" font-size="11.5"><tspan fill="${THEME.emerald}" font-weight="700">"${esc(item.key)}"</tspan><tspan fill="${THEME.muted}">: </tspan><tspan fill="${THEME.text}">${esc(item.value.replace(/\"/g, ""))}</tspan></text>`;
    })
    .join("\n  ");

  return `
<svg width="880" height="280" viewBox="0 0 880 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portrait and widescreen monitors showing Vivek Oraon's operator profile">
  <title>Night-watch dual-monitor workstation</title>
  <path d="M12 269 H868" stroke="${THEME.borderBright}" stroke-width="3"/>
  <path d="M12 273 H868" stroke="${THEME.amber}" stroke-width="1"/>

  <rect x="24" y="10" width="194" height="228" rx="8" fill="#05070D" stroke="${THEME.borderBright}" stroke-width="2"/>
  <rect x="32" y="18" width="178" height="212" rx="4" fill="${THEME.card}" stroke="${THEME.border}"/>
  <rect x="33" y="19" width="176" height="22" rx="4" fill="${THEME.cardAlt}"/>
  <circle cx="45" cy="30" r="3" fill="${THEME.red}"/>
  <text x="54" y="33" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="8.5" font-weight="700">OPERATOR  /  01</text>
  <text x="45" y="63" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="16" font-weight="700">${esc(profile.name)}</text>
  <path d="M45 73 H197" stroke="${THEME.borderBright}"/>
  <text x="45" y="91" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="9.5">${esc(roleLine1)}</text>
  <text x="45" y="106" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="9.5">${esc(roleLine2)}</text>
  <text x="45" y="130" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="8.5" font-weight="700">EDUCATION</text>
  <text x="45" y="145" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="9.5">${esc(degree)}</text>
  <text x="45" y="159" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="8.5">${esc(institute)}</text>
  <text x="45" y="183" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="8.5" font-weight="700">LOCATION</text>
  <text x="45" y="199" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="9.5">${esc(profile.location)}</text>
  <circle cx="196" cy="218" r="3" fill="${THEME.emerald}"/>
  <path d="M100 238 V258 H142 V238" fill="#182235" stroke="${THEME.borderBright}"/>
  <path d="M78 262 H164 L173 269 H69 Z" fill="#182235" stroke="${THEME.borderBright}"/>

  <rect x="242" y="29" width="620" height="183" rx="9" fill="#05070D" stroke="${THEME.borderBright}" stroke-width="2"/>
  <rect x="251" y="38" width="602" height="165" rx="5" fill="${THEME.card}" stroke="${THEME.border}"/>
  <rect x="252" y="39" width="600" height="25" rx="4" fill="${THEME.cardAlt}"/>
  <circle cx="266" cy="51" r="3.5" fill="${THEME.red}"/>
  <circle cx="279" cy="51" r="3.5" fill="${THEME.emerald}"/>
  <circle cx="292" cy="51" r="3.5" fill="${THEME.cyan}"/>
  <text x="307" y="55" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="9.5" font-weight="700">NIGHT WATCH OS  /  MAIN DISPLAY</text>
  <text x="836" y="55" text-anchor="end" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="8.5" font-weight="700">SECURE LINK</text>
  <text x="280" y="83" fill="${THEME.cyan}" font-family="${THEME.fontMono}" font-size="9.5">$ current_focus</text>
  <text x="280" y="100" fill="${THEME.text}" font-family="${THEME.fontMono}" font-size="11">${esc(about.focus)}</text>
  <path d="M280 107 H824" stroke="${THEME.border}" stroke-width="1"/>
  <text x="280" y="116" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="9">$ decrypt profile.json</text>
  ${termLines}
  <circle cx="552" cy="219" r="2.5" fill="${THEME.emerald}"/>
  <path d="M535 212 V258 H569 V212" fill="#182235" stroke="${THEME.borderBright}"/>
  <path d="M499 262 H605 L614 269 H490 Z" fill="#182235" stroke="${THEME.borderBright}"/>
  <path d="M12 269 H868" stroke="${THEME.amber}" stroke-width="1.5"/>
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
  <text x="24" y="${y + 18}" fill="${group.color}" font-family="${THEME.fontMono}" font-size="11" font-weight="700">${esc(group.category)}</text>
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

  <text x="22" y="28" fill="${p.accent}" font-family="${THEME.fontMono}" font-size="10.5" font-weight="700">CASE FILE ${esc(p.id)}  /  ${esc(p.tag)}</text>

  <text x="22" y="58" fill="${THEME.text}" font-family="${THEME.fontDisplay}" font-size="19" font-weight="700">${esc(p.title)}</text>
  <text x="22" y="84" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="12">${esc(p.line1)}</text>
  <text x="22" y="102" fill="${THEME.muted}" font-family="${THEME.fontSans}" font-size="12">${esc(p.line2)}</text>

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
  <text x="185" y="75" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="12">${esc(h.sub)}</text>
  <text x="846" y="53" text-anchor="end" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="10" font-weight="700">VIEW PROFILE</text>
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
  <text x="30" y="46" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">${esc(sub)}</text>
  <path d="M256 32 H269 M265 28 L269 32 L265 36" fill="none" stroke="${accent}" stroke-width="1.4"/>
</svg>`;
}

// 9. Footer (880 x 64)
function buildFooter() {
  return `
<svg width="880" height="64" viewBox="0 0 880 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 1 H880" stroke="${THEME.border}" stroke-width="1"/>
  <text x="0" y="30" fill="${THEME.emerald}" font-family="${THEME.fontMono}" font-size="11" font-weight="700">PATROL COMPLETE / ${esc(profile.location.toUpperCase())}</text>
  <text x="880" y="30" text-anchor="end" fill="${THEME.muted}" font-family="${THEME.fontMono}" font-size="11">@${esc(profile.username)}  ·  KEEP BUILDING</text>
</svg>`;
}

// Generate all assets
writeSvg("hero.svg", buildHero());
writeSvg("rooftop-sentinel.svg", buildRooftopSentinel());
writeSvg("skyline.svg", buildSkyline());
writeSvg("divider.svg", buildDivider());
writeSvg("sec-about.svg", buildSectionHeader("THE OPERATOR", "about", THEME.cyan));
writeSvg("about.svg", buildAbout());
writeSvg(
  "sec-arsenal.svg",
  buildSectionHeader("FIELD GEAR", "stack", THEME.emerald),
);
writeSvg("arsenal.svg", buildArsenal());
writeSvg(
  "sec-projects.svg",
  buildSectionHeader("ACTIVE CASES", "projects", THEME.amber),
);
profile.projects.forEach((p) =>
  writeSvg(`project-${p.id}.svg`, buildProjectCard(p)),
);
writeSvg(
  "sec-highlights.svg",
  buildSectionHeader("RECORD", "milestones", THEME.violet),
);
writeSvg("highlights.svg", buildHighlights());
writeSvg("sec-connect.svg", buildSectionHeader("OPEN A CHANNEL", "links", THEME.cyan));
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
