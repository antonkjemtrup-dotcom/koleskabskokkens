import type { Worker } from 'tesseract.js';

const MAX_SIDE = 2400;
const MIN_WIDTH = 900;

/** Retter størrelsen og gør billedet gråt. Alt sker i hukommelsen. */
const prepare = async (file: Blob): Promise<HTMLCanvasElement> => {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(MAX_SIDE / Math.max(img.width, img.height), Math.max(1, MIN_WIDTH / img.width));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * k);
  canvas.height = Math.round(img.height * k);
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close();
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const p = data.data;
  for (let n = 0; n < p.length; n += 4) {
    p[n] = p[n + 1] = p[n + 2] = 0.299 * p[n]! + 0.587 * p[n + 1]! + 0.114 * p[n + 2]!;
  }
  ctx.putImageData(data, 0, 0);
  return canvas;
};

/** Læser teksten på et billede i browseren. Intet sendes ud, og intet gemmes. */
export const readText = async (file: Blob, onProgress: (share: number) => void, signal: AbortSignal): Promise<string> => {
  const canvas = await prepare(file);
  signal.throwIfAborted();
  const { createWorker, PSM } = await import('tesseract.js');
  const base = new URL('ocr/', document.baseURI).href;
  let worker: Worker | undefined;
  try {
    worker = await createWorker('dan', 1, {
      workerPath: `${base}worker.min.js`,
      corePath: base.slice(0, -1),
      langPath: base.slice(0, -1),
      workerBlobURL: false,
      cacheMethod: 'none',
      logger: (m) => { if (m.status === 'recognizing text') onProgress(m.progress); },
      errorHandler: () => { /* fejlen kommer også som afvist promise */ },
    });
    signal.throwIfAborted();
    await worker.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_BLOCK, preserve_interword_spaces: '1' });
    const { data } = await worker.recognize(canvas);
    signal.throwIfAborted();
    return data.text;
  } finally {
    await worker?.terminate();
  }
};
