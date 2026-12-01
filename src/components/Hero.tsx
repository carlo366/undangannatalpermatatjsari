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
        {cx:40,cy:65,r:5,fill:"#8B1A1A"},{cx:75,cy:72,r:5,fill:"#C9A84C"},{cx:55,cy:80,r:4,fill:"#8B1A1A"},
        {cx:30,cy:110,r:6,fill:"#C9A84C"},{cx:65,cy:105,r:5,fill:"#8B1A1A"},{cx:90,cy:112,r:6,fill:"#C9A84C"},
        {cx:48,cy:120,r:4,fill:"#E8C97A"},{cx:75,cy:125,r:5,fill:"#8B1A1A"},{cx:35,cy:135,r:5,fill:"#C9A84C"},
        {cx:88,cy:138,r:4,fill:"#8B1A1A"},{cx:60,cy:140,r:5,fill:"#E8C97A"},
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
    <section className="parchment-bg min-h-screen flex flex-col justify-center overflow-hidden relative px-5 pb-10 pt-10">

      {/* Decorative stars */}
      <div className="absolute top-6 right-5 opacity-80" style={{animation:'twinkle 2s ease-in-out infinite'}}>
        <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#C9A84C"/></svg>
      </div>
      <div className="absolute top-20 left-4 opacity-60" style={{animation:'twinkle 2.5s 0.5s ease-in-out infinite'}}>
        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#C9A84C"/></svg>
      </div>

      <div className="max-w-5xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.55 }}
              className="mb-6 flex items-center gap-3"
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
              className="font-script text-navy leading-none mb-1"
              style={{ fontSize: 'clamp(3rem, 12vw, 5.5rem)', textShadow: '1px 2px 6px rgba(27,58,107,0.2)' }}
            >
              Christmas
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="font-display font-bold tracking-[0.25em] text-navy text-xl mb-6"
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
              className="font-body text-navy/90 text-base leading-relaxed max-w-sm mb-6"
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
              <p className="font-display font-bold text-navy text-lg tracking-wide">{EVENT.organizer}</p>
              <p className="font-body text-navy/75">{EVENT.church}</p>
            </motion.div>

            {/* Date display like invitation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              className="border-t border-gold/40 pt-5"
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <span className="font-script text-navy text-2xl block">Saturday</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-navy leading-none">19</span>
                    <div>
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
            className="flex justify-center"
          >
            <div className="animate-float relative h-72 w-48 md:h-96 md:w-64">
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
