"use client";

import { useEffect, useRef, useState } from "react";
import Container from "./Container";
import { NOTE, INK } from "./sticker/kit";
import { EVENTS, BAR_UNITS, TOTAL_UNITS, TEMPO_BPM } from "./arabesqueTimeline";

// A web port of the app's Play stage (PlayStageRenderer in PlayStage.swift), driven by the
// same timeline the app bundles for Arabesque: same colors, letter chips, tails, left-hand
// ring, pointed chips for sharps, and keys that take the note's color when played.
const PAPER = "#f4f6ff", BAR = "#d9deed", NUM = "#8287a3", BLACK_KEY = "#2b2b36";
const LINE_W = 2.5, LIFT = 3;
const BLACK_STEPS = new Set([1, 3, 6, 8, 10]);
const isBlack = (m: number) => BLACK_STEPS.has(((m % 12) + 12) % 12);

type P = (ctx: CanvasRenderingContext2D, dy: number) => void;

function rrect(x: number, y: number, w: number, h: number, r: number): P {
  return (ctx, dy) => {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rr, y + dy);
    ctx.arcTo(x + w, y + dy, x + w, y + h + dy, rr);
    ctx.arcTo(x + w, y + h + dy, x, y + h + dy, rr);
    ctx.arcTo(x, y + h + dy, x, y + dy, rr);
    ctx.arcTo(x, y + dy, x + w, y + dy, rr);
    ctx.closePath();
  };
}
// Letter chip; kind > 0 points up (sharp), kind < 0 points down (flat).
function chip(cx: number, y: number, w: number, h: number, kind: number): P {
  const x = cx - w / 2, r = Math.min(w, h) * 0.34, p = Math.min(h, w * 1.1) * 0.34;
  if (kind === 0) return rrect(x, y, w, h, r * 1.25);
  return (ctx, dy) => {
    const Y = y + dy;
    ctx.beginPath();
    if (kind > 0) {
      ctx.moveTo(x, Y + h - r); ctx.lineTo(x, Y + p); ctx.lineTo(cx, Y - p * 0.55); ctx.lineTo(x + w, Y + p); ctx.lineTo(x + w, Y + h - r);
      ctx.quadraticCurveTo(x + w, Y + h, x + w - r, Y + h); ctx.lineTo(x + r, Y + h); ctx.quadraticCurveTo(x, Y + h, x, Y + h - r);
    } else {
      ctx.moveTo(x, Y + r); ctx.quadraticCurveTo(x, Y, x + r, Y); ctx.lineTo(x + w - r, Y); ctx.quadraticCurveTo(x + w, Y, x + w, Y + r);
      ctx.lineTo(x + w, Y + h - p); ctx.lineTo(cx, Y + h + p * 0.55); ctx.lineTo(x, Y + h - p);
    }
    ctx.closePath();
  };
}
function keyShape(x: number, y: number, w: number, h: number, r: number): P {
  return (ctx, dy) => {
    const Y = y + dy;
    ctx.beginPath();
    ctx.moveTo(x, Y); ctx.lineTo(x + w, Y); ctx.lineTo(x + w, Y + h - r);
    ctx.quadraticCurveTo(x + w, Y + h, x + w - r, Y + h); ctx.lineTo(x + r, Y + h);
    ctx.quadraticCurveTo(x, Y + h, x, Y + h - r); ctx.closePath();
  };
}
// Hard shadow, flat fill, thick outline.
function sticker(ctx: CanvasRenderingContext2D, path: P, fill: string) {
  path(ctx, LIFT); ctx.fillStyle = INK; ctx.fill();
  path(ctx, 0); ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = LINE_W; ctx.lineJoin = "round"; ctx.strokeStyle = INK; ctx.stroke();
}

let loMidi = 127, hiMidi = 0;
for (const e of EVENTS) { loMidi = Math.min(loMidi, e[2]); hiMidi = Math.max(hiMidi, e[2]); }
const LO = Math.floor(loMidi / 12) * 12, HI = Math.floor(hiMidi / 12) * 12 + 11;
const WHITES: number[] = [];
const WHITE_INDEX = new Map<number, number>();
for (let m = LO; m <= HI; m++) if (!isBlack(m)) { WHITE_INDEX.set(m, WHITES.length); WHITES.push(m); }

