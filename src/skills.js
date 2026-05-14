/**
 * Skills system for Janus - Extensible command modules
 * Skills are self-contained, reusable tasks that Janus can perform
 */

/**
 * Available skills in Janus
 * Each skill has: name, description, keywords, handler
 */
export const SKILLS = {
  // Web Development Skills
  react: {
    name: 'React Setup',
    description: 'Create a React component with hooks and styling',
    keywords: ['react', 'component', 'frontend'],
    category: 'web',
    examples: [
      'Create a React button component with hover effects',
      'Build a counter component with useState',
      'Make a login form in React'
    ]
  },

  express: {
    name: 'Express API',
    description: 'Create Express.js API endpoints and routes',
    keywords: ['express', 'api', 'backend', 'rest'],
    category: 'backend',
    examples: [
      'Create an Express GET /users endpoint',
      'Add middleware for error handling',
      'Build a POST endpoint that validates JSON'
    ]
  },

  database: {
    name: 'Database Schema',
    description: 'Design and create database schemas',
    keywords: ['database', 'schema', 'sql', 'mongodb', 'postgres'],
    category: 'database',
    examples: [
      'Create a users table with email and password',
      'Design MongoDB collection for posts',
      'Add foreign key relationships'
    ]
  },

  // Testing Skills
  jest: {
    name: 'Jest Tests',
    description: 'Write unit tests with Jest',
    keywords: ['test', 'jest', 'unit', 'testing'],
    category: 'testing',
    examples: [
      'Write tests for the utility functions',
      'Create integration tests for the API',
      'Add test coverage for auth module'
    ]
  },

  // DevOps & Infrastructure
  docker: {
    name: 'Docker Setup',
    description: 'Create Dockerfile and docker-compose.yml',
    keywords: ['docker', 'container', 'devops'],
    category: 'devops',
    examples: [
      'Create a Dockerfile for Node.js app',
      'Set up docker-compose with database',
      'Add multi-stage build for optimization'
    ]
  },

  ci_cd: {
    name: 'CI/CD Pipeline',
    description: 'Setup GitHub Actions or other CI/CD',
    keywords: ['ci', 'cd', 'github', 'pipeline', 'automation'],
    category: 'devops',
    examples: [
      'Create GitHub Actions workflow for testing',
      'Setup automatic deployment on push',
      'Add linting and formatting checks'
    ]
  },

  // Code Quality
  eslint: {
    name: 'ESLint Config',
    description: 'Setup and configure ESLint for code quality',
    keywords: ['eslint', 'lint', 'quality', 'format'],
    category: 'quality',
    examples: [
      'Setup ESLint with best practices',
      'Create .eslintrc.json configuration',
      'Add Prettier integration'
    ]
  },

  documentation: {
    name: 'Documentation',
    description: 'Generate API docs, README, JSDoc comments',
    keywords: ['docs', 'documentation', 'readme', 'jsdoc'],
    category: 'quality',
    examples: [
      'Generate API documentation from code',
      'Write comprehensive README',
      'Add JSDoc comments to functions'
    ]
  },

  // Security
  auth: {
    name: 'Authentication',
    description: 'Implement authentication (JWT, OAuth, etc)',
    keywords: ['auth', 'login', 'jwt', 'oauth', 'security'],
    category: 'security',
    examples: [
      'Add JWT authentication to API',
      'Implement OAuth2 login',
      'Create password hashing utility'
    ]
  },

  env: {
    name: 'Environment Config',
    description: 'Setup environment variables and .env files',
    keywords: ['env', 'environment', 'config', 'secrets'],
    category: 'config',
    examples: [
      'Create .env.example file',
      'Setup environment variables',
      'Add dotenv configuration'
    ]
  },

  // Build & Optimization
  webpack: {
    name: 'Webpack Config',
    description: 'Setup Webpack bundler and optimization',
    keywords: ['webpack', 'build', 'bundle', 'optimization'],
    category: 'build',
    examples: [
      'Create webpack.config.js',
      'Setup code splitting',
      'Add minification and optimization'
    ]
  },

  vite: {
    name: 'Vite Setup',
    description: 'Setup Vite for fast development',
    keywords: ['vite', 'build', 'modern', 'fast'],
    category: 'build',
    examples: [
      'Create Vite configuration',
      'Setup React with Vite',
      'Configure Vue + Vite'
    ]
  },

  // Utilities
  cli: {
    name: 'CLI Tool',
    description: 'Create a command-line interface tool',
    keywords: ['cli', 'command', 'tool', 'executable'],
    category: 'utilities',
    examples: [
      'Create a CLI tool for file processing',
      'Build a task runner',
      'Make an interactive prompt tool'
    ]
  },

  refactor: {
    name: 'Code Refactoring',
    description: 'Refactor code for better structure',
    keywords: ['refactor', 'improve', 'clean', 'simplify'],
    category: 'code',
    examples: [
      'Extract functions from large file',
      'Split monolithic service into modules',
      'Improve variable naming'
    ]
  },

  // Performance
  optimization: {
    name: 'Performance Optimization',
    description: 'Optimize code performance and bundle size',
    keywords: ['optimize', 'performance', 'speed', 'benchmark'],
    category: 'performance',
    examples: [
      'Add caching mechanism',
      'Optimize database queries',
      'Reduce bundle size'
    ]
  },

  // Mobile
  react_native: {
    name: 'React Native App',
    description: 'Create React Native mobile app',
    keywords: ['react native', 'mobile', 'ios', 'android'],
    category: 'mobile',
    examples: [
      'Setup React Native project',
      'Create mobile screen components',
      'Add navigation'
    ]
  },

  // Data
  graphql: {
    name: 'GraphQL API',
    description: 'Create GraphQL schema and resolvers',
    keywords: ['graphql', 'api', 'schema', 'query'],
    category: 'backend',
    examples: [
      'Create GraphQL schema for users',
      'Add mutations for data update',
      'Setup Apollo server'
    ]
  },

  migration: {
    name: 'Database Migration',
    description: 'Create database migration scripts',
    keywords: ['migration', 'database', 'schema', 'upgrade'],
    category: 'database',
    examples: [
      'Create migration to add column',
      'Write rollback script',
      'Setup migration runner'
    ]
  },

  // Advanced
  monorepo: {
    name: 'Monorepo Setup',
    description: 'Setup monorepo with multiple packages',
    keywords: ['monorepo', 'workspace', 'packages', 'turborepo'],
    category: 'advanced',
    examples: [
      'Setup Turborepo workspace',
      'Create shared packages',
      'Setup yarn workspaces'
    ]
  },

  ml_integration: {
    name: 'ML Model Integration',
    description: 'Integrate machine learning models',
    keywords: ['ml', 'machine learning', 'ai', 'tensorflow'],
    category: 'advanced',
    examples: [
      'Load TensorFlow model in Node.js',
      'Create prediction endpoint',
      'Add ML model inference'
    ]
  }
};

