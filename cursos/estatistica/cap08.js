registrarCapitulo('estatistica', {
  n: 8,
  titulo: 'MANOVA: análise de variância multivariada',
  objetivos: [
    'Entender o modelo linear geral multivariado e quando usá-lo no lugar de vários testes univariados',
    'Comparar medidas pareadas, medidas repetidas (matriz de contraste) e dois vetores de médias com o T² de Hotelling',
    'Decompor a variação total em B + W e interpretar as quatro estatísticas da MANOVA (Wilks, Pillai, Hotelling-Lawley, Roy)',
    'Checar premissas (normalidade multivariada, M de Box) e construir intervalos simultâneos',
    'Analisar delineamentos de dois fatores, gráficos de perfis e o tamanho de efeito multivariado',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '8-1',
      titulo: 'Do univariado ao multivariado: por que MANOVA?',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Um agrônomo testa dois adubos e mede, em cada planta, a <b>altura</b> e a <b>biomassa</b>. O caminho mais comum é fazer dois testes t, um por variável. Funciona? Às vezes. Mas ele joga fora uma informação preciosa: <b>altura e biomassa andam juntas</b> dentro de cada planta. Este capítulo mostra como usar essa informação.</p>

<div class="ideia"><p><b>Ideia central:</b> o modelo linear geral (GLM) multivariado é o mesmo modelo da ANOVA e da regressão, só que com <b>várias variáveis dependentes ao mesmo tempo</b> e com erros que podem ser correlacionados entre si. O teste é feito sobre o <b>vetor</b> de médias, não sobre cada média isolada.</p></div>

<h3>Vocabulário e notação do capítulo</h3>
<ul>
<li><b>Variável dependente (VD)</b>: o que você mede como resposta (altura, biomassa). Também chamada de desfecho ou <i>measure</i>. Aqui há \( p \) delas.</li>
<li><b>Fator</b>: variável independente nominal (tipo de adubo). Tem \( g \) níveis ou grupos.</li>
<li><b>Covariável</b>: variável independente intervalar (idade, dose).</li>
<li>\( q \): número de <b>condições medidas na mesma unidade</b> (por exemplo, antes e depois, \( q=2 \)).</li>
</ul>
<p>Em forma matricial, com \( n \) unidades experimentais:</p>
<div class="formula">\[ \mathbf{Y}_{(n\times p)}=\mathbf{X}_{(n\times m)}\,\mathbf{B}_{(m\times p)}+\mathbf{E}_{(n\times p)},\qquad \text{cada linha de }\mathbf{E}\sim N_p(\mathbf{0},\boldsymbol{\Sigma}) \]</div>
<p>\( \mathbf{X} \) é a matriz de delineamento (fatores e covariáveis), \( \mathbf{B} \) guarda os efeitos e \( \boldsymbol{\Sigma} \) é a matriz de covariância dos erros, a mesma para todas as unidades. Se \( p=1 \) voltamos ao modelo univariado.</p>

<h3>Qual teste para qual delineamento</h3>
<table>
<tr><th>Situação</th><th>\( p \)</th><th>Teste multivariado</th><th>Seção</th></tr>
<tr><td>Uma amostra contra um vetor de referência</td><td>≥ 2</td><td>\( T^2 \) de Hotelling (cap. 7)</td><td>—</td></tr>
<tr><td>Mesmas unidades, 2 condições</td><td>≥ 1</td><td>\( T^2 \) sobre as diferenças</td><td>8-2</td></tr>
<tr><td>Mesmas unidades, \( q \) condições</td><td>≥ 1</td><td>\( T^2 \) com matriz de contraste</td><td>8-3</td></tr>
<tr><td>2 grupos independentes</td><td>≥ 2</td><td>\( T^2 \) com covariância combinada</td><td>8-4, 8-5</td></tr>
<tr><td>\( g\ge 3 \) grupos independentes</td><td>≥ 2</td><td>MANOVA de um fator</td><td>8-6 a 8-9</td></tr>
<tr><td>Dois fatores cruzados</td><td>≥ 2</td><td>MANOVA de dois fatores</td><td>8-10</td></tr>
<tr><td>Preditores intervalares</td><td>≥ 2</td><td>regressão multivariada</td><td>cap. 9</td></tr>
</table>

<h3>Por que não fazer \( p \) testes univariados?</h3>
<ol>
<li><b>Erro tipo I inflado.</b> Com \( p \) testes independentes a \( \alpha=0{,}05 \), a chance de pelo menos um falso positivo é \( 1-0{,}95^{p} \). Com \( p=5 \) já é 22,6%.</li>
<li><b>Ignora a correlação.</b> Se as respostas são correlacionadas, uma diferença que "vai contra" essa correlação é grande no espaço conjunto mesmo sendo pequena em cada eixo.</li>
<li><b>Perde poder</b> justamente nos casos em que cada variável sozinha mostra só uma diferença tímida.</li>
</ol>

<figure class="diagrama">
<svg viewBox="0 0 380 270" width="380" role="img" aria-label="Dois grupos que se sobrepõem em cada eixo mas se separam no plano">
  <line x1="50" y1="220" x2="360" y2="220" style="stroke:currentColor"/>
  <line x1="50" y1="220" x2="50" y2="20" style="stroke:currentColor"/>
  <text x="330" y="240" style="fill:currentColor;font-size:12px">y₁</text>
  <text x="30" y="30" style="fill:currentColor;font-size:12px">y₂</text>
  <ellipse cx="170" cy="135" rx="70" ry="22" transform="rotate(-45 170 135)" style="fill:var(--c1);fill-opacity:.25;stroke:var(--c1)"/>
  <ellipse cx="225" cy="95" rx="70" ry="22" transform="rotate(-45 225 95)" style="fill:var(--c2);fill-opacity:.25;stroke:var(--c2)"/>
  <text x="105" y="190" style="fill:var(--c1);font-weight:700;font-size:13px">A</text>
  <text x="275" y="55" style="fill:var(--c2);font-weight:700;font-size:13px">B</text>
  <path d="M105 218 Q165 150 215 218" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <path d="M150 218 Q210 150 262 218" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <path d="M48 160 Q 5 130 48 90" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <path d="M48 140 Q 15 105 48 60" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <text x="190" y="262" style="fill:var(--muted);font-size:11px">projeção em y₁: curvas se sobrepõem muito</text>
</svg>
<figcaption>Cada nuvem é inclinada (as variáveis são correlacionadas). Projetadas em cada eixo, as duas curvas se misturam. No plano, as nuvens quase não se tocam.</figcaption>
</figure>

<p>A correlação dentro dos grupos é o que dá a forma da nuvem. Mexa no controle e veja como ela muda:</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.85}'></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="MASS"># gera dois grupos de 25 plantas com correlação 0,85 entre y1 e y2
library(MASS)
set.seed(25)
S &lt;- matrix(c(1, .85, .85, 1), 2)
g1 &lt;- mvrnorm(25, c(0, 0), S)
g2 &lt;- mvrnorm(25, c(.55, -.55), S)   # no grupo B, y1 sobe e y2 desce
Y &lt;- rbind(g1, g2); colnames(Y) &lt;- c("y1", "y2")
grupo &lt;- factor(rep(c("A", "B"), each = 25))

# dois testes t, um por variável
t.test(Y[, 1] ~ grupo)$p.value
t.test(Y[, 2] ~ grupo)$p.value

# um único teste sobre o vetor (y1, y2)
summary(manova(Y ~ grupo), test = "Wilks")

# a nuvem conjunta
plot(Y, col = ifelse(grupo == "A", "steelblue", "tomato"), pch = 19)</pre>
<p>Observe: nenhum dos testes t é significativo a 5% (p ≈ 0,14 e 0,08), mas o teste multivariado dá p da ordem de \( 10^{-8} \). O gráfico mostra por quê: as duas nuvens ficam em lados opostos da diagonal.</p>

<div class="quiz" data-correta="2">
  <p>Duas respostas têm correlação positiva forte dentro dos grupos. Em qual situação o teste multivariado tende a ganhar mais do que os testes univariados?</p>
  <ol><li>Quando os grupos diferem na mesma direção da correlação (as duas variáveis sobem juntas)</li><li>Quando os grupos diferem na direção contrária à da correlação (uma sobe e a outra desce)</li><li>Quando as variáveis são independentes</li></ol>
  <div class="explica">A correlação alonga a nuvem ao longo da diagonal. Uma diferença na direção "estreita" (contra a diagonal) é grande em relação à variação naquela direção, mas fica escondida nas projeções univariadas.</div>
</div>

<div class="sintese"><ul>
<li>GLM multivariado: \( \mathbf{Y}=\mathbf{X}\mathbf{B}+\mathbf{E} \), com \( p \) respostas e covariância de erro \( \boldsymbol{\Sigma} \).</li>
<li>O delineamento (pareado, \( g \) grupos, dois fatores…) decide o teste.</li>
<li>Vários testes univariados inflam o erro tipo I e ignoram a correlação entre respostas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-2',
      titulo: 'Comparações pareadas multivariadas',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Dez pacientes fazem um programa de exercícios. Medimos a <b>frequência cardíaca</b> (FC) e a <b>pressão sistólica</b> (PAS) antes e depois. Cada paciente é seu próprio controle. Como testar se o programa mudou o <i>par</i> de medidas?</p>

<div class="ideia"><p><b>Ideia central:</b> em dados pareados, subtraia as duas condições dentro de cada unidade. As diferenças formam uma única amostra de vetores, e o problema vira o teste de uma amostra do capítulo 7.</p></div>

<h3>O modelo</h3>
<p>Para a unidade \( j \), seja \( \mathbf{d}_j=\mathbf{x}_{1j}-\mathbf{x}_{2j} \) o vetor (\( p\times1 \)) de diferenças. Premissas:</p>
<ul>
<li>os pares \( j=1,\dots,n \) são independentes entre si;</li>
<li>\( \mathbf{d}_j\sim N_p(\boldsymbol{\delta},\boldsymbol{\Sigma}_d) \): as diferenças são multinormais (com \( n \) grande, basta o teorema central do limite).</li>
</ul>
<p>A hipótese nula é "nenhuma mudança": \( H_0:\boldsymbol{\delta}=\mathbf{0} \). Com \( \bar{\mathbf{d}} \) a média e \( \mathbf{S}_d \) a covariância amostral das diferenças:</p>
<div class="formula">\[ T^2=n\,\bar{\mathbf{d}}^{\prime}\,\mathbf{S}_d^{-1}\,\bar{\mathbf{d}}\qquad\text{e}\qquad \frac{n-p}{p\,(n-1)}\,T^2\;\sim\;F_{p,\;n-p}\ \text{ sob }H_0 \]</div>
<p>Leia \( T^2 \) como o <b>quadrado da distância estatística</b> (de Mahalanobis, cap. 6) entre a média das diferenças e a origem, medida em unidades de erro-padrão. Quanto mais longe de zero, mais forte a evidência.</p>

<div class="exemplo"><h4>Exemplo: FC e PAS em 10 pacientes</h4>
<p>As diferenças (depois − antes) têm média \( \bar{\mathbf{d}}=(-5{,}1;\,-3{,}6)^{\prime} \) e</p>
\[ \mathbf{S}_d=\begin{pmatrix}6{,}77&7{,}60\\7{,}60&10{,}27\end{pmatrix}. \]
<p>O cálculo dá \( T^2=64{,}6 \). Com \( n=10 \) e \( p=2 \): \( F=\tfrac{8}{2\cdot 9}\cdot 64{,}6=28{,}7 \) com 2 e 8 graus de liberdade, \( p=0{,}0002 \). Rejeitamos \( H_0 \): o programa mudou o par (FC, PAS).</p></div>

<h3>Quais componentes mudaram? Intervalos simultâneos</h3>
<p>Rejeitado \( H_0 \), queremos saber onde. Para cada variável \( i \), um intervalo para \( \delta_i \) que valha <b>ao mesmo tempo</b> para todas (confiança conjunta de \( 1-\alpha \)):</p>
<div class="formula">\[ \bar d_i\;\pm\;\sqrt{\frac{p(n-1)}{n-p}\,F_{p,\,n-p}(\alpha)}\;\sqrt{\frac{s_{d,ii}}{n}} \]</div>
<p>Uma alternativa, quando só interessam as \( p \) médias, é o intervalo de <b>Bonferroni</b>: \( \bar d_i\pm t_{n-1}\!\left(\tfrac{\alpha}{2p}\right)\sqrt{s_{d,ii}/n} \). Ele costuma ser mais curto quando \( p \) é pequeno. O intervalo \( T^2 \) tem a vantagem de valer para <i>qualquer</i> combinação linear das médias, mesmo escolhida depois de olhar os dados.</p>

<table>
<tr><th>Variável</th><th>IC 95% univariado (sem correção)</th><th>IC Bonferroni</th><th>IC simultâneo \( T^2 \)</th></tr>
<tr><td>FC</td><td>(−6,96; −3,24)</td><td>(−7,31; −2,89)</td><td>(−7,71; −2,49)</td></tr>
<tr><td>PAS</td><td>(−5,89; −1,31)</td><td>(−6,32; −0,88)</td><td>(−6,81; −0,39)</td></tr>
</table>
<p>Quanto mais protegido o intervalo, mais largo ele fica. Nenhum deles inclui zero, então as duas variáveis diminuíram.</p>

<p>O gráfico abaixo mostra a mesma ideia no plano: a elipse é a região de confiança conjunta para \( \boldsymbol{\delta} \) e o retângulo vem dos intervalos de Bonferroni. A origem (nenhuma mudança) fica fora de ambos.</p>

<h4>Agora em R</h4>
<pre class="r"># diferenças (depois - antes) de 10 pacientes: colunas FC e PAS
d &lt;- cbind(fc  = c(-6, -3, -8, -4, -9, -2, -7, -5, -1, -6),
           pas = c(-4, -1, -9, -2, -6,  0, -5, -3,  1, -7))
n &lt;- nrow(d); p &lt;- ncol(d)
db &lt;- colMeans(d); Sd &lt;- cov(d)

# T2 = n * d' S^-1 d  e a conversão para F
T2 &lt;- n * drop(t(db) %*% solve(Sd) %*% db)
Fv &lt;- (n - p) / (p * (n - 1)) * T2
c(T2 = T2, F = Fv, p = pf(Fv, p, n - p, lower.tail = FALSE))

# o mesmo teste pelo manova: H0 é que o intercepto seja zero
summary(manova(d ~ 1), intercept = TRUE, test = "Wilks")

# elipse de confiança conjunta (ponto de cada ângulo th) e retângulo de Bonferroni
th &lt;- seq(0, 2 * pi, length.out = 200)
r &lt;- sqrt(p * (n - 1) / (n - p) * qf(.95, p, n - p) / n)
e &lt;- eigen(Sd)
el &lt;- t(db + r * (e$vectors %*% diag(sqrt(e$values)) %*% rbind(cos(th), sin(th))))
plot(el, type = "l", xlab = "mudança na FC", ylab = "mudança na PAS",
     xlim = c(-9, 1), ylim = c(-8, 2))
tb &lt;- qt(1 - .05 / (2 * p), n - 1) * sqrt(diag(Sd) / n)
rect(db[1] - tb[1], db[2] - tb[2], db[1] + tb[1], db[2] + tb[2], border = "tomato")
points(d, pch = 19, col = "grey60"); points(db[1], db[2], pch = 19)
points(0, 0, pch = 4, cex = 2, lwd = 2)   # H0: nenhuma mudança</pre>
<p>Observe: \( T^2 \) = 64,6, \( F \) = 28,7 e o mesmo \( p \) (0,0002) nas duas formas de calcular. No gráfico, o X (origem) está bem fora da elipse.</p>

<div class="atencao"><p><b>Pegadinha:</b> os intervalos simultâneos \( T^2 \) são as "sombras" da elipse sobre cada eixo, então a elipse cabe dentro do retângulo que eles formam. Com variáveis correlacionadas, o teste conjunto pode rejeitar \( H_0 \) mesmo quando cada intervalo univariado inclui o zero (como em 8-1). Para a pergunta "algo mudou?", vale o teste conjunto.</p></div>

<div class="quiz" data-correta="3">
  <p>Em um estudo pareado com \( n=25 \) pessoas e \( p=3 \) variáveis, a estatística \( F \) do teste \( T^2 \) tem quantos graus de liberdade?</p>
  <ol><li>3 e 25</li><li>3 e 24</li><li>3 e 22</li></ol>
  <div class="explica">Os graus de liberdade são \( p \) e \( n-p \): 3 e 22.</div>
</div>

<div class="sintese"><ul>
<li>Pareado: calcule o vetor de diferenças por unidade e teste \( H_0:\boldsymbol{\delta}=\mathbf{0} \).</li>
<li>\( T^2=n\bar{\mathbf{d}}^{\prime}\mathbf{S}_d^{-1}\bar{\mathbf{d}} \) e \( F=\frac{n-p}{p(n-1)}T^2 \) com \( (p,\,n-p) \) g.l.</li>
<li>Depois do teste global, use intervalos simultâneos \( T^2 \) ou de Bonferroni.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-2b',
      titulo: 'A distribuição T² de Hotelling',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Nas seções anteriores calculamos \( T^2 \) e logo o convertemos em \( F \). Por que a conversão? Porque \( T^2 \) não tem uma tabela própria: sua distribuição é uma \( F \) com mudança de escala.</p>

<div class="ideia"><p><b>Ideia central:</b> \( T^2 \) é o "t ao quadrado" multivariado. Em uma dimensão, \( t^2\sim F_{1,\,n-1} \). Em \( p \) dimensões:</p></div>
<div class="formula">\[ T^2=n(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)^{\prime}\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)\ \sim\ \frac{(n-1)\,p}{n-p}\,F_{p,\;n-p}\quad\text{(amostra normal, sob }H_0\text{)} \]</div>
<p>O fator \( \frac{(n-1)p}{n-p} \) é o "preço" de estimar a matriz \( \boldsymbol{\Sigma} \) a partir dos dados: ele é maior que \( p \) e se aproxima de \( p \) quando \( n \) cresce. No limite, \( F_{p,\,n-p}\cdot p\to\chi^2_p \): com \( \boldsymbol{\Sigma} \) conhecida, o teste usa a qui-quadrado (cap. 7).</p>

<h3>O que o fator de escala ensina</h3>
<ul>
<li>Para \( n \) fixo, o <b>valor crítico cresce com \( p \)</b>: cada variável a mais exige uma evidência maior. Variáveis irrelevantes custam poder.</li>
<li>Os graus de liberdade do denominador são \( n-p \). Se \( p \) se aproxima de \( n \), a matriz \( \mathbf{S} \) fica quase singular e o teste quase não tem poder. Precisamos de \( n>p \) (e, na prática, \( n \) bem maior).</li>
<li>Com \( n \) grande, a diferença entre \( \chi^2_p \) e a versão em \( F \) some.</li>
</ul>
<table>
<tr><th>\( p \)</th><th>crítico de \( T^2 \) (\( n=20 \))</th><th>crítico (\( n=200 \))</th><th>\( \chi^2_{p;\,0{,}95} \)</th></tr>
<tr><td>1</td><td>4,38</td><td>3,89</td><td>3,84</td></tr>
<tr><td>2</td><td>7,50</td><td>6,11</td><td>5,99</td></tr>
<tr><td>5</td><td>18,37</td><td>11,53</td><td>11,07</td></tr>
<tr><td>10</td><td>56,59</td><td>19,70</td><td>18,31</td></tr>
</table>

<h4>Agora em R</h4>
<pre class="r"># valor crítico (5%) de T2: fator de escala vezes o quantil F
crit &lt;- function(n, p) (n - 1) * p / (n - p) * qf(.95, p, n - p)
sapply(c(1, 2, 5, 10), function(p) crit(20, p))
sapply(c(1, 2, 5, 10), function(p) crit(200, p))

# curvas: valor crítico em função de n, para p = 1, 2, 5 (linhas tracejadas: qui-quadrado)
n &lt;- 12:80
ps &lt;- c(1, 2, 5)
cores &lt;- c("steelblue", "darkgreen", "tomato")
plot(n, crit(n, 5), type = "n", ylim = c(0, 40), xlab = "tamanho da amostra n",
     ylab = "valor crítico de T2 (5%)")
for (i in 1:3) {
  lines(n, crit(n, ps[i]), col = cores[i], lwd = 2)
  abline(h = qchisq(.95, ps[i]), col = cores[i], lty = 2)
}
legend("topright", legend = paste("p =", ps), col = cores, lwd = 2)</pre>
<p>Observe: com \( n=20 \), o crítico para \( p=10 \) é 56,6, três vezes o da qui-quadrada. Com \( n=200 \) ele cai para 19,7, quase o valor assintótico 18,3. As curvas se achatam em direção às linhas tracejadas.</p>

<div class="quiz" data-correta="2">
  <p>Mantendo \( n=20 \), o que acontece com o valor crítico do teste \( T^2 \) a 5% quando passamos de \( p=2 \) para \( p=5 \) variáveis?</p>
  <ol><li>Diminui, porque há mais informação</li><li>Aumenta (de 7,5 para 18,4), porque cada variável adicional custa graus de liberdade</li><li>Fica igual</li></ol>
  <div class="explica">O fator \( (n-1)p/(n-p) \) e o quantil \( F_{p,n-p} \) crescem com \( p \). Acrescentar variáveis sem efeito reduz o poder do teste.</div>
</div>

<div class="sintese"><ul>
<li>\( T^2\sim\frac{(n-1)p}{n-p}F_{p,\,n-p} \); com \( p=1 \), é \( t^2 \).</li>
<li>O valor crítico cresce com \( p \) e decresce com \( n \), tendendo a \( \chi^2_p \).</li>
<li>É preciso \( n>p \); acrescentar variáveis irrelevantes diminui o poder.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-3',
      titulo: 'Medidas repetidas e a matriz de contraste',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Agora a mesma pessoa é medida <b>quatro vezes</b>: antes do tratamento e em três momentos depois. Com \( q=2 \) bastava subtrair. Com \( q=4 \), qual é "a diferença"?</p>

<div class="ideia"><p><b>Ideia central:</b> "as \( q \) médias são iguais" equivale a "\( q-1 \) diferenças entre médias são todas zero". A <b>matriz de contraste</b> \( \mathbf{C} \) transforma as \( q \) medidas em \( q-1 \) diferenças, e o teste \( T^2 \) é aplicado sobre elas.</p></div>

<h3>A matriz de contraste</h3>
<p>Seja \( \boldsymbol{\mu}=(\mu_1,\dots,\mu_q)^{\prime} \) o vetor de médias nas \( q \) condições. A hipótese nula é \( H_0:\mathbf{C}\boldsymbol{\mu}=\mathbf{0} \), em que \( \mathbf{C} \) tem \( q-1 \) linhas e <b>cada linha soma zero</b> (é um contraste). Duas escolhas comuns, para \( q=4 \):</p>
\[ \mathbf{C}_{\text{sucessiva}}=\begin{pmatrix}1&-1&0&0\\0&1&-1&0\\0&0&1&-1\end{pmatrix}\qquad \mathbf{C}_{\text{vs. 1ª}}=\begin{pmatrix}-1&1&0&0\\-1&0&1&0\\-1&0&0&1\end{pmatrix} \]
<p>A primeira compara condições vizinhas; a segunda compara cada uma com a primeira (o "controle"). O teste global <b>não depende</b> dessa escolha, desde que as linhas sejam contrastes linearmente independentes.</p>

<figure class="diagrama">
<svg viewBox="0 0 400 250" width="400" role="img" aria-label="Perfil de médias em quatro condições e os contrastes sucessivos">
  <line x1="40" y1="210" x2="380" y2="210" style="stroke:currentColor"/>
  <line x1="40" y1="210" x2="40" y2="20" style="stroke:currentColor"/>
  <polyline points="80,175 160,110 240,61 320,52" style="fill:none;stroke:var(--c1);stroke-width:2.5"/>
  <circle cx="80" cy="175" r="5" style="fill:var(--c1)"/><circle cx="160" cy="110" r="5" style="fill:var(--c1)"/>
  <circle cx="240" cy="61" r="5" style="fill:var(--c1)"/><circle cx="320" cy="52" r="5" style="fill:var(--c1)"/>
  <text x="74" y="228" style="fill:currentColor;font-size:12px">cond. 1</text><text x="154" y="228" style="fill:currentColor;font-size:12px">cond. 2</text>
  <text x="234" y="228" style="fill:currentColor;font-size:12px">cond. 3</text><text x="314" y="228" style="fill:currentColor;font-size:12px">cond. 4</text>
  <text x="95" y="160" style="fill:var(--c2);font-size:12px;font-weight:700">μ₂−μ₁</text>
  <text x="175" y="100" style="fill:var(--c2);font-size:12px;font-weight:700">μ₃−μ₂</text>
  <text x="255" y="50" style="fill:var(--c2);font-size:12px;font-weight:700">μ₄−μ₃</text>
  <text x="48" y="34" style="fill:var(--muted);font-size:11px">média</text>
</svg>
<figcaption>H₀ diz que o perfil é uma linha horizontal: as três diferenças sucessivas são todas zero.</figcaption>
</figure>

<h3>O teste</h3>
<p>Com \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) a média e a covariância das \( q \) medidas (\( n \) unidades):</p>
<div class="formula">\[ T^2=n\,(\mathbf{C}\bar{\mathbf{x}})^{\prime}\,(\mathbf{C}\mathbf{S}\mathbf{C}^{\prime})^{-1}\,(\mathbf{C}\bar{\mathbf{x}}),\qquad \frac{n-q+1}{(n-1)(q-1)}\,T^2\;\sim\;F_{q-1,\;n-q+1} \]</div>
<p>É exatamente o teste pareado da seção anterior, aplicado ao vetor \( \mathbf{C}\mathbf{x}_j \) de dimensão \( p=q-1 \). Exige \( n\ge q \) para que \( \mathbf{C}\mathbf{S}\mathbf{C}^{\prime} \) seja invertível.</p>

