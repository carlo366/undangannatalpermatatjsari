import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { EVENT } from "../data/event";
import { lookupInvitation } from "../lib/invitationService";
import { InvitationProvider } from "../lib/InvitationContext";
import { MusicProvider } from "../lib/MusicContext";

import OpeningScreen from "../components/OpeningScreen";
import MusicToggle from "../components/MusicToggle";
import BackToTop from "../components/BackToTop";
import Hero from "../components/Hero";
import Greeting from "../components/Greeting";
import ThemeSection from "../components/ThemeSection";
import CountdownSection from "../components/CountdownSection";
import EventDetails from "../components/EventDetails";
import LocationSection from "../components/LocationSection";
import GallerySection from "../components/GallerySection";
import WishesSection from "../components/WishesSection";
import ClosingSection from "../components/ClosingSection";
import Snowfall from "../components/Snowfall";
import StatusPage from "./StatusPage";

type LoadState =
  | { kind: "loading" }
  | { kind: "ready"; guestName: string; token: string | null; isPersonal: boolean }
  | { kind: "not_found" }
  | { kind: "inactive" };

function formatGuestName(slug: string) {
  const acronyms = new Set(["gbkp", "mkl", "permata"]);
  const words = slug.split(/[-_\s]+/).filter(Boolean);

  if (words.length === 0) return EVENT.defaultGuestName;

  return words
    .map(word => {
      const normalized = word.toLowerCase();
      if (acronyms.has(normalized)) return normalized.toUpperCase();
      return normalized.charAt(0).toUpperCase() + normalized.slice(1);
    })
    .join(" ");
}

export default function InvitationPage() {
  const { token, guestSlug } = useParams<{ token?: string; guestSlug?: string }>();
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setState({ kind: "loading" });
    setOpened(false);

    if (!token && guestSlug) {
      setState({
        kind: "ready",
        guestName: formatGuestName(guestSlug),
        token: null,
        isPersonal: false,
      });
      return;
    }

    if (!token) {
      setState({ kind: "ready", guestName: EVENT.defaultGuestName, token: null, isPersonal: false });
      return;
    }

    lookupInvitation(token).then((result) => {
      if (cancelled) return;
      if (result.status === "found") {
        setState({ kind: "ready", guestName: result.guestName, token: result.token, isPersonal: true });
      } else if (result.status === "inactive") {
        setState({ kind: "inactive" });
      } else {
        setState({ kind: "not_found" });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [guestSlug, token]);

  if (state.kind === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-nightfall">
        <div className="h-2 w-2 animate-pulse rounded-full bg-goldSoft" />
      </div>
    );
  }

  if (state.kind === "not_found") {
    return (
      <StatusPage
        title="Undangan Tidak Ditemukan"
        message="Tautan yang Anda buka tidak valid atau sudah tidak tersedia. Silakan periksa kembali tautan yang Anda terima."
      />
    );
  }

  if (state.kind === "inactive") {
    return (
      <StatusPage
        title="Undangan Tidak Tersedia"
        message="Undangan ini saat ini sedang tidak aktif. Silakan hubungi panitia Natal PERMATA Gideon 2026 untuk informasi lebih lanjut."
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <InvitationProvider
        value={{ guestName: state.guestName, token: state.token, isPersonal: state.isPersonal }}
      >
        <MusicProvider>
          <AnimatePresence>
            {!opened && <OpeningScreen key="opening" onOpen={() => setOpened(true)} />}
          </AnimatePresence>

          {opened && <Snowfall />}

          {opened && (
            <main>
              <Hero />
              <Greeting />
              <ThemeSection />
              <CountdownSection />
              <EventDetails />
              <LocationSection />
              <GallerySection />
              <WishesSection />
              <ClosingSection />
              <MusicToggle />
              <BackToTop />
            </main>
          )}
        </MusicProvider>
      </InvitationProvider>
    </MotionConfig>
  );
}
