import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { getJournalEntry, journalEntries } from "@/app/lib/journal";

type JournalPageProps = {
  params: Promise<{ slug: string }>;
};

const markdownComponents: Components = {
  table: ({ children }) => (
    <div className="journal-table-scroll" role="region" aria-label="笔记表格" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
};

export function generateStaticParams() {
  return journalEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: JournalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);

  if (!entry) notFound();

  return {
    title: `${entry.title} | 毒某人Poison`,
    description: `毒某人Poison 的${entry.category}技术笔记。`,
  };
}

export default async function JournalPage({ params }: JournalPageProps) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);

  if (!entry) notFound();

  return (
    <div className="site-shell">
      <main className="journal-article frame">
        <div className="journal-top">
          <Link className="journal-article-back" href="/#journal">
            <span aria-hidden="true">←</span> 返回技术日志
          </Link>
          <span className="journal-top-label" lang="ru">ЖУРНАЛ / JOURNAL</span>
        </div>
        <article aria-labelledby="journal-article-title">
          <header className="journal-article-header">
            <p className="journal-article-category">{entry.category}</p>
            <h1 id="journal-article-title">{entry.title}</h1>
          </header>
          <div className="journal-markdown">
            <Markdown components={markdownComponents} remarkPlugins={[remarkGfm]} skipHtml>
              {entry.markdown}
            </Markdown>
          </div>
        </article>
      </main>
    </div>
  );
}