<p>Se depois do teste global você quiser saber <i>qual</i> contraste \( \mathbf{c}^{\prime}\boldsymbol{\mu} \) é diferente de zero, use o intervalo simultâneo</p>
<div class="formula">\[ \mathbf{c}^{\prime}\bar{\mathbf{x}}\;\pm\;\sqrt{\frac{(n-1)(q-1)}{n-q+1}F_{q-1,\,n-q+1}(\alpha)}\;\sqrt{\frac{\mathbf{c}^{\prime}\mathbf{S}\mathbf{c}}{n}}. \]</div>

<div class="atencao"><p><b>Esfericidade (uma simplificação do método clássico):</b> a ANOVA univariada de medidas repetidas é mais simples e usa mais graus de liberdade, mas supõe <i>esfericidade</i>: todas as diferenças entre pares de condições têm a mesma variância. O \( T^2 \) <b>não</b> exige isso, porque estima toda a matriz \( \mathbf{S} \). O preço é precisar de \( n \) maior que \( q \) para ter poder.</p></div>

<div class="exemplo"><h4>Exemplo: 15 pessoas, 4 condições</h4>
<p>As médias amostrais são 49,9; 54,7; 58,4 e 59,1: o perfil sobe e achata. Com \( \mathbf{C}_{\text{sucessiva}} \) obtemos \( T^2=451{,}5 \) e \( F=129{,}0 \) com 3 e 12 g.l. (\( p\approx 2\times10^{-9} \)). A ANOVA clássica de medidas repetidas dá \( F=80{,}5 \) com 3 e 42 g.l. As duas rejeitam \( H_0 \); elas respondem à mesma pergunta com premissas diferentes.</p></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="MASS,car"># simula 15 pessoas medidas em 4 condições (correlação 0,6 entre as medidas)
library(MASS)
set.seed(2024)
n &lt;- 15; q &lt;- 4
Sig &lt;- 9 * (0.6 + 0.4 * diag(q))
Y &lt;- mvrnorm(n, c(50, 54, 58, 59), Sig)
colnames(Y) &lt;- paste0("t", 1:q)
round(colMeans(Y), 2)

# matriz de contraste (diferenças sucessivas) e dados transformados
C &lt;- rbind(c(1, -1, 0, 0), c(0, 1, -1, 0), c(0, 0, 1, -1))
Z &lt;- Y %*% t(C)

# T2 e F para H0: C mu = 0
zb &lt;- colMeans(Z); Sz &lt;- cov(Z)
T2 &lt;- n * drop(t(zb) %*% solve(Sz) %*% zb)
Fv &lt;- (n - q + 1) / ((n - 1) * (q - 1)) * T2
c(T2 = T2, F = Fv, p = pf(Fv, q - 1, n - q + 1, lower.tail = FALSE))

# outra matriz de contraste (cada condição contra a 1ª): mesmo resultado
C2 &lt;- cbind(-1, diag(q - 1))
summary(manova(Y %*% t(C2) ~ 1), intercept = TRUE, test = "Wilks")

# conferência com o pacote car (modelo multivariado com fator intra-sujeito)
library(car)
tempo &lt;- factor(1:q)
print(Anova(lm(Y ~ 1), idata = data.frame(tempo), idesign = ~tempo))</pre>
<p>Observe: \( T^2 \), \( F \) e o \( p \) coincidem com os de <code>manova</code> e de <code>car::Anova</code>, e não mudam com a escolha de \( \mathbf{C} \). A linha <code>tempo</code> da saída do <code>car</code> é o teste multivariado do fator intra-sujeito.</p>

<div class="quiz" data-correta="1">
  <p>Qual propriedade uma linha de uma matriz de contraste precisa ter?</p>
  <ol><li>Seus coeficientes somam zero</li><li>Seus coeficientes somam um</li><li>Seus coeficientes são todos positivos</li></ol>
  <div class="explica">Um contraste compara condições entre si, então a soma dos coeficientes é zero. Assim, se todas as médias forem iguais, o contraste vale zero.</div>
</div>

<div class="sintese"><ul>
<li>Medidas repetidas em \( q \) condições: \( H_0:\mathbf{C}\boldsymbol{\mu}=\mathbf{0} \) com \( \mathbf{C} \) de \( q-1 \) linhas somando zero.</li>
<li>\( T^2=n(\mathbf{C}\bar{\mathbf{x}})^{\prime}(\mathbf{C}\mathbf{S}\mathbf{C}^{\prime})^{-1}(\mathbf{C}\bar{\mathbf{x}}) \), com \( F_{q-1,\,n-q+1} \).</li>
<li>O resultado não depende da escolha de \( \mathbf{C} \) e dispensa a esfericidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-4',
      titulo: 'Dois vetores de médias: T² com covariância combinada',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Duas espécies de iris: as médias de comprimento e largura da sépala são diferentes? Aqui as flores de um grupo <b>não</b> têm relação com as do outro. Os grupos são independentes e a comparação é entre dois <b>centroides</b> (vetores de médias).</p>

<div class="ideia"><p><b>Ideia central:</b> é o teste t de duas amostras com variâncias iguais, só que a variância virou uma <b>matriz de covariância combinada</b> e a distância é a de Mahalanobis.</p></div>

<h3>Premissas</h3>
<ol>
<li>As duas amostras são aleatórias, de populações com médias \( \boldsymbol{\mu}_1,\boldsymbol{\mu}_2 \) e covariâncias \( \boldsymbol{\Sigma}_1,\boldsymbol{\Sigma}_2 \), e independentes entre si.</li>
<li><b>Homocedasticidade multivariada:</b> \( \boldsymbol{\Sigma}_1=\boldsymbol{\Sigma}_2=\boldsymbol{\Sigma} \).</li>
<li><b>Normalidade multivariada</b> em cada população. Com amostras grandes (a regra prática do livro-texto é \( n_1+n_2-p-1\ge 30 \)) o teorema central do limite dispensa a normalidade.</li>
</ol>

<h3>O teste</h3>
<p>Como \( \boldsymbol{\Sigma} \) é comum, estimamos juntando as duas amostras, cada uma com peso proporcional aos seus graus de liberdade:</p>
<div class="formula">\[ \mathbf{S}_{\text{comb}}=\frac{(n_1-1)\mathbf{S}_1+(n_2-1)\mathbf{S}_2}{n_1+n_2-2} \]</div>
<div class="formula">\[ T^2=(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2)^{\prime}\left[\Big(\tfrac1{n_1}+\tfrac1{n_2}\Big)\mathbf{S}_{\text{comb}}\right]^{-1}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2),\qquad \frac{n_1+n_2-p-1}{(n_1+n_2-2)\,p}\,T^2\sim F_{p,\;n_1+n_2-p-1} \]</div>
<p>Com \( p=1 \), \( T^2 \) vira o quadrado da estatística t. É a mesma conta, em mais dimensões.</p>

