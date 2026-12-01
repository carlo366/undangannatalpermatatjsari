import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";
import { motion, useReducedMotion } from "framer-motion";

function StampCard({ name, role, photo, delay }: { name: string; role: string; photo: string; delay: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
      className="speaker-card group mx-auto grid w-full max-w-md grid-cols-[7rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-gold/45 bg-white/65 text-left shadow-xl shadow-navy/10 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
    >
      <div className="relative min-h-48 overflow-hidden bg-parchmentDeep sm:min-h-56">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/45 to-transparent" />
      </div>
      <div className="flex min-w-0 flex-col justify-center px-4 py-5 sm:px-6 sm:py-6">
        <motion.span
          initial={reduceMotion ? false : { opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : delay + 0.12 }}
          className="mb-3 inline-flex w-fit max-w-full rounded-full bg-gold/15 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-crimson"
        >
          {role}
        </motion.span>
        <motion.h4
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : delay + 0.2 }}
          className="break-words font-display text-base font-semibold leading-snug text-navy sm:text-lg"
        >
          {name}
        </motion.h4>
        <motion.span
          aria-hidden="true"
          className="mt-4 h-1 w-12 origin-left rounded-full bg-gradient-to-r from-teal via-gold to-berry"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay + 0.28 }}
        />
      </div>
    </motion.article>
  );
}

export default function EventDetails() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="parchment-dark-bg px-4 py-20 sm:px-5 md:py-24">
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center mb-10">
          <div className="ornament-rule mb-5">
            <span className="text-gold">🕯️</span>
          </div>
          <p className="font-script text-crimson text-2xl mb-1">Detail Acara</p>
          <h2 className="font-display font-bold text-navy text-2xl md:text-3xl tracking-wide">{EVENT.name}</h2>
        </Reveal>

        <Reveal delay={0.1} className="mb-8 overflow-hidden rounded-2xl border border-gold/40 bg-white/80 shadow-xl shadow-navy/10">
          {/* Header */}
          <div className="navy-section px-6 py-4 text-center">
            <p className="font-display text-sm font-bold leading-relaxed tracking-[0.12em] text-white sm:text-base">{EVENT.theme}</p>
          </div>
          {/* Details grid */}
          <div className="divide-y divide-gold/20">
            {[
              { label: 'Hari & Tanggal', value: `${EVENT.dayLabel}, ${EVENT.dateLabel}` },
              { label: 'Waktu', value: EVENT.timeLabel },
              { label: 'Lokasi', value: EVENT.locationName },
              { label: 'Alamat', value: EVENT.address },
              { label: 'Ayat Tema', value: EVENT.verseRef },
            ].map(item => (
              <div key={item.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-3 px-4 py-4 sm:flex sm:gap-4 sm:px-6">
                <span className="mt-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-navy/75 sm:min-w-[5rem] sm:text-xs sm:tracking-widest">{item.label}</span>
                <span className="min-w-0 break-words font-body text-sm leading-relaxed text-navy sm:text-base">{item.value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Speakers — stamp style like invitation */}
        <Reveal delay={0.2} className="text-center">
          <div className="ornament-rule mx-auto mb-6 max-w-sm">
            <span className="text-gold text-sm">✦</span>
          </div>
          <p className="mb-2 font-script text-2xl text-crimson">Bersama kita merayakan</p>
          <h3 className="mb-7 font-display text-sm font-semibold uppercase tracking-[0.22em] text-navy">Pengisi Acara</h3>

          {/* Preacher */}
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
            className="speaker-card group mx-auto mb-10 grid max-w-md grid-cols-[7rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-gold/45 bg-white/65 text-left shadow-xl shadow-navy/10 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
          >
            <div className="relative min-h-48 overflow-hidden sm:min-h-56">
              <img
                src={EVENT.preacher.photo}
                alt={EVENT.preacher.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/30 to-transparent" />
            </div>
            <div className="flex min-w-0 flex-col justify-center px-4 py-5 sm:px-6 sm:py-6">
              <span className="mb-3 inline-flex w-fit rounded-full bg-gold/15 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson">
                {EVENT.preacher.role}
              </span>
              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.15 }}
                className="break-words font-display text-lg font-semibold leading-snug text-navy sm:text-xl"
              >
                {EVENT.preacher.name}
              </motion.p>
              <span className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-teal via-gold to-berry" aria-hidden="true" />
              <p className="mt-3 font-body text-xs leading-relaxed text-navy/80">Melayani dalam perayaan Natal PERMATA Gideon 2026</p>
            </div>
          </motion.div>

          {/* Special guests */}
          <p className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-navy/70">Bintang Tamu</p>
          <div className="grid gap-4">
            {EVENT.specialGuests.map((g, index) => (
              <StampCard key={g.name} name={g.name} role={g.role} photo={g.photo} delay={index * 0.12} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
