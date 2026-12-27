import { makeHobby, makeGoal, makeEvent, makeResource, makeDumpItem } from "./data/models.js";
import { getHobbies, getGoals, getDumpItems, getForHobby, getPlan, savePlan, createHobby, save, updateHobby, archiveHobby, getAll, remove } from "./storage/repositories.js";
import { renderOverview } from "./pages/overview.js";
import { renderHobbies } from "./pages/hobbies.js";
import { renderHobbyDetail } from "./pages/hobby-detail.js";
import { renderGoals } from "./pages/goals.js";
import { renderQuickDump } from "./pages/quick-dump.js";
import { renderArchive } from "./pages/archive.js";
import { openFormModal, field, textarea } from "./components/modal.js";
import { setActiveNavigation } from "./components/sidebar.js";

const root = document.querySelector("#app");
const sidebar = document.querySelector("#sidebar");
const context = document.querySelector("#topbar-context");
const state = { view: "overview", hobbyId: null, hobbyTab: "events" };

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const hobbyOptions = hobbies => `<div class="form-field"><label for="field-hobbyId">Connect to a hobby (optional)</label><select id="field-hobbyId" name="hobbyId"><option value="">No hobby</option>${hobbies.map(h=>`<option value="${h.id}">${escapeHtml(h.name)}</option>`).join("")}</select></div>`;

async function render() {
  try {
    const [hobbies, goals, dumpItems, archived] = await Promise.all([getHobbies(), getGoals(), getDumpItems(), getHobbies({archived:true})]);
    document.querySelector("#dump-count").textContent = dumpItems.length;
    setActiveNavigation(state.view);
    const currentHobby = state.hobbyId ? hobbies.find(h=>h.id===state.hobbyId) : null;
    if (state.view === "overview") {
      context.textContent = "YOUR PERSONAL SPACE";
      root.innerHTML = renderOverview({ hobbies, goals, dumpItems });
    } else if (state.view === "hobbies") {
      context.textContent = "YOUR INTERESTS";
      root.innerHTML = renderHobbies(hobbies);
    } else if (state.view === "hobby-detail" && currentHobby) {
      context.textContent = currentHobby.name.toUpperCase();
      const [events, resources, plan] = await Promise.all([getForHobby("events",currentHobby.id),getForHobby("resources",currentHobby.id),getPlan(currentHobby.id)]);
      root.innerHTML = renderHobbyDetail({ hobby:currentHobby, tab:state.hobbyTab, events, goals:goals.filter(g=>g.hobbyId===currentHobby.id), plan, resources });
    } else if (state.view === "goals") {
      context.textContent = "AMBITIONS";
      root.innerHTML = renderGoals(goals,hobbies);
    } else if (state.view === "quick-dump") {
      context.textContent = "THE INBOX";
      root.innerHTML = renderQuickDump(dumpItems);
    } else if (state.view === "archive") {
      context.textContent = "PAST PURSUITS";
      root.innerHTML = renderArchive(archived);
    } else {
      state.view = "overview";
      return render();
    }
  } catch (error) {
    root.innerHTML = `<div class="empty-state"><h3>FOLIO couldn't open its local storage.</h3><p>${escapeHtml(error.message)} Try reloading this page in a modern browser.</p></div>`;
  }
}

