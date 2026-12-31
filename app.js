{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const media = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : media.matches;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
let ru = /^(ru|kk)/.test(navigator.language);
try { const l = localStorage.getItem('lang'); if (l) ru = l === 'ru'; } catch {}
const T = s => ru && RU[s] || s;
const texts = $$('.skip,nav a,h2,h3,p,li,dt,dd,.btn').filter(e => !e.children.length && e.id !== 'cap').map(e => [e, e.textContent.trim()]);

function label() { $('#theme').textContent = T(isDark() ? 'Light' : 'Dark'); $('#theme').setAttribute('aria-label', ru ? (isDark() ? 'Светлая тема' : 'Тёмная тема') : (isDark() ? 'Light theme' : 'Dark theme')); }
function say() {
  root.lang = ru ? 'ru' : 'en';
  texts.forEach(([e, s]) => { e.textContent = T(s); });
  const b = $('#lang'); b.textContent = ru ? 'EN' : 'RU'; b.setAttribute('aria-label', ru ? 'English version' : 'Русская версия');
  label();
}
$('#lang').onclick = () => { ru = !ru; save('lang', ru ? 'ru' : 'en'); say(); };
$('#theme').onclick = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; save('theme', root.dataset.theme); };
new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
media.addEventListener('change', label);

const view = $('#view'), big = $('#big');
$$('.shot').forEach(b => { b.onclick = () => {
  const i = b.querySelector('img'); big.src = b.dataset.full; big.alt = i.alt; big.className = i.width / i.height > 2 ? 'long' : '';
  $('#cap').textContent = b.closest('figure').querySelector('h3').textContent; view.showModal();
}; });
$('#close').onclick = () => view.close();
view.onclick = e => { if (e.target === view) view.close(); };

$('#copy').onclick = async e => {
  const b = e.currentTarget; let ok = true;
  try { await navigator.clipboard.writeText('mr.datkha13@gmail.com'); } catch { ok = false; getSelection().selectAllChildren($('.mail a')); }
  b.textContent = T(ok ? 'Copied' : 'Selected, now copy'); setTimeout(() => { b.textContent = T('Copy email'); }, 1800);
};
say();
}
