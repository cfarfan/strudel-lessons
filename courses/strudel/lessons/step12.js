// Step 12: Under the hood
window.LESSONS.push({
  id: 'a-pattern-answers-questions-about-time',
  step: 12,
  title: 'A pattern answers questions about time',
  summary: 'Mara pictures her pattern as a tape with a playhead. It is something else: a rule that can say what happens in any stretch of time, with no memory of where it was.',
  code: { js: `
    note("c3 [eb3 g3]")   // a rule for any moment, not a tape //@pat
  ` },
  groups: [
    { id: 'g1', label: 'the answer', x: 160, y: 246, w: 664, h: 104, appear: 1 },
  ],
  nodes: [
    { id: 'sched', label: 'Scheduler', sub: 'asks the questions', kind: 'service', icon: 'clock', x: 130, y: 110, w: 190 },
    { id: 'pat', label: 'Pattern', sub: '"c3 [eb3 g3]"', kind: 'data', icon: 'list', x: 520, y: 110, w: 220 },
    { id: 'h0', label: 'c3', sub: '0 → 1/2', kind: 'cell', x: 330, y: 300, w: 300, appear: 1 },
    { id: 'h1', label: 'eb3', sub: '1/2 → 3/4', kind: 'cell', x: 570, y: 300, w: 144, appear: 1 },
    { id: 'h2', label: 'g3', sub: '3/4 → 1', kind: 'cell', x: 732, y: 300, w: 144, appear: 1 },
    { id: 'rule', label: 'No playhead, no memory', sub: 'the same question always gets the same answer', kind: 'note', x: 495, y: 450, w: 480, appear: 5 },
  ],
  edges: [
    { id: 'q', from: 'sched', to: 'pat', label: 'a time span' },
    { id: 'ans', from: 'pat', to: 'h1', appear: 1 },
  ],
  steps: [
    {
      title: 'Not a tape',
      text: [
        'It is natural to picture Mara\'s pattern as a tape: a list of notes with a playhead that moves along it and remembers where it is.',
        'Strudel works differently. A pattern is a <b>function of time</b>: you give it a stretch of time, it tells you what happens in that stretch. Something has to ask, and that is the scheduler\'s job.',
      ],
      focus: ['pat', 'sched', 'q'],
      states: { pat: 'pulse' },
      code: 'pat',
    },
    {
      title: 'Question: what happens from cycle 0 to 1?',
      text: [
        'Ask the pattern about the first cycle. It answers with three events. Strudel calls an event a <b>hap</b>, short for "happening".',
        'c3 fills the first half of the cycle. The brackets squeeze eb3 and g3 into the second half, a quarter each. In seconds: c3 lasts 1 s, the other two 0.5 s each.',
      ],
      focus: ['sched', 'pat', 'q', 'ans', 'g1', 'h0', 'h1', 'h2'],
      flows: [{ edge: 'q' }, { edge: 'ans', label: '3 haps', tone: 'good', delay: 1 }],
      labels: { q: 'cycle 0 to 1?' },
      metrics: [{ label: 'Asked', value: 'cycle 0 to 1', tone: 'info' }, { label: 'Haps in the answer', value: '3', tone: 'good' }],
      code: 'pat',
    },
    {
      title: 'A hap is a value with a start and an end',
      text: [
        'Each hap carries three things: what to play, when it starts, and when it ends. The start and end together are its <b>time span</b>, measured in cycles.',
        'Nothing in a hap says "play me after the previous one". Every hap knows its own place in time.',
      ],
      focus: ['g1', 'h0', 'h1', 'h2'],
      states: { h0: 'pulse' },
      callout: { node: 'h0', text: 'value: c3 · begin: 0 · end: 1/2', below: true },
      metrics: [{ label: 'c3', value: '0 s to 1 s' }, { label: 'eb3', value: '1 s to 1.5 s' }, { label: 'g3', value: '1.5 s to 2 s' }],
      code: 'pat',
    },
    {
      title: 'A smaller question gets a smaller answer',
      text: [
        'Ask only about the second half of the cycle, from 1/2 to 1. The answer holds eb3 and g3. c3 is not in that stretch, so it is left out.',
        'Asking a pattern about a stretch of time is called a <b>query</b>. The stretch can be a whole cycle, half of one, or a few milliseconds.',
      ],
      focus: ['sched', 'pat', 'q', 'ans', 'h1', 'h2'],
      flows: [{ edge: 'q' }, { edge: 'ans', label: '2 haps', tone: 'good', delay: 1 }],
      labels: { q: 'cycle 1/2 to 1?' },
      metrics: [{ label: 'Asked', value: 'cycle 1/2 to 1', tone: 'info' }, { label: 'Haps in the answer', value: '2', tone: 'good' }],
      code: 'pat',
    },
    {
      title: 'Cycle 7 is as easy as cycle 0',
      text: [
        'Now ask about cycle 7 to 8, 14 seconds into the music. The pattern answers at once: c3 from 7 to 7 1/2, eb3 to 7 3/4, g3 to 8.',
        'It did not play cycles 0 to 6 first. It works the answer out from the numbers in the question, like a formula. It is <b>stateless</b>: it keeps no position.',
      ],
      focus: ['sched', 'pat', 'q', 'ans', 'g1', 'h0', 'h1', 'h2'],
      flows: [{ edge: 'q' }, { edge: 'ans', label: '3 haps', tone: 'good', delay: 1 }],
      labels: { q: 'cycle 7 to 8?' },
      subs: { h0: '7 → 7 1/2', h1: '7 1/2 → 7 3/4', h2: '7 3/4 → 8' },
      metrics: [{ label: 'Asked', value: 'cycle 7 to 8', tone: 'info' }, { label: 'Cycles played first', value: '0', tone: 'good' }],
      takeaway: 'A pattern stores no position. Any stretch of time can be asked at any moment.',
      code: 'pat',
    },
    {
      title: 'Same question, same answer',
      text: [
        'Because the pattern remembers nothing, asking twice about the same stretch gives the same haps twice. Programmers call such a thing a <b>pure function</b>.',
        'You have already met one result of this: chance that repeats, cycle by cycle. The next lesson shows the biggest one: changing the code while the music plays.',
      ],
      focus: ['rule', 'pat', 'sched', 'q'],
      states: { pat: 'good', sched: 'good' },
      labels: { q: 'any time span' },
      takeaway: 'Pattern = a function from a time span to the haps inside it.',
      code: 'pat',
    },
  ],
  quiz: [
    {
      q: 'The pattern "bd sd" is asked what happens from cycle 99 to 100. What has to happen first?',
      options: [
        'Nothing: it computes the answer directly (bd from 99 to 99 1/2, sd from 99 1/2 to 100)',
        'It has to play through cycles 0 to 98 to reach that position',
        'It has to look up position 99 in a stored list of notes',
        'It has to wait until the clock reaches cycle 99',
      ],
      answer: 0,
      why: 'A pattern is a function of time and keeps no position. Any time span can be asked directly, and the answer is worked out from the span itself.',
    },
    {
      q: 'The pattern "c3 eb3 g3 bb3" is asked about the stretch from 1/2 to 1 of the first cycle. Which haps are in the answer?',
      options: ['g3 and bb3', 'c3 and eb3', 'All four notes', 'Only bb3'],
      answer: 0,
      why: 'Four notes share the cycle, a quarter each. A query returns the haps inside the asked span: g3 (1/2 to 3/4) and bb3 (3/4 to 1).',
    },
  ],
  readMore: [
    { title: 'Technical manual: Patterns', url: 'https://strudel.cc/technical-manual/patterns/' },
    { title: 'Technical manual: REPL', url: 'https://strudel.cc/technical-manual/repl/' },
  ],
});