function navigate(view) {
  state.view = view;
  state.hobbyId = null;
  sidebar.classList.remove("open");
  render();
}
function addHobby() {
  openFormModal({
    title:"Create a hobby", description:"Give an interest its own space. You can add goals, events, plans and resources later.",
    fields: field("Hobby name","name","e.g. Running") + textarea("A short note (optional)","description","What draws you to it?"),
    submitLabel:"Create folder",
    onSubmit: async data => { if (!data.name.trim()) throw new Error("Give your hobby a name first."); const hobby=makeHobby(data); await createHobby(hobby); state.view="hobby-detail"; state.hobbyId=hobby.id; state.hobbyTab="events"; await render(); }
  });
}
async function addGoal(hobbyId = null) {
  const hobbies = await getHobbies();
  openFormModal({
    title:"Add a goal", description:"An ambition can have a deadline, milestones, or neither. Keep it flexible.",
    fields: field("Goal","title","e.g. Reach 1200 ELO") + textarea("Description (optional)","description","What would this mean to you?") + hobbyOptions(hobbies) + field("Target date (optional)","targetDate","","date"),
    onSubmit: async data => { if (!data.title.trim()) throw new Error("Give your goal a title."); await save("goals",makeGoal({...data,hobbyId:data.hobbyId || hobbyId || null})); await render(); }
  });
}
async function addEvent() {
  const hobbyId=state.hobbyId;
  openFormModal({
    title:"Save an event", description:"Keep the source link with the event. Check details with the organiser before making plans.",
    fields: field("Event name","title","e.g. City Marathon") + field("Date (optional)","date","","date") + field("Location (optional)","location","City or venue") + field("Source URL (optional)","sourceUrl","https://") + textarea("Notes (optional)","notes","Useful details to remember…"),
    onSubmit: async data => { if(!data.title.trim()) throw new Error("Give the event a name."); await save("events",makeEvent({...data,hobbyId})); await render(); }
  });
}
async function addResource() {
  const hobbyId=state.hobbyId;
  openFormModal({
    title:"Save a resource", description:"Keep useful references connected to this interest.",
    fields: field("Resource name","title","e.g. Beginner's guide") + `<div class="form-field"><label for="field-type">Type</label><select id="field-type" name="type"><option>article</option><option>video</option><option>course</option><option>document</option><option>tool</option><option>other</option></select></div>` + field("Link (optional)","url","https://","url") + textarea("Notes (optional)","notes","Why is this useful?"),
    onSubmit: async data => { if(!data.title.trim()) throw new Error("Give the resource a name."); await save("resources",makeResource({...data,hobbyId})); await render(); }
  });
}
async function archiveCurrentHobby() {
  if (!state.hobbyId) return;
  if (!confirm("Archive this hobby? Its related goals, events and resources will be kept.")) return;
  await archiveHobby(state.hobbyId);
  state.hobbyId=null; state.view="archive"; await render();
}

document.addEventListener("click", async event => {
  const nav = event.target.closest("[data-view]");
  if (nav) { navigate(nav.dataset.view); return; }
  const open = event.target.closest("[data-open-hobby]");
  if (open) { state.view="hobby-detail"; state.hobbyId=open.dataset.openHobby; state.hobbyTab="events"; await render(); return; }
  const tab = event.target.closest("[data-tab]");
  if (tab) { state.hobbyTab=tab.dataset.tab; await render(); return; }
  const action = event.target.closest("[data-action]");
  if (action) {
    const name=action.dataset.action;
    if(name==="add-hobby") addHobby();
    if(name==="add-goal") addGoal(state.view==="hobby-detail"?state.hobbyId:null);
    if(name==="add-event") addEvent();
    if(name==="add-resource") addResource();
    if(name==="save-plan") { const content=document.querySelector("#plan-content").value; await savePlan(state.hobbyId,content); action.textContent="Saved ✓"; setTimeout(()=>{ if(action.isConnected) action.textContent="Save plan"; },1400); }
    if(name==="archive-hobby") await archiveCurrentHobby();
    return;
  }
  if (event.target.closest("[data-close-modal]")) document.querySelector("#modal").close();
  const restore = event.target.closest("[data-restore-hobby]");
  if (restore) { await updateHobby(restore.dataset.restoreHobby,{archivedAt:null}); await render(); }
  const deleteDump = event.target.closest("[data-delete-dump]");
  if (deleteDump) { if(confirm("Delete this Quick Dump item?")) { await remove("quickDump",deleteDump.dataset.deleteDump); await render(); } }
});

document.addEventListener("submit", async event => {
  if (event.target.id === "quick-dump-form") {
    event.preventDefault();
    const form = event.target;
    const content = new FormData(form).get("content")?.toString().trim();
    if (!content) return;
    await save("quickDump",makeDumpItem(content));
    await render();
  }
});

document.querySelector("#mobile-menu").addEventListener("click",()=>sidebar.classList.toggle("open"));
document.addEventListener("keydown",event=>{ if(event.key==="Escape") sidebar.classList.remove("open"); });

render();