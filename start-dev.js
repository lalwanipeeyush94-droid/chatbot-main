#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectPath = 'c:\\Users\\deepa\\OneDrive\\Desktop\\chatbot-main';
process.chdir(projectPath);

async function runCommand(command, args) {
  return new Promise((resolve, reject) => {
    const proc = spawn(command, args, { 
      stdio: 'inherit',
      shell: true,
      cwd: projectPath
    });
    
    proc.on('error', reject);
    proc.on('close', (code) => {
      if (code !== 0) reject(new Error(`Process exited with code ${code}`));
      else resolve();
    });
  });
}

async function main() {
  try {
    console.log('🔨 Building the application...');
    await runCommand('pnpm', ['run', 'build']);
    
    console.log('\n✅ Build complete! Starting server...');
    
    const proc = spawn('pnpm', ['start'], {
      stdio: 'inherit',
      shell: true,
      cwd: projectPath
    });
    
    // Wait a moment for server to start, then open Chrome
    setTimeout(() => {
      console.log('\n🌐 Opening Chrome...');
      const { exec } = require('child_process');
      exec('start chrome http://localhost:3000', { shell: true });
    }, 5000);
    
    proc.on('error', (err) => console.error('Server error:', err));
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

main();
