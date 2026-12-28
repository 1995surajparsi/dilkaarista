"use client";

import { useState, type ReactNode } from "react";
import { Dancing_Script, Nunito } from "next/font/google";

const script = Dancing_Script({ subsets: ["latin"], weight: ["700"] });
const body = Nunito({ subsets: ["latin"] });

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const PASSCODE = "2503"; // 4 digits
const DATE = { year: 2026, month: 3, day: 25 }; // the day it became official
const PHOTOS = "/ani"; // put 1.jpg to 8.jpg in public/ani/
const FIRSTS = ["first video call", "first photos", "first I love you"];
const NOTE =
    "You are the best thing that has happened to me. I am so happy to have you in my life.";
const LETTER = [
    "Happy anniversary!",
    "Being with you feels easy and safe. You make ordinary days something I look forward to.",
    "Thank you for choosing me, for listening, and for showing up even when you are tired.",
    "I can't wait for every laugh still to come.",
];
/* -------------------------------------------- */

function Photo({ n, className = "" }: { n: number; className?: string }) {
    const [missing, setMissing] = useState(false);
    return (
        <div className={`overflow-hidden bg-[#f3d9d2] flex items-center justify-center ${className}`}>
            {missing ? (
                <span className="text-sm text-[#8e1f1a]">{n}.jpg</span>
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={`${PHOTOS}/${n}.jpg`}
                    alt={`Our memory ${n}`}
                    className="h-full w-full object-cover"
                    ref={(el) => {
                        if (el?.complete && el.naturalWidth === 0) setMissing(true);
                    }}
                    onError={() => setMissing(true)}
                />
            )}
        </div>
    );
}

function Button({ onClick, children }: { onClick: () => void; children: ReactNode }) {
    return (
        <button
            onClick={onClick}
            className="rounded-full bg-[#b3261e] px-8 py-3 font-bold text-white shadow-md transition active:scale-95 hover:bg-[#8e1f1a] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#f4a6a0]"
        >
            {children}
        </button>
    );
}

const title = `${script.className} text-5xl sm:text-6xl text-[#8e1f1a]`;

export default function AniClient() {
    const [page, setPage] = useState(0);
    const [code, setCode] = useState("");
    const [wrong, setWrong] = useState(false);

    function press(key: string) {
        if (key === "⌫") return setCode(code.slice(0, -1));
        const next = code + key;
        if (next.length < 4) return setCode(next);
        setCode("");
        if (next === PASSCODE) setPage(1);
        else setWrong(true);
    }

    const { year, month, day } = DATE;
    const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7; // Monday first
    const total = new Date(year, month, 0).getDate();
    const monthName = new Date(year, month - 1).toLocaleString("en-US", { month: "long" });

    const pages: ReactNode[] = [
        wrong ? (
            <>
                <div className="text-8xl">🙀</div>
                <h1 className={title}>Wrong passcode</h1>
                <Button onClick={() => setWrong(false)}>Try again</Button>
            </>
        ) : (
            <>
                <div className="text-7xl">🐱❤️🐱</div>
                <h1 className={title}>Enter our passcode</h1>
                <div className="flex gap-3" aria-label={`${code.length} of 4 digits entered`}>
                    {[0, 1, 2, 3].map((i) => (
                        <span key={i} className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#b3261e] text-2xl">
                            {i < code.length ? "♥" : ""}
                        </span>
                    ))}
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k) =>
                        k ? (
                            <button
                                key={k}
                                onClick={() => press(k)}
                                aria-label={k === "⌫" ? "Delete" : k}
                                className="h-16 w-16 rounded-full bg-[#b3261e] text-2xl font-bold text-white active:scale-90 focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#f4a6a0]"
                            >
                                {k}
                            </button>
                        ) : (
                            <span key="blank" />
                        )
                    )}
                </div>
            </>
        ),

        <>
            <h1 className={title}>I made something for you</h1>
            <div className="text-9xl">🎁</div>
            <Button onClick={() => setPage(2)}>Open your surprise</Button>
        </>,

        <>
            <h1 className={`${script.className} text-7xl sm:text-8xl text-[#8e1f1a]`}>Happy Anniversary</h1>
            <p>A small reminder of how much you mean to me</p>
        </>,

        <>
            <h1 className={title}>The day it became official</h1>
            <Photo n={1} className="h-48 w-full rounded-lg" />
            <div className="w-full rounded-2xl bg-[#b3261e] p-4 text-white">
                <p className={`${script.className} text-3xl`}>{monthName} {year}</p>
                <div className="mt-2 grid grid-cols-7 gap-1 text-sm">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <b key={i}>{d}</b>)}
                    {Array.from({ length: offset }, (_, i) => <span key={`e${i}`} />)}
                    {Array.from({ length: total }, (_, i) => (
                        <span key={i} className={i + 1 === day ? "rounded-full bg-white font-bold text-[#b3261e]" : ""}>
                            {i + 1}
                        </span>
                    ))}
                </div>
            </div>
        </>,

        <>
            <h1 className={title}>Our firsts</h1>
            <div className="flex flex-wrap justify-center gap-5">
                {FIRSTS.map((label, i) => (
                    <figure key={label}>
                        <Photo n={i + 2} className="h-32 w-32 rounded-[50%_50%_45%_45%]" />
                        <figcaption className="mt-1 text-sm">♥ {label}</figcaption>
                    </figure>
                ))}
            </div>
        </>,

        <>
            <h1 className={title}>Always and forever</h1>
            <Photo n={5} className="h-72 w-56 rounded-full border-8 border-[#b3261e]" />
            <p className="text-lg">{NOTE}</p>
            <div className="text-5xl">💐</div>
        </>,

        <>
            <h1 className={title}>Little moments</h1>
            <div className="grid grid-cols-2 gap-4 border-t-2 border-[#8e1f1a] pt-3">
                {[6, 7, 8, 1].map((n, i) => (
                    <div key={n} className={`bg-white p-2 pb-8 shadow-lg ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
                        <Photo n={n} className="h-32 w-32" />
                    </div>
                ))}
            </div>
        </>,

        <>
            <h1 className={title}>To the love of my life</h1>
            <div className="space-y-3 rounded-2xl border-4 border-dashed border-[#b3261e] bg-white p-6 text-left leading-relaxed">
                {LETTER.map((line) => <p key={line}>{line}</p>)}
                <p className="text-right text-2xl">❤️</p>
            </div>
        </>,
    ];

    return (
        <main className={`${body.className} min-h-screen flex items-center justify-center bg-[#b3261e] p-4 text-[#4a1512]`}>
            <section className="flex min-h-[85vh] w-full max-w-lg flex-col items-center justify-center gap-6 rounded-[2rem] bg-[#fff6f1] p-6 text-center">
                {pages[page]}
                {page > 1 && (
                    <nav className="flex gap-3">
                        <Button onClick={() => setPage(page - 1)}>Back</Button>
                        {page < pages.length - 1 ? (
                            <Button onClick={() => setPage(page + 1)}>Next</Button>
                        ) : (
                            <Button onClick={() => { setPage(0); setCode(""); }}>Start again</Button>
                        )}
                    </nav>
                )}
            </section>
        </main>
    );
}