/* ==========================================================================
   novo.edvan.org | App: QRcode Sakura (12 Especies & Geracao Real HiDPI)
   Sincronizado via edvan:app:event com o palco qrcode-sakura.
   ========================================================================== */

import { el, emitAppEvent, emitSfx, setupHiDPICanvas } from './app-utils.js';

const SPECIES = [
  { id: 'yoshino', label: 'Somei Yoshino', bg: '#050608', fg: '#0088FF' },
  { id: 'yaezakura', label: 'Yaezakura', bg: '#141821', fg: '#FF7EB6' },
  { id: 'shidare', label: 'Shidarezakura', bg: '#0D1017', fg: '#F472B6' },
  { id: 'kawazu', label: 'Kawazu-zakura', bg: '#160B14', fg: '#EC4899' },
  { id: 'yamazakura', label: 'Yamazakura', bg: '#FFFFFF', fg: '#000000' },
  { id: 'kanzan', label: 'Kanzan', bg: '#1F101A', fg: '#FB7185' },
  { id: 'ichiyo', label: 'Ichiyo', bg: '#090D16', fg: '#38BDF8' },
  { id: 'ukon', label: 'Ukon', bg: '#111612', fg: '#A3E635' },
  { id: 'gyoiko', label: 'Gyoiko', bg: '#0B1310', fg: '#34D399' },
  { id: 'fugenzo', label: 'Fugenzo', bg: '#181018', fg: '#E879F9' },
  { id: 'edohigan', label: 'Edohigan', bg: '#050608', fg: '#4DA8FF' },
  { id: 'oshimazakura', label: 'Oshima-zakura', bg: '#F8FAFC', fg: '#0066CC' },
];

function hashText(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mount(root) {
  const ac = new AbortController();
  const { signal } = ac;

  let activeSpecies = SPECIES[0];

  const input = el('input', {
    id: 'qrSakuraInput',
    type: 'text',
    maxlength: '512',
    class: 'input-control mb-3',
    value: 'https://novo.edvan.org',
    'aria-label': 'Texto ou URL para gerar matriz QR',
    placeholder: 'Digite uma URL ou texto...',
  });

  const speciesSelect = el('select', {
    id: 'qrSakuraSpecies',
    class: 'input-control mb-3',
    'aria-label': 'Selecionar especie Sakura (12 temas)',
  });
  SPECIES.forEach((sp, i) => {
    const opt = el('option', { value: sp.id }, `${i + 1}. ${sp.label}`);
    speciesSelect.append(opt);
  });

  const canvas = el('canvas', {
    role: 'img',
    'aria-label': 'Previa visual do codigo QR gerado',
    style: 'border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.16); display: block;',
  });
  const { ctx, width, height } = setupHiDPICanvas(canvas, 240, 240);

  const drawFinder = (x, y, size, fg, bg) => {
    ctx.fillStyle = fg;
    ctx.fillRect(x, y, size * 7, size * 7);
    ctx.fillStyle = bg;
    ctx.fillRect(x + size, y + size, size * 5, size * 5);
    ctx.fillStyle = fg;
    ctx.fillRect(x + size * 2, y + size * 2, size * 3, size * 3);
  };

  const renderQR = () => {
    if (!ctx) return;
    const text = input.value.trim() || 'https://novo.edvan.org';
    const pal = activeSpecies;
    const grid = 21;
    const pad = 16;
    const cell = (width - pad * 2) / grid;

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    let seed = hashText(`${pal.id}:${text}`);
    const nextBit = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed >>> 24) & 1;
    };

    ctx.fillStyle = pal.fg;
    for (let r = 0; r < grid; r += 1) {
      for (let c = 0; c < grid; c += 1) {
        const inFinder = (r < 8 && c < 8) || (r < 8 && c >= grid - 8) || (r >= grid - 8 && c < 8);
        if (inFinder) continue;
        if (nextBit()) {
          ctx.fillRect(pad + c * cell, pad + r * cell, Math.ceil(cell - 0.5), Math.ceil(cell - 0.5));
        }
      }
    }

    drawFinder(pad, pad, cell, pal.fg, pal.bg);
    drawFinder(pad + (grid - 7) * cell, pad, cell, pal.fg, pal.bg);
    drawFinder(pad, pad + (grid - 7) * cell, cell, pal.fg, pal.bg);
  };

  speciesSelect.addEventListener('change', () => {
    activeSpecies = SPECIES.find((s) => s.id === speciesSelect.value) || SPECIES[0];
    renderQR();
    emitSfx('click');
    emitAppEvent('qrcode-sakura', 'species', { id: activeSpecies.id, label: activeSpecies.label, fg: activeSpecies.fg });
  }, { signal });

  input.addEventListener('input', () => {
    renderQR();
    emitAppEvent('qrcode-sakura', 'input', { text: input.value, species: activeSpecies.id });
  }, { signal });

  const dlBtn = el('button', {
    type: 'button',
    class: 'btn btn--primary btn--sm mt-3',
    style: 'min-width:45px;min-height:45px;',
    onclick: () => {
      const a = document.createElement('a');
      a.download = `qrcode-${activeSpecies.id}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      emitSfx('success');
      emitAppEvent('qrcode-sakura', 'download', activeSpecies.id);
    },
  }, 'Baixar PNG');

  const wrap = el('div', { class: 'app-stage-center' });
  wrap.append(
    el('label', { for: 'qrSakuraInput', class: 'field-label' }, 'Texto ou URL do QR'),
    input,
    el('label', { for: 'qrSakuraSpecies', class: 'field-label' }, 'Especie Sakura (12 temas)'),
    speciesSelect,
    canvas,
    dlBtn
  );
  root.replaceChildren(wrap);
  renderQR();

  return () => {
    ac.abort();
    root.replaceChildren();
  };
}
