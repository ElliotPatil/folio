import { openDatabase, runStore, STORES } from "./database.js";

export async function getAll(storeName) {
  if (!STORES.includes(storeName)) throw new Error("Unknown data collection.");
  return runStore(storeName, "readonly", store => store.getAll());
}

export async function getById(storeName, id) {
  if (!STORES.includes(storeName)) throw new Error("Unknown data collection.");
  return runStore(storeName, "readonly", store => store.get(id));
}

export async function save(storeName, record) {
  if (!STORES.includes(storeName)) throw new Error("Unknown data collection.");
  await runStore(storeName, "readwrite", store => store.put(record));
  return record;
}

export async function remove(storeName, id) {
  if (!STORES.includes(storeName)) throw new Error("Unknown data collection.");
  return runStore(storeName, "readwrite", store => store.delete(id));
}

export async function getHobbies({ archived = false } = {}) {
  const items = await getAll("hobbies");
  return items.filter(item => archived ? Boolean(item.archivedAt) : !item.archivedAt).sort((a,b) => a.name.localeCompare(b.name));
}

export async function createHobby(record) { return save("hobbies", record); }
export async function updateHobby(id, changes) {
  const current = await getById("hobbies", id);
  if (!current) throw new Error("That hobby could not be found.");
  return save("hobbies", { ...current, ...changes, id, updatedAt: new Date().toISOString() });
}
export async function archiveHobby(id) {
  const current = await getById("hobbies", id);
  if (!current) throw new Error("That hobby could not be found.");
  return save("hobbies", { ...current, archivedAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
}
export async function getGoals({ includeArchived = false } = {}) {
  const items = await getAll("goals");
  return items.filter(item => includeArchived || !item.archivedAt).sort((a,b) => a.title.localeCompare(b.title));
}
export async function getDumpItems() {
  return (await getAll("quickDump")).sort((a,b) => b.createdAt.localeCompare(a.createdAt));
}
export async function getForHobby(storeName, hobbyId) {
  return (await getAll(storeName)).filter(item => item.hobbyId === hobbyId);
}
export async function savePlan(hobbyId, content) {
  const plans = await getAll("plans");
  const existing = plans.find(item => item.hobbyId === hobbyId);
  const record = existing
    ? { ...existing, content, updatedAt: new Date().toISOString() }
    : { id: crypto.randomUUID(), hobbyId, content, updatedAt: new Date().toISOString() };
  return save("plans", record);
}
export async function getPlan(hobbyId) {
  const plans = await getAll("plans");
  return plans.find(item => item.hobbyId === hobbyId) || null;
}

export async function getDashboardData() {
  const [hobbies, goals, dumpItems] = await Promise.all([getHobbies(), getGoals(), getDumpItems()]);
  return { hobbies, goals, dumpItems };
}

export async function exportAllData() {
  const result = {};
  for (const storeName of STORES) result[storeName] = await getAll(storeName);
  return { schemaVersion: DB_VERSION_SAFE, exportedAt: new Date().toISOString(), data: result };
}
const DB_VERSION_SAFE = 1;