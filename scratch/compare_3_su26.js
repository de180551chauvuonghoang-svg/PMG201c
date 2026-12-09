const fs = require('fs');
const fn = new Function(fs.readFileSync('js/fe_questions.js', 'utf8') + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const keys = ['PMG201c_SU26_FE_7251', 'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305'];
const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const optSig = q => Object.values(q.options || {}).map(v => norm(v)).filter(Boolean).sort().join(' || ');

const sets = keys.map(k => new Set(db[k].map(q => norm(q.question))));

function countOverlap(a, b) {
  let c = 0;
  a.forEach(x => { if (b.has(x)) c++; });
  return c;
}

console.log('1. TRÙNG NGUYÊN VĂN GIỮA 3 ĐỀ SU26:');
console.log('  - SU26_FE vs SU26_FEHCM:', countOverlap(sets[0], sets[1]), '/ 50 câu (' + countOverlap(sets[0], sets[1])*2 + '%)');
console.log('  - SU26_FE vs SU26_RE:', countOverlap(sets[0], sets[2]), '/ 50 câu (' + countOverlap(sets[0], sets[2])*2 + '%)');
console.log('  - SU26_FEHCM vs SU26_RE:', countOverlap(sets[1], sets[2]), '/ 50 câu (' + countOverlap(sets[1], sets[2])*2 + '%)');

let all3 = 0;
sets[0].forEach(x => { if (sets[1].has(x) && sets[2].has(x)) all3++; });
console.log('  - Trùng cả 3 đề:', all3, '/ 50 câu');

// Check same-options (different question / different answer) between the 3 SU26 exams
const allQs = keys.flatMap(k => db[k].map(q => ({ exam: k.replace('PMG201c_', ''), q })));
const byOpt = new Map();
allQs.forEach(item => {
  const opts = Object.values(item.q.options || {});
  if (opts.length < 3) return;
  const sig = optSig(item.q);
  if (!byOpt.has(sig)) byOpt.set(sig, []);
  byOpt.get(sig).push(item);
});

console.log('\n2. CÁC CÂU CÙNG BỘ ĐÁP ÁN NHƯNG ĐỔI CÁCH HỎI (RA ĐÁP ÁN KHÁC) TRONG 3 ĐỀ SU26:');
let twinClusters = 0;
for (const [sig, items] of byOpt.entries()) {
  const qs = new Set(items.map(x => norm(x.q.question)));
  const ans = new Set(items.map(x => norm((x.q.answer || []).map(a => x.q.options[a]).join('|'))));
  if (qs.size >= 2 && ans.size >= 2) {
    twinClusters++;
    console.log(`  Cụm ${twinClusters}:`);
    items.forEach(x => {
      console.log(`    - ${x.exam} Q${x.q.number}: "${x.q.question.slice(0, 95)}..." -> ${x.q.answer.map(a => x.q.options[a]).join('|')}`);
    });
  }
}
