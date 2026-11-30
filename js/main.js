// Interaktionen & Icons (ausgelagert, damit die Content-Security-Policy keine Inline-Skripte erlauben muss)
document.addEventListener('DOMContentLoaded', () => {
  // Lucide Icons initialisieren
  if (window.lucide) {
    lucide.createIcons();
  }

  // Aktuelles Jahr im Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Navigation ein-/ausklappen
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    // Menü schliessen, wenn ein Link angeklickt wird
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Anruf-Auswahl in der mobilen Sticky-Bar
  const callActionBtn = document.getElementById('callActionBtn');
  const callDropdown = document.getElementById('callDropdown');

  if (callActionBtn && callDropdown) {
    callActionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = callDropdown.classList.toggle('hidden');
      callActionBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    // Schliessen bei Klick ausserhalb
    document.addEventListener('click', (e) => {
      if (!callDropdown.contains(e.target) && !callActionBtn.contains(e.target)) {
        callDropdown.classList.add('hidden');
        callActionBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Kontaktformular: Hinweis, bis ein Formular-Versand eingerichtet ist
  const kontaktForm = document.getElementById('kontaktForm');
  if (kontaktForm) {
    kontaktForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Vielen Dank für Ihre Anfrage! Wir werden uns schnellstmöglich bei Ihnen melden.');
    });
  }
});
