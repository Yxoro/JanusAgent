import fs from 'fs';
import path from 'path';
import { homedir } from 'os';

// Configuration file location
const CONFIG_PATH = path.join(homedir(), '.janus.json');

// Default configuration
const DEFAULT_CONFIG = {
  model: 'llama3.2:3b',
  ollamaUrl: 'http://localhost:11434',
};

/**
 * Load configuration from disk, merging with defaults
 * @returns {Object} Configuration object with model and ollamaUrl
 */
export function loadConfig() {
  try {
    const userConfig = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
    return { ...DEFAULT_CONFIG, ...userConfig };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

/**
 * Save configuration to disk
 * @param {Object} config - Configuration object to save
 */
export function saveConfig(config) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2));
}

/**
 * Get the configuration file path
 * @returns {string} Absolute path to config file
 */
export function getConfigPath() {
  return CONFIG_PATH;
}