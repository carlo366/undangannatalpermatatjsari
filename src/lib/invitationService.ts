import { MOCK_INVITATIONS } from "../data/mockInvitations";

export type InvitationLookupResult =
  | { status: "found"; guestName: string; token: string }
  | { status: "not_found" }
  | { status: "inactive" };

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
