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

window.LESSONS.push({
  id: 'samples-load-when-first-played',
  step: 4,
  title: 'Samples download the first time they play',
  summary: 'Mara drops a brand-new drum break in front of her audience and the first hit is silent. Audio files are fetched on first use, so she learns to play new sounds once, quietly, ahead of time.',
  code: { js: `
    samples('github:tidalcycles/dirt-samples')   // a map only //@map
    $: s("bd*4, [~ cp]*2, [~ hh]*4").bank("RolandTR909")
    $: s("breaks165").gain(0.05)   // quiet warm-up //@warm
  ` },
  nodes: [
    { id: 'editor', label: 'Code editor', sub: 'live on stage', kind: 'app', icon: 'code', tag: 'REPL', x: 115, y: 290, w: 180 },
    { id: 'map', label: 'Sample map', sub: 'names + URLs only', kind: 'data', icon: 'table', x: 420, y: 110, w: 220 },
    { id: 'repo', label: 'GitHub repo', sub: 'tidalcycles/dirt-samples', kind: 'external', icon: 'cloud', x: 810, y: 110, w: 230 },
    { id: 'cache', label: 'Loaded audio', sub: 'breaks165, in memory', kind: 'data', icon: 'memory', tag: 'cache', x: 620, y: 300, w: 220, appear: 3 },
    { id: 'out', label: 'Speakers', sub: 'the house beat', kind: 'infra', icon: 'speaker', tag: 'audio', x: 830, y: 460, w: 180 },
  ],
  edges: [
    { id: 'e-m', from: 'editor', to: 'map', label: 'samples(…)' },
    { id: 'm-r', from: 'map', to: 'repo', label: 'strudel.json' },
    { id: 'e-o', from: 'editor', to: 'out', label: 'hits', bend: 40 },
    { id: 'r-c', from: 'repo', to: 'cache', label: 'audio file', appear: 3 },
    { id: 'c-o', from: 'cache', to: 'out', appear: 3 },
  ],
  steps: [
    {
      title: 'At the start, only a map is loaded',
      text: [
        'Before her set, Mara adds a library: <code>samples(\'github:tidalcycles/dirt-samples\')</code>. Strudel fetches one small file from that repo, <code>strudel.json</code>.',
        'It is a <b>sample map</b>: a list of sound names and the URL of each audio file. No audio has been downloaded yet.',
      ],
      focus: ['editor', 'map', 'repo', 'e-m', 'm-r'],
      flows: [{ edge: 'e-m' }, { edge: 'm-r', label: 'strudel.json', reverse: true, tone: 'info', delay: 0.9 }],
      metrics: [{ label: 'Map loaded', value: 'yes', tone: 'good' }, { label: 'Audio files loaded', value: '0', tone: 'info' }],
      code: 'map',
    },
    {
      title: 'A new sound, in front of the audience',
      text: [
        'Ten minutes in, she types <code>s("breaks165")</code>, a drum break from that library, and presses Ctrl+Enter.',
        'Strudel finds the name in the map and only now asks the repo for the audio file. This is <b>lazy loading</b>: nothing is fetched until it is needed.',
      ],
      focus: ['editor', 'map', 'repo', 'e-m', 'm-r'],
      flows: [{ edge: 'e-m', label: 'breaks165?' }, { edge: 'm-r', label: 'GET file', tone: 'warn', delay: 0.9 }],
      labels: { 'e-m': 'look up', 'm-r': 'fetch' },
      states: { repo: 'pulse' },
      metrics: [{ label: 'Audio files loaded', value: '0', tone: 'info' }, { label: 'breaks165', value: 'downloading', tone: 'warn' }],
    },
    {
      title: 'The first hit is silent',
      text: [
        'The clock does not wait for downloads. Say the file needs 0.8 s to arrive on the venue\'s Wi-Fi. The first hit of the break was due right away, with nothing to play.',
        'That is the <b>first-hit trap</b>: the big entrance Mara planned is a hole in the music.',
      ],
      focus: ['editor', 'out', 'e-o', 'repo'],
      flows: [{ edge: 'e-o', label: 'breaks165', tone: 'bad' }],
      subs: { out: 'beat, no break' },
      states: { out: 'bad', repo: 'pulse' },
      metrics: [{ label: 'Download', value: '0.8 s', tone: 'warn' }, { label: 'First hit', value: 'silent', tone: 'bad' }],
    },
    {
      title: 'Once loaded, it stays loaded',
      text: [
        'The file arrives and Strudel keeps it in memory. From the next hit on, the break plays on time, every time.',
        'Each sound is <b>loaded once</b>. Only the very first use pays for the download.',
      ],
      focus: ['repo', 'cache', 'out', 'r-c', 'c-o'],
      flows: [{ edge: 'r-c', tone: 'info' }, { edge: 'c-o', label: 'breaks165', tone: 'good', delay: 0.9 }],
      subs: { out: 'beat + break' },
      states: { cache: 'good', out: 'good' },
      metrics: [{ label: 'Audio files loaded', value: '1', tone: 'good' }, { label: 'Next hits', value: 'on time', tone: 'good' }],
    },
    {
      title: 'The fix: play it quietly before you need it',
      text: [
        'So Mara does a <b>warm-up</b>. A minute before the entrance she adds the break with <code>.gain(0.05)</code>, almost silent. The download happens while nobody is listening for it.',
        'When the moment comes she raises the gain. The file is already in memory, and the first loud hit lands.',
      ],
      focus: ['editor', 'cache', 'out', 'e-o', 'c-o'],
      flows: [{ edge: 'e-o', label: 'breaks165', tone: 'good' }, { edge: 'c-o', tone: 'good', delay: 0.4 }],
      subs: { cache: 'breaks165, ready early', out: 'beat + break' },
      states: { cache: 'good', out: 'good', editor: 'good' },
      metrics: [{ label: 'Warm-up gain', value: '0.05' }, { label: 'First loud hit', value: 'on time', tone: 'good' }],
      takeaway: 'A new sample can miss its first hit. Trigger it once, quietly, before the moment that matters.',
      code: 'warm',
    },
  ],
  quiz: [
    {
      q: 'Mara\'s set uses a kick she has played all evening and a vocal sample she has never triggered. Which first hit is at risk of being silent?',
      options: [
        'The vocal: its audio file is downloaded only when it is first played',
        'The kick: files that are used often get unloaded',
        'Both: every hit downloads its file again',
        'Neither: all audio is downloaded when the page opens',
      ],
      answer: 0,
      why: 'At the start only the map of names and URLs is loaded. Each audio file is fetched on first use and then kept, so only never-played sounds are at risk.',
    },
    {
      q: 'What does samples(\'github:tidalcycles/dirt-samples\') download when Mara runs it?',
      options: [
        'One file, strudel.json, that maps sound names to audio URLs',
        'Every audio file in the repository',
        'Only the audio files her code mentions',
        'Nothing until the first sound is played',
      ],
      answer: 0,
      why: 'samples() loads a map. The audio behind each name stays on the server until a pattern plays that name for the first time.',
    },
  ],
  readMore: [
    { title: 'Samples', url: 'https://strudel.cc/learn/samples/' },
    { title: 'Workshop: First Sounds', url: 'https://strudel.cc/workshop/first-sounds/' },
  ],
});
