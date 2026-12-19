// Step 0: Meet the REPL
window.LESSONS.push({
  id: 'play-change-stop',
  step: 0,
  title: 'Type, play, change, stop',
  summary: 'Mara opens strudel.cc before her live set and learns the whole instrument in two shortcuts: Ctrl+Enter plays or updates the code, Ctrl+. stops it.',
  code: { js: `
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
      code: 'line',
    },
    {
      title: 'Ctrl+Enter: the text becomes a pattern',
      text: [
        'She presses <b>Ctrl+Enter</b>. Strudel reads the line and builds a <b>pattern</b> from it: a bass drum, then a snare, over and over.',
        'The text is only a recipe. The pattern is the thing that plays.',
      ],
      focus: ['editor', 'pattern', 'e-p'],
      flows: [{ edge: 'e-p', label: 's("bd sd")' }],
      states: { pattern: 'pulse' },
      code: 'line',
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
      code: 'line',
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
