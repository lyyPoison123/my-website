import Link from "next/link";

export function PoisonWordmark() {
  return (
    <span className="poison-wordmark gradient-text">
      毒某人<em lang="en">Poison</em>
    </span>
  );
}

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href} aria-label="毒某人Poison 个人档案首页">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges" focusable="false">
          <g fill="currentColor">
            <rect x="2" y="16" width="3" height="4" />
            <rect x="7" y="12" width="3" height="8" />
            <rect x="12" y="8" width="3" height="12" />
            <rect x="17" y="4" width="3" height="16" />
            <rect x="18" y="1" width="2" height="2" />
          </g>
        </svg>
      </span>
      <span className="brand-copy">
        <strong><PoisonWordmark /></strong>
        <small lang="ru">ЛИЧНЫЙ АРХИВ</small>
      </span>
    </Link>
  );
}

type SiteHeaderProps = {
  back?: { href: string; label: string };
};

export default function SiteHeader({ back }: SiteHeaderProps) {
  return (
    <header className="site-header frame">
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
