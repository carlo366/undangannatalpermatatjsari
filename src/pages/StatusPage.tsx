import { Link } from "react-router-dom";

export default function StatusPage({ title, message }: { title: string; message: string }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{ background:'linear-gradient(165deg,#0F2347,#1B3A6B)' }}>
      <svg width="40" height="40" viewBox="0 0 24 24" className="mb-6 opacity-70">
        <path d="M12 1L14.5 9H23L16.5 14L18.5 22L12 17.5L5.5 22L7.5 14L1 9H9.5L12 1Z" fill="#C9A84C"/>
      </svg>
      <h1 className="font-display font-bold text-snowWhite text-2xl md:text-3xl tracking-wide mb-3">{title}</h1>
      <p className="font-body text-snowWhite/60 text-lg max-w-sm leading-relaxed mb-8">{message}</p>
      <Link to="/" className="font-display font-semibold text-sm tracking-widest rounded-sm px-6 py-3 border-2 border-gold/50 text-gold hover:bg-gold/10 transition-all">
        Halaman Utama
      </Link>
    </div>
  );
}
