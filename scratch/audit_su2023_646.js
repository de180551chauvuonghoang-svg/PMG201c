const fs = require('fs');
const vm = require('vm');

const ctx = {};
vm.runInNewContext(
  fs.readFileSync('js/fe_questions.js', 'utf8') + '\nthis.FE=FE_QUESTIONS_TEXT;',
  ctx
);

const norm = s => (s || '').toLowerCase().replace(/^true or false:\s*/i, '').replace(/[^a-z0-9]+/g, ' ').trim();
const normOpt = s => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Build consensus answer text map across all other exams
const bankMap = new Map();
for (const [examId, qs] of Object.entries(ctx.FE)) {
  if (examId === 'PMG201c_FE_SU2023_646' || /MOCK|SPECIAL|ALL_/.test(examId)) continue;
  for (const q of qs) {
    const k = norm(q.question);
    const ansLetters = Array.isArray(q.answer) ? q.answer : [q.answer];
    const ansTexts = ansLetters.map(l => normOpt((q.options || {})[l])).filter(Boolean);
    if (!bankMap.has(k)) bankMap.set(k, []);
    bankMap.get(k).push({ examId, num: q.number, ansTexts, ansLetters });
  }
}

const target = ctx.FE['PMG201c_FE_SU2023_646'];
console.log('Auditing PMG201c_FE_SU2023_646 (50 Qs)...\n');

target.forEach(q => {
  const k = norm(q.question);
  const myLetters = Array.isArray(q.answer) ? q.answer : [q.answer];
  const myAnsTexts = myLetters.map(l => normOpt((q.options || {})[l])).filter(Boolean);
  const matches = bankMap.get(k) || [];
  const otherTexts = {};
  matches.forEach(m => {
    const key = m.ansTexts.join(' | ');
    if (!otherTexts[key]) otherTexts[key] = [];
    otherTexts[key].push(`${m.examId}#${m.num}`);
  });
  const myKey = myAnsTexts.join(' | ');
  const keys = Object.keys(otherTexts);
  const conflict = keys.length > 0 && !keys.includes(myKey);
  const split = keys.length > 1;
  if (conflict || split || keys.length === 0) {
    console.log(`Q${q.number} | ${conflict ? '❌ CONFLICT' : split ? '⚠️ SPLIT' : 'ℹ️ UNIQUE'} | MyAns=${myLetters.join(',')} (${myAnsTexts.join('; ')})`);
    console.log('   Question:', q.question);
    console.log('   Options:', JSON.stringify(q.options));
    if (keys.length > 0) {
      for (const [t, refs] of Object.entries(otherTexts)) {
        console.log(`   Other(${refs.length}): "${t}" [${refs.slice(0, 4).join(', ')}]`);
      }
    }
    console.log('');
  }
});
