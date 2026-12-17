/* =========================================================================
   SPONSORS — edit this list to add partners. Tiers render automatically on
   the home page (Principal + Platinum) and the Sponsors page (every tier).

   While the list is empty, every sponsor logo section stays hidden (anything
   marked data-sponsors-only). Add the first sponsor and they all appear.

   logo: path to an image in assets/sponsors/ (best: transparent PNG or SVG).
         Leave it out and the sponsor's name is shown instead.
   url:  their website (optional).
   ========================================================================= */
const SPONSORS = [
  // { name: "Example Ltd", tier: "gold", logo: "assets/sponsors/example.svg", url: "https://example.com" },
];

/* Tier settings. open = how many empty "your logo here" slots to show while a tier has no sponsors. */
const TIERS = [
  { id: "principal",  name: "Principal Partner",  short: "Principal",  colour: "#ffffff", open: 1,
    blurb: "One partner, front and centre on the vehicle, the kit and everything we do." },
  { id: "platinum",   name: "Platinum Partners",  short: "Platinum",   colour: "#dfe3e8", open: 3,
    blurb: "Major partners, featured on our home page and prominently on the vehicle." },
  { id: "gold",       name: "Gold Partners",      short: "Gold",       colour: "#e0b54a", open: 4,
    blurb: "Key partners with clear logo placement on the vehicle and team kit." },
  { id: "silver",     name: "Silver Partners",    short: "Silver",     colour: "#b7bdc6", open: 5,
    blurb: "Partners whose support makes a real difference to the build." },
  { id: "bronze",     name: "Bronze Partners",    short: "Bronze",     colour: "#c27c4e", open: 6,
    blurb: "Partners who help with parts, services or smaller contributions." },
  { id: "supporters", name: "Supporters",         short: "Supporter",  colour: "#86868b", open: 6,
    blurb: "Friends of the club who've helped along the way." },
];

/* Photo behind the Principal Partner section on the Sponsors page. Leave it empty for
   no photo, or pick one that isn't already used elsewhere on the site. */
const PRINCIPAL_BG = "";

/* ---------- rendering (no need to edit below) ---------- */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const byTier = id => SPONSORS.filter(s => s.tier === id);

  // Sponsor sections only show once there's at least one sponsor
  if (SPONSORS.length) document.querySelectorAll("[data-sponsors-only]").forEach(el => { el.hidden = false; });

  function tileHTML(s) {
    const inner = s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}" loading="lazy">` : `<span class="tile-name">${esc(s.name)}</span>`;
    return s.url ? `<a class="tile" href="${esc(s.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="tile">${inner}</div>`;
  }
  function emptyTile(tier) {
    return `<a class="tile tile--empty" href="sponsors.html#become"><span><span class="plus">+</span>Your logo here<br><small>${tier.short}</small></span></a>`;
  }
  const empties = (n, tier) => Array.from({ length: n }, () => emptyTile(tier)).join("");

  // Home page strip: Principal + Platinum
  document.querySelectorAll("[data-tier-tiles]").forEach(el => {
    const tier = TIERS.find(t => t.id === el.dataset.tierTiles);
    const list = byTier(tier.id);
    const room = tier.id === "principal" ? Math.max(0, 1 - list.length) : (list.length ? 0 : tier.open);
    el.innerHTML = list.map(tileHTML).join("") + empties(room, tier);
  });

  // Sponsors page: one section per tier
  const wrap = document.getElementById("tier-sections");
  if (wrap) {
    wrap.innerHTML = TIERS.map(tier => {
      const list = byTier(tier.id);
      const bar = `<span class="tier-bar" style="background:${tier.colour}"></span>`;
      if (tier.id === "supporters") {
        const items = list.map(s => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)}</li>`).join("")
          + (list.length ? "" : Array.from({ length: tier.open }, () => `<li class="empty">Supporter</li>`).join(""));
        return `<section class="tier" id="tier-${tier.id}"><div class="inner reveal">${bar}<h2 class="display">${tier.name}</h2><p class="tier-note">${tier.blurb}</p><ul class="supporters">${items}</ul></div></section>`;
      }
      const room = tier.id === "principal" ? Math.max(0, 1 - list.length) : (list.length ? 1 : tier.open);
      const bg = tier.id === "principal" && PRINCIPAL_BG ? `<img class="bg" src="${PRINCIPAL_BG}" alt="">` : "";
      return `<section class="tier tier--${tier.id}" id="tier-${tier.id}">${bg}<div class="inner reveal">${bar}<h2 class="display">${tier.name}</h2><p class="tier-note">${tier.blurb}</p><div class="tiles tiles--${tier.id}">${list.map(tileHTML).join("")}${empties(room, tier)}</div></div></section>`;
    }).join("");
  }
})();
