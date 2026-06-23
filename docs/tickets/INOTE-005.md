# INOTE-005: フェーズ間の「前の成果物」表示を追加

| 項目 | 内容 |
|------|------|
| 優先度 | High |
| カテゴリ | 体験フロー |

## ユーザーストーリー

次のフェーズに進んだユーザーとして、前のフェーズで決まったことがフェーズ冒頭に表示されていてほしい。なぜなら、「前の成果物が次の入力になる」がこのノートの核心的な学びであり、それを視覚的に体験できないと教育効果が半減するから。

## 現状の問題

- 各フェーズは独立して表示され、前フェーズの成果物との接続が見えない
- 「前の成果物が次の入力になる」はコンセプトとして掲げられているが、UIで体現されていない
- 完了フェーズは折りたたまれるため、前の成果を参照するにはスクロールして「見返す」を押す必要がある

## 受け入れ条件

- [ ] 要件①フェーズ冒頭に「企画で定まった課題」ボックスが表示される（課題テンプレートの埋まった文章）
- [ ] 要件②フェーズ冒頭に「要件①で立った論点」ボックスが表示される（論点一覧）
- [ ] デザインモックフェーズ冒頭に「要件②で決定したこと」ボックスが表示される（各論点の選択結果）
- [ ] システム要件フェーズ冒頭に「デザインモックの概要」ボックスが表示される
- [ ] ボックスは控えめなスタイル（paper色背景 + 左ボーダー）で、メインコンテンツの邪魔にならない
- [ ] ボックス内のテキストはユーザーの操作結果に基づく動的な値である

## 対象ファイル

- `src/features/interactive-note/components/phase-shell.tsx`（前フェーズ成果物ボックスの表示枠）
- `src/features/interactive-note/context/note-state-context.tsx`（前フェーズの成果データ取得）
- `src/features/interactive-note/components/phases/write-blueprint-phase.tsx`
- `src/features/interactive-note/components/phases/resolve-issues-phase.tsx`
- `src/features/interactive-note/components/phases/mockup-phase.tsx`
- `src/features/interactive-note/components/phases/rules-phase.tsx`
