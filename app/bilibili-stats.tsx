"use client";

import { useEffect, useState } from "react";
import {
  bilibiliUrl, metrics, refreshInterval, type BilibiliStats, type Counts,
} from "./lib/bilibili";

function compact(value: number) {
  return value < 10000 ? String(value) : `${(value / 10000).toFixed(1)}万`;
}

const clock = new Intl.DateTimeFormat("zh-CN", {
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

type Display = { latest: BilibiliStats | null; saved: Partial<Counts> };

export default function BilibiliStatsPanel() {
  const [{ latest, saved }, setStats] = useState<Display>({ latest: null, saved: {} });

  useEffect(() => {
    const controller = new AbortController();
    let loading = false;

    async function refresh() {
      if (document.hidden || loading) return;
      loading = true;
      try {
        const response = await fetch("/api/bilibili", {
          cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        });
        if (!response.ok) throw new Error("Unable to fetch Bilibili stats");
        const result: BilibiliStats = await response.json();
        if (controller.signal.aborted) return;
        setStats((previous) => {
          const saved = { ...previous.saved };
          for (const { key } of metrics) {
            const value = result.counts[key];
            if (value !== null) saved[key] = value;
          }
          return { latest: result, saved };
        });
      } catch {
        if (!controller.signal.aborted) {
          setStats((previous) => ({ ...previous, latest: null }));
        }
      } finally {
        loading = false;
      }
    }

    void refresh();
    const timer = window.setInterval(refresh, refreshInterval);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const hasUpdates = latest && metrics.some(({ key }) => latest.counts[key] != null);
  return (
    <div className="bili-panel" role="group" aria-label="B 站创作数据">
      <div className="bili-heading">
        <a className="profile-link" href={bilibiliUrl}>
          B 站主页 <span aria-hidden="true">↗</span>
        </a>
        {hasUpdates && (
          <span className="bili-check">
            <time dateTime={new Date(latest.checkedAt).toISOString()}>
              {clock.format(latest.checkedAt)}
            </time> 同步
          </span>
        )}
      </div>
      <dl className="bili-counts">
        {metrics.map(({ key, label, fallback }) => {
          const value = saved[key];
          const source = latest?.counts[key] != null ? "" : value == null ? "手动记录" : "上次记录";
          const number = (
            <span className="bili-value" title={value == null ? undefined : String(value)}>
              {value == null ? fallback : compact(value)}
            </span>
          );
          return (
            <div key={key}>
              <dt>{label}</dt>
              <dd>
                {key === "followers" ? (
                  <a href={`${bilibiliUrl}/relation/fans`} aria-label={`查看 ${value ?? fallback} 位粉丝`}>
                    {number}
                  </a>
                ) : number}
                {source && <small>{source}</small>}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

