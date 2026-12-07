const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const q18 = db['PMG201c_SP26_RE_6506'][17];
q18.question = 'True or False: When you are concerned that your estimates might not be correct, especially if you think they are too low, you should pad the estimate and add extra.';
q18.options = { A: 'True', B: 'False' };
q18.answer = ['B'];
q18.explanation = 'Estimates should not be arbitrarily padded ("pad the estimate"); instead, uncertainty should be handled through documented contingency reserves based on risk analysis. (False - B)';

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newContent, 'utf8');
console.log('Fixed SP26_RE_6506 Q18 -> answer:', q18.answer);
