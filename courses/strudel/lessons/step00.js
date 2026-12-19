// Step 0: Meet the REPL
window.LESSONS.push({
  id: 'play-change-stop',
  step: 0,
  title: 'Type, play, change, stop',
  summary: 'Mara opens strudel.cc before her live set and learns the whole instrument in two shortcuts: Ctrl+Enter plays or updates the code, Ctrl+. stops it.',
  code: { js: `
    // s("bd sd")      the first version //@first
    s("bd sd cp hh")   // Ctrl+Enter: play or update. Ctrl+. : stop //@line
  ` },
  nodes: [
    { id: 'mara', label: 'Mara', sub: 'plays a 20-minute set', kind: 'user', icon: 'user', x: 110, y: 250, w: 160 },
    { id: 'editor', label: 'Code editor', sub: 'strudel.cc, in a browser tab', kind: 'app', icon: 'code', tag: 'REPL', x: 360, y: 250, w: 180 },
    { id: 'pattern', label: 'Pattern', sub: 'bd, then sd, every cycle', kind: 'data', icon: 'list', x: 620, y: 250, w: 170, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'the loop, out loud', kind: 'infra', icon: 'speaker', tag: 'audio', x: 860, y: 250, w: 160, appear: 2 },
    { id: 'keys', label: 'Two shortcuts', sub: 'Ctrl+Enter: play or update · Ctrl+. : stop', kind: 'note', x: 480, y: 450, w: 400, appear: 4 },
  ],
  edges: [
    { id: 'm-e', from: 'mara', to: 'editor', label: 'types' },
    { id: 'e-p', from: 'editor', to: 'pattern', label: 'Ctrl+Enter', appear: 1 },
    { id: 'p-o', from: 'pattern', to: 'out', label: 'loops', appear: 2 },
  ],
  steps: [
    {
      title: 'An instrument you type on',
      text: [
        'Mara plays a 20-minute set tonight, and her instrument is a browser tab: <b>Strudel</b>, at strudel.cc. Nothing to install.',
        'She types one line: <code>s("bd sd")</code>. <code>bd</code> is a bass drum, <code>sd</code> a snare. Nothing sounds yet.',
      ],
      focus: ['mara', 'editor', 'm-e'],
      flows: [{ edge: 'm-e', label: 's("bd sd")' }],
      metrics: [{ label: 'To install', value: 'nothing', tone: 'good' }, { label: 'Set', value: '20 min', tone: 'info' }],
      code: 'first',
    },
    {
      title: 'Ctrl+Enter: the text becomes a pattern',
      text: [
        'She presses Ctrl+Enter. Strudel reads the line and builds a <b>pattern</b> from it: a bass drum, then a snare, over and over.',
        'The text is only a recipe. The pattern is the thing that plays.',
      ],
      focus: ['editor', 'pattern', 'e-p'],
      flows: [{ edge: 'e-p', label: 's("bd sd")' }],
      states: { pattern: 'pulse' },
      code: 'first',
    },
    {
      title: 'The pattern loops by itself',
      text: [
        'The speakers play bass drum, snare, bass drum, snare. One pass through the pattern is a <b>cycle</b>, and it lasts 2 seconds.',
        'Mara\'s hands are free: the loop keeps going until she changes it or stops it.',
      ],
      focus: ['pattern', 'out', 'p-o'],
      flows: [{ edge: 'p-o', label: 'bd', duration: 1.4 }, { edge: 'p-o', label: 'sd', tone: 'info', delay: 1, duration: 1.4 }],
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Sounds per cycle', value: '2' }],
      code: 'first',
    },
    {
      title: 'Change the text while it plays',
      text: [
        'She edits the line to <code>s("bd sd cp hh")</code>, adding a clap and a hi-hat, and presses Ctrl+Enter again.',
        'The music does not stop and restart. The new pattern takes over almost at once, in time with the old one. That is <b>live coding</b>.',
      ],
      focus: ['editor', 'pattern', 'out', 'e-p', 'p-o'],
      flows: [{ edge: 'e-p', label: 'new line' }, { edge: 'p-o', label: 'bd sd cp hh', tone: 'good', delay: 0.9 }],
      subs: { pattern: 'bd, sd, cp, hh, every cycle' },
      states: { out: 'good' },
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Sounds per cycle', value: '4', tone: 'good' }],
      takeaway: 'Edit, Ctrl+Enter, listen. The loop never has to stop.',
      code: 'line',
    },
    {
      title: 'Ctrl+. is the off switch',
      text: [
        'To stop everything she presses <b>Ctrl+.</b> (Ctrl and the period key). Silence, at once.',
        'That is the whole instrument: type, Ctrl+Enter to hear it, Ctrl+. to stop. Everything else in this course is about what to type.',
      ],
      focus: ['keys', 'editor', 'out'],
      subs: { out: 'silence' },
      states: { out: 'warn' },
      takeaway: 'Ctrl+Enter plays or updates. Ctrl+. stops.',
      code: 'line',
    },
  ],
  quiz: [
    {
      q: 'Mara\'s loop is playing. She changes "bd sd" to "bd sd hh" in the editor and waits. What does she hear?',
      options: [
        'The old loop, unchanged, until she presses Ctrl+Enter',
        'The new loop, because Strudel reads the text as she types',
        'Silence, because editing stops the sound',
        'The old and the new loop on top of each other',
      ],
      answer: 0,
      why: 'The text is only a recipe. Strudel builds a new pattern from it when you press Ctrl+Enter, and not before.',
    },
    {
      q: 'In the middle of the set a pattern sounds wrong and Mara wants silence right now. What does she press?',
      options: ['Ctrl+.', 'Ctrl+Enter', 'Escape', 'Ctrl+Z'],
      answer: 0,
      why: 'Ctrl+. stops all sound. Ctrl+Enter would play the code again.',
    },
  ],
  readMore: [
    { title: 'Strudel docs: Welcome', url: 'https://strudel.cc/workshop/getting-started/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});

window.LESSONS.push({
  id: 'anatomy-of-a-line',
  step: 0,
  title: 'What one line is made of',
  summary: 'Mara takes her drum line apart: a function name, a quoted rhythm, and a chained method that adds one setting to every sound.',
  code: { js: `
    s("bd hh sd hh")         // which sounds, in order //@s
      .bank("RolandTR909")   // one more setting each //@bank
  ` },
  nodes: [
    { id: 'fn', label: 's( … )', sub: 'a function name', kind: 'service', icon: 'zap', tag: 'function', x: 150, y: 100, w: 190 },
    { id: 'str', label: '"bd hh sd hh"', sub: 'text in double quotes', kind: 'data', icon: 'list', tag: 'pattern', x: 480, y: 100, w: 250 },
    { id: 'quotes', label: 'Two kinds of quotes', sub: '"double": a pattern · \'single\': plain text', kind: 'note', x: 810, y: 100, w: 260, appear: 4 },
    { id: 'c1', label: 'bd', sub: 's: bd', kind: 'cell', x: 135, y: 290, w: 190, appear: 2 },
    { id: 'c2', label: 'hh', sub: 's: hh', kind: 'cell', x: 365, y: 290, w: 190, appear: 2 },
    { id: 'c3', label: 'sd', sub: 's: sd', kind: 'cell', x: 595, y: 290, w: 190, appear: 2 },
    { id: 'c4', label: 'hh', sub: 's: hh', kind: 'cell', x: 825, y: 290, w: 190, appear: 2 },
    { id: 'bank', label: '.bank("RolandTR909")', sub: 'a chained method', kind: 'service', icon: 'zap', tag: 'function', x: 480, y: 460, w: 290 },
  ],
  edges: [
    { id: 'f-s', from: 'fn', to: 'str', label: 'reads' },
    { id: 's1', from: 'str', to: 'c1', appear: 2 },
    { id: 's2', from: 'str', to: 'c2', appear: 2 },
    { id: 's3', from: 'str', to: 'c3', appear: 2 },
    { id: 's4', from: 'str', to: 'c4', appear: 2 },
    { id: 'b1', from: 'bank', to: 'c1', dashed: true, appear: 3 },
    { id: 'b2', from: 'bank', to: 'c2', dashed: true, appear: 3 },
    { id: 'b3', from: 'bank', to: 'c3', dashed: true, appear: 3 },
    { id: 'b4', from: 'bank', to: 'c4', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'One line, three parts',
      text: [
        'Mara\'s drum line is <code>s("bd hh sd hh").bank("RolandTR909")</code>. It looks like one long word, but it has three parts.',
        'A name, a text in quotes, and a second name that starts with a dot. Almost every line of <b>Strudel code</b> has this shape.',
      ],
      focus: ['fn', 'str', 'bank'],
      metrics: [{ label: 'Parts', value: '3', tone: 'info' }],
      code: ['s', 'bank'],
    },
    {
      title: 's is a function',
      text: [
        '<code>s</code> is short for sound. It is a <b>function</b>: a named tool that takes what is inside its round brackets and does one job with it.',
        'The job of <code>s</code> is to choose which sounds play.',
      ],
      focus: ['fn', 'str', 'f-s'],
      flows: [{ edge: 'f-s', label: 'which sounds?' }],
      states: { fn: 'pulse' },
      code: 's',
    },
    {
      title: 'The quotes hold a tiny rhythm language',
      text: [
        'The text in double quotes is <b>mini-notation</b>, a small language for rhythm. Four names separated by spaces become four sounds, one after another.',
        'They share one cycle of 2 seconds, so each sound gets 0.5 s. Each one carries a single setting: its name.',
      ],
      focus: ['str', 'c1', 'c2', 'c3', 'c4', 's1', 's2', 's3', 's4'],
      flows: [
        { edge: 's1', label: 'bd', delay: 0 },
        { edge: 's2', label: 'hh', tone: 'info', delay: 0.5 },
        { edge: 's3', label: 'sd', delay: 1 },
        { edge: 's4', label: 'hh', tone: 'info', delay: 1.5 },
      ],
      metrics: [{ label: 'Sounds', value: '4', tone: 'info' }, { label: 'Each', value: '0.5 s' }, { label: 'Settings per sound', value: '1' }],
      code: 's',
    },
    {
      title: 'A dot adds one more setting',
      text: [
        'The dot glues a second function onto the first. That is <b>chaining</b>. <code>.bank("RolandTR909")</code> adds one setting, the drum machine, to every sound of the pattern.',
        'The rhythm stays the same: still four sounds, 0.5 s each. Each sound now carries two settings.',
      ],
      focus: ['bank', 'c1', 'c2', 'c3', 'c4', 'b1', 'b2', 'b3', 'b4'],
      flows: [
        { edge: 'b1', label: 'bank', tone: 'good', delay: 0 },
        { edge: 'b2', tone: 'good', delay: 0.2 },
        { edge: 'b3', tone: 'good', delay: 0.4 },
        { edge: 'b4', tone: 'good', delay: 0.6 },
      ],
      subs: { c1: 's: bd, bank:\u00a0RolandTR909', c2: 's: hh, bank:\u00a0RolandTR909', c3: 's: sd, bank:\u00a0RolandTR909', c4: 's: hh, bank:\u00a0RolandTR909' },
      states: { c1: 'good', c2: 'good', c3: 'good', c4: 'good' },
      metrics: [{ label: 'Sounds', value: '4', tone: 'info' }, { label: 'Each', value: '0.5 s' }, { label: 'Settings per sound', value: '2', tone: 'good' }],
      takeaway: 'The first function sets the rhythm. Every .method() after it adds one setting to each sound.',
      code: 'bank',
    },
    {
      title: 'Double quotes or single quotes',
      text: [
        'One detail trips up beginners. Text in double quotes is read as a pattern. Text in single quotes is a <b>plain string</b>: Strudel takes it as it is, without looking for a rhythm inside.',
        'So <code>s(\'bd hh sd hh\')</code> asks for one sound with a long, strange name, and plays nothing.',
      ],
      focus: ['quotes', 'str'],
      states: { str: 'good' },
      takeaway: 'Function, pattern in double quotes, then chained methods. Read any Strudel line in that order.',
      code: 's',
    },
  ],
  quiz: [
    {
      q: 'Mara writes s("bd sd").gain(0.5). How many sounds play in one cycle, and what does .gain(0.5) do?',
      options: [
        '2 sounds, and each of them gets the setting gain 0.5',
        '3 sounds: bd, sd, and a third one made by gain',
        '2 sounds, but only the last one, sd, gets gain 0.5',
        '1 sound, because gain replaces what s made',
      ],
      answer: 0,
      why: 'The first function and its pattern decide how many sounds there are. A chained method adds one setting to every one of them.',
    },
    {
      q: 'A friend types s(\'bd hh\') with single quotes and hears nothing. Why?',
      options: [
        'Single quotes make plain text, so Strudel looks for one sound named "bd hh" and does not split it into two',
        'Single quotes mute a pattern until you press Ctrl+Enter twice',
        'A pattern needs at least four sounds to play',
        'The function s only works together with .bank()',
      ],
      answer: 0,
      why: 'Only double-quoted text is read as mini-notation. Single-quoted text is passed on unchanged.',
    },
  ],
  readMore: [
    { title: 'Coding syntax', url: 'https://strudel.cc/learn/code/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});
