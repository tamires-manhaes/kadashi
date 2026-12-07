/**
 * @kadashi/auth — esqueleto.
 *
 * TODO [F1] Implementar instância better-auth plugável na api:
 *   - betterAuth de "better-auth/minimal" (docs recomendam p/ prisma adapter)
 *   - prismaAdapter(prisma, { provider: "postgresql" }) de "better-auth/adapters/prisma"
 *   - emailAndPassword.enabled + sendResetPassword → @kadashi/email
 *   - plugin emailOTP (6 dígitos, expira 600s) → @kadashi/email
 *   - trustedOrigins = apps web + lp
 * Docs: https://better-auth.com/ • Board: F1
 */
export const AUTH_PACKAGE_STUB = true as const;
