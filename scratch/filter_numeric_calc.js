const fs = require('fs');
const vm = require('vm');

const ctx = {};
vm.runInNewContext(
  fs.readFileSync('js/data.js', 'utf8') + '\n' + fs.readFileSync('js/fe_questions.js', 'utf8') + '\nthis.APP_DATA=APP_DATA;this.FE_QUESTIONS_TEXT=FE_QUESTIONS_TEXT;',
  ctx
);

const calc = ctx.FE_QUESTIONS_TEXT['PMG201c_ALL_CALC'] || [];
console.log('=== CURRENT ALL_CALC (42) ===');
calc.forEach(q => {
  const ansKey = (q.answer || [])[0];
  const ansTxt = (q.options || {})[ansKey] || '';
  const isNum = /[0-9]/.test(ansTxt);
  console.log(`Q${q.number} | num=${isNum} | ans=${ansTxt} | ${q.question.slice(0, 70)}`);
});

// Scan ALL real exams for any numeric-answer questions
const custom = new Set([
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_TRUE_FALSE',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC',
  'PMG201c_FA26_RE_MOCK_1',
  'PMG201c_FA26_RE_MOCK_2'
]);

const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const existingKeys = new Set(calc.filter(q => /[0-9]/.test((q.options || {})[(q.answer || [])[0]] || '')).map(q => norm(q.question)));

console.log('\n=== OTHER NUMERIC-ANSWER QUESTIONS IN REAL EXAMS ===');
const seen = new Set();
for (const e of ctx.APP_DATA.feExams) {
  if (custom.has(e.id)) continue;
  for (const q of (ctx.FE_QUESTIONS_TEXT[e.id] || [])) {
    const ansKey = (q.answer || [])[0];
    const ansTxt = (q.options || {})[ansKey] || '';
    // Check if ALL options look numeric (or contain digits like $150, 14, 28, etc.)
    const opts = Object.values(q.options || {});
    if (opts.length >= 3 && opts.every(o => /[0-9]/.test(o))) {
      const k = norm(q.question);
      if (!existingKeys.has(k) && !seen.has(k)) {
        seen.add(k);
        console.log(`${e.id} Q${q.number} | ans=${ansTxt} | ${q.question.slice(0, 80)} | opts=${JSON.stringify(q.options)}`);
      }
    }
  }
}
