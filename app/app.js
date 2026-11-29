// Plataforma de estudos: navegação, progresso, quizzes, exercícios e Python no navegador.
(() => {
  const DADOS = {};                      // DADOS[curso][n] = capítulo
  window.registrarCapitulo = (curso, cap) => { (DADOS[curso] ||= {})[cap.n] = cap; };

  // ---------- progresso (localStorage, tolerante a falhas) ----------
  const CHAVE = 'estudos:v1';
  let estado = { feito: {}, ex: {}, ultimo: '' };
  try { estado = { ...estado, ...JSON.parse(localStorage.getItem(CHAVE) || '{}') }; } catch {}
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch {} };

  // ---------- tema (dois estados com retorno ao padrão do sistema) ----------
  const metaEsquema = document.querySelector('meta[name="color-scheme"]');
  const mqEscuro = matchMedia('(prefers-color-scheme: dark)');

  function aplicarTema(valor) {
    if (valor === 'light' || valor === 'dark') {
      document.documentElement.dataset.theme = valor;
      if (metaEsquema) metaEsquema.content = valor;
    } else {
      delete document.documentElement.dataset.theme;
      if (metaEsquema) metaEsquema.content = 'light dark';
    }
    window.Viz && Viz.redesenharTudo();
  }

  try {
    const t = localStorage.getItem('estudos:tema');
    if (t === 'light' || t === 'dark') aplicarTema(t);
  } catch {}

  document.getElementById('btn-tema').onclick = () => {
    const atual = document.documentElement.dataset.theme || (mqEscuro.matches ? 'dark' : 'light');
    const alvo = atual === 'dark' ? 'light' : 'dark';
    const sistema = mqEscuro.matches ? 'dark' : 'light';
    if (alvo === sistema) {
      try { localStorage.removeItem('estudos:tema'); } catch {}
      aplicarTema(null);
    } else {
      try { localStorage.setItem('estudos:tema', alvo); } catch {}
      aplicarTema(alvo);
    }
  };

  mqEscuro.addEventListener('change', () => {
    if (!document.documentElement.dataset.theme) window.Viz && Viz.redesenharTudo();
  });
  window.addEventListener('storage', e => {
    if (e.key === 'estudos:tema') aplicarTema(e.newValue);
  });

  // ---------- modo foco (ocultar índice lateral no desktop) ----------
  const btnFoco = document.getElementById('btn-foco');
  function aplicarFoco(ativo) {
    document.body.classList.toggle('modo-foco', ativo);
    if (btnFoco) btnFoco.setAttribute('aria-pressed', String(ativo));
    try { localStorage.setItem('estudos:foco', ativo ? '1' : '0'); } catch {}
  }
  try {
    if (localStorage.getItem('estudos:foco') === '1') aplicarFoco(true);
  } catch {}
  if (btnFoco) btnFoco.onclick = () => aplicarFoco(!document.body.classList.contains('modo-foco'));

  // ---------- menu mobile ----------
  const btnMenu = document.getElementById('btn-menu');
  const backdrop = document.getElementById('backdrop');
  function alternarMenu(abrir) {
    const ativo = typeof abrir === 'boolean' ? abrir : !document.body.classList.contains('menu-aberto');
    document.body.classList.toggle('menu-aberto', ativo);
    btnMenu.setAttribute('aria-expanded', String(ativo));
  }
  btnMenu.onclick = () => alternarMenu();
  if (backdrop) backdrop.onclick = () => alternarMenu(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') alternarMenu(false); });

  // ---------- barra de progresso de leitura ----------
  const barraLeitura = document.getElementById('progresso-leitura');
  const topoFolio = document.getElementById('topo-folio');
  let emSecao = false;
  function atualizarBarraLeitura() {
    if (!barraLeitura) return;
    if (!emSecao) {
      barraLeitura.classList.remove('visivel');
      barraLeitura.style.width = '0%';
      return;
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 40 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    barraLeitura.classList.toggle('visivel', max > 40 && pct > 1);
    barraLeitura.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', atualizarBarraLeitura, { passive: true });
  window.addEventListener('resize', atualizarBarraLeitura, { passive: true });

  // ---------- carregar capítulos ----------
  const carregar = src => new Promise(ok => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = ok;   // capítulo ausente = "em construção"
    document.head.appendChild(s);
  });
  Promise.all(CURSOS.flatMap(c => c.capitulos.map(cap => carregar(cap.arquivo)))).then(() => {
    window.addEventListener('hashchange', rota);
    rota();
  });

  const pad2 = n => String(n).padStart(2, '0');
  const chaveSec = (curso, n, id) => `${curso}/${n}/${id}`;
  const capsDisponiveis = curso => curso.capitulos.map(c => DADOS[curso.id]?.[c.n]).filter(Boolean);
  const pctCap = (cursoId, cap) => {
    const tot = cap.secoes.length;
    const f = cap.secoes.filter(s => estado.feito[chaveSec(cursoId, cap.n, s.id)]).length;
    return tot ? Math.round(100 * f / tot) : 0;
  };

  // lista linear de todas as seções do curso (para anterior/próxima)
  const sequencia = curso => capsDisponiveis(curso).flatMap(cap => cap.secoes.map(s => ({ cap, sec: s })));

  // ---------- roteamento ----------
  function rota() {
    alternarMenu(false);
    const [, cursoId, n, secId] = location.hash.split('/');
    const curso = CURSOS.find(c => c.id === cursoId);
    if (!curso) return home();
    const cap = DADOS[curso.id]?.[n];
    const meta = curso.capitulos.find(c => String(c.n) === n);
    if (!cap) return emConstrucao(curso, meta);
    const sec = cap.secoes.find(s => s.id === secId) || cap.secoes[0];
    estado.ultimo = `#/${curso.id}/${cap.n}/${sec.id}`; salvar();
    lateral(curso, cap.n, sec.id);
    secao(curso, cap, sec);
  }

  // ---------- barra lateral ----------
  function lateral(curso, nAtual, secAtual) {
    const el = document.getElementById('lateral');
    el.innerHTML = `<h3>${curso.titulo}</h3>` + curso.capitulos.map(meta => {
      const cap = DADOS[curso.id]?.[meta.n];
      const aberto = meta.n == nAtual;
      const pct = cap ? pctCap(curso.id, cap) : null;
      const itens = cap && aberto ? `<ul>${cap.secoes.map(s => {
        const feito = estado.feito[chaveSec(curso.id, cap.n, s.id)];
        return `<li><a href="#/${curso.id}/${cap.n}/${s.id}" class="${s.id === secAtual ? 'ativa' : ''}"><span class="ck">${feito ? '✓' : ''}</span>${s.titulo}</a></li>`;
      }).join('')}</ul>` : '';
      return `<div class="cap${aberto ? ' ativo' : ''}"><button type="button" data-n="${meta.n}"><span class="num">${pad2(meta.n)}</span><span>${meta.titulo}</span><span class="pct${pct === 100 ? ' completo' : ''}">${cap ? pct + '%' : '…'}</span></button>${itens}</div>`;
    }).join('');
    el.querySelectorAll('.cap > button').forEach(b => b.onclick = () => { location.hash = `#/${curso.id}/${b.dataset.n}`; });
    el.querySelector('a.ativa')?.scrollIntoView({ block: 'nearest' });
  }

  // ---------- páginas ----------
  const pagina = document.getElementById('pagina');

  function home() {
    emSecao = false;
    atualizarBarraLeitura();
    if (topoFolio) topoFolio.textContent = '';
    pagina.classList.add('home');
    document.getElementById('lateral').innerHTML = '<h3>Cursos</h3>' + CURSOS.map((c, idx) =>
      `<div class="cap"><button type="button" onclick="location.hash='#/${c.id}/${c.capitulos[0].n}'"><span class="num">${pad2(idx + 1)}</span><span>${c.titulo}</span></button></div>`).join('');

    let totalSecoes = 0, totalFeitas = 0;
    CURSOS.forEach(c => capsDisponiveis(c).forEach(cap => {
      totalSecoes += cap.secoes.length;
      totalFeitas += cap.secoes.filter(s => estado.feito[chaveSec(c.id, cap.n, s.id)]).length;
    }));
    const resumoProgresso = totalSecoes
      ? `<div class="progresso-geral"><span class="progresso-num">${totalFeitas}<span> / ${totalSecoes}</span></span><span class="progresso-rotulo">seções concluídas</span></div>`
      : '';
    const continuar = estado.ultimo ? `<a class="btn prim" href="${estado.ultimo}">Continuar de onde parei →</a>` : '';

    pagina.innerHTML = `<section class="hero">
        <div>
          <p class="hero-kicker">Catálogo de estudos · ${pad2(CURSOS.length)} cursos</p>
          <h1>Minha plataforma de estudos</h1>
          <p class="migalha">Leia uma seção, brinque com os visuais, responda o teste rápido e marque como concluída. Seu progresso fica salvo neste navegador.</p>
        </div>
        ${(continuar || resumoProgresso) ? `<div class="hero-lado">${resumoProgresso}${continuar}</div>` : ''}
      </section>` +
      CURSOS.map((c, idx) => `<section class="curso-secao">
        <div class="curso-cab">
          <span class="curso-indice">CURSO ${pad2(idx + 1)}</span>
          <h2>${c.titulo}</h2>
          <p class="migalha">${c.descricao}<br><a href="${c.fonte}" target="_blank" rel="noopener">Curso original ↗</a></p>
        </div>
        <div class="cartoes">${c.capitulos.map(meta => {
          const cap = DADOS[c.id]?.[meta.n];
          const p = cap ? pctCap(c.id, cap) : 0;
          return `<a class="cartao${cap ? '' : ' em-construcao'}" href="#/${c.id}/${meta.n}">
            <div class="cartao-topo">
              <span class="n">Cap. ${pad2(meta.n)}${cap ? ` · ${cap.secoes.length} seções` : ' · em construção'}</span>
              <span class="cartao-pct${p === 100 ? ' completo' : ''}">${cap ? p + '%' : '—'}</span>
            </div>
            <div class="t">${meta.titulo}</div>
            <div class="barra"><div style="width:${p}%"></div></div>
          </a>`;
        }).join('')}</div>
      </section>`).join('');
    window.scrollTo(0, 0);
  }

  function emConstrucao(curso, meta) {
    emSecao = false;
    atualizarBarraLeitura();
    if (topoFolio) topoFolio.textContent = curso.titulo;
    pagina.classList.remove('home');
    lateral(curso, meta?.n, null);
    pagina.innerHTML = `<h1>${meta ? `Capítulo ${meta.n}: ${meta.titulo}` : 'Página não encontrada'}</h1><p>Este capítulo ainda está em construção.</p><p><a class="btn" href="#/">← Início</a></p>`;
  }

  function secao(curso, cap, sec) {
    emSecao = true;
    pagina.classList.remove('home');
    const seq = sequencia(curso);
    const i = seq.findIndex(x => x.cap === cap && x.sec === sec);
    const ant = seq[i - 1], prox = seq[i + 1];
    const link = x => `#/${curso.id}/${x.cap.n}/${x.sec.id}`;
    const chave = chaveSec(curso.id, cap.n, sec.id);
    const primeira = cap.secoes[0] === sec;
    const numSec = cap.secoes.indexOf(sec) + 1;

    if (topoFolio) topoFolio.textContent = `${curso.titulo}  /  Cap. ${pad2(cap.n)}`;

    pagina.innerHTML = `
      <header class="cab-secao">
        <div class="migalha">Capítulo ${pad2(cap.n)} · ${cap.titulo} · seção ${pad2(numSec)} / ${pad2(cap.secoes.length)}</div>
        <h1>${sec.titulo}</h1>
        ${sec.fonte ? `<a class="fonte-link" href="${sec.fonte}" target="_blank" rel="noopener">Ver no curso original (inglês) ↗</a>` : ''}
      </header>
      ${primeira && cap.objetivos ? `<div class="objetivos"><b>Neste capítulo você vai</b><ul>${cap.objetivos.map(o => `<li>${o}</li>`).join('')}</ul></div>` : ''}
      <article id="corpo">${sec.html}</article>
      <div class="navegacao">
        ${ant ? `<a href="${link(ant)}">← ${ant.sec.titulo}</a>` : '<span></span>'}
        <button type="button" class="btn ${estado.feito[chave] ? 'ok' : 'prim'}" id="concluir">${estado.feito[chave] ? '✓ Concluída' + (prox ? ' · próxima →' : '') : 'Concluir seção' + (prox ? ' e continuar →' : '')}</button>
      </div>`;

    document.getElementById('concluir').onclick = () => {
      estado.feito[chave] = true; salvar();
      if (prox) location.hash = link(prox); else rota();
    };
    const corpo = document.getElementById('corpo');
    prepararTabelas(corpo);
    prepararQuizzes(corpo);
    prepararExercicios(corpo, chave);
    prepararPython(corpo);
    window.Viz && Viz.montar(corpo);
    matematica(corpo);
    window.scrollTo(0, 0);
    atualizarBarraLeitura();
  }

  // ---------- tabelas responsivas ----------
  function prepararTabelas(el) {
    el.querySelectorAll('table').forEach(tb => {
      if (tb.parentElement?.classList.contains('tabela-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'tabela-wrap';
      tb.replaceWith(wrap);
      wrap.appendChild(tb);
    });
  }

  // ---------- KaTeX ----------
  function matematica(el) {
    if (!window.renderMathInElement) return setTimeout(() => matematica(el), 100);
    renderMathInElement(el, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false,
    });
  }

  // ---------- quizzes ----------
  function prepararQuizzes(el) {
    el.querySelectorAll('.quiz').forEach(q => {
      const certa = +q.dataset.correta;
      q.querySelectorAll(':scope > ol > li').forEach((li, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = li.innerHTML; li.innerHTML = ''; li.appendChild(b);
        b.onclick = () => {
          b.classList.add(k + 1 === certa ? 'certa' : 'errada');
          if (k + 1 !== certa) q.querySelectorAll(':scope > ol > li > button')[certa - 1].classList.add('certa');
          q.classList.add('respondido');
        };
      });
    });
  }

  // ---------- exercícios ----------
  function prepararExercicios(el, chave) {
    const nomes = { facil: 'fácil', medio: 'médio', dificil: 'difícil' };
    el.querySelectorAll('.exercicio').forEach((ex, k) => {
      const id = `${chave}#${k + 1}`;
      const nivel = ex.dataset.nivel || 'medio';
      const cab = document.createElement('div');
      cab.className = 'cab';
      cab.innerHTML = `Exercício ${pad2(k + 1)} <span class="nivel ${nivel}">${nomes[nivel] || nivel}</span><button type="button" class="resolvido"></button>`;
      ex.prepend(cab);
      const btn = cab.querySelector('.resolvido');
      const pintar = () => { ex.classList.toggle('feito', !!estado.ex[id]); btn.textContent = estado.ex[id] ? '✓ resolvido' : 'marcar como resolvido'; };
      btn.onclick = () => { estado.ex[id] = !estado.ex[id]; salvar(); pintar(); };
      pintar();
    });
  }

  // ---------- Python (Pyodide, carregado só quando necessário) ----------
  let pyodide = null;
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/';
  async function obterPyodide(status) {
    if (pyodide) return pyodide;
    status.textContent = 'carregando Python (só na primeira vez, ~10 s)…';
    if (!window.loadPyodide) await carregar(PYODIDE + 'pyodide.js');
    pyodide = await loadPyodide({ indexURL: PYODIDE });
    await pyodide.runPythonAsync(`
import io, base64
_figs = []
def _mostrar(*a, **k):
    import matplotlib.pyplot as plt
    for num in plt.get_fignums():
        b = io.BytesIO()
        plt.figure(num).savefig(b, format='png', dpi=90, bbox_inches='tight')
        _figs.append(base64.b64encode(b.getvalue()).decode())
    plt.close('all')
`);
    return pyodide;
  }

  // ---------- R (webR, carregado só quando necessário) ----------
  let webR = null;
  const WEBR = 'https://webr.r-wasm.org/v0.6.0/webr.mjs';
  const R_BASE = new Set(['base', 'stats', 'graphics', 'grDevices', 'utils', 'datasets', 'methods', 'grid', 'splines', 'stats4', 'tools', 'parallel', 'compiler']);
  const rInstalados = new Set();
  async function obterR(status) {
    if (webR) return webR;
    status.textContent = 'carregando R (só na primeira vez, ~15 s)…';
    const { WebR } = await import(WEBR);
    webR = new WebR();
    await webR.init();
    return webR;
  }

  const LINGUAGENS = {
    python: {
      nome: 'Python',
      async executar(codigo, status) {
        const py = await obterPyodide(status);
        status.textContent = 'executando…';
        await py.loadPackagesFromImports(codigo);
        let texto = '';
        py.setStdout({ batched: s => { texto += s + '\n'; } });
        py.setStderr({ batched: s => { texto += s + '\n'; } });
        const mpl = /matplotlib/.test(codigo);
        if (mpl) await py.runPythonAsync(`import matplotlib\nmatplotlib.use('AGG')\nimport matplotlib.pyplot as plt\nplt.show = _mostrar`);
        await py.runPythonAsync(codigo);
        if (mpl) await py.runPythonAsync('_mostrar()');
        const figs = py.globals.get('_figs').toJs(); py.runPython('_figs.clear()');
        return { texto, imagens: figs.map(b64 => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; return img; }) };
      },
    },
    r: {
      nome: 'R',
      async executar(codigo, status, pre) {
        const R = await obterR(status);
        // instala pacotes citados em library()/require()/pacote:: ou em data-pacotes
        const pk = new Set((pre.dataset.pacotes || '').split(',').map(x => x.trim()).filter(Boolean));
        for (const m of codigo.matchAll(/(?:library|require|requireNamespace)\(\s*["']?([A-Za-z][\w.]*)/g)) pk.add(m[1]);
        for (const m of codigo.matchAll(/\b([A-Za-z][\w.]*):::?[A-Za-z.]/g)) pk.add(m[1]);
        const faltam = [...pk].filter(p => !R_BASE.has(p) && !rInstalados.has(p));
        if (faltam.length) {
          status.textContent = `instalando pacote(s) ${faltam.join(', ')} (só na primeira vez)…`;
          await R.installPackages(faltam, { quiet: true });
          faltam.forEach(p => rInstalados.add(p));
        }
        status.textContent = 'executando…';
        const sh = await new R.Shelter();
        try {
          const r = await sh.captureR(codigo, { withAutoprint: true, captureStreams: true, captureConditions: false, captureGraphics: { width: 700, height: 480 } });
          const texto = r.output.map(o => String(o.data)).join('\n');
          const imagens = r.images.map(bmp => {
            const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
            c.getContext('2d').drawImage(bmp, 0, 0); c.className = 'figura'; return c;
          });
          const erro = r.output.some(o => o.type === 'stderr' && /^Erro|^Error/.test(o.data));
          return { texto, imagens, erro };
        } finally { sh.purge(); }
      },
    },
  };

  function prepararPython(el) {
    el.querySelectorAll('pre.python, pre.r').forEach(pre => {
      const L = pre.classList.contains('r') ? LINGUAGENS.r : LINGUAGENS.python;
      const original = pre.textContent.replace(/^\n+|\s+$/g, '');
      const box = document.createElement('div');
      box.className = 'py' + (L === LINGUAGENS.r ? ' lang-r' : '');
      box.innerHTML = `<textarea spellcheck="false"></textarea>
        <div class="barra-py"><button type="button" class="run">▶ Executar</button><button type="button" class="reset">Restaurar</button><span class="status">${L.nome} · pode editar o código</span></div>
        <div class="saida"></div>`;
      const ta = box.querySelector('textarea'), saida = box.querySelector('.saida'), status = box.querySelector('.status');
      ta.value = original;
      ta.rows = Math.min(original.split('\n').length + 1, 28);
      ta.addEventListener('keydown', e => {
        if (e.key === 'Tab') { e.preventDefault(); ta.setRangeText(L === LINGUAGENS.r ? '  ' : '    ', ta.selectionStart, ta.selectionEnd, 'end'); }
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); box.querySelector('.run').click(); }
      });
      box.querySelector('.reset').onclick = () => { ta.value = original; saida.className = 'saida'; saida.innerHTML = ''; };
      box.querySelector('.run').onclick = async () => {
        saida.className = 'saida tem'; saida.textContent = '';
        try {
          const { texto, imagens, erro } = await L.executar(ta.value, status, pre);
          saida.textContent = texto || (imagens.length ? '' : '(sem saída: use print para ver valores)');
          if (erro) saida.classList.add('com-erro');
          imagens.forEach(img => saida.appendChild(img));
          status.textContent = erro ? 'terminou com erro: veja a mensagem abaixo' : 'pronto ✓  (Ctrl/⌘+Enter executa)';
        } catch (e) {
          saida.innerHTML = `<span class="err"></span>`;
          saida.firstChild.textContent = String(e.message || e).split('\n').slice(-6).join('\n');
          status.textContent = 'erro: veja a mensagem abaixo';
        }
      };
      pre.replaceWith(box);
    });
  }
})();
