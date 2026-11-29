// Visuais interativos. Uso no conteúdo: <div class="viz" data-viz="NOME" data-params='{...}'></div>
// Lista de nomes e parâmetros: GUIA_DE_CONTEUDO.md
window.Viz = (() => {
  const W = {};
  const montados = [];
  const CORES = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c5)', 'var(--c4)'];

  // ================= matemática =================
  const M = {};
  M.lgamma = z => {
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - M.lgamma(1 - z);
    z -= 1;
    const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    let x = c[0];
    for (let i = 1; i < 9; i++) x += c[i] / (z + i);
    const t = z + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  };
  M.lcomb = (n, k) => M.lgamma(n + 1) - M.lgamma(k + 1) - M.lgamma(n - k + 1);
  M.comb = (n, k) => (k < 0 || k > n) ? 0 : Math.round(Math.exp(M.lcomb(n, k)));
  M.erf = x => { // Abramowitz-Stegun 7.1.26
    const s = Math.sign(x); x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  };
  M.Phi = x => 0.5 * (1 + M.erf(x / Math.SQRT2));
  M.phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  M.invPhi = p => { // Acklam
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pl = 0.02425;
    if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) return -M.invPhi(1 - p);
    const q = p - 0.5, r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };
  M.randn = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
  M.rexp = l => -Math.log(1 - Math.random()) / l;
  M.integral = (f, a, b, n = 2000) => { // regra do ponto médio (evita singularidades nas pontas)
    if (b <= a) return 0;
    const h = (b - a) / n; let s = 0;
    for (let i = 0; i < n; i++) { const v = f(a + (i + 0.5) * h); if (isFinite(v)) s += v; }
    return s * h;
  };
  const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };

  // ================= formatação e UI =================
  const num = (x, d = 3) => {
    if (!isFinite(x)) return x > 0 ? '∞' : 'indefinido';
    return (+x.toFixed(d)).toLocaleString('pt-BR', { maximumFractionDigits: d });
  };
  const pct = (x, d = 1) => num(100 * x, d) + '%';

  function caixa(el, titulo) {
    el.innerHTML = `<div class="viz-titulo">${titulo}</div><div class="viz-controles"></div><div class="viz-saida"></div><div class="viz-info"></div>`;
    return { ctl: el.querySelector('.viz-controles'), out: el.querySelector('.viz-saida'), info: el.querySelector('.viz-info') };
  }
  function slider(ctl, rot, min, max, step, val, cb, fmt = v => num(v, 3)) {
    const l = document.createElement('label');
    l.innerHTML = `<span>${rot}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output></output>`;
    const inp = l.querySelector('input'), o = l.querySelector('output');
    o.textContent = fmt(+inp.value);
    inp.addEventListener('input', () => { o.textContent = fmt(+inp.value); cb(+inp.value); });
    ctl.appendChild(l);
    return { el: inp, set(v) { inp.value = v; o.textContent = fmt(+inp.value); } };
  }
  function botao(ctl, txt, cb) {
    const b = document.createElement('button'); b.textContent = txt; b.onclick = cb; ctl.appendChild(b); return b;
  }
  function selecao(ctl, rot, ops, val, cb) {
    const l = document.createElement('label');
    l.innerHTML = `<span>${rot}</span><select>${ops.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
    const s = l.querySelector('select'); s.value = val; s.onchange = () => cb(s.value); ctl.appendChild(l); return s;
  }
  function caixaMarcar(ctl, rot, val, cb) {
    const l = document.createElement('label');
    l.innerHTML = `<input type="checkbox" ${val ? 'checked' : ''}><span>${rot}</span>`;
    l.querySelector('input').onchange = e => cb(e.target.checked); ctl.appendChild(l);
  }
  const legenda = itens => `<div class="legenda">${itens.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;

  // ================= gráfico SVG =================
  function nice(x) { const e = Math.pow(10, Math.floor(Math.log10(x))); const f = x / e; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * e; }
  function ticks(a, b, n) {
    if (!(b > a)) return [a];
    const p = nice((b - a) / n), r = [];
    for (let t = Math.ceil(a / p - 1e-9) * p; t <= b + 1e-9; t += p) r.push(+t.toFixed(10));
    return r;
  }
  function grafico(o, desenhar) {
    const w = o.w || 600, h = o.h || 250, m = { l: 46, r: 14, t: 12, b: 30 };
    const X = x => m.l + (x - o.x0) / (o.x1 - o.x0) * (w - m.l - m.r);
    const Y = y => h - m.b - (Math.min(Math.max(y, o.y0 - (o.y1 - o.y0) * 0.05), o.y1 * 1.02 + 0.02 * Math.abs(o.y1)) - o.y0) / (o.y1 - o.y0) * (h - m.t - m.b);
    let s = `<svg class="plot" viewBox="0 0 ${w} ${h}" role="img">`;
    (o.yticks || ticks(o.y0, o.y1, 4)).forEach(t => {
      s += `<line class="grid" x1="${m.l}" x2="${w - m.r}" y1="${Y(t)}" y2="${Y(t)}"/><text x="${m.l - 6}" y="${Y(t) + 4}" text-anchor="end">${o.yfmt ? o.yfmt(t) : num(t)}</text>`;
    });
    (o.xticks || ticks(o.x0, o.x1, 8)).forEach(t => {
      s += `<text x="${X(t)}" y="${h - m.b + 16}" text-anchor="middle">${o.xfmt ? o.xfmt(t) : num(t)}</text>`;
    });
    s += `<line class="eixo" x1="${m.l}" x2="${w - m.r}" y1="${h - m.b}" y2="${h - m.b}"/>`;
    if (o.xl) s += `<text x="${w - m.r}" y="${h - 2}" text-anchor="end" font-style="italic">${o.xl}</text>`;
    if (o.yl) s += `<text x="${m.l + 4}" y="${m.t + 8}" font-style="italic">${o.yl}</text>`;
    const g = { X, Y, w, h, m, o };
    s += desenhar(g);
    return s + '</svg>';
  }
  const caminho = (g, pts) => pts.map((p, i) => (i ? 'L' : 'M') + g.X(p[0]).toFixed(1) + ',' + g.Y(p[1]).toFixed(1)).join('');
  const linha = (g, pts, cor, larg = 2, tracejado = false, op = 1) =>
    `<path d="${caminho(g, pts)}" style="fill:none;stroke:${cor};stroke-width:${larg};opacity:${op}" ${tracejado ? 'stroke-dasharray="5 4"' : ''}/>`;
  const area = (g, pts, cor, op = 0.25) =>
    pts.length ? `<path d="${caminho(g, [[pts[0][0], 0], ...pts, [pts[pts.length - 1][0], 0]])}Z" style="fill:${cor};opacity:${op};stroke:none"/>` : '';
  const vline = (g, x, cor, rot = '', tracejado = true) =>
    `<line x1="${g.X(x)}" x2="${g.X(x)}" y1="${g.m.t}" y2="${g.h - g.m.b}" style="stroke:${cor};stroke-width:1.5" ${tracejado ? 'stroke-dasharray="4 3"' : ''}/>` +
    (rot ? `<text x="${g.X(x) + 4}" y="${g.m.t + 10}" style="fill:${cor}">${rot}</text>` : '');
  const hline = (g, y, cor, rot = '') =>
    `<line x1="${g.m.l}" x2="${g.w - g.m.r}" y1="${g.Y(y)}" y2="${g.Y(y)}" style="stroke:${cor};stroke-width:1.5" stroke-dasharray="4 3"/>` +
    (rot ? `<text x="${g.w - g.m.r - 4}" y="${g.Y(y) - 5}" text-anchor="end" style="fill:${cor}">${rot}</text>` : '');
  const barras = (g, xs, ys, cor, larg = 0.8, titulos) => xs.map((x, i) => {
    const x0 = g.X(x - larg / 2), x1 = g.X(x + larg / 2);
    return `<rect x="${x0}" y="${g.Y(ys[i])}" width="${Math.max(x1 - x0, 1)}" height="${Math.max(g.Y(0) - g.Y(ys[i]), 0)}" style="fill:${typeof cor === 'function' ? cor(x, i) : cor}" rx="1.5">${titulos ? `<title>${titulos(x, ys[i])}</title>` : ''}</rect>`;
  }).join('');
  function histograma(vals, x0, x1, nb) {
    const c = new Array(nb).fill(0), h = (x1 - x0) / nb;
    vals.forEach(v => { const k = Math.floor((v - x0) / h); if (k >= 0 && k < nb) c[k]++; else if (v === x1) c[nb - 1]++; });
    return { xs: c.map((_, k) => x0 + (k + 0.5) * h), dens: c.map(v => v / (vals.length * h)), h };
  }

  // ================= montagem =================
  function montar(raiz) {
    raiz.querySelectorAll('.viz[data-viz]').forEach(el => {
      const f = W[el.dataset.viz];
      if (!f) { el.innerHTML = `<i>Visual desconhecido: ${el.dataset.viz}</i>`; return; }
      let p = {};
      try { p = JSON.parse(el.dataset.params || '{}'); } catch (e) { el.innerHTML = `<i>Parâmetros inválidos em ${el.dataset.viz}</i>`; return; }
      try { const api = f(el, p) || {}; montados.push({ el, redesenhar: api.redesenhar }); }
      catch (e) { console.error(e); el.innerHTML = `<i>Erro ao montar ${el.dataset.viz}: ${e.message}</i>`; }
    });
  }
  function redesenharTudo() {
    montados.filter(m => document.body.contains(m.el) && m.redesenhar).forEach(m => m.redesenhar());
  }
  const corCSS = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
  const hexRGB = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };

  // =========================================================================
  // 1. Venn
  // =========================================================================
  const OPS = {
    'A∪B': [(a, b) => a || b, 'pontos em A ou em B (ou nos dois)'],
    'A∩B': [(a, b) => a && b, 'pontos em A e em B ao mesmo tempo'],
    'Aᶜ': [a => !a, 'tudo que NÃO está em A'],
    'Bᶜ': [(a, b) => !b, 'tudo que NÃO está em B'],
    'A−B': [(a, b) => a && !b, 'em A, mas não em B'],
    'B−A': [(a, b) => b && !a, 'em B, mas não em A'],
    'A△B': [(a, b) => a !== b, 'em exatamente um dos dois (diferença simétrica)'],
    '(A∪B)ᶜ': [(a, b) => !(a || b), 'fora de A e fora de B. Igual a Aᶜ∩Bᶜ (lei de De Morgan)'],
    '(A∩B)ᶜ': [(a, b) => !(a && b), 'não está nos dois ao mesmo tempo. Igual a Aᶜ∪Bᶜ (De Morgan)'],
    'Aᶜ∩Bᶜ': [(a, b) => !a && !b, 'fora de A e fora de B. Igual a (A∪B)ᶜ'],
    'Aᶜ∪Bᶜ': [(a, b) => !a || !b, 'fora de A ou fora de B. Igual a (A∩B)ᶜ'],
    'A∩B∩C': [(a, b, c) => a && b && c, 'nos três ao mesmo tempo'],
    'A∪B∪C': [(a, b, c) => a || b || c, 'em pelo menos um dos três'],
    '(A∪B)∩C': [(a, b, c) => (a || b) && c, 'em C e também em A ou B. Igual a (A∩C)∪(B∩C)'],
    'A∩(B∪C)': [(a, b, c) => a && (b || c), 'em A e também em B ou C. Igual a (A∩B)∪(A∩C)'],
    'A∪(B∩C)': [(a, b, c) => a || (b && c), 'em A, ou em B e C juntos. Igual a (A∪B)∩(A∪C)'],
  };
  W.venn = (el, p) => {
    const tres = p.conjuntos === 3;
    const ops = (p.ops || (tres ? ['A∩B∩C', 'A∪B∪C', '(A∪B)∩C', 'A∩(B∪C)', 'A∪(B∩C)'] : ['A∪B', 'A∩B', 'Aᶜ', 'A−B', 'A△B', '(A∪B)ᶜ'])).filter(o => OPS[o]);
    const { ctl, out, info } = caixa(el, 'Diagrama de Venn · clique numa operação');
    const cv = document.createElement('canvas'); out.appendChild(cv);
    const Wd = 460, Hd = 270, dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Wd * dpr; cv.height = Hd * dpr;
    const circ = tres ? [[190, 112, 78, 'A'], [270, 112, 78, 'B'], [230, 182, 78, 'C']] : [[180, 135, 92, 'A'], [280, 135, 92, 'B']];
    let atual = ops[0];
    const bts = ops.map(o => { const b = botao(ctl, o, () => { atual = o; desenhar(); }); b.dataset.op = o; return b; });
    function desenhar() {
      bts.forEach(b => b.classList.toggle('on', b.dataset.op === atual));
      const ctx = cv.getContext('2d');
      const img = ctx.createImageData(cv.width, cv.height);
      const fundo = hexRGB(corCSS(el, '--card') || '#fff'), pinta = hexRGB(corCSS(el, '--c1') || '#2f5bd3');
      const f = OPS[atual][0];
      for (let py = 0; py < cv.height; py++) for (let px = 0; px < cv.width; px++) {
        const x = px / dpr, y = py / dpr;
        const dentro = circ.map(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r);
        const noU = x > 20 && x < Wd - 20 && y > 10 && y < Hd - 10;
        const on = noU && f(...dentro);
        const c = on ? pinta.map((v, i) => Math.round(0.55 * v + 0.45 * fundo[i])) : fundo;
        const k = 4 * (py * cv.width + px);
        img.data[k] = c[0]; img.data[k + 1] = c[1]; img.data[k + 2] = c[2]; img.data[k + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      ctx.scale(dpr, dpr);
      ctx.strokeStyle = corCSS(el, '--fg'); ctx.fillStyle = corCSS(el, '--fg'); ctx.lineWidth = 1.5;
      ctx.strokeRect(20, 10, Wd - 40, Hd - 20);
      ctx.font = '600 16px sans-serif';
      ctx.fillText('S', 30, 32);
      circ.forEach(([cx, cy, r, n], i) => {
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.stroke();
        const dx = tres ? [-1, 1, 0][i] : [-1, 1][i], dy = tres ? [-1, -1, 1][i] : 0;
        ctx.fillText(n, cx + dx * r * 0.55 - 5, cy + dy * r * 0.6 + 6 - (tres ? 0 : 0));
      });
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      info.innerHTML = `<b>${atual}</b>: ${OPS[atual][1]}.`;
    }
    desenhar();
    return { redesenhar: desenhar };
  };

  // =========================================================================
  // 2. Contagem
  // =========================================================================
  W.contagem = (el, p) => {
    const { ctl, out, info } = caixa(el, 'As quatro formas de contar');
    let n = p.n || 4, k = p.k ?? 2;
    const sn = slider(ctl, 'n (itens)', 1, 10, 1, n, v => { n = v; desenhar(); }, v => v);
    slider(ctl, 'k (escolhas)', 0, 8, 1, k, v => { k = v; desenhar(); }, v => v);
    const L = 'abcdefghij';
    function tuplas() {
      if (Math.pow(n, k) > 20000) return null;
      let r = [[]];
      for (let i = 0; i < k; i++) r = r.flatMap(t => range(0, n - 1).map(j => [...t, j]));
      return r;
    }
    function desenhar() {
      const fat = x => Math.exp(M.lgamma(x + 1));
      const vals = [
        ['Com ordem, com reposição', 'n^k', Math.pow(n, k), t => true, 'senhas, placas'],
        ['Com ordem, sem reposição', 'n!/(n−k)!', k > n ? 0 : Math.round(fat(n) / fat(n - k)), t => new Set(t).size === t.length, 'pódio, filas'],
        ['Sem ordem, sem reposição', 'C(n,k)', M.comb(n, k), t => t.every((v, i) => !i || v > t[i - 1]), 'comissões, mão de cartas'],
        ['Sem ordem, com reposição', 'C(n+k−1,k)', M.comb(n + k - 1, k), t => t.every((v, i) => !i || v >= t[i - 1]), 'sorvete com bolas repetidas'],
      ];
      const ts = tuplas();
      out.innerHTML = `<div class="grade4">${vals.map(([t, f, v, filtro, ex]) => {
        const casos = ts ? ts.filter(filtro) : null;
        const lista = casos && casos.length <= 150 && k > 0 ? `<div class="lista-casos">${casos.map(c => c.map(j => L[j]).join('')).join(' · ')}</div>` : '';
        return `<div><div>${t}</div><div class="v">${v.toLocaleString('pt-BR')}</div><div class="legenda">fórmula ${f} · ex.: ${ex}</div>${lista}</div>`;
      }).join('')}</div>`;
      info.innerHTML = `Itens: <b>${L.slice(0, n).split('').join(', ')}</b>. Escolhemos <b>k = ${k}</b>. Quando a lista é pequena, ela aparece em cada cartão: compare como "ab" e "ba" contam como diferentes só quando a ordem importa.`;
    }
    desenhar();
  };

  // =========================================================================
  // 3. Distribuições discretas
  // =========================================================================
  const DD = {
    bernoulli: { nome: 'Bernoulli(p)', par: [['p', 'p', 0.01, 0.99, 0.01, 0.5]], sup: () => [0, 1], f: (x, q) => x ? q.p : 1 - q.p, m: q => q.p, v: q => q.p * (1 - q.p) },
    binomial: { nome: 'Binomial(n, p)', par: [['n', 'n', 1, 60, 1, 10], ['p', 'p', 0.01, 0.99, 0.01, 0.3]], sup: q => range(0, q.n),
      f: (x, q) => Math.exp(M.lcomb(q.n, x) + x * Math.log(q.p) + (q.n - x) * Math.log(1 - q.p)), m: q => q.n * q.p, v: q => q.n * q.p * (1 - q.p) },
    geometrica: { nome: 'Geométrica(p): nº de tentativas até o 1º sucesso', par: [['p', 'p', 0.03, 0.99, 0.01, 0.3]],
      sup: q => range(1, Math.max(8, Math.min(70, Math.ceil(Math.log(0.002) / Math.log(1 - q.p))))), f: (x, q) => Math.pow(1 - q.p, x - 1) * q.p, m: q => 1 / q.p, v: q => (1 - q.p) / q.p ** 2 },
    pascal: { nome: 'Pascal(m, p): nº de tentativas até o m-ésimo sucesso', par: [['m', 'm', 1, 10, 1, 3], ['p', 'p', 0.05, 0.99, 0.01, 0.5]],
      sup: q => range(q.m, q.m + Math.max(10, Math.ceil((q.m / q.p) * 2.5 + 6 / q.p))), f: (x, q) => Math.exp(M.lcomb(x - 1, q.m - 1) + q.m * Math.log(q.p) + (x - q.m) * Math.log(1 - q.p)),
      m: q => q.m / q.p, v: q => q.m * (1 - q.p) / q.p ** 2 },
    hipergeometrica: { nome: 'Hipergeométrica(b, r, k): azuis entre k sorteadas sem reposição', par: [['b', 'b (azuis)', 1, 30, 1, 10], ['r', 'r (vermelhas)', 1, 30, 1, 10], ['k', 'k (sorteadas)', 1, 30, 1, 8]],
      sup: q => range(Math.max(0, q.k - q.r), Math.min(q.k, q.b)), f: (x, q) => Math.exp(M.lcomb(q.b, x) + M.lcomb(q.r, q.k - x) - M.lcomb(q.b + q.r, q.k)),
      m: q => q.k * q.b / (q.b + q.r), v: q => { const N = q.b + q.r; return q.k * q.b * q.r * (N - q.k) / (N * N * (N - 1)); }, ajuste: q => { q.k = Math.min(q.k, q.b + q.r); } },
    poisson: { nome: 'Poisson(λ)', par: [['lambda', 'λ', 0.1, 25, 0.1, 3]], sup: q => range(0, Math.ceil(q.lambda + 5 * Math.sqrt(q.lambda) + 4)),
      f: (x, q) => Math.exp(-q.lambda + x * Math.log(q.lambda) - M.lgamma(x + 1)), m: q => q.lambda, v: q => q.lambda },
    uniforme: { nome: 'Uniforme discreta {a, …, b}', par: [['a', 'a', 0, 10, 1, 1], ['bmax', 'b', 1, 20, 1, 6]], sup: q => range(q.a, q.bmax),
      f: (x, q) => 1 / (q.bmax - q.a + 1), m: q => (q.a + q.bmax) / 2, v: q => ((q.bmax - q.a + 1) ** 2 - 1) / 12, ajuste: q => { if (q.bmax < q.a) q.bmax = q.a; } },
  };
  W.discreta = (el, p) => {
    let nome = DD[p.dist] ? p.dist : 'binomial';
    const { ctl, out, info } = caixa(el, 'Distribuição discreta · mexa nos controles');
    const q = {};
    function controles() {
      ctl.innerHTML = '';
      if (!p.dist) selecao(ctl, 'Distribuição', Object.keys(DD).map(k => [k, k[0].toUpperCase() + k.slice(1)]), nome, v => { nome = v; controles(); desenhar(); });
      DD[nome].par.forEach(([k, rot, a, b, s, d]) => {
        const vk = p.valores && (p.valores[k] ?? (k === 'bmax' ? p.valores.b : undefined));
        q[k] = (vk != null && nome === p.dist) ? vk : (q[k] != null && q._d === nome ? q[k] : d);
        slider(ctl, rot, a, b, s, q[k], v => { q[k] = v; desenhar(); }, v => num(v, 2));
      });
      q._d = nome;
    }
    function desenhar() {
      const D = DD[nome]; D.ajuste && D.ajuste(q);
      const xs = D.sup(q), ys = xs.map(x => D.f(x, q));
      const ymax = Math.max(...ys) * 1.15 || 1;
      const mu = D.m(q), sd = Math.sqrt(D.v(q));
      let s = grafico({ x0: xs[0] - 0.7, x1: xs[xs.length - 1] + 0.7, y0: 0, y1: ymax, xl: 'x', yl: 'P(X = x)',
        xticks: xs.length <= 25 ? xs : ticks(xs[0], xs[xs.length - 1], 10) },
        g => barras(g, xs, ys, 'var(--c1)', 0.75, (x, y) => `P(X=${x}) = ${num(y, 4)}`) + vline(g, mu, 'var(--c2)', 'média'));
      if (p.cdf) {
        let acc = 0; const F = ys.map(y => (acc += y));
        s += grafico({ x0: xs[0] - 0.7, x1: xs[xs.length - 1] + 0.7, y0: 0, y1: 1.05, h: 170, yticks: [0, 0.5, 1], xl: 'x', yl: 'F(x) = P(X ≤ x)',
          xticks: xs.length <= 25 ? xs : ticks(xs[0], xs[xs.length - 1], 10) },
          g => xs.map((x, i) => `<line x1="${g.X(x)}" x2="${g.X(xs[i + 1] ?? x + 0.7)}" y1="${g.Y(F[i])}" y2="${g.Y(F[i])}" style="stroke:var(--c3);stroke-width:2.5"/><circle cx="${g.X(x)}" cy="${g.Y(F[i])}" r="3" style="fill:var(--c3)"/>`).join(''));
      }
      out.innerHTML = s;
      info.innerHTML = `<b>${D.nome}</b> · E[X] = <b>${num(mu)}</b> · Var(X) = <b>${num(D.v(q))}</b> · desvio-padrão = <b>${num(sd)}</b>. Passe o mouse nas barras para ver as probabilidades.`;
    }
    controles(); desenhar();
  };

  // =========================================================================
  // 4. Distribuições contínuas
  // =========================================================================
  const DC = {
    uniforme: { nome: 'Uniforme(a, b)', x: [-6, 11], par: [['a', 'a', -5, 5, 0.1, 0], ['b', 'b', -4, 10, 0.1, 2]],
      f: (x, q) => (x >= q.a && x <= q.b) ? 1 / (q.b - q.a) : 0, m: q => (q.a + q.b) / 2, v: q => (q.b - q.a) ** 2 / 12, ajuste: q => { if (q.b <= q.a) q.b = q.a + 0.1; } },
    exponencial: { nome: 'Exponencial(λ)', x: [0, 10], par: [['lambda', 'λ', 0.2, 4, 0.05, 1]], f: (x, q) => x < 0 ? 0 : q.lambda * Math.exp(-q.lambda * x), m: q => 1 / q.lambda, v: q => 1 / q.lambda ** 2 },
    normal: { nome: 'Normal(μ, σ²)', x: [-10, 10], par: [['mu', 'μ', -5, 5, 0.1, 0], ['sigma', 'σ', 0.3, 4, 0.05, 1]],
      f: (x, q) => M.phi((x - q.mu) / q.sigma) / q.sigma, m: q => q.mu, v: q => q.sigma ** 2 },
    gamma: { nome: 'Gama(α, λ)', x: [0, 20], par: [['alfa', 'α', 0.5, 10, 0.1, 2], ['lambda', 'λ', 0.2, 3, 0.05, 1]],
      f: (x, q) => x <= 0 ? 0 : Math.exp(q.alfa * Math.log(q.lambda) + (q.alfa - 1) * Math.log(x) - q.lambda * x - M.lgamma(q.alfa)), m: q => q.alfa / q.lambda, v: q => q.alfa / q.lambda ** 2 },
    beta: { nome: 'Beta(α, β)', x: [0, 1], par: [['alfa', 'α', 0.5, 10, 0.1, 2], ['beta', 'β', 0.5, 10, 0.1, 5]],
      f: (x, q) => (x <= 0 || x >= 1) ? 0 : Math.exp((q.alfa - 1) * Math.log(x) + (q.beta - 1) * Math.log(1 - x) + M.lgamma(q.alfa + q.beta) - M.lgamma(q.alfa) - M.lgamma(q.beta)),
      m: q => q.alfa / (q.alfa + q.beta), v: q => q.alfa * q.beta / ((q.alfa + q.beta) ** 2 * (q.alfa + q.beta + 1)) },
    qui2: { nome: 'Qui-quadrado(k)', x: [0, 50], par: [['k', 'k (graus de liberdade)', 1, 30, 1, 4]],
      f: (x, q) => x <= 0 ? 0 : Math.exp((q.k / 2 - 1) * Math.log(x) - x / 2 - (q.k / 2) * Math.log(2) - M.lgamma(q.k / 2)), m: q => q.k, v: q => 2 * q.k },
    t: { nome: 't de Student(ν)', x: [-5, 5], par: [['nu', 'ν (graus de liberdade)', 1, 30, 1, 3]],
      f: (x, q) => Math.exp(M.lgamma((q.nu + 1) / 2) - M.lgamma(q.nu / 2) - 0.5 * Math.log(q.nu * Math.PI) - (q.nu + 1) / 2 * Math.log(1 + x * x / q.nu)),
      m: q => q.nu > 1 ? 0 : NaN, v: q => q.nu > 2 ? q.nu / (q.nu - 2) : Infinity, extra: g => linha(g, range(0, 200).map(i => { const x = -5 + i / 20; return [x, M.phi(x)]; }), 'var(--muted)', 1.5, true) },
    lognormal: { nome: 'Lognormal(μ, σ)', x: [0, 12], par: [['mu', 'μ', -1, 2, 0.05, 0.5], ['sigma', 'σ', 0.1, 1.5, 0.05, 0.6]],
      f: (x, q) => x <= 0 ? 0 : M.phi((Math.log(x) - q.mu) / q.sigma) / (x * q.sigma), m: q => Math.exp(q.mu + q.sigma ** 2 / 2), v: q => (Math.exp(q.sigma ** 2) - 1) * Math.exp(2 * q.mu + q.sigma ** 2) },
  };
  W.continua = (el, p) => {
    let nome = DC[p.dist] ? p.dist : 'normal';
    const { ctl, out, info } = caixa(el, 'Distribuição contínua · mexa nos controles');
    const q = {};
    let de, ate, verCDF = !!p.cdf, sDe, sAte, xr;
    function controles() {
      ctl.innerHTML = '';
      if (!p.dist) selecao(ctl, 'Distribuição', Object.keys(DC).map(k => [k, DC[k].nome]), nome, v => { nome = v; controles(); desenhar(); });
      const D = DC[nome];
      D.par.forEach(([k, rot, a, b, s, d]) => {
        q[k] = (p.valores && p.valores[k] != null && nome === p.dist) ? p.valores[k] : d;
        if (q[k] < a || q[k] > b) { const meio = (b - a) / 2; a = Math.max(q[k] - meio, Math.min(a, 0.05 * q[k])); b = q[k] + meio; s = Math.max(s, (b - a) / 200); }
        slider(ctl, rot, a, b, s, q[k], v => { q[k] = v; desenhar(); }, v => num(v, 2));
      });
      const mu = D.m(q), sd = Math.sqrt(D.v(q));
      // eixo x: o padrão da distribuição, ou ±4,5 desvios quando os valores iniciais fogem dele
      let [x0, x1] = D.x;
      if (isFinite(mu) && isFinite(sd) && (mu - 3 * sd < x0 - 1e-9 && x0 !== 0 || mu + 3 * sd > x1 || 8 * sd < (x1 - x0) / 10)) {
        x0 = D.x[0] === 0 ? 0 : mu - 4.5 * sd; x1 = mu + 4.5 * sd;
        if (nome === 'beta') { x0 = 0; x1 = 1; }
      }
      xr = [x0, x1];
      const ok = isFinite(mu) && isFinite(sd);
      de = p.de ?? Math.max(x0, ok ? mu - sd : -1); ate = p.ate ?? Math.min(x1, ok ? mu + sd : 1);
      if (p.area !== false) {
        const st = (x1 - x0) / 400;
        sDe = slider(ctl, 'de a =', x0, x1, st, de, v => { de = v; desenhar(); }, v => num(v, 2));
        sAte = slider(ctl, 'até b =', x0, x1, st, ate, v => { ate = v; desenhar(); }, v => num(v, 2));
      }
      caixaMarcar(ctl, 'mostrar CDF', verCDF, v => { verCDF = v; desenhar(); });
    }
    function desenhar() {
      const D = DC[nome]; D.ajuste && D.ajuste(q);
      const [x0, x1] = xr, N = 400;
      const pts = range(0, N).map(i => { const x = x0 + (x1 - x0) * i / N; return [x, D.f(x, q)]; });
      const fin = pts.map(t => t[1]).filter(isFinite).sort((a, b) => a - b);
      let ymax = fin[fin.length - 1];
      const p98 = fin[Math.floor(fin.length * 0.97)];
      if (ymax > 3 * p98 && p98 > 0) ymax = p98 * 1.5;
      ymax = (ymax || 1) * 1.12;
      const mu = D.m(q), vv = D.v(q);
      const a = Math.min(de, ate), b = Math.max(de, ate);
      const prob = p.area !== false ? M.integral(x => D.f(x, q), a, b, 3000) : null;
      let s = grafico({ x0, x1, y0: 0, y1: ymax, xl: 'x', yl: 'f(x)' }, g => {
        let r = '';
        if (prob != null) r += area(g, pts.filter(t => t[0] >= a && t[0] <= b).map(t => [t[0], Math.min(t[1], ymax)]), 'var(--c2)', 0.35);
        r += linha(g, pts.map(t => [t[0], Math.min(t[1], ymax * 1.02)]), 'var(--c1)', 2.5);
        if (D.extra) r += D.extra(g);
        if (isFinite(mu)) r += vline(g, mu, 'var(--c3)', 'média');
        return r;
      });
      if (verCDF) {
        let acc = 0; const h = (x1 - x0) / N;
        const F = pts.map((t, i) => { if (i) acc += h * ((isFinite(pts[i - 1][1]) ? pts[i - 1][1] : 0) + (isFinite(t[1]) ? t[1] : 0)) / 2; return [t[0], Math.min(acc, 1)]; });
        s += grafico({ x0, x1, y0: 0, y1: 1.05, h: 170, yticks: [0, 0.5, 1], xl: 'x', yl: 'F(x)' }, g => linha(g, F, 'var(--c3)', 2.5));
      }
      out.innerHTML = s;
      info.innerHTML = `<b>${D.nome}</b> · E[X] = <b>${num(mu)}</b> · Var(X) = <b>${num(vv)}</b>` +
        (prob != null ? ` · área laranja: <b>P(${num(a, 2)} &lt; X &lt; ${num(b, 2)}) ≈ ${num(prob, 4)}</b>` : '') +
        (nome === 't' ? ' · tracejado: normal padrão, para comparar' : '');
    }
    controles(); desenhar();
  };

  // =========================================================================
  // 5. Moeda (Lei dos Grandes Números)
  // =========================================================================
  W.moeda = (el, p) => {
    const prob = p.p ?? 0.5;
    const { ctl, out, info } = caixa(el, 'Lei dos grandes números · lance a moeda');
    let seqs = [[]];
    const lancar = k => { const s = seqs[seqs.length - 1]; for (let i = 0; i < k; i++) { const c = (s.length ? s[s.length - 1] : 0) + (Math.random() < prob ? 1 : 0); s.push(c); } desenhar(); };
    botao(ctl, '+1', () => lancar(1)); botao(ctl, '+10', () => lancar(10)); botao(ctl, '+100', () => lancar(100)); botao(ctl, '+1000', () => lancar(1000));
    botao(ctl, 'nova sequência', () => { if (seqs.length >= 5) seqs.shift(); seqs.push([]); desenhar(); });
    botao(ctl, 'zerar', () => { seqs = [[]]; desenhar(); });
    function desenhar() {
      const nmax = Math.max(10, ...seqs.map(s => s.length));
      out.innerHTML = grafico({ x0: 0, x1: nmax, y0: 0, y1: 1, yticks: [0, 0.25, 0.5, 0.75, 1], xl: 'nº de lançamentos', yl: 'proporção de caras' }, g =>
        hline(g, prob, 'var(--c2)', 'p = ' + num(prob)) +
        seqs.map((s, j) => {
          const passo = Math.max(1, Math.floor(s.length / 800));
          const pts = s.map((c, i) => [i + 1, c / (i + 1)]).filter((_, i) => i % passo === 0 || i === s.length - 1);
          return pts.length ? linha(g, pts, CORES[j % 5], j === seqs.length - 1 ? 2.2 : 1.4, false, j === seqs.length - 1 ? 1 : 0.55) : '';
        }).join(''));
      const s = seqs[seqs.length - 1], n = s.length;
      info.innerHTML = n ? `Sequência atual: <b>${n}</b> lançamentos, <b>${s[n - 1]}</b> caras → proporção <b>${num(s[n - 1] / n, 4)}</b>. Repare que o "ziguezague" diminui à medida que n cresce, e todas as sequências se aproximam de p.` : 'Clique em +1, +10… para lançar.';
    }
    desenhar();
  };

  // =========================================================================
  // 6. Teorema Central do Limite
  // =========================================================================
  const BASES = {
    uniforme: { nome: 'Uniforme(0, 1)', mu: 0.5, v: 1 / 12, r: () => Math.random(), x: [0, 1] },
    exponencial: { nome: 'Exponencial(1)', mu: 1, v: 1, r: () => M.rexp(1), x: [0, 4] },
    bernoulli: { nome: 'Bernoulli(0,3)', mu: 0.3, v: 0.21, r: () => Math.random() < 0.3 ? 1 : 0, x: [0, 1], passo: 1 },
    dado: { nome: 'Dado justo (1 a 6)', mu: 3.5, v: 35 / 12, r: () => 1 + Math.floor(6 * Math.random()), x: [1, 6], passo: 1 },
  };
  W.tlc = (el, p) => {
    let base = BASES[p.base] ? p.base : 'exponencial', n = p.n || 1;
    const { ctl, out, info } = caixa(el, 'Teorema central do limite · médias de n amostras');
    selecao(ctl, 'Distribuição base', Object.keys(BASES).map(k => [k, BASES[k].nome]), base, v => { base = v; desenhar(); });
    slider(ctl, 'n', 1, 50, 1, n, v => { n = v; desenhar(); }, v => v);
    botao(ctl, 'sortear de novo', () => desenhar());
    function desenhar() {
      const B = BASES[base], R = 3000, medias = [];
      for (let i = 0; i < R; i++) { let s = 0; for (let j = 0; j < n; j++) s += B.r(); medias.push(s / n); }
      const [x0, x1] = B.x;
      let h;
      if (B.passo) { // reticulado: um bin por valor possível
        const w = B.passo / n, nb = Math.round((x1 - x0) / w) + 1;
        h = histograma(medias, x0 - w / 2, x1 + w / 2, nb);
      } else h = histograma(medias, x0, x1, 40);
      const sd = Math.sqrt(B.v / n);
      const curva = range(0, 300).map(i => { const x = x0 + (x1 - x0) * i / 300; return [x, M.phi((x - B.mu) / sd) / sd]; });
      const ymax = Math.max(...h.dens, ...curva.map(c => c[1])) * 1.1;
      out.innerHTML = grafico({ x0: x0 - (B.passo ? 0.5 / n : 0), x1: x1 + (B.passo ? 0.5 / n : 0), y0: 0, y1: ymax, xl: 'média amostral', yl: 'densidade' }, g =>
        barras(g, h.xs, h.dens, 'var(--c1)', h.h * 0.92) + linha(g, curva, 'var(--c2)', 2.5)) +
        legenda([['var(--c1)', `histograma de ${R} médias`], ['var(--c2)', `normal com média ${num(B.mu)} e variância σ²/n = ${num(B.v / n, 4)}`]]);
      info.innerHTML = n === 1 ? 'Com <b>n = 1</b> você vê a própria distribuição base. Agora aumente n e veja a forma de sino aparecer.' :
        `Com <b>n = ${n}</b>, a média de n valores já tem forma de sino, e a largura encolhe como 1/√n.`;
    }
    desenhar();
  };

  // =========================================================================
  // 7. Monty Hall
  // =========================================================================
  W['monty-hall'] = el => {
    const { ctl, out, info } = caixa(el, 'Monty Hall · jogue ou simule');
    const st = { ficar: [0, 0], trocar: [0, 0] };
    let carro, escolha, aberta, fase;
    botao(ctl, 'novo jogo', () => novo());
    botao(ctl, 'simular 1000 jogos de cada estratégia', () => {
      for (const est of ['ficar', 'trocar']) for (let i = 0; i < 1000; i++) {
        const c = Math.floor(3 * Math.random()), e = Math.floor(3 * Math.random());
        const ganhou = est === 'ficar' ? e === c : e !== c;
        st[est][0] += ganhou; st[est][1]++;
      }
      placar();
    });
    const portas = document.createElement('div'); portas.className = 'portas';
    const msg = document.createElement('p'); msg.style.textAlign = 'center';
    const plac = document.createElement('div');
    out.append(portas, msg, plac);
    function novo() { carro = Math.floor(3 * Math.random()); escolha = aberta = null; fase = 0; render(); }
    function clicar(i) {
      if (fase === 0) {
        escolha = i;
        const opc = [0, 1, 2].filter(j => j !== escolha && j !== carro);
        aberta = opc[Math.floor(Math.random() * opc.length)]; fase = 1;
      } else if (fase === 1 && i !== aberta) {
        const est = i === escolha ? 'ficar' : 'trocar';
        escolha = i; fase = 2;
        st[est][0] += escolha === carro; st[est][1]++;
      }
      render();
    }
    function render() {
      portas.innerHTML = '';
      [0, 1, 2].forEach(i => {
        const b = document.createElement('button');
        const mostrar = fase === 2 || i === aberta;
        b.className = 'porta' + (i === escolha ? ' escolhida' : '') + (mostrar ? ' aberta' : '');
        b.textContent = mostrar ? (i === carro ? '🚗' : '🐐') : (i + 1);
        b.onclick = () => clicar(i);
        portas.appendChild(b);
      });
      msg.innerHTML = fase === 0 ? 'Escolha uma porta.' : fase === 1 ? `O apresentador abriu a porta ${aberta + 1} (um bode). <b>Clique na sua porta para ficar, ou na outra para trocar.</b>` :
        (escolha === carro ? '🎉 Você ganhou o carro!' : 'Bode… 🐐') + ' Clique em "novo jogo".';
      placar();
    }
    function placar() {
      const t = k => st[k][1] ? `${st[k][0]}/${st[k][1]} = <b>${pct(st[k][0] / st[k][1])}</b>` : '—';
      plac.innerHTML = grafico({ x0: 0, x1: 1, y0: -0.5, y1: 1.5, h: 110, xticks: [0, 1 / 3, 2 / 3, 1], xfmt: v => ['0', '1/3', '2/3', '1'][Math.round(v * 3)], yticks: [] }, g => {
        const bar = (y, k, cor) => { const f = st[k][1] ? st[k][0] / st[k][1] : 0; return `<rect x="${g.X(0)}" y="${g.Y(y) - 12}" width="${g.X(f) - g.X(0)}" height="24" style="fill:${cor}" rx="3"/><text x="${g.X(0) + 4}" y="${g.Y(y) - 16}">${k}</text>`; };
        return bar(1, 'ficar', 'var(--c2)') + bar(0, 'trocar', 'var(--c3)');
      });
      info.innerHTML = `Taxa de vitória · ficar: ${t('ficar')} · trocar: ${t('trocar')}. Teoria: ficar ganha 1/3, trocar ganha 2/3.`;
    }
    novo();
  };

  // =========================================================================
  // 8. Aniversário
  // =========================================================================
  W.aniversario = el => {
    const { ctl, out, info } = caixa(el, 'Problema do aniversário');
    let n = 23, sim = null;
    const P = k => { let q = 1; for (let i = 0; i < k; i++) q *= (365 - i) / 365; return 1 - q; };
    slider(ctl, 'pessoas na sala', 2, 80, 1, n, v => { n = v; sim = null; desenhar(); }, v => v);
    botao(ctl, 'simular 2000 salas', () => {
      let hit = 0;
      for (let r = 0; r < 2000; r++) { const vis = new Set(); let rep = false; for (let i = 0; i < n; i++) { const d = Math.floor(365 * Math.random()); if (vis.has(d)) { rep = true; break; } vis.add(d); } hit += rep; }
      sim = hit / 2000; desenhar();
    });
    function desenhar() {
      const pts = range(1, 80).map(k => [k, P(k)]);
      out.innerHTML = grafico({ x0: 1, x1: 80, y0: 0, y1: 1, yticks: [0, 0.25, 0.5, 0.75, 1], xl: 'nº de pessoas', yl: 'P(alguém repete)' }, g =>
        hline(g, 0.5, 'var(--muted)', '50%') + linha(g, pts, 'var(--c1)', 2.5) +
        `<circle cx="${g.X(n)}" cy="${g.Y(P(n))}" r="6" style="fill:var(--c2)"/>` +
        (sim != null ? `<circle cx="${g.X(n)}" cy="${g.Y(sim)}" r="5" style="fill:none;stroke:var(--c3);stroke-width:2.5"/>` : ''));
      info.innerHTML = `Com <b>${n}</b> pessoas: P(pelo menos dois aniversários iguais) = <b>${pct(P(n))}</b>` +
        (sim != null ? ` · simulação: <b>${pct(sim)}</b> (círculo verde)` : '') + '. Surpresa: bastam 23 pessoas para passar de 50%.';
    }
    desenhar();
  };

  // =========================================================================
  // 9. Bayes: teste diagnóstico
  // =========================================================================
  W.bayes = (el, p) => {
    let prev = p.prevalencia ?? 0.01, sens = p.sensibilidade ?? 0.95, esp = p.especificidade ?? 0.9;
    const { ctl, out, info } = caixa(el, 'Regra de Bayes · teste diagnóstico em 1000 pessoas');
    slider(ctl, 'prevalência', -3, Math.log10(0.5), 0.01, Math.log10(prev), v => { prev = Math.pow(10, v); desenhar(); }, v => pct(Math.pow(10, v), 1));
    slider(ctl, 'sensibilidade P(+|doente)', 0.5, 1, 0.01, sens, v => { sens = v; desenhar(); }, v => pct(v, 0));
    slider(ctl, 'especificidade P(−|saudável)', 0.5, 1, 0.01, esp, v => { esp = v; desenhar(); }, v => pct(v, 0));
    function desenhar() {
      const N = 1000, D = Math.round(N * prev), VP = Math.round(D * sens), FN = D - VP, S = N - D, FP = Math.round(S * (1 - esp)), VN = S - FP;
      const tipos = [...Array(VP).fill('var(--c4)'), ...Array(FN).fill('var(--c5)'), ...Array(FP).fill('var(--c2)'), ...Array(VN).fill('var(--line)')];
      const cols = 50, t = 11;
      out.innerHTML = `<svg class="plot" viewBox="0 0 ${cols * t + 4} ${20 * t + 4}">${tipos.map((c, i) => `<rect x="${2 + (i % cols) * t}" y="${2 + Math.floor(i / cols) * t}" width="${t - 2}" height="${t - 2}" rx="2" style="fill:${c}"/>`).join('')}</svg>` +
        legenda([['var(--c4)', `doente e positivo: ${VP}`], ['var(--c5)', `doente e negativo: ${FN}`], ['var(--c2)', `saudável mas positivo: ${FP}`], ['var(--line)', `saudável e negativo: ${VN}`]]);
      const post = prev * sens / (prev * sens + (1 - prev) * (1 - esp));
      info.innerHTML = `Testaram positivo: <b>${VP + FP}</b> pessoas. Dessas, só <b>${VP}</b> estão doentes → <b>P(doente | +) ≈ ${pct(post)}</b>. ` +
        'Quando a doença é rara, os falsos positivos (laranja) podem ser mais numerosos que os verdadeiros.';
    }
    desenhar();
  };

  // =========================================================================
  // 10. Passeio aleatório / Browniano
  // =========================================================================
  W.passeio = (el, p) => {
    const bro = p.tipo === 'browniano';
    let n = bro ? 1000 : (p.passos || 100), k = p.caminhos || 5;
    const { ctl, out, info } = caixa(el, bro ? 'Movimento browniano · W(t) em [0, 1]' : 'Passeio aleatório simples · ±1 a cada passo');
    if (!bro) slider(ctl, 'passos', 10, 1000, 10, n, v => { n = v; desenhar(); }, v => v);
    slider(ctl, 'caminhos', 1, 20, 1, k, v => { k = v; desenhar(); }, v => v);
    botao(ctl, 'sortear de novo', () => desenhar());
    function desenhar() {
      const cams = range(1, k).map(() => {
        let x = 0; const pts = [[0, 0]];
        for (let i = 1; i <= n; i++) { x += bro ? M.randn() * Math.sqrt(1 / n) : (Math.random() < 0.5 ? 1 : -1); pts.push([bro ? i / n : i, x]); }
        return pts;
      });
      const T = bro ? 1 : n, lim = bro ? 3 : Math.max(3 * Math.sqrt(n), 5);
      const env = range(0, 100).map(i => { const t = T * i / 100; return [t, 2 * Math.sqrt(t)]; });
      out.innerHTML = grafico({ x0: 0, x1: T, y0: -lim, y1: lim, xl: bro ? 't' : 'passo n', yl: bro ? 'W(t)' : 'posição' }, g =>
        hline(g, 0, 'var(--muted)') + linha(g, env, 'var(--muted)', 1.2, true) + linha(g, env.map(([t, y]) => [t, -y]), 'var(--muted)', 1.2, true) +
        cams.map((c, j) => linha(g, c, CORES[j % 5], 1.5, false, 0.85)).join(''));
      info.innerHTML = bro ? 'Tracejado: ±2√t, onde ficam cerca de 95% dos caminhos em cada instante. Cada incremento W(t+Δ)−W(t) é Normal(0, Δ), independente do passado.' :
        `Tracejado: ±2√n. A média da posição é 0, mas o desvio-padrão cresce como √n (após ${n} passos: ≈ ${num(Math.sqrt(n), 1)}).`;
    }
    desenhar();
  };

  // =========================================================================
  // 11. Processo de Poisson
  // =========================================================================
  W.poisson = (el, p) => {
    let lam = p.lambda ?? 2;
    const T = 10;
    const { ctl, out, info } = caixa(el, 'Processo de Poisson · chegadas ao acaso no tempo');
    slider(ctl, 'λ (chegadas por unidade de tempo)', 0.2, 5, 0.1, lam, v => { lam = v; desenhar(); }, v => num(v, 1));
    botao(ctl, 'sortear de novo', () => desenhar());
    function desenhar() {
      const ch = []; let t = M.rexp(lam);
      while (t < T) { ch.push(t); t += M.rexp(lam); }
      const passos = [[0, 0]]; ch.forEach((c, i) => { passos.push([c, i]); passos.push([c, i + 1]); }); passos.push([T, ch.length]);
      const g1 = grafico({ x0: 0, x1: T, y0: 0, y1: Math.max(ch.length, 3) * 1.1, xl: 't', yl: 'N(t)' }, g =>
        linha(g, passos, 'var(--c1)', 2.2) + ch.map(c => `<circle cx="${g.X(c)}" cy="${g.h - g.m.b}" r="3.5" style="fill:var(--c2)"/>`).join(''));
      const R = 3000, cont = [];
      for (let r = 0; r < R; r++) { let k = 0, s = M.rexp(lam); while (s < 1) { k++; s += M.rexp(lam); } cont.push(k); }
      const kmax = Math.ceil(lam + 4 * Math.sqrt(lam) + 3), xs = range(0, kmax);
      const freq = xs.map(k => cont.filter(c => c === k).length / R), teo = xs.map(k => Math.exp(-lam + k * Math.log(lam) - M.lgamma(k + 1)));
      const g2 = grafico({ x0: -0.7, x1: kmax + 0.7, y0: 0, y1: Math.max(...freq, ...teo) * 1.15, h: 190, xticks: xs.length <= 20 ? xs : undefined, xl: 'chegadas em 1 unidade de tempo', yl: 'proporção' }, g =>
        barras(g, xs, freq, 'var(--c1)', 0.7) + xs.map((x, i) => `<circle cx="${g.X(x)}" cy="${g.Y(teo[i])}" r="4" style="fill:var(--c2)"/>`).join(''));
      out.innerHTML = g1 + g2 + legenda([['var(--c1)', 'simulação (3000 janelas)'], ['var(--c2)', `PMF Poisson(${num(lam, 1)})`]]);
      info.innerHTML = `Nesta realização: <b>${ch.length}</b> chegadas em [0, ${T}] (esperado λT = ${num(lam * T, 1)}). Os tempos entre chegadas são Exponenciais(λ), e a contagem numa janela de tamanho 1 é Poisson(λ).`;
    }
    desenhar();
  };

  // =========================================================================
  // 12. Cadeia de Markov
  // =========================================================================
  W.markov = (el, p) => {
    const E = p.estados || ['A', 'B', 'C'];
    const P = p.P || [[0.5, 0.3, 0.2], [0.2, 0.6, 0.2], [0.3, 0.3, 0.4]];
    const n = E.length;
    let ini = 0;
    const { ctl, out, info } = caixa(el, 'Cadeia de Markov · diagrama, evolução e simulação');
    selecao(ctl, 'começa em', E.map((e, i) => [i, e]), 0, v => { ini = +v; desenhar(); });
    botao(ctl, 'simular trajetória', () => desenhar());
    function diagrama() {
      const Wd = 420, Hd = n <= 2 ? 170 : 260, cx = Wd / 2, cy = Hd / 2, R = n <= 2 ? 110 : 90, r = 24;
      const pos = E.map((_, i) => n <= 2 ? [cx + (i ? R : -R), cy] : [cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / n)]);
      let s = `<svg class="plot" viewBox="-50 -60 ${Wd + 100} ${Hd + 120}" style="max-width:${Wd + 100}px;margin:auto"><defs><marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:var(--muted)"/></marker></defs>`;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const pr = P[i][j]; if (!(pr > 0)) continue;
        const [x1, y1] = pos[i], [x2, y2] = pos[j];
        if (i === j) {
          const ang = n <= 2 ? (i ? 0 : Math.PI) : Math.atan2(y1 - cy, x1 - cx);
          const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
          const ax = x1 + ux * r + vx * 10, ay = y1 + uy * r + vy * 10, bx = x1 + ux * r - vx * 10, by = y1 + uy * r - vy * 10;
          const c1x = ax + ux * 45 + vx * 25, c1y = ay + uy * 45 + vy * 25, c2x = bx + ux * 45 - vx * 25, c2y = by + uy * 45 - vy * 25;
          s += `<path d="M${ax},${ay} C${c1x},${c1y} ${c2x},${c2y} ${bx},${by}" style="fill:none;stroke:var(--muted);stroke-width:1.5" marker-end="url(#seta)"/>`;
          s += `<text x="${x1 + ux * (r + 46)}" y="${y1 + uy * (r + 46) + 4}" text-anchor="middle" style="fill:var(--fg);font-size:12px">${num(pr, 2)}</text>`;
        } else {
          const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, off = 18;
          const sx = x1 + ux * r + nx * 6, sy = y1 + uy * r + ny * 6, ex = x2 - ux * r + nx * 6, ey = y2 - uy * r + ny * 6;
          const mx = (sx + ex) / 2 + nx * off, my = (sy + ey) / 2 + ny * off;
          s += `<path d="M${sx},${sy} Q${mx},${my} ${ex},${ey}" style="fill:none;stroke:var(--muted);stroke-width:1.5" marker-end="url(#seta)"/>`;
          s += `<text x="${mx + nx * 8}" y="${my + ny * 8 + 4}" text-anchor="middle" style="fill:var(--fg);font-size:12px">${num(pr, 2)}</text>`;
        }
      }
      pos.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${CORES[i % 5]};opacity:.9"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:700">${E[i]}</text>`; });
      return s + '</svg>';
    }
    function desenhar() {
      const passos = 25;
      let pi = E.map((_, i) => i === ini ? 1 : 0); const hist = [pi];
      for (let t = 0; t < passos; t++) { pi = E.map((_, j) => pi.reduce((s, v, i) => s + v * P[i][j], 0)); hist.push(pi); }
      const g = grafico({ x0: 0, x1: passos, y0: 0, y1: 1, h: 200, yticks: [0, 0.5, 1], xl: 'passo n', yl: 'P(Xₙ = estado)' }, g =>
        E.map((_, j) => linha(g, hist.map((h, t) => [t, h[j]]), CORES[j % 5], 2.2)).join(''));
      let x = ini; const traj = [x]; const freq = new Array(n).fill(0);
      for (let t = 0; t < 20000; t++) {
        let u = Math.random(), j = 0; while (j < n - 1 && u > P[x][j]) { u -= P[x][j]; j++; }
        x = j; if (t < 39) traj.push(x); freq[x]++;
      }
      out.innerHTML = diagrama() + g + legenda(E.map((e, i) => [CORES[i % 5], e])) +
        `<div style="font-size:13px;margin-top:8px">Trajetória simulada (40 passos):</div><div class="chips">${traj.map(i => `<span style="background:${CORES[i % 5]}">${E[i]}</span>`).join('')}</div>`;
      info.innerHTML = `Após ${passos} passos: ${E.map((e, i) => `P(${e}) ≈ <b>${num(pi[i])}</b>`).join(' · ')}. ` +
        `Frequência em 20 000 passos simulados: ${E.map((e, i) => `${e}: <b>${num(freq[i] / 20000)}</b>`).join(' · ')}. Troque o estado inicial: se as curvas convergem para o mesmo lugar, isso é a distribuição limite.`;
    }
    desenhar();
  };

  // =========================================================================
  // 13. Dispersão (normal bivariada)
  // =========================================================================
  W.dispersao = (el, p) => {
    let rho = p.rho ?? 0.5;
    const { ctl, out, info } = caixa(el, 'Normal bivariada · nuvem de pontos com correlação ρ');
    slider(ctl, 'ρ', -1, 1, 0.01, rho, v => { rho = v; desenhar(); }, v => num(v, 2));
    botao(ctl, 'nova amostra', () => desenhar());
    function desenhar() {
      const N = 300, pts = range(1, N).map(() => { const z1 = M.randn(), z2 = M.randn(); return [z1, rho * z1 + Math.sqrt(1 - rho * rho) * z2]; });
      const mx = pts.reduce((s, q) => s + q[0], 0) / N, my = pts.reduce((s, q) => s + q[1], 0) / N;
      let sxy = 0, sxx = 0, syy = 0; pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
      const r = sxy / Math.sqrt(sxx * syy);
      out.innerHTML = grafico({ x0: -3.5, x1: 3.5, y0: -3.5, y1: 3.5, h: 380, w: 420, xl: 'X', yl: 'Y' }, g =>
        pts.map(([x, y]) => `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="2.6" style="fill:var(--c1);opacity:.55"/>`).join('') +
        linha(g, [[-3.5, -3.5 * rho], [3.5, 3.5 * rho]], 'var(--c2)', 2.5, true));
      info.innerHTML = `ρ teórico = <b>${num(rho, 2)}</b> · correlação amostral r = <b>${num(r, 3)}</b>. A reta tracejada y = ρx é a melhor previsão de Y a partir de X (as duas variáveis têm média 0 e variância 1).`;
    }
    desenhar();
  };

  // =========================================================================
  // 14. Intervalos de confiança
  // =========================================================================
  W.ic = (el, p) => {
    let n = p.n || 20, conf = p.confianca || 0.95;
    const mu = 50, sigma = 10;
    const { ctl, out, info } = caixa(el, 'Intervalos de confiança · 100 amostras de uma população com μ = 50, σ = 10');
    slider(ctl, 'n (tamanho de cada amostra)', 5, 100, 1, n, v => { n = v; desenhar(); }, v => v);
    selecao(ctl, 'confiança', [[0.8, '80%'], [0.9, '90%'], [0.95, '95%'], [0.99, '99%']], conf, v => { conf = +v; desenhar(); });
    botao(ctl, 'novas 100 amostras', () => desenhar());
    function desenhar() {
      const z = M.invPhi(1 - (1 - conf) / 2), meia = z * sigma / Math.sqrt(n);
      const ints = range(1, 100).map(() => { let s = 0; for (let i = 0; i < n; i++) s += mu + sigma * M.randn(); const m = s / n; return [m - meia, m + meia, m]; });
      const acertos = ints.filter(([a, b]) => a <= mu && mu <= b).length;
      out.innerHTML = grafico({ x0: 35, x1: 65, y0: 0, y1: 101, h: 360, yticks: [], xl: 'valor' }, g =>
        vline(g, mu, 'var(--fg)', 'μ = 50', false) +
        ints.map(([a, b, m], i) => { const ok = a <= mu && mu <= b, c = ok ? 'var(--c1)' : 'var(--erro)';
          return `<line x1="${g.X(a)}" x2="${g.X(b)}" y1="${g.Y(i + 1)}" y2="${g.Y(i + 1)}" style="stroke:${c};stroke-width:${ok ? 1.6 : 2.4}"/><circle cx="${g.X(m)}" cy="${g.Y(i + 1)}" r="1.8" style="fill:${c}"/>`; }).join(''));
      info.innerHTML = `<b>${acertos} de 100</b> intervalos contêm μ (esperado ≈ ${Math.round(conf * 100)}). Em vermelho, os que erraram. Cada intervalo: x̄ ± ${num(z, 3)}·σ/√n = x̄ ± ${num(meia, 2)}. Aumente n e veja os intervalos encurtarem.`;
    }
    desenhar();
  };

  // =========================================================================
  // 15. Teste de hipóteses
  // =========================================================================
  W.teste = (el, p) => {
    let alfa = p.alfa ?? 0.05, lado = p.lado || 'bilateral', z = 1.5;
    const { ctl, out, info } = caixa(el, 'Teste de hipóteses · estatística Z sob H₀ ~ Normal(0, 1)');
    slider(ctl, 'α', 0.01, 0.2, 0.01, alfa, v => { alfa = v; desenhar(); }, v => num(v, 2));
    selecao(ctl, 'tipo', [['bilateral', 'bilateral (≠)'], ['direita', 'unilateral à direita (>)'], ['esquerda', 'unilateral à esquerda (<)']], lado, v => { lado = v; desenhar(); });
    slider(ctl, 'z observado', -4, 4, 0.01, z, v => { z = v; desenhar(); }, v => num(v, 2));
    function desenhar() {
      const c = lado === 'bilateral' ? M.invPhi(1 - alfa / 2) : M.invPhi(1 - alfa);
      const pv = lado === 'bilateral' ? 2 * (1 - M.Phi(Math.abs(z))) : lado === 'direita' ? 1 - M.Phi(z) : M.Phi(z);
      const rejeita = pv < alfa;
      const pts = range(0, 400).map(i => { const x = -4 + 8 * i / 400; return [x, M.phi(x)]; });
      const seg = (a, b) => pts.filter(([x]) => x >= a && x <= b);
      out.innerHTML = grafico({ x0: -4, x1: 4, y0: 0, y1: 0.45, xl: 'z', yl: 'densidade sob H₀' }, g => {
        let r = '';
        if (lado !== 'esquerda') r += area(g, seg(c, 4), 'var(--erro)', 0.35);
        if (lado === 'esquerda') r += area(g, seg(-4, -c), 'var(--erro)', 0.35);
        if (lado === 'bilateral') r += area(g, seg(-4, -c), 'var(--erro)', 0.35);
        const pz = Math.abs(z);
        if (lado === 'bilateral') r += area(g, seg(pz, 4), 'var(--c1)', 0.35) + area(g, seg(-4, -pz), 'var(--c1)', 0.35);
        else if (lado === 'direita') r += area(g, seg(z, 4), 'var(--c1)', 0.35);
        else r += area(g, seg(-4, z), 'var(--c1)', 0.35);
        return r + linha(g, pts, 'var(--fg)', 2) + vline(g, z, 'var(--c1)', 'z obs', false);
      }) + legenda([['var(--erro)', `região crítica (área α = ${num(alfa, 2)})`], ['var(--c1)', `p-valor (área além do observado) = ${num(pv, 4)}`]]);
      info.innerHTML = `Valor crítico: <b>${lado === 'bilateral' ? '±' : lado === 'esquerda' ? '−' : ''}${num(c, 3)}</b>. p-valor = <b>${num(pv, 4)}</b> → ` +
        (rejeita ? '<b style="color:var(--erro)">rejeita H₀</b> (p &lt; α: o z caiu na região crítica).' : '<b>não rejeita H₀</b> (p ≥ α).');
    }
    desenhar();
  };

  // =========================================================================
  // 16. Regressão linear
  // =========================================================================
  W.regressao = (el, p) => {
    let sig = p.ruido ?? 1, residuos = true;
    const { ctl, out, info } = caixa(el, 'Regressão linear · reta de mínimos quadrados');
    slider(ctl, 'ruído σ', 0, 4, 0.1, sig, v => { sig = v; desenhar(); }, v => num(v, 1));
    caixaMarcar(ctl, 'mostrar resíduos', residuos, v => { residuos = v; desenhar(); });
    botao(ctl, 'nova amostra', () => desenhar());
    function desenhar() {
      const b0 = 2, b1 = 0.7, N = 25;
      const pts = range(1, N).map(() => { const x = 10 * Math.random(); return [x, b0 + b1 * x + sig * M.randn()]; });
      const mx = pts.reduce((s, q) => s + q[0], 0) / N, my = pts.reduce((s, q) => s + q[1], 0) / N;
      let sxy = 0, sxx = 0, syy = 0; pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
      const c1 = sxy / sxx, c0 = my - c1 * mx;
      const sqr = pts.reduce((s, [x, y]) => s + (y - c0 - c1 * x) ** 2, 0), r2 = syy ? 1 - sqr / syy : 1;
      out.innerHTML = grafico({ x0: 0, x1: 10, y0: Math.min(-2, ...pts.map(q => q[1])), y1: Math.max(12, ...pts.map(q => q[1])), xl: 'x', yl: 'y' }, g =>
        (residuos ? pts.map(([x, y]) => `<line x1="${g.X(x)}" x2="${g.X(x)}" y1="${g.Y(y)}" y2="${g.Y(c0 + c1 * x)}" style="stroke:var(--c4);stroke-width:1.2"/>`).join('') : '') +
        linha(g, [[0, b0], [10, b0 + 10 * b1]], 'var(--muted)', 1.5, true) + linha(g, [[0, c0], [10, c0 + 10 * c1]], 'var(--c2)', 2.5) +
        pts.map(([x, y]) => `<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="4" style="fill:var(--c1)"/>`).join('')) +
        legenda([['var(--c2)', 'reta ajustada'], ['var(--muted)', 'reta verdadeira y = 2 + 0,7x'], ['var(--c4)', 'resíduos']]);
      info.innerHTML = `β̂₀ = <b>${num(c0, 3)}</b> · β̂₁ = <b>${num(c1, 3)}</b> · R² = <b>${num(r2, 3)}</b>. A reta escolhida é a que minimiza a soma dos quadrados dos resíduos (traços vermelhos). Mais ruído → estimativas mais instáveis e R² menor.`;
    }
    desenhar();
  };

  // =========================================================================
  // 17. Estimador: viés da variância amostral
  // =========================================================================
  W.estimador = (el, p) => {
    let n = p.n || 5;
    const { ctl, out, info } = caixa(el, 'Viés · variância amostral dividindo por n vs n − 1 (população com σ² = 1)');
    slider(ctl, 'n (tamanho da amostra)', 2, 30, 1, n, v => { n = v; desenhar(); }, v => v);
    botao(ctl, 'sortear de novo', () => desenhar());
    function desenhar() {
      const R = 4000, a = [], b = [];
      for (let r = 0; r < R; r++) { const x = range(1, n).map(M.randn), m = x.reduce((s, v) => s + v, 0) / n, ss = x.reduce((s, v) => s + (v - m) ** 2, 0); a.push(ss / (n - 1)); b.push(ss / n); }
      const ma = a.reduce((s, v) => s + v, 0) / R, mb = b.reduce((s, v) => s + v, 0) / R;
      const ha = histograma(a, 0, 3, 45), hb = histograma(b, 0, 3, 45);
      const ymax = Math.max(...ha.dens, ...hb.dens) * 1.1;
      out.innerHTML = grafico({ x0: 0, x1: 3, y0: 0, y1: ymax, xl: 'estimativa de σ²' }, g =>
        barras(g, hb.xs, hb.dens, 'var(--c2)', hb.h * 0.9).replace(/style="fill:var\(--c2\)"/g, 'style="fill:var(--c2);opacity:.55"') +
        barras(g, ha.xs, ha.dens, 'var(--c1)', ha.h * 0.9).replace(/style="fill:var\(--c1\)"/g, 'style="fill:var(--c1);opacity:.45"') +
        vline(g, 1, 'var(--fg)', 'σ² = 1', false) + vline(g, ma, 'var(--c1)') + vline(g, mb, 'var(--c2)')) +
        legenda([['var(--c1)', `S² (÷ n−1): média ${num(ma)}`], ['var(--c2)', `÷ n: média ${num(mb)} ≈ (n−1)/n = ${num((n - 1) / n)}`]]);
      info.innerHTML = 'Dividir por n subestima σ² em média (é viesado). Dividir por n − 1 corrige isso. A diferença some quando n cresce.';
    }
    desenhar();
  };

  // =========================================================================
  // 18. Verossimilhança
  // =========================================================================
  W.verossimilhanca = (el, p) => {
    const bern = p.modelo !== 'exponencial';
    let real = bern ? 0.3 : 1.5, n = 20, dados = [], theta = bern ? 0.5 : 1;
    const { ctl, out, info } = caixa(el, bern ? 'Verossimilhança · Bernoulli(θ)' : 'Verossimilhança · Exponencial(λ)');
    slider(ctl, bern ? 'θ verdadeiro' : 'λ verdadeiro', bern ? 0.05 : 0.2, bern ? 0.95 : 3, 0.05, real, v => { real = v; gerar(); }, v => num(v, 2));
    slider(ctl, 'n', 1, 200, 1, n, v => { n = v; gerar(); }, v => v);
    slider(ctl, bern ? 'θ testado' : 'λ testado', bern ? 0.01 : 0.05, bern ? 0.99 : 5, 0.01, theta, v => { theta = v; desenhar(); }, v => num(v, 2));
    botao(ctl, 'nova amostra', () => gerar());
    function gerar() { dados = range(1, n).map(() => bern ? (Math.random() < real ? 1 : 0) : M.rexp(real)); desenhar(); }
    function desenhar() {
      const S = dados.reduce((s, v) => s + v, 0);
      const ll = t => bern ? S * Math.log(t) + (n - S) * Math.log(1 - t) : n * Math.log(t) - t * S;
      const est = bern ? S / n : n / S;
      const x0 = bern ? 0.005 : 0.02, x1 = bern ? 0.995 : 5;
      const pts = range(0, 400).map(i => { const t = x0 + (x1 - x0) * i / 400; return [t, ll(t)]; });
      const mx = Math.max(...pts.map(q => q[1]).filter(isFinite), ll(Math.min(Math.max(est, x0), x1)));
      const L = pts.map(([t, v]) => [t, Math.exp(v - mx)]);
      out.innerHTML = grafico({ x0: bern ? 0 : 0, x1, y0: 0, y1: 1.1, yticks: [0, 0.5, 1], xl: bern ? 'θ' : 'λ', yl: 'L(θ) relativa' }, g =>
        linha(g, L, 'var(--c1)', 2.5) + vline(g, est, 'var(--c2)', 'EMV', false) + vline(g, real, 'var(--muted)', 'verdadeiro') +
        `<circle cx="${g.X(theta)}" cy="${g.Y(Math.exp(ll(theta) - mx))}" r="6" style="fill:var(--c3)"/>`);
      info.innerHTML = (bern ? `Dados: <b>${S}</b> sucessos em <b>${n}</b> tentativas → EMV θ̂ = k/n = <b>${num(est, 3)}</b>.` :
        `Dados: n = <b>${n}</b>, soma = <b>${num(S, 2)}</b> → EMV λ̂ = n/Σxᵢ = <b>${num(est, 3)}</b>.`) +
        ` O ponto verde mostra a verossimilhança do valor testado: ela é máxima no EMV. Aumente n e veja a curva ficar mais estreita.`;
    }
    gerar();
  };

  // =========================================================================
  // 19. Posterior Beta-Binomial
  // =========================================================================
  W.posterior = (el, p) => {
    let a = p.alfa ?? 1, b = p.beta ?? 1, n = p.n ?? 10, s = p.sucessos ?? 7;
    const { ctl, out, info } = caixa(el, 'Inferência bayesiana · priori Beta + dados binomiais = posteriori Beta');
    slider(ctl, 'α (priori)', 0.5, 20, 0.5, a, v => { a = v; desenhar(); }, v => num(v, 1));
    slider(ctl, 'β (priori)', 0.5, 20, 0.5, b, v => { b = v; desenhar(); }, v => num(v, 1));
    const sn = slider(ctl, 'n (tentativas)', 0, 100, 1, n, v => { n = v; if (s > n) { s = n; ss.set(s); } desenhar(); }, v => v);
    const ss = slider(ctl, 'sucessos', 0, 100, 1, s, v => { s = Math.min(v, n); ss.set(s); desenhar(); }, v => v);
    const beta = (x, al, be) => (x <= 0 || x >= 1) ? 0 : Math.exp((al - 1) * Math.log(x) + (be - 1) * Math.log(1 - x) + M.lgamma(al + be) - M.lgamma(al) - M.lgamma(be));
    function desenhar() {
      const A = a + s, B = b + n - s, N = 500;
      const xs = range(1, N - 1).map(i => i / N);
      const pri = xs.map(x => [x, beta(x, a, b)]), pos = xs.map(x => [x, beta(x, A, B)]);
      let acc = 0; const cdf = pos.map(([, y]) => (acc += y / N));
      const lo = xs[cdf.findIndex(c => c >= 0.025)] ?? 0, hi = xs[cdf.findIndex(c => c >= 0.975)] ?? 1;
      const vals = [...pri, ...pos].map(q => q[1]).filter(isFinite).sort((u, v) => u - v);
      const ymax = Math.min(vals[vals.length - 1], vals[Math.floor(vals.length * 0.985)] * 1.6) * 1.1 || 1;
      const media = A / (A + B), map = (A > 1 && B > 1) ? (A - 1) / (A + B - 2) : (A <= 1 ? 0 : 1);
      out.innerHTML = grafico({ x0: 0, x1: 1, y0: 0, y1: ymax, xl: 'θ', yl: 'densidade' }, g =>
        area(g, pos.filter(([x]) => x >= lo && x <= hi).map(([x, y]) => [x, Math.min(y, ymax)]), 'var(--c1)', 0.2) +
        linha(g, pri.map(([x, y]) => [x, Math.min(y, ymax)]), 'var(--muted)', 2, true) + linha(g, pos.map(([x, y]) => [x, Math.min(y, ymax)]), 'var(--c1)', 2.5) +
        vline(g, map, 'var(--c2)', 'MAP') + vline(g, media, 'var(--c3)')) +
        legenda([['var(--muted)', `priori Beta(${num(a, 1)}, ${num(b, 1)})`], ['var(--c1)', `posteriori Beta(${num(A, 1)}, ${num(B, 1)})`], ['var(--c3)', 'média posterior'], ['var(--c2)', 'MAP (moda)']]);
      info.innerHTML = `Média posterior (estimador MMSE) = <b>${num(media)}</b> · MAP = <b>${num(map)}</b> · intervalo de credibilidade 95% ≈ <b>[${num(lo)}, ${num(hi)}]</b> (área azul). ` +
        'Com poucos dados a priori pesa muito; com muitos dados, a posteriori fica estreita em torno de s/n.';
    }
    desenhar();
  };

  // =========================================================================
  // 20. Desigualdades de Markov e Chebyshev
  // =========================================================================
  const DESIG = {
    exponencial: { nome: 'Exponencial(1)', E: 1, sd: 1, cauda: a => Math.exp(-a), dev: k => Math.exp(-(1 + k)) + (k < 1 ? 1 - Math.exp(-(1 - k)) : 0), mk: 'X' },
    uniforme: { nome: 'Uniforme(0, 1)', E: 0.5, sd: 1 / Math.sqrt(12), cauda: a => Math.max(0, Math.min(1, 1 - a)), dev: k => Math.max(0, 1 - 2 * k / Math.sqrt(12)), mk: 'X' },
    normal: { nome: 'Normal(0, 1)', E: Math.sqrt(2 / Math.PI), sd: 1, cauda: a => 2 * (1 - M.Phi(a)), dev: k => 2 * (1 - M.Phi(k)), mk: '|X|' },
  };
  W.desigualdades = (el, p) => {
    let d = DESIG[p.dist] ? p.dist : 'exponencial', modo = 'markov', a = 2;
    const { ctl, out, info } = caixa(el, 'Cotas de probabilidade · cota vs valor exato');
    selecao(ctl, 'distribuição', Object.keys(DESIG).map(k => [k, DESIG[k].nome]), d, v => { d = v; desenhar(); });
    selecao(ctl, 'desigualdade', [['markov', 'Markov'], ['chebyshev', 'Chebyshev']], modo, v => { modo = v; desenhar(); });
    slider(ctl, 'a (ou k)', 0.2, 5, 0.05, a, v => { a = v; desenhar(); }, v => num(v, 2));
    function desenhar() {
      const D = DESIG[d], mk = modo === 'markov';
      const xs = range(0, 300).map(i => 0.2 + 4.8 * i / 300);
      const ex = xs.map(x => [x, mk ? D.cauda(x) : D.dev(x)]), cota = xs.map(x => [x, Math.min(1.05, mk ? D.E / x : 1 / (x * x))]);
      out.innerHTML = grafico({ x0: 0, x1: 5, y0: 0, y1: 1.05, yticks: [0, 0.25, 0.5, 0.75, 1], xl: mk ? 'a' : 'k (em desvios-padrão)', yl: 'probabilidade' }, g =>
        linha(g, cota, 'var(--c2)', 2.5, true) + linha(g, ex, 'var(--c1)', 2.5) + vline(g, a, 'var(--muted)')) +
        legenda([['var(--c2)', mk ? `cota de Markov E[${D.mk}]/a` : 'cota de Chebyshev 1/k²'], ['var(--c1)', mk ? `exato P(${D.mk} ≥ a)` : 'exato P(|X − μ| ≥ kσ)']]);
      const ve = mk ? D.cauda(a) : D.dev(a), vc = mk ? D.E / a : 1 / (a * a);
      info.innerHTML = `Em ${mk ? 'a' : 'k'} = <b>${num(a, 2)}</b>: exato = <b>${num(ve, 4)}</b>, cota = <b>${num(vc, 4)}</b>. A cota fica sempre acima do valor exato: ela é garantida, mas costuma ser folgada.` +
        (d === 'normal' && mk ? ' (Markov exige variável não negativa, por isso usamos |X|.)' : '');
    }
    desenhar();
  };

  // =========================================================================
  // 21. Processos aleatórios
  // =========================================================================
  W.processo = (el, p) => {
    let tipo = ['cosseno', 'ruido-branco', 'ar1', 'browniano'].includes(p.tipo) ? p.tipo : 'cosseno', k = 4, aa = 0.8;
    const nomes = { cosseno: 'X(t) = cos(2πt + Θ), Θ ~ Uniforme(0, 2π)', 'ruido-branco': 'Ruído branco gaussiano: Xₙ ~ N(0, 1) independentes', ar1: 'AR(1): Xₙ = a·Xₙ₋₁ + Wₙ', browniano: 'Movimento browniano W(t)' };
    const { ctl, out, info } = caixa(el, 'Processo aleatório · cada curva é uma realização');
    if (!p.tipo) selecao(ctl, 'processo', Object.keys(nomes).map(t => [t, t]), tipo, v => { tipo = v; montarCtl(); desenhar(); });
    const extra = document.createElement('span'); ctl.appendChild(extra);
    slider(ctl, 'realizações', 1, 10, 1, k, v => { k = v; desenhar(); }, v => v);
    botao(ctl, 'sortear de novo', () => desenhar());
    function montarCtl() { extra.innerHTML = ''; if (tipo === 'ar1') slider(extra, 'a', -0.95, 0.95, 0.05, aa, v => { aa = v; desenhar(); }, v => num(v, 2)); }
    function realizacao() {
      if (tipo === 'cosseno') { const th = 2 * Math.PI * Math.random(); return range(0, 200).map(i => { const t = 2 * i / 200; return [t, Math.cos(2 * Math.PI * t + th)]; }); }
      if (tipo === 'ruido-branco') return range(0, 60).map(i => [i, M.randn()]);
      if (tipo === 'ar1') { let x = M.randn() / Math.sqrt(1 - aa * aa); return range(0, 100).map(i => { if (i) x = aa * x + M.randn(); return [i, x]; }); }
      let w = 0; return range(0, 300).map(i => { if (i) w += M.randn() * Math.sqrt(1 / 300); return [i / 300, w]; });
    }
    function desenhar() {
      const rs = range(1, k).map(realizacao), muitas = range(1, 300).map(realizacao);
      const media = muitas[0].map(([t], i) => [t, muitas.reduce((s, r) => s + r[i][1], 0) / muitas.length]);
      const ys = rs.flat().map(q => q[1]), lim = Math.max(2, ...ys.map(Math.abs)) * 1.1;
      const T = rs[0][rs[0].length - 1][0];
      let s = grafico({ x0: 0, x1: T, y0: -lim, y1: lim, xl: tipo.includes('ruido') || tipo === 'ar1' ? 'n' : 't', yl: 'X' }, g =>
        hline(g, 0, 'var(--muted)') + rs.map((r, j) => tipo === 'ruido-branco'
          ? r.map(([t, y]) => `<circle cx="${g.X(t)}" cy="${g.Y(y)}" r="2.5" style="fill:${CORES[j % 5]};opacity:.8"/>`).join('')
          : linha(g, r, CORES[j % 5], 1.6, false, 0.85)).join('') + linha(g, media, 'var(--fg)', 2.5, true));
      if (tipo === 'ar1' || tipo === 'ruido-branco') {
        const lags = range(0, 15), rho = lags.map(l => tipo === 'ar1' ? Math.pow(aa, l) : (l ? 0 : 1));
        s += grafico({ x0: -0.7, x1: 15.7, y0: -1, y1: 1, h: 150, xticks: lags, yticks: [-1, 0, 1], xl: 'defasagem τ', yl: 'correlação R(τ)/R(0)' }, g => barras(g, lags, rho.map(v => Math.max(v, 0)), 'var(--c3)', 0.5) +
          lags.map((l, i) => rho[i] < 0 ? `<rect x="${g.X(l - 0.25)}" y="${g.Y(0)}" width="${g.X(0.5) - g.X(0)}" height="${g.Y(rho[i]) - g.Y(0)}" style="fill:var(--c4)"/>` : '').join(''));
      }
      out.innerHTML = s;
      info.innerHTML = `<b>${nomes[tipo]}</b>. Tracejado preto: média do conjunto (300 realizações), uma estimativa de μ(t) = E[X(t)].` +
        (tipo === 'cosseno' ? ' A média é 0 em todo t e a autocorrelação depende só de τ: processo estacionário no sentido amplo.' :
          tipo === 'ar1' ? ' Abaixo, a autocorrelação teórica aᵗ: a "memória" decai geometricamente.' :
            tipo === 'browniano' ? ' A média é 0, mas a variância cresce com t: não é estacionário.' : ' Valores em instantes diferentes são não correlacionados.');
    }
    montarCtl(); desenhar();
  };

  // =========================================================================
  // 22–26. Visuais genéricos: funcao, edo, roc, poder, tri
  // =========================================================================
  const MATH = 'const {exp,log,log10,log2,sin,cos,tan,asin,acos,atan,sinh,cosh,tanh,sqrt,cbrt,abs,pow,min,max,floor,ceil,round,sign,PI,E}=Math; const ln=Math.log;';
  // ^ vira **. Em JS, "-x**2" é erro de sintaxe; o menos unário vira "-1*" (= -(x²)). Expoente negativo (2^-x) fica como está.
  const paraJS = expr => String(expr).replace(/(^|[(,*\/+\-=?:])(\s*)-(?=\s*[\w.(])/g, '$1$2-1*').replace(/\^/g, '**');
  const compilar = (expr, vars) => new Function(...vars, MATH + 'return (' + paraJS(expr) + ');');
  // sliders a partir de {nome: [min, max, passo, valor]} ou {nome: valor fixo}
  function controlesParams(ctl, par, q, cb, rot = k => k) {
    Object.entries(par || {}).forEach(([k, v]) => {
      if (Array.isArray(v)) { q[k] = v[3] ?? v[0]; slider(ctl, rot(k), v[0], v[1], v[2], q[k], x => { q[k] = x; cb(); }, x => num(x, 3)); }
      else q[k] = v;
    });
  }
  // divide uma curva em trechos contínuos (pula NaN/∞ e saltos para fora da janela)
  function trechos(pts, y0, y1) {
    const out = []; let cur = [];
    const marg = (y1 - y0) * 2;
    pts.forEach(([x, y]) => {
      if (isFinite(y) && y > y0 - marg && y < y1 + marg) cur.push([x, y]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    });
    if (cur.length > 1) out.push(cur);
    return out;
  }
  function faixaAuto(vals, incluirZero) {
    const f = vals.filter(isFinite).sort((a, b) => a - b);
    if (!f.length) return [0, 1];
    let lo = f[Math.floor(f.length * 0.01)], hi = f[Math.ceil(f.length * 0.99) - 1];
    if (f[0] > lo - (hi - lo) * 0.5) lo = f[0];
    if (f[f.length - 1] < hi + (hi - lo) * 0.5) hi = f[f.length - 1];
    if (incluirZero) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.08;
    return [lo - (incluirZero && lo === 0 ? 0 : pad), hi + pad];
  }
  // marcações de eixo log: potências de 10; se a faixa for curta, também 2× e 5× (1–2–5 por década)
  const ticksLog = (a, b) => {
    const pot = []; for (let k = Math.ceil(a - 1e-9); k <= Math.floor(b + 1e-9); k++) pot.push(k);
    if (pot.length >= 3) return pot;
    const r = []; for (let k = Math.floor(a); k <= Math.ceil(b); k++) [1, 2, 5].forEach(m => { const t = k + Math.log10(m); if (t >= a - 1e-9 && t <= b + 1e-9) r.push(t); });
    return r.length >= 2 ? r : ticks(a, b, 4);
  };
  const fmtPot = k => { const v = Math.pow(10, k); return num(v, v < 1 ? Math.min(8, 1 - Math.floor(Math.log10(v))) : 2); };

  W.funcao = (el, p) => {
    const exprs = [].concat(p.expr || 'x');
    const nomes = [].concat(p.rotulos || exprs.map(e => 'y = ' + e));
    const q = {};
    const { ctl, out, info } = caixa(el, p.titulo || 'Gráfico de função · mexa nos parâmetros');
    controlesParams(ctl, p.params, q, () => desenhar());
    const ks = Object.keys(q);
    const fs = exprs.map(e => compilar(e, ['x', ...ks]));
    const [x0, x1] = p.x || [-5, 5];
    let escala = p.escala || 'linear';
    if (p.escalas) selecao(ctl, 'escala', [['linear', 'linear'], ['semilog', 'semi-log (y em log)'], ['loglog', 'log-log']], escala, v => { escala = v; desenhar(); });
    let xd = p.derivada == null || p.derivada === false ? null : (typeof p.derivada === 'number' ? p.derivada : (x0 + x1) / 2);
    if (xd != null) slider(ctl, 'x₀ (tangente)', x0, x1, nice((x1 - x0) / 400), xd, v => { xd = v; desenhar(); }, v => num(v, 2));
    let ar = Array.isArray(p.area) ? [...p.area] : null;
    if (ar) {
      slider(ctl, 'de a =', x0, x1, nice((x1 - x0) / 400), ar[0], v => { ar[0] = v; desenhar(); }, v => num(v, 2));
      slider(ctl, 'até b =', x0, x1, nice((x1 - x0) / 400), ar[1], v => { ar[1] = v; desenhar(); }, v => num(v, 2));
    }
    const avaliar = (f, x) => { try { return f(x, ...ks.map(k => q[k])); } catch { return NaN; } };
    function desenhar() {
      const logx = escala === 'loglog', logy = escala !== 'linear';
      const N = 500;
      const xs = range(0, N).map(i => logx && x0 > 0 ? x0 * Math.pow(x1 / x0, i / N) : x0 + (x1 - x0) * i / N);
      const tx = x => logx ? Math.log10(x) : x, ty = y => logy ? (y > 0 ? Math.log10(y) : NaN) : y;
      const curvas = fs.map(f => xs.map(x => [tx(x), ty(avaliar(f, x))]));
      let [ya, yb] = p.y ? (logy ? p.y.map(v => Math.log10(Math.max(v, 1e-300))) : p.y) : faixaAuto(curvas.flat().map(c => c[1]), !logy);
      const X0 = tx(logx ? Math.max(x0, 1e-12) : x0), X1 = tx(x1);
      let extra = '', txt = '';
      const f0 = fs[0];
      if (xd != null) {
        const h = Math.max(1e-6, Math.abs(xd) * 1e-5), y = avaliar(f0, xd), m = (avaliar(f0, xd + h) - avaliar(f0, xd - h)) / (2 * h);
        txt += ` · em x₀ = <b>${num(xd, 3)}</b>: f(x₀) = <b>${num(y, 4)}</b>, derivada f′(x₀) = <b>${num(m, 4)}</b>, elasticidade x·f′/f = <b>${num(xd * m / y, 3)}</b>`;
        extra = { y, m };
      }
      let integral = null;
      if (ar) { const a = Math.min(...ar), b = Math.max(...ar); integral = M.integral(x => avaliar(f0, x), a, b, 4000); txt += ` · área ∫ de ${num(a, 2)} a ${num(b, 2)} = <b>${num(integral, 4)}</b>`; }
      out.innerHTML = grafico({ x0: X0, x1: X1, y0: ya, y1: yb, xl: p.xl || 'x', yl: p.yl || 'y',
        xticks: logx ? ticksLog(X0, X1) : undefined, xfmt: logx ? fmtPot : undefined,
        yticks: logy ? ticksLog(ya, yb) : undefined, yfmt: logy ? fmtPot : undefined }, g => {
        let r = '';
        if (!logy && ya < 0 && yb > 0) r += hline(g, 0, 'var(--muted)');
        if (ar && !logx && !logy) { const a = Math.min(...ar), b = Math.max(...ar); r += area(g, curvas[0].filter(([x, y]) => x >= a && x <= b && isFinite(y)), 'var(--c2)', 0.3); }
        curvas.forEach((c, j) => trechos(c, ya, yb).forEach(t => { r += linha(g, t, CORES[j % 5], 2.5); }));
        if (extra && extra.m != null && isFinite(extra.y)) {
          if (!logx && !logy) r += linha(g, [[x0, extra.y + extra.m * (x0 - xd)], [x1, extra.y + extra.m * (x1 - xd)]], 'var(--c4)', 1.6, true);
          r += `<circle cx="${g.X(tx(xd))}" cy="${g.Y(ty(extra.y))}" r="5" style="fill:var(--c4)"/>`;
        }
        return r;
      }) + (exprs.length > 1 || p.rotulos ? legenda(nomes.map((n, j) => [CORES[j % 5], n])) : '');
      info.innerHTML = (p.info || '') + txt.replace(/^ · /, p.info ? ' · ' : '');
    }
    desenhar();
  };

  W.edo = (el, p) => {
    const vars = Object.keys(p.eqs || { y: 'y' });
    const q = {}, ini = {};
    const { ctl, out, info } = caixa(el, p.titulo || (p.discreto ? 'Modelo de recorrência · mexa nos parâmetros' : 'Equação diferencial · mexa nos parâmetros'));
    controlesParams(ctl, p.params, q, () => desenhar());
    controlesParams(ctl, p.inicial, ini, () => desenhar(), k => `${k}(0)`);
    vars.forEach(v => { if (ini[v] == null) ini[v] = 0; });
    const ks = Object.keys(q);
    const fs = vars.map(v => compilar(p.eqs[v], ['t', ...vars, ...ks]));
    const [t0, t1] = p.t || [0, 50];
    const mostrar = p.mostrar || vars;
    function simular() {
      const pv = ks.map(k => q[k]);
      let y = vars.map(v => ini[v]);
      const res = [[t0, ...y]];
      const F = (t, yy) => fs.map(f => { try { return f(t, ...yy, ...pv); } catch { return NaN; } });
      if (p.discreto) {
        for (let t = t0; t < t1; t++) { y = F(t, y); res.push([t + 1, ...y]); if (!y.every(isFinite)) break; }
      } else {
        const N = 800, h = (t1 - t0) / N;
        for (let i = 0; i < N; i++) {
          const t = t0 + i * h;
          const k1 = F(t, y), k2 = F(t + h / 2, y.map((v, j) => v + h / 2 * k1[j])), k3 = F(t + h / 2, y.map((v, j) => v + h / 2 * k2[j])), k4 = F(t + h, y.map((v, j) => v + h * k3[j]));
          y = y.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
          res.push([t + h, ...y]);
          if (!y.every(isFinite)) break;
        }
      }
      return res;
    }
    function desenhar() {
      const res = simular();
      const idx = mostrar.map(v => vars.indexOf(v) + 1);
      const [ya, yb] = p.y || faixaAuto(res.flatMap(r => idx.map(i => r[i])), true);
      let s = grafico({ x0: t0, x1: t1, y0: ya, y1: yb, xl: p.xl || 't', yl: p.yl || '' }, g =>
        idx.map((i, j) => p.discreto
          ? linha(g, res.map(r => [r[0], r[i]]), CORES[j % 5], 1.2, false, 0.5) + res.map(r => `<circle cx="${g.X(r[0])}" cy="${g.Y(r[i])}" r="${res.length > 80 ? 1.8 : 3}" style="fill:${CORES[j % 5]}"/>`).join('')
          : trechos(res.map(r => [r[0], r[i]]), ya, yb).map(t => linha(g, t, CORES[j % 5], 2.5)).join('')).join(''));
      if (mostrar.length > 1 || p.rotulos) s += legenda(mostrar.map((v, j) => [CORES[j % 5], (p.rotulos || {})[v] || v]));
      if (p.fase) {
        const [a, b] = p.fase.map(v => vars.indexOf(v) + 1);
        const [xa, xb] = faixaAuto(res.map(r => r[a]), true), [ya2, yb2] = faixaAuto(res.map(r => r[b]), true);
        s += grafico({ x0: xa, x1: xb, y0: ya2, y1: yb2, h: 260, xl: p.fase[0], yl: p.fase[1] }, g =>
          linha(g, res.map(r => [r[a], r[b]]), 'var(--c5)', 2) + `<circle cx="${g.X(res[0][a])}" cy="${g.Y(res[0][b])}" r="5" style="fill:var(--c3)"/>`);
      }
      out.innerHTML = s;
      const fim = res[res.length - 1];
      info.innerHTML = (p.info ? p.info + ' · ' : '') + `em t = ${num(fim[0], 2)}: ` + mostrar.map(v => `${v} ≈ <b>${num(fim[vars.indexOf(v) + 1], 4)}</b>`).join(' · ');
    }
    desenhar();
  };

  W.roc = (el, p) => {
    let d = p.d ?? 1.5, corte = p.corte ?? (p.d ?? 1.5) / 2, prev = p.prevalencia ?? 0.1;
    const { ctl, out, info } = caixa(el, 'Teste diagnóstico · ponto de corte, sensibilidade, especificidade e curva ROC');
    slider(ctl, 'separação d entre grupos', 0, 4, 0.05, d, v => { d = v; desenhar(); }, v => num(v, 2));
    slider(ctl, 'ponto de corte', -3, 7, 0.05, corte, v => { corte = v; desenhar(); }, v => num(v, 2));
    slider(ctl, 'prevalência', 0.01, 0.9, 0.01, prev, v => { prev = v; desenhar(); }, v => pct(v, 0));
    function desenhar() {
      const xs = range(0, 400).map(i => -4 + (d + 8) * i / 400);
      const sau = xs.map(x => [x, M.phi(x)]), doe = xs.map(x => [x, M.phi(x - d)]);
      const sens = 1 - M.Phi(corte - d), esp = M.Phi(corte);
      const g1 = grafico({ x0: -4, x1: d + 4, y0: 0, y1: 0.45, h: 220, xl: 'valor do exame (positivo se acima do corte)' }, g =>
        area(g, sau.filter(([x]) => x >= corte), 'var(--c2)', 0.45) + area(g, doe.filter(([x]) => x < corte), 'var(--c5)', 0.45) +
        linha(g, sau, 'var(--c3)', 2.5) + linha(g, doe, 'var(--c4)', 2.5) + vline(g, corte, 'var(--fg)', 'corte', false));
      const roc = range(0, 200).map(i => { const c = -5 + (d + 10) * i / 200; return [1 - M.Phi(c), 1 - M.Phi(c - d)]; });
      const g2 = grafico({ x0: 0, x1: 1, y0: 0, y1: 1, w: 380, h: 330, xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [0, 0.25, 0.5, 0.75, 1], xl: '1 − especificidade', yl: 'sensibilidade' }, g =>
        linha(g, [[0, 0], [1, 1]], 'var(--muted)', 1.2, true) + linha(g, roc, 'var(--c1)', 2.5) + `<circle cx="${g.X(1 - esp)}" cy="${g.Y(sens)}" r="6" style="fill:var(--c4)"/>`);
      out.innerHTML = g1 + legenda([['var(--c3)', 'saudáveis'], ['var(--c4)', 'doentes'], ['var(--c2)', 'falsos positivos'], ['var(--c5)', 'falsos negativos']]) + `<div style="max-width:380px;margin:8px auto 0">${g2}</div>`;
      const vpp = sens * prev / (sens * prev + (1 - esp) * (1 - prev)), vpn = esp * (1 - prev) / (esp * (1 - prev) + (1 - sens) * prev);
      info.innerHTML = `Sensibilidade <b>${pct(sens)}</b> · Especificidade <b>${pct(esp)}</b> · VPP <b>${pct(vpp)}</b> · VPN <b>${pct(vpn)}</b> · ` +
        `RV+ = <b>${num(sens / (1 - esp), 2)}</b> · RV− = <b>${num((1 - sens) / esp, 3)}</b> · Youden J = <b>${num(sens + esp - 1, 3)}</b> · AUC = <b>${num(M.Phi(d / Math.SQRT2), 3)}</b>. ` +
        'Mover o corte troca sensibilidade por especificidade; só aumentar a separação d melhora as duas.';
    }
    desenhar();
  };

  W.poder = (el, p) => {
    let d = p.d ?? 0.5, n = p.n ?? 30, alfa = p.alfa ?? 0.05, lado = p.lado || 'bilateral';
    const duas = p.amostras === 2;
    const { ctl, out, info } = caixa(el, `Poder estatístico · teste z ${duas ? 'para duas amostras (n por grupo)' : 'para uma amostra'}`);
    slider(ctl, 'tamanho de efeito d', 0, 2, 0.01, d, v => { d = v; desenhar(); }, v => num(v, 2));
    slider(ctl, duas ? 'n por grupo' : 'n', 2, 300, 1, n, v => { n = v; desenhar(); }, v => v);
    slider(ctl, 'α', 0.001, 0.2, 0.001, alfa, v => { alfa = v; desenhar(); }, v => num(v, 3));
    selecao(ctl, 'tipo', [['bilateral', 'bilateral'], ['direita', 'unilateral']], lado, v => { lado = v; desenhar(); });
    const delta = (dd, nn) => dd * Math.sqrt(duas ? nn / 2 : nn);
    const poder = (dd, nn) => { const c = lado === 'bilateral' ? M.invPhi(1 - alfa / 2) : M.invPhi(1 - alfa), dl = delta(dd, nn);
      return lado === 'bilateral' ? 1 - M.Phi(c - dl) + M.Phi(-c - dl) : 1 - M.Phi(c - dl); };
    function desenhar() {
      const c = lado === 'bilateral' ? M.invPhi(1 - alfa / 2) : M.invPhi(1 - alfa), dl = delta(d, n);
      const xmax = Math.min(Math.max(4, dl + 4), 14);
      const xs = range(0, 500).map(i => -4 + (xmax + 4) * i / 500);
      const h0 = xs.map(x => [x, M.phi(x)]), h1 = xs.map(x => [x, M.phi(x - dl)]);
      const pw = poder(d, n);
      const g1 = grafico({ x0: -4, x1: xmax, y0: 0, y1: 0.45, h: 220, xl: 'estatística z' }, g =>
        area(g, h1.filter(([x]) => x >= c), 'var(--c3)', 0.35) + area(g, h1.filter(([x]) => x < c && (lado !== 'bilateral' || x > -c)), 'var(--c2)', 0.3) +
        area(g, h0.filter(([x]) => x >= c), 'var(--erro)', 0.5) + (lado === 'bilateral' ? area(g, h0.filter(([x]) => x <= -c), 'var(--erro)', 0.5) : '') +
        linha(g, h0, 'var(--fg)', 2) + linha(g, h1, 'var(--c1)', 2.5) + vline(g, c, 'var(--muted)', 'crítico') + (lado === 'bilateral' ? vline(g, -c, 'var(--muted)') : ''));
      const ns = range(2, 300), curva = ns.map(k => [k, poder(d, k)]);
      const g2 = grafico({ x0: 2, x1: 300, y0: 0, y1: 1, h: 170, yticks: [0, 0.5, 0.8, 1], xl: duas ? 'n por grupo' : 'n', yl: 'poder' }, g =>
        hline(g, 0.8, 'var(--muted)', '80%') + linha(g, curva, 'var(--c3)', 2.5) + `<circle cx="${g.X(n)}" cy="${g.Y(pw)}" r="5" style="fill:var(--c3)"/>`);
      out.innerHTML = g1 + legenda([['var(--fg)', 'distribuição sob H₀'], ['var(--c1)', 'distribuição sob H₁'], ['var(--erro)', `α = ${num(alfa, 3)}`], ['var(--c3)', `poder = ${pct(pw)}`], ['var(--c2)', `β = ${pct(1 - pw)}`]]) + g2;
      const z = lado === 'bilateral' ? M.invPhi(1 - alfa / 2) : M.invPhi(1 - alfa);
      const n80 = d > 0 ? Math.ceil((duas ? 2 : 1) * ((z + M.invPhi(0.8)) / d) ** 2) : Infinity;
      info.innerHTML = `Poder = <b>${pct(pw)}</b> (chance de detectar um efeito de tamanho d = ${num(d, 2)}). Para 80% de poder seriam necessários <b>${isFinite(n80) ? n80 : '∞'}</b> ${duas ? 'por grupo' : 'participantes'}. ` +
        'Poder sobe com d maior, n maior ou α maior.';
    }
    desenhar();
  };

  W.tri = (el, p) => {
    const modelo = p.modelo || '2PL';
    let a = p.a ?? 1.2, b = p.b ?? 0, c = p.c ?? (modelo === '3PL' ? 0.2 : 0), th = 0;
    if (modelo === '1PL') a = p.a ?? 1;
    const fixos = p.itens || [];
    const { ctl, out, info } = caixa(el, `Teoria de Resposta ao Item · modelo logístico ${modelo}`);
    if (modelo !== '1PL') slider(ctl, 'a (discriminação)', 0.2, 3, 0.05, a, v => { a = v; desenhar(); }, v => num(v, 2));
    slider(ctl, 'b (dificuldade)', -3, 3, 0.05, b, v => { b = v; desenhar(); }, v => num(v, 2));
    if (modelo === '3PL') slider(ctl, 'c (acerto ao acaso)', 0, 0.4, 0.01, c, v => { c = v; desenhar(); }, v => num(v, 2));
    slider(ctl, 'θ (traço latente)', -4, 4, 0.05, th, v => { th = v; desenhar(); }, v => num(v, 2));
    const P = (t, it) => it.c + (1 - it.c) / (1 + Math.exp(-it.a * (t - it.b)));
    const I = (t, it) => { const pp = P(t, it); return it.a ** 2 * ((pp - it.c) ** 2 / (1 - it.c) ** 2) * ((1 - pp) / pp); };
    function desenhar() {
      const it = { a, b, c }, todos = [...fixos.map(f => ({ a: f.a ?? 1, b: f.b ?? 0, c: f.c ?? 0, nome: f.nome })), it];
      const ts = range(0, 320).map(i => -4 + 8 * i / 320);
      const g1 = grafico({ x0: -4, x1: 4, y0: 0, y1: 1, h: 230, yticks: [0, 0.25, 0.5, 0.75, 1], xl: 'θ', yl: 'P(acertar | θ)' }, g =>
        todos.map((x, j) => linha(g, ts.map(t => [t, P(t, x)]), x === it ? 'var(--c1)' : CORES[(j + 1) % 5], x === it ? 2.8 : 1.6, x !== it, x === it ? 1 : 0.7)).join('') +
        vline(g, b, 'var(--c2)', 'b') + `<circle cx="${g.X(th)}" cy="${g.Y(P(th, it))}" r="6" style="fill:var(--c4)"/>`);
      const inf = todos.map(x => ts.map(t => [t, I(t, x)]));
      const tot = ts.map((t, i) => [t, inf.reduce((s, cv) => s + cv[i][1], 0)]);
      const ymax = Math.max(...(fixos.length ? tot : inf[inf.length - 1]).map(q => q[1])) * 1.1 || 1;
      const g2 = grafico({ x0: -4, x1: 4, y0: 0, y1: ymax, h: 170, xl: 'θ', yl: 'informação I(θ)' }, g =>
        (fixos.length ? linha(g, tot, 'var(--fg)', 2, true) : '') + inf.map((cv, j) => linha(g, cv, j === inf.length - 1 ? 'var(--c1)' : CORES[(j + 1) % 5], j === inf.length - 1 ? 2.5 : 1.4, false, 0.8)).join(''));
      const leg = fixos.length ? legenda([['var(--c1)', 'item editável'], ...fixos.map((f, j) => [CORES[(j + 1) % 5], f.nome || `item ${j + 1}`]), ['var(--fg)', 'informação total do teste']]) : '';
      out.innerHTML = g1 + g2 + leg;
      info.innerHTML = `Em θ = <b>${num(th, 2)}</b>: P(acerto) = <b>${num(P(th, it), 3)}</b>, informação = <b>${num(I(th, it), 3)}</b>. ` +
        `O parâmetro b é o θ em que P = ${modelo === '3PL' ? '(1 + c)/2' : '0,5'}; a controla a inclinação (quanto o item separa pessoas perto de b)${modelo === '3PL' ? '; c é a assíntota inferior (chute)' : ''}. O item informa mais perto de b.`;
    }
    desenhar();
  };

  return { montar, redesenharTudo, M };
})();
