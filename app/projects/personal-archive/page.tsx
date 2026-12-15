import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./story.module.css";

export const metadata: Metadata = {
  title: "从一行报错到极夜短波站 | 毒某人Poison",
  description: "我的个人网站开发经历。用 Next.js 搭好第一版，画出雪夜里的电台，接入 Obsidian 笔记和 B 站创作数据。",
};

export default function PersonalArchive() {
  return (
    <div className="site-shell">
      <main className={`frame ${styles.story}`}>
        <nav className={styles.nav} aria-label="项目导航">
          <Link href="/#projects">← 返回项目与实验</Link>
          <span lang="en">WEB / DESIGN</span>
        </nav>
        <article>
          <header className={styles.header}>
            <p lang="en">Personal <em>Archive</em></p>
            <h1>从一行报错到极夜短波站</h1>
            <p className={styles.byline}>毒某人Poison　/　个人网站开发经历</p>
          </header>

          <p className={styles.lead}>
            我一直觉得，学计算机总得试一次搭自己的网页。最初的理由很简单，能在浏览器里敲下一个地址，看到一整页由自己决定的东西，光想想就很酷。
          </p>

          <section>
            <h2>第一行代码之前，先认识了 EPERM</h2>
            <p>
              第一次运行 <code>create-next-app</code>，终端刷出长长一串红字。开头的 <code>FetchError</code> 让我以为是下载失败。再往下看，连错误日志都没能写进去，两处报错指向了同一个缓存目录。
            </p>
            <p>
              npm 把缓存放在了 Windows 的 <code>Program Files</code> 下面，当前用户写不进去。后来给这个项目安装 Markdown 依赖时，我用 <code>--cache</code> 把缓存指向可写的临时目录，安装就通过了。现在再遇到这种报错，我会先找出失败的那一步究竟在读写哪个文件。
            </p>
          </section>

          <section>
            <h2>我想放大导航，差点丢了 <em lang="en">useful</em></h2>
            <p>
              第一版主页有几处小字读起来很费劲。调整字号时，标题里我最喜欢的那个斜体单词也跟着变了。把它换回来之后，我才看清楚，夹在两行粗体大写字母之间的这一笔，决定了整个首屏的节奏。
            </p>
            <p>
              现在标题的两行大写字用 Barlow Condensed，中间的 <em lang="en">useful</em> 单独用 Georgia 斜体。导航和按钮可以独立放大，正文用思源黑体的简体中文版 Noto Sans SC。写技术笔记时，我还是习惯用中文把事情讲清楚。
            </p>
          </section>

          <section>
            <h2>把天线放进一场雪里</h2>
            <p>
              我喜欢《Z.A.T.O.》里的冬天。翻看原画集和场景图时，我留意到蓝灰色的板楼、积雪压低的天际线，还有封面上像信号干扰一样的紫红波纹。它们给了首页右侧那座电台一个具体的地点。
            </p>
            <div className={styles.plates}>
              <figure>
                <div className={styles.picture}>
                  <Image src="/shortwave-station.webp" width={1200} height={1180}
                    alt="早期的暖色电台插画，橙色天空中画着规则的同心波纹" unoptimized />
                </div>
                <figcaption>01　暖色初稿 · 天线与电波</figcaption>
              </figure>
              <figure>
                <div className={`${styles.picture} ${styles.polar}`}>
                  <Image src="/polar-shortwave.webp" width={1200} height={1180}
                    alt="现在的极夜短波站，雪中的板楼和发射塔上方浮着青绿极光" unoptimized />
                </div>
                <figcaption>02　首页定稿 · 极夜短波站</figcaption>
              </figure>
            </div>
            <p>
              暖色初稿里，塔顶发出一圈圈整齐的波纹。新版里我留下了塔灯，把波纹画得断断续续，在楼顶铺了一层雪。极光单独做成透明图层，这样就能调亮夜空，又不盖住塔顶那一点光。
            </p>
          </section>

          <section>
            <h2>用自己的笔记换掉示例文章</h2>
            <p>
              首页跑起来后，最让我惦记的是「技术日志」里的三篇示例。平时我已经在 Obsidian 里写了不少东西，于是选了五篇做第一批文章，内容从 Python 列表推导式到 MNIST 手写数字识别。
            </p>
            <p>
              <Link href="/journal/opencv-image-basics">OpenCV 那篇</Link>里有一张解释双阈值的配图。Obsidian 能认出图片的文件名，换到网页上就得给它一个能访问的地址。我把配图一起带过来，给每篇 Markdown 笔记分配独立网址，再让宽表格在手机上单独横向滚动。
            </p>
          </section>

          <section>
            <h2>最后，给直播留一个位置</h2>
            <p>
              除了做计算机视觉实验，我还在 B 站兼职做主播。把个人空间链接放进简介后，我又想让访客在这里直接看到粉丝数、获赞数和播放量。
            </p>
            <p>
              对接时遇到了一个容易忽略的细节。播放量接口报告请求成功，返回的数据却是空的。要是把缺失值直接写成零，访客就会以为所有视频都没人看过。
            </p>
            <p>
              所以我让页面每分钟检查一次公开数据。能取到的数字会更新，暂时缺失的保留上次记录，手动填入的数字也会标明来源。写到这里，当初想搭的个人网页终于有了我每天都在做的事。
            </p>
          </section>
        </article>
        <nav className={styles.nav} aria-label="继续浏览">
          <Link href="/#journal">读技术日志 ↗</Link>
          <Link href="/#profile">看我的 B 站数据 ↗</Link>
        </nav>
      </main>
    </div>
  );
}
