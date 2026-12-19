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

window.LESSONS.push({
  id: 'every-fourth-cycle',
  step: 11,
  title: 'Change one cycle in four',
  summary: 'Mara adds a drum fill that arrives by itself every 8 seconds: lastOf leaves three cycles alone and changes the fourth.',
  code: { js: `
    s("bd hh sd hh")                 // 4 hits per cycle //@loop
      .lastOf(4, x => x.fast(2))     // 4th cycle: double time //@last
    // .firstOf(4, x => x.fast(2))   // or the 1st cycle instead //@first
  ` },
  groups: [
    { id: 'g1', label: '4 cycles = 8 s', x: 25, y: 216, w: 910, h: 104 },
    { id: 'g2', label: 'inside the 4th cycle: 2 s', x: 30, y: 376, w: 900, h: 104, appear: 2, hide: 3 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: 's("bd hh sd hh")', kind: 'data', icon: 'list', x: 135, y: 90, w: 200 },
    { id: 'fn', label: 'Function', sub: '.lastOf(4, x => x.fast(2))', kind: 'service', icon: 'zap', tag: 'function', x: 480, y: 90, w: 260, appear: 1 },
    { id: 'k0', label: '1st cycle', sub: '4 hits', kind: 'cell', x: 135, y: 270, w: 190 },
    { id: 'k1', label: '2nd cycle', sub: '4 hits', kind: 'cell', x: 365, y: 270, w: 190 },
    { id: 'k2', label: '3rd cycle', sub: '4 hits', kind: 'cell', x: 595, y: 270, w: 190 },
    { id: 'k3', label: '4th cycle', sub: '4 hits', kind: 'cell', x: 825, y: 270, w: 190 },
    { id: 'z0', label: 'bd', sub: '0.25 s', kind: 'cell', x: 95, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z1', label: 'hh', sub: '0.25 s', kind: 'cell', x: 205, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z2', label: 'sd', sub: '0.25 s', kind: 'cell', x: 315, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z3', label: 'hh', sub: '0.25 s', kind: 'cell', x: 425, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z4', label: 'bd', sub: '0.25 s', kind: 'cell', x: 535, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z5', label: 'hh', sub: '0.25 s', kind: 'cell', x: 645, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z6', label: 'sd', sub: '0.25 s', kind: 'cell', x: 755, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'z7', label: 'hh', sub: '0.25 s', kind: 'cell', x: 865, y: 430, w: 90, appear: 2, hide: 3 },
    { id: 'rule', label: 'Count cycles, change one', sub: '.lastOf(8, x => x.rev()): every 8th cycle backwards, once per 16 s', kind: 'note', x: 480, y: 430, w: 560, appear: 4 },
  ],
  edges: [
    { id: 'p-k', from: 'pat', to: 'k0' },
    { id: 'p-f', from: 'pat', to: 'fn', label: 'every cycle', appear: 1 },
    { id: 'f-l', from: 'fn', to: 'k3', label: 'only the 4th', appear: 1, hide: 3 },
    { id: 'k-z', from: 'k3', to: 'z7', appear: 2, hide: 3 },
    { id: 'f-f', from: 'fn', to: 'k0', label: 'only the 1st', appear: 3, hide: 4 },
  ],
  steps: [
    {
      title: 'Four cycles, all alike',
      text: [
        'Mara\'s drum loop plays the same 4 hits in every cycle: 16 hits in 8 seconds, with no landmark anywhere.',
        'Drummers mark the end of a group of bars with a <b>fill</b>: a short, busier variation that says "something new starts now". Mara wants one without touching the keyboard each time.',
      ],
      focus: ['pat', 'g1', 'k0', 'k1', 'k2', 'k3', 'p-k'],
      flows: [{ edge: 'p-k' }],
      metrics: [{ label: '4 cycles', value: '8 s', tone: 'info' }, { label: 'Hits', value: '16' }],
      code: 'loop',
    },
    {
      title: 'lastOf(4, …) picks the fourth',
      text: [
        '<b>lastOf</b> takes a count and a function. It counts the cycles in groups of 4 and applies the function to the last one of each group only.',
        'Cycles 1 to 3 pass through untouched. The 4th goes through <code>x =&gt; x.fast(2)</code>, the arrow function form you know from off.',
      ],
      focus: ['fn', 'k3', 'p-f', 'f-l'],
      flows: [{ edge: 'p-f' }, { edge: 'f-l', label: 'fast(2)', tone: 'warn', delay: 0.9 }],
      states: { k3: 'warn' },
      subs: { k3: '8 hits' },
      metrics: [{ label: 'Untouched', value: '3 cycles', tone: 'info' }, { label: 'Changed', value: '1 cycle', tone: 'warn' }],
      code: 'last',
    },
    {
      title: 'The fill: 8 hits in 2 seconds',
      text: [
        'Inside the 4th cycle the loop plays in <b>double time</b>: bd hh sd hh twice, 8 hits of 0.25 s.',
        'Then the count starts over and three calm cycles follow. The fill comes back every 4 × 2 s = 8 s. A group of 4 cycles now has 4 + 4 + 4 + 8 = 20 hits.',
      ],
      focus: ['k3', 'g2', 'z0', 'z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7', 'k-z'],
      flows: [{ edge: 'k-z', tone: 'warn' }],
      states: { k3: 'warn' },
      metrics: [{ label: 'Fill every', value: '8 s', tone: 'warn' }, { label: 'Hits per 8 s', value: '20' }],
      takeaway: 'lastOf(4, f): three cycles as written, the fourth through f.',
      code: 'last',
    },
    {
      title: 'firstOf(4, …) picks the first',
      text: [
        '<b>firstOf</b> is the mirror image: same count, same function, applied to the first cycle of every 4.',
        'Now the busy cycle opens each group and three calm ones follow. Use lastOf to lead into a change, firstOf to announce one.',
      ],
      focus: ['fn', 'k0', 'f-f', 'g1'],
      flows: [{ edge: 'f-f', label: 'fast(2)', tone: 'warn' }],
      states: { k0: 'warn' },
      subs: { fn: '.firstOf(4, x => x.fast(2))', k0: '8 hits', k3: '4 hits' },
      metrics: [{ label: 'Changed', value: '1st of 4', tone: 'warn' }, { label: 'Hits per 8 s', value: '20' }],
      code: 'first',
    },
    {
      title: 'Any count, any function',
      text: [
        'Both arguments are free. <code>.lastOf(8, x =&gt; x.rev())</code> plays every 8th cycle backwards, once per 16 seconds.',
        'Listeners feel music in groups of 4 or 8 cycles, called <b>phrases</b>. With one line, Mara\'s loop marks its own phrases while her hands are busy with something else.',
      ],
      focus: ['rule', 'fn', 'g1', 'k0', 'k1', 'k2', 'k3'],
      states: { fn: 'good', pat: 'good', k3: 'warn' },
      subs: { fn: '.lastOf(n, x => …)', k0: '4 hits', k3: 'changed' },
      takeaway: 'firstOf and lastOf count cycles and change one of every n. A fill that plays itself.',
      code: ['last', 'first'],
    },
  ],
  quiz: [
    {
      q: 'Mara writes s("bd sd").lastOf(8, x => x.fast(2)) at the default tempo (one cycle = 2 s). How often does the fast cycle come?',
      options: ['Every 16 s', 'Every 8 s', 'Every 2 s', 'Every 4 s'],
      answer: 0,
      why: 'lastOf(8, …) changes one cycle of every 8. Eight cycles of 2 s are 16 s.',
    },
    {
      q: 'She plays s("bd sd").firstOf(3, x => x.fast(2)). How many hits are there in the first 3 cycles?',
      options: ['8', '6', '12', '10'],
      answer: 0,
      why: 'Only the first of every 3 cycles is doubled: 4 hits, then 2, then 2. That makes 8.',
    },
  ],
  readMore: [
    { title: 'Conditional modifiers', url: 'https://strudel.cc/learn/conditional-modifiers/' },
  ],
});

