const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const armenianRegex = /[\u0530-\u058F]/;

walkDir('./src/components', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    const lines = fs.readFileSync(filePath, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (armenianRegex.test(line) && !line.includes('tText') && !line.includes('t(')) {
        console.log(`${filePath}:${i + 1}: ${line.trim()}`);
      }
    });
  }
});
walkDir('./src/app', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    const lines = fs.readFileSync(filePath, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (armenianRegex.test(line) && !line.includes('tText') && !line.includes('t(')) {
        console.log(`${filePath}:${i + 1}: ${line.trim()}`);
      }
    });
  }
});
