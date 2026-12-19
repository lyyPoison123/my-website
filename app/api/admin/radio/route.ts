import { timingSafeEqual } from "node:crypto";
import { fetchNetEaseMetadata } from "@/app/lib/netease-metadata";
import { parseNetEaseTrackId, validateRadioLibrary } from "@/app/lib/radio-library";
import { getRadioEnvironment, loadRadioLibrary, saveRadioLibrary } from "@/app/lib/radio-storage";

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function authorize(request: Request) {
  const configured = getRadioEnvironment()?.RADIO_ADMIN_TOKEN ?? process.env.RADIO_ADMIN_TOKEN;
  if (!configured || configured.length < 32) {
    return json({ error: "管理入口尚未配置。请在服务端设置至少 32 字符的 RADIO_ADMIN_TOKEN。" }, 503);
  }
  const expected = Buffer.from(`Bearer ${configured}`);
  const provided = Buffer.from(request.headers.get("authorization") ?? "");
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return json({ error: "管理口令有误，请重新输入。" }, 401);
  }
}

export async function GET(request: Request) {
  const failure = authorize(request);
  if (failure) return failure;
  try {
    return json(await loadRadioLibrary());
  } catch (error) {
    console.error("Could not load the radio playlist", error);
    return json({ error: "暂时无法读取歌单。" }, 500);
  }
}

function authorizeWrite(request: Request) {
  const failure = authorize(request);
  if (failure) return failure;
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  const url = new URL(request.url);
  const hostOrigin = `${url.protocol}//${request.headers.get("host")}`;
  if (
    (site && site !== "same-origin" && site !== "none") ||
    (origin !== null && site !== "same-origin" && origin !== url.origin && origin !== hostOrigin)
  ) {
    return json({ error: "只能从本站保存歌单。" }, 403);
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return json({ error: "歌单数据需要使用 JSON 格式。" }, 415);
  }
}

export async function POST(request: Request) {
  const failure = authorizeWrite(request);
  if (failure) return failure;
  const data = await request.json().catch(() => null);
  const id = typeof data?.link === "string" ? parseNetEaseTrackId(data.link) : null;
  if (!id) return json({ error: "请粘贴网易云单曲页面的链接。" }, 400);
  try {
    return json({ id, ...await fetchNetEaseMetadata(id) });
  } catch {
    return json({ id, message: "没有读到公开曲目信息，可以手动填写再发布。" });
  }
}

export async function PUT(request: Request) {
  const failure = authorizeWrite(request);
  if (failure) return failure;

  let tracks;
  try {
    const data = await request.text();
    if (data.length > 128_000) return json({ error: "歌单数据过大。" }, 413);
    tracks = validateRadioLibrary(JSON.parse(data).tracks);
  } catch (error) {
    return json({ error: error instanceof SyntaxError ? "歌单数据无法读取。" :
      error instanceof Error ? error.message : "歌单格式不正确。" }, 400);
  }

  try {
    if (!(await saveRadioLibrary(tracks))) {
      return json({ error: "线上尚未绑定 RADIO_LIBRARY 存储，无法发布歌单。" }, 503);
    }
    return json({ tracks });
  } catch (error) {
    console.error("Could not save the radio playlist", error);
    return json({ error: "保存失败，公开歌单没有替换。" }, 500);
  }
}
