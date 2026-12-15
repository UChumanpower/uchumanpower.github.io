/* =========================================================================
   TEAM — from 2027_UCHP_FYP_Team_Structure_3.0. Edit names and roles here.
   Team leads are undecided: set lead: "Name" on a team and a "Team lead" line appears.
   A person can be "Name" or { name: "Name", tbc: true } to highlight it in draft mode.
   ========================================================================= */
const TEAM = {
  principal: { name: "Luca Hawtin", note: "Also Hull/Foil Structural Analysis Specialist" },
  teams: [
    { name: "Hydrodynamics / Analysis", lead: null, roles: [
      { role: "Hull/Foil Structural Analysis Specialist", people: ["Luca Hawtin"] },
      { role: "Manufacture Specialist", people: ["Peter O'Driscoll"] },
      { role: "Hydrodynamics Specialists", people: ["George Miller", "Reilly Mullen", "Joshua Blundell"] },
      { role: "Structural Design Specialists", people: ["Thomas Withell", "Barnaby Stevens"] },
    ]},
    { name: "Propulsion / Control / Integration", lead: null, roles: [
      { role: "Instrumentation / Electronics Specialist", people: ["Felix Hunt"] },
      { role: "Structural Analysis Specialist", people: ["Ethan Clough"] },
      { role: "Propeller Specialist", people: ["Ryan Scammell"] },
      { role: "Drivetrain Specialist", people: ["Heidi Van Der Peet"] },
      { role: "Stability and Control Specialist", people: ["Oliver Burton"] },
      { role: "Biomechanics and Human Integration Specialist", people: ["Caitlin Lou"] },
    ]},
  ],
};

/* ---------- rendering (no need to edit below) ---------- */
(function () {
  const org = document.getElementById("org");
  if (!org) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = n => { const w = n.trim().split(/\s+/); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); };
  const p = TEAM.principal;
  const chip = x => {
    const o = typeof x === "string" ? { name: x } : x;
    const cls = o.name === p.name ? ' class="is-principal"' : "";
    return `<li${cls}><span class="avatar avatar--sm">${initials(o.name)}</span><span${o.tbc ? ' class="tbc"' : ""}>${esc(o.name)}</span></li>`;
  };
  const panels = TEAM.teams.map((t, i) => `
    <div class="team-panel">
      <span class="team-num">FYP team 0${i + 1}</span>
      <h3>${esc(t.name)}</h3>
      ${t.lead ? `<p class="team-lead">Team lead: ${esc(t.lead)}</p>` : '<div class="team-lead" aria-hidden="true"></div>'}
      ${t.roles.map(r => `<div class="role-group"><div class="role-name${r.tbc ? " tbc" : ""}">${esc(r.role)}</div><ul class="names">${r.people.map(chip).join("")}</ul></div>`).join("")}
    </div>`).join("");
  org.innerHTML = `
    <div class="org-top"><div class="person person--lead"><div class="avatar">${initials(p.name)}</div><div><div class="role">Team Principal</div><div class="name">${esc(p.name)}</div><div class="sub">${esc(p.note)}</div></div></div></div>
    <div class="org-stem" aria-hidden="true"></div>
    <div class="org-teams">${panels}</div>`;
  const everyone = new Set([p.name]);
  TEAM.teams.forEach(t => t.roles.forEach(r => r.people.forEach(x => everyone.add(typeof x === "string" ? x : x.name))));
  const count = document.getElementById("team-count");
  if (count) count.textContent = everyone.size;
})();
