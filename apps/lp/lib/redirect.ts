export const DEFAULT_REDIRECT_URL = "http://localhost:3000";

/** Destino do redirect da landing page (bakeado em build pelo Next). */
export function getRedirectTarget(url: string | undefined): string {
  return url ?? DEFAULT_REDIRECT_URL;
}