window.LESSONS.push({
  id: 'the-scheduler-asks-every-50-ms',
  step: 12,
  title: 'Why you can change the code mid-song',
  summary: 'Mara opens the filter of her bass while it plays and the beat never stumbles: a scheduler asks the current pattern for the next 50 ms, again and again, and the next question simply goes to the new pattern.',
  code: { js: `
    $: s("bd*4, [~ cp]*2").bank("RolandTR909") //@drums
    $: note("c2 c3 eb2 g2").s("sawtooth")      //@bass
      .lpf(800)   // change to 2000, Ctrl+Enter //@lpf
  ` },
  nodes: [
    { id: 'mara', label: 'Mara', sub: 'edits live', kind: 'user', icon: 'user', x: 150, y: 80, w: 170 },
    { id: 'editor', label: 'Code editor', sub: 'strudel.cc', kind: 'app', icon: 'code', tag: 'REPL', x: 480, y: 80, w: 190 },
    { id: 'patA', label: 'Pattern A', sub: 'bass with .lpf(800)', kind: 'data', icon: 'list', x: 170, y: 260, w: 210, hide: 4 },
    { id: 'patB', label: 'Pattern B', sub: 'bass with .lpf(2000)', kind: 'data', icon: 'list', x: 790, y: 260, w: 210, appear: 3 },
    { id: 'sched', label: 'Scheduler', sub: 'asks every 50 ms', kind: 'service', icon: 'clock', x: 480, y: 440, w: 200, appear: 1 },
    { id: 'out', label: 'Speakers', sub: 'the bass line', kind: 'infra', icon: 'speaker', tag: 'audio', x: 820, y: 440, w: 160, appear: 2 },
  ],
  edges: [
    { id: 'm-e', from: 'mara', to: 'editor', label: 'types' },
    { id: 'e-a', from: 'editor', to: 'patA', label: 'Ctrl+Enter', hide: 3 },
    { id: 'qa', from: 'sched', to: 'patA', label: 'next 50 ms?', bend: 55, appear: 1 },
    { id: 'ha', from: 'patA', to: 'sched', label: 'haps', bend: 55, appear: 1 },
    { id: 's-o', from: 'sched', to: 'out', label: '0.1 s ahead', appear: 2 },
    { id: 'e-b', from: 'editor', to: 'patB', label: 'Ctrl+Enter', appear: 3 },
    { id: 'qb', from: 'sched', to: 'patB', label: 'next 50 ms?', bend: -55, appear: 4 },
    { id: 'hb', from: 'patB', to: 'sched', label: 'haps', bend: -55, appear: 4 },
  ],
  steps: [
    {
      title: 'The puzzle',
      text: [
        'Mara\'s bass is playing. She changes <code>.lpf(800)</code> to <code>.lpf(2000)</code>, presses Ctrl+Enter, and the sound opens up. The beat does not stumble, restart or skip.',
        'A music player would have to stop the old file and load a new one. Strudel does a <b>seamless update</b>. The last lesson holds the reason: a pattern keeps no position.',
      ],
      focus: ['mara', 'editor', 'patA', 'm-e', 'e-a'],
      flows: [{ edge: 'm-e' }, { edge: 'e-a', delay: 0.9 }],
      code: ['bass', 'lpf'],
    },
    {
      title: 'The scheduler asks every 50 ms',
      text: [
        'A pattern makes no sound by itself. A part of Strudel called the <b>scheduler</b> runs a clock and, every 50 milliseconds, asks the current pattern one question: what happens in the next small slice of time?',
        'That is 20 questions per second, and 40 for every 2 s cycle. Each answer is a handful of haps, often none.',
      ],
      focus: ['sched', 'patA', 'qa', 'ha'],
      flows: [{ edge: 'qa' }, { edge: 'ha', tone: 'good', delay: 1 }],
      metrics: [{ label: 'A question every', value: '50 ms', tone: 'info' }, { label: 'Per second', value: '20' }, { label: 'Per cycle', value: '40' }],
      code: 'bass',
    },
    {
      title: 'Haps are booked 0.1 s ahead',
      text: [
        'The scheduler hands each hap to the audio engine with an exact start time, about 0.1 s in the future. This head start is the <b>lookahead</b>.',
        'It gives the browser time to get the sound ready, so every note starts exactly on time even when the computer is busy.',
      ],
      focus: ['sched', 'out', 's-o', 'ha'],
      flows: [{ edge: 'ha', tone: 'good' }, { edge: 's-o', tone: 'good', delay: 1 }],
      metrics: [{ label: 'Lookahead', value: '0.1 s', tone: 'info' }],
      code: 'bass',
    },
    {
      title: 'Ctrl+Enter builds a second pattern',
      text: [
        'Now Mara presses Ctrl+Enter. Strudel reads the code again and builds a new pattern, B, with the filter at 2000 Hz.',
        'Nothing is stopped. For this instant both patterns exist, and the scheduler has only one small job left: a <b>swap</b>. It makes a note that B is now the current pattern.',
      ],
      focus: ['editor', 'patB', 'e-b', 'mara', 'm-e'],
      flows: [{ edge: 'm-e' }, { edge: 'e-b', tone: 'info', delay: 0.9 }],
      labels: { 'm-e': '.lpf(2000)' },
      states: { patB: 'pulse' },
      metrics: [{ label: 'Pattern A', value: 'still answering', tone: 'info' }, { label: 'Pattern B', value: 'ready' , tone: 'good' }],
      code: 'lpf',
    },
    {
      title: 'The next question goes to B',
      text: [
        'At most 50 ms later the scheduler asks again, and this question goes to pattern B. The clock did not stop, so the question is about the same moment of the song as it would have been for A.',
        'B has no position to catch up on. It answers for that <b>moment in the cycle</b> directly, and the bass continues, brighter.',
      ],
      focus: ['sched', 'patB', 'out', 'qb', 'hb', 's-o'],
      flows: [{ edge: 'qb' }, { edge: 'hb', tone: 'good', delay: 1 }, { edge: 's-o', tone: 'good', delay: 2 }],
      states: { patB: 'good' },
      subs: { out: 'brighter bass' },
      labels: { hb: 'haps, lpf 2000' },
      metrics: [{ label: 'Clock', value: 'never stopped', tone: 'good' }],
      takeaway: 'Same clock, new pattern. Nothing restarts.',
      code: 'lpf',
    },
    {
      title: 'Heard within about 0.15 s',
      text: [
        'Add it up: at most 50 ms until the next question, plus the 0.1 s lookahead. The change reaches the speakers within about 0.15 s.',
        'That delay is the <b>latency</b> of the instrument. It is less than a third of one 0.5 s beat, short enough to play by ear.',
      ],
      focus: ['sched', 'patB', 'out', 'qb', 'hb', 's-o'],
      states: { sched: 'good', patB: 'good', out: 'good', editor: 'good' },
      metrics: [{ label: 'Wait for a question', value: '≤ 50 ms' }, { label: 'Lookahead', value: '+ 100 ms' }, { label: 'Heard within', value: '≈ 0.15 s', tone: 'good' }],
      takeaway: 'The scheduler asks whichever pattern is current. That is why you can change code mid-song.',
      code: ['bass', 'lpf'],
    },
  ],
  quiz: [
    {
      q: 'Mara presses Ctrl+Enter in the middle of cycle 12 with a new drum pattern. Where does the new pattern start?',
      options: [
        'In the middle of cycle 12, exactly where the song is now',
        'At the beginning of its own cycle 0',
        'At the start of cycle 13, after the old pattern finishes',
        'Wherever the old pattern\'s playhead was stored',
      ],
      answer: 0,
      why: 'The clock keeps running and the next question, about the current slice of time, goes to the new pattern. A pattern has no position of its own, so it answers for that moment.',
    },
    {
      q: 'Imagine a scheduler that asked only every 500 ms, with the same 0.1 s lookahead. What is the longest wait before a change is heard?',
      options: ['About 0.6 s', 'About 0.15 s', 'About 0.1 s', 'About 0.5 s'],
      answer: 0,
      why: 'Worst case, the change lands just after a question: a full interval of waiting (500 ms) plus the lookahead (100 ms). Strudel asks every 50 ms to keep this at 0.15 s.',
    },
  ],
  readMore: [
    { title: 'Technical manual: REPL', url: 'https://strudel.cc/technical-manual/repl/' },
    { title: 'Technical manual: Patterns', url: 'https://strudel.cc/technical-manual/patterns/' },
  ],
});

