// Word memory: when each word should come back. One record per word, for the whole course.
// Scheduling is done by FSRS (lib/ts-fsrs.js). Everything is counted in whole local days.
const Memory = (() => {
  const { fsrs, createEmptyCard, Rating } = FSRS;
  const MOST = 30; // words in one review, about three minutes
  const scheduler = fsrs({ request_retention: 0.8, enable_short_term: false, enable_fuzz: false });
  const DAY = 86400000;
  // Days since 1970 on the learner's own calendar, so neither the hour nor daylight saving matters.
  const dayOf = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
  const date = day => new Date(day * DAY);

  // A record: since = day it was taught, last = day of the last answer that counted, due = day it should come back,
  // again = missed since then, card = what FSRS needs.
  let words = {}, changed = () => {};
  const use = (store, save) => { words = store; changed = save; };

  // A lesson has taught these words. Their first real test comes in the next lesson or on the next day.
  function teach(ids, missed = [], day = dayOf()) {
    for (const id of ids) words[id] ??= { since: day, last: null, due: day + 1, again: missed.includes(id), card: null };
    changed();
  }
  // Only the first answer to a word on each day counts. Later ones are practice.
  function answer(id, right, day = dayOf()) {
    const w = words[id];
    if (!w) return;
    if (w.last === null || day > w.last) {
      const old = w.card ? { ...w.card, due: date(w.due), last_review: date(w.last) } : createEmptyCard(date(day));
      const { due, last_review, ...card } = scheduler.next(old, date(day), right ? Rating.Good : Rating.Again).card;
      Object.assign(w, { last: day, due: Math.max(day + 1, Math.round(due / DAY)), card });
    }
    w.again = !right;
    changed();
  }
  // Missed outside a review, for example while building a sentence: ask it again soon, but don't grade it.
  function miss(id) { if (words[id]) { words[id].again = true; changed(); } }

  const chance = (w, day) => w.card ? scheduler.retrievability({ ...w.card, due: date(w.due), last_review: date(w.last) }, date(day)) : 0;
  // What to ask now, the most forgotten first. A new lesson also asks what the last one taught, even on the same day.
  function due({ lesson = false, day = dayOf() } = {}) {
    return Object.keys(words).filter(id => {
      const w = words[id];
      return w.due <= day || (lesson && w.last !== day && w.card === null) || (lesson && w.again);
    }).map(id => [words[id].again ? -1 : chance(words[id], day), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }
  // The next day on which something is due, or null.
  const next = () => Object.values(words).reduce((d, w) => d === null || w.due < d ? w.due : d, null);
  return { MOST, next, use, teach, answer, miss, due, chance: (id, day = dayOf()) => words[id] ? chance(words[id], day) : 0, dayOf };
})();
