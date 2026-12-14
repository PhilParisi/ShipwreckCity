/**
 * site.js — shared components injected into every page
 * (nav, footer) and utility helpers
 */

// Auto-detect subdirectory for GitHub Pages project repos vs local dev
const ROOT = location.hostname.includes('github.io') ? '/ShipwreckCity' : '';

// Main navigation — shared by the top nav and the footer, in display order.
// generate-wrecks.js also writes a static copy of the nav/footer into every page
// (for crawlers), so rerun `node generate-wrecks.js` after changing these.
const NAV_LINKS = [
  { slug: 'lu-archive', label: 'Archive' },
  { slug: 'map',        label: 'Maps'    },
  { slug: 'support',    label: 'Support' },
  { slug: 'events',     label: 'Events'  },
  { slug: 'tours',      label: 'Tours'   },
  { slug: 'team',       label: 'Team'    },
  { slug: 'project',    label: 'Project' },
  { slug: 'history',    label: 'History' },
  { slug: 'press',      label: 'Press'   },
  { slug: 'contact',    label: 'Contact' },
];

// Photo license. Used for the Google Images "Licensable" metadata that
// generate-wrecks.js writes into every wreck page. IF THE LICENSE TERMS EVER
// CHANGE: update this, the "Usage Rights" section on press.html and the
// license modal below, then rerun `node generate-wrecks.js`.
const IMAGE_LICENSE = {
  url:             'https://creativecommons.org/licenses/by-nc/4.0/',   // CC BY-NC 4.0
  acquirePage:     'https://shipwreckcity.org/press#usage-rights',
  creditText:      'Photo courtesy of Shipwreck City / ShipwreckCity.org',
  copyrightNotice: '© Shipwreck City',
  creator:         'Shipwreck City',
};

// Alt text for a wreck photo, shared by the static pages (generate-wrecks.js)
// and the runtime gallery so both say the same thing. Kept deliberately
// simple: the target's SEO title + catalog number + which image it is.
function imageAltText(wreck, file) {
  const title = (wreck.seoTitle || `${wreck.name} | Lake Union, Seattle, WA`).split(' | ');
  const label = `${title[0]} (${wreck.catalog.replace('#', '')})${title[1] ? `, ${title[1]}` : ''}`;
  const base  = String(file).split('/').pop().replace(/\.[a-z0-9]+$/i, '');
  if (base === 'primetime') return `${label} — main photo`;
  // Number side-scan sonar images and regular photos separately.
  const names  = (wreck.images || []).map(f => f.replace(/\.[a-z0-9]+$/i, ''));
  const isScan = n => /sidescan/i.test(n);
  const group  = names.filter(n => isScan(n) === isScan(base));
  const i      = group.indexOf(base);
  const kind   = isScan(base) ? 'side-scan sonar image' : 'photo';
  if (i < 0)            return `${label} — ${kind}`;
  if (group.length < 2) return `${label} — ${kind}`;
  return `${label} — ${kind} ${i + 1} of ${group.length}`;
}

function buildNav(activePage) {
  return `
  <nav class="site-nav" id="site-nav">
    <a href="${ROOT}/" class="nav-logo">SHIPWRECK <span>CITY</span></a>
    <button class="nav-hamburger" aria-label="Toggle menu" onclick="this.closest('.site-nav').classList.toggle('nav-open')">
      <span></span><span></span><span></span>
    </button>
    <div class="nav-links">
      ${NAV_LINKS.map(p => `<a href="${ROOT}/${p.slug}" class="${activePage === p.slug ? 'active' : ''}">${p.label}</a>`).join('\n      ')}
    </div>
  </nav>`;
}

