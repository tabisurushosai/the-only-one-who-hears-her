import { chapter1MasterTopics } from './chapter1MasterTopics'

export const grammarSyllabus = {
  year1: {
    title: '高校1年',
    chapters: [
      {
        id: 'Y1_C1',
        title: '図書室の出会い',
        topics: [
          { id: 'SV', name: '第1文型 (SV)', level: 'core' },
          { id: 'SVC', name: '第2文型 (SVC)', level: 'core' },
          { id: 'SVO', name: '第3文型 (SVO)', level: 'core' },
          { id: 'article-basic', name: '冠詞の基礎 (a/an/the)', level: 'core' },
        ],
        masterTopics: chapter1MasterTopics,
      },
      {
        id: 'Y1_C2',
        title: '日常会話の加速',
        topics: [
          { id: 'progressive', name: '進行形', level: 'planned' },
          { id: 'perfect', name: '完了形', level: 'planned' },
          { id: 'modal', name: '助動詞', level: 'planned' },
        ],
      },
      {
        id: 'Y1_C3',
        title: '表現の幅を広げる',
        topics: [
          { id: 'infinitive-3', name: '不定詞 (3用法)', level: 'planned' },
          { id: 'gerund', name: '動名詞', level: 'planned' },
          { id: 'passive', name: '受動態', level: 'planned' },
        ],
      },
      {
        id: 'Y1_C4',
        title: '文の情報量を増やす',
        topics: [
          { id: 'participle', name: '分詞', level: 'planned' },
          {
            id: 'relative-pronoun-subj-obj',
            name: '関係代名詞 (主格・目的格)',
            level: 'planned',
          },
        ],
      },
    ],
  },
  year2: {
    title: '高校2年 (DLC予定)',
    chapters: [],
  },
  year3: {
    title: '高校3年 (DLC予定)',
    chapters: [],
  },
}

export function getChapterSyllabus(yearKey, chapterId) {
  const year = grammarSyllabus[yearKey]
  if (!year) return null
  return year.chapters.find((chapter) => chapter.id === chapterId) ?? null
}
