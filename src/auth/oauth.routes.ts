/**
 * OAuth 2.0 Routes
 * Authorization Code Flow for PlayMCP
 */

import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import {
  OAUTH_CONFIG,
  generateAuthCode,
  validateAuthCode,
  validateClient,
  validateRedirectUri,
} from './oauth.config.js';

const router = Router();

/**
 * Authorization Endpoint
 * GET /oauth/authorize
 *
 * Query parameters:
 * - response_type: "code"
 * - client_id: OAuth client ID
 * - redirect_uri: Callback URL
 * - scope: Requested scopes (space-separated)
 * - state: CSRF token (optional)
 */
router.get('/authorize', (req: Request, res: Response) => {
  const { response_type, client_id, redirect_uri, scope, state } = req.query;

  // Validate parameters
  if (response_type !== 'code') {
    return res.status(400).json({
      error: 'unsupported_response_type',
      error_description: 'Only authorization code flow is supported',
    });
  }

  if (!client_id || client_id !== OAUTH_CONFIG.clientId) {
    return res.status(400).json({
      error: 'invalid_client',
      error_description: 'Invalid client ID',
    });
  }

  if (!redirect_uri || typeof redirect_uri !== 'string') {
    return res.status(400).json({
      error: 'invalid_request',
      error_description: 'Missing redirect_uri',
    });
  }

  if (!validateRedirectUri(redirect_uri)) {
    return res.status(400).json({
      error: 'invalid_request',
      error_description: 'Invalid redirect_uri',
    });
  }

  // Validate scope
  const requestedScopes = (scope as string)?.split(' ') || OAUTH_CONFIG.scopes;
  const validScopes = requestedScopes.every((s) =>
    OAUTH_CONFIG.scopes.includes(s)
  );

  if (!validScopes) {
    return res.status(400).json({
      error: 'invalid_scope',
      error_description: 'Invalid scope requested',
    });
  }

  // Generate authorization code
  const code = generateAuthCode(
    client_id as string,
    requestedScopes.join(' '),
    redirect_uri
  );

  // Redirect with code
  const redirectUrl = new URL(redirect_uri);
  redirectUrl.searchParams.set('code', code);
  if (state) {
    redirectUrl.searchParams.set('state', state as string);
  }

  res.redirect(redirectUrl.toString());
});

/**
 * Token Endpoint
 * POST /oauth/token
 *
 * Body parameters:
 * - grant_type: "authorization_code"
 * - code: Authorization code
 * - redirect_uri: Must match authorization request
 * - client_id: OAuth client ID
 * - client_secret: OAuth client secret
 */
router.post('/token', (req: Request, res: Response) => {
  const { grant_type, code, redirect_uri, client_id, client_secret } = req.body;

  // Validate grant type
  if (grant_type !== 'authorization_code') {
    return res.status(400).json({
      error: 'unsupported_grant_type',
      error_description: 'Only authorization code grant is supported',
    });
  }

  // Validate client credentials
  if (!validateClient(client_id, client_secret)) {
    return res.status(401).json({
      error: 'invalid_client',
      error_description: 'Invalid client credentials',
    });
  }

  // Validate authorization code
  const validation = validateAuthCode(code, client_id, redirect_uri);
  if (!validation.valid) {
    return res.status(400).json({
      error: 'invalid_grant',
      error_description: 'Invalid or expired authorization code',
    });
  }

  // Generate access token
  const accessToken = jwt.sign(
    {
      client_id,
      scope: validation.scope,
      type: 'access_token',
    },
    OAUTH_CONFIG.jwtSecret,
    {
      expiresIn: OAUTH_CONFIG.accessTokenExpiry,
      issuer: 'catholic-mcp-server',
      subject: client_id,
    }
  );

  // Return token response
  res.json({
    access_token: accessToken,
    token_type: 'Bearer',
    expires_in: 86400, // 24 hours in seconds
    scope: validation.scope,
  });
});

/**
 * Token Info Endpoint (optional)
 * GET /oauth/tokeninfo
 *
 * Headers:
 * - Authorization: Bearer <token>
 */
router.get('/tokeninfo', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'invalid_token',
      error_description: 'Missing or invalid authorization header',
    });
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, OAUTH_CONFIG.jwtSecret) as any;
    res.json({
      active: true,
      client_id: decoded.client_id,
      scope: decoded.scope,
      exp: decoded.exp,
    });
  } catch (error) {
    res.status(401).json({
      active: false,
      error: 'invalid_token',
      error_description: 'Token is invalid or expired',
    });
  }
});

export default router;
