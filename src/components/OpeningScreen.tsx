import { motion, useReducedMotion } from "framer-motion";
import { EVENT } from "../data/event";
import { useInvitation } from "../lib/InvitationContext";
import { useMusic } from "../lib/MusicContext";

// SVG decorative elements mirroring the physical invitation
function PineBranch({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className={`h-16 w-full md:h-20 ${flip ? 'scale-x-[-1]' : ''}`} fill="none">
      <path d="M0 30 Q50 10 100 20 Q150 30 200 15" stroke="#1E3D2A" strokeWidth="3" strokeLinecap="round"/>
      {[20,40,60,80,100,120,140,160,180].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={22 + (i%3)*3} x2={x-12} y2={12 + (i%2)*8} stroke="#2D5A3D" strokeWidth="2"/>
          <line x1={x} y1={22 + (i%3)*3} x2={x+10} y2={10 + (i%3)*6} stroke="#2D5A3D" strokeWidth="2"/>
        </g>
      ))}
      {[30,70,110,150].map((x, i) => (
        <circle key={x} cx={x} cy={15 + (i%2)*10} r={5} fill={i%2===0?"#C9A84C":"#8B1A1A"} opacity="0.9"/>
      ))}
      {[50,90,130,170].map((x, i) => (
        <circle key={x} cx={x} cy={12 + (i%3)*8} r={4} fill={i%2===0?"#8B1A1A":"#C9A84C"} opacity="0.85"/>
      ))}
    </svg>
  );
}

