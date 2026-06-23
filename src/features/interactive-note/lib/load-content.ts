import rawContent from "@/src/features/interactive-note/content/content.json";
import {
  contentSchema,
  type Content,
} from "@/src/features/interactive-note/schema/content-schema";

let cachedContent: Content | null = null;

export function loadContent(): Content {
  if (cachedContent) return cachedContent;

  const result = contentSchema.safeParse(rawContent);
  if (!result.success) {
    throw new Error(
      `Invalid content.json: ${result.error.issues.map((i) => i.message).join(", ")}`,
    );
  }

  cachedContent = result.data;
  return cachedContent;
}
