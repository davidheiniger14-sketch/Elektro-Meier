// =========================================================
// Meier Elektro – Interaktionen (für alle Seiten)
// =========================================================
(function () {
  'use strict';

  // VORSCHAU = true: Referenzen ohne Bilder/Text sind trotzdem anklickbar und zeigen Platzhalter,
  // damit der Kunde die Struktur sieht. Vor dem echten Start auf false setzen.
  var VORSCHAU = true;

  // Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Jahr im Footer
  var yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------------------------------------------------------
  // Mobile Navigation
  // ---------------------------------------------------------
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('hidden') === false;
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------------------------------------------------------
  // Mobile Anruf-Auswahl (Sticky Bar)
  // ---------------------------------------------------------
  var callActionBtn = document.getElementById('callActionBtn');
  var callDropdown = document.getElementById('callDropdown');
  if (callActionBtn && callDropdown) {
    callActionBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      callDropdown.classList.toggle('hidden');
    });
    document.addEventListener('click', function (e) {
      if (!callDropdown.contains(e.target) && !callActionBtn.contains(e.target)) {
        callDropdown.classList.add('hidden');
      }
    });
  }

  // ---------------------------------------------------------
  // Bilder-Diashow im Startbereich
  // ---------------------------------------------------------
  var show = document.getElementById('heroSlideshow');
  if (show) {
    var slides = Array.prototype.slice.call(show.querySelectorAll('.hero-slide'));
    var dotsWrap = document.getElementById('heroDots');
    var current = 0;
    var timer = null;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var dots = slides.map(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'w-2 h-2 rounded-full bg-white/50 hover:bg-white transition';
      dot.setAttribute('aria-label', 'Bild ' + (i + 1) + ' anzeigen');
      dot.addEventListener('click', function () { goTo(i); restart(); });
      if (dotsWrap) dotsWrap.appendChild(dot);
      return dot;
    });

    function goTo(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        var active = idx === current;
        slide.classList.toggle('opacity-100', active);
        slide.classList.toggle('opacity-0', !active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('bg-brand-yellow', idx === current);
        dot.classList.toggle('bg-white/50', idx !== current);
      });
    }

    function restart() {
      if (timer) clearInterval(timer);
      if (!reduceMotion && slides.length > 1) {
        timer = setInterval(function () { goTo(current + 1); }, 5000);
      }
    }

    var prev = show.querySelector('.hero-prev');
    var next = show.querySelector('.hero-next');
    if (prev) prev.addEventListener('click', function () { goTo(current - 1); restart(); });
    if (next) next.addEventListener('click', function () { goTo(current + 1); restart(); });
    show.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
    show.addEventListener('mouseleave', restart);

    goTo(0);
    restart();
  }

  // ---------------------------------------------------------
  // Referenz-Galerie (Modal)
  // ---------------------------------------------------------
  var modal = document.getElementById('refModal');
  if (modal) {
    var mainImage = document.getElementById('refMainImage');
    var thumbs = document.getElementById('refThumbs');
    var titleEl = document.getElementById('refModalTitle');
    var ortEl = document.getElementById('refModalOrt');
    var textEl = document.getElementById('refModalText');
    var closeBtn = document.getElementById('refModalClose');
    var lastTrigger = null;

    function placeholder(label, small) {
      var box = document.createElement('div');
      box.className = 'w-full h-full flex flex-col items-center justify-center gap-1 bg-neutral-100 text-slate-400';
      box.innerHTML = '<i class="' + (small ? 'w-4 h-4' : 'w-10 h-10') + '" data-lucide="image"></i>' +
        (small ? '' : '<span class="text-xs font-bold uppercase tracking-widest"></span>');
      if (!small) box.querySelector('span').textContent = label;
      return box;
    }

    function showImage(src, alt) {
      mainImage.innerHTML = '';
      if (src) {
        var img = document.createElement('img');
        img.src = src;
        img.alt = alt;
        img.className = 'w-full h-full object-cover';
        mainImage.appendChild(img);
      } else {
        mainImage.appendChild(placeholder('Foto folgt', false));
      }
    }

    function openModal(card) {
      lastTrigger = card;
      var title = card.querySelector('.ref-title').textContent.trim();
      var ort = card.querySelector('.ref-ort').textContent.trim();
      var text = (card.getAttribute('data-text') || '').trim();
      var images = (card.getAttribute('data-bilder') || '').split(',')
        .map(function (s) { return s.trim(); })
        .filter(Boolean)
        .slice(0, 4);

      titleEl.textContent = title;
      ortEl.textContent = ort;
      textEl.textContent = text || 'Beschreibung folgt.';

      thumbs.innerHTML = '';
      for (var i = 0; i < 4; i++) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aspect-square rounded-md overflow-hidden border-2 border-transparent hover:border-brand-yellow focus:outline-none focus:border-brand-yellow transition';
        btn.setAttribute('aria-label', 'Bild ' + (i + 1));
        if (images[i]) {
          var t = document.createElement('img');
          t.src = images[i];
          t.alt = '';
          t.className = 'w-full h-full object-cover';
          btn.appendChild(t);
          (function (src, n) {
            btn.addEventListener('click', function () { showImage(src, title + ' – Bild ' + n); });
          })(images[i], i + 1);
        } else {
          btn.appendChild(placeholder('', true));
          btn.disabled = true;
          btn.classList.add('cursor-default');
        }
        thumbs.appendChild(btn);
      }
      showImage(images[0], title + ' – Bild 1');

      if (window.lucide) window.lucide.createIcons();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
      closeBtn.focus();
    }

    function closeModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('.ref-card').forEach(function (card) {
      var hasContent = (card.getAttribute('data-bilder') || '').trim() || (card.getAttribute('data-text') || '').trim();
      // VORSCHAU (oben): Karten auch ohne Inhalt anklickbar, damit der Kunde die Platzhalter sieht
      if (!hasContent && !VORSCHAU) {
        // Noch keine Bilder/Beschreibung hinterlegt: Karte bleibt eine normale Kachel
        card.disabled = true;
        card.classList.add('cursor-default');
        var icon = card.querySelector('[data-lucide="images"], svg.lucide-images');
        if (icon) icon.remove();
        return;
      }
      card.addEventListener('click', function () { openModal(card); });
    });
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });
  }

  // ---------------------------------------------------------
  // Karriere-Karten: Anklicken = mehr Infos + hervorheben
  // ---------------------------------------------------------
  var OPEN_CLASSES = ['ring-4', 'ring-brand-yellow', 'shadow-xl', '-translate-y-1'];

  function setJob(card, open) {
    var details = card.querySelector('.job-details');
    var toggle = card.querySelector('.job-toggle');
    if (!details) return;
    details.classList.toggle('hidden', !open);
    OPEN_CLASSES.forEach(function (c) { card.classList.toggle(c, open); });
    if (toggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.querySelector('span').textContent = open ? 'Weniger Infos' : 'Mehr Infos';
      var icon = toggle.querySelector('svg, i');
      if (icon) icon.classList.toggle('rotate-180', open);
    }
  }

  // Geöffnete Karte in den Blick holen (erst nach dem Umbau des Layouts)
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function focusJob(card) {
    window.requestAnimationFrame(function () {
      var header = document.querySelector('header');
      var offset = (header ? header.getBoundingClientRect().bottom : 0) + 20;
      var y = card.getBoundingClientRect().top + window.pageYOffset - offset;
      y = Math.max(0, y);
      if ('scrollBehavior' in document.documentElement.style && !reduceMotion) {
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        window.scrollTo(0, y);
      }
    });
  }

  var jobCards = Array.prototype.slice.call(document.querySelectorAll('.job-card'));
  jobCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      // Links (z. B. „Jetzt bewerben“) normal funktionieren lassen
      if (e.target.closest('a')) return;
      var open = card.querySelector('.job-details').classList.contains('hidden');
      jobCards.forEach(function (other) { if (other !== card) setJob(other, false); });
      setJob(card, open);
      if (open) focusJob(card);
    });
  });

  // Direktlink auf eine Karte (#stellen, #lehre) öffnet sie
  function openFromHash() {
    var target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target && target.classList.contains('job-card')) {
      jobCards.forEach(function (other) { setJob(other, other === target); });
      focusJob(target);
    }
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();

