// Step 10: Time tricks
window.LESSONS.push({
  id: 'fast-and-slow-take-patterns',
  step: 10,
  title: 'fast and slow change the speed of the whole pattern',
  summary: 'Mara speeds her drum loop up and slows it down with one call, then finds that the number inside the call can itself be a pattern.',
  code: { js: `
    s("bd hh sd hh")      // the loop: 4 hits of 0.5 s //@loop
      .fast("<1 2>")      // also try .fast(2) and .slow(2) //@fast
  ` },
  groups: [
    { id: 'g1', label: 'one cycle = 2 s', x: 248, y: 196, w: 694, h: 104 },
    { id: 'g2', label: 'the same 2 s, with .fast(2)', x: 248, y: 366, w: 694, h: 104, appear: 1, hide: 2 },
    { id: 'g3', label: 'the same 2 s, with .slow(2)', x: 248, y: 366, w: 694, h: 104, appear: 2, hide: 3 },
    { id: 'g4', label: 'the next cycle = 2 s', x: 248, y: 366, w: 694, h: 104, appear: 3 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: 's("bd hh sd hh")', kind: 'data', icon: 'list', x: 120, y: 250, w: 200 },
    { id: 'fn', label: 'Function', sub: '.fast(2)', kind: 'service', icon: 'zap', tag: 'function', x: 120, y: 420, w: 200, appear: 1 },
    { id: 'a0', label: 'bd', sub: '0.5 s', kind: 'cell', x: 335, y: 250, w: 150 },
    { id: 'a1', label: 'hh', sub: '0.5 s', kind: 'cell', x: 505, y: 250, w: 150 },
    { id: 'a2', label: 'sd', sub: '0.5 s', kind: 'cell', x: 675, y: 250, w: 150 },
    { id: 'a3', label: 'hh', sub: '0.5 s', kind: 'cell', x: 845, y: 250, w: 150 },
    { id: 'f0', label: 'bd', kind: 'cell', x: 295, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f1', label: 'hh', kind: 'cell', x: 380, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f2', label: 'sd', kind: 'cell', x: 465, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f3', label: 'hh', kind: 'cell', x: 550, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f4', label: 'bd', kind: 'cell', x: 635, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f5', label: 'hh', kind: 'cell', x: 720, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f6', label: 'sd', kind: 'cell', x: 805, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 'f7', label: 'hh', kind: 'cell', x: 890, y: 420, w: 70, appear: 1, hide: 2 },
    { id: 's0', label: 'bd', sub: '1 s', kind: 'cell', x: 420, y: 420, w: 320, appear: 2, hide: 3 },
    { id: 's1', label: 'hh', sub: '1 s', kind: 'cell', x: 760, y: 420, w: 320, appear: 2, hide: 3 },
    { id: 'p0', label: 'bd', kind: 'cell', x: 295, y: 420, w: 70, appear: 3 },
    { id: 'p1', label: 'hh', kind: 'cell', x: 380, y: 420, w: 70, appear: 3 },
    { id: 'p2', label: 'sd', kind: 'cell', x: 465, y: 420, w: 70, appear: 3 },
    { id: 'p3', label: 'hh', kind: 'cell', x: 550, y: 420, w: 70, appear: 3 },
    { id: 'p4', label: 'bd', kind: 'cell', x: 635, y: 420, w: 70, appear: 3 },
    { id: 'p5', label: 'hh', kind: 'cell', x: 720, y: 420, w: 70, appear: 3 },
    { id: 'p6', label: 'sd', kind: 'cell', x: 805, y: 420, w: 70, appear: 3 },
    { id: 'p7', label: 'hh', kind: 'cell', x: 890, y: 420, w: 70, appear: 3 },
    { id: 'rule', label: 'Almost any argument can be a pattern', sub: '.fast("<1 2>") · .slow("<1 2>") · .lpf("<400 2000>")', kind: 'note', x: 595, y: 100, w: 520, appear: 4 },
  ],
  edges: [
    { id: 'p-a', from: 'pat', to: 'a0' },
    { id: 'p-f', from: 'pat', to: 'fn', label: 'whole pattern', appear: 1 },
    { id: 'f-f', from: 'fn', to: 'f0', appear: 1, hide: 2 },
    { id: 'f-s', from: 'fn', to: 's0', appear: 2, hide: 3 },
    { id: 'f-p', from: 'fn', to: 'p0', appear: 3 },
  ],
  steps: [
    {
      title: 'The loop at normal speed',
      text: [
        'Mara\'s basic drum loop has 4 hits in one cycle of 2 seconds, so each hit gets 0.5 s.',
        'For the build-up in her set she wants the same loop at another speed, without retyping it. A <b>pattern function</b> does that: it takes a whole pattern and gives back a changed one.',
      ],
      focus: ['pat', 'g1', 'a0', 'a1', 'a2', 'a3', 'p-a'],
      flows: [{ edge: 'p-a' }],
      metrics: [{ label: 'Hits in 2 s', value: '4', tone: 'info' }, { label: 'One hit', value: '0.5 s' }],
      code: 'loop',
    },
    {
      title: '.fast(2): the cycle fits twice',
      text: [
        'She adds <code>.fast(2)</code> at the end of the line. <b>fast</b> squeezes the whole pattern so it plays 2 times in one cycle.',
        'The same 2 seconds now hold 8 hits of 0.25 s each: bd hh sd hh, bd hh sd hh.',
      ],
      focus: ['fn', 'g2', 'f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'p-f', 'f-f'],
      flows: [{ edge: 'p-f', label: 'bd hh sd hh' }, { edge: 'f-f', tone: 'good', delay: 0.9 }],
      metrics: [{ label: 'Hits in 2 s', value: '8', tone: 'good' }, { label: 'One hit', value: '0.25 s' }],
      code: 'fast',
    },
    {
      title: '.slow(2): the cycle takes twice as long',
      text: [
        '<b>slow</b> does the opposite. With <code>.slow(2)</code> the 4 hits are spread over 2 cycles, which is 4 seconds.',
        'Each hit now lasts 1 s. In the first 2 seconds you hear only bd and hh. The sd and the last hh come in the next 2 seconds.',
      ],
      focus: ['fn', 'g3', 's0', 's1', 'p-f', 'f-s'],
      flows: [{ edge: 'p-f', label: 'bd hh sd hh' }, { edge: 'f-s', tone: 'warn', delay: 0.9 }],
      subs: { fn: '.slow(2)' },
      metrics: [{ label: 'Hits in 2 s', value: '2', tone: 'warn' }, { label: 'One hit', value: '1 s' }],
      code: 'fast',
    },
    {
      title: 'The number can be a pattern',
      text: [
        'Now she writes <code>.fast("&lt;1 2&gt;")</code>. The angle brackets give one value per cycle, so the speed itself is a <b>patterned argument</b>.',
        'First cycle: speed 1, 4 hits. Next cycle: speed 2, 8 hits. Then it starts over. Every 4 seconds she hears 12 hits.',
      ],
      focus: ['fn', 'g1', 'g4', 'a0', 'a1', 'a2', 'a3', 'p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'f-p'],
      flows: [{ edge: 'p-a' }, { edge: 'p-f', label: '<1 2>', delay: 1.2 }, { edge: 'f-p', tone: 'good', delay: 2.1 }],
      subs: { fn: '.fast("<1 2>")' },
      metrics: [{ label: 'Cycle 1', value: '4 hits', tone: 'info' }, { label: 'Cycle 2', value: '8 hits', tone: 'good' }, { label: 'Per 4 s', value: '12 hits' }],
      code: 'fast',
    },
    {
      title: 'This works almost everywhere',
      text: [
        'This is a general <b>rule of Strudel</b>: where a function takes a number, it almost always takes a pattern of numbers too.',
        'So <code>.slow("&lt;1 2&gt;")</code> works, and so does <code>.lpf("&lt;400 2000&gt;")</code> from the filter lessons. One line of code can change by itself from cycle to cycle.',
      ],
      focus: ['rule', 'fn'],
      states: { fn: 'good', pat: 'good' },
      takeaway: 'fast and slow change the whole pattern. Their argument, like almost any argument, can be a pattern.',
      code: 'fast',
    },
  ],
  quiz: [
    {
      q: 'Mara plays s("bd sd").fast("<1 3>"). How many hits does she hear in the second cycle?',
      options: ['6', '2', '3', '8'],
      answer: 0,
      why: '"<1 3>" gives one value per cycle. In the second cycle the speed is 3, so the 2 hits play 3 times: 6 hits in 2 s.',
    },
    {
      q: 'She plays s("bd hh sd hh").slow(4). How long does each hit last?',
      options: ['2 s', '0.5 s', '1 s', '0.125 s'],
      answer: 0,
      why: 'slow(4) stretches the cycle from 2 s to 8 s. The 4 hits share those 8 s equally: 2 s each.',
    },
  ],
  readMore: [
    { title: 'Time modifiers', url: 'https://strudel.cc/learn/time-modifiers/' },
    { title: 'Workshop: Pattern Effects', url: 'https://strudel.cc/workshop/pattern-effects/' },
  ],
});

window.LESSONS.push({
  id: 'rev-and-jux',
  step: 10,
  title: 'jux plays a changed copy in the other ear',
  summary: 'Mara reverses a four-note line with rev, then uses jux to keep the original in the left speaker and the reversed copy in the right.',
  code: { js: `
    note("c3 eb3 g3 bb3")   // 4 notes, 0.5 s apart //@notes
      .s("piano")
      .jux(rev)             // left: as written. right: reversed //@jux
  ` },
  groups: [
    { id: 'g1', label: 'as written: one cycle = 2 s', x: 268, y: 96, w: 454, h: 104 },
    { id: 'g2', label: 'reversed: the same 2 s', x: 268, y: 336, w: 454, h: 104, appear: 1 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: '"c3 eb3 g3 bb3"', kind: 'data', icon: 'list', x: 110, y: 150, w: 180 },
    { id: 'fn', label: 'Function', sub: '.rev()', kind: 'service', icon: 'zap', tag: 'function', x: 110, y: 390, w: 180, appear: 1 },
    { id: 'a0', label: 'c3', sub: '0 s', kind: 'cell', x: 330, y: 150, w: 90 },
    { id: 'a1', label: 'eb3', sub: '0.5 s', kind: 'cell', x: 440, y: 150, w: 90 },
    { id: 'a2', label: 'g3', sub: '1 s', kind: 'cell', x: 550, y: 150, w: 90 },
    { id: 'a3', label: 'bb3', sub: '1.5 s', kind: 'cell', x: 660, y: 150, w: 90 },
    { id: 'b0', label: 'bb3', sub: '0 s', kind: 'cell', x: 330, y: 390, w: 90, appear: 1 },
    { id: 'b1', label: 'g3', sub: '0.5 s', kind: 'cell', x: 440, y: 390, w: 90, appear: 1 },
    { id: 'b2', label: 'eb3', sub: '1 s', kind: 'cell', x: 550, y: 390, w: 90, appear: 1 },
    { id: 'b3', label: 'c3', sub: '1.5 s', kind: 'cell', x: 660, y: 390, w: 90, appear: 1 },
    { id: 'spkL', label: 'Left speaker', sub: 'as written', kind: 'infra', icon: 'speaker', tag: 'audio', x: 850, y: 150, w: 170, appear: 2 },
    { id: 'spkR', label: 'Right speaker', sub: 'reversed copy', kind: 'infra', icon: 'speaker', tag: 'audio', x: 850, y: 390, w: 170, appear: 2 },
    { id: 'rule', label: '.jux(f)', sub: 'left: the pattern · right: f applied to a copy', kind: 'note', x: 495, y: 270, w: 400, appear: 4 },
  ],
  edges: [
    { id: 'p-a', from: 'pat', to: 'a0' },
    { id: 'p-f', from: 'pat', to: 'fn', label: 'each cycle', appear: 1 },
    { id: 'f-b', from: 'fn', to: 'b0', appear: 1 },
    { id: 'a-l', from: 'a3', to: 'spkL', appear: 2 },
    { id: 'b-r', from: 'b3', to: 'spkR', appear: 2 },
  ],
  steps: [
    {
      title: 'One line, the same in both ears',
      text: [
        'Mara plays four notes of a C minor 7 chord, one after the other: c3, eb3, g3, bb3. One starts every 0.5 s.',
        'Both speakers get exactly the same sound, so the line sits in the middle. That is called <b>mono</b>, and for 20 minutes it sounds flat.',
      ],
      focus: ['pat', 'g1', 'a0', 'a1', 'a2', 'a3', 'p-a'],
      flows: [{ edge: 'p-a' }],
      metrics: [{ label: 'Notes per cycle', value: '4', tone: 'info' }, { label: 'One every', value: '0.5 s' }],
      code: 'notes',
    },
    {
      title: '.rev() plays each cycle backwards',
      text: [
        'First tool: <b>rev</b>, short for reverse. With <code>.rev()</code> every cycle is played from its end to its start.',
        'c3 eb3 g3 bb3 becomes bb3 g3 eb3 c3. Still 4 notes, 0.5 s apart, in the same 2 seconds. Only the order inside the cycle flips.',
      ],
      focus: ['fn', 'g2', 'b0', 'b1', 'b2', 'b3', 'p-f', 'f-b'],
      flows: [{ edge: 'p-f', label: 'c3 eb3 g3 bb3' }, { edge: 'f-b', tone: 'good', delay: 0.9 }],
      metrics: [{ label: 'As written', value: 'c3 eb3 g3 bb3' }, { label: 'Reversed', value: 'bb3 g3 eb3 c3', tone: 'good' }],
      code: 'notes',
    },
    {
      title: '.jux(rev): original left, reversed right',
      text: [
        'With <code>.rev()</code> alone the original is gone. Mara wants both, so she writes <code>.jux(rev)</code> instead.',
        '<b>jux</b> makes a copy of the pattern, applies the function to the copy, and sends the two to different speakers: the original to the left, the changed copy to the right.',
      ],
      focus: ['fn', 'spkL', 'spkR', 'g1', 'g2', 'a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3', 'a-l', 'b-r', 'p-f', 'f-b'],
      flows: [{ edge: 'p-f', label: 'a copy' }, { edge: 'f-b', tone: 'good', delay: 0.9 }, { edge: 'a-l', delay: 1.8 }, { edge: 'b-r', tone: 'good', delay: 1.8 }],
      subs: { fn: '.jux(rev)' },
      labels: { 'p-f': 'a copy' },
      code: 'jux',
    },
    {
      title: 'Each ear hears a different note',
      text: [
        'Look at one moment. At 0 s the left speaker plays c3 while the right plays bb3. At 0.5 s it is eb3 against g3.',
        'The two ears never get the same thing at the same time, and the brain hears that difference as space. This is <b>stereo width</b>, from one extra call.',
      ],
      focus: ['a0', 'b0', 'spkL', 'spkR'],
      states: { a0: 'pulse', b0: 'pulse' },
      metrics: [{ label: 'At 0 s', value: 'c3 | bb3', tone: 'info' }, { label: 'At 0.5 s', value: 'eb3 | g3' }, { label: 'At 1 s', value: 'g3 | eb3' }],
      takeaway: 'Same notes, different order per ear: the line sounds wide.',
      code: 'jux',
    },
    {
      title: 'jux takes a function, not a result',
      text: [
        'Notice she wrote <code>rev</code> without parentheses. She hands jux the function itself, and jux decides where to use it: on the right-hand copy only.',
        'A function handed to another function like this is called a <b>callback</b>. The next lesson uses the same trick with your own small functions.',
      ],
      focus: ['rule', 'fn', 'spkL', 'spkR', 'pat', 'g1', 'g2', 'a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3'],
      states: { fn: 'good', spkL: 'good', spkR: 'good', pat: 'good' },
      takeaway: 'rev flips each cycle. jux(rev) keeps the original on the left and puts the flipped copy on the right.',
      code: 'jux',
    },
  ],
  quiz: [
    {
      q: 'Mara plays s("bd hh sd cp").jux(rev). Which sound starts each cycle in the right speaker?',
      options: ['cp', 'bd', 'sd', 'Nothing: the right speaker is silent'],
      answer: 0,
      why: 'jux sends the changed copy to the right. rev plays the cycle backwards, so the right side goes cp sd hh bd while the left goes bd hh sd cp.',
    },
    {
      q: 'She replaces .jux(rev) with .rev() on the same line. What changes?',
      options: [
        'Both speakers now play the reversed line and the original is gone',
        'Nothing: the two are the same',
        'The left speaker goes silent',
        'The line plays twice as fast',
      ],
      answer: 0,
      why: '.rev() replaces the pattern with its reversed version. jux is the part that keeps the original and separates the two by speaker.',
    },
  ],
  readMore: [
    { title: 'Workshop: Pattern Effects', url: 'https://strudel.cc/workshop/pattern-effects/' },
    { title: 'Time modifiers', url: 'https://strudel.cc/learn/time-modifiers/' },
  ],
});

window.LESSONS.push({
  id: 'off-adds-a-shifted-copy',
  step: 10,
  title: 'off adds a late, changed copy',
  summary: 'Mara gives a four-note line an echo that arrives 0.25 s later and 7 semitones higher, with one call to off.',
  code: { js: `
    note("c3 eb3 g3 bb3"         // 4 notes, 0.5 s apart //@notes
      .off(1/8, x => x.add(7))   // copy: 0.25 s late, +7 //@off
    ).s("piano")
  ` },
  groups: [
    { id: 'g1', label: 'the line: one cycle = 2 s', x: 268, y: 96, w: 454, h: 104 },
    { id: 'g2', label: 'the copy: 0.25 s later', x: 323, y: 336, w: 454, h: 104, appear: 1 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: '"c3 eb3 g3 bb3"', kind: 'data', icon: 'list', x: 110, y: 150, w: 180 },
    { id: 'fn', label: 'Function', sub: '.off(1/8, …)', kind: 'service', icon: 'zap', tag: 'function', x: 110, y: 390, w: 180, appear: 1 },
    { id: 'a0', label: 'c3', sub: '0 s', kind: 'cell', x: 330, y: 150, w: 90 },
    { id: 'a1', label: 'eb3', sub: '0.5 s', kind: 'cell', x: 440, y: 150, w: 90 },
    { id: 'a2', label: 'g3', sub: '1 s', kind: 'cell', x: 550, y: 150, w: 90 },
    { id: 'a3', label: 'bb3', sub: '1.5 s', kind: 'cell', x: 660, y: 150, w: 90 },
    { id: 'c0', label: 'c3', sub: '0.25 s', kind: 'cell', x: 385, y: 390, w: 90, appear: 1, hide: 2 },
    { id: 'c1', label: 'eb3', sub: '0.75 s', kind: 'cell', x: 495, y: 390, w: 90, appear: 1, hide: 2 },
    { id: 'c2', label: 'g3', sub: '1.25 s', kind: 'cell', x: 605, y: 390, w: 90, appear: 1, hide: 2 },
    { id: 'c3', label: 'bb3', sub: '1.75 s', kind: 'cell', x: 715, y: 390, w: 90, appear: 1, hide: 2 },
    { id: 'd0', label: 'g3', sub: '0.25 s', kind: 'cell', x: 385, y: 390, w: 90, appear: 2 },
    { id: 'd1', label: 'bb3', sub: '0.75 s', kind: 'cell', x: 495, y: 390, w: 90, appear: 2 },
    { id: 'd2', label: 'd4', sub: '1.25 s', kind: 'cell', x: 605, y: 390, w: 90, appear: 2 },
    { id: 'd3', label: 'f4', sub: '1.75 s', kind: 'cell', x: 715, y: 390, w: 90, appear: 2 },
    { id: 'out', label: 'Speakers', sub: 'line + copy', kind: 'infra', icon: 'speaker', tag: 'audio', x: 860, y: 270, w: 160, appear: 3 },
    { id: 'rule', label: '.off(how late, what to do to the copy)', sub: '.off(1/4, x => x.add(12)): 0.5 s later, one octave up', kind: 'note', x: 480, y: 268, w: 400, appear: 4 },
  ],
  edges: [
    { id: 'p-a', from: 'pat', to: 'a0' },
    { id: 'p-f', from: 'pat', to: 'fn', label: 'a copy', appear: 1 },
    { id: 'f-c', from: 'fn', to: 'c0', appear: 1, hide: 2 },
    { id: 'f-d', from: 'fn', to: 'd0', appear: 2 },
    { id: 'a-o', from: 'a3', to: 'out', appear: 3 },
    { id: 'd-o', from: 'd3', to: 'out', appear: 3 },
  ],
  steps: [
    {
      title: 'A line that needs an answer',
      text: [
        'Mara\'s line is four notes, c3 eb3 g3 bb3, one every 0.5 s. It is correct and a little bare.',
        'She wants an <b>echo</b>: each note answered a moment later by a second note. Typing a second pattern by hand would work, but there is a shorter way.',
      ],
      focus: ['pat', 'g1', 'a0', 'a1', 'a2', 'a3', 'p-a'],
      flows: [{ edge: 'p-a' }],
      metrics: [{ label: 'Notes per cycle', value: '4', tone: 'info' }, { label: 'One every', value: '0.5 s' }],
      code: 'notes',
    },
    {
      title: 'off: a copy, shifted later',
      text: [
        '<b>off</b> copies the pattern, moves the copy later in time, and plays it on top of the original.',
        'Its first argument says how late, in cycles. 1/8 of a 2 s cycle is 0.25 s, so the copy of c3 starts at 0.25 s, the copy of eb3 at 0.75 s, and so on.',
      ],
      focus: ['fn', 'g2', 'c0', 'c1', 'c2', 'c3', 'p-f', 'f-c'],
      flows: [{ edge: 'p-f', label: 'c3 eb3 g3 bb3' }, { edge: 'f-c', tone: 'info', delay: 0.9 }],
      metrics: [{ label: 'Shift', value: '1/8 cycle', tone: 'info' }, { label: 'In seconds', value: '0.25 s' }],
      code: 'off',
    },
    {
      title: 'x => … says what to do to the copy',
      text: [
        'The second argument is a small function. <code>x =&gt; x.add(7)</code> reads: call the copy x, and give back x with 7 added. This short form is an <b>arrow function</b>.',
        'Adding 7 to a note moves it 7 semitones up. The copy becomes g3 bb3 d4 f4.',
      ],
      focus: ['fn', 'g2', 'd0', 'd1', 'd2', 'd3', 'f-d'],
      flows: [{ edge: 'f-d', label: '+7', tone: 'good' }],
      subs: { fn: '.off(1/8, x => x.add(7))' },
      metrics: [{ label: 'c3 + 7', value: 'g3', tone: 'good' }, { label: 'eb3 + 7', value: 'bb3' }, { label: 'g3 + 7', value: 'd4' }, { label: 'bb3 + 7', value: 'f4' }],
      code: 'off',
    },
    {
      title: 'Line and copy play together',
      text: [
        'The speakers get both layers. The copy lands exactly between the notes of the line, so a new note starts every 0.25 s: c3, g3, eb3, bb3, g3, d4, bb3, f4.',
        'Two lines that fit into each other\'s gaps like this <b>interlock</b>. Mara typed four notes and hears eight.',
      ],
      focus: ['out', 'g1', 'g2', 'a0', 'a1', 'a2', 'a3', 'd0', 'd1', 'd2', 'd3', 'a-o', 'd-o'],
      flows: [{ edge: 'a-o', label: 'the line' }, { edge: 'd-o', label: 'the copy', tone: 'good', delay: 0.4 }],
      states: { out: 'good' },
      metrics: [{ label: 'Notes typed', value: '4' }, { label: 'Notes heard per cycle', value: '8', tone: 'good' }],
      takeaway: 'off = the pattern, plus a copy that is late and changed.',
      code: ['notes', 'off'],
    },
    {
      title: 'Two knobs: how late, and what change',
      text: [
        'Both arguments are yours to change. <code>.off(1/4, x =&gt; x.add(12))</code> answers 0.5 s later and one octave up.',
        'The function can do anything a pattern can do. That makes off a general <b>layering tool</b>: one line of code, two voices.',
      ],
      focus: ['rule', 'fn'],
      states: { fn: 'good', pat: 'good', out: 'good' },
      takeaway: 'off(time, x =&gt; …): time is the delay in cycles, the function is the change to the copy.',
      code: 'off',
    },
  ],
  quiz: [
    {
      q: 'Mara plays note("c3 g3".off(1/4, x => x.add(12))). When does the copy of the first note start, and what note is it?',
      options: ['At 0.5 s, c4', 'At 0.25 s, c4', 'At 0.5 s, g3', 'At 0 s, c4'],
      answer: 0,
      why: 'The first argument is the delay in cycles: 1/4 of 2 s is 0.5 s. The function adds 12 semitones, one octave: c3 becomes c4.',
    },
    {
      q: 'In .off(1/8, x => x.add(7)), what is x?',
      options: [
        'The copy of the pattern that off is about to shift',
        'The number 7',
        'The delay, 1/8 of a cycle',
        'The speakers',
      ],
      answer: 0,
      why: 'off hands a copy of the pattern to your function. x is just the name you give that copy; what the function returns is what gets played late.',
    },
  ],
  readMore: [
    { title: 'Workshop: Pattern Effects', url: 'https://strudel.cc/workshop/pattern-effects/' },
    { title: 'Accumulation modifiers', url: 'https://strudel.cc/learn/accumulation/' },
  ],
});
