/**
 * Tiny, dependency-free YAML subset parser for DESIGN.md front matter.
 *
 * It intentionally supports only the constructs used by the collection:
 * nested mappings, quoted/plain scalars, block scalars (| and >), inline
 * comments, and simple flow collections. Anything outside that subset throws
 * a YamlSubsetError pointing at the offending line, so malformed front matter
 * fails loudly instead of being silently misread.
 */

const KEY_RE = /^[A-Za-z0-9_][A-Za-z0-9_.-]*$/;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const NUMBER_RE = /^[+-]?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;

export class YamlSubsetError extends Error {
  constructor(message, line, column = 1) {
    super(message);
    this.name = 'YamlSubsetError';
    this.line = line;
    this.column = column;
  }
}

function isBlank(line) {
  return /^\s*$/.test(line);
}

function isComment(line) {
  return /^\s*#/.test(line);
}

function measureIndent(line, lineNo) {
  const match = /^[ \t]*/.exec(line);
  const prefix = match ? match[0] : '';
  if (prefix.includes('\t')) {
    throw new YamlSubsetError('Tabs are not allowed for indentation', lineNo, prefix.indexOf('\t') + 1);
  }
  return prefix.length;
}

function stripPlainComment(text) {
  const match = /\s#/.exec(text);
  return match ? text.slice(0, match.index) : text;
}

function parsePlainScalar(text, line, column) {
  const value = stripPlainComment(text).trim();
  if (value === '') return null;
  if (/^(?:null|Null|NULL|~)$/.test(value)) return null;
  if (/^(?:true|True|TRUE)$/.test(value)) return true;
  if (/^(?:false|False|FALSE)$/.test(value)) return false;
  if (NUMBER_RE.test(value)) return Number(value);
  if (/:(\s|$)/.test(value)) {
    throw new YamlSubsetError(
      'Unquoted value contains ": "; wrap the value in quotes or use a block scalar',
      line,
      column + text.indexOf(':'),
    );
  }
  if (value.includes('\n')) {
    throw new YamlSubsetError('Multi-line plain scalars are not supported', line, column);
  }
  return value;
}

function parseDoubleQuoted(text, line, column) {
  let out = '';
  let i = 1;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '"') {
      const rest = text.slice(i + 1).trim();
      if (rest !== '' && !rest.startsWith('#')) {
        throw new YamlSubsetError('Unexpected characters after closing quote', line, column + i + 1);
      }
      return out;
    }
    if (ch === '\\') {
      const next = text[i + 1];
      if (next === undefined) break;
      const simple = { '"': '"', '\\': '\\', '/': '/', n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '0': '\0' };
      if (next in simple) {
        out += simple[next];
        i += 2;
        continue;
      }
      if (next === 'u' || next === 'x') {
        const len = next === 'u' ? 4 : 2;
        const hex = text.slice(i + 2, i + 2 + len);
        if (!new RegExp(`^[0-9a-fA-F]{${len}}$`).test(hex)) {
          throw new YamlSubsetError(`Invalid \\${next} escape`, line, column + i + 1);
        }
        out += String.fromCodePoint(parseInt(hex, 16));
        i += 2 + len;
        continue;
      }
      throw new YamlSubsetError(`Unsupported escape sequence "\\${next}"`, line, column + i + 1);
    }
    out += ch;
    i += 1;
  }
  throw new YamlSubsetError('Unterminated double-quoted string', line, column);
}

function parseSingleQuoted(text, line, column) {
  let out = '';
  let i = 1;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "'") {
      if (text[i + 1] === "'") {
        out += "'";
        i += 2;
        continue;
      }
      const rest = text.slice(i + 1).trim();
      if (rest !== '' && !rest.startsWith('#')) {
        throw new YamlSubsetError('Unexpected characters after closing quote', line, column + i + 1);
      }
      return out;
    }
    out += ch;
    i += 1;
  }
  throw new YamlSubsetError('Unterminated single-quoted string', line, column);
}

function splitTopLevel(text, delimiter) {
  const parts = [];
  let current = '';
  let depth = 0;
  let quote = null;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      current += ch;
      if (quote === '"' && ch === '\\') {
        current += text[i + 1] ?? '';
        i += 1;
      } else if (ch === quote) {
        if (quote === "'" && text[i + 1] === "'") {
          current += "'";
          i += 1;
        } else {
          quote = null;
        }
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === '[' || ch === '{') depth += 1;
    if (ch === ']' || ch === '}') depth -= 1;
    if (ch === delimiter && depth === 0) {
      parts.push(current);
      current = '';
      continue;
    }
    current += ch;
  }
  parts.push(current);
  return parts;
}

function findFlowEnd(text, openIndex) {
  const open = text[openIndex];
  const close = open === '[' ? ']' : '}';
  let depth = 0;
  let quote = null;
  for (let i = openIndex; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (quote === '"' && ch === '\\') {
        i += 1;
      } else if (ch === quote) {
        if (quote === "'" && text[i + 1] === "'") i += 1;
        else quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '[' || ch === '{') depth += 1;
    else if (ch === ']' || ch === '}') {
      depth -= 1;
      if (depth === 0) return ch === close ? i : -1;
    }
  }
  return -1;
}

