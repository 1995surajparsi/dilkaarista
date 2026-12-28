"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Great_Vibes, Cormorant_Garamond, Patrick_Hand } from "next/font/google";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "700"] });

const hand = Patrick_Hand({ subsets: ["latin"], weight: "400" });

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const PASSCODE = "2912"; // 4 digits
const DATE = { year: 2026, month: 12, day: 29 }; // the day it became official
const PHOTOS = "/ani"; // put 1.jpg to 9.jpg in public/ani/
const SONG = "/ani/song.mp3";
const SONG_START = 220; // 3:40
const FADE_MS = 800;
const NOTE =
  "You are the best thing that has happened to me. I am so happy to have you in my life.";
const LETTER = [
  "Happy anniversary!",
  "Being with you feels easy and safe. You make ordinary days something I look forward to.",
  "Thank you for choosing me, for listening, and for showing up even when you are tired.",
  "I can't wait for every laugh still to come.",
];
const BLUE_NOTE_BLOCKS = [
  {
    photo: 7,
    text: "happy anniversary, my love. i’m truly grateful for every moment we’ve shared together and for all the memories we’ve created along the way. thank you for loving me, supporting me, and staying by my side through everything we’ve been through.",
  },
  {
    photo: 8,
    text: "having you in my life is something i’ll always be thankful for. you’re not only the person i love, but also my comfort, my happiness, and my favorite person.",
  },
  {
    photo: 9,
    text: "i hope we continue to grow together, create more beautiful memories, and always choose each other no matter what the future brings. and no matter how much time passes, my heart will always find its way back to you. i love you, forever and always. <3",
  },
];
/* -------------------------------------------- */

