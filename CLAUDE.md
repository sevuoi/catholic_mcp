# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Catholic MCP Server - PlayMCP 기반 가톨릭 콘텐츠 제공 서비스

### Purpose
- 가톨릭 묵상, 기도문, 성경 말씀 등 영적 자료 제공
- KakaoTalk을 통한 서비스 제공
- PlayMCP 플랫폼 연동

### Target Services
1. 오늘의 복음 말씀
2. 성인 전례력
3. 가톨릭 기도문 (주님의 기도, 성모송 등)
4. 일일 묵상 자료
5. 미사 시간 안내

## Technical Stack

- **Runtime**: Node.js (v18+)
- **Language**: TypeScript
- **MCP Framework**: @modelcontextprotocol/sdk
- **Protocol**: MCP (Model Context Protocol)
- **Version**: 2025-03-26 ~ 2025-11-25
- **Transport**: Streamable HTTP
- **Server Type**: Remote MCP (Stateless)

## Development Commands

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Build
npm run build

# Start production server
npm start

# Run tests
npm test

# MCP Inspector (for testing)
npx @modelcontextprotocol/inspector
```

## PlayMCP Requirements

### MCP Server Guidelines
- **Tool Count**: 3-10 tools recommended (max 20)
- **Tool Naming**: 1-128 characters, alphanumeric + underscore/hyphen only
- **Response Time**: Average <100ms, p99 <3000ms
- **Description**: English recommended, include service name, max 1024 characters
- **Required Properties**: name, description, inputSchema, annotations
- **Annotations**: Must include title, readOnlyHint, destructiveHint, openWorldHint, idempotentHint

### Authentication
- OAuth 2.0 or Custom Header
- Redirect URI: `https://playmcp.kakao.com/api/v1/applied-mcps/{mcpId}/authorize/oauth:callback`

## Development Workflow

This project uses bkit PDCA workflow at Dynamic level:
- **Current Phase**: 1 (PM Analysis → Plan)
- Use `/pdca` for workflow management
- Plan and design documents in `docs/` directory
- Follow PDCA: Plan → Design → Do → Check → Act

## Project Structure

```
catholic_mcp/
├── src/
│   ├── index.ts          # Main server entry point
│   ├── tools/            # MCP tool implementations
│   ├── services/         # Business logic services
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions
├── docs/
│   ├── 01-plan/          # Project planning documents
│   ├── 02-design/        # Design specifications
│   └── 03-analysis/      # Analysis reports
├── tests/                # Test files
├── package.json
├── tsconfig.json
└── CLAUDE.md            # This file
```

## Key Implementation Notes

- All tools must be idempotent where possible
- Keep response payloads minimal
- Use markdown format for text responses
- Avoid exposing raw API responses
- No advertising content in responses
- Follow Catholic Church teachings and official sources

## Data Sources

- Vatican News API (if available)
- Korean Catholic Church official sources
- Bible API services
- Catholic prayer databases

## Current Status

- **Level**: Dynamic
- **Phase**: 1 → 2 (Moving to Design phase)
- **bkit Version**: 2.1.12
- **Next Steps**: 
  1. Design MCP tool specifications
  2. Set up TypeScript project structure
  3. Implement core Catholic content services
  4. Integrate with PlayMCP platform
