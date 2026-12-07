const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
const fn = new Function(code + '; return FE_QUESTIONS_TEXT["PMG201c_ALL_TRUE_FALSE"];');
const qs = fn();

const groups = {
  '1. Product vs Project Quality': q => q.includes('product quality focuses') || q.includes('project quality focuses'),
  '2. Quality Assurance (QA) vs Quality Control (QC)': q => q.includes('quality assurance') || q.includes('quality control'),
  '3. Process Improvement Plan': q => q.includes('process improvement plan'),
  '4. PM vs Sponsor (Expectations)': q => q.includes('stakeholder expectations'),
  '5. Authority vs Influence': q => q.includes('right to apply resources'),
  '6. Forward Pass vs Backward Pass': q => q.includes('forward pass') || q.includes('backward pass'),
  '7. Fast Tracking vs Crashing': q => q.includes('fast tracking') || q.includes('crashing'),
  '8. Earned Value (EVM)': q => q.includes('earned value integrates'),
  '9. Cost Baseline & Project Budget': q => q.includes('cost baseline') || q.includes('project budget'),
  '10. Top-down vs Bottom-up': q => q.includes('top-down') || q.includes('bottom-up'),
  '11. Pad Estimate': q => q.includes('might not be correct'),
  '12. Risk (Positive/Negative & Output)': q => q.includes('positive risk') || q.includes('identification of risks'),
  '13. Sender vs Receiver & Performance Reporting': q => q.includes('sender is responsible') || q.includes('performance reporting')
};

for (const [name, pred] of Object.entries(groups)) {
  console.log('=== ' + name + ' ===');
  qs.forEach(item => {
    if (pred(item.question.toLowerCase())) {
      const ans = item.options[item.answer[0]].toUpperCase();
      console.log(`  Câu ${item.number} [${ans}]: ${item.question}`);
    }
  });
}
