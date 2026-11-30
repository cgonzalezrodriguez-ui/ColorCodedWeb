// Sticker-book building blocks shared across the site.
// Colors are the app's default note palette (locked) and StickerTheme ink/paper.
export const NOTE: Record<string, string> = {
  C: "#E0292E", D: "#F28014", E: "#F7D11F", F: "#33B83D", G: "#00ADC7", A: "#1F5CEB", B: "#B838DB",
};
export const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
export const INK = "#1b1b1f";
export const APP_STORE_URL = "https://apps.apple.com/us/app/colorcoded-music/id6759799607";

const STEP: Record<string, number> = { C: -2, D: -1, E: 0, F: 1, G: 2, A: 3, B: 4 };
const FINGER: Record<string, number> = { C: 1, D: 2, E: 3, F: 4, G: 5 };
const CLEF = "M22 62C16 62 14 54 21 52C30 50 34 60 28 68C22 76 8 72 8 60C8 46 28 38 28 22C28 12 22 8 20 16C18 24 20 40 24 78C25 88 18 92 13 86";

// Ode to Joy theme (Beethoven, public domain), two bars per system.
export const ODE: string[][][] = [
  [["E", "E", "F", "G"], ["G", "F", "E", "D"]],
  [["C", "C", "D", "E"], ["E", "D", "D"]],
  [["E", "E", "F", "G"], ["G", "F", "E", "D"]],
  [["C", "C", "D", "E"], ["D", "C", "C"]],
];

export function Staff({ bars, color = true, fingers = false, w = 220 }: { bars: string[][]; color?: boolean; fingers?: boolean; w?: number }) {
  const top = fingers ? 22 : 14;
  const h = fingers ? 58 : 50;
  const n = bars.reduce((a, b) => a + b.length, 0);
  const x0 = 36;
  const dx = (w - x0 - 6) / (n + bars.length * 0.4);
  const items: React.ReactNode[] = [];
  let x = x0;
  bars.forEach((bar, bi) => {
    bar.forEach((L, ni) => {
      const st = STEP[L];
      const y = top + 24 - st * 3;
      const c = color ? NOTE[L] : INK;
      const k = `${bi}-${ni}`;
      if (st <= -2) items.push(<line key={`l${k}`} x1={x - 6.5} x2={x + 6.5} y1={y} y2={y} stroke={INK} strokeWidth={0.8} />);
      items.push(<line key={`s${k}`} x1={x + 3.9} x2={x + 3.9} y1={y - 1} y2={y - 19} stroke={INK} strokeWidth={1} />);
      items.push(<ellipse key={`n${k}`} cx={x} cy={y} rx={4.6} ry={3.3} transform={`rotate(-20 ${x} ${y})`} fill={c} />);
      if (fingers) items.push(<text key={`f${k}`} x={x} y={Math.min(y - 23, top - 5)} textAnchor="middle" fontSize={7.5} fontWeight={800} fill="#00738c">{FINGER[L] ?? ""}</text>);
      x += dx;
    });
    if (bi < bars.length - 1) items.push(<line key={`b${bi}`} x1={x - dx * 0.4} x2={x - dx * 0.4} y1={top} y2={top + 24} stroke={INK} strokeWidth={0.7} />);
    x += dx * 0.4;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" aria-hidden className="block">
      {[0, 1, 2, 3, 4].map((i) => (<line key={i} x1={1} x2={w - 1} y1={top + i * 6} y2={top + i * 6} stroke={INK} strokeWidth={0.7} />))}
      <line x1={1} x2={1} y1={top} y2={top + 24} stroke={INK} strokeWidth={0.9} />
      <line x1={w - 1} x2={w - 1} y1={top} y2={top + 24} stroke={INK} strokeWidth={0.9} />
      <g transform={`translate(2 ${top - 18}) scale(.6)`} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round">
        <path d={CLEF} />
        <circle cx={14.5} cy={85} r={2.6} fill={INK} stroke="none" />
      </g>
      {items}
    </svg>
  );
}

export function Swatches({ size = 34 }: { size?: number }) {
  const tilts = [-6, 4, -3, 5, -4, 3, -5];
  return (
    <div className="flex justify-center" style={{ gap: size * 0.24 }} aria-hidden>
      {LETTERS.map((L, i) => (
        <span key={L} className="swatch" style={{ width: size, height: size * 1.35, borderRadius: size * 0.3, background: NOTE[L], transform: `rotate(${tilts[i]}deg)` }} />
      ))}
    </div>
  );
}

const TABS: [string, string][] = [["Score", "E"], ["Play", "G"], ["Feed", "F"], ["Profile", "D"]];

function Chrome({ title, on, children }: { title: string; on: string; children: React.ReactNode }) {
  return (
    <div className="phone" aria-hidden>
      <div className="phone-screen">
        <div className="flex items-center justify-between px-6 pt-2 text-[11px] font-bold"><span>9:41</span><span className="h-2 w-8 rounded-full" style={{ background: INK }} /></div>
        <div className="flex items-center justify-between px-3 pb-2 pt-1.5">
          <span className="chip">•••</span><b className="text-[15px] font-black">{title}</b><span className="chip">+</span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden px-2.5 pb-2">{children}</div>
        <div className="stk mx-3.5 mb-3 flex gap-1 p-1" style={{ borderRadius: 20, boxShadow: `0 5px 0 ${INK}` }}>
          {TABS.map(([t, f]) => (
            <span key={t} className="flex-1 rounded-[14px] py-1.5 text-center text-[9px] font-extrabold" style={{ background: t === on ? NOTE[f] : "transparent", color: t === on ? INK : "#454757" }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ScorePhone({ fingers = false }: { fingers?: boolean }) {
  return (
    <Chrome title="ColorCoded" on="Score">
      <div className="h-full rounded-[3px] bg-white px-2 pb-1 pt-3 shadow-[0_1px_5px_rgba(27,27,31,.25)]">
        <div className="text-center font-serif text-[14px] font-bold">Ode to Joy</div>
        <div className="mb-1 text-right font-serif text-[7.5px] italic">L. van Beethoven</div>
        {ODE.concat(ODE.slice(0, fingers ? 0 : 1)).map((bars, i) => (<div key={i} className="my-2"><Staff bars={bars} fingers={fingers} /></div>))}
      </div>
    </Chrome>
  );
}

const LIBRARY: [string, string, string, string][] = [
  ["Ode to Joy", "Beethoven", "Elementary", "G"], ["Minuet in G", "Petzold", "Elementary", "G"], ["Arabesque", "Burgmüller", "Elementary", "G"],
  ["Prelude in C", "J. S. Bach", "Intermediate", "E"], ["Gymnopédie No. 1", "Satie", "Intermediate", "E"], ["Für Elise", "Beethoven", "Intermediate", "E"],
];

export function LibraryPhone() {
  return (
    <Chrome title="Public Library" on="Score">
      <div className="pt-1">
        {LIBRARY.map(([t, c, d, f]) => (
          <div key={t} className="stk mx-1 mb-3 flex items-center justify-between gap-2 px-3 py-2" style={{ borderRadius: 16, boxShadow: `0 4px 0 ${INK}` }}>
            <div><b className="block text-[12.5px] font-extrabold">{t}</b><small className="text-[9.5px] font-bold text-[#454757]">{c}</small></div>
            <span className="whitespace-nowrap rounded-full border-2 px-2 py-0.5 text-[8.5px] font-extrabold" style={{ borderColor: INK, background: NOTE[f] }}>{d}</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
}
