import { getRedirectTarget } from "@/lib/redirect";

const REDIRECT_DELAY_SECONDS = 0;

export default function LandingPage() {
  const target = getRedirectTarget(process.env["NEXT_PUBLIC_LP_REDIRECT_URL"]);

  return (
    <div>
      {/* redirect estático (funciona pós `next build` com output: export) */}
      <meta httpEquiv="refresh" content={`${REDIRECT_DELAY_SECONDS};url=${target}`} />

      <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Kagashi</h1>
        <p className="max-w-md text-neutral-400">
          Chat com LLM self-hosted — streaming completo, tool-calling
          visível e observabilidade de ponta a ponta.
        </p>
        <a
          href={target}
          className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium hover:bg-blue-500"
        >
          Abrir o app →
        </a>
      </main>

      {/* fallback p/ navegadores sem meta refresh */}
      <script
        dangerouslySetInnerHTML={{
          __html: `setTimeout(function(){window.location.replace(${JSON.stringify(target)})},50)`,
        }}
      />
    </div>
  );
}
