import chatRaw from "@/src/features/interactive-note/content/cases/chat.json";
import ecRaw from "@/src/features/interactive-note/content/cases/ec.json";
import mediaRaw from "@/src/features/interactive-note/content/cases/media.json";
import onlineLearningRaw from "@/src/features/interactive-note/content/cases/online-learning.json";

export type CaseId = "online-learning" | "ec" | "chat" | "media";

export type CaseCatalogEntry = {
  id: CaseId;
  name: string;
  theme: string;
  overview: string;
  tagline: string;
};

export const CASE_CATALOG: CaseCatalogEntry[] = [
  {
    id: "online-learning",
    name: "オンライン学習サービス",
    theme: "受講完了率の向上",
    overview:
      "学習者が講座を探し、動画などの教材をオンラインで受講するサービス。",
    tagline: "受講が最後まで続かず、途中で離脱されてしまう",
  },
  {
    id: "ec",
    name: "ECサイト",
    theme: "カテゴリ表記の最適化",
    overview: "ユーザーが商品を探し、オンラインで購入するサービス。",
    tagline: "カテゴリから探す人が、買う前に離脱してしまう",
  },
  {
    id: "chat",
    name: "カスタマーサポートチャット",
    theme: "案内の期待値調整",
    overview: "ユーザーがチャットで問い合わせ・相談をするサービス。",
    tagline: "チャットを入れても、購入の後押しにつながらない",
  },
  {
    id: "media",
    name: "ニュース・メディアアプリ",
    theme: "情報表示のユーザー最適化",
    overview: "ユーザーが関心のある記事や情報を読むメディアサービス。",
    tagline: "記事が続けて読まれず、すぐ離脱されてしまう",
  },
];

const CASE_RAW_MAP: Record<CaseId, unknown> = {
  "online-learning": onlineLearningRaw,
  ec: ecRaw,
  chat: chatRaw,
  media: mediaRaw,
};

export function getCaseRawContent(caseId: CaseId): unknown {
  const raw = CASE_RAW_MAP[caseId];
  if (!raw) {
    throw new Error(`Unknown case id: ${caseId}`);
  }
  return raw;
}

export function isCaseId(value: string): value is CaseId {
  return value in CASE_RAW_MAP;
}
