document.addEventListener('DOMContentLoaded', () => {
  // Année du pied de page
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menu mobile
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');

  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };

  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Formulaire de contact
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const rules = {
    nom: (v) => (v.trim().length >= 2 ? '' : 'Indiquez votre nom.'),
    email: (v) => (emailOk(v.trim()) ? '' : 'Indiquez une adresse email valide.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Votre message doit contenir au moins 10 caractères.')
  };

  const check = (field) => {
    const msg = rules[field.name](field.value);
    form.querySelector(`.error[data-for="${field.name}"]`).textContent = msg;
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };

  form.querySelectorAll('input, textarea').forEach((f) => {
    f.addEventListener('blur', () => check(f));
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input, textarea')];
    const valid = fields.map(check).every(Boolean);
    if (!valid) {
      status.textContent = 'Corrigez les champs indiqués, puis cliquez sur Envoyer.';
      fields.find((f) => f.getAttribute('aria-invalid') === 'true').focus();
      return;
    }
    // Démo : aucun envoi réel. Branchez ici votre service (Formspree, backend, etc.).
    form.reset();
    status.textContent = 'Merci ! Votre message a bien été envoyé.';
  });
});
