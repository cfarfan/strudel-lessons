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

window.LESSONS.push({
  id: 'effects-run-in-a-fixed-order',
  step: 8,
  title: 'You choose the effects, Strudel chooses the order',
  summary: 'Mara chains three effects on her bass and wonders if their order matters. It does not: Strudel always runs them in its own order, and each effect can be used only once.',
  code: { js: `
    note("c2 c3 eb2 g2").s("sawtooth")
      .pan(0).lpf(800).gain(.8)           // written: pan, lpf, gain. Played: gain, lpf, pan //@a
      // .gain(.8).lpf(800).pan(0)           the same sound, written the other way round //@b
      // .lpf(200).distort(3).lpf(2000)      the trap: the second lpf replaces the first //@trap
  ` },
  groups: [
    { id: 'chain', label: 'Strudel\'s order', x: 212, y: 285, w: 566, h: 135, appear: 1 },
  ],
  nodes: [
    { id: 'ca', label: 'Mara writes', sub: '.pan(0).lpf(800).gain(.8)', kind: 'app', icon: 'code', tag: 'REPL', x: 150, y: 110, w: 250 },
    { id: 'card', label: 'One note\'s settings', sub: '{ gain: 0.8, cutoff: 800, pan: 0 }', kind: 'data', icon: 'tag', tag: 'values', x: 480, y: 110, w: 230, appear: 3 },
    { id: 'cb', label: 'Other way round', sub: '.gain(.8).lpf(800).pan(0)', kind: 'app', icon: 'code', tag: 'REPL', x: 810, y: 110, w: 250, appear: 2 },
    { id: 'osc', label: 'Bass', sub: 'sawtooth', kind: 'model', icon: 'wave', tag: 'synth', x: 105, y: 355, w: 150 },
    { id: 'gain', label: 'gain', sub: '0.8', kind: 'cell', x: 285, y: 355, w: 110, appear: 1 },
    { id: 'lpf', label: 'lpf', sub: '800 Hz', kind: 'cell', x: 425, y: 355, w: 110, appear: 1 },
    { id: 'dist', label: 'distort', sub: 'not used', kind: 'cell', x: 565, y: 355, w: 110, appear: 1 },
    { id: 'pan', label: 'pan', sub: '0 = left', kind: 'cell', x: 705, y: 355, w: 110, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'left side', kind: 'infra', icon: 'speaker', tag: 'audio', x: 860, y: 355, w: 150 },
  ],
  edges: [
    { id: 'o-o', from: 'osc', to: 'out', hide: 1 },
    { id: 's-g', from: 'osc', to: 'gain', appear: 1 },
    { id: 'g-l', from: 'gain', to: 'lpf', appear: 1 },
    { id: 'l-d', from: 'lpf', to: 'dist', appear: 1 },
    { id: 'd-p', from: 'dist', to: 'pan', appear: 1 },
    { id: 'p-o', from: 'pan', to: 'out', appear: 1 },
    { id: 'a-g', from: 'ca', to: 'gain', dashed: true, appear: 1, hide: 3 },
    { id: 'b-g', from: 'cb', to: 'gain', dashed: true, appear: 2, hide: 3 },
    { id: 'a-c', from: 'ca', to: 'card', appear: 3 },
    { id: 'b-c', from: 'cb', to: 'card', appear: 3 },
    { id: 'c-l', from: 'card', to: 'lpf', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'Three effects, written as they came to mind',
      text: [
        'Mara shapes her bass with three <b>effects</b>: <code>.pan(0)</code> sends it to the left speaker, <code>.lpf(800)</code> removes the buzz, <code>.gain(.8)</code> turns it down a little.',
        'She wrote pan first. Does the sound go through pan first? Would another order sound different?',
      ],
      focus: ['ca', 'osc', 'out', 'o-o'],
      flows: [{ edge: 'o-o', label: 'which order?', tone: 'warn' }],
      metrics: [{ label: 'Effects', value: '3' }, { label: 'Written order', value: 'pan, lpf, gain', tone: 'info' }],
      code: 'a',
    },
    {
      title: 'Strudel has its own order',
      text: [
        'No. Inside Strudel the effects sit in a fixed row, the <b>signal chain</b>, and every sound walks through it from left to right: gain first, then lpf, and pan near the end.',
        'Effects she did not ask for, like distort, are skipped.',
      ],
      focus: ['osc', 'gain', 'lpf', 'dist', 'pan', 'out', 's-g', 'g-l', 'l-d', 'd-p', 'p-o', 'chain'],
      flows: [
        { edge: 's-g', label: 'bass', duration: 0.8, pause: 3.4 },
        { edge: 'g-l', delay: 0.8, duration: 0.8, pause: 3.4 },
        { edge: 'l-d', delay: 1.6, duration: 0.8, pause: 3.4 },
        { edge: 'd-p', delay: 2.4, duration: 0.8, pause: 3.4 },
        { edge: 'p-o', delay: 3.2, duration: 0.8, pause: 3.4 },
      ],
      states: { gain: 'good', lpf: 'good', pan: 'good' },
      metrics: [{ label: 'Written order', value: 'pan, lpf, gain', tone: 'info' }, { label: 'Played order', value: 'gain, lpf, pan', tone: 'good' }],
      code: 'a',
    },
    {
      title: 'Written backwards, it sounds the same',
      text: [
        'She tries the other way round: <code>.gain(.8).lpf(800).pan(0)</code>. Both lines lead into the same chain, at the same place.',
        'The two versions are <b>identical</b> to the ear. She can write effects in whatever order reads best.',
      ],
      focus: ['ca', 'cb', 'gain', 'lpf', 'pan', 'a-g', 'b-g', 'chain'],
      flows: [{ edge: 'a-g', label: 'pan, lpf, gain' }, { edge: 'b-g', label: 'gain, lpf, pan', tone: 'info' }],
      states: { gain: 'good', lpf: 'good', pan: 'good' },
      metrics: [{ label: 'Version 1', value: 'gain, lpf, pan', tone: 'good' }, { label: 'Version 2', value: 'gain, lpf, pan', tone: 'good' }],
      takeaway: 'The order you write effects in does not change the sound.',
      code: ['a', 'b'],
    },
    {
      title: 'Why: each call only fills in a value',
      text: [
        '<code>.lpf(800)</code> does not filter anything on the spot. It writes one <b>setting</b> on the note: cutoff = 800. <code>.gain(.8)</code> writes gain = 0.8, and so on.',
        'Three settings on one card are the same card in any order. The chain reads the card later, in its own order.',
      ],
      focus: ['ca', 'cb', 'card', 'a-c', 'b-c', 'c-l', 'lpf'],
      flows: [{ edge: 'a-c', label: '3 values' }, { edge: 'b-c', label: '3 values', tone: 'info' }, { edge: 'c-l', label: 'cutoff 800', tone: 'good', delay: 1 }],
      states: { card: 'pulse' },
      metrics: [{ label: 'Settings on the note', value: '3' }, { label: 'Slots per effect', value: '1', tone: 'info' }],
      code: ['a', 'b'],
    },
    {
      title: 'The trap: a second lpf replaces the first',
      text: [
        'Mara wants to filter, distort, then filter again: <code>.lpf(200).distort(3).lpf(2000)</code>. But the note has only <b>one slot</b> for the cutoff.',
        'The 2000 overwrites the 200. The chain filters once, at 2000 Hz, and then distorts. Each effect works once per pattern.',
      ],
      focus: ['ca', 'card', 'lpf', 'dist', 'a-c', 'c-l', 'chain'],
      subs: { ca: 'lpf 200, distort 3, lpf 2000', card: '{ cutoff: 2000, distort: 3 }', lpf: '2000 Hz', dist: '3', gain: 'not used', pan: 'not used', out: 'one filter' },
      flows: [{ edge: 'a-c', label: '200, 2000', tone: 'bad' }, { edge: 'c-l', label: 'cutoff 2000', tone: 'warn', delay: 1 }],
      states: { lpf: 'bad', dist: 'good', card: 'warn' },
      metrics: [{ label: '.lpf(200)', value: 'overwritten', tone: 'bad' }, { label: 'Filters applied', value: '1, not 2', tone: 'warn' }],
      takeaway: 'You pick the effects and their values. Strudel fixes the order, and each effect counts once.',
      code: 'trap',
    },
  ],
  quiz: [
    {
      q: 'Are s("hh*8").pan(1).gain(.5) and s("hh*8").gain(.5).pan(1) different to the ear?',
      options: [
        'No: Strudel applies gain before pan in both',
        'Yes: the first one pans before it turns the volume down',
        'Yes: only the last effect written is applied',
      ],
      answer: 0,
      why: 'Each call only stores a value on the event. The signal chain then runs in its own fixed order, where gain comes before pan.',
    },
    {
      q: 'Mara writes s("bd*4").gain(.5).gain(1). How loud is the bass drum?',
      options: [
        'Gain 1: the second value replaces the first',
        'Gain 0.5: the first value wins',
        'Gain 1.5: the two values are added',
      ],
      answer: 0,
      why: 'There is one slot per effect. Calling the same effect twice in a pattern overwrites the earlier value.',
    },
  ],
  readMore: [
    { title: 'Audio effects', url: 'https://strudel.cc/learn/effects/' },
    { title: 'Workshop: First Effects', url: 'https://strudel.cc/workshop/first-effects/' },
  ],
});

