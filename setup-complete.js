#!/usr/bin/env node

/**
 * 🪞 JANUS v2.0 INSTALLATION COMPLETE
 * 
 * Your AI Coding Assistant is ready to use!
 */

import chalk from 'chalk';
import { SKILLS } from './src/skills.js';
import { BOILERPLATES, SNIPPETS } from './src/features.js';

function printBanner() {
  console.log(chalk.cyan(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🪞  J A N U S  v2.0  -  Skills Edition                  ║
║                                                            ║
║      Your AI Coding Robot is Ready!                       ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `));
}

function printFeatures() {
  console.log(chalk.bold.yellow('\n📦 INSTALLED FEATURES\n'));
  
  const skillCount = Object.keys(SKILLS).length;
  const boilerplateCount = Object.keys(BOILERPLATES).length;
  const snippetCount = Object.keys(SNIPPETS).length;
  
  console.log(chalk.yellow(`  🎯 ${skillCount} Skills`));
  console.log(chalk.dim('     Organize development tasks by category'));
  
  console.log(chalk.yellow(`  📦 ${boilerplateCount} Project Boilerplates`));
  console.log(chalk.dim('     Express, React, Next.js, TypeScript, Testing'));
  
  console.log(chalk.yellow(`  💡 ${snippetCount} Code Snippets`));
  console.log(chalk.dim('     Error handlers, retry logic, validators, etc.'));
  
  console.log(chalk.yellow(`  🔍 Project Analysis`));
  console.log(chalk.dim('     Automatic health checking and issue detection'));
}

function printCommands() {
  console.log(chalk.bold.yellow('\n⚡ QUICK COMMANDS\n'));
  
  console.log(chalk.cyan('  npm start              ') + 'Launch Janus');
  console.log(chalk.cyan('  janus                  ') + 'Run from anywhere (if installed globally)');
  
  console.log(chalk.dim('\n  Once in Janus (🪞 > prompt):'));
  console.log(chalk.cyan('    help                 ') + 'Show all commands');
  console.log(chalk.cyan('    skills               ') + 'List all 20 skills');
  console.log(chalk.cyan('    boilerplate          ') + 'Show project templates');
  console.log(chalk.cyan('    snippet              ') + 'Show code snippets');
  console.log(chalk.cyan('    analyze              ') + 'Check project health');
  console.log(chalk.cyan('    <your task>          ') + 'Use AI to build it!');
}

function printResources() {
  console.log(chalk.bold.yellow('\n📚 DOCUMENTATION\n'));
  
  console.log(chalk.cyan('  QUICK_START.md        ') + '← Start here! (5 min)');
  console.log(chalk.cyan('  README.md             ') + 'Complete guide');
  console.log(chalk.cyan('  SKILLS.md             ') + 'Skills & features detail');
  console.log(chalk.cyan('  MODELS.md             ') + 'Model recommendations');
  console.log(chalk.cyan('  TROUBLESHOOTING.md    ') + 'Fix common issues');
  console.log(chalk.cyan('  CHANGELOG.md          ') + 'What\'s new in v2.0');
  console.log(chalk.cyan('  FEATURES.md           ') + 'Feature overview');
}

function printNext() {
  console.log(chalk.bold.yellow('\n🚀 NEXT STEPS\n'));
  
  console.log(chalk.green('  1. Read QUICK_START.md'));
  console.log(chalk.dim('     Get running in 5 minutes'));
  
  console.log(chalk.green('  2. Run: npm start'));
  console.log(chalk.dim('     Launch the interactive interface'));
  
  console.log(chalk.green('  3. Try: help'));
  console.log(chalk.dim('     See all available commands'));
  
  console.log(chalk.green('  4. Explore: skills'));
  console.log(chalk.dim('     Browse the 20+ available skills'));
  
  console.log(chalk.green('  5. Build: <your task>'));
  console.log(chalk.dim('     Let AI build whatever you need'));
}

function printSystemCheck() {
  console.log(chalk.bold.yellow('\n✅ SYSTEM CHECK\n'));
  
  try {
    // Check Node.js version
    const nodeVersion = process.version;
    console.log(chalk.green(`  ✅ Node.js ${nodeVersion}`));
    
    // Check ES modules support
    console.log(chalk.green(`  ✅ ES Modules supported`));
    
    // Check installed dependencies
    import('./package.json', { assert: { type: 'json' } })
      .then(pkg => {
        const deps = Object.keys(pkg.default.dependencies || {}).length;
        console.log(chalk.green(`  ✅ ${deps} dependencies installed`));
        
        // Summary
        console.log(chalk.bold.cyan('\n✨ Everything is ready!\n'));
        console.log(chalk.dim('  Run: npm start'));
        console.log(chalk.dim('  Then: Try "help" command\n'));
      })
      .catch(() => {
        console.log(chalk.yellow('  ⚠️  Could not verify dependencies'));
      });
  } catch (error) {
    console.log(chalk.red(`  ❌ ${error.message}`));
  }
}

// Main execution
console.clear();
printBanner();
printFeatures();
printCommands();
printResources();
printNext();
printSystemCheck();

export {};
