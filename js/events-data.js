/**
 * ============================================================
 *  SHIPWRECK CITY — EVENTS DATA
 *  Add new talks, lectures, and public events here — newest first.
 *  Used by events.html.
 * ============================================================
 *
 *  FIELDS:
 *  title       — event name
 *  month       — 3-letter month for the date badge (e.g. "SEP")
 *  day         — day of month for the date badge (e.g. "09")
 *  year        — full year for the date badge (e.g. "2026")
 *  time        — display time range (e.g. "6:30 – 8:30 PM"), or null to hide
 *  venue       — venue name
 *  address     — city/state, or null
 *  description — 1-3 sentence summary
 *  url         — link to the event page / registration (omit to hide the button)
 *  ctaLabel    — text for the link button
 *  image       — path to a photo shown alongside the entry, or null
 *  imagePosition — "left" (default) or "right" — which side of the card the photo sits on
 *  imageLink   — optional link opened when the image is clicked (e.g. the full poster PDF), in a new tab
 *  imageFit    — "poster" shows the whole image uncropped and unfiltered (for flyers/posters); omit for photos
 *  badge       — short access/notice label(s) shown on the card (e.g. "Members Only"). A string, an array of strings, or null
 *  recap       — optional array of { src, alt, caption } photos shown along the bottom of the card (e.g. event recap photos)
 *  past        — true if the event has already happened (shows in the Previous Events section)
 */

