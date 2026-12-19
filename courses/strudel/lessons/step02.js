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
