/**
 * OAuth 2.0 Configuration
 * For PlayMCP authentication
 */

import { randomUUID } from 'crypto';

const runtimeJwtSecret = process.env.JWT_SECRET || randomUUID();
const redirectUris = (
  process.env.OAUTH_REDIRECT_URIS ||
  process.env.OAUTH_REDIRECT_URI ||
  ''
)
  .split(',')
  .map((uri) => uri.trim())
  .filter(Boolean);

/**
 * OAuth Client Configuration
 * These values will be provided to PlayMCP
 */
export const OAUTH_CONFIG = {
  clientId: 'catholic-mcp-server',
  clientSecret: process.env.OAUTH_CLIENT_SECRET || '',

  // JWT Secret for signing tokens
  jwtSecret: runtimeJwtSecret,

  // PlayMCP OAuth callback URL(s)
  redirectUris,

  // Token expiration (24 hours)
  accessTokenExpiry: '24h' as const,

  // Authorization code expiration (10 minutes)
  authCodeExpiry: 10 * 60 * 1000,

  // Scopes
  scopes: [
    'read:gospel',
    'read:prayer',
    'read:meditation',
  ],
};

/**
 * In-memory store for authorization codes
 * In production, use Redis or database
 */
interface AuthCode {
  code: string;
  clientId: string;
  scope: string;
  redirectUri: string;
  expiresAt: number;
}

const authCodes = new Map<string, AuthCode>();

/**
 * Generate authorization code
 */
export function generateAuthCode(
  clientId: string,
  scope: string,
  redirectUri: string
): string {
  const code = randomUUID();
  const expiresAt = Date.now() + OAUTH_CONFIG.authCodeExpiry;

  authCodes.set(code, {
    code,
    clientId,
    scope,
    redirectUri,
    expiresAt,
  });

  // Clean up expired codes
  setTimeout(() => {
    authCodes.delete(code);
  }, OAUTH_CONFIG.authCodeExpiry);

  return code;
}

/**
 * Validate and consume authorization code
 */
export function validateAuthCode(
  code: string,
  clientId: string,
  redirectUri: string
): { valid: boolean; scope?: string } {
  const authCode = authCodes.get(code);

  if (!authCode) {
    return { valid: false };
  }

  // Check expiration
  if (Date.now() > authCode.expiresAt) {
    authCodes.delete(code);
    return { valid: false };
  }

  // Validate client and redirect URI
  if (authCode.clientId !== clientId || authCode.redirectUri !== redirectUri) {
    return { valid: false };
  }

  // Consume code (one-time use)
  authCodes.delete(code);

  return { valid: true, scope: authCode.scope };
}

/**
 * Validate client credentials
 */
export function validateClient(
  clientId: string,
  clientSecret: string
): boolean {
  return (
    clientId === OAUTH_CONFIG.clientId &&
    clientSecret === OAUTH_CONFIG.clientSecret
  );
}

/**
 * Validate OAuth redirect URI against configured callback URLs.
 */
export function validateRedirectUri(redirectUri: string): boolean {
  return OAUTH_CONFIG.redirectUris.includes(redirectUri);
}
