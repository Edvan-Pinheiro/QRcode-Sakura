/* ==========================================================================
   edvan.org | Utilitarios compartilhados para modulos interativos
   ========================================================================== */

export function el(tag, attrs = {}, text = '') {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'style' && typeof v === 'string') {
      v.split(';').forEach((decl) => {
        const idx = decl.indexOf(':');
        if (idx > 0) {
          const prop = decl.slice(0, idx).trim();
          const val = decl.slice(idx + 1).trim();
          if (prop && val) node.style.setProperty(prop, val);
        }
      });
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2), v);
    } else {
      node.setAttribute(k, String(v));
    }
  }
  if (text !== '') node.textContent = text;
  return node;
}

export function emitAppEvent(app, action, value = null) {
  const detail = { app, action, value };
  if (typeof window !== 'undefined') {
    if (window.EdvanBus && typeof window.EdvanBus.emit === 'function') {
      window.EdvanBus.emit('edvan:app:event', detail);
    } else {
      window.dispatchEvent(new CustomEvent('edvan:app:event', { detail }));
    }
  }
}

export function emitSfx(trigger) {
  const detail = { trigger };
  if (typeof window !== 'undefined') {
    if (window.EdvanBus && typeof window.EdvanBus.emit === 'function') {
      window.EdvanBus.emit('edvan:sfx', detail);
    } else {
      window.dispatchEvent(new CustomEvent('edvan:sfx', { detail }));
    }
  }
}

export function safeHref(url) {
  const raw = String(url || '').trim();
  if (!raw) return '#';
  if (raw.startsWith('/') && !raw.startsWith('//')) return raw;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {}
  return '#';
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function setupHiDPICanvas(canvas, logicalW, logicalH, minDpr = 1) {
  const dpr = Math.max(minDpr, Math.min(window.devicePixelRatio || 1, 2));
  canvas.width = Math.round(logicalW * dpr);
  canvas.height = Math.round(logicalH * dpr);
  canvas.style.width = '100%';
  canvas.style.maxWidth = `${logicalW}px`;
  canvas.style.aspectRatio = `${logicalW} / ${logicalH}`;
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, dpr, width: logicalW, height: logicalH };
}