const EVENTS = [
  {
    title: "Beneath the Surface — Exploring Seattle's Historical Shipwrecks",
    month: "SEP",
    day: "09",
    year: "2026",
    time: "6:30 – 8:30 PM",
    venue: "Cascadia Art Museum",
    address: "Edmonds, WA",
    image: "img/about-page/PhilROV.webp",
    badge: ["Past Event", "Sold Out"],
    past: true,
    recap: [
      { src: "img/events/cascadia_phillibbiestart.webp", alt: "Phil Parisi and Libbie Barnes in front of the 'Beneath the Surface' title slide", caption: "Opening remarks — \"Beneath the Surface,\" by Phil and Libbie" },
      { src: "img/events/cascadia_phil61.webp",          alt: "Phil Parisi presenting a slide reading 'How many wrecks? 61 and counting...'", caption: "61 wrecks documented, and counting" },
      { src: "img/events/cascadia_evantable.webp",       alt: "Evan Weber speaking with attendees at the Shipwreck City info table", caption: "Evan discussing the archive with attendees" },
      { src: "img/events/cascadia_phillibbie.webp",      alt: "Phil Parisi and Libbie Barnes in front of a 'Thank you, ShipwreckCity.org' closing slide", caption: "\"Thank you, ShipwreckCity.org\"" }
    ],
    description: "Over one hundred targets of interest (including barges, shipwrecks, and cars) lie at the bottom of Lake Union. Gaps remain in this chapter of Seattle’s maritime history, and the newly-founded Shipwreck City project is working to film never-before-seen wrecks with the help of Finn, a blue remote-controlled robot the size of a microwave. Hear stories from the Shipwreck City team as they build the most up-to-date Seattle shipwreck archive and work to uncover what lies just beneath the surface of our city’s beloved central lake.",
  },
  {
    title: "Igniter Evening: Mysteries from the Deep",
    month: "NOV",
    day: "05",
    year: "2026",
    time: "6:00 – 9:00 PM",
    venue: "Pacific Science Center",
    address: "200 Sue Bird Court N, Seattle, WA",
    image: "img/events/pacsci_mysteries-deep.webp",
    badge: ["Past Event", "Private Event"],
    past: true,
    recap: [
      { src: "img/events/pacsci6.webp", alt: "Three Shipwreck City team members standing in front of the Pacific Science Center sign", caption: "The Shipwreck City team at Pacific Science Center" },
      { src: "img/events/pacsci5.webp", alt: "Two Shipwreck City team members beside a screen reading 'Beneath Lake Union: Seattle's Hidden Shipwrecks'", caption: "\"Beneath Lake Union — Seattle's Hidden Shipwrecks\"" },
      { src: "img/events/pacsci3.webp", alt: "Shipwreck City team showing guests ROV footage and wreck cards at the info table", caption: "Sharing Lake Union's wrecks with Igniter Evening guests" },
      { src: "img/events/pacsci4.webp", alt: "Shipwreck City team members talking with guests at the info table", caption: "Talking shipwrecks with guests" }
    ],
    description: "Shipwreck City joined Pacific Science Center's private Igniter Evening, celebrating their <em>Mysteries from the Deep: Exploring Underwater Archaeology</em> exhibition, to share how underwater robotics are uncovering the shipwrecks and submerged history hidden beneath Lake Union.",
    // Button removed now the event is past. Original event page, for reference:
    // https://pacificsciencecenter.org/events/igniter-mysteries-event/
  },
  {
    title: "Lectures on Tap: Beneath Lake Union — Seattle's Hidden Shipwrecks",
    month: "NOV",
    day: "10",
    year: "2026",
    time: "6:30 – 8:30 PM",
    venue: "Old Stove Brewing Company - Ship Canal",
    address: "Seattle, WA",
    image: "img/targets/lu069/primetime.webp",
    imagePosition: "right",
    badge: ["Past Event", "Sold Out"],
    past: true,
    recap: [
      { src: "img/events/lot1.webp", alt: "Four Shipwreck City team members in front of a Lectures on Tap title screen", caption: "The Shipwreck City team at Lectures on Tap" },
      { src: "img/events/lot2.webp", alt: "Audience seated in a brewery warehouse facing a screen reading 'Beneath Lake Union: Seattle's Hidden Shipwrecks', with an ROV on a barrel", caption: "A full house at Old Stove Brewing" },
      { src: "img/events/lot3.webp", alt: "Shipwreck City presenter speaking beside a screen showing underwater ROV footage of a wreck", caption: "Wreck footage from beneath Lake Union" },
      { src: "img/events/lot4.webp", alt: "Shipwreck City presenter pointing to a sonar slide comparing a 60 ft shipwreck with its sonar shadow", caption: "Reading the shadows: how sonar reveals a 60 ft shipwreck" }
    ],
    description: "More than one hundred targets of interest, including barges, shipwrecks, and even cars, rest on the bottom of Lake Union, and much of their story is still missing from Seattle's maritime history. Over a drink at this Lectures on Tap talk, Phil Parisi and Evan Weber of Shipwreck City shared how Finn, the project's small blue remote-controlled robot, is filming never-before-seen wrecks and building the city's most up-to-date shipwreck archive.",
    // Button removed now the event is past. Original event page, for reference:
    // https://www.eventbrite.com/e/lectures-on-tap-beneath-lake-union-seattles-hidden-shipwrecks-tickets-2003224777234
  },
  {
    title: "What Lies Beneath?",
    month: "JAN",
    day: "19",
    year: "2027",
    time: "6:30 PM",
    venue: "Eastlake Zoo Tavern",
    address: "Eastlake, Seattle, WA",
    // Poster rendered from img/events/POSTER whatliesbeneath FINAL.pdf (original kept as-is)
    image: "img/events/zoo_whatliesbeneath_poster.webp",
    imagePosition: "right",
    imageFit: "poster",
    imageLink: "img/events/POSTER%20whatliesbeneath%20FINAL.pdf",
    badge: ["Free Admission", "No Registration Needed"],
    description: "Dive into the mysteries of Lake Union in a free lecture that brings our lake's hidden world of sunken vessels and forgotten history to life. Speakers Phil Parisi and Evan Weber of Shipwreck City share the wrecks, cars, and barges they've filmed beneath the lake. Presented by the Floating Homes Association and the Eastlake Community Council. Come early to get a seat!"
  },
  {
    title: "An Evening with Shipwreck City",
    month: "MAR",
    day: "03",
    year: "2027",
    time: "7:00 PM",
    venue: "Seattle Yacht Club",
    address: "Portage Bay, Seattle, WA",
    image: "img/about-page/IMG_5683.webp",
    badge: "Members Only",
    description: "Phil Parisi brings the Shipwreck City project to Seattle Yacht Club's Portage Bay clubhouse for an evening exploring the sunken vessels resting beneath Lake Union and the surrounding waterways.",
    url: "https://www.seattleyachtclub.org/",
    ctaLabel: "Learn More →"
  },
  {
    title: "2027 Maritime Archaeological Society Conference",
    month: "APR",
    day: "17",
    year: "2027",
    time: "All Day",
    venue: "Maritime Archaeological Society",
    address: "Astoria, OR",
    image: "img/targets/lu012/primetime.webp",
    imagePosition: "right",
    badge: "Save the Date",
    description: "The Maritime Archaeological Society (MAS) hosts a full day in Astoria with guest speakers, updates on MAS projects, stories from the world of underwater discovery, and plenty of time to connect with fellow maritime history enthusiasts. Speakers and further details will be announced soon."
  }
];

