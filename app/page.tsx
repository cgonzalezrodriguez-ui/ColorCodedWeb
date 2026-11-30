"use client";

import { useRef, useState } from "react";
import useReveal from "./hooks/useReveal";
import useScrollFade from "./hooks/useScrollFade";
import Nav from "./components/Nav";
import Container from "./components/Container";
import FAQ from "./components/FAQ";
import FeedbackCard from "./components/FeedbackCard";
import Footer from "./components/Footer";
import StickerShop from "./components/StickerShop";
import PlaySection from "./components/PlaySection";
import MaryCompare from "./components/MaryCompare";
import { NOTE, LETTERS, INK, APP_STORE_URL, ODE, Staff, Swatches, ScorePhone, LibraryPhone } from "./components/sticker/kit";

const COLOR_WORD: [string, string, number][] = [["c", "C", -5], ["o", "D", 4], ["l", "E", -3], ["o", "F", 5], ["r", "G", -4], [".", "B", 0]];
const TILTS = [-6, 4, -3, 5, -4, 3, -5];

const EXAMPLES = [
  { label: "A first piece", note: "Mary Had a Little Lamb, with letter names and fingering." },
  { label: "A real scan", note: "Burgm\u00fcller's Arabesque, colored from the app's own note detection." },
];

const STEPS = [
  { n: "1", title: "Scan", fill: "E", desc: "Import a PDF or a photo of your sheet music. The notes are found for you.", art: "plain" },
  { n: "2", title: "Edit", fill: "D", desc: "No scanner is perfect. Select any note to fix, move or delete it in a couple of taps.", art: "edit" },
  { n: "3", title: "Read", fill: "F", desc: "Every note is colored by its letter name, with fingering suggestions when you want them.", art: "color" },
  { n: "4", title: "Share", fill: "G", desc: "Save it to your library, export a PDF to print, or AirDrop it to an iPad.", art: "share" },
];

const BUILT_FOR = [
  { title: "Beginners", line: "Play from real sheet music without decoding every note first.", fill: "D" },
  { title: "Returning players", line: "Open the music you already own and read it again.", fill: "G" },
  { title: "Self-taught", line: "Stay in flow longer when practicing alone.", fill: "E" },
  { title: "Visual learners", line: "See the pattern, skip the lookup.", fill: "F" },
  { title: "Parents", line: "Help with practice, even if you don't read music.", fill: "B" },
  { title: "Teachers", line: "A visual layer for early instruction.", fill: "A" },
];

function StepArt({ kind }: { kind: string }) {
  if (kind === "share") {
    return (
      <div className="flex items-center justify-center gap-3 py-3">
        {["Library", "PDF", "AirDrop"].map((t, i) => (
          <span key={t} className="chip" style={{ height: 34, transform: `rotate(${[-4, 3, -2][i]}deg)`, background: i === 1 ? NOTE.E : "#fff" }}>{t}</span>
        ))}
      </div>
    );
  }
  return (
    <div className="relative">
      <Staff bars={ODE[0]} color={kind === "color"} fingers={kind === "color"} />
      {kind === "edit" && <span className="absolute rounded-xl border-[3px] border-dashed" style={{ left: "33%", top: "18%", width: "24%", height: "70%", borderColor: NOTE.A }} />}
    </div>
  );
}

