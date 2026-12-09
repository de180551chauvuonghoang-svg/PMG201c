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

const base2026 = new Set();
[
  'PMG201c_FA26_FE_228696',
  'PMG201c_SP26_FE_6358',
  'PMG201c_SP26_RE_6506',
  'PMG201c_SU26_FEHCM_7269',
  'PMG201c_SU26_RE_7305',
  'PMG201c_SU26_FE_7251',
  'PMG201c_SPECIAL_TRICK_EXAM',
  'PMG201c_ALL_FALSE',
  'PMG201c_ALL_CALC'
].forEach(id => (ctx.FE[id] || []).forEach(q => base2026.add(norm(q.question))));

const top10Set = new Set(base2026);
[
  'PMG201c_FE_SU2023_646',
  'PMG201c_SU25_FE_4759',
  'PMG201c_SP2025_C2FE_3821',
  'PMG201c_FA2024_RE_3167'
].forEach(id => (ctx.FE[id] || []).forEach(q => top10Set.add(norm(q.question))));

const realExams = ctx.APP_DATA.feExams.filter(e => !custom.has(e.id));

console.log('=== RANKING AFTER 2026 + SPECIAL + FALSE + CALC ===');
const rows1 = realExams
  .map(e => {
    const qs = ctx.FE[e.id] || [];
    const newQ = new Set(qs.map(q => norm(q.question)).filter(k => !base2026.has(k))).size;
    return { id: e.id, title: e.title, newQ };
  })
  .filter(r => r.newQ > 0)
  .sort((a, b) => b.newQ - a.newQ);

rows1.forEach((r, i) => console.log(`${String(i + 1).padStart(2)}. ${r.id.padEnd(26)} | +${r.newQ} new Qs`));

console.log('\n=== RANKING AFTER FULL TOP 10 + SPECIAL + FALSE + CALC ===');
const rows2 = realExams
  .map(e => {
    const qs = ctx.FE[e.id] || [];
    const newQ = new Set(qs.map(q => norm(q.question)).filter(k => !top10Set.has(k))).size;
    return { id: e.id, title: e.title, newQ };
  })
  .filter(r => r.newQ > 0)
  .sort((a, b) => b.newQ - a.newQ);

rows2.forEach((r, i) => console.log(`${String(i + 1).padStart(2)}. ${r.id.padEnd(26)} | +${r.newQ} new Qs`));