/**
 * Get all available skills
 * @returns {Object} Skills object
 */
export function listSkills() {
  return SKILLS;
}

/**
 * Get skills by category
 * @param {string} category - Category name
 * @returns {Array} Skills in that category
 */
export function getSkillsByCategory(category) {
  return Object.entries(SKILLS)
    .filter(([_, skill]) => skill.category === category)
    .map(([key, skill]) => ({ key, ...skill }));
}

/**
 * Get all categories
 * @returns {Array} Unique categories
 */
export function getCategories() {
  const categories = new Set(Object.values(SKILLS).map(s => s.category));
  return Array.from(categories).sort();
}

/**
 * Search skills by keyword or name
 * @param {string} query - Search query
 * @returns {Array} Matching skills
 */
export function searchSkills(query) {
  const q = query.toLowerCase();
  return Object.entries(SKILLS)
    .filter(([key, skill]) => 
      key.includes(q) || 
      skill.name.toLowerCase().includes(q) ||
      skill.description.toLowerCase().includes(q) ||
      skill.keywords.some(k => k.includes(q))
    )
    .map(([key, skill]) => ({ key, ...skill }));
}

/**
 * Get skill details
 * @param {string} skillKey - Skill identifier
 * @returns {Object|null} Skill details or null
 */
export function getSkill(skillKey) {
  if (SKILLS[skillKey]) {
    return { key: skillKey, ...SKILLS[skillKey] };
  }
  return null;
}

/**
 * Format skills list for CLI display
 * @param {Array} skills - Skills array
 * @returns {string} Formatted text
 */
export function formatSkills(skills) {
  if (skills.length === 0) return 'No skills found.';
  
  return skills
    .map(skill => `  📚 ${skill.name} (${skill.key})\n     ${skill.description}`)
    .join('\n');
}
