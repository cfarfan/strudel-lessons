// Step 11: Chance and conditions
window.LESSONS.push({
  id: 'chance-that-repeats',
  step: 11,
  title: 'Random, but the same every time',
  summary: 'Mara lets chance drop and change some of her hi-hats, and learns why the "random" result is identical every time she starts the set.',
  code: { js: `
    $: s("bd*4, [~ cp]*2").bank("RolandTR909")
    $: s("hh*8?").bank("RolandTR909")   // ? = 50% drop //@q
      .sometimes(x => x.speed(2))       // change half //@some
    // .degradeBy(0.2) drops 20% of the hits //@deg
  ` },
  groups: [
    { id: 'g1', label: 'cycle 3 = 2 s', x: 30, y: 216, w: 900, h: 104 },
    { id: 'g2', label: 'cycle 3 again, after a stop and a fresh start', x: 30, y: 376, w: 900, h: 104, appear: 3, hide: 4 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: 's("hh*8")', kind: 'data', icon: 'list', x: 120, y: 100, w: 180 },
    { id: 'dice', label: 'Chance', sub: 'drop: 50% per hit', kind: 'service', icon: 'dice', tag: 'function', x: 425, y: 100, w: 190, appear: 1 },
    { id: 'cyc', label: 'Clock', sub: 'now: cycle 3', kind: 'service', icon: 'clock', x: 800, y: 100, w: 200, appear: 3 },
    { id: 'h0', label: 'hh', kind: 'cell', x: 95, y: 270, w: 90 },
    { id: 'h1', label: 'hh', kind: 'cell', x: 205, y: 270, w: 90 },
    { id: 'h2', label: 'hh', kind: 'cell', x: 315, y: 270, w: 90 },
    { id: 'h3', label: 'hh', kind: 'cell', x: 425, y: 270, w: 90 },
    { id: 'h4', label: 'hh', kind: 'cell', x: 535, y: 270, w: 90 },
    { id: 'h5', label: 'hh', kind: 'cell', x: 645, y: 270, w: 90 },
    { id: 'h6', label: 'hh', kind: 'cell', x: 755, y: 270, w: 90 },
    { id: 'h7', label: 'hh', kind: 'cell', x: 865, y: 270, w: 90 },
    { id: 'r0', label: 'hh', kind: 'cell', x: 95, y: 430, w: 90, sub: 'plays', appear: 3, hide: 4 },
    { id: 'r1', label: 'hh', kind: 'cell', x: 205, y: 430, w: 90, sub: 'plays', appear: 3, hide: 4 },
    { id: 'r2', label: 'hh', kind: 'cell', x: 315, y: 430, w: 90, sub: 'plays', appear: 3, hide: 4 },
    { id: 'r3', label: 'hh', kind: 'cell', x: 425, y: 430, w: 90, sub: 'dropped', appear: 3, hide: 4 },
    { id: 'r4', label: 'hh', kind: 'cell', x: 535, y: 430, w: 90, sub: 'plays', appear: 3, hide: 4 },
    { id: 'r5', label: 'hh', kind: 'cell', x: 645, y: 430, w: 90, sub: 'plays', appear: 3, hide: 4 },
    { id: 'r6', label: 'hh', kind: 'cell', x: 755, y: 430, w: 90, sub: 'plays', appear: 3, hide: 4 },
    { id: 'r7', label: 'hh', kind: 'cell', x: 865, y: 430, w: 90, sub: 'dropped', appear: 3, hide: 4 },
  ],
  edges: [
    { id: 'p-h', from: 'pat', to: 'h0', hide: 1 },
    { id: 'p-d', from: 'pat', to: 'dice', label: '8 hits', appear: 1 },
    { id: 'd-h', from: 'dice', to: 'h3', label: 'keep or drop', appear: 1 },
    { id: 'c-d', from: 'cyc', to: 'dice', label: 'the time', appear: 3 },
  ],
  steps: [
    {
      title: 'Eight hats, all the same',
      text: [
        'Mara\'s hi-hat line is <code>s("hh*8")</code>: 8 hits per cycle, one every 0.25 s, every cycle, for 20 minutes. It sounds like a machine.',
        'A drummer would leave some hits out. Mara wants <b>variation</b> without typing each cycle by hand. Look at one cycle of her set, cycle 3.',
      ],
      focus: ['pat', 'g1', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'p-h'],
      flows: [{ edge: 'p-h' }],
      metrics: [{ label: 'Hats per cycle', value: '8', tone: 'info' }, { label: 'One every', value: '0.25 s' }],
    },
    {
      title: 'A question mark flips a coin per hit',
      text: [
        'She adds one character: <code>s("hh*8?")</code>. The <b>?</b> gives every hit a 50% chance of being dropped.',
        'In the cycle drawn here, 4 of the 8 hats are gone. Another cycle loses other hats, sometimes 3, sometimes 5. On average, half.',
      ],
      focus: ['dice', 'g1', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'p-d', 'd-h'],
      flows: [{ edge: 'p-d' }, { edge: 'd-h', label: '4 left', tone: 'warn', delay: 0.9 }],
      states: { h1: 'bad', h3: 'bad', h4: 'bad', h7: 'bad' },
      subs: { pat: 's("hh*8?")', h0: 'plays', h1: 'dropped', h2: 'plays', h3: 'dropped', h4: 'dropped', h5: 'plays', h6: 'plays', h7: 'dropped' },
      metrics: [{ label: 'Chance to drop', value: '50%', tone: 'warn' }, { label: 'Heard this cycle', value: '4 of 8' }],
      code: 'q',
    },
    {
      title: '.degradeBy(0.2): choose how much',
      text: [
        'Half is a lot. The function <b>degradeBy</b> does the same job with an amount you choose: <code>.degradeBy(0.2)</code> drops 20% of the hits.',
        'With 8 hats per cycle that is 1 or 2 dropped in most cycles. In the string you can write the same thing as <code>"hh*8?0.2"</code>.',
      ],
      focus: ['dice', 'g1', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'd-h'],
      flows: [{ edge: 'p-d' }, { edge: 'd-h', label: '6 left', tone: 'good', delay: 0.9 }],
      states: { h3: 'bad', h7: 'bad' },
      subs: { pat: 's("hh*8").degradeBy(0.2)', dice: 'drop: 20% per hit', h1: 'plays', h4: 'plays' },
      metrics: [{ label: 'Chance to drop', value: '20%', tone: 'good' }, { label: 'Heard this cycle', value: '6 of 8' }],
      code: 'deg',
    },
    {
      title: 'The dice read the clock',
      text: [
        'Here is the surprise. Strudel does not roll new dice on every run. It computes each "random" choice from the time: which cycle, and where in it. This is <b>repeatable randomness</b>.',
        'Stop with Ctrl+. and start again: cycle 3 drops exactly the same hats. What Mara rehearsed is what the audience hears.',
      ],
      focus: ['cyc', 'dice', 'c-d', 'g1', 'g2', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'],
      flows: [{ edge: 'c-d', label: 'cycle 3' }, { edge: 'd-h', label: 'same drops', tone: 'good', delay: 0.9 }],
      states: { h3: 'bad', h7: 'bad', r3: 'bad', r7: 'bad' },
      metrics: [{ label: 'Rehearsal, cycle 3', value: '6 of 8', tone: 'info' }, { label: 'Tonight, cycle 3', value: 'the same 6', tone: 'good' }],
      takeaway: 'Same code + same cycle = same "random" result.',
      code: 'deg',
    },
    {
      title: '.sometimes: change hits, keep them all',
      text: [
        'Chance can also change hits and keep them. <code>.sometimes(x =&gt; x.speed(2))</code> applies the function to about half of the hits.',
        'Those hats play at double speed, so they sound shorter and higher. <b>sometimes</b> is repeatable in the same way: the same hats change every time cycle 3 comes around after a fresh start.',
      ],
      focus: ['dice', 'cyc', 'g1', 'h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'd-h', 'c-d'],
      flows: [{ edge: 'c-d', label: 'cycle 3' }, { edge: 'd-h', label: 'change 4', tone: 'info', delay: 0.9 }],
      states: { h0: 'warn', h2: 'warn', h5: 'warn', h6: 'warn', dice: 'good', cyc: 'good' },
      subs: { pat: '.sometimes(x => x.speed(2))', dice: 'change: 50% per hit', h0: 'speed 2', h1: 'speed 1', h2: 'speed 2', h3: 'speed 1', h4: 'speed 1', h5: 'speed 2', h6: 'speed 2', h7: 'speed 1' },
      labels: { 'd-h': 'change or not' },
      metrics: [{ label: 'Hats heard', value: '8 of 8', tone: 'good' }, { label: 'Changed this cycle', value: '4' }],
      takeaway: '? and degradeBy drop hits, sometimes changes them. All three give the same result at the same cycle.',
      code: 'some',
    },
  ],
  quiz: [
    {
      q: 'At rehearsal, s("cp*8?") left a gap at the start of cycle 10 that Mara loved. Tonight she starts the set from the beginning with the same code. What happens at cycle 10?',
      options: [
        'The same gap: the random choices depend only on the time',
        'Probably something else: every run rolls new dice',
        'No gaps at all: randomness is switched off after the first run',
        'It depends on how fast her laptop is',
      ],
      answer: 0,
      why: 'Strudel computes "random" values from the position in time. The same code asked about the same cycle gives the same answer on every run.',
    },
    {
      q: 'She plays s("cp*16").degradeBy(0.25). About how many claps does she hear per cycle, on average?',
      options: ['12', '4', '16', '8'],
      answer: 0,
      why: 'degradeBy(0.25) drops 25% of the events. A quarter of 16 is 4, so about 12 remain. The exact count varies from cycle to cycle.',
    },
  ],
  readMore: [
    { title: 'Random modifiers', url: 'https://strudel.cc/learn/random-modifiers/' },
    { title: 'Mini-notation', url: 'https://strudel.cc/learn/mini-notation/' },
  ],
});
