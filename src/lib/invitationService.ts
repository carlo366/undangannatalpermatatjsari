export type InvitationLookupResult =
  | { status: "found"; guestName: string; token: string }
  | { status: "not_found" }
  | { status: "inactive" };

interface CsvInvitation {
  id: string;
  token: string;
  guestName: string;
  isActive: boolean;
  createdAt: string;
}

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === "\"") {
      if (quoted && line[i + 1] === "\"") {
        value += "\"";
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      values.push(value);
      value = "";
    } else {
      value += char;
    }
  }

  values.push(value);
  return values;
}

async function loadInvitations(): Promise<CsvInvitation[]> {
  const response = await fetch("/invitations.csv", { cache: "no-store" });
  if (!response.ok) throw new Error("Gagal memuat data undangan.");

  const text = await response.text();
  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((header) => header.trim());
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row = Object.fromEntries(headers.map((header, index) => [header, values[index]?.trim() ?? ""]));

    return {
      id: row.id,
      token: row.token,
      guestName: row.guestName,
      isActive: row.isActive.toLowerCase() === "true",
      createdAt: row.createdAt,
    };
  });
}

export async function lookupInvitation(token: string | undefined): Promise<InvitationLookupResult> {
  if (!token) return { status: "not_found" };

  const invitations = await loadInvitations();
  const invitation = invitations.find((inv) => inv.token === token);
  if (!invitation) return { status: "not_found" };
  if (!invitation.isActive) return { status: "inactive" };
  return { status: "found", guestName: invitation.guestName, token: invitation.token };
}
