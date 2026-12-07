const fs = require('fs');
let feCode = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(feCode + '; return FE_QUESTIONS_TEXT;');
const db = fn();

// 1. SP26_RE_6506 Q39 -> "A positive risk is a threat; a negative risk is an opportunity." (False -> A)
const sp26q39 = db['PMG201c_SP26_RE_6506'][38];
sp26q39.question = 'True or False: A positive risk is a threat; a negative risk is an opportunity.';
sp26q39.options = { A: 'False', B: 'True' };
sp26q39.answer = ['A'];
sp26q39.explanation = 'Reversed definition: a positive risk is an opportunity, and a negative risk is a threat. (False - A)';

// 2. FA25_FE_5632 Q30 & FA25_FE_7526 Q29 -> "Which one of these is correct view of conflict?" (D)
const conflictOpts = {
  A: 'Caused by troublemakers',
  B: 'Always bad',
  C: 'Should be avoided',
  D: 'Can (and should) be managed'
};
const fa25_1 = db['PMG201c_FA25_FE_5632'][29];
fa25_1.question = 'Which one of these is correct view of conflict?';
fa25_1.options = conflictOpts;
fa25_1.answer = ['D'];
fa25_1.explanation = 'Modern PM view recognizes conflict as natural and inevitable, and it can (and should) be managed.';

const fa25_2 = db['PMG201c_FA25_FE_7526'][28];
fa25_2.question = 'Which one of these is correct view of conflict?';
fa25_2.options = conflictOpts;
fa25_2.answer = ['D'];
fa25_2.explanation = 'Modern PM view recognizes conflict as natural and inevitable, and it can (and should) be managed.';

// 3. FE_SU2023_646 Q31 -> options A: True, B: False; answer: ["B"] (False)
const su23q31 = db['PMG201c_FE_SU2023_646'][30];
su23q31.options = { A: 'True', B: 'False' };
su23q31.answer = ['B'];
su23q31.explanation = 'To identify stakeholders, ask who WILL be impacted (not who will NOT be impacted). (False - B)';

const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = feCode.indexOf('\nfunction getFEQuestionText');
const newContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  feCode.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newContent, 'utf8');
console.log('Fixed SP26_RE Q39, FA25_FE_5632 Q30, FA25_FE_7526 Q29, FE_SU2023_646 Q31.');
