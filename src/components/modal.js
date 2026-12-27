const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const field = (label, name, placeholder = "", type = "text", value = "") => `<div class="form-field"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" placeholder="${placeholder}" value="${escapeHtml(value)}" ${name==="name"||name==="title"?"required":""}></div>`;
const textarea = (label, name, placeholder = "") => `<div class="form-field"><label for="field-${name}">${label}</label><textarea id="field-${name}" name="${name}" placeholder="${placeholder}"></textarea></div>`;

export function openFormModal({ title, description, fields, submitLabel = "Save", onSubmit }) {
  const dialog = document.querySelector("#modal");
  const form = document.querySelector("#modal-form");
  document.querySelector("#modal-content").innerHTML = `
    <div class="eyebrow">FOLIO</div><h2 class="modal-title">${title}</h2><p class="modal-description">${description || ""}</p>
    <div class="form-grid">${fields}</div>
    <div class="modal-actions"><button class="button secondary" type="button" data-close-modal>Cancel</button><button class="button" type="submit">${submitLabel}</button></div>`;
  form.onsubmit = async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    try { await onSubmit(data); dialog.close(); }
    catch (error) { alert(error.message || "Something went wrong. Please try again."); submit.disabled = false; }
  };
  dialog.showModal();
  form.querySelector("input, textarea, select")?.focus();
}
export { field, textarea };