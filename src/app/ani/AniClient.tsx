"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Great_Vibes, Cormorant_Garamond, Patrick_Hand } from "next/font/google";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "700"] });

const hand = Patrick_Hand({ subsets: ["latin"], weight: "400" });

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const PASSCODE = "2503"; // 4 digits
const DATE = { year: 2026, month: 3, day: 25 }; // the day it became official
const PHOTOS = "/ani"; // put 1.jpg to 8.jpg in public/ani/
const NOTE =
    "You are the best thing that has happened to me. I am so happy to have you in my life.";
const LETTER = [
    "Happy anniversary!",
    "Being with you feels easy and safe. You make ordinary days something I look forward to.",
    "Thank you for choosing me, for listening, and for showing up even when you are tired.",
    "I can't wait for every laugh still to come.",
];
const BLUE_NOTE =
    "happy anniversary, my love. i’m truly grateful for every moment we’ve shared together and for all the memories we’ve created along the way. thank you for loving me, supporting me, and staying by my side through everything we’ve been through. having you in my life is something i’ll always be thankful for. you’re not only the person i love, but also my comfort, my happiness, and my favorite person. i hope we continue to grow together, create more beautiful memories, and always choose each other no matter what the future brings. and no matter how much time passes, my heart will always find its way back to you. i love you, forever and always. <3";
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

