// Step 3: Layers and rhythms
window.LESSONS.push({
  id: 'commas-stack-layers',
  step: 3,
  title: 'A comma stacks rows in one cycle',
  summary: 'Mara builds a house beat from three rows, kick, clap and hi-hat, inside one string. Each row fits the same 2 s cycle, so they line up.',
  code: { js: `
    s("bd*4, [~ cp]*2, [~ hh]*4")   // three rows, one cycle //@rows
      .bank("RolandTR909")          // one drum machine for all //@bank
  ` },
  groups: [
    { id: 'gk', label: 'bd*4 · kick', x: 20, y: 62, w: 920, h: 104 },
    { id: 'gc', label: '[~ cp]*2 · clap', x: 20, y: 192, w: 920, h: 104, appear: 1 },
    { id: 'gh', label: '[~ hh]*4 · hi-hat', x: 20, y: 322, w: 920, h: 104, appear: 2 },
  ],
  nodes: [
    { id: 'k1', label: 'bd', sub: 'at 0 s', kind: 'cell', x: 230, y: 122, w: 184 },
    { id: 'k2', label: 'bd', sub: 'at 0.5 s', kind: 'cell', x: 430, y: 122, w: 184 },
    { id: 'k3', label: 'bd', sub: 'at 1 s', kind: 'cell', x: 630, y: 122, w: 184 },
    { id: 'k4', label: 'bd', sub: 'at 1.5 s', kind: 'cell', x: 830, y: 122, w: 184 },
    { id: 'c1', label: 'cp', sub: 'at 0.5 s', kind: 'cell', x: 430, y: 252, w: 184, appear: 1 },
    { id: 'c2', label: 'cp', sub: 'at 1.5 s', kind: 'cell', x: 830, y: 252, w: 184, appear: 1 },
    { id: 'h1', label: 'hh', sub: 'at 0.25 s', kind: 'cell', x: 280, y: 382, w: 88, appear: 2 },
    { id: 'h2', label: 'hh', sub: 'at 0.75 s', kind: 'cell', x: 480, y: 382, w: 88, appear: 2 },
    { id: 'h3', label: 'hh', sub: 'at 1.25 s', kind: 'cell', x: 680, y: 382, w: 88, appear: 2 },
    { id: 'h4', label: 'hh', sub: 'at 1.75 s', kind: 'cell', x: 880, y: 382, w: 88, appear: 2 },
    { id: 'bank', label: '.bank("RolandTR909")', sub: 'one setting for all three rows', kind: 'note', x: 480, y: 480, w: 380, appear: 4 },
  ],
  edges: [],
  steps: [
    {
      title: 'One row: the kick',
      text: [
        'Mara starts her house beat with <code>s("bd*4")</code>: four kicks per cycle, one every 0.5 s. That steady pulse is the <b>beat</b>.',
        'She wants a clap and hi-hats on top of it. Typed after the kick with spaces, they would queue up behind it and share its time.',
      ],
      focus: ['gk', 'k1', 'k2', 'k3', 'k4'],
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Rows', value: '1' }, { label: 'Hits per cycle', value: '4' }],
      code: 'rows',
    },
    {
      title: 'A comma starts a second row',
      text: [
        'She types a <b>comma</b>, then <code>[~ cp]*2</code>. A comma means "at the same time". What follows is a new row that gets the whole 2 s cycle for itself.',
        'The clap row is a rest and a clap, played twice. The claps start at 0.5 s and 1.5 s.',
      ],
      focus: ['gc', 'c1', 'c2'],
      states: { c1: 'pulse', c2: 'pulse' },
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Rows', value: '2', tone: 'good' }, { label: 'Hits per cycle', value: '6' }],
      code: 'rows',
    },
    {
      title: 'A third row for the hats',
      text: [
        'One more comma, then <code>[~ hh]*4</code>: a rest of 0.25 s and a hat of 0.25 s, four times.',
        'The hats start at 0.25 s, 0.75 s, 1.25 s and 1.75 s. That is exactly halfway between two kicks, the <b>off-beat</b>.',
      ],
      focus: ['gh', 'h1', 'h2', 'h3', 'h4'],
      states: { h1: 'pulse', h2: 'pulse', h3: 'pulse', h4: 'pulse' },
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Rows', value: '3', tone: 'good' }, { label: 'Hits per cycle', value: '10' }],
      code: 'rows',
    },
    {
      title: 'The rows line up',
      text: [
        'Each row divides the same 2 s on its own, so the rows stay <b>in sync</b>. Read down a column: the first clap and the second kick both start at 0.5 s.',
        'The claps land on kicks 2 and 4. The hats fill the holes between the kicks.',
      ],
      focus: ['k2', 'c1', 'k4', 'c2'],
      states: { k2: 'good', c1: 'good', k4: 'good', c2: 'good' },
      metrics: [{ label: 'Kick 2 + clap 1', value: '0.5 s', tone: 'good' }, { label: 'Kick 4 + clap 2', value: '1.5 s', tone: 'good' }],
      takeaway: 'a, b plays a and b together. Each side is squeezed into the same cycle.',
      code: 'rows',
    },
    {
      title: 'One chain for all the rows',
      text: [
        'The three rows live in one string, so they are one pattern. A chained method after it reaches every row.',
        '<code>.bank("RolandTR909")</code> gives kick, clap and hats the sound of the same drum machine. This is Mara\'s <b>house beat</b>: 10 hits per cycle from one line.',
      ],
      focus: ['bank', 'gk', 'gc', 'gh'],
      states: { k1: 'good', k2: 'good', k3: 'good', k4: 'good', c1: 'good', c2: 'good', h1: 'good', h2: 'good', h3: 'good', h4: 'good' },
      metrics: [{ label: 'Rows', value: '3', tone: 'info' }, { label: 'Hits per cycle', value: '10' }, { label: 'Drum machine', value: 'TR909', tone: 'good' }],
      takeaway: 'Spaces put sounds one after another. Commas put rows on top of each other.',
      code: ['rows', 'bank'],
    },
  ],
  quiz: [
    {
      q: 'At the default tempo (cycle = 2 s), how long is each hi-hat slot in s("bd sd, hh hh hh")?',
      options: [
        'About 0.67 s: the hat row divides the 2 s cycle by its own 3 items',
        '0.4 s: five sounds share the cycle',
        '1 s: the same as bd and sd',
        'About 0.33 s: the hat row only gets half of the cycle',
      ],
      answer: 0,
      why: 'Each side of a comma gets the whole cycle for itself. Two items get 1 s each; three items get 2 s ÷ 3 ≈ 0.67 s each.',
    },
    {
      q: 'Mara plays s("bd*2, hh*4"). Which hi-hats start at the same moment as a kick?',
      options: [
        'Hats 1 and 3, at 0 s and 1 s',
        'Hats 2 and 4, at 0.5 s and 1.5 s',
        'All four hats',
        'None: a comma plays the kick row first and the hat row after it',
      ],
      answer: 0,
      why: 'Both rows share the 2 s cycle. Kicks start at 0 s and 1 s; hats at 0, 0.5, 1 and 1.5 s. The first and third hats coincide with the kicks.',
    },
  ],
  readMore: [
    { title: 'Mini-notation', url: 'https://strudel.cc/learn/mini-notation/' },
    { title: 'Workshop: First Notes', url: 'https://strudel.cc/workshop/first-notes/' },
  ],
});