<h3>A combinação que mais separa os grupos</h3>
<p>Entre todas as combinações lineares \( \mathbf{a}^{\prime}\mathbf{x} \), a que dá a maior estatística t entre os grupos tem \( \mathbf{a}\propto\mathbf{S}_{\text{comb}}^{-1}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2) \). O valor desse t máximo ao quadrado é exatamente \( T^2 \). Essa direção é a semente da análise discriminante (cap. 11). Os intervalos simultâneos para qualquer \( \mathbf{a}^{\prime}(\boldsymbol{\mu}_1-\boldsymbol{\mu}_2) \) são</p>
<div class="formula">\[ \mathbf{a}^{\prime}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2)\pm c\,\sqrt{\mathbf{a}^{\prime}\Big(\tfrac1{n_1}+\tfrac1{n_2}\Big)\mathbf{S}_{\text{comb}}\mathbf{a}},\qquad c^2=\frac{(n_1+n_2-2)\,p}{n_1+n_2-p-1}F_{p,\,n_1+n_2-p-1}(\alpha) \]</div>

<h3>Região de confiança para \( \boldsymbol{\mu}_1-\boldsymbol{\mu}_2 \)</h3>
<p>O conjunto de todos os \( \boldsymbol{\delta} \) que o teste <i>não</i> rejeitaria é uma elipse (elipsoide, se \( p>2 \)) centrada em \( \bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2 \): os \( \boldsymbol{\delta} \) tais que \( (\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2-\boldsymbol{\delta})^{\prime}[(1/n_1+1/n_2)\mathbf{S}_{\text{comb}}]^{-1}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2-\boldsymbol{\delta})\le c^2 \). Seus eixos apontam nos autovetores de \( \mathbf{S}_{\text{comb}} \), e o semi-eixo \( i \) mede \( c\sqrt{\lambda_i(1/n_1+1/n_2)} \). Se a origem estiver fora da elipse, rejeita-se \( H_0:\boldsymbol{\mu}_1=\boldsymbol{\mu}_2 \).</p>

<div class="exemplo"><h4>Exemplo: versicolor × virginica (sépalas)</h4>
<p>Com 50 flores por espécie: médias de comprimento 5,94 e 6,59 cm; de largura 2,77 e 2,97 cm. A covariância combinada é \( \mathbf{S}_{\text{comb}}=\begin{pmatrix}0{,}335&0{,}090\\0{,}090&0{,}101\end{pmatrix} \). O resultado: \( T^2=32{,}0 \), \( F=15{,}8 \) (2 e 97 g.l.), \( p\approx1{,}1\times10^{-6} \). Os intervalos simultâneos de 95% para (versicolor − virginica) são (−0,94; −0,36) para o comprimento e (−0,36; −0,04) para a largura. Os dois excluem o zero.</p></div>

<h4>Agora em R</h4>
<pre class="r"># duas espécies, duas variáveis
d &lt;- subset(iris, Species != "setosa")
d$Species &lt;- droplevels(d$Species)
X1 &lt;- as.matrix(d[d$Species == "versicolor", c("Sepal.Length", "Sepal.Width")])
X2 &lt;- as.matrix(d[d$Species == "virginica",  c("Sepal.Length", "Sepal.Width")])
n1 &lt;- nrow(X1); n2 &lt;- nrow(X2); p &lt;- 2
m1 &lt;- colMeans(X1); m2 &lt;- colMeans(X2)

# covariância combinada, T2 e F
Sc &lt;- ((n1 - 1) * cov(X1) + (n2 - 1) * cov(X2)) / (n1 + n2 - 2)
T2 &lt;- drop(t(m1 - m2) %*% solve(Sc * (1/n1 + 1/n2)) %*% (m1 - m2))
Fv &lt;- (n1 + n2 - p - 1) / ((n1 + n2 - 2) * p) * T2
c(T2 = T2, F = Fv, p = pf(Fv, p, n1 + n2 - p - 1, lower.tail = FALSE))

# conferência com manova e comparação com testes t isolados
summary(manova(cbind(Sepal.Length, Sepal.Width) ~ Species, data = d), test = "Hotelling-Lawley")
t.test(X1[, 1], X2[, 1], var.equal = TRUE)$p.value
t.test(X1[, 2], X2[, 2], var.equal = TRUE)$p.value

# direção que mais separa os grupos
solve(Sc) %*% (m1 - m2)

# gráfico: nuvens e elipses que cobrem 95% dos dados de cada grupo
elipse &lt;- function(m, S, nivel = .95) {
  th &lt;- seq(0, 2 * pi, length.out = 200); e &lt;- eigen(S)
  t(m + sqrt(qchisq(nivel, 2)) * (e$vectors %*% diag(sqrt(e$values)) %*% rbind(cos(th), sin(th))))
}
plot(rbind(X1, X2), col = ifelse(d$Species == "versicolor", "steelblue", "tomato"), pch = 19)
lines(elipse(m1, cov(X1)), col = "steelblue"); lines(elipse(m2, cov(X2)), col = "tomato")</pre>
<p>Observe: \( T^2 \) e o \( p \) coincidem com os de <code>manova</code>. Os dois testes t isolados rejeitam (\( p=1{,}7\times10^{-7} \) e \( 0{,}0018 \)), mas o teste conjunto responde à pergunta "os <i>vetores</i> são iguais?" com um único valor de \( p \). O vetor \( \mathbf{S}_{\text{comb}}^{-1}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2) \) pesa muito mais o comprimento do que a largura da sépala.</p>

<div class="quiz" data-correta="2">
  <p>Para que serve a matriz de covariância <i>combinada</i> no teste \( T^2 \) de duas amostras?</p>
  <ol><li>Para comparar as duas matrizes de covariância entre si</li><li>Para estimar a covariância comum \( \boldsymbol{\Sigma} \) usando as duas amostras ao mesmo tempo</li><li>Para eliminar a correlação entre as variáveis</li></ol>
  <div class="explica">Sob \( \boldsymbol{\Sigma}_1=\boldsymbol{\Sigma}_2 \), as duas amostras estimam a mesma matriz. Juntá-las, com pesos \( n_\ell-1 \), dá uma estimativa mais precisa.</div>
</div>

<div class="sintese"><ul>
<li>\( T^2=(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2)^{\prime}[(1/n_1+1/n_2)\mathbf{S}_{\text{comb}}]^{-1}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2) \), com \( F_{p,\,n_1+n_2-p-1} \).</li>
<li>Premissas: amostras independentes, \( \boldsymbol{\Sigma}_1=\boldsymbol{\Sigma}_2 \) e normalidade (ou amostra grande).</li>
<li>\( T^2 \) é o t² máximo sobre todas as combinações lineares das variáveis.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-5',
      titulo: 'Quando as covariâncias diferem: o caso heterocedástico',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Um grupo tem 12 indivíduos muito variáveis. O outro tem 40, bem homogêneos. Juntar as covariâncias numa só, como na seção anterior, parece justo? Não: a matriz combinada é dominada pelo grupo grande, e o erro padrão da diferença fica <b>subestimado</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> quando \( \boldsymbol{\Sigma}_1\neq\boldsymbol{\Sigma}_2 \), não junte. Estime a variância da diferença de médias com cada amostra no seu próprio peso: \( \mathbf{S}_1/n_1+\mathbf{S}_2/n_2 \). É o teste t de Welch em versão matricial.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 320 200" width="320" role="img" aria-label="Duas nuvens com a mesma média e formas muito diferentes">
  <line x1="30" y1="170" x2="300" y2="170" style="stroke:currentColor"/><line x1="30" y1="170" x2="30" y2="15" style="stroke:currentColor"/>
  <ellipse cx="165" cy="92" rx="95" ry="38" transform="rotate(-35 165 92)" style="fill:var(--c1);fill-opacity:.2;stroke:var(--c1)"/>
  <ellipse cx="165" cy="92" rx="26" ry="24" style="fill:var(--c2);fill-opacity:.35;stroke:var(--c2)"/>
  <text x="228" y="38" style="fill:var(--c1);font-size:12px;font-weight:700">Σ₁ grande, n₁ = 12</text>
  <text x="190" y="140" style="fill:var(--c2);font-size:12px;font-weight:700">Σ₂ pequena, n₂ = 40</text>
</svg>
<figcaption>Mesmo centro (H₀ verdadeira), formas diferentes. Uma covariância combinada descreve mal as duas.</figcaption>
</figure>

<h3>Amostras grandes</h3>
<p>Quando \( n_1-p \) e \( n_2-p \) são grandes, o teorema central do limite dá, sem exigir \( \boldsymbol{\Sigma}_1=\boldsymbol{\Sigma}_2 \):</p>
<div class="formula">\[ T^2=(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2)^{\prime}\left[\tfrac1{n_1}\mathbf{S}_1+\tfrac1{n_2}\mathbf{S}_2\right]^{-1}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2)\;\approx\;\chi^2_p \]</div>

<h3>Amostras moderadas: aproximação por \( F \)</h3>
<p>Para amostras menores, a estatística acima não tem distribuição exata, mas há uma boa aproximação (de Nel e van der Merwe, a versão multivariada de Welch). Com \( \mathbf{V}_\ell=\mathbf{S}_\ell/n_\ell \) e \( \mathbf{V}=\mathbf{V}_1+\mathbf{V}_2 \), os graus de liberdade "efetivos" são</p>
<div class="formula">\[ \nu=\frac{p+p^2}{\sum_{\ell=1}^{2}\frac1{n_\ell}\left\{\operatorname{tr}\!\big[(\mathbf{V}_\ell\mathbf{V}^{-1})^2\big]+\big(\operatorname{tr}[\mathbf{V}_\ell\mathbf{V}^{-1}]\big)^2\right\}},\qquad \frac{\nu-p+1}{\nu\,p}\,T^2\;\approx\;F_{p,\;\nu-p+1} \]</div>
<p>Existem variantes na literatura (Johansen, James, Yao) com correções ainda mais finas para amostras pequenas. Todas seguem a mesma ideia: não juntar as covariâncias.</p>
<p>Compare com o teste t de Welch: o \( \nu \) é fracionário e menor que \( n_1+n_2-2 \). O quanto ele encolhe mede o desequilíbrio entre as amostras.</p>

<div class="atencao"><p><b>Quando o teste combinado erra mais:</b></p>
<ul>
<li>\( n_1=n_2 \): o teste combinado é razoavelmente robusto a covariâncias diferentes.</li>
<li>O grupo <b>menor</b> tem a variância <b>maior</b>: o teste combinado fica <b>liberal</b> (rejeita demais, erro tipo I acima de \( \alpha \)).</li>
<li>O grupo menor tem a variância <b>menor</b>: fica <b>conservador</b> (perde poder).</li>
</ul></div>

<p>Vamos conferir por simulação. Geramos dados sob \( H_0 \) (mesmas médias) com as covariâncias da figura e contamos quantas vezes cada teste rejeita a 5%.</p>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="MASS"># teste com covariância combinada (devolve só o valor p)
t2_comb &lt;- function(X1, X2) {
  n1 &lt;- nrow(X1); n2 &lt;- nrow(X2); p &lt;- ncol(X1)
  Sc &lt;- ((n1 - 1) * cov(X1) + (n2 - 1) * cov(X2)) / (n1 + n2 - 2)
  d &lt;- colMeans(X1) - colMeans(X2)
  T2 &lt;- drop(t(d) %*% solve(Sc * (1/n1 + 1/n2)) %*% d)
  pf((n1 + n2 - p - 1) / ((n1 + n2 - 2) * p) * T2, p, n1 + n2 - p - 1, lower.tail = FALSE)
}
# teste sem juntar as covariâncias (aproximação F de Nel e van der Merwe)
t2_welch &lt;- function(X1, X2) {
  n1 &lt;- nrow(X1); n2 &lt;- nrow(X2); p &lt;- ncol(X1)
  V1 &lt;- cov(X1) / n1; V2 &lt;- cov(X2) / n2; V &lt;- V1 + V2
  d &lt;- colMeans(X1) - colMeans(X2)
  T2 &lt;- drop(t(d) %*% solve(V) %*% d)
  A1 &lt;- V1 %*% solve(V); A2 &lt;- V2 %*% solve(V)
  nu &lt;- (p + p^2) / ((sum(diag(A1 %*% A1)) + sum(diag(A1))^2) / n1 +
                     (sum(diag(A2 %*% A2)) + sum(diag(A2))^2) / n2)
  c(nu = nu, p = pf((nu - p + 1) / (nu * p) * T2, p, nu - p + 1, lower.tail = FALSE))
}

library(MASS)
set.seed(7)
S1 &lt;- matrix(c(9, 5, 5, 9), 2); S2 &lt;- matrix(c(1, -.3, -.3, 1), 2)
X1 &lt;- mvrnorm(12, c(0, 0), S1); X2 &lt;- mvrnorm(40, c(0, 0), S2)   # H0 é verdadeira
t2_comb(X1, X2)
t2_welch(X1, X2)

# 2000 repetições: grupo pequeno com variância grande (e o inverso)
sim1 &lt;- replicate(2000, { A &lt;- mvrnorm(12, c(0, 0), S1); B &lt;- mvrnorm(40, c(0, 0), S2)
                         c(comb = t2_comb(A, B), welch = t2_welch(A, B)[["p"]]) })
sim2 &lt;- replicate(2000, { A &lt;- mvrnorm(12, c(0, 0), S2); B &lt;- mvrnorm(40, c(0, 0), S1)
                         c(comb = t2_comb(A, B), welch = t2_welch(A, B)[["p"]]) })
rowMeans(sim1 &lt; 0.05)   # proporção de falsos positivos
rowMeans(sim2 &lt; 0.05)</pre>
<p>Observe: nos dados gerados, o teste combinado "rejeita" a \( H_0 \) verdadeira (\( p\approx0{,}039 \)), enquanto o de Welch não (\( p\approx0{,}32 \), com \( \nu\approx12{,}7 \)). Na simulação, o combinado erra cerca de 29% das vezes quando o grupo pequeno é o mais variável, e só 0,5% no caso inverso. O de Welch fica perto de 5% nos dois.</p>

<div class="quiz" data-correta="3">
  <p>Com \( n_1=10 \) (covariância grande) e \( n_2=100 \) (covariância pequena), o teste de covariância combinada tende a:</p>
  <ol><li>Rejeitar menos que 5% das vezes sob \( H_0 \)</li><li>Ter erro tipo I exatamente 5%</li><li>Rejeitar mais que 5% das vezes sob \( H_0 \)</li></ol>
  <div class="explica">A matriz combinada é dominada pelo grupo grande (variância pequena) e subestima a variabilidade da diferença de médias. As estatísticas ficam grandes demais e o teste fica liberal.</div>
</div>

<div class="sintese"><ul>
<li>Com \( \boldsymbol{\Sigma}_1\neq\boldsymbol{\Sigma}_2 \), use \( \mathbf{S}_1/n_1+\mathbf{S}_2/n_2 \), sem juntar as covariâncias.</li>
<li>Amostra grande: \( T^2\approx\chi^2_p \). Moderada: aproximação \( F \) com \( \nu \) fracionário.</li>
<li>O teste combinado é perigoso quando as amostras são desbalanceadas <i>e</i> as covariâncias diferem.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-6',
      titulo: 'MANOVA de um fator: as matrizes B e W',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Três dietas, doze animais (quatro por dieta), duas respostas medidas em cada um. Na ANOVA você compara <b>a variação entre dietas</b> com <b>a variação dentro das dietas</b>. Na MANOVA a ideia é a mesma, só que cada "variação" agora é uma <b>matriz</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> a variação total se parte em duas matrizes, \( \mathbf{T}=\mathbf{B}+\mathbf{W} \). \( \mathbf{B} \) mede o quanto os grupos se afastam da média geral; \( \mathbf{W} \) mede o quanto os indivíduos se afastam da média do <i>próprio</i> grupo. Se \( \mathbf{B} \) é grande perto de \( \mathbf{W} \), os grupos diferem.</p></div>

<h3>Lembrando a ANOVA</h3>
<p>No caso univariado, \( \text{SQT}=\text{SQTrat}+\text{SQRes} \) e \( F=\dfrac{\text{SQTrat}/(g-1)}{\text{SQRes}/(N-g)} \). A MANOVA troca cada soma de quadrados por uma matriz de somas de quadrados e produtos cruzados (SSP).</p>

<h3>O modelo e as premissas</h3>
<div class="formula">\[ \mathbf{x}_{\ell j}=\boldsymbol{\mu}+\boldsymbol{\tau}_\ell+\mathbf{e}_{\ell j},\qquad \ell=1,\dots,g;\ j=1,\dots,n_\ell;\qquad \sum_\ell n_\ell\boldsymbol{\tau}_\ell=\mathbf{0} \]</div>
<p>\( \boldsymbol{\mu} \) é a média geral e \( \boldsymbol{\tau}_\ell \) é o efeito do grupo \( \ell \) (um vetor com um valor por resposta). Os erros \( \mathbf{e}_{\ell j} \) são independentes e \( N_p(\mathbf{0},\boldsymbol{\Sigma}) \), com <b>a mesma</b> \( \boldsymbol{\Sigma} \) em todos os grupos. A hipótese nula é \( H_0:\boldsymbol{\tau}_1=\dots=\boldsymbol{\tau}_g=\mathbf{0} \).</p>