function draw(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  const ww = W / WHITES.length;
  const keyRect = (m: number): [number, number] => {
    const i = WHITE_INDEX.get(m);
    if (i !== undefined) return [i * ww, ww];
    const left = WHITE_INDEX.get(m - 1) ?? 0;
    return [(left + 1) * ww - ww * 0.3, ww * 0.6];
  };
  const kh = Math.min(130, H * 0.26), top = H - kh - 6;
  const span = BAR_UNITS * 1.6, px = top / span;

  // Bars
  ctx.font = "800 12px ui-rounded, 'SF Pro Rounded', Nunito, system-ui, sans-serif";
  ctx.textBaseline = "middle";
  for (let i = 0; i * BAR_UNITS <= TOTAL_UNITS; i++) {
    const bt = i * BAR_UNITS;
    if (bt + BAR_UNITS < t || bt > t + span) continue;
    const y = top - (bt - t) * px;
    ctx.save(); ctx.setLineDash([2, 7]); ctx.lineCap = "round"; ctx.lineWidth = 2; ctx.strokeStyle = BAR;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); ctx.restore();
    if (bt < TOTAL_UNITS) { ctx.fillStyle = NUM; ctx.textAlign = "left"; ctx.fillText(String(i + 1), 6, y - 10); }
  }

  // Notes: white-key notes first, black-key notes on top; later notes under earlier ones.
  const visible = EVENTS.filter((e) => e[0] <= t + span && e[0] + e[1] >= t - 1);
  const ordered = [...visible].reverse().filter((e) => !isBlack(e[2])).concat([...visible].reverse().filter((e) => isBlack(e[2])));
  const down = new Map<number, string>();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, top); ctx.clip();
  for (const [et, dur, midi, letter, alter, hand, gap] of ordered) {
    const [kx, kw] = keyRect(midi);
    const blk = isBlack(midi), cx = kx + kw / 2, col = NOTE[letter] ?? "#888";
    const hw = blk ? Math.max(16, Math.min(26, ww * 0.72)) : Math.max(20, Math.min(34, ww - 3));
    const room = gap > 0 ? gap * px - LIFT - 2 : 1000;
    const natural = blk ? hw * 1.15 : hw * 0.95;
    const hh = Math.max(12, Math.min(22, natural, room));
    const tw = hw - 4;
    const y1 = top - (et - t) * px;
    const len = Math.max(dur * px - 1.5, hh);
    if (et <= t && t < et + dur) down.set(midi, col);
    if (len > hh + 3) sticker(ctx, rrect(cx - tw / 2, y1 - len, tw, len - hh / 2, Math.min(8, tw / 2)), col);
    const kind = alter > 0 ? 1 : alter < 0 ? -1 : 0;
    sticker(ctx, chip(cx, y1 - hh - LIFT, hw, hh, kind), col);
    if (hand === "L") {
      chip(cx, y1 - hh - LIFT + 3.2, hw - 6.4, hh - 6.4, kind)(ctx, 0);
      ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.stroke();
    }
    const fs = Math.min(hh * 0.66, hw * 0.62);
    ctx.font = `800 ${fs}px ui-rounded, 'SF Pro Rounded', Nunito, system-ui, sans-serif`;
    ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.fillText(letter, cx, y1 - hh / 2 - LIFT + 0.5);
  }
  ctx.restore();

  // Keyboard: outlined keys that take the note's color and drop onto their shadow when played.
  for (const m of WHITES) {
    const [kx, kw] = keyRect(m), on = down.get(m), d = on ? 4 : 0;
    keyShape(kx + 1.5, top, kw - 3, kh + 2, 7)(ctx, 0); ctx.fillStyle = INK; ctx.fill();
    keyShape(kx + 1.5, top + d - 4, kw - 3, kh - 2, 7)(ctx, 0); ctx.fillStyle = on ?? "#fff"; ctx.fill();
    ctx.lineWidth = LINE_W; ctx.strokeStyle = INK; ctx.stroke();
  }
  for (let m = LO; m <= HI; m++) {
    if (!isBlack(m)) continue;
    const [kx, kw] = keyRect(m), on = down.get(m), d = on ? 3 : 0;
    keyShape(kx, top - 4, kw, kh * 0.62 + 3, 5)(ctx, 0); ctx.fillStyle = INK; ctx.fill();
    keyShape(kx, top - 4 + d, kw, kh * 0.62, 5)(ctx, 0); ctx.fillStyle = on ?? BLACK_KEY; ctx.fill();
    ctx.lineWidth = LINE_W; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.fillStyle = INK; ctx.fillRect(0, top - 5, W, 3);
}

