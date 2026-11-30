import Link from "next/link";
import Container from "./Container";
import { Swatches } from "./sticker/kit";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-[#1b1b1f] bg-white py-12">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="max-w-sm">
            <p className="text-xl font-black tracking-tight">ColorCoded</p>
            <p className="mt-2 text-sm font-semibold text-[#454757]">Helping musicians read piano music in color.</p>
            <div className="mt-5 flex justify-start"><Swatches size={20} /></div>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
            <nav className="flex flex-col gap-3 text-sm font-bold" aria-label="Footer">
              <span className="text-xs font-black uppercase tracking-wider text-[#454757]">Links</span>
              <Link href="/privacy" className="hover:underline">Privacy</Link>
              <Link href="/support" className="hover:underline">Support</Link>
              <a href="mailto:support@color-coded.app" className="hover:underline">Contact</a>
            </nav>
            <div className="flex flex-col gap-3 text-sm font-bold">
              <span className="text-xs font-black uppercase tracking-wider text-[#454757]">Contact</span>
              <p>Email: <a href="mailto:support@color-coded.app" className="underline">support@color-coded.app</a></p>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t-2 border-[#d5d9ea] pt-6 text-center text-sm font-semibold text-[#454757]">© 2026 ColorCoded. All rights reserved.</div>
      </Container>
    </footer>
  );
}