<h3>A decomposição</h3>
<p>Cada observação se escreve como (média geral) + (efeito do grupo) + (resíduo):</p>
<div class="formula">\[ \mathbf{x}_{\ell j}=\bar{\mathbf{x}}+(\bar{\mathbf{x}}_\ell-\bar{\mathbf{x}})+(\mathbf{x}_{\ell j}-\bar{\mathbf{x}}_\ell) \]</div>
<p>Multiplicando cada lado por ele mesmo transposto e somando sobre todas as observações, os termos cruzados se anulam e sobra:</p>
<div class="formula">\[ \underbrace{\sum_{\ell,j}(\mathbf{x}_{\ell j}-\bar{\mathbf{x}})(\mathbf{x}_{\ell j}-\bar{\mathbf{x}})^{\prime}}_{\mathbf{T}\ \text{(total)}}=\underbrace{\sum_\ell n_\ell(\bar{\mathbf{x}}_\ell-\bar{\mathbf{x}})(\bar{\mathbf{x}}_\ell-\bar{\mathbf{x}})^{\prime}}_{\mathbf{B}\ \text{(entre grupos)}}+\underbrace{\sum_{\ell,j}(\mathbf{x}_{\ell j}-\bar{\mathbf{x}}_\ell)(\mathbf{x}_{\ell j}-\bar{\mathbf{x}}_\ell)^{\prime}}_{\mathbf{W}\ \text{(dentro dos grupos)}} \]</div>
<p>Graus de liberdade: \( g-1 \) para \( \mathbf{B} \) e \( N-g \) para \( \mathbf{W} \), com \( N=\sum n_\ell \). A <b>diagonal</b> de cada matriz traz as somas de quadrados univariadas (SQTrat e SQRes de cada resposta); a <b>fora da diagonal</b> traz os produtos cruzados, que dizem como as respostas variam juntas. Alguns textos chamam \( \mathbf{B} \) de \( \mathbf{H} \) (hipótese) e \( \mathbf{W} \) de \( \mathbf{E} \) (erro).</p>

<figure class="diagrama">
<svg viewBox="0 0 330 262" width="330" role="img" aria-label="Pontos de três grupos, médias dos grupos e média geral">
  <line x1="30" y1="235" x2="315" y2="235" style="stroke:currentColor"/><line x1="30" y1="235" x2="30" y2="15" style="stroke:currentColor"/>
  <text x="300" y="252" style="fill:currentColor;font-size:12px">y₁</text><text x="12" y="25" style="fill:currentColor;font-size:12px">y₂</text>
  <g style="fill:var(--c1)"><circle cx="66" cy="110" r="4"/><circle cx="118" cy="80" r="4"/><circle cx="92" cy="140" r="4"/><circle cx="144" cy="50" r="4"/></g>
  <g style="fill:var(--c2)"><circle cx="144" cy="170" r="4"/><circle cx="196" cy="110" r="4"/><circle cx="170" cy="140" r="4"/><circle cx="222" cy="80" r="4"/></g>
  <g style="fill:var(--c3)"><circle cx="196" cy="200" r="4"/><circle cx="248" cy="140" r="4"/><circle cx="222" cy="170" r="4"/><circle cx="274" cy="110" r="4"/></g>
  <circle cx="105" cy="95" r="7" style="fill:none;stroke:var(--c1);stroke-width:2.5"/>
  <circle cx="183" cy="125" r="7" style="fill:none;stroke:var(--c2);stroke-width:2.5"/>
  <circle cx="235" cy="155" r="7" style="fill:none;stroke:var(--c3);stroke-width:2.5"/>
  <path d="M174 125 L105 95" style="stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 3"/>
  <path d="M174 125 L235 155" style="stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 3"/>
  <rect x="169" y="120" width="10" height="10" style="fill:currentColor"/>
  <path d="M66 110 L105 95" style="stroke:var(--c1);stroke-width:1.5"/>
  <text x="40" y="70" style="fill:var(--c1);font-size:12px;font-weight:700">dieta A</text>
  <text x="195" y="222" style="fill:var(--c3);font-size:12px;font-weight:700">dieta C</text>
  <text x="140" y="190" style="fill:var(--c2);font-size:12px;font-weight:700">dieta B</text>
  <text x="130" y="118" style="fill:currentColor;font-size:11px">B</text>
  <text x="78" y="109" style="fill:var(--c1);font-size:11px">W</text>
</svg>
<figcaption>Quadrado cheio: média geral. Círculos vazios: médias das dietas. Tracejado: distâncias entre as médias e a média geral (somam em B). Linha contínua: um ponto até a média do seu grupo (soma em W). Dentro de cada dieta, y₁ e y₂ sobem juntos; entre dietas, as médias descem.</figcaption>
</figure>

<h3>A estatística de Wilks</h3>
<p>A matriz \( \mathbf{W} \) é a "ruído"; \( \mathbf{T}=\mathbf{B}+\mathbf{W} \) é "ruído + sinal". Para comparar matrizes usamos o determinante (a <i>variância generalizada</i>, que mede o volume da nuvem):</p>
<div class="formula">\[ \Lambda^{*}=\frac{|\mathbf{W}|}{|\mathbf{B}+\mathbf{W}|} \in[0,1] \]</div>
<p>Se os grupos não diferem, \( \mathbf{B}\approx\mathbf{0} \) e \( \Lambda^*\approx1 \). Se diferem, o determinante de \( \mathbf{B}+\mathbf{W} \) cresce e \( \Lambda^* \) vai para perto de 0. <b>Rejeita-se \( H_0 \) quando \( \Lambda^* \) é pequeno.</b> Para \( p \) e \( g \) pequenos há conversão exata em \( F \):</p>
<table>
<tr><th>\( p \)</th><th>\( g \)</th><th>\( F \) exata</th><th>g.l.</th></tr>
<tr><td>1</td><td>≥ 2</td><td>\( \dfrac{N-g}{g-1}\cdot\dfrac{1-\Lambda^*}{\Lambda^*} \)</td><td>\( g-1,\ N-g \)</td></tr>
<tr><td>≥ 1</td><td>2</td><td>\( \dfrac{N-p-1}{p}\cdot\dfrac{1-\Lambda^*}{\Lambda^*} \)</td><td>\( p,\ N-p-1 \)</td></tr>
<tr><td>2</td><td>≥ 2</td><td>\( \dfrac{N-g-1}{g-1}\cdot\dfrac{1-\sqrt{\Lambda^*}}{\sqrt{\Lambda^*}} \)</td><td>\( 2(g-1),\ 2(N-g-1) \)</td></tr>
<tr><td>≥ 1</td><td>3</td><td>\( \dfrac{N-p-2}{p}\cdot\dfrac{1-\sqrt{\Lambda^*}}{\sqrt{\Lambda^*}} \)</td><td>\( 2p,\ 2(N-p-2) \)</td></tr>
</table>
<p>Fora desses casos, o R usa uma aproximação \( F \) (de Rao). Outra opção é a de Bartlett: \( -\big(N-1-\tfrac{p+g}{2}\big)\ln\Lambda^*\approx\chi^2_{p(g-1)} \).</p>

<div class="exemplo"><h4>Exemplo: três dietas, duas respostas</h4>
<p>Médias das dietas A, B, C: \( (5{,}5;\,8{,}5) \), \( (8{,}5;\,7{,}5) \), \( (10{,}5;\,6{,}5) \); média geral \( (8{,}17;\,7{,}5) \). Com \( n_\ell=4 \), \( N=12 \):</p>
\[ \mathbf{B}=\begin{pmatrix}50{,}67&-20\\-20&8\end{pmatrix},\quad \mathbf{W}=\begin{pmatrix}15&14\\14&15\end{pmatrix},\quad \mathbf{B}+\mathbf{W}=\begin{pmatrix}65{,}67&-6\\-6&23\end{pmatrix} \]
<p>Os determinantes são \( |\mathbf{W}|=15\cdot15-14^2=29 \) e \( |\mathbf{B}+\mathbf{W}|\approx1474{,}3 \), então \( \Lambda^*=29/1474{,}3=0{,}0197 \). Como \( p=2 \): \( F=\tfrac{12-3-1}{3-1}\cdot\tfrac{1-\sqrt{0{,}0197}}{\sqrt{0{,}0197}}=24{,}5 \) com 4 e 16 g.l., \( p\approx1{,}2\times10^{-6} \).</p>
<p><b>Repare:</b> as ANOVAs univariadas dão \( F=15{,}2 \) (\( p=0{,}0013 \)) para \( y_1 \) e só \( F=2{,}4 \) (\( p=0{,}15 \)) para \( y_2 \). Dentro das dietas \( y_1 \) e \( y_2 \) sobem juntas (covariância \( +14 \) em \( \mathbf{W} \)), enquanto entre dietas elas andam em sentidos opostos (\( -20 \) em \( \mathbf{B} \)). Essa combinação "contra a corrente" só aparece no teste conjunto.</p></div>

<h4>Agora em R</h4>
<pre class="r"># os dados do exemplo: 3 dietas x 4 animais, duas respostas
dados &lt;- data.frame(
  dieta = factor(rep(c("A", "B", "C"), each = 4)),
  y1 = c(4, 6, 5, 7,   7, 9, 8, 10,   9, 11, 10, 12),
  y2 = c(8, 9, 7, 10,  6, 8, 7, 9,    5, 7, 6, 8))
Y &lt;- as.matrix(dados[, c("y1", "y2")]); g &lt;- dados$dieta
N &lt;- nrow(Y); k &lt;- 3
mg &lt;- colMeans(Y)                            # média geral
mgrp &lt;- rowsum(Y, g) / as.vector(table(g))   # médias dos grupos

# B (entre) e W (dentro), acumulando grupo a grupo
B &lt;- matrix(0, 2, 2); W &lt;- matrix(0, 2, 2)
for (l in 1:k) {
  B &lt;- B + 4 * tcrossprod(mgrp[l, ] - mg)
  Yl &lt;- Y[g == levels(g)[l], ]
  W &lt;- W + crossprod(scale(Yl, scale = FALSE))
}
B; W
B + W                                        # deve ser igual a T
crossprod(scale(Y, scale = FALSE))           # T calculado direto

# Lambda de Wilks e a F exata para p = 2
wilks &lt;- det(W) / det(B + W)
Fw &lt;- (N - k - 1) / (k - 1) * (1 - sqrt(wilks)) / sqrt(wilks)
c(wilks = wilks, F = Fw, p = pf(Fw, 2 * (k - 1), 2 * (N - k - 1), lower.tail = FALSE))

# conferência com a função do R, e as ANOVAs de cada resposta
fit &lt;- manova(cbind(y1, y2) ~ dieta, data = dados)
summary(fit, test = "Wilks")
summary.aov(fit)</pre>
<p>Observe: \( \Lambda^* \) = 0,0197 e \( F \) = 24,5 coincidem com a saída do <code>manova</code>. As duas últimas tabelas (<code>summary.aov</code>) mostram a ANOVA de <code>y1</code> (\( p \) = 0,0013) e de <code>y2</code> (\( p \) = 0,146): o teste multivariado enxerga mais.</p>

<div class="quiz" data-correta="2">
  <p>Se os vetores de médias dos grupos forem todos iguais, o que esperamos de \( \Lambda^*=|\mathbf{W}|/|\mathbf{B}+\mathbf{W}| \)?</p>
  <ol><li>Um valor perto de 0</li><li>Um valor perto de 1</li><li>Um valor negativo</li></ol>
  <div class="explica">Sem diferença entre grupos, \( \mathbf{B}\approx\mathbf{0} \), então \( \mathbf{B}+\mathbf{W}\approx\mathbf{W} \) e a razão dos determinantes fica perto de 1. Valores pequenos indicam diferença.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{T}=\mathbf{B}+\mathbf{W} \): variação total = entre grupos + dentro dos grupos (matrizes).</li>
<li>\( \Lambda^*=|\mathbf{W}|/|\mathbf{B}+\mathbf{W}| \): pequeno significa grupos diferentes.</li>
<li>O teste conjunto pode detectar diferenças que cada ANOVA isolada não vê.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-7',
      titulo: 'As quatro estatísticas: Wilks, Pillai, Hotelling-Lawley e Roy',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Ao rodar <code>summary(manova(...))</code>, o R oferece <b>quatro</b> testes: <code>Wilks</code>, <code>Pillai</code>, <code>Hotelling-Lawley</code> e <code>Roy</code>. Eles dão p-valores diferentes. Qual escolher?</p>

<div class="ideia"><p><b>Ideia central:</b> as quatro estatísticas são resumos diferentes dos <b>mesmos números</b>: os autovalores \( \lambda_1\ge\lambda_2\ge\dots\ge\lambda_s \) de \( \mathbf{W}^{-1}\mathbf{B} \). Cada autovalor mede a razão sinal/ruído em uma direção independente do espaço das respostas. Os testes diferem em <b>como somam</b> esses sinais.</p></div>

<h3>De onde vêm os autovalores</h3>
<p>\( \mathbf{W}^{-1}\mathbf{B} \) é a versão matricial da razão \( \text{SQTrat}/\text{SQRes} \). Seus autovetores são as direções (eixos canônicos, ou discriminantes, cap. 11) em que o contraste entre grupos é o maior possível em relação ao ruído. Há \( s=\min(p,\,g-1) \) autovalores positivos: com 3 grupos e 2 respostas, no máximo 2 direções; com 2 grupos, só 1.</p>

<table>
<tr><th>Estatística</th><th>Fórmula</th><th>Como resume os \( \lambda_i \)</th><th>Rejeita \( H_0 \) quando</th></tr>
<tr><td><b>Wilks</b></td><td>\( \Lambda=\displaystyle\prod_i\frac{1}{1+\lambda_i} \)</td><td>produto dos "ruídos relativos"</td><td>é pequena</td></tr>
<tr><td><b>Pillai</b></td><td>\( V=\displaystyle\sum_i\frac{\lambda_i}{1+\lambda_i} \)</td><td>soma das proporções de variância explicada</td><td>é grande</td></tr>
<tr><td><b>Hotelling-Lawley</b></td><td>\( U=\displaystyle\sum_i\lambda_i=\operatorname{tr}(\mathbf{W}^{-1}\mathbf{B}) \)</td><td>soma simples dos sinais</td><td>é grande</td></tr>
<tr><td><b>Roy</b></td><td>\( \theta=\lambda_1 \) (R reporta \( \lambda_1 \))</td><td>só a melhor direção</td><td>é grande</td></tr>
</table>
<p>Para entender: cada \( \lambda_i/(1+\lambda_i)\in[0,1) \) é o \( R^2 \) (proporção de variância entre grupos) da direção \( i \), uma correlação canônica ao quadrado. O Pillai soma esses \( R^2 \). O Hotelling-Lawley soma os \( \lambda \) crus, que não têm teto. O Wilks usa o produto de \( 1/(1+\lambda_i) \), isto é, \( -\ln\Lambda=\sum\ln(1+\lambda_i) \).</p>

<p>O gráfico mostra como cada estatística "premia" um autovalor grande. O Pillai satura (nunca passa de 1 por direção), o Hotelling-Lawley cresce em linha reta e o Wilks fica no meio.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["x/(1+x)","log(1+x)","x"],"x":[0,10],"y":[0,10],"rotulos":["Pillai: λ/(1+λ)","Wilks: ln(1+λ)","Hotelling-Lawley: λ"],"xl":"autovalor λ","yl":"contribuição à estatística"}'></div>

<div class="exemplo"><h4>Exemplo: o caso das três dietas</h4>
<p>Com os dados da seção anterior, \( \mathbf{W}^{-1}\mathbf{B} \) tem autovalores \( \lambda_1=49{,}65 \) e \( \lambda_2=0{,}0037 \): quase todo o sinal está numa única direção. Então \( \Lambda=\frac1{50{,}65}\cdot\frac1{1{,}0037}=0{,}0197 \); \( V=0{,}9803+0{,}0037=0{,}984 \); \( U=49{,}66 \); \( \theta=49{,}65 \). Os p-valores aproximados via \( F \) são \( 1{,}2\times10^{-6} \) (Wilks), \( 0{,}012 \) (Pillai), \( 10^{-9} \) (Hotelling-Lawley) e \( 2\times10^{-8} \) (Roy). Pillai é o mais "tímido": como cada direção soma no máximo 1, ele não aproveita um \( \lambda_1 \) gigante.</p></div>

