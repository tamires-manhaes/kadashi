import { PostHogProvider } from "@posthog/next";
import type { ReactNode } from "react";

/**
 * Provider de analytics/error tracking client-side.
 * Desabilitado quando NEXT_PUBLIC_POSTHOG_KEY não está definida (dev puro).
 * `@posthog/next` renderiza provider server-side (static-safe por default).
 */
export function PHProvider({ children }: { children: ReactNode }) {
  const projectToken = process.env["NEXT_PUBLIC_POSTHOG_KEY"];

  if (!projectToken) {
    return <>{children}</>;
  }

  return (
    <PostHogProvider
      projectToken={projectToken}
      clientOptions={{
        api_host:
          process.env["NEXT_PUBLIC_POSTHOG_HOST"] ??
          "https://us.i.posthog.com",
        capture_exceptions: true, // error tracking client-side
        persistence: "localStorage+cookie",
      }}
    >
      {children}
    </PostHogProvider>
  );
}
