// Bundle the same library tested by Node into a portable, offline HTML file.
import {readFile, writeFile} from 'node:fs/promises';
const root = name => new URL('../' + name, import.meta.url);
const source = await readFile(root('index.js'), 'utf8');
const page = await readFile(root('scripts/demo.template.html'), 'utf8');
await writeFile(root('index.html'), page.replace('/* LIBRARY */', () => source));
