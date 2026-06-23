# インタラクティブノート — レイアウト設計

> 対象: インタラクティブノート（上流の歩き方）
> 版: 1.0
> 作成日: 2026-06-23

## 概要

インタラクティブノートは **Progate 風の2カラム分離レイアウト** を採用する。

| 列 | 役割 | 利用者の行動 |
|----|------|-------------|
| 左（Text） | 読む・理解する | フェーズの目的、ステップ一覧、進捗を確認する |
| 右（Panel） | 触る・操作する | ブループリント、選択肢、入力フォームなどを操作する |

左に説明を固定し、右に操作 UI を置くことで、「何をすべきか」と「今やること」を同時に見せる。

### コンポーネント階層

```
app/layout.tsx
└── NoteAppShell
    └── AppShell (h-screen, bg-canvas)
        └── InteractiveNote
            └── SplitLayout
                ├── SplitLayout.Text
                └── SplitLayout.Panel
```

入口は [`app/layout.tsx`](../app/layout.tsx) → [`NoteAppShell`](../src/features/interactive-note/components/note-app-shell.tsx) → [`InteractiveNote`](../src/features/interactive-note/components/interactive-note.tsx)。

```mermaid
flowchart TB
  subgraph shell [AppShell]
    subgraph split [SplitLayout]
      TextCol["SplitLayout.Text\n文言・進捗・フェーズ一覧"]
      PanelCol["SplitLayout.Panel\nアクティブフェーズの操作UI"]
    end
  end
  TextCol --> PhaseShell
  PanelCol --> ActivePhasePanel
  ActivePhasePanel --> PhaseViews["PhaseView slot=panel"]
  PhaseShell --> PhaseViewsText["PhaseView slot=text"]
```

## 画面構造

`html` / `body` は `h-full overflow-hidden` でビューポート全体を占有する。各列が独立して縦スクロールする。

```
html/body (h-full, overflow-hidden)
└── AppShell (h-screen, bg-canvas)
    └── SplitLayout (flex h-full, max-md:flex-col)
        ├── SplitLayout.Text  … 左50% / モバイルは上段
        │   ├── ProductPreamble + ResetButton
        │   ├── IntroBanner
        │   ├── PhaseStepper（水平フェーズナビ）
        │   └── phases[] × slot="text" + CompletionSummary
        └── SplitLayout.Panel … 右50% / モバイルは下段
            └── ActivePhasePanel → active（または done+展開）フェーズのみ slot="panel"
```

### Text 列の内容

[`InteractiveNote`](../src/features/interactive-note/components/interactive-note.tsx) の `SplitLayout.Text` 内に、上から次の順で配置する。

1. **ProductPreamble** — タイトル、前提、題材プロダクトの概要
2. **ResetButton** — 右上に配置（Preamble と横並び）
3. **IntroBanner** — ブループリントの平易な説明
4. **PhaseStepper** — 水平フェーズナビ
5. **全フェーズ（`slot="text"`）** — 縦に並ぶ `PhaseShell` ブロック
6. **CompletionSummary** — 全フェーズ完了後に表示

### Panel 列の内容

**アクティブな1フェーズ分のみ** を `slot="panel"` で描画する。該当フェーズがなければ Panel は空（`null`）。

## SplitLayout API

[`split-layout.tsx`](../src/features/interactive-note/components/split-layout.tsx) は compound component として export される。

```tsx
export const SplitLayout = Object.assign(SplitLayoutRoot, { Text, Panel });
```

`SplitLayoutContext` により、Root 配下の `Text` / `Panel` のみが2カラムスタイルを適用する。Context 外では子要素をそのまま返す。

| スロット | 幅・スクロール | 背景・区切り |
|---------|--------------|-------------|
| `SplitLayout` (Root) | `flex h-full max-md:flex-col` | — |
| `SplitLayout.Text` | `w-1/2 shrink-0 overflow-y-auto` | `border-r border-black/6`, `px-6 pt-6 pb-8 md:px-8` |
| `SplitLayout.Panel` | `flex flex-1 items-start overflow-y-auto` | `bg-paper/30`, `px-6 pt-6 pb-8 md:px-8` |

Panel 内の子要素は `sticky top-0 w-full` でラップされ、列スクロール時に Panel コンテンツの先頭が上部に留まる。

## PhaseSlot パターン

[`interactive-note.tsx`](../src/features/interactive-note/components/interactive-note.tsx) で `PhaseSlot = "text" | "panel"` を定義する。

```tsx
export type PhaseSlot = "text" | "panel";
```

各 `*PhaseView` は `slot` を受け取り、列ごとに描画内容を分岐する。

