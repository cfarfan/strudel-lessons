// Step 6: Scales and chords
window.LESSONS.push({
  id: 'scale-degrees-cannot-be-wrong',
  step: 6,
  title: 'Count steps in a scale and no note is wrong',
  summary: 'Mara guesses note numbers for her melody and one clashes with the bass. Counting positions in a scale instead means every number she types fits the key.',
  code: { js: `
    // note("60 62 64 67")  guessing: 64 is e4, outside C minor //@guess
    n("0 2 4 7")          // positions in the scale, from 0 //@n
      .scale("C4:minor")  // the scale: c d eb f g ab bb //@scale
      .s("piano")         // played on a piano //@piano
  ` },
  groups: [
    { id: 'row', label: 'the scale, position by position', x: 40, y: 270, w: 880, h: 135, appear: 1 },
  ],
  nodes: [
    { id: 'nums', label: 'Melody', sub: 'note("60 62 64 67")', kind: 'data', icon: 'list', tag: 'pattern', x: 140, y: 120, w: 220 },
    { id: 'scale', label: '.scale(name)', sub: 'name: "C4:minor"', kind: 'service', icon: 'scale', tag: 'function', x: 480, y: 120, w: 240, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'over the bass', kind: 'infra', icon: 'speaker', tag: 'audio', x: 830, y: 120, w: 180 },
    { id: 'k0', label: '0', sub: 'c4', kind: 'cell', x: 102, y: 340, w: 84, appear: 1 },
    { id: 'k1', label: '1', sub: 'd4', kind: 'cell', x: 210, y: 340, w: 84, appear: 1 },
    { id: 'k2', label: '2', sub: 'eb4', kind: 'cell', x: 318, y: 340, w: 84, appear: 1 },
    { id: 'k3', label: '3', sub: 'f4', kind: 'cell', x: 426, y: 340, w: 84, appear: 1 },
    { id: 'k4', label: '4', sub: 'g4', kind: 'cell', x: 534, y: 340, w: 84, appear: 1 },
    { id: 'k5', label: '5', sub: 'ab4', kind: 'cell', x: 642, y: 340, w: 84, appear: 1 },
    { id: 'k6', label: '6', sub: 'bb4', kind: 'cell', x: 750, y: 340, w: 84, appear: 1 },
    { id: 'k7', label: '7', sub: 'c5', kind: 'cell', x: 858, y: 340, w: 84, appear: 1 },
  ],
  edges: [
    { id: 'n-o', from: 'nums', to: 'out', hide: 1 },
    { id: 'n-s', from: 'nums', to: 'scale', appear: 1 },
    { id: 's-o', from: 'scale', to: 'out', appear: 1 },
  ],
  steps: [
    {
      title: 'The trap: guessing note numbers',
      text: [
        'Mara wants a melody over her bass. She guesses numbers: <code>note("60 62 64 67")</code>. Three notes are fine, but 64 is e4, and her bass plays e flat.',
        'The two rub against each other. Her track is in the <b>key</b> of C minor, and e is not one of its notes.',
      ],
      focus: ['nums', 'out', 'n-o'],
      flows: [{ edge: 'n-o', label: '60 62', tone: 'good' }, { edge: 'n-o', label: '64 = e4', tone: 'bad', delay: 0.8 }],
      states: { out: 'bad' },
      callout: { node: 'out', text: 'e4 against the bass eb: a clash', below: true },
      metrics: [{ label: 'Notes in key', value: '3 of 4', tone: 'bad' }],
      code: 'guess',
    },
    {
      title: 'A scale is the list of notes that fit',
      text: [
        'A <b>scale</b> is a short list of notes that sound good together. C minor has 7: c, d, e flat, f, g, a flat, b flat. After them comes c again, one octave up.',
        'In Strudel you name it: <code>.scale("C4:minor")</code>. The 4 is the octave where the list starts.',
      ],
      focus: ['scale', 'row', 'k0', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7'],
      states: { scale: 'pulse' },
      metrics: [{ label: 'Notes in C minor', value: '7', tone: 'info' }],
      code: 'scale',
    },
    {
      title: 'n counts positions, starting at 0',
      text: [
        'Now Mara writes positions instead of piano keys: <code>n("0 2 4 7")</code>. Each number is a <b>position in the scale</b>, counted from 0.',
        'Position 0 is c4, 2 is eb4, 4 is g4, and 7 is c5. Four notes, 0.5 s each, all in the key.',
      ],
      focus: ['nums', 'scale', 'out', 'n-s', 's-o', 'k0', 'k2', 'k4', 'k7'],
      subs: { nums: 'n("0 2 4 7")', out: 'c4 eb4 g4 c5' },
      flows: [{ edge: 'n-s', label: '0 2 4 7' }, { edge: 's-o', label: 'c eb g c', tone: 'good', delay: 0.9 }],
      states: { k0: 'good', k2: 'good', k4: 'good', k7: 'good', out: 'good' },
      metrics: [{ label: 'Positions', value: '0 2 4 7' }, { label: 'Notes', value: 'c eb g c', tone: 'good' }, { label: 'Notes in key', value: '4 of 4', tone: 'good' }],
      takeaway: 'n picks a position, scale turns it into a note of the key.',
      code: ['n', 'scale'],
    },
    {
      title: 'Change a number: it still fits',
      text: [
        'She changes the 4 to a 5: <code>n("0 2 5 7")</code>. The third note moves from g4 to ab4, the next note of the list.',
        'Whatever number she types lands on a note of the scale, so there is <b>no wrong number</b>. She can improvise in front of an audience without fear.',
      ],
      focus: ['nums', 'scale', 'n-s', 'k0', 'k2', 'k5', 'k7'],
      subs: { nums: 'n("0 2 5 7")', out: 'c4 eb4 ab4 c5' },
      flows: [{ edge: 'n-s', label: '0 2 5 7' }],
      states: { k0: 'good', k2: 'good', k5: 'pulse', k7: 'good' },
      metrics: [{ label: 'Positions', value: '0 2 5 7' }, { label: 'Notes', value: 'c eb ab c', tone: 'good' }, { label: 'Notes in key', value: '4 of 4', tone: 'good' }],
      code: 'n',
    },
    {
      title: 'Change the scale: every note follows',
      text: [
        'Back to <code>"0 2 4 7"</code>. Now she changes only the name, to <code>.scale("C4:major")</code>. Three notes of the list change: e, a and b lose their flat.',
        'The same numbers now give c, e, g, c. That swap is the difference between <b>minor</b> (darker) and major (brighter).',
      ],
      focus: ['scale', 'out', 's-o', 'row', 'k0', 'k2', 'k4', 'k5', 'k6', 'k7'],
      subs: { nums: 'n("0 2 4 7")', out: 'c4 e4 g4 c5', scale: 'name: "C4:major"', k2: 'e4', k5: 'a4', k6: 'b4' },
      flows: [{ edge: 's-o', label: 'c e g c', tone: 'info' }],
      states: { k2: 'warn', k5: 'warn', k6: 'warn', scale: 'warn' },
      metrics: [{ label: 'Positions', value: '0 2 4 7' }, { label: 'In C major', value: 'c e g c', tone: 'info' }],
      code: 'scale',
    },
    {
      title: 'Mara\'s melody, in key',
      text: [
        'Her bass is in C minor, so Mara goes back to <code>"C4:minor"</code> and adds <code>.s("piano")</code> to play the melody with a piano <b>sample</b>.',
        'From now on she writes melodies as small numbers and lets the scale choose the piano keys.',
      ],
      focus: ['nums', 'scale', 'out', 'n-s', 's-o', 'k0', 'k2', 'k4', 'k7'],
      subs: { out: 'piano: c eb g c', scale: 'name: "C4:minor"', k2: 'eb4', k5: 'ab4', k6: 'bb4' },
      flows: [{ edge: 'n-s', label: '0 2 4 7' }, { edge: 's-o', label: 'c eb g c', tone: 'good', delay: 0.9 }],
      states: { k0: 'good', k2: 'good', k4: 'good', k7: 'good', out: 'good' },
      metrics: [{ label: 'Notes', value: 'c eb g c', tone: 'good' }, { label: 'Each note', value: '0.5 s', tone: 'info' }],
      takeaway: 'Write positions, name the scale once, and every note fits the key.',
      code: ['n', 'scale', 'piano'],
    },
  ],
  quiz: [
    {
      q: 'What does n("0 1 2").scale("C4:minor") play?',
      options: ['c4, d4, eb4', 'c4, c#4, d4', 'c4, d4, e4', 'c4, eb4, g4'],
      answer: 0,
      why: 'The numbers are positions in the scale, counted from 0. C minor starts c, d, e flat, so positions 0, 1, 2 are those three notes.',
    },
    {
      q: 'Tomorrow Mara plays with a friend whose track is in A minor. Her melody is n("0 2 4 7").scale("C4:minor"). What is the smallest change that makes it fit?',
      options: [
        'Change the scale name to "A4:minor" and keep the numbers',
        'Work out four new numbers and keep "C4:minor"',
        'Replace n(...) with note(...) and keep everything else',
      ],
      answer: 0,
      why: 'The numbers only say which positions to play. The scale decides which notes those positions are, so changing its name moves every note at once.',
    },
  ],
  readMore: [
    { title: 'Workshop: First Notes', url: 'https://strudel.cc/workshop/first-notes/' },
    { title: 'Tonal functions', url: 'https://strudel.cc/learn/tonal/' },
  ],
});

window.LESSONS.push({
  id: 'chords-by-name',
  step: 6,
  title: 'Name the chord, Strudel finds the notes',
  summary: 'Mara wants piano chords under her melody. Typing every note by hand works, but two chord names and one function give her the same thing with smooth changes.',
  code: { js: `
    // note("[c3,eb3,g3]")  a chord by hand: three notes at once //@hand
    chord("<Cm7 Fm7>")    // chord names, one per cycle //@names
      .voicing()          // names become notes, kept close //@voicing
      .s("piano")         // played on a piano //@piano
  ` },
  groups: [
    { id: 'g1', label: 'cycle 1 · Cm7', x: 300, y: 170, w: 160, h: 330, appear: 1 },
    { id: 'g2', label: 'cycle 2 · Fm7', x: 540, y: 170, w: 160, h: 330, appear: 1 },
  ],
  nodes: [
    { id: 'hand', label: 'By hand', sub: 'note("[c3,eb3,g3]")', kind: 'data', icon: 'list', tag: 'pattern', x: 140, y: 90, w: 220, hide: 1 },
    { id: 'names', label: 'Chord names', sub: 'chord("<Cm7 Fm7>")', kind: 'data', icon: 'list', tag: 'pattern', x: 140, y: 90, w: 220, appear: 1 },
    { id: 'voi', label: '.voicing()', sub: 'names become notes', kind: 'service', icon: 'zap', tag: 'function', x: 480, y: 90, w: 220, appear: 2 },
    { id: 'out', label: 'Speakers', sub: '3 notes at once', kind: 'infra', icon: 'speaker', tag: 'audio', x: 830, y: 90, w: 180 },

    { id: 'h3', label: 'g3', kind: 'cell', x: 480, y: 230, w: 120, hide: 1 },
    { id: 'h2', label: 'eb3', kind: 'cell', x: 480, y: 310, w: 120, hide: 1 },
    { id: 'h1', label: 'c3', kind: 'cell', x: 480, y: 390, w: 120, hide: 1 },

    { id: 'a4', label: 'bb', kind: 'cell', x: 380, y: 225, w: 120, appear: 1 },
    { id: 'a3', label: 'g', kind: 'cell', x: 380, y: 300, w: 120, appear: 1 },
    { id: 'a2', label: 'eb', kind: 'cell', x: 380, y: 375, w: 120, appear: 1 },
    { id: 'a1', label: 'c', kind: 'cell', x: 380, y: 450, w: 120, appear: 1 },
    { id: 'b4', label: 'eb', kind: 'cell', x: 620, y: 225, w: 120, appear: 1 },
    { id: 'b3', label: 'c', kind: 'cell', x: 620, y: 300, w: 120, appear: 1 },
    { id: 'b2', label: 'ab', kind: 'cell', x: 620, y: 375, w: 120, appear: 1 },
    { id: 'b1', label: 'f', kind: 'cell', x: 620, y: 450, w: 120, appear: 1 },
    { id: 'share', label: 'Shared notes', sub: 'c and eb are in both chords', kind: 'note', x: 830, y: 335, w: 200, appear: 3 },
  ],
  edges: [
    { id: 'h-o', from: 'hand', to: 'out', hide: 1 },
    { id: 'n-v', from: 'names', to: 'voi', appear: 2 },
    { id: 'v-o', from: 'voi', to: 'out', appear: 2 },
  ],
  steps: [
    {
      title: 'A chord is several notes at once',
      text: [
        'Mara wants harmony under her melody. A <b>chord</b> is several notes played at the same time.',
        'She already knows the tool: a comma plays things in parallel. <code>note("[c3,eb3,g3]")</code> stacks three notes, and all three sound together for the whole 2 s cycle.',
      ],
      focus: ['hand', 'h1', 'h2', 'h3', 'out', 'h-o'],
      flows: [{ edge: 'h-o', label: 'c3', duration: 1.8 }, { edge: 'h-o', label: 'eb3', tone: 'info', delay: 0, duration: 1.8, size: 8 }],
      states: { h1: 'good', h2: 'good', h3: 'good' },
      metrics: [{ label: 'Notes at once', value: '3' }, { label: 'They last', value: '2 s', tone: 'info' }],
      code: 'hand',
    },
    {
      title: 'Chords have names',
      text: [
        'Typing every note gets slow. Musicians use a <b>chord name</b> instead: a root letter plus a type. Cm7 means c, e flat, g, b flat. Fm7 means f, a flat, c, e flat.',
        '<code>chord("&lt;Cm7 Fm7&gt;")</code> names one chord per cycle: 2 s of Cm7, then 2 s of Fm7.',
      ],
      focus: ['names', 'g1', 'g2', 'a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4'],
      metrics: [{ label: 'Cm7', value: 'c eb g bb' }, { label: 'Fm7', value: 'f ab c eb' }, { label: 'Loop', value: '2 chords = 4 s', tone: 'info' }],
      code: 'names',
    },
    {
      title: '.voicing() turns names into notes',
      text: [
        'A name is not a sound yet. <code>.voicing()</code> looks each name up and hands the speakers real notes: the letters of Cm7 spread over the keyboard, then the letters of Fm7.',
        'Mara typed two short names. The <b>voicing function</b> chose every note for her.',
      ],
      focus: ['names', 'voi', 'out', 'n-v', 'v-o'],
      subs: { out: 'a full chord at once' },
      flows: [{ edge: 'n-v', label: 'Cm7' }, { edge: 'v-o', label: 'c eb g bb', tone: 'good', delay: 0.9 }],
      states: { voi: 'pulse', a1: 'good', a2: 'good', a3: 'good', a4: 'good' },
      metrics: [{ label: 'Typed', value: '2 names' }, { label: 'Played', value: '2 full chords', tone: 'good' }],
      takeaway: 'chord() names the chord. voicing() picks the notes.',
      code: ['names', 'voicing'],
    },
    {
      title: 'It keeps the notes close together',
      text: [
        'The same chord can be arranged many ways, low to high. One arrangement is called a <b>voicing</b>.',
        'For each chord, <code>.voicing()</code> picks an arrangement that stays in the same part of the keyboard, the way a pianist barely moves her hand. Here that is easy: both chords contain c and e flat.',
      ],
      focus: ['voi', 'a1', 'a2', 'b3', 'b4', 'share', 'g1', 'g2'],
      flows: [{ edge: 'n-v', label: 'Fm7' }, { edge: 'v-o', label: 'nearby notes', tone: 'good', delay: 0.9 }],
      states: { a1: 'good', a2: 'good', b3: 'good', b4: 'good' },
      metrics: [{ label: 'Shared notes', value: 'c, eb', tone: 'good' }, { label: 'Jumps', value: 'small', tone: 'good' }],
    },
    {
      title: 'Mara\'s chords',
      text: [
        'She adds <code>.s("piano")</code> and the chords join the track: Cm7 for one cycle, Fm7 for the next, around and around every 4 s.',
        'To try another <b>progression</b> (a row of chords) she only edits the names between the angle brackets.',
      ],
      focus: ['names', 'voi', 'out', 'n-v', 'v-o', 'g1', 'g2'],
      subs: { out: 'piano chords' },
      flows: [{ edge: 'n-v', label: 'Cm7' }, { edge: 'n-v', label: 'Fm7', tone: 'info', delay: 1.2 }, { edge: 'v-o', label: 'notes', tone: 'good', delay: 0.9 }],
      states: { out: 'good', a1: 'good', a2: 'good', a3: 'good', a4: 'good', b1: 'good', b2: 'good', b3: 'good', b4: 'good' },
      metrics: [{ label: 'Each chord', value: '2 s' }, { label: 'Loop', value: '4 s', tone: 'info' }],
      takeaway: 'Write chord names. Let voicing() choose nearby notes.',
      code: ['names', 'voicing', 'piano'],
    },
  ],
  quiz: [
    {
      q: 'What does note("[c3,e3,g3] [f3,a3,c4]") play in one 2 s cycle?',
      options: [
        'Two chords of three notes, 1 s each',
        'Six notes one after another, 0.33 s each',
        'All six notes together for 2 s',
        'One chord per cycle, so the loop lasts 4 s',
      ],
      answer: 0,
      why: 'Commas stack notes at the same time, and the two bracket groups are two slots in a row: 2 s / 2 = 1 s per chord.',
    },
    {
      q: 'Mara writes chord("<Cm7 Fm7 Gm7>").voicing(). What does .voicing() do for her?',
      options: [
        'Turns each name into notes, arranged so the chords stay close together',
        'Plays the notes of each chord one after another',
        'Makes all three chords sound in the same cycle',
      ],
      answer: 0,
      why: 'voicing() looks up each chord name and picks an arrangement of its notes around the same part of the keyboard, so little movement is needed between chords. The angle brackets still give one chord per cycle.',
    },
  ],
  readMore: [
    { title: 'Understanding voicings', url: 'https://strudel.cc/understand/voicings/' },
    { title: 'Tonal functions', url: 'https://strudel.cc/learn/tonal/' },
  ],
});
