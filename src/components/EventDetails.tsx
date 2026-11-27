import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";
import { motion } from "framer-motion";

function StampCard({ name, role }: { name: string; role: string }) {
  const initials = name.split(" ").map(part => part[0]).slice(0, 2).join("");

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="flex w-40 flex-col items-center rounded-2xl border border-gold/30 bg-white/45 px-4 py-5 shadow-sm transition-shadow hover:shadow-lg hover:shadow-navy/10"
    >
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gradient-to-br from-white to-gold/15 font-display text-xl font-semibold text-crimson">
        {initials}
      </div>
      <p className="mb-1 font-sans text-[10px] uppercase tracking-[0.18em] text-crimson">{role}</p>
      <p className="text-center font-body text-sm leading-snug text-navy">{name}</p>
    </motion.div>
  );
}

export default function EventDetails() {
  return (
    <section className="parchment-dark-bg px-5 py-20 md:py-24">
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center mb-10">
          <div className="ornament-rule mb-5">
            <span className="text-gold">🕯️</span>
          </div>
          <p className="font-script text-crimson text-2xl mb-1">Detail Acara</p>
          <h2 className="font-display font-bold text-navy text-2xl md:text-3xl tracking-wide">{EVENT.name}</h2>
        </Reveal>

        <Reveal delay={0.1} className="bg-parchment border border-gold/35 rounded-sm shadow-sm overflow-hidden mb-8">
          {/* Header */}
          <div className="navy-section px-6 py-4 text-center">
            <p className="font-script text-snowWhite text-xl">{EVENT.theme}</p>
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
              <div key={item.label} className="flex gap-4 px-6 py-4">
                <span className="font-sans text-xs text-navy/40 uppercase tracking-widest min-w-[80px] mt-0.5">{item.label}</span>
                <span className="font-body text-navy text-base leading-snug">{item.value}</span>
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
            whileHover={{ y: -4 }}
            className="mx-auto mb-10 grid max-w-md grid-cols-[8.5rem_1fr] overflow-hidden rounded-2xl border border-gold/45 bg-white/55 text-left shadow-xl shadow-navy/10"
          >
            <div className="relative min-h-56 overflow-hidden">
              <img
                src={EVENT.preacher.photo}
                alt={EVENT.preacher.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/30 to-transparent" />
            </div>
            <div className="flex flex-col justify-center px-4 py-6 sm:px-6">
              <span className="mb-3 inline-flex w-fit rounded-full bg-gold/15 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson">
                {EVENT.preacher.role}
              </span>
              <p className="font-display text-lg font-semibold leading-snug text-navy sm:text-xl">{EVENT.preacher.name}</p>
              <span className="mt-4 h-px w-12 bg-gold/70" aria-hidden="true" />
              <p className="mt-3 font-body text-xs leading-relaxed text-navy/60">Melayani dalam perayaan Natal PERMATA Gideon 2026</p>
            </div>
          </motion.div>

          {/* Special guests */}
          <p className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-navy/70">Bintang Tamu</p>
          <div className="flex flex-wrap justify-center gap-4">
            {EVENT.specialGuests.map(g => (
              <StampCard key={g.name} name={g.name} role={g.role} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
