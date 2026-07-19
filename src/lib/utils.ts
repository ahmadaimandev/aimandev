import type { PortableTextBlock } from "@portabletext/react";

export function estimateReadTime(body?: PortableTextBlock[]): string {
  if (!body || body.length === 0) return "3 min read";

  const words = body.reduce((acc: number, block: PortableTextBlock) => {
    if (block._type === "block" && Array.isArray(block.children)) {
      return (
        acc +
        (block.children as { text?: string }[]).reduce(
          (inner: number, child: { text?: string }) =>
            inner + (child.text ? child.text.split(/\s+/).length : 0),
          0
        )
      );
    }
    return acc;
  }, 0);

  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}
