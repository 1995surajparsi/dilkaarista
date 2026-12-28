"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Great_Vibes, Cormorant_Garamond } from "next/font/google";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "700"] });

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

function Photo({ n, className = "", onOpen }: { n: number; className?: string; onOpen: (n: number) => void }) {
    const [missing, setMissing] = useState(false);
    return (
        <button
            type="button"
            disabled={missing}
            onClick={() => onOpen(n)}
            aria-label={`View memory ${n}`}
            className={`photo relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-100 to-rose-200 ${className}`}
        >
            {missing ? (
                <span className="text-sm text-[#7a1633]">{n}.jpg</span>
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
        </button>
    );
}

function Button({ onClick, children }: { onClick: () => void; children: ReactNode }) {
    return (
        <button
            onClick={onClick}
            className="lift rounded-full bg-gradient-to-r from-[#8c1c3f] to-[#c2486a] px-7 py-2.5 text-lg font-bold text-white shadow-lg shadow-rose-900/30 focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-200"
        >
            {children}
        </button>
    );
}

// Fixed values keep server and browser output identical
const FLOATERS = Array.from({ length: 22 }, (_, i) => ({
    heart: i % 3 === 0,
    left: (i * 37 + 5) % 100,
    size: i % 3 === 0 ? 10 + (i % 5) * 3 : 2 + (i % 3),
    duration: 11 + (i % 7) * 2,
    delay: -((i * 13) % 23),
}));

const CSS = `
.rise > * { animation: rise .9s cubic-bezier(.2,.7,.2,1) both; }
.rise > :nth-child(2) { animation-delay: .15s; }
.rise > :nth-child(3) { animation-delay: .3s; }
.rise > :nth-child(4) { animation-delay: .45s; }
@keyframes rise { from { opacity: 0; transform: translateY(22px) scale(.97); } }
.floater { position: absolute; bottom: -30px; animation: float linear infinite; }
@keyframes float {
  10%, 80% { opacity: .6; }
  from { opacity: 0; transform: translate3d(0,0,0); }
  to { opacity: 0; transform: translate3d(30px,-110vh,0) rotate(30deg); }
}
.beat { animation: beat 2.4s ease-in-out infinite; }
@keyframes beat { 50% { transform: scale(1.08); } }
.lift { transition: transform .3s, filter .3s; }
.lift:active { transform: scale(.94); }
.photo img { transition: transform .7s ease; }
@media (hover: hover) {
  .lift:hover { transform: translateY(-3px); filter: brightness(1.08); }
  .photo:enabled:hover img { transform: scale(1.08); }
}
@media (prefers-reduced-motion: reduce) {
  .rise > *, .beat { animation: none; }
  .floater { display: none; }
}
`;

const title = `${script.className} text-5xl sm:text-6xl leading-tight text-[#7a1633]`;

export default function AniClient() {
    const [page, setPage] = useState(0);
    const [code, setCode] = useState("");
    const [wrong, setWrong] = useState(false);
    const [open, setOpen] = useState<number | null>(null);

    useEffect(() => {
        const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
        window.addEventListener("keydown", close);
        return () => window.removeEventListener("keydown", close);
    }, []);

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
                <div className="beat text-6xl">🐱❤️🐱</div>
                <h1 className={title}>Enter our passcode</h1>
                <div className="flex gap-3" aria-label={`${code.length} of 4 digits entered`}>
                    {[0, 1, 2, 3].map((i) => (
                        <span key={i} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-300 bg-white/60 text-2xl text-[#8c1c3f] shadow-inner">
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
                                className="h-16 w-16 lift h-16 w-16 rounded-full border border-white bg-white/60 text-2xl font-bold text-[#7a1633] shadow-md shadow-rose-900/10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-rose-400"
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
            <div className="beat text-9xl drop-shadow-xl">🎁</div>
            <Button onClick={() => setPage(2)}>Open your surprise</Button>
        </>,

        <>
            <h1 className={`${script.className} text-7xl sm:text-8xl leading-tight text-[#7a1633]`}>Happy Anniversary</h1>
            <p className="text-xl">A small reminder of how much you mean to me</p>
        </>,

        <>
            <h1 className={title}>The day it became official</h1>
            <Photo onOpen={setOpen} n={1} className="h-48 w-full rounded-lg" />
            <div className="w-full rounded-3xl bg-gradient-to-br from-[#7a1633] to-[#b83a5e] p-4 text-white shadow-xl">
                <p className={`${script.className} text-3xl`}>{monthName} {year}</p>
                <div className="mt-2 grid grid-cols-7 gap-1 text-sm">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <b key={i}>{d}</b>)}
                    {Array.from({ length: offset }, (_, i) => <span key={`e${i}`} />)}
                    {Array.from({ length: total }, (_, i) => (
                        <span key={i} className={i + 1 === day ? "rounded-full bg-white font-bold text-[#8c1c3f]" : ""}>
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
                        <Photo onOpen={setOpen} n={i + 2} className="h-32 w-32 rounded-[50%_50%_45%_45%]" />
                        <figcaption className="mt-1 text-sm">♥ {label}</figcaption>
                    </figure>
                ))}
            </div>
        </>,

        <>
            <h1 className={title}>Always and forever</h1>
            <Photo onOpen={setOpen} n={5} className="h-72 w-56 rounded-full border-4 border-white shadow-2xl shadow-rose-900/30" />
            <p className="text-xl leading-relaxed">{NOTE}</p>
            <div className="text-5xl">💐</div>
        </>,

        <>
            <h1 className={title}>Little moments</h1>
            <div className="grid grid-cols-2 gap-4 border-t border-[#7a1633]/40 pt-4">
                {[6, 7, 8, 1].map((n, i) => (
                    <div key={n} className={`lift rounded-sm bg-white p-2 pb-8 shadow-xl ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
                        <Photo onOpen={setOpen} n={n} className="h-32 w-32" />
                    </div>
                ))}
            </div>
        </>,

        <>
            <h1 className={title}>To the love of my life</h1>
            <div className="space-y-3 rounded-3xl border border-white bg-white/60 p-6 text-left text-xl leading-relaxed shadow-xl shadow-rose-900/10">
                {LETTER.map((line) => <p key={line}>{line}</p>)}
                <p className="text-right text-2xl">❤️</p>
            </div>
        </>,
    ];

    return (
        <main className={`${body.className} relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-gradient-to-br from-[#2b0716] via-[#6d1533] to-[#c96a7e] p-3 text-[#4a1024]`}>
            <style>{CSS}</style>
            <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
                {FLOATERS.map((f, i) => (
                    <span
                        key={i}
                        className={`floater text-rose-200 ${f.heart ? "" : "rounded-full bg-amber-100"}`}
                        style={{
                            left: `${f.left}%`,
                            fontSize: f.size,
                            width: f.heart ? undefined : f.size,
                            height: f.heart ? undefined : f.size,
                            animationDuration: `${f.duration}s`,
                            animationDelay: `${f.delay}s`,
                        }}
                    >
                        {f.heart ? "♥" : null}
                    </span>
                ))}
            </div>
            <section className="relative flex min-h-[90dvh] w-full max-w-lg flex-col items-center justify-center gap-6 rounded-[2.5rem] border border-white/60 bg-gradient-to-b from-white/90 to-rose-50/80 px-5 py-8 text-center shadow-2xl backdrop-blur-xl">
                <div key={`${page}-${wrong}`} className="rise flex w-full flex-col items-center gap-6">
                    {pages[page]}
                </div>
                {page > 1 && (
                    <nav className="flex flex-wrap justify-center gap-3">
                        <Button onClick={() => setPage(page - 1)}>Back</Button>
                        {page < pages.length - 1 ? (
                            <Button onClick={() => setPage(page + 1)}>Next</Button>
                        ) : (
                            <Button onClick={() => { setPage(0); setCode(""); }}>Start again</Button>
                        )}
                    </nav>
                )}
            </section>
            {open !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Photo viewer"
                    onClick={() => setOpen(null)}
                    className="rise fixed inset-0 z-20 flex items-center justify-center bg-black/85 p-4"
                >
                    <figure className="text-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`${PHOTOS}/${open}.jpg`} alt={`Our memory ${open}`} className="max-h-[80dvh] max-w-full rounded-2xl" />
                        <button autoFocus className="mt-3 text-xl text-white underline">Close</button>
                    </figure>
                </div>
            )}
        </main>
    );
}