// Anchor for an event's card on the Events page (events#<slug>). The hub's
// timeline links to these.
const eventSlug = e => String(e.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ── Event cards ──────────────────────────────────────────────────────────
// Shared by events.html, which draws them in the browser, and
// generate-wrecks.js, which writes the same HTML into events.html between
// STATIC-EVENTS markers so readers that don't run JavaScript still see them.
function renderEventCard(e) {
  return `
    <div class="event-card" id="${eventSlug(e)}">
      ${e.image ? `<div class="event-photo${e.imageFit === 'poster' ? ' poster' : ''}"${e.imagePosition === 'right' ? ' style="order:3;"' : ''}>${e.imageLink ? `<a href="${e.imageLink}" target="_blank" rel="noopener" title="Open the full poster (PDF)">` : ''}<img src="${e.image}" alt="${e.title}" loading="lazy">${e.imageLink ? '</a>' : ''}</div>` : ''}
      <div class="event-date-block">
        <div class="event-date-month">${e.month}</div>
        <div class="event-date-day">${e.day}</div>
        <div class="event-date-year">${e.year}</div>
      </div>
      <div class="event-body">
        ${e.badge ? (Array.isArray(e.badge) ? e.badge : [e.badge]).map(b => `<div class="event-badge">${b}</div>`).join('') : ''}
        <div class="event-title">${e.title}</div>
        ${e.time ? `<div class="event-time">${e.time}</div>` : ''}
        <div class="event-meta">${e.venue}${e.address ? `, ${e.address}` : ''}</div>
        <div class="event-desc">${e.description}</div>
        ${e.url ? `<a href="${e.url}" target="_blank" rel="noopener" class="download-btn">${e.ctaLabel || 'Learn More →'}</a>` : ''}
      </div>
      ${e.recap && e.recap.length ? `<div class="recap-grid">${e.recap.map(r => `
        <figure class="recap-tile" data-event="${EVENTS.indexOf(e)}" data-idx="${e.recap.indexOf(r)}">
          <img src="${r.src}" alt="${r.alt}" loading="lazy">
          ${r.caption ? `<figcaption>${r.caption}</figcaption>` : ''}
        </figure>`).join('')}
      </div>` : ''}
    </div>
  `;
}


// Most recent past event first
const eventDate = e => new Date(`${e.month} ${e.day}, ${e.year}`);
const upcomingEvents = () => EVENTS.filter(e => !e.past);
const previousEvents = () => EVENTS.filter(e => e.past).sort((a, b) => eventDate(b) - eventDate(a));

function upcomingEventsHtml() {
  const list = upcomingEvents();
  return list.length
    ? list.map(renderEventCard).join('')
    : `<div class="events-empty">No upcoming events at this time — check back soon.</div>`;
}
const previousEventsHtml = () => previousEvents().map(renderEventCard).join('');
