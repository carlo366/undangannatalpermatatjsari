import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full flex items-center justify-center border-2 border-navy/30 transition-all hover:scale-110"
      style={{ background:'#F5EDD6', color:'#1B3A6B', boxShadow:'0 4px 16px rgba(27,58,107,0.15)' }}
    >
      <ArrowUp size={17}/>
    </button>
  );
}
