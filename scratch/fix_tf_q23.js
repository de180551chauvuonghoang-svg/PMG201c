const fs = require('fs');
let code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const q23 = db['PMG201c_ALL_TRUE_FALSE'][22];
if (q23 && q23.question.includes('Performing quality assurance') && q23.question.includes('eliminate causes')) {
  q23.answer = ['A'];
  q23.explanation = q23.explanation
    .replace('Đáp án: TRUE', 'Đáp án: FALSE')
    .replace('Kiến thức chuẩn PMBOK: Câu phát biểu đúng bản chất quản lý dự án ➔ TRUE.', '❌ Bẫy đảo QA/QC: "eliminate causes of unsatisfactory" là việc của Quality Control (QC), không phải QA ➔ FALSE.');
}

const headerEnd = code.indexOf('const FE_QUESTIONS_TEXT =');
const footerStart = code.indexOf('\nfunction getFEQuestionText');
const newContent = code.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(db, null, 2) +
  ';\n' +
  code.slice(footerStart);
fs.writeFileSync('js/fe_questions.js', newContent, 'utf8');
console.log('Fixed Q23 in PMG201c_ALL_TRUE_FALSE ->', q23.answer);
