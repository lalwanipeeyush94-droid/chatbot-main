const { execSync } = require('child_process');
const path = require('path');

const projectPath = path.dirname(__filename);

console.log('Starting build process...');
try {
  console.log('Running migrations...');
  execSync('npx tsx lib/db/migrate', { cwd: projectPath, stdio: 'inherit' });
  
  console.log('Building Next.js...');
  execSync('next build ""', { cwd: projectPath, stdio: 'inherit' });
  
  console.log('Build complete! Starting server...');
  execSync('next start', { cwd: projectPath, stdio: 'inherit' });
} catch (error) {
  console.error('Error during build or execution:', error.message);
  process.exit(1);
}
