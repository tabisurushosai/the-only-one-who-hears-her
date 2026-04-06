# 引き継ぎ: The Only One Who Hears Her（英語ノベル＋ドリル）

最終更新: 2026-04-07（エージェント向けメモ）

## プロジェクト概要

- **技術**: React 19 + Vite 8 + Tailwind CSS 4
- **パス**: `english-love-game/the-only-one-who-hears-her`（本リポジトリのルート＝このフォルダをそのままデプロイ）
- **目的**: 高校英語を題材にしたビジュアルノベル。日常会話の英語選択肢 → 解説（GrammarTutor）。Topics からドリル可能。

## 重要な実装メモ（次エージェント向け）

### クイズ画面のレイアウト順（2026-04-07 時点）

`NovelEngine.jsx` 内、クイズ時の**下パネル**の並びは次の順。

1. プロンプト（「▼ あなたの次の一言は？…」）
2. **選択肢ボタン**
3. **「この場面の会話」** — `findPrecedingQuizDialogue` で拾った Alice / 主人公の直前セリフ（水色・藍の枠）
4. 判定・Topics 連動メッセージ（該当時）

**未着手（プロダクト要望）**: 画面上部の**ステージ＋正方形立ち絵**とは別に、テキストパネル側でも「アリスの状態行」（正方形サムネ＋タイトル＋好感度を1行）を、**上記「この場面の会話」ブロックのさらに下**に置く案が出ている。現状はヘッダーに好感度のみ。重複表示になるのでデザイン要調整。

### 好感度と裏スコア

- 表示は **「好感度」**（ヘッダー1行）。
- クイズの `resultLabel`（perfect/good/bad）から **裏 raw スコア**を加算し、`scenarioY1Full.scoring` の `displayPerRaw` 倍で好感度に反映。`branchRawThreshold` と `nextStepByAffection.scoreThreshold` で中盤分岐。
- セーブキー: `localStorage` の `the_only_one_save_v2`（`quizRawScore` 含む）。

### 画像

- 背景: `public/assets/images/bg_*.png`（`bg_classroom` 等）
- 立ち絵: `public/assets/images/alice_{expression}.png`（小文字）。`surprised` / `sad` が無い場合は `idle` にフォールバック（`CharacterPortrait`）。
- 表示枠: ステージ右列の **正方形**（`aspect-square w-[min(100%,22rem)]`）。**素材は 1:1 推奨**（目安 352px 表示〜）。

### 解説のスクロール

- GrammarTutor は **固定オーバーレイ**内だけ `overflow-y-auto`。メイン画面のスクロールは極力抑える方針。

### シナリオ

- 通年: `src/data/scenario_Y1_FULL.js`（クイズ多数・地の文は週／数日単位のつなぎ）。
- 章1: `src/data/scenario_Y1_C1.js`
- 切替: `src/data/scenario.js` の `getScenario`

### Topics ドリル

- `src/data/topicDrills.js` の `TOPIC_BANKS`（t001〜 拡張中）。`chapter1MasterTopics.js` と ID 対応。

## Git / Vercel（チームで見られるようにする）

### 新しい URL について

**このドキュメントだけでは Vercel の URL は発行できない。** 初回デプロイ後に Vercel が付与する。

- 形式: `https://<プロジェクト名>.vercel.app`
- 本リポジトリを GitHub（等）に push → Vercel で **Import Project** → Root Directory をこのプロジェクトルートに指定 → Deploy。

### 手順メモ

1. このフォルダで `git init`（未実施なら）→ remote 追加 → push。
2. [vercel.com](https://vercel.com) にログイン → Add New Project → リポジトリ選択。
3. Framework Preset: **Vite**（自動検出されることが多い）。`vercel.json` に `buildCommand` / `outputDirectory: dist` / SPA 用 `rewrites` あり。
4. デプロイ完了後、ダッシュボードの **Domains** に表示される URL をチームに共有。カスタムドメインもここで追加可能。

### ローカル確認

```bash
npm install
npm run dev
npm run build && npm run preview
```

## 触ると壊れやすいところ

- `NovelEngine.jsx` の `getPublicAssetUrl`（`BASE_URL` / `file://` 対応）— 相対パス解決。
- `scenario_Y1_FULL.js` の分岐 ID（`after_6_high` / `after_6_low` → `scene_dec_1` など）。

## 関連ファイル一覧（短縮）

| 役割 | パス |
|------|------|
| メイン UI | `src/components/NovelEngine.jsx` |
| 解説パネル | `src/components/GrammarTutor.jsx` |
| エントリ | `src/App.js`, `src/main.jsx` |
| Vercel | `vercel.json` |

---

以降の作業ログはコミットメッセージまたは Issue に残すと引き継ぎが楽です。