window.LESSONS.push({
  id: 'controls-merge-into-one-event',
  step: 12,
  title: 'Every chained call adds a field to the event',
  summary: 'Mara looks inside one hap of her bass line and finds a small labelled list: each call in the chain wrote one entry, and the audio engine reads them all.',
  code: { js: `
    note("c2 c3 eb2 g2")   // 4 haps, each with a note //@note
      .s("sawtooth")       // adds s to every hap //@s
      .lpf(800)            // adds cutoff to every hap //@lpf
    // s("bd*4").n("0 1")  → 4 hits, n = 0 0 1 1 //@struct
  ` },
  groups: [
    { id: 'g1', label: 'first hap: 0 s to 0.5 s', x: 345, y: 86, w: 270, h: 404, hide: 4 },
  ],
  nodes: [
    { id: 'cNote', label: 'note', sub: 'note("c2 c3 eb2 g2")', kind: 'service', icon: 'zap', tag: 'control', x: 135, y: 150, w: 220, hide: 4 },
    { id: 'cS', label: 's', sub: '.s("sawtooth")', kind: 'service', icon: 'zap', tag: 'control', x: 135, y: 290, w: 220, appear: 1, hide: 4 },
    { id: 'cLpf', label: 'lpf', sub: '.lpf(800)', kind: 'service', icon: 'zap', tag: 'control', x: 135, y: 430, w: 220, appear: 2, hide: 4 },
    { id: 'fNote', label: 'note: c2', kind: 'cell', x: 480, y: 150, w: 220, hide: 4 },
    { id: 'fS', label: 's: sawtooth', kind: 'cell', x: 480, y: 290, w: 220, appear: 1, hide: 4 },
    { id: 'fLpf', label: 'cutoff: 800', kind: 'cell', x: 480, y: 430, w: 220, appear: 2, hide: 4 },
    { id: 'eng', label: 'Audio engine', sub: 'reads every field', kind: 'infra', icon: 'speaker', tag: 'audio', x: 845, y: 290, w: 190, appear: 3, hide: 4 },
    { id: 'a0', label: 'bd', sub: '0 s', kind: 'cell', x: 135, y: 120, w: 190, appear: 4 },
    { id: 'a1', label: 'bd', sub: '0.5 s', kind: 'cell', x: 365, y: 120, w: 190, appear: 4 },
    { id: 'a2', label: 'bd', sub: '1 s', kind: 'cell', x: 595, y: 120, w: 190, appear: 4 },
    { id: 'a3', label: 'bd', sub: '1.5 s', kind: 'cell', x: 825, y: 120, w: 190, appear: 4 },
    { id: 'b0', label: 'n: 0', sub: 'first half of the cycle', kind: 'cell', x: 250, y: 270, w: 420, appear: 4 },
    { id: 'b1', label: 'n: 1', sub: 'second half of the cycle', kind: 'cell', x: 710, y: 270, w: 420, appear: 4 },
    { id: 'c0', label: 's: bd, n: 0', kind: 'cell', x: 135, y: 420, w: 190, appear: 4 },
    { id: 'c1', label: 's: bd, n: 0', kind: 'cell', x: 365, y: 420, w: 190, appear: 4 },
    { id: 'c2', label: 's: bd, n: 1', kind: 'cell', x: 595, y: 420, w: 190, appear: 4 },
    { id: 'c3', label: 's: bd, n: 1', kind: 'cell', x: 825, y: 420, w: 190, appear: 4 },
  ],
  edges: [
    { id: 'n-f', from: 'cNote', to: 'fNote', label: 'writes', hide: 4 },
    { id: 's-f', from: 'cS', to: 'fS', label: 'adds', appear: 1, hide: 4 },
    { id: 'l-f', from: 'cLpf', to: 'fLpf', label: 'adds', appear: 2, hide: 4 },
    { id: 'f-e', from: 'fS', to: 'eng', label: 'one object', appear: 3, hide: 4 },
    { id: 'b0-c0', from: 'b0', to: 'c0', appear: 4 },
    { id: 'b0-c1', from: 'b0', to: 'c1', appear: 4 },
    { id: 'b1-c2', from: 'b1', to: 'c2', appear: 4 },
    { id: 'b1-c3', from: 'b1', to: 'c3', appear: 4 },
  ],
  steps: [
    {
      title: 'What is inside a hap?',
      text: [
        'A pattern answers with haps, and each hap has a time span and a <b>value</b>. Mara looks at the value of the first hap of her bass line.',
        'After <code>note("c2 c3 eb2 g2")</code> alone, the cycle has 4 haps of 0.5 s. The value of the first is a list with a single labelled entry: note is c2.',
      ],
      focus: ['cNote', 'fNote', 'n-f', 'g1'],
      flows: [{ edge: 'n-f' }],
      metrics: [{ label: 'Haps per cycle', value: '4', tone: 'info' }, { label: 'Fields in each', value: '1' }],
      code: 'note',
    },
    {
      title: '.s("sawtooth") adds a second field',
      text: [
        'The next call in the chain changes no timing and no notes. It adds one more entry to every hap: s is sawtooth.',
        'Functions like note, s and lpf are called <b>controls</b>. Each control writes one named field into the value of the hap.',
      ],
      focus: ['cS', 'fS', 's-f', 'g1', 'fNote'],
      flows: [{ edge: 's-f' }],
      states: { fS: 'good' },
      metrics: [{ label: 'Haps per cycle', value: '4', tone: 'info' }, { label: 'Fields in each', value: '2', tone: 'good' }],
      code: 's',
    },
    {
      title: '.lpf(800) adds a third',
      text: [
        'The filter call does the same. One detail: lpf stores its number under the field name <b>cutoff</b>, the cutoff frequency of the filter.',
        'The first hap now holds three entries. The other three haps look the same, with c3, eb2 and g2 as their note.',
      ],
      focus: ['cLpf', 'fLpf', 'l-f', 'g1', 'fNote', 'fS'],
      flows: [{ edge: 'l-f' }],
      states: { fLpf: 'good' },
      callout: { node: 'fLpf', text: '{ note: \'c2\', s: \'sawtooth\', cutoff: 800 }', below: true },
      metrics: [{ label: 'Haps per cycle', value: '4', tone: 'info' }, { label: 'Fields in each', value: '3', tone: 'good' }],
      code: 'lpf',
    },
    {
      title: 'The audio engine reads the fields',
      text: [
        'When the hap is due, the scheduler hands this object to the <b>audio engine</b>. It reads s to pick the sound, note for the pitch, cutoff for the filter.',
        'The engine looks fields up by name. That is why the order of effect calls in your code does not matter: the result is the same object.',
      ],
      focus: ['eng', 'f-e', 'g1', 'fNote', 'fS', 'fLpf'],
      flows: [{ edge: 'f-e', tone: 'good' }],
      states: { eng: 'good' },
      takeaway: 'A chain of controls builds one object per hap. The audio engine reads it.',
      code: ['note', 's', 'lpf'],
    },
    {
      title: 'The first pattern sets the rhythm',
      text: [
        'What if two controls have different rhythms? In <code>s("bd*4").n("0 1")</code> the first has 4 events, the second 2.',
        'The <b>structure</b>, meaning when things happen, comes from the first pattern. The later one only adds its value to each hit that falls inside it: 4 hits, with n 0, 0, 1, 1.',
      ],
      focus: ['a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'c0', 'c1', 'c2', 'c3', 'b0-c0', 'b0-c1', 'b1-c2', 'b1-c3'],
      flows: [{ edge: 'b0-c0', label: 'n: 0' }, { edge: 'b0-c1', delay: 0 }, { edge: 'b1-c2', label: 'n: 1', tone: 'info', delay: 1 }, { edge: 'b1-c3', tone: 'info', delay: 1 }],
      states: { c0: 'good', c1: 'good', c2: 'good', c3: 'good' },
      metrics: [{ label: 's("bd*4")', value: '4 events' }, { label: 'n("0 1")', value: '2 events' }, { label: 'Result', value: '4 hits', tone: 'good' }],
      takeaway: 'Rhythm from the first pattern, extra fields from the rest.',
      code: 'struct',
    },
  ],
  quiz: [
    {
      q: 'Mara plays s("hh*4").gain("1 0.5"). What does she hear in one cycle?',
      options: [
        '4 hats: two at gain 1, then two at gain 0.5',
        '2 hats: one at gain 1, one at gain 0.5',
        '4 hats, alternating gain 1 and 0.5',
        '6 hats: 4 from s and 2 from gain',
      ],
      answer: 0,
      why: 'The rhythm comes from the first pattern: 4 hats. gain only adds a field to each. The hats in the first half of the cycle get 1, those in the second half get 0.5.',
    },
    {
      q: 'What is the value of the hap that s("bd").room(0.5) produces?',
      options: [
        '{ s: \'bd\', room: 0.5 }',
        'Two haps: { s: \'bd\' } and { room: 0.5 }',
        'An audio file with reverb already mixed in',
        '{ s: \'bd\' } only: effects are not stored in the hap',
      ],
      answer: 0,
      why: 'Every control in the chain adds one named field to the same object. The sound is made later, when the audio engine reads that object.',
    },
  ],
  readMore: [
    { title: 'Technical manual: REPL', url: 'https://strudel.cc/technical-manual/repl/' },
    { title: 'Strudel vs Tidal', url: 'https://strudel.cc/learn/strudel-vs-tidal/' },
  ],
});
