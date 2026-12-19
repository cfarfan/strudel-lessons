// Step 8: Effects
window.LESSONS.push({
  id: 'lpf-closes-the-door',
  step: 8,
  title: 'A low-pass filter closes the door on the highs',
  summary: 'Mara\'s sawtooth bass is too buzzy. One number, the cutoff of a low-pass filter, decides how much of the high end gets through: from muffled to bright.',
  code: { js: `
    note("c2 c3 eb2 g2").s("sawtooth")   // the buzzy bass //@bass
      .lpf(800)                          // keep what is below 800 Hz //@lpf
      // .lpf("<400 2000>")                 one cutoff per cycle: dark, then bright //@pattern
  ` },
  groups: [
    { id: 'spec', label: 'what is in the sound, from low to high (Hz)', x: 15, y: 275, w: 930, h: 135 },
  ],
  nodes: [
    { id: 'osc', label: 'Sawtooth bass', sub: 'lots of overtones', kind: 'model', icon: 'wave', tag: 'synth', x: 150, y: 110, w: 210 },
    { id: 'lpf', label: 'Low-pass filter', sub: 'cutoff: 800 Hz', kind: 'tool', icon: 'filter', tag: 'effect', x: 480, y: 110, w: 220, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'bright and buzzy', kind: 'infra', icon: 'speaker', tag: 'audio', x: 825, y: 110, w: 190 },
    { id: 'f1', label: '0–200', sub: 'loud', kind: 'cell', x: 95, y: 345, w: 130 },
    { id: 'f2', label: '200–400', sub: 'loud', kind: 'cell', x: 249, y: 345, w: 130 },
    { id: 'f3', label: '400–800', sub: 'loud', kind: 'cell', x: 403, y: 345, w: 130 },
    { id: 'f4', label: '800–2000', sub: 'loud', kind: 'cell', x: 557, y: 345, w: 130 },
    { id: 'f5', label: '2000–5000', sub: 'loud', kind: 'cell', x: 711, y: 345, w: 130 },
    { id: 'f6', label: '5000+', sub: 'loud', kind: 'cell', x: 865, y: 345, w: 130 },
  ],
  edges: [
    { id: 'o-o', from: 'osc', to: 'out', hide: 1 },
    { id: 'o-f', from: 'osc', to: 'lpf', appear: 1 },
    { id: 'f-o', from: 'lpf', to: 'out', appear: 1 },
  ],
  steps: [
    {
      title: 'The bass is too buzzy',
      text: [
        'Mara\'s sawtooth bass plays low notes: c2 is about 65 Hz. But a sawtooth also carries overtones far above the note, up into the thousands of Hz.',
        'Those highs are the buzz. The whole range, low to high, is called the <b>spectrum</b> of the sound. Right now all of it reaches the speakers.',
      ],
      focus: ['osc', 'out', 'o-o', 'spec', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6'],
      flows: [{ edge: 'o-o', label: 'lows' }, { edge: 'o-o', label: 'highs', tone: 'warn', delay: 0.5 }],
      states: { f5: 'warn', f6: 'warn' },
      metrics: [{ label: 'Note c2', value: '65 Hz' }, { label: 'Overtones', value: 'up to 5000 Hz and more', tone: 'warn' }],
      code: 'bass',
    },
    {
      title: '.lpf(800) lets the lows pass',
      text: [
        'She adds <code>.lpf(800)</code>, a <b>low-pass filter</b>. Lows pass through it. Everything above 800 Hz is turned down, more and more the higher it is.',
        'It is a door closing on a loud room: the thump still gets through, the sizzle stays inside.',
      ],
      focus: ['lpf', 'out', 'o-f', 'f-o', 'spec', 'f1', 'f2', 'f3'],
      subs: { out: 'warm, less buzz', f1: 'passes', f2: 'passes', f3: 'passes', f4: 'turned down', f5: 'turned down', f6: 'turned down' },
      flows: [{ edge: 'o-f', label: 'lows' }, { edge: 'o-f', label: 'highs', tone: 'warn', delay: 0.5 }, { edge: 'f-o', label: 'lows', delay: 1.2 }],
      states: { f1: 'good', f2: 'good', f3: 'good', f4: 'bad', f5: 'bad', f6: 'bad' },
      metrics: [{ label: 'Cutoff', value: '800 Hz', tone: 'info' }, { label: 'Sound', value: 'warm', tone: 'good' }],
      takeaway: 'The number is the cutoff in Hz: below it passes, above it fades.',
      code: 'lpf',
    },
    {
      title: '200: the door is shut',
      text: [
        'She lowers the <b>cutoff</b> to 200: <code>.lpf(200)</code>. Now only the deepest part gets through.',
        'The bass turns into a dull, muffled hum. It sounds like standing outside the club with the door shut: you feel the bass and hear nothing else.',
      ],
      focus: ['lpf', 'out', 'f-o', 'spec', 'f1'],
      subs: { lpf: 'cutoff: 200 Hz', out: 'muffled', f2: 'turned down', f3: 'turned down' },
      flows: [{ edge: 'f-o', label: 'deep lows' }],
      states: { f1: 'good', f2: 'bad', f3: 'bad', f4: 'bad', f5: 'bad', f6: 'bad', lpf: 'warn' },
      metrics: [{ label: 'Cutoff', value: '200 Hz', tone: 'info' }, { label: 'Sound', value: 'muffled', tone: 'warn' }],
      code: 'lpf',
    },
    {
      title: '5000: the door is wide open',
      text: [
        'Now the other way: <code>.lpf(5000)</code>. Almost the whole spectrum passes and the bass is <b>bright</b> again, nearly as buzzy as with no filter at all.',
        'Low number, dark sound. High number, bright sound. Mara goes back to 800 for a warm bass.',
      ],
      focus: ['lpf', 'out', 'f-o', 'spec', 'f1', 'f2', 'f3', 'f4', 'f5'],
      subs: { lpf: 'cutoff: 5000 Hz', out: 'bright', f2: 'passes', f3: 'passes', f4: 'passes', f5: 'passes' },
      flows: [{ edge: 'f-o', label: 'lows' }, { edge: 'f-o', label: 'highs', tone: 'warn', delay: 0.5 }],
      states: { f1: 'good', f2: 'good', f3: 'good', f4: 'good', f5: 'good', f6: 'bad' },
      metrics: [{ label: 'Cutoff', value: '5000 Hz', tone: 'info' }, { label: 'Sound', value: 'bright', tone: 'good' }],
      code: 'lpf',
    },
    {
      title: 'The cutoff can be a pattern',
      text: [
        'The number can be mini-notation too. <code>.lpf("&lt;400 2000&gt;")</code> gives one cutoff per cycle: 2 s dark at 400, then 2 s brighter at 2000.',
        'The door opens and closes by itself every 4 s. This is Mara\'s first <b>moving filter</b>, the sound of a build-up.',
      ],
      focus: ['lpf', 'out', 'o-f', 'f-o', 'spec', 'f1', 'f2', 'f3', 'f4'],
      subs: { lpf: '400, then 2000 Hz', out: 'dark, then bright', f3: 'on and off', f4: 'on and off', f5: 'turned down' },
      flows: [{ edge: 'f-o', label: '400', duration: 1.4, pause: 1.8 }, { edge: 'f-o', label: '2000', tone: 'good', delay: 1.6, duration: 1.4, pause: 1.8 }],
      states: { f1: 'good', f2: 'good', f3: 'pulse', f4: 'pulse', f5: 'bad', f6: 'bad' },
      metrics: [{ label: 'Cycle 1', value: '400 Hz', tone: 'info' }, { label: 'Cycle 2', value: '2000 Hz', tone: 'good' }, { label: 'Repeats every', value: '4 s' }],
      takeaway: 'Low cutoff = dark, high cutoff = bright, and the cutoff can change over time.',
      code: 'pattern',
    },
  ],
  quiz: [
    {
      q: 'Mara puts .lpf(300) on her hi-hats: s("hh*8").lpf(300). A hi-hat is almost all high frequencies. What happens?',
      options: [
        'The hi-hats nearly disappear: little of their sound is below 300 Hz',
        'The hi-hats get brighter and sharper',
        'Nothing changes, because filters only work on synths',
        'The hi-hats play at a lower pitch',
      ],
      answer: 0,
      why: 'A low-pass filter turns down what is above the cutoff. A sound that lives almost entirely above 300 Hz has very little left. Filters work on samples and synths alike, and they do not change the pitch.',
    },
    {
      q: 'Her bass has .lpf("<300 3000>") and a cycle lasts 2 s. What does she hear?',
      options: [
        'A muffled cycle, then a bright cycle, taking turns',
        'A smooth sweep from 300 to 3000 Hz inside every cycle',
        'Each note switches between muffled and bright',
      ],
      answer: 0,
      why: 'Angle brackets give one value per cycle, so the cutoff is 300 for 2 s and 3000 for the next 2 s. The change is a jump, not a glide.',
    },
  ],
  readMore: [
    { title: 'Workshop: First Effects', url: 'https://strudel.cc/workshop/first-effects/' },
    { title: 'Audio effects', url: 'https://strudel.cc/learn/effects/' },
  ],
});
