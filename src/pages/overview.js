const symbols = ["◌", "↗", "✳", "⌁", "◇", "✦"];
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));

export function renderOverview({ hobbies, goals, dumpItems }) {
  const activeGoals = goals.filter(goal => goal.status === "active");
  const hobbyCards = hobbies.slice(0, 6).map((hobby, index) => `
    <button class="hobby-card" data-open-hobby="${hobby.id}">
      <span class="card-arrow">↗</span>
      <span class="hobby-icon">${symbols[index % symbols.length]}</span>
      <h3>${escapeHtml(hobby.name)}</h3>
      <p>${escapeHtml(hobby.description || "A space for this interest and everything around it.")}</p>
    </button>`).join("");

  return `
    <section class="hero-panel">
      <div class="hero-copy">
        <div class="eyebrow">A little room for big ideas</div>
        <h1>Everything worth<br>pursuing.</h1>
        <p>Your interests, ambitions, plans and discoveries — gathered in one place. Keep what matters. Explore at your own pace.</p>
      </div>
      <div class="hero-action"><button class="button" data-action="add-hobby">＋ Create a hobby</button></div>
    </section>
    <div class="stat-strip">
      <div class="stat-card"><strong>${hobbies.length}</strong><span>Hobbies</span></div>
      <div class="stat-card"><strong>${activeGoals.length}</strong><span>Active goals</span></div>
      <div class="stat-card"><strong>${dumpItems.length}</strong><span>Unsorted thoughts</span></div>
    </div>
    <div class="section-head"><h2>Your interests</h2><button class="button text" data-view="hobbies">View all →</button></div>
    ${hobbyCards ? `<div class="hobby-grid">${hobbyCards}</div>` : `
      <div class="empty-state"><div class="empty-icon">✳</div><h3>Start with something you love.</h3><p>Create your first hobby folder. It can hold events, goals, plans and useful resources — all in one place.</p><button class="button" data-action="add-hobby">Create your first hobby</button></div>`}
    <div class="overview-bottom">
      <section class="panel"><h3>Things in motion</h3><p class="panel-sub">Your active goals, across all interests.</p>
        ${activeGoals.length ? activeGoals.slice(0,4).map(goal => `<div class="goal-row"><span class="goal-bullet"></span><div><strong>${escapeHtml(goal.title)}</strong><small>${goal.targetDate ? "Target " + escapeHtml(goal.targetDate) : "No deadline set"}</small></div></div>`).join("") : `<div class="empty-state"><p>No goals yet. Add one whenever something feels worth working towards.</p><button class="button secondary" data-view="goals">Explore goals</button></div>`}
      </section>
      <section class="panel"><h3>Quick Dump</h3><p class="panel-sub">Loose thoughts, saved for later.</p>
        ${dumpItems.length ? dumpItems.slice(0,3).map(item => `<div class="dump-row"><span class="goal-bullet"></span><div><strong>${escapeHtml(item.content)}</strong><small>${new Date(item.createdAt).toLocaleDateString()}</small></div></div>`).join("") : `<div class="empty-state"><p>Got an idea? Drop it here before it disappears.</p><button class="button secondary" data-view="quick-dump">Open Quick Dump</button></div>`}
      </section>
    </div>`;
}