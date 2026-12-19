// Step 6: Scales and chords
window.LESSONS.push({
  id: 'scale-degrees-cannot-be-wrong',
  step: 6,
  title: 'Count steps in a scale and no note is wrong',
  summary: 'Mara guesses note numbers for her melody and one clashes with the bass. Counting positions in a scale instead means every number she types fits the key.',
  code: { js: `
    // note("60 62 64 67")   guessing: 64 is e4, outside C minor //@guess
    n("0 2 4 7")             // positions in the scale, counted from 0 //@n
      .scale("C4:minor")     // the scale: c d eb f g ab bb //@scale
      .s("piano")            // played on a piano //@piano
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