function parseInlineValue(text, line, column) {
  const input = text.replace(/^\s+/, '');
  const offset = text.length - input.length;
  if (input === '') return null;
  if (input.startsWith('"')) return parseDoubleQuoted(input, line, column + offset);
  if (input.startsWith("'")) return parseSingleQuoted(input, line, column + offset);
  if (input.startsWith('[') || input.startsWith('{')) {
    const end = findFlowEnd(input, 0);
    if (end === -1) throw new YamlSubsetError('Unterminated flow collection', line, column + offset);
    const rest = input.slice(end + 1).trim();
    if (rest !== '' && !rest.startsWith('#')) {
      throw new YamlSubsetError('Unexpected characters after flow collection', line, column + offset + end + 1);
    }
    const inner = input.slice(1, end);
    const parts = splitTopLevel(inner, input[0] === '[' ? ',' : ',').map((part) => part.trim());
    if (input[0] === '[') {
      const items = parts.filter((part) => part !== '');
      return items.map((part) => parseInlineValue(part, line, column + offset));
    }
    const map = {};
    for (const part of parts) {
      if (part === '') continue;
      const colonParts = splitTopLevel(part, ':');
      if (colonParts.length < 2) {
        throw new YamlSubsetError('Invalid inline mapping entry', line, column + offset);
      }
      const rawKey = colonParts[0].trim().replace(/^["']|["']$/g, '');
      if (!KEY_RE.test(rawKey) || FORBIDDEN_KEYS.has(rawKey)) {
        throw new YamlSubsetError(`Invalid mapping key "${rawKey}"`, line, column + offset);
      }
      if (Object.prototype.hasOwnProperty.call(map, rawKey)) {
        throw new YamlSubsetError(`Duplicate key "${rawKey}"`, line, column + offset);
      }
      map[rawKey] = parseInlineValue(colonParts.slice(1).join(':').trim(), line, column + offset);
    }
    return map;
  }
  return parsePlainScalar(input, line, column + offset);
}

class Parser {
  constructor(raw) {
    this.lines = raw.split('\n');
  }

  nextMeaningful(from) {
    for (let i = from; i < this.lines.length; i += 1) {
      if (!isBlank(this.lines[i]) && !isComment(this.lines[i])) return i;
    }
    return -1;
  }

  parseRoot() {
    const first = this.nextMeaningful(0);
    if (first === -1) return {};
    const indent = measureIndent(this.lines[first], first + 1);
    if (indent !== 0) {
      throw new YamlSubsetError('Top-level front matter must not be indented', first + 1, 1);
    }
    const { value, next } = this.parseMapping(first, 0);
    const leftover = this.nextMeaningful(next);
    if (leftover !== -1) {
      const line = this.lines[leftover];
      throw new YamlSubsetError('Unexpected content after front matter mapping', leftover + 1, measureIndent(line, leftover + 1) + 1);
    }
    return value;
  }

  parseChild(ownerLineIdx, parentIndent) {
    const next = this.nextMeaningful(ownerLineIdx + 1);
    if (next === -1) return { value: null, next: ownerLineIdx + 1 };
    const line = this.lines[next];
    const indent = measureIndent(line, next + 1);
    if (indent <= parentIndent) return { value: null, next: ownerLineIdx + 1 };
    const text = line.slice(indent);
    if (/^-(?:\s|$)/.test(text)) return this.parseSequence(next, indent);
    return this.parseMapping(next, indent);
  }

  parseMapping(startIdx, indent) {
    const result = {};
    let idx = startIdx;
    while (true) {
      const n = this.nextMeaningful(idx);
      if (n === -1) return { value: result, next: this.lines.length };
      const rawLine = this.lines[n];
      const lineIndent = measureIndent(rawLine, n + 1);
      if (lineIndent < indent) return { value: result, next: n };
      if (lineIndent > indent) {
        throw new YamlSubsetError('Unexpected indentation', n + 1, lineIndent + 1);
      }
      const text = rawLine.slice(lineIndent);
      if (/^-(?:\s|$)/.test(text)) {
        throw new YamlSubsetError('Unexpected sequence item inside a mapping', n + 1, lineIndent + 1);
      }
      const colon = text.indexOf(':');
      if (colon === -1) {
        throw new YamlSubsetError('Expected "key: value" mapping entry', n + 1, lineIndent + 1);
      }
      const key = text.slice(0, colon).trim();
      if (!KEY_RE.test(key) || FORBIDDEN_KEYS.has(key)) {
        throw new YamlSubsetError(`Invalid mapping key "${key}"`, n + 1, lineIndent + 1);
      }
      if (Object.prototype.hasOwnProperty.call(result, key)) {
        throw new YamlSubsetError(`Duplicate key "${key}"`, n + 1, lineIndent + 1);
      }
      const rawRest = text.slice(colon + 1);
      const rest = rawRest.trim();
      const valueColumn = lineIndent + colon + 2;

      if (rest === '' || rest.startsWith('#')) {
        const child = this.parseChild(n, indent);
        result[key] = child.value;
        idx = child.next;
        continue;
      }

      if (/^[|>][+-]?\d*$/.test(rest)) {
        const block = this.parseBlockScalar(n, indent, rest);
        result[key] = block.value;
        idx = block.next;
        continue;
      }

      result[key] = parseInlineValue(rawRest, n + 1, valueColumn);
      idx = n + 1;
    }
  }

  parseSequence(startIdx, indent) {
    const items = [];
    let idx = startIdx;
    while (true) {
      const n = this.nextMeaningful(idx);
      if (n === -1) return { value: items, next: this.lines.length };
      const rawLine = this.lines[n];
      const lineIndent = measureIndent(rawLine, n + 1);
      if (lineIndent < indent) return { value: items, next: n };
      if (lineIndent > indent) {
        throw new YamlSubsetError('Unexpected indentation', n + 1, lineIndent + 1);
      }
      const text = rawLine.slice(lineIndent);
      if (!/^-(?:\s|$)/.test(text)) return { value: items, next: n };
      const rest = text.slice(1).trim();
      if (rest === '' || rest.startsWith('#')) {
        const child = this.parseChild(n, indent);
        items.push(child.value);
        idx = child.next;
        continue;
      }
      if (/^[|>][+-]?\d*$/.test(rest)) {
        const block = this.parseBlockScalar(n, indent, rest);
        items.push(block.value);
        idx = block.next;
        continue;
      }
      items.push(parseInlineValue(rest, n + 1, lineIndent + 2));
      idx = n + 1;
    }
  }

  parseBlockScalar(ownerIdx, parentIndent, indicator) {
    const style = indicator[0];
    const chomp = indicator.includes('-') ? 'strip' : indicator.includes('+') ? 'keep' : 'clip';
    const digits = indicator.replace(/^[|>]/, '').replace(/[+-]/g, '');
    const explicitIndent = digits ? Number(digits) : null;

    const raw = [];
    let idx = ownerIdx + 1;
    while (idx < this.lines.length) {
      const line = this.lines[idx];
      if (isBlank(line)) {
        raw.push(line);
        idx += 1;
        continue;
      }
      const ind = measureIndent(line, idx + 1);
      if (ind <= parentIndent) break;
      raw.push(line);
      idx += 1;
    }

    let trailingBlanks = 0;
    while (raw.length > 0 && isBlank(raw[raw.length - 1])) {
      raw.pop();
      trailingBlanks += 1;
    }

    const contentIndent = explicitIndent !== null
      ? parentIndent + explicitIndent
      : raw.length > 0
        ? Math.min(...raw.filter((l) => !isBlank(l)).map((l) => measureIndent(l, 0)))
        : parentIndent + 1;

    const lines = raw.map((line) => {
      if (isBlank(line)) return '';
      const ind = measureIndent(line, 0);
      return line.slice(Math.min(contentIndent, ind));
    });

    let value;
    if (style === '|') {
      value = lines.join('\n');
    } else {
      let out = '';
      for (const line of lines) {
        if (line === '') {
          out += '\n';
        } else if (out === '' || out.endsWith('\n')) {
          out += line;
        } else {
          out += ` ${line}`;
        }
      }
      value = out;
    }

    if (chomp === 'strip') {
      // no trailing newline
    } else if (chomp === 'keep') {
      if (value !== '' || trailingBlanks > 0) value += '\n';
      value += '\n'.repeat(trailingBlanks);
    } else if (value !== '') {
      value += '\n';
    }

    return { value, next: idx };
  }
}

/**
 * Parse a YAML subset document (the front matter payload without delimiters).
 * Throws YamlSubsetError with 1-based lines relative to `raw`.
 */
export function parseYamlSubset(raw) {
  const parser = new Parser(raw.replace(/\r\n?/g, '\n'));
  return parser.parseRoot();
}

/**
 * Split a DESIGN.md document into front matter and body.
 *
 * @param {string} source
 * @returns {(
 *   { status: 'missing' } |
 *   { status: 'unclosed', line: number } |
 *   { status: 'ok', raw: string, data: Record<string, unknown>, body: string, bodyStartLine: number, endLine: number } |
 *   { status: 'error', raw: string, error: { message: string, line: number, column: number }, body: string, bodyStartLine: number, endLine: number }
 * )}
 */
export function extractFrontMatter(source) {
  const lines = source.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (lines.length === 0 || lines[0].trim() !== '---') {
    return { status: 'missing' };
  }
  let close = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === '---') {
      close = i;
      break;
    }
  }
  if (close === -1) {
    return { status: 'unclosed', line: 1 };
  }
  const raw = lines.slice(1, close).join('\n');
  const body = lines.slice(close + 1).join('\n');
  const bodyStartLine = close + 2;
  const endLine = close + 1;
  try {
    const data = parseYamlSubset(raw);
    return { status: 'ok', raw, data, body, bodyStartLine, endLine };
  } catch (error) {
    if (error instanceof YamlSubsetError) {
      return {
        status: 'error',
        raw,
        error: { message: error.message, line: error.line + 1, column: error.column },
        body,
        bodyStartLine,
        endLine,
      };
    }
    throw error;
  }
}
