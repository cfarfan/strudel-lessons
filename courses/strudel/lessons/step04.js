// Step 4: Samples
window.LESSONS.push({
  id: 'sample-numbers-and-banks',
  step: 4,
  title: 'One name, many recordings',
  summary: 'Mara\'s hi-hat sounds the same on every hit. The name hh is a numbered list of recordings: a number picks one, and .bank() swaps the whole drum machine.',
  code: { js: `
    n("0 1 2 3").s("hh")      // the number picks a recording //@n
      .bank("RolandTR909")    // which drum machine //@bank
  ` },
  groups: [
    { id: 'list', label: 'RolandTR909_hh · 4 recordings', x: 375, y: 30, w: 240, h: 478 },
  ],
  nodes: [
    { id: 'pat', label: 'Pattern', sub: 's("hh*4")', kind: 'data', icon: 'list', x: 130, y: 270, w: 210 },
    { id: 's0', label: 'hh:0', sub: 'recording 1', kind: 'data', icon: 'wave', tag: 'sample', x: 495, y: 105, w: 180 },
    { id: 's1', label: 'hh:1', sub: 'recording 2', kind: 'data', icon: 'wave', tag: 'sample', x: 495, y: 215, w: 180 },
    { id: 's2', label: 'hh:2', sub: 'recording 3', kind: 'data', icon: 'wave', tag: 'sample', x: 495, y: 325, w: 180 },
    { id: 's3', label: 'hh:3', sub: 'recording 4', kind: 'data', icon: 'wave', tag: 'sample', x: 495, y: 435, w: 180 },
    { id: 'out', label: 'Speakers', sub: 'the same hat, 4 times', kind: 'infra', icon: 'speaker', tag: 'audio', x: 845, y: 270, w: 180 },
    { id: 'bank', label: 'bank + _ + name', sub: 'hh becomes RolandTR909_hh', kind: 'note', x: 135, y: 440, w: 230, appear: 4 },
  ],
  edges: [
    { id: 'p0', from: 'pat', to: 's0' },
    { id: 'p1', from: 'pat', to: 's1', appear: 2 },
    { id: 'p2', from: 'pat', to: 's2', appear: 1 },
    { id: 'p3', from: 'pat', to: 's3', appear: 2 },
    { id: 'o0', from: 's0', to: 'out' },
    { id: 'o1', from: 's1', to: 'out', appear: 2 },
    { id: 'o2', from: 's2', to: 'out', appear: 1 },
    { id: 'o3', from: 's3', to: 'out', appear: 2 },
  ],
  steps: [
    {
      title: 'A sound name is a list',
      text: [
        'Mara\'s TR909 hi-hat, <code>s("hh*4").bank("RolandTR909")</code>, sounds identical on every hit. It plays one <b>sample</b>, a short audio recording, four times.',
        'But the name <code>hh</code> does not point to one file. It points to a numbered list of 4 recordings, and so far she only hears number 0.',
      ],
      focus: ['pat', 's0', 'out', 'p0', 'o0', 'list'],
      flows: [{ edge: 'p0', label: 'hh' }, { edge: 'o0', label: 'hh:0', delay: 0.8 }],
      metrics: [{ label: 'Recordings in the list', value: '4', tone: 'info' }, { label: 'Used', value: '1', tone: 'warn' }],
      code: 'bank',
    },
    {
      title: 'A colon and a number pick another one',
      text: [
        'She writes <code>hh:2</code>. The part after the colon is the <b>sample number</b>: which recording of the list to play. Counting starts at 0, so <code>hh:2</code> is the third one.',
        'With <code>"hh hh:2 hh hh:2"</code> the hats alternate between two recordings.',
      ],
      focus: ['pat', 's0', 's2', 'out', 'p0', 'p2', 'o0', 'o2'],
      flows: [
        { edge: 'p0', label: 'hh' }, { edge: 'o0', delay: 0.8 },
        { edge: 'p2', label: 'hh:2', tone: 'good', delay: 0.5 }, { edge: 'o2', tone: 'good', delay: 1.3 },
      ],
      subs: { pat: 's("hh hh:2 hh hh:2")', out: 'two different hats' },
      states: { s2: 'good' },
      metrics: [{ label: 'Recordings in the list', value: '4', tone: 'info' }, { label: 'Used', value: '2' }],
    },
    {
      title: 'n() turns the numbers into their own pattern',
      text: [
        'Typing <code>hh:</code> again and again gets long. The function <b>n</b> holds only the numbers: <code>n("0 1 2 3").s("hh")</code>.',
        'Four numbers, four slots of 0.5 s, four different recordings. The numbers can use brackets, stars and angle brackets like any pattern.',
      ],
      focus: ['pat', 's0', 's1', 's2', 's3', 'out', 'p0', 'p1', 'p2', 'p3', 'o0', 'o1', 'o2', 'o3'],
      flows: [
        { edge: 'p0', label: 'n 0', delay: 0 }, { edge: 'o0', delay: 0.8 },
        { edge: 'p1', label: 'n 1', tone: 'info', delay: 0.5 }, { edge: 'o1', tone: 'info', delay: 1.3 },
        { edge: 'p2', label: 'n 2', tone: 'good', delay: 1 }, { edge: 'o2', tone: 'good', delay: 1.8 },
        { edge: 'p3', label: 'n 3', tone: 'warn', delay: 1.5 }, { edge: 'o3', tone: 'warn', delay: 2.3 },
      ],
      subs: { pat: 'n("0 1 2 3").s("hh")', out: 'four different hats' },
      states: { s0: 'good', s1: 'good', s2: 'good', s3: 'good' },
      metrics: [{ label: 'Recordings in the list', value: '4', tone: 'info' }, { label: 'Used', value: '4', tone: 'good' }],
      takeaway: 's() chooses the list. n() chooses the item in the list.',
      code: 'n',
    },
    {
      title: 'A number past the end starts over',
      text: [
        'What if Mara asks for <code>n("4")</code>? The list ends at 3. Strudel does not complain: the number <b>wraps around</b> to the beginning.',
        'With 4 recordings, 4 plays the same file as 0, and 5 the same as 1.',
      ],
      focus: ['pat', 's0', 'p0', 'o0', 'out'],
      flows: [{ edge: 'p0', label: 'n 4', tone: 'warn' }, { edge: 'o0', label: 'hh:0', delay: 0.8 }],
      subs: { pat: 'n("4").s("hh")', out: 'the first hat again' },
      states: { s0: 'pulse' },
      callout: { node: 's0', text: '4 wraps to 0', below: false },
      metrics: [{ label: 'Asked for', value: 'n 4', tone: 'warn' }, { label: 'Plays', value: 'hh:0', tone: 'good' }],
      code: 'n',
    },
    {
      title: '.bank() swaps the whole drum machine',
      text: [
        'Where did this list come from? <code>.bank("RolandTR909")</code> puts the machine\'s name and an underscore in front of every sound name. <code>hh</code> becomes <code>RolandTR909_hh</code>, and <code>bd</code> becomes <code>RolandTR909_bd</code>.',
        'A <b>bank</b> is one drum machine\'s set of lists. Change that one word and every drum in the pattern changes with it.',
      ],
      focus: ['bank', 'pat', 'list'],
      subs: { pat: 'n("0 1 2 3").s("hh")', out: 'four TR909 hats' },
      states: { s0: 'good', s1: 'good', s2: 'good', s3: 'good', pat: 'good' },
      metrics: [{ label: 'hh', value: 'RolandTR909_hh' }, { label: 'bd', value: 'RolandTR909_bd' }],
      takeaway: 'Name = which list. Number = which recording. Bank = which drum machine.',
      code: 'bank',
    },
  ],
  quiz: [
    {
      q: 'The list RolandTR909_hh has 4 recordings. Mara plays n("0 1 2 3 4 5").s("hh").bank("RolandTR909"). Which recording does the sixth hit (n = 5) play?',
      options: [
        'The second one, the same as n = 1',
        'None: a number past the end is silent',
        'The last one, the same as n = 3',
        'The first one, the same as n = 0',
      ],
      answer: 0,
      why: 'Numbers past the end wrap around. With 4 recordings, 4 is the same as 0 and 5 is the same as 1.',
    },
    {
      q: 'She plays s("sd").bank("RolandTR808"). What is the full name of the sound Strudel looks up?',
      options: ['RolandTR808_sd', 'sd_RolandTR808', 'RolandTR808:sd', 'sd:808'],
      answer: 0,
      why: 'bank puts the drum machine\'s name and an underscore in front of the sound name. The colon is for sample numbers.',
    },
  ],
  readMore: [
    { title: 'Samples', url: 'https://strudel.cc/learn/samples/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});
