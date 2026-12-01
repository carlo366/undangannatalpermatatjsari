// Data contoh untuk pencarian nama penerima berdasarkan token.

export interface Invitation {
  id: string;
  token: string;
  guestName: string;
  isActive: boolean;
  createdAt: string;
}

export const MOCK_INVITATIONS: Invitation[] = [
  { id: "1", token: "a8f92k3d", guestName: "Carlo Sembiring", isActive: true, createdAt: "2026-11-01" },
  { id: "2", token: "b7d31x9m", guestName: "Danang Wijaya", isActive: true, createdAt: "2026-11-01" },
  { id: "3", token: "c4e82m5p", guestName: "Keluarga Ginting", isActive: true, createdAt: "2026-11-01" },
  { id: "4", token: "d9f21p6q", guestName: "Pendeta Eliya", isActive: true, createdAt: "2026-11-01" },
  { id: "5", token: "f2n8238f", guestName: "Sri Kasih", isActive: true, createdAt: "2026-11-01" },
  { id: "6", token: "carlo", guestName: "Carloka", isActive: true, createdAt: "2026-11-01" },
  { id: "7", token: "yesika", guestName: "Yesika Ginting", isActive: true, createdAt: "2026-11-01" },
];
