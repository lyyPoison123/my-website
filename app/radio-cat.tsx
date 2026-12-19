import styles from "./radio-player.module.css";

export default function RadioCat({ dancing, external }: { dancing: boolean; external: boolean }) {
  return (
    <div className={styles.catShelf} data-dancing={dancing}>
      <div className={styles.catCopy}>
        <span className={styles.micro} lang="en">NIGHT SHIFT · 01</span>
        <span>{dancing ? "值班猫正在跳舞" : "值班猫睡着了"}</span>
      </div>
      <svg className={styles.cat} viewBox="0 0 48 35" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="#080e13" opacity=".6" d="M4 29h40v2H4zM8 31h32v1H8z" />
        <g className={styles.sleep}>
          <g className={styles.breath}>
            <path fill="#080c13" d="M5 26h2v-3h3v-3h4v-3h5v-1h7v2h4v-6h3v2h5v-2h3v7h2v6h-2v3H10v-1H5z" />
            <path fill="#222839" d="M10 23h4v-4h5v-2h7v2h5v-4h2v2h5v-2h2v5h2v4h-2v2H11v-1H8v-2z" />
            <path fill="#141824" d="M9 24h6v-1h7v2h6v-3h4v-3h7v2h2v3h-2v2H12v-1H9z" />
            <path fill="#343b50" d="M15 19h5v-1h6v1h3v1h-9v1h-4zM10 25h8v1h-8z" />
            <path fill="#775066" d="M32 15h1v2h-1zM39 15h1v2h-1z" />
            <path fill="#69718c" d="M32 22h3v1h-3zM37 22h3v1h-3z" />
            <path fill="#d58b96" d="M35 24h2v1h-2z" />
            <path fill="#444c66" d="M25 26h5v1h-5zM35 26h5v1h-5z" />
          </g>
          <path className={styles.dream} fill="#86a6aa" d="M35 7h4v1h-1v1h-1v1h2v1h-4v-1h1V9h1V8h-2zM41 2h5v1h-1v1h-1v1h-1v1h3v1h-5V6h1V5h1V4h1V3h-3z" />
        </g>
        <g className={styles.dance}>
          <g className={styles.catBounce}>
            <path fill="#0a0d15" d="M29 23h7v-3h2v-5h3v7h-2v3h-4v2h-6zM15 8h3v2h4V9h6v1h3V8h3v8h2v6h-4v7H17v-7h-4v-6h2z" />
            <path fill="#252c40" d="M16 10h2v2h4v-1h6v1h3v-2h2v7h2v4h-4v5H18v-5h-4v-4h2z" />
            <path fill="#151926" d="M18 20h4v1h6v-1h4v2h-2v5h-4v-2h-4v2h-4z" />
            <path fill="#854f67" d="M17 11h1v3h-1zM31 11h1v3h-1z" />
            <path fill="#edc45d" d="M17 16h5v3h-4v-1h-1zM28 16h5v2h-1v1h-4z" />
            <path fill="#362c20" d="M20 16h1v3h-1zM29 16h1v3h-1z" />
            <path fill="#fff1a5" d="M18 16h1v1h-1zM31 16h1v1h-1z" />
            <path fill="#dd9aa4" d="M24 19h2v1h-2z" />
            <path fill="#59627b" d="M14 20h4v1h-4zM31 20h4v1h-4zM24 23h3v1h-3z" />
            <path className={styles.pawLeft} fill="#414963" d="M17 24h3v3h1v2h-6v-2h2z" />
            <path className={styles.pawRight} fill="#414963" d="M29 24h3v3h2v2h-6v-2h1z" />
          </g>
          <path className={styles.dream} fill="#e9a6a9" d="M7 11h3v1h2v2h-1v-1h-1v6H7v-3h2v-4H7zM39 4h2v-2h1v2h2v1h-2v2h-1V5h-2z" />
        </g>
      </svg>
      <span className={styles.catTag}>{external ? "外链播放状态由网易云管理" : "RADIO CAT"}</span>
    </div>
  );
}
