const fs = require('fs');
const vm = require('vm');

const ctx = {};
vm.runInNewContext(
  fs.readFileSync('js/data.js', 'utf8') + '\n' + fs.readFileSync('js/fe_questions.js', 'utf8') + '\nthis.APP_DATA=APP_DATA;this.FE_QUESTIONS_TEXT=FE_QUESTIONS_TEXT;',
  ctx
);

const custom = new Set([
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_TRUE_FALSE',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC',
  'PMG201c_FA26_RE_MOCK_1',
  'PMG201c_FA26_RE_MOCK_2'
]);

const exams = ctx.APP_DATA.feExams.filter(e => !custom.has(e.id));
for (const e of exams) {
  const qs = ctx.FE_QUESTIONS_TEXT[e.id] || [];
  const hits = [];
  for (const q of qs) {
    const t = q.question || '';
    if (/fence|manufacturing process|most likely of the estimated|team.*consists of|activity list that includes the duration|Earned Value Management Technique, you can compute/i.test(t)) {
      const ans = (q.options || {})[(q.answer || [])[0]] || '';
      hits.push(`Q${q.number}(${ans.slice(0, 20)})`);
    }
  }
  console.log(e.id.padEnd(26), '| count:', String(hits.length).padStart(2), '|', hits.join(', '));
}
