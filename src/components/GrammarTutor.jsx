function GrammarTutor({ panel, onClose }) {
  if (!panel) return null

  return (
    <section className="rounded-xl border border-sky-200/50 bg-slate-950/90 p-5 text-left text-slate-100 shadow-xl">
      <h3 className="mb-3 text-lg font-bold text-sky-300">{panel.title}</h3>
      <p className="mb-4 leading-relaxed text-slate-200">{panel.body}</p>

      {panel.examples?.length ? (
        <div className="space-y-2 rounded-lg bg-slate-900/80 p-3 text-sm">
          <p className="font-semibold text-slate-100">例文</p>
          {panel.examples.map((example) => (
            <div key={example.en} className="rounded-md bg-slate-800/70 px-3 py-2">
              <p className="font-medium text-sky-200">{example.en}</p>
              <p className="text-slate-300">{example.ja}</p>
            </div>
          ))}
        </div>
      ) : null}

      <button
        type="button"
        onClick={onClose}
        className="mt-4 rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"
      >
        解説を閉じる
      </button>
    </section>
  )
}

export default GrammarTutor
