import { motion } from "framer-motion";
import { EVENT } from "../data/event";

function ChristmasTree() {
  return (
    <svg viewBox="0 0 120 180" className="w-full h-full" fill="none">
      {/* Tree layers */}
      <polygon points="60,8 20,55 42,55 10,100 35,100 5,150 115,150 85,100 110,100 78,55 100,55" fill="#1E3D2A"/>
      <polygon points="60,8 22,55 44,55 12,100 37,100 7,150 113,150 83,100 108,100 76,55 98,55" fill="#2D5A3D" opacity="0.6"/>
      {/* Trunk */}
      <rect x="50" y="150" width="20" height="22" fill="#5C3D1E"/>
      {/* Star on top */}
      <polygon points="60,0 62.5,6.5 69.5,7 64.5,11.5 66,19 60,15 54,19 55.5,11.5 50.5,7 57.5,6.5" fill="#C9A84C"/>
      {/* Ornaments */}
      {[
        {cx:40,cy:65,r:5,fill:"#E795A9"},{cx:75,cy:72,r:5,fill:"#C9A84C"},{cx:55,cy:80,r:4,fill:"#49B8A2"},
        {cx:30,cy:110,r:6,fill:"#C9A84C"},{cx:65,cy:105,r:5,fill:"#E795A9"},{cx:90,cy:112,r:6,fill:"#49B8A2"},
        {cx:48,cy:120,r:4,fill:"#E8C97A"},{cx:75,cy:125,r:5,fill:"#8B1A1A"},{cx:35,cy:135,r:5,fill:"#C9A84C"},
        {cx:88,cy:138,r:4,fill:"#49B8A2"},{cx:60,cy:140,r:5,fill:"#E8C97A"},
      ].map((o,i) => (
        <circle key={i} className={`tree-ornament tree-ornament-${i % 3}`} cx={o.cx} cy={o.cy} r={o.r} fill={o.fill}/>
      ))}
      {/* Ribbon/garland hint */}
      <path d="M25 90 Q42 83 60 90 Q78 97 95 90" stroke="#8B1A1A" strokeWidth="1.5" fill="none" opacity="0.7"/>
      <path d="M15 128 Q38 120 60 128 Q82 136 105 128" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.7"/>
      {/* Snow dots */}
      {[{x:38,y:52},{x:62,y:46},{x:80,y:54},{x:28,y:98},{x:72,y:94},{x:92,y:102},{x:18,y:146},{x:50,y:148},{x:100,y:144}].map((s,i) => (
        <circle key={i} cx={s.x} cy={s.y} r={2} fill="white" opacity="0.85"/>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="parchment-bg relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-8 pt-8 sm:px-5 sm:py-10">

      {/* Decorative stars */}
      <div aria-hidden="true" className="hero-light pointer-events-none absolute -right-24 top-1/4 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-teal/10 blur-3xl" animate={{ x: [0, 20, 0], y: [0, -16, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />
      <div className="absolute right-5 top-6 opacity-80" style={{animation:'twinkle 2s ease-in-out infinite'}}>
        <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#C9A84C"/></svg>
      </div>
      <div className="absolute left-4 top-20 opacity-70" style={{animation:'twinkle 2.5s 0.5s ease-in-out infinite'}}>
        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#167C78"/></svg>
      </div>

      <div className="max-w-5xl mx-auto w-full">
        <div className="relative grid items-center gap-6 overflow-hidden rounded-[2rem] border border-white/80 bg-white/55 p-4 shadow-2xl shadow-navy/10 backdrop-blur-md sm:p-7 md:grid-cols-2 md:gap-8 md:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal via-gold to-berry" />

          {/* Left: Text */}
          <div className="relative z-10 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.55 }}
              className="mb-6 flex items-center justify-center gap-3 md:justify-start"
            >
              <img src="/assets/permata-gbkp.png" alt="Logo PERMATA GBKP" className="h-12 w-10 object-contain" />
              <span className="h-8 w-px bg-gold/50" aria-hidden="true" />
              <img src="/assets/gbkp.png" alt="Logo Gereja Batak Karo Protestan" className="h-10 w-10 object-contain" />
              <span className="ml-1 font-display text-xs font-semibold uppercase leading-relaxed tracking-[0.16em] text-navy/70">
                PERMATA Gideon
                <span className="block font-body text-[11px] font-normal normal-case tracking-normal text-navy/50">GBKP Rg Tanjung Sari</span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="font-sans text-xs tracking-[0.3em] text-navy/60 uppercase mb-3"
            >
              Join Us For A
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="hero-title mb-1 font-script leading-none"
              style={{ fontSize: 'clamp(3.2rem, 14vw, 5.5rem)', textShadow: '1px 2px 8px rgba(16,35,62,0.16)' }}
            >
              Christmas
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mb-6 font-display text-base font-bold tracking-[0.18em] text-navy sm:text-xl sm:tracking-[0.25em]"
            >
              CELEBRATION
            </motion.p>

            {/* Navy ribbon */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="ribbon-banner inline-block px-6 py-2.5 mb-6"
            >
              <p className="font-display text-snowWhite text-xs font-semibold tracking-[0.12em] sm:text-sm">{EVENT.theme}</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="mx-auto mb-6 max-w-sm font-body text-base leading-relaxed text-navy md:mx-0"
            >
              {EVENT.subtheme}
            </motion.p>

            {/* Organizer */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mb-6"
            >
              <p className="font-display text-lg font-bold tracking-wide text-navy">{EVENT.organizer}</p>
              <p className="font-body text-navy/85">{EVENT.church}</p>
            </motion.div>

            {/* Date display like invitation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              className="rounded-2xl border border-white/90 bg-gradient-to-r from-white/90 via-rose/45 to-mint/60 px-4 py-4 shadow-lg shadow-navy/10 sm:px-5"
            >
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center md:justify-start">
                <div className="text-center">
                  <span className="font-script text-navy text-2xl block">Saturday</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-navy leading-none">19</span>
                    <div className="text-center sm:text-left">
                      <span className="font-script text-navy text-xl block leading-none">Dec</span>
                      <span className="font-display font-bold text-crimson text-xl">2026</span>
                    </div>
                  </div>
                </div>
                <div className="h-14 w-px bg-gold/40"/>
                <div>
                  <p className="font-body text-navy/90 text-sm">{EVENT.timeLabel}</p>
                  <p className="font-body text-navy/90 text-sm">{EVENT.locationName}</p>
                  <p className="font-body text-navy/70 text-xs mt-1">Kota Medan, Sumatera Utara</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Christmas tree illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1.0 }}
            className="relative z-10 flex justify-center"
          >
            <div className="animate-float relative h-60 w-40 sm:h-72 sm:w-48 md:h-96 md:w-64">
              <div aria-hidden="true" className="christmas-tree-aura" />
              <ChristmasTree />
              {/* Ground/snow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-3 rounded-full bg-white/60"/>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