const LEAD_IN = 5, TAIL = 3;

export default function PlaySection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [fast, setFast] = useState(false);
  const state = useRef({ t: -LEAD_IN, playing: true, fast: false, visible: false, last: 0 });
  state.current.playing = playing;
  state.current.fast = fast;

  useEffect(() => {
    const canvas = canvasRef.current, wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { state.current.t = 20; setPlaying(false); }
    let W = 0, H = 0, raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth; H = Math.round(Math.max(300, Math.min(470, W * 0.52)));
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, W, H, state.current.t);
    };
    const tick = (now: number) => {
      const s = state.current;
      const dt = s.last ? Math.min(now - s.last, 100) / 1000 : 0;
      s.last = now;
      if (s.playing && s.visible) {
        const unitsPerSec = (TEMPO_BPM * 4) / 60 * (s.fast ? 1 : 0.5);
        s.t += dt * unitsPerSec;
        if (s.t > TOTAL_UNITS + TAIL) s.t = -LEAD_IN;
        draw(ctx, W, H, s.t);
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([en]) => { state.current.visible = en.isIntersecting; state.current.last = 0; }, { threshold: 0.15 });
    io.observe(wrap);
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  const restart = () => { state.current.t = -LEAD_IN; setPlaying(true); };

  return (
    <section id="play" className="border-y-[3px] py-16 sm:py-20" style={{ borderColor: INK, background: NOTE.G }}>
      <Container>
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="tag">New in 2.0</span>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">Play. Your page, as falling notes.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-semibold">
            Scan a piece and Play turns it into falling notes in the same seven colors. Follow it through at the keyboard, then go back to the page.
          </p>
        </div>

        <div className="stk reveal-scale reveal-delay-1 mx-auto mt-10 max-w-5xl overflow-hidden" style={{ boxShadow: `0 8px 0 ${INK}`, borderRadius: 28 }}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] px-4 py-3" style={{ borderColor: INK, background: "#fff" }}>
            <div className="flex items-center gap-2">
              <button type="button" onClick={restart} className="stk-btn sm" aria-label="Restart">&#8634;</button>
              <button type="button" onClick={() => setPlaying((p) => !p)} className="stk-btn sm" style={{ background: NOTE.E, minWidth: 84 }} aria-pressed={playing}>{playing ? "Pause" : "Play"}</button>
              <button type="button" onClick={() => setFast((f) => !f)} className="stk-btn sm" aria-pressed={fast}>{fast ? "Full tempo" : "Half tempo"}</button>
            </div>
            <span className="text-sm font-extrabold">Arabesque &middot; Burgm&uuml;ller</span>
          </div>
          <div ref={wrapRef}>
            <canvas ref={canvasRef} className="block w-full" role="img" aria-label="Falling colored notes for the opening of Burgmüller's Arabesque landing on a piano keyboard, as in the app's Play tab" />
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-center text-sm font-bold">
          The opening of Burgm&uuml;ller&apos;s Arabesque, from the same note data the app reads off the scanned page. Ringed notes are the left hand.
        </p>

        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            ["Made from your page", "What falls is what is written in the sheet music you scanned."],
            ["Both hands, your colors", "Every letter keeps its color. Sharps and flats get a pointed chip."],
            ["Free", "Play is included. Restart, skip back or skip ahead whenever you like."],
          ].map(([t, d]) => (
            <div key={t} className="stk reveal p-4" style={{ borderRadius: 18, boxShadow: `0 4px 0 ${INK}` }}>
              <h3 className="text-base font-black">{t}</h3>
              <p className="mt-1 text-sm font-semibold text-[#454757]">{d}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
