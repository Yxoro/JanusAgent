# Changelog - Janus Updates

## Unreleased

### Added

- Persistent prompt memory stored in `~/.janus-memory.json`
- `memory` command to inspect saved exchanges
- `memory clear` command to reset saved exchanges
- Banner status showing whether memory is available

### Changed

- Agent prompts now include recent saved context between prompts
- `write_file` actions accept alternate content keys such as `code`, `text`, and `file_content`

## Version 2.0.0 - Skills & Features Release 🚀

### Major Features

#### 🎯 Skills System
- Added 20+ categorized skills for different development tasks
- Skills cover: Web, Backend, Testing, DevOps, Database, Build, Advanced
- Skills are searchable and browsable by category
- Each skill includes examples and best practices

#### 💾 Code Snippets Library
- 5+ pre-written code patterns
- Error handling, async retry, logger, validator, debounce
- Easily insertable into projects

#### 📦 Boilerplate Templates
- Express REST API complete setup
- React application with Vite
- TypeScript configuration
- Jest testing setup
- Next.js application template

#### 🔍 Project Analysis Tool
- Analyze project structure
- Count files and directories
- Detect missing configurations
- Generate health reports
- Identify issues and recommendations

### New Commands

```bash
help                      # Show all commands
skills                    # List all skills
skills <category>         # Filter by category
skill search <query>      # Search for skills
boilerplate               # Show project templates
snippet                   # Show code snippets
analyze                   # Analyze project
```

### Enhanced Features

#### Improved Error Handling
- Better JSON parsing from AI models
- Multiple extraction strategies
- Clear error messages with solutions
- Model recommendations when AI fails

#### Better Prompts
- More explicit instructions to AI
- Real examples in prompts
- Clearer output format specifications

### Bug Fixes

✅ Fixed model switching not applying immediately  
✅ Fixed French/English mix in UI  
✅ Fixed JSON parsing from weak models  
✅ Fixed escape character bug in planner.js  

### Documentation Updates

- **SKILLS.md** - Complete guide to new features
- **MODELS.md** - Comprehensive model rankings
- **TROUBLESHOOTING.md** - Detailed diagnostic guide
- **QUICK_START.md** - 5-minute setup
- **README.md** - Updated with new features

### New Files

```
src/skills.js        - Skills system (20+ definitions)
src/features.js      - Features: snippets, boilerplates, analysis
SKILLS.md            - Skills guide and examples
```

### Performance Improvements

- Faster skill lookup with indexing
- Optimized project analysis
- Better memory management

---

## Version 1.1.0 - Previous Release

### Features
- Core AI agent functionality
- Interactive prompt mode
- Configuration management
- File scanning
- Action execution (write files, run commands)

### Bug Fixes
- Fixed prompt injection vulnerabilities
- Improved error handling
- Better Ollama connection detection

---

## Roadmap

### Planned for v2.1.0
- [ ] Custom skill creation
- [ ] Skill templates library
- [ ] Git integration
- [ ] Automatic testing
- [ ] Performance benchmarking

### Planned for v2.2.0
- [ ] Web UI dashboard
- [ ] Real-time collaboration
- [ ] Multi-agent coordination
- [ ] Advanced caching
- [ ] Model fine-tuning support

### Long-term Roadmap
- [ ] VSCode extension
- [ ] IDE plugins
- [ ] Cloud deployment
- [ ] Enterprise features
- [ ] Custom model support

---

## Migration Guide (v1 to v2)

### Breaking Changes
None! v2.0 is fully backward compatible with v1.x

### New Features Available
```bash
# Try new features immediately:
janus
🪞 > help                  # See new commands
🪞 > skills                # Browse skills
🪞 > analyze               # Check project health
```

### Configuration
No configuration changes needed - your settings still work!

---

## Known Issues

- Some weak models (llama2, phi) may still struggle with JSON
  - **Workaround**: Use mistral or llama3.2:7b instead
  
- Large projects (1000+ files) may take longer to scan
  - **Workaround**: `.gitignore` files are respected, add large dirs there

---

## Credits & Thanks

### Contributors
- Janus Core Team

### Dependencies
- chalk - Terminal colors
- commander - CLI arguments
- inquirer - Interactive prompts
- ora - Spinners
- glob - File globbing

### Special Thanks
- Ollama project for local LLM support
- Open source community

---

## Support

### Getting Help
1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Read [SKILLS.md](SKILLS.md) for feature documentation
3. Review [MODELS.md](MODELS.md) for model issues

### Reporting Issues
Include:
- Janus version: `janus --version` (when available)
- Error message
- Steps to reproduce
- Your system (OS, RAM, Ollama version)

### Feature Requests
Describe the skill or feature you'd like added with examples.

---

## License

MIT

---

## Community

- 🌟 Star on GitHub
- 💬 Discuss in Issues
- 🔗 Share your creations
- 🤝 Contribute improvements

---

**Made with 🪞 by Janus**  
Your AI Coding Robot
