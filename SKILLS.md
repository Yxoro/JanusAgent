# Janus Skills & Features Guide

## Overview

Janus now includes a powerful **Skills System** that provides quick access to common development tasks, boilerplates, code snippets, and project analysis.

## Skills System

### What are Skills?

Skills are pre-defined development tasks that Janus knows how to handle. Each skill has keywords, examples, and a category.

### Available Skills (20+)

#### Web Development
- **react** - React components with hooks
- **express** - Express.js API endpoints
- **vite** - Vite bundler setup
- **webpack** - Webpack configuration

#### Backend
- **graphql** - GraphQL API setup
- **database** - Database schema design
- **migration** - Database migrations
- **api** - General REST API creation

#### Testing & Quality
- **jest** - Jest unit tests
- **eslint** - ESLint configuration
- **documentation** - API docs & README
- **auth** - Authentication systems

#### DevOps & Infrastructure
- **docker** - Docker & containerization
- **ci_cd** - GitHub Actions pipelines
- **env** - Environment configuration
- **monorepo** - Monorepo workspace setup

#### Advanced
- **ml_integration** - ML model integration
- **react_native** - Mobile app development
- **optimization** - Performance tuning
- **refactor** - Code refactoring

### How to Use Skills

```bash
🪞 > help                  # Show all commands
🪞 > skills                # List all skills
🪞 > skills web            # List web development skills
🪞 > skill search auth     # Search for authentication skills
🪞 > skill search database # Find database-related skills
```

### Skill Categories

```bash
🪞 > skills web            # Web Development
🪞 > skills backend        # Backend
🪞 > skills testing        # Testing & Quality
🪞 > skills devops         # DevOps
🪞 > skills database       # Database
🪞 > skills build          # Build tools
🪞 > skills advanced       # Advanced features
```

---

## Code Snippets

Reusable code snippets for common patterns.

### Available Snippets

```
💡 Error Handler          - Try-catch wrapper
💡 Async Retry            - Retry failed promises
💡 Logger Utility         - Console logging wrapper
💡 Email Validator        - Email validation regex
💡 Debounce Function      - Debounce for event handlers
```

### How to Use

```bash
🪞 > snippet               # List all snippets

# Then in your task:
🪞 > Add async-retry snippet to src/utils.js
🪞 > Create logger.js using the logger snippet
```

---

## Boilerplates

Pre-configured project templates with all necessary files.

### Available Boilerplates

```
📦 Express REST API       - Full Express.js API setup
📦 React Application      - React with Vite
📦 Next.js App            - Server-side rendered React
📦 Testing Setup (Jest)   - Complete test configuration
📦 TypeScript Project     - TS configuration + example
```

### How to Use

```bash
🪞 > boilerplate          # Show all boilerplates

# Create a new project:
🪞 > Create an express-api boilerplate
🪞 > Generate react-app boilerplate in src/
🪞 > Setup typescript boilerplate
```

---

## Project Analysis

Analyze your current project structure and identify issues.

### What It Checks

✅ Total files and directories  
✅ File type distribution  
✅ Dependencies count  
✅ Missing configurations (.gitignore, .env)  
✅ Project health issues  

### How to Use

```bash
🪞 > analyze              # Analyze current project
```

**Output Example:**

```
╔══════════════════════════════════════════════╗
║   PROJECT ANALYSIS: My Project               ║
╚══════════════════════════════════════════════╝

📊 Statistics:
  • Files: 42
  • Directories: 8
  • Total Dependencies: 15
  • File Types: .js(32), .json(4), .md(2)

⚠️  Issues Found:
  • Missing .gitignore
  • No environment configuration found
```

---

## Complete Command Reference

### Configuration
```bash
config                    # Show current settings
config model <name>       # Change AI model
config url <url>          # Change Ollama URL
```

### Skills Management
```bash
help                      # Show all commands
skills                    # List all skills (20+)
skills <category>         # List skills by category
skill search <query>      # Search for skills
```

