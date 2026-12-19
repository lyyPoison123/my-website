"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { firstBroadcast, trackPage, trackTitle, trackWidget, type RadioTrack } from "./lib/radio-library";
import RadioCat from "./radio-cat";
import styles from "./radio-player.module.css";

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function Cover({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={styles.cover}>
      {url && !failed ? (
        <Image src={url} alt="" width={128} height={128} unoptimized onError={() => setFailed(true)} referrerPolicy="no-referrer" />
      ) : (
        <svg viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#324b50" d="M4 7h3V4h18v3h3v18h-3v3H7v-3H4z" />
          <path fill="#8cb4ae" d="M9 11h2V9h10v2h2v10h-2v2H11v-2H9zm3 2v6h2v1h4v-1h2v-6h-2v-1h-4v1z" />
          <path fill="#e9a6a9" d="M15 15h2v2h-2z" />
        </svg>
      )}
    </div>
  );
}

function RadioDeck({ tracks, index, select }: {
  tracks: RadioTrack[];
  index: number;
  select: (id: string) => void;
}) {
  const track = tracks[index];
  const audio = useRef<HTMLAudioElement>(null);
  const [widgetOpen, setWidgetOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    const element = audio.current;
    return () => { element?.pause(); };
  }, []);

  function move(step: number) {
    // Pause before switching sources, including when leaving an external track.
    audio.current?.pause();
    select(tracks[(index + step + tracks.length) % tracks.length].id);
  }

  async function togglePlayback() {
    const element = audio.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }
    setAudioError(false);
    try {
      await element.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setAudioError(true);
    }
  }

  return (
    <>
      <div className={styles.grid}>
        <div className={styles.receiver}>
          <div className={styles.screen}>
            <Cover key={track.coverUrl} url={track.coverUrl} />
            <div className={styles.screenCopy}>
              <span className={styles.micro} lang="en">TRACK {String(index + 1).padStart(2, "0")}</span>
              <h3>{trackTitle(track)}</h3>
              {track.artist && <p>{track.artist}</p>}
            </div>
          </div>
          <div className={styles.controls}>
            {track.playback === "audio" && (
              <>
                <audio
                  ref={audio}
                  src={track.audioUrl}
                  preload="none"
                  onPlay={() => setActive(true)}
                  onPlaying={() => { setPlaying(true); setAudioError(false); }}
                  onWaiting={() => setPlaying(false)}
                  onSeeking={() => setPlaying(false)}
                  onSeeked={(event) => {
                    const element = event.currentTarget;
                    setPlaying(!element.paused && !element.ended && element.readyState >= 3);
                  }}
                  onPause={() => { setPlaying(false); setActive(false); }}
                  onEnded={() => { setPlaying(false); setActive(false); }}
                  onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                  onDurationChange={(event) => {
                    const value = event.currentTarget.duration;
                    setDuration(Number.isFinite(value) ? value : 0);
                  }}
                  onError={() => { setPlaying(false); setActive(false); setAudioError(true); }}
                />
                <div className={styles.progress}>
                  <span>{formatTime(time)}</span>
                  <input type="range" aria-label="播放进度" aria-valuetext={formatTime(time)} min={0}
                    max={duration || 1} value={Math.min(time, duration)} step={0.1} disabled={!duration}
                    onChange={(event) => {
                      const seconds = Number(event.target.value);
                      if (audio.current) audio.current.currentTime = seconds;
                      setTime(seconds);
                    }}
                  />
                  <span>{duration ? formatTime(duration) : "–:––"}</span>
                </div>
              </>
            )}
            <div className={styles.buttons} role="group" aria-label="电台调音台">
              <button type="button" onClick={() => move(-1)} disabled={tracks.length < 2} aria-label="上一首">
                <span aria-hidden="true">▮◀</span>
              </button>
              {track.playback === "audio" ? (
                <button type="button" className={styles.primary} onClick={togglePlayback}>
                  {active ? "暂停" : "播放"}
                </button>
              ) : track.playback === "netease" ? (
                <button type="button" className={styles.primary} onClick={() => setWidgetOpen(!widgetOpen)}
                  aria-expanded={widgetOpen} aria-controls="radio-netease-widget">
                  {widgetOpen ? "关闭网易云播放器" : "打开网易云播放器"}
                </button>
              ) : (
                <a className={styles.primary} href={trackPage(track.id)} target="_blank" rel="noopener noreferrer">
                  去网易云听 <span aria-hidden="true">↗</span>
                </a>
              )}
              <button type="button" onClick={() => move(1)} disabled={tracks.length < 2} aria-label="下一首">
                <span aria-hidden="true">▶▮</span>
              </button>
            </div>
            {track.playback === "netease" && (
              <div className={styles.widget} id="radio-netease-widget" hidden={!widgetOpen}>
                {widgetOpen && (
                  <iframe src={trackWidget(track.id)} title={`网易云音乐播放器 · ${trackTitle(track)}`}
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    referrerPolicy="strict-origin-when-cross-origin" />
                )}
              </div>
            )}
            {audioError && <p role="status" className={styles.playbackNote}>这段音频暂时无法播放，可以去网易云看看。</p>}
            {track.playback !== "link" && (
              <a className={styles.source} href={trackPage(track.id)} target="_blank" rel="noopener noreferrer">
                在网易云打开单曲 <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
        <div className={styles.queue}>
          <h3>本期曲目 <span className={styles.micro} lang="en">{String(tracks.length).padStart(2, "0")} TRACK{tracks.length === 1 ? "" : "S"}</span></h3>
          <ol className={styles.trackList}>
            {tracks.map((item, i) => (
              <li key={item.id}>
                <button type="button" onClick={() => { if (item.id !== track.id) { audio.current?.pause(); select(item.id); } }}
                  aria-current={i === index ? "true" : undefined}>
                  <span className={styles.micro}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.trackCopy}>
                    <strong>{trackTitle(item)}</strong>
                    {item.artist && <small>{item.artist}</small>}
                  </span>
                  <span aria-hidden="true">{item.playback === "link" ? "↗" : "▸"}</span>
                </button>
              </li>
            ))}
          </ol>
          {track.note && <div className={styles.notebook}><h4>电台手记</h4><p>{track.note}</p></div>}
        </div>
      </div>
      <div className={styles.state} data-playing={playing} role="status">
        <i aria-hidden="true" />
        <span>{playing ? "ON AIR · 播放中" : active ? "正在加载音频" : widgetOpen ? "网易云播放器已打开" : "STANDBY · 待机"}</span>
      </div>
      <RadioCat dancing={playing} external={widgetOpen} />
    </>
  );
}

