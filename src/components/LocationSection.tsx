import { Navigation, MapPin } from "lucide-react";
import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";

export default function LocationSection() {
  return (
    <section className="parchment-bg px-5 py-20 md:py-24">
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center mb-8">
          <div className="ornament-rule mx-auto mb-5 max-w-xs">
            <span className="text-gold">📍</span>
          </div>
          <p className="font-script text-crimson text-2xl mb-1">Lokasi Acara</p>
          <h2 className="mb-4 font-display text-xl font-bold tracking-wide text-navy md:text-2xl">{EVENT.locationName}</h2>
          <div className="mx-auto flex max-w-lg items-start gap-3 rounded-xl border border-gold/35 bg-white/55 px-5 py-4 text-left shadow-sm">
            <MapPin className="mt-0.5 shrink-0 text-crimson" size={18} />
            <div>
              <p className="mb-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-navy/70">Alamat</p>
              <p className="font-body text-sm leading-relaxed text-navy/90 md:text-base">{EVENT.address}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mb-6 overflow-hidden rounded-2xl border border-gold/45 bg-white p-1.5 shadow-xl shadow-navy/10">
            <iframe
              title={`Peta ${EVENT.locationName}`}
              src={EVENT.mapsEmbedSrc}
              className="w-full rounded-xl"
              style={{ height: '320px', border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={EVENT.mapsViewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/30 bg-white/50 px-6 py-3 font-display text-sm font-semibold tracking-wider text-navy transition-all hover:-translate-y-0.5 hover:bg-navy hover:text-parchment"
          >
            <MapPin size={16} /> Lihat Lokasi
          </a>
          <a
            href={EVENT.mapsDirectionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-display text-sm font-semibold tracking-wider transition-all hover:-translate-y-0.5"
            style={{ background:'linear-gradient(135deg,#C9A84C,#E8C97A,#C9A84C)', color:'#0D1F3C', boxShadow:'0 4px 16px rgba(201,168,76,0.35)' }}
          >
            <Navigation size={16} /> Buka Petunjuk Arah
          </a>
        </Reveal>
      </div>
    </section>
  );
}