<h3>Qual usar? Regras práticas</h3>
<ul>
<li><b>\( g=2 \) (ou \( p=1 \))</b>: só há um autovalor, as quatro estatísticas são funções uma da outra e dão <b>exatamente o mesmo</b> \( F \) e \( p \).</li>
<li><b>Sinal concentrado em uma dimensão</b> (como no exemplo): Roy e Hotelling-Lawley têm mais poder. O \( p \) de Roy é só uma cota superior aproximada, então use-o como apoio.</li>
<li><b>Sinal espalhado em várias dimensões</b>: Pillai tende a ser o mais poderoso.</li>
<li><b>Premissas duvidosas</b> (não normalidade, covariâncias desiguais, grupos de tamanhos diferentes): o <b>Pillai</b> é o mais robusto. É o padrão de muitos programas por isso.</li>
<li><b>Wilks</b> é o mais tradicional e tem boa interpretação (\( 1-\Lambda \) como variância explicada), um meio-termo seguro quando as premissas se sustentam.</li>
</ul>
<p>Essas regras são simplificações baseadas em simulações da literatura. O que <b>não</b> se deve fazer é rodar os quatro e ficar com o que dá \( p \) menor. Escolha antes, com base no delineamento.</p>

<h4>Agora em R</h4>
<pre class="r"># mesmo exemplo de três dietas (dados repetidos para o bloco ser independente)
dados &lt;- data.frame(
  dieta = factor(rep(c("A", "B", "C"), each = 4)),
  y1 = c(4, 6, 5, 7,   7, 9, 8, 10,   9, 11, 10, 12),
  y2 = c(8, 9, 7, 10,  6, 8, 7, 9,    5, 7, 6, 8))
fit &lt;- manova(cbind(y1, y2) ~ dieta, data = dados)

# B (hipótese) e W (erro) vêm direto do resumo
sm &lt;- summary(fit)
B &lt;- sm$SS$dieta; W &lt;- sm$SS$Residuals

# autovalores de W^-1 B e as quatro estatísticas "na mão"
ev &lt;- Re(eigen(solve(W) %*% B)$values)
round(ev, 4)
c(Wilks = prod(1 / (1 + ev)), Pillai = sum(ev / (1 + ev)),
  HotellingLawley = sum(ev), Roy = ev[1])

# os quatro testes do R, lado a lado
for (tt in c("Wilks", "Pillai", "Hotelling-Lawley", "Roy")) {
  cat(tt, ": p =", signif(summary(fit, test = tt)$stats[1, "Pr(&gt;F)"], 3), "\n")
}</pre>
<p>Observe: as estatísticas calculadas "na mão" são iguais às do R (0,0197; 0,984; 49,66; 49,65), mas os p-valores variam de \( 10^{-9} \) a \( 0{,}012 \). Isso é consequência de o sinal estar todo em um único autovalor.</p>

<div class="atencao"><p><b>Pegadinha:</b> o valor que o R chama de "Roy" é \( \lambda_1 \), não \( \lambda_1/(1+\lambda_1) \). Alguns livros definem Roy como \( \lambda_1/(1+\lambda_1) \). Os dois são equivalentes para o teste, mas os números impressos não batem. Sempre confira a definição antes de comparar tabelas.</p></div>

<div class="quiz" data-correta="3">
  <p>Você tem 3 grupos de tamanhos bem diferentes, desconfia de que as covariâncias não são iguais e não tem hipótese sobre quantas dimensões separam os grupos. Qual estatística é uma escolha prudente?</p>
  <ol><li>Roy, porque é a mais poderosa sempre</li><li>Hotelling-Lawley, porque soma todos os autovalores</li><li>Pillai, por ser a mais robusta a violações de premissas</li></ol>
  <div class="explica">Roy é a menos robusta e só olha o primeiro autovalor. Hotelling-Lawley é sensível a premissas violadas. O Pillai é o mais robusto a covariâncias desiguais e a desbalanceamento, ao custo de menos poder quando o sinal é unidimensional.</div>
</div>

<div class="sintese"><ul>
<li>As quatro estatísticas resumem os autovalores \( \lambda_i \) de \( \mathbf{W}^{-1}\mathbf{B} \): \( \prod\frac1{1+\lambda_i} \), \( \sum\frac{\lambda_i}{1+\lambda_i} \), \( \sum\lambda_i \) e \( \lambda_1 \).</li>
<li>Com um só autovalor (\( g=2 \)), todas dão o mesmo \( F \).</li>
<li>Pillai: o mais robusto. Roy e Hotelling-Lawley: mais poder se o sinal é unidimensional. Escolha antes de ver os dados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-8',
      titulo: 'Premissas: normalidade multivariada e M de Box',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>O p-valor de uma MANOVA só vale se os dados se comportarem como o modelo supõe. O que o modelo exige e como conferir cada coisa?</p>

<table>
<tr><th>Premissa</th><th>Como verificar</th><th>Se falhar</th></tr>
<tr><td>Observações independentes entre si</td><td>pelo delineamento (aleatorização, ausência de agrupamento oculto)</td><td>problema sério; o teste não conserta</td></tr>
<tr><td>Normalidade multivariada dentro de cada grupo</td><td>gráfico qui-quadrado das distâncias de Mahalanobis; testes de Mardia e Henze-Zirkler</td><td>amostras grandes (teorema central do limite) ou Pillai; bootstrap</td></tr>
<tr><td>Mesma matriz de covariância \( \boldsymbol{\Sigma} \) nos grupos</td><td>teste M de Box</td><td>Pillai; grupos do mesmo tamanho; transformar os dados</td></tr>
<tr><td>Sem valores extremos multivariados</td><td>distâncias de Mahalanobis dos resíduos</td><td>investigar o caso antes de remover</td></tr>
<tr><td>\( n \) por grupo maior que \( p \)</td><td>contagem</td><td>reduzir \( p \) (a matriz \( \mathbf{W} \) precisa ser invertível)</td></tr>
</table>

<h3>Normalidade multivariada</h3>
<div class="ideia"><p><b>Ideia central:</b> se \( \mathbf{x}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}) \), então a distância de Mahalanobis ao quadrado \( d^2=(\mathbf{x}-\boldsymbol{\mu})^{\prime}\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu}) \) segue uma \( \chi^2_p \) (cap. 6). Então basta comparar os \( d^2 \) observados com os quantis da \( \chi^2_p \) em um gráfico quantil-quantil: pontos sobre a reta indicam normalidade.</p></div>
<p>Normalidade de cada variável isolada é <i>necessária</i>, mas <i>não suficiente</i>: pode haver marginais normais e conjunta não normal. Os testes de <b>Mardia</b> olham a assimetria e a curtose multivariadas; o de <b>Henze-Zirkler</b> usa a função característica. Todos são sensíveis em amostras grandes (rejeitam desvios inofensivos), por isso o gráfico vale tanto quanto o p-valor.</p>
<p>Em MANOVA, a normalidade se refere aos <b>erros</b>. Verifique-a nos <b>resíduos</b> do modelo (observação menos a média do grupo) ou, equivalentemente, dentro de cada grupo.</p>

<h3>Igualdade das covariâncias: M de Box</h3>
<p>\( H_0:\boldsymbol{\Sigma}_1=\dots=\boldsymbol{\Sigma}_g \). A ideia: se as covariâncias são iguais, os determinantes das matrizes de cada grupo ficam perto do determinante da combinada. Com \( \mathbf{S}_{\text{comb}} \) a covariância combinada,</p>
<div class="formula">\[ M=(N-g)\ln|\mathbf{S}_{\text{comb}}|-\sum_{\ell}(n_\ell-1)\ln|\mathbf{S}_\ell| \]</div>
<p>Com a correção \( u=\Big[\sum_\ell\tfrac1{n_\ell-1}-\tfrac1{N-g}\Big]\dfrac{2p^2+3p-1}{6(p+1)(g-1)} \), vale \( (1-u)M\approx\chi^2_\nu \), com \( \nu=\tfrac12p(p+1)(g-1) \). \( M \) grande significa covariâncias diferentes.</p>

<div class="atencao"><p><b>Cuidado com o M de Box:</b> é muito sensível a desvios de normalidade (rejeita mesmo quando as covariâncias são iguais, só porque as caudas são pesadas). Uma regra usada na prática é testá-lo a \( \alpha=0{,}001 \) e olhar a relação entre tamanhos dos grupos: com grupos iguais, o teste de MANOVA tolera bastante diferença; com grupos desiguais e M de Box rejeitado, prefira Pillai.</p></div>

<div class="exemplo"><h4>Exemplo: as três espécies de iris</h4>
<p>Dentro de <i>versicolor</i>, os testes de Mardia dão \( p=0{,}19 \) (assimetria) e \( p=0{,}57 \) (curtose): não há evidência de não normalidade. O maior \( d^2 \) dos resíduos é 17,4, abaixo do corte \( \chi^2_{4;\,0{,}999}=18{,}5 \), então nenhum <i>outlier</i> multivariado forte. Já o M de Box dá \( \chi^2=140{,}9 \) com 20 g.l., \( p<10^{-16} \): as covariâncias das três espécies <b>não</b> são iguais. Como os grupos têm o mesmo tamanho (50), a MANOVA ainda é defensável, de preferência com Pillai.</p></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="MVN,heplots"># pacotes: MVN (normalidade) e heplots (M de Box)
library(MVN)
library(heplots)
Y &lt;- as.matrix(iris[, 1:4]); g &lt;- iris$Species

# 1) normalidade multivariada dentro de uma espécie (Mardia)
mvn(subset(iris, Species == "versicolor")[, 1:4], mvn_test = "mardia")$multivariate_normality

# 2) gráfico qui-quadrado: distâncias de Mahalanobis dos resíduos do modelo
res &lt;- residuals(lm(Y ~ g))
d2 &lt;- mahalanobis(res, rep(0, 4), cov(res))
qqplot(qchisq(ppoints(150), df = 4), d2, xlab = "quantis da qui-quadrado (4 g.l.)",
       ylab = "distância de Mahalanobis ao quadrado")
abline(0, 1)
round(sort(d2, decreasing = TRUE)[1:3], 2)   # os três casos mais extremos
qchisq(.999, 4)                              # corte para outlier

# 3) igualdade das covariâncias
boxM(Y, g)</pre>
<p>Observe: no gráfico, os pontos ficam perto da reta, com uma leve cauda à direita. Os três maiores \( d^2 \) (17,4; 16,1; 16,0) não passam do corte de 18,5. O <code>boxM</code> rejeita fortemente a igualdade das covariâncias, o que já sabemos olhando as variâncias muito diferentes de <i>setosa</i> e <i>virginica</i>.</p>

<div class="quiz" data-correta="1">
  <p>O M de Box rejeita \( H_0 \) em uma amostra com distribuição de caudas pesadas, mesmo que as covariâncias sejam iguais. Por quê?</p>
  <ol><li>Porque o teste é muito sensível a desvios de normalidade</li><li>Porque o M de Box só funciona com dois grupos</li><li>Porque caudas pesadas anulam a matriz combinada</li></ol>
  <div class="explica">O M de Box é uma razão de verossimilhança que assume normalidade. Caudas pesadas inflam os determinantes e o teste rejeita "demais". Por isso se usa um \( \alpha \) mais rigoroso (0,001) e se olha o contexto.</div>
</div>

<div class="sintese"><ul>
<li>MANOVA pede independência, normalidade multivariada dos erros, \( \boldsymbol{\Sigma} \) comum e \( n>p \) por grupo.</li>
<li>Normalidade: gráfico qui-quadrado de \( d^2 \) e testes de Mardia/Henze-Zirkler (MVN). Variâncias: M de Box (heplots), com \( \alpha=0{,}001 \).</li>
<li>Se as premissas forem duvidosas: Pillai, grupos do mesmo tamanho, amostras grandes ou bootstrap.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-9',
      titulo: 'Depois do teste global: onde estão as diferenças?',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>A MANOVA rejeitou \( H_0 \). E agora? "Os vetores diferem" não diz <b>quais grupos</b> nem <b>quais variáveis</b> carregam a diferença.</p>

<div class="ideia"><p><b>Ideia central:</b> o teste global é a porta de entrada, o "portão" que protege as comparações seguintes. Só depois dele olhamos as variáveis e os pares de grupos, sempre com correção para múltiplas comparações.</p></div>

<h3>Um roteiro em três passos</h3>
<ol>
<li><b>Teste global</b> (Wilks ou Pillai). Se não rejeitar, pare.</li>
<li><b>Variável por variável:</b> uma ANOVA univariada para cada resposta, com \( \alpha/p \) (Bonferroni) para manter o erro conjunto em \( \alpha \).</li>
<li><b>Par de grupos:</b> comparações dois a dois, por MANOVAs de dois grupos com \( \alpha/\binom{g}{2} \), <i>ou</i> por intervalos simultâneos para os efeitos.</li>
</ol>

<h3>Intervalos simultâneos para efeitos de tratamento</h3>
<p>Para a diferença de efeitos \( \tau_{k,i}-\tau_{\ell,i} \) (grupos \( k \) e \( \ell \), resposta \( i \)), com \( \nu=N-g \) e \( w_{ii} \) o \( i \)-ésimo elemento da diagonal de \( \mathbf{W} \):</p>
<div class="formula">\[ (\bar x_{k,i}-\bar x_{\ell,i})\;\pm\;t_{\nu}\!\Big(\frac{\alpha}{p\,g(g-1)}\Big)\sqrt{\frac{w_{ii}}{\nu}\Big(\frac1{n_k}+\frac1{n_\ell}\Big)} \]</div>
<p>Há \( p\cdot g(g-1)/2 \) intervalos, daí o \( \alpha/(p\,g(g-1)) \) em cada cauda (Bonferroni). Eles têm confiança conjunta de pelo menos \( 1-\alpha \). Um intervalo que exclui o zero indica uma diferença daquela resposta entre aqueles dois grupos.</p>

<div class="exemplo"><h4>Exemplo: iris, 3 espécies × 4 medidas</h4>
<p>MANOVA: \( \Lambda=0{,}0234 \), \( F=199{,}2 \) (8 e 288 g.l.), \( p<10^{-16} \) (Pillai: \( V=1{,}19 \), \( F=53{,}5 \), mesmo veredito). ANOVAs univariadas: \( F=119 \) (comprimento da sépala), 49 (largura da sépala), 1180 (comprimento da pétala) e 960 (largura da pétala), todos com \( p<10^{-15} \). Valor crítico: \( t_{147}(0{,}05/24)=2{,}91 \). Intervalos simultâneos para <i>versicolor − virginica</i>:</p>
<table>
<tr><th>Medida</th><th>Diferença</th><th>IC simultâneo 95%</th></tr>
<tr><td>Comprimento da sépala</td><td>−0,652</td><td>(−0,952; −0,352)</td></tr>
<tr><td>Largura da sépala</td><td>−0,204</td><td>(−0,402; −0,006)</td></tr>
<tr><td>Comprimento da pétala</td><td>−1,292</td><td>(−1,543; −1,041)</td></tr>
<tr><td>Largura da pétala</td><td>−0,700</td><td>(−0,819; −0,581)</td></tr>
</table>
<p>Todas as medidas diferem, mas a <b>largura da sépala</b> mal exclui o zero: é o discriminador mais fraco entre essas duas espécies. As pétalas são as que mais separam. As MANOVAs par a par também rejeitam (\( p<10^{-30} \) em todas, muito abaixo de \( 0{,}05/3 \)).</p></div>

<h3>Olhando as direções: os eixos canônicos</h3>
<p>Para ver <i>combinações</i> de variáveis que separam os grupos, o pacote <code>candisc</code> calcula as direções do capítulo anterior (autovetores de \( \mathbf{W}^{-1}\mathbf{B} \)). Na iris, os dois autovalores são 32,19 e 0,29: quase tudo está no primeiro eixo, que é dominado pelas pétalas. Aprofundamos isso no capítulo 11.</p>

<h4>Agora em R</h4>
<pre class="r"># modelo e teste global
Y &lt;- as.matrix(iris[, 1:4]); g &lt;- iris$Species
fit &lt;- manova(Y ~ g)
summary(fit, test = "Wilks")

# passo 2: uma ANOVA por resposta (compare cada p com 0,05/4)
summary.aov(fit)

