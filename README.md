# Janus - Two-Faced Coding Robot 🪞

An AI-powered coding assistant that reads your project and writes working code. Powered by Ollama locally.

```
  ╭──────────────────────────────────────────────╮
        ####    ##     ###  ##  ##  ###   ## ##
        ##      ##      ## ##  ##   ##  ##   ##
        ##    ## ##    # ## #  ##   ##  ####
        ##    ##  ##   ## ##   ##   ##   #####
    ##  ##    ## ###   ##  ##  ##   ##      ###
    ##  ##    ##  ##   ##  ##  ##   ##  ##   ##
     ## #    ###  ##  ###  ##   ## ##    ## ##
  │   🪞  J A N U S                              │
  │   The two-faced coding robot. Reads code. Writes code.  │
  ╰──────────────────────────────────────────────╯
```

## Features

<img width="1551" height="354" alt="Capture d&#39;écran 2026-05-14 114106" src="https://github.com/user-attachments/assets/95d87634-cb22-4a7e-849a-0371dac797e2" />


✅ **Interactive Chat Mode** - Describe tasks naturally  
✅ **Skills System** - 20+ pre-defined development tasks  
✅ **Code Snippets** - Reusable code patterns  
✅ **Project Templates** - Boilerplate starter projects  
✅ **Project Analysis** - Automatic health checking  
✅ **Model Switching** - Change LLM models on the fly  
✅ **File Scanning** - Automatic project context collection  
✅ **Safe Execution** - Validates actions before running  
✅ **Error Handling** - Clear messages when things go wrong  
✅ **JSON Planning** - Structured action output from AI  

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

```
🪞 > Add error handling to config.js
🪞 > config model mistral      # Switch model
🪞 > config url http://example:11434
🪞 > config                    # Show current settings
🪞 > skills                    # Browse 20+ skills
🪞 > skill search auth         # Find skills
🪞 > boilerplate               # Show project templates
🪞 > snippet                   # Show code snippets
🪞 > analyze                   # Analyze project health
🪞 > help                      # Show all commands
🪞 > exit                      # Quit
```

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
2. **Think** - Sends project context + task to LLM
3. **Plan** - LLM returns JSON with file writes and commands
4. **Execute** - Writes files and runs commands (with confirmation)

## Documentation

- [QUICK_START.md](QUICK_START.md) - 5-minute setup guide
- [SKILLS.md](SKILLS.md) - **NEW!** Skills & features guide
- [MODELS.md](MODELS.md) - Model recommendations & ranking
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Diagnostic guide
- [CHANGELOG.md](CHANGELOG.md) - Version history & roadmap
- [janus.md](janus.md) - Development guidelines

## Project Structure

```
janus/
  ├── index.js                 # CLI entry point
  ├── package.json
  ├── janus.md                 # Development guidelines
  ├── README.md               # This file
  └── src/
      ├── agent.js            # Main orchestration
      ├── banner.js           # Startup display
      ├── builder.js          # (Reserved)
      ├── config.js           # Settings management
      ├── executor.js         # File & command execution
      ├── interactive.js      # Interactive prompt loop
      ├── ollama.js           # LLM API client
      ├── planner.js          # Plan generation
      └── scanner.js          # Project file indexing
```

## Development

### Code Style

- **ES Modules** (import/export)
- **2-space indentation**
- **Semicolons required**
- **JSDoc for all exports**

### Key Functions

- `loadConfig()` / `saveConfig()` - Persist user settings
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