function buildFooter() {
  const year = new Date().getFullYear();
  return `
  <a href="https://buymeacoffee.com/shipwreckcity" target="_blank" rel="noopener" style="background:#0a1f2e;border-top:1px solid #1a4a6a;border-bottom:1px solid #1a4a6a;padding:14px 32px;display:flex;align-items:center;justify-content:center;gap:12px;text-decoration:none;transition:filter 0.2s;" onmouseover="this.style.filter='brightness(1.4)'" onmouseout="this.style.filter=''">
    <span class="footer-support-text" style="font-family:var(--font-serif);font-size:16px;color:#7fc4d8;line-height:1.5;text-align:center;">— Support The Shipwreck City Project —</span>
  </a>
  <footer class="site-footer">
    <div class="footer-logo">SHIPWRECK <span>CITY</span></div>
    <div class="footer-copy">© ${year} Shipwreck City · Seattle, WA, USA</div>
    <div class="footer-links">
      ${NAV_LINKS.map(p => `<a href="${ROOT}/${p.slug}">${p.label}</a>`).join('\n      ')}
    </div>
  </footer>`;
}

function statusLabel(status) {
  const labels = {
    'recently-explored':  'Recently Explored',
    'previously-explored':'Previously Explored',
    'never-explored':     'Never Explored',
  };
  return labels[status] || status;
}

function depthDisplay(depth) {
  return depth ? `${depth} ft` : '—';
}

function yearDisplay(w) {
  if (!w.year && w.yearNote) return w.yearNote;
  if (w.year && w.yearNote) return `${w.yearNote} ${w.year}`;
  if (w.year) return String(w.year);
  return 'Unknown';
}

function coordDisplay(coords) {
  if (!coords) return '—';
  const lat  = coords[0].toFixed(4);
  const lng  = coords[1].toFixed(4);
  const latD = coords[0] >= 0 ? 'N' : 'S';
  const lngD = coords[1] >= 0 ? 'E' : 'W';
  return `${Math.abs(lat)}° ${latD}<br>${Math.abs(lng)}° ${lngD}`;
}

// Custom Leaflet marker
// Marker colors for the "by type" map (CSV "Type (New)" column), in legend order.
// A type not listed here (e.g. a new category in a future CSV) falls back to
// TYPE_COLOR_OTHER and still gets its own legend entry.
const TYPE_COLORS = {
  'Vessel':         '#4a8fe0',   // blue
  'Debris':         '#e8c547',   // yellow
  'Infrastructure': '#4fbf6a',   // green
  'Geology':        '#d98fb5',   // pink
  'Undetermined':   '#f08a3c',   // orange
};
const TYPE_COLOR_OTHER = '#6b7c8a';
// Legend wording for a type, where it should differ from the CSV value. The
// data (and archive filters/links) keep the CSV value; only the label changes.
const TYPE_LEGEND_LABELS = {
  'Vessel': 'Wreck',
  '—':      'Unclassified',
};
function typeColor(wreck) {
  return TYPE_COLORS[wreck.type] || TYPE_COLOR_OTHER;
}

// Legend HTML for a "by type" map: every type present in the data, with
// counts — known types in TYPE_COLORS order first, then any new ones the CSV
// introduces. Used by the home page map and the map page.
function typeLegendHtml(wrecks) {
  const counts = {};
  wrecks.forEach(w => { counts[w.type] = (counts[w.type] || 0) + 1; });
  const order = [
    ...Object.keys(TYPE_COLORS).filter(t => counts[t]),
    ...Object.keys(counts).filter(t => !(t in TYPE_COLORS)).sort(),
  ];
  return order.map(t => `
    <div class="legend-item"><div class="legend-dot" style="background:${TYPE_COLORS[t] || TYPE_COLOR_OTHER};"></div> ${TYPE_LEGEND_LABELS[t] || t} (${counts[t]})</div>
  `).join('');
}

