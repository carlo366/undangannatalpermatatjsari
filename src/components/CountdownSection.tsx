import { EVENT } from "../data/event";
import { useCountdown } from "../lib/useCountdown";
import { Reveal } from "./Reveal";
import { motion, useReducedMotion } from "framer-motion";

const tilePalettes = [
  { tile: "countdown-tile--rose", text: "text-berry" },
  { tile: "countdown-tile--mint", text: "text-pine" },
  { tile: "countdown-tile--lavender", text: "text-navy" },
  { tile: "countdown-tile--peach", text: "text-[#8c5a22]" },
];

function Unit({ value, label, index }: { value: number; label: string; index: number }) {
  const reduceMotion = useReducedMotion();
  const palette = tilePalettes[index];

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center">
      <div className={`countdown-tile ${palette.tile} relative rounded-2xl`} style={{
        background:'linear-gradient(155deg, #fffdf8 0%, #f0e5d0 100%)',
        border:'1px solid #b88d3f',
        width:'100%',
        minWidth:0,
        padding:'clamp(8px, 2.5vw, 14px) 6px 8px',
        boxShadow:'0 10px 24px rgba(16,35,62,0.12), inset 0 1px 0 rgba(255,255,255,0.9)'
      }}>
        <motion.span
          key={value}
          initial={reduceMotion ? false : { opacity: 0, y: -8, rotateX: -35 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className={`relative z-10 inline-block font-display text-3xl font-bold tabular-nums ${palette.text} sm:text-4xl md:text-5xl`}
          style={{ transformPerspective: 420 }}
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </div>
      <span className={`mt-2 text-center font-sans text-[10px] font-bold uppercase tracking-[0.12em] ${palette.text} sm:text-xs sm:tracking-widest`}>{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(EVENT.isoDateTime);

  return (
    <section className="parchment-bg relative overflow-hidden px-5 py-16 md:py-20">
      <motion.div aria-hidden="true" className="pointer-events-none absolute -left-20 top-8 h-56 w-56 rounded-full bg-rose/70 blur-3xl" animate={{ x: [0, 20, 0], y: [0, -12, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-mint/80 blur-3xl" animate={{ x: [0, -16, 0], y: [0, 12, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />
      <Reveal className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="ornament-rule mb-6">
          <span className="text-gold">🎄</span>
        </div>
        <p className="font-script text-crimson text-2xl mb-2">Menghitung hari menuju</p>
        <p className="font-display font-semibold text-navy tracking-wide text-base md:text-lg mb-8">{EVENT.dayLabel}, {EVENT.dateLabel} · {EVENT.timeLabel}</p>

        {isPast ? (
          <div className="bg-parchmentDeep border border-gold/30 rounded px-8 py-8">
            <p className="font-script text-navy text-2xl">Selamat Natal 2026</p>
            <p className="font-body text-navy/60 mt-2">Acara telah selesai dilaksanakan. Terpujilah Kristus yang menemukan kita.</p>
          </div>
        ) : (
          <div
            className="mx-auto grid w-full max-w-xl grid-cols-4 items-start gap-2 sm:gap-4"
            aria-label={`${days} hari, ${hours} jam, ${minutes} menit, ${seconds} detik`}
          >
            <Unit value={days} label="Hari" index={0} />
            <Unit value={hours} label="Jam" index={1} />
            <Unit value={minutes} label="Menit" index={2} />
            <Unit value={seconds} label="Detik" index={3} />
          </div>
        )}
        <div className="ornament-rule mt-8">
          <span className="text-gold">✦</span>
        </div>
      </Reveal>
    </section>
  );
}
