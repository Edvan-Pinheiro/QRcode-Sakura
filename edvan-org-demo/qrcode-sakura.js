/* ==========================================================================
   edvan.org | App: QRcode Sakura (12 Especies com QR Real via gerarQR.js)
   Sincronizado via edvan:app:event com o palco qrcode-sakura.
   ========================================================================== */

import { el, emitAppEvent, emitSfx, setupHiDPICanvas } from './app-utils.js';

const SPECIES = [
  { id: 'yoshino', label: 'Somei Yoshino', bg: '#050608', fg: '#FF6B90' },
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

let enginePromise = null;

function ensureQREngine() {
  if (typeof window !== 'undefined' && typeof window.gerarQRMatrix === 'function') {
    return Promise.resolve(window.gerarQRMatrix);
  }
  if (!enginePromise) {
    enginePromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = new URL('../gerarQR.js', import.meta.url).href;
      s.onload = () => {
        if (typeof window.gerarQRMatrix === 'function') {
          resolve(window.gerarQRMatrix);
        } else {
          reject(new Error('Motor gerarQRMatrix indisponivel'));
        }
      };
      s.onerror = () => reject(new Error('Falha ao carregar gerarQR.js'));
      document.head.appendChild(s);
    });
  }
  return enginePromise;
}

export function mount(root) {
  const ac = new AbortController();
  const { signal } = ac;

  let activeSpecies = SPECIES[0];
  let renderSeq = 0;

  const input = el('input', {
    id: 'qrSakuraInput',
    type: 'text',
    maxlength: '1200',
    class: 'input-control mb-3',
    value: 'https://edvan.org',
    'aria-label': 'Texto ou URL para gerar matriz QR',
    placeholder: 'Digite uma URL ou texto...',
  });

  const speciesSelect = el('select', {
    id: 'qrSakuraSpecies',
    class: 'input-control mb-3',
    'aria-label': 'Selecionar especie Sakura (12 temas)',
  });
  SPECIES.forEach((sp, i) => {
    speciesSelect.append(el('option', { value: sp.id }, `${i + 1}. ${sp.label}`));
  });

  const statusEl = el('p', {
    id: 'qrSakuraStatus',
    role: 'status',
    'aria-live': 'polite',
    style: 'font-size: 0.85rem; margin: 6px 0 8px; opacity: 0.85;',
  }, '');

  const canvas = el('canvas', {
    role: 'img',
    'aria-label': 'Previa visual do codigo QR gerado',
    style: 'border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.16); display: block;',
  });
  const { ctx, width, height } = setupHiDPICanvas(canvas, 240, 240);

  const renderQR = async () => {
    if (!ctx) return;
    const seq = ++renderSeq;
    const text = input.value.trim();
    const pal = activeSpecies;

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    if (!text) {
      statusEl.textContent = 'Digite uma URL ou texto para gerar o QR Code.';
      return;
    }

    try {
      const getMatrix = await ensureQREngine();
      if (seq !== renderSeq) return;
      const matrix = getMatrix(text, 'M');
      const grid = matrix.moduleCount;
      const pad = 16;
      const cell = (width - pad * 2) / grid;

      ctx.fillStyle = pal.fg;
      for (let r = 0; r < grid; r += 1) {
        for (let c = 0; c < grid; c += 1) {
          if (matrix.isDark(r, c)) {
            ctx.fillRect(pad + c * cell, pad + r * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }
      statusEl.textContent = `QR ISO/IEC 18004 (${grid}x${grid}) | Tema ${pal.label}`;
    } catch (err) {
      if (seq !== renderSeq) return;
      statusEl.textContent = err?.message || 'Texto excede a capacidade suportada do QR Code.';
    }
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
      if (!input.value.trim()) {
        statusEl.textContent = 'Informe um texto antes de baixar o PNG.';
        return;
      }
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
    statusEl,
    dlBtn
  );
  root.replaceChildren(wrap);
  renderQR();

  return () => {
    ac.abort();
    root.replaceChildren();
  };
}
