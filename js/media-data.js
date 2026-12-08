/**
 * ============================================================
 *  SHIPWRECK CITY — MEDIA & PUBLICATIONS
 *  The one list of press coverage and publications, newest first.
 * ============================================================
 *
 *  Not loaded by the browser. `node generate-wrecks.js` writes these as plain
 *  HTML cards into BOTH the homepage (Media / Publications sections) and the
 *  press page (Past Coverage / Publications), between the STATIC-MEDIA and
 *  STATIC-PUBLICATIONS markers, so search engines can read every card
 *  without running JavaScript. Edit here, then run the build: never edit the
 *  cards in index.html or press.html by hand.
 *
 *  FIELDS:
 *  source — outlet name shown above the title (e.g. "KING5 News")
 *  title  — article/video title, as published
 *  href   — link to the article (opens in a new tab), or a local PDF path
 *  thumb  — thumbnail image: a local path (preferred) or a full image URL
 *  alt    — optional image alt text; defaults to "<source>: <title>"
 */

const MEDIA = [
  {
    source: "Cerulean Sonar",
    title:  "Finding Submerged Targets with Cerulean Sonar in Seattle's Lake Union",
    href:   "https://ceruleansonar.com/shipwreck-city/",
    thumb:  "img/targets/lu076/primetime.webp",
    alt:    "Cerulean Sonar case study: the DARE-LES shipwreck in Lake Union",
  },
  {
    source: "KING5 News",
    title:  "Archivists document crushed, underwater vehicle near Fremont Bridge",
    href:   "https://www.king5.com/article/news/local/seattle/crushed-underwater-vehicle-fremont-bridge/281-09acb1db-1c4d-4ec3-9cfb-e312e042b239",
    thumb:  "img/targets/lu102/primetime.webp",
  },
  {
    source: "KING5 News",
    title:  "Inside the effort to build Lake Union's underwater archive of shipwrecks",
    href:   "https://www.king5.com/article/news/local/lake-union-underwater-archive-shipwrecks/281-0b2512c8-e577-4960-81d3-2bb709367f81",
    thumb:  "img/thumbnails/king5_videoarticle.webp",
  },
  {
    source: "Smithsonian Magazine",
    title:  "An underwater robot explores the hidden shipwreck city beneath this popular urban lake",
    href:   "https://www.smithsonianmag.com/smart-news/an-underwater-robot-explores-the-hidden-shipwreck-city-beneath-the-surface-of-this-popular-urban-lake-in-the-pacific-northwest-180988799/",
    thumb:  "https://th-thumbnailer.cdn-si-edu.com/g9h8iByn4xqVIn09wgSrw_WMkzk=/1026x684/filters:no_upscale():focal(1920x1097:1921x1098)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer_public/a1/08/a108bb08-6683-484f-9279-c78df22bf661/wreck_0020.webp",
  },
  {
    source: "YouTube",
    title:  "Shipwreck City — Lake Union Dive Footage",
    href:   "https://www.youtube.com/watch?v=MPLPYdXKrpQ",
    thumb:  "https://img.youtube.com/vi/MPLPYdXKrpQ/maxresdefault.jpg",
  },
  {
    source: "Street Smart Naturalist",
    title:  "Shipwrecks of Lake Union — A Rich History Lurks Below",
    href:   "https://streetsmartnaturalist.substack.com/p/shipwrecks-of-lake-union",
    thumb:  "img/targets/lu012/primetime.webp",
  },
  {
    source: "Seattle Floating Homes",
    title:  "Inside the High-Tech Mission to Uncover Lake Union's Sunken History",
    href:   "https://www.seattlefloatinghomes.org/post/inside-the-high-tech-mission-to-uncover-lake-union-s-sunken-history",
    thumb:  "https://static.wixstatic.com/media/873f2a_06384f1f03c748fbad4b4e08fac93040~mv2.jpg/v1/fill/w_1000,h_564,al_c,q_85,usm_0.66_1.00_0.01/873f2a_06384f1f03c748fbad4b4e08fac93040~mv2.jpg",
  },
  {
    source: "Lake Washington Rowing Club",
    title:  "What Lies Beneath — Lake Union's History",
    href:   "img/thumbnails/MakingWavesJune26Lo-Res.pdf",
    thumb:  "img/targets/lu078/frame_0011.webp",
  },
  {
    source: "New York Post",
    title:  "Underwater robotics expert reveals 'shipwreck city' hidden beneath major West Coast lake",
    href:   "https://nypost.com/2026/05/05/us-news/underwater-robotics-expert-reveals-shipwreck-city-hidden-beneath-major-west-coast-lake/",
    thumb:  "img/targets/lu101/primetime.webp",
  },
  {
    source: "KING5 News",
    title:  "Hidden in plain sight: Robots reveal 'shipwreck city' beneath Lake Union",
    href:   "https://www.king5.com/article/news/local/remote-vehicles-shipwreck-city-lake-union-seattle/281-b3ad2d78-a84d-418e-90f0-09800fda29f7",
    thumb:  "https://media.king5.com/assets/KING/images/faec77dd-9e20-4890-8454-d084d4ff62bb/20260412T012929/faec77dd-9e20-4890-8454-d084d4ff62bb_1140x641.jpg",
  },
  {
    source: "Fox News",
    title:  "Underwater robotics expert reveals 'shipwreck city' hiding beneath major urban lake",
    href:   "https://www.foxnews.com/travel/underwater-robotics-expert-reveals-shipwreck-city-hiding-beneath-major-urban-lake",
    thumb:  "https://static.foxnews.com/foxnews.com/content/uploads/2026/05/WA-SEATTLE-ROBOT-CITY-LAKE-UNION-SHIPWRECKS-DISCOVERY-ARCHAEOLOGY-HISTORY-1.jpeg",
  },
  {
    source: "MSN",
    title:  "Underwater robots uncover shipwreck city in Seattle lake",
    href:   "https://www.msn.com/en-us/news/other/underwater-robots-uncover-shipwreck-city-in-seattle-lake/gm-GMCEC0F3A2",
    thumb:  "img/main-fieldwork/IMG_4395.webp",
  },
  {
    source: "KTVB News",
    title:  "Underwater robots and sonar reveal hidden shipwrecks in Seattle's Lake Union",
    href:   "https://www.ktvb.com/article/news/nation-world/robotics-underwater-detection-shipwrecks-sonar-survey-remote-operated-vehicle-washington-lake-union/507-d5e09930-31c1-491f-8c8b-01f9fcbba5b8",
    thumb:  "img/targets/lu009/shipwreck2_5.webp",
  },
  {
    source: "The Daily Galaxy",
    title:  "Seattle's Lake Union Shipwreck City: The Sunken Vessels Hiding Beneath an Urban Lake",
    href:   "https://dailygalaxy.com/2026/05/seattle-lake-union-shipwreck-city-sunken-vessels/",
    thumb:  "https://dailygalaxy.com/wp-content/uploads/2026/05/A-robot-just-found-a-lost-fleet-of-warships-no-one-remembered-1200x727.jpg.webp",
  },
  {
    source: "EcoPortal",
    title:  "Seattle's most-visited lake has been hiding a Shipwreck City — and a robot named Finn is finally mapping it",
    href:   "https://www.ecoportal.net/en/seattle-shipwreck-city-mapping/22669/",
    thumb:  "https://www.ecoportal.net/en/wp-content/uploads/2026/05/16.-INTERNAL-Seattle-s-most-visited-lake-has-been-hiding-a-Shipwreck-City-on-its-floor-—-and-a-robot-named-Finn-is-finally-mapping-it-750x422.jpg",
  },
  {
    source: "The Epoch Times",
    title:  "Researchers Use Robot to Explore 'Shipwreck City' in This Popular Lake",
    href:   "https://www.theepochtimes.com/bright/researchers-use-robot-to-explore-shipwreck-city-in-this-popular-lake-6040993",
    thumb:  "https://img.theepochtimes.com/assets/uploads/2026/06/02/id6041999-frame_0001.webp",
  },
];

const PUBLICATIONS = [
  {
    source: "Nautical Archaeology Society — Autumn 2026",
    title:  "A City's Underwater History: People Powered Connections — Evan Weber",
    href:   "publications/nautical-archaeology-autumn-2026.pdf#page=7",
    thumb:  "img/thumbnails/nautical_archaeology_autumn2026.webp",
    alt:    "Nautical Archaeology, Autumn 2026: A City's Underwater History by Evan Weber",
  },
];
