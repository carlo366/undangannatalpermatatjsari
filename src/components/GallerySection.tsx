import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { GALLERY_PHOTOS } from "../data/gallery";
import { Reveal } from "./Reveal";

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const close = () => setActiveIndex(null);
  const next = () => setActiveIndex(i => i === null || GALLERY_PHOTOS.length === 0 ? null : (i + 1) % GALLERY_PHOTOS.length);
  const prev = () => setActiveIndex(i => i === null || GALLERY_PHOTOS.length === 0 ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  const activePhoto = activeIndex === null ? null : GALLERY_PHOTOS[activeIndex];

  return (
    <section className="gallery-section parchment-dark-bg relative overflow-hidden px-5 py-20 md:py-28">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-48 w-48 rounded-full bg-gold/10 blur-3xl"
        animate={{ y: [0, 18, 0], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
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
          <p className="mx-auto mt-3 max-w-md font-body text-sm leading-relaxed text-navy/60">
            Kenangan indah perayaan Natal PERMATA Gideon.
          </p>
        </Reveal>

        {GALLERY_PHOTOS.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5">
            {GALLERY_PHOTOS.map((photo, i) => (
              <Reveal key={photo.id} delay={i * 0.08}>
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="gallery-photo group relative block aspect-[4/5] w-full overflow-hidden rounded-xl border border-gold/40 bg-white/40 p-1.5 shadow-lg shadow-navy/5"
                  aria-label={`Lihat foto: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full rounded-lg object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-x-1.5 bottom-1.5 rounded-b-lg bg-gradient-to-t from-navy/80 to-transparent px-3 pb-3 pt-10 text-left font-body text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {photo.alt}
                  </span>
                </motion.button>
              </Reveal>
            ))}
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
              <p className="mt-2 max-w-sm font-body text-sm leading-relaxed text-navy/60">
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 px-4 backdrop-blur-sm"
            onClick={close}
          >
            <button onClick={close} aria-label="Tutup" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold/10">
              <X size={18} />
            </button>
            <button onClick={e=>{e.stopPropagation();prev();}} aria-label="Sebelumnya" className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold/10 md:left-8">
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
              className="max-h-[80vh] max-w-full rounded-xl border border-gold/50 object-contain shadow-2xl shadow-black/30 md:max-w-3xl"
            />
            <button onClick={e=>{e.stopPropagation();next();}} aria-label="Berikutnya" className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold/10 md:right-8">
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
