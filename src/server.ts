/**
 * Catholic MCP HTTP Server
 * Provides Catholic content via MCP over HTTP (SSE)
 * For PlayMCP platform integration
 */

import express from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';

import { gospelTool } from './tools/gospel.tool.js';
import { prayerTool } from './tools/prayer.tool.js';
import { meditationTool } from './tools/meditation.tool.js';
import oauthRoutes from './auth/oauth.routes.js';

const PORT = process.env.PORT || 3000;

/**
 * MCP Server Configuration
 */
const SERVER_INFO = {
  name: 'catholic-mcp-server',
  version: '1.0.0',
};

/**
 * Available MCP Tools
 */
type McpTool = {
  name: string;
  description: string;
  inputSchema: z.ZodTypeAny;
  annotations?: {
    title?: string;
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    openWorldHint?: boolean;
    idempotentHint?: boolean;
  };
  execute(input: any): Promise<any>;
};

const TOOLS: McpTool[] = [gospelTool, prayerTool, meditationTool];

function createMcpServer() {
  const server = new McpServer(SERVER_INFO, {
    capabilities: {
      tools: {},
    },
  });

  for (const tool of TOOLS) {
    const inputSchema =
      tool.inputSchema instanceof z.ZodObject ? tool.inputSchema.shape : {};

    server.registerTool(
      tool.name,
      {
        title: tool.annotations?.title,
        description: tool.description,
        inputSchema,
        annotations: tool.annotations,
      },
      async (input: any) => tool.execute(input)
    );
  }

  return server;
}

/**
 * Create Express app
 */
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * OAuth routes
 */
app.use('/oauth', oauthRoutes);

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'catholic-mcp-server' });
});

/**
 * Root endpoint with service info
 */
app.get('/', (req, res) => {
  res.json({
    name: SERVER_INFO.name,
    version: SERVER_INFO.version,
    description: 'Catholic content MCP server for PlayMCP',
    tools: TOOLS.length,
    endpoints: {
      health: '/health',
      mcp: '/mcp',
      oauth: {
        authorize: '/oauth/authorize',
        token: '/oauth/token',
        tokeninfo: '/oauth/tokeninfo',
      },
    },
    oauth: {
      clientId: 'catholic-mcp-server',
      scopes: ['read:gospel', 'read:prayer', 'read:meditation'],
      grantType: 'authorization_code',
    },
  });
});

/**
 * MCP Streamable HTTP endpoint
 */
const inspectorOrigins = new Set([
  'http://localhost:6274',
  'http://127.0.0.1:6274',
]);

app.use('/mcp', (req, res, next) => {
  const origin = req.headers.origin;

  if (origin && inspectorOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Accept, Authorization, Mcp-Session-Id, Last-Event-ID'
  );
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.post('/mcp', async (req, res) => {
  const server = createMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error('Error handling MCP request:', error);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: '2.0',
        error: {
          code: -32603,
          message: 'Internal server error',
        },
        id: null,
      });
    }
  } finally {
    res.on('close', async () => {
      await transport.close();
      await server.close();
    });
  }
});

app.get('/mcp', async (req, res) => {
  res.status(405).set('Allow', 'POST').json({
    jsonrpc: '2.0',
    error: {
      code: -32000,
      message: 'Method not allowed',
    },
    id: null,
  });
});

app.delete('/mcp', async (req, res) => {
  res.status(405).set('Allow', 'POST').json({
    jsonrpc: '2.0',
    error: {
      code: -32000,
      message: 'Method not allowed',
    },
    id: null,
  });
});

/**
 * Start HTTP server
 */
app.listen(PORT, () => {
  console.log(`Catholic MCP Server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`MCP endpoint: http://localhost:${PORT}/mcp`);
});

/**
 * Graceful shutdown
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully...');
  process.exit(0);
});
