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

window.LESSONS.push({
  id: 'adsr-shapes-each-note',
  step: 7,
  title: 'Four numbers shape each note\'s loudness',
  summary: 'Mara\'s sawtooth bass switches on and off like a light. An envelope of four numbers, attack, decay, sustain and release, turns the same wave into a pluck or a pad.',
  code: { js: `
    note("c2 c3 eb2 g2").s("sawtooth")
      .attack(.1)     // 0.1 s to rise to full loudness //@a
      .decay(.1)      // 0.1 s to fall to the sustain level //@d
      .sustain(.5)    // a level, not a time: half loudness //@s
      .release(.2)    // 0.2 s to fade after the note ends //@r
    // short form: .adsr(".1:.1:.5:.2")   pluck: .adsr("0:.1:0:.1")   pad: .adsr(".3:.1:.8:1") //@short
  ` },
  groups: [
    { id: 'life', label: 'while the note lasts: 0.5 s', x: 45, y: 265, w: 630, h: 135, appear: 1 },
  ],
  nodes: [
    { id: 'osc', label: 'Sawtooth', sub: 'bass notes of 0.5 s', kind: 'model', icon: 'wave', tag: 'synth', x: 150, y: 110, w: 210 },
    { id: 'env', label: 'Envelope', sub: 'loudness over time', kind: 'tool', icon: 'trend', tag: 'envelope', x: 480, y: 110, w: 210, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'on, then off', kind: 'infra', icon: 'speaker', tag: 'audio', x: 825, y: 110, w: 190 },
    { id: 'a', label: 'attack', sub: 'rise', kind: 'cell', x: 135, y: 335, w: 150, appear: 1 },
    { id: 'd', label: 'decay', sub: 'fall', kind: 'cell', x: 300, y: 335, w: 150, appear: 1 },
    { id: 's', label: 'sustain', sub: 'hold', kind: 'cell', x: 525, y: 335, w: 270, appear: 1 },
    { id: 'r', label: 'release', sub: 'fade', kind: 'cell', x: 790, y: 335, w: 200, appear: 1 },
  ],
  edges: [
    { id: 'o-o', from: 'osc', to: 'out', hide: 1 },
    { id: 'o-e', from: 'osc', to: 'env', appear: 1 },
    { id: 'e-o', from: 'env', to: 'out', appear: 1 },
  ],
  steps: [
    {
      title: 'Every note is a flat block',
      text: [
        'Mara\'s sawtooth bass plays four notes of 0.5 s. Each one switches on at full loudness and, 0.5 s later, switches off. It sounds stiff, like a buzzer.',
        'She wants each note to have a shape of its own: a <b>start, a middle and an end</b>.',
      ],
      focus: ['osc', 'out', 'o-o'],
      flows: [{ edge: 'o-o', label: 'on / off', count: 4, duration: 1.6 }],
      states: { out: 'warn' },
      metrics: [{ label: 'Each note', value: '0.5 s' }, { label: 'Shape', value: 'flat', tone: 'warn' }],
    },
    {
      title: 'An envelope draws loudness over time',
      text: [
        'An <b>envelope</b> turns the loudness up and down during every single note. It has four stages, always in this order: attack, decay, sustain, release.',
        'The first letters give it its name: ADSR. Each stage is one number.',
      ],
      focus: ['env', 'a', 'd', 's', 'r', 'o-e', 'e-o'],
      subs: { out: 'shaped notes' },
      flows: [{ edge: 'o-e', label: 'flat note' }, { edge: 'e-o', label: 'shaped note', tone: 'good', delay: 0.9 }],
      states: { env: 'pulse' },
      metrics: [{ label: 'Stages', value: '4' }, { label: 'Name', value: 'ADSR', tone: 'info' }],
      code: ['a', 'd', 's', 'r'],
    },
    {
      title: 'Attack rises, decay falls',
      text: [
        '<code>.attack(.1)</code>: the note takes 0.1 s to rise from silence to full loudness. A longer <b>attack</b> makes a softer start.',
        '<code>.decay(.1)</code>: from that peak it takes 0.1 s to fall to a resting level. Both numbers are times, in seconds.',
      ],
      focus: ['a', 'd', 'life'],
      subs: { a: '0.1 s · to full', d: '0.1 s · to rest' },
      states: { a: 'good', d: 'good' },
      metrics: [{ label: 'attack', value: '0.1 s', tone: 'good' }, { label: 'decay', value: '0.1 s', tone: 'good' }, { label: 'Used so far', value: '0.2 of 0.5 s' }],
      code: ['a', 'd'],
    },
    {
      title: 'Sustain is a level, not a time',
      text: [
        '<code>.sustain(.5)</code> is the odd one out: it is the <b>resting level</b>, from 0 (silent) to 1 (full). Here: half loudness.',
        'The note stays at that level until it ends. Attack and decay used 0.2 s of the 0.5 s, so it rests for the other 0.3 s.',
      ],
      focus: ['s', 'life'],
      subs: { s: 'level 0.5 · held for 0.3 s' },
      states: { s: 'good' },
      metrics: [{ label: 'sustain', value: 'level 0.5', tone: 'good' }, { label: 'Held', value: '0.5 − 0.2 = 0.3 s', tone: 'info' }],
      takeaway: 'Three times and one level: only sustain is not in seconds.',
      code: 's',
    },
    {
      title: 'Release fades after the note ends',
      text: [
        '<code>.release(.2)</code>: when the 0.5 s are over, the sound takes 0.2 s more to fade to silence. That tail is the <b>release</b>.',
        'So each note is heard for 0.5 + 0.2 = 0.7 s, and its tail overlaps the start of the next one.',
      ],
      focus: ['r', 'env', 'out', 'e-o'],
      subs: { r: '0.2 s · fade out' },
      flows: [{ edge: 'e-o', label: 'tail', tone: 'info' }],
      states: { r: 'good' },
      metrics: [{ label: 'release', value: '0.2 s', tone: 'good' }, { label: 'Heard for', value: '0.5 + 0.2 = 0.7 s', tone: 'info' }],
      code: 'r',
    },
    {
      title: 'A pluck: no attack, no sustain',
      text: [
        'The four numbers fit in one call, in the same order: <code>.adsr(".1:.1:.5:.2")</code>.',
        'Mara tries <code>.adsr("0:.1:0:.1")</code>. Attack 0 starts at full loudness, and sustain 0 lets the decay fall all the way to silence. Each note is a 0.1 s <b>pluck</b>, like a picked string.',
      ],
      focus: ['a', 'd', 's', 'r', 'env', 'out', 'e-o'],
      subs: { a: '0 s · instant', d: '0.1 s · to 0', s: 'level 0 · silent', r: 'nothing left to fade', out: 'short plucks' },
      flows: [{ edge: 'e-o', label: 'pluck', count: 4, duration: 1 }],
      states: { a: 'good', d: 'good', s: 'warn', r: 'warn' },
      metrics: [{ label: 'adsr', value: '0 : .1 : 0 : .1' }, { label: 'Sound lasts', value: '0.1 s', tone: 'info' }],
      code: 'short',
    },
    {
      title: 'A pad: slow attack, long release',
      text: [
        'Now the opposite: <code>.adsr(".3:.1:.8:1")</code>. Each note swells for 0.3 s and fades for a full second after it ends, so the tails blur into each other. That soft wash is a <b>pad</b>.',
        'Same sawtooth, same notes. Only the envelope changed.',
      ],
      focus: ['a', 'd', 's', 'r', 'env', 'out', 'e-o'],
      subs: { a: '0.3 s · swell', d: '0.1 s', s: 'level 0.8 · held for 0.1 s', r: '1 s · long fade', out: 'a soft wash' },
      flows: [{ edge: 'e-o', label: 'pad', tone: 'good', duration: 2.6 }],
      states: { a: 'good', r: 'good', out: 'good' },
      metrics: [{ label: 'adsr', value: '.3 : .1 : .8 : 1' }, { label: 'Heard for', value: '0.5 + 1 = 1.5 s', tone: 'info' }],
      takeaway: 'Attack, decay, release are times. Sustain is a level. Together they shape every note.',
      code: 'short',
    },
  ],
  quiz: [
    {
      q: 'A chord lasts 4 s and has .adsr("1:.2:.6:2"). How long after the chord starts is the sound completely gone?',
      options: ['6 s', '4 s', '3.8 s', '7.2 s'],
      answer: 0,
      why: 'Attack, decay and sustain all happen while the note lasts (4 s). Release is added after it ends: 4 + 2 = 6 s.',
    },
    {
      q: 'Mara wants each bass note to hit at once and die away quickly, well before its 0.5 s slot is over. Which envelope does that?',
      options: ['.adsr("0:.1:0:.1")', '.adsr(".4:.1:1:.1")', '.adsr("0:.1:1:1")'],
      answer: 0,
      why: 'Attack 0 gives the instant hit. Sustain 0 means the decay falls to silence instead of resting at a level, so the note is over after 0.1 s.',
    },
  ],
  readMore: [
    { title: 'Workshop: First Effects', url: 'https://strudel.cc/workshop/first-effects/' },
    { title: 'Audio effects', url: 'https://strudel.cc/learn/effects/' },
  ],
});
