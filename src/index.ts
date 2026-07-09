#!/usr/bin/env node

/**
 * Catholic MCP Server
 * Provides Catholic content (prayers, gospel, meditation) via MCP protocol
 * For PlayMCP platform integration
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { gospelTool } from './tools/gospel.tool.js';
import { prayerTool } from './tools/prayer.tool.js';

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

const TOOLS: McpTool[] = [gospelTool, prayerTool];

/**
 * Initialize MCP Server
 */
async function main() {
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

  /**
   * Start server with stdio transport
   */
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error('Catholic MCP Server running on stdio');
}

/**
 * Run server
 */
main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
