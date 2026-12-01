// --------------------------------------------------------------------------
// DATA CONTOH (MOCK) — untuk fase desain (Tahap 1), sebelum Supabase terpasang.
//
// Struktur ini sengaja dibuat identik dengan rancangan tabel `invitations`
// pada Tahap 2, sehingga `src/lib/invitationService.ts` tinggal diarahkan ke
// Supabase tanpa mengubah komponen React mana pun.
// --------------------------------------------------------------------------

export type AttendanceStatus = "hadir" | "tidak_hadir";

export interface Invitation {
  id: string;
  token: string;
  guestName: string;
  isActive: boolean;
  createdAt: string;
}

export interface Rsvp {
  invitationToken: string;
  attendanceStatus: AttendanceStatus;
  guestCount: number;
  message: string;
  updatedAt: string;
}

export const MOCK_INVITATIONS: Invitation[] = [
  { id: "1", token: "a8f92k3d", guestName: "Carlo Sembiring", isActive: true, createdAt: "2026-11-01" },
  { id: "2", token: "b7d31x9m", guestName: "Danang Wijaya", isActive: true, createdAt: "2026-11-01" },
  { id: "3", token: "c4e82m5p", guestName: "Keluarga Ginting", isActive: true, createdAt: "2026-11-01" },
  { id: "4", token: "d9f21p6q", guestName: "Pendeta Eliya", isActive: true, createdAt: "2026-11-01" },
  { id: "5", token: "f2n8238f", guestName: "Sri Kasih", isActive: true, createdAt: "2026-11-01" },
  { id: "6", token: "carlo", guestName: "Carloka", isActive: true, createdAt: "2026-11-01" },
  { id: "7", token: "nonaktif3", guestName: "Contoh Nonaktif 3", isActive: false, createdAt: "2026-11-01" },
];

// RSVP disimpan di memori + localStorage HANYA untuk fase desain ini,
// agar interaksi dapat dicoba tanpa backend. Pada Tahap 2, ini diganti
// penuh oleh tabel `rsvps` di Supabase (lihat catatan di invitationService.ts).
const RSVP_STORAGE_KEY = "natal-permata-2026:mock-rsvp";

export function loadMockRsvps(): Record<string, Rsvp> {
  try {
    const raw = localStorage.getItem(RSVP_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveMockRsvp(rsvp: Rsvp) {
  const all = loadMockRsvps();
  all[rsvp.invitationToken] = rsvp;
  try {
    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // diam-diam abaikan jika storage tidak tersedia
  }
}
