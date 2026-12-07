// Beris Elec — seul script du site (menu mobile, envoi du formulaire). Le site fonctionne sans JS.
// Protection anti-« clickjacking » : le site refuse d'être affiché dans le cadre d'un autre site.
if (window.top !== window.self) { try { window.top.location = window.self.location; } catch (e) { document.documentElement.style.display = 'none'; } }

(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

// Formulaire de devis : envoi en arrière-plan vers Web3Forms (méthode recommandée),
// puis redirection vers la page « merci ». Sans JS, le formulaire s'envoie normalement.
(function () {
  var forms = document.querySelectorAll('form[action*="web3forms"]');
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var en = document.documentElement.lang === 'en';
      var label = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = en ? 'Sending…' : 'Envoi en cours…'; }
      var data = new FormData(form);
      var next = data.get('redirect');
      fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.success) { window.location.href = next; return; }
          throw new Error((res && res.message) || 'error');
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = label; }
          var msg = form.querySelector('.form-error');
          if (!msg) { msg = document.createElement('p'); msg.className = 'form-error'; msg.setAttribute('role', 'alert'); form.appendChild(msg); }
          msg.textContent = en
            ? 'Sorry, the message could not be sent. Please call 07 66 88 28 56 or use WhatsApp.'
            : "Désolé, l'envoi n'a pas fonctionné. Appelez le 07 66 88 28 56 ou écrivez sur WhatsApp.";
        });
    });
  });
})();