function Photo({ n, className = "", contain = false, onOpen }: { n: number; className?: string; contain?: boolean; onOpen: (n: number) => void }) {
  const [missing, setMissing] = useState(false);
  return (
    <button
      type="button"
      disabled={missing}
      onClick={() => onOpen(n)}
      aria-label={`View memory ${n}`}
      className={`photo relative flex items-center justify-center overflow-hidden ${contain ? "" : "bg-gradient-to-br from-rose-100 to-rose-200"} ${className}`}
    >
      {missing ? (
        <span className="text-sm text-[#7a1633]">{n}.jpg</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${PHOTOS}/${n}.jpg`}
          alt={`Our memory ${n}`}
          className={contain ? "max-h-[42dvh] w-auto max-w-full object-contain" : "h-full w-full object-cover"}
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
      className={`lift min-h-12 rounded-full px-8 py-2.5 text-xl font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-200 ${
        ghost ? "border border-rose-100/40 text-rose-50" : "bg-gradient-to-r from-rose-50 to-rose-200 text-[#5c0f27] shadow-lg shadow-black/30"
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
.spark { position: absolute; width: 7px; height: 12px; border-radius: 2px; opacity: 0; animation: burst 1.6s cubic-bezier(.1,.7,.3,1) 2; }
@keyframes burst {
  0% { opacity: 1; transform: translate3d(0,0,0); }
  60% { opacity: 1; }
  100% { opacity: 0; transform: translate3d(var(--x), calc(var(--y) + 90px), 0) rotate(540deg); }
}
.rise > .popup { animation: popup 1.8s cubic-bezier(.2,.8,.2,1) .3s both; }
@keyframes popup {
  0% { opacity: 0; transform: translateY(70vh) scale(.4); }
  30% { opacity: 1; }
  75% { transform: translateY(0) scale(1.1); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@media (hover: hover) {
  .lift:hover { transform: translateY(-3px); filter: brightness(1.08); }
  .photo:enabled:hover img { transform: scale(1.08); }
}
@media (prefers-reduced-motion: reduce) {
  .rise > *, .rise > .popup, .beat { animation: none; }
  .floater, .spark { display: none; }
}
`;

const title = `${script.className} text-[clamp(2.75rem,8vw,5.5rem)] leading-[1.15] text-rose-50 text-balance drop-shadow-lg`;
const split = "grid w-full items-center justify-items-center gap-8 md:grid-cols-2 md:gap-14";

const COLORS = ["#ffe4e6", "#fda4af", "#fcd34d", "#f43f5e", "#ffffff"];

// Fires once, when the end of the page scrolls into view
function Crackers() {
  const end = useRef<HTMLDivElement>(null);
  const [fire, setFire] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setFire(true);
        watcher.disconnect();
      }
    });
    if (end.current) watcher.observe(end.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <>
      <div ref={end} aria-hidden className="h-px w-full" />
      {fire && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
          {[[20, 35, 0], [80, 28, 0.4], [50, 55, 0.8]].map(([left, top, delay]) =>
            Array.from({ length: 28 }, (_, i) => {
              const angle = (i / 28) * Math.PI * 2;
              const reach = 70 + (i % 4) * 30;
              return (
                <span
                  key={`${left}-${i}`}
                  className="spark"
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    background: COLORS[i % COLORS.length],
                    animationDelay: `${delay}s`,
                    "--x": `${Math.round(Math.cos(angle) * reach)}px`,
                    "--y": `${Math.round(Math.sin(angle) * reach)}px`,
                  } as CSSProperties}
                />
              );
            })
          )}
        </div>
      )}
    </>
  );
}

function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    type Dot = { x: number; y: number; vx: number; vy: number; life: number; color: string; peak?: number };
    let dots: Dot[] = [];
    let frame = 0;
    let last = 0;
    let wait = 0;

    function tick(time: number) {
      const step = Math.min((time - (last || time)) / 16.7, 3); // same speed on every screen
      last = time;
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;

      // fade old frames to leave glowing trails
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.fillStyle = `rgba(0,0,0,${Math.min(0.2 * step, 1)})`;
      ctx!.fillRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "lighter";

      wait -= step;
      if (wait <= 0) {
        wait = 35 + Math.random() * 25;
        const peak = h * (0.12 + Math.random() * 0.35);
        dots.push({
          x: w * (0.15 + Math.random() * 0.7), y: h, vx: 0,
          vy: -Math.sqrt(0.24 * (h - peak)), life: 1, peak,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }

      const born: Dot[] = [];
      for (const d of dots) {
        d.x += d.vx * step;
        d.y += d.vy * step;
        d.vy += (d.peak !== undefined ? 0.12 : 0.04) * step;
        if (d.peak !== undefined) {
          if (d.vy >= -1) {
            d.life = 0;
            const power = Math.min(w, 700) / 110;
            for (let i = 0; i < 60; i++) {
              const a = (i / 60) * Math.PI * 2;
              const v = power * (i % 3 === 0 ? 0.5 : 0.8 + Math.random() * 0.2);
              born.push({ x: d.x, y: d.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color: d.color });
            }
          }
        } else {
          d.vx *= 0.97 ** step;
          d.vy *= 0.97 ** step;
          d.life -= 0.014 * step;
        }
        ctx!.globalAlpha = Math.max(d.life, 0);
        ctx!.fillStyle = d.color;
        ctx!.beginPath();
        ctx!.arc(d.x, d.y, 2.2, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
      dots = dots.filter((d) => d.life > 0).concat(born);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 h-full w-full" />;
}

export default function AniClient() {
  const [page, setPage] = useState(0);
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);
  const seekedRef = useRef(false);
  const fadeRef = useRef<number | null>(null);

  function fadeIn(audio: HTMLAudioElement) {
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    audio.volume = 0.15;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - t0) / FADE_MS, 1);
      audio.volume = 0.15 + 0.85 * p;
      if (p < 1) fadeRef.current = requestAnimationFrame(step);
      else fadeRef.current = null;
    };
    fadeRef.current = requestAnimationFrame(step);
  }

  function startSong() {
    const audio = audioRef.current;
    if (!audio || startedRef.current) return;
    if (audio.readyState >= 1 && !seekedRef.current) {
      audio.currentTime = SONG_START;
      seekedRef.current = true;
    }
    audio.muted = muted;
    audio.volume = 0.15;
    audio
      .play()
      .then(() => {
        startedRef.current = true;
        fadeIn(audio);
      })
      .catch(() => {
        // Browser blocked unmuted autoplay; will start on first interaction
      });
  }

  useEffect(() => {
    startSong();
    const onInteract = () => {
      startSong();
      if (startedRef.current) {
        window.removeEventListener("pointerdown", onInteract);
        window.removeEventListener("keydown", onInteract);
      }
    };
    window.addEventListener("pointerdown", onInteract);
    window.addEventListener("keydown", onInteract);
    return () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = next;
    if (!startedRef.current) startSong();
  }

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
        <Photo onOpen={setOpen} n={1} contain className="mx-auto rounded-2xl shadow-2xl shadow-black/40" />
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
      <Photo onOpen={setOpen} n={2} className="aspect-[3/4] w-[min(100%,24rem,45dvh)] rounded-full ring-1 ring-rose-200/60 shadow-2xl shadow-black/50" />
      <div className="space-y-5">
        <h1 className={title}>Always and forever</h1>
        <p className="text-2xl leading-relaxed text-rose-100 sm:text-3xl">{NOTE}</p>
        <div className="text-5xl">💐</div>
      </div>
    </div>,

    <>
      <h1 className={title}>Little moments</h1>
      <div className="grid w-full grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {[3, 4, 5, 6].map((n, i) => (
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

    <div key="anniversary-note" className={`${hand.className} w-full max-w-3xl`}>
      <h1 className={title}>★ Happy anniversary !</h1>
      <div className="mt-6 space-y-6 sm:space-y-10">
        {BLUE_NOTE_BLOCKS.map(({ photo, text }, i) => {
          const reversed = i % 2 === 1;
          return (
            <div
              key={photo}
              className={`grid items-center gap-4 sm:gap-10 ${
                reversed ? "grid-cols-[3fr_2fr]" : "grid-cols-[2fr_3fr]"
              }`}
            >
              <Photo
                onOpen={setOpen}
                n={photo}
                className={`aspect-square w-full rounded-xl [&_img]:grayscale [&_img]:sepia-[.3] ${
                  reversed ? "order-2" : ""
                }`}
              />
              <p
                className={`text-[clamp(1rem,4.2vw,1.6rem)] leading-relaxed text-rose-100 ${
                  reversed ? "order-1 text-left" : "text-left"
                }`}
              >
                {text}
              </p>
            </div>
          );
        })}
        <p aria-hidden className="text-3xl">★</p>
      </div>
    </div>,

    <>
      <h1 className={`popup ${script.className} text-[clamp(3.5rem,14vw,9rem)] leading-[1.15] text-balance [text-shadow:0_0_30px_rgba(253,164,175,.7)]`}>
        Happy Anniversary to Us
      </h1>
    </>,
  ];

  return (
    <main className={`${body.className} bg-[radial-gradient(ellipse_at_top,#9b2449_0%,#5c0f27_45%,#230511_100%)] text-rose-50 relative flex min-h-[100dvh] flex-col overflow-x-clip text-center`}>
      <audio
        ref={audioRef}
        src={SONG}
        autoPlay
        preload="auto"
        onLoadedMetadata={(e) => {
          if (!seekedRef.current) {
            e.currentTarget.currentTime = SONG_START;
            seekedRef.current = true;
          }
          startSong();
        }}
        onEnded={(e) => {
          e.currentTarget.currentTime = SONG_START;
          e.currentTarget.play().then(() => fadeIn(e.currentTarget)).catch(() => {});
        }}
      />
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute music" : "Mute music"}
        className="lift fixed top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-rose-100/30 bg-white/10 text-lg text-rose-50 shadow-lg shadow-black/20 backdrop-blur-sm focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-200"
      >
        {muted ? "🔇" : "🔊"}
      </button>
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
      {page === pages.length - 2 && <Crackers />}
      {page === pages.length - 1 && <Fireworks />}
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