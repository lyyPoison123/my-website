export const bilibiliId = "381956460";
export const bilibiliUrl = `https://space.bilibili.com/${bilibiliId}`;
export const refreshInterval = 60_000;

export const metrics = [
  { key: "followers", label: "粉丝数", fallback: "8936" },
  { key: "likes", label: "获赞数", fallback: "3.7万" },
  { key: "views", label: "播放数", fallback: "39.2万" },
] as const;

export type Metric = (typeof metrics)[number]["key"];
export type Counts = Record<Metric, number | null>;
export type BilibiliStats = { counts: Counts; checkedAt: number };

