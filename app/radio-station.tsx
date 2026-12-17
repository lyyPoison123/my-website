"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

const stations = [
  {
    name: "极光中继站",
    scene: "pixel",
    frequency: "7.120",
    image: "/polar-relay.png",
    alt: "像素画中，弯月与青绿色极光照亮雪地，粉色电波从塔顶向两边传开，机房的窗户透出暖光。",
  },
  {
    name: "雪夜短波站",
    scene: "snow",
    frequency: "9.650",
    image: "/polar-shortwave.webp",
    alt: "雪夜里的短波电台，青绿色极光划过塔顶，紫红色电波在住宅楼上方扩散。",
  },
  {
    name: "黄昏广播站",
    scene: "sunset",
    frequency: "11.850",
    image: "/shortwave-station.webp",
    alt: "橙红色暮光下的天线与群山，金色电波从塔尖向外扩散。",
  },
];

function Dial({ frequency }: { frequency: string }) {
  // The scale runs from 6 to 12 MHz, with ten minor ticks per MHz.
  const position = ((Number(frequency) - 6) / 6) * 100;

  return (
    <div className="ticker frame" aria-hidden="true">
      <span className="ticker-live"><i />RECEIVING · 接收中</span>
      <span className="meter">
        <i /><i /><i /><i /><i /><i /><i /><i /><i />
      </span>
      <div className="tuning-scale">
        {[6, 7, 8, 9, 10, 11, 12].map((mhz) => <span key={mhz}>{mhz}</span>)}
        <i style={{ left: `${position}%` }} />
      </div>
      <span className="ticker-unit" lang="en">SW / MHz</span>
      <span className="ticker-coord">68°58′N / 33°05′E</span>
      <span className="ticker-label" lang="ru">ПОЛЯРНАЯ СТАНЦИЯ</span>
    </div>
  );
}

// Seven-segment numerals drawn on a square grid keep the readout sharp at small sizes.
const digits: Record<string, string> = {
  "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg",
  "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg",
};

const segments: Record<string, string> = {
  a: "M1 0h5v1.5H1z", b: "M5.5 1H7v4H5.5z", c: "M5.5 6H7v4H5.5z",
  d: "M1 9.5h5V11H1z", e: "M0 6h1.5v4H0z", f: "M0 1h1.5v4H0z", g: "M1 4.75h5v1.5H1z",
};

function Readout({ frequency }: { frequency: string }) {
  const [whole, fraction] = frequency.split(".");
  const offset = whole.length * 9;
  return (
    <span className="receiver-frequency" aria-hidden="true">
      <svg viewBox={`0 0 ${offset + 29} 11`} fill="currentColor">
        {(whole + fraction).split("").map((digit, index) => (
          <path
            key={index}
            transform={`translate(${index * 9 + (index < whole.length ? 0 : 4)} 0)`}
            d={digits[digit].split("").map((part) => segments[part]).join("")}
          />
        ))}
        <rect x={offset} y="9" width="2" height="2" />
      </svg>
      MHz
    </span>
  );
}

export default function RadioStation({ children }: { children: ReactNode }) {
  const [channel, setChannel] = useState(0);
  const station = stations[channel];
  const number = String(channel + 1).padStart(2, "0");

  function tune(step: number) {
    setChannel((current) => (current + step + stations.length) % stations.length);
  }

  return (
    <>
      <Dial frequency={station.frequency} />
      <section className="hero frame" aria-labelledby="home-title">
        {children}
        <figure className="hero-illustration rise rise-2">
          <div className="hero-picture" data-scene={station.scene}>
            <Image
              src={station.image}
              alt={station.alt}
              fill
              loading="eager"
              unoptimized
            />
            <span className="hero-crt" aria-hidden="true" />
            {station.scene !== "sunset" && <span className="hero-snow" aria-hidden="true" />}
            <span key={number} className="tuning-sweep" aria-hidden="true" />
          </div>
          <figcaption className="receiver-strip">
            <svg className="receiver-icon" viewBox="0 0 30 24" aria-hidden="true" shapeRendering="crispEdges">
              <path fill="currentColor" d="M6 8V6h3V4h4V2h4V0h4v2h-4v2h-4v2H9v2h18v2h2v11h-2v2H3v-2H1V10h2V8z" />
              <path fill="#2b1e30" d="M3 10h24v11H3z" />
              <path fill="currentColor" d="M5 12h2v7H5zm4 0h2v7H9zm4 0h2v7h-2zm4 5h3v2h-3zm5 0h3v2h-3z" />
              <path fill="var(--live)" d="M17 12h8v3h-8z" />
            </svg>
            <span className="receiver-channel" aria-live="polite" aria-atomic="true">
              <span lang="en">CH {number} </span>
              {station.name}
              <span className="sr-only">，{station.frequency} 兆赫</span>
            </span>
            <Readout frequency={station.frequency} />
            <span className="receiver-keys" role="group" aria-label="短波电台切换频道">
              {[-1, 1].map((step) => {
                const label = step < 0 ? "上一频道" : "下一频道";
                return (
                  <button type="button" key={step} onClick={() => tune(step)} aria-label={label} title={label}>
                    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
                      <path fill="currentColor" d="M3 2h2v12H3zM11 2h2v12h-2v-2H9v-2H7V6h2V4h2z" />
                    </svg>
                  </button>
                );
              })}
            </span>
          </figcaption>
        </figure>
      </section>
    </>
  );
}
