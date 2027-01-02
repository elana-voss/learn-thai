// The languages the app explains itself in. English is the text in the code, in words.js, own.js and the lessons. Every other
// language is a file in lang/ with the same texts in it (see "Languages" in METHOD.md). Whatever a file lacks stays English.
const LANG = {};
const Lang = (() => {
  // draft = not finished yet: only offered with ?try at the end of the address, and as long as it is chosen.
  const ALL = { en: { name: 'English', flag: 'england' }, de: { name: 'Deutsch', flag: 'germany' }, it: { name: 'Italiano', flag: 'italy' }, ja: { name: '日本語', flag: 'japan' }, th: { name: 'ไทย', flag: 'thailand' } };
  const i18n = I18next.createInstance(), loads = {};
  let last = 0;
  // English text is its own key, so only its forms for one thing have to be given.
  const ONE = { 'Review {{count}} words_one': 'Review 1 word', 'It begins with {{count}} words from before._one': 'It begins with 1 word from before.', 'Review {{count}} more_one': 'Review 1 more' };
  i18n.init({ lng: 'en', fallbackLng: 'en', initAsync: false, showSupportNotice: false, keySeparator: false, nsSeparator: false, interpolation: { escapeValue: false }, resources: { en: { translation: ONE } } });

  const words = { ...WORDS, ...NAMES }, english = Object.fromEntries(Object.entries(words).map(([id, { en, look, tile }]) => [id, { en, look, tile }]));
  const own = Object.fromEntries(Object.entries(OWN).map(([kind, all]) => [kind, { ...all }]));
  // For Thai people who check the app: only the texts of the app are translated, a meaning is the spoken Thai itself, in Thai writing.
  const isThai = () => i18n.language === 'th';
  const fill = () => {
    const L = LANG[i18n.language] || {};
    for (const [id, w] of Object.entries(words)) {
      const { means, look, tile } = isThai() ? { means: w.th, tile: w.th } : L.words?.[id] || {}, e = english[id];
      w.en = means ?? e.en; w.look = look ?? e.look; if (e.tile) w.tile = tile ?? e.tile;
    }
    for (const kind in own) for (const [id, o] of Object.entries(own[kind])) {
      const x = isThai() ? { en: words[o.is || id].th, a: kind === 'job' ? (o.use || ['be', o.is || id]).map(w => words[w].th).join('') : undefined } : L.own?.[kind]?.[id], mine = OWN[kind][id] = x ? { ...o, a: undefined, label: undefined, ...x } : { ...o }; // no English forms in another language
      if (!o.is) { words[id].en = mine.en; words[id].look = kind === 'job' ? T('A person at work: {{name}}', { name: mine.en }) : T('A flag: {{name}}', { name: mine.en }); }
    }
    document.documentElement.lang = i18n.language; document.title = T('Learn Thai');
  };
  const load = id => loads[id] ??= new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = `lang/${id}.js`; s.onload = done; s.onerror = () => { s.remove(); delete loads[id]; fail(); };
    document.head.append(s);
  });
  const offered = chosen => Object.keys(ALL).filter(id => !ALL[id].draft || id === chosen || new URLSearchParams(location.search).has('try'));
  return {
    offered, name: id => ALL[id].name, flag: id => `<svg class="flag" viewBox="18 45 164 109.3" aria-hidden="true">${FLAG[ALL[id].flag]}</svg>`,
    get now() { return i18n.language; },
    /* Changes to this language, or without a choice to the first one of the device that is offered. Resolves true when it is in place,
       false if its file could not be loaded, and nothing if it came too late: another one was chosen meanwhile, or it isn't wanted any more. */
    async use(chosen, wanted = () => true) {
      const me = ++last;
      const all = offered(chosen), id = all.includes(chosen) ? chosen : navigator.languages.map(x => x.split('-')[0].replace('gsw', 'de')).find(x => all.includes(x)) || 'en';
      if (id !== 'en') {
        try { await load(id); } catch { return me === last && wanted() ? false : undefined; }
        if (me !== last || !wanted()) return;
        i18n.addResourceBundle(id, 'translation', LANG[id].ui);
      }
      i18n.changeLanguage(id); fill(); // the texts are there, so it changes at once
      return true;
    },
    /* A lesson with its sentences in this language. Where the same Thai has two meanings in a lesson, the English tells them apart. */
    lesson(l) {
      const all = isThai() ? {} : LANG[i18n.language]?.lessons?.[l.id]; if (!all) return l;
      const go = x => Array.isArray(x) ? x.map(go) : !x || typeof x !== 'object' ? x
        : { ...Object.fromEntries(Object.entries(x).map(([k, y]) => [k, go(y)])), ...(x.th && x.en && { en: isThai() ? x.th : all[`${x.th}|${x.en}`] ?? all[x.th] ?? x.en }) };
      return go(l);
    },
    list: all => new Intl.ListFormat(i18n.language, { type: i18n.language === 'ja' ? 'conjunction' : 'unit' }).format(all), // in English a, b, c
    t: (text, values) => i18n.t(text, values)
  };
})();
// Every text on the screen goes through T, written out as it is in English: that is how tools/lang.mjs finds it.
function T(text, values) { return Lang.t(text, values); }
