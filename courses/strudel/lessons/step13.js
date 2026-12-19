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

window.LESSONS.push({
  id: 'a-live-set-in-small-moves',
  step: 13,
  title: 'A live set is small moves, one at a time',
  summary: 'Mara plays her 20-minute set with three lines of code and a handful of tiny edits: bring a part in, open a filter, mute a part, and stop. One change per Ctrl+Enter keeps every mistake easy to undo.',
  code: { js: `
    $: s("bd*4, [~ cp]*2, [~ hh]*4").bank("RolandTR909") //@drums
    $: note("c2 c3 eb2 g2").s("sawtooth").lpf(800)       //@bass
    $: n("0 2 4 7").scale("C4:minor").s("piano")         //@mel
    // _$: mutes a line. One change at a time.           //@keys
  ` },
  nodes: [
    { id: 'mara', label: 'Mara', sub: 'one edit', kind: 'user', icon: 'user', x: 95, y: 270, w: 150 },
    { id: 'editor', label: 'Code editor', sub: '3 lines of code', kind: 'app', icon: 'code', tag: 'REPL', x: 335, y: 270, w: 170 },
    { id: 'drums', label: 'Drums', sub: '_$: muted', kind: 'data', icon: 'list', x: 590, y: 110, w: 220 },
    { id: 'bass', label: 'Bass', sub: '_$: muted', kind: 'data', icon: 'list', x: 590, y: 270, w: 220 },
    { id: 'mel', label: 'Melody', sub: '$: piano, C minor', kind: 'data', icon: 'list', x: 590, y: 430, w: 220 },
    { id: 'out', label: 'Speakers', sub: 'the room', kind: 'infra', icon: 'speaker', tag: 'audio', x: 865, y: 270, w: 150 },
    { id: 'undo', label: 'Sounds wrong?', sub: 'Ctrl+Z, then Ctrl+Enter: the last version is back', kind: 'note', x: 220, y: 450, w: 400, appear: 5 },
    { id: 'recap', label: 'You can now', sub: 'write patterns · pick sounds and notes · shape them with effects · transform them · change it all live', kind: 'note', x: 220, y: 90, w: 400, appear: 6 },
  ],
  edges: [
    { id: 'm-e', from: 'mara', to: 'editor' },
    { id: 'e-d', from: 'editor', to: 'drums' },
    { id: 'e-b', from: 'editor', to: 'bass' },
    { id: 'e-m', from: 'editor', to: 'mel' },
    { id: 'd-o', from: 'drums', to: 'out' },
    { id: 'b-o', from: 'bass', to: 'out' },
    { id: 'ml-o', from: 'mel', to: 'out' },
  ],
  steps: [
    {
      title: 'The whole set fits on one screen',
      text: [
        'Tonight\'s 20 minutes are three lines: drums, bass and melody, all in C minor. Mara does not write new music on stage. She steers what is already there.',
        'She starts with drums and bass muted by <code>_$:</code> and only the piano melody playing. Her plan is a list of small edits, each one a <b>move</b>.',
      ],
      focus: ['mara', 'editor', 'mel', 'out', 'e-m', 'ml-o'],
      flows: [{ edge: 'e-m' }, { edge: 'ml-o', label: 'melody', tone: 'good', delay: 0.8 }],
      states: { mel: 'good' },
      metrics: [{ label: 'Set time', value: '0:00', tone: 'info' }, { label: 'Parts playing', value: '1 of 3' }],
      code: 'mel',
    },
    {
      title: 'Move 1: bring in the drums',
      text: [
        'At minute 2 she deletes one character, the underscore in front of the drum line, and presses Ctrl+Enter.',
        'Within about 0.15 s the kick, clap and hi-hat join, in time with the melody. Turning <code>_$:</code> into <code>$:</code> is an <b>unmute</b>: the smallest move there is.',
      ],
      focus: ['mara', 'editor', 'drums', 'out', 'm-e', 'e-d', 'd-o'],
      flows: [{ edge: 'm-e', label: 'delete _' }, { edge: 'e-d', delay: 0.8 }, { edge: 'd-o', label: 'drums', tone: 'good', delay: 1.6 }],
      states: { drums: 'good', mel: 'good' },
      subs: { drums: '$: TR-909 kit' },
      metrics: [{ label: 'Set time', value: '2:00', tone: 'info' }, { label: 'Parts playing', value: '2 of 3' }],
      code: 'drums',
    },
    {
      title: 'Move 2: add the bass',
      text: [
        'At minute 5 she does the same on the second line. The sawtooth bass enters under a low-pass filter at 800 Hz, so it sounds dark and round.',
        'All three parts now play. One part on top of another is a <b>layer</b>, and adding them one by one is how a set grows.',
      ],
      focus: ['mara', 'editor', 'bass', 'out', 'm-e', 'e-b', 'b-o'],
      flows: [{ edge: 'm-e', label: 'delete _' }, { edge: 'e-b', delay: 0.8 }, { edge: 'b-o', label: 'bass', tone: 'good', delay: 1.6 }],
      states: { drums: 'good', bass: 'good', mel: 'good' },
      subs: { bass: '$: sawtooth, lpf 800' },
      metrics: [{ label: 'Set time', value: '5:00', tone: 'info' }, { label: 'Parts playing', value: '3 of 3', tone: 'good' }],
      code: 'bass',
    },
    {
      title: 'Move 3: open the filter',
      text: [
        'At minute 9 the room needs more energy. She changes one number: <code>.lpf(800)</code> becomes <code>.lpf(2000)</code>.',
        'No new part, no new notes. The bass just gets brighter, and everybody feels the lift. Changing one value of a running pattern is a <b>tweak</b>.',
      ],
      focus: ['mara', 'editor', 'bass', 'out', 'm-e', 'e-b', 'b-o'],
      flows: [{ edge: 'm-e', label: '800 → 2000' }, { edge: 'e-b', delay: 0.8 }, { edge: 'b-o', label: 'brighter', tone: 'good', delay: 1.6 }],
      states: { bass: 'pulse', drums: 'good', mel: 'good' },
      subs: { bass: '$: sawtooth, lpf 2000' },
      metrics: [{ label: 'Set time', value: '9:00', tone: 'info' }, { label: 'Bass filter', value: '2000 Hz', tone: 'good' }],
      code: 'bass',
    },
    {
      title: 'Move 4: mute a part',
      text: [
        'At minute 13 she types the underscore back in front of the drums. The beat drops out, and bass and melody float alone.',
        'This quiet stretch is a <b>breakdown</b>. Taking a part away is as strong a move as adding one, and the line stays in the editor, ready to return.',
      ],
      focus: ['mara', 'editor', 'drums', 'out', 'm-e', 'e-d'],
      flows: [{ edge: 'm-e', label: 'type _' }, { edge: 'e-d', tone: 'warn', delay: 0.8 }, { edge: 'b-o', tone: 'good', delay: 1.6 }, { edge: 'ml-o', tone: 'good', delay: 1.6 }],
      states: { drums: 'warn', bass: 'good', mel: 'good' },
      subs: { drums: '_$: muted' },
      metrics: [{ label: 'Set time', value: '13:00', tone: 'info' }, { label: 'Parts playing', value: '2 of 3', tone: 'warn' }],
      code: ['drums', 'keys'],
    },
    {
      title: 'One change per Ctrl+Enter',
      text: [
        'At minute 16 she tries <code>C4:major</code> on the melody. It clashes with the bass at once: the melody now plays e where the bass plays eb.',
        'Because it was her only change, the fix is obvious: Ctrl+Z, Ctrl+Enter, and the old version is back. This habit is her <b>safety net</b>.',
      ],
      focus: ['mara', 'editor', 'mel', 'undo', 'm-e', 'e-m'],
      flows: [{ edge: 'm-e', label: 'Ctrl+Z' }, { edge: 'e-m', label: 'Ctrl+Enter', tone: 'good', delay: 0.8 }],
      states: { mel: 'bad', bass: 'good', drums: 'warn' },
      subs: { mel: 'C4:major? undo' },
      metrics: [{ label: 'Set time', value: '16:00', tone: 'info' }, { label: 'Changes to undo', value: '1', tone: 'good' }],
      takeaway: 'One change, Ctrl+Enter, listen. Then a mistake is always one Ctrl+Z away.',
      code: ['mel', 'keys'],
    },
    {
      title: 'Ctrl+. and that is the set',
      text: [
        'At minute 20 she presses Ctrl+. and the room goes quiet. Three lines, five moves, twenty minutes.',
        'You know everything she used: patterns and cycles, samples, notes, synths, effects, pattern functions, and a scheduler that lets you change it all live. That is <b>live coding</b>. Open strudel.cc and play.',
      ],
      focus: ['mara', 'editor', 'drums', 'bass', 'mel', 'out', 'recap'],
      states: { mara: 'good', editor: 'good', drums: 'good', bass: 'good', mel: 'good', out: 'good' },
      subs: { mel: '$: piano, C minor', out: 'silence', drums: '$: TR-909 kit' },
      metrics: [{ label: 'Set time', value: '20:00', tone: 'good' }, { label: 'Lines of code', value: '3' }, { label: 'Moves', value: '5' }],
      takeaway: 'A live set is a short text and a few small, reversible moves.',
      code: 'keys',
    },
  ],
  quiz: [
    {
      q: 'Mara changes the drum pattern, the bass notes and the melody scale, then presses Ctrl+Enter once. It sounds wrong. What is her problem?',
      options: [
        'She cannot tell which of the three changes caused it',
        'Strudel only applies the first change of each Ctrl+Enter',
        'Three changes at once make the scheduler lose time',
        'Ctrl+Z no longer works after Ctrl+Enter',
      ],
      answer: 0,
      why: 'All three changes take effect together, so any of them could be the cause. With one change per Ctrl+Enter, the last edit is always the suspect and one undo fixes it.',
    },
    {
      q: 'She wants the bass silent for the next 8 seconds and then back exactly as it was. What is the smallest move?',
      options: [
        'Type _ in front of its $: and press Ctrl+Enter, then delete the _ later',
        'Delete the bass line and retype it later',
        'Press Ctrl+. and then Ctrl+Enter',
        'Change its notes to rests one by one',
      ],
      answer: 0,
      why: '_$: mutes one pattern and leaves its code in place. Removing the underscore brings it back unchanged. Ctrl+. would stop every part.',
    },
  ],
  readMore: [
    { title: 'Workshop: Recap', url: 'https://strudel.cc/workshop/recap/' },
    { title: 'The Strudel REPL', url: 'https://strudel.cc/' },
  ],
});
