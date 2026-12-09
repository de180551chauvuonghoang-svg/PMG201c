const fs = require('fs');
const vm = require('vm');

const ctx = {};
vm.runInNewContext(
  fs.readFileSync('js/data.js', 'utf8') + '\n' + fs.readFileSync('js/fe_questions.js', 'utf8') + '\nthis.APP_DATA=APP_DATA;this.FE=FE_QUESTIONS_TEXT;',
  ctx
);

const norm = s => (s || '').toLowerCase().replace(/^true or false:\s*/i, '').replace(/[^a-z0-9]+/g, ' ').trim();

const flowIds = [
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_FALSE',
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_SU26_FE_7251',
  'PMG201c_FE_SU2023_646',
  'PMG201c_SU25_FE_4759',
  'PMG201c_SP2025_C2FE_3821',
  'PMG201c_FA2024_RE_3167'
];

const studiedSet = new Set();
flowIds.forEach(id => (ctx.FE[id] || []).forEach(q => studiedSet.add(norm(q.question))));

const custom = new Set([
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_TRUE_FALSE',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC',
  'PMG201c_FA26_RE_MOCK_1',
  'PMG201c_FA26_RE_MOCK_2'
]);

const realExams = ctx.APP_DATA.feExams.filter(e => !custom.has(e.id));
const allPool = new Set();
realExams.forEach(e => (ctx.FE[e.id] || []).forEach(q => allPool.add(norm(q.question))));
const coveredAll = [...allPool].filter(k => studiedSet.has(k)).length;

console.log(`Unique Qs covered by Special + False + Top 10: ${studiedSet.size}`);
console.log(`Total 2023-2026 real pool coverage: ${coveredAll}/${allPool.size} (${(coveredAll / allPool.size * 100).toFixed(1)}%)`);

const unseenExams = realExams.filter(e => !flowIds.includes(e.id));
console.log('\n=== HIT RATE ON UNSEEN REAL EXAMS ===');
let sum = 0, min = 100, max = 0;
unseenExams.forEach(e => {
  const qs = ctx.FE[e.id] || [];
  const hit = qs.filter(q => studiedSet.has(norm(q.question))).length;
  const pct = hit / qs.length * 100;
  sum += pct;
  if (pct < min) min = pct;
  if (pct > max) max = pct;
  console.log(`${e.id.padEnd(26)} | ${hit}/50 (${pct.toFixed(1)}%)`);
});
console.log(`Avg unseen: ${(sum / unseenExams.length).toFixed(1)}% | Min: ${min.toFixed(1)}% | Max: ${max.toFixed(1)}%`);

['PMG201c_FA26_RE_MOCK_1', 'PMG201c_FA26_RE_MOCK_2', 'PMG201c_ALL_CALC', 'PMG201c_ALL_TRUE_FALSE'].forEach(id => {
  const qs = ctx.FE[id] || [];
  const hit = qs.filter(q => studiedSet.has(norm(q.question))).length;
  console.log(`${id.padEnd(26)} | ${hit}/${qs.length} (${(hit / qs.length * 100).toFixed(1)}%)`);
});
