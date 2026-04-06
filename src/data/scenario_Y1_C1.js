import { chapter1MasterTopics } from './chapter1MasterTopics'

export const scenarioY1C1 = {
  id: 'Y1_C1',
  year: 'year1',
  chapter: 1,
  title: '図書室の出会い',
  backgrounds: {
    library_day: {
      label: '図書室（放課後）',
      fallbackClass: 'from-amber-200 via-orange-200 to-rose-200',
    },
    corridor: {
      label: '廊下',
      fallbackClass: 'from-slate-300 via-slate-200 to-blue-100',
    },
    classroom: {
      label: '教室',
      fallbackClass: 'from-emerald-200 via-lime-200 to-yellow-100',
    },
  },
  cast: {
    narrator: { name: 'Narration', color: 'bg-slate-700' },
    hero: { name: '主人公', color: 'bg-indigo-600' },
    alice: { name: 'Alice', color: 'bg-sky-500' },
  },
  expressionSet: ['idle', 'happy', 'puzzled', 'surprised', 'sad', 'thinking'],
  masterTopics: chapter1MasterTopics,
  steps: [
    {
      id: 'p1',
      type: 'line',
      speaker: 'narrator',
      background: 'library_day',
      text:
        '放課後の図書室は、静かな空気で満たされていた。窓から入る西日が、本棚の影を長く伸ばしている。',
    },
    {
      id: 'p2',
      type: 'line',
      speaker: 'narrator',
      text:
        '本棚の前に、金色の髪の留学生が立っていた。周りの生徒は視線を向けるだけで、誰も近づかない。',
    },
    {
      id: 'p3',
      type: 'line',
      speaker: 'alice',
      character: 'alice',
      expression: 'puzzled',
      voiceId: 'alice_y1c1_001',
      text: "Oh... where is it... I can't find it...",
    },
    {
      id: 'p6',
      type: 'line',
      speaker: 'narrator',
      text:
        '胸の奥で、行くかやめるかの迷いがぶつかった。けれど、困っている顔を見ていると、足が前に出る。',
    },
    {
      id: 'p6b',
      type: 'line',
      speaker: 'hero',
      expression: 'thinking',
      text: '一言だけ。英語が完璧じゃなくてもいい。',
    },
    {
      id: 'quiz_approach',
      type: 'quiz',
      speaker: 'hero',
      prompt: '▼ あなたの次の一言は？（英語）',
      grammarTopic: 'SVO',
      options: [
        {
          id: 'perfect',
          label: 'Are you looking for something?',
          resultLabel: 'perfect',
          affectionDelta: 8,
          nextStepId: 'after_perfect',
        },
        {
          id: 'good',
          label: 'Do you need help with anything?',
          resultLabel: 'good',
          affectionDelta: 3,
          nextStepId: 'after_good',
        },
        {
          id: 'miss',
          label: 'You are English corner.',
          resultLabel: 'bad',
          affectionDelta: -2,
          nextStepId: 'after_miss',
        },
      ],
      explanation: {
        title: '疑問文の作り方とSVOの基本',
        body:
          '相手が探し物をしている様子なら、Are you looking for ...? / Do you need help? のように、今の動きに合う動詞を選ぶと自然。Do you look for ...? は習慣を聞くニュアンスになりやすく、この場面では少しズレることがある。',
        examples: [
          {
            en: 'Are you looking for a book?',
            ja: '本を探してるの？',
          },
          {
            en: 'Need a hand?',
            ja: '手伝おうか？',
          },
        ],
      },
    },
    {
      id: 'after_perfect',
      type: 'line',
      speaker: 'alice',
      character: 'alice',
      expression: 'happy',
      voiceId: 'alice_y1c1_002',
      text: "Yes! Thank you! I'm trying to find this novel — the librarian wrote the code on a slip and I lost it.",
    },
    {
      id: 'after_good',
      type: 'line',
      speaker: 'alice',
      character: 'alice',
      expression: 'happy',
      voiceId: 'alice_y1c1_003',
      text: "A book? Yes! It's a novel — I had the call number on a slip and I dropped it somewhere. Thank you!",
    },
    {
      id: 'after_miss',
      type: 'line',
      speaker: 'alice',
      character: 'alice',
      expression: 'thinking',
      voiceId: 'alice_y1c1_004',
      text: 'Hmm... Do you mean... I am from England?',
    },
    {
      id: 'join_1',
      type: 'line',
      speaker: 'hero',
      text: 'Uh... yeah. Do you remember the title, or just the code?',
    },
    {
      id: 'join_2',
      type: 'line',
      speaker: 'alice',
      character: 'alice',
      expression: 'surprised',
      voiceId: 'alice_y1c1_005',
      text: "Exactly — you actually answered what I meant. I'm so relieved right now.",
    },
    {
      id: 'join_3',
      type: 'line',
      speaker: 'narrator',
      text:
        'アリスは大きくうなずいて、探している本の話をゆっくり続けてくれた。英語が完璧じゃなくても、会話は続いていく。',
    },
    {
      id: 'ending',
      type: 'line',
      speaker: 'narrator',
      background: 'corridor',
      text:
        '図書室を出るころ、肩の力が少し抜けていた。英語は怖いままだけど、今日の一歩は確かに前進だった。',
    },
    {
      id: 'epilogue_1',
      type: 'line',
      speaker: 'alice',
      character: 'alice',
      expression: 'happy',
      voiceId: 'alice_y1c1_006',
      text: 'Next time, save me a seat in the cafeteria. I owe you a drink from the vending machine.',
    },
    {
      id: 'epilogue_2',
      type: 'line',
      speaker: 'narrator',
      background: 'classroom',
      text:
        'これで第1章の物語パートは完了。Topics からは、高校英語のトピックを選んでドリルできる。',
    },
  ],
}
