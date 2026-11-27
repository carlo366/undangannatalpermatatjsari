import { Volume2, VolumeX } from "lucide-react";
import { useMusic } from "../lib/MusicContext";

export default function MusicToggle() {
  const { isPlaying, hasStarted, toggle } = useMusic();
  if (!hasStarted) return null;
  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
      style={{ background:'linear-gradient(135deg,#C9A84C,#E8C97A)', color:'#0D1F3C', boxShadow:'0 4px 16px rgba(201,168,76,0.4)' }}
    >
      {isPlaying ? <Volume2 size={17}/> : <VolumeX size={17}/>}
    </button>
  );
}
