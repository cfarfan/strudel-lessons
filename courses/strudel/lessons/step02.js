// Step 2: Brackets: time inside time
window.LESSONS.push({
  id: 'square-brackets-share-a-slot',
  step: 2,
  title: 'Square brackets share one slot',
  summary: 'Mara wants quick hi-hats between her kick and snare. Square brackets pack several sounds into one slot without moving anything else.',
  code: { js: `
    s("bd [hh hh] sd [hh hh hh]")   // [ ] = one slot //@line
  ` },
  groups: [
    { id: 'cyc', label: 'one cycle = 2 s', x: 20, y: 205, w: 920, h: 180 },
    { id: 'g2', label: 'one slot = 0.5 s', x: 254, y: 250, w: 212, h: 118, appear: 1 },
    { id: 'g4', label: 'one slot = 0.5 s', x: 700, y: 250, w: 220, h: 118, appear: 2 },
  ],
  nodes: [
    { id: 'mara', label: 'Mara', sub: 'wants quick hats', kind: 'user', icon: 'user', x: 130, y: 90, w: 190 },
    { id: 'pat', label: 'Pattern', sub: '"bd hh sd hh"', kind: 'data', icon: 'list', x: 560, y: 90, w: 300 },
    { id: 's1', label: 'bd', sub: '0.5 s', kind: 'cell', x: 135, y: 315, w: 190 },
    { id: 'h2', label: 'hh', sub: '0.5 s', kind: 'cell', x: 360, y: 315, w: 190, hide: 1 },
    { id: 'h2a', label: 'hh', sub: '0.25 s', kind: 'cell', x: 308, y: 315, w: 88, appear: 1 },
    { id: 'h2b', label: 'hh', sub: '0.25 s', kind: 'cell', x: 412, y: 315, w: 88, appear: 1 },
    { id: 's3', label: 'sd', sub: '0.5 s', kind: 'cell', x: 585, y: 315, w: 190 },
    { id: 'h4', label: 'hh', sub: '0.5 s', kind: 'cell', x: 810, y: 315, w: 190, hide: 2 },
    { id: 'h4a', label: 'hh', sub: '0.167 s', kind: 'cell', x: 739, y: 315, w: 58, appear: 2 },
    { id: 'h4b', label: 'hh', sub: '0.167 s', kind: 'cell', x: 810, y: 315, w: 58, appear: 2 },
    { id: 'h4c', label: 'hh', sub: '0.167 s', kind: 'cell', x: 881, y: 315, w: 58, appear: 2 },
    { id: 'nest', label: 'Brackets can sit inside brackets', sub: '"bd [hh [hh hh]]": bd 1 s · hh 0.5 s · hh 0.25 s · hh 0.25 s', kind: 'note', x: 480, y: 465, w: 520, appear: 4 },
  ],
  edges: [
    { id: 'm-p', from: 'mara', to: 'pat', label: 'types' },
  ],
  steps: [
    {
      title: 'Four slots of 0.5 s',
      text: [
        'Mara\'s drum line <code>s("bd hh sd hh")</code> has four items, so the 2 s cycle is cut into four equal slots of 0.5 s.',
        'She wants two quick hi-hats where the first <code>hh</code> is. If she types one more <code>hh</code>, there are five items and <b>every slot</b> shrinks to 0.4 s. The snare moves.',
      ],
      focus: ['cyc', 's1', 'h2', 's3', 'h4'],
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Slots', value: '4' }, { label: 'Each slot', value: '0.5 s' }],
    },
    {
      title: 'Brackets keep it to one slot',
      text: [
        'She wraps two hats in <b>square brackets</b>: <code>[hh hh]</code>. The brackets count as one item, so there are still four slots of 0.5 s.',
        'The two hats share that single slot: 0.25 s each.',
      ],
      focus: ['mara', 'pat', 'm-p', 'g2', 'h2a', 'h2b'],
      flows: [{ edge: 'm-p', label: '[hh hh]' }],
      subs: { pat: '"bd [hh hh] sd hh"' },
      states: { h2a: 'pulse', h2b: 'pulse' },
      metrics: [{ label: 'Slots', value: '4', tone: 'info' }, { label: 'Slot 2', value: '0.5 s' }, { label: 'Each hat in it', value: '0.25 s', tone: 'good' }],
      code: 'line',
    },
    {
      title: 'Three in a slot works too',
      text: [
        'In the last slot she writes <code>[hh hh hh]</code>. What is inside the brackets is a <b>sub-sequence</b>: a small sequence that follows the same rule as the cycle.',
        'Its time is divided equally: 0.5 s ÷ 3 ≈ 0.167 s per hat.',
      ],
      focus: ['pat', 'g4', 'h4a', 'h4b', 'h4c'],
      flows: [{ edge: 'm-p', label: '[hh hh hh]' }],
      subs: { pat: '"bd [hh hh] sd [hh hh hh]"' },
      states: { h4a: 'pulse', h4b: 'pulse', h4c: 'pulse' },
      metrics: [{ label: 'Slots', value: '4', tone: 'info' }, { label: 'Slot 4', value: '0.5 s' }, { label: 'Each hat in it', value: '≈ 0.167 s', tone: 'good' }],
      code: 'line',
    },
    {
      title: 'Kick and snare did not move',
      text: [
        'The cycle now holds seven sounds, but the kick still starts at 0 s and the snare at 1 s.',
        'Brackets only change time <b>inside</b> their own slot. The beat around them stays steady.',
      ],
      focus: ['s1', 's3', 'cyc'],
      subs: { s1: 'starts at 0 s', s3: 'starts at 1 s' },
      states: { s1: 'good', s3: 'good' },
      metrics: [{ label: 'Sounds per cycle', value: '7' }, { label: 'bd starts', value: '0 s', tone: 'good' }, { label: 'sd starts', value: '1 s', tone: 'good' }],
      takeaway: '[a b] = several sounds in the time of one. Nothing outside the brackets moves.',
      code: 'line',
    },
    {
      title: 'Brackets inside brackets',
      text: [
        'Brackets can <b>nest</b>: a slot inside a slot inside a slot. In <code>"bd [hh [hh hh]]"</code> there are two slots of 1 s.',
        'The second is halved into 0.5 s and 0.5 s, and the inner brackets halve their part again: 0.25 s each.',
      ],
      focus: ['nest'],
      states: { nest: 'pulse' },
      metrics: [{ label: 'Outer slot', value: '1 s' }, { label: 'Inside it', value: '0.5 s' }, { label: 'Inside that', value: '0.25 s', tone: 'good' }],
      takeaway: 'Count the items at each level and divide that level\'s time equally.',
    },
  ],
  quiz: [
    {
      q: 'At the default tempo (cycle = 2 s), how long is each snare in s("bd [sd sd sd sd]")?',
      options: [
        '0.25 s: the brackets are one slot of 1 s, shared by four snares',
        '0.4 s: five sounds share the 2 s cycle',
        '0.5 s: four snares share the 2 s cycle',
        '1 s: each snare gets the full bracket slot',
      ],
      answer: 0,
      why: 'The top level has two items, bd and the brackets, so each gets 1 s. The four snares divide that 1 s equally.',
    },
    {
      q: 'Mara plays s("[bd sd] hh"). When does the hi-hat start?',
      options: [
        '1 s into the cycle',
        '0.67 s into the cycle',
        '1.33 s into the cycle',
        '0.5 s into the cycle',
      ],
      answer: 0,
      why: 'There are two top-level items, so each slot is 1 s. The brackets fill the first second, and hh starts with the second slot.',
    },
  ],
  readMore: [
    { title: 'Mini-notation', url: 'https://strudel.cc/learn/mini-notation/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});

window.LESSONS.push({
  id: 'star-speeds-slash-slows',
  step: 2,
  title: 'Star speeds up, slash slows down',
  summary: 'Mara doubles her hi-hats with * and stretches a four-note bass line over 8 seconds with /, without touching the tempo.',
  code: { js: `
    $: s("bd hh*2 sd hh*2")   // *2: twice in one slot //@star
    $: note("[c2 eb2 g2 bb2]/4")   // /4: over 4 cycles //@slash
      .s("sawtooth").lpf(800)
  ` },
  groups: [
    { id: 'cyc', label: 'drums · one cycle = 2 s', x: 20, y: 62, w: 920, h: 142 },
    { id: 'four', label: 'bass · four cycles = 8 s', x: 45, y: 338, w: 870, h: 142, appear: 3 },
  ],
  nodes: [
    { id: 's1', label: 'bd', sub: '0.5 s', kind: 'cell', x: 135, y: 145, w: 190 },
    { id: 'h2', label: 'hh', sub: '0.5 s', kind: 'cell', x: 360, y: 145, w: 190, hide: 1 },
    { id: 'h2a', label: 'hh', sub: '0.25 s', kind: 'cell', x: 308, y: 145, w: 88, appear: 1 },
    { id: 'h2b', label: 'hh', sub: '0.25 s', kind: 'cell', x: 412, y: 145, w: 88, appear: 1 },
    { id: 's3', label: 'sd', sub: '0.5 s', kind: 'cell', x: 585, y: 145, w: 190 },
    { id: 'h4', label: 'hh', sub: '0.5 s', kind: 'cell', x: 810, y: 145, w: 190, hide: 1 },
    { id: 'h4a', label: 'hh', sub: '0.25 s', kind: 'cell', x: 758, y: 145, w: 88, appear: 1 },
    { id: 'h4b', label: 'hh', sub: '0.25 s', kind: 'cell', x: 862, y: 145, w: 88, appear: 1 },
    { id: 'grp', label: '"[bd sd]*2" plays as "bd sd bd sd"', sub: 'the whole group runs twice per cycle: 0.5 s per sound', kind: 'note', x: 480, y: 270, w: 500, appear: 2 },
    { id: 'n1', label: 'c2', sub: 'cycle 1 · 2 s', kind: 'cell', x: 150, y: 420, w: 170, appear: 3 },
    { id: 'n2', label: 'eb2', sub: 'cycle 2 · 2 s', kind: 'cell', x: 370, y: 420, w: 170, appear: 3 },
    { id: 'n3', label: 'g2', sub: 'cycle 3 · 2 s', kind: 'cell', x: 590, y: 420, w: 170, appear: 3 },
    { id: 'n4', label: 'bb2', sub: 'cycle 4 · 2 s', kind: 'cell', x: 810, y: 420, w: 170, appear: 3 },
  ],
  edges: [
    { id: 'e12', from: 'n1', to: 'n2', appear: 3 },
    { id: 'e23', from: 'n2', to: 'n3', appear: 3 },
    { id: 'e34', from: 'n3', to: 'n4', appear: 3 },
  ],
  steps: [
    {
      title: 'Four slots, and Mara wants more hats',
      text: [
        'Mara\'s drum line <code>s("bd hh sd hh")</code> has four slots of 0.5 s. She wants every hi-hat to hit twice.',
        'Two signs change the speed of one item without changing the tempo of the set. They are the <b>speed operators</b>: <code>*</code> and <code>/</code>.',
      ],
      focus: ['cyc', 's1', 'h2', 's3', 'h4'],
      states: { h2: 'pulse', h4: 'pulse' },
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Slots', value: '4' }, { label: 'Each slot', value: '0.5 s' }],
    },
    {
      title: 'hh*2: twice as fast, same slot',
      text: [
        'She types <code>hh*2</code>. The <b>star</b> means "times": play this item 2 times as fast. It stays in its own slot of 0.5 s, so two hats of 0.25 s fit there.',
        'Kick and snare do not move. <code>hh*2</code> sounds the same as <code>[hh hh]</code>, with less typing.',
      ],
      focus: ['h2a', 'h2b', 'h4a', 'h4b'],
      states: { h2a: 'good', h2b: 'good', h4a: 'good', h4b: 'good' },
      metrics: [{ label: 'Slots', value: '4', tone: 'info' }, { label: 'hh*2 slot', value: '0.5 s' }, { label: 'Each hat', value: '0.25 s', tone: 'good' }],
      code: 'star',
    },
    {
      title: 'A star after brackets repeats the group',
      text: [
        'The star also works on a <b>group</b> in square brackets. <code>"[bd sd]*2"</code> runs the whole group twice in its slot.',
        'On its own in a cycle, it plays bd sd bd sd: four sounds of 0.5 s.',
      ],
      focus: ['grp'],
      states: { grp: 'pulse' },
      metrics: [{ label: 'Group', value: 'bd sd' }, { label: 'Times per cycle', value: '2', tone: 'good' }, { label: 'Each sound', value: '0.5 s' }],
      code: 'star',
    },
    {
      title: 'Slash stretches a group over cycles',
      text: [
        'For the bass, Mara wants the opposite: slow. <code>[c2 eb2 g2 bb2]</code> alone would fit in one cycle, 0.5 s per note.',
        'The <b>slash</b> divides the speed. With <code>/4</code> the group takes 4 cycles, which is 8 s. Each cycle plays one note, 2 s long.',
      ],
      focus: ['four', 'n1', 'n2', 'n3', 'n4', 'e12', 'e23', 'e34'],
      flows: [
        { edge: 'e12', delay: 0 },
        { edge: 'e23', delay: 1 },
        { edge: 'e34', delay: 2 },
      ],
      metrics: [{ label: 'Without /4', value: '0.5 s per note' }, { label: 'With /4', value: '2 s per note', tone: 'good' }, { label: 'Bass loop', value: '8 s', tone: 'info' }],
      takeaway: 'A slash is how one pattern gets longer than a cycle.',
      code: 'slash',
    },
    {
      title: 'Two speeds, one clock',
      text: [
        'Both lines play together. The drums repeat every 2 s. The bass needs 8 s to come around, which is four drum loops.',
        'The clock never changed. <code>*</code> and <code>/</code> change the <b>local speed</b> of the item they are attached to, and nothing else.',
      ],
      focus: ['cyc', 'four'],
      states: { s1: 'good', s3: 'good', h2a: 'good', h2b: 'good', h4a: 'good', h4b: 'good', n1: 'good', n2: 'good', n3: 'good', n4: 'good' },
      metrics: [{ label: 'Drum loop', value: '2 s' }, { label: 'Bass loop', value: '8 s' }, { label: 'Tempo', value: 'unchanged', tone: 'good' }],
      takeaway: 'x*2: twice as fast in its slot. [x y]/4: four times as slow, spread over 4 cycles.',
      code: ['star', 'slash'],
    },
  ],
  quiz: [
    {
      q: 'At the default tempo (cycle = 2 s), how long is each hi-hat in s("hh*4 sd")?',
      options: [
        '0.25 s: the slot is 1 s and holds four hats',
        '0.5 s: four hats share the 2 s cycle',
        '0.4 s: five sounds share the 2 s cycle',
        '1 s: each hat gets the whole slot',
      ],
      answer: 0,
      why: 'There are two items, so each slot is 1 s. The star plays hh four times inside its own slot: 1 s ÷ 4 = 0.25 s.',
    },
    {
      q: 'Mara plays note("[c2 g2]/2"). How long does c2 last, and how long until the pattern repeats?',
      options: [
        'c2 lasts 2 s, and the pattern repeats every 4 s',
        'c2 lasts 1 s, and the pattern repeats every 2 s',
        'c2 lasts 0.5 s, and the pattern repeats every 1 s',
        'c2 lasts 4 s, and the pattern repeats every 8 s',
      ],
      answer: 0,
      why: 'The group would fill one cycle (1 s per note). /2 makes it twice as slow: one note per 2 s cycle, 4 s for both.',
    },
  ],
  readMore: [
    { title: 'Mini-notation', url: 'https://strudel.cc/learn/mini-notation/' },
    { title: 'Workshop: First Notes', url: 'https://strudel.cc/workshop/first-notes/' },
  ],
});
