import { spawn } from 'node:child_process';
import { openSync, closeSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';

const directory = fileURLToPath(new URL('.', import.meta.url));
const address = 'http://127.0.0.1:5187';
async function running() {
  try {
    const response = await fetch(address + '/health', { signal: AbortSignal.timeout(750) });
    return response.ok && (await response.json()).app === 'b-course-local';
  } catch { return false; }
}
try {
  if (!await running()) {
    const log = openSync(new URL('./server.log', import.meta.url), 'a');
    const child = spawn(process.execPath, [fileURLToPath(new URL('./server.mjs', import.meta.url))], {
      cwd: directory, detached: true, windowsHide: true, stdio: ['ignore', log, log]
    });
    child.on('error', error => console.error('Não foi possível iniciar: ' + error.message));
    child.unref();
    closeSync(log);
    let ready = false;
    for (let attempt = 0; attempt < 30; attempt++) {
      if (await running()) { ready = true; break; }
      await setTimeout(200);
    }
    if (!ready) throw new Error('Não foi possível iniciar o B Course. Veja server.log nesta pasta.');
  }
  console.log('B Course rodando em ' + address);
  if (!process.argv.includes('--no-browser')) {
    const browser = spawn('explorer.exe', [address], { detached: true, windowsHide: true, stdio: 'ignore' });
    browser.on('error', () => console.log('Abra no navegador: ' + address));
    browser.unref();
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
