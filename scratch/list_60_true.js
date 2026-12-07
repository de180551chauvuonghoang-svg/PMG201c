const fs = require('fs');
const fn = new Function(fs.readFileSync('js/fe_questions.js', 'utf8') + '; return FE_QUESTIONS_TEXT;');
const qs = fn()['PMG201c_ALL_TRUE_FALSE'];
qs.filter(q => q.options[q.answer[0]].toLowerCase().startsWith('true'))
  .forEach(q => console.log(`${q.number}. ${q.question}`));
