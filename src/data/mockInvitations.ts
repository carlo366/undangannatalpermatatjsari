// Data contoh untuk pencarian nama penerima berdasarkan token.

export interface Invitation {
  id: string;
  token: string;
  guestName: string;
  isActive: boolean;
  createdAt: string;
}


export const MOCK_INVITATIONS: Invitation[] = [
  { id: "1", token: "bandar-meriah", guestName: "Permata Runggun Bandar Meriah", isActive: true, createdAt: "2026-11-01" },
  { id: "2", token: "bangun-mulia", guestName: "Permata Runggun Bangun Mulia", isActive: true, createdAt: "2026-11-01" },
  { id: "3", token: "batang-serangan", guestName: "Permata Runggun Batang Serangan", isActive: true, createdAt: "2026-11-01" },
  { id: "4", token: "belawan", guestName: "Permata Runggun Belawan", isActive: true, createdAt: "2026-11-01" },
  { id: "5", token: "bena-meriah", guestName: "Permata Runggun Bena Meriah", isActive: true, createdAt: "2026-11-01" },
  { id: "6", token: "berdikari", guestName: "Permata Runggun Berdikari", isActive: true, createdAt: "2026-11-01" },
  { id: "7", token: "budi-luhur", guestName: "Permata Runggun Budi Luhur", isActive: true, createdAt: "2026-11-01" },
  { id: "8", token: "cinta-damai", guestName: "Permata Runggun Cinta Damai", isActive: true, createdAt: "2026-11-01" },
  { id: "9", token: "dalam-suka", guestName: "Permata Runggun Dalam Suka", isActive: true, createdAt: "2026-11-01" },
  { id: "10", token: "darussalam", guestName: "Permata Runggun Darussalam", isActive: true, createdAt: "2026-11-01" },
  { id: "11", token: "diski", guestName: "Permata Runggun Diski", isActive: true, createdAt: "2026-11-01" },
  { id: "12", token: "gbkp-km-7", guestName: "Permata Runggun GBKP KM 7", isActive: true, createdAt: "2026-11-01" },
  { id: "13", token: "gbkp-km-8", guestName: "Permata Runggun GBKP KM 8", isActive: true, createdAt: "2026-11-01" },
  { id: "14", token: "gbkp-km-9", guestName: "Permata Runggun GBKP KM 9", isActive: true, createdAt: "2026-11-01" },
  { id: "15", token: "gbkp-pasar-2", guestName: "Permata Runggun GBKP Pasar 2", isActive: true, createdAt: "2026-11-01" },
  { id: "16", token: "gbkp-pasar-4", guestName: "Permata Runggun GBKP Pasar 4", isActive: true, createdAt: "2026-11-01" },
  { id: "17", token: "gbkp-perumnas-simalingkar", guestName: "Permata Runggun GBKP Perumnas Simalingkar", isActive: true, createdAt: "2026-11-01" },
  { id: "18", token: "gbkp-simalingkar-b", guestName: "Permata Runggun GBKP Simalingkar B", isActive: true, createdAt: "2026-11-01" },
  { id: "19", token: "gbkp-simpang-selayang", guestName: "Permata Runggun GBKP Simpang Selayang", isActive: true, createdAt: "2026-11-01" },
  { id: "20", token: "gunung-tinggi", guestName: "Permata Runggun Gunung Tinggi", isActive: true, createdAt: "2026-11-01" },
  { id: "21", token: "helvetia", guestName: "Permata Runggun Helvetia", isActive: true, createdAt: "2026-11-01" },
  { id: "22", token: "hkbp-tanjung-sari", guestName: "HKBP Tanjung Sari", isActive: true, createdAt: "2026-11-01" },
  { id: "23", token: "jalan-serasi", guestName: "Permata Runggun Jalan Serasi", isActive: true, createdAt: "2026-11-01" },
  { id: "24", token: "kampung-lalang", guestName: "Permata Runggun Kampung Lalang", isActive: true, createdAt: "2026-11-01" },
  { id: "25", token: "kesatria", guestName: "Permata Runggun Kesatria", isActive: true, createdAt: "2026-11-01" },
  { id: "26", token: "kuta-mbelin", guestName: "Permata Runggun Kuta Mbelin", isActive: true, createdAt: "2026-11-01" },
  { id: "27", token: "lau-bekeri", guestName: "Permata Runggun Lau Bekeri", isActive: true, createdAt: "2026-11-01" },
  { id: "28", token: "marelan", guestName: "Permata Runggun Marelan", isActive: true, createdAt: "2026-11-01" },
  { id: "29", token: "namo-kamuna", guestName: "Permata Runggun Namo Kamuna", isActive: true, createdAt: "2026-11-01" },
  { id: "30", token: "nari-gunung", guestName: "Permata Runggun Nari Gunung", isActive: true, createdAt: "2026-11-01" },
  { id: "31", token: "nb-silebo-lebo", guestName: "Permata Runggun N.B. Silebo-lebo", isActive: true, createdAt: "2026-11-01" },
  { id: "32", token: "pantai-barat", guestName: "Permata Runggun Pantai Barat", isActive: true, createdAt: "2026-11-01" },
  { id: "33", token: "paya-bakung", guestName: "Permata Runggun Paya Bakung", isActive: true, createdAt: "2026-11-01" },
  { id: "34", token: "pokok-mangga", guestName: "Permata Runggun Pokok Mangga", isActive: true, createdAt: "2026-11-01" },
  { id: "35", token: "porta", guestName: "Permata Runggun PORTA", isActive: true, createdAt: "2026-11-01" },
  { id: "36", token: "rampah-dua", guestName: "Permata Runggun Rampah Dua", isActive: true, createdAt: "2026-11-01" },
  { id: "37", token: "rimbun-baru", guestName: "Permata Runggun Rimbun Baru", isActive: true, createdAt: "2026-11-01" },
  { id: "38", token: "runggun-persadanta", guestName: "Permata Runggun Persadanta", isActive: true, createdAt: "2026-11-01" },
  { id: "39", token: "sada-kata", guestName: "Permata Runggun Sada Kata", isActive: true, createdAt: "2026-11-01" },
  { id: "40", token: "sei-beras-sekata", guestName: "Permata Runggun Sei Beras Sekata", isActive: true, createdAt: "2026-11-01" },
  { id: "41", token: "sei-mencirim", guestName: "Permata Runggun Sei Mencirim", isActive: true, createdAt: "2026-11-01" },
  { id: "42", token: "sei-padang", guestName: "Permata Runggun Sei Padang", isActive: true, createdAt: "2026-11-01" },
  { id: "43", token: "sempat-arih", guestName: "Permata Runggun Sempat Arih", isActive: true, createdAt: "2026-11-01" },
  { id: "44", token: "setia-budi", guestName: "Permata Runggun Setia Budi", isActive: true, createdAt: "2026-11-01" },
  { id: "45", token: "sidodadi", guestName: "Permata Runggun Sidodadi", isActive: true, createdAt: "2026-11-01" },
  { id: "46", token: "simpang-glugur", guestName: "Permata Runggun Simpang Glugur", isActive: true, createdAt: "2026-11-01" },
  { id: "47", token: "simpang-tanjung-anom", guestName: "Permata Runggun Simpang Tanjung Anom", isActive: true, createdAt: "2026-11-01" },
  { id: "48", token: "sri-gunting", guestName: "Permata Runggun Sri Gunting", isActive: true, createdAt: "2026-11-01" },
  { id: "49", token: "suka-aman", guestName: "Permata Runggun Suka Aman", isActive: true, createdAt: "2026-11-01" },
  { id: "50", token: "suka-maju", guestName: "Permata Runggun Suka Maju", isActive: true, createdAt: "2026-11-01" },
  { id: "51", token: "sukamaju-indah", guestName: "Permata Runggun Sukamaju Indah", isActive: true, createdAt: "2026-11-01" },
  { id: "52", token: "sunggal-asam-kumbang", guestName: "Permata Runggun Sunggal Asam Kumbang", isActive: true, createdAt: "2026-11-01" },
  { id: "53", token: "tanjung-gusta", guestName: "Permata Runggun Tanjung Gusta", isActive: true, createdAt: "2026-11-01" },
  { id: "54", token: "tanjung-sari", guestName: "Permata Runggun Tanjung Sari", isActive: true, createdAt: "2026-11-01" },
  { id: "55", token: "tanjung-selamat", guestName: "Permata Runggun Tanjung Selamat", isActive: true, createdAt: "2026-11-01" },
  { id: "56", token: "telaga-dingin", guestName: "Permata Runggun Telaga Dingin", isActive: true, createdAt: "2026-11-01" }
];

