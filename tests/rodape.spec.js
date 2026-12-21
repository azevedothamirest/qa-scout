// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Rodapé', () => {
  test('Deixar os links do rodapé clicáveis com a aba do café na largura do painel', async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 800 });
    await page.addInitScript(() => localStorage.setItem('qascout.onboarding', 'visto'));
    await page.goto('/index.html#/sessoes');
    await page.evaluate(() => scrollTo(0, 1e6));
    const cobertos = await page.evaluate(() => [...document.querySelectorAll('.rodape a')]
      .filter(a => { const r = a.getBoundingClientRect(); return !a.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })
      .map(a => a.textContent.trim()));
    expect(cobertos).toEqual([]);
  });
});
