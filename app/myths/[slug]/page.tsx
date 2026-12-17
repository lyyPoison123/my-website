import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getMythEntry, mythEntries } from "@/app/lib/myths";

type MythPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return mythEntries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: MythPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getMythEntry(slug);
  if (!entry) notFound();

  return {
    title: `${entry.title} | 迷思 | 毒某人Poison`,
    description: `毒某人Poison 的日常感悟：${entry.title}`,
  };
}

export default async function MythArticlePage({ params }: MythPageProps) {
  const { slug } = await params;
  const entry = getMythEntry(slug);
  if (!entry) notFound();

  return (
    <div className="site-shell">
      <main className="journal-article frame">
        <div className="journal-top">
          <Link className="journal-article-back" href="/myths">
            <span aria-hidden="true">←</span> 返回迷思
          </Link>
          <span className="journal-top-label" lang="ru">МЫСЛИ / MYTHS</span>
        </div>
        <article aria-labelledby="myth-article-title">
          <header className="journal-article-header">
            <p className="journal-article-category">{entry.category} · {entry.date}</p>
            <h1 id="myth-article-title">{entry.title}</h1>
          </header>
          <div className="journal-markdown">
            <Markdown remarkPlugins={[remarkGfm]} skipHtml>{entry.markdown}</Markdown>
          </div>
        </article>
      </main>
    </div>
  );
}
