import { glob } from 'glob';
import fs from 'fs/promises';
import path from 'path';

// File extensions to include in project scan
const SUPPORTED_EXTENSIONS = ['.js', '.ts', '.jsx', '.tsx', '.py', '.rs', '.go', '.json', '.yaml', '.yml', '.toml', '.md', '.html', '.css'];

// Directories to ignore during scan
const IGNORE_DIRECTORIES = ['node_modules', 'target', '.git', '.venv', '.env', 'dist', 'build', '.next', '__pycache__', 'venv'];

/**
 * Scan project directory and collect file contents for AI context
 * @param {string} root - Root directory to scan
 * @returns {Promise<string>} Concatenated file contents with metadata
 */
export async function scan(root) {
  try {
    // Find all files matching pattern, excluding ignored directories
    const files = await glob('**/*', { 
      cwd: root, 
      ignore: IGNORE_DIRECTORIES.map(d => `${d}/**`), 
      nodir: true, 
      absolute: true 
    });
    
    let context = '';
    const maxFiles = 50;
    const maxLinesPerFile = 80;
    
    // Process files up to maxFiles limit
    for (const filePath of files.slice(0, maxFiles)) {
      const relativePath = path.relative(root, filePath);
      
      // Skip files with unsupported extensions
      if (!SUPPORTED_EXTENSIONS.includes(path.extname(filePath))) continue;
      
      try {
        let content = await fs.readFile(filePath, 'utf-8');
        const lines = content.split('\n');
        
        // Truncate large files to prevent context overflow
        if (lines.length > maxLinesPerFile) {
          content = lines.slice(0, maxLinesPerFile).join('\n') + '\n... (truncated)';
        }
        
        context += `--- ${relativePath} ---\n${content}\n`;
      } catch {
        // Silently skip unreadable files
      }
    }
    
    return context || '(empty project)';
  } catch (error) {
    return `Error scanning project: ${error.message}`;
  }
}