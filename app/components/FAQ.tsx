"use client";

import { useState } from "react";
import Container from "./Container";

const FAQ_ITEMS = [
  {
    question: "Is this for beginners only?",
    answer:
      "No. It is built for beginners first, and it works just as well if you played years ago and the reading has gone rusty. Parents and teachers use it to color-code lesson pages.",
  },
  {
    question: "Is the app available now?",
    answer:
      "Yes. ColorCoded is on the App Store for iPhone.",
  },
  {
    question: "Do I need to know how to read sheet music?",
    answer:
      "No. ColorCoded is designed to make reading sheet music more intuitive. The color system helps connect notes on the page to keys on the keyboard, so beginners can start recognizing patterns faster while still learning traditional notation.",
  },
  {
    question: "Does this replace traditional sheet music?",
    answer:
      "No. ColorCoded is meant to support traditional notation, not replace it. The goal is to reduce the initial friction of reading music so learners can focus more on rhythm, expression, and practice.",
  },
  {
    question: "What devices will ColorCoded work on?",
    answer:
      "iPhone. iPad support is planned. You can also export a colored page and open it on an iPad or print it.",
  },
  {
    question: "What type of sheet music can I upload?",
    answer:
      "You can upload photos or PDFs of standard sheet music. ColorCoded detects noteheads and maps them to the color system automatically.",
  },
  {
    question: "Is ColorCoded free?",
    answer:
      "You can color a set number of pages free every day, and token packs add more pages when you need them. Editing, Play, custom colors, and the public library are free.",
  },
  {
    question: "What is Play?",
    answer:
      "Play turns a piece you have scanned into falling notes in the same colors, so you can follow it through at the keyboard before reading it from the page.",
  },
  {
    question: "Can I change the colors?",
    answer:
      "Yes. Each note name has a default color, and you can pick your own for any of them. There is also a color-blind friendly mode that adds a shape to each note.",
  },
  {
    question: "How accurate is the note detection?",
    answer:
      "It works well on clean, printed sheet music. Handwritten scores and low-quality photos may need more manual cleanup. That's why the editor exists - you can fix anything the scanner misses.",
  },
  {
    question: "Can I use it while practicing at the piano?",
    answer:
      "Yes. You can prop your phone on the piano stand, AirDrop the colored PDF to an iPad, or print it out. Whatever works best for your setup.",
  },
] as const;

export default function FAQ() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-black tracking-tight sm:text-4xl">Questions</h2>
          <div className="mt-8 space-y-4">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={item.question} className="stk overflow-hidden" style={{ borderRadius: 18, boxShadow: "0 4px 0 #1b1b1f" }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-extrabold">{item.question}</span>
                    <span className={`chip shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} style={{ background: isOpen ? "#F7D11F" : "#fff" }} aria-hidden>+</span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-200 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                    <p className="px-5 pb-5 text-sm font-semibold leading-relaxed text-[#454757]">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