// `color` is optional: by default markers are colored by exploration status.
function makeMarker(L, wreck, color) {
  color = color || {
    'recently-explored':  '#4a9eba',   // blue
    'previously-explored':'#5a8a6a',   // green
    'never-explored':     '#c87941',   // orange
  }[wreck.status] || '#4a6070';

  const icon = L.divIcon({
    className: '',
    html: `<div class="wreck-marker" style="--mc:${color}"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -10]
  });
  return icon;
}

// Tile layers — call once per map, pass both to L.control.layers()
// All tiles come from Esri's public ArcGIS basemaps, which need no API key.
// (CARTO's basemaps, used until Oct 2026, started requiring a key and served
// "API KEY REQUIRED" watermark tiles without one.)
const ESRI_TILES = 'https://server.arcgisonline.com/ArcGIS/rest/services';
function makeTileLayers(L) {
  // Esri's Dark Gray Canvas only has tiles to zoom 16; Leaflet upscales beyond that.
  const darkBase = L.tileLayer(`${ESRI_TILES}/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
    attribution: '&copy; Esri',
    maxNativeZoom: 16,
    maxZoom: 19
  });
  const darkLabels = L.tileLayer(`${ESRI_TILES}/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`, {
    maxNativeZoom: 16,
    maxZoom: 19
  });
  const satBase = L.tileLayer(`${ESRI_TILES}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, {
    attribution: '&copy; Esri',
    maxZoom: 19
  });
  const satLabels = L.tileLayer(`${ESRI_TILES}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, {
    maxZoom: 19
  });
  const dark      = L.layerGroup([darkBase, darkLabels]);
  const satellite = L.layerGroup([satBase, satLabels]);
  return { dark, satellite };
}

// Per-layer CSS filter on the tile pane. The old CARTO dark tiles needed a
// brightness boost; Esri's Dark Gray Canvas reads well as-is, so both layers
// are currently unfiltered. Kept as the one place to tune it if needed.
function applyTileFilter(map, layerName) {
  const pane = map.getPanes().tilePane;
  pane.style.filter = '';
}

