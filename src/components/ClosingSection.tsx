import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";
import { motion } from "framer-motion";

function BottomDecoration() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <span className="text-rose text-lg">🎄</span>
      <div className="h-px flex-1 max-w-20" style={{ background:'linear-gradient(90deg,transparent,#C9A84C,transparent)' }}/>
      <span className="text-mint text-sm">✦</span>
      <div className="h-px flex-1 max-w-20" style={{ background:'linear-gradient(90deg,transparent,#C9A84C,transparent)' }}/>
      <span className="text-rose text-lg">🎄</span>
    </div>
  );
}

export default function ClosingSection() {
  return (
    <section className="closing-jewel relative overflow-hidden px-5 py-20 text-center text-white md:py-28">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-teal/20 blur-3xl"
        animate={{ x: [0, 25, 0], y: [0, 18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-berry/25 blur-3xl"
        animate={{ x: [0, -22, 0], y: [0, -16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Background stars */}
      {[{top:'10%',left:'5%',s:20},{top:'80%',right:'8%',s:16},{top:'30%',right:'4%',s:14}].map((p,i) => (
        <svg key={i} width={p.s} height={p.s} viewBox="0 0 24 24" className="absolute opacity-25" style={{top:p.top,left:(p as any).left,right:(p as any).right,animation:`twinkle ${2+i*0.5}s ${i*0.4}s ease-in-out infinite`}}>
          <path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill={i === 1 ? "#8DE0CB" : "#E7CC88"}/>
        </svg>
      ))}

      <Reveal className="relative z-10 mx-auto max-w-lg">
        <BottomDecoration />

        <p className="mb-6 font-display text-sm font-bold tracking-[0.14em] text-goldLight sm:text-base">{EVENT.theme}</p>

        <div className="mb-8 rounded-3xl border border-white/20 bg-white/10 px-5 py-8 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-7">
          <p className="font-body text-lg italic leading-relaxed text-white sm:text-xl md:text-2xl">
            "{EVENT.closing.message}"
          </p>
        </div>

        <p className="mb-2 font-display text-xl font-bold tracking-wider text-white">{EVENT.closing.farewell}</p>
        <p className="font-body text-white/80">{EVENT.name}</p>

        <div className="mt-7 flex items-center justify-center gap-4" aria-label="Logo PERMATA GBKP dan Gereja Batak Karo Protestan">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/95 p-2 shadow-lg shadow-black/20">
            <img src="/assets/permata-gbkp.png" alt="Logo PERMATA GBKP" className="h-full w-full object-contain" loading="lazy" />
          </span>
          <span className="h-9 w-px bg-gold/70" aria-hidden="true" />
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/95 p-2 shadow-lg shadow-black/20">
            <img src="/assets/gbkp.png" alt="Logo Gereja Batak Karo Protestan" className="h-full w-full object-contain" loading="lazy" />
          </span>
        </div>

        <BottomDecoration />

        {/* Navy banner footer */}
        <div className="ribbon-banner inline-block px-8 py-3 mt-4">
          <p className="font-display font-bold text-snowWhite tracking-wider text-sm">{EVENT.organizer}</p>
          <p className="font-body italic text-snowWhite/80 text-sm">{EVENT.church}</p>
        </div>

        <p className="font-script mt-8 text-xl text-goldLight">— you are invited —</p>
      </Reveal>
    </section>
  );
}
