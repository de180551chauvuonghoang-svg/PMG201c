const fs = require('fs');
const vm = require('vm');

const ctx = {};
vm.runInNewContext(
  fs.readFileSync('js/data.js', 'utf8') + '\n' + fs.readFileSync('js/fe_questions.js', 'utf8') + '\nthis.APP_DATA=APP_DATA;this.FE=FE_QUESTIONS_TEXT;',
  ctx
);

const norm = s => (s || '').toLowerCase().replace(/^true or false:\s*/i, '').replace(/[^a-z0-9]+/g, ' ').trim();

const custom = new Set([
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_TRUE_FALSE',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC',
  'PMG201c_FA26_RE_MOCK_1',
  'PMG201c_FA26_RE_MOCK_2'
]);

const realExams = ctx.APP_DATA.feExams.filter(e => !custom.has(e.id));
const totalPool = new Set();
const examSets = {};
const getExamQs = id => ctx.FE[id] || (id === 'PMG201c_FA26_FE_228696' ? ctx.FE['default_pmg201c'] : []);
realExams.forEach(e => {
  const s = new Set(getExamQs(e.id).map(q => norm(q.question)).filter(Boolean));
  examSets[e.id] = s;
  s.forEach(k => totalPool.add(k));
});

const fa26Set = examSets['PMG201c_FA26_FE_228696'];

// Mandatory 2026 core order first, then greedy best gain (with slight tie-break preference for newer 2025/2024 exams)
const mandatory2026 = [
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_SU26_FE_7251'
];

const covered = new Set();
const picked = [];

const yearWeight = id => (/26_/.test(id) ? 3 : /(2025|25_)/.test(id) ? 2 : /(2024|24_)/.test(id) ? 1 : 0);

function addPick(id) {
  const s = examSets[id];
  const newCount = [...s].filter(k => !covered.has(k)).length;
  const faOverlap = [...s].filter(k => fa26Set.has(k)).length;
  s.forEach(k => covered.add(k));
  picked.push({
    step: picked.length + 1,
    id,
    newCount,
    faPct: Math.round((faOverlap / 50) * 100),
    cumCount: covered.size,
    cumPct: ((covered.size / totalPool.size) * 100).toFixed(1)
  });
}

mandatory2026.forEach(addPick);

while (picked.length < 15) {
  const remaining = realExams.filter(e => !picked.some(p => p.id === e.id));
  remaining.sort((a, b) => {
    const newA = [...examSets[a.id]].filter(k => !covered.has(k)).length;
    const newB = [...examSets[b.id]].filter(k => !covered.has(k)).length;
    if (newB !== newA) return newB - newA;
    return yearWeight(b.id) - yearWeight(a.id);
  });
  addPick(remaining[0].id);
}

console.log(`Total unique Qs in entire 23-exam bank: ${totalPool.size}`);
picked.forEach(p => {
  console.log(`${String(p.step).padStart(2)}. ${p.id.padEnd(26)} | +${String(p.newCount).padStart(2)} new | FA26 overlap: ${String(p.faPct).padStart(3)}% | Cum: ${p.cumCount}/${totalPool.size} (${p.cumPct}%)`);
});
