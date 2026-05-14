import fs from 'fs/promises';
import path from 'path';
import { execSync } from 'child_process';
import chalk from 'chalk';

/**
 * Execute a list of actions (write files or run commands)
 * @param {Array} actions - Array of action objects with type, path/command, and content
 * @param {Object} spinner - Spinner object for status updates
 * @returns {Promise<Array>} Results of each action execution
 */
export async function execute(actions, spinner) {
  const results = [];
  
  for (const action of actions) {
    try {
      if (action.type === 'write_file') {
        // Ensure directory exists before writing file
        const fullPath = path.join(process.cwd(), action.path);
        await fs.mkdir(path.dirname(fullPath), { recursive: true });
        await fs.writeFile(fullPath, action.content, 'utf-8');
        console.log(chalk.green(`  ✅ ${action.path}`));
        results.push({ ok: true });
        
      } else if (action.type === 'run_command') {
        // Execute shell command with timeout
        console.log(chalk.cyan(`  ▶️  ${action.command}`));
        try {
          const output = execSync(action.command, { 
            cwd: process.cwd(), 
            encoding: 'utf-8', 
            timeout: 60000,
            stdio: ['pipe', 'pipe', 'pipe']
          });
          if (output.trim()) console.log(chalk.dim(output.trim()));
          results.push({ ok: true });
        } catch (cmdError) {
          const errorMsg = cmdError.message.split('\n')[0] || 'Command failed';
          console.log(chalk.red(`  ❌ ${errorMsg}`));
          results.push({ ok: false, error: errorMsg });
        }
      }
    } catch (error) {
      const target = action.path || action.command || 'action';
      const msg = error.message || String(error);
      console.log(chalk.red(`  ❌ ${target}: ${msg}`));
      results.push({ ok: false, error: msg });
    }
  }
  
  return results;
}