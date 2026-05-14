/**
 * Advanced features and utilities for Janus
 */

import chalk from 'chalk';
import fs from 'fs/promises';
import path from 'path';

/**
 * Feature: Generate boilerplate code
 * Common project setups
 */
export const BOILERPLATES = {
  'express-api': {
    name: 'Express REST API',
    files: {
      'index.js': `import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});`,
      '.env': `PORT=3000
NODE_ENV=development
DATABASE_URL=localhost:5432`,
      'package.json': `{
  "name": "api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "cors": "^2.8.5",
    "dotenv": "^16.0.0"
  }
}`
    }
  },

  'react-app': {
    name: 'React Application',
    files: {
      'src/App.jsx': `import { useState } from 'react';
import './App.css';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>React App</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`,
      'src/App.css': `.app {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}`,
      'package.json': `{
  "name": "react-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}`
    }
  }
};

/**
 * Feature: Code snippets library
 */
export const SNIPPETS = {
  'error-handler': {
    name: 'Error Handler',
    code: `function handleError(error) {
  console.error('Error:', error.message);
  return {
    success: false,
    error: error.message,
    timestamp: new Date()
  };
}`
  },

  'async-retry': {
    name: 'Async Retry',
    code: `async function retry(fn, maxAttempts = 3, delay = 1000) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxAttempts - 1) throw error;
      await new Promise(r => setTimeout(r, delay));
    }
  }
}`
  },

  'logger': {
    name: 'Logger Utility',
    code: `const logger = {
  info: (msg) => console.log(\`[INFO] \${msg}\`),
  error: (msg) => console.error(\`[ERROR] \${msg}\`),
  warn: (msg) => console.warn(\`[WARN] \${msg}\`),
  debug: (msg) => console.log(\`[DEBUG] \${msg}\`)
};`
  },

  'validator': {
    name: 'Email Validator',
    code: `function isValidEmail(email) {
  const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return regex.test(email);
}`
  },

  'debounce': {
    name: 'Debounce Function',
    code: `function debounce(fn, delay) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}`
  }
};

/**
 * Feature: Project analysis
 */
export async function analyzeProject(rootPath) {
  try {
    const stats = {
      files: 0,
      directories: 0,
      totalLines: 0,
      fileTypes: {},
      dependencies: 0,
      issues: []
    };

    // Count files recursively
    async function countFiles(dir) {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith('.')) continue;
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
          if (!['node_modules', 'dist', '.git', 'build'].includes(entry.name)) {
            stats.directories++;
            await countFiles(fullPath);
          }
        } else {
          stats.files++;
          const ext = path.extname(entry.name);
          stats.fileTypes[ext] = (stats.fileTypes[ext] || 0) + 1;
        }
      }
    }

    await countFiles(rootPath);

    // Check package.json
    try {
      const pkg = JSON.parse(await fs.readFile(path.join(rootPath, 'package.json'), 'utf-8'));
      stats.dependencies = Object.keys(pkg.dependencies || {}).length +
                           Object.keys(pkg.devDependencies || {}).length;
    } catch {}

    // Check for common issues
    if (!Object.keys(stats.fileTypes).includes('.gitignore')) {
      stats.issues.push('Missing .gitignore');
    }
    if (!Object.keys(stats.fileTypes).includes('.env')) {
      stats.issues.push('No environment configuration found');
    }

    return stats;
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * Generate project report
 */
export function generateReport(projectName, stats) {
  const issuesText = stats.issues.length > 0 
    ? `⚠️  Issues Found:\n${stats.issues.map(i => `  • ${i}`).join('\n')}\n`
    : '✅ No issues found!\n';

  return `
╔══════════════════════════════════════════════╗
║   PROJECT ANALYSIS: ${projectName.padEnd(26)}║
╚══════════════════════════════════════════════╝

📊 Statistics:
  • Files: ${stats.files}
  • Directories: ${stats.directories}
  • Total Dependencies: ${stats.dependencies}
  • File Types: ${Object.entries(stats.fileTypes).map(([k, v]) => `${k}(${v})`).join(', ')}

${issuesText}
`;
}

/**
 * List all boilerplates
 */
export function listBoilerplates() {
  return Object.entries(BOILERPLATES)
    .map(([key, bp]) => `  📦 ${bp.name} (${key})`)
    .join('\n');
}

/**
 * List all code snippets
 */
export function listSnippets() {
  return Object.entries(SNIPPETS)
    .map(([key, snippet]) => `  💡 ${snippet.name} (${key})`)
    .join('\n');
}

/**
 * Get boilerplate by key
 */
export function getBoilerplate(key) {
  return BOILERPLATES[key];
}

/**
 * Get snippet by key
 */
export function getSnippet(key) {
  return SNIPPETS[key];
}
