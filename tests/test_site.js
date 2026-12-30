// Prüft die fertige Projektseite in site/: Installer-Dateien und die Seite selbst in Chromium.
//   python3 tools/build_site.py <Firmware> <APK> && node tests/test_site.js
const { chromium } = require('playwright');
const fs = require('fs'), http = require('http'), path = require('path');
const site = path.resolve(__dirname, '../site');
let failed = 0;
const check = (ok, what) => { if (!ok) { failed++; console.log('FEHLER ' + what); } };

// Der Installer schreibt genau diese Dateien an genau diese Stellen
function firmware() {
  const m = JSON.parse(fs.readFileSync(site + '/manifest.json'));
  const parts = m.builds[0].parts.map(p => ({ ...p, data: fs.readFileSync(path.join(site, p.path)) }));
  check(/^\d+\.\d+\.\d+ \([0-9a-f]{7}\)$/.test(m.version), 'Version ' + m.version);
  check(parts.map(p => p.offset).join() === [0x2000, 0x8000, 0x1E000, 0x20000].join(), 'Adressen');
  parts.forEach((p, i) => check(!parts[i + 1] || p.offset + p.data.length <= parts[i + 1].offset, p.path + ' reicht in den nächsten Teil'));
  const [boot, table, , app] = parts.map(p => p.data);
  for (const [n, d] of [['Bootloader', boot], ['Firmware', app]]) check(d[0] === 0xE9 && d.readUInt16LE(12) === 23, n + ' ist kein Abbild für den ESP32-C5');
  const entries = {};                     // Partitionstabelle: 32 Bytes je Eintrag, beginnt mit AA 50
  for (let o = 0; table.readUInt16LE(o) === 0x50AA; o += 32)
    entries[table.toString('latin1', o + 12, o + 28).replace(/\0.*/s, '')] = [table.readUInt32LE(o + 4), table.readUInt32LE(o + 8)];
  check(entries.ota_0[0] === 0x20000 && app.length <= entries.ota_0[1], 'Firmware passt nicht in ota_0');
  check(entries.otadata[0] === 0x1E000, 'otadata liegt woanders');
  const [nvs, size] = entries.nvs;        // Einstellungen: Hier darf kein Teil hineinschreiben
  check(parts.every(p => p.offset + p.data.length <= nvs || p.offset >= nvs + size), 'Ein Update würde die Einstellungen überschreiben');
}

async function page(browser, base, width, height, lang, scheme) {
  const at = `${width}/${lang}/${scheme}: `;
  const p = await browser.newPage({ viewport: { width, height }, colorScheme: scheme });
  p.setDefaultTimeout(8000);
  p.on('pageerror', e => check(false, at + e.message));
  p.on('console', m => check(m.type() !== 'error', at + m.text()));
  p.on('request', r => check(r.url().startsWith(base) || r.url().startsWith('data:') || r.url().startsWith('blob:'), at + 'lädt von fremder Adresse ' + r.url()));
  p.on('response', r => check(r.status() < 400, at + r.status() + ' ' + r.url()));
  await p.goto(`${base}?lang=${lang}`, { waitUntil: 'load' });
  await p.waitForFunction(() => customElements.get('esp-web-install-button') && [...document.querySelectorAll('.fwver')].every(e => e.textContent !== '–'));
  check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), at + 'Seite zu breit');
  check(!(await p.content()).includes('__VERSION__'), at + 'Platzhalter');
  const text = await p.evaluate(() => document.querySelector('main').innerText);
  if (lang === 'en') check(!/[äöüß]/.test(text), at + 'deutsche Reste: ' + (text.match(/\S*[äöüß]\S*/g) || []));
  else check(!/\b(the|and|with)\b/.test(text), at + 'englische Reste');
  // Menü: gleiche Abschnitte in gleicher Reihenfolge, jedes Ziel vorhanden
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.hash.slice(1)));
  check(nav.join() === (await p.evaluate(() => [...document.querySelectorAll('h2')].map(h => h.id))).join(), at + 'Menü passt nicht zu den Abschnitten');
  check(await p.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth)), at + 'Bild fehlt');
  check(await p.locator('esp-web-install-button:visible').count() === 1, at + 'Installationsknopf');
  const small = await p.evaluate(() => [...document.querySelectorAll('.btn,.flashbtn,.row,h2.coll')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 43.5).length);
  check(!small, at + small + ' Tippflächen unter 44 px');
  await p.screenshot({ path: path.resolve(__dirname, `build/site-${width}-${lang}-${scheme}.png`), fullPage: true });
  await p.locator('#trouble').click();
  check(!(await p.locator('#trouble + section').isVisible()), at + 'Zuklappen');
  if (width < 1100) { await p.click('#menuBtn'); await p.waitForTimeout(350); }
  await p.click('#nav a[href="#trouble"]');
  check(await p.locator('#trouble + section').isVisible(), at + 'Menü öffnet den Abschnitt');
  if (width < 1100) { await p.click('#menuBtn'); await p.waitForTimeout(350); }
  await p.selectOption('#sTheme', scheme === 'dark' ? 'light' : 'dark');
  await p.selectOption('#sLang', lang === 'de' ? 'en' : 'de');
  // 3D-Ansicht lädt beim Hinscrollen, der Deckel lässt sich abheben
  if (width < 1100) { await p.click('#menuBtn'); await p.waitForTimeout(350); }
  await p.locator('#modell3d').scrollIntoViewIfNeeded();
  await p.waitForSelector('#modell3d[data-bereit] canvas');
  await p.click('#m3deckel');
  check(await p.getAttribute('#m3deckel', 'aria-pressed') === 'true', at + '3D: Deckel');
  // Das Telegramm auf der Seite ist dasselbe, das der Decoder der App im Test liest
  const tele = await p.locator('.tele:visible').first().textContent();
  check(tele.replace(/\s/g, '') === fs.readFileSync(path.join(__dirname, 'cam.hex'), 'utf8').trim(), at + 'Telegramm weicht ab');
  // Alle Sprünge und Dateien der Seite gibt es
  const ziele = await p.evaluate(() => [...document.querySelectorAll('main a')].map(a => a.getAttribute('href')));
  for (const z of new Set(ziele.filter(z => !z.startsWith('http'))))
    check(z[0] === '#' ? await p.locator(z).count() === 1 : fs.existsSync(path.join(site, z)), at + 'Ziel fehlt: ' + z);
  await p.close();
}

(async () => {
  firmware();
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
  const server = http.createServer((q, r) => {
    let f = path.join(site, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (f.endsWith('/')) f += 'index.html';
    if (q.url === '/favicon.ico') { r.writeHead(204).end(); return; }
    fs.readFile(f, (e, d) => e ? r.writeHead(404).end() : r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }).end(d));
  }).listen(0, '127.0.0.1');
  await new Promise(f => server.once('listening', f));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  // Je ein eigener Kontext, damit sich die gemerkten Einstellungen nicht mischen
  await Promise.all([[360, 740, 'de', 'light'], [360, 740, 'en', 'dark'], [1280, 850, 'de', 'dark'], [1280, 850, 'en', 'light']]
    .map(a => page(browser, base, ...a).catch(e => check(false, a.join('/') + ': ' + e.message.split('\n').slice(0, 4).join(' ')))));
  await browser.close();
  server.close();
  console.log(failed ? 'FEHLGESCHLAGEN' : 'Projektseite in Ordnung');
  process.exit(failed ? 1 : 0);
})();
