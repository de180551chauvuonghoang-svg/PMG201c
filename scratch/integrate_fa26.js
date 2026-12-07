const fs = require('fs');
const fePath = 'js/fe_questions.js';
let feCode = fs.readFileSync(fePath, 'utf8');
eval(feCode.replace('const FE_QUESTIONS_TEXT =', 'global.FE_QUESTIONS_TEXT ='));

if (global.FE_QUESTIONS_TEXT['PMG201c_FA26_FE_228696']) {
  console.log('PMG201c_FA26_FE_228696 already exists in fe_questions.js. Updating it...');
}

const EXAMS = [
  'PMG201c_SP26_FE_6358', 'PMG201c_SP26_RE_6506', 'PMG201c_SU26_FE_7251',
  'PMG201c_SU26_FEHCM_7269', 'PMG201c_SU26_RE_7305', 'PMG201c_FA25_FE_5632',
  'PMG201c_FA25_RE_5711', 'PMG201c_SU25_FE_4759', 'PMG201c_SU25_RE_4834',
  'PMG201c_SP2025_FE_3814', 'PMG201c_SP2025_C2FE_3821', 'PMG201c_SP2025_RE_3866',
  'PMG201c_FA2024_FE_3127', 'PMG201c_FA2024_RE_3167', 'PMG201c_SU2024_1_2527',
  'PMG201c_SU2024_2_2575', 'PMG201c_FESP24_1814', 'PMG201c_RESP24_1862',
  'PMG201c_FE_FA2023_1189', 'PMG201_TE2_SU2023_676', 'PMG201c_FE_SU2023_646'
];

