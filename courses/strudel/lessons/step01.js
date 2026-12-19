// Step 1: Cycles: the clock
window.LESSONS.push({
  id: 'the-cycle-is-the-clock',
  step: 1,
  title: 'More sounds means faster, not longer',
  summary: 'Mara adds four sounds to her drum line and expects a longer loop. The loop stays 2 seconds: the sounds get shorter instead.',
  code: { js: `
    s("bd hh sd hh bd hh ~ hh")   // 8 slots, one 2 s cycle //@line
  ` },
  groups: [
    { id: 'cyc', label: 'one cycle = 2 s', x: 30, y: 232, w: 900, h: 132 },
  ],
  nodes: [
    { id: 'clock', label: 'Cycle clock', sub: 'ticks every 2 s', kind: 'service', icon: 'clock', x: 110, y: 100, w: 170 },
    { id: 'pat', label: 'Pattern', sub: '"bd hh sd hh"', kind: 'data', icon: 'list', x: 430, y: 100, w: 270 },
    { id: 'out', label: 'Speakers', sub: 'out loud', kind: 'infra', icon: 'speaker', tag: 'audio', x: 840, y: 100, w: 160 },
    { id: 'a1', label: 'bd', sub: '0.5 s', kind: 'cell', x: 180, y: 300, w: 150, hide: 2 },
    { id: 'a2', label: 'hh', sub: '0.5 s', kind: 'cell', x: 380, y: 300, w: 150, hide: 2 },
    { id: 'a3', label: 'sd', sub: '0.5 s', kind: 'cell', x: 580, y: 300, w: 150, hide: 2 },
    { id: 'a4', label: 'hh', sub: '0.5 s', kind: 'cell', x: 780, y: 300, w: 150, hide: 2 },
    { id: 'b1', label: 'bd', sub: '0.25 s', kind: 'cell', x: 95, y: 300, w: 90, appear: 2 },
    { id: 'b2', label: 'hh', sub: '0.25 s', kind: 'cell', x: 205, y: 300, w: 90, appear: 2 },
    { id: 'b3', label: 'sd', sub: '0.25 s', kind: 'cell', x: 315, y: 300, w: 90, appear: 2 },
    { id: 'b4', label: 'hh', sub: '0.25 s', kind: 'cell', x: 425, y: 300, w: 90, appear: 2 },
    { id: 'b5', label: 'bd', sub: '0.25 s', kind: 'cell', x: 535, y: 300, w: 90, appear: 2 },
    { id: 'b6', label: 'hh', sub: '0.25 s', kind: 'cell', x: 645, y: 300, w: 90, appear: 2 },
    { id: 'b7', label: 'sd', sub: '0.25 s', kind: 'cell', x: 755, y: 300, w: 90, appear: 2, hide: 3 },
    { id: 'r7', label: '~', sub: 'silent', kind: 'cell', x: 755, y: 300, w: 90, appear: 3 },
    { id: 'b8', label: 'hh', sub: '0.25 s', kind: 'cell', x: 865, y: 300, w: 90, appear: 2 },
    { id: 'rule', label: 'Slot length = 2 s ÷ number of items', sub: '4 items: 0.5 s · 8 items: 0.25 s · 16 items: 0.125 s', kind: 'note', x: 480, y: 460, w: 440, appear: 4 },
  ],
  edges: [
    { id: 'c-p', from: 'clock', to: 'pat', label: 'each cycle' },
    { id: 'p-o', from: 'pat', to: 'out' },
  ],
  steps: [
    {
      title: 'Four sounds share 2 seconds',
      text: [
        'Mara\'s drum line is <code>s("bd hh sd hh")</code>. Strudel plays everything inside the quotes once per <b>cycle</b>, and a cycle lasts 2 seconds.',
        'Four sounds share those 2 s equally, so each one gets a slot of 0.5 s.',
      ],
      focus: ['cyc', 'a1', 'a2', 'a3', 'a4', 'pat', 'out', 'p-o'],
      flows: [
        { edge: 'p-o', label: 'bd', delay: 0, duration: 1.4 },
        { edge: 'p-o', label: 'hh', tone: 'info', delay: 0.5, duration: 1.4 },
        { edge: 'p-o', label: 'sd', tone: 'good', delay: 1, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 1.5, duration: 1.4 },
      ],
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Sounds', value: '4' }, { label: 'Each slot', value: '0.5 s' }],
    },
    {
      title: 'Mara wants a longer loop',
      text: [
        'She types four more sounds into the quotes. In most music programs that would add a second bar, so she expects a loop of 4 seconds.',
        'This is the <b>longer-loop trap</b>. Strudel does not work that way.',
      ],
      focus: ['pat', 'clock', 'c-p'],
      subs: { pat: '"bd hh sd hh bd hh sd hh"' },
      states: { pat: 'warn' },
      callout: { node: 'pat', text: '8 sounds now. A 4 s loop?', below: true },
      metrics: [{ label: 'Sounds', value: '8' }, { label: 'Mara expects', value: '4 s loop', tone: 'bad' }],
    },
    {
      title: 'The cycle stays 2 s, the slots shrink',
      text: [
        'The clock did not change, so the cycle is still 2 seconds. All 8 sounds are <b>squeezed</b> into it, and each slot shrinks from 0.5 s to 0.25 s.',
        'The loop is exactly as long as before. It only sounds twice as fast.',
      ],
      focus: ['cyc', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'out', 'p-o'],
      flows: [
        { edge: 'p-o', label: 'bd', delay: 0, duration: 1.4 },
        { edge: 'p-o', label: 'hh', tone: 'info', delay: 0.25, duration: 1.4 },
        { edge: 'p-o', label: 'sd', tone: 'good', delay: 0.5, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 0.75, duration: 1.4 },
        { edge: 'p-o', delay: 1, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 1.25, duration: 1.4 },
        { edge: 'p-o', tone: 'good', delay: 1.5, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 1.75, duration: 1.4 },
      ],
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Sounds', value: '8' }, { label: 'Each slot', value: '0.25 s', tone: 'warn' }],
      takeaway: 'The cycle is fixed. Whatever you type is divided to fit inside it.',
      code: 'line',
    },
    {
      title: 'A rest keeps its slot',
      text: [
        'Mara replaces the seventh sound with <code>~</code>. That sign is a <b>rest</b>: a slot of silence. It still takes its 0.25 s.',
        'The other seven sounds stay exactly where they were. Nothing slides forward to fill the gap.',
      ],
      focus: ['r7', 'pat', 'out', 'p-o'],
      flows: [
        { edge: 'p-o', label: 'bd', delay: 0, duration: 1.4 },
        { edge: 'p-o', label: 'hh', tone: 'info', delay: 0.25, duration: 1.4 },
        { edge: 'p-o', label: 'sd', tone: 'good', delay: 0.5, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 0.75, duration: 1.4 },
        { edge: 'p-o', delay: 1, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 1.25, duration: 1.4 },
        { edge: 'p-o', tone: 'info', delay: 1.75, duration: 1.4 },
      ],
      subs: { pat: '"bd hh sd hh bd hh ~ hh"' },
      states: { r7: 'warn' },
      metrics: [{ label: 'Slots', value: '8' }, { label: 'Sounds', value: '7' }, { label: 'Silent', value: '0.25 s', tone: 'warn' }],
      code: 'line',
    },
    {
      title: 'Count the items, divide the cycle',
      text: [
        'The rule is one division. The <b>slot length</b> is the cycle, 2 s, divided by the number of items in the quotes: 4 items get 0.5 s each, 8 get 0.25 s, 16 get 0.125 s.',
        'Making a loop longer than one cycle needs other signs. They come in the next step of the course.',
      ],
      focus: ['rule', 'cyc'],
      states: { b1: 'good', b2: 'good', b3: 'good', b4: 'good', b5: 'good', b6: 'good', b8: 'good', clock: 'good' },
      metrics: [{ label: 'One cycle', value: '2 s', tone: 'info' }, { label: 'Slots', value: '8' }, { label: 'Each slot', value: '0.25 s', tone: 'good' }],
      takeaway: 'More items in the quotes means faster sounds. The loop stays one cycle long.',
      code: 'line',
    },
  ],
  quiz: [
    {
      q: 'Mara plays s("bd sd hh") at the default tempo (one cycle = 2 s). How long is each sound\'s slot, and how long is the loop?',
      options: [
        'About 0.67 s each, and the loop is 2 s',
        '0.5 s each, and the loop is 1.5 s',
        '0.5 s each, followed by 0.5 s of silence',
        '2 s each, and the loop is 6 s',
      ],
      answer: 0,
      why: 'The cycle stays 2 s and is divided by the number of items: 2 s ÷ 3 ≈ 0.67 s per slot.',
    },
    {
      q: 'She changes s("bd sd") to s("bd ~ sd ~"). When does the snare (sd) start now?',
      options: [
        '1 s after the start of the cycle, the same moment as before',
        '0.5 s after the start, because there are more items',
        '1.5 s after the start, because the rests push it later',
        'It no longer plays, because a rest silences the sound next to it',
      ],
      answer: 0,
      why: 'With 2 items sd starts at the second slot of 1 s. With 4 items it starts at the third slot of 0.5 s. Both are 1 s in: rests only hold their own slots.',
    },
  ],
  readMore: [
    { title: 'Understanding cycles', url: 'https://strudel.cc/understand/cycles/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});

window.LESSONS.push({
  id: 'tempo-with-setcpm',
  step: 1,
  title: 'Tempo is cycles per minute',
  summary: 'Mara wants her set at 140 BPM. One line, setcpm(140/4), makes every cycle shorter, and her pattern text stays as it was.',
  code: { js: `
    setcpm(140/4)        // 35 cycles per minute //@cpm
    s("bd hh sd hh")     // same text as before //@pat
  ` },
  groups: [
    { id: 'g30', label: 'one cycle = 2 s', x: 80, y: 232, w: 800, h: 132, hide: 3 },
    { id: 'g35', label: 'one cycle ≈ 1.71 s', x: 80, y: 232, w: 686, h: 132, appear: 3 },
  ],
  nodes: [
    { id: 'mara', label: 'Mara', sub: 'wants 140 BPM', kind: 'user', icon: 'user', x: 105, y: 100, w: 160 },
    { id: 'clock', label: 'Cycle clock', sub: '30 cycles per minute', kind: 'service', icon: 'clock', x: 480, y: 100, w: 220 },
    { id: 'pat', label: 'Pattern', sub: '"bd hh sd hh"', kind: 'data', icon: 'list', x: 825, y: 100, w: 200 },
    { id: 'a1', label: 'bd', sub: '0.5 s', kind: 'cell', x: 180, y: 300, w: 150, hide: 3 },
    { id: 'a2', label: 'hh', sub: '0.5 s', kind: 'cell', x: 380, y: 300, w: 150, hide: 3 },
    { id: 'a3', label: 'sd', sub: '0.5 s', kind: 'cell', x: 580, y: 300, w: 150, hide: 3 },
    { id: 'a4', label: 'hh', sub: '0.5 s', kind: 'cell', x: 780, y: 300, w: 150, hide: 3 },
    { id: 'b1', label: 'bd', sub: '0.43 s', kind: 'cell', x: 166, y: 300, w: 128, appear: 3 },
    { id: 'b2', label: 'hh', sub: '0.43 s', kind: 'cell', x: 337, y: 300, w: 128, appear: 3 },
    { id: 'b3', label: 'sd', sub: '0.43 s', kind: 'cell', x: 508, y: 300, w: 128, appear: 3 },
    { id: 'b4', label: 'hh', sub: '0.43 s', kind: 'cell', x: 679, y: 300, w: 128, appear: 3 },
    { id: 'bpm', label: 'Beats per minute', sub: '30 cycles × 4 beats = 120 BPM', kind: 'note', x: 480, y: 460, w: 340, appear: 1 },
  ],
  edges: [
    { id: 'm-c', from: 'mara', to: 'clock', label: 'setcpm(140/4)', appear: 2 },
    { id: 'c-p', from: 'clock', to: 'pat', label: 'each cycle' },
  ],
  steps: [
    {
      title: 'The default: 30 cycles per minute',
      text: [
        'Strudel counts its tempo in <b>cycles per minute</b>, or cpm. The default is 30.',
        'One minute has 60 seconds, so each cycle lasts 60 ÷ 30 = 2 s. Mara\'s four drum sounds get 0.5 s each.',
      ],
      focus: ['clock', 'c-p', 'g30', 'a1', 'a2', 'a3', 'a4'],
      flows: [{ edge: 'c-p', label: 'cycle', duration: 1.4 }],
      metrics: [{ label: 'Tempo', value: '30 cpm', tone: 'info' }, { label: 'One cycle', value: '2 s' }, { label: 'Each sound', value: '0.5 s' }],
      code: 'pat',
    },
    {
      title: 'In beats, that is 120 BPM',
      text: [
        'Musicians usually count <b>BPM</b>, beats per minute. Mara hears her four sounds as four beats, so one cycle is one bar of four beats.',
        '30 cycles × 4 beats = 120 BPM.',
      ],
      focus: ['bpm', 'a1', 'a2', 'a3', 'a4'],
      metrics: [{ label: 'Tempo', value: '30 cpm', tone: 'info' }, { label: 'Beats per cycle', value: '4' }, { label: 'BPM', value: '120' }],
      code: 'pat',
    },
    {
      title: 'Mara wants 140 BPM',
      text: [
        'Her set should run at 140 BPM. She adds a line at the top: <code>setcpm(140/4)</code>. <b>setcpm</b> sets the cycles per minute.',
        'She lets Strudel do the division: 140 beats ÷ 4 beats per cycle = 35 cycles per minute.',
      ],
      focus: ['mara', 'clock', 'm-c'],
      flows: [{ edge: 'm-c', label: '35 cpm' }],
      subs: { clock: '35 cycles per minute' },
      states: { clock: 'pulse' },
      metrics: [{ label: 'Tempo', value: '35 cpm', tone: 'good' }, { label: 'Beats per cycle', value: '4' }, { label: 'BPM', value: '140', tone: 'good' }],
      code: 'cpm',
    },
    {
      title: 'Every cycle shrinks to 1.71 s',
      text: [
        'More cycles per minute means a shorter <b>cycle length</b>: 60 ÷ 35 ≈ 1.71 s, down from 2 s.',
        'The four sounds still share the cycle equally, so each one now gets about 0.43 s.',
      ],
      focus: ['clock', 'c-p', 'g35', 'b1', 'b2', 'b3', 'b4'],
      flows: [{ edge: 'c-p', label: 'cycle', duration: 1.2, pause: 0.5 }],
      subs: { bpm: '35 cycles × 4 beats = 140 BPM' },
      metrics: [{ label: 'Tempo', value: '35 cpm', tone: 'info' }, { label: 'One cycle', value: '≈ 1.71 s', tone: 'warn' }, { label: 'Each sound', value: '≈ 0.43 s', tone: 'warn' }],
      takeaway: 'Cycle length in seconds = 60 ÷ cpm.',
      code: 'cpm',
    },
    {
      title: 'The pattern text did not change',
      text: [
        'Look at the drum line: still <code>s("bd hh sd hh")</code>. A pattern only says how to divide a cycle. How long the cycle lasts is the clock\'s job.',
        'The tempo is <b>global</b>: one clock for everything that plays, so every pattern in the set speeds up together.',
      ],
      focus: ['pat', 'clock', 'c-p', 'bpm'],
      states: { pat: 'good', b1: 'good', b2: 'good', b3: 'good', b4: 'good' },
      metrics: [{ label: 'Tempo', value: '35 cpm', tone: 'info' }, { label: 'Pattern text', value: 'unchanged', tone: 'good' }],
      takeaway: 'setcpm(BPM / 4) sets the tempo for music with 4 beats per cycle. Patterns stay as written.',
      code: ['cpm', 'pat'],
    },
  ],
  quiz: [
    {
      q: 'A friend writes setcpm(60) above s("bd sd"). How long is one cycle, and how long does each sound get?',
      options: [
        'The cycle is 1 s, each sound 0.5 s',
        'The cycle is 2 s, each sound 1 s',
        'The cycle is 60 s, each sound 30 s',
        'The cycle is 1 s, each sound 1 s',
      ],
      answer: 0,
      why: 'Cycle length = 60 ÷ cpm = 60 ÷ 60 = 1 s. Two sounds share it equally: 0.5 s each.',
    },
    {
      q: 'Mara\'s next track has 4 beats per cycle and should run at 100 BPM. Which line does she need?',
      options: ['setcpm(100/4)', 'setcpm(100)', 'setcpm(100*4)', 'setcpm(4)'],
      answer: 0,
      why: 'setcpm counts cycles, not beats. 100 beats ÷ 4 beats per cycle = 25 cycles per minute. setcpm(100) would be four times too fast.',
    },
  ],
  readMore: [
    { title: 'Understanding cycles', url: 'https://strudel.cc/understand/cycles/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});
