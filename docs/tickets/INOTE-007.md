# INOTE-007: 全フェーズ完了サマリー画面を追加

| 項目 | 内容 |
|------|------|
| 優先度 | Medium |
| カテゴリ | UI・デザイン |

## ユーザーストーリー

全フェーズを完了したユーザーとして、学習全体を振り返れるサマリー画面を見たい。なぜなら、一本線（目標→課題→論点→画面→ルール）が最初から最後まで繋がっていることを俯瞰で確認することが、最大の学びになるから。

## 現状の問題

- ルールフェーズの「完了」ボタンを押しても、特に何も表示されない
- 5フェーズを通じた学びの全体像を振り返る手段がない
- 学習体験の「締めくくり」がなく、達成感が得られない

## 受け入れ条件

- [ ] 最終フェーズ完了後、サマリー画面が表示される
- [ ] 一本線の全体俯瞰が表示される（目標 → 課題 → 論点 → 画面 → ルール、各段階にユーザーが入力/選択した値）
- [ ] 「お疲れさまでした」等の締めくくりメッセージがある
- [ ] 「最初からやり直す」ボタンがある（INOTE-001の確認ダイアログ付き）
- [ ] サマリー画面は `/note/[caseId]/complete` の独立ルートとして表示される（ページ遷移）

## 対象ファイル

- 新規: `src/features/interactive-note/components/completion-summary.tsx`
- `app/note/[caseId]/complete/page.tsx`（完了サマリー）
- `src/features/interactive-note/components/complete-page-view.tsx`
- `src/features/interactive-note/context/note-state-context.tsx`（全完了状態の判定）
