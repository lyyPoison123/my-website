import { trackPage } from "./radio-library";

function decodeHtml(value: string) {
  const entities: Record<string, string> = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#(?:x[0-9a-f]+|\d+)|[a-z]+);/gi, (whole, entity: string) => {
    if (entity[0] !== "#") return entities[entity.toLowerCase()] ?? whole;
    const number = entity[1]?.toLowerCase() === "x"
      ? parseInt(entity.slice(2), 16)
      : parseInt(entity.slice(1), 10);
    return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : whole;
  }).trim();
}

export async function fetchNetEaseMetadata(id: string) {
  const response = await fetch(trackPage(id), {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error("网易云暂时没有返回公开曲目信息。");
  const html = await response.text();
  const meta = new Map<string, string>();
  for (const [tag] of html.matchAll(/<meta\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
    const attributes = new Map(
      Array.from(tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g), ([, key, a, b]) =>
        [key.toLowerCase(), a ?? b],
      ),
    );
    const key = attributes.get("property") ?? attributes.get("name");
    const content = attributes.get("content");
    if (key && content) meta.set(key, decodeHtml(content));
  }
  if (meta.get("og:type") !== "music.song") {
    throw new Error("网易云没有公开返回该单曲的信息。");
  }

  let coverUrl = "";
  const cover = meta.get("og:image");
  if (cover) {
    const source = new URL(cover);
    if (/^p\d+\.music\.126\.net$/.test(source.hostname)) {
      source.protocol = "https:";
      source.searchParams.set("param", "360y360");
      coverUrl = source.toString();
    }
  }

  const artist = meta.get("og:music:artist") ?? "";
  const titleTag = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1];
  const fullTitle = titleTag && artist
    ? decodeHtml(titleTag).split(` - ${artist} - 单曲 - 网易云音乐`)[0]
    : "";
  const title = fullTitle && !fullTitle.endsWith(" - 网易云音乐")
    ? fullTitle
    : meta.get("og:title") ?? "";
  return { title: title.slice(0, 150), artist: artist.slice(0, 150), coverUrl };
}
