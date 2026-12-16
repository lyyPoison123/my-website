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
      "平时折腾 YOLO、理数据集、调参跑训练的记录，踩过的坑和复盘都会随手记下来。",
    status: "进行中",
    tags: ["Python", "CUDA", "YOLO"],
  },
  {
    number: "02",
    type: "SYSTEMS",
    title: "Linux Field Notes",
    description: "常用命令、连远程服务器和配 Linux 环境的备忘，省得下次重装又到处翻教程。",
    status: "整理中",
    tags: ["Linux", "SSH", "CLI"],
  },
  {
    number: "03",
    type: "WEB / DESIGN",
    title: "Personal Archive",
    description: "也就是你现在看到的这个站。从配环境报错一路折腾到现在，顺手把 Obsidian 笔记和 B 站数据也接了进来。",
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
          <a href="#projects"><i aria-hidden="true">01</i>Projects</a>
          <a href="#profile"><i aria-hidden="true">02</i>Profile</a>
          <a href="#journal"><i aria-hidden="true">03</i>Journal</a>
          <a href="#contact"><i aria-hidden="true">04</i>Contact <span aria-hidden="true">↘</span></a>
        </nav>
      </header>

      <div className="ticker frame" aria-hidden="true">
        <span className="ticker-live"><i />RECEIVING · 接收中</span>
        <span className="meter">
          <i /><i /><i /><i /><i /><i /><i /><i /><i />
        </span>
        <span className="ticker-coord">68°58′N / 33°05′E</span>
        <span className="ticker-label" lang="ru">ПОЛЯРНАЯ СТАНЦИЯ</span>
      </div>

      <main id="main-content">
        <section className="hero frame" aria-labelledby="home-title">
          <div className="hero-copy rise">
            <p className="hero-kicker">
              <b>01</b>
              <span>个人主页</span>
              <i aria-hidden="true" />
              <span>计算机视觉 · 学生 · B 站主播</span>
            </p>
            <h1 id="home-title" lang="en">
              <span>Building</span>
              <em>useful</em>
              <span>things.</span>
            </h1>
            <p className="hero-intro">
              你好，我是毒某人Poison，计算机在读，目前在学计算机视觉。这里平时用来放自己折腾的项目和随手记的笔记。
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                看看项目 <span aria-hidden="true">↘</span>
              </a>
              <a className="button button-secondary" href="#journal">
                翻翻笔记 <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>

          <figure className="hero-illustration rise rise-2">
            <div className="hero-plate-head">
              <span>图版 <b>01</b></span>
              <span>POLAR STATION / 雪夜</span>
            </div>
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
              <span className="hero-side" aria-hidden="true">ПОЛЯРНАЯ СТАНЦИЯ · ЗИМА · 2.4 MW</span>
            </div>
            <figcaption>
              <span>极夜短波站 · 天线与雪</span>
              <span className="signal-crest" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i />
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="section projects-section frame" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <span className="section-index">01</span>
            <h2 id="projects-title">项目记录</h2>
            <span className="section-label" lang="ru">ПРОЕКТЫ / PROJECTS</span>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-index" aria-hidden="true">{project.number}</span>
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
                    看看怎么搭的 <span aria-hidden="true">↗</span>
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
              <span className="section-index">02</span>
              <h2 id="profile-title">关于我</h2>
              <span className="section-label" lang="ru">ПРОФИЛЬ</span>
            </div>
            <p className="profile-name"><PoisonWordmark /></p>
            <p className="profile-statement">
              平时一边读书写代码，一边在 B 站兼职做直播。写这个站没什么宏大目标，就是想有个自己的地方，把学过的东西和正在做的事留个档。
            </p>
            <dl className="profile-data">
              <div><dt>目前在学</dt><dd>计算机视觉</dd></div>
              <div className="practice-data">
                <dt>平时接触</dt>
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
              <span className="section-index">03</span>
              <h2 id="journal-title">学习笔记</h2>
              <span className="section-label" lang="ru">ЖУРНАЛ</span>
            </div>
            <ul className="journal-list" role="list">
              {journalEntries.map((entry, index) => (
                <li className="journal-entry" key={entry.slug}>
                  <Link className="journal-link" href={`/journal/${entry.slug}`}>
                    <span className="journal-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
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
          <div className="contact-top">
            <span>04 / CONTACT</span>
            <span>OPEN CHANNEL · 随时来信</span>
          </div>
          <h2 className="contact-title gradient-text" id="contact-title" lang="en">
            Send Me a <em>Signal</em>
          </h2>
          <p>不管是交流技术、聊合作，还是单纯路过想说两句，直接发邮件就行。</p>
          <a className="contact-email" href={`mailto:${publicEmail}`}>
            {publicEmail}<span aria-hidden="true">↗</span>
          </a>
          <p className="contact-note">EMAIL · 看到就会回，不一定秒回</p>
          <span className="contact-mark" aria-hidden="true">СИГНАЛ</span>
        </section>
      </main>

      <footer className="footer frame">
        <span lang="en">Personal Archive / © 2026</span>
        <span className="footer-station" lang="ru">ЛИЧНЫЙ АРХИВ · 极夜短波站</span>
        <a href="#top">回到顶部 <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}