# passo 3: intervalos simultâneos de Bonferroni para as diferenças entre pares
E &lt;- summary(fit)$SS$Residuals          # a matriz W
nu &lt;- nrow(Y) - nlevels(g); p &lt;- ncol(Y); k &lt;- nlevels(g)
tc &lt;- qt(1 - 0.05 / (p * k * (k - 1)), nu)   # valor crítico (2,91)
med &lt;- rowsum(Y, g) / 50                      # médias por espécie (n = 50 em cada)
d &lt;- med["versicolor", ] - med["virginica", ]
ep &lt;- sqrt(diag(E) / nu * (1/50 + 1/50))
round(cbind(dif = d, inf = d - tc * ep, sup = d + tc * ep), 3)

# MANOVA par a par
s &lt;- subset(iris, Species != "setosa"); s$Species &lt;- droplevels(s$Species)
summary(manova(cbind(Sepal.Length, Sepal.Width, Petal.Length, Petal.Width) ~ Species, data = s),
        test = "Wilks")

# um boxplot por medida, para ver o que os números dizem
par(mfrow = c(1, 4))
for (v in colnames(Y)) boxplot(iris[[v]] ~ g, main = v, xlab = "", las = 2)</pre>
<p>Observe: as quatro ANOVAs são altamente significativas; o intervalo da largura da sépala é o mais próximo de zero; os boxplots confirmam: as caixas de <i>versicolor</i> e <i>virginica</i> se sobrepõem bastante na sépala e quase não se tocam na pétala.</p>

<div class="quiz" data-correta="2">
  <p>Em uma MANOVA com \( p=3 \) respostas e \( g=4 \) grupos, quantos intervalos simultâneos de diferenças de efeito existem e qual é o denominador de \( \alpha \) em cada cauda?</p>
  <ol><li>6 intervalos, denominador 6</li><li>18 intervalos, denominador 36</li><li>12 intervalos, denominador 12</li></ol>
  <div class="explica">São \( p\cdot g(g-1)/2=3\cdot6=18 \) intervalos. Em cada cauda usa-se \( \alpha/(p\,g(g-1))=\alpha/36 \).</div>
</div>

<div class="sintese"><ul>
<li>Roteiro: teste global, ANOVAs univariadas com \( \alpha/p \), comparações par a par com Bonferroni ou intervalos simultâneos.</li>
<li>Intervalo simultâneo: \( \Delta\bar x\pm t_\nu(\alpha/[p\,g(g-1)])\sqrt{(w_{ii}/\nu)(1/n_k+1/n_\ell)} \).</li>
<li>Interprete a combinação: intervalos e gráficos dizem <i>quais</i> variáveis e <i>quais</i> grupos carregam o efeito.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-10',
      titulo: 'MANOVA de dois fatores',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Um experimento cruza dois fatores: <b>água</b> (baixa ou alta) e <b>adubo</b> (nenhum, orgânico ou mineral), com 8 plantas por combinação. Medimos altura e biomassa. Queremos saber se cada fator importa <i>e</i> se o efeito de um depende do nível do outro.</p>

<div class="ideia"><p><b>Ideia central:</b> a decomposição \( \mathbf{B}+\mathbf{W} \) ganha mais termos. A variação entre grupos se divide em efeito do fator 1, efeito do fator 2 e <b>interação</b>, cada um com sua própria matriz.</p></div>

<h3>O modelo</h3>
<div class="formula">\[ \mathbf{x}_{\ell k r}=\boldsymbol{\mu}+\boldsymbol{\tau}_\ell+\boldsymbol{\beta}_k+\boldsymbol{\gamma}_{\ell k}+\mathbf{e}_{\ell k r},\qquad \mathbf{e}_{\ell kr}\sim N_p(\mathbf{0},\boldsymbol{\Sigma}) \]</div>
<p>\( \ell=1,\dots,g \) indexa os níveis do fator 1, \( k=1,\dots,b \) os do fator 2 e \( r=1,\dots,n \) as repetições. \( \boldsymbol{\tau}_\ell \) e \( \boldsymbol{\beta}_k \) são os efeitos principais e \( \boldsymbol{\gamma}_{\ell k} \) é a interação, com a restrição de que somam zero. A decomposição da variação total é</p>
<div class="formula">\[ \mathbf{T}=\mathbf{SSP}_{F1}+\mathbf{SSP}_{F2}+\mathbf{SSP}_{F1\times F2}+\mathbf{W} \]</div>
<table>
<tr><th>Fonte</th><th>g.l.</th><th>Estatística de Wilks</th></tr>
<tr><td>Fator 1</td><td>\( g-1 \)</td><td>\( |\mathbf{W}|\,/\,|\mathbf{SSP}_{F1}+\mathbf{W}| \)</td></tr>
<tr><td>Fator 2</td><td>\( b-1 \)</td><td>\( |\mathbf{W}|\,/\,|\mathbf{SSP}_{F2}+\mathbf{W}| \)</td></tr>
<tr><td>Interação</td><td>\( (g-1)(b-1) \)</td><td>\( |\mathbf{W}|\,/\,|\mathbf{SSP}_{F1\times F2}+\mathbf{W}| \)</td></tr>
<tr><td>Resíduo (\( \mathbf{W} \))</td><td>\( gb(n-1) \)</td><td></td></tr>
</table>
<p>Cada efeito é testado contra o mesmo \( \mathbf{W} \): a razão é sempre "ruído sobre ruído mais sinal daquele efeito".</p>

<h3>Ordem de leitura: primeiro a interação</h3>
<p>Interação significa que o efeito de um fator <b>muda</b> conforme o nível do outro. Nesse caso, falar do "efeito do adubo" sem dizer "com qual água" é enganoso. A regra:</p>
<ol>
<li>Teste a interação.</li>
<li><b>Sem interação:</b> interprete os efeitos principais.</li>
<li><b>Com interação:</b> descreva os efeitos <i>dentro</i> de cada nível do outro fator (gráfico de médias e comparações condicionais). Os efeitos principais viram "efeitos médios", com cuidado.</li>
</ol>

<figure class="diagrama">
<svg viewBox="0 0 440 190" width="440" role="img" aria-label="Linhas paralelas (sem interação) e linhas que se afastam (com interação)">
  <g style="stroke:currentColor"><line x1="30" y1="160" x2="200" y2="160"/><line x1="30" y1="160" x2="30" y2="20"/><line x1="250" y1="160" x2="420" y2="160"/><line x1="250" y1="160" x2="250" y2="20"/></g>
  <polyline points="55,130 115,95 175,70" style="fill:none;stroke:var(--c1);stroke-width:2.5"/>
  <polyline points="55,100 115,65 175,40" style="fill:none;stroke:var(--c2);stroke-width:2.5"/>
  <polyline points="275,130 335,110 395,95" style="fill:none;stroke:var(--c1);stroke-width:2.5"/>
  <polyline points="275,115 335,70 395,30" style="fill:none;stroke:var(--c2);stroke-width:2.5"/>
  <g style="fill:currentColor;font-size:11px"><text x="45" y="176">sem</text><text x="105" y="176">org</text><text x="165" y="176">min</text><text x="265" y="176">sem</text><text x="325" y="176">org</text><text x="385" y="176">min</text></g>
  <text x="38" y="14" style="fill:currentColor;font-size:12px;font-weight:700">Sem interação</text>
  <text x="258" y="14" style="fill:currentColor;font-size:12px;font-weight:700">Com interação</text>
  <text x="180" y="40" style="fill:var(--c2);font-size:11px">alta</text><text x="180" y="82" style="fill:var(--c1);font-size:11px">baixa</text>
  <text x="400" y="30" style="fill:var(--c2);font-size:11px">alta</text><text x="400" y="104" style="fill:var(--c1);font-size:11px">baixa</text>
</svg>
<figcaption>Esquerda: o ganho de adubar é o mesmo nas duas águas (linhas paralelas). Direita: o adubo rende muito mais com água alta (linhas se abrem).</figcaption>
</figure>

<div class="exemplo"><h4>Exemplo: água × adubo, altura e biomassa</h4>
<p>Médias por célula (altura; biomassa): com água baixa, sem/org/min = (19,1; 10,0), (23,5; 10,9), (24,8; 12,9). Com água alta: (24,2; 11,7), (30,4; 16,2), (37,4; 20,8). Os testes de Wilks: <b>interação</b> \( \Lambda=0{,}586 \), \( F=6{,}28 \) (4 e 82 g.l.), \( p=0{,}0002 \); <b>adubo</b> \( \Lambda=0{,}281 \), \( F=18{,}2 \), \( p=10^{-10} \); <b>água</b> \( \Lambda=0{,}280 \), \( F=52{,}6 \) (2 e 41 g.l.), \( p=5\times10^{-12} \). Com a interação significativa, a conclusão correta é: "o ganho do adubo depende da água, e é bem maior com água alta". As ANOVAs univariadas da interação dão \( F=8{,}0 \) (altura) e \( F=11{,}1 \) (biomassa).</p></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="MASS,car"># simula o experimento: 2 águas x 3 adubos x 8 plantas, duas respostas correlacionadas
library(MASS)
set.seed(321)
n &lt;- 8
des &lt;- expand.grid(rep = 1:n, adubo = c("sem", "org", "min"), agua = c("baixa", "alta"))
des$adubo &lt;- factor(des$adubo, levels = c("sem", "org", "min"))
des$agua &lt;- factor(des$agua, levels = c("baixa", "alta"))
mu &lt;- cbind(altura   = c(20, 24, 26, 22, 31, 38),
            biomassa = c(10, 12, 13, 11, 16, 21))
idx &lt;- as.integer(interaction(des$adubo, des$agua))
E &lt;- mvrnorm(nrow(des), c(0, 0), matrix(c(9, 4.5, 4.5, 4), 2))
Y &lt;- mu[idx, ] + E
des$altura &lt;- round(Y[, 1], 1); des$biomassa &lt;- round(Y[, 2], 1)

# MANOVA com interação (agua * adubo = agua + adubo + agua:adubo)
fit &lt;- manova(cbind(altura, biomassa) ~ agua * adubo, data = des)
summary(fit, test = "Wilks")
summary(fit, test = "Pillai")

# mesma análise pelo car (tipo II; em dados balanceados todos os tipos coincidem)
library(car)
Anova(lm(cbind(altura, biomassa) ~ agua * adubo, data = des), type = "II")

# gráfico das médias de cada resposta: linhas não paralelas indicam interação
par(mfrow = c(1, 2))
interaction.plot(des$adubo, des$agua, des$altura, trace.label = "água", xlab = "adubo", ylab = "altura")
interaction.plot(des$adubo, des$agua, des$biomassa, trace.label = "água", xlab = "adubo", ylab = "biomassa")</pre>
<p>Observe: a linha <code>agua:adubo</code> tem \( p \) = 0,0002 nos dois testes. No gráfico, as linhas de água alta sobem mais depressa: é a interação. O <code>car::Anova</code> traz os mesmos valores do <code>manova</code> porque o delineamento é balanceado.</p>

<div class="atencao"><p><b>Pegadinha (desbalanceamento):</b> com número desigual de repetições por célula, os efeitos deixam de ser ortogonais. Os testes sequenciais do <code>summary(manova)</code> (tipo I) dependem da ordem dos fatores na fórmula. Use <code>car::Anova</code> com tipo II (sem interação relevante) ou III (com interação, e com contrastes de soma zero via <code>contrasts</code>) e diga qual usou.</p></div>

<div class="quiz" data-correta="3">
  <p>Em uma MANOVA de dois fatores, a interação é significativa. Qual é a leitura mais adequada?</p>
  <ol><li>Os efeitos principais dos dois fatores são nulos</li><li>Um dos fatores deve ser removido do modelo</li><li>O efeito de um fator depende do nível do outro; descreva-o dentro de cada nível</li></ol>
  <div class="explica">Interação não anula os efeitos principais, mas diz que "o efeito do fator A" não é um número único. O gráfico das médias e as comparações condicionais contam a história completa.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{T}=\mathbf{SSP}_{F1}+\mathbf{SSP}_{F2}+\mathbf{SSP}_{F1\times F2}+\mathbf{W} \); cada efeito tem seu Wilks contra o mesmo \( \mathbf{W} \).</li>
<li>Teste primeiro a interação; com interação, descreva os efeitos dentro dos níveis do outro fator.</li>
<li>Dados desbalanceados: use <code>car::Anova</code> (tipo II ou III).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-11',
      titulo: 'Análise de perfis e gráfico de perfis',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Você mede <b>as mesmas quatro grandezas</b>, na mesma unidade, em dois grupos, e liga as médias por uma linha: o <b>perfil</b> de cada grupo. Duas perguntas naturais aparecem: os perfis têm o mesmo <i>formato</i>? E o mesmo <i>nível</i>?</p>

<div class="ideia"><p><b>Ideia central:</b> a análise de perfis responde, em ordem, a três perguntas sobre as linhas dos grupos. Ela só faz sentido quando as variáveis estão na <b>mesma escala</b> (mesma unidade), porque comparamos suas alturas entre si.</p></div>

<h3>As três hipóteses</h3>
<p>Seja \( \boldsymbol{\mu}_1 \) o perfil do grupo 1 e \( \boldsymbol{\mu}_2 \) o do grupo 2 (vetores com \( p \) médias), \( \mathbf{C} \) uma matriz de contraste \( (p-1)\times p \) como na seção 8-3 e \( \mathbf{1} \) o vetor de uns.</p>
<table>
<tr><th>Pergunta</th><th>Hipótese nula</th><th>Teste</th></tr>
<tr><td>1. Os perfis são <b>paralelos</b>? (sem interação grupo × variável)</td><td>\( \mathbf{C}\boldsymbol{\mu}_1=\mathbf{C}\boldsymbol{\mu}_2 \)</td><td>\( T^2 \) de duas amostras sobre \( \mathbf{C}\mathbf{x} \)</td></tr>
<tr><td>2. Se paralelos, são <b>coincidentes</b>? (mesmo nível)</td><td>\( \mathbf{1}^{\prime}\boldsymbol{\mu}_1=\mathbf{1}^{\prime}\boldsymbol{\mu}_2 \)</td><td>teste t sobre a soma das variáveis</td></tr>
<tr><td>3. Se coincidentes, são <b>nivelados</b>? (linha horizontal)</td><td>\( \mathbf{C}\boldsymbol{\mu}=\mathbf{0} \)</td><td>\( T^2 \) de uma amostra sobre \( \mathbf{C}\mathbf{x} \)</td></tr>
</table>
<p>Para dois grupos, o teste de paralelismo usa \( T^2=(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2)^{\prime}\mathbf{C}^{\prime}\big[(\tfrac1{n_1}+\tfrac1{n_2})\mathbf{C}\mathbf{S}_{\text{comb}}\mathbf{C}^{\prime}\big]^{-1}\mathbf{C}(\bar{\mathbf{x}}_1-\bar{\mathbf{x}}_2) \) com \( \frac{n_1+n_2-p}{(n_1+n_2-2)(p-1)}T^2\sim F_{p-1,\,n_1+n_2-p} \). Em outras palavras: é uma MANOVA, com \( g \) grupos, sobre as \( p-1 \) variáveis transformadas \( \mathbf{C}\mathbf{x} \).</p>

<div class="atencao"><p><b>A ordem importa.</b> Não faz sentido perguntar "os níveis coincidem?" ou "o perfil é nivelado?" se os perfis nem são paralelos: a resposta dependeria de <i>onde</i> se olha. Se a pergunta 1 rejeita, a conclusão principal é a interação, e a descrição se faz variável por variável.</p></div>

<div class="exemplo"><h4>Exemplo: iris, versicolor × virginica</h4>
<p>As quatro medidas da flor (em cm) formam o perfil. Médias de <i>versicolor</i>: 5,94; 2,77; 4,26; 1,33. De <i>virginica</i>: 6,59; 2,97; 5,55; 2,03. Paralelismo: \( \Lambda=0{,}315 \), \( F=69{,}7 \) (3 e 96 g.l.), \( p<10^{-15} \): os perfis <b>não</b> são paralelos. A virginica é maior em todas as medidas, mas a diferença é muito maior nas pétalas do que na largura da sépala. A soma das medidas também difere (14,3 contra 17,1; \( t=-10{,}4 \)), mas essa resposta sozinha esconderia o formato.</p></div>

<h4>Agora em R</h4>
<pre class="r"># duas espécies, quatro medidas na mesma unidade (cm)
d &lt;- subset(iris, Species != "setosa"); d$Species &lt;- droplevels(d$Species)
Y &lt;- as.matrix(d[, 1:4]); g &lt;- d$Species

# gráfico de perfis: médias de cada grupo ligadas por linhas
med &lt;- rowsum(Y, g) / 50
matplot(1:4, t(med), type = "b", pch = 19, lty = 1, col = c("steelblue", "tomato"),
        xaxt = "n", xlab = "medida", ylab = "média (cm)")
