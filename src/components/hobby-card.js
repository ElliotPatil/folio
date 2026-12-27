export function hobbyCard(hobby) {
  const button = document.createElement("button");
  button.className = "hobby-card";
  button.dataset.openHobby = hobby.id;
  const icon = document.createElement("span");
  icon.className = "hobby-icon";
  icon.textContent = "◌";
  const title = document.createElement("h3");
  title.textContent = hobby.name;
  const description = document.createElement("p");
  description.textContent = hobby.description || "A space for this interest and everything around it.";
  button.append(icon, title, description);
  return button;
}