import { readFileSync } from "node:fs";
import { join } from "node:path";

export const journalEntries = [
  { slug: "opencv-image-basics", title: "OpenCV 图像操作基础", category: "计算机视觉" },
  { slug: "mnist-neural-network", title: "MNIST 手写数字识别笔记", category: "计算机视觉" },
  { slug: "likelihood", title: "似然小笔记", category: "机器学习" },
  { slug: "python-list-comprehensions", title: "Python 列表推导式", category: "Python" },
  { slug: "python-exceptions", title: "Python 异常处理", category: "Python" },
] as const;

export function getJournalEntry(slug: string) {
  const entry = journalEntries.find((candidate) => candidate.slug === slug);
  if (!entry) return undefined;

  const markdown = readFileSync(
    join(process.cwd(), "content", "journal", `${entry.slug}.md`),
    "utf8",
  );

  return { ...entry, markdown };
}
