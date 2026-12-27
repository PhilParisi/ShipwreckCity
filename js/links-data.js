/**
 * ============================================================
 *  SHIPWRECK CITY — LINKS & SUPPORTERS DATA
 *  Add all external links here. Used on the main page
 *  (supporter logos) and the Support page (full listings).
 * ============================================================
 *
 *  SUPPORTER FIELDS:
 *  name    — display name
 *  url     — external link (use "#" as placeholder if unknown)
 *  logo    — path relative to site root, or null if no logo
 *  type    — "marina" | "organization" | "individual"
 *  note    — short description shown on the Support page
 */

const SUPPORTERS = [
  {
    name: "Pacific Science Center Foundation",
    url:  "https://www.pacificsciencecenter.org/",
    logo: "img/supporters-logo/pacsci-logo.webp",
    type: "organization",
    note: "Seattle's hub for hands-on science learning, sparking curiosity and critical thinking across the region — Shipwreck City presented at their private \"Igniter Evening: Mysteries from the Deep\" on November 5, 2026, as part of their <em>Mysteries from the Deep: Exploring Underwater Archaeology</em> exhibition."
  },
  {
    name: "Lake Union Virtual Museum",
    url:  "http://www.lakeunionhistory.org/Home.html",
    logo: "img/supporters-logo/luvm.webp",
    type: "organization",
    note: "Online museum dedicated to the history of Lake Union — a foundational inspiration for Shipwreck City's mission to document the lake's sunken heritage.",
    LOS:  "I am excited to see that Phil Parisi and Shipwreck City are continuing the work of exploring the shipwrecks of Lake Union. They are bringing passion and curiosity, together with expertise in un-manned submersibles, to document these shipwrecks and the lake bottom more thoroughly and vividly than has ever been done before. I look forward to new discoveries and new videos from Shipwreck City.",
    LOSAttrib: "Vaun Raymond, Creator of Lake Union Virtual Museum"
  },
  {
    name: "United Indians of All Tribes Foundation",
    url:  "https://unitedindians.org",
    logo: "img/supporters-logo/uiatf.webp",
    type: "organization",
    note: "Stewards of the Northwest Native Canoe Center in South Lake Union — formally endorsed Shipwreck City's work mapping the environmental and cultural history of the lake.",
    LOS:  "As the stewards of the Northwest Native Canoe Center in South Lake Union, the United Indians of All Tribes Foundation is committed to working with all willing community stakeholders to gain an evolving understanding of current environmental conditions around the lake. We fully support Shipwreck City for mapping the lake like nobody else has.",
    LOSAttrib: "Michael Tulee, CEO of UIATF"
  },
  {
    name: "DCS Films",
    url:  "http://www.dcsfilms.com/Site_4/DCS_Website.html",
    logo: "img/supporters-logo/dcslogo.webp",
    type: "organization",
    note: "Advanced technical divers (Dan, Carl, and Scott) dedicated to underwater cinematography who shared their Seattle dive logs and shipwreck footage.",
    LOS: "This project will continue on the work of many local individuals to educate the future by diving into the past.",
    LOSAttrib: "Dan Warter, President of DCS Films"
  },
  {
    name: "Museum of History & Industry (MOHAI)",
    url:  "https://mohai.org",
    logo: "img/supporters-logo/MOHAI-logo.webp",
    type: "organization",
    note: "Museum of History & Industry — letter of support acknowledging the archive's alignment with Seattle's broader maritime heritage mission.",
    LOS: "The Museum of History & Industry (MOHAI) supports the Shipwreck City Mapping Project for its contribution to documenting and preserving the layered history of Lake Union. The information gathered may serve as a valuable resource for future exhibitions, programming, and public interpretation. As a Lake Union Park institution, MOHAI is committed to the stewardship of this historical shared waterway and values projects that engage the community while expanding the historical record.",
    LOSAttrib: "Libbie Barnes, Associate Curator of Exhibits and Engagement at MOHAI"
  },
  {
    name: "Coastal Sensing and Survey",
    url:  "https://www.coastalsensing.com/",
    logo: "img/supporters-logo/css.webp",
    type: "organization",
    note: "Seattle-based survey company who established and made public the first comprehensive side scan sonar map of 98 targets in Lake Union."
  },
  {
    name: "Blue Robotics",
    url:  "https://bluerobotics.com/",
    logo: "img/supporters-logo/br-logo.webp",
    type: "organization",
    note: "Creators of BlueROV2 and BlueBoat — enabling marine robotic exploration through essential equipment donations and financial support."
  },
  {
    name: "Cerulean Sonar",
    url:  "https://ceruleansonar.com/",
    logo: "img/supporters-logo/cs-logo.webp",
    type: "organization",
    note: "Sonar Solution Experts — donated side scan and multibeam equipment to 'see' through murky waters, in addition to financial support."
  },
  {
    name: "Puget Soundkeeper Alliance",
    url:  "https://pugetsoundkeeper.org",
    logo: "img/supporters-logo/psk_logo.webp",
    type: "organization",
    note: "Letter of support recognizing the project's contribution to the documentation of Lake Union's environmental and historical record.",
    LOS: "Puget Soundkeeper Alliance supports Shipwreck City because documenting shipwrecks and other large objects submerged in Puget Sound both preserves maritime heritage and strengthens our understanding of underwater debris and its environmental impacts. Our collaboration with Phil Parisi in the past—identifying debris in South Lake Union and documenting sunken vessels in the Ship Canal—shows how exploration and storytelling can directly support more effective stewardship of Puget Sound.",
    LOSAttrib: "Anna Bachman, Clean Water Program Director at Puget Soundkeeper Alliance"
  },
    {
    name: "Chesapeake Technology: SonarWiz",
    url:  "https://chesapeaketech.com/",
    logo: "img/supporters-logo/sonarwiz.webp",
    type: "organization",
    note: "Sonar Data Processing - provided a free software license to process side scan sonar data to industry standards."
  },
  {
    name: "Floating Homes Association",
    url:  "https://www.seattlefloatinghomes.org/",
    logo: "img/supporters-logo/floatinghomesassoc.webp",
    type: "organization",
    note: "Residents of Lake Union who have propelled Shipwreck City with key collaborations, novel introductions, and opening doors across Seattle's community.",
    LOS: "On behalf of the Floating Homes Association, I am writing to express our enthusiastic support for Shipwreck City and its mission to document the submerged maritime history of Lake Union, the Ship Canal, and the broader Puget Sound region. As an organization whose members live directly on these waters, understanding and preserving the history beneath us is central to who we are.",
    LOSAttrib: "Stafford Green, President of Seattle's Floating Homes Association"
  },
  {
    name: "Cascadia Art Museum",
    url:  "https://www.cascadiaartmuseum.org/",
    logo: "img/supporters-logo/CascadiaLogo.webp",
    type: "organization",
    note: "Museum dedicated to the art and cultural heritage of the Pacific Northwest. The connection began with Shipwreck City's sold-out \"Beneath the Surface\" talk in their lecture series on September 9, 2026, inspired by <em>Admiral Line Derelict, Lake Union Seattle</em>, a watercolor by Edmond James Fitzgerald featured in their <em>Between Water and Sky</em> exhibition. The painting sparked a conversation about Seattle's maritime history and the stories still waiting to be discovered, and the museum has recognized how Shipwreck City's work complements its commitment to making the art, history, and cultural heritage of the Pacific Northwest more accessible and meaningful to the community.",
    LOS: "Cascadia Art Museum is pleased to support Shipwreck City and its work to uncover and share the maritime history of the Pacific Northwest. As a museum dedicated to the art and cultural heritage of our region, we value Shipwreck City’s efforts to bring hidden stories to light and deepen our understanding of the people, places, and events that have shaped our communities...",
    LOSAttrib: "Julie Olson Anna, Museum Educator at Cascadia Art Museum"
  },
  {
    name: "Lectures on Tap",
    url:  "https://lecturesontap.com/",
    logo: "img/supporters-logo/lecturesontap.webp",
    type: "organization",
    note: "National event series that brings experts into local bars for laid-back talks over a drink — hosting Shipwreck City's sold-out \"Beneath Lake Union: Seattle's Hidden Shipwrecks\" talk on November 10, 2026."
  },
  {
    name: "Maritime Archaeological Society",
    url:  "https://www.maritimearchaeological.org/",
    logo: "img/supporters-logo/mas-logo.webp",
    type: "organization",
    note: "MAS has provided guidance and resources to the Shipwreck City team."
  },
  {
    name: "Nautical Archaeology Society",
    url:  "https://nauticalarchaeologysociety.org/",
    logo: "img/supporters-logo/nas-logo.webp",
    type: "organization",
    note: "Evan authored \"A City's Underwater History. People Powered Connections\" in NAS' Quarterly Magazine."
  },
  {
    name: "Puget Sound Maritime",
    url:  "https://pugetmaritime.org/",
    logo: "img/supporters-logo/puget-sound-maritime.webp",
    type: "organization",
    note: "Preserving and sharing the maritime heritage of Puget Sound. Contributed historical images and records (notably, for the Foss 54 barge)."
  },
  {
    name: "South Lake Union Chamber of Commerce",
    url:  "https://sluchamber.org/",
    logo: "img/supporters-logo/slu-chamber.webp",
    type: "organization",
    note: "Business and community organization for Seattle's South Lake Union neighborhood, helping Shipwreck City build connections with local groups."
  },
  {
    name: "Boatworld Marinas",
    url:  "https://www.boatworldmarina.com/",
    logo: null,
    type: "marina",
    note: "Provided dock access for ROV dives on three wrecks along Westlake."
  },
  {
    name: "David B. Williams",
    url:  null,
    logo: null,
    type: "individual",
    note: "Renowned Seattle author who assisted with ROV deployments and shared our story in his newsletter."
  },  
  {
    name: "Sean B.",
    url:  null,
    logo: null,
    type: "individual",
    note: "Captain of a 54' Cruiser, who allowed us to deploy ROVs on wrecks along the Ship Canal."
  },
  {
    name: "Anna B.",
    url:  null,
    logo: null,
    type: "individual",
    note: "Local marine expert who shared extensive knowledge of derelict vessels and organized several field outings."
  },
  {
    name: "Shawn A.",
    url:  null,
    logo: null,
    type: "individual",
    note: "ROV copilot and scuba expert who assisted with ROV deployments."
  },
  {
    name: "James M.",
    url:  null,
    logo: null,
    type: "individual",
    note: "ROV copilot and ocean engineer who assisted with ROV deployments and shooting stills."
  },
  {
    name: "Nani W.",
    url:  null,
    logo: null,
    type: "individual",
    note: "Ocean advocate and earth scientist who assisted with ROV deployments and videography."
  },
  {
    name: "Priya S.",
    url:  null,
    logo: null,
    type: "individual",
    note: "Software engineering consultant who assisted with ROV deployments and videography."
  },
  {
    name: "Dalton D. and Nick G.",
    url:  null,
    logo: null,
    type: "individual",
    note: "News reporter and videographer from Seattle's King 5 News who gave this project a voice far greater than our own."
  },
  {
    name: "Rick O.",
    url:  null,
    logo: null,
    type: "individual",
    note: "Local Lake Union rower and retired investigative journalist who featured our work in a Seattle newsletter." 
  },
  {
    name: "Luka O.",
    url:  null,
    logo: null,
    type: "individual",
    note: "ROV copilot and University of Washington engineering student who assisted with ROV deployments."
  },
];

