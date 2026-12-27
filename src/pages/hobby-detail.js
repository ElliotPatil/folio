const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const tabs = [["events","Events"],["goals","Goals"],["plan","My Plan"],["resources","Resources"]];
export function renderHobbyDetail({ hobby, tab, events, goals, plan, resources }) {
  let body = "";
  if (tab === "plan") {
    body = `<div class="panel"><div class="section-head"><h2>Your approach</h2><span>Only you know the right pace.</span></div><textarea class="plan-editor" id="plan-content" placeholder="Write your roadmap, learning path, ideas or next steps…">${escapeHtml(plan?.content || "")}</textarea><div class="heading-actions" style="justify-content:flex-end;margin-top:12px"><button class="button" data-action="save-plan">Save plan</button></div></div>`;
  } else {
    const items = tab === "events" ? events : tab === "goals" ? goals : resources;
    const action = tab === "events" ? "add-event" : tab === "goals" ? "add-goal" : "add-resource";
    const label = tab === "events" ? "event" : tab === "goals" ? "goal" : "resource";
    const records = items.map(item => {
      const meta = tab === "events" ? [item.date, item.location].filter(Boolean).join(" · ") : tab === "goals" ? [item.status, item.targetDate ? "Target " + item.targetDate : ""].filter(Boolean).join(" · ") : item.type;
      const description = tab === "events" ? item.notes : tab === "goals" ? item.description : item.notes;
      const url = tab === "events" ? item.sourceUrl : item.url;
      return `<article class="record-card"><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(description || "No additional notes yet.")}</p><div class="record-meta">${escapeHtml(meta || "Added to this hobby")}${url ? " · " + escapeHtml(url) : ""}</div></div></article>`;
    }).join("");
    body = `<div class="section-head"><h2>${tabs.find(item=>item[0]===tab)[1]}</h2><button class="button" data-action="${action}">＋ Add ${label}</button></div>${records ? `<div class="record-list">${records}</div>` : `<div class="empty-state"><div class="empty-icon">${tab==="events"?"↗":tab==="goals"?"◎":"⌁"}</div><h3>No ${label}s here yet.</h3><p>Save the things you want to keep connected to ${escapeHtml(hobby.name)}.</p><button class="button" data-action="${action}">＋ Add ${label}</button></div>`}`;
  }
  return `<a href="#hobbies" class="back-link" data-view="hobbies">← All hobbies</a>
    <div class="hobby-detail-head"><div class="detail-icon">◌</div><div><div class="eyebrow">Hobby folder</div><h1>${escapeHtml(hobby.name)}</h1><p>${escapeHtml(hobby.description || "A space for everything around this interest.")}</p></div></div>
    <div class="tabs">${tabs.map(([id,label])=>`<button class="tab ${tab===id?"active":""}" data-tab="${id}">${label}</button>`).join("")}</div>
    ${body}
    <div style="display:flex;justify-content:flex-end;margin-top:28px"><button class="button text" data-action="archive-hobby">Archive this hobby →</button></div>`;
}