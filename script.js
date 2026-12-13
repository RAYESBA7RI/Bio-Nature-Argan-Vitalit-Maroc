// Adresse qui reçoit les messages du formulaire.
const CONTACT_EMAIL = "capten3arbi@proton.me";

document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const messages = {
  nom: "Indiquez votre nom.",
  email: "Indiquez une adresse email valide.",
  message: "Écrivez votre message."
};
function check(field) {
  const err = form.querySelector('.error[data-for="' + field.name + '"]');
  const ok = field.value.trim() !== "" && field.checkValidity();
  err.textContent = ok ? "" : messages[field.name];
  field.setAttribute("aria-invalid", String(!ok));
  return ok;
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = [...form.querySelectorAll("input, textarea")];
  const valid = fields.map(check).every(Boolean);
  if (!valid) { status.textContent = "Corrigez les champs indiqués."; return; }
  const subject = encodeURIComponent("Message de " + form.nom.value.trim());
  const body = encodeURIComponent(form.message.value.trim() + "\n\n" + form.nom.value.trim() + " – " + form.email.value.trim());
  status.textContent = "Votre application de messagerie va s’ouvrir pour envoyer le message.";
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
});
