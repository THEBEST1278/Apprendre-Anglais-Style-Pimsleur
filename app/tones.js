// English stress and tricky sounds, for the Stress page (Sounds › Stress), Listen › Hear the stress and
// Listen › Tricky sounds.
// 
// Every English word of two syllables or more has a strong syllable: longer, higher and clearer. The others
// shrink, and their vowel becomes a short weak sound. Sometimes the stress changes the meaning: a RE-cord, to re-CORD.
// 
//   check(word)        a word's stress: its syllables, which is strong, and how it is said
//   CHART              words of two, three and four syllables, by strong syllable
//   CONTRASTS          words that differ only in stress
//   CHANGES            sounds not said the way they are written, with examples
//   SOUNDS, KINDS      pairs of words that differ in one sound, chosen for French ears
// 
// Syllables and stress come from the CMU Pronouncing Dictionary (tools/pron.py). A native speaker should check
// every word (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'première', 2: 'deuxième', 3: 'troisième', 4: 'quatrième', 5: 'cinquième', 6: 'sixième' };
  const LABEL = { 1: 'Forte : la 1re', 2: 'Forte : la 2e', 3: 'Forte : la 3e', 4: 'Forte : la 4e' };
  const SHORT = { 1: '1re', 2: '2e', 3: '3e', 4: '4e' };
  const TONE_NAMES = { 1: 'première syllabe', 2: 'deuxième syllabe', 3: 'troisième syllabe', 4: 'quatrième syllabe' };
  const TONE_HOW = { 1: 'la première syllabe est la plus forte', 2: 'la deuxième syllabe est la plus forte', 3: 'la troisième syllabe est la plus forte', 4: 'la quatrième syllabe est la plus forte' };
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // The stress of a word, or of a word after a, an, the or to (a record, to record: the verb has the verb's
  // stress). Null for anything that is not one word.
  function check(word) {
    const t = String(word || '').trim().replace(/[.!?,]+$/, '');
    const m = t.match(/^(a|an|the|to)\s+(\S+)$/i);
    const verb = !!m && /^to$/i.test(m[1]);
    const w = (m ? m[2] : t).replace(LANG.notLetters, '');
    if (!w || /\s/.test(m ? m[2] : t)) return null;
    const parts = LANG.syllables(w, verb);
    if (!parts.length) return null;
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(Math.min(k + 1, 4));
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = syls.map(s => (s.stressed && n > 1 ? LANG.caps(s.text) : s.text)).join('-');
    a.why = n < 2
      ? "Une seule syllabe : pas de choix, c'est elle la forte."
      : `${n} syllabes (${parts.map(s => s.ch).join('·')}) : la plus forte est la ${ORD[k + 1]}, ${parts[k].ch}. On dit à peu près ${a.sound} : seule la syllabe forte s'entend en entier.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllabes', '3 syllabes', '4 syllabes'],
    cols: [
      { key: '1', label: '1re', sub: 'forte : la première' },
      { key: '2', label: '2e', sub: 'forte : la deuxième' },
      { key: '3', label: '3e', sub: 'forte : la troisième' },
      { key: '4', label: '4e', sub: 'forte : la quatrième' },
    ],
    rows: {
      '2 syllabes': { 1: [W('water', null, 'eau'), W('coffee', null, 'café')], 2: [W('hotel', null, 'hôtel'), W('guitar', null, 'guitare')], 3: [], 4: [] },
      '3 syllabes': { 1: [W('family', null, 'famille'), W('yesterday', null, 'hier')], 2: [W('tomorrow', null, 'demain'), W('computer', null, 'ordinateur')], 3: [W('afternoon', null, 'après-midi'), W('Japanese', null, 'japonais')], 4: [] },
      '4 syllabes': { 1: [W('television', null, 'télévision')], 2: [W('photographer', null, 'photographe')], 3: [W('education', null, 'éducation'), W('information', null, 'information')], 4: [W('misunderstand', null, 'mal comprendre')] },
    },
  };

  // Words that differ only in stress: the noun is strong at the start, the verb at the end. And the numbers in
  // -teen and -ty.
  const CONTRASTS = [
    { key: 'record', title: 'a RE-cord ou to re-CORD', note: 'un disque, un record : RÈ-keurd. Enregistrer : ri-KORD.', words: [W('a record', null, 'un disque ; un record'), W('to record', LANG.word('to') + ' ' + LANG.word('record', true), 'enregistrer')] },
    { key: 'present', title: 'a PRE-sent ou to pre-SENT', note: 'Un cadeau : PRÈ-zeunnt. Présenter : pri-ZÈNNT.', words: [W('a present', null, 'un cadeau'), W('to present', LANG.word('to') + ' ' + LANG.word('present', true), 'présenter')] },
    { key: 'object', title: 'an OB-ject ou to ob-JECT', note: 'Un objet : ÂB-djèkt. S\'opposer : eub-DJÈKT.', words: [W('an object', null, 'un objet'), W('to object', LANG.word('to') + ' ' + LANG.word('object', true), 's\'opposer')] },
    { key: 'desert', title: 'a DE-sert ou to de-SERT', note: 'Un désert : DÈ-zeurt. Abandonner : di-ZEURT. (Le dessert se dit aussi di-ZEURT.)', words: [W('a desert', null, 'un désert'), W('to desert', LANG.word('to') + ' ' + LANG.word('desert', true), 'abandonner')] },
    { key: 'project', title: 'a PRO-ject ou to pro-JECT', note: 'Un projet : PRÂ-djèkt. Projeter : preu-DJÈKT.', words: [W('a project', null, 'un projet'), W('to project', LANG.word('to') + ' ' + LANG.word('project', true), 'projeter')] },
    { key: 'increase', title: 'an IN-crease ou to in-CREASE', note: 'Une augmentation : INN-kriiss. Augmenter : inn-KRIISS.', words: [W('an increase', null, 'une augmentation'), W('to increase', LANG.word('to') + ' ' + LANG.word('increase', true), 'augmenter')] },
    { key: 'permit', title: 'a PER-mit ou to per-MIT', note: 'Un permis : PEUR-mit. Permettre : peur-MIT.', words: [W('a permit', null, 'un permis'), W('to permit', LANG.word('to') + ' ' + LANG.word('permit', true), 'permettre')] },
    { key: 'thirteen', title: 'thir-TEEN ou THIR-ty', note: 'Treize a la force à la fin, trente au début. C\'est ainsi qu\'on les distingue, surtout pour les prix et les heures.', words: [W('thirteen', null, 'treize'), W('thirty', null, 'trente')] },
    { key: 'fourteen', title: 'four-TEEN ou FOR-ty', note: 'Quatorze : for-TIINN. Quarante : FOR-ti.', words: [W('fourteen', null, 'quatorze'), W('forty', null, 'quarante')] },
    { key: 'fifteen', title: 'fif-TEEN ou FIF-ty', note: 'Quinze : fif-TIINN. Cinquante : FIF-ti.', words: [W('fifteen', null, 'quinze'), W('fifty', null, 'cinquante')] },
    { key: 'sixteen', title: 'six-TEEN ou SIX-ty', note: 'Seize : sik-STIINN. Soixante : SIK-sti.', words: [W('sixteen', null, 'seize'), W('sixty', null, 'soixante')] },
  ];

  // Sounds not said the way they are written: one card each on the Stress page.
  const CHANGES = [
    { key: 'schwa', title: 'Les voyelles sans force rétrécissent', note: 'Hors de la syllabe forte, presque toute voyelle devient un petit e muet : banana se dit beu-NA-neu, about eu-BAOUT. Le français donne le même poids à chaque syllabe ; l\'anglais, non. C\'est ce qui change le plus ton accent.',
      words: [W('banana', null, 'une banane'), W('about', null, 'au sujet de, environ'), W('today', null, 'aujourd\'hui'), W('problem', null, 'problème')] },
    { key: 'flap', title: 'Le t entre deux voyelles est très rapide', note: 'En anglais américain, un t entre deux voyelles est un coup de langue très bref, presque un d : water, better, city.',
      words: [W('water', null, 'eau'), W('better', null, 'meilleur, mieux'), W('city', null, 'ville'), W('party', null, 'fête')] },
    { key: 'gonna', title: 'going to, want to : gonna, wanna', note: 'Quand on parle vite, going to devient gonna, et want to devient wanna. On ne l\'écrit pas ainsi, mais on l\'entend tout le temps.',
      words: [W('I\'m going to go.', null, 'je vais y aller'), W('I want to eat.', null, 'je veux manger')] },
    { key: 'can', title: 'can et can\'t', note: 'Dans une phrase, can est court et faible, presque k\'n ; can\'t est long et fort, et son t s\'entend à peine. Écoute la voyelle.',
      words: [W('I can go.', null, 'je peux y aller'), W('I can\'t go.', null, 'je ne peux pas y aller')] },
    { key: 'linking', title: 'Les mots se lient', note: 'Une consonne finale se colle à la voyelle du mot suivant, comme dans les liaisons du français : an apple, turn it off, come in.',
      words: [W('an apple', null, 'une pomme'), W('Turn it off.', null, 'éteins-le'), W('Come in.', null, 'entre')] },
    { key: 'ed', title: 'Le -ed n\'est presque jamais une syllabe', note: 'worked n\'a qu\'une syllabe, weurkt ; played aussi, pléid. Le -ed ne s\'entend comme syllabe qu\'après t ou d : WONN-tid.',
      words: [W('worked', null, 'travaillé'), W('played', null, 'joué'), W('wanted', null, 'voulu')] },
    { key: 'silent', title: 'Les lettres muettes', note: 'Beaucoup de mots ont des lettres muettes : le gh de night, le k de know, le w de write, le l de walk, le b de climb.',
      words: [W('night', null, 'nuit'), W('know', null, 'savoir'), W('write', null, 'écrire'), W('walk', null, 'marcher')] },
    { key: 'th', title: 'the devant une voyelle', note: 'the se dit avec un e muet devant une consonne (the car), et avec un i devant une voyelle (the apple).',
      words: [W('the car', null, 'la voiture'), W('the apple', null, 'la pomme')] },
  ];

  // Pairs that differ in one sound, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'sheep', kind: 'i', title: 'sheep ou ship', words: [W('sheep', null, 'mouton'), W('ship', null, 'bateau')] },
    { key: 'leave', kind: 'i', title: 'leave ou live', words: [W('leave', null, 'partir'), W('live', null, 'habiter')] },
    { key: 'seat', kind: 'i', title: 'seat ou sit', words: [W('seat', null, 'siège'), W('sit', null, 's\'asseoir')] },
    { key: 'feel', kind: 'i', title: 'feel ou fill', words: [W('feel', null, 'sentir'), W('fill', null, 'remplir')] },
    { key: 'full', kind: 'u', title: 'full ou fool', words: [W('full', null, 'plein'), W('fool', null, 'idiot')] },
    { key: 'think', kind: 'th', title: 'think ou sink', words: [W('think', null, 'penser'), W('sink', null, 'évier')] },
    { key: 'three', kind: 'th', title: 'three ou tree', words: [W('three', null, 'trois'), W('tree', null, 'arbre')] },
    { key: 'thank', kind: 'th', title: 'thank ou tank', words: [W('thank', null, 'remercier'), W('tank', null, 'réservoir')] },
    { key: 'they', kind: 'th', title: 'they ou day', words: [W('they', null, 'ils, elles'), W('day', null, 'jour')] },
    { key: 'mouth', kind: 'th', title: 'mouth ou mouse', words: [W('mouth', null, 'bouche'), W('mouse', null, 'souris')] },
    { key: 'hold', kind: 'h', title: 'hold ou old', words: [W('hold', null, 'tenir'), W('old', null, 'vieux')] },
    { key: 'hair', kind: 'h', title: 'hair ou air', words: [W('hair', null, 'cheveux'), W('air', null, 'air')] },
    { key: 'heat', kind: 'h', title: 'heat ou eat', words: [W('heat', null, 'chaleur'), W('eat', null, 'manger')] },
    { key: 'hate', kind: 'h', title: 'hate ou eight', words: [W('hate', null, 'détester'), W('eight', null, 'huit')] },
    { key: 'chair', kind: 'sh', title: 'chair ou share', words: [W('chair', null, 'chaise'), W('share', null, 'partager')] },
    { key: 'watch', kind: 'sh', title: 'watch ou wash', words: [W('watch', null, 'montre ; regarder'), W('wash', null, 'laver')] },
    { key: 'cheap', kind: 'sh', title: 'cheap ou sheep', words: [W('cheap', null, 'bon marché'), W('sheep', null, 'mouton')] },
    { key: 'cat', kind: 'a', title: 'cat ou cut', words: [W('cat', null, 'chat'), W('cut', null, 'couper')] },
    { key: 'hat', kind: 'a', title: 'hat ou hot', words: [W('hat', null, 'chapeau'), W('hot', null, 'chaud')] },
    { key: 'bad', kind: 'a', title: 'bad ou bed', words: [W('bad', null, 'mauvais'), W('bed', null, 'lit')] },
    { key: 'man', kind: 'a', title: 'man ou men', words: [W('man', null, 'homme'), W('men', null, 'hommes')] },
    { key: 'walk', kind: 'er', title: 'walk ou work', words: [W('walk', null, 'marcher'), W('work', null, 'travailler')] },
  ];
  const KINDS = { i: 'i long ou i court', u: 'ou long ou ou court', th: 'th ou s, t, d', h: 'avec ou sans h', sh: 'ch ou sh', a: 'a, e, o, u', er: 'al ou or' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
