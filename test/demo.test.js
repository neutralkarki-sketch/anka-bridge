import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import assert from 'node:assert/strict';

// Lightweight UI smoke test. Simulates the controls, not browser rendering.
test('offline demo converts, reverses, validates, clears and copies', async () => {
  const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const moduleText = page.split('<script type="module">')[1].split('</script>')[0];
  const controls = Object.fromEntries([...page.matchAll(/ id="(\w+)"/g)].map(([,id]) =>
    [id, {value:'', setAttribute(k,v){this[k]=v;}, focus(){}, click(){this.onclick();},
      select(){this.selected=true;}}]));
  const c = controls;
  let copied;
  const clipboard = {writeText: async value => { copied = value; }};
  const setup = 'const document = globalThis.demoDocument, navigator = {clipboard: globalThis.demoClipboard};\n';
  globalThis.demoDocument = {getElementById: id => c[id]};
  globalThis.demoClipboard = clipboard;
  try {
    await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(setup + moduleText));
    assert.match(c.result.value, /0042/);
    c.reverse.click();
    assert.match(c.result.value, /००४२/);
    c.tableDemo.click();
    assert.match(c.result.value, /०८\t२५०.५०/);
    c.amountDemo.click();
    assert.equal(c.result.value, '१,२३,४५,६७८.९०');
    c.grouping.value = 'western';
    c.grouping.onchange();
    c.digits.value = 'en';
    c.digits.onchange();
    assert.equal(c.result.value, '12,345,678.90');
    await c.copy.onclick();
    assert.equal(copied, c.result.value);
    clipboard.writeText = async () => {throw new Error('Blocked');};
    await c.copy.onclick();
    assert.ok(c.result.selected);
    c.input.value = '3,45';
    c.input.oninput();
    assert.ok(c.error.textContent && c.copy.disabled && !c.result.value);
    c.clear.click();
    assert.equal(c.error.textContent, '');
    c.textMode.click();
    assert.equal(c.settings.hidden, true);
  } finally {
    delete globalThis.demoDocument;
    delete globalThis.demoClipboard;
  }
});
