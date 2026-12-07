"use client";

import { usePostHog } from "@posthog/next";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

/**
 * Captura $pageview por rota (App Router). O `capture_pageview: false`
 * do provider evita duplicação — este componente é a única fonte.
 */
export function PostHogPageView() {
  const posthog = usePostHog();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname || !posthog) return;

    const url = window.location.origin + pathname;
    if (searchParams && Object.keys(searchParams).length > 0) {
      searchParams.toString();
      posthog.capture("$pageview", {
        $current_url: url,
        $search_path: pathname + "?" + searchParams.toString(),
      });
      return;
    }
    posthog.capture("$pageview", { $current_url: url });
  }, [posthog, pathname, searchParams]);

  return null;
}
