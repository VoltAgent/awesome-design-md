import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import readline from 'node:readline';
import { buildIndex } from './index.mjs';
import { SearchError, findBrand, listBrands, searchBrands } from './search.mjs';

export const SERVER_INFO = { name: 'design-md-search', version: '1.0.0' };
export const SUPPORTED_PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
export const DEFAULT_PROTOCOL_VERSION = '2025-06-18';

export const TOOLS = [
  {
    name: 'search_design_systems',
    description: 'Search the awesome-design-md collection of 134 brand design systems. Matches a free-text query against brand names, categories, descriptions, colors, fonts, headings, and full DESIGN.md text, with optional category, light/dark tone, exact palette hex, and font filters. Returns ranked results with getdesign.md links and snippets.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Free-text query, e.g. "warm editorial serif", "dark developer tool", or "#3ecf8e".' },
        category: { type: 'string', description: 'Case-insensitive category filter, e.g. "Fintech" or "Developer Tools".' },
        tone: { type: 'string', enum: ['light', 'dark', 'unknown'], description: 'Filter by canvas polarity heuristic.' },
        color: { type: 'string', description: 'Exact palette hex color, e.g. "#3ecf8e".' },
        font: { type: 'string', description: 'Substring match on font family names, e.g. "Inter".' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 8, description: 'Maximum number of results.' },
        any: { type: 'boolean', default: false, description: 'Match any query term instead of requiring all terms.' },
      },
    },
  },
  {
    name: 'get_design_system',
    description: 'Fetch one design system by brand slug. Returns the complete DESIGN.md markdown (tokens, typography, components, do/don\'t rules) plus structured metadata so an agent can apply the brand\'s visual language directly.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Brand directory slug from design-md/, e.g. "anthropic", "stripe", "linear.app".' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'list_design_systems',
    description: 'List design systems in the collection with slug, name, category, tone, and link. Optionally filter by category substring or light/dark tone.',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: 'Case-insensitive category filter.' },
        tone: { type: 'string', enum: ['light', 'dark', 'unknown'], description: 'Filter by canvas polarity heuristic.' },
        limit: { type: 'integer', minimum: 1, maximum: 200, description: 'Maximum number of brands to return.' },
      },
    },
  },
];

export function createMcpContext({ root, index = null }) {
  let cached = index;
  return {
    root,
    getIndex() {
      if (!cached) cached = buildIndex(root);
      return cached;
    },
  };
}

function toolResult(text, structuredContent, isError = false) {
  const result = { content: [{ type: 'text', text }] };
  if (structuredContent !== undefined) result.structuredContent = structuredContent;
  if (isError) result.isError = true;
  return result;
}

function callTool(name, args, ctx) {
  try {
    if (name === 'search_design_systems') {
      const limit = args.limit === undefined ? 8 : Number(args.limit);
      if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
        return toolResult('Error: limit must be an integer between 1 and 50.', { error: 'invalid_limit' }, true);
      }
      const payload = searchBrands(ctx.getIndex(), {
        query: typeof args.query === 'string' ? args.query : '',
        category: args.category,
        tone: args.tone,
        color: args.color,
        font: args.font,
        any: Boolean(args.any),
        limit,
        root: ctx.root,
      });
      return toolResult(JSON.stringify(payload, null, 2), payload);
    }

    if (name === 'get_design_system') {
      const slug = typeof args.slug === 'string' ? args.slug.trim() : '';
      if (!slug) return toolResult('Error: slug is required.', { error: 'missing_slug' }, true);
      const brand = findBrand(ctx.getIndex(), slug);
      if (!brand) {
        return toolResult(`Error: design system "${slug}" was not found. Use list_design_systems or search_design_systems to discover slugs.`, { error: 'not_found', slug }, true);
      }
      const file = join(ctx.root, brand.path);
      if (!existsSync(file)) {
        return toolResult(`Error: markdown file for "${slug}" is missing at ${brand.path}.`, { error: 'file_missing', slug, path: brand.path }, true);
      }
      const markdown = readFileSync(file, 'utf8');
      const metadata = {
        slug: brand.slug,
        name: brand.name,
        category: brand.category,
        url: brand.url,
        path: brand.path,
        tone: brand.tone,
        primaryColor: brand.primaryColor,
        background: brand.background,
        fonts: brand.fonts,
        palette: brand.palette,
        listedInReadme: brand.listedInReadme,
        hasFrontMatter: brand.hasFrontMatter,
        wordCount: brand.wordCount,
      };
      return toolResult(markdown, metadata);
    }

    if (name === 'list_design_systems') {
      const limit = args.limit === undefined ? null : Number(args.limit);
      if (limit !== null && (!Number.isInteger(limit) || limit < 1 || limit > 200)) {
        return toolResult('Error: limit must be an integer between 1 and 200.', { error: 'invalid_limit' }, true);
      }
      const brands = listBrands(ctx.getIndex(), { category: args.category, tone: args.tone, limit });
      const payload = { count: brands.length, brands };
      return toolResult(JSON.stringify(payload, null, 2), payload);
    }

    return null;
  } catch (error) {
    if (error instanceof SearchError) {
      return toolResult(`Error: ${error.message}`, { error: error.code, message: error.message }, true);
    }
    throw error;
  }
}

