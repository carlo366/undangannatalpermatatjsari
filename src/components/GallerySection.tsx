import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { GALLERY_ITEMS } from "../data/gallery";
import { useMusic } from "../lib/MusicContext";
import { Reveal } from "./Reveal";

const GALLERY_IMAGES = GALLERY_ITEMS.filter(item => item.type === "image");

export default function GallerySection() {
  const { isPlaying, pause, start } = useMusic();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const resumeMusicAfterVideoRef = useRef(false);
  const close = () => setActiveIndex(null);
  const next = () => setActiveIndex(i => i === null || GALLERY_IMAGES.length === 0 ? null : (i + 1) % GALLERY_IMAGES.length);
  const prev = () => setActiveIndex(i => i === null || GALLERY_IMAGES.length === 0 ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  const activePhoto = activeIndex === null ? null : GALLERY_IMAGES[activeIndex];

  function handleVideoPlay() {
    if (isPlaying) {
      resumeMusicAfterVideoRef.current = true;
      pause();
    }
  }

  function handleVideoStop() {
    if (resumeMusicAfterVideoRef.current) {
      resumeMusicAfterVideoRef.current = false;
      void start();
    }
  }

  return (
    <section className="gallery-section gallery-spectrum relative overflow-hidden px-5 py-20 md:py-28">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-56 w-56 rounded-full bg-rose/60 blur-3xl"
        animate={{ y: [0, 18, 0], opacity: [0.3, 0.62, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-mint/75 blur-3xl"
        animate={{ y: [0, -14, 0], x: [0, 18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-4xl">
        <Reveal className="text-center mb-10">
          <div className="ornament-rule mx-auto mb-5 max-w-xs">
            <motion.span
              className="text-gold"
              animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.12, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦
            </motion.span>
          </div>
          <p className="mb-1 font-script text-crimson text-2xl">Galeri</p>
          <h2 className="font-display text-xl font-bold tracking-wide text-navy md:text-3xl">Momen Bersama</h2>
          <p className="mx-auto mt-3 max-w-md font-body text-sm leading-relaxed text-navy/80">
            Foto dan video persiapan perayaan Natal PERMATA Gideon.
          </p>
        </Reveal>

        {GALLERY_ITEMS.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, i) => {
              const accent = ["rose", "teal", "gold"][i % 3];

              return (
                <Reveal key={item.id} delay={i * 0.08}>
                  {item.type === "video" ? (
                    <motion.article
                      whileHover={{ y: -5, scale: 1.015 }}
                      className={`gallery-photo gallery-photo--${accent} relative aspect-[4/5] w-full max-w-full overflow-hidden rounded-2xl border bg-navy shadow-lg shadow-navy/10`}
                    >
                      <video
                        src={item.src}
                        aria-label={item.alt}
                        controls
                        playsInline
                        preload="metadata"
                        onPlay={handleVideoPlay}
                        onPause={handleVideoStop}
                        onEnded={handleVideoStop}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </motion.article>
                  ) : (
                    <motion.button
                      type="button"
                      onClick={() => setActiveIndex(GALLERY_IMAGES.findIndex(image => image.id === item.id))}
                      whileHover={{ y: -6, scale: 1.02, rotate: i % 2 === 0 ? 1 : -1 }}
                      whileTap={{ scale: 0.98 }}
                      className={`gallery-photo gallery-photo--${accent} group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border bg-white/70 p-1.5 shadow-lg shadow-navy/10 focus-visible:outline-offset-4`}
                      aria-label={`Lihat foto: ${item.alt}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full rounded-lg object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="absolute inset-x-1.5 bottom-1.5 rounded-b-xl bg-gradient-to-t from-navy/90 via-navy/65 to-transparent px-3 pb-3 pt-10 text-left font-body text-xs text-white transition-opacity duration-300 sm:text-sm sm:opacity-0 sm:group-hover:opacity-100">
                        {item.title}
                      </span>
                    </motion.button>
                  )}
                </Reveal>
              );
            })}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-dashed border-gold/50 bg-white/35 px-6 py-12 text-center shadow-inner md:py-16">
              <motion.div
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-crimson"
                animate={{ y: [0, -6, 0], rotate: [0, -4, 4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Camera size={28} strokeWidth={1.5} />
              </motion.div>
              <p className="font-display text-lg font-semibold text-navy">Galeri sedang disiapkan</p>
              <p className="mt-2 max-w-sm font-body text-sm leading-relaxed text-navy/80">
                Simpan foto di <code className="rounded bg-gold/15 px-1.5 py-0.5 text-xs">public/gallery</code>, lalu daftarkan nama filenya di <code className="rounded bg-gold/15 px-1.5 py-0.5 text-xs">src/data/gallery.ts</code>.
              </p>
            </div>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 px-4 py-16 backdrop-blur-md"
            onClick={close}
          >
            <button onClick={close} aria-label="Tutup" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-navy/60 text-goldLight transition hover:bg-white/10">
              <X size={18} />
            </button>
            <button onClick={e=>{e.stopPropagation();prev();}} aria-label="Sebelumnya" className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-navy/60 text-goldLight transition hover:bg-white/10 md:left-8">
              <ChevronLeft size={18} />
            </button>
            <motion.img
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={e => e.stopPropagation()}
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[76vh] max-w-full rounded-2xl border border-gold/60 object-contain shadow-2xl shadow-black/40 md:max-w-3xl"
            />
            <p className="absolute bottom-5 max-w-[80vw] truncate rounded-full border border-gold/30 bg-navy/70 px-4 py-2 font-body text-sm text-white">{activePhoto.alt}</p>
            <button onClick={e=>{e.stopPropagation();next();}} aria-label="Berikutnya" className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-navy/60 text-goldLight transition hover:bg-white/10 md:right-8">
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
