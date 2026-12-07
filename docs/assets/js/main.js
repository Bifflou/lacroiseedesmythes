// La Croisée des mythes — interactions (sans dépendance)
(() => {
  const body = document.body;
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- En-tête compact au défilement ---------- */
  let compact = false;
  const majEntete = () => {
    const y = window.scrollY;
    if (!compact && y > 90) { compact = true; body.classList.add('est-compact'); }
    else if (compact && y < 30) { compact = false; body.classList.remove('est-compact'); }
  };
  window.addEventListener('scroll', majEntete, { passive: true });
  majEntete();

  /* ---------- Menu mobile (burger) ---------- */
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu-principal');
  const fermerMenu = () => { burger?.setAttribute('aria-expanded', 'false'); menu?.classList.remove('est-ouvert'); };
  burger?.addEventListener('click', () => {
    const ouvert = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!ouvert));
    menu.classList.toggle('est-ouvert', !ouvert);
  });

  /* ---------- Sous-menu « Prestations » ---------- */
  const parents = document.querySelectorAll('.menu__item--parent');
  const fermerSous = (sauf) => parents.forEach((p) => {
    if (p === sauf) return;
    p.classList.remove('est-ouvert');
    p.querySelector('.menu__bouton')?.setAttribute('aria-expanded', 'false');
  });
  parents.forEach((p) => {
    const btn = p.querySelector('.menu__bouton');
    btn.addEventListener('click', () => {
      const ouvert = btn.getAttribute('aria-expanded') === 'true';
      fermerSous(p);
      btn.setAttribute('aria-expanded', String(!ouvert));
      p.classList.toggle('est-ouvert', !ouvert);
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.menu__item--parent')) fermerSous(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const ouvert = document.querySelector('.menu__item--parent.est-ouvert .menu__bouton');
    fermerSous();
    if (menu?.classList.contains('est-ouvert')) { fermerMenu(); burger.focus(); }
    else ouvert?.focus();
  });
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) fermerMenu(); });

  /* ---------- Carrousels (défilement en boucle) ---------- */
  document.querySelectorAll('[data-carrousel]').forEach((c) => {
    const piste = c.querySelector('.carrousel__piste');
    const btnPause = c.querySelector('[data-pause]');
    const delai = Number(c.dataset.auto) || 0;
    let occupe = false, minuteur = null, enPause = reduit, survol = false;

    const pas = () => {
      const premier = piste.children[0];
      const gap = parseFloat(getComputedStyle(piste).columnGap) || 0;
      return premier.getBoundingClientRect().width + gap;
    };
    const finir = (cb) => {
      const fin = () => { piste.removeEventListener('transitionend', fin); clearTimeout(t); cb(); };
      const t = setTimeout(fin, 900);
      piste.addEventListener('transitionend', fin);
    };
    const suivant = () => {
      if (occupe) return; occupe = true;
      piste.style.transition = '';
      piste.style.transform = `translateX(${-pas()}px)`;
      finir(() => {
        piste.style.transition = 'none';
        piste.appendChild(piste.firstElementChild);
        piste.style.transform = 'translateX(0)';
        void piste.offsetWidth;
        piste.style.transition = '';
        occupe = false;
      });
    };
    const precedent = () => {
      if (occupe) return; occupe = true;
      piste.style.transition = 'none';
      piste.prepend(piste.lastElementChild);
      piste.style.transform = `translateX(${-pas()}px)`;
      void piste.offsetWidth;
      piste.style.transition = '';
      piste.style.transform = 'translateX(0)';
      finir(() => { occupe = false; });
    };
    const relancer = () => {
      clearInterval(minuteur);
      if (delai && !enPause && !survol) minuteur = setInterval(suivant, delai);
    };
    c.querySelector('[data-suiv]')?.addEventListener('click', () => { suivant(); relancer(); });
    c.querySelector('[data-prec]')?.addEventListener('click', () => { precedent(); relancer(); });
    if (btnPause) {
      const majPause = () => {
        btnPause.classList.toggle('est-en-pause', enPause);
        btnPause.setAttribute('aria-label', enPause ? 'Relancer le défilement' : 'Mettre en pause le défilement');
      };
      btnPause.addEventListener('click', () => { enPause = !enPause; majPause(); relancer(); });
      majPause();
    }
    c.addEventListener('mouseenter', () => { survol = true; relancer(); });
    c.addEventListener('mouseleave', () => { survol = false; relancer(); });
    c.addEventListener('focusin', () => { survol = true; relancer(); });
    c.addEventListener('focusout', (e) => { if (!c.contains(e.relatedTarget)) { survol = false; relancer(); } });
    // Glisser au doigt
    let x0 = null;
    c.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    c.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { (dx < 0 ? suivant : precedent)(); relancer(); }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(minuteur); else relancer(); });
    relancer();
  });

  /* ---------- Filtre du portfolio ---------- */
  const grille = document.querySelector('[data-livres]');
  if (grille) {
    const boutons = document.querySelectorAll('[data-filtre]');
    const aucun = document.querySelector('.aucun');
    boutons.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.filtre;
      boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let n = 0;
      grille.querySelectorAll('.livre').forEach((l) => {
        const ok = f === 'tous' || l.dataset.cats.split(' ').includes(f);
        l.hidden = !ok; if (ok) n++;
      });
      if (aucun) aucun.hidden = n > 0;
    }));
  }

  /* ---------- Formulaire de contact → e-mail pré-rempli ---------- */
  const form = document.querySelector('[data-formulaire-mail]');
  if (form) {
    const params = new URLSearchParams(location.search);
    if (params.has('solidaire')) form.solidaire.checked = true;
    const erreur = form.querySelector('.formulaire__erreur');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const requis = [...form.querySelectorAll('[required]')];
      let premier = null;
      requis.forEach((ch) => {
        const ok = ch.value.trim() && (ch.type !== 'email' || /^\S+@\S+\.\S+$/.test(ch.value.trim()));
        ch.setAttribute('aria-invalid', String(!ok));
        if (!ok && !premier) premier = ch;
      });
      if (premier) {
        erreur.textContent = 'Merci de remplir les champs obligatoires (prénom, e-mail valide et message).';
        erreur.hidden = false; premier.focus(); return;
      }
      erreur.hidden = true;
      const d = Object.fromEntries(new FormData(form));
      const nom = [d.prenom, d.nom].filter(Boolean).join(' ');
      const sujet = `[Site] ${d.prestation || 'Demande de contact'} – ${nom}`;
      const lignes = [
        d.message, '', '—',
        `Nom : ${nom}`, `E-mail : ${d.email}`, `Profil : ${d.profil}`,
        d.prestation ? `Prestation : ${d.prestation}` : '',
        d.solidaire ? 'Tarif solidaire : oui' : '',
      ].filter((l, i) => l !== '' || i === 1);
      location.href = `mailto:${form.dataset.formulaireMail}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(lignes.join('\n'))}`;
    });
  }

  /* ---------- Copier l'adresse e-mail ---------- */
  document.querySelectorAll('[data-copier]').forEach((b) => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copier);
      const t = b.textContent; b.textContent = 'Adresse copiée !';
      setTimeout(() => { b.textContent = t; }, 2000);
    } catch { location.href = 'mailto:' + b.dataset.copier; }
  }));
})();
