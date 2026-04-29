"use client";

import { LDProvider } from "launchdarkly-react-client-sdk";
import { ReactNode } from "react";

const LAUNCHDARKLY_CLIENT_ID = process.env.NEXT_PUBLIC_LD_CLIENT_SIDE_ID || "";

interface LaunchDarklyProviderProps {
  children: ReactNode;
}

export default function LaunchDarklyProvider({ children }: LaunchDarklyProviderProps) {
  if (!LAUNCHDARKLY_CLIENT_ID) {
    return <>{children}</>;
  }

  return (
    <LDProvider
      clientSideID={LAUNCHDARKLY_CLIENT_ID}
      context={{
        kind: "user",
        key: "anonymous-user",
        name: "Anonymous",
      }}
    >
      {children}
    </LDProvider>
  );
}
