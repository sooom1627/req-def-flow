export const NOTE_META = {
  productName: "インタラクティブノート",
  title: "上流工程を、操作しながら学ぶ",
  subtitle:
    "企画からシステム要件まで、5フェーズで体験。前の成果物を次の入力にしながら、開発へ渡せる形に整理します。",
  duration: "約15分",
  phases: "5フェーズ",
  audience: "新任PO・業務側向け",
  sampleNote:
    "このノートで学ぶのは開発の進め方です。下の題材は流れを体験するための例で、自分が作る対象ではありません。",
  valueProps: [
    "前フェーズの成果物が、次フェーズの入力になる一本線を体感できる",
    "ブループリントや画面比較など、実務に近い操作で手を動かす",
    "完了後は要件定義書形式で振り返り、学びを定着させる",
  ],
} as const;

export const NOTE_TRACE_LAYERS = [
  { layer: "目標", hint: "KPI" },
  { layer: "課題", hint: "現状のつまずき" },
  { layer: "論点", hint: "画面の選び方" },
  { layer: "画面", hint: "モックアップ" },
  { layer: "ルール", hint: "システム要件" },
] as const;

export const NOTE_LEARNING_FLOW = [
  { step: "1", phase: "企画", desc: "As Is から課題を定義" },
  { step: "2", phase: "要件①", desc: "あるべき姿を書き切る" },
  { step: "3", phase: "要件②", desc: "論点を比較して決める" },
  { step: "4", phase: "デザイン", desc: "選んだ方針を具体化" },
  { step: "5", phase: "システム要件", desc: "ルールを一本線につなぐ" },
] as const;
