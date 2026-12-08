import { getRedirectTarget } from "@/lib/redirect";

const REDIRECT_DELAY_SECONDS = 0;

/** Copy derived from docs/prototype/landing.html. */
export default function LandingPage() {
  const target = getRedirectTarget(process.env["NEXT_PUBLIC_LP_REDIRECT_URL"]);

  return (
    <div>
      {/* static redirect (works after `next build` with output: "export") */}
      <meta httpEquiv="refresh" content={`${REDIRECT_DELAY_SECONDS};url=${target}`} />

      <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
        <div className="border border-neutral-700 rounded-full px-3 py-1 text-xs text-neutral-400">
          self-hosted · Ollama Cloud · open source, in my portfolio
        </div>
        <h1 className="text-4xl font-bold tracking-tight">
          Talk to your models.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F9DA80] via-[#E8B34E] to-[#E14B58]">
            See what they think.
          </span>
        </h1>
        {/* palette: assets/icons/kagashi-icon.svg — gold kagami + carmine lacquer + ink */}
        <p className="max-w-md text-neutral-400">
          A chat stack, not just API consumption — token-by-token SSE
          streaming, visible tool-calling, and zero hidden costs.
        </p>
        <a
          href={target}
          className="rounded-md bg-[#E8B34E] text-[#241410] px-5 py-2.5 text-sm font-semibold hover:bg-[#F9DA80]"
        >
          Enter the app →
        </a>
        <span className="text-xs text-neutral-600">redirecting…</span>
      </main>

      {/* fallback for browsers without meta refresh */}
      <script
        dangerouslySetInnerHTML={{
          __html: `setTimeout(function(){window.location.replace(${JSON.stringify(target)})},50)`,
        }}
      />
    </div>
  );
}
