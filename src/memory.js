import fs from 'fs';
import path from 'path';
import { homedir } from 'os';

const MEMORY_PATH = path.join(homedir(), '.janus-memory.json');
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 320;

function normalizeContent(content) {
  return String(content || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_MESSAGE_LENGTH);
}

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) {
    return [];
  }

  return messages
    .map((message) => ({
      role: message?.role === 'assistant' ? 'assistant' : 'user',
      content: normalizeContent(message?.content),
      timestamp: message?.timestamp || new Date().toISOString(),
    }))
    .filter((message) => message.content)
    .slice(-MAX_MESSAGES);
}

/**
 * Load saved memory entries from disk.
 * @returns {Array<{role: string, content: string, timestamp: string}>}
 */
export function loadMemory() {
  try {
    const parsed = JSON.parse(fs.readFileSync(MEMORY_PATH, 'utf-8'));
    const messages = Array.isArray(parsed) ? parsed : parsed?.messages;
    return normalizeMessages(messages);
  } catch {
    return [];
  }
}

/**
 * Persist memory entries to disk.
 * @param {Array<{role: string, content: string, timestamp: string}>} messages
 */
export function saveMemory(messages) {
  const normalized = normalizeMessages(messages);
  const payload = {
    updatedAt: new Date().toISOString(),
    messages: normalized,
  };

  try {
    fs.writeFileSync(MEMORY_PATH, JSON.stringify(payload, null, 2));
    return true;
  } catch {
    return false;
  }
}

/**
 * Append a user/assistant exchange to persistent memory.
 * @param {string} userMessage
 * @param {string} assistantMessage
 */
export function rememberExchange(userMessage, assistantMessage) {
  const messages = loadMemory();
  const now = new Date().toISOString();

  messages.push(
    { role: 'user', content: normalizeContent(userMessage), timestamp: now },
    { role: 'assistant', content: normalizeContent(assistantMessage), timestamp: now },
  );

  saveMemory(messages);
}

/**
 * Clear saved memory from disk.
 */
export function clearMemory() {
  saveMemory([]);
}

/**
 * Convert memory entries into prompt-friendly text.
 * @param {Array<{role: string, content: string}>} [messages]
 * @returns {string}
 */
export function formatMemory(messages = loadMemory()) {
  if (!messages.length) {
    return 'No prior memory saved.';
  }

  return messages
    .map((message) => `${message.role === 'assistant' ? 'Assistant' : 'User'}: ${message.content}`)
    .join('\n');
}

/**
 * Get memory metadata for the banner and CLI.
 * @returns {{count: number, path: string}}
 */
export function getMemoryStats() {
  const messages = loadMemory();
  return {
    count: messages.length,
    path: MEMORY_PATH,
  };
}
