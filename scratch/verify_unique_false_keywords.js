const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT["PMG201c_ALL_TRUE_FALSE"];');
const qs = fn();

const falses = qs.filter(q => q.options[q.answer[0]].toLowerCase().startsWith('false'));
const trues = qs.filter(q => q.options[q.answer[0]].toLowerCase().startsWith('true'));

console.log(`TRUE: ${trues.length} | FALSE: ${falses.length}`);

// Candidate unique keywords/phrases (must match >=1 FALSE and 0 TRUE!)
const candidates = [
  'only refers',
  'just by the project manager',
  'himself/herself',
  'project managers only',
  'only the cost baseline',
  'always a bad thing',
  'always be the functional',
  'always be the projectized',
  'never assigned to the project full time',
  "doesn't always need to know",
  'definitely',
  'one-time process',
  'undefined start and finish',
  'reduce their value',
  'project sponsor is responsible',
  'influence means',
  'shortest path',
  'pad the estimate',
  'good achievements',
  'proper process and authority',
  'lack of creativity',
  'not include his management tasks',
  'cannot be included',
  'not readily quantifiable',
  'earned value integrates budget, quality',
  'earned value integrates schedule, budget and quality',
  'earned value integrates quality',
  'product quality focuses on the project management processes',
  'project quality focuses on the goods and services',
  'quality assurance within the context of a project involves taking actions to eliminate',
  'quality assurance is to work with a quality assurance manager',
  'quality control within the context of a project involves applying the planned',
  'forward pass is used through the activities to determine the critical path',
  'backward pass is used through the activities to determine the total duration',
  'fast tracking is the approach to add more resources',
  'fast tracking approach, but that is not often true if using crashing',
  'already completed',
  'using top-down estimating techniques when the detail is available',
  'using top-down estimating techniques when activity durations',
  'positive risk is a threat',
  'maximize the likelihood and impact of negative',
  'identification of risks is the stakeholder register',
  'identification of risks is risk register',
  'sender is responsible to provide feedback',
  'cost baseline is equal to the total of activity cost estimates.'
];

const coveredFalse = new Set();
console.log('\n=== VERIFIED 100% UNIQUE KEYWORDS (0 TRUE matches) ===');
candidates.forEach(kw => {
  const fHits = falses.filter(q => q.question.toLowerCase().includes(kw));
  const tHits = trues.filter(q => q.question.toLowerCase().includes(kw));
  if (tHits.length === 0 && fHits.length > 0) {
    fHits.forEach(q => coveredFalse.add(q.number));
    console.log(`✅ "${kw}" -> bắt được ${fHits.length} câu FALSE (0 câu TRUE)`);
  } else if (tHits.length > 0) {
    console.log(`⚠️ "${kw}" -> TRÙNG ${tHits.length} câu TRUE! (Bỏ qua)`);
  }
});

console.log(`\nTổng số câu FALSE được phủ: ${coveredFalse.size} / ${falses.length}`);
const uncovered = falses.filter(q => !coveredFalse.has(q.number));
if (uncovered.length > 0) {
  console.log('Các câu FALSE chưa phủ:');
  uncovered.forEach(q => console.log(' -', q.question));
}
