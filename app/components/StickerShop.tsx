import Container from "./Container";

const ETSY_ROWS = [
  ["#DC2626","#DC2626","#DC2626","#DC2626","#DC2626","#DC2626","#DC2626","#DC2626"],
  ["#DC2626","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E"],
  ["#F28014","#F28014","#F28014","#F28014","#F28014","#F28014","#F28014","#F28014"],
  ["#F28014","#FB923C","#FB923C","#FB923C","#FB923C","#FB923C","#FB923C","#FB923C"],
  ["#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F"],
  ["#FACC15","#FACC15","#FACC15","#FACC15","#FACC15","#FACC15","#FACC15","#FACC15"],
  ["#16A34A","#16A34A","#16A34A","#16A34A","#16A34A","#16A34A","#16A34A","#16A34A"],
  ["#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D"],
  ["#0891B2","#0891B2","#0891B2","#0891B2","#0891B2","#0891B2","#0891B2","#0891B2"],
  ["#06B6D4","#06B6D4","#06B6D4","#06B6D4","#06B6D4","#06B6D4","#06B6D4","#06B6D4"],
  ["#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB"],
  ["#7C3AED","#7C3AED","#7C3AED","#7C3AED","#7C3AED","#7C3AED","#7C3AED","#7C3AED"],
  ["#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB"],
  ["#EC4899","#EC4899","#EC4899","#EC4899","#EC4899","#EC4899","#EC4899","#EC4899"],
];


const MINI_ROWS = [["#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E"],["#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E","#E0292E"],["#F28014","#F28014","#F28014","#F28014","#F28014","#F28014","#F28014","#F28014"],["#F28014","#F28014","#F28014","#F28014","#F28014","#F28014","#F28014","#F28014"],["#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F","#F7D11F"],["#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D"],["#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D","#33B83D"],["#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB"],["#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB"],["#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB","#1F5CEB"],["#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB"],["#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB","#B838DB"],["#EC4899","#EC4899","#EC4899","#EC4899","#EC4899","#EC4899","#EC4899","#EC4899"]];

const KEY_COLORS = [
  { note: "C", hex: "#E0292E" },
  { note: "D", hex: "#F28014" },
  { note: "E", hex: "#F7D11F" },
  { note: "F", hex: "#33B83D" },
  { note: "G", hex: "#00ADC7" },
  { note: "A", hex: "#1F5CEB" },
  { note: "B", hex: "#B838DB" },
];

const STICKERS = [
  { id: "etsy", name: "Rainbow Dot Sticker Sheet", desc: "Colorful circle dots on a sheet. Peel, stick, done.", store: "Etsy", rotate: "1deg", url: "https://www.etsy.com/listing/249252840/dot-stickers-new-rainbow-colors-fits-all" },
  { id: "mini", name: "Mini Color Dot Stickers", desc: "Compact rainbow columns. Clean layout, easy to peel.", store: "Amazon", rotate: "-1deg", url: "https://www.amazon.com/dp/B0CKZHPZG1?tag=colorcodedapp-20" },
  { id: "keys", name: "Rainbow Piano Key Stickers", desc: "Color-coded key labels with note letters. Made for piano.", store: "Amazon", rotate: "1.5deg", url: "https://www.amazon.com/dp/B0CXFBTWJH?tag=colorcodedapp-20" },
];

function DotSheet({ rows, rotate }: { rows: string[][]; rotate: string }) {
  return (
    <div className="flex items-center justify-center py-5 px-4">
      <div className="rounded-xl border-[2.5px] border-[#1b1b1f] bg-white px-3 py-2.5 shadow-[0_4px_0_#1b1b1f]" style={{ transform: `rotate(${rotate})` }}>
        <div className="flex flex-col gap-1">{rows.map((row, ri) => (<div key={ri} className="flex gap-1">{row.map((hex, ci) => (<div key={ci} className="h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5" style={{ backgroundColor: hex }} />))}</div>))}</div>
      </div>
    </div>
  );
}

function KeySheet({ rotate }: { rotate: string }) {
  return (
    <div className="flex items-center justify-center py-5 px-4">
      <div className="rounded-xl border-[2.5px] border-[#1b1b1f] bg-white px-3 py-2.5 shadow-[0_4px_0_#1b1b1f]" style={{ transform: `rotate(${rotate})` }}>
        <div className="flex flex-col gap-1">{[0,1,2,3].map((row) => (<div key={row} className="flex gap-0.5">{KEY_COLORS.map(({ note, hex }) => (<div key={`${row}-${note}`} className="flex h-5 w-5 items-center justify-center rounded-sm text-[7px] font-bold text-white sm:h-6 sm:w-6 sm:text-[8px]" style={{ backgroundColor: hex }}>{note}</div>))}</div>))}</div>
      </div>
    </div>
  );
}

export default function StickerShop() {
  return (
    <section id="stickers" className="py-16 sm:py-20">
      <Container>
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="tag" style={{ background: "#F28014" }}>Recommended</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Bring the colors to your keyboard.</h2>
          <p className="mt-3 text-base font-semibold text-[#454757]">Add colored stickers to your piano keys so the colors on the page match the keys under your fingers. Stickers a different shade? Set each note&apos;s color in the app to match.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
          {STICKERS.map((item) => (
            <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className="stk reveal hover-pop group flex flex-col overflow-hidden">
              <div className="border-b-[3px] border-[#1b1b1f] bg-[#f4f6ff]">{item.id === "keys" ? <KeySheet rotate={item.rotate} /> : <DotSheet rows={item.id === "etsy" ? ETSY_ROWS : MINI_ROWS} rotate={item.rotate} />}</div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-black uppercase tracking-widest text-[#454757]">{item.store}</span>
                <h3 className="mt-1 text-base font-black">{item.name}</h3>
                <p className="mt-1 flex-1 text-sm font-semibold leading-relaxed text-[#454757]">{item.desc}</p>
                <div className="mt-3 text-sm font-extrabold">Shop now <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span></div>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-6 text-center text-xs font-semibold text-[#454757]">Some links may be affiliate links.</p>
      </Container>
    </section>
  );
}
