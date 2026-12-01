import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Heart, Loader2, MessageCircle, RefreshCw, Send, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useInvitation } from "../lib/InvitationContext";
import { createChristmasWish, getChristmasWishes, type ChristmasWish } from "../lib/wishesService";
import { Reveal } from "./Reveal";

const REFRESH_INTERVAL_MS = 60_000;
const MAX_WISH_LENGTH = 600;
const wishDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

type Notice = { kind: "success" | "error"; message: string } | null;
type ReloadOptions = { force?: boolean; showSpinner?: boolean };

function formatWishDate(value: string) {
  return wishDateFormatter.format(new Date(value));
}

export default function WishesSection() {
  const { guestName, isPersonal } = useInvitation();
  const reduceMotion = useReducedMotion();
  const [wishes, setWishes] = useState<ChristmasWish[]>([]);
  const [nama, setNama] = useState(isPersonal ? guestName : "");
  const [runggun, setRunggun] = useState("");
  const [ucapan, setUcapan] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const requestRef = useRef<Promise<ChristmasWish[] | null> | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const submitLockRef = useRef(false);

  const reloadWishes = useCallback(async ({ force = false, showSpinner = false }: ReloadOptions = {}) => {
    if (requestRef.current && !force) return requestRef.current;
    if (force) controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;
    if (showSpinner) setRefreshing(true);

    const request = (async () => {
      try {
        const latestWishes = await getChristmasWishes(controller.signal);
        if (controller.signal.aborted) return null;
        setWishes(latestWishes);
        setListError(null);
        return latestWishes;
      } catch {
        if (controller.signal.aborted) return null;
        setListError("Daftar ucapan belum dapat dimuat. Periksa koneksi, lalu coba lagi.");
        return null;
      } finally {
        if (controllerRef.current === controller) {
          controllerRef.current = null;
          requestRef.current = null;
          setLoading(false);
          setRefreshing(false);
        }
      }
    })();

    requestRef.current = request;
    return request;
  }, []);

  useEffect(() => {
    if (isPersonal) setNama(guestName);
  }, [guestName, isPersonal]);

  useEffect(() => {
    void reloadWishes({ showSpinner: true });

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void reloadWishes();
    };
    const intervalId = window.setInterval(refreshWhenVisible, REFRESH_INTERVAL_MS);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    window.addEventListener("focus", refreshWhenVisible);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      window.removeEventListener("focus", refreshWhenVisible);
      const controller = controllerRef.current;
      controllerRef.current = null;
      requestRef.current = null;
      controller?.abort();
    };
  }, [reloadWishes]);

  useEffect(() => {
    if (notice?.kind === "success") {
      listRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [notice, reduceMotion]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLockRef.current) return;

    submitLockRef.current = true;
    setSubmitting(true);
    setNotice(null);

    try {
      const submittedWish = {
        nama: nama.trim(),
        runggun: runggun.trim(),
        ucapan: ucapan.trim(),
      };
      await createChristmasWish(submittedWish);

      const refreshedWishes = await reloadWishes({ force: true });
      if (refreshedWishes === null) {
        setNotice({
          kind: "error",
          message: "Apps Script membalas OK, tetapi daftar ucapan gagal dimuat. Periksa Sheet1 sebelum mencoba kirim ulang.",
        });
        return;
      }

      const saved = refreshedWishes.some(wish =>
        wish.nama === submittedWish.nama &&
        wish.runggun === submittedWish.runggun &&
        wish.ucapan === submittedWish.ucapan
      );

      if (!saved) {
        setNotice({
          kind: "error",
          message: "Apps Script membalas OK, tetapi ucapan belum terlihat di daftar. Periksa Sheet1 sebelum mencoba kirim ulang.",
        });
        return;
      }

      setNama(isPersonal ? guestName : "");
      setRunggun("");
      setUcapan("");
      setNotice({ kind: "success", message: "Terima kasih! Ucapan Anda sudah tersimpan dan tampil di buku ucapan." });
    } catch (error) {
      setNotice({
        kind: "error",
        message: error instanceof Error ? error.message : "Ucapan belum berhasil dikirim. Silakan coba lagi.",
      });
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section className="christmas-night-section relative overflow-hidden px-4 py-16 text-snowWhite sm:px-5 md:py-24">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-8 h-64 w-64 rounded-full bg-rose/25 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, -20, 0], y: [0, 18, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-mint/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, -16, 0], opacity: [0.24, 0.48, 0.24] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <div className="ornament-rule mb-5"><span className="text-goldLight"><Heart size={16} fill="currentColor" /></span></div>
          <p className="mb-2 font-display text-xs font-bold uppercase tracking-[0.24em] text-goldLight sm:text-sm">Buku Tamu Natal</p>
          <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Kirimkan Ucapan dan Doa
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-body text-sm leading-relaxed text-white/85 sm:text-base">
            Bagikan sukacita Natal bersama PERMATA Gideon. Ucapan yang dikirim akan muncul di buku tamu ini.
          </p>
        </Reveal>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <Reveal delay={0.08}>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-gold/45 bg-[#fffdf8] p-5 text-navy shadow-2xl shadow-black/20 sm:p-7"
            >
              <div className="mb-6 flex items-center gap-3 border-b border-gold/25 pb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-crimson">
                  <Sparkles size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">Tulis Ucapan</h3>
                  <p className="font-body text-sm text-navy/75">Semua kolom wajib diisi.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="wish-name" className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.12em] text-navy/85">
                    Nama
                  </label>
                  <input
                    id="wish-name"
                    name="nama"
                    autoComplete="name"
                    value={nama}
                    onChange={event => setNama(event.target.value)}
                    maxLength={80}
                    required
                    disabled={submitting}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 font-body text-base text-navy outline-none transition placeholder:text-navy/45 focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="wish-runggun" className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.12em] text-navy/85">
                    Runggun
                  </label>
                  <input
                    id="wish-runggun"
                    name="runggun"
                    value={runggun}
                    onChange={event => setRunggun(event.target.value)}
                    maxLength={80}
                    required
                    disabled={submitting}
                    placeholder="Contoh: Tanjung Sari"
                    className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 font-body text-base text-navy outline-none transition placeholder:text-navy/45 focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:opacity-60"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <label htmlFor="wish-message" className="block font-sans text-xs font-bold uppercase tracking-[0.12em] text-navy/85">
                      Ucapan Natal
                    </label>
                    <span className="font-sans text-xs tabular-nums text-navy/65">{ucapan.length}/{MAX_WISH_LENGTH}</span>
                  </div>
                  <textarea
                    id="wish-message"
                    name="ucapan"
                    value={ucapan}
                    onChange={event => setUcapan(event.target.value)}
                    maxLength={MAX_WISH_LENGTH}
                    rows={4}
                    required
                    disabled={submitting}
                    placeholder="Tuliskan ucapan atau doa Natal Anda..."
                    className="w-full resize-y rounded-xl border border-navy/20 bg-white px-4 py-3 font-body text-base leading-relaxed text-navy outline-none transition placeholder:text-navy/45 focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:opacity-60"
                  />
                </div>
              </div>

              {notice && (
                <div
                  role={notice.kind === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2 rounded-xl border px-4 py-3 font-body text-sm leading-relaxed ${
                    notice.kind === "success"
                      ? "border-emerald-700/20 bg-emerald-50 text-emerald-900"
                      : "border-rose-700/20 bg-rose-50 text-rose-900"
                  }`}
                >
                  {notice.kind === "success" ? <CheckCircle2 className="mt-0.5 shrink-0" size={17} /> : <AlertCircle className="mt-0.5 shrink-0" size={17} />}
                  <span>{notice.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b88d3f] via-[#e7cc88] to-[#b88d3f] px-5 py-3 font-display text-sm font-bold tracking-[0.1em] text-[#10233e] shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? <Loader2 className="animate-spin" size={18} /> : <Send size={17} />}
                {submitting ? "MENGIRIM UCAPAN..." : "KIRIM UCAPAN"}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="overflow-hidden rounded-3xl border border-gold/45 bg-[#fffdf8] text-navy shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between gap-3 border-b border-gold/25 bg-gradient-to-r from-white to-[#f4ead5] px-4 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-goldLight">
                    <MessageCircle size={19} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-navy sm:text-lg">Ucapan Terbaru</h3>
                    <p className="font-body text-xs text-navy/70 sm:text-sm">Dari keluarga besar PERMATA</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className="rounded-full bg-gold/15 px-2.5 py-1 font-sans text-xs font-bold tabular-nums text-navy"
                    aria-label={`${wishes.length} ucapan`}
                  >
                    {wishes.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => void reloadWishes({ force: true, showSpinner: true })}
                    disabled={refreshing}
                    aria-label="Muat ulang ucapan"
                    title="Muat ulang ucapan"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-gold hover:bg-gold/10 disabled:opacity-50"
                  >
                    <RefreshCw className={refreshing ? "animate-spin" : ""} size={17} />
                  </button>
                </div>
              </div>

              {listError && (
                <div role="alert" className="mx-4 mt-4 flex items-start gap-2 rounded-xl border border-rose-700/20 bg-rose-50 px-4 py-3 font-body text-sm text-rose-900 sm:mx-6">
                  <AlertCircle className="mt-0.5 shrink-0" size={17} />
                  <p>{listError}</p>
                </div>
              )}

              <ul
                ref={listRef}
                className="wishes-scrollbar h-[24rem] max-h-[60vh] space-y-3 overflow-y-scroll overscroll-contain px-4 py-4 sm:px-6 sm:py-5"
                aria-label="Daftar ucapan terbaru"
                aria-busy={loading || refreshing}
              >
                {loading && wishes.length === 0 ? (
                  <li className="flex min-h-44 flex-col items-center justify-center gap-3 text-center font-body text-sm text-navy/70">
                    <Loader2 className="animate-spin text-goldDim" size={24} />
                    <span>Memuat ucapan dari spreadsheet...</span>
                  </li>
                ) : wishes.length > 0 ? (
                  wishes.map((wish, index) => (
                    <motion.li
                      key={`${wish.time}-${index}`}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.3) }}
                      className="rounded-2xl border border-gold/25 bg-gradient-to-br from-white to-[#fbf6eb] p-4 shadow-sm shadow-navy/5 sm:p-5"
                    >
                      <article>
                        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                          <div>
                            <h4 className="break-words font-display text-sm font-bold text-navy sm:text-base">{wish.nama}</h4>
                            <p className="mt-0.5 font-sans text-xs font-semibold text-crimson">{wish.runggun}</p>
                          </div>
                          <time dateTime={wish.time} className="shrink-0 font-sans text-[10px] text-navy/65 sm:text-xs">
                            {formatWishDate(wish.time)}
                          </time>
                        </div>
                        <p className="mt-3 whitespace-pre-wrap break-words border-t border-gold/20 pt-3 font-body text-sm leading-relaxed text-navy sm:text-base">
                          {wish.ucapan}
                        </p>
                      </article>
                    </motion.li>
                  ))
                ) : !listError ? (
                  <li className="flex min-h-44 flex-col items-center justify-center gap-3 px-4 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-crimson">
                      <MessageCircle size={22} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-navy">Jadilah yang pertama</p>
                      <p className="mt-1 font-body text-sm text-navy/75">Ucapan Natal Anda akan membuka buku tamu ini.</p>
                    </div>
                  </li>
                ) : null}
              </ul>

              <div className="flex items-center justify-center gap-2 border-t border-gold/20 bg-[#fbf6eb] px-4 py-3 font-sans text-xs text-navy/70">
                <Heart size={13} className="text-crimson" />
                <span>Daftar diperbarui otomatis setiap menit</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
