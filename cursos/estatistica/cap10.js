registrarCapitulo('estatistica', {
  n: 10,
  titulo: 'Análise fatorial e equações estruturais',
  objetivos: [
    'Escrever o modelo fatorial ortogonal e interpretar cargas, comunalidades e variâncias específicas',
    'Verificar numericamente Σ = LL′ + Ψ e reconhecer soluções impróprias (casos de Heywood)',
    'Entender por que as cargas são ambíguas e como a rotação (varimax e oblíquas) ajuda a interpretar',
    'Estimar por componentes principais e por máxima verossimilhança, escolher o número de fatores e calcular escores',
    'Ler um diagrama de caminhos e distinguir modelo de medida de modelo estrutural em equações estruturais (SEM)',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '10-1',
      titulo: 'Para que serve a análise fatorial',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Seis testes cognitivos foram aplicados a 112 pessoas: um teste geral de inteligência, completar figuras, desenhar com blocos, labirinto, leitura e vocabulário. Quem vai bem em <b>leitura</b> costuma ir bem em <b>vocabulário</b> (correlação 0,79). Quem vai bem em <b>figuras</b> costuma ir bem em <b>blocos</b> (0,57). Já leitura e labirinto quase não andam juntos (0,18).</p>
<p>Seis variáveis, mas parece que há só <i>dois traços</i> por trás: algo "verbal" e algo "espacial". Ninguém mede esses traços diretamente. Eles aparecem apenas no rastro que deixam nas correlações. Esse é o território da análise fatorial.</p>

<div class="ideia"><p><b>Ideia central:</b> a análise fatorial (<i>factor analysis</i>) tenta explicar as covariâncias entre muitas variáveis observadas por meio de <b>poucas variáveis não observadas</b>, os <b>fatores</b>. Variáveis muito correlacionadas entre si e pouco correlacionadas com as demais formam um grupo, e cada grupo seria o reflexo de um fator.</p></div>

<h3>Fator não é componente principal</h3>
<p>Os dois métodos parecem primos (ambos começam pela matriz de covariância ou de correlação), mas respondem a perguntas diferentes.</p>
<table>
<tr><th></th><th>Componentes principais (PCA)</th><th>Análise fatorial (FA)</th></tr>
<tr><td>Direção da seta</td><td>componente = combinação das variáveis</td><td>variável = combinação dos fatores + erro</td></tr>
<tr><td>O que descreve</td><td>a <b>variância total</b>, resumindo-a</td><td>as <b>covariâncias</b> entre variáveis, separando o que é comum do que é específico</td></tr>
<tr><td>Erro de medida</td><td>não existe no modelo</td><td>faz parte do modelo (variância específica)</td></tr>
<tr><td>Natureza</td><td>transformação dos dados (sem hipótese)</td><td>modelo estatístico, que pode ser testado e rejeitado</td></tr>
</table>

<figure class="diagrama">
<svg viewBox="0 0 640 215" width="640" role="img" aria-label="Em componentes principais a seta vai das variáveis para o componente. Em análise fatorial a seta vai do fator para as variáveis, e cada variável recebe um erro específico.">
<defs><marker id="m10a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs>
<text x="130" y="20" text-anchor="middle" style="fill:currentColor;font-weight:700;font-size:13px">Componentes principais</text>
<text x="470" y="20" text-anchor="middle" style="fill:currentColor;font-weight:700;font-size:13px">Análise fatorial</text>
<g style="fill:none;stroke:currentColor;stroke-width:1.5">
<rect x="20" y="45" width="50" height="32" rx="4"/><rect x="20" y="95" width="50" height="32" rx="4"/><rect x="20" y="145" width="50" height="32" rx="4"/>
<rect x="505" y="45" width="50" height="32" rx="4"/><rect x="505" y="95" width="50" height="32" rx="4"/><rect x="505" y="145" width="50" height="32" rx="4"/>
<line x1="70" y1="61" x2="192" y2="100" marker-end="url(#m10a)"/><line x1="70" y1="111" x2="190" y2="111" marker-end="url(#m10a)"/><line x1="70" y1="161" x2="192" y2="122" marker-end="url(#m10a)"/>
<line x1="430" y1="98" x2="503" y2="61" marker-end="url(#m10a)"/><line x1="434" y1="111" x2="503" y2="111" marker-end="url(#m10a)"/><line x1="430" y1="124" x2="503" y2="161" marker-end="url(#m10a)"/>
<line x1="597" y1="61" x2="557" y2="61" marker-end="url(#m10a)"/><line x1="597" y1="111" x2="557" y2="111" marker-end="url(#m10a)"/><line x1="597" y1="161" x2="557" y2="161" marker-end="url(#m10a)"/>
</g>
<ellipse cx="225" cy="111" rx="34" ry="26" style="fill:none;stroke:var(--c2);stroke-width:2"/>
<ellipse cx="400" cy="111" rx="34" ry="26" style="fill:none;stroke:var(--c2);stroke-width:2"/>
<g style="fill:none;stroke:var(--c4);stroke-width:1.5"><circle cx="610" cy="61" r="13"/><circle cx="610" cy="111" r="13"/><circle cx="610" cy="161" r="13"/></g>
<g style="fill:currentColor;font-size:13px;text-anchor:middle">
<text x="45" y="66">X₁</text><text x="45" y="116">X₂</text><text x="45" y="166">X₃</text>
<text x="530" y="66">X₁</text><text x="530" y="116">X₂</text><text x="530" y="166">X₃</text>
<text x="225" y="116">Y</text><text x="400" y="116">F</text>
<text x="610" y="65">ε₁</text><text x="610" y="115">ε₂</text><text x="610" y="165">ε₃</text>
</g>
<text x="130" y="205" text-anchor="middle" style="fill:var(--muted);font-size:12px">Y = e′X (função dos dados)</text>
<text x="470" y="205" text-anchor="middle" style="fill:var(--muted);font-size:12px">X = ℓF + ε (os dados vêm do modelo)</text>
</svg>
<figcaption>Em PCA a seta vai das variáveis para o componente. Em FA vai do fator para as variáveis, e cada variável ainda carrega um erro específico ε.</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> a literatura chama de "análise fatorial" tanto a exploratória (EFA, deste capítulo: não sabemos quantos fatores há nem quais variáveis pertencem a cada um) quanto a confirmatória (CFA, em que a teoria diz isso de antemão e o modelo é testado). A seção 10-11 mostra a ponte entre as duas, e o curso de Psicometria aprofunda esse caminho.</p></div>

<h3>Agora em R</h3>
<p>Vamos olhar a matriz de correlação dos seis testes e seus autovalores. Ainda não há modelo: é só o rastro dos fatores.</p>
<pre class="r"># ability.cov traz as COVARIÂNCIAS dos 6 testes (112 pessoas)
# cov2cor converte covariância em correlação
R &lt;- cov2cor(ability.cov$cov)
round(R, 2)

# autovalores da matriz de correlação: quantos "eixos" de variação existem?
round(eigen(R)$values, 2)</pre>
<p>Na saída, procure o bloco leitura/vocabulário (0,79) e o bloco figuras/blocos/labirinto (correlações entre 0,19 e 0,57). Dos seis autovalores, dois passam de 1 (3,08 e 1,14): um primeiro indício de que dois fatores bastam.</p>

<div class="quiz" data-correta="2">
  <p>O que o modelo de análise fatorial procura explicar?</p>
  <ol><li>Apenas a variância de cada variável isoladamente</li><li>As covariâncias entre as variáveis, usando poucos fatores não observados</li><li>A diferença entre as médias de grupos</li></ol>
  <div class="explica">É a estrutura de covariância: fatores comuns explicam o que as variáveis têm em comum, e o restante (variância específica) fica por conta de cada variável. Comparar médias de grupos é assunto de MANOVA.</div>
</div>

<div class="sintese"><ul>
<li>Fatores são variáveis latentes que supostamente causam as correlações observadas.</li>
<li>FA modela covariâncias com erro específico; PCA resume variância total sem modelo de erro.</li>
<li>EFA descobre a estrutura; CFA a testa. Aqui o foco é exploratório.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-2',
      titulo: 'O modelo fatorial ortogonal',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Se o fator "aptidão verbal" de uma pessoa sobe, as notas de leitura e de vocabulário sobem juntas. Como escrever essa ideia como equação?</p>

<h3>O modelo</h3>
<p>Seja \( \mathbf{X} \) o vetor de \( p \) variáveis observadas, com média \( \boldsymbol{\mu} \) e covariância \( \boldsymbol{\Sigma} \). O modelo com \( m \) fatores comuns diz:</p>
<div class="formula">\[ \underset{p\times1}{\mathbf{X}-\boldsymbol{\mu}}=\underset{p\times m}{\mathbf{L}}\;\underset{m\times1}{\mathbf{F}}+\underset{p\times1}{\boldsymbol{\varepsilon}} \qquad\Longleftrightarrow\qquad X_i-\mu_i=\ell_{i1}F_1+\cdots+\ell_{im}F_m+\varepsilon_i \]</div>
<ul>
<li>\( F_1,\dots,F_m \): <b>fatores comuns</b> (não observados), que agem sobre várias variáveis.</li>
<li>\( \ell_{ij} \): <b>carga fatorial</b> (<i>loading</i>), o peso do fator \( j \) na variável \( i \). A matriz \( \mathbf{L} \) reúne todas.</li>
<li>\( \varepsilon_i \): <b>fator específico</b>: erro de medida mais tudo o que é particular da variável \( i \).</li>
</ul>

<p><b>Premissas</b> do modelo <i>ortogonal</i> (fatores não correlacionados):</p>
<div class="formula">\[ E(\mathbf{F})=\mathbf{0},\; \mathrm{Cov}(\mathbf{F})=\mathbf{I};\qquad E(\boldsymbol{\varepsilon})=\mathbf{0},\; \mathrm{Cov}(\boldsymbol{\varepsilon})=\boldsymbol{\Psi}=\mathrm{diag}(\psi_1,\dots,\psi_p);\qquad \mathrm{Cov}(\boldsymbol{\varepsilon},\mathbf{F})=\mathbf{0} \]</div>
<p>Em palavras: os fatores têm variância 1 e não se correlacionam entre si; os erros específicos não se correlacionam entre si (\( \boldsymbol{\Psi} \) é diagonal) nem com os fatores. A matriz \( \boldsymbol{\Psi} \) guarda as <b>variâncias específicas</b> (<i>uniquenesses</i>) \( \psi_i \).</p>

<h3>O que o modelo implica sobre Σ</h3>
<p>Tirando a covariância de \( \mathbf{X}-\boldsymbol{\mu}=\mathbf{LF}+\boldsymbol{\varepsilon} \) e usando as premissas:</p>
<div class="formula">\[ \boldsymbol{\Sigma}=\mathbf{L}\mathbf{L}'+\boldsymbol{\Psi}, \qquad \mathrm{Cov}(\mathbf{X},\mathbf{F})=\mathbf{L} \]</div>
<p>Elemento a elemento:</p>
<div class="formula">\[ \sigma_{ii}=\underbrace{\ell_{i1}^2+\cdots+\ell_{im}^2}_{h_i^2\ \text{(comunalidade)}}+\ \psi_i, \qquad \sigma_{ik}=\sum_{j=1}^{m}\ell_{ij}\,\ell_{kj}\quad(i\neq k) \]</div>
<p>A <b>comunalidade</b> \( h_i^2 \) (<i>communality</i>) é a parte da variância de \( X_i \) que os fatores comuns explicam. O resto, \( \psi_i \), é só da variável. Se as variáveis forem padronizadas (variância 1), vale \( h_i^2+\psi_i=1 \) e \( \ell_{ij} \) é a <b>correlação</b> entre \( X_i \) e \( F_j \). A partir daqui, salvo aviso, trabalhamos com variáveis padronizadas (uma simplificação comum, que torna as cargas comparáveis).</p>

<figure class="diagrama">
<svg viewBox="0 0 640 205" width="640" role="img" aria-label="Um fator F com setas de cargas para três variáveis, cada uma com um erro específico.">
<defs><marker id="m10b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs>
<ellipse cx="85" cy="102" rx="40" ry="28" style="fill:none;stroke:var(--c2);stroke-width:2"/>
<g style="fill:none;stroke:currentColor;stroke-width:1.5">
<rect x="250" y="30" width="60" height="32" rx="4"/><rect x="250" y="86" width="60" height="32" rx="4"/><rect x="250" y="142" width="60" height="32" rx="4"/>
<line x1="123" y1="92" x2="248" y2="48" marker-end="url(#m10b)"/><line x1="125" y1="102" x2="248" y2="102" marker-end="url(#m10b)"/><line x1="123" y1="112" x2="248" y2="158" marker-end="url(#m10b)"/>
<line x1="395" y1="46" x2="312" y2="46" marker-end="url(#m10b)"/><line x1="395" y1="102" x2="312" y2="102" marker-end="url(#m10b)"/><line x1="395" y1="158" x2="312" y2="158" marker-end="url(#m10b)"/>
</g>
<g style="fill:none;stroke:var(--c4);stroke-width:1.5"><circle cx="410" cy="46" r="14"/><circle cx="410" cy="102" r="14"/><circle cx="410" cy="158" r="14"/></g>
<g style="fill:currentColor;font-size:13px;text-anchor:middle">
<text x="85" y="107">F</text>
<text x="280" y="51">X₁</text><text x="280" y="107">X₂</text><text x="280" y="163">X₃</text>
<text x="410" y="50">ε₁</text><text x="410" y="106">ε₂</text><text x="410" y="162">ε₃</text>
<text x="180" y="62" style="fill:var(--c2)">ℓ₁</text><text x="190" y="95" style="fill:var(--c2)">ℓ₂</text><text x="180" y="147" style="fill:var(--c2)">ℓ₃</text>
<text x="352" y="38" style="fill:var(--c4)">ψ₁</text><text x="352" y="94" style="fill:var(--c4)">ψ₂</text><text x="352" y="150" style="fill:var(--c4)">ψ₃</text>
</g>
<g style="fill:currentColor;font-size:13px">
<text x="450" y="80">Var(Xᵢ) = ℓᵢ² + ψᵢ</text>
<text x="450" y="102" style="fill:var(--c2)">ℓᵢ² = comunalidade</text>
<text x="450" y="124" style="fill:var(--c4)">ψᵢ = variância específica</text>
<text x="450" y="152" style="fill:var(--muted);font-size:12px">Cov(X₁,X₂) = ℓ₁ℓ₂</text>
</g>
</svg>
<figcaption>Modelo de um fator com três variáveis. As variáveis só se correlacionam por meio do fator: dado F, elas ficam "independentes".</figcaption>
</figure>

<div class="exemplo"><h4>Dois sintomas, um fator</h4>
<p>Duas variáveis padronizadas dependem de um único fator, com cargas \( \ell_1=0{,}9 \) e \( \ell_2=0{,}8 \). Então \( h_1^2=0{,}81 \), \( \psi_1=0{,}19 \); \( h_2^2=0{,}64 \), \( \psi_2=0{,}36 \). A correlação entre elas vem inteira do fator comum: \( \rho_{12}=\ell_1\ell_2=0{,}72 \). Veja a nuvem de pontos de uma correlação desse tamanho:</p></div>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.72}'></div>

<div class="atencao"><p><b>Pegadinha:</b> isto <i>parece</i> uma regressão de X sobre F, mas em regressão os preditores são observados. Aqui \( \mathbf{F} \), \( \mathbf{L} \) e \( \boldsymbol{\varepsilon} \) são todos desconhecidos, então o modelo não pode ser conferido ponto a ponto. O que dá para verificar é a consequência: <b>a covariância observada tem a forma \( \mathbf{L}\mathbf{L}'+\boldsymbol{\Psi} \)?</b> Além disso, o modelo supõe que as variáveis dependem <i>linearmente</i> dos fatores.</p></div>

<h3>Agora em R</h3>
<p>Vamos simular o modelo do exemplo (fator + erros) e ver se a correlação sai perto de 0,72.</p>
<pre class="r">l &lt;- c(0.9, 0.8)          # cargas de X1 e X2 no único fator
h2  &lt;- l^2                # comunalidades
psi &lt;- 1 - h2             # variâncias específicas
rbind(h2, psi)
l[1] * l[2]               # correlação implícita pelo modelo

set.seed(1)
n  &lt;- 1e5
F1 &lt;- rnorm(n)                                # fator: média 0, variância 1
X1 &lt;- l[1]*F1 + rnorm(n, sd = sqrt(psi[1]))    # variável 1 = carga*fator + erro
X2 &lt;- l[2]*F1 + rnorm(n, sd = sqrt(psi[2]))    # variável 2
c(var(X1), var(X2), cor(X1, X2))               # confira com 1, 1 e 0,72</pre>
<p>As variâncias ficam em torno de 1 (porque \( h^2+\psi=1 \)) e a correlação amostral em torno de 0,72, exatamente \( \ell_1\ell_2 \).</p>

<div class="quiz" data-correta="3">
  <p>Uma variável padronizada tem carga 0,6 em um único fator. Qual é a sua variância específica \( \psi \)?</p>
  <ol><li>0,36</li><li>0,40</li><li>0,64</li></ol>
  <div class="explica">A comunalidade é \( 0{,}6^2=0{,}36 \), e \( \psi=1-h^2=0{,}64 \). A maior parte da variável não vem do fator.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{X}-\boldsymbol{\mu}=\mathbf{LF}+\boldsymbol{\varepsilon} \), com \( \mathrm{Cov}(\mathbf{F})=\mathbf{I} \) e \( \boldsymbol{\Psi} \) diagonal.</li>
<li>Consequência testável: \( \boldsymbol{\Sigma}=\mathbf{LL}'+\boldsymbol{\Psi} \).</li>
<li>Variância de cada variável = comunalidade + variância específica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-3',
      titulo: 'Verificando Σ = LL′ + Ψ com números',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Alguém lhe entrega uma matriz de cargas \( \mathbf{L} \) e as variâncias específicas \( \boldsymbol{\Psi} \). Como conferir, com as mãos, que isso gera uma covariância de verdade? E quantas "equações" o modelo tem para tantos "números desconhecidos"?</p>

<h3>Montando Σ a partir de L e Ψ</h3>
<p>Seis variáveis padronizadas, dois fatores, estas cargas:</p>
<table>
<tr><th></th><th>\( F_1 \)</th><th>\( F_2 \)</th><th>\( h^2=\ell_1^2+\ell_2^2 \)</th><th>\( \psi=1-h^2 \)</th></tr>
<tr><td>X₁</td><td>0,8</td><td>0,2</td><td>0,68</td><td>0,32</td></tr>
<tr><td>X₂</td><td>0,7</td><td>0,3</td><td>0,58</td><td>0,42</td></tr>
<tr><td>X₃</td><td>0,6</td><td>0,3</td><td>0,45</td><td>0,55</td></tr>
<tr><td>X₄</td><td>0,2</td><td>0,9</td><td>0,85</td><td>0,15</td></tr>
<tr><td>X₅</td><td>0,3</td><td>0,8</td><td>0,73</td><td>0,27</td></tr>
<tr><td>X₆</td><td>0,2</td><td>0,7</td><td>0,53</td><td>0,47</td></tr>
</table>
<p>Cada elemento de \( \mathbf{LL}'+\boldsymbol{\Psi} \) é um produto interno de duas linhas de \( \mathbf{L} \) (mais \( \psi_i \) na diagonal):</p>
<div class="formula">\[ \sigma_{11}=0{,}8^2+0{,}2^2+0{,}32=1{,}00 \qquad \sigma_{12}=0{,}8\cdot0{,}7+0{,}2\cdot0{,}3=0{,}62 \qquad \sigma_{45}=0{,}2\cdot0{,}3+0{,}9\cdot0{,}8=0{,}78 \]</div>
<p>O resultado completo aparece como mapa de calor. Repare nos dois blocos: X₁–X₃ (que pesam em \( F_1 \)) e X₄–X₆ (que pesam em \( F_2 \)) se correlacionam mais dentro do bloco do que entre blocos. É isso que a análise fatorial enxerga.</p>

<figure class="diagrama">
<svg viewBox="0 0 320 296" width="320" role="img" aria-label="Mapa de calor da matriz de correlação implícita pelo modelo de dois fatores">
<text x="71" y="26" text-anchor="middle" style="fill:currentColor;font-size:12px">X1</text>
<text x="113" y="26" text-anchor="middle" style="fill:currentColor;font-size:12px">X2</text>
<text x="155" y="26" text-anchor="middle" style="fill:currentColor;font-size:12px">X3</text>
<text x="197" y="26" text-anchor="middle" style="fill:currentColor;font-size:12px">X4</text>
<text x="239" y="26" text-anchor="middle" style="fill:currentColor;font-size:12px">X5</text>
<text x="281" y="26" text-anchor="middle" style="fill:currentColor;font-size:12px">X6</text>
<text x="42" y="59" text-anchor="end" style="fill:currentColor;font-size:12px">X1</text>
<rect x="50" y="34" width="42" height="42" style="fill:var(--c1);fill-opacity:0.85;stroke:var(--muted);stroke-width:.5"/><text x="71" y="59" text-anchor="middle" style="fill:currentColor;font-size:11px">1,00</text>
<rect x="92" y="34" width="42" height="42" style="fill:var(--c1);fill-opacity:0.53;stroke:var(--muted);stroke-width:.5"/><text x="113" y="59" text-anchor="middle" style="fill:currentColor;font-size:11px">0,62</text>
<rect x="134" y="34" width="42" height="42" style="fill:var(--c1);fill-opacity:0.46;stroke:var(--muted);stroke-width:.5"/><text x="155" y="59" text-anchor="middle" style="fill:currentColor;font-size:11px">0,54</text>
<rect x="176" y="34" width="42" height="42" style="fill:var(--c1);fill-opacity:0.29;stroke:var(--muted);stroke-width:.5"/><text x="197" y="59" text-anchor="middle" style="fill:currentColor;font-size:11px">0,34</text>
<rect x="218" y="34" width="42" height="42" style="fill:var(--c1);fill-opacity:0.34;stroke:var(--muted);stroke-width:.5"/><text x="239" y="59" text-anchor="middle" style="fill:currentColor;font-size:11px">0,40</text>
<rect x="260" y="34" width="42" height="42" style="fill:var(--c1);fill-opacity:0.26;stroke:var(--muted);stroke-width:.5"/><text x="281" y="59" text-anchor="middle" style="fill:currentColor;font-size:11px">0,30</text>
<text x="42" y="101" text-anchor="end" style="fill:currentColor;font-size:12px">X2</text>
<rect x="50" y="76" width="42" height="42" style="fill:var(--c1);fill-opacity:0.53;stroke:var(--muted);stroke-width:.5"/><text x="71" y="101" text-anchor="middle" style="fill:currentColor;font-size:11px">0,62</text>
<rect x="92" y="76" width="42" height="42" style="fill:var(--c1);fill-opacity:0.85;stroke:var(--muted);stroke-width:.5"/><text x="113" y="101" text-anchor="middle" style="fill:currentColor;font-size:11px">1,00</text>
<rect x="134" y="76" width="42" height="42" style="fill:var(--c1);fill-opacity:0.43;stroke:var(--muted);stroke-width:.5"/><text x="155" y="101" text-anchor="middle" style="fill:currentColor;font-size:11px">0,51</text>
<rect x="176" y="76" width="42" height="42" style="fill:var(--c1);fill-opacity:0.35;stroke:var(--muted);stroke-width:.5"/><text x="197" y="101" text-anchor="middle" style="fill:currentColor;font-size:11px">0,41</text>
<rect x="218" y="76" width="42" height="42" style="fill:var(--c1);fill-opacity:0.38;stroke:var(--muted);stroke-width:.5"/><text x="239" y="101" text-anchor="middle" style="fill:currentColor;font-size:11px">0,45</text>
<rect x="260" y="76" width="42" height="42" style="fill:var(--c1);fill-opacity:0.30;stroke:var(--muted);stroke-width:.5"/><text x="281" y="101" text-anchor="middle" style="fill:currentColor;font-size:11px">0,35</text>
<text x="42" y="143" text-anchor="end" style="fill:currentColor;font-size:12px">X3</text>
<rect x="50" y="118" width="42" height="42" style="fill:var(--c1);fill-opacity:0.46;stroke:var(--muted);stroke-width:.5"/><text x="71" y="143" text-anchor="middle" style="fill:currentColor;font-size:11px">0,54</text>
<rect x="92" y="118" width="42" height="42" style="fill:var(--c1);fill-opacity:0.43;stroke:var(--muted);stroke-width:.5"/><text x="113" y="143" text-anchor="middle" style="fill:currentColor;font-size:11px">0,51</text>
<rect x="134" y="118" width="42" height="42" style="fill:var(--c1);fill-opacity:0.85;stroke:var(--muted);stroke-width:.5"/><text x="155" y="143" text-anchor="middle" style="fill:currentColor;font-size:11px">1,00</text>
<rect x="176" y="118" width="42" height="42" style="fill:var(--c1);fill-opacity:0.33;stroke:var(--muted);stroke-width:.5"/><text x="197" y="143" text-anchor="middle" style="fill:currentColor;font-size:11px">0,39</text>
<rect x="218" y="118" width="42" height="42" style="fill:var(--c1);fill-opacity:0.36;stroke:var(--muted);stroke-width:.5"/><text x="239" y="143" text-anchor="middle" style="fill:currentColor;font-size:11px">0,42</text>
<rect x="260" y="118" width="42" height="42" style="fill:var(--c1);fill-opacity:0.28;stroke:var(--muted);stroke-width:.5"/><text x="281" y="143" text-anchor="middle" style="fill:currentColor;font-size:11px">0,33</text>
<text x="42" y="185" text-anchor="end" style="fill:currentColor;font-size:12px">X4</text>
<rect x="50" y="160" width="42" height="42" style="fill:var(--c1);fill-opacity:0.29;stroke:var(--muted);stroke-width:.5"/><text x="71" y="185" text-anchor="middle" style="fill:currentColor;font-size:11px">0,34</text>
<rect x="92" y="160" width="42" height="42" style="fill:var(--c1);fill-opacity:0.35;stroke:var(--muted);stroke-width:.5"/><text x="113" y="185" text-anchor="middle" style="fill:currentColor;font-size:11px">0,41</text>
<rect x="134" y="160" width="42" height="42" style="fill:var(--c1);fill-opacity:0.33;stroke:var(--muted);stroke-width:.5"/><text x="155" y="185" text-anchor="middle" style="fill:currentColor;font-size:11px">0,39</text>
<rect x="176" y="160" width="42" height="42" style="fill:var(--c1);fill-opacity:0.85;stroke:var(--muted);stroke-width:.5"/><text x="197" y="185" text-anchor="middle" style="fill:currentColor;font-size:11px">1,00</text>
<rect x="218" y="160" width="42" height="42" style="fill:var(--c1);fill-opacity:0.66;stroke:var(--muted);stroke-width:.5"/><text x="239" y="185" text-anchor="middle" style="fill:currentColor;font-size:11px">0,78</text>
<rect x="260" y="160" width="42" height="42" style="fill:var(--c1);fill-opacity:0.57;stroke:var(--muted);stroke-width:.5"/><text x="281" y="185" text-anchor="middle" style="fill:currentColor;font-size:11px">0,67</text>
<text x="42" y="227" text-anchor="end" style="fill:currentColor;font-size:12px">X5</text>
<rect x="50" y="202" width="42" height="42" style="fill:var(--c1);fill-opacity:0.34;stroke:var(--muted);stroke-width:.5"/><text x="71" y="227" text-anchor="middle" style="fill:currentColor;font-size:11px">0,40</text>
<rect x="92" y="202" width="42" height="42" style="fill:var(--c1);fill-opacity:0.38;stroke:var(--muted);stroke-width:.5"/><text x="113" y="227" text-anchor="middle" style="fill:currentColor;font-size:11px">0,45</text>
<rect x="134" y="202" width="42" height="42" style="fill:var(--c1);fill-opacity:0.36;stroke:var(--muted);stroke-width:.5"/><text x="155" y="227" text-anchor="middle" style="fill:currentColor;font-size:11px">0,42</text>
<rect x="176" y="202" width="42" height="42" style="fill:var(--c1);fill-opacity:0.66;stroke:var(--muted);stroke-width:.5"/><text x="197" y="227" text-anchor="middle" style="fill:currentColor;font-size:11px">0,78</text>
<rect x="218" y="202" width="42" height="42" style="fill:var(--c1);fill-opacity:0.85;stroke:var(--muted);stroke-width:.5"/><text x="239" y="227" text-anchor="middle" style="fill:currentColor;font-size:11px">1,00</text>
<rect x="260" y="202" width="42" height="42" style="fill:var(--c1);fill-opacity:0.53;stroke:var(--muted);stroke-width:.5"/><text x="281" y="227" text-anchor="middle" style="fill:currentColor;font-size:11px">0,62</text>
<text x="42" y="269" text-anchor="end" style="fill:currentColor;font-size:12px">X6</text>
<rect x="50" y="244" width="42" height="42" style="fill:var(--c1);fill-opacity:0.26;stroke:var(--muted);stroke-width:.5"/><text x="71" y="269" text-anchor="middle" style="fill:currentColor;font-size:11px">0,30</text>
<rect x="92" y="244" width="42" height="42" style="fill:var(--c1);fill-opacity:0.30;stroke:var(--muted);stroke-width:.5"/><text x="113" y="269" text-anchor="middle" style="fill:currentColor;font-size:11px">0,35</text>
<rect x="134" y="244" width="42" height="42" style="fill:var(--c1);fill-opacity:0.28;stroke:var(--muted);stroke-width:.5"/><text x="155" y="269" text-anchor="middle" style="fill:currentColor;font-size:11px">0,33</text>
<rect x="176" y="244" width="42" height="42" style="fill:var(--c1);fill-opacity:0.57;stroke:var(--muted);stroke-width:.5"/><text x="197" y="269" text-anchor="middle" style="fill:currentColor;font-size:11px">0,67</text>
<rect x="218" y="244" width="42" height="42" style="fill:var(--c1);fill-opacity:0.53;stroke:var(--muted);stroke-width:.5"/><text x="239" y="269" text-anchor="middle" style="fill:currentColor;font-size:11px">0,62</text>
<rect x="260" y="244" width="42" height="42" style="fill:var(--c1);fill-opacity:0.85;stroke:var(--muted);stroke-width:.5"/><text x="281" y="269" text-anchor="middle" style="fill:currentColor;font-size:11px">1,00</text>
</svg>
<figcaption>Correlações implícitas por \( \mathbf{LL}'+\boldsymbol{\Psi} \): dois blocos aparecem na diagonal.</figcaption>
</figure>

<h3>Equações × incógnitas</h3>
<p>A matriz \( \boldsymbol{\Sigma} \) tem \( p(p+1)/2 \) elementos distintos: são as "equações". O modelo tem \( pm \) cargas e \( p \) variâncias específicas como incógnitas. Mas há \( m(m-1)/2 \) restrições necessárias para tirar a ambiguidade de rotação (seção 10-5). O saldo é o número de graus de liberdade:</p>
<div class="formula">\[ \nu=\frac{p(p+1)}{2}-\Big[pm+p-\frac{m(m-1)}{2}\Big]=\frac12\Big[(p-m)^2-p-m\Big] \]</div>
<ul>
<li>\( \nu\lt0 \): mais incógnitas que equações. Há infinitas soluções, o modelo não é identificado.</li>
<li>\( \nu=0 \): solução exata, mas nada a testar (o modelo "passa" por construção).</li>
<li>\( \nu>0 \): o modelo é mais econômico que \( \boldsymbol{\Sigma} \) e pode ser testado.</li>
</ul>
<div class="exemplo"><h4>Quantos fatores cabem em 6 variáveis?</h4>
<p>Com \( p=6 \): \( m=1 \) dá \( \nu=9 \); \( m=2 \) dá 4; \( m=3 \) dá 0; \( m=4 \) dá \( -3 \). Seis variáveis comportam, no máximo, três fatores, e só até dois com algo para testar. Com \( p=6 \) e \( m=2 \): 21 equações, 17 incógnitas (12 cargas, 6 variâncias, menos 1 restrição), \( \nu=4 \).</p></div>

<h3>Agora em R</h3>
<pre class="r"># cargas de 6 variáveis em 2 fatores (variáveis padronizadas)
L &lt;- matrix(c(.8,.2,  .7,.3,  .6,.3,  .2,.9,  .3,.8,  .2,.7),
            ncol = 2, byrow = TRUE,
            dimnames = list(paste0("X", 1:6), c("F1", "F2")))
h2  &lt;- rowSums(L^2)               # comunalidades
psi &lt;- 1 - h2                     # variâncias específicas
Sigma &lt;- L %*% t(L) + diag(psi)   # a covariância que o modelo implica
round(Sigma, 2)
diag(Sigma)                       # tudo 1: variáveis padronizadas

# graus de liberdade do modelo fatorial
gl &lt;- function(p, m) ((p - m)^2 - p - m) / 2
sapply(1:4, function(m) gl(6, m))</pre>
<p>A diagonal de \( \boldsymbol{\Sigma} \) sai toda igual a 1, por construção, e o vetor de graus de liberdade confere com a conta à mão: 9, 4, 0 e −3.</p>

<div class="quiz" data-correta="1">
  <p>Com \( p=10 \) variáveis e \( m=3 \) fatores, quantos graus de liberdade tem o modelo?</p>
  <ol><li>18</li><li>20</li><li>36</li></ol>
  <div class="explica">\( \nu=\tfrac12[(10-3)^2-10-3]=\tfrac12(49-13)=18 \).</div>
</div>

<div class="sintese"><ul>
<li>Dadas \( \mathbf{L} \) e \( \boldsymbol{\Psi} \), a covariância implícita é \( \mathbf{LL}'+\boldsymbol{\Psi} \): produtos internos entre linhas de \( \mathbf{L} \).</li>
<li>Graus de liberdade \( \nu=\tfrac12[(p-m)^2-p-m] \): precisa ser positivo para haver teste.</li>
<li>O número de fatores é limitado pelo número de variáveis.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-4',
      titulo: 'Quando não há solução adequada: o caso de Heywood',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Nem toda matriz de covariância pode ser escrita como \( \mathbf{LL}'+\boldsymbol{\Psi} \) com \( \boldsymbol{\Psi} \) de variâncias <i>positivas</i>. O que acontece quando as contas exigem uma variância negativa?</p>

<h3>O caso mais simples: 3 variáveis, 1 fator</h3>
<p>Com \( p=3 \) e \( m=1 \), \( \nu=0 \): a solução é exata e se resolve à mão. Para variáveis padronizadas, \( \rho_{12}=\ell_1\ell_2 \), \( \rho_{13}=\ell_1\ell_3 \), \( \rho_{23}=\ell_2\ell_3 \). Multiplicando as duas primeiras e dividindo pela terceira:</p>
<div class="formula">\[ \ell_1^2=\frac{\rho_{12}\,\rho_{13}}{\rho_{23}},\qquad \ell_2^2=\frac{\rho_{12}\,\rho_{23}}{\rho_{13}},\qquad \ell_3^2=\frac{\rho_{13}\,\rho_{23}}{\rho_{12}},\qquad \psi_i=1-\ell_i^2 \]</div>
<div class="exemplo"><h4>Correlações 0,9, 0,8 e 0,5</h4>
<p>Seja \( \rho_{12}=0{,}9 \), \( \rho_{13}=0{,}8 \), \( \rho_{23}=0{,}5 \) (uma matriz de correlação válida). Então \( \ell_1^2=0{,}72/0{,}5=1{,}44 \), ou seja, \( \ell_1=1{,}2 \). Uma "correlação entre X₁ e o fator" maior que 1 é impossível, e \( \psi_1=1-1{,}44=-0{,}44 \) é uma variância negativa. As outras são razoáveis: \( \ell_2^2=0{,}5625 \) e \( \ell_3^2=0{,}444 \).</p></div>
<p>Por quê? X₁ tem correlação alta com X₂ e com X₃, mas X₂ e X₃ correlacionam só 0,5. Um único fator comum só consegue gerar esse padrão se X₁ for "mais que perfeita". Quando a estimação cai nessa situação, chamamos de <b>caso de Heywood</b>: uma variância específica estimada negativa (ou zero) e comunalidade igual ou maior que 1. É uma <b>solução imprópria</b>.</p>

<h3>Explore: quando ψ₁ fica negativa?</h3>
<p>Com \( \rho_{12} \) e \( \rho_{13} \) fixos, a variância específica de X₁ depende apenas de \( \rho_{23} \). Mexa nos controles e veja onde a curva cruza o zero.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"1 - a*b/x","params":{"a":[0.3,0.95,0.01,0.9],"b":[0.3,0.95,0.01,0.8]},"x":[0.3,0.99],"y":[-1.5,1],"rotulos":["ψ₁ = 1 − ρ₁₂·ρ₁₃ / ρ₂₃"],"xl":"ρ₂₃","yl":"ψ₁","titulo":"Variância específica de X₁ (3 variáveis, 1 fator)","info":"Onde a curva fica abaixo de zero há caso de Heywood. Com ρ₁₂ = 0,9 e ρ₁₃ = 0,8, ψ₁ é negativa para ρ₂₃ < 0,72."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> a solução imprópria não é um erro do programa. É um <i>sintoma</i>. Causas comuns: fatores demais para os dados, poucas variáveis por fator (menos de três), amostra pequena, <i>outliers</i> ou um modelo simplesmente errado. Saídas: reduzir \( m \), remover ou juntar variáveis, coletar mais dados, ou (com cuidado) impor um limite inferior para \( \psi \). Programas como o <code>factanal()</code> do R fixam \( \psi \) em um piso (0,005) e avisam; esse número "travado" no piso é a assinatura do problema.</p></div>

<h3>Agora em R</h3>
<p>Primeiro a conta algébrica com as correlações do exemplo. Depois, uma matriz com uma quarta variável, para que o <code>factanal()</code> tenha graus de liberdade e rode.</p>
<pre class="r"># Parte 1: solução algébrica (3 variáveis, 1 fator)
R3 &lt;- matrix(c(1, .9, .8,
               .9, 1, .5,
               .8, .5, 1), 3, 3)
l2 &lt;- c(R3[1,2]*R3[1,3]/R3[2,3],     # carga^2 de X1
        R3[1,2]*R3[2,3]/R3[1,3],     # carga^2 de X2
        R3[1,3]*R3[2,3]/R3[1,2])     # carga^2 de X3
round(rbind(carga2 = l2, psi = 1 - l2), 3)

# Parte 2: máxima verossimilhança com 4 variáveis (n = 100)
R4 &lt;- matrix(c(1,.90,.80,.45,
               .90,1,.50,.35,
               .80,.50,1,.40,
               .45,.35,.40,1), 4, 4,
             dimnames = list(paste0("X", 1:4), paste0("X", 1:4)))
f &lt;- factanal(covmat = R4, factors = 1, n.obs = 100)
f$uniquenesses</pre>
<p>Na parte 1, a variância específica de X₁ é −0,44. Na parte 2, o ML não aceita valor negativo e trava \( \psi \) de X₁ no piso 0,005 (carga ≈ 1): é o Heywood "disfarçado". O teste de ajuste desse modelo também rejeita o fator único.</p>

<div class="quiz" data-correta="2">
  <p>Uma estimativa \( \hat\psi_1=-0{,}44 \) significa que:</p>
  <ol><li>X₁ é uma variável excelente, com ruído negativo</li><li>o modelo com esse número de fatores não se ajusta bem aos dados (solução imprópria)</li><li>a carga de X₁ deve ser arredondada para 1 e a análise segue normalmente</li></ol>
  <div class="explica">Variância não pode ser negativa. O sinal mostra que o modelo, tal como especificado, não descreve bem essas covariâncias. Forçar a carga para 1 esconde o problema em vez de resolvê-lo.</div>
</div>

<div class="sintese"><ul>
<li>Com 3 variáveis e 1 fator, as cargas saem de \( \ell_1^2=\rho_{12}\rho_{13}/\rho_{23} \) e análogas.</li>
<li>Heywood: \( \hat\psi_i\le0 \) ou comunalidade \( \ge1 \). É sintoma de modelo inadequado, de poucos dados ou de variáveis redundantes.</li>
<li>Sempre inspecione as variâncias específicas estimadas antes de interpretar cargas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-5',
      titulo: 'Ambiguidade e rotação (varimax)',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Duas pessoas ajustam o mesmo modelo fatorial aos mesmos dados e obtêm tabelas de cargas bem diferentes. As duas estão certas. Por quê?</p>

<h3>A ambiguidade das cargas</h3>
<p>Seja \( \mathbf{T} \) uma matriz ortogonal (\( \mathbf{TT}'=\mathbf{T}'\mathbf{T}=\mathbf{I} \)), isto é, uma rotação (ou reflexão). Defina \( \mathbf{L}^*=\mathbf{LT} \) e \( \mathbf{F}^*=\mathbf{T}'\mathbf{F} \). Então \( \mathbf{LF}=\mathbf{L}^*\mathbf{F}^* \) e:</p>
<div class="formula">\[ \mathbf{L}^*\mathbf{L}^{*\prime}+\boldsymbol{\Psi}=\mathbf{L}\mathbf{T}\mathbf{T}'\mathbf{L}'+\boldsymbol{\Psi}=\mathbf{L}\mathbf{L}'+\boldsymbol{\Psi}=\boldsymbol{\Sigma} \]</div>
<p>A covariância, as comunalidades (diagonal de \( \mathbf{LL}' \)) e o ajuste aos dados <b>não mudam</b>. Só as cargas mudam. Geometricamente, cada variável é um ponto cujas coordenadas são sua linha de \( \mathbf{L} \); girar os eixos muda as coordenadas, mas não as distâncias nem os comprimentos.</p>
<p>Como não há uma única "resposta certa", escolhemos a rotação que facilita a interpretação. O critério clássico é a <b>estrutura simples</b> de Thurstone: cada variável deve pesar forte em <i>um</i> fator e perto de zero nos outros.</p>

<h3>Varimax</h3>
<p>O <b>varimax</b> (Kaiser, 1958) escolhe a rotação ortogonal que maximiza, somando sobre os fatores, a variância dos <i>quadrados</i> das cargas em cada coluna:</p>
<div class="formula">\[ V=\frac1p\sum_{j=1}^{m}\Big[\sum_{i=1}^{p}\tilde\ell_{ij}^{\,4}-\frac1p\Big(\sum_{i=1}^{p}\tilde\ell_{ij}^{\,2}\Big)^2\Big],\qquad \tilde\ell_{ij}=\frac{\hat\ell^*_{ij}}{\hat h_i} \]</div>
<p>(dividir por \( \hat h_i \) é a "normalização de Kaiser", que dá peso igual a todas as variáveis.) A intuição: variância grande dos quadrados significa muitas cargas perto de 0 e algumas grandes. É exatamente a estrutura simples.</p>

<div class="exemplo"><h4>Os seis testes cognitivos, antes e depois</h4>
<table>
<tr><th></th><th>F₁ (antes)</th><th>F₂ (antes)</th><th>F₁* (varimax)</th><th>F₂* (varimax)</th></tr>
<tr><td>general</td><td>0,648</td><td>0,354</td><td>0,499</td><td>0,543</td></tr>
<tr><td>picture</td><td>0,347</td><td>0,538</td><td>0,156</td><td>0,622</td></tr>
<tr><td>blocks</td><td>0,471</td><td>0,748</td><td>0,206</td><td>0,860</td></tr>
<tr><td>maze</td><td>0,253</td><td>0,408</td><td>0,109</td><td>0,468</td></tr>
<tr><td>reading</td><td>0,964</td><td>−0,135</td><td>0,956</td><td>0,182</td></tr>
<tr><td>vocab</td><td>0,815</td><td>−0,039</td><td>0,785</td><td>0,225</td></tr>
</table>
<p>Antes, todas as variáveis pesavam no primeiro fator, o que é difícil de interpretar. Depois do varimax (rotação de cerca de 19°), \( F_1^* \) é claramente "verbal" (reading e vocab) e \( F_2^* \) é "espacial/perceptual" (picture, blocks, maze). O teste geral (general) pesa nos dois, como seria de esperar.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 420 350" width="420" role="img" aria-label="Seis variáveis como pontos no plano dos fatores, com os eixos originais e os eixos girados pelo varimax">
<line x1="70" y1="250" x2="325" y2="250" style="stroke:currentColor;stroke-width:1.5"/>
<line x1="70" y1="250" x2="70" y2="22" style="stroke:currentColor;stroke-width:1.5"/>
<text x="330" y="254" style="fill:currentColor;font-size:13px">F₁</text><text x="76" y="20" style="fill:currentColor;font-size:13px">F₂</text>
<line x1="70" y1="250" x2="297.3" y2="327.1" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/>
<line x1="70" y1="250" x2="143.2" y2="34.1" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/>
<text x="303" y="338" style="fill:var(--c2);font-size:13px;font-weight:700">F₁*</text><text x="148" y="30" style="fill:var(--c2);font-size:13px;font-weight:700">F₂*</text>
<g style="fill:var(--c1)"><circle cx="225.5" cy="165" r="4.5"/><circle cx="153.3" cy="120.9" r="4.5"/><circle cx="183" cy="70.5" r="4.5"/><circle cx="130.7" cy="152.1" r="4.5"/><circle cx="301.4" cy="282.4" r="4.5"/><circle cx="265.6" cy="259.4" r="4.5"/></g>
<g style="fill:currentColor;font-size:12px">
<text x="232" y="162">general</text><text x="159" y="117">picture</text><text x="189" y="67">blocks</text><text x="136" y="149">maze</text><text x="308" y="278">reading</text><text x="272" y="255">vocab</text>
</g>
<text x="105" y="292" style="fill:var(--c2);font-size:12px">θ ≈ 19°</text>
</svg>
<figcaption>Os pontos (variáveis) ficam parados; o que gira são os eixos. Sobre os eixos tracejados F₁* e F₂* (varimax), reading e vocab ficam perto de F₁* e os demais perto de F₂*.</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> a rotação não "melhora o ajuste". O qui-quadrado e os resíduos são idênticos antes e depois. A rotação melhora a <i>leitura</i>, nunca o modelo. E a rotação que você escolheu é uma decisão sua, que deve ser relatada.</p></div>

<h3>Agora em R</h3>
<pre class="r"># ajuste ML com 2 fatores, SEM rotação
f0 &lt;- factanal(covmat = ability.cov, factors = 2, rotation = "none")
L0 &lt;- unclass(loadings(f0))      # matriz de cargas antes de rotacionar
rot &lt;- varimax(L0)               # procura a rotação ortogonal varimax
Lv &lt;- unclass(rot$loadings)      # cargas depois
round(cbind(L0, Lv), 3)          # 2 colunas "antes" e 2 colunas "depois"

# o que NÃO muda: as comunalidades
round(rbind(antes = rowSums(L0^2), depois = rowSums(Lv^2)), 3)

round(rot$rotmat, 3)                    # a matriz de rotação T
acos(rot$rotmat[1, 1]) * 180 / pi       # ângulo da rotação, em graus</pre>
<p>Compare as duas primeiras colunas com as duas últimas: as cargas mudaram, as duas linhas de comunalidades são iguais, e o ângulo sai em torno de 19°.</p>

<div class="quiz" data-correta="3">
  <p>Após uma rotação ortogonal das cargas, o que permanece igual?</p>
  <ol><li>As próprias cargas fatoriais</li><li>A proporção de variância explicada por cada fator</li><li>As comunalidades e a covariância reproduzida \( \mathbf{LL}'+\boldsymbol{\Psi} \)</li></ol>
  <div class="explica">Só as cargas (e a variância atribuída a cada fator individual) mudam. A variância total explicada pelos fatores em conjunto, as comunalidades e \( \hat{\boldsymbol\Sigma} \) são invariantes.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{L}^*=\mathbf{LT} \) com \( \mathbf{T} \) ortogonal gera o mesmo \( \boldsymbol\Sigma \): as cargas são ambíguas.</li>
<li>Rotação serve para obter estrutura simples e interpretar; não muda o ajuste.</li>
<li>Varimax maximiza a variância dos quadrados das cargas por coluna.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-6',
      titulo: 'Rotações oblíquas: fatores que se correlacionam',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Aptidão verbal e aptidão espacial são mesmo independentes? Na vida real, quem tem um traço cognitivo forte costuma ter os outros um pouco acima da média. Impor fatores não correlacionados pode ser uma camisa de força.</p>

<h3>Relaxando a ortogonalidade</h3>
<p>Na <b>rotação oblíqua</b> os fatores podem se correlacionar: \( \mathrm{Cov}(\mathbf{F})=\boldsymbol{\Phi} \), uma matriz de correlações com elementos fora da diagonal não nulos. A covariância implícita passa a ser</p>
<div class="formula">\[ \boldsymbol{\Sigma}=\mathbf{L}\,\boldsymbol{\Phi}\,\mathbf{L}'+\boldsymbol{\Psi} \]</div>
<p>Agora existem <b>duas</b> matrizes de cargas, e é importante não confundi-las:</p>
<ul>
<li><b>matriz de padrão</b> (<i>pattern</i>) \( \mathbf{L} \): pesos de regressão de \( X \) sobre os fatores (a contribuição "própria" de cada fator);</li>
<li><b>matriz de estrutura</b> (<i>structure</i>) \( \mathbf{L}\boldsymbol{\Phi} \): correlações entre cada variável e cada fator (inclui o efeito da correlação entre fatores).</li>
</ul>
<p>Se \( \boldsymbol{\Phi}=\mathbf{I} \), as duas coincidem e voltamos ao caso ortogonal. As comunalidades vêm de \( \mathrm{diag}(\mathbf{L}\boldsymbol\Phi\mathbf{L}') \).</p>

<figure class="diagrama">
<svg viewBox="0 0 420 290" width="420" role="img" aria-label="Eixos oblíquos F1 e F2 e um ponto P, com projeções paralelas aos eixos (padrão) e perpendiculares (estrutura)">
<line x1="60" y1="250" x2="290" y2="250" style="stroke:currentColor;stroke-width:1.5"/>
<line x1="60" y1="250" x2="157.6" y2="40.6" style="stroke:currentColor;stroke-width:1.5"/>
<text x="294" y="254" style="fill:currentColor;font-size:13px">F₁</text><text x="161" y="36" style="fill:currentColor;font-size:13px">F₂</text>
<path d="M170 250 L225.8 130.4 L115.8 130.4" style="fill:none;stroke:var(--c3);stroke-width:2"/>
<line x1="225.8" y1="130.4" x2="225.8" y2="250" style="stroke:var(--c2);stroke-width:1.5;stroke-dasharray:5 4"/>
<line x1="225.8" y1="130.4" x2="135.4" y2="88.2" style="stroke:var(--c2);stroke-width:1.5;stroke-dasharray:5 4"/>
<circle cx="225.8" cy="130.4" r="5" style="fill:var(--c1)"/><text x="232" y="126" style="fill:currentColor;font-size:13px">P</text>
<text x="245" y="190" style="fill:var(--c3);font-size:12px">padrão: 0,50 e 0,60</text>
<text x="245" y="205" style="fill:var(--c3);font-size:12px">(paralelas aos eixos)</text>
<text x="245" y="228" style="fill:var(--c2);font-size:12px">estrutura: 0,75 e 0,81</text>
<text x="245" y="243" style="fill:var(--c2);font-size:12px">(perpendiculares)</text>
</svg>
<figcaption>Eixos a 65° (correlação entre fatores = cos 65° ≈ 0,42). O ponto P tem coeficientes de padrão 0,50 e 0,60, e correlações (estrutura) 0,75 e 0,81 com os fatores.</figcaption>
</figure>

<h3>Métodos</h3>
<p><b>Promax</b> parte da solução varimax e eleva as cargas a uma potência (tipicamente 4) para "esticar" as pequenas em direção a zero, depois ajusta eixos oblíquos. <b>Oblimin</b> (<i>direct oblimin</i>) otimiza diretamente um critério de simplicidade com um parâmetro que controla o grau de obliquidade. Ambos exigem o pacote <code>GPArotation</code> no caso do <code>psych::fa</code>.</p>
<p><b>Como decidir?</b> Se a teoria prevê construtos relacionados, comece com uma rotação oblíqua e olhe \( \boldsymbol\Phi \): correlações abaixo de cerca de 0,2 sugerem que a ortogonal serve; acima de 0,3, a oblíqua é mais honesta. Em simulações, Gerbing e Hamilton (1996) viram que o varimax recuperava bem a estrutura de medida, quase tão bem quanto as oblíquas. Por isso a escolha da rotação costuma ser menos crítica que a do número de fatores. Com fatores correlacionados, porém, a variância explicada por cada fator deixa de ser aditiva.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="psych,GPArotation">library(psych)
R &lt;- cov2cor(ability.cov$cov)
fo &lt;- fa(R, nfactors = 2, n.obs = 112, fm = "ml", rotate = "oblimin")
print(fo$loadings, cutoff = 0.3)       # matriz de PADRÃO (cargas pequenas ocultas)
round(fo$Phi, 2)                       # correlação entre os fatores
round(unclass(fo$loadings) %*% fo$Phi, 2)   # matriz de ESTRUTURA = L %*% Phi

# promax pelo factanal: repare no valor de reading
fp &lt;- factanal(covmat = ability.cov, factors = 2, rotation = "promax")
print(fp$loadings, cutoff = 0.3)</pre>
<p>A correlação entre os fatores sai em torno de 0,46, bem diferente de zero: a oblíqua está justificada aqui. As cargas de estrutura são maiores que as de padrão (entram as correlações entre fatores). E no promax a carga de reading passa de 1: coeficientes de <i>padrão</i> são pesos de regressão e podem exceder 1, mas um valor assim já é um aviso de fatores muito correlacionados.</p>

<div class="quiz" data-correta="2">
  <p>Dois fatores têm correlação estimada de 0,46. Qual rotação é mais coerente?</p>
  <ol><li>Varimax, porque sempre produz a melhor estrutura</li><li>Uma oblíqua (promax ou oblimin), que estima a correlação entre os fatores</li><li>Nenhuma rotação</li></ol>
  <div class="explica">Com correlação moderada, forçar ortogonalidade distorce a estrutura. A oblíqua deixa os dados dizerem o quanto os fatores se relacionam.</div>
</div>

<div class="sintese"><ul>
<li>Oblíqua: \( \boldsymbol\Sigma=\mathbf{L}\boldsymbol\Phi\mathbf{L}'+\boldsymbol\Psi \), com fatores correlacionados.</li>
<li>Padrão = pesos de regressão \( \mathbf{L} \); estrutura = correlações \( \mathbf{L}\boldsymbol\Phi \).</li>
<li>Promax e oblimin; olhe sempre a matriz \( \boldsymbol\Phi \) para decidir entre oblíqua e ortogonal.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-7',
      titulo: 'Estimação: componentes principais e máxima verossimilhança',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Temos a matriz \( \mathbf{S} \) (ou \( \mathbf{R} \)) calculada dos dados e queremos \( \hat{\mathbf{L}} \) e \( \hat{\boldsymbol\Psi} \). Existem duas receitas populares.</p>

<h3>Receita 1: componentes principais</h3>
<p>Decomponha \( \mathbf{S}=\sum_i\lambda_i\mathbf{e}_i\mathbf{e}_i' \) (autovalores \( \lambda_1\ge\cdots\ge\lambda_p \)). Fique com os \( m \) maiores e jogue o resto fora:</p>
<div class="formula">\[ \hat{\mathbf{L}}=\big[\sqrt{\lambda_1}\,\mathbf{e}_1\;\cdots\;\sqrt{\lambda_m}\,\mathbf{e}_m\big],\qquad \hat\psi_i=s_{ii}-\sum_{j=1}^{m}\hat\ell_{ij}^2,\qquad \hat h_i^2=\sum_{j=1}^m\hat\ell_{ij}^2 \]</div>
<p>A diagonal de \( \mathbf{S}-(\hat{\mathbf{L}}\hat{\mathbf{L}}'+\hat{\boldsymbol\Psi}) \) é zero por construção, e a soma dos quadrados de <i>todos</i> os elementos dessa matriz residual é no máximo \( \lambda_{m+1}^2+\cdots+\lambda_p^2 \). A contribuição do fator \( j \) à variância total é \( \lambda_j \) (ou \( \lambda_j/p \) quando se usa \( \mathbf{R} \)). Use \( \mathbf{R} \) se as variáveis têm unidades diferentes.</p>
<p><b>Vantagens:</b> não exige distribuição, funciona sempre, é ótimo como primeira olhada. <b>Limite:</b> a extração ignora a variância específica, então tende a <i>superestimar</i> as comunalidades.</p>

<h3>Receita 2: máxima verossimilhança (ML)</h3>
<p>Se \( \mathbf{X}\sim N_p(\boldsymbol\mu,\ \mathbf{LL}'+\boldsymbol\Psi) \), escolhemos \( \mathbf{L} \) e \( \boldsymbol\Psi \) que maximizam a verossimilhança, sujeitos à condição de unicidade \( \mathbf{L}'\boldsymbol\Psi^{-1}\mathbf{L} \) diagonal (para fixar a ambiguidade de rotação). Não há fórmula fechada: o cálculo é iterativo. Em compensação:</p>
<ul>
<li>as estimativas são invariantes à escala (usar \( \mathbf{S} \) ou \( \mathbf{R} \) leva à mesma solução, reescalada);</li>
<li>vem de brinde um <b>teste de razão de verossimilhança</b> para o número de fatores (seção 10-8).</li>
</ul>
<p><b>Preço:</b> exige normalidade multivariada aproximada, amostra razoável, e pode não convergir ou gerar casos de Heywood.</p>

<div class="exemplo"><h4>Os seis testes: PC × ML</h4>
<p>Com \( m=2 \) na matriz de correlação dos testes, os dois primeiros autovalores são 3,08 e 1,14, explicando \( (3{,}08+1{,}14)/6\approx70\% \) da variância total. Veja como as comunalidades das duas receitas se comparam (soluções sem rotação, que não mudam as comunalidades):</p></div>

<figure class="diagrama">
<svg viewBox="0 0 460 250" width="460" role="img" aria-label="Comunalidades dos seis testes estimadas por componentes principais e por máxima verossimilhança">
<line x1="40" y1="200" x2="440" y2="200" style="stroke:currentColor"/><line x1="40" y1="30" x2="40" y2="200" style="stroke:currentColor"/>
<line x1="40" y1="30" x2="440" y2="30" style="stroke:var(--muted);stroke-dasharray:3 3"/>
<text x="34" y="204" text-anchor="end" style="fill:currentColor;font-size:11px">0</text><text x="34" y="119" text-anchor="end" style="fill:currentColor;font-size:11px">0,5</text><text x="34" y="34" text-anchor="end" style="fill:currentColor;font-size:11px">1,0</text>
<g style="fill:var(--c1)">
<rect x="50" y="83.7" width="22" height="116.3"/><rect x="110" y="100.9" width="22" height="99.1"/><rect x="170" y="69.8" width="22" height="130.2"/><rect x="230" y="125" width="22" height="75"/><rect x="290" y="49.2" width="22" height="150.8"/><rect x="350" y="54.5" width="22" height="145.5"/>
</g>
<g style="fill:var(--c2)">
<rect x="72" y="107.4" width="22" height="92.7"/><rect x="132" y="130.1" width="22" height="69.9"/><rect x="192" y="67.1" width="22" height="132.9"/><rect x="252" y="160.7" width="22" height="39.3"/><rect x="312" y="38.8" width="22" height="161.2"/><rect x="372" y="86.8" width="22" height="113.2"/>
</g>
<g style="fill:currentColor;font-size:11px;text-anchor:middle">
<text x="72" y="216">general</text><text x="132" y="216">picture</text><text x="192" y="216">blocks</text><text x="252" y="216">maze</text><text x="312" y="216">reading</text><text x="372" y="216">vocab</text>
</g>
<rect x="60" y="232" width="12" height="12" style="fill:var(--c1)"/><text x="78" y="242" style="fill:currentColor;font-size:12px">componentes principais</text>
<rect x="240" y="232" width="12" height="12" style="fill:var(--c2)"/><text x="258" y="242" style="fill:currentColor;font-size:12px">máxima verossimilhança</text>
</svg>
<figcaption>Comunalidades estimadas. Em quase todas as variáveis, PC fornece valores maiores que ML (a exceção é blocks).</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r">R &lt;- cov2cor(ability.cov$cov)
e &lt;- eigen(R)                     # autovalores e autovetores de R
m &lt;- 2
L &lt;- e$vectors[, 1:m] %*% diag(sqrt(e$values[1:m]))   # cargas por componentes principais
h2_pc &lt;- rowSums(L^2)             # comunalidades
res &lt;- R - (L %*% t(L) + diag(1 - h2_pc))             # matriz residual
round(diag(res), 3)               # diagonal zero por construção
round(max(abs(res[lower.tri(res)])), 3)               # maior resíduo fora da diagonal
sum(e$values[1:m]) / ncol(R)      # proporção da variância explicada

ml &lt;- factanal(covmat = ability.cov, factors = m, rotation = "none")
h2_ml &lt;- 1 - ml$uniquenesses
round(rbind(PC = h2_pc, ML = h2_ml), 2)</pre>
<p>A diagonal residual é zero, o maior resíduo fora dela é 0,31 (picture × maze), e a proporção explicada é cerca de 0,70. Na tabela final, as comunalidades de PC (primeira linha) são em geral maiores que as de ML.</p>

<div class="quiz" data-correta="2">
  <p>Qual afirmação sobre a estimação por máxima verossimilhança no modelo fatorial é correta?</p>
  <ol><li>Funciona sem nenhuma suposição de distribuição</li><li>Supõe normalidade multivariada e fornece um teste de ajuste para o número de fatores</li><li>Dá sempre as mesmas comunalidades que componentes principais</li></ol>
  <div class="explica">ML é um método paramétrico: precisa da normal multivariada, e em troca produz o teste de razão de verossimilhança.</div>
</div>

<div class="sintese"><ul>
<li>PC: \( \hat{\mathbf L}=[\sqrt{\lambda_j}\mathbf e_j] \), \( \hat\psi_i=s_{ii}-\hat h_i^2 \); simples, sem distribuição, mas infla comunalidades.</li>
<li>ML: maximiza a verossimilhança normal; iterativo, invariante à escala, com teste de ajuste.</li>
<li>Prática: PC como primeira olhada, ML como análise principal; compare as duas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-8',
      titulo: 'Quantos fatores?',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Escolher \( m \), o número de fatores comuns, é a decisão mais importante de uma análise fatorial, e a mais subjetiva. Nenhum critério decide sozinho; usamos vários e buscamos convergência.</p>

<table>
<tr><th>Critério</th><th>Ideia</th><th>Cuidado</th></tr>
<tr><td>Variância explicada</td><td>reter fatores até alcançar uma proporção "suficiente" (60–70% é regra comum)</td><td>limiar arbitrário</td></tr>
<tr><td>Regra de Kaiser</td><td>reter autovalores de \( \mathbf{R} \) maiores que 1</td><td>vem do PCA; costuma reter fatores demais ou de menos</td></tr>
<tr><td>Gráfico de cotovelo (<i>scree</i>)</td><td>autovalores em ordem; reter até onde a curva "dobra"</td><td>subjetivo</td></tr>
<tr><td>Análise paralela (Horn)</td><td>reter fatores cujo autovalor supera o obtido com dados aleatórios de mesmo \( n \) e \( p \)</td><td>mais confiável, ainda é heurística</td></tr>
<tr><td>Teste de razão de verossimilhança (ML)</td><td>\( H_0 \): \( m \) fatores bastam</td><td>exige normalidade; com \( n \) grande rejeita quase sempre</td></tr>
<tr><td>Interpretabilidade</td><td>os fatores fazem sentido para a área?</td><td>depende do conhecimento substantivo</td></tr>
</table>

<h3>O teste de razão de verossimilhança</h3>
<p>Sob normalidade, o modelo com \( m \) fatores é rejeitado se</p>
<div class="formula">\[ \Big(n-1-\tfrac{2p+4m+5}{6}\Big)\ln\frac{|\hat{\mathbf{L}}\hat{\mathbf{L}}'+\hat{\boldsymbol\Psi}|}{|\mathbf{S}_n|}>\chi^2_{\nu}(\alpha),\qquad \nu=\tfrac12\big[(p-m)^2-p-m\big] \]</div>
<p>Se \( \nu\le0 \), o teste não existe (seção 10-3). O teste só é adequado para dados aproximadamente normais, e quase certamente rejeita \( m \) pequeno quando \( n \) e \( p \) são grandes. Na prática, a escolha combina variância explicada, conhecimento da área e razoabilidade dos resultados.</p>

<div class="exemplo"><h4>Nove testes de 301 estudantes (Holzinger e Swineford)</h4>
<p>Autovalores de \( \mathbf R \): 3,22; 1,64; 1,37; 0,70; 0,58; 0,50; 0,47; 0,29; 0,24. Três passam de 1 (Kaiser) e três superam o limite da análise paralela. Teste de razão de verossimilhança para \( m=1,2,3,4 \):</p>
<table>
<tr><th>\( m \)</th><th>\( \chi^2 \)</th><th>gl</th><th>valor-p</th></tr>
<tr><td>1</td><td>306,6</td><td>27</td><td>&lt; 0,001</td></tr>
<tr><td>2</td><td>127,6</td><td>19</td><td>&lt; 0,001</td></tr>
<tr><td>3</td><td>22,4</td><td>12</td><td>0,034</td></tr>
<tr><td>4</td><td>5,6</td><td>6</td><td>0,472</td></tr>
</table>
<p>Um e dois fatores são claramente insuficientes. Com três, o valor-p (0,034) rejeita a 5%, mas o \( \chi^2 \) é só cerca de 1,9 vez os graus de liberdade, uma discrepância pequena. Com quatro, não há rejeição, porém seis graus de liberdade restam e três fatores já eram interpretáveis. Escolha razoável: \( m=3 \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 500 275" width="500" role="img" aria-label="Gráfico de cotovelo dos nove autovalores e o limite da análise paralela">
<line x1="60" y1="230" x2="470" y2="230" style="stroke:currentColor"/><line x1="60" y1="20" x2="60" y2="230" style="stroke:currentColor"/>
<line x1="60" y1="173" x2="470" y2="173" style="stroke:var(--muted);stroke-dasharray:3 3"/>
<text x="54" y="234" text-anchor="end" style="fill:currentColor;font-size:11px">0</text><text x="54" y="177" text-anchor="end" style="fill:currentColor;font-size:11px">1</text><text x="54" y="120" text-anchor="end" style="fill:currentColor;font-size:11px">2</text><text x="54" y="63" text-anchor="end" style="fill:currentColor;font-size:11px">3</text>
<text x="475" y="170" style="fill:var(--muted);font-size:11px">Kaiser</text>
<polyline points="85,153.1 130,159.9 175,164.5 220,167.9 265,171.3 310,174.1 355,177.6 400,180.4 445,184.4" style="fill:none;stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/>
<polyline points="85,46.7 130,136.6 175,152.2 220,190.2 265,196.7 310,201.5 355,203 400,213.7 445,216.4" style="fill:none;stroke:var(--c1);stroke-width:2.5"/>
<g style="fill:var(--c1)"><circle cx="85" cy="46.7" r="4"/><circle cx="130" cy="136.6" r="4"/><circle cx="175" cy="152.2" r="4"/><circle cx="220" cy="190.2" r="4"/><circle cx="265" cy="196.7" r="4"/><circle cx="310" cy="201.5" r="4"/><circle cx="355" cy="203" r="4"/><circle cx="400" cy="213.7" r="4"/><circle cx="445" cy="216.4" r="4"/></g>
<g style="fill:currentColor;font-size:11px;text-anchor:middle"><text x="85" y="246">1</text><text x="130" y="246">2</text><text x="175" y="246">3</text><text x="220" y="246">4</text><text x="265" y="246">5</text><text x="310" y="246">6</text><text x="355" y="246">7</text><text x="400" y="246">8</text><text x="445" y="246">9</text></g>
<text x="265" y="263" text-anchor="middle" style="fill:currentColor;font-size:12px">número do fator</text>
<line x1="270" y1="30" x2="294" y2="30" style="stroke:var(--c1);stroke-width:2.5"/><text x="300" y="34" style="fill:currentColor;font-size:12px">autovalores observados</text>
<line x1="270" y1="50" x2="294" y2="50" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/><text x="300" y="54" style="fill:currentColor;font-size:12px">limite da análise paralela (95%)</text>
</svg>
<figcaption>O cotovelo aparece depois do terceiro autovalor, e a curva observada cruza o limite do acaso entre o 3º e o 4º.</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">d &lt;- lavaan::HolzingerSwineford1939[, paste0("x", 1:9)]
n &lt;- nrow(d); p &lt;- ncol(d)
obs &lt;- eigen(cor(d))$values       # autovalores observados

# análise paralela feita à mão: 200 conjuntos normais independentes, mesmo n e p
set.seed(1)
sim &lt;- replicate(200, eigen(cor(matrix(rnorm(n * p), n, p)), only.values = TRUE)$values)
lim &lt;- apply(sim, 1, quantile, 0.95)     # percentil 95 de cada posição
round(rbind(obs, lim), 2)
c(Kaiser = sum(obs &gt; 1), Paralela = sum(obs &gt; lim))

# teste de razão de verossimilhança para m = 1, 2, 3, 4
for (m in 1:4) {
  f &lt;- factanal(d, factors = m)
  cat("m =", m, " chi2 =", round(f$STATISTIC, 1), " gl =", f$dof,
      " p =", signif(f$PVAL, 3), "\n")
}</pre>
<p>Os dois critérios apontam três fatores. O teste rejeita m = 1 e m = 2 com folga, rejeita m = 3 por pouco (p = 0,034) e aceita m = 4.</p>

<div class="quiz" data-correta="3">
  <p>Com \( n \) muito grande, o teste de razão de verossimilhança rejeita o modelo de \( m \) fatores, mas as cargas são interpretáveis e os resíduos pequenos. O que fazer?</p>
  <ol><li>Aumentar \( m \) até o valor-p passar de 0,05, custe o que custar</li><li>Descartar a análise fatorial</li><li>Considerar o teste sensível a \( n \) grande e decidir também por resíduos, interpretabilidade e outros critérios</li></ol>
  <div class="explica">Com amostras grandes o teste detecta desvios minúsculos. É um guia, não um árbitro. Pesam também a variância explicada, a análise paralela e o sentido substantivo.</div>
</div>

<div class="sintese"><ul>
<li>Nenhum critério é definitivo: combine variância explicada, cotovelo, análise paralela, teste de verossimilhança e interpretabilidade.</li>
<li>Kaiser (λ &gt; 1) é regra rápida herdada do PCA; a análise paralela é mais confiável.</li>
<li>O teste de ML exige normalidade e é sensível ao tamanho da amostra.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-9',
      titulo: 'Escores fatoriais',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>A estudante 17 tem qual "nível" de aptidão visual? Os fatores não são medidos, mas muitas vezes queremos uma nota por indivíduo, para fazer gráficos, procurar casos atípicos ou alimentar outra análise.</p>

<h3>Escores são estimativas, não os fatores</h3>
<p>Os fatores \( \mathbf{F} \) são variáveis aleatórias, não parâmetros. Com \( \hat{\mathbf L} \) e \( \hat{\boldsymbol\Psi} \) estimados, <i>predizemos</i> o valor de \( \mathbf{F} \) de cada indivíduo a partir de \( \mathbf{x} \). Dois métodos clássicos:</p>
<p><b>Mínimos quadrados ponderados (Bartlett).</b> Trata \( \mathbf{L} \) como conhecida em \( \mathbf{x}-\boldsymbol\mu=\mathbf{LF}+\boldsymbol\varepsilon \) e dá menos peso às variáveis de mais ruído (\( \psi \) grande):</p>
<div class="formula">\[ \hat{\mathbf f}_B=\big(\hat{\mathbf L}'\hat{\boldsymbol\Psi}^{-1}\hat{\mathbf L}\big)^{-1}\hat{\mathbf L}'\hat{\boldsymbol\Psi}^{-1}(\mathbf x-\bar{\mathbf x}) \]</div>
<p>É não viesado para o \( \mathbf F \) verdadeiro, mas sua variância tende a ser maior que 1.</p>
<p><b>Regressão (Thomson).</b> Sob normalidade conjunta de \( \mathbf F \) e \( \mathbf X \), a esperança condicional é</p>
<div class="formula">\[ \hat{\mathbf f}_R=\hat{\mathbf L}'\hat{\boldsymbol\Sigma}^{-1}(\mathbf x-\bar{\mathbf x})=\big(\mathbf I+\hat{\mathbf L}'\hat{\boldsymbol\Psi}^{-1}\hat{\mathbf L}\big)^{-1}\hat{\mathbf L}'\hat{\boldsymbol\Psi}^{-1}(\mathbf x-\bar{\mathbf x}) \]</div>
<p>É o Bartlett "encolhido" em direção a zero: tem variância menor que 1 e menor erro quadrático médio, mas é viesado. Os dois são muito parecidos quando os \( \psi_i \) são pequenos. Na prática (com variáveis padronizadas), troca-se \( \hat{\boldsymbol\Sigma} \) por \( \mathbf R \).</p>

<div class="atencao"><p><b>Pegadinha:</b> escores carregam erro de estimação. Usá-los como variáveis em uma regressão posterior ignora essa incerteza e distorce os coeficientes. Para relacionar construtos entre si, os modelos de equações estruturais (seções 10-11 e 10-12) são mais apropriados.</p></div>

<h3>Agora em R</h3>
<p>Vamos calcular os escores nas duas fórmulas à mão e conferir com o <code>factanal()</code>.</p>
<pre class="r" data-pacotes="lavaan">d &lt;- lavaan::HolzingerSwineford1939[, paste0("x", 1:9)]
f_reg  &lt;- factanal(d, factors = 3, scores = "regression")
f_bart &lt;- factanal(d, factors = 3, scores = "Bartlett")

L  &lt;- unclass(f_reg$loadings)           # cargas (varimax)
Pi &lt;- diag(1 / f_reg$uniquenesses)      # inversa de Psi
Z  &lt;- scale(d)                          # dados padronizados

reg  &lt;- Z %*% solve(cor(d)) %*% L                      # Thomson: L' R^-1 z
bart &lt;- Z %*% Pi %*% L %*% solve(t(L) %*% Pi %*% L)    # Bartlett

c(max(abs(reg - f_reg$scores)), max(abs(bart - f_bart$scores)))  # ~ 0: batem
round(rbind(regressao = apply(reg, 2, var), Bartlett = apply(bart, 2, var)), 2)

plot(bart[, 1], reg[, 1], xlab = "escore Bartlett", ylab = "escore regressão")
abline(0, 1, lty = 2)</pre>
<p>As diferenças com o <code>factanal()</code> são praticamente zero, ou seja, as fórmulas à mão reproduzem os escores. As variâncias mostram o efeito de cada método: com regressão ficam abaixo de 1 (cerca de 0,87, 0,66 e 0,70, encolhimento), com Bartlett ficam acima de 1 (1,16, 1,53 e 1,44). No gráfico, os pontos se alinham, mas os de regressão são mais "apertados".</p>

<div class="quiz" data-correta="1">
  <p>Qual método de escore fatorial encolhe os valores em direção a zero (variância menor que 1)?</p>
  <ol><li>Regressão (Thomson)</li><li>Mínimos quadrados ponderados (Bartlett)</li><li>Nenhum: os dois têm variância exatamente 1</li></ol>
  <div class="explica">A regressão usa a esperança condicional \( E(\mathbf F\mid\mathbf x) \), que é "encolhida". Bartlett é não viesado, ao custo de variância maior.</div>
</div>

<div class="sintese"><ul>
<li>Escores fatoriais são estimativas de variáveis aleatórias não observadas.</li>
<li>Bartlett: \( (\mathbf L'\boldsymbol\Psi^{-1}\mathbf L)^{-1}\mathbf L'\boldsymbol\Psi^{-1}(\mathbf x-\bar{\mathbf x}) \), não viesado. Regressão: \( \mathbf L'\boldsymbol\Sigma^{-1}(\mathbf x-\bar{\mathbf x}) \), encolhido.</li>
<li>Úteis para gráficos e detecção de atípicos; cuidado ao usá-los como dados em outro modelo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-10',
      titulo: 'Uma análise fatorial exploratória na prática',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Você tem nove testes e nenhuma teoria fechada sobre quantos fatores existem. Por onde começar, e como saber se o resultado merece confiança? A análise fatorial ainda tem algo de arte, mas um roteiro ajuda.</p>

<h3>Um roteiro</h3>
<figure class="diagrama">
<svg viewBox="0 0 640 235" width="640" role="img" aria-label="Fluxograma de oito passos de uma análise fatorial exploratória">
<defs><marker id="m10c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs>
<g style="fill:none;stroke:var(--c1);stroke-width:1.8">
<rect x="10" y="15" width="140" height="62" rx="6"/><rect x="170" y="15" width="140" height="62" rx="6"/><rect x="330" y="15" width="140" height="62" rx="6"/><rect x="490" y="15" width="140" height="62" rx="6"/>
<rect x="10" y="150" width="140" height="62" rx="6"/><rect x="170" y="150" width="140" height="62" rx="6"/><rect x="330" y="150" width="140" height="62" rx="6"/><rect x="490" y="150" width="140" height="62" rx="6"/>
</g>
<g style="fill:none;stroke:currentColor;stroke-width:1.5">
<line x1="150" y1="46" x2="168" y2="46" marker-end="url(#m10c)"/><line x1="310" y1="46" x2="328" y2="46" marker-end="url(#m10c)"/><line x1="470" y1="46" x2="488" y2="46" marker-end="url(#m10c)"/>
<path d="M560 77 V113 H80 V148" marker-end="url(#m10c)"/>
<line x1="150" y1="181" x2="168" y2="181" marker-end="url(#m10c)"/><line x1="310" y1="181" x2="328" y2="181" marker-end="url(#m10c)"/><line x1="470" y1="181" x2="488" y2="181" marker-end="url(#m10c)"/>
</g>
<g style="fill:currentColor;font-size:12px;text-anchor:middle">
<text x="80" y="38" style="font-weight:700">1. Adequação</text><text x="80" y="55">KMO e teste de</text><text x="80" y="69">esfericidade de Bartlett</text>
<text x="240" y="38" style="font-weight:700">2. Primeira olhada</text><text x="240" y="55">componentes principais,</text><text x="240" y="69">autovalores, atípicos</text>
<text x="400" y="38" style="font-weight:700">3. Escolher m</text><text x="400" y="55">cotovelo, análise paralela,</text><text x="400" y="69">teste de ML, teoria</text>
<text x="560" y="38" style="font-weight:700">4. Estimar e rotacionar</text><text x="560" y="55">ML + varimax</text><text x="560" y="69">e/ou oblimin</text>
<text x="80" y="173" style="font-weight:700">5. Diagnosticar</text><text x="80" y="190">comunalidades, resíduos,</text><text x="80" y="204">casos de Heywood</text>
<text x="240" y="173" style="font-weight:700">6. Comparar</text><text x="240" y="190">PC × ML, varimax ×</text><text x="240" y="204">oblíqua, outros valores de m</text>
<text x="400" y="173" style="font-weight:700">7. Interpretar</text><text x="400" y="190">cargas acima de 0,3 a 0,4,</text><text x="400" y="204">dar nome aos fatores</text>
<text x="560" y="173" style="font-weight:700">8. Validar</text><text x="560" y="190">dividir a amostra,</text><text x="560" y="204">depois CFA</text>
</g>
</svg>
<figcaption>Roteiro de uma EFA (adaptado da estratégia de Johnson e Wichern, 2007): compare métodos, varie m e verifique a estabilidade.</figcaption>
</figure>

<ul>
<li><b>Adequação.</b> A estatística de Kaiser-Meyer-Olkin (KMO) compara as correlações com as correlações parciais: perto de 1 é bom, abaixo de 0,6 é preocupante. O teste de esfericidade de Bartlett testa \( H_0:\mathbf R=\mathbf I \) (variáveis não correlacionadas); se não rejeitar, não há o que fatorar.</li>
<li><b>Carga relevante.</b> Uma regra comum é considerar "marcadoras" as cargas acima de 0,3 a 0,4 em módulo. É convenção, não teorema.</li>
<li><b>Estabilidade.</b> Com amostra grande, divida em duas partes, repita a análise em cada uma e compare. Fatores que não se repetem são suspeitos (exercício 10).</li>
<li><b>EFA antes de CFA.</b> A EFA é um ponto de partida para propor um modelo de medida, que depois deve ser confirmado em <i>outros</i> dados.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="psych,GPArotation,lavaan">library(psych)
d &lt;- lavaan::HolzingerSwineford1939[, paste0("x", 1:9)]

round(KMO(d)$MSA, 2)                       # adequação: global e por variável
cortest.bartlett(cor(d), n = nrow(d))$p.value   # esfericidade (p minúsculo = há correlação)

fa3 &lt;- fa(d, nfactors = 3, fm = "ml", rotate = "oblimin")   # ML + oblimin
print(fa3$loadings, cutoff = 0.3)          # padrão (cargas &lt; 0,3 ocultas)
round(fa3$Phi, 2)                          # correlação entre fatores
round(fa3$communality, 2)                  # comunalidades
round(c(RMSEA = fa3$RMSEA[1], TLI = fa3$TLI), 3)   # ajuste global</pre>
<p>O KMO global é 0,75 (aceitável) e o teste de Bartlett rejeita \( \mathbf R=\mathbf I \) com folga. Três grupos aparecem: x1–x3 (visual), x4–x6 (leitura e vocabulário, "textual") e x7–x9 (velocidade), com x9 também pesando um pouco no fator visual (0,37). Os fatores se correlacionam entre 0,22 e 0,33, e o ajuste (RMSEA ≈ 0,05; TLI ≈ 0,96) é bom. A variável x2 é a mais fraca (comunalidade 0,25).</p>

<div class="quiz" data-correta="2">
  <p>O teste de esfericidade de Bartlett não rejeita \( H_0:\mathbf R=\mathbf I \). O que isso indica?</p>
  <ol><li>Que a análise fatorial vai funcionar muito bem</li><li>Que as variáveis são praticamente não correlacionadas, então não há estrutura comum a extrair</li><li>Que o número de fatores é 1</li></ol>
  <div class="explica">Se \( \mathbf R \) é compatível com a identidade, não há covariância compartilhada para os fatores explicarem.</div>
</div>

<div class="sintese"><ul>
<li>Roteiro: adequação, olhada inicial, escolher m, estimar e rotacionar, diagnosticar, comparar, interpretar, validar.</li>
<li>KMO e Bartlett dizem se vale a pena fatorar; comunalidades e resíduos dizem se o modelo serve.</li>
<li>A EFA sugere um modelo; a CFA precisa confirmá-lo em outros dados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-11',
      titulo: 'Equações estruturais: diagrama de caminhos, medida e estrutura',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>A análise fatorial <i>descobre</i> fatores. Mas e se a pergunta for: "a aptidão visual influencia a velocidade de execução?". Isso é uma relação <i>entre</i> variáveis latentes, e a análise fatorial sozinha não a expressa.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>modelo de equações estruturais</b> (SEM, <i>structural equation model</i>) junta duas peças: um <b>modelo de medida</b> (como cada variável latente é medida por seus indicadores observados, isto é, análise fatorial confirmatória) e um <b>modelo estrutural</b> (as regressões entre as variáveis latentes).</p></div>

<h3>As equações (notação LISREL)</h3>
<p>Com \( \boldsymbol\xi \) as latentes <b>exógenas</b> (causas, não explicadas pelo modelo) e \( \boldsymbol\eta \) as latentes <b>endógenas</b> (efeitos):</p>
<div class="formula">\[ \underbrace{\boldsymbol\eta=\mathbf B\boldsymbol\eta+\boldsymbol\Gamma\boldsymbol\xi+\boldsymbol\zeta}_{\text{modelo estrutural}}\qquad \underbrace{\mathbf Y=\boldsymbol\Lambda_y\boldsymbol\eta+\boldsymbol\varepsilon,\quad \mathbf X=\boldsymbol\Lambda_x\boldsymbol\xi+\boldsymbol\delta}_{\text{modelo de medida}} \]</div>
<ul>
<li>\( \boldsymbol\Gamma \): efeitos de \( \boldsymbol\xi \) sobre \( \boldsymbol\eta \); \( \mathbf B \): efeitos entre endógenas (zeros na diagonal, \( \mathbf I-\mathbf B \) não singular); \( \boldsymbol\zeta \): resíduo estrutural.</li>
<li>\( \boldsymbol\Lambda_y,\boldsymbol\Lambda_x \): cargas; \( \boldsymbol\varepsilon,\boldsymbol\delta \): erros de medida. Covariâncias: \( \boldsymbol\Phi=\mathrm{Cov}(\boldsymbol\xi) \), \( \boldsymbol\Psi=\mathrm{Cov}(\boldsymbol\zeta) \), \( \boldsymbol\Theta_\varepsilon \), \( \boldsymbol\Theta_\delta \). Erros e resíduos são mutuamente não correlacionados.</li>
</ul>
<p>Observe que a medida é o mesmo modelo fatorial de antes (\( \mathbf X=\boldsymbol\Lambda\boldsymbol\xi+\boldsymbol\delta \)), mas agora as cargas "proibidas" são fixadas em zero pela teoria, e as latentes podem ter efeitos umas sobre as outras.</p>

<h3>Diagrama de caminhos</h3>
<p>O <b>diagrama de caminhos</b> (<i>path diagram</i>) desenha o modelo com convenções fixas: retângulo para variável observada, elipse para latente, <b>seta reta</b> para efeito direcional (uma regressão), <b>seta curva de duas pontas</b> para covariância ou correlação entre exógenas, e toda variável endógena recebe um resíduo.</p>
<figure class="diagrama">
<svg viewBox="0 0 660 320" width="660" role="img" aria-label="Diagrama de caminhos: duas latentes exógenas, visual e textual, correlacionadas, que afetam a latente endógena velocidade; cada latente tem três indicadores">
<defs><marker id="m10d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs>
<text x="20" y="14" style="fill:var(--c1);font-size:12px;font-weight:700">modelo de medida (λ)</text>
<text x="270" y="14" style="fill:var(--c3);font-size:12px;font-weight:700">modelo estrutural (γ)</text>
<g style="fill:none;stroke:currentColor;stroke-width:1.5">
<rect x="20" y="30" width="46" height="28" rx="3"/><rect x="20" y="72" width="46" height="28" rx="3"/><rect x="20" y="114" width="46" height="28" rx="3"/>
<rect x="20" y="190" width="46" height="28" rx="3"/><rect x="20" y="232" width="46" height="28" rx="3"/><rect x="20" y="274" width="46" height="28" rx="3"/>
<rect x="590" y="110" width="46" height="28" rx="3"/><rect x="590" y="146" width="46" height="28" rx="3"/><rect x="590" y="182" width="46" height="28" rx="3"/>
<line x1="172" y1="68" x2="68" y2="44" marker-end="url(#m10d)"/><line x1="160" y1="80" x2="68" y2="86" marker-end="url(#m10d)"/><line x1="172" y1="92" x2="68" y2="128" marker-end="url(#m10d)"/>
<line x1="172" y1="228" x2="68" y2="204" marker-end="url(#m10d)"/><line x1="160" y1="240" x2="68" y2="246" marker-end="url(#m10d)"/><line x1="172" y1="252" x2="68" y2="288" marker-end="url(#m10d)"/>
<line x1="478" y1="150" x2="588" y2="124" marker-end="url(#m10d)"/><line x1="480" y1="160" x2="588" y2="160" marker-end="url(#m10d)"/><line x1="478" y1="170" x2="588" y2="196" marker-end="url(#m10d)"/>
</g>
<g style="fill:none;stroke:var(--c3);stroke-width:2">
<line x1="253" y1="92" x2="386" y2="148" marker-end="url(#m10d)"/><line x1="253" y1="228" x2="386" y2="172" marker-end="url(#m10d)"/>
<line x1="430" y1="74" x2="430" y2="132" marker-end="url(#m10d)"/>
</g>
<path d="M225 107 C262 140 262 180 225 213" style="fill:none;stroke:currentColor;stroke-width:1.5" marker-start="url(#m10d)" marker-end="url(#m10d)"/>
<ellipse cx="210" cy="80" rx="50" ry="26" style="fill:none;stroke:var(--c1);stroke-width:2"/>
<ellipse cx="210" cy="240" rx="50" ry="26" style="fill:none;stroke:var(--c1);stroke-width:2"/>
<ellipse cx="430" cy="160" rx="50" ry="26" style="fill:none;stroke:var(--c3);stroke-width:2"/>
<circle cx="430" cy="58" r="16" style="fill:none;stroke:var(--c4);stroke-width:1.5"/>
<g style="fill:currentColor;font-size:12px;text-anchor:middle">
<text x="43" y="49">x₁</text><text x="43" y="91">x₂</text><text x="43" y="133">x₃</text><text x="43" y="209">x₄</text><text x="43" y="251">x₅</text><text x="43" y="293">x₆</text>
<text x="613" y="129">x₇</text><text x="613" y="165">x₈</text><text x="613" y="201">x₉</text>
<text x="210" y="84">visual (ξ₁)</text><text x="210" y="244">textual (ξ₂)</text><text x="430" y="164">veloc (η)</text>
<text x="430" y="62" style="fill:var(--c4)">ζ</text>
<text x="310" y="104" style="fill:var(--c3)">γ₁</text><text x="310" y="222" style="fill:var(--c3)">γ₂</text>
<text x="268" y="164">φ</text>
</g>
<text x="655" y="310" text-anchor="end" style="fill:var(--muted);font-size:11px">▭ observada · ◯ latente · → efeito · curva de duas pontas = covariância (erros de medida omitidos)</text>
</svg>
<figcaption>Modelo de Holzinger e Swineford: visual e textual (exógenas, correlacionadas por φ) afetam velocidade (endógena, com resíduo ζ). Cada latente é medida por três testes.</figcaption>
</figure>

<table>
<tr><th></th><th>EFA</th><th>CFA</th><th>SEM completo</th></tr>
<tr><td>Cargas</td><td>todas livres; rotação</td><td>zeros fixados pela teoria</td><td>idem CFA</td></tr>
<tr><td>Relações entre latentes</td><td>só correlação</td><td>só correlação</td><td>regressões (\( \boldsymbol\Gamma,\mathbf B \)) e correlações</td></tr>
<tr><td>Objetivo</td><td>explorar</td><td>testar a medida</td><td>testar a medida e a estrutura</td></tr>
</table>
<p><b>Por que usar SEM?</b> Os erros de medida entram no modelo, em vez de serem ignorados (o que "dilui" coeficientes de regressão), e o modelo inteiro pode ser testado contra os dados. Programas: LISREL, Mplus, AMOS; no R, <code>lavaan</code>, <code>sem</code>, <code>OpenMx</code>.</p>

<div class="atencao"><p><b>Pegadinha:</b> as setas do diagrama expressam a hipótese do pesquisador. Um bom ajuste mostra que os dados são <i>consistentes</i> com ela, não que ela esteja provada: outros diagramas, com setas diferentes, podem ajustar igualmente bem. SEM não cria causalidade a partir de dados observacionais.</p></div>

<h3>Agora em R</h3>
<p>No <code>lavaan</code>, o operador <code>=~</code> define o modelo de medida e <code>~</code> a regressão estrutural.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
modelo &lt;- '
  visual  =~ x1 + x2 + x3     # medida de "visual"
  textual =~ x4 + x5 + x6     # medida de "textual"
  veloc   =~ x7 + x8 + x9     # medida de "veloc"
  veloc ~ visual + textual    # parte estrutural (regressão entre latentes)
'
fit &lt;- sem(modelo, data = HolzingerSwineford1939)
pe &lt;- parameterEstimates(fit, standardized = TRUE)
pe[pe$op %in% c("=~", "~"), c("lhs", "op", "rhs", "est", "se", "z", "std.all")]</pre>
<p>A primeira carga de cada fator vale 1 e tem erro-padrão 0: é o "indicador marcador", que fixa a escala da latente. Nas linhas <code>~</code>: visual → veloc tem efeito padronizado 0,43 (\( z\approx3{,}8 \), significativo), enquanto textual → veloc tem 0,09 (\( z\approx1{,}0 \), sem evidência de efeito).</p>

<div class="quiz" data-correta="3">
  <p>No diagrama de caminhos, uma seta curva com duas pontas entre duas variáveis exógenas representa:</p>
  <ol><li>Um efeito causal de uma sobre a outra</li><li>Um erro de medida</li><li>Uma covariância (correlação) entre elas, sem direção causal</li></ol>
  <div class="explica">A seta reta indica efeito direcional; a curva de duas pontas indica relação simétrica, como um coeficiente de correlação.</div>
</div>

<div class="sintese"><ul>
<li>SEM = modelo de medida (indicadores ↔ latentes) + modelo estrutural (latentes ↔ latentes).</li>
<li>LISREL: \( \boldsymbol\eta=\mathbf B\boldsymbol\eta+\boldsymbol\Gamma\boldsymbol\xi+\boldsymbol\zeta \); \( \mathbf Y=\boldsymbol\Lambda_y\boldsymbol\eta+\boldsymbol\varepsilon \); \( \mathbf X=\boldsymbol\Lambda_x\boldsymbol\xi+\boldsymbol\delta \).</li>
<li>Diagrama: retângulo = observada, elipse = latente, seta reta = efeito, curva = covariância.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-12',
      titulo: 'Estimação, identificação e ajuste do SEM',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Você desenhou o diagrama. Como o programa decide se ele "combina" com os dados, e como você avalia o resultado?</p>

<h3>A mesma lógica da seção 10-3</h3>
<p>O modelo, com seus parâmetros \( \boldsymbol\theta \), implica uma matriz de covariância \( \boldsymbol\Sigma(\boldsymbol\theta) \) (assim como \( \mathbf{LL}'+\boldsymbol\Psi \) no modelo fatorial). A estimação procura \( \hat{\boldsymbol\theta} \) que aproxime \( \boldsymbol\Sigma(\hat{\boldsymbol\theta}) \) da covariância amostral \( \mathbf S \). Por máxima verossimilhança, minimiza-se</p>
<div class="formula">\[ F_{ML}=\ln|\boldsymbol\Sigma(\boldsymbol\theta)|+\mathrm{tr}\big(\mathbf S\,\boldsymbol\Sigma(\boldsymbol\theta)^{-1}\big)-\ln|\mathbf S|-p,\qquad T=(n-1)F_{ML}\ \sim\ \chi^2_{\nu}\ \text{(se o modelo vale)} \]</div>
<p>com \( \nu=p(p+1)/2-t \) graus de liberdade, em que \( t \) é o número de parâmetros livres. \( \hat{\mathbf\Sigma} \) é a covariância reproduzida; \( \mathbf S-\hat{\boldsymbol\Sigma} \) é a <b>matriz residual</b>.</p>

<h3>Identificação</h3>
<p>Para estimar \( t \) parâmetros é preciso ter pelo menos tantas equações quanto incógnitas: \( t\le p(p+1)/2 \). Essa condição é necessária, mas <b>não suficiente</b>. Duas regras práticas: (i) cada latente precisa de uma escala, fixando uma carga em 1 (indicador marcador) ou sua variância em 1; (ii) com três ou mais indicadores por fator, um modelo de fator único costuma ser identificado. Resumindo: identificação não garante estimabilidade prática, e estimabilidade não garante bom ajuste.</p>

<h3>Avaliando o ajuste</h3>
<table>
<tr><th>Índice</th><th>O que mede</th><th>Referência usual (heurística)</th></tr>
<tr><td>\( \chi^2 \) (e valor-p)</td><td>discrepância entre \( \mathbf S \) e \( \hat{\boldsymbol\Sigma} \)</td><td>valor-p alto; mas sensível a \( n \) grande</td></tr>
<tr><td>RMSEA</td><td>erro de aproximação por grau de liberdade</td><td>\( \le0{,}06 \) bom; \( \ge0{,}10 \) ruim</td></tr>
<tr><td>CFI e TLI</td><td>melhora em relação a um modelo sem correlações</td><td>\( \ge0{,}95 \) bom</td></tr>
<tr><td>SRMR</td><td>resíduo médio padronizado</td><td>\( \le0{,}08 \) bom</td></tr>
</table>
<div class="formula">\[ \mathrm{RMSEA}=\sqrt{\frac{\max(\chi^2-\nu,\,0)}{\nu\,(n-1)}} \]</div>
<p>Esses cortes (de Hu e Bentler, 1999, entre outros) são regras de bolso, não leis. Além dos índices: inspecione sinais e tamanhos de cada parâmetro, procure resíduos grandes ou com padrão, confira se todas as variâncias estimadas são positivas (Heywood!) e se a solução não depende do ponto inicial da iteração.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":["sqrt(max(x-df,0)/(df*(n-1)))","0.06","0.1"],"params":{"df":[1,60,1,24],"n":[50,2000,10,301]},"x":[0,300],"y":[0,0.25],"rotulos":["RMSEA","limite 0,06 (bom)","limite 0,10 (ruim)"],"xl":"χ² observado","yl":"RMSEA","titulo":"RMSEA em função do χ² (mexa em gl e n)","info":"Com gl = 24 e n = 301, χ² = 85,3 dá RMSEA ≈ 0,092. Quanto maiores gl e n, menor o RMSEA para o mesmo χ²."}'></div>

<div class="exemplo"><h4>Holzinger e Swineford: o modelo da seção anterior</h4>
<p>\( p=9 \) variáveis dão 45 variâncias e covariâncias; o modelo tem \( t=21 \) parâmetros livres, logo \( \nu=24 \). Resultado: \( \chi^2=85{,}3 \) (24 gl, valor-p \( \lt 0{,}001 \)), CFI 0,931, TLI 0,896, RMSEA 0,092, SRMR 0,065. O ajuste é <b>mediano a fraco</b> (só o SRMR passa do corte). Há resíduos correlacionais da ordem de 0,15 a 0,19 (por exemplo, x7 com x2), que sugerem associações que o modelo não captou.</p>
<p>Um detalhe revelador: como \( \mathrm{visual} \) e \( \mathrm{textual} \) já eram livremente correlacionadas e a parte estrutural só as reorganiza em regressões (sem restringir nada), o modelo tem exatamente o mesmo \( \chi^2 \) e os mesmos 24 gl da CFA de três fatores correlacionados. O ajuste avalia a <i>medida</i>; para testar uma afirmação estrutural, compare modelos aninhados.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> não "ajuste até passar". Usar índices de modificação para soltar parâmetros até o modelo ajustar transforma um teste confirmatório em exploração, e os erros-padrão e valores-p deixam de valer no sentido formal. Se modificar, declare e valide em outra amostra.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
H &lt;- HolzingerSwineford1939
medida &lt;- '
  visual  =~ x1 + x2 + x3
  textual =~ x4 + x5 + x6
  veloc   =~ x7 + x8 + x9
'
fit  &lt;- sem(paste(medida, "veloc ~ visual + textual"), data = H)   # com os dois caminhos
fit2 &lt;- sem(paste(medida, "veloc ~ visual"), data = H)             # sem textual -&gt; veloc

round(fitMeasures(fit, c("npar", "chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr")), 3)
round(resid(fit, type = "cor")$cov, 2)     # resíduos correlacionais
anova(fit2, fit)                           # teste de diferença de qui-quadrado</pre>
<p>Confira: <code>npar</code> = 21 e <code>df</code> = 24, como na conta à mão. Na matriz residual, o maior valor absoluto é 0,19 (x7 × x2). No teste aninhado, retirar o caminho textual → veloc aumenta o \( \chi^2 \) em apenas cerca de 1,0 (1 gl, p ≈ 0,32): sem perda de ajuste relevante, em linha com o valor \( z\approx1 \) da seção anterior.</p>

<div class="quiz" data-correta="1">
  <p>Um modelo de equações estruturais tem \( \nu=0 \) graus de liberdade (saturado). O que isso implica?</p>
  <ol><li>Ele se ajusta perfeitamente por construção, então o \( \chi^2 \) não o testa</li><li>Ele é o melhor modelo possível</li><li>Ele não é identificado</li></ol>
  <div class="explica">Com tantas equações quanto incógnitas, \( \hat{\boldsymbol\Sigma} \) reproduz \( \mathbf S \) exatamente (\( \chi^2=0 \)). Não é "bom", é apenas não testável.</div>
</div>

<div class="sintese"><ul>
<li>Estimar = achar \( \hat{\boldsymbol\theta} \) tal que \( \boldsymbol\Sigma(\hat{\boldsymbol\theta}) \) se aproxime de \( \mathbf S \); \( \nu=p(p+1)/2-t \).</li>
<li>Identificação: \( t\le p(p+1)/2 \) é necessária, não suficiente; fixe a escala de cada latente.</li>
<li>Avalie com \( \chi^2 \), RMSEA, CFI/TLI, SRMR, resíduos e sensatez dos parâmetros. Cortes são heurísticas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-13',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; depois os de R. Tente antes de abrir a solução.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Duas variáveis padronizadas dependem de um único fator, com cargas \( \ell_1=0{,}7 \) e \( \ell_2=0{,}4 \). Calcule as comunalidades, as variâncias específicas e a correlação implícita entre elas.</p>
  <details><summary>Dica</summary><p>\( h_i^2=\ell_i^2 \), \( \psi_i=1-h_i^2 \), \( \rho_{12}=\ell_1\ell_2 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( h_1^2=0{,}49 \), \( h_2^2=0{,}16 \). \( \psi_1=0{,}51 \), \( \psi_2=0{,}84 \). \( \rho_{12}=0{,}7\times0{,}4=0{,}28 \).</p><p><b>Resposta:</b> comunalidades 0,49 e 0,16; variâncias específicas 0,51 e 0,84; correlação 0,28. A variável 2 é quase só ruído específico.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Com \( p=8 \) variáveis, calcule os graus de liberdade do modelo fatorial para \( m=1,2,3,4,5 \). Qual o maior \( m \) com algo a testar?</p>
  <details><summary>Dica</summary><p>\( \nu=\tfrac12[(p-m)^2-p-m] \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( m=1 \): \( (49-9)/2=20 \). \( m=2 \): \( (36-10)/2=13 \). \( m=3 \): \( (25-11)/2=7 \). \( m=4 \): \( (16-12)/2=2 \). \( m=5 \): \( (9-13)/2=-2 \).</p><p><b>Resposta:</b> 20, 13, 7, 2 e −2. O maior \( m \) testável é 4 (\( \nu=2 \)); com 5 fatores há mais incógnitas que equações.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Três variáveis padronizadas têm \( \rho_{12}=0{,}8 \), \( \rho_{13}=0{,}7 \), \( \rho_{23}=0{,}4 \). Ajuste o modelo de um fator (solução exata). Há caso de Heywood?</p>
  <details><summary>Dica</summary><p>Use \( \ell_1^2=\rho_{12}\rho_{13}/\rho_{23} \) e análogas.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \ell_1^2=0{,}8\cdot0{,}7/0{,}4=1{,}40 \); \( \ell_2^2=0{,}8\cdot0{,}4/0{,}7\approx0{,}457 \); \( \ell_3^2=0{,}7\cdot0{,}4/0{,}8=0{,}35 \). Então \( \psi_1=1-1{,}40=-0{,}40 \), \( \psi_2\approx0{,}543 \), \( \psi_3=0{,}65 \).</p><p><b>Resposta:</b> sim. \( \psi_1=-0{,}40 \) é negativa (carga de X₁ maior que 1): caso de Heywood. X₁ correlaciona forte com X₂ e X₃, mas essas duas pouco entre si.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Uma variável tem cargas \( (0{,}6;\ 0{,}5) \) em dois fatores. Gire os eixos em 45°, com \( \mathbf T=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix} \), e mostre que a comunalidade não muda.</p>
  <details><summary>Dica</summary><p>A linha rotacionada é \( (0{,}6;\ 0{,}5)\,\mathbf T \), com \( \cos45^\circ=\sin45^\circ\approx0{,}7071 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Nova carga 1: \( 0{,}6\cdot0{,}7071+0{,}5\cdot0{,}7071=0{,}778 \). Nova carga 2: \( -0{,}6\cdot0{,}7071+0{,}5\cdot0{,}7071=-0{,}071 \). Comunalidade antes: \( 0{,}36+0{,}25=0{,}61 \). Depois: \( 0{,}778^2+0{,}071^2=0{,}605+0{,}005=0{,}61 \).</p><p><b>Resposta:</b> \( h^2=0{,}61 \) nos dois casos: a rotação preserva o comprimento do vetor de cargas (e, com ele, a comunalidade). Note como a variável passou a pesar quase só no primeiro fator.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Em uma análise por componentes principais da matriz de correlação de 5 variáveis, os autovalores são 2,6; 1,2; 0,6; 0,4; 0,2. Com \( m=2 \): (a) qual a proporção da variância explicada? (b) Qual o limite superior da soma dos quadrados dos resíduos? (c) Uma variável com cargas \( (0{,}8;\ 0{,}3) \) tem qual \( \hat\psi \)?</p>
  <details><summary>Dica</summary><p>Para \( \mathbf R \), a proporção é \( (\lambda_1+\lambda_2)/p \). O limite é \( \lambda_3^2+\lambda_4^2+\lambda_5^2 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( (2{,}6+1{,}2)/5=0{,}76 \). (b) \( 0{,}36+0{,}16+0{,}04=0{,}56 \). (c) \( \hat h^2=0{,}64+0{,}09=0{,}73 \), \( \hat\psi=0{,}27 \).</p><p><b>Resposta:</b> 76%; no máximo 0,56; \( \hat\psi=0{,}27 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Com \( p=6 \) variáveis, um teste de máxima verossimilhança deu \( \chi^2=40 \) para \( m=1 \) e \( \chi^2=6 \) para \( m=2 \). Os valores críticos a 5% são 16,92 (9 gl) e 9,49 (4 gl). Quantos fatores você reteria? Que cuidado tomar?</p>
  <details><summary>Dica</summary><p>Os graus de liberdade são os da seção 10-3: 9 e 4.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( m=1 \): \( 40>16{,}92 \), rejeita. \( m=2 \): \( 6\lt9{,}49 \), não rejeita.</p><p><b>Resposta:</b> \( m=2 \). Cuidado: o teste supõe normalidade e é sensível ao tamanho da amostra; confirme com análise paralela, resíduos e interpretabilidade.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Em uma solução oblíqua, uma variável tem cargas de padrão \( (0{,}7;\ 0{,}1) \) e os fatores têm correlação 0,5. Calcule as cargas de estrutura e a comunalidade.</p>
  <details><summary>Dica</summary><p>Estrutura = linha de \( \mathbf L \) vezes \( \boldsymbol\Phi \); comunalidade = \( \boldsymbol\ell\,\boldsymbol\Phi\,\boldsymbol\ell' \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Estrutura: \( (0{,}7+0{,}1\cdot0{,}5;\ 0{,}7\cdot0{,}5+0{,}1)=(0{,}75;\ 0{,}45) \). Comunalidade: \( 0{,}75\cdot0{,}7+0{,}45\cdot0{,}1=0{,}525+0{,}045=0{,}57 \).</p><p><b>Resposta:</b> estrutura (0,75; 0,45) e \( h^2=0{,}57 \). Note que \( 0{,}7^2+0{,}1^2=0{,}50 \) (a soma dos quadrados do padrão) subestimaria a comunalidade.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Um modelo de medida tem 2 fatores correlacionados, 3 indicadores cada (6 variáveis). Em cada fator, a primeira carga é fixada em 1. Conte os parâmetros livres e os graus de liberdade. O modelo é identificado?</p>
  <details><summary>Dica</summary><p>Livres: cargas não fixadas, variâncias dos erros, variâncias dos fatores e a covariância entre fatores.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Cargas livres: 2 por fator, total 4. Variâncias dos erros: 6. Variâncias dos fatores: 2. Covariância entre fatores: 1. Total \( t=13 \). Momentos: \( 6\cdot7/2=21 \). \( \nu=21-13=8 \).</p><p><b>Resposta:</b> \( t=13 \), \( \nu=8>0 \). Com três indicadores por fator e as escalas fixadas, o modelo é identificado e testável.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Ajuste 2 fatores por ML aos testes cognitivos (<code>ability.cov</code>), reconstrua \( \hat{\boldsymbol\Sigma}=\hat{\mathbf L}\hat{\mathbf L}'+\hat{\boldsymbol\Psi} \) e calcule a matriz de resíduos. Qual o maior resíduo fora da diagonal?</p>
  <details><summary>Dica</summary><p>Use <code>loadings()</code> e <code>uniquenesses</code> do objeto de <code>factanal</code>, e compare com <code>cov2cor(ability.cov$cov)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>O <code>factanal</code> trabalha com a matriz de correlação; reconstruímos \( \hat{\boldsymbol\Sigma} \) com as cargas e as variâncias específicas e subtraímos de \( \mathbf R \).</p>
<pre class="r">f &lt;- factanal(covmat = ability.cov, factors = 2)
R &lt;- cov2cor(ability.cov$cov)
Lh &lt;- unclass(loadings(f))
Sh &lt;- Lh %*% t(Lh) + diag(f$uniquenesses)    # covariância reproduzida
res &lt;- R - Sh
round(res, 3)
round(max(abs(res[lower.tri(res)])), 3)</pre>
  <p><b>Resposta:</b> a diagonal é zero e o maior resíduo fora dela é cerca de 0,115, bem menor que o resíduo máximo de 0,31 da solução por componentes principais (seção 10-7). Isso ilustra por que ML ajusta melhor as covariâncias.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Estabilidade: ajuste 3 fatores separadamente nos alunos da escola "Pasteur" e da "Grant-White" (<code>HolzingerSwineford1939</code>) e compare as soluções com o coeficiente de congruência de Tucker (<code>psych::factor.congruence</code>).</p>
  <details><summary>Dica</summary><p>Os fatores podem sair em ordem diferente nos dois grupos. Procure o maior valor de cada linha da matriz de congruência.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Ajustamos o mesmo modelo em cada subamostra e comparamos as colunas de cargas duas a duas: valores acima de 0,90 indicam fatores praticamente iguais (a ordem pode trocar).</p>
<pre class="r" data-pacotes="psych,GPArotation,lavaan">library(psych)
H &lt;- lavaan::HolzingerSwineford1939
v &lt;- paste0("x", 1:9)
g1 &lt;- factanal(H[H$school == "Pasteur", v], factors = 3)
g2 &lt;- factanal(H[H$school == "Grant-White", v], factors = 3)
round(factor.congruence(unclass(g1$loadings), unclass(g2$loadings)), 2)</pre>
  <p><b>Resposta:</b> cada fator de Pasteur tem um par em Grant-White com congruência de 0,95 a 0,98 (o fator 2 de uma escola corresponde ao 3 da outra). A estrutura de três fatores é estável entre as escolas.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R)</b> Com <code>lavaan</code>, compare um modelo de fator único (x1 a x9) com o de três fatores correlacionados. Qual ajusta melhor? Use o teste de diferença de qui-quadrado.</p>
  <details><summary>Dica</summary><p>Os dois são aninhados: o fator único é o caso em que os três fatores são idênticos. Use <code>cfa()</code> e <code>anova()</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Ajustamos os dois modelos e comparamos \( \chi^2 \) e graus de liberdade.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
H &lt;- HolzingerSwineford1939
m1 &lt;- 'g =~ x1 + x2 + x3 + x4 + x5 + x6 + x7 + x8 + x9'
m3 &lt;- '
  visual  =~ x1 + x2 + x3
  textual =~ x4 + x5 + x6
  veloc   =~ x7 + x8 + x9
'
f1 &lt;- cfa(m1, data = H)
f3 &lt;- cfa(m3, data = H)
round(fitMeasures(f1, c("chisq", "df", "cfi", "rmsea")), 3)
round(fitMeasures(f3, c("chisq", "df", "cfi", "rmsea")), 3)
anova(f1, f3)</pre>
  <p><b>Resposta:</b> o fator único tem \( \chi^2\approx312{,}3 \) (27 gl), CFI 0,68 e RMSEA 0,19; o de três fatores, \( \chi^2\approx85{,}3 \) (24 gl), CFI 0,93 e RMSEA 0,09. A diferença (\( \approx227 \) com 3 gl, p praticamente zero) favorece os três fatores, ainda que o ajuste deste último não seja excelente.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-14',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1367637',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia ou fórmula</th><th>Em R</th></tr>
<tr><td>Modelo fatorial ortogonal</td><td>\( \mathbf X-\boldsymbol\mu=\mathbf{LF}+\boldsymbol\varepsilon \); \( \mathrm{Cov}(\mathbf F)=\mathbf I \); \( \boldsymbol\Psi \) diagonal</td><td>—</td></tr>
<tr><td>Estrutura de covariância</td><td>\( \boldsymbol\Sigma=\mathbf{LL}'+\boldsymbol\Psi \); \( \sigma_{ii}=h_i^2+\psi_i \)</td><td><code>L %*% t(L) + diag(psi)</code></td></tr>
<tr><td>Graus de liberdade</td><td>\( \nu=\tfrac12[(p-m)^2-p-m] \)</td><td>—</td></tr>
<tr><td>Heywood</td><td>\( \hat\psi_i\le0 \): modelo inadequado, poucos dados ou variáveis redundantes</td><td><code>factanal(...)$uniquenesses</code></td></tr>
<tr><td>Ambiguidade e rotação</td><td>\( \mathbf L^*=\mathbf{LT} \) preserva \( \boldsymbol\Sigma \) e \( h^2 \); varimax maximiza a variância dos quadrados das cargas</td><td><code>varimax()</code>, <code>factanal(rotation=)</code></td></tr>
<tr><td>Oblíquas</td><td>\( \boldsymbol\Sigma=\mathbf L\boldsymbol\Phi\mathbf L'+\boldsymbol\Psi \); estrutura \( =\mathbf L\boldsymbol\Phi \)</td><td><code>psych::fa(rotate="oblimin")</code>, <code>"promax"</code></td></tr>
<tr><td>Componentes principais</td><td>\( \hat{\mathbf L}=[\sqrt{\lambda_j}\mathbf e_j] \); \( \hat\psi_i=s_{ii}-\hat h_i^2 \)</td><td><code>eigen()</code></td></tr>
<tr><td>Máxima verossimilhança</td><td>maximiza a verossimilhança normal; \( \mathbf L'\boldsymbol\Psi^{-1}\mathbf L \) diagonal</td><td><code>factanal()</code>, <code>fa(fm="ml")</code></td></tr>
<tr><td>Número de fatores</td><td>variância explicada, Kaiser, cotovelo, análise paralela, teste de ML, interpretação</td><td><code>eigen()</code>, <code>factanal()$PVAL</code></td></tr>
<tr><td>Escores</td><td>Bartlett \( (\mathbf L'\boldsymbol\Psi^{-1}\mathbf L)^{-1}\mathbf L'\boldsymbol\Psi^{-1}\mathbf z \); regressão \( \mathbf L'\boldsymbol\Sigma^{-1}\mathbf z \)</td><td><code>factanal(scores=)</code></td></tr>
<tr><td>Adequação</td><td>KMO e esfericidade de Bartlett</td><td><code>psych::KMO</code>, <code>cortest.bartlett</code></td></tr>
<tr><td>SEM (LISREL)</td><td>\( \boldsymbol\eta=\mathbf B\boldsymbol\eta+\boldsymbol\Gamma\boldsymbol\xi+\boldsymbol\zeta \); \( \mathbf Y=\boldsymbol\Lambda_y\boldsymbol\eta+\boldsymbol\varepsilon \); \( \mathbf X=\boldsymbol\Lambda_x\boldsymbol\xi+\boldsymbol\delta \)</td><td><code>lavaan::sem()</code>, <code>=~</code> e <code>~</code></td></tr>
<tr><td>Identificação e ajuste</td><td>\( t\le p(p+1)/2 \); \( \nu=p(p+1)/2-t \); \( \chi^2 \), RMSEA, CFI/TLI, SRMR, resíduos</td><td><code>fitMeasures()</code>, <code>resid()</code>, <code>anova()</code></td></tr>
</table>

<div class="ideia"><p><b>Para levar:</b> a análise fatorial modela covariâncias com poucos fatores latentes mais ruído específico; as cargas são ambíguas até escolhermos uma rotação; o número de fatores é decisão de julgamento apoiada em vários critérios; e SEM acrescenta a esse modelo de medida regressões entre latentes, avaliadas por índices de ajuste que são heurísticas, não sentenças.</p></div>
<p>Referências: Johnson e Wichern (2007), <i>Applied Multivariate Statistical Analysis</i>, cap. 9; Gerbing e Hamilton (1996); Hu e Bentler (1999). O curso de Psicometria aprofunda EFA, CFA e SEM.</p>
`,
    },
  ],
});
