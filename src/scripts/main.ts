/**
 * Kismet Betonboringen – client-side interacties.
 * Bewust zonder externe libraries: header-status, mobiel menu, scroll-reveals,
 * subtiele parallax, zwevende WhatsApp-knop en cookietoestemming (Google Analytics).
 */

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------------- Header: solide na scrollen, verbergen bij omlaag scrollen ---------------- */
const header = document.querySelector<HTMLElement>('[data-header]');
let lastY = window.scrollY;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  if (header) {
    header.toggleAttribute('data-scrolled', y > 24);
    const goingDown = y > lastY && y > 480;
    if (!root.classList.contains('menu-open')) header.toggleAttribute('data-hidden', goingDown && Math.abs(y - lastY) > 4);
  }
  updateParallax();
  lastY = y;
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });

/* ---------------- Mobiel menu ---------------- */
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const toggleLabel = document.querySelector<HTMLElement>('[data-menu-label]');

function setMenu(open: boolean) {
  if (!menu || !toggle) return;
  root.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (toggleLabel) toggleLabel.textContent = open ? 'Menu sluiten' : 'Menu openen';
  if (open) {
    menu.removeAttribute('inert');
    menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  } else {
    menu.setAttribute('inert', '');
  }
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('[data-menu-close], a').forEach((el) => el.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('menu-open')) {
    setMenu(false);
    toggle?.focus();
  }
});
window.matchMedia('(min-width: 1041px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---------------- Scroll reveal ---------------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => io.observe(el));
  // Vangnet: bij snel scrollen (o.a. iOS) kan de observer een element missen – alles wat al in beeld is of
  // waar voorbij gescrold is, alsnog tonen.
  let pending = false;
  const sweep = () => {
    pending = false;
    const limit = window.innerHeight;
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < limit) {
        el.classList.add('is-visible');
        io.unobserve(el);
      }
    });
  };
  window.addEventListener('scroll', () => { if (!pending) { pending = true; window.setTimeout(sweep, 250); } }, { passive: true });
  window.addEventListener('load', () => window.setTimeout(sweep, 400));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ---------------- Subtiele parallax (alleen desktop, alleen zichtbare elementen) ---------------- */
const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
const parallaxEnabled = () => !reduceMotion.matches && window.matchMedia('(min-width: 900px)').matches;
function updateParallax() {
  if (!parallaxEls.length || !parallaxEnabled()) return;
  const vh = window.innerHeight;
  for (const el of parallaxEls) {
    const rect = el.parentElement!.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) continue;
    const speed = parseFloat(el.dataset.parallax || '0.12');
    const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
    el.style.transform = `translate3d(0, ${(progress * speed * -100).toFixed(2)}px, 0) scale(1.08)`;
  }
}

/* ---------------- Zwevende WhatsApp-knop: verbergen zolang de hero-knop zichtbaar is ---------------- */
const fab = document.querySelector<HTMLElement>('[data-fab]');
const heroWa = document.querySelector<HTMLElement>('[data-hero-whatsapp]');
if (fab && heroWa && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => fab.toggleAttribute('data-hidden', entry.isIntersecting)).observe(heroWa);
}

/* Tekstballon "Vragen? App direct met Kismet" – wegklikbaar, onthouden per sessie */
const bubble = document.querySelector<HTMLElement>('[data-fab-bubble]');
const BUBBLE_KEY = 'kismet-wa-bubble-closed';
if (bubble) {
  let closed = false;
  try { closed = sessionStorage.getItem(BUBBLE_KEY) === '1'; } catch { /* opslag geblokkeerd */ }
  if (!closed) window.setTimeout(() => { bubble.hidden = false; }, 3500);
  bubble.querySelector('[data-fab-close]')?.addEventListener('click', () => {
    bubble.hidden = true;
    try { sessionStorage.setItem(BUBBLE_KEY, '1'); } catch { /* opslag geblokkeerd */ }
  });
}

/* ---------------- Cookietoestemming + Google Analytics (alleen indien PUBLIC_GA_ID gezet) ---------------- */
const banner = document.querySelector<HTMLElement>('[data-cookie-banner]');
const CONSENT_KEY = 'kismet-consent';

function loadAnalytics(id: string) {
  if ((window as any).__gaLoaded) return;
  (window as any).__gaLoaded = true;
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() { w.dataLayer.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', id, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function setFabOffset() {
  if (!banner) return;
  const visible = !banner.hidden;
  const narrow = window.matchMedia('(max-width: 759px)').matches;
  root.style.setProperty('--fab-offset', visible && narrow ? `${banner.offsetHeight + 12}px` : '0px');
}

if (banner) {
  const gaId = banner.dataset.gaId!;
  let consent: string | null = null;
  try { consent = localStorage.getItem(CONSENT_KEY); } catch { /* opslag geblokkeerd */ }
  if (consent === 'granted') loadAnalytics(gaId);
  if (!consent) banner.hidden = false;
  setFabOffset();
  window.addEventListener('resize', setFabOffset, { passive: true });

  banner.querySelectorAll<HTMLButtonElement>('[data-cookie-choice]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const choice = btn.dataset.cookieChoice!;
      try { localStorage.setItem(CONSENT_KEY, choice); } catch { /* ignore */ }
      if (choice === 'granted') loadAnalytics(gaId);
      banner.hidden = true;
      setFabOffset();
    }),
  );
  document.querySelectorAll('[data-cookie-settings]').forEach((btn) =>
    btn.addEventListener('click', () => {
      banner.hidden = false;
      setFabOffset();
      banner.querySelector<HTMLElement>('button')?.focus();
    }),
  );
}

// Initiële status (na alle declaraties)
onScroll();
