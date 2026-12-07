const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();
const qs = db['PMG201c_ALL_TRUE_FALSE'];
[23, 47, 84].forEach(n => {
  const q = qs[n - 1];
  console.log(`=== Câu ${n} ===`, q.sourceExam, 'Q' + q.sourceIndex, 'img:', q.imagePath);
  console.log('opts:', q.options, 'ans:', q.answer);
});
