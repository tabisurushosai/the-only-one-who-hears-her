const FALLBACK_SUBJECTS = ['I', 'You', 'He', 'She', 'We', 'They', 'Alice', 'My teacher']
const FALLBACK_VERBS = ['play', 'read', 'watch', 'visit', 'study', 'like', 'need', 'help']
const FALLBACK_OBJECTS = ['the book', 'English', 'this class', 'that movie', 'the answer', 'my friend']

const TOPIC_BANKS = {
  t001: {
    mcq: [
      ['Is she in the library?', 'Does she in the library?', 'Do she is in the library?'],
      ['Does he need help?', 'Is he need help?', 'Do he needs help?'],
      ['Is Alice ready now?', 'Does Alice ready now?', 'Do Alice is ready now?'],
    ],
    reorder: [
      'Is she your classmate?',
      'Does he like this book?',
      'Is Alice in the classroom now?',
    ],
  },
  t002: {
    mcq: [
      ["She isn't late today.", "She doesn't late today.", "She isn't comes today."],
      ["He doesn't play tennis.", "He isn't play tennis.", "He doesn't plays tennis."],
      ["It isn't easy.", "It doesn't easy.", "It isn't studies."],
    ],
    reorder: [
      "She isn't busy today.",
      "He doesn't watch TV at night.",
      "Alice isn't sad now.",
    ],
  },
  t003: {
    mcq: [
      ['She studies every night.', 'She study every night.', 'She studying every night.'],
      ['My teacher teaches English.', 'My teacher teach English.', 'My teacher teaching English.'],
      ['He has a new notebook.', 'He have a new notebook.', 'He having a new notebook.'],
    ],
    reorder: [
      'She reads this book every day.',
      'He likes English very much.',
      'My teacher gives us homework.',
    ],
  },
  t004: {
    mcq: [
      ['What a nice day it is!', 'How a nice day it is!', 'What nice is it day!'],
      ['How beautiful this song is!', 'What beautiful this song is!', 'How a beautiful this song is!'],
      ['What an interesting class this is!', 'How an interesting class this is!', 'What interesting is this class!'],
    ],
    reorder: [
      'What a kind teacher she is!',
      'How fast he runs!',
      'What an exciting game it is!',
    ],
  },
  t005: {
    mcq: [
      ['I know that she is honest.', 'I know that she honest is.', 'I know she is honest that.'],
      ['The boy in the blue jacket is Ken.', 'The boy is in the blue jacket Ken.', 'In the blue jacket the boy Ken is.'],
      ['Because it was raining, we stayed home.', 'Because was raining it, we stayed home.', 'We stayed home because was it raining.'],
    ],
    reorder: [
      'I think that she can win.',
      'The girl with long hair is Alice.',
      'When class ended, we went home.',
    ],
  },
  t006: {
    mcq: [
      ['She is so kind that everyone likes her.', 'She so is kind that everyone likes her.', 'She is so kind everyone likes her that.'],
      ['I was so tired that I fell asleep.', 'I so was tired that I fell asleep.', 'I was tired so that I fell asleep.'],
      ['He spoke so softly that I could not hear him.', 'He so spoke softly that I could not hear him.', 'He spoke softly so that I could not him hear.'],
    ],
    reorder: [
      'She is so smart that we trust her.',
      'I was so hungry that I ate quickly.',
      'It was so cold that we stayed inside.',
    ],
  },
  t007: {
    mcq: [
      ['It is important that he be on time.', 'It is important that he is on time.', 'It is important that he to be on time.'],
      ['I suggest that she take this class.', 'I suggest that she takes this class.', 'I suggest that she taking this class.'],
      ['It is necessary that they arrive early.', 'It is necessary that they arrives early.', 'It is necessary that they arrived early.'],
    ],
    reorder: [
      'It is essential that he be careful.',
      'I recommend that she study harder.',
      'It is vital that they follow the rule.',
    ],
  },
  t008: {
    mcq: [
      ['She became a doctor.', 'She became doctor a.', 'She became. a doctor'],
      ['I gave him a pen.', 'I gave a pen him.', 'I gave him pen a.'],
      ['They call me Ken.', 'They call Ken me.', 'They me call Ken.'],
    ],
    reorder: [
      'Birds fly in the sky.',
      'She is my best friend.',
      'They made him captain.',
    ],
  },
  t009: {
    mcq: [
      ['She looks happy.', 'She looks happily.', 'She looks happiness.'],
      ['The soup tastes good.', 'The soup tastes well.', 'The soup tastes goodness.'],
      ['He became famous.', 'He became fame.', 'He became famously.'],
    ],
    reorder: [
      'Alice seems very tired today.',
      'My father became angry then.',
      'This cake smells really good.',
    ],
  },
  t010: {
    mcq: [
      ['She made me happy.', 'She made happy me.', 'She made me happily.'],
      ['I found the book useful.', 'I found useful the book.', 'I found the book usefully.'],
      ['They elected him leader.', 'They elected leader him.', 'They elected him leadership.'],
    ],
    reorder: [
      'The movie made us excited.',
      'I found this lesson difficult.',
      'She called him a genius.',
    ],
  },
  t011: {
    mcq: [
      ['Open the door, please.', 'Opens the door, please.', 'Opening the door, please.'],
      ['Do not run in the hall.', 'Not run in the hall.', 'Do not runs in the hall.'],
      ['Let us start now.', 'Let we start now.', 'Let starting now.'],
    ],
    reorder: [
      'Please sit down.',
      'Be careful on the stairs.',
      'Do not forget your homework.',
    ],
  },
  t012: {
    mcq: [
      ['I want to study English harder.', 'I want study English harder.', 'I want to studying English harder.'],
      ['She is good at math.', 'She is good in math.', 'She good at math.'],
      ['He gave me a useful tip.', 'He gave a useful tip me.', 'He gave me an useful tip.'],
    ],
    reorder: [
      'I like this school very much.',
      'Alice is my classmate from England.',
      'We practice speaking every morning.',
    ],
  },
  t013: {
    mcq: [
      ['Birds fly in the sky.', 'Birds flies in the sky.', 'Birds flying in the sky.'],
      ['He likes this song.', 'He like this song.', 'He is like this song.'],
      ['They arrived late.', 'They arrived lately.', 'They arriving late.'],
    ],
    reorder: [
      'The sun rises in the east.',
      'She understands the rule.',
      'We enjoyed the festival.',
    ],
  },
  t014: {
    mcq: [
      ['He looks tired today.', 'He looks tiredly today.', 'He looks tiredness today.'],
      ['The soup smells good.', 'The soup smells well.', 'The soup is smell good.'],
      ['She became a nurse.', 'She became nurse.', 'She became nursing.'],
    ],
    reorder: [
      'My brother seems happy now.',
      'This story sounds interesting.',
      'He grew taller last year.',
    ],
  },
  t015: {
    mcq: [
      ['She showed me her notebook.', 'She showed to me her notebook.', 'She showed me to her notebook.'],
      ['They named the cat Mimi.', 'They named Mimi the cat.', 'They named to the cat Mimi.'],
      ['I consider him honest.', 'I consider honest him.', 'I consider him honestly.'],
    ],
    reorder: [
      'He teaches us English.',
      'She bought her friend a gift.',
      'We call our teacher Mr. Tanaka.',
    ],
  },
  t016: {
    mcq: [
      ['She found the book hidden in the box.', 'She found hidden the book in the box.', 'She found the book hide in the box.'],
      ['I saw him leave early.', 'I saw him to leave early.', 'I saw him leaves early.'],
      ['They kept the window open.', 'They kept open the window.', 'They kept the window opening.'],
    ],
    reorder: [
      'I heard someone knock on the door.',
      'She made her brother clean the room.',
      'We watched the stars shine above us.',
    ],
  },
  t017: {
    mcq: [
      ['The accident happened yesterday.', 'The accident was happened yesterday.', 'The accident happened yesterday itself.'],
      ['He arrived at seven.', 'He arrived seven.', 'He was arrived at seven.'],
      ['She listens carefully.', 'She listens the music carefully.', 'She listens to carefully.'],
    ],
    reorder: [
      'Something strange occurred last night.',
      'They discussed the plan for an hour.',
      'Please listen to this short speech.',
    ],
  },
  t018: {
    mcq: [
      ['The sun rises in the east.', 'The sun raises in the east.', 'The sun is risen in the east.'],
      ['She grows tomatoes in her garden.', 'She grows up tomatoes in her garden.', 'She is grow tomatoes in her garden.'],
      ['This window opens easily.', 'This window is opened easily.', 'This window open easily.'],
    ],
    reorder: [
      'He runs five kilometers every morning.',
      'She teaches math at our school.',
      'The fire spread quickly through the building.',
    ],
  },
  t019: {
    mcq: [
      ['She laid the blanket on the bed.', 'She lied the blanket on the bed.', 'She lain the blanket on the bed.'],
      ['Lie still for a moment.', 'Lay still for a moment.', 'Laid still for a moment.'],
      ['He has lain there all morning.', 'He has laid there all morning.', 'He has lied there all morning.'],
    ],
    reorder: [
      'The cat lies in the warm sunlight.',
      'Mom laid fresh towels in the bathroom.',
      'I lay awake until midnight.',
    ],
  },
  t020: {
    mcq: [
      ['Kyoto, famous for its temples, attracts many visitors.', 'Kyoto famous for its temples attracts many visitors.', 'Kyoto, which famous for its temples, attracts many visitors.'],
      ['Alice, who sits next to me, is very kind.', 'Alice whom sits next to me is very kind.', 'Alice, which sits next to me, is very kind.'],
      ['Tokyo, where I was born, is crowded.', 'Tokyo, where I born, is crowded.', 'Tokyo, which I was born, is crowded.'],
    ],
    reorder: [
      'My uncle, a doctor, lives in Osaka.',
      'This novel, written long ago, is still popular.',
      'The final exam, surprisingly easy, relieved everyone.',
    ],
  },
}

