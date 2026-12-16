import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function compile(file) {
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports });
  return exports;
}

const nav = compile('src/app/navigation.ts');
const css = fs.readFileSync('src/app/globals.css', 'utf8');
const abn = nav.LINKS_ES.find(link => link.label === 'ABN');

function rule(source, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = source.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `${selector} rule exists`);
  return match[1];
}

test('every ABN page marks the ABN menu item, and only that item', () => {
  assert.equal(nav.navCurrent('/servicios', abn), 'page');
  for (const path of ['/casos', '/nosotros', '/ia-gobernada', '/aula']) {
    assert.equal(nav.navCurrent(path, abn), 'true', path);
    const marked = nav.LINKS_ES.filter(link => nav.navCurrent(path, link));
    assert.equal(marked.length, 1, `${path} marks one item`);
  }
});

test('the ABN submenu identifies exactly one destination for each page', () => {
  const paths = ['/servicios', '/casos', '/nosotros', '/ia-gobernada', '/aula'];
  assert.deepEqual(Array.from(abn.section, link => link.href), paths);
  for (const path of paths) {
    const active = abn.section.filter(link => nav.navCurrent(path, link) === 'page');
    assert.deepEqual(Array.from(active, link => link.href), [path]);
  }
});

test('Spanish contact opens the form and English contact stays on the relocation page', () => {
  assert.equal(nav.CONTACT_ES.href, '/contacto');
  assert.equal(nav.navCurrent('/contacto', nav.CONTACT_ES), 'page');
  assert.equal(nav.navCurrent('/', nav.CONTACT_ES), undefined);
  assert.equal(nav.CONTACT_EN.href, '/en#contact');
  assert.equal(nav.navCurrent('/en', nav.CONTACT_EN), undefined);
});

test('personal pages and hash links never mark ABN', () => {
  for (const path of ['/', '/historia', '/blog', '/blog/una-nota', '/contacto', '/en', '/casosx']) {
    assert.equal(nav.navCurrent(path, abn), undefined, path);
  }
  assert.equal(nav.navCurrent('/blog/una-nota', nav.LINKS_ES.find(link => link.href === '/blog')), 'page');
  assert.equal(nav.navCurrent('/', { href: '/#contacto', label: 'Contacto' }), undefined);
});

test('the menu renders from the shared navigation contract', () => {
  const navBar = fs.readFileSync('src/app/NavBar.tsx', 'utf8');
  assert.match(navBar, /from '\.\/navigation'/);
  assert.match(navBar, /aria-current=\{current\}/);
  assert.match(navBar, /aria-current=\{navCurrent\(pathname, l\)\}/);
});

test('Spanish contact copy promises no reply deadline', () => {
  for (const file of ['src/app/contacto/ContactForm.tsx', 'src/app/contacto/page.tsx', 'src/app/PageLayout.tsx']) {
    const source = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(source, /\bhoras\b|hábiles|\bplazo\b|Te respondemos|Respuesta en/i, file);
  }
});

test('the timeline heading shares the column tracks of its rows', () => {
  const tracks = body => body.match(/grid-template-columns:\s*([^;]+);/)[1].trim();
  assert.equal(tracks(rule(css, '.profile-section-heading')), tracks(rule(css, '.profile-row-timeline')));
  assert.match(rule(css, '.profile-section-heading .section-title'), /grid-column:\s*2\s*\/\s*-1/);
  assert.match(css, /\.profile-section-heading, \.profile-row-timeline \{ grid-template-columns: 8rem 1fr; \}/);
});

test('blog list images fill one shared frame instead of letterboxing', () => {
  const image = rule(css, '.journal-entry-image');
  assert.match(image, /aspect-ratio:\s*16\s*\/\s*9/);
  assert.match(image, /object-fit:\s*cover/);
  assert.match(image, /object-position:\s*top/);
});
