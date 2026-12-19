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

window.LESSONS.push({
  id: 'dollar-sign-patterns',
  step: 3,
  title: '$: gives every part its own line',
  summary: 'Mara writes drums, bass and melody on three lines and hears only one. With $: in front, all three play together, and _$: mutes one without deleting it.',
  code: { js: `
    $: s("bd*4, [~ cp]*2, [~ hh]*4").bank("RolandTR909")   //@drums
    _$: note("c2 c3 eb2 g2").s("sawtooth").lpf(800)   // _ = muted //@bass
    $: n("0 2 4 7").scale("C4:minor").s("piano")   //@mel
  ` },
  nodes: [
    { id: 'editor', label: 'Code editor', sub: 'three lines', kind: 'app', icon: 'code', tag: 'REPL', x: 120, y: 270, w: 180 },
    { id: 'drums', label: 'Drums', sub: 'ignored', kind: 'data', icon: 'list', tag: 'pattern', x: 480, y: 110, w: 220 },
    { id: 'bass', label: 'Bass', sub: 'ignored', kind: 'data', icon: 'list', tag: 'pattern', x: 480, y: 270, w: 220 },
    { id: 'mel', label: 'Melody', sub: 'the last line: plays', kind: 'data', icon: 'list', tag: 'pattern', x: 480, y: 430, w: 220 },
    { id: 'out', label: 'Speakers', sub: 'melody only', kind: 'infra', icon: 'speaker', tag: 'audio', x: 840, y: 270, w: 180 },
    { id: 'signs', label: 'Two signs', sub: '$: play · _$: mute', kind: 'note', x: 130, y: 450, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'e-d', from: 'editor', to: 'drums', label: 'line 1' },
    { id: 'e-b', from: 'editor', to: 'bass', label: 'line 2' },
    { id: 'e-m', from: 'editor', to: 'mel', label: 'line 3' },
    { id: 'd-o', from: 'drums', to: 'out', appear: 1 },
    { id: 'b-o', from: 'bass', to: 'out', appear: 1 },
    { id: 'm-o', from: 'mel', to: 'out' },
  ],
  steps: [
    {
      title: 'Three lines, one sound',
      text: [
        'Mara types her drums, her bass and her melody on three lines and presses Ctrl+Enter. She hears only the piano melody.',
        'This is the <b>last-line trap</b>. When plain patterns follow each other, Strudel plays only the last one. The two lines above it are thrown away.',
      ],
      focus: ['editor', 'mel', 'out', 'e-m', 'm-o'],
      flows: [{ edge: 'e-m' }, { edge: 'm-o', label: 'melody', delay: 0.9 }],
      states: { drums: 'bad', bass: 'bad' },
      metrics: [{ label: 'Lines written', value: '3' }, { label: 'Lines heard', value: '1', tone: 'bad' }],
    },
    {
      title: '$: in front of each line',
      text: [
        'She puts <b>$:</b> in front of every pattern. The dollar sign and colon tell Strudel: play this one too, alongside the others.',
        'Now three patterns run at once. They share the same clock, so every one of them starts its cycle at the same moment.',
      ],
      focus: ['drums', 'bass', 'mel', 'out', 'd-o', 'b-o', 'm-o'],
      flows: [
        { edge: 'd-o', label: 'drums', tone: 'good' },
        { edge: 'b-o', label: 'bass', tone: 'info', delay: 0 },
        { edge: 'm-o', label: 'melody', delay: 0 },
      ],
      subs: { drums: '$: 10 hits per cycle', bass: '$: 4 notes per cycle', mel: '$: 4 notes per cycle', out: 'all three parts', editor: 'three $: lines' },
      labels: { 'e-d': '$:', 'e-b': '$:', 'e-m': '$:' },
      states: { drums: 'good', bass: 'good', mel: 'good' },
      metrics: [{ label: 'Lines written', value: '3' }, { label: 'Lines heard', value: '3', tone: 'good' }],
      takeaway: 'One $: per part. Without it, only the last pattern plays.',
      code: ['drums', 'bass', 'mel'],
    },
    {
      title: '_$: mutes one part',
      text: [
        'In the middle of her set Mara wants the bass to drop out for a while. She types an underscore in front: <code>_$:</code>, and presses Ctrl+Enter.',
        'The line is <b>muted</b>. Its code stays in the editor, ready to return. Drums and melody keep playing.',
      ],
      focus: ['editor', 'bass', 'e-b'],
      flows: [
        { edge: 'e-b', label: '_$:', tone: 'warn' },
        { edge: 'd-o', tone: 'good', delay: 0.6 },
        { edge: 'm-o', delay: 0.6 },
      ],
      subs: { bass: '_$: muted, not deleted', out: 'drums + melody' },
      labels: { 'e-b': '_$:' },
      states: { bass: 'warn' },
      metrics: [{ label: 'Lines written', value: '3' }, { label: 'Lines heard', value: '2', tone: 'warn' }],
      code: 'bass',
    },
    {
      title: 'Delete the underscore: the bass is back',
      text: [
        'Sixteen cycles later, which is 32 s, she removes the underscore and presses Ctrl+Enter. The bass returns <b>in time</b> with the rest, because all patterns follow the same clock.',
        'One character out, one character in. That is how a live coder builds tension and release.',
      ],
      focus: ['bass', 'out', 'b-o', 'e-b'],
      flows: [
        { edge: 'e-b', label: '$:', tone: 'good' },
        { edge: 'b-o', label: 'bass', tone: 'info', delay: 0.9 },
      ],
      subs: { bass: '$: 4 notes per cycle', out: 'all three parts' },
      labels: { 'e-b': '$:' },
      states: { bass: 'good', out: 'good' },
      metrics: [{ label: 'Muted for', value: '16 cycles = 32 s' }, { label: 'Lines heard', value: '3', tone: 'good' }],
      code: 'bass',
    },
    {
      title: 'One line per part',
      text: [
        'From here on, Mara\'s track is a list of <code>$:</code> lines: drums, bass, melody, and later chords. Each line is one <b>part</b> she can change or mute alone.',
        'She edits a line, presses Ctrl+Enter, and the other parts keep playing as they were.',
      ],
      focus: ['signs', 'drums', 'bass', 'mel'],
      states: { drums: 'good', bass: 'good', mel: 'good' },
      metrics: [{ label: 'Parts', value: '3', tone: 'info' }, { label: 'To mute one', value: '1 character', tone: 'good' }],
      takeaway: '$: plays a pattern next to the others. _$: mutes it and keeps the code.',
      code: ['drums', 'bass', 'mel'],
    },
  ],
  quiz: [
    {
      q: 'A friend types two lines with nothing in front: s("bd*4") and, below it, note("c2 g2"). What plays after Ctrl+Enter?',
      options: [
        'Only the notes c2 and g2: the last pattern wins',
        'Only the kick: the first pattern wins',
        'Both, the kick and the notes together',
        'Nothing: two patterns without $: are an error',
      ],
      answer: 0,
      why: 'Without $: only the last pattern is played. Put $: in front of each line to hear both.',
    },
    {
      q: 'Mara wants silence from the drums for a breakdown, and wants them back with one keystroke later. What is the best move?',
      options: [
        'Change the drum line\'s $: to _$: and press Ctrl+Enter',
        'Delete the drum line and retype it later',
        'Press Ctrl+. and then Ctrl+Enter when the drums should return',
        'Replace every drum name in the string with ~',
      ],
      answer: 0,
      why: '_$: mutes one pattern and keeps its code, so one keystroke brings it back. Ctrl+. would stop every part.',
    },
  ],
  readMore: [
    { title: 'Workshop: First Notes', url: 'https://strudel.cc/workshop/first-notes/' },
    { title: 'Mini-notation', url: 'https://strudel.cc/learn/mini-notation/' },
  ],
});
