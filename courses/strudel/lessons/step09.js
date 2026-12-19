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
    { id: 'sig', label: 'Signal', sub: 'saw: 0 → 1 every 2 s', kind: 'service', icon: 'trend', tag: 'moving value', x: 480, y: 215, w: 230, appear: 1 },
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
