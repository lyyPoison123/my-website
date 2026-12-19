export type RadioTrack = {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  note: string;
  playback: "netease" | "audio" | "link";
  audioUrl: string;
};

export const firstBroadcast: RadioTrack[] = [
  {
    id: "2758918682",
    title: "アポフェニア（妄想症）",
    artist: "黒うさぎ",
    coverUrl: "https://p1.music.126.net/FppBXTTqz4QFkHo7DLE3TA==/109951172194520509.jpg?param=360y360",
    note: "",
    playback: "netease",
    audioUrl: "",
  },
];

export function parseNetEaseTrackId(value: string) {
  try {
    const url = new URL(value.trim());
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      !["music.163.com", "www.music.163.com", "y.music.163.com"].includes(url.hostname) ||
      url.username || url.password || url.port
    ) return null;

    // NetEase uses both /song?id=… and /#/song?id=… on its official site.
    const song = url.hash.startsWith("#/") ? new URL(url.hash.slice(1), url.origin) : url;
    if (!["/song", "/m/song", "/song/"].includes(song.pathname)) return null;
    const id = song.searchParams.get("id");
    return id && validTrackId(id) ? id : null;
  } catch {
    return null;
  }
}

function validTrackId(id: string) {
  return /^[1-9][0-9]{0,15}$/.test(id);
}

export function trackPage(id: string) {
  return `https://music.163.com/song?id=${id}`;
}

export function trackWidget(id: string) {
  return `https://music.163.com/outchain/player?type=2&id=${id}&auto=0&height=66`;
}

export function trackTitle(track: RadioTrack) {
  return track.title || `网易云曲目 · ${track.id}`;
}

function validMediaUrl(value: string, folder: "radio" | "audio") {
  if (value.startsWith(`/${folder}/`)) {
    return !value.includes("..") && /^\/[\w./-]+$/.test(value);
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateRadioLibrary(value: unknown): RadioTrack[] {
  if (!Array.isArray(value)) throw new Error("歌单格式不正确。");

  const ids = new Set<string>();
  return value.map((entry) => {
    if (!entry || typeof entry !== "object") throw new Error("曲目格式不正确。");

    function field(name: keyof RadioTrack, max: number) {
      const content: unknown = entry[name];
      if (typeof content !== "string" || content.trim().length > max) {
        throw new Error("有曲目信息格式不正确或过长。");
      }
      return content.trim();
    }

    const id = field("id", 16);
    if (!validTrackId(id)) throw new Error("网易云单曲编号无效。");
    if (ids.has(id)) throw new Error("同一首歌已经在歌单里。");
    ids.add(id);

    const playback = field("playback", 10);
    if (playback !== "netease" && playback !== "audio" && playback !== "link") {
      throw new Error("请选择有效的播放方式。");
    }
    const coverUrl = field("coverUrl", 1000);
    if (coverUrl && !validMediaUrl(coverUrl, "radio")) {
      throw new Error("封面需要使用 HTTPS 地址或 /radio/ 下的图片。");
    }
    const audioUrl = field("audioUrl", 1000);
    if (playback === "audio" && !validMediaUrl(audioUrl, "audio")) {
      throw new Error("站内音频需要使用 HTTPS 地址或 /audio/ 下的文件。");
    }

    return {
      id,
      title: field("title", 150),
      artist: field("artist", 150),
      coverUrl,
      note: field("note", 500),
      playback,
      audioUrl: playback === "audio" ? audioUrl : "",
    };
  });
}
