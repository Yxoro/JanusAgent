# Janus - Two-Faced Coding Robot 🪞

An AI-powered coding assistant that reads your project and writes working code. Powered by Ollama locally.

<img width="1360" height="354" alt="Enregistrement 2026-05-14 115419" src="https://github.com/user-attachments/assets/b0ed9de5-e0c4-439d-8589-31fe0c29cb1b" />
<a href="https://github.com/Yxoro/JanusAgent" target="_blank">
  <img
    src="https://img.shields.io/github/stars/Yxoro/JanusAgent?style=flat-square&logo=github&label=GitHub%20Repo&color=181717"
    alt="JanusAgent Repo"
    width="280"
    height="55"
  />
</a>

## Features

✅ **Interactive Chat Mode** - Describe tasks naturally  
✅ **Skills System** - 20+ pre-defined development tasks  
✅ **Code Snippets** - Reusable code patterns  
✅ **Project Templates** - Boilerplate starter projects  
✅ **Project Analysis** - Automatic health checking  
✅ **Model Switching** - Change LLM models on the fly  
✅ **Prompt Memory** - Remembers recent exchanges between prompts  
✅ **File Scanning** - Automatic project context collection  
✅ **Safe Execution** - Validates actions before running  
✅ **Error Handling** - Clear messages when things go wrong  
✅ **JSON Planning** - Structured action output from AI  
✅ **Flexible Action Parsing** - Accepts `content`, `code`, `text`, and similar keys  

## Installation

### Install from GitHub on any PC

```bash
npm install -g git+https://github.com/Yxoro/JanusAgent.git
```

Then run:

```bash
janus
```

### Local development install

```bash
npm install
```

## Requirements

- **Node.js** 18.0 or newer
- **Ollama** running locally on `http://localhost:11434`
- **At least one model pulled:**

```bash
ollama pull llama3.2:3b     # Recommended (small, fast)
# OR
ollama pull mistral         # Alternative
```

## Usage

### Start Janus

```bash
janus
# or, for local development:
npm start
```

### Main Menu

1. **💬 Prompt** - Enter a coding task
2. **⚙️ Config** - Change model or Ollama URL
3. **🚪 Exit** - Quit

### Interactive Mode

Once in prompt mode:

```text
🪞 > Add error handling to config.js
🪞 > config model mistral      # Switch model
🪞 > config url http://example:11434
🪞 > config                    # Show current settings
🪞 > memory                    # Show saved recent memory
🪞 > memory clear              # Clear saved memory
🪞 > skills                    # Browse 20+ skills
🪞 > skill search auth         # Find skills
🪞 > boilerplate               # Show project templates
🪞 > snippet                   # Show code snippets
🪞 > analyze                   # Analyze project health
🪞 > help                      # Show all commands
🪞 > exit                      # Quit
```

## Memory

Janus keeps a small persistent memory of recent user and assistant messages between prompts.

- Memory is stored in `~/.janus-memory.json`
- Only the latest recent exchanges are kept
- Use `memory` to inspect saved entries
- Use `memory clear` to reset the saved memory

## What's New in v2.0

### 🎯 Skills System (20+ Tasks)
Browse and discover categorized development skills:
```bash
skills               # List all skills
skills web          # Web development tasks
skill search auth   # Search for specific skills
```

### 💡 Code Snippets
Reusable code patterns ready to insert:
- Error handlers
- Async retry logic
- Logger utilities
- Email validators
- Debounce functions

### 📦 Project Boilerplates
Pre-configured project templates:
- Express REST API
- React with Vite
- Next.js app
- Jest testing
- TypeScript setup

### 🔍 Project Analysis
Analyze your project automatically:
```bash
analyze             # Check project health & structure
```

See [SKILLS.md](SKILLS.md) for complete feature documentation.

---

## Configuration

Configuration is saved to `~/.janus.json`:

```json
{
  "model": "llama3.2:3b",
  "ollamaUrl": "http://localhost:11434"
}
```

Change via CLI:
- Menu: Use the Config option
- Interactive: `config model <name>` or `config url <url>`

## How It Works

1. **Scan** - Indexes all project files (up to 50, 80 lines each)
2. **Remember** - Reuses recent saved context between prompts
3. **Think** - Sends project context + memory + task to the LLM
4. **Plan** - LLM returns JSON with file writes and commands
5. **Execute** - Writes files and runs commands (with confirmation)

## Documentation

- [QUICK_START.md](QUICK_START.md) - 5-minute setup guide
- [SKILLS.md](SKILLS.md) - **NEW!** Skills & features guide
- [MODELS.md](MODELS.md) - Model recommendations & ranking
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Diagnostic guide
- [CHANGELOG.md](CHANGELOG.md) - Version history & roadmap
- [janus.md](janus.md) - Development guidelines

## Project Structure

```text
janus/
  ├── index.js                 # CLI entry point
  ├── package.json
  ├── janus.md                 # Development guidelines
  ├── README.md                # This file
  └── src/
      ├── agent.js             # Main orchestration
      ├── banner.js            # Startup display
      ├── builder.js           # (Reserved)
      ├── config.js            # Settings management
      ├── executor.js          # File & command execution
      ├── interactive.js       # Interactive prompt loop
      ├── memory.js            # Persistent prompt memory
      ├── ollama.js            # LLM API client
      ├── planner.js           # Plan generation
      ├── scanner.js           # Project file indexing
      └── skills.js            # Skills system
```

## Development

### Code Style

- **ES Modules** (import/export)
- **2-space indentation**
- **Semicolons required**
- **JSDoc for all exports**

### Key Functions

- `loadConfig()` / `saveConfig()` - Persist user settings
- `loadMemory()` / `rememberExchange()` - Persist recent prompt memory
- `scan(root)` - Collect project context
- `ask(url, model, prompt)` - Call Ollama API
- `execute(actions, spinner)` - Run file/command actions
- `runAgent(config)` - Main task execution

## Known Limitations

⚠️ Prompts are truncated to first 50 files, 80 lines each  
⚠️ Commands have 60-second timeout  
⚠️ No real-time streaming responses  
⚠️ Configuration changes require restart (in non-interactive mode)

## Fixed Issues

✅ **Model switching now works** - Config changes apply immediately  
✅ **All text translated to English** - Consistent UI and comments  
✅ **Improved error messages** - Clear troubleshooting guidance  
✅ **Better code quality** - JSDoc, consistent style, better naming  
✅ **Fixed prompt injection** - Enhanced AI instructions and rules  
✅ **Persistent prompt memory added** - Recent exchanges are reused between prompts  
✅ **Weak-model action parsing improved** - Alternate content keys are now accepted  

## Future Ideas

- [ ] Streaming responses
- [ ] Multiple files in one action
- [ ] Web UI
- [ ] Git integration
- [ ] Test generation
- [ ] Docker support

## License

MIT

---

**Made with 🪞 by Janus**