axis(1, at = 1:4, labels = colnames(Y), cex.axis = .8)
legend("topleft", legend = rownames(med), col = c("steelblue", "tomato"), lty = 1, pch = 19)

# 1) paralelismo: MANOVA nas diferenças sucessivas C x
C &lt;- cbind(-1, diag(3))
Z &lt;- Y %*% t(C)
summary(manova(Z ~ g), test = "Wilks")

# 2) coincidência: teste t na soma das quatro medidas
t.test(rowSums(Y) ~ g, var.equal = TRUE)

# 3) "nivelado": todas as médias iguais? (aqui só para ilustrar; os perfis não são paralelos)
summary(manova(Z ~ 1), intercept = TRUE, test = "Wilks")</pre>
<p>Observe: no gráfico, as duas linhas se afastam nas medidas 3 e 4 (pétalas) e ficam próximas na medida 2 (largura da sépala): não são paralelas, como o teste confirma (\( \Lambda \) = 0,315). O \( t \) da soma é −10,35.</p>

<div class="quiz" data-correta="1">
  <p>O teste de paralelismo de perfis rejeitou \( H_0 \). O que isso diz?</p>
  <ol><li>A diferença entre os grupos depende da variável medida (há interação grupo × variável)</li><li>Os dois grupos têm exatamente o mesmo nível médio</li><li>As variáveis não estão na mesma escala</li></ol>
  <div class="explica">Paralelismo equivale a ausência de interação grupo × variável. Rejeitá-lo significa que o formato dos perfis difere, então comparar apenas o nível médio esconderia o essencial.</div>
</div>

<div class="sintese"><ul>
<li>Perfil: médias de \( p \) variáveis (mesma escala) ligadas por uma linha, uma por grupo.</li>
<li>Perguntas em ordem: paralelos? (\( \mathbf{C}\boldsymbol{\mu}_1=\mathbf{C}\boldsymbol{\mu}_2 \)); coincidentes? (soma); nivelados? (\( \mathbf{C}\boldsymbol{\mu}=\mathbf{0} \)).</li>
<li>O teste de paralelismo é uma MANOVA sobre \( \mathbf{C}\mathbf{x} \); se rejeitar, descreva variável por variável.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-12',
      titulo: 'Medidas repetidas com grupos, delineamento duplamente multivariado e curvas de crescimento',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Duas ideias das seções anteriores se combinam: pessoas medidas várias vezes (8-3) e pessoas em grupos diferentes (8-6). Quando as medições se repetem no tempo, a pergunta mais interessante costuma ser sobre a <b>forma da curva</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> toda análise de medidas repetidas é uma MANOVA sobre contrastes das medidas. Com grupos, o efeito do <b>tempo</b> é o intercepto; o efeito da <b>interação grupo × tempo</b> (as curvas dos grupos são paralelas?) é o efeito de grupo sobre os contrastes.</p></div>

<h3>Três perguntas, três testes</h3>
<ul>
<li><b>Efeito do tempo:</b> as médias mudam ao longo das condições (intercepto da MANOVA em \( \mathbf{C}\mathbf{x} \))?</li>
<li><b>Interação grupo × tempo:</b> os grupos mudam de forma diferente (efeito de grupo em \( \mathbf{C}\mathbf{x} \), o mesmo teste de paralelismo)?</li>
<li><b>Efeito de grupo:</b> os níveis médios diferem (teste sobre a soma ou a média das medidas)?</li>
</ul>

<h3>Curvas de crescimento: contrastes polinomiais</h3>
<p>Se as medidas ocorrem em tempos ordenados e igualmente espaçados, trocamos a matriz de contraste por <b>contrastes polinomiais ortogonais</b>: um para a tendência <i>linear</i>, um para a <i>quadrática</i>, um para a <i>cúbica</i>, e assim por diante. Cada coluna transformada responde a uma pergunta específica: a média sobe em linha reta? Ela acelera ou desacelera (curvatura)? Isso resume o formato do crescimento com poucos números.</p>

<h3>Delineamento duplamente multivariado</h3>
<p>Se você mede \( p \) variáveis em cada uma de \( q \) ocasiões, cada unidade tem \( pq \) números. O delineamento é "duplamente multivariado": aplica-se a MANOVA a \( p(q-1) \) contrastes de uma só vez. O mesmo vale para dois fatores intra-sujeito (por exemplo, <i>fase</i> do estudo e <i>hora</i> do dia), cada um com seus contrastes, como no exemplo abaixo (dados do pacote <code>car</code>: 16 pessoas, 3 tratamentos, medidas em 3 fases × 5 horas).</p>

<div class="atencao"><p><b>Limites:</b> estes métodos usam arquivo "largo" (uma linha por unidade) e exigem dados completos: valor ausente tira a unidade inteira. Eles tratam efeitos <i>fixos</i> e covariância livre entre ocasiões. Para efeitos aleatórios, dados desbalanceados ou dados faltantes, usam-se modelos mistos (fora deste capítulo).</p></div>

<div class="exemplo"><h4>Exemplo</h4>
<p>Com as 15 pessoas e 4 condições da seção 8-3, as médias dos três contrastes polinomiais são \( 7{,}03 \) (linear), \( -2{,}05 \) (quadrática) e \( -0{,}42 \) (cúbica). A tendência é crescente (linear positiva) e desacelera (quadrática negativa): é o perfil "sobe e achata" que já vimos. Só a linear e a quadrática têm \( p \) pequeno (\( <0{,}001 \)); a cúbica não (\( p=0{,}49 \)).</p></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="MASS,car"># tendência polinomial nos mesmos dados da seção 8-3
library(MASS)
set.seed(2024)
n &lt;- 15; q &lt;- 4
Y &lt;- mvrnorm(n, c(50, 54, 58, 59), 9 * (0.6 + 0.4 * diag(q)))
P &lt;- contr.poly(q)              # colunas: linear (.L), quadrática (.Q), cúbica (.C)
Z &lt;- Y %*% P
round(colMeans(Z), 2)
round(apply(Z, 2, function(z) t.test(z)$p.value), 5)

# duplamente multivariado: 3 fases x 5 horas (dados OBrienKaiser, pacote car)
library(car)
d &lt;- OBrienKaiser
fase &lt;- factor(rep(c("pre", "pos", "seg"), each = 5), levels = c("pre", "pos", "seg"))
hora &lt;- factor(rep(1:5, 3))
mod &lt;- lm(cbind(pre.1, pre.2, pre.3, pre.4, pre.5, post.1, post.2, post.3, post.4, post.5,
                fup.1, fup.2, fup.3, fup.4, fup.5) ~ treatment, data = d)
print(Anova(mod, idata = data.frame(fase, hora), idesign = ~fase * hora))</pre>
<p>Observe: os testes t nos contrastes mostram \( p \) minúsculo para <code>.L</code> e <code>.Q</code> e \( p \) = 0,49 para <code>.C</code>. Na tabela do <code>car</code>, as linhas <code>fase</code> e <code>hora</code> são efeitos do tempo; <code>treatment:fase</code> (\( p \) = 0,033) é a interação grupo × fase, ou seja, os tratamentos mudam de forma diferente ao longo das fases.</p>

<div class="quiz" data-correta="2">
  <p>Em um estudo com grupos medidos em várias ocasiões, "as curvas dos grupos são paralelas" corresponde a qual efeito?</p>
  <ol><li>Efeito principal do tempo</li><li>Interação grupo × tempo</li><li>Efeito principal de grupo</li></ol>
  <div class="explica">Curvas paralelas significam que todos os grupos mudam do mesmo jeito ao longo do tempo, isto é, não há interação grupo × tempo.</div>
</div>

