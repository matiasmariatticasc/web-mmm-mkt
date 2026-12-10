import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const rootDir = resolve('.');
const outDir = join(rootDir, 'out');

if (!existsSync(outDir)) {
  console.error('No se encontró la carpeta out/. Ejecutá npm run build primero.');
  process.exit(1);
}

const remoteUrl = execSync('git config --get remote.origin.url', {
  cwd: rootDir,
  encoding: 'utf8',
}).trim();

const stageDir = mkdtempSync(join(tmpdir(), 'mmm-gh-pages-'));

try {
  cpSync(outDir, stageDir, { recursive: true });
  writeFileSync(join(stageDir, '.nojekyll'), '');

  const run = (cmd) =>
    execSync(cmd, { cwd: stageDir, stdio: 'inherit' });

  run('git init -b gh-pages');
  run('git config user.name "Matías Mariatti"');
  run('git config user.email "matiasmariatti629@gmail.com"');
  run('git add -A');
  run('git commit -m "Deploy to GitHub Pages"');
  run(`git remote add origin "${remoteUrl}"`);
  run('git push -f origin gh-pages');

  console.log('\nPublicado correctamente en https://mmm-mktdigital.com.ar/');
} finally {
  rmSync(stageDir, { recursive: true, force: true });
}
