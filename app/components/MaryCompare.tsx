import { NOTE, INK } from "./sticker/kit";

// "Mary Had a Little Lamb" (traditional, public domain), drawn as crisp vector notation.
// progress 0 = plain black page, 1 = colored page with letter names and fingering.
type N = [string, number, "q" | "h" | "w"]; // letter, beat, duration
const RH: N[][] = [
  [["E", 0, "q"], ["D", 1, "q"], ["C", 2, "q"], ["D", 3, "q"]],
  [["E", 0, "q"], ["E", 1, "q"], ["E", 2, "h"]],
  [["D", 0, "q"], ["D", 1, "q"], ["D", 2, "h"]],
  [["E", 0, "q"], ["G", 1, "q"], ["G", 2, "h"]],
  [["E", 0, "q"], ["D", 1, "q"], ["C", 2, "q"], ["D", 3, "q"]],
  [["E", 0, "q"], ["E", 1, "q"], ["E", 2, "q"], ["E", 3, "q"]],
  [["D", 0, "q"], ["D", 1, "q"], ["E", 2, "q"], ["D", 3, "q"]],
  [["C", 0, "w"]],
];
const LH: N[][] = [
  [["C", 0, "h"], ["G", 2, "h"]], [["C", 0, "h"], ["G", 2, "h"]], [["G", 0, "h"], ["B", 2, "h"]], [["C", 0, "h"], ["G", 2, "h"]],
  [["C", 0, "h"], ["G", 2, "h"]], [["C", 0, "h"], ["G", 2, "h"]], [["G", 0, "h"], ["B", 2, "h"]], [["C", 0, "w"]],
];
const T_STEP: Record<string, number> = { C: -2, D: -1, E: 0, G: 2 }; // E4 = bottom line
const B_STEP: Record<string, number> = { G: 0, B: 2, C: 3 }; // G2 = bottom line
const RH_FINGER: Record<string, number> = { C: 1, D: 2, E: 3, G: 5 };
const LH_FINGER: Record<string, number> = { C: 1, B: 2, G: 4 };
const TREBLE = "M22 62C16 62 14 54 21 52C30 50 34 60 28 68C22 76 8 72 8 60C8 46 28 38 28 22C28 12 22 8 20 16C18 24 20 40 24 78C25 88 18 92 13 86";
const TEAL = "#00738c";
const X0 = 124, X1 = 872, BAR_W = (X1 - X0) / 4;

function System({ y0, bars, first }: { y0: number; bars: number; first: boolean }) {
  const base: React.ReactNode[] = [];
  const color: React.ReactNode[] = [];
  const tBottom = y0 + 40, bTop = y0 + 92, bBottom = bTop + 40;
  for (let i = 0; i < 5; i++) {
    base.push(<line key={`t${i}`} x1={40} x2={X1} y1={y0 + i * 10} y2={y0 + i * 10} stroke={INK} strokeWidth={1} />);
    base.push(<line key={`b${i}`} x1={40} x2={X1} y1={bTop + i * 10} y2={bTop + i * 10} stroke={INK} strokeWidth={1} />);
  }
  base.push(<line key="l" x1={40} x2={40} y1={y0} y2={bBottom} stroke={INK} strokeWidth={1.6} />);
  base.push(<path key="brace" d={`M34 ${y0} C22 ${y0 + 30} 38 ${y0 + 50} 26 ${y0 + 66} C38 ${y0 + 82} 22 ${y0 + 102} 34 ${bBottom}`} fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />);
  base.push(<g key="tc" transform={`translate(46 ${y0 - 30})`} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round"><path d={TREBLE} /><circle cx={14.5} cy={85} r={2.8} fill={INK} stroke="none" /></g>);
  base.push(<g key="bc" transform={`translate(50 ${bTop})`}><path d="M8 13C8 2 25 -1 27 13C28 26 16 36 4 41" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" /><circle cx={9} cy={12} r={4} fill={INK} /><circle cx={35} cy={5} r={2.2} fill={INK} /><circle cx={35} cy={15} r={2.2} fill={INK} /></g>);
  if (first) {
    [y0, bTop].forEach((y, k) => {
      base.push(<text key={`ts${k}a`} x={106} y={y + 19} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={24} fill={INK}>4</text>);
      base.push(<text key={`ts${k}b`} x={106} y={y + 39} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={24} fill={INK}>4</text>);
    });
  }
  for (let b = 0; b < 4; b++) {
    const bi = bars + b, bx = X0 + b * BAR_W;
    const end = bx + BAR_W;
    const last = bi === 7;
    base.push(<line key={`bl${b}`} x1={end} x2={end} y1={y0} y2={bBottom} stroke={INK} strokeWidth={last ? 4 : 1.2} />);
    if (last) base.push(<line key="fin" x1={end - 8} x2={end - 8} y1={y0} y2={bBottom} stroke={INK} strokeWidth={1.2} />);
    const place = (notes: N[], treble: boolean) => notes.forEach(([L, beat, dur], ni) => {
      const x = bx + 28 + (beat * (BAR_W - 30)) / 4;
      const step = treble ? T_STEP[L] : B_STEP[L];
      const y = (treble ? tBottom : bBottom) - step * 5;
      const k = `${treble ? "r" : "l"}${b}-${ni}`;
      const tr = `rotate(-20 ${x} ${y})`;
      if (treble && step <= -2) base.push(<line key={`lg${k}`} x1={x - 11} x2={x + 11} y1={y} y2={y} stroke={INK} strokeWidth={1.2} />);
      if (dur !== "w") base.push(<line key={`st${k}`} x1={x + 6.6} x2={x + 6.6} y1={y - 1.5} y2={y - 33} stroke={INK} strokeWidth={1.4} />);
      base.push(dur === "q"
        ? <ellipse key={`n${k}`} cx={x} cy={y} rx={7.4} ry={5.2} transform={tr} fill={INK} />
        : <ellipse key={`n${k}`} cx={x} cy={y} rx={6.6} ry={4.4} transform={tr} fill="#fff" stroke={INK} strokeWidth={2.2} />);
      color.push(<ellipse key={`c${k}`} cx={x} cy={y} rx={7.8} ry={5.6} transform={tr} fill={NOTE[L]} stroke={INK} strokeWidth={0.6} />);
      color.push(<text key={`f${k}`} x={x} y={treble ? Math.min(y - 38, y0 - 8) : bBottom + 24} textAnchor="middle" fontSize={17} fontWeight={800} fill={TEAL} fontFamily="ui-rounded, system-ui, sans-serif">{treble ? RH_FINGER[L] : LH_FINGER[L]}</text>);
      if (treble) color.push(<text key={`t${k}`} x={x} y={tBottom + 30} textAnchor="middle" fontSize={17} fontFamily="Georgia, serif" fill={INK}>{L}</text>);
    });
    place(RH[bi], true);
    place(LH[bi], false);
  }
  return <>{base}<g className="mary-color">{color}</g></>;
}

export default function MaryCompare({ progress }: { progress: number }) {
  return (
    <svg viewBox="0 0 900 500" className="block w-full bg-white" role="img" aria-label="Mary Had a Little Lamb, shown as plain sheet music and as color-coded sheet music with letter names and fingering" style={{ ["--p" as string]: progress }}>
      <text x={450} y={52} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize={30} fill={INK}>Mary Had a Little Lamb</text>
      <System y0={108} bars={0} first />
      <System y0={318} bars={4} first={false} />
    </svg>
  );
}