// Inline Dark / Satellite toggle control — replaces the stack-icon layer switcher
function addTileToggle(L, map, tiles, defaultLayer = 'Dark') {
  const TileToggle = L.Control.extend({
    onAdd() {
      const wrap = L.DomUtil.create('div', 'tile-toggle');
      L.DomEvent.disableClickPropagation(wrap);
      ['Dark', 'Satellite'].forEach(name => {
        const btn = L.DomUtil.create('button', 'tile-toggle-btn', wrap);
        btn.textContent = name;
        if (name === defaultLayer) btn.classList.add('active');
        L.DomEvent.on(btn, 'click', () => {
          if (name === 'Dark') { map.removeLayer(tiles.satellite); tiles.dark.addTo(map); }
          else                 { map.removeLayer(tiles.dark);      tiles.satellite.addTo(map); }
          applyTileFilter(map, name);
          wrap.querySelectorAll('.tile-toggle-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
      return wrap;
    }
  });
  new TileToggle({ position: 'topright' }).addTo(map);
}

// ── Credit toast ─────────────────────────────────────────────────────────────
(function () {
  const style = document.createElement('style');
  style.textContent = `
    #gallery-download-btn,
    #press-download-btn,
    #csv-download-btn { position: relative; }
    #gallery-download-btn::after,
    #press-download-btn::after,
    #csv-download-btn::after {
      content: 'Please credit ShipwreckCity.org';
      position: absolute; bottom: calc(100% + 8px); left: 50%;
      transform: translateX(-50%);
      background: #0a1f2e; border: 1px solid #4a9eba; color: #e8e0cc;
      font-family: var(--font-body); font-size: 15px; letter-spacing: 1.5px;
      text-transform: uppercase; padding: 8px 14px;
      white-space: nowrap; pointer-events: none;
      opacity: 0; transition: opacity 0.2s ease;
      z-index: 100;
    }
    #gallery-download-btn:hover::after,
    #press-download-btn:hover::after,
    #csv-download-btn:hover::after { opacity: 1; }
    #credit-toast {
      position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #0a1f2e; border: 1px solid #4a9eba; color: #e8e0cc;
      font-family: var(--font-body); font-size: 15px; letter-spacing: 1.5px;
      text-transform: uppercase; padding: 14px 28px; z-index: 9999;
      opacity: 0; pointer-events: none;
      transition: opacity 0.3s ease, transform 0.3s ease;
      white-space: nowrap; max-width: calc(100vw - 32px);
    }
    @media (max-width: 600px) { #credit-toast { white-space: normal; text-align: center; width: max-content; } }
    #credit-toast.show {
      opacity: 1; transform: translateX(-50%) translateY(0);
    }
  `;
  document.head.appendChild(style);

  const toast = document.createElement('div');
  toast.id = 'credit-toast';
  toast.textContent = 'Please credit ShipwreckCity.org when using these images';
  document.body.appendChild(toast);

  let hideTimer;
  function showCreditToast() {
    clearTimeout(hideTimer);
    toast.classList.add('show');
    hideTimer = setTimeout(() => toast.classList.remove('show'), 4000);
  }

  const DOWNLOAD_IDS = new Set(['gallery-download-btn', 'press-download-btn', 'csv-download-btn']);

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button, a');
    if (btn && DOWNLOAD_IDS.has(btn.id)) showCreditToast();
  }, true);
})();

// ── License modal (shared across all download buttons) ───────────────────────
function showLicenseModal(onAccept) {
  let modal = document.getElementById('sc-license-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'sc-license-modal';
    modal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;align-items:center;justify-content:center;';
    modal.innerHTML = `
      <div style="background:var(--bg-card);border:1px solid var(--border-mid);max-width:480px;width:90%;padding:36px;position:relative;">
        <div style="font-family:var(--font-display);font-size:28px;letter-spacing:1px;color:var(--text-primary);margin-bottom:16px;">LICENSE TERMS</div>
        <div style="font-family:var(--font-body);font-size:15px;letter-spacing:2px;color:var(--accent);margin-bottom:20px;">CC BY-NC 4.0 — CREATIVE COMMONS</div>
        <div style="font-family:var(--font-serif);font-size:15px;color:var(--text-mid);line-height:1.8;margin-bottom:24px;">
          These photos are free to use under the following terms:
          <ul style="margin:12px 0 0 20px;padding:0;">
            <li style="margin-bottom:8px;"><strong style="color:var(--text-primary);">Credit required</strong> — attribute ShipwreckCity.org</li>
            <li><strong style="color:var(--text-primary);">Non-commercial only</strong> — no advertising, stock sales, or paid publications, without permission</li>
          </ul>
        </div>
        <div style="font-family:var(--font-serif);font-size:15px;color:var(--text-muted);margin-bottom:28px;">
          For commercial use or licensing, contact <a href="mailto:phil@shipwreckcity.org" style="color:var(--accent);">phil@shipwreckcity.org</a>.
        </div>
        <div style="display:flex;gap:12px;">
          <button id="sc-license-accept" class="download-btn" style="flex:1;text-align:center;">Accept &amp; Download ↓</button>
          <button id="sc-license-cancel" style="flex:0 0 auto;font-family:var(--font-body);font-size:15px;letter-spacing:1px;background:none;border:1px solid var(--border-mid);color:var(--text-muted);padding:12px 20px;cursor:pointer;">Cancel</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.getElementById('sc-license-cancel').addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });
  }
  const old = document.getElementById('sc-license-accept');
  const fresh = old.cloneNode(true);
  old.parentNode.replaceChild(fresh, old);
  fresh.addEventListener('click', () => { modal.style.display = 'none'; onAccept(); });
  modal.style.display = 'flex';
}

// ── Lecture announcement popup (home page only) ───────────────────────────────
function showLectureAnnouncement() {
  // Currently: Lectures on Tap, Nov 10 2026. To reuse for a future talk, update the
  // date, the dismiss key (new key = people who closed the last popup see this one),
  // and the text/link/photo below.
  const EVENT_DATE   = new Date('2026-11-10T20:30:00-08:00'); // hides itself after the event ends
  const DISMISS_KEY  = 'sc-lecture-popup-dismissed-2026-11-10';
  if (Date.now() > EVENT_DATE.getTime()) return;
  if (localStorage.getItem(DISMISS_KEY)) return;

  setTimeout(() => {
    if (localStorage.getItem(DISMISS_KEY)) return; // may have been dismissed on another tab during the delay

    const modal = document.createElement('div');
    modal.id = 'sc-lecture-modal';
    modal.style.cssText = 'display:flex;position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;align-items:center;justify-content:center;padding:20px;';
    modal.innerHTML = `
      <style>
        @media (max-width: 560px) {
          #sc-lecture-modal .sc-lecture-photo { display: none; }
        }
      </style>
      <div style="background:var(--bg-card);border:1px solid var(--border-mid);max-width:760px;width:100%;padding:36px;position:relative;display:flex;gap:32px;align-items:stretch;">
        <button id="sc-lecture-close" aria-label="Close" style="position:absolute;top:16px;right:16px;background:none;border:none;color:var(--text-muted);font-size:22px;line-height:1;cursor:pointer;padding:4px;z-index:2;">&times;</button>
        <div style="flex:1 1 280px;">
          <div style="font-family:var(--font-body);font-size:15px;letter-spacing:2px;color:var(--accent);margin-bottom:14px;">LECTURES ON TAP</div>
          <div style="font-family:var(--font-display);font-size:30px;letter-spacing:1px;line-height:1.05;color:var(--text-primary);margin-bottom:16px;">BENEATH LAKE UNION: SEATTLE'S HIDDEN&nbsp;SHIPWRECKS</div>
          <div style="font-family:var(--font-serif);font-size:15px;color:var(--text-mid);line-height:1.8;margin-bottom:20px;">
            Join Phil Parisi and Libbie Barnes for a laid-back talk over a drink about the shipwrecks, barges, and cars resting on the bottom of Lake Union, and how Finn, our underwater robot, is filming wrecks no one has seen before.
          </div>
          <div style="font-family:var(--font-body);font-size:15px;letter-spacing:0.5px;color:var(--text-primary);margin-bottom:28px;line-height:1.9;">
            Tuesday, November 10 &middot; 6:30&ndash;8:30 PM<br>
            North Queen Anne, Seattle, WA
          </div>
          <div style="display:flex;gap:12px;">
            <a href="https://www.eventbrite.com/e/lectures-on-tap-beneath-lake-union-seattles-hidden-shipwrecks-tickets-2003224777234" target="_blank" rel="noopener" class="download-btn" style="flex:1;text-align:center;text-decoration:none;">Get Tickets &rarr;</a>
            <button id="sc-lecture-dismiss" style="flex:0 0 auto;font-family:var(--font-body);font-size:15px;letter-spacing:1px;background:none;border:1px solid var(--border-mid);color:var(--text-muted);padding:12px 20px;cursor:pointer;">Dismiss</button>
          </div>
        </div>
        <div class="sc-lecture-photo" style="flex:1 1 240px;overflow:hidden;">
          <img src="${ROOT}/img/targets/lu069/primetime.webp" alt="Collapsed Wooden Boat (LU069)" style="width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1) brightness(0.75) sepia(0.6) hue-rotate(185deg) saturate(4);">
        </div>
      </div>`;
    document.body.appendChild(modal);

    const close = () => { localStorage.setItem(DISMISS_KEY, '1'); modal.remove(); };
    document.getElementById('sc-lecture-close').addEventListener('click', close);
    document.getElementById('sc-lecture-dismiss').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
  }, 2000);
}

function makePopup(wreck) {
  const overlayLines = [
    wreck.depth      ? `Depth  ${depthDisplay(wreck.depth)}` : null,
    wreck.dimensions ? `Dimensions  ${wreck.dimensions}`     : null,
  ].filter(Boolean).join('<br>');
  return `
    <div>
      <div class="popup-catalog">${wreck.catalog}</div>
      <div class="popup-name">${wreck.name}</div>
      <div class="popup-img-wrap">
        <img src="${ROOT}/img/targets/${wreck.id}/primetime.webp" alt="${wreck.name}" onerror="this.closest('.popup-img-wrap').style.display='none'">
        ${overlayLines ? `<div class="popup-img-overlay">${overlayLines}</div>` : ''}
      </div>
      <div class="wreck-type-badge" style="margin:8px 0;">${wreck.type}</div>
      <div class="popup-link" data-href="${ROOT}/lu-archive/${wreck.id}">View record →</div>
    </div>
  `;
}

// Fade in each page's static hero photo once it's loaded. Skips the homepage's
// #hero-vessel-img, which picks its photo at random and manages its own fade
// (it needs to preload off-screen first, since its src isn't known up front).
document.querySelectorAll('.hero-bg-photo img:not(#hero-vessel-img)').forEach(img => {
  if (img.complete && img.naturalWidth > 0) {
    img.classList.add('is-loaded');
  } else {
    img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
  }
});
