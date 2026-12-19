// Step 9: Signals
window.LESSONS.push({
  id: 'a-signal-is-a-moving-knob',
  step: 9,
  title: 'A signal is a knob that turns by itself',
  summary: 'Mara\'s eight hi-hats all hit at the same volume. One word, saw, turns the volume knob for her: each hit reads the knob at the moment it starts.',
  code: { js: `
    s("hh*8")          // 8 hi-hats per cycle, one every 0.25 s //@hh
      .gain(saw)       // each hit reads the ramp: 0, 0.125 … 0.875 //@gain
      // .gain(sine)      other shapes: sine, tri, square, perlin //@shapes
  ` },
  groups: [
    { id: 'cyc', label: 'one cycle = 2 s · each hit with its start time', x: 35, y: 350, w: 890, h: 150 },
  ],
  nodes: [
    { id: 'pat', label: 'Hi-hats', sub: 's("hh*8").gain(.5)', kind: 'data', icon: 'list', tag: 'pattern', x: 150, y: 90, w: 230 },
    { id: 'sig', label: 'Signal', sub: 'saw: 0 → 1 every 2 s', kind: 'service', icon: 'trend', tag: 'signal', x: 480, y: 215, w: 230, appear: 1 },
    { id: 'out', label: 'Speakers', sub: '8 equal hits', kind: 'infra', icon: 'speaker', tag: 'audio', x: 820, y: 90, w: 190 },
    { id: 'h0', label: 'hh', sub: 'gain 0.5', tag: '0 s', kind: 'cell', x: 95, y: 425, w: 90 },
    { id: 'h1', label: 'hh', sub: 'gain 0.5', tag: '0.25 s', kind: 'cell', x: 205, y: 425, w: 90 },
    { id: 'h2', label: 'hh', sub: 'gain 0.5', tag: '0.5 s', kind: 'cell', x: 315, y: 425, w: 90 },
    { id: 'h3', label: 'hh', sub: 'gain 0.5', tag: '0.75 s', kind: 'cell', x: 425, y: 425, w: 90 },
    { id: 'h4', label: 'hh', sub: 'gain 0.5', tag: '1 s', kind: 'cell', x: 535, y: 425, w: 90 },
    { id: 'h5', label: 'hh', sub: 'gain 0.5', tag: '1.25 s', kind: 'cell', x: 645, y: 425, w: 90 },
    { id: 'h6', label: 'hh', sub: 'gain 0.5', tag: '1.5 s', kind: 'cell', x: 755, y: 425, w: 90 },
    { id: 'h7', label: 'hh', sub: 'gain 0.5', tag: '1.75 s', kind: 'cell', x: 865, y: 425, w: 90 },
  ],
  edges: [
    { id: 'p-o', from: 'pat', to: 'out' },
    { id: 's-p', from: 'sig', to: 'pat', dashed: true, appear: 2 },
    { id: 's-h0', from: 'sig', to: 'h0', dashed: true, appear: 2 },
    { id: 's-h1', from: 'sig', to: 'h1', dashed: true, appear: 2 },
    { id: 's-h2', from: 'sig', to: 'h2', dashed: true, appear: 2 },
    { id: 's-h3', from: 'sig', to: 'h3', dashed: true, appear: 2 },
    { id: 's-h4', from: 'sig', to: 'h4', dashed: true, appear: 2 },
    { id: 's-h5', from: 'sig', to: 'h5', dashed: true, appear: 2 },
    { id: 's-h6', from: 'sig', to: 'h6', dashed: true, appear: 2 },
    { id: 's-h7', from: 'sig', to: 'h7', dashed: true, appear: 2 },
  ],
  steps: [
    {
      title: 'Eight hits, all the same',
      text: [
        'Mara\'s hi-hats play 8 times per cycle, one every 0.25 s. With <code>.gain(.5)</code> every hit has the same volume. It sounds like a machine.',
        'She wants them to grow from quiet to loud. Typing 8 numbers would work, but there is a shorter way: a <b>moving value</b>.',
      ],
      focus: ['pat', 'out', 'p-o', 'cyc', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'],
      flows: [{ edge: 'p-o', label: 'hh', count: 4, duration: 1.6 }],
      metrics: [{ label: 'Hits per cycle', value: '8' }, { label: 'Gain', value: '0.5 every time', tone: 'warn' }],
      code: 'hh',
    },
    {
      title: 'saw: a ramp from 0 to 1',
      text: [
        'Strudel has ready-made moving values called <b>signals</b>. One of them is <code>saw</code>: it climbs steadily from 0 to 1 during one cycle, drops back to 0, and climbs again.',
        'Think of a volume knob turned by an invisible hand, at an even pace, every 2 s. It has no quotes: it is a name, not mini-notation.',
      ],
      focus: ['sig'],
      states: { sig: 'pulse' },
      metrics: [{ label: 'At 0 s', value: '0' }, { label: 'At 1 s', value: '0.5', tone: 'info' }, { label: 'Just before 2 s', value: 'almost 1', tone: 'info' }],
    },
    {
      title: 'Each hit reads the knob when it starts',
      text: [
        'Mara writes <code>.gain(saw)</code>. A signal makes no sound and no hits of its own. Each hi-hat <b>reads</b> it once, at the moment the hit starts.',
        'The first hit starts at 0 s and reads 0. The fifth starts at 1 s, halfway up the ramp: 0.5. The last starts at 1.75 s: 0.875.',
      ],
      focus: ['sig', 'pat', 's-p', 'cyc', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 's-h0', 's-h1', 's-h2', 's-h3', 's-h4', 's-h5', 's-h6', 's-h7'],
      subs: { pat: 's("hh*8").gain(saw)', h0: '0', h1: '0.125', h2: '0.25', h3: '0.375', h4: '0.5', h5: '0.625', h6: '0.75', h7: '0.875' },
      flows: [{ edge: 's-h0', delay: 0.0, duration: 0.7, pause: 1.3 }, { edge: 's-h1', delay: 0.25, duration: 0.7, pause: 1.3 }, { edge: 's-h2', delay: 0.5, duration: 0.7, pause: 1.3 }, { edge: 's-h3', delay: 0.75, duration: 0.7, pause: 1.3 }, { edge: 's-h4', delay: 1.0, duration: 0.7, pause: 1.3 }, { edge: 's-h5', delay: 1.25, duration: 0.7, pause: 1.3 }, { edge: 's-h6', delay: 1.5, duration: 0.7, pause: 1.3 }, { edge: 's-h7', delay: 1.75, duration: 0.7, pause: 1.3 }],
      states: { h0: 'good', h4: 'good', h7: 'good' },
      metrics: [{ label: 'Hit 1', value: '0' }, { label: 'Hit 5', value: '0.5', tone: 'info' }, { label: 'Hit 8', value: '0.875', tone: 'info' }],
      takeaway: 'A signal has no events. Each event reads it at its own start time.',
      code: 'gain',
    },
    {
      title: 'Quiet to loud, every cycle',
      text: [
        'The hi-hats now swell: each hit is 0.125 louder than the one before, and after 2 s the ramp starts again. The first hit, at gain 0, is silent.',
        'No hit reaches 1, because no hit starts at the very end of the ramp. That swell is a <b>crescendo</b>, written with one word.',
      ],
      focus: ['pat', 'out', 'p-o', 'cyc', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'],
      subs: { out: 'quiet to loud' },
      flows: [{ edge: 'p-o', label: 'quiet', size: 5, duration: 1.4 }, { edge: 'p-o', label: 'loud', tone: 'good', size: 11, delay: 0.9, duration: 1.4 }],
      states: { h0: 'warn', h5: 'good', h6: 'good', h7: 'good', out: 'good' },
      metrics: [{ label: 'Step between hits', value: '1 / 8 = 0.125' }, { label: 'Loudest hit', value: '0.875', tone: 'good' }],
      code: ['hh', 'gain'],
    },
    {
      title: 'Other signals, other movements',
      text: [
        'Swap one word and the knob moves differently. <code>sine</code> glides up and down: its 8 readings start at 0.5, peak at 1 on the third hit and touch 0 on the seventh.',
        '<code>tri</code> goes up and down in straight lines, <code>square</code> jumps between 0 and 1, and <code>perlin</code> wanders at random, smoothly. Each is a different <b>shape</b> of movement.',
      ],
      focus: ['sig', 'cyc', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 's-h0', 's-h1', 's-h2', 's-h3', 's-h4', 's-h5', 's-h6', 's-h7'],
      subs: { pat: 's("hh*8").gain(sine)', sig: 'sine: up, down, up', out: 'a gentle wave', h0: '0.5', h1: '0.85', h2: '1', h3: '0.85', h4: '0.5', h5: '0.15', h6: '0', h7: '0.15' },
      flows: [{ edge: 's-h0', delay: 0.0, duration: 0.7, pause: 1.3 }, { edge: 's-h1', delay: 0.25, duration: 0.7, pause: 1.3 }, { edge: 's-h2', delay: 0.5, duration: 0.7, pause: 1.3 }, { edge: 's-h3', delay: 0.75, duration: 0.7, pause: 1.3 }, { edge: 's-h4', delay: 1.0, duration: 0.7, pause: 1.3 }, { edge: 's-h5', delay: 1.25, duration: 0.7, pause: 1.3 }, { edge: 's-h6', delay: 1.5, duration: 0.7, pause: 1.3 }, { edge: 's-h7', delay: 1.75, duration: 0.7, pause: 1.3 }],
      states: { h2: 'good', h6: 'warn' },
      metrics: [{ label: 'sine at hit 1', value: '0.5' }, { label: 'at hit 3', value: '1', tone: 'good' }, { label: 'at hit 7', value: '0', tone: 'warn' }],
      takeaway: 'Wherever a number goes, a signal can go: the number then moves over time.',
      code: 'shapes',
    },
  ],
  quiz: [
    {
      q: 'What gains do the four hits of s("hh*4").gain(saw) get?',
      options: ['0, 0.25, 0.5, 0.75', '0.25, 0.5, 0.75, 1', '0, 0.33, 0.67, 1', '0.5, 0.5, 0.5, 0.5'],
      answer: 0,
      why: 'Each hit reads the ramp at its own start: 0, 1/4, 2/4 and 3/4 of the way through the cycle. No hit starts at the end, so none reads 1.',
    },
    {
      q: 'sine is 0.5 at the start of the cycle, 1 a quarter in, 0.5 at the half and 0 at three quarters. In s("hh*4").gain(sine), which hit is silent?',
      options: ['The fourth', 'The first', 'The third', 'None of them'],
      answer: 0,
      why: 'The four hits start at 0, 1/4, 1/2 and 3/4 of the cycle and read 0.5, 1, 0.5 and 0. Gain 0 is silence, so the fourth hit is not heard.',
    },
  ],
  readMore: [
    { title: 'Continuous signals', url: 'https://strudel.cc/learn/signals/' },
    { title: 'Workshop: First Effects', url: 'https://strudel.cc/workshop/first-effects/' },
  ],
});

window.LESSONS.push({
  id: 'range-and-slow-aim-the-signal',
  step: 9,
  title: 'range sets how far, slow sets how long',
  summary: 'Mara puts a sine on her bass filter and hears nothing. Two small functions aim the signal: range gives it useful numbers, slow stretches one sweep over 8 seconds.',
  code: { js: `
    note("c2 c3 eb2 g2").s("sawtooth")
      .lpf(sine             // a signal: it moves between 0 and 1 //@sine
        .range(400, 2000)   // how far: from 400 Hz to 2000 Hz //@range
        .slow(4))           // how long: one sweep = 4 cycles = 8 s //@slow
  ` },
  groups: [
    { id: 'sweep', label: 'one sweep of the sine, read at four moments', x: 25, y: 365, w: 890, h: 130, appear: 2 },
  ],
  nodes: [
    { id: 'sig', label: 'sine', sub: '0 to 1 in 2 s', kind: 'service', icon: 'trend', tag: 'signal', x: 100, y: 100, w: 160 },
    { id: 'range', label: '.range(400, 2000)', sub: '0 → 400, 1 → 2000', kind: 'service', icon: 'zap', tag: 'function', x: 350, y: 100, w: 200, appear: 1 },
    { id: 'slow', label: '.slow(4)', sub: '4× slower', kind: 'service', icon: 'zap', tag: 'function', x: 600, y: 100, w: 150, appear: 3 },
    { id: 'lpf', label: 'Bass filter', sub: 'cutoff: 0 to 1 Hz', kind: 'tool', icon: 'filter', tag: 'effect', x: 845, y: 100, w: 180 },
    { id: 'out', label: 'Speakers', sub: 'silence', kind: 'infra', icon: 'speaker', tag: 'audio', x: 845, y: 245, w: 180 },
    { id: 'q0', label: 'start', sub: '0 s · 1200 Hz', kind: 'cell', x: 135, y: 430, w: 190, appear: 2 },
    { id: 'q1', label: '1/4', sub: '0.5 s · 2000 Hz', kind: 'cell', x: 355, y: 430, w: 190, appear: 2 },
    { id: 'q2', label: '1/2', sub: '1 s · 1200 Hz', kind: 'cell', x: 575, y: 430, w: 190, appear: 2 },
    { id: 'q3', label: '3/4', sub: '1.5 s · 400 Hz', kind: 'cell', x: 795, y: 430, w: 190, appear: 2 },
  ],
  edges: [
    { id: 's-l', from: 'sig', to: 'lpf', hide: 1 },
    { id: 's-r', from: 'sig', to: 'range', appear: 1 },
    { id: 'r-l', from: 'range', to: 'lpf', appear: 1, hide: 3 },
    { id: 'r-s', from: 'range', to: 'slow', appear: 3 },
    { id: 'sl-l', from: 'slow', to: 'lpf', appear: 3 },
    { id: 'l-o', from: 'lpf', to: 'out' },
  ],
  steps: [
    {
      title: 'The trap: a sine straight into the filter',
      text: [
        'Mara wants her bass filter to open and close by itself, so she writes <code>.lpf(sine)</code>. The bass goes silent.',
        'A signal moves between 0 and 1. As a cutoff that means 0 to 1 Hz, and almost nothing is that low. The knob turns, but in the wrong <b>range</b> of numbers.',
      ],
      focus: ['sig', 'lpf', 'out', 's-l', 'l-o'],
      flows: [{ edge: 's-l', label: '0 … 1', tone: 'bad' }, { edge: 'l-o', label: 'nothing', tone: 'bad', delay: 1.2 }],
      states: { lpf: 'bad', out: 'bad' },
      metrics: [{ label: 'Signal', value: '0 to 1' }, { label: 'Cutoff', value: '0 to 1 Hz', tone: 'bad' }, { label: 'Heard', value: 'nothing', tone: 'bad' }],
      code: 'sine',
    },
    {
      title: 'range: how far the knob travels',
      text: [
        '<code>.range(400, 2000)</code> <b>rescales</b> the signal: 0 becomes 400 and 1 becomes 2000. The middle, 0.5, lands halfway: 400 + 0.5 × 1600 = 1200.',
        'Now the cutoff moves between 400 Hz (dark) and 2000 Hz (bright), and the bass is back.',
      ],
      focus: ['sig', 'range', 'lpf', 'out', 's-r', 'r-l', 'l-o'],
      subs: { lpf: '400 to 2000 Hz', out: 'dark ↔ bright' },
      flows: [{ edge: 's-r', label: '0.5' }, { edge: 'r-l', label: '1200 Hz', tone: 'good', delay: 0.9 }, { edge: 'l-o', label: 'bass', tone: 'good', delay: 1.8 }],
      states: { range: 'pulse', lpf: 'good' },
      metrics: [{ label: '0', value: '400 Hz' }, { label: '0.5', value: '1200 Hz', tone: 'info' }, { label: '1', value: '2000 Hz' }],
      takeaway: 'range(low, high) turns 0–1 into the numbers the effect needs.',
      code: ['sine', 'range'],
    },
    {
      title: 'One sweep per cycle is too fast',
      text: [
        'A sine does one full up-and-down per cycle. Each of the 4 bass notes reads it at its own start: 1200, 2000, 1200, then 400 Hz.',
        'The whole <b>sweep</b>, bright and back to dark, is over in 2 s. It sounds like a nervous wobble, and Mara wants a slow build.',
      ],
      focus: ['sig', 'sweep', 'q0', 'q1', 'q2', 'q3'],
      states: { q1: 'good', q3: 'warn' },
      metrics: [{ label: 'One sweep', value: '1 cycle = 2 s', tone: 'warn' }, { label: 'Notes per sweep', value: '4' }],
      code: ['sine', 'range'],
    },
    {
      title: 'slow: how long one sweep takes',
      text: [
        '<code>.slow(4)</code> <b>stretches</b> the signal: one sweep now takes 4 cycles, which is 8 s. It is the same function that slows down any pattern.',
        'The peak of 2000 Hz arrives at 2 s and the darkest point at 6 s. Over the whole sweep, 16 bass notes each read the knob, so the filter moves in 16 small steps.',
      ],
      focus: ['slow', 'range', 'lpf', 'r-s', 'sl-l', 'sweep', 'q0', 'q1', 'q2', 'q3'],
      subs: { q0: '0 s · 1200 Hz', q1: '2 s · 2000 Hz', q2: '4 s · 1200 Hz', q3: '6 s · 400 Hz' },
      flows: [{ edge: 'r-s' }, { edge: 'sl-l', label: 'slowly', tone: 'good', delay: 0.9, duration: 2.6 }],
      states: { slow: 'pulse', q1: 'good', q3: 'warn' },
      metrics: [{ label: 'One sweep', value: '4 cycles = 8 s', tone: 'good' }, { label: 'Notes per sweep', value: '4 × 4 = 16', tone: 'info' }],
      code: 'slow',
    },
    {
      title: 'The filter breathes by itself',
      text: [
        'The bass now opens up and closes again every 8 s, with no hands. Left running for a 20-minute set, that would be 150 sweeps Mara never has to play.',
        'Any signal can be aimed the same way: pick a shape, set how far with <code>range</code>, set how long with <code>slow</code>. That hands-free movement is called <b>modulation</b>.',
      ],
      focus: ['sig', 'range', 'slow', 'lpf', 'out', 's-r', 'r-s', 'sl-l', 'l-o'],
      subs: { out: 'breathing bass' },
      flows: [{ edge: 's-r', label: '0 … 1' }, { edge: 'r-s', delay: 0.8 }, { edge: 'sl-l', label: 'over 8 s', tone: 'good', delay: 1.6 }, { edge: 'l-o', label: 'bass', tone: 'good', delay: 2.4 }],
      states: { lpf: 'good', out: 'good' },
      metrics: [{ label: 'How far', value: '400–2000 Hz', tone: 'good' }, { label: 'How long', value: '8 s', tone: 'good' }, { label: 'Sweeps in 20 min', value: '150', tone: 'info' }],
      takeaway: 'signal.range(low, high).slow(cycles): what moves, how far, how long.',
      code: ['sine', 'range', 'slow'],
    },
  ],
  quiz: [
    {
      q: 'Mara writes .gain(sine.range(.4, .8)) on her hi-hats. What is the gain at a moment when the sine is at 0.5?',
      options: ['0.6', '0.5', '0.4', '1.2'],
      answer: 0,
      why: 'range maps 0 to the low number and 1 to the high one. Halfway between 0.4 and 0.8 is 0.4 + 0.5 × 0.4 = 0.6.',
    },
    {
      q: 'She adds .pan(sine.slow(8)) so the hi-hats drift between the speakers. A cycle lasts 2 s. How long does one full trip, there and back, take?',
      options: ['16 s', '8 s', '4 s', '2 s'],
      answer: 0,
      why: 'slow(8) stretches one period of the signal over 8 cycles, and 8 × 2 s = 16 s. No range is needed here: pan already expects 0 to 1.',
    },
  ],
  readMore: [
    { title: 'Workshop: First Effects', url: 'https://strudel.cc/workshop/first-effects/' },
    { title: 'Continuous signals', url: 'https://strudel.cc/learn/signals/' },
  ],
});
