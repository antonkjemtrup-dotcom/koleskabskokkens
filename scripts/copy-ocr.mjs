// Lægger Tesseract og den danske sprogpakke i public/ocr, så intet hentes fra en tredjepart.
import { cp, mkdir } from 'node:fs/promises';

const out = 'public/ocr';
const core = 'node_modules/tesseract.js-core';
await mkdir(out, { recursive: true });
await cp('node_modules/tesseract.js/dist/worker.min.js', `${out}/worker.min.js`);
await cp('node_modules/@tesseract.js-data/dan/4.0.0_best_int/dan.traineddata.gz', `${out}/dan.traineddata.gz`);
for (const v of ['lstm', 'simd-lstm', 'relaxedsimd-lstm']) {
  await cp(`${core}/tesseract-core-${v}.wasm.js`, `${out}/tesseract-core-${v}.wasm.js`);
}
