import readline from 'readline';
import chalk from 'chalk';
import { spawn } from 'child_process';
import { runAgent } from './agent.js';
import { loadConfig, saveConfig } from './config.js';
import { clearMemory, getMemoryStats, loadMemory as loadSavedMemory } from './memory.js';
import { listSkills, getSkillsByCategory, searchSkills, getCategories, formatSkills } from './skills.js';
import { listBoilerplates, listSnippets, getBoilerplate, getSnippet, analyzeProject, generateReport } from './features.js';

function spinner() {
  return {
    start() {},
    succeed(m) { console.log(chalk.green(`  ${m}`)); },
    fail(m) { console.log(chalk.red(`  ${m}`)); },
    warn(m) { console.log(chalk.yellow(`  ${m}`)); },
    text: '',
  };
}

export function startInteractive() {
  let cfg = loadConfig();
  console.log(chalk.dim('  Enter a task, type "config" to change settings, or "exit" to quit.\n'));

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: chalk.cyan('  🪞 > '),
  });

  rl.prompt();

  rl.on('line', async (line) => {
    const t = line.trim();
    if (!t) { rl.prompt(); return; }
    if (t === 'exit' || t === 'quit') { console.log(chalk.dim('\n  Goodbye.\n')); process.exit(0); }
    
    // Help command
    if (t === 'help') {
      console.log(chalk.cyan('\n📚 Available Commands:\n'));
      console.log(chalk.yellow('  config               ') + 'Show current settings');
      console.log(chalk.yellow('  config model <name>  ') + 'Change AI model');
      console.log(chalk.yellow('  config url <url>     ') + 'Change Ollama URL');
      console.log(chalk.yellow('  skills               ') + 'List all available skills');
      console.log(chalk.yellow('  skills <category>    ') + 'List skills by category');
      console.log(chalk.yellow('  skill search <query> ') + 'Search for skills');
      console.log(chalk.yellow('  boilerplate          ') + 'List project boilerplates');
      console.log(chalk.yellow('  snippet              ') + 'List code snippets');
      console.log(chalk.yellow('  memory               ') + 'Show saved conversation memory');
      console.log(chalk.yellow('  memory clear         ') + 'Clear saved conversation memory');
      console.log(chalk.yellow('  download <git-url>   ') + 'Clone a Janus repository from Git');
      console.log(chalk.yellow('  analyze              ') + 'Analyze current project');
      console.log(chalk.yellow('  help                 ') + 'Show this help message');
      console.log(chalk.yellow('  exit                 ') + 'Quit Janus\n');
      rl.prompt();
      return;
    }
    
    // Skills command
    if (t === 'skills') {
      console.log(chalk.cyan('\n📚 All Skills:\n'));
      const allSkills = Object.entries(listSkills()).map(([key, skill]) => ({ key, ...skill }));
      console.log(formatSkills(allSkills));
      console.log(chalk.dim('\nUsage: skills <category> or skill search <query>\n'));
      rl.prompt();
      return;
    }
    
    if (t.startsWith('skills ')) {
      const category = t.replace('skills ', '').trim();
      const skills = getSkillsByCategory(category);
      if (skills.length === 0) {
        console.log(chalk.yellow(`\n  No skills found in category: ${category}\n`));
      } else {
        console.log(chalk.cyan(`\n📚 Skills in "${category}":\n`));
        console.log(formatSkills(skills));
        console.log();
      }
      rl.prompt();
      return;
    }
    
    if (t.startsWith('skill search ')) {
      const query = t.replace('skill search ', '').trim();
      const results = searchSkills(query);
      if (results.length === 0) {
        console.log(chalk.yellow(`\n  No skills found matching: "${query}"\n`));
      } else {
        console.log(chalk.cyan(`\n📚 Search Results for "${query}":\n`));
        console.log(formatSkills(results));
        console.log();
      }
      rl.prompt();
      return;
    }

    if (t === 'memory') {
      const messages = loadSavedMemory();
      const stats = getMemoryStats();
      console.log(chalk.cyan('\nRecent Memory:\n'));
      if (messages.length === 0) {
        console.log(chalk.dim('  No memory saved yet.'));
      } else {
        messages.forEach((message, index) => {
          const prefix = message.role === 'assistant' ? 'assistant' : 'user';
          console.log(chalk.dim(`  ${index + 1}. ${prefix}: `) + message.content);
        });
      }
      console.log(chalk.dim(`\n  File: ${stats.path}\n`));
      rl.prompt();
      return;
    }

    if (t === 'memory clear') {
      clearMemory();
      console.log(chalk.green('\n  Memory cleared.\n'));
      rl.prompt();
      return;
    }
    
    // Boilerplate command
    if (t === 'boilerplate') {
      console.log(chalk.cyan('\n📦 Available Boilerplates:\n'));
      console.log(listBoilerplates());
      console.log(chalk.dim('\nUsage: Create a <boilerplate-name> project\n'));
      rl.prompt();
      return;
    }
    
    // Snippet command
    if (t === 'snippet') {
      console.log(chalk.cyan('\n💡 Available Code Snippets:\n'));
      console.log(listSnippets());
      console.log(chalk.dim('\nUsage: Add <snippet-name> to <filename>\n'));
      rl.prompt();
      return;
    }
    
    // Download command: clone a git repo (git must be installed)
    if (t === 'download') {
      console.log(chalk.dim('\n  Usage: download <git-repo-url>\n'));
      rl.prompt();
      return;
    }
    if (t.startsWith('download ')) {
      const url = t.replace('download ', '').trim();
      const destMatch = url.split('/').pop() || 'janus-repo';
      const dest = destMatch.replace(/\.git$/, '');
      console.log(chalk.yellow(`\n  🔽 Downloading ${url} → ${dest}\n`));
      try {
        const git = spawn('git', ['clone', url, dest], { stdio: 'inherit' });
        git.on('close', (code) => {
          if (code === 0) {
            console.log(chalk.green('\n  ✅ Clone complete. Run: cd ' + dest + ' && npm install'));
          } else {
            console.log(chalk.red(`\n  ❌ git exited with code ${code}`));
          }
          rl.prompt();
        });
        git.on('error', (err) => {
          console.log(chalk.red(`\n  ❌ Failed to start git: ${err.message}`));
          rl.prompt();
        });
      } catch (e) {
        console.log(chalk.red(`  ${e.message}`));
        rl.prompt();
      }
      return;
    }
    
    // Analyze project command
    if (t === 'analyze') {
      console.log(chalk.yellow('\n  🔍 Analyzing project...\n'));
      try {
        const stats = await analyzeProject(process.cwd());
        if (stats.error) {
          console.log(chalk.red(`  Error: ${stats.error}`));
        } else {
          const report = generateReport('Current Project', stats);
          console.log(report);
        }
      } catch (e) {
        console.log(chalk.red(`  ${e.message}`));
      }
      rl.prompt();
      return;
    }
    
    // Config command
    if (t === 'config') {
      console.log(chalk.dim(`\n  Current Model: ${cfg.model} | URL: ${cfg.ollamaUrl}`));
      console.log(chalk.dim('  Usage: config model <name> | config url <url>\n'));
      rl.prompt();
      return;
    }
    if (t.startsWith('config model ')) {
      cfg.model = t.replace('config model ', '').trim();
      saveConfig(cfg);
      console.log(chalk.green(`  ✅ Model updated to: ${cfg.model}`));
      rl.prompt();
      return;
    }
    if (t.startsWith('config url ')) {
      cfg.ollamaUrl = t.replace('config url ', '').trim();
      saveConfig(cfg);
      console.log(chalk.green(`  ✅ URL updated to: ${cfg.ollamaUrl}`));
      rl.prompt();
      return;
    }

    // Default: run as task through AI agent
    console.log();
    const sp = spinner();
    sp.text = 'Working...';
    try {
      await runAgent({ task: t, instructions: '', model: cfg.model, ollamaUrl: cfg.ollamaUrl, dryRun: false, spinner: sp });
    } catch (e) {
      console.log(chalk.red(`  ${e.message}`));
    }
    console.log();
    rl.prompt();
  });
}
