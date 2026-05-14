import chalk from 'chalk';
import { scan } from './scanner.js';
import { ask } from './ollama.js';
import { execute } from './executor.js';

/**
 * Clean and parse JSON response from AI model
 * Attempts to extract and fix common JSON formatting issues
 * @param {string} raw - Raw response from model
 * @returns {Object|null} Parsed JSON or null if invalid
 */
function parseJsonResponse(raw) {
  // Try direct parse first
  try {
    return JSON.parse(raw);
  } catch {}

  // Remove markdown code blocks
  let cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/, '')
    .replace(/\s*```$/, '')
    .trim();

  // Try again after cleanup
  try {
    return JSON.parse(cleaned);
  } catch {}

  // Try to extract JSON object with "actions" array
  const jsonMatch = cleaned.match(/\{[\s\S]*"actions"[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch {}
  }

  // Try to extract any JSON object
  const anyJsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (anyJsonMatch) {
    try {
      return JSON.parse(anyJsonMatch[0]);
    } catch {}
  }

  return null;
}

export async function runAgent({ task, instructions, model, ollamaUrl, dryRun, spinner }) {
  spinner.text = 'Scanning project files...';
  const ctx = await scan(process.cwd());

  // Extremely strict prompt to force JSON output
  const prompt = `CRITICAL INSTRUCTION: You MUST respond with ONLY a valid JSON object. NO other text, NO explanations.

You are Janus, an AI coding assistant that writes clean, working code.

PROJECT FILES:
${ctx}

STRICT RULES:
1. Respond with ONLY valid JSON (no markdown, no explanations, no extra text)
2. Use EXACT file paths from project files above - never invent paths
3. Write complete, working, production-ready code
4. Only create new files if absolutely necessary
5. Never suggest npm test unless user asks for it

RESPONSE FORMAT - MUST BE EXACTLY THIS:
{
  "actions": [
    {"type": "write_file", "path": "src/file.js", "content": "// code here"},
    {"type": "run_command", "command": "npm install"}
  ]
}

EXAMPLES OF VALID RESPONSES:
{"actions":[{"type":"write_file","path":"src/app.js","content":"console.log('hello')"}]}
{"actions":[{"type":"write_file","path":"index.js","content":"export function main(){}"},{"type":"run_command","command":"npm install"}]}

USER TASK:
${task}

RESPOND NOW WITH ONLY JSON (start with { and end with }):`;

  spinner.text = 'Processing with AI...';
  let raw = await ask(ollamaUrl, model, prompt);

  // Attempt to parse JSON
  let plan = parseJsonResponse(raw);

  if (!plan || !plan.actions || !Array.isArray(plan.actions)) {
    spinner.warn('❌ Model response was not valid JSON');
    console.log(chalk.dim('\nResponse preview (first 400 chars):'));
    console.log(chalk.dim(raw.slice(0, 400)));
    console.log(chalk.yellow('\n📋 Possible solutions:\n'));
    console.log(chalk.yellow('  1. Try a different model:'));
    console.log(chalk.dim('     config model llama3.2:3b'));
    console.log(chalk.yellow('  2. Check if Ollama is running:'));
    console.log(chalk.dim('     ollama serve'));
    console.log(chalk.yellow('  3. Pull a better model:'));
    console.log(chalk.dim('     ollama pull mistral'));
    console.log(chalk.yellow('  4. Ensure at least 8GB RAM available\\n'));
    return;
  }

  // Validate each action
  plan.actions = plan.actions.filter((a, idx) => {
    if (!a.type) {
      console.log(chalk.yellow(`  ⚠️  Action ${idx + 1}: missing type field`));
      return false;
    }
    if (a.type === 'run_command' && a.command?.includes('npm test')) {
      console.log(chalk.yellow(`  ⚠️  Skipping: npm test (not requested)`));
      return false;
    }
    if (a.type === 'write_file' && !a.path) {
      console.log(chalk.yellow(`  ⚠️  Skipping: write_file without path`));
      return false;
    }
    if (a.type === 'write_file' && !a.content) {
      console.log(chalk.yellow(`  ⚠️  Skipping: write_file without content`));
      return false;
    }
    return true;
  });

  if (plan.actions.length === 0) {
    console.log(chalk.yellow('  ⚠️  No valid actions to execute.'));
    return;
  }

  spinner.succeed('✅ Plan validated');
  console.log(chalk.cyan(`\n  📋 ${plan.actions.length} action${plan.actions.length > 1 ? 's' : ''}:\n`));
  plan.actions.forEach((a, i) => {
    const icon = a.type === 'write_file' ? '📝' : '⚙️ ';
    const desc = a.type === 'write_file' ? a.path : a.command;
    console.log(chalk.dim(`     ${i + 1}. ${icon} ${desc}`));
  });

  if (dryRun) {
    console.log(chalk.cyan('\n  🔍 Dry run — no changes made\n'));
    return;
  }

  console.log();
  const results = await execute(plan.actions, spinner);
  const ok = results.filter(r => r.ok).length;
  const fail = results.filter(r => !r.ok).length;

  if (ok > 0) console.log(chalk.green(`\n  ✅ ${ok} action${ok > 1 ? 's' : ''} completed`));
  if (fail > 0) console.log(chalk.red(`  ❌ ${fail} action${fail > 1 ? 's' : ''} failed`));
  console.log();
}