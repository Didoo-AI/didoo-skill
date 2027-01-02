#!/usr/bin/env node
// transcript-from-mcp — turn a successful didoo_transcribe result into local transcript evidence.
//
//   node <skill-dir>/references/creation/transcript-from-mcp.mjs <result.json> --out FILE
//                              [--source TEXT] [--force]
//
// Why it exists. The MCP result carries provider fields (segments, words, usage); the local
// didoo.transcript@1 shape carries passages with text and times, plus one top-level words array.
// Translating that by hand drops timings or writes words in both places, where measure-reference
// counts them twice. Hosts expose either the CallToolResult (structuredContent or content text)
// or the service envelope/data directly, so the converter accepts all of those shapes.
//
// It checks: the result is a successful service response, its data, or the MCP CallToolResult
// carrying it; the language and duration are present; each segment and word has finite non-negative
// times; and text without timed segments is refused. It does not judge recognition quality,
// language accuracy, speech content or billing.
//
// Exit: 0 written; 2 usage, input, validation or IO failure.
//
// Reads: the saved MCP result file. Writes only --out. No network.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const USAGE = 'usage: node <skill-dir>/references/creation/transcript-from-mcp.mjs <result.json> --out FILE [--source TEXT] [--force]';

function usage(message) {
  if (message) console.error(message);
  console.error(USAGE);
  process.exit(2);
}

function fail(message) {
  console.error(message);
  process.exit(2);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function readJson(file) {
  let text;
  try {
    text = readFileSync(resolve(file), 'utf8');
  } catch (error) {
    fail(`cannot read ${file}: ${error.message}`);
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    fail(`${file}: invalid json: ${error.message}`);
  }
}

function requireTime(value, where, label) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    fail(`${where}: ${label} must be a finite non-negative number`);
  }
}

function requireSpan(item, where) {
  if (!isObject(item)) fail(`${where}: expected an object`);
  requireTime(item.start, where, 'start');
  requireTime(item.end, where, 'end');
  if (item.end < item.start) fail(`${where}: end is before start`);
}

function mcpData(parsed) {
  if (!isObject(parsed)) fail('the MCP result must be a JSON object');
  if (parsed.isError === true) {
    const text = Array.isArray(parsed.content)
      ? parsed.content.find((part) => part?.type === 'text' && typeof part.text === 'string')?.text
      : undefined;
    fail(`the MCP tool reported an error${text ? `: ${text}` : ''}`);
  }
  if (isObject(parsed.structuredContent)) {
    parsed = parsed.structuredContent;
  } else if (Array.isArray(parsed.content)) {
    const content = parsed.content.find((part) => part?.type === 'text' && typeof part.text === 'string');
    if (!content) fail('the MCP result has no text content');
    try {
      parsed = JSON.parse(content.text);
    } catch {
      fail('the MCP result content text is not JSON');
    }
    if (!isObject(parsed)) fail('the MCP result content text is not a JSON object');
  }
  const envelope = 'code' in parsed || 'message' in parsed || 'data' in parsed;
  if (!envelope) return parsed;
  if (parsed.code !== 'ok') {
    const detail = typeof parsed.message === 'string' && parsed.message !== '' ? `: ${parsed.message}` : '';
    fail(`the MCP result is not successful (${parsed.code ?? 'missing code'}${detail})`);
  }
  if (!isObject(parsed.data)) fail('the successful MCP result has no data object');
  return parsed.data;
}

function transcript(parsed, sourceOption) {
  const data = mcpData(parsed);
  if (typeof data.language !== 'string') fail('transcription result has no language string');
  if (typeof data.text !== 'string') fail('transcription result has no text');
  if (!Array.isArray(data.segments)) fail('transcription result has no segments array');
  if (!Array.isArray(data.words)) fail('transcription result has no words array');

  const audio = Number(data.usage?.audioSeconds);
  const duration = Number(data.duration);
  const seconds = Number.isFinite(audio) && audio > 0 ? audio : duration;
  if (!Number.isFinite(seconds) || seconds < 0) {
    fail('transcription result has no usable audio duration');
  }

  const passages = data.segments.map((segment, index) => {
    const where = `segments[${index}]`;
    requireSpan(segment, where);
    if (typeof segment.text !== 'string') fail(`${where}: text must be a string`);
    return {
      text: segment.text,
      start_seconds: segment.start,
      end_seconds: segment.end,
    };
  });

  const words = data.words.map((word, index) => {
    const where = `words[${index}]`;
    requireSpan(word, where);
    if (typeof word.word !== 'string') fail(`${where}: word must be a string`);
    return {
      text: word.word,
      start_seconds: word.start,
      end_seconds: word.end,
    };
  });

  if (data.text.trim() !== '' && passages.length === 0) {
    fail('transcription result has text but no timed segments');
  }
  if (words.length > 0 && passages.length === 0) {
    fail('transcription result has words but no timed segments');
  }

  const source = sourceOption
    ?? (typeof data.assetId === 'string' && data.assetId !== '' ? `asset:${data.assetId}` : 'didoo-transcribe');
  return {
    format: 'didoo.transcript@1',
    source,
    language: data.language,
    audio_seconds: seconds,
    passages,
    words,
  };
}

function parse(argv) {
  let input;
  let out;
  let source;
  let force = false;
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--help' || arg === '-h') {
      console.log(USAGE);
      process.exit(0);
    }
    if (arg === '--force') {
      force = true;
      continue;
    }
    if (arg === '--out' || arg === '--source') {
      const value = argv[index + 1];
      if (value === undefined || value.startsWith('--')) usage(`${arg} needs a value`);
      index += 1;
      if (arg === '--out') out = value;
      else source = value;
      continue;
    }
    if (arg.startsWith('--')) usage(`unknown option ${arg}`);
    if (input !== undefined) usage('name exactly one MCP result file');
    input = arg;
  }
  if (input === undefined) usage('an MCP result file is required');
  if (out === undefined) usage('--out is required');
  return { input, out, source, force };
}

const options = parse(process.argv.slice(2));
const target = resolve(options.out);
if (existsSync(target) && !options.force) {
  fail(`${options.out}: output exists (use --force to replace it)`);
}
const result = transcript(readJson(options.input), options.source);
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${JSON.stringify(result, null, 2)}\n`);
} catch (error) {
  fail(`cannot write ${options.out}: ${error.message}`);
}
console.log(JSON.stringify({
  ok: true,
  out: options.out,
  passages: result.passages.length,
  words: result.words.length,
  audio_seconds: result.audio_seconds,
}));
