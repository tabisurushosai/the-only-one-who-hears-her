import { useEffect, useMemo, useState } from 'react'
import GrammarTutor from './GrammarTutor'
import { buildTopicDrill } from '../data/topicDrills'

const SAVE_KEY = 'the_only_one_save_v2'
const TYPING_MS = 20

/** 判定ラベル → 裏スコア（シナリオの scoring で上書き可） */
function rawPointsFromResult(resultLabel, scoring) {
  const s = scoring ?? {}
  const p = (key, fallback) => (typeof s[key] === 'number' ? s[key] : fallback)
  if (resultLabel === 'perfect') return p('perfectRaw', 3)
  if (resultLabel === 'good') return p('goodRaw', 2)
  if (resultLabel === 'bad') return p('badRaw', 0)
  return 0
}

function displayGainFromRaw(rawAdd, scoring) {
  const m = scoring?.displayPerRaw
  const mult = typeof m === 'number' ? m : 4
  return rawAdd * mult
}

function resolveScenarioBackground(steps, index) {
  for (let i = index; i >= 0; i -= 1) {
    const bg = steps[i]?.background
    if (bg) return bg
  }
  return 'classroom'
}

/**
 * クイズ直前の会話（alice / hero の line）を時系列で取得。
 * その間の地の文（narrator）は読み飛ばしてつなげる。選択肢は「この続きの一言」。
 */
function findPrecedingQuizDialogue(allSteps, quizIndex) {
  const raw = []
  for (let i = quizIndex - 1; i >= 0; i -= 1) {
    const step = allSteps[i]
    if (step?.type !== 'line') break
    if (step.speaker === 'narrator') continue
    if (step.speaker !== 'alice' && step.speaker !== 'hero') break
    raw.push({ speaker: step.speaker, text: step.text, expression: step.expression })
  }
  const chunk = raw.reverse()
  let aliceExpression = 'idle'
  for (let j = chunk.length - 1; j >= 0; j -= 1) {
    if (chunk[j].speaker === 'alice') {
      aliceExpression = chunk[j].expression ?? 'idle'
      break
    }
  }
  return {
    lines: chunk.map(({ speaker, text }) => ({ speaker, text })),
    aliceExpression,
  }
}

