import { connection } from "next/server";
import { bilibiliId, refreshInterval, type BilibiliStats } from "@/app/lib/bilibili";

type PublicData = {
  card?: { mid?: string | number };
  follower?: number;
  like_num?: number;
  archive?: { view?: number };
  likes?: number;
};

async function readPublicData(path: string): Promise<PublicData | null> {
  try {
    const response = await fetch(`https://api.bilibili.com/x/${path}?mid=${bilibiliId}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return null;
    const payload = await response.json();
    if (payload?.code !== 0 || !payload.data) return null;
    return payload.data;
  } catch {
    return null;
  }
}

function count(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}

async function loadStats(): Promise<BilibiliStats> {
  const [profile, totals] = await Promise.all([
    readPublicData("web-interface/card"),
    readPublicData("space/upstat"),
  ]);
  const card = String(profile?.card?.mid) === bilibiliId ? profile : null;
  return {
    counts: {
      followers: count(card?.follower),
      likes: count(card?.like_num) ?? count(totals?.likes),
      views: count(totals?.archive?.view),
    },
    checkedAt: Date.now(),
  };
}

// Share a single upstream request per minute across visitors to this server.
let cached: BilibiliStats | undefined;
let pending: Promise<BilibiliStats> | undefined;

export async function GET() {
  await connection();
  if (!cached || Date.now() - cached.checkedAt >= refreshInterval) {
    pending ??= loadStats().finally(() => { pending = undefined; });
    cached = await pending;
  }
  return Response.json(cached, { headers: { "Cache-Control": "no-store" } });
}
