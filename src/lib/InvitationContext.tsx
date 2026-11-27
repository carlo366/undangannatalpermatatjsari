import { createContext, useContext, type ReactNode } from "react";

export interface InvitationContextValue {
  guestName: string;
  token: string | null;
  isPersonal: boolean;
}

const InvitationContext = createContext<InvitationContextValue | null>(null);

export function InvitationProvider({
  value,
  children,
}: {
  value: InvitationContextValue;
  children: ReactNode;
}) {
  return <InvitationContext.Provider value={value}>{children}</InvitationContext.Provider>;
}

export function useInvitation() {
  const ctx = useContext(InvitationContext);
  if (!ctx) throw new Error("useInvitation must be used within InvitationProvider");
  return ctx;
}
