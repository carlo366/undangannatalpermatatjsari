import { EVENT } from "../data/event";
import { useInvitation } from "../lib/InvitationContext";
import { Reveal } from "./Reveal";

function HollyDivider() {
  return (
    <div className="ornament-rule w-full max-w-xs mx-auto my-6">
      <span className="text-crimson text-lg">🎄</span>
    </div>
  );
}

export default function Greeting() {
  const { guestName, isPersonal } = useInvitation();
  return (
    <section className="parchment-dark-bg px-5 py-16 md:py-20">
      <Reveal className="max-w-lg mx-auto text-center">
        <p className="font-script text-crimson text-3xl mb-1">Shalom,</p>
        <HollyDivider />
        <p className="font-sans text-xs font-semibold tracking-[0.2em] text-navy/75 uppercase mb-2">Kepada Yth.</p>
        <p className="font-display font-bold text-navy text-2xl md:text-3xl mb-6">{guestName}</p>
        <div className="guest-highlight rounded-2xl border border-gold/40 px-6 py-6 shadow-lg shadow-navy/5">
          <p className="font-body text-navy/90 text-base md:text-lg leading-relaxed">
            Dengan sukacita yang besar, kami mengundang{' '}
            {isPersonal ? 'Anda' : 'Bapak/Ibu/Saudara/i'} untuk hadir dan merayakan
            bersama dalam{' '}
            <span className="font-semibold text-navy">{EVENT.name}</span>
          </p>
          <div className="mt-4 pt-4 border-t border-gold/20">
            <p className="font-body font-medium text-navy/85 text-sm md:text-base italic">"...sebab dombaku yang hilang itu telah kutemukan."</p>
            <p className="font-body text-navy/70 text-sm mt-1">— {EVENT.verseRef}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
