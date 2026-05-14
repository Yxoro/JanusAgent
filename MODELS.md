# Model Recommendations for Janus

## TL;DR - Just Use This

```bash
ollama pull mistral
janus
# Config → Change Model → mistral
```

**Mistral** is the best balance of:
- ✅ Fast responses (10-20 seconds)
- ✅ Reliable JSON output
- ✅ Good code quality
- ✅ 4-5GB RAM requirement
- ✅ Works with 8GB system RAM

---

## Model Ranking

### 🏆 Tier 1: Highly Recommended

#### **Mistral** (BEST)
```bash
ollama pull mistral
```
- **Pros**: Reliable JSON, fast, good code generation, well-maintained
- **Cons**: Slightly less creative than llama3
- **Speed**: ~15 seconds per task
- **Memory**: 4-5 GB
- **Rating**: ⭐⭐⭐⭐⭐ for Janus

#### **Llama 3.2:7B**
```bash
ollama pull llama3.2:7b
```
- **Pros**: Excellent JSON output, Meta-trained, fast
- **Cons**: Heavier than 3b variant
- **Speed**: ~20 seconds per task
- **Memory**: 5-6 GB
- **Rating**: ⭐⭐⭐⭐⭐ for Janus

---

### ⭐ Tier 2: Good (Need Strong Hardware)

#### **Llama 3:8B**
```bash
ollama pull llama3:8b
```
- **Pros**: Very capable, excellent code quality
- **Cons**: Slower, needs 6GB+ RAM
- **Speed**: ~30-40 seconds per task
- **Memory**: 6+ GB
- **Rating**: ⭐⭐⭐⭐ for complex tasks

#### **Llama 3:13B**
```bash
ollama pull llama3:13b
```
- **Pros**: State-of-art, best quality
- **Cons**: Slow, needs 8-10GB RAM
- **Speed**: 60+ seconds per task
- **Memory**: 8-10 GB
- **Rating**: ⭐⭐⭐⭐ for very complex tasks

---

### ❌ Tier 3: NOT Recommended

#### ❌ **Llama 2** (Avoid!)
```bash
# DON'T USE
ollama pull llama2
```
- **Problem**: Ignores JSON format instructions
- **Problem**: Returns text descriptions instead of structured JSON
- **Problem**: Outdated, replaced by Llama 3
- **Rating**: ❌❌❌ Causes "Model returned invalid JSON"

#### ❌ **Neural-Chat** (Avoid!)
- **Problem**: Inconsistent, ignores instructions
- **Problem**: Returns conversational text instead of code
- **Rating**: ❌❌ Not suitable for code generation

#### ❌ **Phi** (Avoid!)
- **Problem**: Too limited, poor instruction following
- **Rating**: ❌ Too weak for Janus

#### ❌ **Orca** (Avoid!)
- **Problem**: Outdated, unreliable
- **Rating**: ❌ No longer maintained

---

## Quick Decision Tree

```
Do you have:
├─ 2GB RAM? → llama3.2:3b (fast but lower quality)
├─ 4GB RAM? → mistral ✅ (BEST)
├─ 6GB RAM? → llama3:8b (excellent)
├─ 8GB+ RAM? → llama3:13b (state-of-art)
└─ Unsure? → mistral ✅ (always safe bet)
```

---

## How to Test a Model

```bash
# 1. Pull the model
ollama pull mistral

# 2. Update Janus
janus
# Config → Change Model → mistral

# 3. Test with a simple task
🪞 > Create a file called test.js with console.log('hello')

# 4. If it works with JSON, model is good!
# 5. If "Model returned invalid JSON", try next model
```

---

## System Requirements

### Minimum (Slow but Works)
- **RAM**: 4GB
- **Model**: llama3.2:3b
- **Speed**: ~10 seconds/task
- **Task Type**: Simple code generation

### Recommended (Good Balance)
- **RAM**: 8GB
- **Model**: mistral or llama3.2:7b
- **Speed**: ~15 seconds/task
- **Task Type**: Most tasks

### Optimal (Fast & Excellent)
- **RAM**: 12GB+
- **GPU**: NVIDIA RTX 3060+ / Apple M2+
- **Model**: llama3:13b
- **Speed**: ~5-10 seconds/task with GPU
- **Task Type**: Complex, multi-file tasks

---

## Model Installation Help

### View Available Models
```bash
ollama list
```

### Pull a Model
```bash
ollama pull mistral          # Simple
ollama pull llama3.2:7b      # More specific
```

### Check Disk Space Needed
```bash
# Approximate sizes:
llama3.2:3b    = 2 GB
mistral        = 4 GB
llama3.2:7b    = 4-5 GB
llama3:8b      = 6 GB
llama3:13b     = 8 GB
llama3:70b     = 40 GB (huge!)
```

### Delete Unused Model
```bash
ollama rm llama2            # Free up space
ollama rm mistral
```

---

## Performance Comparison

| Model | Speed | JSON | Quality | RAM | Verdict |
|-------|-------|------|---------|-----|---------|
| **llama3.2:3b** | ⚡⚡⚡ | ✅ Good | ⭐⭐ | 2GB | Fast learner |
| **mistral** | ⚡⚡ | ✅✅ Excellent | ⭐⭐⭐⭐⭐ | 4-5GB | **BEST CHOICE** |
| **llama3.2:7b** | ⚡⚡ | ✅✅ Excellent | ⭐⭐⭐⭐⭐ | 5-6GB | **BEST CHOICE** |
| **llama3:8b** | ⚡ | ✅ Good | ⭐⭐⭐⭐ | 6GB | Solid |
| **llama3:13b** | 🐢 | ✅ Good | ⭐⭐⭐⭐⭐ | 8GB | For complex tasks |
| llama2 | ⚡ | ❌ Bad | ⭐⭐ | 4GB | ❌ AVOID |
| neural-chat | ⚡⚡ | ❌ Bad | ⭐⭐ | 4GB | ❌ AVOID |

---

## Pro Tips

### 1. Start Small, Scale Up
```
1. Try llama3.2:3b first
2. If quality is poor, switch to mistral
3. If still not good enough, try llama3:8b
```

### 2. Monitor Performance
```bash
# Watch Ollama resource usage while running
# Windows: Task Manager → Ollama process
# Mac: Activity Monitor
# Linux: htop
```

### 3. GPU Acceleration
If you have an NVIDIA GPU:
```bash
# Ollama auto-detects CUDA
# Check Ollama logs for "CUDA" mention
ollama serve    # Look for "running on GPU"
```

### 4. Keep Models Updated
```bash
ollama pull mistral --latest    # Get newest version
```

---

## When to Switch Models

**Switch TO mistral IF:**
- Model returns invalid JSON frequently
- Response quality is poor
- You just want it to work

**Switch TO llama3:13b IF:**
- mistral struggles with complex tasks
- You need highest quality code
- You have 8GB+ RAM

**Switch FROM llama2:**
- **Immediately** - it's outdated and problematic
- Use mistral as direct replacement

---

## Still Having Issues?

1. **Is Ollama running?** `ollama serve` in another terminal
2. **Try mistral** - most reliable
3. **Check RAM** - should have at least 8GB free
4. **Reinstall model** - `ollama rm mistral && ollama pull mistral`
5. **Read TROUBLESHOOTING.md** - Complete diagnostic guide

---

**Recommended Starting Point:**
```bash
ollama pull mistral
janus
# Then just use it!
```
