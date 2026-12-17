// Rendering helpers for the programme schedule, shared by the homepage's
// embedded preview and the full Programme page. Depends on PIN from schedule-data.js.
function escHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
function locHTML(t) {
  return `<span class="loc">${PIN}${escHtml(t)}</span>`;
}
function renderSessionsHTML(sessions) {
  return sessions.map(s => `
 <div class="sesh"><div class="chips">${s.n ? `<span>${escHtml(s.n)}</span>` : ''}<span>${escHtml(s.title)}</span></div>
 ${s.groups.map(g => `<div class="grp">${g.heading ? `<h4>${escHtml(g.heading)}${g.chairs ? `<span class="talk__m">${g.chairs.map(c => `<span class="talk__sp">${escHtml(c[0])}</span>${locHTML(c[1])}`).join('<span class="sep">·</span>')}</span>` : ''}</h4>` : g.chairs ? `<div class="people">${g.chairs.map(c => `<span class="talk__sp">${escHtml(c[0])}</span>${locHTML(c[1])}`).join('<span class="sep">·</span>')}</div>` : ''}
 <div class="talks">${g.talks.map(t => `<div class="talk"><div class="talk__time">${escHtml(t.time)}</div><div><p class="talk__t">${escHtml(t.title)}${t.speaker || t.loc ? `<span class="talk__m">${t.speaker ? `<span class="talk__sp">${escHtml(t.speaker)}</span>` : ''}${t.loc ? locHTML(t.loc) : ''}</span>` : ''}</p></div></div>`).join('')}</div></div>`).join('')}
 </div>`).join('');
}
