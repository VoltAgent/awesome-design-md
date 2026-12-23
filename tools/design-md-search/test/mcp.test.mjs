import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_PROTOCOL_VERSION,
  SERVER_INFO,
  TOOLS,
  createMcpContext,
  handleMessage,
} from '../mcp.mjs';
import { ALPHA, setupFixture } from './fixtures.mjs';

const CLI = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'cli.mjs');

function withFixture(fn) {
  const root = setupFixture();
  try {
    return fn(root, createMcpContext({ root }));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function request(method, params, id = 1) {
  return { jsonrpc: '2.0', id, method, ...(params !== undefined ? { params } : {}) };
}

test('initialize negotiates supported protocol versions and advertises tools', () => {
  withFixture((root, ctx) => {
    const init = handleMessage(request('initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 't', version: '1' } }), ctx);
    assert.equal(init.result.protocolVersion, '2025-03-26');
    assert.deepEqual(init.result.serverInfo, SERVER_INFO);
    assert.equal(init.result.capabilities.tools.listChanged, false);
    assert.match(init.result.instructions, /get_design_system/);

    const fallback = handleMessage(request('initialize', { protocolVersion: '1999-01-01' }), ctx);
    assert.equal(fallback.result.protocolVersion, DEFAULT_PROTOCOL_VERSION);

    assert.equal(handleMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }, ctx), null);
    assert.equal(handleMessage({ jsonrpc: '2.0', method: 'notifications/cancelled', params: {} }, ctx), null);
  });
});

test('tools/list exposes the search, get, and list tools with JSON schemas', () => {
  withFixture((root, ctx) => {
    const listed = handleMessage(request('tools/list'), ctx);
    assert.deepEqual(listed.result.tools.map((tool) => tool.name), ['search_design_systems', 'get_design_system', 'list_design_systems']);
    assert.deepEqual(listed.result.tools, TOOLS);
    const search = listed.result.tools.find((tool) => tool.name === 'search_design_systems');
    assert.equal(search.inputSchema.type, 'object');
    assert.ok(search.inputSchema.properties.color);
    const get = listed.result.tools.find((tool) => tool.name === 'get_design_system');
    assert.deepEqual(get.inputSchema.required, ['slug']);
  });
});

test('tools/call search_design_systems returns structured results and honors filters', () => {
  withFixture((root, ctx) => {
    const res = handleMessage(request('tools/call', {
      name: 'search_design_systems',
      arguments: { query: 'warm editorial', limit: 3 },
    }), ctx);
    assert.equal(res.result.isError, undefined);
    assert.equal(res.result.structuredContent.totalMatches, 2);
    assert.equal(res.result.structuredContent.results[0].slug, 'alpha');
    assert.equal(JSON.parse(res.result.content[0].text).results[0].slug, 'alpha');

    const filtered = handleMessage(request('tools/call', {
      name: 'search_design_systems',
      arguments: { category: 'fintech', tone: 'dark' },
    }), ctx);
    assert.deepEqual(filtered.result.structuredContent.results.map((entry) => entry.slug), ['delta']);

    const noArgs = handleMessage(request('tools/call', { name: 'search_design_systems', arguments: {} }), ctx);
    assert.equal(noArgs.result.isError, true);
    assert.match(noArgs.result.content[0].text, /Provide a search query/);

    const badColor = handleMessage(request('tools/call', { name: 'search_design_systems', arguments: { color: 'nope' } }), ctx);
    assert.equal(badColor.result.isError, true);
    assert.equal(badColor.result.structuredContent.error, 'USAGE');

    const badLimit = handleMessage(request('tools/call', { name: 'search_design_systems', arguments: { query: 'x', limit: 99 } }), ctx);
    assert.equal(badLimit.result.isError, true);
    assert.equal(badLimit.result.structuredContent.error, 'invalid_limit');
  });
});

test('tools/call get_design_system returns full markdown or a tool error', () => {
  withFixture((root, ctx) => {
    const res = handleMessage(request('tools/call', { name: 'get_design_system', arguments: { slug: 'alpha' } }), ctx);
    assert.equal(res.result.content[0].text, ALPHA);
    assert.equal(res.result.structuredContent.slug, 'alpha');
    assert.equal(res.result.structuredContent.category, 'AI & LLM Platforms');
    assert.equal(res.result.structuredContent.tone, 'light');
    assert.ok(res.result.structuredContent.palette.includes('#112233'));

    const missing = handleMessage(request('tools/call', { name: 'get_design_system', arguments: { slug: 'missing' } }), ctx);
    assert.equal(missing.result.isError, true);
    assert.equal(missing.result.structuredContent.error, 'not_found');

    const blank = handleMessage(request('tools/call', { name: 'get_design_system', arguments: {} }), ctx);
    assert.equal(blank.result.isError, true);
    assert.equal(blank.result.structuredContent.error, 'missing_slug');
  });
});

test('tools/call list_design_systems filters by tone and category', () => {
  withFixture((root, ctx) => {
    const all = handleMessage(request('tools/call', { name: 'list_design_systems', arguments: {} }), ctx);
    assert.equal(all.result.structuredContent.count, 4);
    const dark = handleMessage(request('tools/call', { name: 'list_design_systems', arguments: { tone: 'dark' } }), ctx);
    assert.deepEqual(dark.result.structuredContent.brands.map((brand) => brand.slug), ['beta', 'delta']);
    const limited = handleMessage(request('tools/call', { name: 'list_design_systems', arguments: { limit: 1 } }), ctx);
    assert.equal(limited.result.structuredContent.count, 1);
    const bad = handleMessage(request('tools/call', { name: 'list_design_systems', arguments: { limit: 0 } }), ctx);
    assert.equal(bad.result.isError, true);
  });
});

test('protocol errors use JSON-RPC codes', () => {
  withFixture((root, ctx) => {
    assert.equal(handleMessage(request('ping', undefined, 9), ctx).result && true, true);
    const unknownTool = handleMessage(request('tools/call', { name: 'nope', arguments: {} }, 5), ctx);
    assert.equal(unknownTool.error.code, -32602);
    const unknownMethod = handleMessage(request('resources/list', undefined, 6), ctx);
    assert.equal(unknownMethod.error.code, -32601);
    const invalid = handleMessage({ id: 7, method: 'ping' }, ctx);
    assert.equal(invalid.error.code, -32600);
    assert.equal(handleMessage(request('tools/call', { name: 'nope' }, 8), ctx).error.code, -32602);
    // Notifications never receive a response, even for unknown tools/methods.
    assert.equal(handleMessage({ jsonrpc: '2.0', method: 'tools/call', params: { name: 'nope' } }, ctx), null);
    assert.equal(handleMessage({ jsonrpc: '2.0', method: 'unknown/method' }, ctx), null);
  });
});

test('stdio transport serves JSON-RPC lines end to end', () => {
  const root = setupFixture();
  try {
    const lines = [
      JSON.stringify(request('initialize', { protocolVersion: '2025-06-18' }, 1)),
      JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
      JSON.stringify(request('tools/list', undefined, 2)),
      JSON.stringify(request('tools/call', { name: 'get_design_system', arguments: { slug: 'beta' } }, 3)),
      JSON.stringify(request('tools/call', { name: 'list_design_systems', arguments: { category: 'fintech' } }, 4)),
      JSON.stringify(request('ping', undefined, 5)),
      'not valid json',
      '',
    ].join('\n');
    const proc = spawnSync(process.execPath, [CLI, 'mcp', '--root', root], { input: `${lines}\n`, encoding: 'utf8', timeout: 20000 });
    assert.equal(proc.status, 0, proc.stderr);
    assert.equal(proc.stderr.trim(), '');
    const responses = proc.stdout.trim().split('\n').map((line) => JSON.parse(line));
    const byId = new Map(responses.filter((message) => message.id !== null).map((message) => [message.id, message]));
    assert.equal(responses.length, 6);
    assert.equal(byId.get(1).result.protocolVersion, '2025-06-18');
    assert.equal(byId.get(2).result.tools.length, 3);
    assert.match(byId.get(3).result.content[0].text, /Beta Tools/);
    assert.deepEqual(byId.get(4).result.structuredContent.brands.map((brand) => brand.slug), ['delta']);
    assert.deepEqual(byId.get(5).result, {});
    const parseError = responses.find((message) => message.id === null && message.error);
    assert.equal(parseError.error.code, -32700);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('stdio transport answers tools/call against the checked-in collection', () => {
  const input = [
    JSON.stringify(request('initialize', { protocolVersion: '2025-06-18' }, 1)),
    JSON.stringify(request('tools/call', { name: 'search_design_systems', arguments: { query: 'terracotta', limit: 3 } }, 2)),
    JSON.stringify(request('tools/call', { name: 'get_design_system', arguments: { slug: 'claude' } }, 3)),
  ].join('\n');
  const proc = spawnSync(process.execPath, [CLI, 'mcp'], { input: `${input}\n`, encoding: 'utf8', timeout: 30000 });
  assert.equal(proc.status, 0, proc.stderr);
  const responses = proc.stdout.trim().split('\n').map((line) => JSON.parse(line));
  const search = responses.find((message) => message.id === 2);
  assert.ok(search.result.structuredContent.results.some((entry) => entry.slug === 'claude'));
  const full = responses.find((message) => message.id === 3);
  assert.match(full.result.content[0].text, /^---\r?\nversion:/);
  assert.equal(full.result.structuredContent.slug, 'claude');
});
