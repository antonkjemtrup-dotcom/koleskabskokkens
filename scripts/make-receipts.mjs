// Laver syntetiske kvitteringer til testene. Butikkerne findes ikke. Kør: node scripts/make-receipts.mjs
import { chromium } from '@playwright/test';

const line = (name, price) => name.padEnd(26) + price.padStart(8);
const receipts = {
  // Pæn kvittering med fulde navne.
  'kvittering-ren': { style: '', lines: [
    '      TESTMARKEDET', '    Prøvevej 1, 0000 Testby', '    CVR 00000000', '',
    line('LETMÆLK 1 L', '11,95'), line('SKRABEÆG 10 STK', '24,95'), line('LØG 1 KG', '9,00'), line('HVIDLØG 3 STK', '10,00'),
    line('RUGBRØD', '18,50'), line('TOILETPAPIR 8 RL', '29,95'), '', line('I ALT', '104,35'), line('HERAF MOMS', '20,87'), line('DANKORT', '104,35'), '', '      TAK FOR BESØGET'] },
  // Forkortelser, antal og rabat.
  'kvittering-forkortet': { style: '', lines: [
    '       PRØVEKØB', '   Bon 1234  Kasse 2', '',
    line('HK.TOMATER 400G', '6,95'), line('  2 x 6,95', '13,90'), line('KYLLINGEBRYST 450G', '49,95'), line('HK.OKSE 8-12% 500G', '45,00'), line('RABAT', '-10,00'),
    line('REV.OST 200G', '19,95'), line('PEBERFR. RØD', '8,00'), line('TOMAT KETCHUP', '22,95'), line('PANT', '3,00'), '', line('TOTAL', '166,70'), line('MOBILEPAY', '166,70')] },
  // Skævt, gråt og svagt blæk, som et telefonfoto.
  'kvittering-foto': { style: 'transform:rotate(-1.2deg);color:#4a4a4a;background:#e9e6df', lines: [
    '      KØBMAND TEST', '',
    line('SPAGHETTI 500G', '8,95'), line('KIKÆRTER', '5,95'), line('KOKOSMÆLK 400ML', '12,00'), line('FROSSEN SPINAT 450G', '12,95'), line('ØKO GULERØDDER 1KG', '14,00'), line('TANDPASTA', '20,00'), '', line('AT BETALE', '73,85')] },
};
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const [name, { style, lines }] of Object.entries(receipts)) {
  await page.setContent(`<body style="margin:0;background:${name.endsWith('foto') ? '#b9a58c' : '#fff'}"><div id="r" style="width:420px;padding:24px"><pre style="margin:0;padding:22px 18px;background:#fff;color:#111;font:17px/1.6 Menlo,'DejaVu Sans Mono',monospace;${style}">${lines.join('\n')}</pre></div>`);
  await page.locator('#r').screenshot({ path: `tests/fixtures/${name}.png` });
}
await browser.close();
