export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "latihan-koor-terbaru",
    src: "/gallery/latihan%20koor.jpeg",
    alt: "Anggota PERMATA berlatih koor bersama",
  },
  {
    id: "latihan-koor-pemimpin",
    src: "/gallery/WhatsApp%20Image%202026-12-01%20at%2011.09.33.jpeg",
    alt: "Suasana latihan koor PERMATA",
  },
  {
    id: "pendeta",
    src: "/gallery/pendeta.jpeg",
    alt: "Pdt. Eliya Sinuhaji, M.Th",
  },
];
