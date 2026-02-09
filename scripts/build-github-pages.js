#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

// Clean previous builds
if (fs.existsSync('docs')) {
  fs.rmSync('docs', { recursive: true });
}
if (fs.existsSync('dist')) {
  fs.rmSync('dist', { recursive: true });
}

// Run the build command
console.log('Building project with correct base path...');
execSync('npm run build', { stdio: 'inherit' });

// Create docs directory if it doesn't exist
fs.mkdirSync('docs');

// Copy build files to docs directory
console.log('Copying build files to docs directory...');
execSync('cp -r dist/* docs/', { stdio: 'inherit' });

// Add .nojekyll file to prevent GitHub from processing Jekyll
fs.writeFileSync('docs/.nojekyll', '');

console.log('GitHub Pages build complete!');
console.log('Push to GitHub and enable Pages in repository settings:');
console.log('1. git add docs/ && git commit -m "Add GitHub Pages build"');
console.log('2. git push');
console.log('3. Go to repository Settings > Pages');
console.log('4. Source: Deploy from a branch > Select main/docs folder');