# Troubleshooting Guide

## Install Janus on another PC

Use this command:

```bash
npm install -g git+https://github.com/Yxoro/JanusAgent.git
```

Then launch it with:

```bash
janus
```

Requirements:
- Node.js 18 or newer
- Ollama installed and running
- At least one model pulled with `ollama pull mistral` or `ollama pull llama3.2:3b`

## Issue: "Model returned invalid JSON"

This happens when the LLM doesn't follow the JSON format instruction. Some models are weaker at this.

### Root Causes

1. **Weak Model** - Some models struggle with JSON output
2. **Out of Memory** - Less RAM = weaker performance
3. **Wrong Model Downloaded** - Version mismatch
4. **Ollama Connection Issue** - API not responding correctly

### Solutions (in order)

#### 1. ✅ Use a Tested, Compatible Model

```bash
# Best for Janus (recommended)
ollama pull llama3.2:3b     # Small, fast, accurate JSON
ollama pull llama3.2:7b     # Medium, better quality
ollama pull mistral         # Solid, good JSON output
```

**Avoid these (weak at JSON):**
- ❌ `llama2` - Poor at structured output
- ❌ `neural-chat` - Tends to ignore instructions
- ❌ `phi` - Very limited
- ❌ `orca` - Inconsistent

#### 2. Use Better Model in Janus

```bash
janus
# Select: Config → Change Model
# Type: mistral
# OR from interactive mode:
config model mistral
```

#### 3. Check System Resources

Janus needs:
- **RAM**: 8GB minimum, 16GB+ recommended
- **VRAM**: GPU optional but recommended for 7B+ models
- **Disk**: At least 5GB free

```bash
# Check free memory (Windows PowerShell)
Get-WmiObject -Class Win32_OperatingSystem | Select-Object TotalVisibleMemorySize, FreePhysicalMemory

# Check Ollama memory usage
taskmon        # Or use Task Manager
```

If low memory, switch to smaller models:
```bash
ollama pull llama3.2:3b      # 2GB
# Avoid: llama3:70b (70GB!)
```

#### 4. Verify Ollama Connection

```bash
# Test connection
curl http://localhost:11434/api/tags

# Start Ollama if not running
ollama serve

# On Mac/Linux:
ollama list    # See installed models
```

#### 5. Reinstall Model

If model is corrupted:

```bash
ollama rm mistral          # Remove
ollama pull mistral        # Fresh download
```

#### 6. Clear Janus Cache

```bash
# Delete cached files
rm ~/.janus.json          # Reset config
```

---

## Issue: "Cannot connect to Ollama"

### Quick Fix

```bash
# Terminal 1: Start Ollama server
ollama serve

# Terminal 2: Run Janus
janus
```

### Full Diagnostic

1. **Is Ollama running?**
   ```bash
   curl http://localhost:11434/api/tags
   # Should return JSON list of models
   ```

2. **Is port 11434 free?**
   ```bash
   netstat -ano | findstr :11434    # Windows
   lsof -i :11434                   # Mac/Linux
   ```

3. **Firewall blocking?**
   - Check Windows Defender Firewall
   - Check antivirus blocking localhost connections

4. **Change URL in Janus**
   ```bash
   janus
   # Config → Change Ollama URL
   # Type: http://localhost:11434
   ```

---

## Issue: "Model not found"

### Solution

The model must be pulled first:

```bash
# List available models
ollama list

# Pull a model
ollama pull llama3.2:3b

# Verify it's installed
ollama list       # Should show: llama3.2:3b
```

### In Janus

```bash
# Try setting the model again
config model llama3.2:3b
```

---

## Issue: Slow Response / Hanging

### Causes

1. **Large model on weak system** - 7B/13B models need decent hardware
2. **Ollama processing** - Normal for large models (can take 1-2 min)
3. **GPU not used** - Check Ollama logs

### Solutions

```bash
# Use smaller, faster model
ollama pull llama3.2:3b     # ~10 seconds per query
# Avoid: llama3:70b (2+ min per query)

# Enable GPU (if available)
# Ollama auto-detects - check logs:
ollama serve               # Look for "CUDA" or "Metal" in output
```

---

## Issue: "No valid actions generated"

The AI understood the task but couldn't generate actionable steps.

### Reasons

1. **Task too vague** - Be specific
2. **Task outside project scope** - E.g., "fix Windows" when in Node.js project
3. **Model confusion** - AI doesn't understand what files/code to modify

### Solutions

**Before:**
```
🪞 > refactor
❌ No valid actions generated
```

**After - be specific:**
```
🪞 > Add error handling to src/config.js with try-catch blocks
✅ Works!

🪞 > Create a test file for the scanner function in src/scanner.js
✅ Works!
```

---

## Issue: "Unknown Model"

Your configuration has a model that isn't installed.

### Fix

```bash
# Check what models are installed
ollama list

# Pull one
ollama pull mistral

# Update Janus
janus → Config → Change Model → mistral
```

---

## Performance Tips

| Model | Speed | Quality | RAM | Best For |
|-------|-------|---------|-----|----------|
| llama3.2:3b | ⚡⚡⚡ | ⭐⭐ | 2GB | Fast tests |
| llama3.2:7b | ⚡⚡ | ⭐⭐⭐ | 4-5GB | Production |
| mistral | ⚡⚡ | ⭐⭐⭐⭐ | 4-5GB | **Recommended** |
| llama3:8b | ⚡ | ⭐⭐⭐⭐ | 6GB | Complex tasks |
| neural-chat | ⚡⚡ | ⭐⭐ | 4GB | Avoid |

---

## Advanced: Debugging Janus

### Enable Verbose Output

Edit `src/agent.js` and add logging:

```javascript
// After line: const raw = await ask(ollamaUrl, model, prompt);
console.log(chalk.blue('\n📤 Model response (first 500 chars):'));
console.log(chalk.dim(raw.substring(0, 500)));
```

### Test Model Directly

```bash
# In Node REPL
node
> import { ask } from './src/ollama.js';
> const resp = await ask('http://localhost:11434', 'mistral', 'Respond only with: {"test":true}');
> console.log(resp);
```

If model can't return JSON, **switch models immediately**.

---

## Still Broken?

1. **Check GitHub Issues** - Post your `~/.janus.json`
2. **Try llama3.2:3b** - Most reliable
3. **Reinstall Ollama** - Full clean install
4. **Check RAM** - Need 8GB+
5. **Update Janus** - Latest version has fixes

---

**Last Resort**: Use a different model from Ollama's library