function GoldBell() {
  return (
    <svg viewBox="0 0 60 70" className="w-10 h-12 animate-bell" fill="none">
      <path d="M30 5 C30 5 15 15 15 35 L15 48 Q30 55 45 48 L45 35 C45 15 30 5 30 5Z" fill="url(#bellGrad)"/>
      <ellipse cx="30" cy="48" rx="15" ry="4" fill="#A8882E"/>
      <circle cx="30" cy="55" r="4" fill="#A8882E"/>
      <line x1="30" y1="1" x2="30" y2="7" stroke="#C9A84C" strokeWidth="2"/>
      <defs>
        <linearGradient id="bellGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8C97A"/>
          <stop offset="40%" stopColor="#C9A84C"/>
          <stop offset="100%" stopColor="#A8882E"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function Star({ size = 24, style = {} }: { size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
      <path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#C9A84C" opacity="0.9"/>
    </svg>
  );
}

export default function OpeningScreen({ onOpen }: { onOpen: () => void }) {
  const { guestName } = useInvitation();
  const music = useMusic();
  const prefersReducedMotion = useReducedMotion();

  function handleOpen() {
    music.start();
    onOpen();
  }

  return (
    <motion.div
      className="opening-canvas fixed inset-0 z-50 flex flex-col overflow-y-auto"
      style={{ background: 'radial-gradient(ellipse at 50% 40%, #fffaf0 0%, #F5EDD6 48%, #E8D9B6 100%)' }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <motion.div
        aria-hidden="true"
        className="opening-aura"
        animate={prefersReducedMotion ? { scale: 1, opacity: 0.5 } : { scale: [0.92, 1.08, 0.92], opacity: [0.42, 0.72, 0.42] }}
        transition={prefersReducedMotion ? { duration: 0.2 } : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Top pine branch decoration */}
      <motion.div 
        className="relative z-10 w-full pt-2"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <PineBranch />
        {/* Bells */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 flex gap-6">
          <GoldBell />
          <motion.div style={{ marginTop: -4 }}>
            <svg viewBox="0 0 30 36" className="w-6 h-9" fill="none">
              <path d="M5 5 L25 5 L28 20 Q15 28 2 20 Z" fill="#C9A84C" opacity="0.8"/>
              <circle cx="15" cy="29" r="3" fill="#A8882E"/>
            </svg>
          </motion.div>
          <GoldBell />
        </div>
      </motion.div>

      {/* Stars scattered */}
      <Star size={18} style={{ position:'absolute', top: '12%', left: '10%', animation: 'twinkle 2s 0.3s ease-in-out infinite' }} />
      <Star size={28} style={{ position:'absolute', top: '8%', right: '12%', animation: 'twinkle 2.4s ease-in-out infinite' }} />
      <Star size={14} style={{ position:'absolute', top: '20%', right: '8%', animation: 'twinkle 1.8s 0.7s ease-in-out infinite' }} />
      <Star size={12} style={{ position:'absolute', top: '38%', left: '7%', animation: 'twinkle 2.8s 0.4s ease-in-out infinite' }} />
      <Star size={16} style={{ position:'absolute', top: '48%', right: '7%', animation: 'twinkle 2.2s 0.9s ease-in-out infinite' }} />
      <Star size={11} style={{ position:'absolute', bottom: '18%', left: '13%', animation: 'twinkle 3s 0.2s ease-in-out infinite' }} />

      {/* Main content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-6 text-center">

        {/* JOIN US FOR A */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-sm font-sans font-medium tracking-[0.25em] text-navy uppercase mb-2"
        >
          Join Us For A
        </motion.p>

        {/* Christmas script title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="font-script leading-none mb-1"
          style={{ fontSize: 'clamp(3.5rem, 16vw, 7rem)', color: '#1B3A6B', textShadow: '2px 3px 8px rgba(27,58,107,0.25)' }}
        >
          Christmas
        </motion.h1>

        {/* CELEBRATION */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="font-display font-bold tracking-[0.3em] text-navy text-lg md:text-2xl mb-6"
        >
          CELEBRATION
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.95, duration: 0.65, ease: "easeOut" }}
          className="mb-5 flex items-center justify-center gap-4"
          aria-label="Logo PERMATA GBKP dan Gereja Batak Karo Protestan"
        >
          <div className="logo-medallion flex h-16 w-16 items-center justify-center rounded-full p-2">
            <img src="/assets/permata-gbkp.png" alt="Logo PERMATA GBKP" className="h-full w-full object-contain" />
          </div>
          <span className="h-10 w-px bg-gold/50" aria-hidden="true" />
          <div className="logo-medallion flex h-16 w-16 items-center justify-center rounded-full p-2">
            <img src="/assets/gbkp.png" alt="Logo Gereja Batak Karo Protestan" className="h-full w-full object-contain" />
          </div>
        </motion.div>

        {/* Gold divider with ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="ornament-rule w-48 mb-6"
        >
          <span className="text-gold text-xl">✦</span>
        </motion.div>

        {/* PERMATA GIDEON */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mb-1"
        >
          <p className="font-display font-bold text-navy text-xl md:text-3xl tracking-wider">{EVENT.organizer}</p>
          <p className="font-body italic text-navy/70 text-base md:text-xl">{EVENT.church}</p>
        </motion.div>

        {/* Navy ribbon banner — The Love That Found Us */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.7 }}
          className="ribbon-banner mt-5 mb-5 px-8 py-3 max-w-xs md:max-w-sm"
        >
          <p className="font-script text-snowWhite text-xl md:text-2xl">{EVENT.theme}</p>
        </motion.div>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="text-center mb-2"
        >
          <span className="font-script text-navy text-2xl block">Saturday</span>
          <div className="flex items-baseline justify-center gap-2">
            <span className="font-display text-5xl font-bold text-navy leading-none">19</span>
            <div>
              <span className="font-script text-navy text-2xl block">Dec</span>
              <span className="font-display font-bold text-crimson text-2xl">2026</span>
            </div>
          </div>
        </motion.div>

        {/* Recipient */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mt-4 px-6 py-3 border border-gold/40 rounded-lg bg-gold/5 max-w-xs"
        >
          <p className="text-xs text-navy/50 font-sans tracking-widest uppercase mb-1">Kepada Yth.</p>
          <p className="font-display font-semibold text-navy text-lg">{guestName}</p>
        </motion.div>

        {/* You are invited */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.75, duration: 0.6 }}
          className="mt-3 font-script text-crimson text-xl"
        >
          — you are invited —
        </motion.p>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: [1, 1.025, 1] }}
          transition={prefersReducedMotion ? { delay: 2, duration: 0.7 } : { delay: 2, duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          onClick={handleOpen}
          className="invite-glow mt-7 rounded-sm px-10 py-4 font-display text-sm font-semibold tracking-[0.15em] transition-all"
          style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A, #C9A84C)', color: '#0D1F3C', boxShadow: '0 4px 20px rgba(201,168,76,0.4), inset 0 1px 0 rgba(255,255,255,0.3)' }}
        >
          BUKA UNDANGAN
        </motion.button>
      </div>

      {/* Bottom pine branch */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full pb-2"
        style={{ transform: 'scaleY(-1)' }}
      >
        <PineBranch flip={true} />
      </motion.div>
    </motion.div>
  );
}