export default function Home() {
  const fadeRef = useRef<HTMLDivElement>(null);
  const { progress: fadeProgress, toggle: toggleFade } = useScrollFade(fadeRef);
  const [example, setExample] = useState(0);
  useReveal();

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative pb-16 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
                Read piano music in{" "}
                <span className="whitespace-nowrap">
                  {COLOR_WORD.map(([ch, L, r], i) => (
                    <span key={i} className="sticker-letter" style={{ color: NOTE[L], ["--r" as string]: `${r}deg`, animationDelay: `${i * 0.14}s`, marginRight: "0.04em" }}>{ch}</span>
                  ))}
                </span>
              </h1>
              <p className="mx-auto mt-7 max-w-xl text-lg font-semibold text-[#454757] sm:text-xl lg:mx-0">
                Reading sheet music is the hard part, whether you&apos;re starting out or coming back. ColorCoded colors every note by its letter name, so you spend less time decoding and more time playing.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="stk-btn text-base" style={{ background: NOTE.E }}>Download for iPhone</a>
                <a href="#play" className="stk-btn text-base">Watch it play <span aria-hidden>&darr;</span></a>
              </div>
              <p className="mt-5 text-sm font-bold text-[#454757]">Free pages every day. Tokens add more when you need them.</p>
            </div>

            <div className="relative mx-auto hidden h-[590px] w-[320px] sm:block">
              <div className="absolute left-[30px] top-0 tilt-r"><ScorePhone /></div>
              <span className="disc absolute -left-4 top-24 h-[74px] w-[74px] text-lg" style={{ background: NOTE.A, color: "#fff" }}>A</span>
              <span className="disc absolute -right-2 top-52 h-[62px] w-[62px] text-lg" style={{ background: NOTE.C, color: "#fff" }}>C</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── COLOR SYSTEM ── */}
      <section className="border-y-[3px] py-14 sm:py-16" style={{ borderColor: INK, background: "#fff" }}>
        <Container>
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="tag">The system</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">Seven notes. Seven colors.</h2>
            <p className="mt-3 text-base font-semibold text-[#454757]">One mapping that repeats every octave. Prefer different colors? Change any of them in the app.</p>
          </div>
          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-4 sm:gap-5">
            {LETTERS.map((L, i) => (
              <div key={L} className="note-pop" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="note-tile flex h-20 w-16 items-center justify-center text-2xl font-black sm:h-24 sm:w-20 sm:text-3xl" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: NOTE[L], border: `3px solid ${INK}`, borderRadius: 20, boxShadow: `0 6px 0 ${INK}`, transform: `rotate(${TILTS[i]}deg)`, color: ["A", "B", "C"].includes(L) ? "#fff" : INK }}>{L}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── BEFORE / AFTER ── */}
      <section id="transformation" className="py-16 sm:py-20">
        <Container>
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="tag" style={{ background: NOTE.G }}>See the difference</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">Same page. Now in color.</h2>
          </div>
          <div className="reveal mt-8 flex flex-wrap justify-center gap-3">
            {EXAMPLES.map((ex, i) => (
              <button key={ex.label} type="button" onClick={() => setExample(i)} aria-pressed={example === i} className="stk-btn sm" style={{ background: example === i ? NOTE.E : "#fff" }}>{ex.label}</button>
            ))}
          </div>
          <div ref={fadeRef} onClick={toggleFade} className="stk reveal-scale reveal-delay-1 relative mx-auto mt-6 max-w-[900px] cursor-pointer overflow-hidden" style={{ boxShadow: `0 8px 0 ${INK}` }}>
            {example === 0 ? (
              <MaryCompare progress={fadeProgress} />
            ) : (
              <>
                <img src="/arabesque-before.jpg" alt="A printed page of Burgmüller's Arabesque" className="block w-full" />
                <img src="/arabesque-after.jpg" alt="The same page with every note colored by its letter name" className="absolute left-0 top-0 w-full transition-none" style={{ opacity: fadeProgress }} />
              </>
            )}
          </div>
          <p className="mt-5 text-center text-sm font-bold text-[#454757]">Tap to compare. {EXAMPLES[example].note}</p>
        </Container>
      </section>

      {/* ── PLAY ── */}
      <PlaySection />

      {/* ── WHO IT'S FOR: starting out / coming back ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="stk reveal-left p-7 sm:p-9" style={{ background: NOTE.D }}>
              <span className="tag">Starting out</span>
              <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">You don&apos;t have to read music first.</h3>
              <p className="mt-4 text-base font-semibold">Colors show you which note. Play shows you when. Pick a ready-made piece from the library and begin with that.</p>
            </div>
            <div className="stk reveal-right p-7 sm:p-9" style={{ background: NOTE.G }}>
              <span className="tag">Coming back</span>
              <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">It comes back. In color.</h3>
              <p className="mt-4 text-base font-semibold">Open the sheet music you already own. Every note is colored by name, so you can read it at a glance.</p>
            </div>
          </div>
          <a href="#stickers" className="stk reveal mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4 hover-pop" style={{ borderRadius: 18 }}>
            <span className="text-base font-extrabold">Helping a kid practice? Practice time, but make it rainbow.</span>
            <span className="text-sm font-bold text-[#454757]">Color this week&apos;s lesson page and match it to stickers on the keys &rarr;</span>
          </a>
        </Container>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="border-y-[3px] py-16 sm:py-20" style={{ borderColor: INK }}>
        <Container>
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="tag" style={{ background: NOTE.F }}>How it works</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">Scan. Edit. Read. Share.</h2>
            <p className="mt-3 text-base font-semibold text-[#454757]">Four steps from paper to color-coded music.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`stk reveal-pop reveal-delay-${i + 1} hover-pop flex flex-col p-5`}>
                <span className="disc h-11 w-11 text-lg" style={{ background: NOTE[s.fill] }}>{s.n}</span>
                <h3 className="mt-4 text-2xl font-black">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm font-semibold leading-relaxed text-[#454757]">{s.desc}</p>
                <div className="mt-4 rounded-2xl border-[2.5px] bg-white px-2 py-1" style={{ borderColor: INK }}><StepArt kind={s.art} /></div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── PUBLIC LIBRARY ── */}
      <section className="border-y-[3px] py-16 sm:py-20" style={{ borderColor: INK, background: NOTE.E }}>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <span className="tag">Start immediately</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">A shelf of pieces, ready to open.</h2>
              <div className="mt-5 space-y-4 text-base font-semibold">
                <p className="max-w-xl leading-relaxed">No sheet music on hand? The public library has pieces that are already colored, from early studies to well-known classics.</p>
                <p className="max-w-xl leading-relaxed">Pick one, tap, and start reading in color. No scanning required.</p>
              </div>
            </div>
            <div className="reveal-scale reveal-delay-1 flex justify-center"><div className="tilt-l hover-pop"><LibraryPhone /></div></div>
          </div>
        </Container>
      </section>

      {/* ── STICKERS ── */}
      <StickerShop />

      {/* ── BUILT FOR ── */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">Built for</h2>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BUILT_FOR.map((item, i) => (
              <div key={item.title} className={`stk reveal reveal-delay-${Math.min(i + 1, 6)} hover-pop p-5`} style={{ borderRadius: 20 }}>
                <span className="swatch block h-6 w-12" style={{ background: NOTE[item.fill], borderRadius: 9, borderWidth: 2.5, boxShadow: `0 3px 0 ${INK}`, transform: `rotate(${TILTS[i]}deg)` }} />
                <h3 className="mt-4 text-lg font-black">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-[#454757]">{item.line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="border-y-[3px] py-16 text-center sm:py-20" style={{ borderColor: INK, background: "#fff" }}>
        <Container>
          <Swatches size={38} />
          <h2 className="mt-8 text-4xl font-black tracking-tight sm:text-5xl">Free pages every day.</h2>
          <p className="mx-auto mt-4 max-w-lg text-base font-semibold text-[#454757]">Color a set number of pages free every day. Tokens add more when you need them. Play, editing, custom colors and the public library are free.</p>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="stk-btn mt-8 text-lg" style={{ background: NOTE.E }}>Download for iPhone</a>
        </Container>
      </section>

      <FAQ />

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-2xl"><FeedbackCard /></div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