<div class="sintese"><ul>
<li>Medidas repetidas com grupos: tempo = intercepto sobre os contrastes; grupo × tempo = efeito de grupo sobre os contrastes.</li>
<li>Curva de crescimento: contrastes polinomiais (linear, quadrático, …) descrevem a forma da trajetória.</li>
<li>Duplamente multivariado: \( p \) variáveis em \( q \) ocasiões, \( p(q-1) \) contrastes de uma vez; exige dados completos e efeitos fixos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-13',
      titulo: 'Tamanho de efeito multivariado (η²)',
      fonte: 'https://rpubs.com/josiqueira/1206862',
      html: String.raw`
<p>Com 5000 observações, uma diferença minúscula dá \( p<0{,}001 \). Com 8, uma diferença enorme pode dar \( p=0{,}08 \). O valor \( p \) mistura "quão grande é o efeito" com "quantos dados eu tenho". Precisamos de uma medida que só responda à primeira pergunta.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>tamanho de efeito</b> é a fração da variação que o fator explica. Na ANOVA, é \( \eta^2=\text{SQ}_{\text{efeito}}/\text{SQ}_{\text{total}} \). Na MANOVA, precisamos de uma versão que resuma uma <i>matriz</i> em um número entre 0 e 1.</p></div>

<p>Com poucos dados, um teste pode não rejeitar um efeito grande (pouco poder); com muitos dados, rejeita um efeito irrisório. Mexa nos controles: com \( d=0{,}2 \) (efeito pequeno) e \( n=400 \) por grupo, o poder é alto e o teste detecta um efeito que pouca gente consideraria importante.</p>
<div class="viz" data-viz="poder" data-params='{"d":0.2,"n":400,"alfa":0.05,"lado":"bilateral","amostras":2}'></div>

<h3>Versões multivariadas</h3>
<p>Com \( s=\min(p,\ \text{g.l. do efeito}) \) o número de autovalores positivos de \( \mathbf{W}^{-1}\mathbf{B} \) (seção 8-7), as definições mais usadas são:</p>
<table>
<tr><th>Medida</th><th>Fórmula</th><th>Leitura</th></tr>
<tr><td>\( \eta^2 \) de Wilks, simples</td><td>\( 1-\Lambda \)</td><td>variância "total generalizada" explicada; tende a superestimar com \( p \) grande</td></tr>
<tr><td>\( \eta^2 \) de Wilks, por dimensão</td><td>\( 1-\Lambda^{1/s} \)</td><td>variância média compartilhada entre o fator e a combinação ótima das respostas (a mais recomendada)</td></tr>
<tr><td>\( \eta^2 \) de Pillai</td><td>\( V/s \)</td><td>média dos \( R^2 \) canônicos das \( s \) direções</td></tr>
</table>
<p>Elas medem coisas parecidas, mas <b>não são intercambiáveis</b>. Sempre diga qual usou. Para cada resposta isolada, o \( \eta^2 \) <b>parcial</b> é \( \text{SQ}_{\text{efeito}}/(\text{SQ}_{\text{efeito}}+\text{SQ}_{\text{resíduo}}) \): a fração da variação que sobra depois de descontar os outros efeitos do modelo (num delineamento de um fator, coincide com o \( \eta^2 \) simples).</p>

<div class="atencao"><p><b>Cuidado com os rótulos:</b> os valores clássicos de Cohen para \( \eta^2 \) (0,01 pequeno, 0,06 médio, 0,14 grande) foram pensados para o caso univariado e valem como referência grosseira. O que é "grande" depende da área. E \( \eta^2 \) amostral é um pouco otimista em amostras pequenas.</p></div>

<div class="exemplo"><h4>Exemplo: as espécies de iris</h4>
<p>Com \( \Lambda=0{,}0234 \), \( s=2 \) e \( V=1{,}19 \): \( 1-\Lambda=0{,}977 \); \( 1-\Lambda^{1/2}=0{,}847 \); \( V/s=0{,}596 \). Todas dizem que a espécie explica muito, mas os números diferem (aqui, por haver um autovalor dominante). Por resposta, os \( \eta^2 \) valem 0,62 (comprimento da sépala), 0,40 (largura da sépala), 0,94 (comprimento da pétala) e 0,93 (largura da pétala): as pétalas carregam a maior parte do efeito.</p></div>

<h4>Agora em R</h4>
<pre class="r">fit &lt;- manova(cbind(Sepal.Length, Sepal.Width, Petal.Length, Petal.Width) ~ Species, data = iris)

# estatísticas de Wilks e Pillai
L &lt;- summary(fit, test = "Wilks")$stats[1, "Wilks"]
V &lt;- summary(fit, test = "Pillai")$stats[1, "Pillai"]
s &lt;- min(4, 2)               # min(p, g.l. do efeito) = min(4, 3 - 1)

# tamanhos de efeito multivariados
c(um_menos_L = 1 - L, wilks_por_dim = 1 - L^(1 / s), pillai_sobre_s = V / s)

# eta2 de cada resposta: SQ do fator / SQ total
round(sapply(summary.aov(fit), function(a) a[1, 2] / sum(a[, 2])), 3)</pre>
<p>Observe: 0,977; 0,847 e 0,596 para as três versões multivariadas e 0,619; 0,401; 0,941; 0,929 por resposta. As diferenças entre as versões mostram por que é preciso citar a fórmula.</p>

<div class="quiz" data-correta="3">
  <p>Dois estudos testam o mesmo efeito. O primeiro tem \( n=20 \) e \( p=0{,}04 \); o segundo, \( n=2000 \) e \( p=0{,}04 \). O que se pode afirmar?</p>
  <ol><li>Os efeitos têm o mesmo tamanho, pois o valor p é igual</li><li>O estudo pequeno tem o efeito menor</li><li>O estudo grande tem, quase certamente, um efeito muito menor</li></ol>
  <div class="explica">Para o mesmo valor \( p \), o estudo com \( n \) enorme só chegou a ele porque o efeito é minúsculo. O \( p \) sozinho não informa magnitude; é para isso que serve \( \eta^2 \).</div>
</div>

<div class="sintese"><ul>
<li>O valor \( p \) depende de \( n \); o tamanho de efeito mede a magnitude.</li>
<li>Multivariado: \( 1-\Lambda^{1/s} \) (Wilks) ou \( V/s \) (Pillai), com \( s=\min(p,\text{g.l. do efeito}) \). Cite a fórmula usada.</li>
<li>\( \eta^2 \) parcial por resposta mostra quais variáveis carregam o efeito.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-14',
      titulo: 'Exercícios',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo, depois os de R. Tente antes de abrir a solução.</p>

<div class="exercicio" data-nivel="facil">
<p><b>1.</b> Para cada situação, diga qual teste multivariado usar: (a) 30 pacientes têm pressão e colesterol medidos antes e depois de uma dieta; (b) 3 dietas independentes, cada uma com 3 respostas medidas; (c) os mesmos 20 atletas correm em 5 velocidades e a resposta é a frequência cardíaca; (d) duas escolas independentes comparadas em 4 notas.</p>
<details><summary>Dica</summary><p>Pergunte: as unidades são as mesmas nas condições (dependentes) ou diferentes (independentes)? Quantos grupos? Quantas respostas?</p></details>
<details class="solucao"><summary>Solução</summary>
<p>(a) Pareado, \( p=2 \): \( T^2 \) sobre o vetor de diferenças (depois − antes). (b) MANOVA de um fator com \( g=3 \), \( p=3 \). (c) Medidas repetidas com \( q=5 \): \( T^2 \) com matriz de contraste \( 4\times5 \) (aqui \( p=1 \) resposta, 5 condições). (d) \( T^2 \) de duas amostras independentes com \( p=4 \), usando covariância combinada (ou a versão heterocedástica se as covariâncias diferirem).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p><b>2.</b> Em um estudo pareado com \( n=25 \) e \( p=3 \) variáveis, obteve-se \( T^2=18{,}4 \). Converta para \( F \), dê os graus de liberdade e conclua a 5% (o crítico é \( F_{3,22;\,0{,}05}=3{,}05 \)).</p>
<details><summary>Dica</summary><p>\( F=\frac{n-p}{p(n-1)}T^2 \), com \( p \) e \( n-p \) graus de liberdade.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( F=\dfrac{25-3}{3\cdot24}\cdot18{,}4=\dfrac{22}{72}\cdot18{,}4=5{,}62 \), com 3 e 22 g.l. Como \( 5{,}62>3{,}05 \), rejeitamos \( H_0:\boldsymbol{\delta}=\mathbf{0} \) (\( p\approx0{,}005 \)).</p>
<p><b>Resposta:</b> \( F=5{,}62 \) (3 e 22 g.l.); há mudança conjunta nas três variáveis.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>3.</b> Em uma MANOVA com 3 grupos e 2 respostas, \( \mathbf{B}=\begin{pmatrix}10&4\\4&6\end{pmatrix} \) e \( \mathbf{W}=\begin{pmatrix}20&5\\5&15\end{pmatrix} \). Calcule \( \Lambda \), os autovalores de \( \mathbf{W}^{-1}\mathbf{B} \) e as estatísticas de Wilks, Pillai, Hotelling-Lawley e Roy.</p>
<details><summary>Dica</summary><p>Os autovalores \( \lambda \) são as raízes de \( \det(\mathbf{B}-\lambda\mathbf{W})=0 \), uma equação do 2º grau.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( |\mathbf{W}|=20\cdot15-25=275 \). \( \mathbf{B}+\mathbf{W}=\begin{pmatrix}30&9\\9&21\end{pmatrix} \), determinante \( 630-81=549 \). Então \( \Lambda=275/549=0{,}501 \).</p>
<p>\( \det(\mathbf{B}-\lambda\mathbf{W})=(10-20\lambda)(6-15\lambda)-(4-5\lambda)^2=275\lambda^2-230\lambda+44=0 \), logo \( \lambda=\dfrac{230\pm\sqrt{4500}}{550} \), isto é, \( \lambda_1=0{,}540 \) e \( \lambda_2=0{,}296 \). Conferência: \( \lambda_1\lambda_2=0{,}16=44/275 \).</p>
<p>Wilks: \( \frac1{1{,}540}\cdot\frac1{1{,}296}=0{,}501 \) (igual ao \( \Lambda \) direto). Pillai: \( \frac{0{,}540}{1{,}540}+\frac{0{,}296}{1{,}296}=0{,}351+0{,}229=0{,}579 \). Hotelling-Lawley: \( 0{,}540+0{,}296=0{,}836 \). Roy: \( \lambda_1=0{,}540 \).</p>
<p><b>Resposta:</b> \( \Lambda=0{,}501 \), \( V=0{,}579 \), \( U=0{,}836 \), \( \theta=0{,}540 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>4.</b> Em uma MANOVA com \( p=2 \) respostas e \( g=4 \) grupos, com \( \nu=N-g=60 \), quantos intervalos simultâneos de diferenças de efeito existem? Qual é o valor crítico de Bonferroni (calcule com \( t_{60} \))? Compare com o crítico de um IC individual de 95%.</p>
<details><summary>Dica</summary><p>Número de intervalos: \( p\cdot g(g-1)/2 \). Cauda: \( \alpha/(p\,g(g-1)) \). Use <code>qt(1 - alfa/..., 60)</code> no R.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Há \( 2\cdot\binom42=12 \) intervalos. Em cada cauda: \( 0{,}05/(2\cdot4\cdot3)=0{,}05/24=0{,}00208 \). No R, <code>qt(1 - 0.05/24, 60)</code> dá 2,98. Um IC individual (sem correção) usaria \( t_{60}(0{,}025)=2{,}00 \).</p>
<p><b>Resposta:</b> 12 intervalos, \( t\approx2{,}98 \); eles ficam cerca de 49% mais largos que os individuais, o preço de controlar o erro conjunto.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>5.</b> Uma MANOVA de um fator com \( N=60 \), \( g=3 \) grupos e \( p=2 \) respostas deu \( \Lambda=0{,}62 \). Use a conversão exata para \( F \) e conclua a 5%.</p>
<details><summary>Dica</summary><p>Para \( p=2 \): \( F=\frac{N-g-1}{g-1}\cdot\frac{1-\sqrt\Lambda}{\sqrt\Lambda} \), com \( 2(g-1) \) e \( 2(N-g-1) \) g.l.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( \sqrt{0{,}62}=0{,}7874 \). \( F=\dfrac{56}{2}\cdot\dfrac{1-0{,}7874}{0{,}7874}=28\cdot0{,}270=7{,}56 \), com 4 e 112 g.l. O valor \( p\approx2\times10^{-5} \). Rejeitamos \( H_0 \).</p>
<p><b>Resposta:</b> \( F=7{,}56 \); os vetores de médias dos três grupos diferem. Note que \( \Lambda=0{,}62 \) "parece" próximo de 1, mas com \( N=60 \) já é evidência forte.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>6.</b> Em uma MANOVA de dois fatores (A: 2 níveis; B: 3 níveis), os efeitos principais de A e de B e a interação A×B são todos significativos. Um colega escreve: "o fator B melhora as respostas". Por que essa frase é incompleta e como você a reescreveria?</p>
<details><summary>Dica</summary><p>Pense em linhas não paralelas no gráfico de médias.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Com interação significativa, o efeito de B <b>não é único</b>: depende do nível de A. Pode ser forte em um nível de A e fraco (ou até invertido) no outro. A frase correta descreve o efeito dentro de cada nível: "com A no nível 1, B melhora em tanto; com A no nível 2, em tanto". O efeito principal é só uma média desses efeitos condicionais.</p>
<p><b>Resposta:</b> relate o efeito de B separadamente em cada nível de A e mostre o gráfico das médias.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>7.</b> Mostre que, para \( p=1 \) e dois grupos, \( T^2 \) é o quadrado da estatística t de duas amostras e que a conversão em \( F \) da seção 8-4 não altera o valor.</p>
<details><summary>Dica</summary><p>Com \( p=1 \), \( \mathbf{S}_{\text{comb}} \) é um número, \( s_p^2 \). Calcule o fator \( \frac{n_1+n_2-p-1}{(n_1+n_2-2)p} \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Com \( p=1 \): \( T^2=\dfrac{(\bar x_1-\bar x_2)^2}{s_p^2\,(1/n_1+1/n_2)}=t^2 \), em que \( t=\dfrac{\bar x_1-\bar x_2}{s_p\sqrt{1/n_1+1/n_2}} \) é o t clássico de variâncias iguais. O fator da conversão é \( \dfrac{n_1+n_2-1-1}{(n_1+n_2-2)\cdot1}=1 \), logo \( F=T^2=t^2 \), com \( 1 \) e \( n_1+n_2-2 \) graus de liberdade. Isso é a conhecida relação \( t_\nu^2=F_{1,\nu} \).</p>
<p><b>Resposta:</b> \( T^2=t^2 \) e \( F=t^2\sim F_{1,\,n_1+n_2-2} \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>8. (R)</b> Com o conjunto <code>mtcars</code>, faça uma MANOVA de <code>mpg</code>, <code>hp</code> e <code>wt</code> contra o número de cilindros (<code>factor(cyl)</code>). Teste a igualdade das covariâncias, compare Wilks e Pillai e calcule o tamanho de efeito \( 1-\Lambda^{1/s} \).</p>
<details><summary>Dica</summary><p>Use <code>manova(cbind(...) ~ factor(cyl))</code>, <code>heplots::boxM</code> e <code>summary(fit, test = ...)</code>. Aqui \( s=\min(3,2)=2 \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Primeiro se ajusta o modelo e se examinam os dois testes. O M de Box dá \( p=0{,}012 \) e os grupos têm tamanhos diferentes (11, 7 e 14 carros), então o Pillai é a escolha prudente. Resultado: Wilks \( \Lambda=0{,}161 \), \( F=13{,}4 \) (6 e 54 g.l.), \( p=3\times10^{-9} \); Pillai \( V=0{,}954 \), \( F=8{,}51 \) (6 e 56 g.l.), \( p=1{,}4\times10^{-6} \). Os dois rejeitam. As ANOVAs univariadas dão \( F \) = 39,7 (mpg), 36,2 (hp) e 22,9 (wt). O tamanho de efeito é \( 1-\sqrt{0{,}161}=0{,}60 \).</p>
<pre class="r" data-pacotes="heplots">fit &lt;- manova(cbind(mpg, hp, wt) ~ factor(cyl), data = mtcars)
library(heplots)
boxM(mtcars[, c("mpg", "hp", "wt")], factor(mtcars$cyl))   # covariâncias iguais?
summary(fit, test = "Wilks")
summary(fit, test = "Pillai")
summary.aov(fit)                                          # uma ANOVA por resposta
1 - summary(fit, test = "Wilks")$stats[1, "Wilks"]^(1 / 2)  # tamanho de efeito</pre>
<p><b>Resposta:</b> a diferença multivariada entre cilindradas é muito forte (\( \eta^2\approx0{,}60 \)), e a conclusão não depende do teste escolhido.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>9. (R)</b> Simule 12 pacientes: <code>antes</code> com duas variáveis (médias 100 e 50, desvios 10 e 5) e <code>depois = antes + mudança</code>, com mudanças \( N(-4,3^2) \) e \( N(-2,2^2) \). Use <code>set.seed(5)</code>. Faça o teste \( T^2 \) pareado "na mão" e confira com <code>manova</code>.</p>
<details><summary>Dica</summary><p>Calcule <code>dd = depois - antes</code>, depois \( T^2=n\bar d'S^{-1}\bar d \) e \( F=\frac{n-p}{p(n-1)}T^2 \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Pareado reduz-se a uma amostra de diferenças. O resultado é \( T^2=19{,}58 \), \( F=8{,}90 \) (2 e 10 g.l.), \( p=0{,}006 \), idêntico no <code>manova</code> pelo intercepto.</p>
<pre class="r">set.seed(5); m &lt;- 12
antes &lt;- cbind(a = rnorm(m, 100, 10), b = rnorm(m, 50, 5))
depois &lt;- antes + cbind(rnorm(m, -4, 3), rnorm(m, -2, 2))
dd &lt;- depois - antes                       # diferenças por paciente
T2 &lt;- m * drop(t(colMeans(dd)) %*% solve(cov(dd)) %*% colMeans(dd))
Fv &lt;- (m - 2) / (2 * (m - 1)) * T2
c(T2 = T2, F = Fv, p = pf(Fv, 2, m - 2, lower.tail = FALSE))
summary(manova(dd ~ 1), intercept = TRUE, test = "Wilks")</pre>
<p><b>Resposta:</b> \( T^2=19{,}58 \), \( F=8{,}90 \), \( p=0{,}006 \): há mudança conjunta.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>10. (R)</b> Para as <b>três</b> espécies de iris, teste o paralelismo dos perfis das quatro medidas. Interprete observando as médias.</p>
<details><summary>Dica</summary><p>Aplique a matriz de contraste <code>cbind(-1, diag(3))</code> aos dados e faça a MANOVA sobre as variáveis transformadas, com <code>Species</code> como fator.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Paralelismo é "ausência de interação espécie × medida", que é o efeito de grupo sobre as diferenças sucessivas entre medidas. O resultado é \( \Lambda=0{,}041 \), \( F=189{,}9 \) (6 e 290 g.l.), \( p<10^{-15} \). Os perfis não são paralelos: a <i>setosa</i> tem a maior largura de sépala (3,43) e as menores pétalas (1,46 e 0,25), enquanto a <i>virginica</i> tem pétalas grandes (5,55 e 2,03).</p>
<pre class="r">Y &lt;- as.matrix(iris[, 1:4])
C &lt;- cbind(-1, diag(3))                  # diferenças sucessivas entre as 4 medidas
Z &lt;- Y %*% t(C)
summary(manova(Z ~ iris$Species), test = "Wilks")
round(rowsum(Y, iris$Species) / 50, 2)      # médias por espécie, para interpretar</pre>
<p><b>Resposta:</b> perfis não paralelos: a diferença entre espécies depende da medida (pétalas diferenciam muito, sépalas pouco).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-15',
      titulo: 'Resumo do capítulo',
      html: String.raw`
<p>O capítulo 8 numa página. Volte aqui sempre que precisar.</p>
<table>
<tr><th>Situação</th><th>Estatística / ideia</th><th>Referência da distribuição</th><th>Em R</th></tr>
<tr><td>Pareado (\( p \) variáveis)</td><td>\( T^2=n\bar{\mathbf{d}}^{\prime}\mathbf{S}_d^{-1}\bar{\mathbf{d}} \)</td><td>\( \frac{n-p}{p(n-1)}T^2\sim F_{p,\,n-p} \)</td><td><code>manova(d ~ 1)</code> com <code>intercept = TRUE</code></td></tr>
<tr><td>Medidas repetidas (\( q \) condições)</td><td>\( T^2 \) sobre \( \mathbf{C}\mathbf{x} \), \( \mathbf{C} \) de \( q-1 \) linhas somando zero</td><td>\( \frac{n-q+1}{(n-1)(q-1)}T^2\sim F_{q-1,\,n-q+1} \)</td><td><code>car::Anova(..., idata, idesign)</code></td></tr>
<tr><td>Dois grupos independentes</td><td>\( T^2 \) com \( \mathbf{S}_{\text{comb}} \) (premissa \( \boldsymbol{\Sigma}_1=\boldsymbol{\Sigma}_2 \))</td><td>\( \frac{n_1+n_2-p-1}{(n_1+n_2-2)p}T^2\sim F_{p,\,n_1+n_2-p-1} \)</td><td><code>manova(Y ~ grupo)</code></td></tr>
<tr><td>Dois grupos, \( \boldsymbol{\Sigma}_1\neq\boldsymbol{\Sigma}_2 \)</td><td>\( \mathbf{S}_1/n_1+\mathbf{S}_2/n_2 \) (Welch multivariado)</td><td>\( \chi^2_p \) (grande) ou \( F_{p,\,\nu-p+1} \)</td><td>função própria (seção 8-5)</td></tr>
<tr><td>\( g \) grupos (MANOVA)</td><td>\( \mathbf{T}=\mathbf{B}+\mathbf{W} \); \( \Lambda=|\mathbf{W}|/|\mathbf{B}+\mathbf{W}| \)</td><td>\( F \) exata em casos especiais; senão aprox. de Rao ou Bartlett</td><td><code>summary(manova(...), test = "Wilks")</code></td></tr>
<tr><td>Quatro estatísticas</td><td>\( \prod\frac1{1+\lambda_i} \); \( \sum\frac{\lambda_i}{1+\lambda_i} \); \( \sum\lambda_i \); \( \lambda_1 \) (autovalores de \( \mathbf{W}^{-1}\mathbf{B} \))</td><td>aproximações \( F \)</td><td><code>test = "Wilks"</code>, <code>"Pillai"</code>, <code>"Hotelling-Lawley"</code>, <code>"Roy"</code></td></tr>
<tr><td>Normalidade multivariada</td><td>\( d^2\sim\chi^2_p \); Mardia, Henze-Zirkler</td><td>QQ qui-quadrado</td><td><code>MVN::mvn</code>, <code>mahalanobis</code></td></tr>
<tr><td>Covariâncias iguais</td><td>M de Box, \( (1-u)M\sim\chi^2_{p(p+1)(g-1)/2} \)</td><td>use \( \alpha=0{,}001 \)</td><td><code>heplots::boxM</code></td></tr>
<tr><td>Intervalos simultâneos de efeitos</td><td>\( \Delta\bar x\pm t_\nu\!\big(\frac{\alpha}{p\,g(g-1)}\big)\sqrt{\frac{w_{ii}}{\nu}(\frac1{n_k}+\frac1{n_\ell})} \)</td><td>Bonferroni</td><td>cálculo manual com <code>qt</code></td></tr>
<tr><td>Dois fatores</td><td>\( \mathbf{T}=\mathbf{SSP}_{F1}+\mathbf{SSP}_{F2}+\mathbf{SSP}_{F1\times F2}+\mathbf{W} \)</td><td>Wilks por efeito; interação primeiro</td><td><code>manova(Y ~ A * B)</code>, <code>car::Anova</code></td></tr>
<tr><td>Análise de perfis</td><td>paralelos (\( \mathbf{C}\boldsymbol{\mu}_1=\mathbf{C}\boldsymbol{\mu}_2 \)), coincidentes (soma), nivelados (\( \mathbf{C}\boldsymbol{\mu}=\mathbf{0} \))</td><td>MANOVA sobre \( \mathbf{C}\mathbf{x} \)</td><td><code>manova(Y %*% t(C) ~ g)</code></td></tr>
<tr><td>Tamanho de efeito</td><td>\( 1-\Lambda^{1/s} \); \( V/s \); \( \eta^2 \) parcial por resposta</td><td>\( s=\min(p,\text{g.l.}_{\text{efeito}}) \)</td><td>fórmula sobre o <code>summary</code></td></tr>
</table>

<div class="ideia"><p><b>As 4 perguntas ao analisar vetores de médias:</b></p>
<ol><li>O delineamento é pareado, tem \( g \) grupos ou dois fatores? (define o teste)</li><li>As premissas se sustentam? (normalidade, \( \boldsymbol{\Sigma} \) comum, \( n>p \)); se não, Pillai e cuidado com o desbalanceamento</li><li>Rejeitou? Então, quais variáveis e quais grupos (intervalos simultâneos, par a par)?</li><li>O efeito é grande? (\( \eta^2 \), não só \( p \))</li></ol></div>
`,
    },
  ],
});
