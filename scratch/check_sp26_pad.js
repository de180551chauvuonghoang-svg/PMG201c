const fs = require('fs');
const fn = new Function(fs.readFileSync('js/fe_questions.js', 'utf8') + '; return FE_QUESTIONS_TEXT;');
const db = fn();
db['PMG201c_SP26_RE_6506'].forEach(q => {
  if ((q.question || '').toLowerCase().includes('estimates might not be correct')) {
    console.log('SP26_RE_6506 Q' + q.number, q);
  }
});
