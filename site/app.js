import { TEXT, footerYear, pick } from './i18n.js';

const lang = pick(navigator.languages);
if (TEXT[lang]) {
  document.documentElement.lang = lang;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = TEXT[lang][node.dataset.i18n];
}
const year = document.getElementById('year');
year.textContent = String(footerYear(year.textContent));
