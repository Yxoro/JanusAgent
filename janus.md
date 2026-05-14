# Janus - AI Coding Assistant

A two-faced coding robot powered by Ollama. Reads your project code. Writes working implementations.

## Quick Start

```bash
janus
```

Choose:
- **Prompt**: Enter a task (e.g., "Add user authentication")
- **Config**: Change model or Ollama URL
- **Exit**: Quit

## Interactive Mode Commands

```
config model <name>      # Switch to a different model
config url <url>         # Change Ollama API URL
config                   # Show current settings
exit                     # Quit interactive mode
```

## Requirements

- Node.js 18+
- Ollama running locally (http://localhost:11434)
- At least one model pulled: `ollama pull llama3.2:3b`

## Development Guidelines

- Use ES modules (import/export), not CommonJS
- Maintain 2-space indentation
- Include semicolons in all statements
- Add JSDoc comments for all exported functions
- Never delete files without explicit permission
- Test new features before deployment
- Keep prompts to the model clear and precise

## Architecture

- `index.js` - CLI entry point and menu system
- `src/config.js` - Configuration management (saves to ~/.janus.json)
- `src/interactive.js` - Interactive prompt loop with command parsing
- `src/agent.js` - Core AI orchestration (scan → think → plan → execute)
- `src/scanner.js` - Project file indexing for AI context
- `src/ollama.js` - Ollama API client with error handling
- `src/executor.js` - File writer and command runner
- `src/banner.js` - Startup UI
- `src/planner.js` - Plan generation (experimental)