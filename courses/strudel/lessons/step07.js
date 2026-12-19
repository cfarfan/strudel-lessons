// Step 7: Synths
window.LESSONS.push({
  id: 'waveforms-set-the-color',
  step: 7,
  title: 'The wave\'s shape is the sound\'s color',
  summary: 'Mara\'s bass plays without any sample. A synth draws a wave live, and choosing among four wave shapes takes the bass from soft to bright.',
  code: { js: `
    note("c2 c3 eb2 g2")                       // no sound named: a triangle wave //@note
      // .s("<sine triangle square sawtooth>")    audition: one shape per cycle //@audition
      .s("sawtooth")                           // Mara's pick: the brightest //@saw
  ` },
  groups: [
    { id: 'shapes', label: 'wave shapes', x: 40, y: 285, w: 880, h: 135, appear: 2 },
  ],
  nodes: [
    { id: 'pat', label: 'Bass line', sub: 'note("c2 c3 eb2 g2")', kind: 'data', icon: 'list', tag: 'pattern', x: 140, y: 110, w: 220 },
    { id: 'osc', label: 'Oscillator', sub: 'triangle wave', kind: 'model', icon: 'wave', tag: 'synth', x: 480, y: 110, w: 210 },
    { id: 'out', label: 'Speakers', sub: 'a soft bass', kind: 'infra', icon: 'speaker', tag: 'audio', x: 825, y: 110, w: 190 },
    { id: 'sine', label: 'sine', sub: 'pure', kind: 'cell', x: 150, y: 355, w: 170, appear: 2 },
    { id: 'tri', label: 'triangle', sub: 'soft · the default', kind: 'cell', x: 370, y: 355, w: 170, appear: 2 },
    { id: 'sq', label: 'square', sub: 'hollow', kind: 'cell', x: 590, y: 355, w: 170, appear: 2 },
    { id: 'saw', label: 'sawtooth', sub: 'brightest', kind: 'cell', x: 810, y: 355, w: 170, appear: 2 },
  ],
  edges: [
    { id: 'p-o', from: 'pat', to: 'osc' },
    { id: 'o-s', from: 'osc', to: 'out' },
    { id: 'e-sine', from: 'sine', to: 'osc', dashed: true, appear: 2 },
    { id: 'e-tri', from: 'tri', to: 'osc', dashed: true, appear: 2 },
    { id: 'e-sq', from: 'sq', to: 'osc', dashed: true, appear: 3 },
    { id: 'e-saw', from: 'saw', to: 'osc', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'A note with no sound still plays',
      text: [
        'Mara\'s bass line is <code>note("c2 c3 eb2 g2")</code>. She never named a sound, yet it plays, with a soft tone.',
        'When a note has no sound, Strudel uses a <b>synth</b>: a sound that is calculated live instead of read from a recording.',
      ],
      focus: ['pat', 'osc', 'out', 'p-o', 'o-s'],
      flows: [{ edge: 'p-o', label: 'c2' }, { edge: 'o-s', label: 'soft tone', tone: 'info', delay: 0.9 }],
      metrics: [{ label: 'Sound named', value: 'none', tone: 'warn' }, { label: 'Notes', value: '4 × 0.5 s' }],
      code: 'note',
    },
    {
      title: 'An oscillator repeats one small wave',
      text: [
        'The heart of the synth is an <b>oscillator</b>. It draws one small wave over and over, and the note says how often: for c2, about 65 times per second (65 Hz).',
        'There is no audio file, so there is nothing to download and nothing to wait for.',
      ],
      focus: ['osc', 'out', 'o-s'],
      subs: { osc: '65 waves per second' },
      flows: [{ edge: 'o-s', label: 'wave', count: 4, duration: 1.2 }],
      states: { osc: 'pulse' },
      metrics: [{ label: 'c2', value: '65 Hz', tone: 'info' }, { label: 'Files to download', value: '0', tone: 'good' }],
      code: 'note',
    },
    {
      title: 'Round shapes sound mellow',
      text: [
        'The shape of that wave is the color of the sound. A <b>sine</b> is perfectly round: one pure tone, like a whistle.',
        'A triangle has corners, which add a little edge. It is still soft, and it is the default: the wave Mara has been hearing all along.',
      ],
      focus: ['sine', 'tri', 'osc', 'e-sine', 'e-tri', 'shapes'],
      subs: { osc: 'triangle wave' },
      flows: [{ edge: 'e-tri', label: 'default', tone: 'info' }],
      states: { tri: 'good' },
      metrics: [{ label: 'sine', value: 'pure' }, { label: 'triangle', value: 'soft', tone: 'info' }],
    },
    {
      title: 'Sharp shapes sound bright',
      text: [
        'Sharp jumps in a wave add <b>overtones</b>: quieter, higher tones stacked on top of the note. More overtones, brighter sound.',
        'A square sounds hollow, like an old video game. A sawtooth has the most overtones: it is the brightest and buzziest of the four.',
      ],
      focus: ['sq', 'saw', 'osc', 'e-sq', 'e-saw', 'shapes'],
      flows: [{ edge: 'e-sq', label: 'hollow' }, { edge: 'e-saw', label: 'brightest', tone: 'warn', delay: 0.8 }],
      metrics: [{ label: 'square', value: 'hollow' }, { label: 'sawtooth', value: 'brightest', tone: 'warn' }],
      takeaway: 'Mellow to bright: sine, triangle, square, sawtooth.',
    },
    {
      title: 'Audition all four, one per cycle',
      text: [
        'The shape is picked with <code>.s()</code>, the same function that names samples. Mara lets them take turns: <code>.s("&lt;sine triangle square sawtooth&gt;")</code>.',
        'Angle brackets give one shape per cycle, so in 4 cycles (8 s) she has heard the same bass line in all four <b>waveforms</b>.',
      ],
      focus: ['sine', 'tri', 'sq', 'saw', 'osc', 'out', 'e-sine', 'e-tri', 'e-sq', 'e-saw', 'o-s'],
      subs: { osc: 'new shape every 2 s', out: '4 colors in 8 s' },
      flows: [
        { edge: 'e-sine', label: 'cycle 1', delay: 0, duration: 1.2, pause: 3.6 },
        { edge: 'e-tri', label: 'cycle 2', delay: 1.2, duration: 1.2, pause: 3.6 },
        { edge: 'e-sq', label: 'cycle 3', delay: 2.4, duration: 1.2, pause: 3.6 },
        { edge: 'e-saw', label: 'cycle 4', delay: 3.6, duration: 1.2, pause: 3.6 },
      ],
      metrics: [{ label: 'Shapes', value: '4' }, { label: 'One each', value: '2 s' }, { label: 'All heard in', value: '8 s', tone: 'info' }],
      code: 'audition',
    },
    {
      title: 'Mara picks the sawtooth',
      text: [
        'A bass has to cut through the drums, so Mara keeps the brightest one: <code>.s("sawtooth")</code>.',
        'It is almost too buzzy now. That is fine: a bright wave gives the effects of the next step something to carve. The <b>sawtooth bass</b> stays for the rest of her set.',
      ],
      focus: ['pat', 'osc', 'out', 'saw', 'p-o', 'o-s', 'e-saw'],
      subs: { osc: 'sawtooth wave', out: 'a bright bass' },
      flows: [{ edge: 'e-saw', label: 'sawtooth', tone: 'good' }, { edge: 'p-o', label: 'c2', delay: 0.6 }, { edge: 'o-s', label: 'bright tone', tone: 'good', delay: 1.4 }],
      states: { saw: 'good', osc: 'good' },
      metrics: [{ label: 'Bass sound', value: 'sawtooth', tone: 'good' }, { label: 'Files to download', value: '0', tone: 'good' }],
      takeaway: 'A synth needs no file. Its wave shape sets how bright it sounds.',
      code: ['note', 'saw'],
    },
  ],
  quiz: [
    {
      q: 'A friend\'s lead line note("c4 e4 g4").s("sine") sounds too plain. She wants the buzziest, brightest version. What should she change?',
      options: ['.s("sawtooth")', '.s("triangle")', 'Remove .s("sine") completely', 'Write the notes one octave higher'],
      answer: 0,
      why: 'Brightness comes from overtones, and the sawtooth has the most. Removing .s() gives the default triangle, which is soft.',
    },
    {
      q: 'Mara types note("g2 g3") and nothing else. What does she hear?',
      options: [
        'Two notes played by a triangle-wave synth',
        'Nothing, because no sound was named',
        'Two notes played by a piano sample',
        'Two notes played by a sawtooth, the last sound she used',
      ],
      answer: 0,
      why: 'A note without a sound falls back to the default synth, a triangle wave. Each pattern starts fresh: it does not remember an earlier .s().',
    },
  ],
  readMore: [
    { title: 'Synths', url: 'https://strudel.cc/learn/synths/' },
  ],
});
