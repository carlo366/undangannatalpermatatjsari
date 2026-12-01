import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";
import { motion } from "framer-motion";

function CandeLight() {
  return (
    <div className="flex justify-center gap-6 mb-8">
      {[0,1,2].map(i => (
        <div key={i} className="flex flex-col items-center">
          {/* Flame */}
          <div className="candle-flame-glow animate-flicker" style={{ width: i===1?'14px':'10px' }}>
            <svg viewBox="0 0 14 22" className="w-full">
              <ellipse cx="7" cy="8" rx={i===1?5:3.5} ry={i===1?8:6} fill="#E8C97A" opacity="0.9"/>
              <ellipse cx="7" cy="10" rx={i===1?3:2} ry={i===1?5:4} fill="#F5EDD6" opacity="0.6"/>
            </svg>
          </div>
          {/* Candle body */}
          <div className="rounded-sm" style={{
            width: i===1?'14px':'10px',
            height: i===1?'70px':'55px',
            background: 'linear-gradient(180deg, #FEFDF8 0%, #EDE0C0 100%)',
            border: '1px solid #C9A84C',
            boxShadow: '1px 1px 4px rgba(0,0,0,0.1)'
          }}/>
          {/* Wax drip */}
          <div style={{width: i===1?'18px':'14px', height:'4px', background:'#EDE0C0', borderRadius:'0 0 4px 4px'}}/>
        </div>
      ))}
    </div>
  );
}

export default function ThemeSection() {
  return (
    <section className="christmas-night-section relative overflow-hidden px-5 py-20 text-snowWhite md:py-28">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-teal/25 blur-3xl"
        animate={{ x: [0, 35, 0], y: [0, -20, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-berry/25 blur-3xl"
        animate={{ x: [0, -28, 0], y: [0, 18, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Subtle stars */}
      {[{top:'10%',left:'5%',s:16},{top:'15%',right:'8%',s:22},{top:'60%',left:'3%',s:12},{top:'75%',right:'5%',s:18}].map((p,i) => (
        <svg key={i} width={p.s} height={p.s} viewBox="0 0 24 24" className="absolute opacity-30" style={{top:p.top, left:(p as any).left, right:(p as any).right, animation:`twinkle ${1.8+i*0.4}s ${i*0.3}s ease-in-out infinite`}}>
          <path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill={["#E7CC88", "#7DD8C3", "#F3A9BB", "#C8B6F1"][i]}/>
        </svg>
      ))}

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <Reveal>
          <CandeLight />

          <p className="font-sans text-xs font-semibold tracking-[0.3em] text-goldLight uppercase mb-3">Tema Perayaan</p>

          {/* Ribbon banner style */}
          <div className="festival-ribbon mb-6 inline-block">
            <p className="font-display text-snowWhite text-sm font-semibold tracking-[0.12em] sm:text-base md:text-lg">{EVENT.theme}</p>
          </div>

          <p className="font-body text-snowWhite/95 text-base md:text-lg leading-relaxed max-w-lg mx-auto mb-10">
            {EVENT.subtheme}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          {/* Gold decorative rule */}
          <div className="ornament-rule mb-8">
            <span className="text-gold text-lg">✦</span>
          </div>

          <p className="font-script text-gold text-2xl mb-5">{EVENT.verseRef}</p>

          <div className="text-left space-y-4 border-l-2 border-gold/50 pl-6 max-w-xl mx-auto">
            {EVENT.verseText.map((line, i) => (
              <p key={i} className="font-body text-snowWhite/95 text-base md:text-lg leading-relaxed">{line}</p>
            ))}
          </div>

          <div className="mt-10 ornament-rule">
            <span className="text-gold text-sm">✦ ✦ ✦</span>
          </div>

          <p className="mt-8 font-body text-snowWhite/90 text-base leading-relaxed max-w-lg mx-auto">
            Seperti gembala yang meninggalkan sembilan puluh sembilan untuk mencari satu yang hilang —
            kasih Kristus adalah kasih yang tidak berhenti sampai kita ditemukan dan dibawa pulang.
            Itulah sukacita Natal kita.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
