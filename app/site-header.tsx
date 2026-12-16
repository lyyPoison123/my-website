import Link from "next/link";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="毒某人Poison 个人档案首页">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 22 22" fill="none" focusable="false">
          <g fill="currentColor">
            <rect x="2" y="13" width="2" height="6" />
            <rect x="6.5" y="10" width="2" height="9" />
            <rect x="11" y="6.5" width="2" height="12.5" />
            <rect x="15.5" y="3" width="2" height="16" />
          </g>
          <circle cx="16.5" cy="1.7" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-copy">
        <span className="brand-name">
          毒某人<em lang="en">Poison</em>
        </span>
        <span className="brand-sub" lang="ru">ЛИЧНЫЙ АРХИВ</span>
      </span>
    </Link>
  );
}

type SiteHeaderProps = {
  back?: { href: string; label: string };
};

export default function SiteHeader({ back }: SiteHeaderProps) {
  return (
    <header className="masthead frame">
      <Brand />
      {back ? (
        <nav className="nav" aria-label="返回导航">
          <Link href={back.href}>
            <span aria-hidden="true">←</span> {back.label}
          </Link>
        </nav>
      ) : (
        <nav className="nav" aria-label="主导航" lang="en">
          <Link href="#projects"><i>01</i>Projects</Link>
          <Link href="#profile"><i>02</i>Profile</Link>
          <Link href="#journal"><i>03</i>Journal</Link>
          <Link href="#contact"><i>04</i>Contact <span aria-hidden="true">↘</span></Link>
        </nav>
      )}
    </header>
  );
}