window.LESSONS.push({
  id: 'struct-and-mask',
  step: 11,
  title: 'A stencil over a pattern: struct and mask',
  summary: 'Mara lays a second, very simple pattern over her chord like a stencil: struct gives the chord a rhythm, mask switches whole cycles on and off.',
  code: { js: `
    note("[c3,eb3,g3]").s("piano")   // one held chord per cycle //@chord
      .struct("x ~ x x")             // hit, rest, hit, hit //@struct
      .mask("<1 0>")                 // one cycle on, one off //@mask
  ` },
  groups: [
    { id: 'g1', label: 'one cycle = 2 s', x: 245, y: 40, w: 690, h: 410, hide: 3 },
    { id: 'g2', label: 'two cycles = 4 s', x: 245, y: 40, w: 690, h: 410, appear: 3 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: 'note("[c3,eb3,g3]")', kind: 'data', icon: 'list', x: 120, y: 100, w: 200 },
    { id: 'fn', label: 'Stencil', sub: '.struct("x ~ x x")', kind: 'service', icon: 'zap', tag: 'function', x: 120, y: 250, w: 200, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'what gets through', kind: 'infra', icon: 'speaker', tag: 'audio', x: 120, y: 400, w: 200, appear: 2 },
    { id: 'a', label: 'C minor chord: c3 eb3 g3', sub: 'held for the whole 2 s', kind: 'cell', x: 590, y: 100, w: 660, hide: 3 },
    { id: 'b0', label: 'x', sub: '0 s', kind: 'cell', x: 335, y: 250, w: 150, appear: 1, hide: 3 },
    { id: 'b1', label: '~', sub: '0.5 s', kind: 'cell', x: 505, y: 250, w: 150, appear: 1, hide: 3 },
    { id: 'b2', label: 'x', sub: '1 s', kind: 'cell', x: 675, y: 250, w: 150, appear: 1, hide: 3 },
    { id: 'b3', label: 'x', sub: '1.5 s', kind: 'cell', x: 845, y: 250, w: 150, appear: 1, hide: 3 },
    { id: 'c0', label: 'chord', sub: '0.5 s slot', kind: 'cell', x: 335, y: 400, w: 150, appear: 2, hide: 3 },
    { id: 'c1', label: 'silence', sub: '0.5 s', kind: 'cell', x: 505, y: 400, w: 150, appear: 2, hide: 3 },
    { id: 'c2', label: 'chord', sub: '0.5 s slot', kind: 'cell', x: 675, y: 400, w: 150, appear: 2, hide: 3 },
    { id: 'c3', label: 'chord', sub: '0.5 s slot', kind: 'cell', x: 845, y: 400, w: 150, appear: 2, hide: 3 },
    { id: 'ma0', label: '1st cycle', sub: 'chord, rest, chord, chord', kind: 'cell', x: 420, y: 100, w: 320, appear: 3 },
    { id: 'ma1', label: '2nd cycle', sub: 'chord, rest, chord, chord', kind: 'cell', x: 760, y: 100, w: 320, appear: 3 },
    { id: 'mb0', label: '1', sub: 'let through', kind: 'cell', x: 420, y: 250, w: 320, appear: 3 },
    { id: 'mb1', label: '0', sub: 'block', kind: 'cell', x: 760, y: 250, w: 320, appear: 3 },
    { id: 'mc0', label: '3 chords', sub: '0 s to 2 s', kind: 'cell', x: 420, y: 400, w: 320, appear: 3 },
    { id: 'mc1', label: 'silence', sub: '2 s to 4 s', kind: 'cell', x: 760, y: 400, w: 320, appear: 3 },
    { id: 'rule', label: 'struct: the stencil decides WHEN · mask: the stencil decides IF', sub: 'the notes always come from the pattern underneath', kind: 'note', x: 590, y: 500, w: 600, appear: 4 },
  ],
  edges: [
    { id: 'p-a', from: 'pat', to: 'a', hide: 3 },
    { id: 'f-b', from: 'fn', to: 'b0', appear: 1, hide: 3 },
    { id: 'o-c', from: 'c0', to: 'out', appear: 2, hide: 3 },
    { id: 'b0-c0', from: 'b0', to: 'c0', appear: 2, hide: 3 },
    { id: 'b2-c2', from: 'b2', to: 'c2', appear: 2, hide: 3 },
    { id: 'b3-c3', from: 'b3', to: 'c3', appear: 2, hide: 3 },
    { id: 'p-m', from: 'pat', to: 'ma0', appear: 3 },
    { id: 'f-m', from: 'fn', to: 'mb0', appear: 3 },
    { id: 'o-m', from: 'mc0', to: 'out', appear: 3 },
    { id: 'ma0-mb0', from: 'ma0', to: 'mb0', appear: 3 },
    { id: 'mb0-mc0', from: 'mb0', to: 'mc0', appear: 3 },
    { id: 'ma1-mb1', from: 'ma1', to: 'mb1', appear: 3 },
  ],
  steps: [
    {
      title: 'A chord with no rhythm',
      text: [
        'Mara plays a C minor chord: c3, eb3 and g3 together. Written like this it sounds once per cycle and rings for the whole 2 seconds.',
        'The notes are right, but nothing moves. She wants the same chord to hit in a <b>rhythm</b>, and she does not want to retype the three notes for every hit.',
      ],
      focus: ['pat', 'a', 'p-a', 'g1'],
      flows: [{ edge: 'p-a' }],
      metrics: [{ label: 'Chords per cycle', value: '1', tone: 'info' }, { label: 'Length', value: '2 s' }],
      code: 'chord',
    },
    {
      title: 'struct: a rhythm written with x and ~',
      text: [
        '<b>struct</b> takes a second pattern that holds no notes at all, only a rhythm. An <code>x</code> means "something starts here", a <code>~</code> means "nothing here".',
        '<code>.struct("x ~ x x")</code> cuts the cycle into 4 slots of 0.5 s: hit, rest, hit, hit.',
      ],
      focus: ['fn', 'b0', 'b1', 'b2', 'b3', 'f-b'],
      flows: [{ edge: 'f-b' }],
      states: { b0: 'good', b2: 'good', b3: 'good' },
      metrics: [{ label: 'Slots', value: '4 × 0.5 s', tone: 'info' }, { label: 'x', value: '3' }, { label: '~', value: '1' }],
      code: 'struct',
    },
    {
      title: 'The chord shows through the holes',
      text: [
        'Think of the rhythm as a <b>stencil</b> laid over the chord. Where there is an x, the chord gets through. Where there is a ~, it does not.',
        'The speakers play the chord at 0 s, 1 s and 1.5 s, each time in its own 0.5 s slot. The notes come from the first pattern, the timing from the stencil.',
      ],
      focus: ['a', 'b0', 'b2', 'b3', 'c0', 'c1', 'c2', 'c3', 'out', 'b0-c0', 'b2-c2', 'b3-c3', 'o-c'],
      flows: [{ edge: 'b0-c0', label: 'chord', tone: 'good', delay: 0 }, { edge: 'b2-c2', tone: 'good', delay: 1 }, { edge: 'b3-c3', tone: 'good', delay: 1.5 }],
      states: { c1: 'warn', out: 'good' },
      metrics: [{ label: 'Chords per cycle', value: '3', tone: 'good' }, { label: 'One slot', value: '0.5 s' }],
      takeaway: 'struct keeps the notes and replaces the rhythm.',
      code: ['chord', 'struct'],
    },
    {
      title: 'mask: a stencil for whole cycles',
      text: [
        '<b>mask</b> uses 1 and 0 the same way, but it adds no rhythm. It only decides whether what is already there may pass: 1 lets it through, 0 blocks it.',
        '<code>.mask("&lt;1 0&gt;")</code> has one value per cycle. The chords play for 2 s, then 2 s of silence, and so on.',
      ],
      focus: ['fn', 'ma0', 'ma1', 'mb0', 'mb1', 'mc0', 'mc1', 'ma0-mb0', 'mb0-mc0', 'ma1-mb1', 'f-m'],
      flows: [{ edge: 'ma0-mb0', tone: 'good' }, { edge: 'mb0-mc0', tone: 'good', delay: 0.9 }, { edge: 'ma1-mb1', tone: 'bad', delay: 1.8 }],
      states: { mb0: 'good', mb1: 'bad', mc1: 'warn' },
      subs: { pat: 'chord + rhythm', fn: '.mask("<1 0>")' },
      metrics: [{ label: 'Cycle 1', value: '3 chords', tone: 'good' }, { label: 'Cycle 2', value: '0 chords', tone: 'warn' }],
      code: 'mask',
    },
    {
      title: 'Two stencils, two questions',
      text: [
        'Both functions lay a simple on/off pattern over another pattern. struct answers <em>when</em> things happen. mask answers <em>if</em> they happen.',
        'This keeps <b>rhythm and notes separate</b>: Mara can change the chord and keep the rhythm, or change the rhythm and keep the chord, by editing one string.',
      ],
      focus: ['rule', 'pat', 'fn', 'out'],
      states: { pat: 'good', fn: 'good', out: 'good', mb0: 'good', mb1: 'bad' },
      takeaway: 'struct("x ~ x x") imposes a rhythm. mask("&lt;1 0&gt;") lets it through or silences it.',
      code: ['struct', 'mask'],
    },
  ],
  quiz: [
    {
      q: 'Mara plays note("c2").s("sawtooth").struct("x x ~ x"). What does she hear in one cycle of 2 s?',
      options: [
        'Three bass notes of 0.5 s, with silence from 1 s to 1.5 s',
        'One bass note that lasts 2 s',
        'Four bass notes of 0.5 s',
        'Three bass notes that share the 2 s equally',
      ],
      answer: 0,
      why: 'struct imposes its rhythm on the note. Four slots of 0.5 s: x, x, ~, x. The note sounds in the three x slots and the third slot stays silent.',
    },
    {
      q: 'She adds .mask("<1 1 1 0>") to her kick drum s("bd*4"). What happens?',
      options: [
        'The kick plays for 3 cycles (6 s), then is silent for 1 cycle (2 s)',
        'The kick plays 3 of its 4 hits in every cycle',
        'The kick gets a new rhythm of 3 hits',
        'The kick plays only on every 4th cycle',
      ],
      answer: 0,
      why: 'The angle brackets give one value per cycle. mask lets the pattern through where the value is 1 and blocks it where it is 0. It never adds or moves hits.',
    },
  ],
  readMore: [
    { title: 'Conditional modifiers', url: 'https://strudel.cc/learn/conditional-modifiers/' },
    { title: 'Mini-notation', url: 'https://strudel.cc/learn/mini-notation/' },
  ],
});