### Code Templates
```bash
boilerplate               # List project templates
snippet                   # List code snippets
```

### Project Tools
```bash
analyze                   # Analyze project structure
```

### Core Tasks
```bash
<any description>         # Use AI to code it!
exit / quit               # Exit Janus
```

---

## Examples

### Example 1: Start a New Express API

```bash
janus
# Select: Prompt

🪞 > boilerplate
# Shows: express-api, react-app, nextjs, etc.

🪞 > Create an express-api boilerplate
# ✅ Creates: index.js, .env, package.json
```

### Example 2: Add Authentication

```bash
🪞 > skills
# Shows all 20+ skills

🪞 > skill search auth
# Shows: Authentication skill with JWT/OAuth info

🪞 > Add JWT authentication to index.js using the auth skill
# ✅ AI implements authentication
```

### Example 3: Analyze & Fix Project

```bash
🪞 > analyze
# Shows project stats and issues

🪞 > Create .gitignore and .env.example files
# ✅ Files created based on analysis results
```

### Example 4: Get Testing Setup

```bash
🪞 > skill search test
# Shows: Jest, testing setup

🪞 > Setup jest testing for src/ with coverage
# ✅ Complete test configuration created
```

---

## Skill Categories Breakdown

### 🌐 Web Category (4 skills)
```
React, Express, Vite, Webpack
- Best for: Frontend and backend web development
- Examples: "Create React component", "Setup Express API"
```

### 🗄️ Database Category (3 skills)
```
Database Schema, Migration, GraphQL
- Best for: Data layer design
- Examples: "Design users table", "Create migration"
```

### ✅ Testing Category (2 skills)
```
Jest Tests, Documentation
- Best for: Quality assurance
- Examples: "Write unit tests", "Generate API docs"
```

### ⚙️ DevOps Category (3 skills)
```
Docker, CI/CD, Environment Config
- Best for: Deployment and automation
- Examples: "Create Dockerfile", "Setup GitHub Actions"
```

### 🎨 Quality Category (2 skills)
```
ESLint, Documentation
- Best for: Code standards
- Examples: "Setup ESLint", "Write README"
```

### 🔨 Build Category (2 skills)
```
Webpack, Vite
- Best for: Bundle optimization
- Examples: "Optimize bundle", "Setup Vite"
```

### 🚀 Advanced Category (3 skills)
```
Monorepo, ML Integration, etc.
- Best for: Complex architectures
- Examples: "Setup Turborepo", "Add ML model"
```

---

## Tips & Tricks

### 1. Combine Skills with AI Tasks

```bash
🪞 > Add error handling using the error-handler snippet
🪞 > Create a logger.js with the logger snippet and add it to index.js
```

### 2. Use Analysis Before Changes

```bash
🪞 > analyze
# See what's missing, then fix it

🪞 > Create missing .gitignore and .env files
```

### 3. Learn from Boilerplates

```bash
🪞 > Show me the express-api boilerplate structure
🪞 > Create a boilerplate-based project
```

### 4. Combine Multiple Skills

```bash
🪞 > Setup a new express-api with jwt auth and jest testing
# AI will combine multiple skill elements
```

---

## What's New in This Version

✨ **Skills System** - Browse and discover 20+ development tasks  
✨ **Code Snippets** - Pre-written, reusable code patterns  
✨ **Boilerplates** - Full project templates  
✨ **Project Analysis** - Automated health checking  
✨ **Categorized Commands** - Organized by use case  
✨ **Search** - Find skills by keyword  

---

## Future Skill Ideas

- 🤔 Database backups
- 🤔 Performance monitoring
- 🤔 Security audits
- 🤔 Git workflow setup
- 🤔 API documentation generation
- 🤔 Load testing
- 🤔 Package dependency auditing

---

## Need Help?

```bash
🪞 > help                 # Show all commands
🪞 > skills               # Browse all skills
🪞 > skill search <term>  # Find specific skills
```

Or check the main [README.md](README.md) for more information.

---

Made with 🪞 by Janus - Your AI Coding Robot