const fallbackMcqTemplates = [
  {
    prompt: '最も自然な文を選びなさい。',
    make: (i) => {
      const s = FALLBACK_SUBJECTS[i % FALLBACK_SUBJECTS.length]
      const v = FALLBACK_VERBS[i % FALLBACK_VERBS.length]
      const o = FALLBACK_OBJECTS[i % FALLBACK_OBJECTS.length]
      return {
        correct: `${s} ${v} ${o}.`,
        wrong1: `${s} ${v}s ${o}.`,
        wrong2: `${s} is ${v} ${o}.`,
      }
    },
  },
]

function shuffleWithSeed(items, seed) {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = (seed + i * 17) % (i + 1)
    const temp = arr[i]
    arr[i] = arr[j]
    arr[j] = temp
  }
  return arr
}

function difficultyByIndex(i, total) {
  const ratio = (i + 1) / total
  if (ratio <= 0.34) return 'basic'
  if (ratio <= 0.67) return 'standard'
  return 'advanced'
}

function normalizeSentence(text) {
  return text.replace(/[?.]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
}

function buildMcqFromTriplet(topic, i, triplet) {
  const options = shuffleWithSeed(
    [
      { id: `c-${i}`, text: triplet[0], isCorrect: true },
      { id: `w1-${i}`, text: triplet[1], isCorrect: false },
      { id: `w2-${i}`, text: triplet[2], isCorrect: false },
    ],
    i + topic.id.length,
  )

  return {
    id: `${topic.id}-q${i + 1}`,
    topicId: topic.id,
    topicTitle: topic.title,
    questionType: 'mcq',
    difficulty: difficultyByIndex(i, 30),
    prompt: `${topic.title} / Q${i + 1}: 最も適切な選択肢を選びなさい。`,
    options,
    hint: '主語・動詞・文型の順に確認しよう。',
  }
}

function buildReorderFromAnswer(topic, i, answer) {
  const clean = answer.replace(/[?.]/g, '')
  const tokens = shuffleWithSeed(clean.split(' '), i + 101)

  return {
    id: `${topic.id}-q${i + 1}`,
    topicId: topic.id,
    topicTitle: topic.title,
    questionType: 'reorder',
    difficulty: difficultyByIndex(i, 30),
    prompt: `${topic.title} / Q${i + 1}: 単語を並べ替えて自然な文を作りなさい。`,
    answer,
    normalizedAnswer: normalizeSentence(answer),
    tokens,
    hint: '主語 + 動詞を先に確定し、補語や修飾語を後で置こう。',
  }
}

export function buildTopicDrill(topic, count = 30) {
  const total = Math.max(10, count)
  const questions = []
  const bank = TOPIC_BANKS[topic.id]

  for (let i = 0; i < total; i += 1) {
    const useMcq = i % 3 !== 2

    if (bank) {
      if (useMcq) {
        const set = bank.mcq[i % bank.mcq.length]
        questions.push(buildMcqFromTriplet(topic, i, set))
      } else {
        const answer = bank.reorder[i % bank.reorder.length]
        questions.push(buildReorderFromAnswer(topic, i, answer))
      }
      continue
    }

    if (useMcq) {
      const temp = fallbackMcqTemplates[0].make(i)
      questions.push(
        buildMcqFromTriplet(topic, i, [temp.correct, temp.wrong1, temp.wrong2]),
      )
    } else {
      const s = FALLBACK_SUBJECTS[i % FALLBACK_SUBJECTS.length]
      const v = FALLBACK_VERBS[(i + 2) % FALLBACK_VERBS.length]
      const o = FALLBACK_OBJECTS[(i + 1) % FALLBACK_OBJECTS.length]
      questions.push(buildReorderFromAnswer(topic, i, `${s} ${v} ${o}.`))
    }
  }

  return questions
}
