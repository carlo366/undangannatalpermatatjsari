import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";

function BottomDecoration() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <span className="text-crimson text-lg">🎄</span>
      <div className="h-px flex-1 max-w-20" style={{ background:'linear-gradient(90deg,transparent,#C9A84C,transparent)' }}/>
      <span className="text-gold text-sm">✦</span>
      <div className="h-px flex-1 max-w-20" style={{ background:'linear-gradient(90deg,transparent,#C9A84C,transparent)' }}/>
      <span className="text-crimson text-lg">🎄</span>
    </div>
  );
}

export default function ClosingSection() {
  return (
    <section className="parchment-bg px-5 py-20 md:py-28 text-center relative overflow-hidden">
      {/* Background stars */}
      {[{top:'10%',left:'5%',s:20},{top:'80%',right:'8%',s:16},{top:'30%',right:'4%',s:14}].map((p,i) => (
        <svg key={i} width={p.s} height={p.s} viewBox="0 0 24 24" className="absolute opacity-25" style={{top:p.top,left:(p as any).left,right:(p as any).right,animation:`twinkle ${2+i*0.5}s ${i*0.4}s ease-in-out infinite`}}>
          <path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#C9A84C"/>
        </svg>
      ))}

      <Reveal className="max-w-lg mx-auto">
        <BottomDecoration />

        <p className="font-script text-crimson text-2xl mb-6">{EVENT.theme}</p>

        <div className="border border-gold/40 rounded-sm px-6 py-8 bg-parchment shadow-sm mb-8">
          <p className="font-body italic text-navy text-xl md:text-2xl leading-relaxed">
            "{EVENT.closing.message}"
          </p>
        </div>

        <p className="font-display font-bold text-navy text-xl tracking-wider mb-2">{EVENT.closing.farewell}</p>
        <p className="font-body text-navy/80">{EVENT.name}</p>

        <div className="mt-7 flex items-center justify-center gap-4" aria-label="Logo PERMATA GBKP dan Gereja Batak Karo Protestan">
          <img src="/assets/permata-gbkp.png" alt="Logo PERMATA GBKP" className="h-14 w-12 object-contain" loading="lazy" />
          <span className="h-9 w-px bg-gold/50" aria-hidden="true" />
          <img src="/assets/gbkp.png" alt="Logo Gereja Batak Karo Protestan" className="h-12 w-12 object-contain" loading="lazy" />
        </div>

        <BottomDecoration />

        {/* Navy banner footer */}
        <div className="ribbon-banner inline-block px-8 py-3 mt-4">
          <p className="font-display font-bold text-snowWhite tracking-wider text-sm">{EVENT.organizer}</p>
          <p className="font-body italic text-snowWhite/80 text-sm">{EVENT.church}</p>
        </div>

        <p className="font-script text-gold text-xl mt-8">— you are invited —</p>
      </Reveal>
    </section>
  );
}