// ── Supporter HTML ───────────────────────────────────────────────────────
// Shared by support.html and index.html, which draw these in the browser, and
// generate-wrecks.js, which writes the same HTML into those pages between
// STATIC-* markers so readers that don't run JavaScript still see them.

// A Support page list: type is "organization" | "marina" | "individual".
function supporterListHtml(type) {
  return SUPPORTERS.filter(s => s.type === type).map(s => `
      <li>
        <span class="entry-name">${s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>` : s.name}</span>
        <span class="entry-note">${s.note}</span>
      </li>
    `).join('');
}

// Letters of Support cards (Support page and homepage).
function losCardsHtml() {
  return SUPPORTERS.filter(s => s.LOS).map(s => {
    const tag   = s.url ? `a href="${s.url}" target="_blank" rel="noopener"` : 'div';
    const close = s.url ? 'a' : 'div';
    return `<${tag} class="los-card">
      <div class="los-card-name">${s.name}</div>
      <div class="los-card-text">"${s.LOS}"</div>
      ${s.LOSAttrib ? `<cite class="los-card-cite">— ${s.LOSAttrib}</cite>` : ''}
    </${close}>`;
  }).join('');
}

// Homepage supporter logos ("Community Connections"). These lead the row in
// this order; every other supporter with a logo follows in SUPPORTERS order.
// (Names must match SUPPORTERS exactly; a name that doesn't match is skipped.)
const LOGO_ORDER = [
  'Pacific Science Center Foundation',
  'Museum of History & Industry (MOHAI)',
  'Maritime Archaeological Society',
  'Nautical Archaeology Society',
  'Cascadia Art Museum',
  'United Indians of All Tribes Foundation',
];
// root is the site's base path: ROOT in the browser, '' for the build.
function supporterLogosHtml(root) {
  const logoRank = s => { const i = LOGO_ORDER.indexOf(s.name); return i < 0 ? LOGO_ORDER.length : i; };
  return SUPPORTERS
    .filter(s => s.logo)
    .map((s, i) => ({ s, i }))
    .sort((a, b) => logoRank(a.s) - logoRank(b.s) || a.i - b.i)
    .map(({ s }) => s)
    .map(s => s.url && s.url !== '#'
      ? `<a href="${s.url}" target="_blank" rel="noopener"><img src="${root}/${s.logo}" alt="${s.name}"></a>`
      : `<img src="${root}/${s.logo}" alt="${s.name}">`)
    .join('');
}
