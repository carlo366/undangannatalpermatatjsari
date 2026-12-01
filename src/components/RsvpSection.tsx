import { useEffect, useState } from "react";
import { Check, X as XIcon } from "lucide-react";
import { useInvitation } from "../lib/InvitationContext";
import { getExistingRsvp, submitRsvp } from "../lib/invitationService";
import type { AttendanceStatus } from "../data/mockInvitations";
import { Reveal } from "./Reveal";

type SubmitState = "idle" | "submitting" | "success" | "error";

export default function RsvpSection() {
  const { guestName, token, isPersonal } = useInvitation();
  const [attendance, setAttendance] = useState<AttendanceStatus>("hadir");
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [loadedPrevious, setLoadedPrevious] = useState(false);

  useEffect(() => {
    if (!token) return;
    getExistingRsvp(token).then(existing => {
      if (existing) {
        setAttendance(existing.attendanceStatus);
        setGuestCount(existing.guestCount);
        setMessage(existing.message);
        setLoadedPrevious(true);
      }
    });
  }, [token]);

  if (!isPersonal || !token) {
    return (
      <section className="navy-section px-5 py-16 text-center text-snowWhite">
        <div className="ornament-rule mb-6"><span className="text-gold">✉️</span></div>
        <p className="font-script text-gold text-2xl mb-3">Konfirmasi Kehadiran</p>
        <p className="font-body text-snowWhite/90 max-w-sm mx-auto text-base md:text-lg leading-relaxed">
          Formulir konfirmasi kehadiran tersedia melalui tautan undangan personal Anda.
          Silakan buka tautan yang telah dibagikan kepada Anda.
        </p>
      </section>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("submitting");
    setError(null);
    const result = await submitRsvp({ token: token!, attendanceStatus: attendance, guestCount, message });
    if (result.ok) setState("success");
    else { setState("error"); setError(result.error); }
  }

  return (
    <section className="navy-section px-5 py-16 md:py-20 text-snowWhite">
      <div className="max-w-lg mx-auto">
        <Reveal className="text-center mb-8">
          <div className="ornament-rule mb-5"><span className="text-gold">✉️</span></div>
          <p className="font-script text-gold text-2xl mb-1">Konfirmasi Kehadiran</p>
          <h2 className="font-display font-bold text-snowWhite text-xl md:text-2xl tracking-wide">
            {guestName}, akankah Anda hadir?
          </h2>
          {loadedPrevious && state === 'idle' && (
            <p className="font-body text-snowWhite/80 text-sm mt-2">Anda sudah pernah mengisi. Silakan perbarui.</p>
          )}
        </Reveal>

        {state === 'success' ? (
          <Reveal className="text-center">
            <div className="border border-gold/40 rounded-sm px-6 py-10" style={{background:'rgba(201,168,76,0.08)'}}>
              <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-5">
                <Check size={24} className="text-gold"/>
              </div>
              <p className="font-script text-gold text-2xl mb-2">Terima Kasih!</p>
              <p className="font-body text-snowWhite/95 text-base md:text-lg">
                Konfirmasi kehadiran <strong className="text-snowWhite">{guestName}</strong> telah kami terima.
                {attendance === 'hadir' ? ' Kami sangat menantikan kehadiran Anda!' : ''}
              </p>
              <button onClick={() => setState('idle')} className="mt-5 font-sans text-sm text-goldLight underline underline-offset-4 hover:text-snowWhite">
                Ubah konfirmasi
              </button>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <p className="font-sans text-xs font-semibold text-goldLight uppercase tracking-widest mb-3">Status Kehadiran</p>
                <div className="grid grid-cols-2 gap-3">
                  {([{v:'hadir',l:'✅ Hadir'},{v:'tidak_hadir',l:'❌ Tidak Hadir'}] as const).map(opt => (
                    <button
                      type="button"
                      key={opt.v}
                      onClick={() => setAttendance(opt.v)}
                      className={`py-3.5 px-4 font-display font-semibold text-sm tracking-wide rounded-sm border-2 transition-all ${
                        attendance === opt.v
                          ? 'border-gold bg-gold/20 text-gold'
                          : 'border-snowWhite/35 text-snowWhite/85 hover:border-snowWhite/70'
                      }`}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="count" className="font-sans text-xs font-semibold text-goldLight uppercase tracking-widest block mb-2">Jumlah Orang</label>
                <input
                  id="count"
                  type="number"
                  min={1}
                  max={10}
                  value={guestCount}
                  onChange={e => setGuestCount(Number(e.target.value))}
                  className="w-full rounded-sm border border-snowWhite/20 bg-transparent px-4 py-3 text-snowWhite font-body text-lg outline-none focus:border-gold"
                  required
                />
              </div>

              <div>
                <label htmlFor="msg" className="font-sans text-xs font-semibold text-goldLight uppercase tracking-widest block mb-2">Pesan atau Ucapan Natal (opsional)</label>
                <textarea
                  id="msg"
                  rows={3}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Tuliskan doa atau ucapan Anda..."
                  className="w-full resize-none rounded-sm border border-snowWhite/35 bg-transparent px-4 py-3 text-snowWhite font-body text-base md:text-lg outline-none placeholder:text-snowWhite/65 focus:border-goldLight"
                />
              </div>

              {state === 'error' && error && (
                <div className="flex items-center gap-2 rounded-sm border border-crimson/50 bg-crimson/10 px-4 py-3 text-crimson text-sm font-sans">
                  <XIcon size={14}/> {error}
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'submitting'}
                className="w-full py-4 font-display font-bold tracking-[0.15em] text-sm rounded-sm transition-all hover:scale-[1.02] disabled:opacity-60"
                style={{ background:'linear-gradient(135deg,#C9A84C,#E8C97A,#C9A84C)', color:'#0D1F3C', boxShadow:'0 4px 20px rgba(201,168,76,0.3)' }}
              >
                {state === 'submitting' ? 'Mengirim...' : 'KIRIM KONFIRMASI'}
              </button>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}
