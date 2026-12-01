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
    <section className="parchment-dark-bg px-4 py-16 sm:px-5 md:py-20">
      <Reveal className="max-w-lg mx-auto text-center">
        <p className="font-script text-crimson text-3xl mb-1">Shalom,</p>
        <HollyDivider />
        <p className="font-sans text-xs font-semibold tracking-[0.2em] text-navy/75 uppercase mb-2">Kepada Yth.</p>
        <p className="mb-6 break-words px-2 font-display text-2xl font-bold leading-tight text-navy sm:text-3xl">{guestName}</p>
        <div className="guest-highlight rounded-2xl border border-gold/45 px-5 py-6 shadow-xl shadow-navy/10 sm:px-7">
          <p className="font-body text-base leading-relaxed text-navy sm:text-lg">
            Dengan sukacita yang besar, kami mengundang{' '}
            {isPersonal ? 'Anda' : 'Bapak/Ibu/Saudara/i'} untuk hadir dan merayakan
            bersama dalam{' '}
            <span className="font-semibold text-navy">{EVENT.name}</span>
          </p>
          <div className="mt-4 pt-4 border-t border-gold/20">
            <p className="font-body text-sm font-medium italic leading-relaxed text-navy sm:text-base">"...sebab dombaku yang hilang itu telah kutemukan."</p>
            <p className="mt-1 font-body text-sm text-navy/80">— {EVENT.verseRef}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
