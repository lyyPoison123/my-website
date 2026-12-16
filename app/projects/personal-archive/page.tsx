import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./story.module.css";

export const metadata: Metadata = {
  title: "从 npm 报错到搭完这个站 | 毒某人Poison",
  description: "记一下自己搭个人主页的过程：从配环境报错起步，定下雪夜电台的风格，再把 Obsidian 笔记和 B 站数据接进来。",
};

export default function PersonalArchive() {
  return (
    <div className="site-shell">
      <main className={`frame ${styles.story}`}>
        <nav className={styles.nav} aria-label="项目导航">
          <Link href="/#projects">← 返回项目记录</Link>
          <span lang="en">WEB / DESIGN</span>
        </nav>
        <article>
          <header className={styles.header}>
            <p lang="en">Personal <em>Archive</em></p>
            <h1>从 npm 报错到搭完这个站</h1>
            <p className={styles.byline}>毒某人Poison　/　建站随记</p>
          </header>

          <p className={styles.lead}>
            学计算机的多少都有点想折腾个人主页的念头。原因也没多复杂，就是想在浏览器里敲个网址，打开的是一整页完全按自己想法来的东西，顺便把平时零散的笔记有个地方放。
          </p>

          <section>
            <h2>还没开始写代码，先被 npm 权限拦住了</h2>
            <p>
              刚开始跑 <code>create-next-app</code> 就直接报错了，终端一片红。最前面写着 <code>FetchError</code>，一开始还以为是网不好，翻到下面才发现连错误日志都没写进去——问题出在同一个缓存目录上。
            </p>
            <p>
              查了一下，是 npm 默认把缓存放到了 Windows 的 <code>Program Files</code> 里，当前账号压根没写入权限。后来装 Markdown 依赖的时候，直接加了个 <code>--cache</code> 参数指到有权限的临时目录，立马就过了。折腾完这回也算长了个记性，以后遇到莫名其妙的报错，先看它到底卡在读写哪个路径。
            </p>
          </section>

          <section>
            <h2>改个导航字号，差点把标题的 <em lang="en">useful</em> 改没了</h2>
            <p>
              第一版跑起来之后，导航和几处小字看着实在太费眼，我就顺手把字号往回调大了一点。结果一不留神，连带着把首页大标题里我挺喜欢的那块斜体样式也给冲掉了。好在后来单独拆开调回来了，两行粗体大写夹着中间一个斜体，看着确实顺眼不少。
            </p>
            <p>
              现在标题的两行大写用的是 Barlow Condensed，中间的 <em lang="en">useful</em> 单独留给 Georgia 斜体，导航和按钮的字号各自独立调，正文则是 Noto Sans SC。毕竟平时记笔记还是中文顺手，先把中文看着舒服这件事搞定比较实际。
            </p>
          </section>

          <section>
            <h2>定下雪夜电台的画风</h2>
            <p>
              首页右侧这张图，灵感基本来自我很喜欢的《Z.A.T.O.》。翻场景图和原画的时候，特别喜欢那种蓝灰色的老式板楼、大雪天压得很低的天空，还有封面里带点信号干扰感的紫红色波纹，就想着干脆把站里的电台也做成这个调调。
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
              最早一版其实是暖色调，塔顶画了一圈圈很规整的电波。改成雪夜版之后，保留了塔顶的灯，把波纹改成了断断续续的感觉，楼顶加了积雪；极光则单独拆了一层透明图叠上去，这样提亮夜空的时候不会把塔灯盖死。
            </p>
          </section>

          <section>
            <h2>把 Obsidian 里的笔记搬上来</h2>
            <p>
              页面架子搭好之后，日志栏里还占着三篇假数据，看着总觉得空落落的。平时我基本都在 Obsidian 里记东西，干脆先挑了五篇现成的搬上来充充数，从 Python 基础到 OpenCV、MNIST 都有。
            </p>
            <p>
              搬的时候稍微踩了点小坑：<Link href="/journal/opencv-image-basics">OpenCV 那篇</Link>里插了张讲双阈值的图，在 Obsidian 里直接写文件名就能显示，放到网页里就得改成公开的静态路径。顺手把配图都整理了过来，给每篇 Markdown 配了单独的路由，又给宽表格加了横向滚动，免得在手机上看把页面撑歪。
            </p>
          </section>

          <section>
            <h2>顺手接上 B 站数据</h2>
            <p>
              平时除了写代码做实验，我也在 B 站兼职直播。既然都放了主页链接，就顺便把粉丝数、获赞和播放量也接过来展示一下。
            </p>
            <p>
              调接口的时候碰到一个挺坑的情况：播放量接口明明返回请求成功，里面的字段却是空的。如果直接按 0 显示，路过的人大概会以为我发的视频一个播放都没有。
            </p>
            <p>
              最后改成页面每分钟拉一次公开数据，拿得到的就实时更新，没拿到就先留着上一次的数据，实在取不到就用我手动填的兜底数字，旁边标一下来源。折腾完这一圈，这个站总算不像个空壳模板，有点自己日常的味道了。
            </p>
          </section>
        </article>
        <nav className={styles.nav} aria-label="继续浏览">
          <Link href="/#journal">看看学习笔记 ↗</Link>
          <Link href="/#profile">看我的 B 站数据 ↗</Link>
        </nav>
      </main>
    </div>
  );
}
