import likelihood from "@/content/journal/likelihood.md";
import mnistNeuralNetwork from "@/content/journal/mnist-neural-network.md";
import opencvImageBasics from "@/content/journal/opencv-image-basics.md";
import pythonExceptions from "@/content/journal/python-exceptions.md";
import pythonListComprehensions from "@/content/journal/python-list-comprehensions.md";

export const journalEntries = [
  { slug: "opencv-image-basics", title: "OpenCV 图像操作基础", category: "计算机视觉" },
  { slug: "mnist-neural-network", title: "MNIST 手写数字识别笔记", category: "计算机视觉" },
  { slug: "likelihood", title: "似然小笔记", category: "机器学习" },
  { slug: "python-list-comprehensions", title: "Python 列表推导式", category: "Python" },
  { slug: "python-exceptions", title: "Python 异常处理", category: "Python" },
] as const;

const journalMarkdown: Record<(typeof journalEntries)[number]["slug"], string> = {
  "opencv-image-basics": opencvImageBasics,
  "mnist-neural-network": mnistNeuralNetwork,
  likelihood,
  "python-list-comprehensions": pythonListComprehensions,
  "python-exceptions": pythonExceptions,
};

export function getJournalEntry(slug: string) {
  const entry = journalEntries.find((candidate) => candidate.slug === slug);
  if (!entry) return undefined;

  return { ...entry, markdown: journalMarkdown[entry.slug] };
}

