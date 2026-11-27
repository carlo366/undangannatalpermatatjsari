// --------------------------------------------------------------------------
// Lapisan akses data undangan & RSVP.
//
// SAAT INI (Tahap 1 — Desain): membaca dari data contoh di memori.
// NANTI (Tahap 2 — Backend): fungsi-fungsi di bawah ini diisi ulang agar
// memanggil Supabase (mis. supabase.from("invitations").select(...)), melalui
// RPC/endpoint aman yang mencari berdasarkan token tanpa mengekspos seluruh
// tabel tamu ke publik. Komponen React TIDAK perlu diubah karena hanya
// bergantung pada bentuk (interface) di bawah, bukan sumber datanya.
// --------------------------------------------------------------------------

import { MOCK_INVITATIONS, loadMockRsvps, saveMockRsvp, type AttendanceStatus, type Rsvp } from "../data/mockInvitations";

export type InvitationLookupResult =
  | { status: "found"; guestName: string; token: string }
  | { status: "not_found" }
  | { status: "inactive" };

// Simulasi latensi jaringan agar transisi terasa natural & siap untuk async nyata.
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function lookupInvitation(token: string | undefined): Promise<InvitationLookupResult> {
  await delay(260);
  if (!token) return { status: "not_found" };
  const invitation = MOCK_INVITATIONS.find((inv) => inv.token === token);
  if (!invitation) return { status: "not_found" };
  if (!invitation.isActive) return { status: "inactive" };
  return { status: "found", guestName: invitation.guestName, token: invitation.token };
}

export async function getExistingRsvp(token: string): Promise<Rsvp | null> {
  await delay(150);
  const all = loadMockRsvps();
  return all[token] ?? null;
}

export async function submitRsvp(input: {
  token: string;
  attendanceStatus: AttendanceStatus;
  guestCount: number;
  message: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  await delay(400);
  if (!input.token) return { ok: false, error: "Token undangan tidak valid." };
  const invitation = MOCK_INVITATIONS.find((inv) => inv.token === input.token);
  if (!invitation || !invitation.isActive) {
    return { ok: false, error: "Undangan ini tidak dapat mengirim konfirmasi kehadiran." };
  }
  if (input.guestCount < 1 || input.guestCount > 10) {
    return { ok: false, error: "Jumlah orang harus antara 1 dan 10." };
  }
  saveMockRsvp({
    invitationToken: input.token,
    attendanceStatus: input.attendanceStatus,
    guestCount: input.guestCount,
    message: input.message.trim(),
    updatedAt: new Date().toISOString(),
  });
  return { ok: true };
}
