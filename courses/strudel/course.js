/* Course: Strudel. Files in this folder:
 *   course.js          this file: settings for the engine
 *   ui.js              tab title, sidebar subtitle and course-home copy, per language
 *   roadmap.js         the 14 steps, their intros and reading lists (original; links to the Strudel docs at strudel.cc)
 *   gen_roadmap.py     builds roadmap.js
 *   lessons/stepNN.js  the lessons for step NN (English, the source; original)
 *   i18n/<lang>/       translations: roadmap.js and stepNN.js
 */
window.COURSE = {
  id: 'strudel',
  stepFiles: 14,                                  // lessons/step00.js .. step13.js
  translations: ['es', 'pt-BR', 'de', 'fr', 'it', 'nl', 'pl', 'tr', 'id', 'vi', 'el', 'uk', 'ru', 'ja'],                               // folders in i18n/; other languages fall back to English text
  color: '#ee8ff0',                               // the course's color: course home stripe, sidebar mark, its card on the hub
  codeLangs: ['js'],                              // Strudel code is JavaScript: the only tab of the code panel
  codeOpen: 'https://strudel.cc/#',               // code panel: a link that opens the lesson's code in the Strudel REPL
  stepIcons: ['terminal', 'clock', 'layers', 'merge', 'box', 'key', 'steps', 'wave', 'filter', 'trend', 'zap', 'dice', 'chip', 'speaker'],
};
