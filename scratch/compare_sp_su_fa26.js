const fs = require('fs');
const fn = new Function(fs.readFileSync('js/fe_questions.js', 'utf8') + '; return FE_QUESTIONS_TEXT;');
const db = fn();

const keys = [
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_FA26_FE_228696'
];
const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const sets = keys.map(k => new Set(db[k].map(q => norm(q.question))));

console.log('=== 1. TRÙNG NGUYÊN VĂN CỦA SP26 VỚI CÁC ĐỀ 2026 ===');
const pairs = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5]
];
pairs.forEach(([i, j]) => {
  let c = 0;
  sets[i].forEach(x => { if (sets[j].has(x)) c++; });
  console.log(`  ${keys[i].replace('PMG201c_','')} vs ${keys[j].replace('PMG201c_','')}: ${c}/50 (${c*2}%)`);
});

console.log('\n=== 2. CHECK CẤU TRÚC VỊ TRÍ CÂU (Q1, Q15, Q25, Q35, Q45, Q49, Q50) ===');
[0, 14, 24, 34, 44, 48, 49].forEach(idx => {
  console.log(`\n[Câu ${idx + 1}]`);
  keys.forEach(k => {
    console.log(`  ${k.replace('PMG201c_','')}: ${db[k][idx].question.slice(0, 85)}`);
  });
});
