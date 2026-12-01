import { motion, useReducedMotion } from "framer-motion";
import { EVENT } from "../data/event";
import { useInvitation } from "../lib/InvitationContext";
import { Reveal } from "./Reveal";

export default function Greeting() {
  const { guestName, isPersonal } = useInvitation();
  const reduceMotion = useReducedMotion();

  const entrance = (from: "left" | "right") => ({
    initial: reduceMotion ? false : { opacity: 0, x: from === "left" ? -22 : 22, y: 12 },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="greeting-section relative isolate overflow-hidden px-4 py-16 sm:px-5 md:py-24">
      <motion.div
        aria-hidden="true"
        className="greeting-orb greeting-orb--teal"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, -16, 0], scale: [0.95, 1.08, 0.95] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="greeting-orb greeting-orb--berry"
        animate={reduceMotion ? undefined : { x: [0, -20, 0], y: [0, 18, 0], scale: [1, 0.92, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <Reveal className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          whileHover={reduceMotion ? undefined : { y: -4 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="greeting-shell overflow-hidden rounded-[2rem] p-5 text-center sm:p-8 md:p-10"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-teal sm:w-14" aria-hidden="true" />
            <motion.span
              aria-hidden="true"
              className="greeting-holly"
              animate={reduceMotion ? undefined : { rotate: [0, 8, -8, 0], y: [0, -3, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              🎄
            </motion.span>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-teal sm:text-xs">
              Sukacita Natal
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-berry sm:w-14" aria-hidden="true" />
          </div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="font-script text-5xl leading-none text-berry sm:text-6xl md:text-7xl"
          >
            Shalom,
          </motion.h2>

          <motion.div {...entrance("left")} className="greeting-recipient mx-auto mt-7 max-w-xl rounded-2xl px-5 py-5 sm:px-8 sm:py-6">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-navy/70 sm:text-xs">
              Kepada Yth.
            </p>
            <p className="my-2 font-display text-sm font-semibold text-teal sm:text-base">
              {isPersonal ? "Tamu Undangan" : "Bapak/Ibu/Saudara/i"}
            </p>
            <p className="break-words font-display text-2xl font-bold leading-tight text-navy sm:text-3xl md:text-4xl">
              {guestName}
            </p>
            <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-teal via-gold to-berry" aria-hidden="true" />
          </motion.div>

          <motion.div {...entrance("right")} className="greeting-invitation mx-auto mt-5 max-w-xl rounded-2xl px-5 py-5 sm:px-8 sm:py-7">
            <p className="font-body text-base leading-relaxed text-navy sm:text-lg">
              Dengan sukacita yang besar, kami mengundang{" "}
              <span className="font-display font-bold text-berry">
                {isPersonal ? "Anda" : "Bapak/Ibu/Saudara/i"}
              </span>{" "}
              untuk hadir dan merayakan bersama dalam
            </p>
            <p className="mt-3 font-display text-lg font-bold leading-snug text-teal sm:text-xl">
              {EVENT.name}
            </p>
          </motion.div>

          <motion.div {...entrance("left")} className="greeting-verse mx-auto mt-5 max-w-xl rounded-2xl px-5 py-5 text-left sm:px-8 sm:py-6">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/15 font-display text-lg text-goldLight">
                ✦
              </span>
              <div>
                <p className="mb-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-goldLight sm:text-xs">
                  Lukas 15:4–6
                </p>
                <p className="font-body text-base italic leading-relaxed text-white sm:text-lg">
                  “...sebab dombaku yang hilang itu telah kutemukan.”
                </p>
                <p className="mt-3 font-display text-xs font-semibold tracking-wider text-mint">
                  — {EVENT.verseRef}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Reveal>
    </section>
  );
}
