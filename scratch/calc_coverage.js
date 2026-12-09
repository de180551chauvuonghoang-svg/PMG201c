const fs = require('fs');
const vm = require('vm');

const ctx = {};
const dataJs = fs.readFileSync('js/data.js', 'utf8');
const feJs = fs.readFileSync('js/fe_questions.js', 'utf8');
vm.runInNewContext(dataJs + '\n' + feJs + '\nthis.APP_DATA = APP_DATA; this.FE_QUESTIONS_TEXT = FE_QUESTIONS_TEXT;', ctx);

const norm = (s) => (s || '')
  .toLowerCase()
  .replace(/^true or false:\s*/i, '')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const getQs = (id) => {
  const qs = ctx.FE_QUESTIONS_TEXT[id] || [];
  return qs.map(q => ({
    num: q.number,
    raw: q.question || '',
    key: norm(q.question),
    ans: q.answer || ''
  }));
};

const studiedIds = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_SU26_FE_7251',
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_FALSE'
];

const studiedSet = new Set();
const studied5Set = new Set();
studiedIds.forEach((id, idx) => {
  const qs = getQs(id);
  qs.forEach(q => {
    if (q.key) {
      studiedSet.add(q.key);
      if (idx < 5) studied5Set.add(q.key);
    }
  });
});

console.log('Unique questions in 5 main exams:', studied5Set.size);
console.log('Unique questions in 5 exams + Special + False:', studiedSet.size);

const customIds = new Set([
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_TRUE_FALSE',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC',
  'PMG201c_FA26_RE_MOCK_1',
  'PMG201c_FA26_RE_MOCK_2'
]);

const realExams = ctx.APP_DATA.feExams.filter(e => !customIds.has(e.id));
const exams2026 = realExams.filter(e => /_(SP26|SU26|FA26)_/.test(e.id));
const exams2025 = realExams.filter(e => /_(SP2025|SU25|FA25)_/.test(e.id));

const allRealSet = new Set();
realExams.forEach(e => getQs(e.id).forEach(q => q.key && allRealSet.add(q.key)));

const all2026Set = new Set();
exams2026.forEach(e => getQs(e.id).forEach(q => q.key && all2026Set.add(q.key)));

const coveredReal = [...allRealSet].filter(k => studiedSet.has(k)).length;
const covered2026 = [...all2026Set].filter(k => studiedSet.has(k)).length;

console.log(`Total unique Qs in ALL 2026 real exams (${exams2026.length} exams): ${all2026Set.size}`);
console.log(`Covered of 2026 pool: ${covered2026}/${all2026Set.size} (${(covered2026 / all2026Set.size * 100).toFixed(1)}%)`);
console.log(`Total unique Qs in ALL real exams 2023-2026 (${realExams.length} exams): ${allRealSet.size}`);
console.log(`Covered of entire 2023-2026 pool: ${coveredReal}/${allRealSet.size} (${(coveredReal / allRealSet.size * 100).toFixed(1)}%)`);

const testTargets = [
  'PMG201c_SU26_FE_7251',
  'PMG201c_FA26_RE_MOCK_1',
  'PMG201c_FA26_RE_MOCK_2',
  'PMG201c_ALL_CALC',
  'PMG201c_ALL_TRUE_FALSE'
];

console.log('\n=== COVERAGE ON UNSEEN / SPECIAL SETS ===');
testTargets.forEach(id => {
  const qs = getQs(id);
  const hit = qs.filter(q => studiedSet.has(q.key)).length;
  console.log(`${id}: ${hit}/${qs.length} (${(hit / qs.length * 100).toFixed(1)}%)`);
});

console.log('\n=== COVERAGE ON 2025 EXAMS ===');
exams2025.forEach(e => {
  const qs = getQs(e.id);
  const hit = qs.filter(q => studiedSet.has(q.key)).length;
  console.log(`${e.id}: ${hit}/${qs.length} (${(hit / qs.length * 100).toFixed(1)}%)`);
});