export default function RadioPlayer() {
  const [tracks, setTracks] = useState(firstBroadcast);
  const [selection, setSelection] = useState(firstBroadcast[0]?.id ?? "");
  const index = Math.max(0, tracks.findIndex((track) => track.id === selection));
  const track = tracks[index];

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/radio", { signal: controller.signal, cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (Array.isArray(data?.tracks)) setTracks(data.tracks); })
      .catch(() => { /* Keep the built-in broadcast when the service is unavailable. */ });
    return () => controller.abort();
  }, []);

  return (
    <section id="radio" className={`frame ${styles.panel}`} aria-labelledby="radio-title">
      <header className={styles.top}>
        <div>
          <p className={styles.micro} lang="en">PERSONAL BROADCAST · SW / 01</p>
          <h2 id="radio-title">私藏电波</h2>
        </div>
        <span className={styles.grille} aria-hidden="true" />
        <span className={styles.label} lang="en">MUSIC RECEIVER</span>
      </header>
      {track ? (
        <RadioDeck key={`${track.id}/${track.playback}/${track.audioUrl}`} tracks={tracks} index={index} select={setSelection} />
      ) : (
        <>
          <p className={styles.playbackNote}>下一期歌单还在准备。</p>
          <RadioCat dancing={false} external={false} />
        </>
      )}
    </section>
  );
}