| 列 | 描画タイミング | 主な内容 |
|----|--------------|---------|
| `text` | 全フェーズを常に縦並び | `PhaseShell` 内の説明・ステップ一覧・前フェーズ成果物 |
| `panel` | アクティブ（または done+展開）フェーズのみ | 操作 UI（ブループリント、選択肢、入力等） |

`PhaseShell`（[`phase-shell.tsx`](../src/features/interactive-note/components/phase-shell.tsx)）は **text 列専用** のラッパー。locked / active / done の3状態を持ち、done 時は折りたたみサマリーを表示する。前フェーズ成果物は [`PreviousArtifactBox`](../src/features/interactive-note/components/previous-artifact-box.tsx) で冒頭に挿入される。

### フェーズ別の text / panel 分担

| `kind` | text 列 | panel 列 |
|--------|---------|----------|
| `discovery_loop` | エンジン説明 + アクションステップ一覧 | ナラティブ / ブループリント / 課題パネル |
| `write_blueprint` | ルール + ステップ一覧 | To Be ナラティブ / ブループリント / 書き切り UI |
| `resolve_issues` | ルール + 論点リスト（選択結果付き） | 選択肢グリッド + 実画面スロット |
| `mockup` | 決定結果サマリー（一覧・進捗） | モックプレビュー + 実画面見本スロット |
| `rules` | 一本線トレース表示 | ルール入力フォーム |

## アクティブフェーズと Panel の同期

[`ActivePhasePanel`](../src/features/interactive-note/components/interactive-note.tsx) は、次の条件を満たす **最初の1フェーズ** を Panel に表示する。

```tsx
const visiblePhase = content.phases.find((p) => {
  const status = getPhaseStatus(p.id);
  return status === "active" || (status === "done" && isPhaseExpanded(p.id));
});
```

| 条件 | Panel の挙動 |
|------|-------------|
| `status === "active"` | そのフェーズの panel 内容を表示 |
| `status === "done" && isPhaseExpanded(id)` | 「見返す」展開中のフェーズを Panel に表示 |
| 該当フェーズなし | Panel は空 |

Text 列の **PhaseStepper** または各フェーズの完了操作により、アクティブフェーズが切り替わると Panel 内容も連動して更新される。

PhaseStepper（[`phase-stepper.tsx`](../src/features/interactive-note/components/phase-stepper.tsx)）は Text 列上部の水平ナビ。done フェーズをクリックすると `expandPhase`、active フェーズをクリックすると `setActivePhase` が呼ばれる。

## レスポンシブ

[`split-layout.tsx`](../src/features/interactive-note/components/split-layout.tsx) の Root に `max-md:flex-col` を指定する。

| ブレークポイント | レイアウト |
|----------------|-----------|
| **md 以上**（768px〜） | 左右2カラム。Text は `w-1/2` 固定、Panel は残り幅 |
| **md 未満** | 縦積み（Text 上 → Panel 下）。各列が独立 `overflow-y-auto` |

PhaseStepper は狭い画面向けに、フェーズ名を番号のみ表示する（`hidden sm:inline` / `sm:hidden`）。

## 新規フェーズ追加時のレイアウト指針

1. `*PhaseView` に `slot: PhaseSlot` プロパティを追加する
2. `slot === "panel"` では操作 UI、`slot === "text"` では `PhaseShell` + 説明・ステップ一覧を返す
3. [`interactive-note.tsx`](../src/features/interactive-note/components/interactive-note.tsx) の `renderPhase` switch に `kind` を追加する
4. Panel 側に重い UI（横スクロール図、フォーム、プレビュー）を置き、text 側は読み物・進捗表示に限定する

## 参照ファイル

| ファイル | 役割 |
|---------|------|
| [`app/layout.tsx`](../app/layout.tsx) | ルートレイアウト、`NoteAppShell` のマウント |
| [`app-shell.tsx`](../src/shared/components/layout/app-shell.tsx) | 全画面シェル（`h-screen overflow-hidden`） |
| [`note-app-shell.tsx`](../src/features/interactive-note/components/note-app-shell.tsx) | 状態 Provider + AppShell |
| [`interactive-note.tsx`](../src/features/interactive-note/components/interactive-note.tsx) | SplitLayout 構成、`PhaseSlot`、`ActivePhasePanel` |
| [`split-layout.tsx`](../src/features/interactive-note/components/split-layout.tsx) | 2カラム compound component |
| [`phase-shell.tsx`](../src/features/interactive-note/components/phase-shell.tsx) | text 列フェーズラッパー（locked / active / done） |
| [`phase-stepper.tsx`](../src/features/interactive-note/components/phase-stepper.tsx) | Text 列上部の水平フェーズナビ |
| [`phases/*.tsx`](../src/features/interactive-note/components/phases/) | フェーズ別 `slot` 分岐 |