function Button({ onClick, children, ghost }: { onClick: () => void; children: ReactNode; ghost?: boolean }) {
    return (
        <button
            onClick={onClick}
            className={`lift min-h-12 rounded-full px-8 py-2.5 text-xl font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-200 ${ghost ? "border border-rose-100/40 text-rose-50" : "bg-gradient-to-r from-rose-50 to-rose-200 text-[#5c0f27] shadow-lg shadow-black/30"
                }`}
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
.blue { background: #dcddd0; color: #0b3a8c; }
.blue nav { background: linear-gradient(to top, #dcddd0 65%, transparent); }
.blue nav button { border: 2px solid #0b3a8c; background: transparent; color: #0b3a8c; box-shadow: none; }
.blue nav span { background: #0b3a8c; }
@media (hover: hover) {
  .lift:hover { transform: translateY(-3px); filter: brightness(1.08); }
  .photo:enabled:hover img { transform: scale(1.08); }
}
@media (prefers-reduced-motion: reduce) {
  .rise > *, .beat { animation: none; }
  .floater { display: none; }
}
`;

const title = `${script.className} text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.15] text-rose-50 text-balance drop-shadow-lg`;
const split = "grid w-full items-center justify-items-center gap-8 md:grid-cols-2 md:gap-14";

export default function AniClient() {
    const [page, setPage] = useState(0);
    const [code, setCode] = useState("");
    const [wrong, setWrong] = useState(false);
    const [open, setOpen] = useState<number | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [page]);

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
        if (next === PASSCODE) setPage(2);
        else setWrong(true);
    }

    const { year, month, day } = DATE;
    const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7; // Monday first
    const total = new Date(year, month, 0).getDate();
    const monthName = new Date(year, month - 1).toLocaleString("en-US", { month: "long" });

    const pages: ReactNode[] = [
        <>
            <div className="beat text-6xl sm:text-7xl">💌</div>
            <h1 className={title}>For You</h1>
            <p className="max-w-md text-2xl italic text-rose-100 sm:text-3xl">
                A little place made just for us
            </p>
            <Button onClick={() => setPage(1)}>Open</Button>
        </>,

        wrong ? (
            <>
                <div className="text-8xl">🙀</div>
                <h1 className={title}>Wrong passcode</h1>
                <Button onClick={() => setWrong(false)}>Try again</Button>
            </>
        ) : (
            <div className={split}>
                <div className="space-y-4">
                    <div className="beat text-5xl sm:text-7xl">🐱❤️🐱</div>
                    <h1 className={title}>Enter our passcode</h1>
                    <div className="flex justify-center gap-3" aria-label={`${code.length} of 4 digits entered`}>
                        {[0, 1, 2, 3].map((i) => (
                            <span key={i} className="flex h-12 w-12 items-center justify-center border-b-2 border-rose-200/70 text-2xl">
                                {i < code.length ? "♥" : ""}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k) =>
                        k ? (
                            <button
                                key={k}
                                onClick={() => press(k)}
                                aria-label={k === "⌫" ? "Delete" : k}
                                className="lift h-[clamp(3.5rem,10dvh,5rem)] w-[clamp(3.5rem,10dvh,5rem)] rounded-full border border-rose-100/30 bg-white/10 text-3xl font-bold shadow-lg shadow-black/20 focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-200"
                            >
                                {k}
                            </button>
                        ) : (
                            <span key="blank" />
                        )
                    )}
                </div>
            </div>
        ),

        <>
            <h1 className={title}>I made something for you</h1>
            <div className="beat text-[clamp(7rem,28vw,13rem)] leading-none drop-shadow-2xl">🎁</div>
            <Button onClick={() => setPage(3)}>Open your surprise</Button>
        </>,

        <>
            <h1 className={`${script.className} text-[clamp(4rem,15vw,10rem)] leading-[1.1] drop-shadow-lg`}>Happy Anniversary</h1>
            <p className="text-2xl italic text-rose-100 sm:text-3xl">A small reminder of how much you mean to me</p>
        </>,

        <div className={split}>
            <div className="w-full space-y-6">
                <h1 className={title}>The day it became official</h1>
                <Photo onOpen={setOpen} n={1} className="aspect-[4/3] w-full rounded-t-full shadow-2xl shadow-black/40" />
            </div>
            <div className="w-full max-w-sm">
                <p className={`${script.className} text-5xl`}>{monthName} {year}</p>
                <div className="mt-5 grid grid-cols-7 gap-y-2 text-lg">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <b key={i} className="text-rose-300">{d}</b>)}
                    {Array.from({ length: offset }, (_, i) => <span key={`e${i}`} />)}
                    {Array.from({ length: total }, (_, i) => (
                        <span key={i} className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full ${i + 1 === day ? "beat bg-rose-50 font-bold text-[#8c1c3f]" : ""}`}>
                            {i + 1}
                        </span>
                    ))}
                </div>
            </div>
        </div>,

        <div className={split}>
            <Photo onOpen={setOpen} n={5} className="aspect-[3/4] w-[min(100%,24rem,45dvh)] rounded-full ring-1 ring-rose-200/60 shadow-2xl shadow-black/50" />
            <div className="space-y-5">
                <h1 className={title}>Always and forever</h1>
                <p className="text-2xl leading-relaxed text-rose-100 sm:text-3xl">{NOTE}</p>
                <div className="text-5xl">💐</div>
            </div>
        </div>,

        <>
            <h1 className={title}>Little moments</h1>
            <div className="grid w-full grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {[6, 7, 8, 1].map((n, i) => (
                    <div key={n} className={`lift bg-rose-50 p-2 pb-8 shadow-2xl shadow-black/40 sm:p-3 sm:pb-12 ${i % 2 ? "rotate-2 lg:translate-y-6" : "-rotate-2"}`}>
                        <Photo onOpen={setOpen} n={n} className="aspect-square w-full" />
                    </div>
                ))}
            </div>
        </>,

        <>
            <h1 className={title}>To the love of my life</h1>
            <div className="max-w-2xl space-y-5 border-y border-rose-200/30 py-8 text-left text-2xl leading-relaxed text-rose-50">
                {LETTER.map((line) => <p key={line}>{line}</p>)}
                <p className="text-right text-3xl">❤️</p>
            </div>
        </>,

        <div className={`${hand.className} w-full max-w-3xl`}>
            <h1 className="text-[clamp(1.75rem,7vw,3.5rem)] uppercase tracking-wider">★ Happy anniversary !</h1>
            <div className="mt-6 grid grid-cols-[2fr_3fr] items-center gap-4 sm:gap-10">
                <div className="space-y-3 sm:space-y-5">
                    {[9, 10, 11].map((n) => (
                        <Photo key={n} onOpen={setOpen} n={n} className="aspect-square w-full rounded-xl [&_img]:grayscale [&_img]:sepia-[.3]" />
                    ))}
                </div>
                <div>
                    <p className="text-[clamp(1rem,4.2vw,1.6rem)] leading-relaxed">{BLUE_NOTE}</p>
                    <p aria-hidden className="mt-3 text-3xl">★</p>
                </div>
            </div>
        </div>,
    ];

    return (
        <main className={`${body.className} ${page === pages.length - 1 ? "blue" : "bg-[radial-gradient(ellipse_at_top,#9b2449_0%,#5c0f27_45%,#230511_100%)] text-rose-50"} relative flex min-h-[100dvh] flex-col overflow-x-clip text-center`}>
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
            <div className="relative mx-auto flex w-full max-w-5xl flex-1 px-5 py-8 sm:px-10">
                <div key={`${page}-${wrong}`} className="rise m-auto flex w-full flex-col items-center gap-8">
                    {pages[page]}
                </div>
            </div>
            {page > 2 && (
                <nav className="sticky bottom-0 z-10 flex flex-col items-center gap-3 bg-gradient-to-t from-[#230511] via-[#230511]/90 to-transparent px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]">
                    <div aria-hidden className="flex gap-2">
                        {pages.slice(3).map((_, i) => (
                            <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === page - 3 ? "w-8 bg-rose-100" : "w-1.5 bg-rose-100/30"}`} />
                        ))}
                    </div>
                    <div className="flex gap-3">
                        <Button ghost onClick={() => setPage(page - 1)}>Back</Button>
                        {page < pages.length - 1 ? (
                            <Button onClick={() => setPage(page + 1)}>Next</Button>
                        ) : (
                            <Button onClick={() => { setPage(0); setCode(""); }}>Start again</Button>
                        )}
                    </div>
                </nav>
            )}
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