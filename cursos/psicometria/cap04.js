registrarCapitulo('psicometria', {
  n: 4,
  titulo: 'Confiabilidade',
  objetivos: [
    'Definir confiabilidade pela teoria clássica e interpretá-la como razão de variâncias',
    'Distinguir teste-reteste, formas paralelas e consistência interna',
    'Calcular e interpretar o alfa de Cronbach, conhecendo suas premissas (tau-equivalência)',
    'Calcular o ômega de McDonald e saber quando ele é preferível ao alfa',
    'Usar o erro padrão de medida para construir intervalos em torno de um escore',
    'Interpretar correlações item-total e aplicar a fórmula de Spearman-Brown',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '4-1',
      titulo: 'O que é confiabilidade',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>Você mede a pressão de um paciente três vezes e obtém 118, 135 e 124. Qual é a pressão dele? Quanto menos as medidas variarem entre si <i>por acaso</i>, mais podemos confiar em cada uma. Essa ideia é a <b>confiabilidade</b> (<i>reliability</i>, também chamada precisão ou fidedignidade).</p>

<div class="ideia"><p><b>Ideia central:</b> na teoria clássica (\( X=T+E \), capítulo 1), confiabilidade é a <b>fração da variância dos escores observados que é variância verdadeira</b>:</p></div>
<div class="formula">\[ \rho_{XX'}=\frac{\sigma^2_T}{\sigma^2_X}=\frac{\sigma^2_T}{\sigma^2_T+\sigma^2_E}=1-\frac{\sigma^2_E}{\sigma^2_X} \]</div>

<p>Valores: 0 (só ruído) a 1 (sem erro). Uma confiabilidade de 0,80 diz que 80% das diferenças entre as pessoas refletem diferenças verdadeiras. Mexa nos controles: mantendo a variância verdadeira, aumentar o erro derruba a confiabilidade, e para um erro fixo, uma amostra mais heterogênea (maior \( \sigma^2_T \)) a eleva.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"v/(v+x)","params":{"v":[10,200,1,64]},"x":[0,200],"y":[0,1],"xl":"variância do erro","yl":"confiabilidade","titulo":"Confiabilidade = σ²T / (σ²T + σ²E)","rotulos":["confiabilidade"]}'></div>

<h3>Confiabilidade de quê?</h3>
<p>Não é do instrumento "em si", e sim dos <b>escores</b> numa população, num contexto. Dizer "a escala tem alfa 0,85" sem dizer onde é incompleto. Os valores de referência usuais (cerca de 0,70 para pesquisa em grupos e 0,90 ou mais para decisões individuais; Nunnally e Bernstein, 1994) são <b>convenções</b>, não verdades.</p>

<h3>Agora em R</h3>
<p>Vamos ver a dependência da população. Duas formas paralelas (mesmo T, erros independentes): a correlação entre elas estima a confiabilidade. Depois repetimos só com quem tem escore entre 45 e 55 (grupo homogêneo).</p>
<pre class="r">set.seed(101)
n &lt;- 5000
T_ver &lt;- rnorm(n, 50, 8)
X1 &lt;- T_ver + rnorm(n, 0, 4)       # forma 1
X2 &lt;- T_ver + rnorm(n, 0, 4)       # forma 2 (paralela)
dentro &lt;- X1 &gt; 45 &amp; X1 &lt; 55       # grupo homogêneo (faixa estreita de escores)
round(c(todos = cor(X1, X2), faixa_estreita = cor(X1[dentro], X2[dentro])), 2)</pre>
<p>Observe: na amostra completa, a correlação entre as formas é 0,81 (teórico 0,80); na faixa estreita cai para 0,38. O instrumento é o mesmo, a população é que mudou.</p>

<div class="quiz" data-correta="2">
  <p>Um teste tem \( \sigma^2_X=50 \) e \( \sigma^2_E=10 \). Qual a confiabilidade?</p>
  <ol><li>0,10</li><li>0,80</li><li>0,20</li></ol>
  <div class="explica">\( \rho=1-\sigma^2_E/\sigma^2_X=1-10/50=0{,}80 \).</div>
</div>

<div class="sintese"><ul>
<li>Confiabilidade = \( \sigma^2_T/\sigma^2_X \): fração da variância que é "verdadeira".</li>
<li>Depende da população: grupos homogêneos reduzem a confiabilidade.</li>
<li>Os valores de referência (0,70; 0,90) são convenções.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-2',
      titulo: 'Teste-reteste, formas paralelas e metades',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<p>A confiabilidade diz que o escore é estável sob repetições. Mas "repetir" pode significar coisas diferentes: aplicar de novo daqui a duas semanas? Aplicar uma forma alternativa? Ou dividir o teste em duas metades? Cada uma responde a uma fonte de erro diferente.</p>

<table>
<tr><th>Método</th><th>Como se faz</th><th>Fonte de erro que avalia</th><th>Limitação</th></tr>
<tr><td><b>Teste-reteste</b></td><td>Mesma escala, mesmas pessoas, dois momentos (em geral 2 a 4 semanas)</td><td>Instabilidade no tempo (estabilidade)</td><td>Memória e mudança real do construto; intervalo mal escolhido</td></tr>
<tr><td><b>Formas paralelas</b></td><td>Duas versões equivalentes, aplicadas às mesmas pessoas</td><td>Diferenças de conteúdo entre formas (equivalência)</td><td>Difícil construir formas realmente paralelas</td></tr>
<tr><td><b>Duas metades</b></td><td>Divide-se o teste em duas partes (ex.: ímpares e pares) e correlacionam-se</td><td>Consistência interna (uma só aplicação)</td><td>Depende de como se divide; subestima a confiabilidade do teste inteiro</td></tr>
</table>

<h3>Teste-reteste: correlação ou ICC?</h3>
<p>A correlação de Pearson entre as duas aplicações mede se as pessoas mantêm a <i>ordem</i>, não se mantêm os <i>valores</i>. Se todos subiram 6 pontos no reteste, a correlação continua alta, embora o escore tenha mudado. O <b>coeficiente de correlação intraclasse (ICC)</b> considera também esse deslocamento (no ICC de concordância absoluta). Para escores contínuos, prefira reportar o ICC, com seu intervalo de confiança.</p>

<h3>Metades e a correção de Spearman-Brown</h3>
<p>Se a correlação entre as metades é \( r_h \), ela mede a confiabilidade de um teste com <i>metade</i> dos itens. Para estimar a do teste inteiro, aplica-se a fórmula de <b>Spearman-Brown</b> (veja a <a href="#/psicometria/4/4-7">seção 4-7</a>):</p>
<div class="formula">\[ \rho_{XX'}=\frac{2\,r_h}{1+r_h} \]</div>
<div class="exemplo"><h4>Exemplo</h4><p>\( r_h=0{,}66 \) entre ímpares e pares. Então \( \rho=2\times0{,}66/1{,}66=0{,}795\approx0{,}80 \).</p></div>

<h3>Agora em R</h3>
<p>Primeiro, teste-reteste (300 pessoas, erro de medida em cada ocasião) com e sem um deslocamento sistemático de 6 pontos. Depois, as duas metades de uma escala de 8 itens.</p>
<pre class="r" data-pacotes="psych,lme4">set.seed(7)
n &lt;- 300
traco &lt;- rnorm(n, 50, 10)
t1  &lt;- traco + rnorm(n, 0, 5)        # primeira aplicação
t2  &lt;- traco + rnorm(n, 0, 5)        # segunda aplicação
t2b &lt;- t2 + 6                        # segunda aplicação com deslocamento sistemático
round(c(pearson = cor(t1, t2), pearson_deslocado = cor(t1, t2b)), 2)

icc  &lt;- psych::ICC(cbind(t1, t2))$results
icc2 &lt;- psych::ICC(cbind(t1, t2b))$results
setNames(round(icc$ICC[1:3], 2), icc$type[1:3])     # sem deslocamento
setNames(round(icc2$ICC[1:3], 2), icc2$type[1:3])   # com deslocamento

# metades: itens ímpares x pares de uma escala de 8 itens
set.seed(5)
theta &lt;- rnorm(n)
it &lt;- sapply(rep(0.6, 8), function(l) l * theta + sqrt(1 - l^2) * rnorm(n))
impar &lt;- rowSums(it[, c(1, 3, 5, 7)])
par_  &lt;- rowSums(it[, c(2, 4, 6, 8)])
r_h &lt;- cor(impar, par_)
round(c(r_metades = r_h, spearman_brown = 2 * r_h / (1 + r_h),
        alfa = psych::alpha(it)$total$raw_alpha), 3)</pre>
<p>Observe: o Pearson fica em 0,81 nas duas situações, mas o ICC de concordância absoluta (ICC1 e ICC2) cai para 0,71 e 0,73 com o deslocamento. Nas metades, a correlação de 0,66 vira 0,80 após Spearman-Brown, praticamente o alfa (0,80).</p>

<div class="atencao"><p><b>Pegadinha:</b> um reteste baixo não significa necessariamente que a escala é ruim: o construto pode ter mudado de verdade (um <i>estado</i>, como humor, deve variar). Estabilidade só é esperada para <b>traços</b> (capítulo 3).</p></div>

<div class="quiz" data-correta="3">
  <p>Todos os participantes aumentaram exatamente 5 pontos no reteste. Pearson e ICC de concordância absoluta serão:</p>
  <ol><li>Ambos baixos</li><li>Pearson baixo e ICC alto</li><li>Pearson alto e ICC menor</li></ol>
  <div class="explica">O Pearson ignora o deslocamento (as posições relativas se mantêm); o ICC de concordância absoluta o penaliza.</div>
</div>

<div class="sintese"><ul>
<li>Teste-reteste: estabilidade; formas paralelas: equivalência; metades: consistência interna.</li>
<li>Prefira ICC ao Pearson no reteste de escores contínuos.</li>
<li>Metades: corrigir com Spearman-Brown, \( 2r_h/(1+r_h) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-3',
      titulo: 'Consistência interna: o alfa de Cronbach',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>Quase ninguém reaplica um teste. Então como estimar confiabilidade com uma única aplicação? A ideia: se os itens medem a mesma coisa, eles devem andar juntos. O <b>alfa de Cronbach</b> (1951) resume o quanto os itens covariam.</p>

<div class="ideia"><p><b>Ideia central:</b> o alfa compara a variância do escore total com a soma das variâncias dos itens. Se os itens covariam muito, a variância do total é bem maior que a soma das variâncias individuais.</p></div>

<div class="formula">\[ \alpha=\frac{k}{k-1}\left(1-\frac{\sum_{i=1}^{k}\sigma^2_i}{\sigma^2_X}\right) \]</div>
<p>com \( k \) itens, \( \sigma^2_i \) a variância do item \( i \) e \( \sigma^2_X \) a variância do escore total. Com itens padronizados, é equivalente à forma baseada na correlação média entre itens \( \bar r \):</p>
<div class="formula">\[ \alpha_{\text{pad}}=\frac{k\,\bar r}{1+(k-1)\,\bar r} \]</div>

<div class="exemplo"><h4>Exemplo</h4><p>\( k=4 \) itens com correlação média \( \bar r=0{,}40 \): \( \alpha=\dfrac{4\times0{,}40}{1+3\times0{,}40}=\dfrac{1{,}6}{2{,}2}\approx0{,}73 \). Com os mesmos \( \bar r \) e \( k=8 \): \( 3{,}2/3{,}8\approx0{,}84 \). Mais itens, mais alfa (veja a seção 4-7).</p></div>

<h3>Premissas, quase sempre esquecidas</h3>
<ol>
<li><b>Tau-equivalência:</b> todos os itens têm a <i>mesma carga</i> (medem o traço com a mesma intensidade). Se as cargas diferem (modelo congenérico), o alfa <b>subestima</b> a confiabilidade (<a href="#/psicometria/4/4-4">seção 4-4</a>).</li>
<li><b>Unidimensionalidade:</b> um único traço. Mas atenção: um alfa alto <b>não prova</b> unidimensionalidade (Cortina, 1993; Sijtsma, 2009); um conjunto bidimensional pode ter alfa elevado.</li>
<li><b>Erros não correlacionados</b> entre itens (por exemplo, sem itens quase idênticos ou efeitos de método). Erros correlacionados <b>inflam</b> o alfa.</li>
<li>Itens <b>reflexivos</b> e corretamente invertidos (capítulos 1 e 2).</li>
<li>Itens tratados como contínuos. Para itens ordinais curtos, o alfa baseado em correlações policóricas (alfa ordinal) é uma alternativa.</li>
</ol>

<div class="atencao"><p><b>Pegadinhas:</b> (1) alfa não é "o" indicador de qualidade de uma escala: depende de \( k \), das cargas e da dimensionalidade; (2) alfa muito alto (por exemplo, acima de 0,95) pode indicar redundância, itens quase repetidos; (3) o alfa sozinho, sem verificação de estrutura, não vale.</p></div>

<h3>Agora em R</h3>
<p>Seis itens com cargas diferentes (0,8 a 0,4, portanto não tau-equivalentes). Calculamos o alfa à mão pela fórmula, pela correlação média e com <code>psych::alpha</code>, para conferir que os três coincidem.</p>
<pre class="r" data-pacotes="psych">set.seed(2027)
n &lt;- 400
theta &lt;- rnorm(n)
carga &lt;- c(0.8, 0.7, 0.7, 0.6, 0.5, 0.4)
itens &lt;- sapply(carga, function(l) l * theta + sqrt(1 - l^2) * rnorm(n))
colnames(itens) &lt;- paste0("i", 1:6)

S &lt;- cov(itens); k &lt;- ncol(S)
alfa_mao &lt;- k / (k - 1) * (1 - sum(diag(S)) / sum(S))   # 1 - soma das variâncias / variância do total
rbar &lt;- mean(cor(itens)[lower.tri(diag(k))])             # correlação média entre itens
alfa_pad &lt;- k * rbar / (1 + (k - 1) * rbar)
round(c(a_mao = alfa_mao, padronizado = alfa_pad, psych = psych::alpha(itens)$total$raw_alpha), 3)
round(rbar, 3)</pre>
<p>Observe: as três contas dão 0,788, e a correlação média entre os itens é 0,382. A coincidência entre alfa bruto e padronizado aqui é praticamente exata porque os itens simulados têm variâncias parecidas; em dados reais podem diferir um pouco.</p>

<div class="quiz" data-correta="1">
  <p>Uma escala de 10 itens tem alfa de 0,92. O que se pode concluir com segurança?</p>
  <ol><li>Os itens covariam muito; nada se pode afirmar sobre unidimensionalidade apenas com o alfa</li><li>A escala é unidimensional</li><li>A escala é válida</li></ol>
  <div class="explica">Alfa alto indica forte covariância média entre itens, mas pode ocorrer com estrutura multidimensional; e confiabilidade não implica validade.</div>
</div>

<div class="sintese"><ul>
<li>\( \alpha=\frac{k}{k-1}\big(1-\sum\sigma^2_i/\sigma^2_X\big) \); padronizado: \( k\bar r/(1+(k-1)\bar r) \).</li>
<li>Premissas: tau-equivalência, unidimensionalidade, erros não correlacionados, itens reflexivos.</li>
<li>Alfa alto não prova unidimensionalidade nem validade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-4',
      titulo: 'Tau-equivalência e o ômega de McDonald',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Na vida real, nenhum item é tão bom quanto o outro: uns carregam muito o traço, outros pouco. Como medir a confiabilidade respeitando isso? O <b>ômega</b> (McDonald, 1999) faz exatamente isso: usa as cargas fatoriais de cada item.</p>

<figure class="diagrama">
<svg viewBox="0 0 332 230" width="332" role="img" aria-label="Modelo de um fator com 4 itens"><defs><marker id="m-cg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="139.8" y1="61.3" x2="67.5" y2="120" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><text x="86" y="90.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,9</text><line x1="49" y1="191" x2="49" y2="150" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="155.9" y1="64.5" x2="133.2" y2="120" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><text x="129.4" y="92" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,7</text><line x1="127" y1="191" x2="127" y2="150" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="176.1" y1="64.5" x2="198.8" y2="120" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><text x="202.6" y="92" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,5</text><line x1="205" y1="191" x2="205" y2="150" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="192.2" y1="61.3" x2="264.5" y2="120" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><text x="246" y="90.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,3</text><line x1="283" y1="191" x2="283" y2="150" marker-end="url(#m-cg)" style="stroke:currentColor;stroke-width:1.6;"/><ellipse cx="166" cy="40" rx="50" ry="25" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="166" y="45">θ</tspan></text><rect x="21" y="120" width="56" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="49" y="140">X1</tspan></text><circle cx="49" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="49" y="210">ε1</tspan></text><rect x="99" y="120" width="56" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="127" y="140">X2</tspan></text><circle cx="127" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="127" y="210">ε2</tspan></text><rect x="177" y="120" width="56" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="205" y="140">X3</tspan></text><circle cx="205" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="205" y="210">ε3</tspan></text><rect x="255" y="120" width="56" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="283" y="140">X4</tspan></text><circle cx="283" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="283" y="210">ε4</tspan></text></svg>
<figcaption>Modelo congenérico: um único traço, mas cargas diferentes (0,9 a 0,3). Se todas as cargas fossem iguais, o modelo seria tau-equivalente.</figcaption>
</figure>

<h3>Modelos de medida e confiabilidade</h3>
<table>
<tr><th>Modelo</th><th>Cargas</th><th>Coeficiente adequado</th></tr>
<tr><td><b>Paralelo</b></td><td>Iguais, e erros iguais</td><td>Alfa (= ômega)</td></tr>
<tr><td><b>Tau-equivalente</b></td><td>Iguais, erros diferentes</td><td>Alfa (= ômega)</td></tr>
<tr><td><b>Congenérico</b></td><td>Diferentes</td><td><b>Ômega</b> (alfa subestima)</td></tr>
</table>

<h3>Ômega total</h3>
<p>Num modelo de um fator com itens padronizados, cargas \( \lambda_i \) e variâncias de erro \( \theta_i=1-\lambda_i^2 \):</p>
<div class="formula">\[ \omega=\frac{\left(\sum_{i=1}^{k}\lambda_i\right)^2}{\left(\sum_{i=1}^{k}\lambda_i\right)^2+\sum_{i=1}^{k}\theta_i} \]</div>
<p>A interpretação é a mesma do alfa: proporção da variância do escore total que é devida ao traço. Quando todas as cargas são iguais, \( \omega=\alpha \); com cargas desiguais, \( \omega\ge\alpha \) (Dunn et al., 2014; McNeish, 2018; Hayes e Coutts, 2020 recomendam o ômega no lugar do alfa).</p>

<div class="exemplo"><h4>Conta à mão com 4 itens</h4>
<p>Cargas 0,9; 0,7; 0,5; 0,3. \( \sum\lambda=2{,}4 \), \( (\sum\lambda)^2=5{,}76 \). Erros: \( 0{,}19+0{,}51+0{,}75+0{,}91=2{,}36 \). \( \omega=5{,}76/(5{,}76+2{,}36)\approx0{,}709 \). O alfa teórico dá cerca de 0,677: o alfa subestima porque as cargas são muito desiguais.</p></div>

<h3>Mais de um fator: ômega hierárquico e ECV</h3>
<p>Com uma estrutura bifatorial (fator geral + fatores de grupo), há três quantidades. O <b>ômega total</b> (\( \omega_t \)) é a proporção da variância explicada por <i>todos</i> os fatores comuns. O <b>ômega hierárquico</b> (\( \omega_h \)) é a proporção explicada <i>só pelo fator geral</i>. A <b>variância comum explicada pelo fator geral (ECV)</b> é a razão entre a variância do fator geral e a variância comum total. Se \( \omega_h \) e a ECV são altos, o escore total reflete sobretudo um traço geral e a unidimensionalidade é defensável; se são baixos, os fatores de grupo importam e o escore total mistura dimensões. (No <a href="#/psicometria/9/9-1">capítulo 9</a> isso volta como critério para escolher entre modelos.)</p>

<h3>Agora em R</h3>
<p>Primeiro, quatro itens congenéricos com cargas 0,9; 0,7; 0,5; 0,3: comparamos alfa e ômega. A função <code>omega</code> do psych precisa do pacote GPArotation, que é carregado automaticamente.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(42)
cong &lt;- psych::sim.congeneric(loads = c(0.9, 0.7, 0.5, 0.3), N = 500, short = FALSE)
itens &lt;- cong$observed
a  &lt;- psych::alpha(itens)$total$raw_alpha
om &lt;- psych::omega(itens, nfactors = 1, plot = FALSE)
round(c(alfa = a, omega_total = om$omega.tot), 3)      # estimativas na amostra

cargas &lt;- c(0.9, 0.7, 0.5, 0.3)                         # valores teóricos
omega_teor &lt;- sum(cargas)^2 / (sum(cargas)^2 + sum(1 - cargas^2))
alfa_teor  &lt;- 4/3 * (1 - 4 / (sum(cargas)^2 + sum(1 - cargas^2)))
round(c(omega_teor = omega_teor, alfa_teor = alfa_teor), 3)</pre>
<p>Observe: na amostra, alfa = 0,644 e ômega = 0,690; os valores teóricos são 0,677 e 0,709. O alfa fica abaixo do ômega, como previsto para cargas desiguais.</p>

<p>Agora uma estrutura bifatorial: nove itens com um fator geral e três fatores de grupo. O alfa trata tudo como se fosse um fator só; o ômega hierárquico separa a parte do fator geral.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(61)
n &lt;- 400
g &lt;- rnorm(n)                                  # fator geral
s &lt;- matrix(rnorm(n * 3), n, 3)                 # três fatores de grupo
cg &lt;- rep(c(.55, .50, .45), 3)                  # cargas no fator geral
cs &lt;- rep(c(.50, .45, .40), 3)                  # cargas nos fatores de grupo
X &lt;- sapply(1:9, function(j) cg[j] * g + cs[j] * s[, ceiling(j / 3)] +
                              sqrt(1 - cg[j]^2 - cs[j]^2) * rnorm(n))
colnames(X) &lt;- paste0("x", 1:9)
om &lt;- psych::omega(X, nfactors = 3, plot = FALSE)
round(c(alfa = psych::alpha(X)$total$raw_alpha, omega_h = om$omega_h, omega_t = om$omega.tot), 2)
round(om$ECV, 2)       # variância comum explicada pelo fator geral</pre>
<p>Observe: alfa 0,80, ômega total 0,84 e ômega hierárquico 0,65: cerca de 65% da variância do escore total vem do fator geral e uns 19 pontos percentuais, dos fatores de grupo. A ECV é 0,55 (teórico, pelas cargas simuladas, também 0,55): pouco mais da metade da variância comum é geral.</p>

<div class="atencao"><p><b>Pegadinha:</b> o ômega também é calculado sob um modelo; se o modelo (por exemplo, um fator só) for mal especificado, o ômega fica enviesado. Pode-se obtê-lo a partir de uma CFA no lavaan (por exemplo, com <code>semTools::compRelSEM</code>; capítulo 6), o que permite erros correlacionados e tratar itens como ordinais.</p></div>

<div class="quiz" data-correta="2">
  <p>Cargas fatoriais muito desiguais entre os itens, em um fator único. Em relação ao ômega, o alfa tende a ser:</p>
  <ol><li>Igual</li><li>Menor (subestima)</li><li>Maior (superestima)</li></ol>
  <div class="explica">O alfa pressupõe cargas iguais (tau-equivalência). Quando a premissa falha por cargas desiguais, ele subestima a confiabilidade.</div>
</div>

<div class="sintese"><ul>
<li>Congenérico: cargas diferentes; alfa subestima, ômega não.</li>
<li>\( \omega=(\sum\lambda)^2/\big[(\sum\lambda)^2+\sum\theta\big] \); com cargas iguais, \( \omega=\alpha \).</li>
<li>Com fator geral e de grupo: \( \omega_t \) (todos os fatores), \( \omega_h \) e ECV (só o geral).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-5',
      titulo: 'Erro padrão de medida e intervalo do escore',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>A confiabilidade é um número sobre o grupo. Mas, na clínica, o que importa é <b>uma pessoa</b>: se ela tirou 100, o quanto esse valor poderia ter sido diferente por mero acaso? Quem responde é o <b>erro padrão de medida (EPM)</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o EPM é o desvio-padrão do erro \( E \), expresso na unidade do escore. Quanto menor a confiabilidade, maior o EPM.</p></div>
<div class="formula">\[ \mathrm{EPM}=\sigma_X\sqrt{1-\rho_{XX'}} \]</div>

<p>Mexa na confiabilidade e no desvio-padrão e veja o EPM:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"dp*sqrt(1-x)","params":{"dp":[5,20,1,15]},"x":[0,1],"xl":"confiabilidade","yl":"EPM","titulo":"EPM em função da confiabilidade (σX = dp)","rotulos":["EPM"]}'></div>

<div class="exemplo"><h4>Intervalo para um escore individual</h4>
<p>Num teste com \( \sigma_X=15 \) e \( \rho=0{,}90 \): \( \mathrm{EPM}=15\sqrt{0{,}10}\approx4{,}74 \). Para um escore observado de 100, um intervalo aproximado de 95% é \( 100\pm1{,}96\times4{,}74\approx(90{,}7;\;109{,}3) \). Mesmo com confiabilidade 0,90 (alta!), há incerteza de ±9 pontos.</p></div>

<p>Duas observações de rigor: (i) este intervalo centrado no escore observado é uma <b>simplificação</b>; um intervalo mais correto centra-se no escore verdadeiro estimado, que é "puxado" para a média; (ii) assume erro com variância igual em todos os níveis do traço, o que é uma limitação da TCT (a TRI, capítulo 8, permite um erro que varia com o nível do traço).</p>

<h3>Índice de mudança confiável</h3>
<p>Para saber se a diferença entre dois escores de uma mesma pessoa (antes e depois de um tratamento) supera o ruído, usa-se o <b>índice de mudança confiável</b> (Jacobson e Truax, 1991):</p>
<div class="formula">\[ \mathrm{RCI}=\frac{x_2-x_1}{\sqrt{2}\,\mathrm{EPM}} \]</div>
<p>Se \( |\mathrm{RCI}|>1{,}96 \), a mudança dificilmente é só erro de medida. Exemplo: escore passa de 100 para 112 com EPM = 4,74: \( \mathrm{RCI}=12/(1{,}414\times4{,}74)\approx1{,}79 \), ainda abaixo de 1,96. A mudança de 12 pontos <b>não</b> é, individualmente, estatisticamente confiável.</p>

<h3>Agora em R</h3>
<pre class="r">dp  &lt;- 15            # desvio-padrão do teste
rel &lt;- 0.90          # confiabilidade
epm &lt;- dp * sqrt(1 - rel)
escore &lt;- 100
ic95 &lt;- escore + c(-1, 1) * qnorm(0.975) * epm      # intervalo de 95%
rci &lt;- (112 - 100) / (sqrt(2) * epm)                 # mudança de 100 para 112
round(c(epm = epm, inferior = ic95[1], superior = ic95[2], rci = rci), 2)

# como o EPM muda com a confiabilidade (dp = 15)
rels &lt;- c(0.70, 0.80, 0.90, 0.95)
round(data.frame(confiabilidade = rels, epm = dp * sqrt(1 - rels)), 2)</pre>
<p>Observe: EPM = 4,74, intervalo de 90,70 a 109,30 e RCI = 1,79. Na tabela, para um EPM abaixo de 3,5 pontos é preciso confiabilidade de cerca de 0,95.</p>

<div class="quiz" data-correta="3">
  <p>Se a confiabilidade de um teste sobe de 0,80 para 0,95, o EPM:</p>
  <ol><li>Aumenta</li><li>Não muda</li><li>Diminui</li></ol>
  <div class="explica">\( \mathrm{EPM}=\sigma_X\sqrt{1-\rho} \): quanto maior \( \rho \), menor o termo na raiz e menor o EPM.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathrm{EPM}=\sigma_X\sqrt{1-\rho_{XX'}} \): incerteza do escore individual, na unidade do teste.</li>
<li>Intervalo aproximado: escore \( \pm1{,}96\,\mathrm{EPM} \) (simplificação).</li>
<li>RCI compara mudanças individuais com o ruído de medida.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-6',
      titulo: 'Correlação item-total e diagnóstico de itens',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>O alfa da escala foi 0,79. Mas qual item está "puxando para baixo"? Qual vale a pena manter? A correlação entre cada item e o resto da escala responde a isso.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>correlação item-total</b> mede quanto o item se alinha com o escore da escala. Um item bom correlaciona-se com os demais; um item que não se alinha, ou alinha em sentido contrário, é suspeito.</p></div>

<table>
<tr><th>Medida (nome no psych)</th><th>O que é</th><th>Observação</th></tr>
<tr><td><b>r.cor</b></td><td>Correlação item-total, <i>incluindo</i> o próprio item, corrigida para sobreposição</td><td>Corrige o viés de o item entrar no total</td></tr>
<tr><td><b>r.drop</b></td><td>Correlação do item com o total <i>sem</i> ele (item-resto)</td><td>É a mais usada para decidir</td></tr>
<tr><td><b>alfa se o item for retirado</b> (<code>alpha.drop</code>)</td><td>Alfa da escala sem aquele item</td><td>Se o alfa <i>sobe</i> muito ao retirar, o item é suspeito</td></tr>
</table>

<h3>Regras práticas (e seus limites)</h3>
<ul>
<li>Item-resto abaixo de cerca de 0,30 merece investigação; negativa, quase sempre indica item não invertido ou conteúdo inadequado.</li>
<li>Não elimine itens só porque o alfa subiria um pouco: pode ser perda de cobertura do construto (capítulo 3).</li>
<li>Em escalas multidimensionais, calcule item-resto <b>dentro de cada dimensão</b>.</li>
</ul>

<div class="atencao"><p><b>Pegadinha:</b> o item-total "simples" (com o item incluído) é inflado, pois o item faz parte do total; com poucos itens, o efeito é grande. Prefira sempre o item-resto.</p></div>

<h3>Agora em R</h3>
<p>Voltamos aos seis itens com cargas decrescentes (0,8 a 0,4). Esperamos que o item de menor carga (i6) tenha o menor item-resto, e que retirá-lo suba o alfa.</p>
<pre class="r" data-pacotes="psych">set.seed(2027)
n &lt;- 400
theta &lt;- rnorm(n)
carga &lt;- c(0.8, 0.7, 0.7, 0.6, 0.5, 0.4)
itens &lt;- sapply(carga, function(l) l * theta + sqrt(1 - l^2) * rnorm(n))
colnames(itens) &lt;- paste0("i", 1:6)

res &lt;- psych::alpha(itens)
round(res$total[c("raw_alpha", "average_r")], 3)           # alfa da escala completa
round(res$item.stats[, c("r.cor", "r.drop")], 2)          # item-total corrigido e item-resto
round(res$alpha.drop[, "raw_alpha"], 3)                    # alfa se o item for retirado</pre>
<p>Observe: o item-resto cai de 0,69 (i1) para 0,29 (i6), seguindo as cargas; ao retirar i6, o alfa sobe de 0,788 para 0,811, enquanto retirar i1 o derruba para 0,721. O alfa sobe porque i6 contribui pouco para a covariância entre itens; mas i6 ainda mede o traço (carga 0,4), e removê-lo reduz a cobertura do construto.</p>

<div class="quiz" data-correta="2">
  <p>Um item tem item-resto de -0,15. A primeira providência é:</p>
  <ol><li>Excluí-lo imediatamente</li><li>Verificar se é um item de valência negativa que não foi invertido (ou erro de codificação)</li><li>Mantê-lo, pois o alfa é alto</li></ol>
  <div class="explica">Correlação negativa com o resto da escala é o sinal clássico de item não invertido. Só depois de descartar isso se avalia o conteúdo.</div>
</div>

<div class="sintese"><ul>
<li>Use o item-resto (<code>r.drop</code>) e o alfa se o item for retirado para diagnosticar itens.</li>
<li>Item-resto abaixo de ~0,30 merece investigação; negativo geralmente é item não invertido.</li>
<li>Decida por evidência estatística e por conteúdo, nunca só por um deles.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-7',
      titulo: 'Número de itens: Spearman-Brown',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>Sua escala de 4 itens tem confiabilidade 0,63. Quantos itens a mais seriam necessários para chegar a 0,80? Ou, ao reduzir 20 itens para 10 (capítulo 3), quanto de confiabilidade se perde? A resposta vem da fórmula de <b>Spearman-Brown</b> (1910).</p>

<div class="ideia"><p><b>Ideia central:</b> somar itens paralelos soma sinal (\( T \)) mais depressa do que soma ruído (\( E \)), então a confiabilidade cresce com o número de itens, mas com retornos decrescentes.</p></div>

<p>Se a confiabilidade de um teste é \( \rho \) e passamos a ter \( m \) vezes mais itens (do mesmo tipo):</p>
<div class="formula">\[ \rho^{*}=\frac{m\,\rho}{1+(m-1)\,\rho} \]</div>
<p>Para <b>quantas vezes</b> aumentar o teste a fim de atingir \( \rho^{*} \):</p>
<div class="formula">\[ m=\frac{\rho^{*}(1-\rho)}{\rho\,(1-\rho^{*})} \]</div>

<div class="exemplo"><h4>Exemplo resolvido</h4>
<p>Cada item isolado tem confiabilidade 0,30. Com \( k=10 \) itens: \( \rho^{*}=10\times0{,}30/(1+9\times0{,}30)=3/3{,}7\approx0{,}81 \). Para chegar a 0,80 a partir de um item: \( m=0{,}80\times0{,}70/(0{,}30\times0{,}20)=0{,}56/0{,}06\approx9{,}3 \), ou seja, cerca de 9 a 10 itens.</p></div>

<p>Mexa em \( r \) (a confiabilidade de um item) e veja quantos itens são necessários. Note que, depois de certo ponto, cada item extra acrescenta pouco:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"x*r/(1+(x-1)*r)","params":{"r":[0.05,0.6,0.01,0.3]},"x":[1,40],"y":[0,1],"xl":"número de itens (m)","yl":"confiabilidade","titulo":"Spearman-Brown: confiabilidade × número de itens","rotulos":["confiabilidade"]}'></div>

<div class="atencao"><p><b>Pegadinha:</b> Spearman-Brown supõe que os itens adicionados sejam <i>paralelos</i> aos existentes (mesma qualidade). Itens piores que os atuais não elevam a confiabilidade como previsto. E aumentar demais o teste cansa os respondentes e pode gerar descuido: a qualidade das respostas pode cair.</p></div>

<h3>Agora em R</h3>
<pre class="r">sb &lt;- function(r, m) m * r / (1 + (m - 1) * r)    # Spearman-Brown
r1 &lt;- 0.30                                         # confiabilidade de 1 item
m  &lt;- c(1, 2, 4, 6, 10, 20)
round(data.frame(itens = m, confiabilidade = sb(r1, m)), 3)

# quantos itens para chegar a 0,80?
r_alvo &lt;- 0.80
round(r_alvo * (1 - r1) / (r1 * (1 - r_alvo)), 1)

# redução de 20 para 10 itens: de 0,90 para quanto?
round(sb(0.90, 10 / 20), 3)</pre>
<p>Observe: 10 itens dão 0,81 e 20 itens, 0,90; de 10 para 20 itens o ganho é de só 0,09. Reduzir uma escala de 20 itens com \( \rho=0{,}90 \) à metade (\( m=0{,}5 \)) leva a confiabilidade a cerca de 0,82.</p>

<div class="quiz" data-correta="1">
  <p>Uma escala de 5 itens tem \( \rho=0{,}60 \). Se dobrarmos o número de itens (com itens paralelos), a confiabilidade passa a:</p>
  <ol><li>0,75</li><li>0,80</li><li>1,20</li></ol>
  <div class="explica">\( \rho^{*}=2\times0{,}60/(1+0{,}60)=1{,}2/1{,}6=0{,}75 \). A confiabilidade nunca passa de 1.</div>
</div>

<div class="sintese"><ul>
<li>\( \rho^{*}=m\rho/[1+(m-1)\rho] \): mais itens paralelos, mais confiabilidade, com retornos decrescentes.</li>
<li>\( m=\rho^{*}(1-\rho)/[\rho(1-\rho^{*})] \) dá quantas vezes aumentar o teste.</li>
<li>Reduzir itens (capítulo 3) custa confiabilidade: conferir quanto.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-8',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Um teste tem \( \sigma^2_X=64 \) e confiabilidade 0,75. Calcule \( \sigma^2_T \), \( \sigma^2_E \) e o EPM.</p>
  <details><summary>Dica</summary><p>\( \sigma^2_T=\rho\sigma^2_X \); \( \mathrm{EPM}=\sigma_X\sqrt{1-\rho} \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \sigma^2_T=0{,}75\times64=48 \); \( \sigma^2_E=64-48=16 \). \( \sigma_X=8 \); \( \mathrm{EPM}=8\sqrt{0{,}25}=4 \) (também \( \sqrt{16}=4 \)).</p><p><b>Resposta:</b> 48; 16; EPM = 4.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Calcule o alfa padronizado para \( k=5 \) itens com correlação média 0,30. E para \( k=10 \) com a mesma correlação média.</p>
  <details><summary>Dica</summary><p>\( \alpha=k\bar r/[1+(k-1)\bar r] \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( k=5 \): \( 1{,}5/(1+1{,}2)=1{,}5/2{,}2\approx0{,}68 \). \( k=10 \): \( 3/(1+2{,}7)=3/3{,}7\approx0{,}81 \).</p><p><b>Resposta:</b> 0,68 e 0,81.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> A correlação entre metades (ímpares × pares) é 0,55. Estime a confiabilidade do teste inteiro.</p>
  <details><summary>Dica</summary><p>Spearman-Brown com \( m=2 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \rho=2\times0{,}55/1{,}55=1{,}10/1{,}55\approx0{,}71 \).</p><p><b>Resposta:</b> 0,71.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Quatro itens padronizados têm cargas 0,8; 0,8; 0,8; 0,8. Calcule o ômega e o alfa teórico. Depois, com cargas 0,95; 0,85; 0,70; 0,50, calcule o ômega. Interprete.</p>
  <details><summary>Dica</summary><p>Erros: \( 1-\lambda^2 \). Para cargas iguais, \( \omega=\alpha \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Cargas iguais: \( \sum\lambda=3{,}2 \), \( (\sum\lambda)^2=10{,}24 \); erros \( 4\times0{,}36=1{,}44 \); \( \omega=10{,}24/11{,}68\approx0{,}877 \); como as cargas são iguais, \( \alpha=\omega\approx0{,}877 \).</p><p>Cargas desiguais: \( \sum\lambda=3{,}0 \); \( (\sum\lambda)^2=9 \); erros \( 0{,}0975+0{,}2775+0{,}51+0{,}75=1{,}635 \); \( \omega=9/10{,}635\approx0{,}846 \). O alfa teórico, \( \frac{4}{3}\big(1-4/10{,}635\big)\approx0{,}832 \), é menor que o ômega.</p><p><b>Resposta:</b> 0,877 (= alfa); 0,846 no segundo caso, com alfa teórico 0,832 (menor que o ômega).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Um teste tem \( \sigma_X=10 \) e \( \rho=0{,}84 \). Escore observado de 60. Calcule o EPM e o IC 95% aproximado. Outro escore, 72, difere do primeiro de modo confiável (use o RCI)?</p>
  <details><summary>Dica</summary><p>\( \mathrm{RCI}=(x_2-x_1)/(\sqrt2\,\mathrm{EPM}) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \mathrm{EPM}=10\sqrt{0{,}16}=4 \). IC: \( 60\pm1{,}96\times4=(52{,}2;\;67{,}8) \). \( \mathrm{RCI}=12/(1{,}414\times4)\approx2{,}12>1{,}96 \): sim, a mudança é confiável.</p><p><b>Resposta:</b> EPM 4; IC 52,2 a 67,8; RCI = 2,12, mudança confiável.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>6.</b> Um teste de 12 itens tem \( \rho=0{,}70 \). Quantos itens (do mesmo tipo) o teste precisa ter para chegar a 0,90? Arredonde para cima.</p>
  <details><summary>Dica</summary><p>\( m=\rho^{*}(1-\rho)/[\rho(1-\rho^{*})] \), e depois multiplique por 12.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( m=0{,}90\times0{,}30/(0{,}70\times0{,}10)=0{,}27/0{,}07\approx3{,}857 \). Itens: \( 12\times3{,}857\approx46{,}3 \), ou seja, 47 itens.</p><p><b>Resposta:</b> cerca de 47 itens (m ≈ 3,86).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Por que um alfa de 0,98 pode ser um sinal de alerta em vez de motivo de comemoração?</p>
  <details><summary>Dica</summary><p>Pense em redundância e em erros correlacionados.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Alfa extremamente alto pode indicar itens quase idênticos (redundância semântica) ou erros correlacionados, que inflam o alfa sem ampliar a cobertura do construto. Também pode refletir uma escala longa demais.</p><p><b>Resposta:</b> sinal possível de redundância.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R)</b> Simule 8 itens com cargas 0,7 (<code>set.seed(10)</code>, n = 500). Calcule o alfa à mão com <code>cov</code> e com <code>psych::alpha</code>, e depois o alfa após retirar o item 8.</p>
  <details><summary>Dica</summary><p>\( \alpha=\frac{k}{k-1}(1-\mathrm{sum}(\mathrm{diag}(S))/\mathrm{sum}(S)) \), com <code>S &lt;- cov(itens)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Aplicamos a fórmula a <code>cov(itens)</code>, comparamos com o psych e repetimos sem o item 8. Como os itens são equivalentes, esperamos que retirar um item apenas reduza um pouco o alfa.</p>
<pre class="r" data-pacotes="psych">set.seed(10)
n &lt;- 500
theta &lt;- rnorm(n)
itens &lt;- sapply(rep(0.7, 8), function(l) l * theta + sqrt(1 - l^2) * rnorm(n))
alfa_f &lt;- function(x) { S &lt;- cov(x); k &lt;- ncol(S); k / (k - 1) * (1 - sum(diag(S)) / sum(S)) }
round(c(mao = alfa_f(itens), psych = psych::alpha(itens)$total$raw_alpha,
        sem_item8 = alfa_f(itens[, 1:7])), 3)</pre><p><b>Resposta:</b> alfa em torno de 0,89 com 8 itens, e um pouco menor sem o item 8; a conta à mão coincide com o psych.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Crie a função <code>sb</code> de Spearman-Brown e mostre a confiabilidade para 1 a 15 itens quando \( r_1=0{,}25 \). A partir de quantos itens a confiabilidade passa de 0,80?</p>
  <details><summary>Dica</summary><p>Use <code>sapply</code> ou vetorização e <code>which</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Aplicamos a fórmula para <code>m = 1:15</code> e buscamos o primeiro valor acima de 0,80.</p>
<pre class="r">sb &lt;- function(r, m) m * r / (1 + (m - 1) * r)
m &lt;- 1:15
rel &lt;- sb(0.25, m)
round(data.frame(itens = m, confiabilidade = rel), 3)
min(which(rel &gt; 0.80))</pre><p><b>Resposta:</b> com 12 itens a confiabilidade é exatamente 0,80; ela passa de 0,80 a partir de 13 itens (0,8125).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Simule um teste com 4 itens de cargas 0,9; 0,8; 0,3; 0,3 (<code>psych::sim.congeneric</code>, N = 800, <code>set.seed(3)</code>). Compare alfa e ômega total e explique a diferença.</p>
  <details><summary>Dica</summary><p>Use <code>short = FALSE</code> para obter os dados e <code>psych::omega(itens, nfactors = 1, plot = FALSE)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>As cargas são muito desiguais, o que viola a tau-equivalência; o alfa tende a ficar abaixo do ômega.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(3)
cong &lt;- psych::sim.congeneric(loads = c(0.9, 0.8, 0.3, 0.3), N = 800, short = FALSE)
itens &lt;- cong$observed
om &lt;- psych::omega(itens, nfactors = 1, plot = FALSE)
round(c(alfa = psych::alpha(itens)$total$raw_alpha, omega_total = om$omega.tot), 3)</pre><p><b>Resposta:</b> ômega maior que o alfa, porque as cargas desiguais violam a tau-equivalência.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-9',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Fórmula ou ideia</th></tr>
<tr><td>Confiabilidade (TCT)</td><td>\( \rho_{XX'}=\sigma^2_T/\sigma^2_X=1-\sigma^2_E/\sigma^2_X \)</td></tr>
<tr><td>Teste-reteste / formas paralelas</td><td>Estabilidade / equivalência; preferir ICC ao Pearson</td></tr>
<tr><td>Duas metades</td><td>\( 2r_h/(1+r_h) \)</td></tr>
<tr><td>Alfa de Cronbach</td><td>\( \frac{k}{k-1}\big(1-\sum\sigma^2_i/\sigma^2_X\big) \); padronizado \( k\bar r/[1+(k-1)\bar r] \)</td></tr>
<tr><td>Premissas do alfa</td><td>Tau-equivalência, unidimensionalidade, erros não correlacionados, reflexivo</td></tr>
<tr><td>Ômega total</td><td>\( (\sum\lambda)^2/[(\sum\lambda)^2+\sum\theta] \); \( \omega\ge\alpha \) com cargas desiguais</td></tr>
<tr><td>\( \omega_h \) e ECV</td><td>Parte da variância devida ao fator geral</td></tr>
<tr><td>EPM</td><td>\( \sigma_X\sqrt{1-\rho_{XX'}} \); IC: escore \( \pm1{,}96\,\mathrm{EPM} \)</td></tr>
<tr><td>RCI</td><td>\( (x_2-x_1)/(\sqrt2\,\mathrm{EPM}) \); \( |\mathrm{RCI}|&gt;1{,}96 \)</td></tr>
<tr><td>Item-resto</td><td>\( &lt;0{,}30 \): investigar; negativo: item não invertido?</td></tr>
<tr><td>Spearman-Brown</td><td>\( \rho^{*}=m\rho/[1+(m-1)\rho] \); \( m=\rho^{*}(1-\rho)/[\rho(1-\rho^{*})] \)</td></tr>
</table>

<table>
<tr><th>Função R</th><th>Uso</th></tr>
<tr><td><code>psych::alpha</code></td><td>Alfa, item-total (<code>r.drop</code>), alfa se retirado</td></tr>
<tr><td><code>psych::omega</code></td><td>Ômega total e hierárquico, ECV (precisa de GPArotation)</td></tr>
<tr><td><code>psych::ICC</code></td><td>Correlação intraclasse no teste-reteste</td></tr>
<tr><td><code>psych::sim.congeneric</code></td><td>Simula itens com cargas diferentes</td></tr>
<tr><td><code>semTools::compRelSEM</code></td><td>Confiabilidade a partir de um modelo lavaan</td></tr>
</table>

<div class="sintese"><ul>
<li>Escolha o método de confiabilidade conforme a fonte de erro: tempo, formas, itens.</li>
<li>Prefira ômega ao alfa quando as cargas diferem; reporte o EPM para uso individual.</li>
<li>Próximo capítulo: <a href="#/psicometria/5/5-1">análise fatorial exploratória</a>.</li>
</ul></div>

<p><b>Referências do capítulo:</b> Cronbach (1951) <i>Psychometrika</i>, 16; Spearman (1910) e Brown (1910) <i>British Journal of Psychology</i>, 3; McDonald (1999) <i>Test Theory: A Unified Treatment</i>; Cortina (1993) <i>Journal of Applied Psychology</i>, 78; Sijtsma (2009) <i>Psychometrika</i>, 74; Dunn, Baguley e Brunsden (2014) <i>British Journal of Psychology</i>, 105; McNeish (2018) <i>Psychological Methods</i>, 23; Hayes e Coutts (2020) <i>Communication Methods and Measures</i>, 14; Jacobson e Truax (1991) <i>Journal of Consulting and Clinical Psychology</i>, 59; Nunnally e Bernstein (1994) <i>Psychometric Theory</i>; Revelle e Zinbarg (2009) <i>Psychometrika</i>, 74; Pasquali (2003); Revelle, pacote psych.</p>
`,
    },
  ],
});
