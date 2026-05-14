import { ask } from './ollama.js';

/**
 * Build a prompt to generate a step-by-step plan
 * @param {string} task - User's task description
 * @param {string} context - Current project code context
 * @returns {string} Formatted prompt for the model
 */
function buildPlannerPrompt(task, context) {
  return `You are Janus, a precise software engineering assistant.

Your ONLY job is to produce a clean, numbered step-by-step execution plan.

RULES:
- Each step must describe ONE single action clearly
- Examples: "Create file config.js", "Update function X in Y.js", "Run npm install"
- DO NOT write code yet. Just describe the WHAT and WHERE.
- Be concise and precise. No explanations or introductions.

User's task:
${task}

Project context:
${context}

Reply ONLY with the numbered plan, nothing else.`;
}

/**
 * Generate an execution plan for the given task
 * @param {string} task - Description of what needs to be done
 * @param {string} model - LLM model name to use
 * @param {string} ollamaUrl - Ollama API endpoint URL
 * @param {string} context - Project files and structure context
 * @returns {Promise<string>} Generated plan text
 */
export async function generatePlan(task, model, ollamaUrl, context) {
  const prompt = buildPlannerPrompt(task, context);
  return await ask(ollamaUrl, model, prompt);
}