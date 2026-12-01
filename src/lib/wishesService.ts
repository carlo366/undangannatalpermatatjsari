import { GOOGLE_SHEETS_API_URL } from "./googleSheetsConfig";

export interface ChristmasWish {
  time: string;
  nama: string;
  runggun: string;
  ucapan: string;
}

export type NewChristmasWish = Pick<ChristmasWish, "nama" | "runggun" | "ucapan">;

const MAX_NAME_LENGTH = 80;
const MAX_RUNGGUN_LENGTH = 80;
const MAX_WISH_LENGTH = 600;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseWish(value: unknown, index: number): ChristmasWish {
  if (!isRecord(value)) {
    throw new Error(`Data ucapan nomor ${index + 1} tidak valid.`);
  }

  const { time, nama, runggun, ucapan } = value;
  if (
    typeof time !== "string" ||
    !Number.isFinite(Date.parse(time)) ||
    typeof nama !== "string" ||
    typeof runggun !== "string" ||
    typeof ucapan !== "string"
  ) {
    throw new Error(`Data ucapan nomor ${index + 1} tidak valid.`);
  }

  return { time, nama, runggun, ucapan };
}

export async function getChristmasWishes(signal?: AbortSignal): Promise<ChristmasWish[]> {
  let response: Response;

  try {
    response = await fetch(GOOGLE_SHEETS_API_URL, {
      method: "GET",
      cache: "no-store",
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error("Tidak dapat terhubung ke daftar ucapan. Periksa koneksi internet.");
  }

  if (!response.ok) {
    throw new Error("Daftar ucapan belum dapat dimuat. Silakan coba lagi.");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Data ucapan dari server tidak dapat dibaca.");
  }

  if (!Array.isArray(payload)) {
    throw new Error("Format daftar ucapan dari server tidak valid.");
  }

  return payload
    .map(parseWish)
    .sort((first, second) => Date.parse(second.time) - Date.parse(first.time));
}

export async function createChristmasWish(input: NewChristmasWish): Promise<void> {
  const nama = input.nama.trim();
  const runggun = input.runggun.trim();
  const ucapan = input.ucapan.trim();

  if (!nama || nama.length > MAX_NAME_LENGTH) {
    throw new Error(`Nama wajib diisi dan maksimal ${MAX_NAME_LENGTH} karakter.`);
  }
  if (!runggun || runggun.length > MAX_RUNGGUN_LENGTH) {
    throw new Error(`Runggun wajib diisi dan maksimal ${MAX_RUNGGUN_LENGTH} karakter.`);
  }
  if (!ucapan || ucapan.length > MAX_WISH_LENGTH) {
    throw new Error(`Ucapan wajib diisi dan maksimal ${MAX_WISH_LENGTH} karakter.`);
  }

  const body = new URLSearchParams({ nama, runggun, ucapan });
  let response: Response;

  try {
    response = await fetch(GOOGLE_SHEETS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body,
    });
  } catch {
    throw new Error("Ucapan belum berhasil dikirim. Periksa koneksi lalu coba lagi.");
  }

  if (!response.ok) {
    throw new Error("Ucapan belum berhasil dikirim. Silakan coba lagi.");
  }

  let result: string;
  try {
    result = (await response.text()).trim();
  } catch {
    throw new Error("Respons penyimpanan tidak dapat dibaca. Silakan periksa Spreadsheet.");
  }

  if (result !== "OK") {
    throw new Error("Apps Script belum mengonfirmasi penyimpanan. Pastikan deployment POST aktif.");
  }
}
