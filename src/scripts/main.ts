/**
 * Kismet Betonboringen – client-side interacties.
 * Zonder externe libraries: header (transparant → donker), mobiel menu, lichte scroll-animaties
 * (alleen opacity/transform/clip-path), tellers, zwevende WhatsApp-knop en cookietoestemming.
 */

const root = document.documentElement;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Header: transparant → donker na scrollen ---------------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.toggleAttribute('data-scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------------- Scroll-reveals ---------------- */
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const showAll = () => revealEls.forEach((el) => el.classList.add('is-in'));
if (reduceMotion || !('IntersectionObserver' in window)) {
  showAll();
} else {
  // Een volledig weggeclipt element (clip-path) telt voor IntersectionObserver als onzichtbaar:
  // daarom observeren we bij clip-reveals het ouderelement.
  const targets = new Map<Element, HTMLElement[]>();
  revealEls.forEach((el) => {
    const t = el.dataset.reveal === 'clip' && el.parentElement ? el.parentElement : el;
    targets.set(t, [...(targets.get(t) || []), el]);
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        targets.get(entry.target)?.forEach((el) => el.classList.add('is-in'));
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  targets.forEach((_, t) => io.observe(t));
  // Failsafe: alles tonen bij printen of als een element (bijv. door anker-navigatie) wordt overgeslagen
  window.addEventListener('beforeprint', showAll);
  window.setTimeout(() => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().bottom < 0) el.classList.add('is-in');
    });
  }, 2500);
}

/* ---------------- Tellers (4,9 en 107) ---------------- */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const fmt = (n: number, d: number) => n.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });
function runCounter(el: HTMLElement) {
  const target = parseFloat(el.dataset.count || '0');
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const duration = 1600;
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = fmt(target * eased, decimals);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
if (!reduceMotion && 'IntersectionObserver' in window && counters.length) {
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target as HTMLElement);
        cio.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) el.textContent = fmt(0, parseInt(el.dataset.decimals || '0', 10));
    cio.observe(el);
  });
}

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
window.matchMedia('(min-width: 1001px)').addEventListener('change', (e) => e.matches && setMenu(false));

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
