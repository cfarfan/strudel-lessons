// Step 5: Notes
window.LESSONS.push({
  id: 'note-names-and-numbers',
  step: 5,
  title: 'Letters and numbers name the same keys',
  summary: 'Mara needs a bass line, so she learns the two ways to name a piano key in Strudel: a letter with an octave, or a number where +1 is the next key and +12 is one octave up.',
  code: { js: `
    // note("c3 eb3 g3")    letters: c, e flat and g in octave 3 //@letters
    // note("48 51 55")     the same three keys, as numbers //@numbers
    note("c2 c3 eb2 g2")   // Mara's bass line //@bass
  ` },
  groups: [
    { id: 'cyc', label: 'one cycle = 2 s', x: 312, y: 85, w: 376, h: 120 },
  ],
  nodes: [
    { id: 'editor', label: 'Code editor', sub: 'note("c3 eb3 g3")', kind: 'app', icon: 'code', tag: 'REPL', x: 130, y: 150, w: 220 },
    { id: 'n1', label: 'c3', sub: '0.67 s', kind: 'cell', x: 380, y: 150, w: 100 },
    { id: 'n2', label: 'eb3', sub: '0.67 s', kind: 'cell', x: 500, y: 150, w: 100 },
    { id: 'n3', label: 'g3', sub: '0.67 s', kind: 'cell', x: 620, y: 150, w: 100 },
    { id: 'out', label: 'Speakers', sub: 'three pitches', kind: 'infra', icon: 'speaker', tag: 'audio', x: 850, y: 150, w: 170 },
    { id: 'a3', label: 'a3', sub: '57 · 220 Hz', kind: 'cell', x: 280, y: 320, w: 130, appear: 3, hide: 5 },
    { id: 'a4', label: 'a4', sub: '69 · 440 Hz', kind: 'cell', x: 480, y: 320, w: 130, appear: 3, hide: 5 },
    { id: 'a5', label: 'a5', sub: '81 · 880 Hz', kind: 'cell', x: 680, y: 320, w: 130, appear: 3, hide: 5 },
    { id: 'b1', label: 'c2', sub: '36', kind: 'cell', x: 300, y: 320, w: 100, appear: 5 },
    { id: 'b2', label: 'c3', sub: '48', kind: 'cell', x: 430, y: 320, w: 100, appear: 5 },
    { id: 'b3', label: 'eb2', sub: '39', kind: 'cell', x: 560, y: 320, w: 100, appear: 5 },
    { id: 'b4', label: 'g2', sub: '43', kind: 'cell', x: 690, y: 320, w: 100, appear: 5 },
    { id: 'rule', label: 'Reading a note', sub: 'letter, then b (flat) or # (sharp), then the octave', kind: 'note', x: 480, y: 460, w: 440, appear: 1 },
  ],
  edges: [
    { id: 'e-n', from: 'editor', to: 'n1' },
    { id: 'n-o', from: 'n3', to: 'out' },
    { id: 'a-a', from: 'a3', to: 'a4', label: '+12', appear: 3, hide: 5 },
    { id: 'a-b', from: 'a4', to: 'a5', label: '+12', appear: 3, hide: 5 },
    { id: 'e-b', from: 'editor', to: 'b1', appear: 5 },
    { id: 'b-o', from: 'b4', to: 'out', appear: 5 },
  ],
  steps: [
    {
      title: 'A bass line needs pitch',
      text: [
        'Mara\'s drums are running. Now she wants a bass line, and a drum name like <code>bd</code> has no pitch to choose.',
        '<code>note("c3 eb3 g3")</code> plays three <b>notes</b>: each one is a key of the piano. Three notes share the 2 s cycle, so each lasts about 0.67 s.',
      ],
      focus: ['editor', 'n1', 'n2', 'n3', 'out', 'e-n', 'n-o', 'cyc'],
      flows: [{ edge: 'e-n', label: 'c3 eb3 g3' }, { edge: 'n-o', label: 'pitch', tone: 'info', delay: 0.9 }],
      metrics: [{ label: 'Notes per cycle', value: '3' }, { label: 'Each note', value: '0.67 s', tone: 'info' }],
      code: 'letters',
    },
    {
      title: 'A letter, then an octave',
      text: [
        'A note name is a letter from a to g, then a number: the <b>octave</b>, which says how high on the piano. <code>c3</code> is the c in octave 3.',
        'A <code>b</code> after the letter means flat, one key lower: <code>eb3</code> is e flat. A <code>#</code> means sharp, one key higher.',
      ],
      focus: ['n1', 'n2', 'n3', 'rule'],
      subs: { n1: 'c', n2: 'e flat', n3: 'g' },
      metrics: [{ label: 'Octave', value: '3', tone: 'info' }, { label: 'eb', value: 'e flat' }],
      states: { n2: 'pulse' },
      code: 'letters',
    },
    {
      title: 'Every key also has a number',
      text: [
        'The same keys have numbers, called <b>MIDI numbers</b>: c3 is 48, eb3 is 51, g3 is 55. <code>note("48 51 55")</code> plays exactly the same three notes.',
        'Adding 1 moves to the next piano key, black keys included. From c3 to eb3 is 3 keys: 48 + 3 = 51.',
      ],
      focus: ['editor', 'n1', 'n2', 'n3', 'rule', 'e-n'],
      subs: { editor: 'note("48 51 55")', n1: '48', n2: '51', n3: '55', rule: 'number + 1 = the next piano key, black keys included' },
      flows: [{ edge: 'e-n', label: '48 51 55' }],
      states: { n1: 'good', n2: 'good', n3: 'good' },
      metrics: [{ label: 'c3', value: '48' }, { label: 'eb3', value: '48 + 3 = 51', tone: 'info' }, { label: 'g3', value: '48 + 7 = 55', tone: 'info' }],
      takeaway: 'Letters or numbers: two names for the same keys.',
      code: 'numbers',
    },
    {
      title: '+12 is one octave: double the frequency',
      text: [
        'Add 12 and you land on the same letter, one octave up. The note a3 is number 57, a4 is 69, a5 is 81.',
        'Each note is a vibration with a <b>frequency</b>, counted in Hz (times per second). One octave up doubles it: 220 Hz, 440 Hz, 880 Hz.',
      ],
      focus: ['a3', 'a4', 'a5', 'a-a', 'a-b', 'rule'],
      subs: { rule: '+12 = one octave up = double the frequency' },
      flows: [{ edge: 'a-a' }, { edge: 'a-b', delay: 0.9 }],
      metrics: [{ label: 'a3', value: '220 Hz' }, { label: 'a4', value: '440 Hz', tone: 'info' }, { label: 'a5', value: '880 Hz', tone: 'info' }],
    },
    {
      title: 'No octave written means octave 3',
      text: [
        'Mara gets lazy and types <code>note("c eb g")</code>, without octaves. It sounds the same as before.',
        'A letter alone gets the <b>default octave</b>, which is 3. So <code>c</code> is c3, number 48. She only writes the octave when she wants a different one.',
      ],
      focus: ['editor', 'n1', 'n2', 'n3', 'rule', 'e-n'],
      subs: { editor: 'note("c eb g")', n1: 'c = c3', n2: 'eb = eb3', n3: 'g = g3', rule: 'no octave written = octave 3' },
      flows: [{ edge: 'e-n', label: 'c eb g' }],
      states: { n1: 'pulse', n2: 'pulse', n3: 'pulse' },
      code: 'letters',
    },
    {
      title: 'Mara\'s bass line',
      text: [
        'A bass lives low, so Mara writes <code>note("c2 c3 eb2 g2")</code>. Four notes, 0.5 s each.',
        'The first two are the same letter one octave apart: c2 is 36 and c3 is 48, a jump of 12. That <b>octave jump</b> gives the line its bounce.',
      ],
      focus: ['editor', 'b1', 'b2', 'b3', 'b4', 'out', 'e-b', 'b-o', 'rule'],
      subs: { editor: 'note("c2 c3 eb2 g2")', out: 'a low bass line', rule: 'c2 = 36, c3 = 48: same letter, 12 keys apart' },
      flows: [{ edge: 'e-b', label: 'c2 c3 eb2 g2' }, { edge: 'b-o', label: 'bass', tone: 'good', delay: 0.9 }],
      states: { b1: 'good', b2: 'good' },
      metrics: [{ label: 'Notes per cycle', value: '4' }, { label: 'Each note', value: '0.5 s', tone: 'info' }],
      takeaway: 'Letter + octave, or a number. +1 is the next key, +12 is one octave up.',
      code: 'bass',
    },
  ],
  quiz: [
    {
      q: 'A friend sends Mara the line note("60 64 67"). Which letters play the same three notes?',
      options: ['c4 e4 g4', 'c3 e3 g3', 'c5 e5 g5', 'c4 eb4 g4'],
      answer: 0,
      why: 'c3 is 48 and +12 is one octave up, so 60 is c4. Then 64 is 4 keys above c4 (e4) and 67 is 7 keys above (g4).',
    },
    {
      q: 'The note a3 vibrates at 220 Hz. What is the frequency of a2, one octave lower?',
      options: ['110 Hz', '208 Hz', '219 Hz', '440 Hz'],
      answer: 0,
      why: 'One octave up doubles the frequency, so one octave down halves it: 220 / 2 = 110 Hz.',
    },
  ],
  readMore: [
    { title: 'Workshop: First Notes', url: 'https://strudel.cc/workshop/first-notes/' },
    { title: 'Understanding pitch', url: 'https://strudel.cc/understand/pitch/' },
  ],
});