const MATCHED = [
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

const NEW_QS = {
  3: {
    number: 3, type: 'single', instruction: '(Choose 1 answer)',
    question: 'True or False: A Project is defined as being unique and temporary, has an expected output and limited resources.',
    options: { A: 'True', B: 'False' },
    answer: ['A'],
    explanation: 'A project is temporary, unique, has an expected output/objective, and operates with limited resources.'
  },
  8: {
    number: 8, type: 'single', instruction: '(Choose 1 answer)',
    question: 'The project sponsor has just signed the project charter. What is the next thing to do?',
    options: {
      A: 'Begin to complete work package',
      B: 'Validate scope',
      C: 'Start integrated change control',
      D: 'Start to create management plans'
    },
    answer: ['D'],
    explanation: 'After the Project Charter is signed (Initiating), the project moves into Planning to create management plans.'
  },
  13: {
    number: 13, type: 'single', instruction: '(Choose 1 answer)',
    question: 'Given Cm is the most likely of the estimated cost, Co is the optimistic value and Cp is the pessimistic one. The PERT (Program Evaluation and Review Technique) analysis calculates the expected cost (Ce) using which of the weighted average of these three estimates?',
    options: {
      A: 'Ce = (Co + 4*Cm + Cp)/6',
      B: 'Ce = (Cm + 4*Cp + Co)/6',
      C: 'Ce = (Cp + 4*Co + Cm)/6',
      D: 'Ce = (Co + Cm + Cp)/3'
    },
    answer: ['A'],
    explanation: 'Standard PERT Beta distribution expected value formula: (Optimistic + 4*Most Likely + Pessimistic) / 6.'
  },
  24: {
    number: 24, type: 'single', instruction: '(Choose 1 answer)',
    question: 'Your project had a team of which consists of yourself, a tester, five developers and a communicator. As the project is behind schedule so one more developer has been assigned to your team. How many communication channels increased on your team?',
    options: { A: '8', B: '9', C: '28', D: '36' },
    answer: ['A'],
    explanation: 'Initial team N=8 (28 channels). New team N=9 (36 channels). Increase = 36 - 28 = 8 channels.'
  },
  30: {
    number: 30, type: 'single', instruction: '(Choose 1 answer)',
    question: 'If a stakeholder has high interest and high power then as the project manager you:',
    options: {
      A: 'Can try to move them to be low interest and low power so that they do not take up too much of your time.',
      B: 'Can try to move them to be high interest and low power so they do not get in your way.',
      C: 'Focus your time and attention on them, they are very impactful to your project and you want to keep them engaged and positive.',
      D: 'Can ignore them, they are as you need them to be.'
    },
    answer: ['C'],
    explanation: 'High Power / High Interest stakeholders must be Managed Closely (keep engaged and positive).'
  },
  34: {
    number: 34, type: 'single', instruction: '(Choose 1 answer)',
    question: 'During status review meetings to evaluate project performance and progress, which report is NOT preferred to use?',
    options: {
      A: 'Status report',
      B: 'Progress report',
      C: 'Forecasting report',
      D: 'Test report'
    },
    answer: ['D'],
    explanation: 'Status, Progress, and Forecasting reports are used in status review meetings; Test report is not.'
  },
  37: {
    number: 37, type: 'single', instruction: '(Choose 1 answer)',
    question: 'If the response you choose is to share a risk this means that:',
    options: {
      A: 'You actively do not consider the risk but establish contingency plan.',
      B: 'You add steps to your plans to make certain the opportunity is captured.',
      C: 'You change your plan so that another party will be responsible for a partial amount of ownership of the opportunity.',
      D: 'You create your plan to increase the probability and/or the impact of the opportunity.'
    },
    answer: ['C'],
    explanation: 'Sharing a positive risk (opportunity) allocates partial ownership to a third party best able to capture it.'
  },
  43: {
    number: 43, type: 'single', instruction: '(Choose 1 answer)',
    question: 'You are preparing an estimate of the cost for an IT system expansion for a new branch office location. It is a very similar to the IT system expansion undertaken for a branch office that opened six months ago. Which technique might you use if you are pushed for a quick estimate?',
    options: {
      A: 'Analogous',
      B: 'Bottom-up',
      C: 'Parametric',
      D: 'Probabilistic'
    },
    answer: ['A'],
    explanation: 'Analogous estimating uses historical data from a similar previous project for a quick estimate.'
  }
};

function findBankQuestion(m) {
  let best = null;
  for (const ek of EXAMS) {
    const qs = global.FE_QUESTIONS_TEXT[ek] || [];
    for (const q of qs) {
      const ql = (q.question || '').toLowerCase().replace(/\s+/g, ' ');
      if (m.keys.every(k => ql.includes(k))) {
        if (!best) best = q;
        if (JSON.stringify(q.answer) === JSON.stringify(m.ans)) {
          return q;
        }
      }
    }
  }
  return best;
}

const fa26Questions = [];
for (let i = 1; i <= 50; i++) {
  if (NEW_QS[i]) {
    fa26Questions.push(NEW_QS[i]);
  } else {
    const m = MATCHED.find(x => x.n === i);
    const orig = findBankQuestion(m);
    fa26Questions.push({
      number: i,
      type: orig.type || 'single',
      instruction: orig.instruction || '(Choose 1 answer)',
      question: orig.question,
      options: orig.options,
      answer: orig.answer,
      explanation: orig.explanation || ''
    });
  }
}

global.FE_QUESTIONS_TEXT['PMG201c_FA26_FE_228696'] = fa26Questions;

// Write back fe_questions.js cleanly preserving header
const headerEnd = feCode.indexOf('const FE_QUESTIONS_TEXT =');
const newFeContent = feCode.slice(0, headerEnd) +
  'const FE_QUESTIONS_TEXT = ' +
  JSON.stringify(global.FE_QUESTIONS_TEXT, null, 2) +
  ';\n';
fs.writeFileSync(fePath, newFeContent, 'utf8');
console.log('Updated js/fe_questions.js with PMG201c_FA26_FE_228696 (50 questions).');

// Update js/data.js
let dataCode = fs.readFileSync('js/data.js', 'utf8');
if (!dataCode.includes('"PMG201c_FA26_FE_228696"')) {
  const targetMarker = '    {\n      "id": "PMG201c_FE_SU2023_646",';
  const targetMarkerCRLF = '    {\r\n      "id": "PMG201c_FE_SU2023_646",';
  const qFiles = Array.from({ length: 50 }, (_, idx) => `        "Cau_${idx + 1}.webp"`).join(',\n');
  const newEntry = `    {
      "id": "PMG201c_FA26_FE_228696",
      "title": "🆕 FA26 FE 228696 (Mới nhất)",
      "folder": "FE/PMG201c_FA26_FE_228696",
      "totalQuestions": 50,
      "questions": [
${qFiles}
      ]
    },\n`;

  if (dataCode.includes(targetMarker)) {
    dataCode = dataCode.replace(targetMarker, newEntry + targetMarker);
  } else if (dataCode.includes(targetMarkerCRLF)) {
    dataCode = dataCode.replace(targetMarkerCRLF, newEntry.replace(/\n/g, '\r\n') + targetMarkerCRLF);
  } else {
    throw new Error('Could not find insertion point in js/data.js');
  }
  fs.writeFileSync('js/data.js', dataCode, 'utf8');
  console.log('Added PMG201c_FA26_FE_228696 to js/data.js.');
} else {
  console.log('PMG201c_FA26_FE_228696 already in js/data.js.');
}
