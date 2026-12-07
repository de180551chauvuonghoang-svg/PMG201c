const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const EXAMS = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862',
  'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const allUnique = new Set();
EXAMS.forEach(k => (db[k] || []).forEach(q => allUnique.add(norm(q.question))));

const top5 = ['PMG201c_FA26_FE_228696', 'PMG201c_SP26_FE_6358', 'PMG201c_FA24_RE_3167', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FEHCM_7269'];
const covered = new Set();
top5.forEach(k => (db[k] || []).forEach(q => covered.add(norm(q.question))));

console.log(`Total unique questions in 22 exams: ${allUnique.size}`);
console.log(`Covered by Top 5: ${covered.size}/${allUnique.size} (${Math.round(covered.size/allUnique.size*100)}%)`);

// Greedy next exams
const remaining = EXAMS.filter(k => !top5.includes(k));
const tempCovered = new Set(covered);
console.log('\nNext best exams to maximize bank coverage:');
for (let step = 0; step < 6; step++) {
  let bestExam = null, bestNew = -1;
  remaining.forEach(k => {
    let newCnt = 0;
    (db[k] || []).forEach(q => {
      if (!tempCovered.has(norm(q.question))) newCnt++;
    });
    if (newCnt > bestNew) {
      bestNew = newCnt;
      bestExam = k;
    }
  });
  if (!bestExam) break;
  (db[bestExam] || []).forEach(q => tempCovered.add(norm(q.question)));
  remaining.splice(remaining.indexOf(bestExam), 1);
  console.log(`  +${step+1}. ${bestExam}: +${bestNew} câu mới -> Tổng phủ ${tempCovered.size}/${allUnique.size} (${Math.round(tempCovered.size/allUnique.size*100)}%)`);
}
