const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const q14 = db['PMG201c_SP26_RE_6506'][13];
q14.question = 'If "develop online modules" needs to begin before "review online modules" can begin, that is called a:';
q14.options = {
  A: 'Finish to start relationship.',
  B: 'Start to finish relationship.',
  C: 'Finish to finish relationship.',
  D: 'Start to start relationship.'
};
q14.answer = ['D'];
q14.explanation = 'Start-to-Start (SS): "develop online modules" must BEGIN before "review online modules" can BEGIN. (D)';

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newContent, 'utf8');
console.log('Fixed SP26_RE_6506 Q14 -> answer:', q14.answer);
