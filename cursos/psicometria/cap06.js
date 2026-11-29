registrarCapitulo('psicometria', {
  n: 6,
  titulo: 'SEM e análise fatorial confirmatória',
  objetivos: [
    'Ler e desenhar diagramas de caminhos e separar modelo de medida de modelo estrutural',
    'Escrever modelos no lavaan (=~, ~, ~~, :=) com dados brutos ou matrizes de covariância',
    'Contar graus de liberdade, definir a escala dos fatores e reconhecer modelos identificados',
    'Estimar por máxima verossimilhança (ML) e interpretar χ², CFI, TLI, RMSEA e SRMR com seus limites',
    'Usar cargas padronizadas, erros-padrão, índices de modificação e comparação de modelos aninhados',
    'Planejar AFE seguida de AFC em amostras distintas e dimensionar a amostra',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '6-1',
      titulo: 'O que é SEM e como ler um diagrama de caminhos',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Você mediu ansiedade com três itens e desempenho com três testes. A pergunta é: <i>ansiedade prejudica desempenho?</i> Se você somar os itens e rodar uma regressão, trata a soma como se fosse o construto, sem erro de medida. E se quiser saber se os três itens realmente medem a mesma coisa, precisa de análise fatorial. Os <b>modelos de equações estruturais (SEM)</b> juntam as duas ferramentas num único modelo.</p>

<div class="ideia"><p><b>Ideia central:</b> um SEM é um conjunto de equações lineares entre variáveis observadas e latentes. Cada modelo implica uma <b>matriz de covariância</b> \( \Sigma(\theta) \) entre as variáveis observadas. Ajustar o modelo é procurar parâmetros \( \theta \) tais que \( \Sigma(\theta) \) fique o mais perto possível da matriz amostral \( S \).</p></div>

<h3>Lendo o diagrama</h3>
<table>
<tr><th>Símbolo</th><th>Significa</th></tr>
<tr><td>Retângulo</td><td>variável <b>observada</b> (um item, um teste)</td></tr>
<tr><td>Elipse</td><td>variável <b>latente</b> (fator, construto não medido diretamente)</td></tr>
<tr><td>Círculo pequeno</td><td>erro ou resíduo (o que o modelo não explica)</td></tr>
<tr><td>Seta de um sentido</td><td>efeito (carga fatorial ou coeficiente de regressão)</td></tr>
<tr><td>Seta curva de duas pontas</td><td>covariância (ou correlação) sem direção causal</td></tr>
</table>

<figure class="diagrama">
<svg viewBox="0 0 640 300" width="640" style="max-width:100%;height:auto" font-family="inherit" font-size="13"><defs><marker id="m1_0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c3)"/></marker><marker id="m1_1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c1)"/></marker><marker id="m1_2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c2)"/></marker><marker id="m1_3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs><ellipse cx="235" cy="150" rx="52" ry="30" style="fill:none;stroke:var(--c1);stroke-width:1.8"/><text x="235" y="154.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F1</text><ellipse cx="405" cy="150" rx="52" ry="30" style="fill:none;stroke:var(--c2);stroke-width:1.8"/><text x="405" y="154.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F2</text><rect x="63" y="53" width="64" height="34" rx="3" style="fill:none;stroke:var(--c1);stroke-width:1.6"/><text x="95" y="74.5" text-anchor="middle" style="fill:currentColor">x1</text><rect x="513" y="53" width="64" height="34" rx="3" style="fill:none;stroke:var(--c2);stroke-width:1.6"/><text x="545" y="74.5" text-anchor="middle" style="fill:currentColor">y1</text><line x1="190" y1="127.6" x2="127" y2="70" marker-end="url(#m1_1)" style="stroke:var(--c1);stroke-width:1.6"/><line x1="450" y1="127.6" x2="513" y2="70" marker-end="url(#m1_2)" style="stroke:var(--c2);stroke-width:1.6"/><circle cx="28" cy="70" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="28" y="74" text-anchor="middle" style="fill:currentColor;font-size:11px">ε1</text><line x1="41" y1="70" x2="63" y2="70" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><circle cx="612" cy="70" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="612" y="74" text-anchor="middle" style="fill:currentColor;font-size:11px">ε4</text><line x1="599" y1="70" x2="577" y2="70" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><text x="158.5" y="89.8" text-anchor="middle" style="fill:var(--c1);font-size:12px;">λ1</text><text x="481.5" y="89.8" text-anchor="middle" style="fill:var(--c2);font-size:12px;">λ4</text><rect x="63" y="133" width="64" height="34" rx="3" style="fill:none;stroke:var(--c1);stroke-width:1.6"/><text x="95" y="154.5" text-anchor="middle" style="fill:currentColor">x2</text><rect x="513" y="133" width="64" height="34" rx="3" style="fill:none;stroke:var(--c2);stroke-width:1.6"/><text x="545" y="154.5" text-anchor="middle" style="fill:currentColor">y2</text><line x1="190" y1="150" x2="127" y2="150" marker-end="url(#m1_1)" style="stroke:var(--c1);stroke-width:1.6"/><line x1="450" y1="150" x2="513" y2="150" marker-end="url(#m1_2)" style="stroke:var(--c2);stroke-width:1.6"/><circle cx="28" cy="150" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="28" y="154" text-anchor="middle" style="fill:currentColor;font-size:11px">ε2</text><line x1="41" y1="150" x2="63" y2="150" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><circle cx="612" cy="150" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="612" y="154" text-anchor="middle" style="fill:currentColor;font-size:11px">ε5</text><line x1="599" y1="150" x2="577" y2="150" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><text x="158.5" y="142" text-anchor="middle" style="fill:var(--c1);font-size:12px;">λ2</text><text x="481.5" y="142" text-anchor="middle" style="fill:var(--c2);font-size:12px;">λ5</text><rect x="63" y="213" width="64" height="34" rx="3" style="fill:none;stroke:var(--c1);stroke-width:1.6"/><text x="95" y="234.5" text-anchor="middle" style="fill:currentColor">x3</text><rect x="513" y="213" width="64" height="34" rx="3" style="fill:none;stroke:var(--c2);stroke-width:1.6"/><text x="545" y="234.5" text-anchor="middle" style="fill:currentColor">y3</text><line x1="190" y1="172.4" x2="127" y2="230" marker-end="url(#m1_1)" style="stroke:var(--c1);stroke-width:1.6"/><line x1="450" y1="172.4" x2="513" y2="230" marker-end="url(#m1_2)" style="stroke:var(--c2);stroke-width:1.6"/><circle cx="28" cy="230" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="28" y="234" text-anchor="middle" style="fill:currentColor;font-size:11px">ε3</text><line x1="41" y1="230" x2="63" y2="230" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><circle cx="612" cy="230" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="612" y="234" text-anchor="middle" style="fill:currentColor;font-size:11px">ε6</text><line x1="599" y1="230" x2="577" y2="230" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><text x="158.5" y="216.2" text-anchor="middle" style="fill:var(--c1);font-size:12px;">λ3</text><text x="481.5" y="216.2" text-anchor="middle" style="fill:var(--c2);font-size:12px;">λ6</text><line x1="290" y1="150" x2="348" y2="150" marker-end="url(#m1_0)" style="stroke:var(--c3);stroke-width:2.4"/><text x="320" y="140" text-anchor="middle" style="fill:var(--c3);font-size:14px;font-weight:700">β</text><ellipse cx="405" cy="232" rx="0.1" ry="0.1" style="fill:none;stroke:none;stroke-width:1.8"/><text x="405" y="236.5" text-anchor="middle" style="fill:currentColor;font-weight:700"></text><circle cx="405" cy="232" r="13" style="fill:none;stroke:var(--muted);stroke-width:1.3"/><text x="405" y="236" text-anchor="middle" style="fill:currentColor;font-size:11px">ζ</text><line x1="405" y1="219" x2="405" y2="180" marker-end="url(#m1_3)" style="stroke:var(--muted);stroke-width:1.2"/><text x="150" y="285" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700">modelo de medida</text><text x="490" y="285" text-anchor="middle" style="fill:var(--c2);font-size:13px;font-weight:700">modelo de medida</text><text x="320" y="215" text-anchor="middle" style="fill:var(--c3);font-size:13px;font-weight:700">modelo estrutural</text><text x="320" y="18" text-anchor="middle" style="fill:var(--muted);font-size:12px;">retângulo = observada · elipse = latente · círculo = erro · seta = efeito</text></svg>
<figcaption>Dois fatores com três indicadores cada. À esquerda e à direita, o modelo de medida; no centro, o modelo estrutural (β).</figcaption>
</figure>

<h3>Medida × estrutural</h3>
<ul>
<li><b>Modelo de medida:</b> liga cada latente a seus indicadores. É a parte da análise fatorial: \( x_i = \lambda_i F_1 + \varepsilon_i \). O número \( \lambda_i \) é a <b>carga fatorial</b>.</li>
<li><b>Modelo estrutural:</b> liga as latentes entre si, como numa regressão: \( F_2 = \beta F_1 + \zeta \).</li>
<li>Um modelo só com a parte de medida é uma <b>análise fatorial confirmatória (AFC)</b>. Um modelo só com observadas é uma <b>análise de trajetórias</b> (path analysis).</li>
</ul>

<div class="exemplo"><h4>Regra do rastreamento de caminhos</h4>
<p>Com todas as variáveis padronizadas, a correlação implícita entre duas observadas é o <b>produto dos coeficientes ao longo do caminho</b> que as liga (sem passar duas vezes por uma seta curva). No diagrama, suponha \( \lambda_1=0{,}8 \), \( \lambda_2=0{,}7 \), \( \lambda_4=0{,}8 \) e \( \beta=0{,}5 \):</p>
<ul>
<li>\( \operatorname{cor}(x_1,x_2)=\lambda_1\lambda_2=0{,}8\times0{,}7=0{,}56 \) (mesmo fator);</li>
<li>\( \operatorname{cor}(x_1,y_1)=\lambda_1\,\beta\,\lambda_4=0{,}8\times0{,}5\times0{,}8=0{,}32 \) (fatores diferentes: o caminho atravessa β).</li>
</ul></div>

<h3>Agora em R</h3>
<p>Vamos gerar uma amostra enorme desse modelo e conferir se as correlações observadas batem com o rastreamento de caminhos.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(7)
# modelo populacional: cargas, efeito estrutural e variâncias que mantêm tudo padronizado
pop &lt;- "F1 =~ .8*x1 + .7*x2 + .6*x3
F2 =~ .8*y1 + .7*y2 + .6*y3
F2 ~ .5*F1
F1 ~~ 1*F1
F2 ~~ .75*F2
x1 ~~ .36*x1
x2 ~~ .51*x2
x3 ~~ .64*x3
y1 ~~ .36*y1
y2 ~~ .51*y2
y3 ~~ .64*y3"
d &lt;- simulateData(pop, sample.nobs = 50000)   # amostra grande para reduzir ruído
round(cor(d), 3)
c(mesmo_fator = .8*.7, entre_fatores = .8*.5*.8)  # valores previstos pelo diagrama</pre>
<p>Observe: cor(x1, x2) fica perto de 0,56 e cor(x1, y1) perto de 0,32. A estrutura do diagrama está inteira na matriz de correlações.</p>

<div class="quiz" data-correta="2">
  <p>No diagrama, o que representa uma elipse com setas saindo para três retângulos?</p>
  <ol><li>Uma variável observada com três réplicas</li><li>Uma variável latente medida por três indicadores</li><li>Um erro de medida compartilhado</li></ol>
  <div class="explica">Elipses são latentes; as setas para os retângulos são cargas fatoriais. Erros são os círculos pequenos.</div>
</div>

<div class="sintese"><ul>
<li>SEM = análise fatorial (medida) + regressão entre construtos (estrutura), tudo em um modelo.</li>
<li>Todo modelo implica \( \Sigma(\theta) \); o ajuste compara \( \Sigma(\theta) \) com \( S \).</li>
<li>Rastreamento de caminhos: correlação implícita = produto dos coeficientes no caminho.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-2',
      titulo: 'Sintaxe do lavaan e o que ele precisa receber',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Um artigo publica só uma tabela de correlações, os erros-padrão das médias e o tamanho da amostra. Dá para reanalisar o estudo sem os dados brutos? Em muitos casos, sim. É o que torna o SEM reprodutível a partir de tabelas de artigos.</p>

<h3>Os quatro operadores do lavaan</h3>
<table>
<tr><th>Operador</th><th>Lê-se</th><th>Exemplo</th></tr>
<tr><td><code>=~</code></td><td>"é medida por" (latente)</td><td><code>F1 =~ x1 + x2 + x3</code></td></tr>
<tr><td><code>~</code></td><td>"é regredida em"</td><td><code>y ~ x1 + x2</code></td></tr>
<tr><td><code>~~</code></td><td>variância ou covariância</td><td><code>x1 ~~ x2</code></td></tr>
<tr><td><code>:=</code></td><td>parâmetro definido por outros</td><td><code>ind := a*b</code></td></tr>
</table>
<p>Um rótulo antes de uma variável (<code>a*x</code>) dá nome ao parâmetro; um número (<code>1*x</code>, <code>.8*x</code>) o fixa.</p>

<h3>De erro-padrão a covariância</h3>
<p>O erro-padrão da média é \( EP=\sigma/\sqrt{n} \). Logo \( \sigma = EP\times\sqrt{n} \). Com os desvios-padrão e a matriz de correlações \( R \), a covariância é \( s_{ij}=r_{ij}\,\sigma_i\,\sigma_j \).</p>
<div class="exemplo"><h4>Conta à mão</h4>
<p>Com \( n=150 \) e \( EP=0{,}8165 \): \( \sigma = 0{,}8165\times\sqrt{150}\approx 10 \). Se a correlação com um segundo teste (\( \sigma=5 \)) é 0,56, a covariância é \( 0{,}56\times10\times5=28 \).</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
n  &lt;- 150
ep &lt;- c(0.8165, 0.4082, 0.6532, 0.9798)   # erros-padrão publicados
dp &lt;- ep * sqrt(n)                          # desvio-padrão = EP vezes raiz de n
nomes &lt;- c("t1", "t2", "t3", "t4")
# só o triângulo inferior da matriz de correlações; lav_getcov completa o resto
R &lt;- lav_getcov("
1
.56 1
.48 .42 1
.40 .35 .30 1", names = nomes)
S &lt;- lav_cor2cov(R, sds = dp)               # covariância = r * dp_i * dp_j
round(dp, 2)
round(S, 1)
# reanalisando só com o resumo: covariância e n
fit &lt;- cfa("g =~ t1 + t2 + t3 + t4", sample.cov = S, sample.nobs = n)
round(fitMeasures(fit, c("chisq", "df", "pvalue", "cfi", "rmsea")), 3)</pre>
<p>Observe que os desvios-padrão voltam a 10, 5, 8 e 12, e que o modelo de um fator ajusta praticamente perfeito (χ² ≈ 0, df = 2): os dados foram construídos a partir de um fator só.</p>

<h3>Quando dá para rodar AFE (factanal) e AFC (cfa) com ML?</h3>
<p>O ML precisa da matriz \( S \) (ou de \( R \)) e, para o teste χ² e os erros-padrão, do tamanho da amostra \( n \). Resumo das oito situações:</p>
<table>
<tr><th>O que você tem</th><th>factanal / cfa</th><th>Comentário</th></tr>
<tr><td>Dados brutos centrados</td><td>roda os dois</td><td>sem estrutura de médias, as cargas são as mesmas</td></tr>
<tr><td>Dados brutos padronizados (escores z)</td><td>roda os dois</td><td>equivale a analisar a matriz de correlações</td></tr>
<tr><td>Correlações + n</td><td>roda os dois, com χ²</td><td>cargas padronizadas; erros-padrão aproximados</td></tr>
<tr><td>Só correlações</td><td>estima, mas sem χ² nem EP</td><td>falta o n: sem inferência</td></tr>
<tr><td>Correlações + desvios-padrão + n</td><td>roda tudo</td><td>reconstrói a covariância (lav_cor2cov)</td></tr>
<tr><td>Correlações + desvios-padrão</td><td>estima, sem inferência</td><td>falta o n</td></tr>
<tr><td>Covariâncias + n</td><td>roda tudo</td><td>cfa(sample.cov, sample.nobs)</td></tr>
<tr><td>Só covariâncias</td><td>estima, sem inferência</td><td>falta o n</td></tr>
</table>
<p>No <code>factanal</code>, a análise é sempre feita sobre a correlação (as cargas saem padronizadas). Vamos conferir que dados brutos, covariância + n, correlação + n e escores z dão o mesmo χ² numa AFC:</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(11)
d &lt;- simulateData("f =~ .8*a + .7*b + .6*c + .5*d", sample.nobs = 200)
m &lt;- "f =~ a + b + c + d"
f1 &lt;- cfa(m, data = d)                                     # dados brutos
f2 &lt;- cfa(m, sample.cov = cov(d), sample.nobs = 200)       # covariância + n
f3 &lt;- cfa(m, sample.cov = cor(d), sample.nobs = 200)       # correlação + n
f4 &lt;- cfa(m, data = as.data.frame(scale(d)))               # escores z
sapply(list(f1, f2, f3, f4), function(f) round(fitMeasures(f, c("chisq", "df")), 4))
# o mesmo n permite o teste também no factanal
r &lt;- factanal(covmat = cov(d), factors = 1, n.obs = 200)
round(r$PVAL, 3)</pre>
<p>Observe: as quatro colunas têm o mesmo χ² (os modelos de AFC são invariantes à escala). Já as cargas não padronizadas só coincidem nas duas primeiras: com correlações ou escores z elas já saem na métrica padronizada.</p>

<div class="quiz" data-correta="3">
  <p>Você tem as correlações entre 8 itens, mas não o n. O que é possível?</p>
  <ol><li>Tudo: o n não é necessário</li><li>Nada: sem n não há estimativa</li><li>Estimar as cargas, mas sem χ² nem erros-padrão</li></ol>
  <div class="explica">As estimativas dependem só de S (ou R); o teste do modelo e os erros-padrão dependem do n.</div>
</div>

<div class="sintese"><ul>
<li>=~ mede, ~ regride, ~~ (co)varia, := define parâmetros derivados.</li>
<li>σ = EP·√n e s = r·σ<sub>i</sub>·σ<sub>j</sub> reconstroem a covariância.</li>
<li>ML sem n estima, mas não testa.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-3',
      titulo: 'Trajetórias, mediação e comparação de efeitos',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Um treinamento (X) melhora o desempenho (Y) diretamente, ou porque eleva a autoeficácia (M), que por sua vez melhora o desempenho? Esse "por onde passa o efeito" é a <b>mediação</b>.</p>

<figure class="diagrama">
<svg viewBox="0 0 520 190" width="520" style="max-width:100%;height:auto" font-family="inherit" font-size="13"><defs><marker id="m2_0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker><marker id="m2_1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c2)"/></marker><marker id="m2_2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c3)"/></marker></defs><rect x="25" y="110" width="90" height="40" rx="3" style="fill:none;stroke:var(--c1);stroke-width:1.6"/><text x="70" y="134.5" text-anchor="middle" style="fill:currentColor">X (exp.)</text><rect x="215" y="20" width="90" height="40" rx="3" style="fill:none;stroke:var(--c2);stroke-width:1.6"/><text x="260" y="44.5" text-anchor="middle" style="fill:currentColor">M1 (clima)</text><rect x="405" y="110" width="90" height="40" rx="3" style="fill:none;stroke:var(--c3);stroke-width:1.6"/><text x="450" y="134.5" text-anchor="middle" style="fill:currentColor">Y (desemp.)</text><line x1="100" y1="112" x2="228" y2="56" marker-end="url(#m2_1)" style="stroke:var(--c2);stroke-width:2"/><text x="150" y="70" text-anchor="middle" style="fill:var(--c2);font-size:14px;font-weight:700">a</text><line x1="292" y1="56" x2="420" y2="112" marker-end="url(#m2_2)" style="stroke:var(--c3);stroke-width:2"/><text x="375" y="70" text-anchor="middle" style="fill:var(--c3);font-size:14px;font-weight:700">b</text><line x1="116" y1="130" x2="404" y2="130" marker-end="url(#m2_0)" style="stroke:currentColor;stroke-width:2"/><text x="260" y="150" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">c' (direto)</text><text x="260" y="182" text-anchor="middle" style="fill:var(--muted);font-size:12px;">efeito indireto = a × b · efeito total = c' + a × b</text></svg>
<figcaption>Mediação simples. Efeito indireto = a·b; efeito total = c′ + a·b.</figcaption>
</figure>

<div class="ideia"><p><b>Ideia central:</b> em análise de trajetórias, o efeito de X sobre Y se decompõe em <b>efeito direto</b> (c′) e <b>efeito indireto</b> (o <b>produto</b> dos coeficientes ao longo do caminho, a·b). A soma é o <b>efeito total</b>.</p></div>

<div class="exemplo"><h4>Os números de um estudo fictício (n = 120)</h4>
<p>Com \( \operatorname{Var}(X)=25 \), \( \operatorname{Var}(M)=36 \), \( \operatorname{Var}(Y)=49 \) e covariâncias \( s_{XM}=15 \), \( s_{XY}=14 \), \( s_{MY}=23{,}1 \):</p>
<ul>
<li>\( a = s_{XM}/\operatorname{Var}(X)=15/25=0{,}60 \);</li>
<li>regredindo Y em X e M: \( c'=0{,}233 \) e \( b=0{,}544 \);</li>
<li>indireto \( a\,b=0{,}327 \); total \( =0{,}233+0{,}327=0{,}56=s_{XY}/\operatorname{Var}(X) \).</li>
</ul></div>

<p>Com dois mediadores em paralelo (por exemplo, clima social \( M_1 \) e conteúdo coberto \( M_2 \)), há dois efeitos indiretos, \( a_1b_1 \) e \( a_2b_2 \). Como \( M_1 \) e \( M_2 \) compartilham causas não modeladas, permitimos que seus resíduos se correlacionem (<code>M1 ~~ M2</code>).</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
# covariâncias de X (exposição), dois mediadores e Y (n = 120)
S4 &lt;- matrix(c(25, 15,  6, 14,
               15, 36,  5, 23.1,
                6,  5, 30, 12,
               14, 23.1, 12, 49), 4,
             dimnames = list(c("X","M1","M2","Y"), c("X","M1","M2","Y")))
mod &lt;- "
  M1 ~ a1*X          # rótulos para poder multiplicar depois
  M2 ~ a2*X
  Y  ~ b1*M1 + b2*M2 + cp*X
  M1 ~~ M2           # resíduos dos mediadores correlacionados
  ind1 := a1*b1      # efeito indireto via M1
  ind2 := a2*b2      # efeito indireto via M2
  tot  := cp + a1*b1 + a2*b2"
fit &lt;- sem(mod, sample.cov = S4, sample.nobs = 120)
parameterEstimates(fit)[, c("lhs","op","rhs","label","est","se","z","pvalue")]</pre>
<p>Observe: o indireto por M1 é 0,318 (z = 4,1); o por M2 é 0,066 (z = 1,9, p = 0,06); o efeito direto (0,176) não é significativo e o total é 0,56. O modelo tem df = 0 (saturado), então não há teste de ajuste: só se interpretam os efeitos.</p>

<div class="atencao"><p><b>Pegadinhas:</b> (1) "mediação" é uma alegação causal; os dados só a sustentam se a ordem temporal e a ausência de confundidores forem plausíveis. (2) O produto a·b <i>não</i> é normal, e o erro-padrão por método delta (o do lavaan por padrão) é aproximado. Com dados brutos, prefira intervalos por <i>bootstrap</i> (<code>se = "bootstrap"</code>).</p></div>

<h3>Qual preditor é o mais importante?</h3>
<p>Numa regressão \( \widehat{Y}=82{,}7-0{,}66\,X_1-0{,}24\,X_2 \), olhar o tamanho de 0,66 × 0,24 não vale: as variáveis têm <b>unidades diferentes</b> (filhos por família × mortes por mil nascidos). A comparação exige coeficientes <b>padronizados</b>: \( \beta_j^{*}=b_j\,\dfrac{s_{X_j}}{s_Y} \), o efeito, em desvios-padrão de Y, de um desvio-padrão de \( X_j \). Quem tem maior \( |\beta^{*}| \) pesa mais <i>neste</i> conjunto de dados, e a ordem pode mudar entre amostras. Preditores muito correlacionados também tornam a comparação instável.</p>
<pre class="r">set.seed(5)
x1 &lt;- rnorm(100, 5, 2)        # em unidades pequenas
x2 &lt;- rnorm(100, 50, 20)      # em unidades grandes
y  &lt;- 10 - 1.0*x1 - 0.1*x2 + rnorm(100, 0, 2)
fit &lt;- lm(y ~ x1 + x2)
coef(fit)[-1]                                  # coeficientes brutos: x1 parece 10 vezes maior
coef(fit)[-1] * c(sd(x1), sd(x2)) / sd(y)      # padronizados: comparáveis</pre>
<p>Observe: no bruto, x1 parece dez vezes mais forte (−0,95 contra −0,09), mas padronizados os dois efeitos têm tamanhos próximos (−0,52 e −0,58).</p>

<div class="quiz" data-correta="1">
  <p>Se a = 0,5, b = 0,4 e c′ = 0,2, qual é o efeito total de X sobre Y?</p>
  <ol><li>0,40</li><li>0,20</li><li>0,90</li></ol>
  <div class="explica">Indireto = 0,5 × 0,4 = 0,20; total = c′ + a·b = 0,20 + 0,20 = 0,40.</div>
</div>

<div class="sintese"><ul>
<li>Indireto = produto dos coeficientes do caminho; total = direto + indiretos.</li>
<li>O := do lavaan calcula efeitos derivados e seus erros-padrão (delta); bootstrap é melhor.</li>
<li>Para comparar preditores, padronize os coeficientes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-4',
      titulo: 'Variáveis latentes: SEM completo',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Quando os preditores e os desfechos são construtos medidos por vários itens, a regressão comum falha: o erro de medida enfraquece (atenua) os coeficientes. No SEM completo, cada construto é uma latente, e a regressão acontece <b>entre latentes</b>, já livre do erro de medida dos itens.</p>

<div class="ideia"><p><b>Ideia central:</b> um SEM completo = modelo de medida (=~) + modelo estrutural (~). Uma boa prática é validar primeiro o modelo de medida por AFC e só depois acrescentar as setas estruturais (Anderson &amp; Gerbing, 1988).</p></div>

<div class="exemplo"><h4>Democracia e industrialização</h4>
<p>O conjunto <code>PoliticalDemocracy</code> (Bollen, 1989) traz 75 países: três indicadores de industrialização em 1960 (<code>x1</code> a <code>x3</code>) e quatro indicadores de democracia em 1960 (<code>y1</code> a <code>y4</code>) e em 1965 (<code>y5</code> a <code>y8</code>). A pergunta estrutural: industrialização prediz democracia, e a democracia de 1960 prediz a de 1965? Como <code>y1</code> e <code>y5</code> são a <i>mesma medida</i> em dois momentos, permitimos que seus erros se correlacionem. Isso é teoricamente justificado, não um ajuste cosmético.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
mod &lt;- "
  # medida
  ind60 =~ x1 + x2 + x3
  dem60 =~ y1 + y2 + y3 + y4
  dem65 =~ y5 + y6 + y7 + y8
  # estrutura
  dem60 ~ a*ind60
  dem65 ~ cp*ind60 + b*dem60
  # mesmas medidas em dois momentos: erros correlacionados
  y1 ~~ y5
  y2 ~~ y6
  y3 ~~ y7
  y4 ~~ y8
  # efeitos derivados
  ind := a*b
  tot := cp + a*b"
fit &lt;- sem(mod, data = PoliticalDemocracy)
round(fitMeasures(fit, c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr")), 3)
pe &lt;- parameterEstimates(fit, standardized = TRUE)
subset(pe, op == "~")[, c("lhs", "rhs", "est", "se", "z", "pvalue", "std.all")]
subset(pe, op == ":=")[, c("lhs", "est", "se", "z", "pvalue")]</pre>
<p>Observe: χ²(37) = 50,8 (p = 0,064), CFI = 0,98, RMSEA = 0,071. A democracia de 1960 prediz fortemente a de 1965 (β padronizado ≈ 0,87), enquanto o efeito direto da industrialização sobre 1965 é pequeno (≈ 0,17). O efeito indireto (≈ 1,17) é a maior parte do total (≈ 1,68).</p>

<h3>Efeito de um construto "sobre" outro: leitura cuidadosa</h3>
<p>Os coeficientes <code>est</code> estão na métrica da escala fixada (o primeiro indicador de cada fator, ver seção 6-5). Para comparar entre caminhos, use <code>std.all</code>. Setas em SEM representam hipóteses causais; os dados observacionais só dizem se a matriz implícita é compatível com elas.</p>

<div class="quiz" data-correta="2">
  <p>Por que correlacionar os erros de y1 e y5 neste modelo é defensável?</p>
  <ol><li>Porque melhora o χ²</li><li>Porque são a mesma medida repetida no tempo e partilham variância específica de método</li><li>Porque todos os erros devem ser correlacionados</li></ol>
  <div class="explica">A justificativa é teórica (medida repetida), e não estatística. Correlações de resíduo só por ajuste são capitalização do acaso (seção 6-9).</div>
</div>

<div class="sintese"><ul>
<li>SEM completo = medida + estrutura; regressão entre latentes sem atenuação por erro de medida.</li>
<li>Valide a medida (AFC) antes de interpretar a estrutura.</li>
<li>Efeito total = direto + indireto, definidos com := no lavaan.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-5',
      titulo: 'Identificação, graus de liberdade e número mínimo de itens',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Se eu disser "dois números somam 10", você não consegue descobrir quais são: há infinitas respostas. Um modelo com mais parâmetros livres do que informações disponíveis tem o mesmo problema: <b>não é identificado</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> as informações são as variâncias e covariâncias das \( p \) variáveis observadas: \( p(p+1)/2 \). Os graus de liberdade são
\[ df=\frac{p(p+1)}{2}-t, \]
com \( t \) o número de parâmetros livres. Se \( df<0 \), o modelo é <b>subidentificado</b>; \( df=0 \), <b>exatamente identificado</b> (saturado: ajusta perfeitamente e não pode ser testado); \( df>0 \), <b>superidentificado</b> (permite testar o ajuste global).</p></div>

<h3>Dando uma escala à latente</h3>
<p>Uma latente não tem unidade. Há duas formas de fixá-la:</p>
<ul>
<li><b>Indicador marcador:</b> a carga do primeiro indicador é fixada em 1 (padrão do lavaan). A latente herda a unidade desse indicador.</li>
<li><b>Variância fixa:</b> a variância da latente vale 1 (<code>std.lv = TRUE</code>), e todas as cargas ficam livres.</li>
</ul>
<p>As duas escolhas dão o mesmo χ² e o mesmo ajuste; só mudam a escala das estimativas. Um fator sem escala fixada gera \( df \) incorreto e o modelo não é identificado.</p>

<div class="exemplo"><h4>Contando parâmetros</h4>
<p>Três fatores correlacionados com três indicadores cada (nove itens, escala por marcador): \( p(p+1)/2=45 \). Parâmetros: 6 cargas livres, 9 variâncias de erro, 3 variâncias de fatores e 3 covariâncias entre fatores = 21. Logo \( df=45-21=24 \). Para o diagrama da seção 6-1 (seis itens, β livre): \( 21-(4+6+1+1+1)=21-13=8 \). Um modelo com F1 e F2 apenas <i>correlacionados</i> teria os mesmos 13 parâmetros: <b>modelos equivalentes</b>, que o ajuste não distingue.</p></div>

<h3>Número mínimo de itens por fator</h3>
<table>
<tr><th>Itens (1 fator)</th><th>p(p+1)/2</th><th>parâmetros</th><th>df</th><th>Situação</th></tr>
<tr><td>2</td><td>3</td><td>4</td><td>−1</td><td>subidentificado</td></tr>
<tr><td>3</td><td>6</td><td>6</td><td>0</td><td>saturado</td></tr>
<tr><td>4</td><td>10</td><td>8</td><td>2</td><td>superidentificado</td></tr>
<tr><td>6</td><td>21</td><td>12</td><td>9</td><td>superidentificado</td></tr>
</table>
<p>Regras práticas: um fator isolado precisa de pelo menos <b>3</b> indicadores (4 para poder testá-lo). Um fator com 2 indicadores só é identificado se estiver ligado a outros fatores. Atenção: contar graus de liberdade é condição necessária, não suficiente. Um modelo pode ter \( df>0 \) e ainda ser empiricamente não identificado, por exemplo se um indicador não tem relação com os demais.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939
m3 &lt;- "visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9"
f_marc &lt;- cfa(m3, data = HS)                    # indicador marcador (padrão)
f_var  &lt;- cfa(m3, data = HS, std.lv = TRUE)     # variância do fator = 1
fitMeasures(f_marc, c("npar", "df"))             # 21 parâmetros, 24 gl, como na conta
c(marcador = fitMeasures(f_marc, "chisq"), variancia = fitMeasures(f_var, "chisq"))
round(coef(f_marc)[1:3], 3)                      # cargas na escala do x1
round(coef(f_var)[1:3], 3)                       # cargas na escala do desvio-padrão do fator
# número de itens e gl para um fator só
sapply(3:4, function(k) fitMeasures(cfa(paste("g =~", paste0("x", 1:k, collapse = " + ")), data = HS), "df"))</pre>
<p>Observe: χ² = 85,31 nos dois métodos (a escolha de escala não altera o ajuste), 21 parâmetros e 24 gl, e df = 0 com 3 itens e 2 com 4 itens.</p>

<div class="quiz" data-correta="3">
  <p>Um modelo com 8 itens e dois fatores correlacionados de 4 itens cada (escala por marcador) tem quantos graus de liberdade?</p>
  <ol><li>17</li><li>36</li><li>19</li></ol>
  <div class="explica">p(p+1)/2 = 36. Parâmetros: 6 cargas livres + 8 erros + 2 variâncias de fatores + 1 covariância = 17. df = 36 − 17 = 19.</div>
</div>

<div class="sintese"><ul>
<li>df = p(p+1)/2 − t; df &lt; 0 não identifica, df = 0 satura, df &gt; 0 permite testar.</li>
<li>Cada latente precisa de escala: indicador marcador ou variância fixa (mesmo ajuste).</li>
<li>Pelo menos 3 itens por fator isolado; 4 para o fator ser testável.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-6',
      titulo: 'Estimação por máxima verossimilhança e modelos de referência',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>O computador testa valores de \( \theta \) até a matriz implícita \( \Sigma(\theta) \) ficar parecida com a amostral \( S \). Precisamos de uma medida de "parecida". É a <b>função de discrepância</b> do ML.</p>

<div class="formula">\[ F_{ML}=\ln\lvert\Sigma(\theta)\rvert+\operatorname{tr}\!\big(S\,\Sigma(\theta)^{-1}\big)-\ln\lvert S\rvert-p \]</div>
<p>Se \( \Sigma(\theta)=S \), o traço vale \( p \), os logaritmos se cancelam e \( F_{ML}=0 \). Quanto maior a diferença, maior \( F_{ML} \). O estimador ML minimiza esse valor por iterações, o que supõe <b>variáveis contínuas com distribuição normal multivariada</b> e amostra grande. Com não normalidade moderada, usa-se <code>estimator = "MLR"</code> (erros-padrão e χ² robustos).</p>

<h3>O teste χ²</h3>
<p>No mínimo, \( \chi^2 = N\,F_{ML} \) (alguns programas usam \( N-1 \)), com \( df \) graus de liberdade. A hipótese nula do teste é
\[ H_0:\ \Sigma=\Sigma(\theta), \]
isto é, a covariância <b>populacional</b> é exatamente a que o modelo implica (com \( \theta \) um vetor de parâmetros populacionais; a versão com \( \hat\theta \) está errada, porque a hipótese trata de populações, não de estimativas). Rejeitar \( H_0 \) significa que o modelo é falso <i>em alguma medida</i>, o que quase todo modelo é.</p>

<h3>Os dois modelos de referência</h3>
<table>
<tr><th>Modelo</th><th>O que é</th><th>df</th></tr>
<tr><td><b>Independência total</b> (baseline, <i>null</i>)</td><td>só as variâncias livres; todas as covariâncias zero. É o pior modelo plausível.</td><td>\( p(p+1)/2-p \)</td></tr>
<tr><td><b>Saturado</b> (<i>just-identified</i>)</td><td>variâncias e covariâncias todas livres. Reproduz \( S \) exatamente.</td><td>0</td></tr>
<tr><td><b>Modelo do pesquisador</b></td><td>fica entre os dois: tem restrições que o tornam testável.</td><td>entre 0 e \( p(p+1)/2-p \)</td></tr>
</table>
<p>Os índices de ajuste (próxima seção) medem em que ponto da "estrada" entre o pior e o melhor modelo o seu se encontra.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939
m3 &lt;- "visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9"
fit &lt;- cfa(m3, data = HS)
S   &lt;- lavInspect(fit, "sample")$cov     # covariância amostral usada pelo ML
Sig &lt;- fitted(fit)$cov                   # covariância implícita pelo modelo
p &lt;- nrow(S); n &lt;- nobs(fit)
Fml &lt;- log(det(Sig)) + sum(diag(S %*% solve(Sig))) - log(det(S)) - p
c(F_ML = Fml, n_vezes_F = n * Fml, chisq_lavaan = fitMeasures(fit, "chisq")[[1]])
# modelo de independência total: só variâncias
base &lt;- paste0("x", 1:9, " ~~ x", 1:9, collapse = "\n")
fb &lt;- sem(base, data = HS)
c(chisq_baseline = fitMeasures(fb, "chisq")[[1]], df = fitMeasures(fb, "df")[[1]])
fitMeasures(fit, c("baseline.chisq", "baseline.df"))   # o lavaan guarda o mesmo
round((S - Sig)[1:3, 1:3], 3)             # discrepâncias: o que o modelo erra</pre>
<p>Observe: N·F<sub>ML</sub> = 85,31, exatamente o χ² do lavaan. O baseline tem χ²(36) = 918,85, o que mostra que os nove testes são fortemente inter-relacionados. Na última linha, as diferenças entre S e a matriz implícita são as sobras do ajuste.</p>

<div class="quiz" data-correta="1">
  <p>Qual o df do modelo de independência total com 9 variáveis?</p>
  <ol><li>36</li><li>45</li><li>9</li></ol>
  <div class="explica">p(p+1)/2 = 45 informações, e o modelo só estima as 9 variâncias: 45 − 9 = 36.</div>
</div>

<div class="sintese"><ul>
<li>F<sub>ML</sub> mede a distância entre S e Σ(θ); χ² = N·F<sub>ML</sub>.</li>
<li>H<sub>0</sub>: Σ = Σ(θ) (populacional); rejeitar é comum e pouco informativo sozinho.</li>
<li>Independência total (pior) e saturado (melhor) delimitam a escala dos índices de ajuste.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-7',
      titulo: 'Índices de ajuste: χ², CFI, TLI, RMSEA e SRMR',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Você ajustou o modelo e o χ² rejeitou \( H_0 \). Descartar o modelo? E se o χ² não rejeitar: ele é bom? Os índices de ajuste tentam responder "o quão ruim é o desajuste?", em vez de só "há desajuste?".</p>

<h3>As famílias de índices</h3>
<table>
<tr><th>Índice</th><th>Fórmula</th><th>Ideia</th><th>Corte usual</th></tr>
<tr><td><b>χ²</b>(df)</td><td>\( N\,F_{ML} \)</td><td>teste de ajuste exato</td><td>p &gt; 0,05</td></tr>
<tr><td><b>CFI</b></td><td>\( 1-\dfrac{\max(\chi^2_M-df_M,0)}{\max(\chi^2_B-df_B,\ \chi^2_M-df_M,\ 0)} \)</td><td>quanto do desajuste do baseline o modelo eliminou</td><td>≥ 0,95 (≥ 0,90 aceitável)</td></tr>
<tr><td><b>TLI</b></td><td>\( \dfrac{\chi^2_B/df_B-\chi^2_M/df_M}{\chi^2_B/df_B-1} \)</td><td>parecido, mas penaliza complexidade</td><td>≥ 0,95</td></tr>
<tr><td><b>RMSEA</b></td><td>\( \sqrt{\dfrac{\max(\chi^2-df,0)}{df\,(N-1)}} \)</td><td>desajuste por grau de liberdade, com IC 90%</td><td>≤ 0,06 (≤ 0,08 razoável)</td></tr>
<tr><td><b>SRMR</b></td><td>raiz da média dos quadrados dos resíduos padronizados</td><td>discrepância média entre correlações observadas e implícitas</td><td>≤ 0,08</td></tr>
</table>
<p>Cortes de Hu e Bentler (1999), com a regra de combinar índices (por exemplo CFI ≥ 0,95 <i>e</i> SRMR ≤ 0,08). Para o RMSEA, Browne e Cudeck (1992) falam em ≤ 0,05 como ajuste próximo e &gt; 0,10 como ajuste ruim.</p>

<div class="exemplo"><h4>Calculando à mão</h4>
<p>Modelo: \( \chi^2_M=60 \), \( df_M=20 \). Baseline: \( \chi^2_B=800 \), \( df_B=36 \). \( N=200 \).</p>
<ul>
<li>\( CFI = 1-\dfrac{60-20}{800-36}=1-0{,}052=0{,}948 \)</li>
<li>\( TLI=\dfrac{22{,}22-3}{22{,}22-1}=0{,}906 \)</li>
<li>\( RMSEA=\sqrt{\dfrac{40}{20\times199}}=0{,}100 \)</li>
</ul>
<p>Leitura: CFI quase aceitável, TLI e RMSEA ruins. Os índices discordam, e por isso nunca se olha um só.</p></div>

<h3>Limites que o estudante precisa conhecer</h3>
<ul>
<li>Os cortes vêm de simulações com poucos modelos. Não são leis: modelos com cargas baixas podem ter bom "ajuste" sem medirem bem (McNeish, An e Hancock, 2018); com poucos graus de liberdade, o RMSEA fica instável (Kenny, Kaniskan e McCoach, 2015).</li>
<li>Bom ajuste global <b>não prova</b> que o modelo é correto: modelos equivalentes têm o mesmo ajuste.</li>
<li>O RMSEA e o CFI trazem um erro de amostragem; sempre se reporta o intervalo de confiança do RMSEA.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
fit &lt;- cfa("visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9", data = HolzingerSwineford1939)
fm &lt;- fitMeasures(fit)
round(fm[c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "rmsea.ci.lower",
           "rmsea.ci.upper", "srmr")], 3)
# conferindo CFI, TLI e RMSEA à mão a partir de χ², df e do baseline
chi &lt;- fm[["chisq"]]; df &lt;- fm[["df"]]
chiB &lt;- fm[["baseline.chisq"]]; dfB &lt;- fm[["baseline.df"]]; n &lt;- nobs(fit)
c(CFI = 1 - max(chi - df, 0) / max(chi - df, chiB - dfB, 0),
  TLI = ((chiB / dfB) - (chi / df)) / ((chiB / dfB) - 1),
  RMSEA = sqrt(max(chi - df, 0) / (df * n)))</pre>
<p>Observe: χ²(24) = 85,31 (p &lt; 0,001), CFI = 0,931, TLI = 0,896, RMSEA = 0,092 [0,071; 0,114] e SRMR = 0,065. O diagnóstico é misto: SRMR aceitável, CFI/TLI abaixo de 0,95 e RMSEA acima de 0,08. O lavaan usa N no denominador do RMSEA; com N − 1 o valor muda só na terceira casa.</p>

<div class="quiz" data-correta="2">
  <p>Um modelo tem SRMR = 0,05, CFI = 0,97 e RMSEA = 0,09 [0,05; 0,13], com 3 graus de liberdade. O que concluir?</p>
  <ol><li>O ajuste é inequívoco: bom em todos os critérios</li><li>Há sinais de bom ajuste, mas o RMSEA com poucos gl é pouco informativo; o IC é largo e vai de ajuste próximo a ruim</li><li>O modelo está rejeitado</li></ol>
  <div class="explica">Com poucos graus de liberdade o RMSEA fica alto e instável, mesmo em modelos razoáveis. Pesam mais SRMR, CFI e a inspeção dos resíduos.</div>
</div>

<div class="sintese"><ul>
<li>χ² testa ajuste exato; CFI/TLI comparam com o baseline; RMSEA e SRMR medem o desajuste residual.</li>
<li>Cortes (CFI/TLI ≥ 0,95; RMSEA ≤ 0,06; SRMR ≤ 0,08) são orientações, não regras.</li>
<li>Combine índices, reporte o IC do RMSEA e olhe os resíduos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-8',
      titulo: 'Tamanho da amostra, significância estatística e significância prática',
      fonte: 'https://rpubs.com/josiqueira/1457159',
      html: String.raw`
<p>Um modelo com ajuste ruim em n = 300 passa a ser rejeitado com n = 3000? E um modelo cujos itens mal medem o fator pode ter p = 1? Sim às duas perguntas. A significância estatística depende do n; a prática, não.</p>

<div class="ideia"><p><b>Ideia central:</b> o χ² cresce linearmente com n: \( \chi^2=N\,F_{ML} \). Com o mesmo desajuste \( F_{ML} \), basta aumentar o n para rejeitar. Por isso os índices de <b>tamanho de efeito</b> (que não crescem com n) são indispensáveis.</p></div>

<p>Mexa em \( F \) (o desajuste) e veja a reta χ² = F·n cruzar o valor crítico de um modelo com 24 gl (36,4):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["F*x","36.42"],"params":{"F":[0,0.15,0.005,0.04]},"x":[50,1500],"rotulos":["χ² = n · F","valor crítico (α = 0,05, 24 gl)"],"xl":"tamanho da amostra n","yl":"χ²","titulo":"Mesmo desajuste, amostras maiores: rejeição certa"}'></div>

<h3>O que muda quando se multiplica a amostra por 10?</h3>
<p>Repetindo cada linha dos dados 10 vezes (um experimento artificial, só para isolar o efeito de n):</p>
<table>
<tr><th>Estatística</th><th>n = 301</th><th>n = 3010</th><th>Comportamento</th></tr>
<tr><td>χ²</td><td>85,3</td><td>853,1</td><td>multiplica por ~10</td></tr>
<tr><td>valor p</td><td>&lt; 0,001</td><td>&lt; 0,001</td><td>tende a 0</td></tr>
<tr><td>IC 90% do RMSEA</td><td>[0,071; 0,114]</td><td>[0,101; 0,113]</td><td>estreita</td></tr>
<tr><td>SRMR</td><td>0,065</td><td>0,065</td><td>invariante</td></tr>
<tr><td>CFI / TLI / RMSEA (pontual)</td><td>0,931 / 0,896 / 0,092</td><td>0,909 / 0,864 / 0,107</td><td>aproximadamente estáveis*</td></tr>
<tr><td>AIC, BIC</td><td>7517 / 7595</td><td>74797 / 74923</td><td>crescem com n</td></tr>
<tr><td>ECVI</td><td>0,423</td><td>0,297</td><td>cai</td></tr>
</table>
<p>*Os dados repetidos não trazem informação nova, então as mudanças em CFI e RMSEA vêm só da parcela "−df" das fórmulas, que pesa menos quando n cresce. Para serem <b>candidatos a tamanho de efeito</b>, os índices devem ser invariantes a n, adimensionais e restritos a [0, 1]: o SRMR e, na população, o CFI/TLI (o RMSEA é adimensional, mas não limitado a 1). AIC, BIC e SABIC crescem com n; o ECVI é dividido por n. Por isso eles <b>só comparam modelos ajustados à mesma amostra</b>.</p>

<h3>Significância estatística sem significância prática</h3>
<p>Considere seis itens com cargas baixas (0,20 a 0,35) em dois fatores e n = 300. O modelo <b>ajusta perfeitamente</b> (χ² ≈ 0, p = 1), mas as cargas explicam entre 4% e 12% da variância dos itens: os itens quase não medem o fator. Ajuste não é qualidade de medida.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939[, paste0("x", 1:9)]
m3 &lt;- "visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9"
f1  &lt;- cfa(m3, data = HS)
f10 &lt;- cfa(m3, data = HS[rep(1:nrow(HS), 10), ])   # cada pessoa repetida 10 vezes
ind &lt;- c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "rmsea.ci.lower",
         "rmsea.ci.upper", "srmr", "aic", "bic", "ecvi")
round(cbind(n301 = fitMeasures(f1, ind), n3010 = fitMeasures(f10, ind)), 3)

# cargas fracas, ajuste perfeito: correlações construídas pelo próprio modelo
S &lt;- diag(6); lam &lt;- c(.20, .25, .30, .25, .30, .35); fa &lt;- c(1, 1, 1, 2, 2, 2)
for (i in 1:6) for (j in 1:6) if (i != j &amp;&amp; fa[i] == fa[j]) S[i, j] &lt;- lam[i] * lam[j]
dimnames(S) &lt;- list(paste0("X", 1:6), paste0("X", 1:6))
fw &lt;- cfa("N =~ X1 + X2 + X3
E =~ X4 + X5 + X6", sample.cov = S, sample.nobs = 300)
round(fitMeasures(fw, c("chisq", "df", "pvalue", "cfi", "rmsea")), 3)
subset(standardizedSolution(fw), op == "=~")[, c("rhs", "est.std", "pvalue")]
round(inspect(fw, "rsquare"), 3)    # variância explicada de cada item</pre>
<p>Observe: na primeira tabela, o χ² salta de 85 para 853 e o SRMR não se mexe. Na segunda parte, χ² = 0 e p = 1, mas nenhuma carga é significativa a 5% e os R² são 0,04 a 0,12.</p>

<div class="quiz" data-correta="1">
  <p>Qual estatística é <b>invariante</b> ao multiplicar a amostra por 10 (repetindo as linhas)?</p>
  <ol><li>SRMR</li><li>χ²</li><li>BIC</li></ol>
  <div class="explica">O SRMR depende apenas dos resíduos de correlação. O χ² e o BIC crescem com n.</div>
</div>

<div class="sintese"><ul>
<li>χ² = N·F: com n grande, rejeita-se qualquer modelo; com n pequeno, aceita-se quase qualquer um.</li>
<li>Índices de tamanho de efeito (SRMR, CFI, RMSEA) complementam o p-valor.</li>
<li>AIC/BIC/SABIC só comparam modelos na mesma amostra. Ajuste perfeito não implica itens bons.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-9',
      titulo: 'Cargas padronizadas, erros-padrão, resíduos e índices de modificação',
      fonte: 'https://rpubs.com/josiqueira/1457159',
      html: String.raw`
<p>O ajuste global está razoável. E os itens, um por um? Algum mede mal o fator? Onde o modelo erra? É a análise "local" do modelo.</p>

<h3>Cargas e erros-padrão</h3>
<ul>
<li>A <b>carga padronizada</b> \( \lambda^{*} \) é a correlação entre item e fator (quando cada item carrega em um só fator). Seu quadrado, \( \lambda^{*2} \), é a <b>variância do item explicada pelo fator</b> (R²); o resto, \( 1-\lambda^{*2} \), é a variância residual.</li>
<li>Referência frequente: \( \lambda^{*}\ge 0{,}5 \) (ideal \( \ge 0{,}7 \)). É uma regra prática, não um teste.</li>
<li>O <b>erro-padrão</b> mede a imprecisão da estimativa; \( z=\hat\theta/EP \) testa \( H_0:\theta=0 \) (teste de Wald). Cuidado: \( \lambda^{*}\) fora de [−1, 1] ou variância residual negativa (<b>caso Heywood</b>) indicam amostra pequena, modelo mal especificado ou fator com poucos itens.</li>
</ul>

<h3>Resíduos e índices de modificação</h3>
<p>A <b>matriz residual</b> \( S-\hat\Sigma \) mostra pares de variáveis que o modelo reproduz mal. Em unidades originais ela depende da métrica dos itens, então o útil é a versão em correlação (resíduos de correlação, que alimentam o SRMR). Sobre a frase "quanto mais perto de zero, melhor o ajuste": é verdadeira como ideia geral, mas o certo é comparar <b>S</b> (amostral) com \( \hat\Sigma=\Sigma(\hat\theta) \), não com a covariância populacional, e olhar os resíduos padronizados, já que um resíduo de 0,1 é enorme em escala de correlação e minúsculo numa escala de variância 1000.</p>
<p>O <b>índice de modificação (MI)</b> estima quanto o χ² cairia (1 gl) se um parâmetro fixado fosse liberado; o EPC (<i>expected parameter change</i>) diz o tamanho esperado do parâmetro. Um MI &gt; 3,84 equivale a "p &lt; 0,05" naquele teste.</p>
<div class="atencao"><p><b>Pegadinha:</b> modificar o modelo pelo MI sem justificativa teórica é <b>capitalização do acaso</b> (MacCallum, Roznowski e Necowitz, 1992): você adapta o modelo aos ruídos desta amostra, e ele tende a falhar numa nova. Só libere parâmetros que façam sentido teórico e confirme numa amostra independente.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
fit &lt;- cfa("visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9", data = HolzingerSwineford1939)
# cargas padronizadas com erro-padrão e z
subset(standardizedSolution(fit), op == "=~")[, c("lhs", "rhs", "est.std", "se", "z")]
round(inspect(fit, "rsquare"), 2)                      # R2 de cada item
round(resid(fit, type = "cor")$cov[1:4, 1:4], 3)       # resíduos de correlação (canto da matriz)
# os maiores índices de modificação
modindices(fit, sort. = TRUE, minimum.value = 10)[, c("lhs", "op", "rhs", "mi", "epc", "sepc.all")]</pre>
<p>Observe: x2 tem a carga mais fraca (λ* = 0,42, R² = 0,18) e x4, x5, x6 as mais fortes (≈ 0,85). Os maiores MI são <code>visual =~ x9</code> (36,4) e <code>x7 ~~ x8</code> (34,1): sinal de que x9 também tem relação com o fator visual, algo que a teoria (x9 é uma tarefa de velocidade com componente espacial) pode ou não justificar.</p>

<div class="quiz" data-correta="2">
  <p>Uma carga padronizada de 0,60 significa que o fator explica que fração da variância do item?</p>
  <ol><li>60%</li><li>36%</li><li>77%</li></ol>
  <div class="explica">R² = λ*² = 0,6² = 0,36. Os outros 64% são variância residual (erro e variância específica).</div>
</div>

<div class="sintese"><ul>
<li>λ*² é a variância do item explicada pelo fator; 1 − λ*² é a residual.</li>
<li>Resíduos de correlação e MI localizam o desajuste; o erro está em S − Σ̂, medido em correlação.</li>
<li>MI sem teoria = capitalização do acaso; confirme em outra amostra.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-10',
      titulo: 'Comparando modelos aninhados',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<p>Um fator só dá conta dos nove testes, ou são realmente três habilidades? Comparar um modelo simples com um mais flexível é mais informativo do que julgar cada um sozinho.</p>

<div class="ideia"><p><b>Ideia central:</b> o modelo A está <b>aninhado</b> no B quando A é B com algumas restrições (parâmetros fixados). Como A só pode ajustar pior, a queda de ajuste testa se as restrições são toleráveis:
\[ \Delta\chi^2=\chi^2_A-\chi^2_B\ \sim\ \chi^2(\Delta df),\qquad \Delta df=df_A-df_B. \]
Se \( \Delta\chi^2 \) é significativo, as restrições pioram o ajuste: fique com o modelo mais flexível.</p></div>

<h3>Exemplos de aninhamento</h3>
<ul>
<li>Fatores <b>ortogonais</b> (correlações = 0) estão aninhados nos fatores <b>correlacionados</b>.</li>
<li>O modelo de <b>um fator</b> é o de três fatores com correlações iguais a 1.</li>
<li>Fixar uma carga em zero é a restrição mais simples.</li>
</ul>
<p>Para modelos <b>não aninhados</b> (por exemplo, três fatores correlacionados × bifatorial), não há \( \Delta\chi^2 \). Usam-se critérios de informação, em que menor é melhor: AIC e BIC (e SABIC, que penaliza menos o n). Para invariância entre grupos, é comum o critério \( \Delta CFI\le 0{,}01 \) (Cheung e Rensvold, 2002), que não depende do n. Com ML robusto, o \( \Delta\chi^2 \) precisa de correção (Satorra-Bentler), que o <code>lavTestLRT()</code> aplica.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939
m3 &lt;- "visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9"
m1  &lt;- cfa("g =~ x1 + x2 + x3 + x4 + x5 + x6 + x7 + x8 + x9", data = HS)  # 1 fator
m3o &lt;- cfa(m3, data = HS, orthogonal = TRUE)                              # 3 fatores sem correlação
m3c &lt;- cfa(m3, data = HS)                                                  # 3 fatores correlacionados
anova(m1, m3c)      # 1 fator contra 3 correlacionados
anova(m3o, m3c)     # ortogonais contra correlacionados
round(sapply(list(um = m1, ortogonal = m3o, correlacionado = m3c), fitMeasures,
             c("chisq", "df", "cfi", "rmsea", "aic", "bic")), 3)</pre>
<p>Observe: um fator contra três correlacionados: Δχ² = 227,0 com 3 gl (p &lt; 0,001), CFI 0,68 → 0,93. Ortogonais contra correlacionados: Δχ² = 68,2 com 3 gl, de modo que impor correlação zero entre as habilidades piora muito o ajuste. O modelo de três fatores correlacionados vence também por AIC (7517 contra 7738 e 7580) e BIC (7595 contra 7805 e 7646).</p>

<div class="quiz" data-correta="3">
  <p>O modelo A (χ² = 120, 30 gl) está aninhado no B (χ² = 95, 27 gl). O valor crítico de χ²(3) a 5% é 7,81. O que fazer?</p>
  <ol><li>Ficar com A, por ser mais simples</li><li>Nada, pois o teste não se aplica</li><li>Ficar com B: Δχ² = 25 &gt; 7,81, as restrições de A pioram o ajuste</li></ol>
  <div class="explica">Δχ² = 120 − 95 = 25 com Δdf = 3; p ≈ 0,00002. As restrições extras de A não são toleráveis.</div>
</div>

<div class="sintese"><ul>
<li>Aninhados: Δχ² ~ χ²(Δdf); não aninhados: AIC, BIC e SABIC (menor é melhor, mesma amostra).</li>
<li>Ortogonal ⊂ correlacionado; um fator ⊂ vários fatores correlacionados.</li>
<li>Entre grupos, ΔCFI ≤ 0,01 é uma regra auxiliar.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-11',
      titulo: 'Validade de construto e validade discriminante',
      fonte: 'https://rpubs.com/josiqueira/1457159',
      html: String.raw`
<p>O modelo ajusta e as cargas são altas. Já dá para dizer que a escala "mede o construto"? E que os dois fatores são <i>coisas diferentes</i>? Dois conceitos da validade de construto respondem a isso com a própria AFC.</p>

<table>
<tr><th>Conceito</th><th>Pergunta</th><th>Evidência na AFC</th></tr>
<tr><td><b>Validade convergente</b></td><td>os itens do fator concordam entre si?</td><td>cargas padronizadas altas; <b>AVE</b> ≥ 0,50; <b>CR</b> ≥ 0,70</td></tr>
<tr><td><b>Validade discriminante</b></td><td>fatores diferentes são distinguíveis?</td><td>correlação entre fatores com IC longe de 1; AVE de cada fator &gt; correlação² (critério de Fornell e Larcker)</td></tr>
</table>

<div class="formula">\[ AVE=\frac{\sum\lambda_i^{*2}}{k}\qquad CR=\frac{\left(\sum\lambda_i^{*}\right)^2}{\left(\sum\lambda_i^{*}\right)^2+\sum(1-\lambda_i^{*2})} \]</div>
<p>A AVE (variância média extraída) é a média dos R² dos itens do fator: o quanto o fator explica de seus itens, em média. A CR (confiabilidade composta) é parente do ômega: a razão entre variância do fator e variância total da soma dos itens (capítulo de confiabilidade). Critério de Fornell e Larcker: a AVE de cada fator deve superar a variância que ele compartilha com qualquer outro (\( \phi^2 \)).</p>

<div class="exemplo"><h4>Os testes de Holzinger e Swineford</h4>
<p>Para "textual", as três cargas são ≈ 0,85: AVE = 0,72, CR = 0,89 (excelente). Para "visual", cargas 0,77, 0,42, 0,58: AVE = 0,37 e CR = 0,63 (abaixo dos cortes). As correlações entre fatores (0,46, 0,47, 0,28) têm IC longe de 1, de modo que os fatores se distinguem, e \( \phi^2 \) (0,21, 0,22, 0,08) fica abaixo das AVE de visual (0,37) e speed (0,43): há discriminação.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
fit &lt;- cfa("visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9", data = HolzingerSwineford1939)
sol &lt;- standardizedSolution(fit)
l &lt;- subset(sol, op == "=~")
ave &lt;- tapply(l$est.std^2, l$lhs, mean)                       # média dos R2
cr  &lt;- tapply(l$est.std, l$lhs,
              function(x) sum(x)^2 / (sum(x)^2 + sum(1 - x^2)))   # confiabilidade composta
round(rbind(AVE = ave, CR = cr), 3)
phi &lt;- lavInspect(fit, "cor.lv")                               # correlações entre fatores
round(phi^2, 3)                                                # compartilhamento (phi ao quadrado)
subset(sol, op == "~~" &amp; lhs != rhs &amp;
         lhs %in% c("visual", "textual", "speed") &amp;
         rhs %in% c("visual", "textual", "speed"))[, c("lhs", "rhs", "est.std", "ci.lower", "ci.upper")]</pre>
<p>Observe: textual tem AVE 0,72 e CR 0,89; visual, AVE 0,37 e CR 0,63. Os ICs das correlações entre fatores (por exemplo, 0,33 a 0,58) não contêm 1.</p>

<div class="quiz" data-correta="1">
  <p>Dois fatores correlacionam 0,90 (IC de 0,85 a 0,95). O que isso sugere sobre a validade discriminante?</p>
  <ol><li>Que ela é fraca: φ² = 0,81 é maior que muitas AVE, e os fatores quase se confundem</li><li>Que é excelente, pois a correlação é alta</li><li>Nada: validade discriminante só se avalia por AFE</li></ol>
  <div class="explica">Correlação muito alta entre fatores indica que eles talvez sejam um só construto (compare com o modelo de um fator).</div>
</div>

<div class="sintese"><ul>
<li>Convergente: cargas, AVE ≥ 0,5, CR ≥ 0,7. Discriminante: φ longe de 1 e AVE &gt; φ².</li>
<li>AVE = média de λ*²; CR = (Σλ*)² / [(Σλ*)² + Σ(1−λ*²)].</li>
<li>Cortes são convenções; valem junto com teoria e outras fontes de evidência.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-12',
      titulo: 'Da AFE para a AFC e o tamanho da amostra',
      fonte: 'https://rpubs.com/josiqueira/1457159',
      html: String.raw`
<p>Você explorou os dados com AFE, achou três fatores e escreveu um modelo confirmatório. Rodou a AFC <i>na mesma amostra</i>: ajustou bem. Isso confirma alguma coisa?</p>

<div class="ideia"><p><b>Ideia central:</b> a AFE escolhe a estrutura que melhor se ajusta <i>àquela amostra</i>, ruído incluído. Uma AFC na mesma amostra é circular: o ajuste está inflado. A confirmação exige <b>dados novos</b>.</p></div>

<h3>Os extremos: quantos fatores?</h3>
<ul>
<li>Correlações todas próximas de zero (cada teste mede algo isolado): a matriz é quase uma identidade, os autovalores são todos ≈ 1, não há fator comum. Não adianta fatorar (o teste de esfericidade de Bartlett não rejeita).</li>
<li>Correlações todas próximas de 1: um único autovalor enorme (por exemplo 5,95 em 6 itens) e o resto ≈ 0. Um fator geral.</li>
<li>Se você só tem a matriz de covariância, converta em correlação com <code>cov2cor()</code> antes de olhar autovalores.</li>
</ul>

<h3>Estratégias</h3>
<table>
<tr><th>Estratégia</th><th>Como</th></tr>
<tr><td>Amostra dividida (<i>split-half</i>)</td><td>sorteia metades: AFE em uma, AFC na outra (exige amostra grande)</td></tr>
<tr><td>Nova coleta</td><td>AFC em amostra independente, a melhor opção</td></tr>
<tr><td>Validação cruzada</td><td>repete em várias partições e compara</td></tr>
</table>

<h3>Tamanho da amostra: regras e poder</h3>
<ul>
<li>Regras práticas: n &gt; 200 (Kline); razão n:t de 10:1 a 20:1 entre casos e parâmetros livres. São apenas orientações.</li>
<li>O que importa de fato: cargas altas e muitos indicadores por fator exigem menos casos; modelos complexos, cargas baixas e itens ordinais exigem mais.</li>
<li>Planejamento formal: poder para RMSEA (MacCallum, Browne e Sugawara, 1996), testando \( H_0:\varepsilon\le 0{,}05 \) contra \( \varepsilon=0{,}08 \), com \( \lambda_{nc}=(n-1)\,df\,\varepsilon^2 \) usando a qui-quadrado não central.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939
X &lt;- paste0("x", 1:9)
set.seed(2026)
idx &lt;- sample(nrow(HS))                    # embaralha os 301 alunos
a &lt;- HS[idx[1:150], X]                     # amostra exploratória
b &lt;- HS[idx[151:301], X]                   # amostra confirmatória
ef &lt;- factanal(a, factors = 3, rotation = "promax")
print(ef$loadings, cutoff = .3)
# monta a sintaxe lavaan: cada item vai para o fator de maior carga
L &lt;- unclass(ef$loadings); alvo &lt;- apply(abs(L), 1, which.max)
mod &lt;- paste0("F", 1:3, " =~ ", sapply(1:3, function(k) paste(X[alvo == k], collapse = " + ")),
              collapse = "\n")
cat(mod, "\n")
ind &lt;- c("chisq", "df", "cfi", "tli", "rmsea", "srmr")
round(rbind(exploratoria = fitMeasures(cfa(mod, data = a), ind),
            confirmatoria = fitMeasures(cfa(mod, data = b), ind)), 3)
# poder para testar "ajuste próximo" (RMSEA 0,05 contra 0,08) pela qui-quadrado não central
poder_rmsea &lt;- function(n, df, e0 = .05, e1 = .08, alfa = .05) {
  ncp0 &lt;- (n - 1) * df * e0^2; ncp1 &lt;- (n - 1) * df * e1^2
  crit &lt;- qchisq(1 - alfa, df, ncp0)        # valor crítico sob H0
  1 - pchisq(crit, df, ncp1)                # poder sob H1
}
n &lt;- c(50, 100, 200, 300, 500)
round(rbind(gl5 = sapply(n, poder_rmsea, df = 5), gl24 = sapply(n, poder_rmsea, df = 24),
            gl100 = sapply(n, poder_rmsea, df = 100)), 2)</pre>
<p>Observe: a AFE separa os itens nos três fatores esperados. A AFC na amostra exploratória dá CFI = 0,942 e SRMR = 0,054; na amostra de confirmação, CFI = 0,929 e SRMR = 0,084. O ajuste cai, como esperado, e o SRMR mostra isso melhor. Sobre o poder: com 24 gl, n = 100 dá poder 0,27 e n = 500 dá 0,91; com 5 gl, nem n = 500 chega a 0,40. Modelos com poucos graus de liberdade precisam de amostras muito maiores para o teste de RMSEA ter poder.</p>

<div class="quiz" data-correta="2">
  <p>Qual procedimento é <b>circular</b>?</p>
  <ol><li>Fazer AFE em metade dos dados e AFC na outra metade</li><li>Fazer AFE e depois AFC na mesma amostra e tomar o bom ajuste como confirmação</li><li>Fazer AFC em uma nova coleta</li></ol>
  <div class="explica">A estrutura foi escolhida por ajustar-se àqueles dados; ajustá-la de novo aos mesmos dados não testa nada.</div>
</div>

<div class="sintese"><ul>
<li>AFE gera hipóteses; AFC as testa, em amostra independente.</li>
<li>Amostra dividida ou nova coleta evitam a circularidade.</li>
<li>O n necessário depende de cargas, df e do critério de ajuste; planeje o poder para o RMSEA.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-13',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Um modelo tem 10 itens e dois fatores correlacionados de 5 itens cada (escala por indicador marcador). Calcule os graus de liberdade.</p>
  <details><summary>Dica</summary><p>Informações: p(p+1)/2. Parâmetros: cargas livres (uma por fator é fixada), erros, variâncias dos fatores e covariância.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Informações: 10·11/2 = 55. Parâmetros livres: 8 cargas (10 menos 2 marcadores) + 10 variâncias de erro + 2 variâncias de fator + 1 covariância = 21.</p>
    <p><b>Resposta:</b> df = 55 − 21 = 34.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Diga se cada modelo é identificado e testável: (a) um fator com 2 itens; (b) um fator com 3 itens; (c) dois fatores correlacionados com 2 itens cada.</p>
  <details><summary>Dica</summary><p>Calcule df em cada caso.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) p = 2 dá 3 informações; parâmetros: 1 carga livre + 2 erros + 1 variância = 4. df = −1: subidentificado.</p>
    <p>(b) p = 3 dá 6 informações; parâmetros: 2 + 3 + 1 = 6. df = 0: identificado, mas saturado (sem teste de ajuste).</p>
    <p>(c) p = 4 dá 10 informações; parâmetros: 2 cargas + 4 erros + 2 variâncias + 1 covariância = 9. df = 1: identificado e testável.</p>
    <p><b>Resposta:</b> (a) não; (b) sim, sem teste; (c) sim, com 1 gl.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Em n = 100, os erros-padrão das médias de duas variáveis são 0,5 e 0,2, e a correlação entre elas é 0,40. Qual a covariância?</p>
  <details><summary>Dica</summary><p>σ = EP·√n; depois s = r·σ₁·σ₂.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>σ₁ = 0,5·10 = 5; σ₂ = 0,2·10 = 2. s = 0,40·5·2 = 4.</p>
    <p><b>Resposta:</b> covariância = 4.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Um modelo tem χ² = 45 (15 gl). O baseline tem χ² = 620 (21 gl). N = 250. Calcule CFI, TLI e RMSEA e dê um parecer.</p>
  <details><summary>Dica</summary><p>Use as fórmulas da seção 6-7.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>CFI = 1 − (45−15)/(620−21) = 1 − 30/599 = 0,950.</p>
    <p>TLI = (620/21 − 45/15)/(620/21 − 1) = (29,52 − 3)/28,52 = 0,930.</p>
    <p>RMSEA = √[30/(15·249)] = √0,00803 = 0,090.</p>
    <p><b>Resposta:</b> CFI 0,95 (limítrofe), TLI 0,93 (abaixo de 0,95), RMSEA 0,09 (acima de 0,08). O ajuste é apenas sofrível: os índices pedem inspeção de resíduos e índices de modificação.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> O modelo A (χ² = 120, 30 gl) está aninhado no modelo B (χ² = 95, 27 gl). Teste a diferença a 5% (crítico de χ²(3) = 7,81) e decida.</p>
  <details><summary>Dica</summary><p>Subtraia os χ² e os gl.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Δχ² = 25 com Δdf = 3. Como 25 &gt; 7,81, rejeita-se a hipótese de que as restrições de A são toleráveis (p ≈ 1,5 × 10⁻⁵).</p>
    <p><b>Resposta:</b> fica o modelo B.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Numa mediação, a = 0,5, b = 0,4 e c′ = 0,2. Calcule os efeitos indireto e total e a proporção mediada.</p>
  <details><summary>Dica</summary><p>Proporção mediada = indireto / total.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Indireto = 0,5·0,4 = 0,20. Total = 0,2 + 0,20 = 0,40. Proporção = 0,20/0,40 = 0,5.</p>
    <p><b>Resposta:</b> metade do efeito total passa pelo mediador.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Um modelo tem χ² = 60 com 20 gl em N = 200. Se o mesmo desajuste (F<sub>ML</sub>) se mantivesse com N = 600, quais seriam χ², o resultado do teste e o RMSEA? O que isso ensina?</p>
  <details><summary>Dica</summary><p>χ² = N·F; RMSEA = √[(χ²−df)/(df·(N−1))].</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>F = 60/200 = 0,30. Com N = 600: χ² = 180 (p muito menor). RMSEA em N = 200: √[40/(20·199)] = 0,100. Em N = 600: √[160/(20·599)] = 0,116.</p>
    <p><b>Resposta:</b> χ² triplica; o teste rejeita com folga; o RMSEA estima a mesma discrepância populacional, mas o desconto de "−df" pesa menos com n grande. O RMSEA não é invariante em amostras pequenas, e o χ² nunca é.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>8.</b> Em um modelo com apenas duas latentes F1 e F2, o pesquisador compara três versões: F1 → F2, F2 → F1 e F1 ↔ F2 (correlação). Quanto vale a diferença de ajuste entre elas? Por quê?</p>
  <details><summary>Dica</summary><p>Conte os parâmetros de cada versão.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Nas três versões, a relação entre as latentes usa exatamente 1 parâmetro livre (β ou φ) mais variâncias. Os modelos têm o mesmo df e geram a mesma matriz implícita: são <b>equivalentes</b>.</p>
    <p><b>Resposta:</b> diferença zero. O ajuste não decide a direção causal; só a teoria, o delineamento e a ordem temporal decidem.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Simule n = 200 de um modelo de mediação com a = 0,5, b = 0,4 e c′ = 0,2 (tudo padronizado). Estime o efeito indireto com intervalo por <i>bootstrap</i> e compare com o valor verdadeiro (0,20).</p>
  <details><summary>Dica</summary><p>Use simulateData com variâncias residuais 0,75; depois sem(..., se = "bootstrap") e parameterEstimates(boot.ci.type = "perc").</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>O bootstrap reamostra os dados muitas vezes e refaz o modelo. O IC percentil do produto a·b não supõe normalidade. Use poucas réplicas aqui para ser rápido; num estudo real, 1000 ou mais.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(2024)
pop &lt;- "M ~ .5*X
Y ~ .4*M + .2*X
X ~~ 1*X
M ~~ .75*M
Y ~~ .75*Y"
d &lt;- simulateData(pop, sample.nobs = 200)
fit &lt;- sem("M ~ a*X
Y ~ b*M + cp*X
ind := a*b
tot := cp + a*b", data = d, se = "bootstrap", bootstrap = 100)
subset(parameterEstimates(fit, boot.ci.type = "perc"), op == ":=")[, c("lhs", "est", "se", "ci.lower", "ci.upper")]</pre>
    <p><b>Resposta:</b> a estimativa do indireto é 0,13 (erro-padrão 0,035) com IC de 0,05 a 0,20: contém o valor verdadeiro (0,20), que fica na borda superior. Uma só amostra de 200 oscila em torno do valor verdadeiro. Total estimado: 0,45.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10. (R)</b> Simule n = 300 de dois fatores correlacionados (φ = 0,5; quatro itens cada, cargas 0,7). Compare o modelo de um fator com o de dois fatores e interprete.</p>
  <details><summary>Dica</summary><p>Fixe as variâncias residuais em 0,51 e as dos fatores em 1; compare com anova().</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>O modelo de um fator impõe φ = 1. Como φ verdadeiro é 0,5, ele deve ajustar bem pior, e o Δχ² (1 gl) deve ser enorme.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(10)
pop2 &lt;- "F1 =~ .7*a1 + .7*a2 + .7*a3 + .7*a4
F2 =~ .7*b1 + .7*b2 + .7*b3 + .7*b4
F1 ~~ .5*F2
F1 ~~ 1*F1
F2 ~~ 1*F2
a1 ~~ .51*a1
a2 ~~ .51*a2
a3 ~~ .51*a3
a4 ~~ .51*a4
b1 ~~ .51*b1
b2 ~~ .51*b2
b3 ~~ .51*b3
b4 ~~ .51*b4"
d2 &lt;- simulateData(pop2, sample.nobs = 300)
m1 &lt;- cfa("g =~ a1+a2+a3+a4+b1+b2+b3+b4", data = d2)
m2 &lt;- cfa("F1 =~ a1+a2+a3+a4
F2 =~ b1+b2+b3+b4", data = d2)
anova(m1, m2)
round(sapply(list(um = m1, dois = m2), fitMeasures, c("chisq", "df", "cfi", "tli", "rmsea", "srmr")), 3)
round(lavInspect(m2, "cor.lv")[2, 1], 3)   # correlação estimada entre os fatores</pre>
    <p><b>Resposta:</b> um fator: χ²(20) = 246,4, CFI = 0,69, RMSEA = 0,19. Dois fatores: χ²(19) = 36,7, CFI = 0,98, RMSEA = 0,056. Δχ² = 209,6 com 1 gl. A correlação estimada entre fatores é 0,46, perto do 0,5 verdadeiro.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R)</b> Existe um "fator geral de tamanho do corpo"? Simule cinco medidas (MC, CA, CC, CTT e CU) de 159 machos e 159 fêmeas a partir de um fator geral e verifique com AFE e AFC por sexo.</p>
  <details><summary>Dica</summary><p>Autovalores da matriz de correlação (um autovalor dominante sugere um fator); factanal com 1 fator; cfa com um fator por grupo.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Cargas verdadeiras de 0,60 a 0,85: tudo vem de um fator geral. A AFE deve mostrar um autovalor dominante e cargas altas; a AFC de um fator, ajuste aceitável. Note: com 5 itens, df = 5 e o RMSEA fica instável.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(99)
gera &lt;- function(n) {
  pop &lt;- paste0("G =~ .85*MC + .8*CA + .75*CC + .6*CTT + .65*CU
G ~~ 1*G
MC ~~ ", 1 - .85^2, "*MC
CA ~~ ", 1 - .8^2, "*CA
CC ~~ ", 1 - .75^2, "*CC
CTT ~~ ", 1 - .6^2, "*CTT
CU ~~ ", 1 - .65^2, "*CU")
  simulateData(pop, sample.nobs = n)
}
mac &lt;- gera(159); fem &lt;- gera(159)
round(eigen(cor(mac))$values, 2)                     # um autovalor dominante?
print(factanal(mac, factors = 1)$loadings, digits = 2)
mod &lt;- "G =~ MC + CA + CC + CTT + CU"
for (d in list(mac, fem))
  print(round(fitMeasures(cfa(mod, data = d), c("chisq", "df", "pvalue", "cfi", "rmsea", "srmr")), 3))</pre>
    <p><b>Resposta:</b> autovalores 3,53; 0,52; 0,46; 0,30; 0,19 (um fator dominante). Cargas na AFE de 0,69 a 0,92. AFC: machos χ²(5) = 8,85 (p = 0,115), CFI = 0,99, RMSEA = 0,070; fêmeas χ²(5) = 3,36 (p = 0,645), CFI = 1,00. Há evidência de um fator geral nos dois sexos (nos dados simulados, claro: em dados reais é preciso conferir a invariância entre sexos).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R)</b> Qual é o menor n para ter 80% de poder no teste de ajuste próximo do RMSEA (0,05 contra 0,08) com 24 gl? E com 5 gl?</p>
  <details><summary>Dica</summary><p>Varie n em uma sequência e pegue o primeiro com poder ≥ 0,80 usando a função poder_rmsea da seção 6-12.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r">poder_rmsea &lt;- function(n, df, e0 = .05, e1 = .08, alfa = .05) {
  ncp0 &lt;- (n - 1) * df * e0^2; ncp1 &lt;- (n - 1) * df * e1^2
  crit &lt;- qchisq(1 - alfa, df, ncp0)
  1 - pchisq(crit, df, ncp1)
}
ns &lt;- 50:3000
min_n &lt;- function(df) ns[which(sapply(ns, poder_rmsea, df = df) &gt;= .80)[1]]
c(gl24 = min_n(24), gl5 = min_n(5))</pre>
    <p><b>Resposta:</b> com 24 gl, n = 375. Com 5 gl, n = 1464, quase quatro vezes mais. Menos graus de liberdade, mais casos necessários.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-14',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1457056',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R (lavaan)</th></tr>
<tr><td>Diagrama</td><td>retângulo = observada; elipse = latente; seta = efeito; correlação = produto no caminho</td><td><code>=~</code>, <code>~</code>, <code>~~</code></td></tr>
<tr><td>Entrada</td><td>σ = EP·√n; s = r·σ<sub>i</sub>·σ<sub>j</sub>; ML precisa de S e n</td><td><code>lav_getcov</code>, <code>lav_cor2cov</code>, <code>sample.cov</code>, <code>sample.nobs</code></td></tr>
<tr><td>Mediação</td><td>indireto = a·b; total = c′ + a·b</td><td><code>ind := a*b</code></td></tr>
<tr><td>Identificação</td><td>df = p(p+1)/2 − t; ≥ 3 itens por fator; escala: marcador ou variância 1</td><td><code>std.lv = TRUE</code></td></tr>
<tr><td>Estimação ML</td><td>F<sub>ML</sub> = ln|Σ| + tr(SΣ⁻¹) − ln|S| − p; χ² = N·F<sub>ML</sub>; H<sub>0</sub>: Σ = Σ(θ)</td><td><code>cfa</code>, <code>sem</code>, <code>estimator = "MLR"</code></td></tr>
<tr><td>Ajuste</td><td>CFI, TLI ≥ 0,95; RMSEA ≤ 0,06; SRMR ≤ 0,08 (orientações)</td><td><code>fitMeasures()</code></td></tr>
<tr><td>Amostra</td><td>χ² cresce com n; SRMR e outros índices não; AIC/BIC só na mesma amostra</td><td>—</td></tr>
<tr><td>Cargas e resíduos</td><td>R² = λ*²; MI só com teoria</td><td><code>standardizedSolution</code>, <code>modindices</code>, <code>resid</code></td></tr>
<tr><td>Aninhados</td><td>Δχ² ~ χ²(Δdf); AIC, BIC para não aninhados</td><td><code>anova()</code>, <code>lavTestLRT</code></td></tr>
<tr><td>Validade</td><td>AVE = média λ*²; CR; AVE &gt; φ²</td><td><code>lavInspect(fit, "cor.lv")</code></td></tr>
<tr><td>AFE → AFC</td><td>amostras independentes; poder do RMSEA</td><td><code>factanal</code>, <code>qchisq(..., ncp)</code></td></tr>
</table>
<p>Referências: Brown, T. A. (2015). <i>Confirmatory Factor Analysis for Applied Research</i> (2ª ed.); Kline, R. B. (2016). <i>Principles and Practice of Structural Equation Modeling</i> (4ª ed.); Beaujean, A. A. (2014). <i>Latent Variable Modeling Using R</i>; Hu, L. e Bentler, P. M. (1999), <i>Structural Equation Modeling</i> 6, 1-55.</p>
`,
    },
  ],
});
