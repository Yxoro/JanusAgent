#!/usr/bin/env node

import inquirer from 'inquirer';
import chalk from 'chalk';
import { showBanner } from './src/banner.js';
import { loadConfig } from './src/config.js';
import { startInteractive } from './src/interactive.js';
import { runAgent } from './src/agent.js';

showBanner();

const cfg = loadConfig();
console.log(chalk.dim(`  🧠 ${cfg.model}  |  🌐 ${cfg.ollamaUrl}\n`));

const { mode } = await inquirer.prompt([
  {
    type: 'list',
    name: 'mode',
    message: 'Select an option:',
    choices: [
      { name: '💬  Prompt  — Interactive chat mode', value: 'prompt' },
      { name: '⚙️  Config  — Change model / Ollama URL', value: 'config' },
      { name: '🚪  Exit', value: 'exit' },
    ],
  },
]);

if (mode === 'exit') {
  console.log(chalk.dim('\n  Goodbye.\n'));
  process.exit(0);
}

if (mode === 'config') {
  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'Configuration:',
      choices: [
        { name: `Change Model (current: ${cfg.model})`, value: 'model' },
        { name: `Change Ollama URL (current: ${cfg.ollamaUrl})`, value: 'url' },
        { name: 'Back', value: 'back' },
      ],
    },
  ]);

  if (action === 'model') {
    const { model } = await inquirer.prompt([
      { type: 'input', name: 'model', message: 'Model name:', default: cfg.model },
    ]);
    cfg.model = model;
    const { saveConfig } = await import('./src/config.js');
    saveConfig(cfg);
    console.log(chalk.green(`\n  ✅ Model changed to: ${model}\n`));
  }

  if (action === 'url') {
    const { url } = await inquirer.prompt([
      { type: 'input', name: 'url', message: 'Ollama URL:', default: cfg.ollamaUrl },
    ]);
    cfg.ollamaUrl = url;
    const { saveConfig } = await import('./src/config.js');
    saveConfig(cfg);
    console.log(chalk.green(`\n  ✅ URL changed to: ${url}\n`));
  }

  // Restart application
  console.log(chalk.dim('  Restart with: janus\n'));
  process.exit(0);
}

if (mode === 'prompt') {
  startInteractive();
}