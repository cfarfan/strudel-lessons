// Step 13: Playing live
window.LESSONS.push({
  id: 'see-what-is-playing',
  step: 13,
  title: 'See what you hear',
  summary: 'Three patterns play at once and one of them sounds harsh. Mara uses highlighting, a pianoroll, a scope and colors to see which line is making which sound.',
  code: { js: `
    $: s("bd*4, [~ cp]*2").bank("RolandTR909")     //@drums
    $: note("c2 c3 eb2 g2").s("sawtooth").lpf(800) //@bass
      .color("cyan")._scope()         // waveform //@scope
    $: n("0 2 4 7").scale("C4:minor").s("piano")   //@mel
      .color("magenta")._pianoroll()  // notes //@roll
  ` },
  nodes: [
    { id: 'drums', label: 'Drums', sub: 's("bd*4, [~ cp]*2")', kind: 'data', icon: 'list', x: 135, y: 110, w: 210 },
    { id: 'bass', label: 'Bass', sub: 'note("c2 c3 eb2 g2")', kind: 'data', icon: 'list', x: 135, y: 290, w: 210 },
    { id: 'mel', label: 'Melody', sub: 'n("0 2 4 7")', kind: 'data', icon: 'list', x: 135, y: 450, w: 210 },
    { id: 'b0', label: 'c2', kind: 'cell', x: 300, y: 290, w: 60, appear: 1 },
    { id: 'b1', label: 'c3', kind: 'cell', x: 372, y: 290, w: 60, appear: 1 },
    { id: 'b2', label: 'eb2', kind: 'cell', x: 444, y: 290, w: 60, appear: 1 },
    { id: 'b3', label: 'g2', kind: 'cell', x: 516, y: 290, w: 60, appear: 1 },
    { id: 'm0', label: '0', kind: 'cell', x: 300, y: 450, w: 60, appear: 1 },
    { id: 'm1', label: '2', kind: 'cell', x: 372, y: 450, w: 60, appear: 1 },
    { id: 'm2', label: '4', kind: 'cell', x: 444, y: 450, w: 60, appear: 1 },
    { id: 'm3', label: '7', kind: 'cell', x: 516, y: 450, w: 60, appear: 1 },
    { id: 'scope', label: 'Scope', sub: 'bass waveform', kind: 'metric', icon: 'wave', tag: 'drawing', x: 665, y: 290, w: 170, appear: 3 },
    { id: 'roll', label: 'Pianoroll', sub: 'melody notes', kind: 'metric', icon: 'chart', tag: 'drawing', x: 665, y: 450, w: 170, appear: 2 },
    { id: 'out', label: 'Speakers', sub: 'the mix', kind: 'infra', icon: 'speaker', tag: 'audio', x: 865, y: 110, w: 150 },
  ],
  edges: [
    { id: 'd-o', from: 'drums', to: 'out' },
    { id: 'b-o', from: 'bass', to: 'out', hide: 1 },
    { id: 'm-o', from: 'mel', to: 'out', hide: 1 },
    { id: 'b-c', from: 'bass', to: 'b0', appear: 1 },
    { id: 'm-c', from: 'mel', to: 'm0', appear: 1 },
    { id: 'c-s', from: 'b3', to: 'scope', appear: 3 },
    { id: 'c-r', from: 'm3', to: 'roll', appear: 2 },
  ],
  steps: [
    {
      title: 'Three lines, one mixed sound',
      text: [
        'Mara has drums, bass and melody running. Something in the mix sounds harsh, and the speakers give her all three patterns as one sound.',
        'On stage she has seconds to find the guilty line. Strudel helps with <b>visual feedback</b>: ways to see on screen what each pattern is doing right now.',
      ],
      focus: ['drums', 'bass', 'mel', 'out', 'd-o', 'b-o', 'm-o'],
      flows: [{ edge: 'd-o', label: 'drums' }, { edge: 'b-o', label: 'bass', tone: 'info' }, { edge: 'm-o', label: 'melody', tone: 'good' }],
      states: { out: 'warn' },
      metrics: [{ label: 'Patterns playing', value: '3', tone: 'info' }, { label: 'Harsh one', value: '?', tone: 'warn' }],
      code: ['drums', 'bass', 'mel'],
    },
    {
      title: 'The editor lights up what is sounding',
      text: [
        'The first tool is always on. While a pattern plays, the editor outlines the piece of each quoted string that is sounding at this moment. This is <b>highlighting</b>.',
        'Half a second into the cycle, the outline sits on <code>c3</code> in the bass and on <code>2</code> in the melody. It jumps along in time with the music.',
      ],
      focus: ['bass', 'mel', 'b0', 'b1', 'b2', 'b3', 'm0', 'm1', 'm2', 'm3', 'b-c', 'm-c'],
      flows: [{ edge: 'b-c', tone: 'info' }, { edge: 'm-c', tone: 'good' }],
      states: { b1: 'pulse', m1: 'pulse' },
      metrics: [{ label: 'Time in the cycle', value: '0.5 s', tone: 'info' }, { label: 'Bass plays', value: 'c3' }, { label: 'Melody plays', value: '2 = eb' }],
      code: ['bass', 'mel'],
    },
    {
      title: '._pianoroll() draws the notes',
      text: [
        'Mara adds <code>._pianoroll()</code> to the melody. A small drawing appears right under that pattern in the code: time runs from left to right, higher notes sit higher up. That picture is a <b>pianoroll</b>.',
        'The underscore means "draw it here, inside the code". Without it, <code>.pianoroll()</code> draws on the page background.',
      ],
      focus: ['mel', 'roll', 'c-r', 'm-c', 'm0', 'm1', 'm2', 'm3'],
      flows: [{ edge: 'm-c', tone: 'good' }, { edge: 'c-r', tone: 'good', delay: 0.8 }],
      states: { roll: 'good' },
      code: ['mel', 'roll'],
    },
    {
      title: '._scope() draws the sound wave',
      text: [
        'On the bass she adds <code>._scope()</code>. A <b>scope</b> shows the waveform of that one pattern: the actual shape of the sound going to the speakers.',
        'The sawtooth bass draws a row of sharp teeth. A pianoroll tells you which notes play. A scope tells you what they sound like.',
      ],
      focus: ['bass', 'scope', 'c-s', 'b-c', 'b0', 'b1', 'b2', 'b3'],
      flows: [{ edge: 'b-c', tone: 'info' }, { edge: 'c-s', tone: 'info', delay: 0.8 }],
      states: { scope: 'good' },
      code: ['bass', 'scope'],
    },
    {
      title: '.color() tells patterns apart',
      text: [
        'With three patterns, the outlines and drawings look alike. <code>.color("cyan")</code> on the bass and <code>.color("magenta")</code> on the melody give each pattern its own <b>color</b> for its highlights and its drawing.',
        'Write <code>.color()</code> before the drawing call, so the drawing picks it up.',
      ],
      focus: ['bass', 'mel', 'scope', 'roll', 'b0', 'b1', 'b2', 'b3', 'm0', 'm1', 'm2', 'm3'],
      states: { b1: 'pulse', m1: 'pulse' },
      subs: { scope: 'bass: cyan', roll: 'melody: magenta' },
      metrics: [{ label: 'Bass', value: 'cyan', tone: 'info' }, { label: 'Melody', value: 'magenta' }],
      code: ['scope', 'roll'],
    },
    {
      title: 'Found it: the bass',
      text: [
        'Now Mara listens for the harsh sound and watches. Every time it comes, the bass line lights up and its scope shows tall, sharp teeth. The melody and the drums are innocent.',
        'She lowers the number in <code>.lpf(800)</code> on that one line and presses Ctrl+Enter. Performers call this <b>reading the screen</b>.',
      ],
      focus: ['bass', 'scope', 'out', 'b0', 'b1', 'b2', 'b3', 'c-s', 'b-c'],
      flows: [{ edge: 'b-c', tone: 'warn' }, { edge: 'c-s', tone: 'warn', delay: 0.8 }],
      states: { bass: 'warn', drums: 'good', mel: 'good', out: 'good' },
      subs: { bass: 'too bright', out: 'fixed' },
      metrics: [{ label: 'Harsh one', value: 'the bass', tone: 'warn' }, { label: 'Fix', value: '1 edit', tone: 'good' }],
      takeaway: 'Highlights show when, a pianoroll shows which notes, a scope shows the sound, colors show whose.',
      code: ['bass', 'scope'],
    },
  ],
  quiz: [
    {
      q: 'Mara wants to see the notes of only her bass pattern, drawn right below that pattern in the code. What does she add to it?',
      options: ['._pianoroll()', '.pianoroll()', '._scope()', '.color("cyan")'],
      answer: 0,
      why: 'A pianoroll draws notes. The underscore variant draws inside the code, under the pattern it is attached to. Without the underscore the drawing goes to the page background.',
    },
    {
      q: 'A clap in the mix is too loud and four patterns are playing. What is the quickest way to find the line it comes from without changing the music?',
      options: [
        'Watch which part of the code lights up each time the clap sounds',
        'Press Ctrl+. and play the patterns one by one',
        'Add ._scope() to every pattern and compare the shapes',
        'Delete lines until the clap is gone',
      ],
      answer: 0,
      why: 'The editor highlights the piece of mini-notation that is sounding right now. It is always on, needs no extra code and does not interrupt the music.',
    },
  ],
  readMore: [
    { title: 'Visual feedback', url: 'https://strudel.cc/learn/visual-feedback/' },
    { title: 'Workshop: Recap', url: 'https://strudel.cc/workshop/recap/' },
  ],
});
