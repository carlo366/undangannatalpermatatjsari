import { EVENT } from "../data/event";
import { useCountdown } from "../lib/useCountdown";
import { Reveal } from "./Reveal";
import { motion, useReducedMotion } from "framer-motion";

function Unit({ value, label }: { value: number; label: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center">
      <div className="countdown-tile relative rounded-lg" style={{
        background:'linear-gradient(180deg, #EDE0C0 0%, #F5EDD6 100%)',
        border:'1px solid #A8882E',
        minWidth:'64px',
        padding:'10px 8px 6px',
        boxShadow:'0 8px 20px rgba(13,31,60,0.12), inset 0 1px 0 rgba(255,255,255,0.7)'
      }}>
        <motion.span
          key={value}
          initial={reduceMotion ? false : { opacity: 0, y: -7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="relative z-10 inline-block font-display font-bold tabular-nums text-navy text-4xl md:text-5xl"
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </div>
      <span className="mt-2 font-sans text-xs font-semibold tracking-widest uppercase text-navy/75">{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(EVENT.isoDateTime);

  return (
    <section className="parchment-bg px-5 py-16 md:py-20">
      <Reveal className="max-w-2xl mx-auto text-center">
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
          <div className="flex items-center justify-center gap-3 md:gap-5">
            <Unit value={days} label="Hari" />
            <span className="font-script text-gold text-4xl mb-6">:</span>
            <Unit value={hours} label="Jam" />
            <span className="font-script text-gold text-4xl mb-6">:</span>
            <Unit value={minutes} label="Menit" />
            <span className="font-script text-gold text-4xl mb-6">:</span>
            <Unit value={seconds} label="Detik" />
          </div>
        )}
        <div className="ornament-rule mt-8">
          <span className="text-gold">✦</span>
        </div>
      </Reveal>
    </section>
  );
}
