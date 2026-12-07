const fs = require('fs');
const code = fs.readFileSync('js/fe_questions.js', 'utf8');
eval(code.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));

const EXAMS = [
  'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862',
  'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

const MAP = [
  { n: 1, ans: ['C'], keys: ['three types of matrix organizations'] },
  { n: 2, ans: ['B'], keys: ['forward pass is used through the activities to determine the critical path'] },
  { n: 4, ans: ['C'], keys: ['best describes a project management plan'] },
  { n: 5, ans: ['B'], keys: ['three components of the triple constraints'] },
  { n: 6, ans: ['C'], keys: ['working in a matrix organization to complete her project'] },
  { n: 7, ans: ['C'], keys: ['schedule performance index (spi) is greater than 1'] },
  { n: 9, ans: ['A'], keys: ['fast tracking is the approach to re-plan the work', 'overlapping'] },
  { n: 10, ans: ['B'], keys: ['during quality control is to implement the quality management plan'] },
  { n: 11, ans: ['A', 'B'], keys: ['cost can be either direct or indirect'] },
  { n: 12, ans: ['D'], keys: ['running two weeks behind schedule'] },
  { n: 14, ans: ['C'], keys: ['correct view of conflict'] },
  { n: 15, ans: ['B'], keys: ['product quality focuses on the goods and services'] },
  { n: 16, ans: ['C'], keys: ['two team members disagree on how to solve a project issue'] },
  { n: 17, ans: ['A'], keys: ['process improvement plan is a component', 'reduce their value'] },
  { n: 18, ans: ['C'], keys: ['not the major source of conflict'] },
  { n: 19, ans: ['F'], keys: ['not the approaches to conflict'] },
  { n: 20, ans: ['D'], keys: ['raci', 'those responsible persons are'] },
  { n: 21, ans: ['A'], keys: ['compute the schedule performance index (spi) by applying'] },
  { n: 22, ans: ['B'], keys: ['beginning to staff your project'] },
  { n: 23, ans: ['D'], keys: ['scope creep results in all of the followings'] },
  { n: 25, ans: ['B'], keys: ['authority means you have the right to apply resources'] },
  { n: 26, ans: ['A'], keys: ['effective project communication management creates a bridge'] },
  { n: 27, ans: ['B'], keys: ['part of the project management process is the project scope statement created'] },
  { n: 28, ans: ['C'], keys: ['definition of a stakeholder includes'] },
  { n: 29, ans: ['A'], keys: ['develop online modules', '100% completed before', 'review online modules'] },
  { n: 31, ans: ['B'], keys: ['five engagement levels of stakeholders'] },
  { n: 32, ans: ['C'], keys: ['broken down into small pieces', 'how far to decompose'] },
  { n: 33, ans: ['D'], keys: ['stakeholder register should not contain'] },
  { n: 35, ans: ['B'], keys: ['calculate late finish (lf) and late start (ls) perform a'] },
  { n: 36, ans: ['B'], keys: ['once you plan for managing risks, you are not finished'] },
  { n: 38, ans: ['D'], keys: ['network diagram can be used to'] },
  { n: 39, ans: ['D'], keys: ['lateral communication is communication'] },
  { n: 40, ans: ['D'], keys: ['regarding management and contingency reserves'] },
  { n: 41, ans: ['B'], keys: ['positive risk is an opportunity; a negative risk is a threat'] },
  { n: 42, ans: ['B'], keys: ['negative risk has a high likelihood of occurring'] },
  { n: 44, ans: ['E'], keys: ['action should not include in the scope management plan'] },
  { n: 45, ans: ['B'], keys: ['performing quality assurance within the context of a project involves applying'] },
  { n: 46, ans: ['B'], keys: ['wbs is used to derive all but one'] },
  { n: 47, ans: ['B'], keys: ['not against it, but did not seem to be particularly interested'] },
  { n: 48, ans: ['A'], keys: ['discipline of quality management complements', 'both recognize the importance of'] },
  { n: 49, ans: ['A'], keys: ['build a new fence', 'calculate project current pv'] },
  { n: 50, ans: ['B'], keys: ['term resources only refers to people'] },
];

MAP.forEach(m => {
  let best = null;
  for (const ek of EXAMS) {
    const qs = global.FE_QUESTIONS_TEXT[ek] || [];
    for (const q of qs) {
      const ql = (q.question || '').toLowerCase().replace(/\s+/g, ' ');
      if (m.keys.every(k => ql.includes(k))) {
        if (!best) best = q;
        if (JSON.stringify(q.answer) === JSON.stringify(m.ans)) {
          best = q;
          break;
        }
      }
    }
    if (best && JSON.stringify(best.answer) === JSON.stringify(m.ans)) break;
  }
  if (!best) console.log('MISSING:', m.n);
  else if (JSON.stringify(best.answer) !== JSON.stringify(m.ans)) {
    console.log(`Q${m.n} DIFF ANS: FA26=${m.ans} vs Bank=${best.answer} | opts=${JSON.stringify(best.options)}`);
  }
});
