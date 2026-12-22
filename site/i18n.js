export const TEXT = {
  en: null,
  fr: {
    title: 'Une vitrine difficile à copier',
    body: 'Cette page de démonstration envoie des en-têtes de sécurité et renvoie vers l’original les visiteurs d’une copie non autorisée.',
    limit: 'Elle n’empêche personne de copier ce que le navigateur affiche.',
  },
};

export const pick = (languages = []) => (String(languages[0] ?? '').toLowerCase().startsWith('fr') ? 'fr' : 'en');
export const footerYear = (built, now = new Date()) => Math.max(Number(built) || 0, now.getFullYear());