// =========================================================
// Kontaktformular: Eingabeprüfung, Spamschutz & Versand (Formspree)
// =========================================================
(function () {
  'use strict';

  var form = document.getElementById('kontaktForm');
  if (!form) return;

  var statusBox = document.getElementById('kontaktStatus');
  var submitBtn = document.getElementById('kontaktSubmit');
  var submitText = document.getElementById('kontaktSubmitText');
  var loadedAt = Date.now();
  var MIN_FILL_MS = 3000; // Bots senden meist sofort ab
  var FALLBACK_MAIL = 'info@meierelektro.ch';
  var MAIL_LINK = '<a class="underline" href="mailto:' + FALLBACK_MAIL + '">' + FALLBACK_MAIL + '</a>';

  var STATUS_STYLES = {
    success: ['border-green-600', 'bg-green-50', 'text-green-800'],
    error: ['border-brand-red', 'bg-red-50', 'text-brand-red']
  };
  var INVALID_CLASSES = ['border-brand-red', 'ring-1', 'ring-brand-red'];

  var rules = {
    vorname: function (v) { return v.length < 2 ? 'Bitte geben Sie Ihren Vornamen ein.' : ''; },
    nachname: function (v) { return v.length < 2 ? 'Bitte geben Sie Ihren Nachnamen ein.' : ''; },
    email: function (v) {
      if (!v) return 'Bitte geben Sie Ihre E-Mail-Adresse ein.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
    },
    telefon: function (v) {
      if (!v) return 'Bitte geben Sie Ihre Telefonnummer ein.';
      return /^\+?[0-9\s\/().-]{7,25}$/.test(v) ? '' : 'Bitte geben Sie eine gültige Telefonnummer ein.';
    },
    nachricht: function (v) { return v.length < 10 ? 'Bitte beschreiben Sie Ihr Anliegen (mindestens 10 Zeichen).' : ''; },
    datenschutz: function (v, el) { return el.checked ? '' : 'Bitte bestätigen Sie die Einwilligung zur Datenverarbeitung.'; }
  };
  var fieldNames = Object.keys(rules);

  function setFieldError(el, message) {
    var errorEl = document.getElementById(el.id + '-error');
    el.setAttribute('aria-invalid', message ? 'true' : 'false');
    INVALID_CLASSES.forEach(function (c) { el.classList.toggle(c, !!message); });
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.toggle('hidden', !message);
    }
  }

  function validateField(name) {
    var el = form.elements[name];
    var value = el.type === 'checkbox' ? '' : el.value.trim();
    var message = rules[name](value, el);
    setFieldError(el, message);
    return !message;
  }

  function showStatus(type, html) {
    Object.keys(STATUS_STYLES).forEach(function (key) {
      STATUS_STYLES[key].forEach(function (c) { statusBox.classList.remove(c); });
    });
    STATUS_STYLES[type].forEach(function (c) { statusBox.classList.add(c); });
    statusBox.innerHTML = html;
    statusBox.classList.remove('hidden');
  }

  function setSending(sending) {
    submitBtn.disabled = sending;
    submitText.textContent = sending ? 'Wird gesendet …' : 'Nachricht absenden';
  }

  // Fehler live entfernen, sobald korrigiert wird
  fieldNames.forEach(function (name) {
    var el = form.elements[name];
    el.addEventListener(el.type === 'checkbox' ? 'change' : 'blur', function () { validateField(name); });
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') validateField(name);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    statusBox.classList.add('hidden');

    var invalid = fieldNames.filter(function (name) { return !validateField(name); });
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }

    // Spamschutz: Honeypot ausgefüllt oder zu schnell abgeschickt -> stillschweigend verwerfen
    var honeypot = form.elements['_gotcha'];
    if ((honeypot && honeypot.value) || Date.now() - loadedAt < MIN_FILL_MS) {
      form.reset();
      showStatus('success', 'Vielen Dank für Ihre Anfrage! Wir melden uns schnellstmöglich bei Ihnen.');
      return;
    }

    setSending(true);
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      showStatus('success', 'Vielen Dank für Ihre Anfrage! Wir melden uns in der Regel innerhalb eines Arbeitstages bei Ihnen.');
    }).catch(function () {
      showStatus('error', 'Leider konnte Ihre Nachricht nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie uns an ' + MAIL_LINK + '.');
    }).then(function () {
      setSending(false);
    });
  });
})();

