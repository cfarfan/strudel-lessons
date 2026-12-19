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
