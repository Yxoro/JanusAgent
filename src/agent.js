import chalk from 'chalk';
import { scan } from './scanner.js';
import { ask } from './ollama.js';
import { execute } from './executor.js';
import { formatMemory, loadMemory, rememberExchange } from './memory.js';

function stripCodeFences(raw) {
  return raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/, '')
    .replace(/\s*```$/, '')
    .trim();
}

/**
 * Clean and parse JSON response from AI model.
 * Attempts to extract and fix common JSON formatting issues.
 * @param {string} raw - Raw response from model
 * @returns {Object|null} Parsed JSON or null if invalid
 */
function parseJsonResponse(raw) {
  try {
    return JSON.parse(raw);
  } catch {}

  const cleaned = stripCodeFences(raw);

  try {
    return JSON.parse(cleaned);
  } catch {}

  const actionsJsonMatch = cleaned.match(/\{[\s\S]*"actions"[\s\S]*\}/);
  if (actionsJsonMatch) {
    try {
      return JSON.parse(actionsJsonMatch[0]);
    } catch {}
  }

  const anyJsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (anyJsonMatch) {
    try {
      return JSON.parse(anyJsonMatch[0]);
    } catch {}
  }

  return null;
}

function normalizeWriteAction(action) {
  if (action?.type !== 'write_file') {
    return action;
  }

  const content = [
    action.content,
    action.fileContent,
    action.file_content,
    action.contents,
    action.code,
    action.text,
    action.value,
  ].find((value) => typeof value === 'string');

  return {
    ...action,
    content,
  };
}

function normalizePlan(plan) {
  if (!plan || !Array.isArray(plan.actions)) {
    return plan;
  }

  return {
    ...plan,
    actions: plan.actions.map(normalizeWriteAction),
  };
}

function isLikelyConversation(task) {
  return /^(hi|hello|hey|yo|bonjour|salut|help)\b/i.test(task.trim());
}

function getMemoryContext() {
  return formatMemory(loadMemory());
}

function summarizeActions(actions, results, dryRun) {
  const labels = actions
    .slice(0, 4)
    .map((action) => action.type === 'write_file' ? `write ${action.path}` : `run ${action.command}`)
    .join(', ');
  const extra = actions.length > 4 ? ` and ${actions.length - 4} more` : '';

  if (dryRun) {
    return `Planned ${actions.length} action(s): ${labels}${extra}.`;
  }

  const ok = results.filter((result) => result.ok).length;
  const fail = results.filter((result) => !result.ok).length;
  return `Executed ${actions.length} action(s): ${labels}${extra}. Success: ${ok}. Failed: ${fail}.`;
}

async function replyWithChat({ task, model, ollamaUrl, spinner, reason }) {
  spinner.text = 'Replying...';
  const memoryContext = getMemoryContext();

  const prompt = `You are Janus, a local coding assistant in an interactive CLI.

Reply directly to the user message below.
Keep it brief, friendly, and useful.
Do not use JSON.
If the user did not ask for code changes, do not invent file actions.

RECENT MEMORY:
${memoryContext}

USER MESSAGE:
${task}`;

  const rawReply = await ask(ollamaUrl, model, prompt);
  const reply = stripCodeFences(rawReply);

  if (reason) {
    spinner.warn(reason);
  } else {
    spinner.succeed('Reply ready');
  }

  rememberExchange(task, reply);
  console.log(chalk.cyan(`\n  ${reply}\n`));
}

export async function runAgent({ task, instructions, model, ollamaUrl, dryRun, spinner }) {
  if (isLikelyConversation(task)) {
    await replyWithChat({ task, model, ollamaUrl, spinner });
    return;
  }

  spinner.text = 'Scanning project files...';
  const ctx = await scan(process.cwd());
  const memoryContext = getMemoryContext();

  const prompt = `CRITICAL INSTRUCTION: You MUST respond with ONLY a valid JSON object. NO other text, NO explanations.

You are Janus, an AI coding assistant that writes clean, working code.

RECENT MEMORY:
${memoryContext}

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
  const raw = await ask(ollamaUrl, model, prompt);
  const plan = normalizePlan(parseJsonResponse(raw));

  if (!plan || !plan.actions || !Array.isArray(plan.actions)) {
    await replyWithChat({
      task,
      model,
      ollamaUrl,
      spinner,
      reason: 'Switching to chat mode for a non-action response'
    });
    return;
  }

  plan.actions = plan.actions.filter((action, idx) => {
    if (!action.type) {
      console.log(chalk.yellow(`  Warning: action ${idx + 1} is missing a type`));
      return false;
    }
    if (action.type === 'run_command' && action.command?.includes('npm test')) {
      console.log(chalk.yellow('  Warning: skipping npm test because it was not requested'));
      return false;
    }
    if (action.type === 'write_file' && !action.path) {
      console.log(chalk.yellow('  Warning: skipping write_file without a path'));
      return false;
    }
    if (action.type === 'write_file' && typeof action.content !== 'string') {
      console.log(chalk.yellow('  Warning: skipping write_file without file content'));
      console.log(chalk.dim(`    Raw action keys: ${Object.keys(action).join(', ') || '(none)'}`));
      return false;
    }
    return true;
  });

  if (plan.actions.length === 0) {
    rememberExchange(task, 'No valid actions were generated.');
    console.log(chalk.yellow('  No valid actions to execute.'));
    return;
  }

  spinner.succeed('Plan validated');
  console.log(chalk.cyan(`\n  ${plan.actions.length} action${plan.actions.length > 1 ? 's' : ''}:\n`));
  plan.actions.forEach((action, index) => {
    const label = action.type === 'write_file' ? action.path : action.command;
    console.log(chalk.dim(`     ${index + 1}. ${action.type}: ${label}`));
  });

  if (dryRun) {
    rememberExchange(task, summarizeActions(plan.actions, [], true));
    console.log(chalk.cyan('\n  Dry run: no changes made.\n'));
    return;
  }

  console.log();
  const results = await execute(plan.actions, spinner);
  const ok = results.filter((result) => result.ok).length;
  const fail = results.filter((result) => !result.ok).length;
  rememberExchange(task, summarizeActions(plan.actions, results, false));

  if (ok > 0) console.log(chalk.green(`\n  ${ok} action${ok > 1 ? 's' : ''} completed`));
  if (fail > 0) console.log(chalk.red(`  ${fail} action${fail > 1 ? 's' : ''} failed`));
  console.log();
}