// =========================================================
// Instagram-Feed (Behold JSON-Feed, Darstellung im Stil der Seite)
// =========================================================
(function () {
  'use strict';
  var feedBox = document.getElementById('instagramFeed');
  var fallback = document.getElementById('instagramFallback');
  if (!feedBox) return;
  var feedUrl = (feedBox.getAttribute('data-feed-url') || '').trim();
  var anzahl = parseInt(feedBox.getAttribute('data-anzahl'), 10) || 8;
  // Nur Behold-Feeds über HTTPS zulassen
  if (!/^https:\/\/feeds\.behold\.so\/[A-Za-z0-9_-]+\/?$/.test(feedUrl)) return;

  function sichereUrl(url, erlaubt) {
    try {
      var u = new URL(url);
      if (u.protocol !== 'https:') return null;
      return erlaubt.test(u.hostname) ? u.href : null;
    } catch (e) { return null; }
  }
  var BILD_HOSTS = /(^|\.)behold\.pictures$|(^|\.)cdninstagram\.com$|(^|\.)fbcdn\.net$/;
  var IG_HOSTS = /^(www\.)?instagram\.com$/;

  function relativesDatum(iso) {
    var t = Date.parse(iso);
    if (isNaN(t)) return '';
    var tage = Math.floor((Date.now() - t) / 86400000);
    if (tage <= 0) return 'Heute';
    if (tage === 1) return 'Gestern';
    if (tage < 7) return 'Vor ' + tage + ' Tagen';
    var wochen = Math.floor(tage / 7);
    if (tage < 30) return wochen === 1 ? 'Vor 1 Woche' : 'Vor ' + wochen + ' Wochen';
    return new Date(t).toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function bildVon(post) {
    var s = post.sizes || {};
    var kandidaten = [
      s.medium && s.medium.mediaUrl,
      s.large && s.large.mediaUrl,
      post.mediaType === 'VIDEO' ? post.thumbnailUrl : post.mediaUrl,
      post.thumbnailUrl
    ];
    for (var i = 0; i < kandidaten.length; i++) {
      var u = kandidaten[i] && sichereUrl(kandidaten[i], BILD_HOSTS);
      if (u) return u;
    }
    return null;
  }

  function karte(post, username, profilbild) {
    var link = sichereUrl(post.permalink, IG_HOSTS) || 'https://www.instagram.com/meierelektro/';
    var bild = bildVon(post);
    if (!bild) return null;
    var text = (post.prunedCaption || post.caption || '').trim();

    var a = el('a', 'bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:border-black transition-all group flex flex-col');
    a.href = link;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    var kopf = el('div', 'p-3 flex items-center gap-2 border-b border-slate-100 text-xs bg-neutral-50/50');
    var avatar = el('div', 'w-6 h-6 rounded-full bg-brand-yellow flex items-center justify-center font-bold text-[10px] text-black border border-black/20 overflow-hidden shrink-0', 'ME');
    if (profilbild) {
      // Instagram-Profilbild aus dem Feed; lädt es nicht, bleibt der «ME»-Kreis
      var pb = el('img', 'w-full h-full object-cover');
      pb.alt = '';
      pb.referrerPolicy = 'no-referrer';
      pb.addEventListener('load', function () { avatar.textContent = ''; avatar.appendChild(pb); });
      pb.src = profilbild;
    }
    kopf.appendChild(avatar);
    kopf.appendChild(el('span', 'font-bold text-slate-900', username || 'meierelektro'));
    a.appendChild(kopf);

    var bildBox = el('div', 'relative aspect-square bg-neutral-100 overflow-hidden');
    var img = el('img', 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500');
    img.src = bild;
    img.alt = text ? text.slice(0, 120) : 'Instagram-Beitrag von Meier Elektro';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    bildBox.appendChild(img);
    if (post.mediaType === 'VIDEO' || post.isReel) {
      bildBox.appendChild(el('div', 'absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-black bg-brand-black text-white uppercase', 'Video'));
    } else if (post.mediaType === 'CAROUSEL_ALBUM') {
      bildBox.appendChild(el('div', 'absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-black bg-brand-yellow text-brand-black uppercase', 'Album'));
    }
    a.appendChild(bildBox);

    var fuss = el('div', 'p-4 flex-1 flex flex-col justify-between text-xs space-y-2');
    if (text) fuss.appendChild(el('p', 'text-slate-600 leading-relaxed line-clamp-4', text));
    var datum = relativesDatum(post.timestamp);
    fuss.appendChild(el('div', 'pt-2 text-[11px] text-slate-400 font-medium', (datum ? datum + ' • ' : '') + 'Instagram'));
    a.appendChild(fuss);
    return a;
  }

  var abbruch = window.AbortController ? new AbortController() : null;
  var zeitlimit = setTimeout(function () { if (abbruch) abbruch.abort(); }, 8000);

  fetch(feedUrl, { signal: abbruch ? abbruch.signal : undefined, credentials: 'omit', referrerPolicy: 'no-referrer' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (daten) {
      // Behold liefert { username, posts: [...] } (neueres Format) oder direkt ein Array (älteres Format)
      var posts = Array.isArray(daten) ? daten : (daten && daten.posts) || [];
      var username = daten && daten.username;
      var profilbild = daten && daten.profilePictureUrl ? sichereUrl(daten.profilePictureUrl, BILD_HOSTS) : null;
      var karten = posts.map(function (p) { return karte(p, username, profilbild); })
        .filter(Boolean)
        .slice(0, anzahl);
      if (!karten.length) return;
      karten.forEach(function (k) { feedBox.appendChild(k); });
      feedBox.classList.remove('hidden');
      if (fallback) fallback.classList.add('hidden');
    })
    .catch(function () { /* Fallback bleibt sichtbar */ })
    .then(function () { clearTimeout(zeitlimit); });
})();