function getPublicAssetUrl(path) {
  const clean = path.startsWith('/') ? path.slice(1) : path
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return new URL(clean, window.location.href).href
  }
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`
}

function getCharacterImagePath(character, expression) {
  return getPublicAssetUrl(`assets/images/${character}_${expression}.png`)
}

function CharacterPortrait({ character, expression }) {
  const tryPaths = useMemo(() => {
    const primary = getCharacterImagePath(character, expression)
    if (expression === 'idle') return [primary]
    const idle = getCharacterImagePath(character, 'idle')
    return primary === idle ? [primary] : [primary, idle]
  }, [character, expression])

  const [pathIndex, setPathIndex] = useState(0)
  const [exhausted, setExhausted] = useState(false)

  useEffect(() => {
    setPathIndex(0)
    setExhausted(false)
  }, [character, expression, tryPaths])

  const imagePath = tryPaths[pathIndex] ?? tryPaths[0]

  if (!character || exhausted) {
    return (
      <div className="flex h-full w-full items-end justify-center rounded-xl bg-slate-800/70 p-3 text-center text-xs leading-snug text-slate-200">
        <span>{character ? `${character} / ${expression}` : 'キャラなし'}</span>
      </div>
    )
  }

  return (
    <img
      src={imagePath}
      alt={`${character}-${expression}`}
      onError={() => {
        if (pathIndex < tryPaths.length - 1) {
          setPathIndex((i) => i + 1)
        } else {
          setExhausted(true)
        }
      }}
      className="h-full w-full rounded-xl object-cover object-top"
    />
  )
}

function BackgroundStage({ backgroundId, meta }) {
  const [hasError, setHasError] = useState(false)
  const imagePath = getPublicAssetUrl(`assets/images/bg_${backgroundId}.png`)

  useEffect(() => {
    setHasError(false)
  }, [backgroundId])

  if (!backgroundId || hasError) {
    return (
      <div
        className={`absolute inset-0 bg-gradient-to-b ${meta?.fallbackClass ?? 'from-slate-700 to-slate-900'}`}
      >
        <div className="absolute bottom-3 left-3 rounded bg-black/50 px-2 py-1 text-xs text-slate-100">
          {meta?.label ?? '背景不明'}
        </div>
      </div>
    )
  }

  return (
    <img
      src={imagePath}
      alt={backgroundId}
      onError={() => setHasError(true)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

function LogViewer({ logs, onClose }) {
  return (
    <div className="rounded-lg border border-slate-600/40 bg-slate-950/95 p-4 text-left text-sm text-slate-100">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">履歴ログ</h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600"
        >
          閉じる
        </button>
      </div>
      <div className="max-h-48 space-y-2 overflow-y-auto pr-2">
        {logs.length === 0 ? <p className="text-slate-300">履歴はまだありません。</p> : null}
        {logs.map((entry, index) => (
          <p key={`${entry.id}-${index}`} className="rounded bg-slate-800/80 px-2 py-1">
            <span className="mr-2 text-slate-400">[{entry.speaker}]</span>
            <span>{entry.text}</span>
          </p>
        ))}
      </div>
    </div>
  )
}

function TopicAtlas({ topics, onClose, onStartDrill }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return topics
    return topics.filter((topic) => {
      const haystack = `${topic.category} ${topic.title}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [query, topics])

  const grouped = useMemo(() => {
    return filtered.reduce((acc, topic) => {
      if (!acc[topic.category]) acc[topic.category] = []
      acc[topic.category].push(topic)
      return acc
    }, {})
  }, [filtered])

  return (
    <div className="rounded-lg border border-purple-300/30 bg-slate-950/95 p-4 text-left text-sm text-slate-100">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-purple-300">高1トピック一覧 ({filtered.length})</h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600"
        >
          閉じる
        </button>
      </div>

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="トピック検索（例: 受動態 / 関係詞 / 不定詞）"
        className="mb-3 w-full rounded border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none ring-sky-400 focus:ring"
      />

      <div className="max-h-72 space-y-3 overflow-y-auto pr-2">
        {Object.keys(grouped).length === 0 ? (
          <p className="text-slate-300">一致するトピックがありません。</p>
        ) : null}
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="rounded bg-slate-900/70 p-2">
            <p className="mb-1 text-xs font-semibold text-purple-200">{category}</p>
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.id} className="rounded bg-slate-800/70 px-2 py-1 text-xs text-slate-200">
                  <div className="flex items-center justify-between gap-2">
                    <span>{item.title}</span>
                    <button
                      type="button"
                      onClick={() => onStartDrill(item)}
                      className="rounded bg-purple-700 px-2 py-1 text-[10px] font-semibold text-white hover:bg-purple-600"
                    >
                      30問ドリル
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function NovelEngine({ scenarioData, chapterSyllabus, playVoice }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [affection, setAffection] = useState(0)
  /** クイズの裏スコア（好感度表示はこれを displayPerRaw 倍した値＋Topicsボーナスで積む） */
  const [quizRawScore, setQuizRawScore] = useState(0)
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const [showAtlas, setShowAtlas] = useState(false)
  const [drillTopic, setDrillTopic] = useState(null)
  const [drillQuestions, setDrillQuestions] = useState([])
  const [drillIndex, setDrillIndex] = useState(0)
  const [drillScore, setDrillScore] = useState(0)
  const [drillFeedback, setDrillFeedback] = useState('')
  const [drillLocked, setDrillLocked] = useState(false)
  const [reorderAnswer, setReorderAnswer] = useState([])
  const [drillAnsweredCount, setDrillAnsweredCount] = useState(0)
  const [topicProgress, setTopicProgress] = useState({})
  const [storyLinkMessage, setStoryLinkMessage] = useState('')
  const [quizResult, setQuizResult] = useState(null)
  const [lastQuizChoice, setLastQuizChoice] = useState(null)
  const [showTutor, setShowTutor] = useState(false)

  useEffect(() => {
    if (!showTutor) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setShowTutor(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showTutor])

  const steps = scenarioData?.steps ?? []
  const currentStep = steps[stepIndex]
  const drillCurrent = drillQuestions[drillIndex]
  const isQuizStep = currentStep?.type === 'quiz'
  const precedingQuizDialogue = useMemo(() => {
    if (!isQuizStep) return { lines: [], aliceExpression: 'idle' }
    return findPrecedingQuizDialogue(steps, stepIndex)
  }, [isQuizStep, steps, stepIndex])

  useEffect(() => {
    if (!currentStep || currentStep.type !== 'line') {
      setDisplayedText('')
      setIsTyping(false)
      return
    }

    if (currentStep.voiceId && typeof playVoice === 'function') {
      playVoice(currentStep.voiceId)
    }

    setDisplayedText('')
    setIsTyping(true)
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setDisplayedText(currentStep.text.slice(0, index))
      if (index >= currentStep.text.length) {
        clearInterval(timer)
        setIsTyping(false)
      }
    }, TYPING_MS)

    return () => clearInterval(timer)
  }, [currentStep, playVoice])

  function saveNow() {
    const payload = {
      stepIndex,
      affection,
      quizRawScore,
      history,
      quizResult,
      lastQuizChoice,
      topicProgress,
      savedAt: new Date().toISOString(),
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload))
  }

  function loadNow() {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw)
      setStepIndex(parsed.stepIndex ?? 0)
      setAffection(parsed.affection ?? 0)
      setQuizRawScore(
        typeof parsed.quizRawScore === 'number'
          ? parsed.quizRawScore
          : Math.max(0, Math.round((parsed.affection ?? 0) / 4)),
      )
      setHistory(parsed.history ?? [])
      setQuizResult(parsed.quizResult ?? null)
      setLastQuizChoice(parsed.lastQuizChoice ?? null)
      setTopicProgress(parsed.topicProgress ?? {})
    } catch {
      // 破損データは読み飛ばす
    }
  }

  function mapGrammarTopicToTopicIds(grammarTopic) {
    if (!grammarTopic) return []
    const g = grammarTopic.toLowerCase()
    if (g.includes('文の種類')) return ['t001', 't002', 't003', 't004', 't005']
    if (g.includes('5文型') || g.includes('文型')) return ['t008', 't009', 't010', 't013', 't014']
    if (g.includes('時制')) return ['t027', 't028', 't029', 't030', 't031']
    if (g.includes('助動詞')) return ['t032', 't033', 't034', 't035', 't039']
    if (g.includes('受動態')) return ['t041', 't042', 't043', 't044', 't045']
    if (g.includes('不定詞') || g.includes('分詞')) return ['t047', 't050', 't053', 't060', 't062']
    if (g.includes('関係')) return ['t073', 't075', 't079', 't081', 't086']
    if (g.includes('比較') || g.includes('冠詞')) return ['t087', 't088', 't090', 't109', 't110']
    return []
  }

  function getLinkedMastery(grammarTopic) {
    const ids = mapGrammarTopicToTopicIds(grammarTopic)
    if (!ids.length) return null
    const values = ids
      .map((id) => topicProgress[id]?.bestAccuracy)
      .filter((v) => typeof v === 'number')
    if (!values.length) return { ids, avg: 0, covered: 0 }
    const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length)
    return { ids, avg, covered: values.length }
  }

  function appendHistory(step) {
    if (!step || step.type !== 'line') return
    const speaker = scenarioData.cast?.[step.speaker]?.name ?? step.speaker
    setHistory((prev) => [...prev, { id: step.id, speaker, text: step.text }])
  }

  function nextById(stepId) {
    const nextIdx = steps.findIndex((step) => step.id === stepId)
    if (nextIdx >= 0) {
      setStepIndex(nextIdx)
    }
  }

  function goNext() {
    if (!currentStep) return

    if (currentStep.type === 'line') {
      appendHistory(currentStep)
      if (currentStep.nextStepId) {
        nextById(currentStep.nextStepId)
        return
      }
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1))
    }
  }

  function handleQuiz(option) {
    if (!currentStep || currentStep.type !== 'quiz') return
    const scoring = scenarioData.scoring
    const rawAdd = rawPointsFromResult(option.resultLabel, scoring)
    const baseDisplayGain = displayGainFromRaw(rawAdd, scoring)
    let topicBonus = 0
    let topicMsg = ''

    const linked = getLinkedMastery(currentStep.grammarTopic)
    if (linked && linked.covered > 0) {
      if (linked.avg >= 80) {
        topicBonus = 2
        topicMsg = '演習の成果が会話に反映された。相性ボーナス +2'
      } else if (linked.avg >= 60) {
        topicBonus = 1
        topicMsg = '演習の下地が効いている。相性ボーナス +1'
      } else {
        topicMsg = 'この単元はまだ不安定。Topicsで関連ドリルを回すと会話が安定する。'
      }
    }

    const nextRaw = quizRawScore + rawAdd
    const nextAffection = affection + baseDisplayGain + topicBonus

    setQuizRawScore(nextRaw)
    setAffection(nextAffection)
    setQuizResult(option.resultLabel)
    setShowTutor(true)
    setStoryLinkMessage(topicMsg)
    const ctx = findPrecedingQuizDialogue(steps, stepIndex)
    setLastQuizChoice({
      prompt: currentStep.prompt,
      label: option.label,
      resultLabel: option.resultLabel,
      stepId: currentStep.id,
      dialogueLines: ctx.lines,
    })

    const speaker = scenarioData.cast?.hero?.name ?? '主人公'
    setHistory((prev) => [
      ...prev,
      { id: `${currentStep.id}-answer`, speaker, text: option.label },
    ])

    const nextByAffection = option.nextStepByAffection
    let nextId = option.nextStepId
    if (nextByAffection) {
      const st = nextByAffection.scoreThreshold
      if (typeof st === 'number') {
        nextId = nextRaw >= st ? nextByAffection.high : nextByAffection.low
      } else if (typeof nextByAffection.threshold === 'number') {
        nextId = nextAffection >= nextByAffection.threshold ? nextByAffection.high : nextByAffection.low
      }
    }
    if (nextId) {
      setTimeout(() => nextById(nextId), 220)
    }
  }

  function startTopicDrill(topic) {
    const questions = buildTopicDrill(topic, 30)
    setDrillTopic(topic)
    setDrillQuestions(questions)
    setDrillIndex(0)
    setDrillScore(0)
    setDrillAnsweredCount(0)
    setDrillFeedback('')
    setDrillLocked(false)
    setReorderAnswer([])
    setShowAtlas(false)
  }

  function answerDrill(option) {
    if (!drillQuestions.length || drillLocked) return
    if (option.isCorrect) {
      setDrillScore((prev) => prev + 1)
      setDrillFeedback('正解。いい調子。')
    } else {
      setDrillFeedback('文の骨格が崩れています。主語と動詞を確認して。')
    }
    setDrillAnsweredCount((prev) => prev + 1)
    setDrillLocked(true)
  }

  function nextDrill() {
    setDrillFeedback('')
    setDrillLocked(false)
    setReorderAnswer([])
    setDrillIndex((prev) => Math.min(prev + 1, drillQuestions.length - 1))
  }

  function closeDrill() {
    if (drillTopic && drillAnsweredCount > 0) {
      const accuracy = Math.round((drillScore / drillAnsweredCount) * 100)
      setTopicProgress((prev) => {
        const current = prev[drillTopic.id] ?? { bestAccuracy: 0, attempts: 0 }
        return {
          ...prev,
          [drillTopic.id]: {
            bestAccuracy: Math.max(current.bestAccuracy, accuracy),
            lastAccuracy: accuracy,
            attempts: current.attempts + 1,
          },
        }
      })
      setStoryLinkMessage(
        `「${drillTopic.title}」ドリル結果: 正答率 ${accuracy}%（ストーリー分岐に反映）`,
      )
    }
    setDrillTopic(null)
    setDrillQuestions([])
    setDrillIndex(0)
    setDrillScore(0)
    setDrillFeedback('')
    setDrillLocked(false)
    setReorderAnswer([])
    setDrillAnsweredCount(0)
  }

  function pushToken(token) {
    setReorderAnswer((prev) => [...prev, token])
  }

  function popToken(index) {
    setReorderAnswer((prev) => prev.filter((_, i) => i !== index))
  }

  function checkReorder(question) {
    if (drillLocked) return
    const built = reorderAnswer.join(' ')
    if (built.replace(/\s+/g, ' ').trim().toLowerCase() === question.normalizedAnswer) {
      setDrillScore((prev) => prev + 1)
      setDrillFeedback('正解。自然な語順です。')
    } else {
      setDrillFeedback('語順が不自然です。動詞と目的語の位置を見直して。')
    }
    setDrillAnsweredCount((prev) => prev + 1)
    setDrillLocked(true)
  }

  if (!currentStep) {
    return <div className="p-6 text-white">シナリオが見つかりません。</div>
  }

  const castInfo = scenarioData.cast?.[currentStep.speaker]
  const speakerName = castInfo?.name?.trim() ?? ''
  const resolvedBackgroundId = resolveScenarioBackground(steps, stepIndex)
  const backgroundMeta =
    scenarioData.backgrounds?.[resolvedBackgroundId] ??
    scenarioData.backgrounds?.classroom

  const isQuiz = currentStep.type === 'quiz'
  const portraitCharacter = isQuiz ? 'alice' : (currentStep.character ?? 'alice')
  const portraitExpression = isQuiz
    ? precedingQuizDialogue.aliceExpression ?? 'idle'
    : (currentStep.expression ?? 'idle')
  const aliceDisplayName = scenarioData.cast?.alice?.name?.trim() || 'Alice'
  const heroDisplayName = scenarioData.cast?.hero?.name?.trim() || '主人公'

  function dialogueSpeakerLabel(speakerKey) {
    if (speakerKey === 'alice') return aliceDisplayName
    if (speakerKey === 'hero') return heroDisplayName
    return speakerKey
  }
  const masterTopics = scenarioData.masterTopics ?? chapterSyllabus?.masterTopics ?? []

  return (
    <main className="mx-auto w-full max-w-5xl space-y-2 bg-slate-900 p-3 text-slate-100">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-slate-700/60 bg-slate-950/70 px-3 py-2">
        <h1 className="text-lg font-bold leading-tight text-sky-300 sm:text-xl">
          The Only One Who Hears Her
        </h1>
        <p className="text-sm text-slate-300">
          好感度{' '}
          <span className="text-lg font-semibold tabular-nums text-pink-300">{affection}</span>
        </p>
      </header>

      <section className="relative grid h-[min(380px,42vh)] min-h-[260px] grid-cols-12 gap-3 overflow-hidden rounded-2xl border border-slate-700/50">
        <BackgroundStage backgroundId={resolvedBackgroundId} meta={backgroundMeta} />
        <div className="relative col-span-7" />
        <div className="relative col-span-5 flex h-full min-h-0 items-end justify-center p-3">
          {/*
            立ち絵は正方形枠（画像も 1:1 推奨）。辺長 = min(列幅, 22rem, ステージ高に収まるサイズ)。
          */}
          <div className="aspect-square w-[min(100%,22rem)] max-h-full min-h-0 shrink-0 overflow-hidden rounded-xl border border-slate-600/40 bg-slate-900/50 shadow-lg">
            <CharacterPortrait
              character={portraitCharacter}
              expression={portraitExpression}
            />
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-slate-700/60 bg-black/60 p-4">
        <div className="flex items-center justify-between">
          {speakerName ? (
            <span
              className={`rounded px-3 py-1 text-xs font-semibold text-white ${castInfo?.color ?? 'bg-slate-600'}`}
            >
              {speakerName}
            </span>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={saveNow}
              className="rounded bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600"
            >
              セーブ
            </button>
            <button
              type="button"
              onClick={loadNow}
              className="rounded bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600"
            >
              ロード
            </button>
            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className="rounded bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600"
            >
              履歴
            </button>
            <button
              type="button"
              onClick={() => setShowAtlas((prev) => !prev)}
              className="rounded bg-purple-700 px-3 py-1 text-xs hover:bg-purple-600"
            >
              Topics
            </button>
            <button
              type="button"
              onClick={() => {
                setStepIndex(steps.length - 1)
                setShowAtlas(true)
              }}
              className="rounded bg-rose-700 px-3 py-1 text-xs hover:bg-rose-600"
            >
              ストーリーを飛ばす
            </button>
          </div>
        </div>

        {!isQuiz ? (
          <p className="min-h-[5rem] whitespace-pre-line leading-relaxed text-slate-100">{displayedText}</p>
        ) : (
          <div className="space-y-3">
            <p className="font-semibold text-slate-100">{currentStep.prompt}</p>
            <div className="grid gap-2">
              {currentStep.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleQuiz(option)}
                  className="rounded-md border border-sky-300/40 bg-slate-800 px-3 py-2 text-left text-sm hover:bg-slate-700"
                >
                  {option.label}
                </button>
              ))}
            </div>
            {precedingQuizDialogue.lines.length > 0 ? (
              <div className="space-y-2 rounded-lg border border-slate-600/50 bg-slate-950/50 p-3">
                <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  この場面の会話
                </p>
                {precedingQuizDialogue.lines.map((line, idx) => (
                  <div
                    key={`${line.speaker}-${idx}`}
                    className={`rounded-md border p-2.5 ${
                      line.speaker === 'alice'
                        ? 'border-sky-400/35 bg-sky-950/35'
                        : 'border-indigo-400/30 bg-indigo-950/30'
                    }`}
                  >
                    <p
                      className={`mb-1 text-xs font-semibold ${
                        line.speaker === 'alice' ? 'text-sky-200' : 'text-indigo-200'
                      }`}
                    >
                      {dialogueSpeakerLabel(line.speaker)}
                    </p>
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-100">
                      {line.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
            {quizResult ? (
              <p className="text-sm text-sky-300">判定: {quizResult}</p>
            ) : null}
            {storyLinkMessage ? (
              <p className="text-xs text-emerald-300">{storyLinkMessage}</p>
            ) : null}
          </div>
        )}
        {lastQuizChoice ? (
          <div className="rounded-md border border-slate-600/50 bg-slate-900/70 p-3 text-xs text-slate-300">
            <p className="mb-1 font-semibold text-slate-200">直前の選択</p>
            {Array.isArray(lastQuizChoice.dialogueLines) && lastQuizChoice.dialogueLines.length > 0 ? (
              <div className="mb-2 space-y-1 rounded border border-slate-600/40 bg-slate-950/40 p-2 text-[11px] text-slate-200">
                {lastQuizChoice.dialogueLines.map((line, idx) => (
                  <p key={`recap-${line.speaker}-${idx}`} className="whitespace-pre-line">
                    <span
                      className={`font-semibold ${
                        line.speaker === 'alice' ? 'text-sky-200' : 'text-indigo-200'
                      }`}
                    >
                      {dialogueSpeakerLabel(line.speaker)}:{' '}
                    </span>
                    {line.text}
                  </p>
                ))}
              </div>
            ) : null}
            <p className="mb-1">問題: {lastQuizChoice.prompt}</p>
            <p className="mb-1">回答: {lastQuizChoice.label}</p>
            <p className="text-sky-300">判定: {lastQuizChoice.resultLabel}</p>
          </div>
        ) : null}

        {!isQuiz ? (
          <button
            type="button"
            onClick={goNext}
            disabled={isTyping}
            className="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-600"
          >
            {isTyping ? '表示中...' : '次へ'}
          </button>
        ) : null}
      </section>

      {showTutor && currentStep.type === 'quiz' ? (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 p-3 sm:items-center"
          onClick={() => setShowTutor(false)}
          role="dialog"
          aria-modal="true"
          aria-label="解説"
        >
          <div
            className="max-h-[min(85dvh,32rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <GrammarTutor panel={currentStep.explanation} onClose={() => setShowTutor(false)} />
          </div>
        </div>
      ) : null}

      {showHistory ? <LogViewer logs={history} onClose={() => setShowHistory(false)} /> : null}
      {showAtlas ? (
        <TopicAtlas
          topics={masterTopics}
          onClose={() => setShowAtlas(false)}
          onStartDrill={startTopicDrill}
        />
      ) : null}
      {drillTopic && drillQuestions.length ? (
        <section className="rounded-lg border border-cyan-300/30 bg-slate-950/95 p-4 text-left text-sm text-slate-100">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-cyan-300">
              ドリル: {drillTopic.title} ({drillIndex + 1}/{drillQuestions.length})
            </h3>
            <button
              type="button"
              onClick={closeDrill}
              className="rounded bg-slate-700 px-3 py-1 text-xs hover:bg-slate-600"
            >
              ドリルを閉じる
            </button>
          </div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-300">
            <span>スコア: {drillScore}</span>
            <span className="rounded bg-cyan-900 px-2 py-1 text-cyan-200">
              難度: {drillCurrent.difficulty}
            </span>
          </div>
          <p className="mb-3 rounded bg-slate-800/80 px-3 py-2">{drillCurrent.prompt}</p>
          {drillCurrent.questionType === 'mcq' ? (
            <div className="grid gap-2">
              {drillCurrent.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => answerDrill(option)}
                  disabled={drillLocked}
                  className="rounded border border-cyan-300/30 bg-slate-800 px-3 py-2 text-left hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {option.text}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded bg-slate-800/80 px-3 py-2 text-xs text-slate-300">
                {reorderAnswer.length ? reorderAnswer.join(' ') : 'ここに並べ替え結果が表示されます'}
              </div>
              <div className="flex flex-wrap gap-2">
                {drillCurrent.tokens.map((token, idx) => (
                  <button
                    key={`${token}-${idx}`}
                    type="button"
                    onClick={() => pushToken(token)}
                    disabled={drillLocked}
                    className="rounded border border-cyan-300/30 bg-slate-800 px-2 py-1 text-xs hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {token}
                  </button>
                ))}
              </div>
              {reorderAnswer.length ? (
                <div className="flex flex-wrap gap-2">
                  {reorderAnswer.map((token, idx) => (
                    <button
                      key={`picked-${token}-${idx}`}
                      type="button"
                      onClick={() => popToken(idx)}
                      disabled={drillLocked}
                      className="rounded bg-cyan-800 px-2 py-1 text-xs text-cyan-100"
                    >
                      {token} x
                    </button>
                  ))}
                </div>
              ) : null}
              <button
                type="button"
                onClick={() => checkReorder(drillCurrent)}
                disabled={drillLocked}
                className="rounded bg-cyan-700 px-3 py-1 text-xs font-semibold hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                並びを判定
              </button>
            </div>
          )}
          {drillFeedback ? (
            <p className="mt-3 rounded bg-slate-800/80 px-3 py-2 text-xs text-cyan-200">{drillFeedback}</p>
          ) : null}
          <button
            type="button"
            onClick={nextDrill}
            className="mt-3 rounded bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
          >
            次の問題へ
          </button>
        </section>
      ) : null}
    </main>
  )
}

NovelEngine.defaultProps = {
  playVoice: (voiceId) => {
    // 将来のフルボイス化でここを差し替える
    if (voiceId) {
      console.debug(`[voice hook] ${voiceId}`)
    }
  },
}

export default NovelEngine
