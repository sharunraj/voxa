const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
const autoStyle = new Function(script.split('/*<auto-style>*/')[1].split('/*</auto-style>*/')[0] + ';return autoStyle')();

test('apps by process name', () => {
  const t = { WindowsTerminal: 'prompt', pwsh: 'prompt', Code: 'prompt', notepad: 'notes', 'notepad++': 'prompt', OLK: 'email', thunderbird: 'email', Slack: 'chat', 'ms-teams': 'chat', Obsidian: 'notes', 'Microsoft.Notes': 'notes', claude: 'prompt', ChatGPT: 'prompt', explorer: 'clean', Codex: 'clean', Coder: 'clean', '': 'clean' };
  for (const [p, m] of Object.entries(t)) assert.equal(autoStyle(p, 'whatever'), m, p);
  assert.equal(autoStyle(undefined, undefined), 'clean');
});

test('browsers by title', () => {
  const t = [['Claude - Google Chrome', 'prompt'], ['ChatGPT', 'prompt'], ['Gemini', 'prompt'], ['Inbox - Gmail', 'email'], ['Re: Claude pricing - Gmail', 'email'], ['Outlook', 'email'], ['Mail - Me', 'email'],
    ['WhatsApp', 'chat'], ['general | Slack', 'chat'], ['Discord', 'chat'], ['Telegram', 'chat'], ['Microsoft Teams', 'chat'], ['Feed | LinkedIn', 'chat'], ['Notion', 'notes'], ['Google Keep', 'notes'], ['Some blog', 'clean'], ['', 'clean']];
  for (const p of ['chrome', 'msedge', 'opera', 'firefox', 'Brave']) for (const [ti, m] of t) assert.equal(autoStyle(p, ti), m, p + ' ' + ti);
  assert.equal(autoStyle('explorer', 'Claude'), 'clean');
  // Store apps all run under one host process, so the title decides
  for (const [ti, m] of [['Sticky Notes', 'notes'], ['OneNote for Windows 10', 'notes'], ['Inbox - Mail', 'email'], ['Calculator', 'clean']]) assert.equal(autoStyle('ApplicationFrameHost', ti), m, ti);
});

test('inline script parses', () => { new Function(script); });

test('every $("#id") exists in the markup', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  const used = [...script.matchAll(/\$\('#([\w-]+)'\)/g)].map(m => m[1]);
  assert.ok(used.length > 20);
  assert.deepEqual(used.filter(i => !ids.has(i)), []);
});
