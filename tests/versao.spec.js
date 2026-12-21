// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { avisoVersaoAntiga, DIAS_AVISO } = require('../bin/qa-scout');

const raiz = path.join(__dirname, '..');
const lancamento = require('../bin/lancamento.json');

test.describe('Versão do QA Scout', () => {
  test('Manter a data de lançamento junto com a versão do pacote e das notas', () => {
    const pacote = require('../package.json');
    const manifesto = JSON.parse(fs.readFileSync(path.join(raiz, 'app/manifest.json'), 'utf8'));
    expect(lancamento.versao).toBe(pacote.version);
    expect(manifesto.version).toBe(pacote.version);
    const [a, m, d] = lancamento.data.split('-');
    const notas = fs.readFileSync(path.join(raiz, 'CHANGELOG.md'), 'utf8');
    expect(notas).toContain(`| [${pacote.version}](`);
    expect(notas).toContain(`_${d}/${m}/${a}_`);
  });

  test('Avisar sobre cópia antiga só depois do prazo de dias', () => {
    const base = new Date(lancamento.data + 'T12:00:00');
    const dia = 86400000;
    expect(avisoVersaoAntiga(new Date(+base + DIAS_AVISO * dia))).toBe('');
    const aviso = avisoVersaoAntiga(new Date(+base + (DIAS_AVISO + 10) * dia));
    expect(aviso).toContain(lancamento.versao);
    expect(aviso).toContain('_npx');
  });
});
