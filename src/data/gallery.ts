export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  title: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "latihan-koor-terbaru",
    type: "image",
    src: "/gallery/latihan%20koor.jpeg",
    title: "Latihan Koor",
    alt: "Anggota PERMATA berlatih koor bersama",
  },
  {
    id: "latihan-koor-pemimpin",
    type: "image",
    src: "/gallery/WhatsApp%20Image%202026-12-01%20at%2011.09.33.jpeg",
    title: "Suasana Latihan Koor",
    alt: "Suasana latihan koor PERMATA",
  },
  {
    id: "pendeta",
    type: "image",
    src: "/gallery/pendeta.jpeg",
    title: "Latihan Tarian",
    alt: "Latihan Tarian PERMATA",
  },
  {
    id: "latihan-drama",
    type: "video",
    src: "/gallery/latihandrama.mp4",
    title: "Latihan Drama",
    alt: "Video latihan drama PERMATA Gideon",
  },
  {
    id: "latihan-drama-2",
    type: "video",
    src: "/gallery/latihandrama2.mp4",
    title: "Latihan Drama 2",
    alt: "Video cuplikan kedua latihan drama PERMATA Gideon",
  },
  {
    id: "tarian",
    type: "video",
    src: "/gallery/Tarian.mp4",
    title: "Latihan Tarian",
    alt: "Video latihan tarian PERMATA Gideon",
  },
];
