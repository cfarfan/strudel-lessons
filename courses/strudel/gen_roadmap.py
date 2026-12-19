#!/usr/bin/env python3
"""Build courses/strudel/roadmap.js: the 14 steps of the Strudel course and their reading lists.

Usage: python3 -I courses/strudel/gen_roadmap.py > courses/strudel/roadmap.js

Step titles, phases and intros are original. Reading lists only link to the Strudel documentation at
https://strudel.cc (Strudel is free software under AGPL-3.0, https://codeberg.org/uzu/strudel); nothing from the
documentation is copied. The course follows the broad order of the Strudel workshop.
"""
import json

DOCS = 'https://strudel.cc'

def DOC(title, path):
    return {'title': title, 'url': f'{DOCS}/{path}/', 'video': False}

def LINK(title, url):
    return {'title': title, 'url': url, 'video': False}

STEPS = [
    ('Meet the REPL', 'First sounds', [
        'Strudel is a music instrument you play by typing. It runs in a browser tab at strudel.cc: write a line, press Ctrl+Enter, hear it loop; change the line, press again, and the music changes without stopping.',
        '• Ctrl+Enter plays or updates. Ctrl+. stops.',
        '• The running example: Mara builds one track, line by line, for a 20-minute live set.'],
     [DOC('Strudel docs: Welcome', 'workshop/getting-started'), DOC('Workshop: First Sounds', 'workshop/first-sounds'),
      DOC('Coding syntax', 'learn/code'), LINK('The Strudel REPL', 'https://strudel.cc/')]),
    ('Cycles: the clock', 'First sounds', [
        'Strudel does not count beats, it counts cycles. Everything inside the quotes is squeezed into one cycle, so more sounds means faster sounds, never a longer loop.',
        '• By default a cycle lasts 2 seconds: one 4/4 bar at 120 BPM.',
        '• `setcpm` sets the tempo in cycles per minute.'],
     [DOC('Workshop: First Sounds', 'workshop/first-sounds'), DOC('Understanding cycles', 'understand/cycles'),
      DOC('Mini-notation', 'learn/mini-notation')]),
    ('Brackets: time inside time', 'First sounds', [
        'Three kinds of brackets and two operators shape time inside a cycle: square brackets share one slot, `*` and `/` speed up and slow down, and angle brackets take turns, one item per cycle.'],
     [DOC('Mini-notation', 'learn/mini-notation'), DOC('Workshop: First Sounds', 'workshop/first-sounds'),
      DOC('Workshop: First Notes', 'workshop/first-notes')]),
    ('Layers and rhythms', 'First sounds', [
        'A beat is several rows playing at once. A comma stacks rows inside one string, `$:` starts a separate pattern you can mute on its own, and round brackets spread hits evenly with the Euclidean algorithm.',
        '• `bd(3,8)` means 3 hits spread over 8 steps.'],
     [DOC('Mini-notation', 'learn/mini-notation'), DOC('Workshop: First Notes', 'workshop/first-notes'),
      DOC('Time modifiers', 'learn/time-modifiers'),
      LINK('Toussaint (2005), The Euclidean Algorithm Generates Traditional Musical Rhythms', 'https://cgm.cs.mcgill.ca/~godfried/publications/banff.pdf')]),
    ('Samples', 'First sounds', [
        'A sample is a short audio file. A sound name points to a folder of them: pick one by number, swap the whole drum machine with `bank`, load your own from a URL, and cut a long recording into playable pieces.'],
     [DOC('Samples', 'learn/samples'), DOC('Workshop: First Sounds', 'workshop/first-sounds')]),
    ('Notes', 'Melody', [
        'Pitched sounds take a `note`: a letter with an octave, or a number where 60 is middle C and each step is one piano key. `@` makes a note longer and `!` repeats it.'],
     [DOC('Workshop: First Notes', 'workshop/first-notes'), DOC('Understanding pitch', 'understand/pitch'),
      DOC('Mini-notation', 'learn/mini-notation')]),
    ('Scales and chords', 'Melody', [
        'A scale is a set of notes that sound good together. Write melodies as positions in the scale and no number can be wrong; name a chord and let Strudel pick which notes to play.'],
     [DOC('Workshop: First Notes', 'workshop/first-notes'), DOC('Tonal functions', 'learn/tonal'),
      DOC('Understanding voicings', 'understand/voicings')]),
    ('Synths', 'Melody', [
        'A synth makes sound from a repeating wave instead of a recording. The shape of the wave sets how bright it is, and an envelope shapes how loud each note is from start to end.'],
     [DOC('Synths', 'learn/synths'), DOC('Workshop: First Effects', 'workshop/first-effects'),
      DOC('Audio effects', 'learn/effects')]),
    ('Effects', 'Shape the sound', [
        'Effects change a sound after it is made: a filter removes highs, delay repeats it, reverb puts it in a room. Their order is fixed by Strudel, not by the order you write them in.',
        '• Delay and reverb are shared by every pattern on the same orbit.'],
     [DOC('Workshop: First Effects', 'workshop/first-effects'), DOC('Audio effects', 'learn/effects')]),
    ('Signals', 'Shape the sound', [
        'A signal is a value that moves smoothly over time, like a hand slowly turning a knob. Use one anywhere a number goes: a sine on the volume, a ramp on the filter.'],
     [DOC('Continuous signals', 'learn/signals'), DOC('Workshop: First Effects', 'workshop/first-effects')]),
    ('Time tricks', 'Transform patterns', [
        'Pattern functions take a pattern and give back a changed one: faster, backwards, or with a shifted copy on top. One short line turns a plain loop into something that keeps moving.'],
     [DOC('Workshop: Pattern Effects', 'workshop/pattern-effects'), DOC('Time modifiers', 'learn/time-modifiers'),
      DOC('Accumulation modifiers', 'learn/accumulation')]),
    ('Chance and conditions', 'Transform patterns', [
        'A loop that never changes gets boring in a minute. Drop hits at random, change every fourth cycle, or keep the notes and impose a new rhythm on them.',
        '• Randomness in Strudel depends only on time, so the same cycle always sounds the same.'],
     [DOC('Random modifiers', 'learn/random-modifiers'), DOC('Conditional modifiers', 'learn/conditional-modifiers'),
      DOC('Mini-notation', 'learn/mini-notation')]),
    ('Under the hood', 'Play it live', [
        'A pattern is not a list of notes. It is a function: ask it about a stretch of time and it answers with the events inside. That one idea explains why you can change the code while the music plays.'],
     [DOC('Technical manual: Patterns', 'technical-manual/patterns'), DOC('Technical manual: REPL', 'technical-manual/repl'),
      DOC('Strudel vs Tidal', 'learn/strudel-vs-tidal')]),
    ('Playing live', 'Play it live', [
        'A live set is a few patterns you bring in, change and take out while people listen. See what plays, keep each change small, and always know how to get back to silence.'],
     [DOC('Visual feedback', 'learn/visual-feedback'), DOC('Workshop: Recap', 'workshop/recap'),
      DOC('MIDI, OSC and MQTT', 'learn/input-output'), LINK('The Strudel REPL', 'https://strudel.cc/')]),
]

steps = [{'id': f'step-{n}', 'number': n, 'title': t, 'phase': p, 'intro': i, 'links': l}
         for n, (t, p, i, l) in enumerate(STEPS)]
print('// Strudel: steps. Step titles, phases and intros are original. Reading lists link to the Strudel documentation')
print('// at https://strudel.cc (Strudel: AGPL-3.0, https://codeberg.org/uzu/strudel; linked only, nothing copied).')
print('// Generated by courses/strudel/gen_roadmap.py; lessons in lessons/ are original.')
print('window.ROADMAP = ' + json.dumps({'source': 'https://strudel.cc/workshop/getting-started/', 'steps': steps}, indent=1, ensure_ascii=False) + ';')
import sys; print(f'{len(steps)} steps, {sum(len(s["links"]) for s in steps)} links', file=sys.stderr)
