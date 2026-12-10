import { access, cp, rm, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(projectRoot, 'dist');
const output = resolve(projectRoot, 'build');
const verifier = resolve(projectRoot, 'scripts/verify-assets.mjs');

async function main() {
  if (!(await stat(source)).isDirectory()) throw new Error('Source dist/ directory is missing');
  await access(resolve(source, 'index.html'));

  let verifyExists = false;
  try {
    await access(verifier);
    verifyExists = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (verifyExists) {
    const result = spawnSync(process.execPath, [verifier], {
      cwd: projectRoot,
      stdio: 'inherit',
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error('Asset verification failed; build was not changed');
  } else {
    console.log('No scripts/verify-assets.mjs found; copying the static source.');
  }

  await rm(output, { recursive: true, force: true });
  await cp(source, output, { recursive: true });
  console.log('Built build/ from dist/. The source dist/ directory is unchanged.');
}

main().catch(error => {
  console.error(`Build error: ${error.message}`);
  process.exitCode = 1;
});
