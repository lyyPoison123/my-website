import Image from "next/image";
import Link from "next/link";
import BilibiliStatsPanel from "./bilibili-stats";
import { journalEntries } from "./lib/journal";

const publicEmail = "3320723743@qq.com";

const practiceAreas = [
  "Linux",
  "网页开发",
  "人脸识别",
  "软件开发",
  "嵌入式系统设计",
  "实例分割",
  "高空仓储管理",
];

const projects = [
  {
    number: "01",
    type: "COMPUTER VISION",
    title: "Object Detection Lab",
    description:
      "记录我在 YOLO、数据集设计和机器视觉方面的实验过程，整理每一次训练与复盘。",
    status: "进行中",
    tags: ["Python", "CUDA", "YOLO"],
  },
  {
    number: "02",
    type: "SYSTEMS",
    title: "Linux Field Notes",
    description: "整理命令行、远程训练机和 Linux 环境配置的实践笔记。",
    status: "整理中",
    tags: ["Linux", "SSH", "CLI"],
  },
  {
    number: "03",
    type: "WEB / DESIGN",
    title: "Personal Archive",
    description: "从 npm 报错到极夜短波站，我把 Obsidian 笔记和 B 站创作数据放进了自己的主页。",
    status: "持续更新",
    href: "/projects/personal-archive",
    tags: ["Next.js", "TypeScript", "CSS"],
  },
];

function PoisonWordmark() {
  return (
    <span className="poison-wordmark gradient-text">
      毒某人<em lang="en">Poison</em>
    </span>
  );
}

export default function Home() {
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">跳到正文</a>

      <header className="site-header frame">
        <a className="brand" href="#top" aria-label="毒某人Poison 个人档案首页">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="brand-copy">
            <strong><PoisonWordmark /></strong>
            <small lang="ru">ЛИЧНЫЙ АРХИВ</small>
          </span>
        </a>

        <nav className="nav" aria-label="主导航" lang="en">
          <a href="#projects">Projects</a>
          <a href="#profile">Profile</a>
          <a href="#journal">Journal</a>
          <a href="#contact">Contact <span aria-hidden="true">↘</span></a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero frame" aria-labelledby="home-title">
          <div className="hero-copy">
            <h1 id="home-title" lang="en">
              <span>Building</span>
              <em>useful</em>
              <span>things.</span>
            </h1>
            <p className="hero-intro">
              我是一名计算机专业学生，正在学习计算机视觉。这里收录我的项目、实验和技术笔记。
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                浏览项目 <span aria-hidden="true">↘</span>
              </a>
              <a className="button button-secondary" href="#journal">
                查看日志 <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>

          <figure className="hero-illustration">
            <div className="hero-picture">
              <Image
                src="/polar-shortwave.webp"
                alt="雪夜的短波电台，青绿色极光划过塔顶，紫红色电波在雪中的住宅楼上方扩散。"
                width={1200}
                height={1180}
                loading="eager"
                unoptimized
              />
              <span className="hero-snow" aria-hidden="true" />
            </div>
            <figcaption>
              <span>极夜短波站</span>
              <span className="signal-crest" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i />
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="section projects-section frame" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">项目与实验</h2>
            <span className="section-label" lang="ru">ПРОЕКТЫ</span>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-meta">
                  <p className="project-type" lang="en">{project.type}</p>
                  <span className="project-status">
                    <i aria-hidden="true" />
                    {project.status}
                  </span>
                </div>
                <h3 lang="en">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                {project.href && (
                  <Link className="project-story-link" href={project.href}>
                    阅读开发经历 <span aria-hidden="true">↗</span>
                  </Link>
                )}
                <ul className="tag-row" aria-label="技术栈">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="archive-grid frame">
          <section className="section profile-section" id="profile" aria-labelledby="profile-title">
            <div className="section-heading">
              <h2 id="profile-title">关于我</h2>
              <span className="section-label" lang="ru">ПРОФИЛЬ</span>
            </div>
            <p className="profile-name"><PoisonWordmark /></p>
            <p className="profile-statement">
              我是计算机专业学生，也是一名兼职自媒体主播。在这里写技术笔记，在 B 站做直播。
            </p>
            <dl className="profile-data">
              <div><dt>学习方向</dt><dd>计算机视觉</dd></div>
              <div className="practice-data">
                <dt>实践领域</dt>
                <dd>
                  <ul className="practice-list" role="list">
                    {practiceAreas.map((area) => <li key={area}>{area}</li>)}
                  </ul>
                </dd>
              </div>
            </dl>
            <BilibiliStatsPanel />
          </section>

          <section className="section journal-section" id="journal" aria-labelledby="journal-title">
            <div className="section-heading">
              <h2 id="journal-title">技术日志</h2>
              <span className="section-label" lang="ru">ЖУРНАЛ</span>
            </div>
            <ul className="journal-list" role="list">
              {journalEntries.map((entry) => (
                <li className="journal-entry" key={entry.slug}>
                  <Link className="journal-link" href={`/journal/${entry.slug}`}>
                    <span className="journal-category">{entry.category}</span>
                    <strong>{entry.title}</strong>
                    <span className="journal-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="contact-section frame" id="contact" aria-labelledby="contact-title">
          <h2 className="contact-title gradient-text" id="contact-title" lang="en">
            Send Me a <em>Signal</em>
          </h2>
          <p>如果你有有趣的问题、合作想法，或者只是想聊聊技术，欢迎联系我。</p>
          <a className="contact-email" href={`mailto:${publicEmail}`}>
            {publicEmail}<span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="footer frame">
        <span lang="en">Personal Archive / © 2026</span>
        <a href="#top">回到顶部 <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}
