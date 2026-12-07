function el(name) {
  const node = {
    nodeType: 1, nodeName: name, tagName: name, attrs: {}, children: [], style: {}, parentNode: null,
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    setAttributeNS(_n, k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getAttribute(k) { return this.attrs[k]; },
    querySelector() { return null; },
    get childNodes() { return this.children; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    getContext() {
      return {
        measureText(v) {
          const s = String(v ?? '');
          return { width: s.length * 8, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 };
        },
      };
    },
  };
  return node;
}
globalThis.document = { createElementNS: (_n, n) => el(n), createElement: (n) => el(n), body: el('body') };
globalThis.window = globalThis;
const Two = (await import('../src/two.js')).default;

function row(name, value, spacing) {
  const two = new Two({ width: 400, height: 200 });
  const text = two.makeText(value, 40, 50);
  if (spacing !== undefined) text.letterSpacing = spacing;
  const box = text.getBoundingClientRect();
  two.update();
  const attrs = text._renderer.elem.attrs;
  const cell = (v) => (v === undefined || v === null ? '' : String(v));
  process.stdout.write([
    name, value, cell(text.letterSpacing),
    cell(box.left), cell(box.top), cell(box.right), cell(box.bottom),
    cell(box.width), cell(box.height),
    cell(attrs['letter-spacing']), cell(attrs['font-size']), cell(attrs['text-anchor']),
    cell(attrs.transform),
  ].join('\t') + '\n');
}

row('shop', '门牌');
row('sign', '门', 4);
row('board', '门牌', 4);
row('row', '门牌组', 4);
row('lamp', '灯箱', 10);