/**
 * Handle one JSON-RPC message. Returns a response object, or null for notifications.
 */
export function handleMessage(message, ctx) {
  const id = message && typeof message === 'object' ? message.id : null;
  if (!message || typeof message !== 'object' || Array.isArray(message) || message.jsonrpc !== '2.0' || typeof message.method !== 'string') {
    return { jsonrpc: '2.0', id: id ?? null, error: { code: -32600, message: 'Invalid Request' } };
  }
  const isNotification = message.id === undefined || message.id === null;
  const { method, params } = message;

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') return null;

  if (method === 'initialize') {
    const requested = params && params.protocolVersion;
    const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : DEFAULT_PROTOCOL_VERSION;
    const result = {
      protocolVersion,
      capabilities: { tools: { listChanged: false } },
      serverInfo: SERVER_INFO,
      instructions: 'Search the awesome-design-md collection, then call get_design_system to read a full DESIGN.md before generating UI in that brand\'s style.',
    };
    return isNotification ? null : { jsonrpc: '2.0', id: message.id, result };
  }

  if (method === 'ping') {
    return isNotification ? null : { jsonrpc: '2.0', id: message.id, result: {} };
  }

  if (method === 'tools/list') {
    return isNotification ? null : { jsonrpc: '2.0', id: message.id, result: { tools: TOOLS } };
  }

  if (method === 'tools/call') {
    const name = params && params.name;
    const args = params && params.arguments && typeof params.arguments === 'object' ? params.arguments : {};
    if (!TOOLS.some((tool) => tool.name === name)) {
      if (isNotification) return null;
      return { jsonrpc: '2.0', id: message.id, error: { code: -32602, message: `Unknown tool: ${String(name)}` } };
    }
    const outcome = callTool(name, args, ctx);
    if (outcome === null) {
      if (isNotification) return null;
      return { jsonrpc: '2.0', id: message.id, error: { code: -32602, message: `Unknown tool: ${String(name)}` } };
    }
    return isNotification ? null : { jsonrpc: '2.0', id: message.id, result: outcome };
  }

  if (isNotification) return null;
  return { jsonrpc: '2.0', id: message.id, error: { code: -32601, message: `Method not found: ${method}` } };
}

/**
 * Serve newline-delimited JSON-RPC over stdio (MCP stdio transport).
 */
export async function runStdioServer(ctx, { input = process.stdin, output = process.stdout } = {}) {
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let message;
    try {
      message = JSON.parse(trimmed);
    } catch {
      output.write(`${JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })}\n`);
      continue;
    }
    let response;
    try {
      response = handleMessage(message, ctx);
    } catch (error) {
      response = { jsonrpc: '2.0', id: message && message.id !== undefined ? message.id : null, error: { code: -32603, message: `Internal error: ${error.message}` } };
    }
    if (response) output.write(`${JSON.stringify(response)}\n`);
  }
}
