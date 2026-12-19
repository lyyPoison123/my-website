"use client";

import { useState, type FormEvent } from "react";
import { trackPage, trackTitle, type RadioTrack } from "@/app/lib/radio-library";
import styles from "./radio-admin.module.css";

type AdminResponse = {
  tracks?: RadioTrack[];
  writable?: boolean;
  error?: string;
  message?: string;
  id?: string;
  title?: string;
  artist?: string;
  coverUrl?: string;
};

async function requestLibrary(token: string, method: "GET" | "POST" | "PUT", body?: object) {
  const response = await fetch("/api/admin/radio", {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const result: AdminResponse = await response.json();
  if (!response.ok) throw new Error(result.error ?? "请求失败，请稍后再试。");
  return result;
}

export default function RadioAdmin() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [link, setLink] = useState("");
  const [tracks, setTracks] = useState<RadioTrack[]>([]);
  const [writable, setWritable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await action();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "操作失败，请稍后再试。");
    } finally {
      setBusy(false);
    }
  }

  function login(event: FormEvent) {
    event.preventDefault();
    const credential = password.trim();
    void run(async () => {
      const result = await requestLibrary(credential, "GET");
      setTracks(result.tracks ?? []);
      setWritable(result.writable ?? false);
      setToken(credential);
      setPassword("");
    });
  }

  function addTrack(event: FormEvent) {
    event.preventDefault();
    void run(async () => {
      const result = await requestLibrary(token, "POST", { link });
      if (!result.id) throw new Error("没有读到有效的网易云单曲编号。");
      if (tracks.some((track) => track.id === result.id)) throw new Error("这首歌已经在歌单里。");
      setTracks([...tracks, {
        id: result.id,
        title: result.title ?? "",
        artist: result.artist ?? "",
        coverUrl: result.coverUrl ?? "",
        note: "",
        playback: "netease",
        audioUrl: "",
      }]);
      setDirty(true);
      setLink("");
      setNotice(result.message ?? "已读取曲目信息。确认后点击发布歌单。");
    });
  }

  function publish() {
    void run(async () => {
      const result = await requestLibrary(token, "PUT", { tracks });
      setTracks(result.tracks ?? []);
      setDirty(false);
      setNotice("歌单已发布。");
    });
  }

  function edit(id: string, change: Partial<RadioTrack>) {
    setTracks((current) => current.map((track) => track.id === id ? { ...track, ...change } : track));
    setDirty(true);
    setNotice("");
  }

  function move(index: number, step: number) {
    const next = tracks.slice();
    [next[index], next[index + step]] = [next[index + step], next[index]];
    setTracks(next);
    setDirty(true);
    setNotice("");
  }

  return (
    <main className={`frame ${styles.main}`}>
      <header>
        <p className={styles.kicker} lang="en">BROADCAST DESK / 01</p>
        <h1>音乐电台管理</h1>
        <p>添加网易云单曲，编辑封面、曲目信息和你的电台手记。</p>
      </header>

      {!token ? (
        <form className={styles.login} onSubmit={login}>
          <label htmlFor="radio-password">管理口令</label>
          <input id="radio-password" type="password" autoComplete="current-password" required
            value={password} onChange={(event) => setPassword(event.target.value)} disabled={busy} />
          <button type="submit" disabled={busy}>{busy ? "正在验证…" : "进入管理"}</button>
        </form>
      ) : (
        <>
          {!writable && <p className={styles.warning}>线上存储尚未配置。可以查看歌单，暂时不能发布。</p>}
          <form className={styles.add} onSubmit={addTrack}>
            <label htmlFor="netease-link">网易云单曲链接</label>
            <input id="netease-link" type="url" placeholder="https://music.163.com/song?id=…"
              value={link} onChange={(event) => setLink(event.target.value)} required disabled={busy} />
            <button type="submit" disabled={busy}>{busy ? "处理中…" : "读取并添加"}</button>
            <p>支持网易云网页版单曲地址。App 分享的短链接可以先在浏览器打开，再复制单曲页面地址。</p>
          </form>

          <div className={styles.publishBar}>
            <p>{tracks.length} 首 · {dirty ? "有未发布修改" : "已加载歌单"}</p>
            <button type="button" onClick={publish} disabled={busy || !dirty || !writable}>发布歌单</button>
          </div>
          {notice && <p className={styles.notice} role="status">{notice}</p>}
          {error && <p className={styles.warning} role="alert">{error}</p>}

          {tracks.map((track, index) => (
            <fieldset className={styles.editor} key={track.id} disabled={busy}>
              <legend>{String(index + 1).padStart(2, "0")} · {trackTitle(track)}</legend>
              <div className={styles.itemActions}>
                <a href={trackPage(track.id)} target="_blank" rel="noopener noreferrer">查看网易云单曲 ↗</a>
                <button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label={`上移 ${trackTitle(track)}`}>上移</button>
                <button type="button" onClick={() => move(index, 1)} disabled={index === tracks.length - 1} aria-label={`下移 ${trackTitle(track)}`}>下移</button>
                <button type="button" onClick={() => {
                  setTracks((current) => current.filter((item) => item.id !== track.id));
                  setDirty(true);
                  setNotice("已从草稿中移除曲目。发布后才会更新首页。");
                }}>移除</button>
              </div>
              <label>歌名<input value={track.title} maxLength={150} onChange={(event) => edit(track.id, { title: event.target.value })} /></label>
              <label>歌手<input value={track.artist} maxLength={150} onChange={(event) => edit(track.id, { artist: event.target.value })} /></label>
              <label>封面地址<input value={track.coverUrl} maxLength={1000} onChange={(event) => edit(track.id, { coverUrl: event.target.value })} /></label>
              <label>播放方式<select value={track.playback}
                onChange={(event) => edit(track.id, { playback: event.target.value as RadioTrack["playback"] })}>
                <option value="netease">网易云官方外链</option>
                <option value="link">到网易云收听</option>
                <option value="audio">已获发布权限的站内音频</option>
              </select></label>
              {track.playback === "audio" && (
                <label>可发布的音频地址<input value={track.audioUrl} maxLength={1000} placeholder="/audio/your-track.mp3"
                  onChange={(event) => edit(track.id, { audioUrl: event.target.value })} /></label>
              )}
              <label className={styles.notes}>电台手记<textarea value={track.note} maxLength={500} rows={2}
                onChange={(event) => edit(track.id, { note: event.target.value })} /></label>
            </fieldset>
          ))}
        </>
      )}
      {!token && error && <p className={styles.warning} role="alert">{error}</p>}
    </main>
  );
}
