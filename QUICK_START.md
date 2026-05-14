# 🪞 Janus - Quick Start (5 minutes)

## Step 1: Install Ollama

Download from https://ollama.ai

- **Windows/Mac/Linux**: Download and install
- **Start**: `ollama serve` (runs in background on port 11434)

## Step 2: Pull a Model

```bash
ollama pull mistral
# Takes ~2-5 minutes depending on internet speed
# File size: ~4GB
```

✅ **Done!** You now have a working AI model.

## Step 3: Install Janus

```bash
cd c:\Users\ursul\Desktop\yann\cyan\janus\janus
npm install
```

## Step 4: Run Janus

```bash
npm start
# or
node index.js
```

You should see:

```
  ╭──────────────────────────────────────────────╮
        ####    ##     ###  ##  ##  ###   ## ##
        [...]
  │   🪞  J A N U S                              │
  ╰──────────────────────────────────────────────╯

  🧠 mistral  |  🌐 http://localhost:11434

Select an option:
  1) 💬  Prompt  — Interactive chat mode
  2) ⚙️  Config  — Change model / Ollama URL
  3) 🚪  Exit
```

## Step 5: Choose a Mode

### Option A: Quick Chat (Recommended for First Time)

```
Select: 1 (Prompt)

🪞 > Add error handling to index.js

✅ Plan generated
  📋 2 actions:
     1. 📝 index.js
     2. 📝 test-error.js

✅ 2 completed
```

Done! Files are now modified.

### Option B: Change Model

```
Select: 2 (Config)

Configuration:
  1) Change Model (current: mistral)
  2) Change Ollama URL (current: http://localhost:11434)
  3) Back

Select: 1
Model name: llama3.2:7b

✅ Model changed to: llama3.2:7b

Restart with: janus
```

## Examples You Can Try

Once in prompt mode (`🪞 >`):

```bash
# Simple - Create a file
🪞 > Create a logger.js file that exports a function to log messages with timestamps

# Medium - Add feature
🪞 > Add a function to config.js that validates Ollama URL

# Complex - Refactor
🪞 > Refactor scanner.js to filter files by extension in a separate helper function

# Infrastructure
🪞 > Add a .gitignore file for Node.js projects
```

Press Enter after each task to run it.

## Exit Anytime

```bash
🪞 > exit
# or
🪞 > quit

Goodbye.
```

---

## Troubleshooting (First Time)

### Issue: "Cannot connect to Ollama"

**Solution**: Start Ollama in another terminal:
```bash
ollama serve
```

Then run Janus in another terminal:
```bash
janus
```

### Issue: "Model not found"

**Solution**: Pull the model:
```bash
ollama pull mistral
```

Then restart Janus.

### Issue: "Model returned invalid JSON"

**Solution**: Your model is too weak. Use a better one:

```bash
janus
# Config → Change Model
# Type: mistral

# OR from terminal
ollama pull llama3.2:7b
janus
# Config → Change Model → llama3.2:7b
```

See [MODELS.md](MODELS.md) for full model recommendations.

---

## What Just Happened?

Janus works in 4 steps:

1. **Scan** - Reads your project files
2. **Think** - Sends task + context to AI model
3. **Plan** - AI returns structured JSON with actions
4. **Execute** - Writes files and runs commands

```
Your Task
   ↓
🪞 Janus
   ↓
📁 Scan project → 🧠 Ask Mistral → 📋 Parse JSON → ⚙️ Execute
   ↓
Files updated ✅
```

---

## Next Steps

- **Read [README.md](README.md)** - Full documentation
- **Read [MODELS.md](MODELS.md)** - Model recommendations
- **Read [TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Detailed fixes
- **Read [janus.md](janus.md)** - Development guidelines

---

## Common Tasks

### Make Janus always available

```bash
# Add to PATH or create shortcut
npm install -g janus

# Then anywhere:
janus
```

### Use with your project

```bash
# Navigate to your project
cd my-project

# Run Janus
janus

# Give tasks:
🪞 > Add error handling to src/server.js
🪞 > Create a test file for utils.js
```

### Create custom Janus workflows

Create a file `.janus-prompts.txt`:
```
Add TypeScript to the project
Add ESLint configuration
Add GitHub Actions CI/CD
```

Then:
```bash
janus
# Paste each line one by one
```

---

## Performance Tips

### Make it faster

1. Use smaller model (faster):
   ```bash
   ollama pull llama3.2:3b    # 2GB, ~8 sec/task
   ```

2. Enable GPU (if available):
   - NVIDIA: Install CUDA drivers
   - Mac M1/M2: Automatic
   - Ollama will auto-detect in logs: `ollama serve`

3. Close other programs:
   - Free up RAM for model
   - Close browser tabs, Discord, etc.

### Make it better quality

Use larger model (slower):
```bash
ollama pull llama3.2:7b     # 4-5GB, ~15 sec/task
# or
ollama pull llama3:13b      # 8GB, ~30 sec/task
```

---

## You're Ready! 🚀

```bash
npm start
# and describe what you want built
```

If stuck, see [TROUBLESHOOTING.md](TROUBLESHOOTING.md) or check system has:
- ✅ 8GB RAM free
- ✅ 5GB disk space
- ✅ Ollama running
- ✅ A model pulled

Happy coding with Janus! 🪞
