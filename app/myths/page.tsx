import type { Metadata } from "next";
import Link from "next/link";
import { mythEntries } from "@/app/lib/myths";

export const metadata: Metadata = {
  title: "迷思 | 毒某人Poison",
  description: "日常感悟、零散想法与暂时没有答案的问题。",
};

export default function MythsPage() {
  return (
    <div className="site-shell">
      <main className="journal-article myths-archive frame">
        <div className="journal-top">
          <Link className="journal-article-back" href="/#myths">
            <span aria-hidden="true">←</span> 返回个人档案
          </Link>
          <span className="journal-top-label" lang="ru">МЫСЛИ / MYTHS</span>
        </div>
        <header className="journal-article-header">
          <p className="journal-article-category">PERSONAL FREQUENCY · 个人频率</p>
          <h1>迷思</h1>
          <p className="myths-intro">日常里闪过的念头，值得被认真记下来。</p>
        </header>
        {mythEntries.length > 0 ? (
          <ul className="journal-list myths-list" role="list">
            {mythEntries.map((entry, index) => (
              <li className="journal-entry" key={entry.slug}>
                <Link className="journal-link" href={`/myths/${entry.slug}`}>
                  <span className="journal-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="journal-category">{entry.date}</span>
                  <strong>{entry.title}</strong>
                  <span className="journal-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="myths-empty">
            <span className="myths-empty-mark" aria-hidden="true">∿</span>
            <p>这里暂时安静。</p>
            <span>新的想法整理好后，会在这里发出信号。</span>
          </div>
        )}
      </main>
    </div>
  );
}
