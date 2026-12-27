export const now = () => new Date().toISOString();
export const makeId = () => crypto.randomUUID();

export function makeHobby({ name, description = "" }) {
  const timestamp = now();
  return { id: makeId(), name: name.trim(), description: description.trim(), createdAt: timestamp, updatedAt: timestamp, archivedAt: null };
}

export function makeGoal({ title, description = "", hobbyId = null, targetDate = null }) {
  const timestamp = now();
  return { id: makeId(), hobbyId, title: title.trim(), description: description.trim(), status: "active", targetDate: targetDate || null, milestones: [], createdAt: timestamp, updatedAt: timestamp, archivedAt: null };
}

export function makeEvent({ title, hobbyId = null, date = null, location = "", sourceUrl = "", notes = "" }) {
  const timestamp = now();
  return { id: makeId(), hobbyId, title: title.trim(), date: date || null, endDate: null, location: location.trim(), sourceUrl: sourceUrl.trim(), notes: notes.trim(), lastVerifiedAt: null, createdAt: timestamp, updatedAt: timestamp };
}

export function makeResource({ title, hobbyId = null, goalId = null, type = "other", url = "", notes = "" }) {
  return { id: makeId(), hobbyId, goalId, title: title.trim(), type, url: url.trim(), notes: notes.trim(), createdAt: now() };
}

export function makeDumpItem(content) {
  return { id: makeId(), content: content.trim(), createdAt: now(), sortedAt: null, destinationType: null, destinationId: null };
}