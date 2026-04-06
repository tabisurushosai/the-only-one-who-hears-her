import { createElement } from 'react'
import NovelEngine from './components/NovelEngine'
import { getChapterSyllabus } from './data/grammarSyllabus'
import { getScenario } from './data/scenario'

function App() {
  const scenarioData = getScenario('year1', 'full')
  const chapterSyllabus = getChapterSyllabus('year1', 'Y1_C1')

  return createElement(NovelEngine, { scenarioData, chapterSyllabus })
}

export default App