window.LESSONS.push({
  id: 'delay-and-reverb-share-an-orbit',
  step: 8,
  title: 'Delay and reverb are shared rooms',
  summary: 'Mara gives her melody a big hall and her drums a small room, and one of them loses: reverb and delay are shared by every pattern on the same orbit.',
  code: { js: `
    $: n("0 2 4 7").scale("C4:minor").s("piano")
      .room(.8).roomsize(8).delay(.5)   // a big hall and an echo //@mel
    $: s("bd*4, [~ cp]*2, [~ hh]*4").bank("RolandTR909")
      .room(.2).roomsize(1)             // a small, tight room //@drums
      .orbit(2)                         // its own reverb and delay //@orbit
  ` },
  groups: [
    { id: 'o1', label: 'orbit 1 (the default)', x: 330, y: 45, w: 300, h: 215, appear: 1 },
    { id: 'o2', label: 'orbit 2', x: 330, y: 305, w: 300, h: 215, appear: 4 },
  ],
  nodes: [
    { id: 'mel', label: 'Melody', sub: '.room(.8).roomsize(8)', kind: 'data', icon: 'list', tag: 'pattern', x: 130, y: 150, w: 210 },
    { id: 'drums', label: 'Drums', sub: '.room(.2).roomsize(1)', kind: 'data', icon: 'list', tag: 'pattern', x: 130, y: 410, w: 210, appear: 2 },
    { id: 'rev1', label: 'Reverb', sub: 'size 8: a big hall', kind: 'tool', icon: 'wrench', tag: 'effect', x: 480, y: 110, w: 200 },
    { id: 'del1', label: 'Delay', sub: 'echoes', kind: 'tool', icon: 'wrench', tag: 'effect', x: 480, y: 205, w: 200 },
    { id: 'rev2', label: 'Reverb', sub: 'size 1: a small room', kind: 'tool', icon: 'wrench', tag: 'effect', x: 480, y: 370, w: 200, appear: 4 },
    { id: 'del2', label: 'Delay', sub: 'free to use', kind: 'tool', icon: 'wrench', tag: 'effect', x: 480, y: 465, w: 200, appear: 4 },
    { id: 'out', label: 'Speakers', sub: 'melody in a hall', kind: 'infra', icon: 'speaker', tag: 'audio', x: 840, y: 280, w: 190 },
  ],
  edges: [
    { id: 'm-r', from: 'mel', to: 'rev1' },
    { id: 'm-d', from: 'mel', to: 'del1' },
    { id: 'r1-o', from: 'rev1', to: 'out' },
    { id: 'd1-o', from: 'del1', to: 'out' },
    { id: 'd-r1', from: 'drums', to: 'rev1', bend: -70, appear: 2, hide: 4 },
    { id: 'd-r2', from: 'drums', to: 'rev2', appear: 4 },
    { id: 'r2-o', from: 'rev2', to: 'out', appear: 4 },
  ],
  steps: [
    {
      title: 'A big hall for the melody',
      text: [
        'Mara wants her piano melody to float. <code>.room(.8)</code> sends it into a <b>reverb</b>, the sound of a room, and <code>.roomsize(8)</code> makes that room a big hall.',
        '<code>.delay(.5)</code> also sends it into a delay, which repeats it as echoes.',
      ],
      focus: ['mel', 'rev1', 'del1', 'out', 'm-r', 'm-d', 'r1-o', 'd1-o'],
      flows: [{ edge: 'm-r', label: 'send .8' }, { edge: 'm-d', label: 'send .5', tone: 'info' }, { edge: 'r1-o', label: 'hall', tone: 'good', delay: 1 }, { edge: 'd1-o', label: 'echoes', tone: 'info', delay: 1.2 }],
      metrics: [{ label: 'room', value: '0.8' }, { label: 'roomsize', value: '8', tone: 'info' }, { label: 'delay', value: '0.5' }],
      code: 'mel',
    },
    {
      title: 'They live outside the pattern',
      text: [
        'A filter belongs to one pattern. Reverb and delay do not: Strudel keeps one of each in a box called an <b>orbit</b>, and every pattern starts on orbit 1.',
        'A pattern only decides how much of itself to send in: 0.8 to the reverb, 0.5 to the delay.',
      ],
      focus: ['o1', 'rev1', 'del1', 'm-r', 'm-d'],
      flows: [{ edge: 'm-r', label: 'send .8' }, { edge: 'm-d', label: 'send .5', tone: 'info' }],
      states: { rev1: 'pulse', del1: 'pulse' },
      metrics: [{ label: 'Orbit 1', value: '1 reverb + 1 delay', tone: 'info' }, { label: 'Patterns on it', value: '1' }],
      code: 'mel',
    },
    {
      title: 'The drums walk into the same room',
      text: [
        'For the drums Mara wants the opposite: a touch of a small, tight room. She writes <code>.room(.2).roomsize(1)</code>.',
        'The drums are on orbit 1 too. Their sound, and their wish for size 1, go to the <b>same reverb</b> the melody is using.',
      ],
      focus: ['drums', 'mel', 'rev1', 'd-r1', 'm-r', 'o1'],
      flows: [{ edge: 'm-r', label: 'size 8' }, { edge: 'd-r1', label: 'size 1', tone: 'warn' }],
      states: { rev1: 'warn' },
      metrics: [{ label: 'Orbit 1', value: '1 reverb + 1 delay', tone: 'info' }, { label: 'Patterns on it', value: '2', tone: 'warn' }],
      code: ['mel', 'drums'],
    },
    {
      title: 'The trap: one room cannot be two sizes',
      text: [
        'How much to send is each pattern\'s own choice. The size of the room is not: one reverb has <b>one size</b>.',
        'The melody asks for 8 and the drums ask for 1. They cannot both get it, and the result is unpredictable: the hall may collapse, or the drums may drown in it.',
      ],
      focus: ['rev1', 'mel', 'drums', 'm-r', 'd-r1', 'out', 'r1-o'],
      subs: { rev1: 'size 8 or size 1?', out: 'one of them loses' },
      flows: [{ edge: 'm-r', label: 'size 8' }, { edge: 'd-r1', label: 'size 1', tone: 'bad' }, { edge: 'r1-o', label: '?', tone: 'bad', delay: 1 }],
      states: { rev1: 'bad', out: 'bad' },
      metrics: [{ label: 'Sizes asked for', value: '8 and 1', tone: 'bad' }, { label: 'Reverbs', value: '1', tone: 'bad' }],
      code: ['mel', 'drums'],
    },
    {
      title: '.orbit(2): a room of their own',
      text: [
        'Mara adds <code>.orbit(2)</code> to the drums. That moves them to a second orbit, with <b>its own reverb and delay</b>.',
        'Now the melody keeps its hall of size 8 on orbit 1, and the drums get their small room of size 1 on orbit 2.',
      ],
      focus: ['mel', 'drums', 'rev1', 'rev2', 'del2', 'out', 'm-r', 'd-r2', 'r1-o', 'r2-o', 'o1', 'o2'],
      subs: { rev1: 'size 8: a big hall', out: 'hall + tight drums', drums: 'now with .orbit(2)' },
      flows: [{ edge: 'm-r', label: 'size 8' }, { edge: 'd-r2', label: 'size 1', tone: 'good' }, { edge: 'r1-o', label: 'hall', tone: 'good', delay: 1 }, { edge: 'r2-o', label: 'small room', tone: 'good', delay: 1.2 }],
      states: { rev1: 'good', rev2: 'good', out: 'good' },
      metrics: [{ label: 'Orbit 1', value: 'melody, size 8', tone: 'good' }, { label: 'Orbit 2', value: 'drums, size 1', tone: 'good' }],
      takeaway: 'One reverb and one delay per orbit. Different settings need different orbits.',
      code: ['drums', 'orbit'],
    },
  ],
  quiz: [
    {
      q: 'Mara plays three patterns with $: and none of them has .orbit(). All three use .room(). How many reverbs are running?',
      options: ['One, shared by all three', 'Three, one per pattern', 'None until she adds .orbit(1)'],
      answer: 0,
      why: 'Every pattern starts on orbit 1, and an orbit has exactly one reverb and one delay. All three patterns send into the same one.',
    },
    {
      q: 'Her bass has .delay(".5:.25") and her hi-hats have .delay(".5:.125"): two different echo times. The echoes sound wrong. What fixes it?',
      options: [
        'Add .orbit(2) to one of the two patterns',
        'Raise the delay level of both to 1',
        'Write .delay() before the other effects',
      ],
      answer: 0,
      why: 'Both patterns share the one delay of orbit 1, and a delay has one echo time. Moving one pattern to another orbit gives it a delay of its own.',
    },
  ],
  readMore: [
    { title: 'Audio effects', url: 'https://strudel.cc/learn/effects/' },
    { title: 'Workshop: First Effects', url: 'https://strudel.cc/workshop/first-effects/' },
  ],
});
