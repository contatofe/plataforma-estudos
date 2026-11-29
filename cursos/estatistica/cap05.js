registrarCapitulo('estatistica', {
  n: 5,
  titulo: 'Fundamentos da análise multivariada',
  objetivos: [
    'Dizer para que serve a análise multivariada e por que olhar várias variáveis juntas muda as conclusões',
    'Organizar dados na matriz n×p e resumi-los com vetor de médias, matriz de covariância e matriz de correlação',
    'Ler gráficos multivariados (matriz de dispersão, perfis, estrelas) e distinguir distância euclidiana de distância estatística',
    'Usar a álgebra matricial essencial: vetores, ângulo, matrizes positivas definidas, autovalores, decomposição espectral e raiz quadrada de matriz',
    'Calcular esperança e covariância de combinações lineares, interpretar a geometria amostral e medir a dispersão total (variância generalizada e variância total)',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '5-1',
      titulo: 'Para que serve a análise multivariada',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Você mede em cada pessoa a pressão sistólica e a diastólica. Uma pessoa tem valores comuns na sistólica e comuns na diastólica, mas a <i>combinação</i> dela é rara: a sistólica está alta e a diastólica baixa. Olhando uma variável de cada vez, ninguém acharia nada de estranho. Olhando as duas juntas, a pessoa se destaca.</p>
<p>Esse é o ponto de partida do capítulo: <b>variáveis medidas nos mesmos indivíduos quase nunca são independentes</b>, e a informação importante mora na relação entre elas.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>análise multivariada</b> (<i>multivariate analysis</i>) é o conjunto de métodos para analisar, ao mesmo tempo, \( p\ge 2 \) variáveis medidas em cada unidade amostral, levando em conta como elas variam juntas.</p></div>

<h3>Por que não repetir testes univariados?</h3>
<ul>
<li><b>Erro tipo I inflado:</b> fazer \( p \) testes com \( \alpha=0{,}05 \) cada um faz a chance de algum falso positivo passar de 5% (com 10 testes independentes, \( 1-0{,}95^{10}\approx 40\% \)).</li>
<li><b>Ignora a correlação:</b> dois testes sobre variáveis correlacionadas contam a mesma informação duas vezes.</li>
<li><b>Perde padrões conjuntos:</b> diferenças que só aparecem na combinação das variáveis (como no exemplo da pressão) ficam invisíveis.</li>
</ul>

<figure class="diagrama">
<svg viewBox="0 0 360 230" width="360">
  <line x1="40" y1="200" x2="340" y2="200" style="stroke:currentColor"/><line x1="40" y1="200" x2="40" y2="15" style="stroke:currentColor"/>
  <ellipse cx="190" cy="110" rx="118" ry="30" transform="rotate(-38 190 110)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <circle cx="125" cy="150" r="5" style="fill:var(--c2)"/>
  <circle cx="250" cy="68" r="3" style="fill:var(--c1)"/><circle cx="200" cy="105" r="3" style="fill:var(--c1)"/><circle cx="160" cy="130" r="3" style="fill:var(--c1)"/><circle cx="225" cy="95" r="3" style="fill:var(--c1)"/><circle cx="270" cy="55" r="3" style="fill:var(--c1)"/><circle cx="145" cy="140" r="3" style="fill:var(--c1)"/><circle cx="185" cy="118" r="3" style="fill:var(--c1)"/><circle cx="240" cy="88" r="3" style="fill:var(--c1)"/>
  <circle cx="125" cy="62" r="5" style="fill:var(--c3)"/>
  <text x="132" y="58" style="fill:var(--c3);font-size:12px">anômalo só no conjunto</text>
  <text x="130" y="168" style="fill:var(--c2);font-size:12px">comum em cada eixo</text>
  <text x="300" y="216" style="fill:currentColor;font-size:12px">X₁</text><text x="18" y="22" style="fill:currentColor;font-size:12px">X₂</text>
</svg>
<figcaption>O ponto em X₁≈125, X₂≈62 está dentro da faixa de valores de X₁ e da faixa de X₂, mas longe da nuvem elíptica. Só a visão conjunta o denuncia.</figcaption>
</figure>

<h3>Objetivos típicos (e onde aparecem neste curso)</h3>
<table>
<tr><th>Objetivo</th><th>Pergunta</th><th>Técnicas</th></tr>
<tr><td>Descrever e resumir</td><td>Como os dados se organizam?</td><td>Matriz de covariância, gráficos (este capítulo)</td></tr>
<tr><td>Reduzir a dimensão</td><td>Dá para trocar 20 variáveis por 2 ou 3 sem perder muito?</td><td>Componentes principais, análise fatorial</td></tr>
<tr><td>Agrupar e classificar</td><td>Existem grupos? A qual grupo pertence este caso novo?</td><td>Análise de agrupamentos, análise discriminante</td></tr>
<tr><td>Investigar dependência</td><td>Como um bloco de variáveis se relaciona com outro?</td><td>Regressão multivariada, correlação canônica</td></tr>
<tr><td>Testar hipóteses</td><td>O vetor de médias de dois grupos difere?</td><td>\( T^2 \) de Hotelling (cap. 7), MANOVA (cap. 8)</td></tr>
</table>

<p>Neste capítulo a referência é Johnson &amp; Wichern (2007), caps. 1 a 3: organizar os dados, resumi-los, enxergá-los e ter a linguagem matemática (matrizes) para tudo o que vem depois.</p>

<div class="quiz" data-correta="3">
  <p>Um pesquisador mede 10 variáveis em dois grupos e faz 10 testes t separados, cada um com α = 0,05. Qual é o principal problema?</p>
  <ol><li>Testes t não se aplicam a dois grupos</li><li>Não se pode medir 10 variáveis no mesmo indivíduo</li><li>A chance de pelo menos um falso positivo fica muito maior que 5%, e a correlação entre as variáveis é ignorada</li></ol>
  <div class="explica">Com 10 testes, mesmo que todas as hipóteses nulas sejam verdadeiras, a probabilidade de rejeitar alguma passa de 40% (se forem independentes). Além disso, cada teste ignora o que as outras variáveis dizem.</div>
</div>

<div class="sintese"><ul>
<li>Multivariada = analisar várias variáveis dos mesmos indivíduos considerando suas relações.</li>
<li>Repetir testes univariados infla o erro tipo I e ignora a correlação.</li>
<li>Um caso pode ser normal em cada variável e raro no conjunto.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-2',
      titulo: 'Organização dos dados: a matriz n×p',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Uma planilha de pesquisa: cada linha é um paciente, cada coluna é uma medida. Para a análise multivariada, essa planilha <i>é</i> o objeto matemático básico.</p>

<div class="ideia"><p><b>Ideia central:</b> \( n \) unidades amostrais, cada uma com \( p \) variáveis, formam a <b>matriz de dados</b> \( \mathbf{X} \) de dimensão \( n\times p \). A linha \( j \) é a unidade \( j \); a coluna \( k \) é a variável \( k \).</p></div>

<div class="formula">\[ \mathbf{X}_{(n\times p)}=\begin{bmatrix} x_{11}&x_{12}&\cdots&x_{1p}\\ x_{21}&x_{22}&\cdots&x_{2p}\\ \vdots&\vdots&\ddots&\vdots\\ x_{n1}&x_{n2}&\cdots&x_{np}\end{bmatrix} \]</div>

<p>O elemento \( x_{jk} \) é o valor da variável \( k \) na unidade \( j \). Duas leituras da mesma matriz:</p>
<ul>
<li><b>Por linhas:</b> cada unidade é um <b>vetor</b> \( \mathbf{x}_j'=(x_{j1},\dots,x_{jp}) \), um ponto num espaço de \( p \) dimensões.</li>
<li><b>Por colunas:</b> cada variável é um vetor \( \mathbf{y}_k=(x_{1k},\dots,x_{nk})' \) com \( n \) entradas, um ponto num espaço de \( n \) dimensões (útil na seção 5-11).</li>
</ul>

<div class="exemplo"><h4>Quatro pacientes, duas variáveis</h4>
<p>Vamos usar um exemplo minúsculo ao longo do capítulo. Medimos \( X_1 \) = horas de sono e \( X_2 \) = pontuação num teste de atenção em \( n=4 \) pessoas:</p>
<div class="formula">\[ \mathbf{X}=\begin{bmatrix}2&3\\4&7\\6&4\\8&10\end{bmatrix} \]</div>
<p>Aqui \( n=4 \), \( p=2 \), \( x_{32}=4 \) (terceira pessoa, atenção = 4). A segunda unidade é o vetor \( \mathbf{x}_2'=(4,7) \). A primeira variável é o vetor \( \mathbf{y}_1=(2,4,6,8)' \).</p></div>

<div class="atencao"><p><b>Pegadinha:</b> o livro-texto e o R <i>não</i> usam a mesma convenção para tudo. Em Johnson &amp; Wichern, os vetores são colunas e escrevemos \( \mathbf{x}_j' \) para a linha \( j \). No R, <code>X[j, ]</code> devolve a linha como um vetor simples. Sempre confira a dimensão com <code>dim(X)</code> antes de multiplicar matrizes.</p></div>

<h3>Agora em R</h3>
<pre class="r"># a matriz de dados: 150 flores (n) e 4 medidas (p)
X &lt;- as.matrix(iris[, 1:4])
dim(X)                 # n e p
head(X, 3)             # as 3 primeiras unidades amostrais (linhas)
X[2, ]                 # a unidade 2 como vetor com p medidas
X[1:5, "Petal.Width"]  # a variável Petal.Width nas 5 primeiras unidades

# o exemplo de 4 pacientes
Xp &lt;- cbind(sono = c(2, 4, 6, 8), atencao = c(3, 7, 4, 10))
Xp
dim(Xp)</pre>
<p>Observe que <code>dim(X)</code> dá <code>150 4</code>: <i>n</i> primeiro, <i>p</i> depois. Esse é o formato esperado por quase todas as funções multivariadas do R (<code>cov</code>, <code>cor</code>, <code>mahalanobis</code>, <code>prcomp</code>...).</p>

<div class="quiz" data-correta="2">
  <p>Uma pesquisa mede 6 variáveis em 120 voluntários. Qual a dimensão da matriz de dados X?</p>
  <ol><li>6 × 120</li><li>120 × 6</li><li>6 × 6</li></ol>
  <div class="explica">Convenção: linhas são unidades amostrais (n = 120) e colunas são variáveis (p = 6). Logo, 120 × 6.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{X} \) tem dimensão \( n\times p \): linhas = unidades, colunas = variáveis.</li>
<li>Cada linha é um ponto em \( \mathbb{R}^p \); cada coluna é um vetor em \( \mathbb{R}^n \).</li>
<li>No R, <code>as.matrix(dados)</code> e <code>dim()</code> são o primeiro passo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-3',
      titulo: 'Estatísticas descritivas: média, covariância e correlação',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Com uma variável, resumimos os dados com média e variância. Com \( p \) variáveis precisamos de <b>três ingredientes</b>: onde está o centro, quanto cada variável varia e <b>como as variáveis variam juntas</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o resumo multivariado é o trio: <b>vetor de médias</b> \( \bar{\mathbf{x}} \) (o centro), <b>matriz de covariância</b> \( \mathbf{S} \) (variâncias na diagonal e covariâncias fora dela) e <b>matriz de correlação</b> \( \mathbf{R} \) (covariâncias sem unidade).</p></div>

<h3>As três definições</h3>
<div class="formula">\[ \bar{\mathbf{x}}=\begin{bmatrix}\bar x_1\\ \vdots\\ \bar x_p\end{bmatrix},\quad \bar x_k=\frac1n\sum_{j=1}^n x_{jk} \]</div>
<div class="formula">\[ s_{ik}=\frac{1}{n-1}\sum_{j=1}^n (x_{ji}-\bar x_i)(x_{jk}-\bar x_k),\qquad \mathbf{S}=[s_{ik}],\qquad r_{ik}=\frac{s_{ik}}{\sqrt{s_{ii}}\sqrt{s_{kk}}} \]</div>
<ul>
<li>\( s_{ii} \) é a variância da variável \( i \). \( s_{ik} \) (com \( i\ne k \)) é a covariância: positiva se as variáveis tendem a subir juntas, negativa se uma sobe quando a outra desce.</li>
<li>\( r_{ik}\in[-1,1] \) é a covariância dividida pelos desvios-padrão: remove a unidade de medida.</li>
<li>\( \mathbf{S} \) e \( \mathbf{R} \) são <b>simétricas</b> (\( s_{ik}=s_{ki} \)). Na diagonal de \( \mathbf{R} \) só há 1.</li>
</ul>
<p>Em Johnson &amp; Wichern aparece também \( \mathbf{S}_n \), que divide por \( n \) em vez de \( n-1 \) (é o estimador de máxima verossimilhança; veja o cap. 6). O R usa \( n-1 \) em <code>cov()</code>. Com \( n \) grande a diferença some.</p>

<div class="exemplo"><h4>Os 4 pacientes, na mão</h4>
<p>\( \bar x_1=(2+4+6+8)/4=5 \) e \( \bar x_2=(3+7+4+10)/4=6 \). Desvios: \( \mathbf{d}_1=(-3,-1,1,3) \) e \( \mathbf{d}_2=(-3,1,-2,4) \).</p>
<p>\( s_{11}=(9+1+1+9)/3=20/3\approx6{,}67 \); \( s_{22}=(9+1+4+16)/3=10 \); \( s_{12}=(9-1-2+12)/3=6 \).</p>
<p>\( r_{12}=6/\sqrt{6{,}67\cdot10}\approx 0{,}735 \): sono e atenção sobem juntos.</p>
<div class="formula">\[ \mathbf{S}=\begin{bmatrix}6{,}67&6\\6&10\end{bmatrix},\qquad \mathbf{R}=\begin{bmatrix}1&0{,}735\\0{,}735&1\end{bmatrix} \]</div></div>

<h3>A ponte entre S e R</h3>
<p>Seja \( \mathbf{D}^{1/2}=\mathrm{diag}(\sqrt{s_{11}},\dots,\sqrt{s_{pp}}) \) a matriz dos desvios-padrão. Então
\( \mathbf{R}=\mathbf{D}^{-1/2}\mathbf{S}\mathbf{D}^{-1/2} \) e \( \mathbf{S}=\mathbf{D}^{1/2}\mathbf{R}\mathbf{D}^{1/2} \). A correlação é a covariância das variáveis <i>padronizadas</i>.</p>

<p>Veja como a correlação molda a nuvem de pontos. Arraste \( \rho \) e note que as variâncias não mudam, só a inclinação e o achatamento da nuvem:</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.7}'></div>

<div class="atencao"><p><b>Pegadinha:</b> correlação zero não significa independência (só mede relação <i>linear</i>), e correlação alta não significa causa. A exceção é a normal multivariada, em que covariância zero <i>implica</i> independência (cap. 6).</p></div>

<h3>Agora em R</h3>
<pre class="r"># os 4 pacientes
X &lt;- cbind(sono = c(2, 4, 6, 8), atencao = c(3, 7, 4, 10))
n &lt;- nrow(X)
xbar &lt;- colMeans(X)            # vetor de médias
D &lt;- sweep(X, 2, xbar)         # desvios em relação à média (matriz n x p)
S  &lt;- crossprod(D) / (n - 1)   # S = D'D/(n-1), crossprod(D) = t(D) %*% D
Sn &lt;- crossprod(D) / n         # versão com divisor n
xbar; S; Sn
cov(X)                         # a função pronta dá o mesmo que S

# S e R se convertem uma na outra
R &lt;- cor(X)
dp &lt;- diag(sqrt(diag(S)))      # matriz diagonal dos desvios-padrão
round(dp %*% R %*% dp - S, 10) # deve ser tudo zero

# um exemplo real: as 4 medidas de iris
round(cov(iris[, 1:4]), 2)
round(cor(iris[, 1:4]), 2)</pre>
<p>Compare <code>S</code> com <code>Sn</code>: todos os elementos de <code>Sn</code> valem 3/4 dos de <code>S</code>. Em <code>iris</code>, repare que <code>Petal.Length</code> e <code>Petal.Width</code> têm correlação 0,96: medem quase a mesma coisa.</p>

<div class="quiz" data-correta="1">
  <p>Se \( s_{11}=4 \), \( s_{22}=9 \) e \( s_{12}=3 \), qual é \( r_{12} \)?</p>
  <ol><li>3/(2·3) = 0,5</li><li>3/(4·9) ≈ 0,08</li><li>3/√13 ≈ 0,83</li></ol>
  <div class="explica">\( r_{12}=s_{12}/(\sqrt{s_{11}}\sqrt{s_{22}})=3/(2\cdot3)=0{,}5 \). Cuidado: o denominador usa os <i>desvios-padrão</i> (raízes das variâncias), não as variâncias.</div>
</div>

<div class="sintese"><ul>
<li>\( \bar{\mathbf{x}} \): centro; \( \mathbf{S} \): variâncias e covariâncias; \( \mathbf{R} \): correlações.</li>
<li>\( \mathbf{S}=\mathbf{D}^{1/2}\mathbf{R}\mathbf{D}^{1/2} \).</li>
<li>No R: <code>colMeans</code>, <code>cov</code>, <code>cor</code> (divisor \( n-1 \)).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-4',
      titulo: 'Representações gráficas de dados multivariados',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Não dá para desenhar 4 dimensões. Então desenhamos <b>muitas fatias de 2 dimensões</b> ou transformamos cada unidade num pequeno desenho. Cada técnica abaixo troca um tipo de informação por outro.</p>

<div class="ideia"><p><b>Ideia central:</b> gráficos multivariados servem para <b>enxergar estrutura</b> (correlações, grupos, casos atípicos) <i>antes</i> de calcular qualquer coisa. Eles não substituem a análise: orientam e checam.</p></div>

<table>
<tr><th>Gráfico</th><th>Como funciona</th><th>Bom para</th><th>Limite</th></tr>
<tr><td><b>Matriz de dispersão</b> (<i>scatterplot matrix</i>)</td><td>Todos os pares de variáveis, um gráfico de dispersão por par</td><td>Correlações, grupos, outliers em duas dimensões</td><td>Cresce com \( p(p-1)/2 \) painéis; só vê pares</td></tr>
<tr><td><b>Perfis</b> / coordenadas paralelas</td><td>Cada variável é um eixo vertical; cada unidade é uma linha que liga seus valores</td><td>Comparar padrões entre unidades ou grupos</td><td>Depende da ordem dos eixos; muitas linhas viram borrão</td></tr>
<tr><td><b>Estrelas</b> (<i>star plots</i>)</td><td>Cada variável é um raio; o comprimento é o valor; o polígono é a "assinatura" da unidade</td><td>Comparar poucas unidades de relance</td><td>Precisa padronizar escalas</td></tr>
<tr><td><b>Curvas de crescimento</b></td><td>Cada indivíduo medido ao longo do tempo: uma linha por indivíduo, com o tempo no eixo x</td><td>Trajetórias, diferenças entre indivíduos ou grupos</td><td>Exige as mesmas ocasiões de medida; cuidado com dependência entre medidas do mesmo indivíduo</td></tr>
<tr><td><b>Faces de Chernoff</b></td><td>Cada variável controla um traço da face (olhos, boca, nariz...)</td><td>Explorar similaridade de poucas unidades</td><td>Depende de qual variável vai em qual traço; subjetivo</td></tr>
</table>

<div class="exemplo"><h4>Lendo uma matriz de dispersão</h4>
<p>No painel de <code>Petal.Length</code> contra <code>Petal.Width</code> de <code>iris</code>, os pontos formam uma faixa estreita e crescente (\( r\approx0{,}96 \)). E há <b>três nuvens</b>: as espécies. Uma média geral esconderia isso: o resumo "centro e dispersão" de dados que são na verdade três grupos pode descrever um lugar onde não existe nenhuma flor.</p></div>

<p>As faces de Chernoff mapeiam variáveis em expressões faciais (Chernoff, 1973) porque somos muito bons em perceber diferenças em rostos. Existe implementação no pacote <code>aplpack</code> (função <code>faces</code>); aqui ficaremos com as três primeiras técnicas, que só precisam do R base.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">X &lt;- iris[, 1:4]
cores &lt;- c("tomato", "steelblue", "darkgreen")[iris$Species]

# 1) matriz de dispersão: todos os pares, pontos coloridos por espécie
pairs(X, col = cores, pch = 19, cex = 0.6)

# 2) perfis (coordenadas paralelas): uma linha por flor
MASS::parcoord(X, col = cores)

# 3) estrelas: cada carro é um polígono com 5 raios (escalas padronizadas)
stars(mtcars[1:12, c("mpg", "hp", "wt", "qsec", "disp")], scale = TRUE, key.loc = c(7, 1.5))

# 4) curvas de crescimento: circunferência de 5 laranjeiras medidas em 7 idades
with(Orange, interaction.plot(age, Tree, circumference, legend = FALSE))</pre>
<p>No primeiro gráfico, procure a faixa estreita entre as variáveis das pétalas e a separação de <i>setosa</i> (vermelho) das outras duas. No segundo, as linhas vermelhas ficam juntas e bem abaixo nos eixos de pétala. No terceiro, carros com polígonos parecidos são parecidos nas cinco variáveis (o <i>gráfico de radar</i> é a mesma ideia: eixos radiais ligados por um polígono). No quarto, cada linha é uma árvore: as trajetórias são todas crescentes, mas com ritmos diferentes.</p>

<div class="quiz" data-correta="2">
  <p>Com p = 8 variáveis, quantos painéis tem a matriz de dispersão (sem repetir pares)?</p>
  <ol><li>8</li><li>28</li><li>64</li></ol>
  <div class="explica">São \( \binom{8}{2}=8\cdot7/2=28 \) pares. Com mais variáveis, a matriz de dispersão rapidamente deixa de ser legível.</div>
</div>

<div class="sintese"><ul>
<li>Matriz de dispersão: pares de variáveis. Perfis e estrelas: assinatura de cada unidade. Faces: variáveis viram traços.</li>
<li>Gráficos revelam grupos e outliers que médias escondem.</li>
<li>Padronize as variáveis quando as escalas forem muito diferentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-5',
      titulo: 'Distância: euclidiana e estatística',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>A ambulância A fica a 10 km do hospital em linha reta, numa avenida livre. A ambulância B também, mas na linha de trás de um congestionamento. Para o paciente, as duas distâncias "iguais" valem coisas diferentes. Em estatística acontece o mesmo: um ponto a 3 cm da média pode ser comum numa direção e raríssimo noutra.</p>

<div class="ideia"><p><b>Ideia central:</b> a distância <b>euclidiana</b> ignora a variabilidade e a correlação dos dados. A distância <b>estatística</b> (ou de Mahalanobis) mede quantos "desvios-padrão multivariados" um ponto está do centro, usando \( \mathbf{S}^{-1} \).</p></div>

<h3>Do caso mais simples ao geral</h3>
<ol>
<li><b>Euclidiana:</b> \( d_E(\mathbf{x},\mathbf{y})=\sqrt{(x_1-y_1)^2+\cdots+(x_p-y_p)^2} \). Trata todas as direções por igual.</li>
<li><b>Estatística, variáveis não correlacionadas:</b> divida cada diferença pelo desvio-padrão, \( d^2=\sum_k (x_k-y_k)^2/s_{kk} \). Uma variável com muita variação conta menos por unidade.</li>
<li><b>Estatística, variáveis correlacionadas:</b> use a matriz de covariância inteira.</li>
</ol>
<div class="formula">\[ d^2(\mathbf{x},\mathbf{y})=(\mathbf{x}-\mathbf{y})'\,\mathbf{S}^{-1}\,(\mathbf{x}-\mathbf{y}) \]</div>
<p>Quando \( \mathbf{S}=\mathbf{I} \) (variâncias 1, correlação 0) recuperamos a euclidiana. Os pontos à mesma distância estatística de um centro formam uma <b>elipse</b> (em 3D, um elipsoide), inclinada na direção da correlação e esticada na direção de maior variação.</p>

<div class="exemplo"><h4>Mesma distância euclidiana, risco bem diferente</h4>
<p>Duas variáveis com média zero, variância 4 cada e correlação 0,8, então \( \mathbf{S}=\begin{bmatrix}4&3{,}2\\3{,}2&4\end{bmatrix} \) e \( |\mathbf{S}|=16-10{,}24=5{,}76 \). A inversa é \( \mathbf{S}^{-1}=\tfrac{1}{5{,}76}\begin{bmatrix}4&-3{,}2\\-3{,}2&4\end{bmatrix} \). Compare:</p>
<ul>
<li>\( A=(2,2) \): \( d_E=\sqrt8\approx2{,}83 \); \( d^2=(16-25{,}6+16)/5{,}76\approx1{,}11 \), \( d\approx1{,}05 \).</li>
<li>\( B=(2,-2) \): \( d_E=\sqrt8\approx2{,}83 \); \( d^2=(16+25{,}6+16)/5{,}76=10 \), \( d\approx3{,}16 \).</li>
</ul>
<p>A está <i>ao longo</i> da nuvem (variáveis crescem juntas, como esperado); B vai <i>contra</i> a correlação. Mesma distância euclidiana, mas B é muito mais incomum.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 360 250" width="360">
  <defs><marker id="ar55" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <circle cx="180" cy="125" r="113" style="fill:none;stroke:var(--muted);stroke-dasharray:5 4"/>
  <ellipse cx="180" cy="125" rx="107" ry="36" transform="rotate(-45 180 125)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <circle cx="180" cy="125" r="3" style="fill:currentColor"/>
  <circle cx="260" cy="45" r="5" style="fill:var(--c2)"/><circle cx="260" cy="205" r="5" style="fill:var(--c3)"/>
  <line x1="180" y1="125" x2="258" y2="47" style="stroke:var(--c2)" marker-end="url(#ar55)"/><line x1="180" y1="125" x2="258" y2="203" style="stroke:var(--c3)" marker-end="url(#ar55)"/>
  <text x="268" y="42" style="fill:var(--c2);font-size:12px">A: d = 1,05</text><text x="268" y="212" style="fill:var(--c3);font-size:12px">B: d = 3,16</text>
  <text x="188" y="142" style="fill:currentColor;font-size:11px">centro</text>
  <text x="12" y="20" style="fill:var(--muted);font-size:11px">círculo: mesma distância euclidiana</text>
  <text x="12" y="36" style="fill:var(--c1);font-size:11px">elipse: distância estatística = 1</text>
</svg>
<figcaption>A e B estão no mesmo círculo (euclidiana igual), mas A fica quase sobre a elipse de distância estatística 1 e B bem fora dela.</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r">S  &lt;- matrix(c(4, 3.2, 3.2, 4), 2)   # variâncias 4, correlação 0,8
mu &lt;- c(0, 0)
A &lt;- c(2, 2)      # ao longo da correlação
B &lt;- c(2, -2)     # contra a correlação

sqrt(sum((A - mu)^2)); sqrt(sum((B - mu)^2))      # euclidianas: iguais
d2 &lt;- mahalanobis(rbind(A, B), center = mu, cov = S)   # retorna d ao QUADRADO
d2
sqrt(d2)

# a mesma conta "na mão"
drop(t(B - mu) %*% solve(S) %*% (B - mu))</pre>
<p>Observe: <code>mahalanobis()</code> devolve \( d^2 \), não \( d \). As duas euclidianas coincidem (2,83), mas as estatísticas são 1,05 e 3,16.</p>

<div class="quiz" data-correta="3">
  <p>Por que a distância estatística usa \( \mathbf{S}^{-1} \) e não \( \mathbf{S} \)?</p>
  <ol><li>Porque \( \mathbf{S} \) não existe sempre</li><li>Por convenção apenas</li><li>Porque direções de grande variância devem pesar menos, e a inversa faz exatamente essa ponderação</li></ol>
  <div class="explica">Uma diferença na direção em que os dados variam muito é "normal"; na direção em que variam pouco, é "grande". Dividir pela variância (multiplicar por \( \mathbf{S}^{-1} \)) coloca todas as direções na mesma régua.</div>
</div>

<div class="sintese"><ul>
<li>Euclidiana: todas as direções iguais. Estatística: usa \( \mathbf{S}^{-1} \), corrige escala e correlação.</li>
<li>Pontos à mesma distância estatística formam elipses.</li>
<li>No R: <code>mahalanobis(x, centro, S)</code> devolve o quadrado da distância.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-6',
      titulo: 'Vetores: comprimento, ângulo e projeção',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Um vetor não é só uma lista de números: é uma seta, com tamanho e direção. Quase tudo na estatística multivariada (correlação, ortogonalidade, projeção) tem uma tradução geométrica simples.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>produto interno</b> \( \mathbf{x}'\mathbf{y} \) dá comprimento, ângulo e projeção. E a correlação entre duas variáveis é o cosseno do ângulo entre os vetores de desvios (seção 5-11).</p></div>

<h3>Definições</h3>
<table>
<tr><th>Conceito</th><th>Fórmula</th><th>Intuição</th></tr>
<tr><td>Produto interno</td><td>\( \mathbf{x}'\mathbf{y}=\sum_k x_ky_k \)</td><td>soma de produtos coordenada a coordenada</td></tr>
<tr><td>Comprimento (norma)</td><td>\( L_{\mathbf{x}}=\sqrt{\mathbf{x}'\mathbf{x}} \)</td><td>Pitágoras em \( p \) dimensões</td></tr>
<tr><td>Ângulo</td><td>\( \cos\theta=\dfrac{\mathbf{x}'\mathbf{y}}{L_{\mathbf{x}}L_{\mathbf{y}}} \)</td><td>quanto as setas apontam para o mesmo lado</td></tr>
<tr><td>Ortogonais</td><td>\( \mathbf{x}'\mathbf{y}=0 \)</td><td>formam 90°: informação "independente"</td></tr>
<tr><td>Projeção de \( \mathbf{y} \) sobre \( \mathbf{x} \)</td><td>\( \dfrac{\mathbf{x}'\mathbf{y}}{\mathbf{x}'\mathbf{x}}\,\mathbf{x} \)</td><td>a "sombra" de \( \mathbf{y} \) na reta de \( \mathbf{x} \)</td></tr>
</table>
<p>O que sobra, \( \mathbf{y}-\)projeção, é ortogonal a \( \mathbf{x} \). Essa decomposição "parte explicada + resíduo" é a base da regressão por mínimos quadrados.</p>

<div class="exemplo"><h4>\( \mathbf{x}=(4,1) \) e \( \mathbf{y}=(2,3) \)</h4>
<ul>
<li>\( \mathbf{x}'\mathbf{y}=4\cdot2+1\cdot3=11 \); \( L_{\mathbf{x}}=\sqrt{17}\approx4{,}12 \); \( L_{\mathbf{y}}=\sqrt{13}\approx3{,}61 \).</li>
<li>\( \cos\theta=11/(4{,}12\cdot3{,}61)\approx0{,}740 \), então \( \theta\approx42{,}3^\circ \).</li>
<li>Projeção: \( (11/17)\,\mathbf{x}=(2{,}59;\,0{,}65) \). O resíduo é \( (2-2{,}59;\,3-0{,}65)=(-0{,}59;\,2{,}35) \), e \( 4(-0{,}59)+1(2{,}35)\approx0 \).</li>
</ul></div>

<figure class="diagrama">
<svg viewBox="0 0 330 230" width="330">
  <defs><marker id="ar56" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="40" y1="200" x2="300" y2="200" style="stroke:var(--muted)"/><line x1="40" y1="200" x2="40" y2="20" style="stroke:var(--muted)"/>
  <line x1="40" y1="200" x2="240" y2="150" style="stroke:var(--c1);stroke-width:2.5" marker-end="url(#ar56)"/>
  <line x1="40" y1="200" x2="140" y2="50" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#ar56)"/>
  <line x1="40" y1="200" x2="169" y2="168" style="stroke:var(--c3);stroke-width:4;opacity:.8"/>
  <line x1="140" y1="50" x2="169" y2="168" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <path d="M 80 190 A 40 40 0 0 0 66 170" style="fill:none;stroke:currentColor"/>
  <text x="248" y="150" style="fill:var(--c1);font-weight:700">x</text><text x="146" y="48" style="fill:var(--c2);font-weight:700">y</text>
  <text x="88" y="180" style="fill:currentColor;font-size:12px">θ</text>
  <text x="150" y="190" style="fill:var(--c3);font-size:12px">projeção</text>
  <text x="172" y="115" style="fill:var(--muted);font-size:12px">resíduo ⟂ x</text>
</svg>
<figcaption>A projeção de y sobre x (verde) e o resíduo (tracejado), que forma 90° com x.</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r">x &lt;- c(4, 1); y &lt;- c(2, 3)
sum(x * y)                       # produto interno (também: crossprod(x, y))
sqrt(sum(x^2))                   # comprimento de x
cosang &lt;- sum(x * y) / (sqrt(sum(x^2)) * sqrt(sum(y^2)))
cosang
acos(cosang) * 180 / pi          # ângulo em graus

proj &lt;- sum(x * y) / sum(x * x) * x   # projeção de y sobre x
proj
y - proj                              # resíduo
sum((y - proj) * x)                   # resíduo ortogonal a x: ~ 0
</pre>
<p>Observe que o ângulo (42,3°) e a projeção batem com a conta manual, e que o último valor é zero (a menos de erro numérico de ordem 1e-16).</p>

<div class="quiz" data-correta="1">
  <p>Dois vetores com produto interno igual a zero são…</p>
  <ol><li>ortogonais (ângulo de 90°)</li><li>iguais</li><li>paralelos</li></ol>
  <div class="explica">\( \cos\theta=\mathbf{x}'\mathbf{y}/(L_{\mathbf{x}}L_{\mathbf{y}})=0 \) implica \( \theta=90^\circ \). Paralelos teriam cosseno ±1.</div>
</div>

<div class="sintese"><ul>
<li>Comprimento \( \sqrt{\mathbf{x}'\mathbf{x}} \); ângulo \( \cos\theta=\mathbf{x}'\mathbf{y}/(L_{\mathbf{x}}L_{\mathbf{y}}) \); ortogonal: \( \mathbf{x}'\mathbf{y}=0 \).</li>
<li>Projeção = parte de y "na direção de x"; o resto é ortogonal.</li>
<li>Correlação = cosseno do ângulo entre vetores de desvios.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-7',
      titulo: 'Matrizes, formas quadráticas e matrizes positivas definidas',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Por que \( \mathbf{S} \), a matriz de covariância, nunca pode ter valores quaisquer? Porque uma variância nunca é negativa, e a variância de <i>qualquer</i> combinação das variáveis também não. Essa exigência tem nome matemático: <b>matriz positiva definida</b> (ou semidefinida).</p>

<h3>Vocabulário mínimo de matrizes</h3>
<table>
<tr><th>Conceito</th><th>Definição</th><th>Para que serve aqui</th></tr>
<tr><td>Transposta \( \mathbf{A}' \)</td><td>troca linhas por colunas</td><td>produtos internos, \( \mathbf{D}'\mathbf{D} \)</td></tr>
<tr><td>Simétrica</td><td>\( \mathbf{A}=\mathbf{A}' \)</td><td>\( \mathbf{S} \), \( \mathbf{R} \), \( \boldsymbol{\Sigma} \) são simétricas</td></tr>
<tr><td>Inversa \( \mathbf{A}^{-1} \)</td><td>\( \mathbf{A}\mathbf{A}^{-1}=\mathbf{I} \) (existe se \( |\mathbf{A}|\ne0 \))</td><td>distância estatística, \( \mathbf{S}^{-1} \)</td></tr>
<tr><td>Determinante \( |\mathbf{A}| \)</td><td>"volume" da transformação; 2×2: \( ad-bc \)</td><td>variância generalizada (5-12)</td></tr>
<tr><td>Traço \( \mathrm{tr}(\mathbf{A}) \)</td><td>soma da diagonal</td><td>variância total (5-12)</td></tr>
<tr><td>Ortogonal \( \mathbf{Q} \)</td><td>\( \mathbf{Q}'\mathbf{Q}=\mathbf{I} \): colunas de comprimento 1 e mutuamente ortogonais</td><td>rotações; autovetores</td></tr>
</table>

<h3>Forma quadrática e definição positiva</h3>
<p>Para uma matriz simétrica \( \mathbf{A} \) e um vetor \( \mathbf{x} \), a <b>forma quadrática</b> é o número
\( \mathbf{x}'\mathbf{A}\mathbf{x}=\sum_i\sum_k a_{ik}x_ix_k \). No caso 2×2: \( ax_1^2+2bx_1x_2+cx_2^2 \). A distância estatística da seção 5-5 é uma forma quadrática com \( \mathbf{A}=\mathbf{S}^{-1} \).</p>

<div class="ideia"><p><b>Ideia central:</b> \( \mathbf{A} \) é <b>positiva definida</b> quando \( \mathbf{x}'\mathbf{A}\mathbf{x}>0 \) para todo \( \mathbf{x}\ne\mathbf{0} \). Isso equivale a todos os autovalores serem positivos (seção 5-8). Uma matriz de covariância é sempre positiva <i>semi</i>definida (\( \ge0 \)); é positiva definida quando nenhuma variável é combinação linear exata das outras.</p></div>

<div class="exemplo"><h4>Duas matrizes simétricas, dois comportamentos</h4>
<p>\( \mathbf{A}=\begin{bmatrix}5&2\\2&2\end{bmatrix} \): \( \mathbf{x}'\mathbf{A}\mathbf{x}=5x_1^2+4x_1x_2+2x_2^2=(2x_1+x_2)^2+x_1^2+x_2^2>0 \) para \( \mathbf{x}\ne\mathbf{0} \). É positiva definida.</p>
<p>\( \mathbf{B}=\begin{bmatrix}1&3\\3&1\end{bmatrix} \): em \( \mathbf{x}=(1,-1) \), \( \mathbf{x}'\mathbf{B}\mathbf{x}=1-6+1=-4<0 \). Não é positiva definida: se fosse uma "covariância", daria variância negativa.</p></div>

<p>Geometricamente, \( \mathbf{x}'\mathbf{A}\mathbf{x}=1 \) é uma <b>elipse</b> quando \( \mathbf{A} \) é positiva definida e uma <b>hipérbole</b> quando não é:</p>

<figure class="diagrama">
<svg viewBox="0 0 440 200" width="440">
  <svg x="0" y="0" width="200" height="200" viewBox="0 0 200 200">
    <rect x="1" y="1" width="198" height="198" rx="6" style="fill:none;stroke:var(--muted)"/>
    <line x1="10" y1="100" x2="190" y2="100" style="stroke:var(--muted)"/><line x1="100" y1="10" x2="100" y2="190" style="stroke:var(--muted)"/>
    <ellipse cx="100" cy="100" rx="80" ry="33" transform="rotate(-116.57 100 100)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
    <text x="10" y="20" style="fill:var(--c1);font-size:12px;font-weight:700">A pos. definida: elipse</text>
  </svg>
  <svg x="230" y="0" width="200" height="200" viewBox="0 0 200 200">
    <rect x="1" y="1" width="198" height="198" rx="6" style="fill:none;stroke:var(--muted)"/>
    <line x1="10" y1="100" x2="190" y2="100" style="stroke:var(--muted)"/><line x1="100" y1="10" x2="100" y2="190" style="stroke:var(--muted)"/>
    <polyline points="88,-24 91,-10 95,3 99,16 103,29 108,41 114,52 120,63 128,72 137,80 148,86 159,92 171,97 184,101 197,105 210,109 224,112" style="fill:none;stroke:var(--c3);stroke-width:2"/>
    <polyline points="-24,88 -10,91 3,95 16,99 29,103 41,108 52,114 63,120 72,128 80,137 86,148 92,159 97,171 101,184 105,197 109,210 112,224" style="fill:none;stroke:var(--c3);stroke-width:2"/>
    <text x="10" y="20" style="fill:var(--c3);font-size:12px;font-weight:700">B indefinida: hipérbole</text>
  </svg>
</svg>
<figcaption>Curvas de nível x'Ax = 1. Para A (autovalores 6 e 1) a curva é fechada. Para B (autovalores 4 e −2) ela se abre, porque há direções em que a forma quadrática fica negativa.</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r">A &lt;- matrix(c(5, 2, 2, 2), 2)     # simétrica
B &lt;- matrix(c(1, 3, 3, 1), 2)
eigen(A)$values                  # todos positivos: A é positiva definida
eigen(B)$values                  # um negativo: B não é

x &lt;- c(1, -1)
drop(t(x) %*% A %*% x)           # forma quadrática: 5 - 4 + 2 = 3
drop(t(x) %*% B %*% x)           # -4: negativa

det(A); prod(eigen(A)$values)    # determinante = produto dos autovalores
sum(diag(A)); sum(eigen(A)$values)  # traço = soma dos autovalores
solve(A)                         # inversa
A %*% solve(A)                   # confere: identidade (a menos de erro numérico ~1e-16)</pre>
<p>Observe que o determinante (6) é o produto dos autovalores (6 e 1) e o traço (7) é a soma. Essas duas identidades voltam na seção 5-12.</p>

<div class="quiz" data-correta="2">
  <p>Uma matriz simétrica 2×2 tem autovalores 3 e −1. Ela é…</p>
  <ol><li>positiva definida</li><li>não positiva definida (existe x com x'Ax negativo)</li><li>a matriz identidade</li></ol>
  <div class="explica">Basta um autovalor ≤ 0 para falhar. Na direção do autovetor de autovalor −1, a forma quadrática é negativa.</div>
</div>

<div class="sintese"><ul>
<li>Forma quadrática: \( \mathbf{x}'\mathbf{A}\mathbf{x} \). Positiva definida: sempre &gt; 0 para \( \mathbf{x}\ne\mathbf{0} \).</li>
<li>Equivale a: todos os autovalores &gt; 0. Matrizes de covariância são semidefinidas positivas.</li>
<li>\( |\mathbf{A}|=\prod\lambda_i \) e \( \mathrm{tr}(\mathbf{A})=\sum\lambda_i \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-8',
      titulo: 'Autovalores, autovetores e decomposição espectral',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Uma matriz \( \mathbf{A} \) pega um vetor e o gira e estica. Mas quase sempre há direções "especiais" em que ela <i>só estica</i>, sem girar. Achar essas direções simplifica tudo: é a chave de componentes principais, análise fatorial e discriminante, mais à frente no curso.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>autovetor</b> \( \mathbf{e} \) de \( \mathbf{A} \) é uma direção que a matriz só estica por um fator \( \lambda \), o <b>autovalor</b>: \( \mathbf{A}\mathbf{e}=\lambda\mathbf{e} \).</p></div>

<h3>Como achar</h3>
<p>\( \mathbf{A}\mathbf{e}=\lambda\mathbf{e} \) vira \( (\mathbf{A}-\lambda\mathbf{I})\mathbf{e}=\mathbf{0} \), que tem solução \( \mathbf{e}\ne\mathbf{0} \) só se \( |\mathbf{A}-\lambda\mathbf{I}|=0 \) (a <b>equação característica</b>). Resolve-se para \( \lambda \) e, depois, para cada \( \lambda \), acha-se \( \mathbf{e} \).</p>

<div class="exemplo"><h4>\( \mathbf{A}=\begin{bmatrix}5&2\\2&2\end{bmatrix} \)</h4>
<p>\( |\mathbf{A}-\lambda\mathbf{I}|=(5-\lambda)(2-\lambda)-4=\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1) \). Autovalores: \( \lambda_1=6 \), \( \lambda_2=1 \).</p>
<p>Para \( \lambda_1=6 \): \( -x+2y=0\Rightarrow y=x/2 \). Normalizando para comprimento 1: \( \mathbf{e}_1=(2,1)/\sqrt5\approx(0{,}894;\,0{,}447) \).</p>
<p>Para \( \lambda_2=1 \): \( 4x+2y=0\Rightarrow y=-2x \), então \( \mathbf{e}_2=(-1,2)/\sqrt5 \). E \( \mathbf{e}_1'\mathbf{e}_2=(-2+2)/5=0 \): são ortogonais.</p></div>

<h3>Propriedades de matrizes simétricas</h3>
<ul>
<li>Todos os autovalores são <b>reais</b>.</li>
<li>Autovetores de autovalores diferentes são <b>ortogonais</b>; ficam ortonormais se normalizados.</li>
<li>\( |\mathbf{A}|=\prod\lambda_i \), \( \mathrm{tr}(\mathbf{A})=\sum\lambda_i \); \( \mathbf{A} \) é positiva definida se e só se todo \( \lambda_i>0 \).</li>
</ul>

<h3>Decomposição espectral</h3>
<p>Uma matriz simétrica \( p\times p \) se reescreve como soma de \( p \) matrizes de "posto 1", uma para cada direção:</p>
<div class="formula">\[ \mathbf{A}=\sum_{i=1}^p \lambda_i\,\mathbf{e}_i\mathbf{e}_i'=\mathbf{E}\boldsymbol{\Lambda}\mathbf{E}',\qquad \mathbf{E}=[\mathbf{e}_1\,\cdots\,\mathbf{e}_p],\ \ \boldsymbol{\Lambda}=\mathrm{diag}(\lambda_1,\dots,\lambda_p) \]</div>
<p>Aqui \( \mathbf{E} \) é ortogonal (\( \mathbf{E}'\mathbf{E}=\mathbf{I} \)). Leia assim: gire para os eixos dos autovetores (\( \mathbf{E}' \)), estique cada eixo por \( \lambda_i \) (\( \boldsymbol{\Lambda} \)) e gire de volta (\( \mathbf{E} \)).</p>

<p>Para o exemplo: \( \mathbf{A}=6\cdot\tfrac15\begin{bmatrix}4&2\\2&1\end{bmatrix}+1\cdot\tfrac15\begin{bmatrix}1&-2\\-2&4\end{bmatrix} \). Some e confira que dá \( \begin{bmatrix}5&2\\2&2\end{bmatrix} \).</p>

<figure class="diagrama">
<svg viewBox="0 0 320 260" width="320">
  <defs><marker id="ar58" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="20" y1="130" x2="300" y2="130" style="stroke:var(--muted)"/><line x1="160" y1="15" x2="160" y2="245" style="stroke:var(--muted)"/>
  <ellipse cx="160" cy="130" rx="110" ry="45" transform="rotate(-116.57 160 130)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <line x1="160" y1="130" x2="232" y2="94" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#ar58)"/>
  <line x1="160" y1="130" x2="124" y2="58" style="stroke:var(--c3);stroke-width:2.5" marker-end="url(#ar58)"/>
  <text x="238" y="92" style="fill:var(--c2);font-weight:700">e₁ (λ₁=6)</text><text x="40" y="52" style="fill:var(--c3);font-weight:700">e₂ (λ₂=1)</text>
  <text x="170" y="236" style="fill:currentColor;font-size:11px">elipse x'Ax = 1: semieixos 1/√λ</text>
</svg>
<figcaption>A elipse x'Ax = 1 tem os eixos sobre os autovetores. O semieixo na direção de e_i mede 1/√λ_i: o maior autovalor dá o eixo mais curto.</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> aqui o eixo <i>longo</i> da elipse está no menor autovalor, porque a curva é \( \mathbf{x}'\mathbf{A}\mathbf{x}=1 \). Na elipse da <i>covariância</i> (contorno da normal, cap. 6) a matriz que aparece é \( \boldsymbol{\Sigma}^{-1} \), e o eixo longo fica no <i>maior</i> autovalor de \( \boldsymbol{\Sigma} \), a direção de maior variação. Confira sempre qual matriz está na forma quadrática.</p></div>

<h3>Agora em R</h3>
<pre class="r">A &lt;- matrix(c(5, 2, 2, 2), 2)
e &lt;- eigen(A)            # para matriz simétrica, autovalores em ordem decrescente
e$values                 # lambda1 = 6, lambda2 = 1
E &lt;- e$vectors           # colunas = autovetores (sinal é arbitrário)
L &lt;- diag(e$values)

crossprod(E)             # E'E = I: colunas ortonormais
E %*% L %*% t(E)         # reconstrói A

# a soma de matrizes de posto 1 também reconstrói A
e$values[1] * tcrossprod(E[, 1]) + e$values[2] * tcrossprod(E[, 2])

# verificando A e = lambda e
A %*% E[, 1]
e$values[1] * E[, 1]</pre>
<p>Os autovetores do R podem vir com sinal trocado em relação ao nosso cálculo (por exemplo, \( (-0{,}894;-0{,}447) \)). Não é erro: \( -\mathbf{e} \) também é autovetor. O que importa é que a direção e o autovalor coincidem.</p>

<div class="quiz" data-correta="3">
  <p>Uma matriz simétrica 2×2 tem determinante 12 e traço 8. Quais são os autovalores?</p>
  <ol><li>4 e 4</li><li>3 e 5</li><li>2 e 6</li></ol>
  <div class="explica">Soma = 8 e produto = 12 levam a λ² − 8λ + 12 = 0, ou seja, λ = 2 ou 6.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{A}\mathbf{e}=\lambda\mathbf{e} \): direções que a matriz só estica.</li>
<li>Simétrica: autovalores reais, autovetores ortogonais, \( \mathbf{A}=\mathbf{E}\boldsymbol{\Lambda}\mathbf{E}'=\sum\lambda_i\mathbf{e}_i\mathbf{e}_i' \).</li>
<li>Elipse \( \mathbf{x}'\mathbf{A}\mathbf{x}=c^2 \): eixos nos autovetores, semieixos \( c/\sqrt{\lambda_i} \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-9',
      titulo: 'Raiz quadrada de uma matriz e o branqueamento',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Todo número positivo tem raiz quadrada. Uma matriz positiva definida também tem, e essa raiz é uma ferramenta muito prática: com ela transformamos dados correlacionados em dados "limpos", de variância 1 e correlação 0.</p>

<div class="ideia"><p><b>Ideia central:</b> se \( \mathbf{A}=\mathbf{E}\boldsymbol{\Lambda}\mathbf{E}' \) é positiva definida, sua <b>raiz quadrada</b> é \( \mathbf{A}^{1/2}=\mathbf{E}\boldsymbol{\Lambda}^{1/2}\mathbf{E}' \) (tire a raiz só dos autovalores). Ela é simétrica e satisfaz \( \mathbf{A}^{1/2}\mathbf{A}^{1/2}=\mathbf{A} \).</p></div>

<h3>Família de potências</h3>
<p>Com a mesma ideia: \( \mathbf{A}^{-1}=\mathbf{E}\boldsymbol{\Lambda}^{-1}\mathbf{E}' \) e \( \mathbf{A}^{-1/2}=\mathbf{E}\boldsymbol{\Lambda}^{-1/2}\mathbf{E}' \). Todas são simétricas e comutam entre si.</p>

<div class="exemplo"><h4>Raiz de \( \mathbf{A}=\begin{bmatrix}5&2\\2&2\end{bmatrix} \)</h4>
<p>Já temos \( \lambda=(6,1) \) e \( \mathbf{e}_1,\mathbf{e}_2 \). Então \( \mathbf{A}^{1/2}=\sqrt6\,\mathbf{e}_1\mathbf{e}_1'+1\cdot\mathbf{e}_2\mathbf{e}_2' \). Com \( \sqrt6\approx2{,}449 \):</p>
<div class="formula">\[ \mathbf{A}^{1/2}=\tfrac15\begin{bmatrix}4\sqrt6+1&2\sqrt6-2\\2\sqrt6-2&\sqrt6+4\end{bmatrix}\approx\begin{bmatrix}2{,}160&0{,}580\\0{,}580&1{,}290\end{bmatrix} \]</div>
<p>Conferindo a diagonal de \( \mathbf{A}^{1/2}\mathbf{A}^{1/2} \): \( 2{,}160^2+0{,}580^2\approx4{,}666+0{,}336=5{,}00 \) ✓.</p></div>

<h3>Para que serve: branqueamento</h3>
<p>Seja \( \mathbf{X} \) um vetor aleatório com média \( \boldsymbol{\mu} \) e covariância \( \boldsymbol{\Sigma} \). Defina \( \mathbf{Z}=\boldsymbol{\Sigma}^{-1/2}(\mathbf{X}-\boldsymbol{\mu}) \). Pela regra de covariância de transformações lineares (seção 5-10), \( \mathrm{Cov}(\mathbf{Z})=\boldsymbol{\Sigma}^{-1/2}\boldsymbol{\Sigma}\boldsymbol{\Sigma}^{-1/2}=\mathbf{I} \). A elipse vira um círculo.</p>

<figure class="diagrama">
<svg viewBox="0 0 400 150" width="400">
  <defs><marker id="ar59" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <ellipse cx="80" cy="75" rx="70" ry="24" transform="rotate(-35 80 75)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <text x="25" y="140" style="fill:var(--c1);font-size:12px">X − μ, covariância Σ</text>
  <line x1="165" y1="75" x2="240" y2="75" style="stroke:currentColor;stroke-width:2" marker-end="url(#ar59)"/>
  <text x="170" y="64" style="fill:currentColor;font-size:12px">Σ^(−1/2)</text>
  <circle cx="320" cy="75" r="42" style="fill:var(--c2);fill-opacity:.15;stroke:var(--c2);stroke-width:2"/>
  <text x="275" y="140" style="fill:var(--c2);font-size:12px">Z, covariância I</text>
</svg>
<figcaption>Branqueamento: Σ^(−1/2) desfaz a correlação e a diferença de escala. A distância euclidiana de Z ao centro é a distância estatística de X.</figcaption>
</figure>

<p>Essa última frase é a chave do capítulo 6: \( \mathbf{Z}'\mathbf{Z}=(\mathbf{X}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{X}-\boldsymbol{\mu}) \).</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">A &lt;- matrix(c(5, 2, 2, 2), 2)
e &lt;- eigen(A)
E &lt;- e$vectors
raiz   &lt;- E %*% diag(sqrt(e$values)) %*% t(E)        # A^(1/2)
raizin &lt;- E %*% diag(1 / sqrt(e$values)) %*% t(E)    # A^(-1/2)
raiz
raiz %*% raiz                    # recupera A
raizin %*% A %*% raizin          # = I: o branqueamento

# branqueando dados simulados (correlacionados)
set.seed(42)
Sigma &lt;- A
X &lt;- MASS::mvrnorm(5000, mu = c(0, 0), Sigma = Sigma)
round(cov(X), 2)                 # cov amostral perto de A
Z &lt;- X %*% raizin                # (A^-1/2 é simétrica, então X %*% A^-1/2 funciona)
round(cov(Z), 2)                 # perto da identidade</pre>
<p>Antes da transformação a covariância amostral fica perto de \( \begin{bmatrix}5&2\\2&2\end{bmatrix} \). Depois, perto de \( \mathbf{I} \).</p>

<div class="quiz" data-correta="1">
  <p>Se \( \boldsymbol{\Sigma} \) tem autovalores 4 e 9, quais são os autovalores de \( \boldsymbol{\Sigma}^{1/2} \)?</p>
  <ol><li>2 e 3</li><li>4 e 9</li><li>16 e 81</li></ol>
  <div class="explica">Os autovetores são os mesmos e se tira a raiz dos autovalores: √4 = 2 e √9 = 3.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{A}^{1/2}=\mathbf{E}\boldsymbol{\Lambda}^{1/2}\mathbf{E}' \); vale também para \( \mathbf{A}^{-1} \) e \( \mathbf{A}^{-1/2} \).</li>
<li>\( \boldsymbol{\Sigma}^{-1/2}(\mathbf{X}-\boldsymbol{\mu}) \) tem covariância \( \mathbf{I} \) (branqueamento).</li>
<li>Distância estatística = distância euclidiana nos dados branqueados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-10',
      titulo: 'Vetor aleatório e combinações lineares',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Você cria um escore somando duas medidas, por exemplo "pontuação total = prova 1 + prova 2". Qual é a variância dessa soma? Se as provas se correlacionam positivamente, a soma varia <i>mais</i> do que a soma das variâncias. A matriz de covariância responde a perguntas como essa para qualquer combinação.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>vetor aleatório</b> \( \mathbf{X}=(X_1,\dots,X_p)' \) tem <b>vetor de médias</b> \( \boldsymbol{\mu}=E(\mathbf{X}) \) e <b>matriz de covariância</b> \( \boldsymbol{\Sigma}=E[(\mathbf{X}-\boldsymbol{\mu})(\mathbf{X}-\boldsymbol{\mu})'] \). Com isso, a média e a variância de <i>qualquer</i> combinação linear saem por contas de matrizes.</p></div>

<h3>Populacional × amostral</h3>
<p>\( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \) são parâmetros da população (letras gregas). \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) são suas estimativas. Em \( \boldsymbol{\Sigma}=[\sigma_{ik}] \): \( \sigma_{ii} \) é a variância de \( X_i \) e \( \sigma_{ik} \) a covariância de \( X_i \) e \( X_k \). A correlação populacional é \( \rho_{ik}=\sigma_{ik}/\sqrt{\sigma_{ii}\sigma_{kk}} \), e, como no caso amostral, \( \boldsymbol{\Sigma}=\mathbf{V}^{1/2}\boldsymbol{\rho}\mathbf{V}^{1/2} \).</p>

<h3>Regras para combinações lineares</h3>
<p>Para \( Y=\mathbf{c}'\mathbf{X}=c_1X_1+\cdots+c_pX_p \) (\( \mathbf{c} \) é um vetor de constantes):</p>
<div class="formula">\[ E(\mathbf{c}'\mathbf{X})=\mathbf{c}'\boldsymbol{\mu},\qquad \mathrm{Var}(\mathbf{c}'\mathbf{X})=\mathbf{c}'\boldsymbol{\Sigma}\,\mathbf{c} \]</div>
<p>E para várias combinações ao mesmo tempo, \( \mathbf{Y}=\mathbf{A}\mathbf{X} \) (cada linha de \( \mathbf{A} \) é uma combinação):</p>
<div class="formula">\[ E(\mathbf{A}\mathbf{X})=\mathbf{A}\boldsymbol{\mu},\qquad \mathrm{Cov}(\mathbf{A}\mathbf{X})=\mathbf{A}\boldsymbol{\Sigma}\mathbf{A}' \]</div>
<p>Como \( \mathbf{c}'\boldsymbol{\Sigma}\mathbf{c} \) é uma variância, ela é \( \ge0 \) para todo \( \mathbf{c} \): é por isso que \( \boldsymbol{\Sigma} \) é semidefinida positiva (seção 5-7).</p>

<div class="exemplo"><h4>Soma e diferença de duas variáveis</h4>
<p>Seja \( \boldsymbol{\mu}=(2,4)' \) e \( \boldsymbol{\Sigma}=\begin{bmatrix}4&1\\1&2\end{bmatrix} \). Tome \( Y_1=X_1+X_2 \) e \( Y_2=X_1-X_2 \), ou seja, \( \mathbf{A}=\begin{bmatrix}1&1\\1&-1\end{bmatrix} \).</p>
<ul>
<li>Médias: \( \mathbf{A}\boldsymbol{\mu}=(2+4,\ 2-4)'=(6,-2)' \).</li>
<li>\( \mathrm{Var}(Y_1)=4+2+2\cdot1=8 \) (a covariância positiva <i>aumenta</i> a variância da soma). \( \mathrm{Var}(Y_2)=4+2-2\cdot1=4 \) (e <i>diminui</i> a da diferença).</li>
<li>\( \mathrm{Cov}(Y_1,Y_2)=\sigma_{11}-\sigma_{22}=2 \). Os termos cruzados se cancelam.</li>
</ul>
<div class="formula">\[ \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}'=\begin{bmatrix}8&2\\2&4\end{bmatrix} \]</div></div>

<p>Para duas variáveis com variância 1 e correlação \( \rho \): \( \mathrm{Var}(X_1+X_2)=2+2\rho \) e \( \mathrm{Var}(X_1-X_2)=2-2\rho \). O gráfico mostra as duas retas:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["2+2*x","2-2*x"],"x":[-1,1],"y":[0,4],"rotulos":["Var(X1+X2)","Var(X1-X2)"],"xl":"correlação ρ","yl":"variância","titulo":"Variância de soma e diferença"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> \( \mathrm{Var}(X_1+X_2)=\sigma_{11}+\sigma_{22} \) só vale se \( \sigma_{12}=0 \). Esquecer o termo \( 2\sigma_{12} \) é o erro mais comum ao somar escores de variáveis correlacionadas.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">Sigma &lt;- matrix(c(4, 1, 1, 2), 2)
mu &lt;- c(2, 4)
A &lt;- rbind(c(1, 1), c(1, -1))     # linhas = combinações Y1 e Y2

A %*% mu                          # E(Y) = A mu
A %*% Sigma %*% t(A)              # Cov(Y) = A Sigma A'

# conferindo por simulação
set.seed(1)
X &lt;- MASS::mvrnorm(10000, mu = mu, Sigma = Sigma)   # cada linha é uma realização de X
Y &lt;- X %*% t(A)                   # aplica A a cada linha (A x, por linha)
colMeans(Y)
cov(Y)

c3 &lt;- c(2, 3)                     # variância de 2 X1 + 3 X2
drop(t(c3) %*% Sigma %*% c3)      # 4*4 + 2*2*3*1 + 9*2 = 46
</pre>
<p>Os valores simulados ficam perto dos teóricos: médias próximas de \( (6,-2) \), covariâncias próximas de 8, 2 e 4. Não são idênticos porque a simulação tem erro aleatório.</p>

<h3>Particionando \( \boldsymbol{\Sigma} \)</h3>
<p>Muitas vezes separamos o vetor em dois blocos, \( \mathbf{X}=\begin{bmatrix}\mathbf{X}_1\\\mathbf{X}_2\end{bmatrix} \), e a covariância fica em blocos: \( \boldsymbol{\Sigma}=\begin{bmatrix}\boldsymbol{\Sigma}_{11}&\boldsymbol{\Sigma}_{12}\\\boldsymbol{\Sigma}_{21}&\boldsymbol{\Sigma}_{22}\end{bmatrix} \), com \( \boldsymbol{\Sigma}_{21}=\boldsymbol{\Sigma}_{12}' \). \( \boldsymbol{\Sigma}_{11} \) e \( \boldsymbol{\Sigma}_{22} \) são as covariâncias <i>dentro</i> de cada bloco; \( \boldsymbol{\Sigma}_{12} \) reúne as covariâncias <i>entre</i> blocos, e \( \mathrm{Cov}(\mathbf{c}'\mathbf{X}_1,\mathbf{b}'\mathbf{X}_2)=\mathbf{c}'\boldsymbol{\Sigma}_{12}\mathbf{b} \). Essa partição é a base das fórmulas condicionais (capítulo 6) e da correlação canônica.</p>

<div class="quiz" data-correta="2">
  <p>Com \( \mathrm{Var}(X_1)=9 \), \( \mathrm{Var}(X_2)=4 \) e \( \mathrm{Cov}(X_1,X_2)=-3 \), qual é \( \mathrm{Var}(X_1+X_2) \)?</p>
  <ol><li>13</li><li>7</li><li>19</li></ol>
  <div class="explica">\( 9+4+2(-3)=7 \). A covariância negativa reduz a variância da soma. A opção 13 esquece o termo cruzado.</div>
</div>

<div class="sintese"><ul>
<li>\( E(\mathbf{c}'\mathbf{X})=\mathbf{c}'\boldsymbol{\mu} \); \( \mathrm{Var}(\mathbf{c}'\mathbf{X})=\mathbf{c}'\boldsymbol{\Sigma}\mathbf{c} \); \( \mathrm{Cov}(\mathbf{A}\mathbf{X})=\mathbf{A}\boldsymbol{\Sigma}\mathbf{A}' \).</li>
<li>O termo \( 2\sigma_{ik} \) é o que a correlação faz com somas e diferenças.</li>
<li>\( \mathbf{c}'\boldsymbol{\Sigma}\mathbf{c}\ge0 \) explica por que \( \boldsymbol{\Sigma} \) é semidefinida positiva.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-11',
      titulo: 'Geometria amostral: dois jeitos de ver os mesmos dados',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>A matriz \( \mathbf{X} \) é uma só, mas admite duas imagens. Na primeira, cada <i>pessoa</i> é um ponto e as variáveis são os eixos (a nuvem de pontos que você conhece). Na segunda, cada <i>variável</i> é um vetor e as pessoas são os eixos. A segunda parece estranha, mas explica por que a correlação é um cosseno.</p>

<div class="ideia"><p><b>Ideia central:</b> no espaço das \( n \) pessoas, tire de cada coluna sua média: o vetor de desvios \( \mathbf{d}_k=\mathbf{y}_k-\bar x_k\mathbf{1} \) tem comprimento \( \sqrt{(n-1)s_{kk}} \), e o <b>cosseno do ângulo</b> entre \( \mathbf{d}_i \) e \( \mathbf{d}_k \) é \( r_{ik} \).</p></div>

<h3>Passo a passo</h3>
<ol>
<li><b>Vetores de desvios.</b> \( \mathbf{d}_k=(x_{1k}-\bar x_k,\dots,x_{nk}-\bar x_k)' \). Subtrair a média equivale a projetar \( \mathbf{y}_k \) sobre o vetor \( \mathbf{1}=(1,\dots,1)' \) e ficar com o que sobra (o resíduo, que é perpendicular a \( \mathbf{1} \)).</li>
<li><b>Comprimento.</b> \( L_{\mathbf{d}_k}^2=\mathbf{d}_k'\mathbf{d}_k=\sum_j(x_{jk}-\bar x_k)^2=(n-1)s_{kk} \). Variável mais dispersa, vetor mais longo.</li>
<li><b>Produto interno.</b> \( \mathbf{d}_i'\mathbf{d}_k=(n-1)s_{ik} \).</li>
<li><b>Ângulo.</b> \( \cos\theta_{ik}=\dfrac{\mathbf{d}_i'\mathbf{d}_k}{L_{\mathbf{d}_i}L_{\mathbf{d}_k}}=\dfrac{s_{ik}}{\sqrt{s_{ii}}\sqrt{s_{kk}}}=r_{ik} \).</li>
</ol>
<p>Daí a leitura geométrica: <b>\( r=1 \)</b> é ângulo 0° (vetores alinhados), <b>\( r=0 \)</b> é 90° (ortogonais), <b>\( r=-1 \)</b> é 180° (opostos).</p>

<div class="exemplo"><h4>Os 4 pacientes, de novo</h4>
<p>\( \mathbf{d}_1=(-3,-1,1,3)' \) e \( \mathbf{d}_2=(-3,1,-2,4)' \).</p>
<p>\( L_{\mathbf{d}_1}^2=20=3\cdot6{,}67 \) ✓; \( L_{\mathbf{d}_2}^2=30=3\cdot10 \) ✓; \( \mathbf{d}_1'\mathbf{d}_2=9-1-2+12=18=3\cdot6 \) ✓.</p>
<p>\( \cos\theta=18/(\sqrt{20}\sqrt{30})=0{,}735\Rightarrow\theta\approx42{,}7^\circ \). Esse é exatamente o \( r_{12} \) da seção 5-3.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 330 200" width="330">
  <defs><marker id="ar511" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="50" y1="170" x2="190" y2="170" style="stroke:var(--c1);stroke-width:2.5" marker-end="url(#ar511)"/>
  <line x1="50" y1="170" x2="230" y2="60" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#ar511)"/>
  <path d="M 110 170 A 60 60 0 0 0 100 137" style="fill:none;stroke:currentColor"/>
  <text x="196" y="174" style="fill:var(--c1);font-weight:700">d₁ (comprimento √20)</text>
  <text x="170" y="52" style="fill:var(--c2);font-weight:700">d₂ (√30)</text>
  <text x="116" y="158" style="fill:currentColor;font-size:12px">θ = 42,7°</text>
  <text x="50" y="192" style="fill:var(--muted);font-size:11px">cos θ = r₁₂ = 0,735 (plano fatiado do espaço de n = 4 dimensões)</text>
</svg>
<figcaption>No espaço das unidades amostrais, os desvios das duas variáveis formam um ângulo cujo cosseno é a correlação.</figcaption>
</figure>

<p>A outra imagem, a de \( n \) pontos num espaço de \( p \) dimensões, é a da seção 5-4: o <b>centro de gravidade</b> da nuvem é \( \bar{\mathbf{x}} \), e as distâncias dos pontos a ele, medidas com \( \mathbf{S}^{-1} \), são as distâncias estatísticas.</p>

<h3>Agora em R</h3>
<pre class="r">X &lt;- cbind(sono = c(2, 4, 6, 8), atencao = c(3, 7, 4, 10))
D &lt;- sweep(X, 2, colMeans(X))          # colunas = vetores de desvios d1, d2
colSums(D^2)                           # comprimentos ao quadrado: (n-1) * variâncias
sum(D[, 1] * D[, 2])                   # d1'd2 = (n-1) * covariância
cosang &lt;- sum(D[, 1] * D[, 2]) / sqrt(sum(D[, 1]^2) * sum(D[, 2]^2))
cosang                                 # cosseno do ângulo = correlação
cor(X)[1, 2]                           # mesma coisa
acos(cosang) * 180 / pi                # o ângulo, em graus</pre>
<p>O cosseno calculado com os desvios coincide com <code>cor()</code>: 0,7348.</p>

<div class="quiz" data-correta="3">
  <p>Dois vetores de desvios são perpendiculares. O que se pode afirmar sobre as duas variáveis?</p>
  <ol><li>Têm correlação −1</li><li>Têm a mesma variância</li><li>Têm correlação amostral zero</li></ol>
  <div class="explica">Perpendicular significa produto interno nulo, logo \( s_{ik}=0 \) e \( r_{ik}=\cos90^\circ=0 \). As variâncias podem ser quaisquer.</div>
</div>

<div class="sintese"><ul>
<li>Desvios: \( \mathbf{d}_k=\mathbf{y}_k-\bar x_k\mathbf{1} \), com \( \|\mathbf{d}_k\|^2=(n-1)s_{kk} \).</li>
<li>\( \cos\theta_{ik}=r_{ik} \): correlação é o cosseno do ângulo entre vetores de desvios.</li>
<li>Duas imagens da mesma matriz: \( n \) pontos em \( \mathbb{R}^p \) ou \( p \) vetores em \( \mathbb{R}^n \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-12',
      titulo: 'Variância generalizada e variância total',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Com uma variável, "quanto os dados variam" é um número só: \( s^2 \). Com \( p \) variáveis, \( \mathbf{S} \) tem \( p(p+1)/2 \) números. Como resumir a dispersão total em um único valor? Existem duas respostas clássicas, que enxergam coisas diferentes.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>variância generalizada</b> é \( |\mathbf{S}| \), o determinante, e mede o "volume" ocupado pela nuvem (leva em conta as correlações). A <b>variância total</b> é \( \mathrm{tr}(\mathbf{S}) \), a soma das variâncias (ignora as correlações).</p></div>

<h3>Variância generalizada: \( |\mathbf{S}| \)</h3>
<p>Em 2D, \( |\mathbf{S}|=s_{11}s_{22}-s_{12}^2=s_{11}s_{22}(1-r^2) \). Quanto mais forte a correlação, <i>menor</i> o determinante: a nuvem se achata numa reta. Em geral \( |\mathbf{S}|=\lambda_1\lambda_2\cdots\lambda_p \) (produto dos autovalores) e \( |\mathbf{S}|=|\mathbf{R}|\prod_k s_{kk} \). Geometricamente, \( \sqrt{|\mathbf{S}|} \) é proporcional ao volume do elipsoide de dispersão (e, na geometria da seção 5-11, ao volume do paralelepípedo formado pelos vetores de desvios).</p>
<p>Se alguma variável for combinação linear exata das outras, o volume colapsa: \( |\mathbf{S}|=0 \), \( \mathbf{S} \) <b>não tem inversa</b> e nenhuma distância estatística pode ser calculada. Isso acontece, por exemplo, ao incluir "peso", "altura" e "IMC" calculado a partir dos dois.</p>

<h3>Variância total: \( \mathrm{tr}(\mathbf{S}) \)</h3>
<p>\( \mathrm{tr}(\mathbf{S})=s_{11}+\cdots+s_{pp}=\lambda_1+\cdots+\lambda_p \). É a base da "proporção da variância explicada" em componentes principais. Não vê correlação alguma: duas nuvens com as mesmas variâncias individuais têm o mesmo traço, não importa o formato.</p>

<div class="exemplo"><h4>Mesma variância total, volumes diferentes</h4>
<p>Três pares de variáveis, todas com variância 4, e correlação \( \rho=0,\ 0{,}8,\ 0{,}95 \): o traço é sempre 8. Mas \( |\mathbf{S}|=16(1-\rho^2)=16,\ 5{,}76,\ 1{,}56 \). Os autovalores são \( 4(1\pm\rho) \): (4, 4), (7,2; 0,8) e (7,8; 0,2).</p>
<p>Nos 4 pacientes: \( |\mathbf{S}|=6{,}67\cdot10-36=30{,}67 \) e \( \mathrm{tr}(\mathbf{S})=16{,}67 \). Os autovalores multiplicam para 30,67 e somam 16,67.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 420 150" width="420">
  <ellipse cx="70" cy="70" rx="50" ry="50" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <ellipse cx="210" cy="70" rx="67" ry="22" transform="rotate(-45 210 70)" style="fill:var(--c2);fill-opacity:.15;stroke:var(--c2);stroke-width:2"/>
  <ellipse cx="350" cy="70" rx="70" ry="11" transform="rotate(-45 350 70)" style="fill:var(--c3);fill-opacity:.15;stroke:var(--c3);stroke-width:2"/>
  <text x="38" y="140" style="fill:var(--c1);font-size:12px">ρ = 0: |S| = 16</text>
  <text x="168" y="140" style="fill:var(--c2);font-size:12px">ρ = 0,8: |S| = 5,76</text>
  <text x="306" y="140" style="fill:var(--c3);font-size:12px">ρ = 0,95: |S| = 1,56</text>
</svg>
<figcaption>Mesmas variâncias (traço = 8 nos três casos), áreas cada vez menores: a correlação "achata" a nuvem e derruba o determinante.</figcaption>
</figure>

<div class="viz" data-viz="dispersao" data-params='{"rho":0.95}'></div>

<div class="atencao"><p><b>Pegadinha:</b> as duas medidas respondem a perguntas diferentes. O traço diz "quanto há de variação, somando as variáveis" e não distingue nuvens redondas de achatadas; o determinante diz "quanto volume a nuvem ocupa" e cai a zero se uma variável é redundante. Ambos dependem da escala de medida: use \( \mathbf{R} \) se as unidades forem muito diferentes. (Ambos são simplificações: uma matriz \( p\times p \) nunca cabe inteira num número.)</p></div>

<h3>Agora em R</h3>
<pre class="r">X &lt;- cbind(sono = c(2, 4, 6, 8), atencao = c(3, 7, 4, 10))
S &lt;- cov(X)
det(S)                         # variância generalizada: 30,67
sum(diag(S))                   # variância total: 16,67
e &lt;- eigen(S)$values
prod(e); sum(e)                # mesmos valores: produto e soma dos autovalores

# iris: 4 variáveis
S4 &lt;- cov(iris[, 1:4]); R4 &lt;- cor(iris[, 1:4])
det(S4)                        # muito perto de zero
sum(diag(S4))
det(R4) * prod(diag(S4))       # |S| = |R| * produto das variâncias

# uma variável redundante zera o determinante
x1 &lt;- 1:5
X2 &lt;- cbind(x1, x2 = 2 * x1 + 1, x3 = c(2, 1, 4, 3, 6))
round(det(cov(X2)), 10)
round(eigen(cov(X2))$values, 6)   # um autovalor é zero
</pre>
<p>Compare \( |\mathbf{S}| \) de <code>iris</code> (0,0019) com os de variâncias de ordem 0,2 a 3: é muito pequeno porque as pétalas são altamente correlacionadas (\( r=0{,}96 \)). O último bloco mostra o colapso: com \( x_2=2x_1+1 \) o determinante é zero e um autovalor é zero.</p>

<div class="quiz" data-correta="1">
  <p>Duas matrizes de covariância 2×2 têm o mesmo traço. Uma tem determinante 16 e a outra 2. O que se pode dizer?</p>
  <ol><li>A segunda tem variáveis mais correlacionadas (nuvem mais achatada)</li><li>A primeira tem variâncias maiores</li><li>As duas nuvens têm o mesmo formato</li></ol>
  <div class="explica">Mesmo traço significa mesma soma de variâncias. O determinante menor indica menos "volume", ou seja, uma nuvem mais achatada, o que ocorre com correlação mais forte.</div>
</div>

<div class="sintese"><ul>
<li>Variância generalizada \( |\mathbf{S}|=\prod\lambda_i \): volume da nuvem; zero se há redundância linear exata.</li>
<li>Variância total \( \mathrm{tr}(\mathbf{S})=\sum\lambda_i \): soma das variâncias; ignora correlação.</li>
<li>\( |\mathbf{S}|=|\mathbf{R}|\prod s_{kk} \). Ambas dependem das unidades.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-13',
      titulo: 'Produtos externo e de Kronecker; estatísticas como operações matriciais',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Todas as contas do capítulo (médias, covariâncias, correlações) podem ser escritas como poucas multiplicações de matrizes. Isso é o que permite ao R calcular tudo de uma vez, e é a forma usada nas demonstrações dos próximos capítulos.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>produto interno</b> \( \mathbf{x}'\mathbf{y} \) é um <i>número</i>; o <b>produto externo</b> \( \mathbf{x}\mathbf{y}' \) é uma <i>matriz</i> \( p\times p \) de posto 1. A matriz de covariância é uma soma de produtos externos de desvios.</p></div>

<h3>Produto externo e de Kronecker</h3>
<ul>
<li><b>Externo:</b> \( \mathbf{x}\mathbf{y}'=[x_iy_k] \). Já o vimos na decomposição espectral (\( \lambda_i\mathbf{e}_i\mathbf{e}_i' \)) e vemos agora em \( \mathbf{S}=\frac1{n-1}\sum_j(\mathbf{x}_j-\bar{\mathbf{x}})(\mathbf{x}_j-\bar{\mathbf{x}})' \).</li>
<li><b>Kronecker:</b> \( \mathbf{A}\otimes\mathbf{B} \) substitui cada elemento \( a_{ik} \) de \( \mathbf{A} \) pelo bloco \( a_{ik}\mathbf{B} \). Aparece quando se empilham várias unidades: se as \( n \) linhas de \( \mathbf{X} \) são independentes com covariância \( \boldsymbol{\Sigma} \), o vetor empilhado das observações tem covariância \( \mathbf{I}_n\otimes\boldsymbol{\Sigma} \) (blocos \( \boldsymbol{\Sigma} \) na diagonal, zeros fora).</li>
</ul>

<h3>Estatísticas como operações de matrizes</h3>
<p>Seja \( \mathbf{1} \) o vetor de \( n \) uns e \( \mathbf{H}=\mathbf{I}-\tfrac1n\mathbf{1}\mathbf{1}' \) a <b>matriz de centragem</b> (\( \mathbf{H}\mathbf{X} \) subtrai de cada coluna a sua média; \( \mathbf{H} \) é simétrica e idempotente, \( \mathbf{H}\mathbf{H}=\mathbf{H} \)). Então</p>
<div class="formula">\[ \bar{\mathbf{x}}=\tfrac1n\mathbf{X}'\mathbf{1},\qquad \mathbf{S}=\tfrac1{n-1}\mathbf{X}'\mathbf{H}\mathbf{X},\qquad \mathbf{R}=\mathbf{D}^{-1/2}\mathbf{S}\mathbf{D}^{-1/2} \]</div>
<p>Do mesmo modo, os valores amostrais de uma combinação \( \mathbf{c}'\mathbf{x}_j \) têm média \( \mathbf{c}'\bar{\mathbf{x}} \) e variância \( \mathbf{c}'\mathbf{S}\mathbf{c} \), espelho exato da regra populacional da seção 5-10.</p>

<h3>Agora em R</h3>
<pre class="r">X &lt;- cbind(sono = c(2, 4, 6, 8), atencao = c(3, 7, 4, 10)); n &lt;- nrow(X)
um &lt;- rep(1, n)
t(X) %*% um / n                         # vetor de médias
H &lt;- diag(n) - tcrossprod(um) / n       # matriz de centragem (tcrossprod(um) = um um')
max(abs(H %*% H - H))                   # idempotente: ~ 0
t(X) %*% H %*% X / (n - 1)              # S = X' H X / (n-1)

# S como soma de produtos externos dos desvios
d &lt;- sweep(X, 2, colMeans(X))
Reduce("+", lapply(1:n, function(j) tcrossprod(d[j, ]))) / (n - 1)

# Kronecker: covariância de duas unidades empilhadas
Sigma &lt;- matrix(c(4, 1, 1, 2), 2)
kronecker(diag(2), Sigma)</pre>
<p>As duas versões de \( \mathbf{S} \) coincidem com <code>cov(X)</code> (6,67; 6; 10). O produto de Kronecker devolve uma matriz 4×4 com \( \boldsymbol{\Sigma} \) repetida nos dois blocos da diagonal.</p>

<div class="quiz" data-correta="2">
  <p>Se x é um vetor coluna p×1, qual a dimensão de xx' e de x'x?</p>
  <ol><li>Ambas p × p</li><li>xx' é p × p (matriz); x'x é 1 × 1 (número)</li><li>Ambas 1 × 1</li></ol>
  <div class="explica">\( \mathbf{x}'\mathbf{x} \) soma os quadrados (um número). \( \mathbf{x}\mathbf{x}' \) tem todos os produtos \( x_ix_k \), uma matriz \( p\times p \).</div>
</div>

<div class="sintese"><ul>
<li>Interno \( \mathbf{x}'\mathbf{y} \): número. Externo \( \mathbf{x}\mathbf{y}' \): matriz de posto 1.</li>
<li>\( \bar{\mathbf{x}}=\frac1n\mathbf{X}'\mathbf{1} \); \( \mathbf{S}=\frac1{n-1}\mathbf{X}'\mathbf{H}\mathbf{X} \) com \( \mathbf{H}=\mathbf{I}-\frac1n\mathbf{1}\mathbf{1}' \).</li>
<li>Kronecker \( \mathbf{I}_n\otimes\boldsymbol{\Sigma} \): covariância de \( n \) unidades independentes empilhadas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-14',
      titulo: 'Amostra aleatória multivariada: o que X̄ e S estimam',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Quando dizemos "uma amostra de \( n \) pessoas", o que garante que \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) são boas estimativas da população? A resposta está na <i>forma como a amostra foi obtida</i>.</p>

<div class="ideia"><p><b>Ideia central:</b> numa <b>amostra aleatória</b>, os \( n \) vetores \( \mathbf{X}_1,\dots,\mathbf{X}_n \) são independentes e têm a mesma distribuição, com média \( \boldsymbol{\mu} \) e covariância \( \boldsymbol{\Sigma} \). As variáveis <i>dentro</i> de cada vetor podem (e costumam) ser correlacionadas; o que precisa ser independente são as <i>linhas</i>.</p></div>

<h3>Propriedades</h3>
<div class="formula">\[ E(\bar{\mathbf{X}})=\boldsymbol{\mu},\qquad \mathrm{Cov}(\bar{\mathbf{X}})=\tfrac1n\boldsymbol{\Sigma},\qquad E(\mathbf{S})=\boldsymbol{\Sigma},\qquad E(\mathbf{S}_n)=\tfrac{n-1}{n}\boldsymbol{\Sigma} \]</div>
<ul>
<li>\( \bar{\mathbf{X}} \) é <b>não viesado</b> e fica mais preciso com \( n \) (a covariância cai como \( 1/n \)).</li>
<li>\( \mathbf{S} \) (divisor \( n-1 \)) é não viesado; \( \mathbf{S}_n \) (divisor \( n \)) subestima, em média, por \( (n-1)/n \).</li>
</ul>

<h3>Quando a amostra <i>não</i> é aleatória</h3>
<p>Se as linhas são dependentes (medidas repetidas, famílias, observações duplicadas, séries no tempo), \( \mathrm{Cov}(\bar{\mathbf{X}})\ne\boldsymbol{\Sigma}/n \) e \( \mathbf{S} \) deixa de estimar \( \boldsymbol{\Sigma} \) corretamente: as contas de erro-padrão ficam erradas, tipicamente <i>otimistas</i>.</p>
<div class="exemplo"><h4>Linhas duplicadas</h4>
<p>Imagine que, por engano, cada um dos 4 pacientes foi digitado duas vezes (\( n=8 \), mas só 4 informações). A covariância estimada da média cai de \( \mathbf{S}/4 \) (certa) para \( \mathbf{S}_{dup}/8 \), que vale só 43% dela. Os erros-padrão ficam 35% menores, mas a informação real não aumentou.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">mu &lt;- c(2, 4); Sigma &lt;- matrix(c(4, 1, 1, 2), 2); n &lt;- 10; B &lt;- 3000
set.seed(1)
Ss &lt;- replicate(B, cov(MASS::mvrnorm(n, mu, Sigma)))   # 3000 matrizes S (array 2 x 2 x B)
round(apply(Ss, c(1, 2), mean), 2)                      # média das S: perto de Sigma
round(apply(Ss, c(1, 2), mean) * (n - 1) / n, 2)        # se dividíssemos por n: viés para baixo

# amostra "não aleatória": cada paciente duas vezes
X &lt;- cbind(sono = c(2, 4, 6, 8), atencao = c(3, 7, 4, 10))
Xdup &lt;- X[rep(1:4, each = 2), ]
round(cov(X) / 4, 3)         # Cov estimada da média: correta
round(cov(Xdup) / 8, 3)      # com duplicatas: subestimada</pre>
<p>A média das 3000 matrizes \( \mathbf{S} \) é próxima de \( \begin{bmatrix}4&1\\1&2\end{bmatrix} \) (4,03; 1,04; 2,04), e com divisor \( n \) fica em torno de 3,63; 0,94; 1,84. Com as duplicatas, a covariância estimada da média cai de 1,67 para 0,71 na variância de <code>sono</code>.</p>

<div class="quiz" data-correta="3">
  <p>Qual dessas amostras viola a hipótese de "amostra aleatória" do cap. 5?</p>
  <ol><li>100 pacientes sorteados ao acaso, com 5 medidas cada, correlacionadas entre si</li><li>Medidas independentes de 30 plantas, cada uma com altura e peso</li><li>20 pacientes, cada um medido em 3 dias seguidos, tratando as 60 medidas como 60 unidades independentes</li></ol>
  <div class="explica">Medidas do mesmo paciente em dias seguidos são dependentes entre si. Tratá-las como unidades independentes subestima a incerteza. Correlação entre as <i>variáveis</i> de uma mesma unidade (opções 1 e 2) é normal e permitida.</div>
</div>

<div class="sintese"><ul>
<li>Amostra aleatória: linhas independentes e identicamente distribuídas.</li>
<li>\( E(\bar{\mathbf{X}})=\boldsymbol{\mu} \), \( \mathrm{Cov}(\bar{\mathbf{X}})=\boldsymbol{\Sigma}/n \), \( E(\mathbf{S})=\boldsymbol{\Sigma} \).</li>
<li>Dependência entre as linhas invalida os erros-padrão (subestimados).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-15',
      titulo: 'Otimização de formas quadráticas',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Qual é a direção em que uma nuvem de pontos varia mais? É o problema de achar o vetor unitário \( \mathbf{x} \) que maximiza \( \mathbf{x}'\mathbf{A}\mathbf{x} \), a variância de \( \mathbf{x}'\mathbf{X} \) quando \( \mathbf{A}=\boldsymbol{\Sigma} \). A resposta mora nos autovalores, e é o motor dos componentes principais.</p>

<div class="ideia"><p><b>Ideia central:</b> para \( \mathbf{A} \) simétrica positiva definida com autovalores \( \lambda_1\ge\cdots\ge\lambda_p \) e autovetores \( \mathbf{e}_1,\dots,\mathbf{e}_p \):</p></div>
<div class="formula">\[ \max_{\mathbf{x}\ne\mathbf{0}}\frac{\mathbf{x}'\mathbf{A}\mathbf{x}}{\mathbf{x}'\mathbf{x}}=\lambda_1\ \ (\text{em }\mathbf{x}=\mathbf{e}_1),\qquad \min_{\mathbf{x}\ne\mathbf{0}}\frac{\mathbf{x}'\mathbf{A}\mathbf{x}}{\mathbf{x}'\mathbf{x}}=\lambda_p\ \ (\text{em }\mathbf{x}=\mathbf{e}_p) \]</div>
<p>E, restringindo-se a vetores perpendiculares a \( \mathbf{e}_1,\dots,\mathbf{e}_k \), o máximo é \( \lambda_{k+1} \). O quociente \( \mathbf{x}'\mathbf{A}\mathbf{x}/\mathbf{x}'\mathbf{x} \) é chamado <b>quociente de Rayleigh</b>; restringir ao comprimento 1 equivale a olhar a "esfera unitária".</p>

<p><b>Por quê?</b> Na base dos autovetores, com \( y_i=\mathbf{e}_i'\mathbf{x} \): \( \mathbf{x}'\mathbf{A}\mathbf{x}=\sum\lambda_iy_i^2\le\lambda_1\sum y_i^2=\lambda_1\mathbf{x}'\mathbf{x} \), com igualdade quando todo o peso fica em \( y_1 \).</p>

<p>Outro resultado útil (\( \mathbf{B} \) positiva definida, \( \mathbf{d} \) fixo): \( \max_{\mathbf{x}\ne\mathbf{0}}\dfrac{(\mathbf{x}'\mathbf{d})^2}{\mathbf{x}'\mathbf{B}\mathbf{x}}=\mathbf{d}'\mathbf{B}^{-1}\mathbf{d} \), atingido em \( \mathbf{x}\propto\mathbf{B}^{-1}\mathbf{d} \). É ele que liga o \( T^2 \) aos intervalos simultâneos no capítulo 7.</p>

<div class="exemplo"><h4>\( \mathbf{A}=\begin{bmatrix}5&2\\2&2\end{bmatrix} \)</h4>
<p>Para \( \mathbf{x}=(\cos\theta,\sin\theta) \): \( q(\theta)=5\cos^2\theta+4\cos\theta\sin\theta+2\sin^2\theta \). O gráfico mostra que \( q \) oscila entre 1 e 6 (os autovalores): o máximo, 6, ocorre em \( \theta=\arctan(1/2)\approx26{,}6^\circ \), exatamente a direção de \( \mathbf{e}_1=(2,1)/\sqrt5 \).</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":["5*cos(x)^2+4*cos(x)*sin(x)+2*sin(x)^2"],"x":[0,3.1416],"y":[0,7],"rotulos":["q(θ)"],"xl":"ângulo θ (rad)","yl":"forma quadrática","titulo":"Quociente de Rayleigh"}'></div>

<h3>Agora em R</h3>
<pre class="r">A &lt;- matrix(c(5, 2, 2, 2), 2)
th &lt;- seq(0, pi, length.out = 361)                   # direções de 0 a 180 graus
q &lt;- sapply(th, function(t) { x &lt;- c(cos(t), sin(t)); drop(t(x) %*% A %*% x) })
c(maximo = max(q), minimo = min(q))                  # ~ 6 e 1: os autovalores
th[which.max(q)] * 180 / pi                          # ângulo do máximo, em graus
atan(1 / 2) * 180 / pi                               # direção de e1 = (2,1)/sqrt(5)

# (x'd)^2 / x'Bx: máximo = d' B^-1 d
B &lt;- matrix(c(4, 1, 1, 2), 2); d &lt;- c(1, 2)
r &lt;- sapply(th, function(t) { x &lt;- c(cos(t), sin(t)); sum(x * d)^2 / drop(t(x) %*% B %*% x) })
c(maximo_numerico = max(r), formula = drop(t(d) %*% solve(B) %*% d))</pre>
<p>O máximo numérico é 6 (por 361 direções, 5,999994), o mínimo 1, e o ângulo do máximo (26,5°) bate com \( \arctan(1/2)=26{,}57^\circ \). Na segunda parte, os dois valores são 2.</p>

<div class="quiz" data-correta="1">
  <p>Uma matriz de covariância tem autovalores 9, 4 e 1. Qual a maior variância possível de uma combinação linear \( \mathbf{a}'\mathbf{X} \) com \( \mathbf{a}'\mathbf{a}=1 \)?</p>
  <ol><li>9, quando \( \mathbf{a} \) é o autovetor do maior autovalor</li><li>14, a soma dos autovalores</li><li>1</li></ol>
  <div class="explica">\( \mathrm{Var}(\mathbf{a}'\mathbf{X})=\mathbf{a}'\boldsymbol{\Sigma}\mathbf{a}\le\lambda_1=9 \). A soma (14) é a variância <i>total</i>, repartida entre as direções.</div>
</div>

<div class="sintese"><ul>
<li>\( \max\ \mathbf{x}'\mathbf{A}\mathbf{x}/\mathbf{x}'\mathbf{x}=\lambda_1 \) em \( \mathbf{e}_1 \); mínimo \( \lambda_p \) em \( \mathbf{e}_p \).</li>
<li>Direção de maior variância = autovetor de maior autovalor (base dos componentes principais).</li>
<li>\( \max(\mathbf{x}'\mathbf{d})^2/\mathbf{x}'\mathbf{B}\mathbf{x}=\mathbf{d}'\mathbf{B}^{-1}\mathbf{d} \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-16',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Os de 1 a 7 são de cálculo (faça no papel e depois confira no R, se quiser). Os de 8 a 10 são em R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Sejam \( \mathbf{x}=(1,2,2)' \), \( \mathbf{y}=(2,-2,1)' \) e \( \mathbf{w}=(3,0,3)' \). (a) Calcule o comprimento de \( \mathbf{x} \) e de \( \mathbf{y} \). (b) Qual é o ângulo entre \( \mathbf{x} \) e \( \mathbf{y} \)? (c) Projete \( \mathbf{w} \) sobre \( \mathbf{x} \).</p>
  <details><summary>Dica</summary><p>Comece por \( \mathbf{x}'\mathbf{y} \): se der zero, o ângulo já está respondido.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( L_{\mathbf{x}}=\sqrt{1+4+4}=3 \); \( L_{\mathbf{y}}=\sqrt{4+4+1}=3 \).</p>
  <p>(b) \( \mathbf{x}'\mathbf{y}=2-4+2=0 \), então \( \cos\theta=0 \) e \( \theta=90^\circ \): são ortogonais.</p>
  <p>(c) \( \mathbf{x}'\mathbf{w}=3+0+6=9 \) e \( \mathbf{x}'\mathbf{x}=9 \), então a projeção é \( (9/9)\mathbf{x}=(1,2,2)' \). O resíduo \( (2,-2,1)' \) é, curiosamente, o próprio \( \mathbf{y} \), perpendicular a \( \mathbf{x} \).</p>
  <p><b>Resposta:</b> 3 e 3; 90°; \( (1,2,2)' \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Três pessoas têm \( X_1=(1,2,3) \) e \( X_2=(2,6,1) \). Calcule \( \bar{\mathbf{x}} \), \( \mathbf{S} \) e \( r_{12} \).</p>
  <details><summary>Dica</summary><p>Médias: 2 e 3. Desvios de \( X_1 \): \( (-1,0,1) \); de \( X_2 \): \( (-1,3,-2) \). Divida por \( n-1=2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( s_{11}=(1+0+1)/2=1 \); \( s_{22}=(1+9+4)/2=7 \); \( s_{12}=((-1)(-1)+0\cdot3+1\cdot(-2))/2=(1-2)/2=-0{,}5 \).</p>
  <p>\( r_{12}=-0{,}5/(\sqrt1\sqrt7)=-0{,}189 \).</p>
  <p><b>Resposta:</b> \( \bar{\mathbf{x}}=(2,3)' \); \( \mathbf{S}=\begin{bmatrix}1&-0{,}5\\-0{,}5&7\end{bmatrix} \); \( r_{12}\approx-0{,}19 \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Dada \( \mathbf{S}=\begin{bmatrix}9&6\\6&16\end{bmatrix} \): (a) ache \( \mathbf{R} \). (b) Se \( X_1 \) passar a ser medida numa unidade 10 vezes menor (valores multiplicados por 10), como ficam \( \mathbf{S} \) e \( r_{12} \)?</p>
  <details><summary>Dica</summary><p>Multiplicar \( X_1 \) por 10 multiplica \( s_{11} \) por 100 e \( s_{12} \) por 10.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( r_{12}=6/(3\cdot4)=0{,}5 \), então \( \mathbf{R}=\begin{bmatrix}1&0{,}5\\0{,}5&1\end{bmatrix} \).</p>
  <p>(b) \( s_{11}=900 \), \( s_{12}=60 \), \( s_{22}=16 \). Nova correlação: \( 60/(30\cdot4)=0{,}5 \), a mesma.</p>
  <p><b>Resposta:</b> a covariância muda com a unidade; a correlação não.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Seja \( \mathbf{A}=\begin{bmatrix}3&1\\1&3\end{bmatrix} \). Ache autovalores e autovetores normalizados, escreva a decomposição espectral e diga se \( \mathbf{A} \) é positiva definida.</p>
  <details><summary>Dica</summary><p>\( |\mathbf{A}-\lambda\mathbf{I}|=(3-\lambda)^2-1 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( (3-\lambda)^2=1\Rightarrow\lambda=4 \) ou \( \lambda=2 \). Para \( \lambda=4 \): \( -x+y=0\Rightarrow\mathbf{e}_1=(1,1)/\sqrt2 \). Para \( \lambda=2 \): \( x+y=0\Rightarrow\mathbf{e}_2=(1,-1)/\sqrt2 \).</p>
  <p>\( \mathbf{A}=4\cdot\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}+2\cdot\tfrac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}=\begin{bmatrix}2&2\\2&2\end{bmatrix}+\begin{bmatrix}1&-1\\-1&1\end{bmatrix} \) ✓. Conferência: \( |\mathbf{A}|=8=4\cdot2 \), \( \mathrm{tr}=6=4+2 \).</p>
  <p><b>Resposta:</b> \( \lambda=4,2 \); \( \mathbf{e}_1=(1,1)/\sqrt2 \), \( \mathbf{e}_2=(1,-1)/\sqrt2 \); sim, é positiva definida (ambos \( \lambda>0 \)).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Para \( \mathbf{A}=\begin{bmatrix}5&4\\4&5\end{bmatrix} \), ache \( \mathbf{A}^{1/2} \) e \( \mathbf{A}^{-1/2} \).</p>
  <details><summary>Dica</summary><p>Os autovetores são \( (1,1)/\sqrt2 \) e \( (1,-1)/\sqrt2 \), como no exercício 4. Descubra os autovalores.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( (5-\lambda)^2=16\Rightarrow\lambda=9 \) ou \( 1 \). Então \( \mathbf{A}^{1/2}=3\cdot\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}+1\cdot\tfrac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}=\begin{bmatrix}2&1\\1&2\end{bmatrix} \).</p>
  <p>Teste: \( \begin{bmatrix}2&1\\1&2\end{bmatrix}^2=\begin{bmatrix}5&4\\4&5\end{bmatrix} \) ✓.</p>
  <p>\( \mathbf{A}^{-1/2} \) usa \( 1/3 \) e \( 1 \): é a inversa de \( \mathbf{A}^{1/2} \), isto é, \( \tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix} \).</p>
  <p><b>Resposta:</b> \( \mathbf{A}^{1/2}=\begin{bmatrix}2&1\\1&2\end{bmatrix} \); \( \mathbf{A}^{-1/2}=\tfrac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix} \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Seja \( \boldsymbol{\mu}=(1,2,3)' \) e \( \boldsymbol{\Sigma}=\begin{bmatrix}4&1&0\\1&9&3\\0&3&16\end{bmatrix} \). Para \( Y=X_1-X_2+2X_3 \): (a) ache \( E(Y) \) e \( \mathrm{Var}(Y) \). (b) Qual é \( \mathrm{Cov}(Y,X_1) \)?</p>
  <details><summary>Dica</summary><p>\( \mathbf{c}=(1,-1,2)' \). Calcule primeiro \( \boldsymbol{\Sigma}\mathbf{c} \): ele serve para as duas perguntas.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( E(Y)=\mathbf{c}'\boldsymbol{\mu}=1-2+6=5 \). \( \boldsymbol{\Sigma}\mathbf{c}=(4-1+0,\ 1-9+6,\ 0-3+32)'=(3,-2,29)' \), então \( \mathrm{Var}(Y)=\mathbf{c}'\boldsymbol{\Sigma}\mathbf{c}=3+2+58=63 \).</p>
  <p>(b) \( \mathrm{Cov}(\mathbf{c}'\mathbf{X},\mathbf{b}'\mathbf{X})=\mathbf{b}'\boldsymbol{\Sigma}\mathbf{c} \) com \( \mathbf{b}=(1,0,0)' \): é o primeiro elemento de \( \boldsymbol{\Sigma}\mathbf{c} \), isto é, 3.</p>
  <p><b>Resposta:</b> \( E(Y)=5 \); \( \mathrm{Var}(Y)=63 \); \( \mathrm{Cov}(Y,X_1)=3 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Duas variáveis têm variância 4 cada e correlação 0,5. Calcule \( |\mathbf{S}| \), \( \mathrm{tr}(\mathbf{S}) \) e os autovalores. Compare com o caso de correlação zero.</p>
  <details><summary>Dica</summary><p>\( s_{12}=r\cdot2\cdot2=2 \). Os autovalores de uma matriz com diagonal \( a \) e fora da diagonal \( b \) são \( a\pm b \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \mathbf{S}=\begin{bmatrix}4&2\\2&4\end{bmatrix} \): \( |\mathbf{S}|=16-4=12=16(1-0{,}25) \); \( \mathrm{tr}=8 \); autovalores \( 6 \) e \( 2 \) (produto 12, soma 8).</p>
  <p>Com \( r=0 \): \( |\mathbf{S}|=16 \), \( \mathrm{tr}=8 \), autovalores (4, 4).</p>
  <p><b>Resposta:</b> mesmo traço (8); o determinante cai de 16 para 12 pela correlação, e a nuvem fica mais alongada (autovalores 6 e 2 em vez de 4 e 4).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>8. (R)</b> Para <code>mpg</code>, <code>hp</code> e <code>wt</code> de <code>mtcars</code>, calcule o vetor de médias, \( \mathbf{S} \) e \( \mathbf{R} \). Qual par é mais fortemente correlacionado? Por que \( \mathbf{R} \) é melhor que \( \mathbf{S} \) para comparar pares?</p>
  <details><summary>Dica</summary><p>Use <code>colMeans</code>, <code>cov</code>, <code>cor</code>. Observe a ordem de grandeza de <code>var(hp)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Selecionamos as três colunas e aplicamos as funções de resumo. As covariâncias estão em unidades diferentes (mpg × hp, mpg × wt...), então não são comparáveis entre si. As correlações não têm unidade.</p>
  <pre class="r">M &lt;- mtcars[, c("mpg", "hp", "wt")]
round(colMeans(M), 2)
round(cov(M), 1)    # var(hp) = 4701 domina: unidades diferentes
round(cor(M), 3)    # sem unidade, comparável</pre>
  <p><b>Resposta:</b> médias 20,09, 146,69 e 3,22. O par mais forte é <code>mpg</code>–<code>wt</code> (\( r=-0{,}868 \)), negativo: carros mais pesados rendem menos. \( \mathbf{R} \) permite comparar pares porque remove as unidades; em \( \mathbf{S} \), a covariância de <code>hp</code> com qualquer coisa fica enorme só porque <code>hp</code> tem escala grande.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Para as 50 flores de <code>iris</code> da espécie <i>setosa</i> (4 variáveis), calcule a distância euclidiana ao vetor de médias e a distância de Mahalanobis ao quadrado da flor 1. Qual flor é a mais atípica pela distância de Mahalanobis?</p>
  <details><summary>Dica</summary><p><code>mahalanobis(x, center, cov)</code> aceita uma matriz inteira e devolve um valor por linha.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Calculamos o centro e a covariância de <i>setosa</i>, aplicamos <code>mahalanobis()</code> às 50 linhas e pegamos o máximo.</p>
  <pre class="r">set &lt;- as.matrix(iris[iris$Species == "setosa", 1:4])
mu &lt;- colMeans(set); S &lt;- cov(set)

sqrt(sum((set[1, ] - mu)^2))             # euclidiana da flor 1
mahalanobis(set[1, ], mu, S)             # d^2 estatístico da flor 1

dm &lt;- mahalanobis(set, mu, S)
round(sort(dm, decreasing = TRUE)[1:3], 2)   # as três mais atípicas
which.max(dm)                                # índice da mais atípica</pre>
  <p><b>Resposta:</b> a flor 1 está perto do centro (euclidiana 0,14; \( d^2=0{,}45 \)). A mais atípica é a flor 42, com \( d^2=12{,}33 \), seguida pelas 44 (12,31) e 23 (11,04).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Para as flores <i>setosa</i>, construa \( \mathbf{S}^{-1/2} \) pela decomposição espectral e branqueie os dados: \( \mathbf{z}_j=\mathbf{S}^{-1/2}(\mathbf{x}_j-\bar{\mathbf{x}}) \). Verifique que \( \mathrm{cov}(\mathbf{Z})=\mathbf{I} \) e que \( \sum_k z_{jk}^2 \) é igual à distância de Mahalanobis ao quadrado.</p>
  <details><summary>Dica</summary><p>Use <code>eigen(S)</code> e monte <code>E %*% diag(1/sqrt(valores)) %*% t(E)</code>. Para centrar, <code>sweep(X, 2, mu)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Raciocínio: \( \mathrm{Cov}(\mathbf{Z})=\mathbf{S}^{-1/2}\mathbf{S}\mathbf{S}^{-1/2}=\mathbf{I} \) <i>exatamente</i> (aqui usamos a covariância amostral, então a identidade vale a menos de erro numérico). E \( \mathbf{z}'\mathbf{z}=(\mathbf{x}-\bar{\mathbf{x}})'\mathbf{S}^{-1/2}\mathbf{S}^{-1/2}(\mathbf{x}-\bar{\mathbf{x}})=(\mathbf{x}-\bar{\mathbf{x}})'\mathbf{S}^{-1}(\mathbf{x}-\bar{\mathbf{x}}) \).</p>
  <pre class="r">X &lt;- as.matrix(iris[iris$Species == "setosa", 1:4])
mu &lt;- colMeans(X); S &lt;- cov(X)
e &lt;- eigen(S)
Sm12 &lt;- e$vectors %*% diag(1 / sqrt(e$values)) %*% t(e$vectors)   # S^(-1/2)
Z &lt;- sweep(X, 2, mu) %*% Sm12            # S^(-1/2) é simétrica: x' S^(-1/2) por linha
round(cov(Z), 6)                         # identidade
max(abs(unname(rowSums(Z^2)) - unname(mahalanobis(X, mu, S))))   # ~ 0</pre>
  <p><b>Resposta:</b> a covariância de \( \mathbf{Z} \) é a identidade e a soma dos quadrados de cada linha de \( \mathbf{Z} \) coincide com \( d^2 \) (diferença da ordem de 1e-14).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-17',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<table>
<tr><th>Ideia</th><th>Fórmula / definição</th><th>Em R</th></tr>
<tr><td>Matriz de dados</td><td>\( \mathbf{X}_{n\times p} \): linhas = unidades, colunas = variáveis</td><td><code>as.matrix</code>, <code>dim</code></td></tr>
<tr><td>Vetor de médias</td><td>\( \bar{\mathbf{x}}=(\bar x_1,\dots,\bar x_p)' \)</td><td><code>colMeans(X)</code></td></tr>
<tr><td>Covariância amostral</td><td>\( s_{ik}=\frac1{n-1}\sum_j(x_{ji}-\bar x_i)(x_{jk}-\bar x_k) \)</td><td><code>cov(X)</code></td></tr>
<tr><td>Correlação</td><td>\( r_{ik}=s_{ik}/\sqrt{s_{ii}s_{kk}} \); \( \mathbf{S}=\mathbf{D}^{1/2}\mathbf{R}\mathbf{D}^{1/2} \)</td><td><code>cor(X)</code></td></tr>
<tr><td>Gráficos</td><td>matriz de dispersão, perfis, estrelas, faces</td><td><code>pairs</code>, <code>MASS::parcoord</code>, <code>stars</code></td></tr>
<tr><td>Distância estatística</td><td>\( d^2=(\mathbf{x}-\mathbf{y})'\mathbf{S}^{-1}(\mathbf{x}-\mathbf{y}) \); euclidiana se \( \mathbf{S}=\mathbf{I} \)</td><td><code>mahalanobis(x, mu, S)</code> (devolve \( d^2 \))</td></tr>
<tr><td>Produto interno, ângulo</td><td>\( \mathbf{x}'\mathbf{y} \); \( \cos\theta=\frac{\mathbf{x}'\mathbf{y}}{L_{\mathbf{x}}L_{\mathbf{y}}} \); projeção \( \frac{\mathbf{x}'\mathbf{y}}{\mathbf{x}'\mathbf{x}}\mathbf{x} \)</td><td><code>sum(x*y)</code>, <code>crossprod</code></td></tr>
<tr><td>Positiva definida</td><td>\( \mathbf{x}'\mathbf{A}\mathbf{x}>0 \) para \( \mathbf{x}\ne\mathbf{0} \) \( \Leftrightarrow \) todo \( \lambda_i>0 \)</td><td><code>eigen(A)$values</code></td></tr>
<tr><td>Autovalor, autovetor</td><td>\( \mathbf{A}\mathbf{e}=\lambda\mathbf{e} \); \( |\mathbf{A}|=\prod\lambda_i \); \( \mathrm{tr}=\sum\lambda_i \)</td><td><code>eigen(A)</code>, <code>det</code>, <code>diag</code></td></tr>
<tr><td>Decomposição espectral</td><td>\( \mathbf{A}=\mathbf{E}\boldsymbol{\Lambda}\mathbf{E}'=\sum\lambda_i\mathbf{e}_i\mathbf{e}_i' \)</td><td><code>E %*% diag(L) %*% t(E)</code></td></tr>
<tr><td>Raiz de matriz</td><td>\( \mathbf{A}^{1/2}=\mathbf{E}\boldsymbol{\Lambda}^{1/2}\mathbf{E}' \); \( \mathbf{A}^{-1/2} \) com \( \lambda^{-1/2} \)</td><td><code>E %*% diag(sqrt(L)) %*% t(E)</code></td></tr>
<tr><td>Combinações lineares</td><td>\( E(\mathbf{c}'\mathbf{X})=\mathbf{c}'\boldsymbol{\mu} \); \( \mathrm{Var}=\mathbf{c}'\boldsymbol{\Sigma}\mathbf{c} \); \( \mathrm{Cov}(\mathbf{A}\mathbf{X})=\mathbf{A}\boldsymbol{\Sigma}\mathbf{A}' \)</td><td><code>t(c) %*% Sigma %*% c</code></td></tr>
<tr><td>Geometria amostral</td><td>\( \|\mathbf{d}_k\|^2=(n-1)s_{kk} \); \( \cos\theta_{ik}=r_{ik} \)</td><td><code>sweep</code>, <code>acos</code></td></tr>
<tr><td>Produtos e operações</td><td>\( \mathbf{x}\mathbf{y}' \) (externo); \( \mathbf{S}=\frac1{n-1}\mathbf{X}'\mathbf{H}\mathbf{X} \); \( \mathbf{I}\otimes\boldsymbol{\Sigma} \)</td><td><code>tcrossprod</code>, <code>kronecker</code></td></tr>
<tr><td>Amostra aleatória</td><td>\( E(\bar{\mathbf{X}})=\boldsymbol{\mu} \); \( \mathrm{Cov}(\bar{\mathbf{X}})=\boldsymbol{\Sigma}/n \); \( E(\mathbf{S})=\boldsymbol{\Sigma} \)</td><td><code>replicate</code></td></tr>
<tr><td>Otimização</td><td>\( \max\mathbf{x}'\mathbf{A}\mathbf{x}/\mathbf{x}'\mathbf{x}=\lambda_1 \) em \( \mathbf{e}_1 \)</td><td><code>eigen</code></td></tr>
<tr><td>Variância generalizada</td><td>\( |\mathbf{S}|=\prod\lambda_i=|\mathbf{R}|\prod s_{kk} \)</td><td><code>det(S)</code></td></tr>
<tr><td>Variância total</td><td>\( \mathrm{tr}(\mathbf{S})=\sum s_{kk} \)</td><td><code>sum(diag(S))</code></td></tr>
</table>

<div class="ideia"><p><b>O que levar para o capítulo 6:</b> a matriz \( \boldsymbol{\Sigma}^{-1} \) define a "régua" que mede distâncias; a decomposição espectral dá os eixos das elipses; e \( d^2 \) vai ganhar uma distribuição (qui-quadrado) quando os dados forem normais multivariados.</p></div>

<p><b>Referência:</b> Johnson, R. A.; Wichern, D. W. (2007). <i>Applied Multivariate Statistical Analysis</i>, 6.ª ed., caps. 1 a 3. Pearson.</p>
`,
    },
  ],
});
