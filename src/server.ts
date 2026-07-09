/**
 * Catholic MCP HTTP Server
 * Provides Catholic content via MCP over HTTP (SSE)
 * For PlayMCP platform integration
 */

import express from 'express';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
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
  execute(input: any): Promise<any>;
};

const TOOLS: McpTool[] = [gospelTool, prayerTool, meditationTool];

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
 * MCP SSE endpoint
 */
app.get('/mcp', async (req, res) => {
  console.log('New MCP connection established');

  // Create MCP server instance
  const server = new Server(SERVER_INFO, {
    capabilities: {
      tools: {},
    },
  });

  /**
   * Handle tool listing request
   */
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: TOOLS.map((tool) => ({
        name: tool.name,
        description: tool.description,
        inputSchema: {
          type: 'object' as const,
          properties: {},
        },
      })),
    };
  });

  /**
   * Handle tool execution request
   */
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    const tool = TOOLS.find((t) => t.name === name);
    if (!tool) {
      throw new Error(`Unknown tool: ${name}`);
    }

    try {
      // Validate input
      const validatedInput = tool.inputSchema.parse(args);

      // Execute tool
      const result = await tool.execute(validatedInput);

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Tool execution failed: ${error.message}`);
      }
      throw error;
    }
  });

  // Create SSE transport
  const transport = new SSEServerTransport('/mcp', res);
  await server.connect(transport);

  // Handle client disconnect
  req.on('close', () => {
    console.log('MCP connection closed');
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
