registrarCapitulo('estatistica', {
  n: 6,
  titulo: 'Distribuição normal multivariada',
  objetivos: [
    'Escrever a densidade normal multivariada e reconhecer nela uma distância estatística ao quadrado',
    'Descrever os contornos elípticos e achar seus eixos pelos autovetores de Σ',
    'Usar a distância de Mahalanobis e a distribuição qui-quadrado para calcular probabilidades e detectar casos atípicos',
    'Aplicar as propriedades da normal (combinações lineares, marginais, condicionais, independência)',
    'Verificar normalidade multivariada (gráfico qui-quadrado e testes) e transformar dados com Box-Cox',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '6-1',
      titulo: 'A densidade normal multivariada',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>A altura de adultos forma uma curva de sino. O peso também. Juntas, altura e peso formam um <b>morro</b>: o ponto mais alto fica no par (altura média, peso médio), e o morro é mais comprido na direção em que as duas crescem juntas. A normal multivariada é a descrição matemática desse morro.</p>

<div class="ideia"><p><b>Ideia central:</b> a densidade normal univariada tem no expoente a distância padronizada ao quadrado, \( ((x-\mu)/\sigma)^2 \). A multivariada troca essa distância pela <b>distância estatística</b> \( (\mathbf{x}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu}) \) (capítulo 5).</p></div>

<h3>Da univariada para a multivariada</h3>
<div class="formula">\[ f(x)=\frac{1}{\sqrt{2\pi\sigma^2}}\exp\!\Big\{-\tfrac12\,(x-\mu)(\sigma^2)^{-1}(x-\mu)\Big\} \]</div>
<p>Trocando \( x \) por vetor, \( \mu \) por \( \boldsymbol{\mu} \), \( \sigma^2 \) por \( \boldsymbol{\Sigma} \):</p>
<div class="formula">\[ f(\mathbf{x})=\frac{1}{(2\pi)^{p/2}\,|\boldsymbol{\Sigma}|^{1/2}}\exp\!\Big\{-\tfrac12(\mathbf{x}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu})\Big\},\qquad \mathbf{x}\in\mathbb{R}^p \]</div>
<p>Escreve-se \( \mathbf{X}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}) \). Exige-se \( \boldsymbol{\Sigma} \) positiva definida (para existir \( \boldsymbol{\Sigma}^{-1} \)). Duas leituras da fórmula:</p>
<ul>
<li>A densidade <b>só depende de \( \mathbf{x} \) pela distância estatística</b> \( d^2 \) ao centro: quanto maior \( d^2 \), menor a densidade. Pontos à mesma distância estatística têm a mesma densidade.</li>
<li>O fator \( |\boldsymbol{\Sigma}|^{-1/2} \) é a altura do morro: dados mais dispersos (determinante maior) têm pico mais baixo, para que o volume total continue 1.</li>
</ul>

<h3>O caso bivariado, escrito por extenso</h3>
<p>Com \( z_k=(x_k-\mu_k)/\sigma_k \) e correlação \( \rho \):</p>
<div class="formula">\[ f(x_1,x_2)=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\!\Big\{-\frac{z_1^2+z_2^2-2\rho z_1z_2}{2(1-\rho^2)}\Big\} \]</div>
<p>Se \( \rho=0 \), o expoente vira \( -(z_1^2+z_2^2)/2 \) e a densidade é o produto de duas normais univariadas: independência. Se \( |\rho|\to1 \), o morro se afina numa crista e a densidade explode (a distribuição "colapsa" numa reta).</p>

<div class="exemplo"><h4>Três pontos num morro com ρ = 0,5</h4>
<p>\( \mu=(0,0) \), variâncias 1, \( \rho=0{,}5 \). A altura do pico é \( 1/(2\pi\sqrt{0{,}75})\approx0{,}184 \).</p>
<ul>
<li>\( (0,0) \): \( d^2=0 \), densidade 0,184.</li>
<li>\( (1,1) \) (ao longo da correlação): \( d^2=(1+1-1)/0{,}75=1{,}33 \); densidade \( 0{,}184\,e^{-0{,}667}\approx0{,}094 \).</li>
<li>\( (1,-1) \) (contra a correlação): \( d^2=(1+1+1)/0{,}75=4 \); densidade \( 0{,}184\,e^{-2}\approx0{,}025 \).</li>
</ul>
<p>Os pontos (1,1) e (1,−1) estão à mesma distância euclidiana do centro, mas o segundo é bem mais raro.</p></div>

<p>Primeiro a visão unidimensional (a densidade de cada variável sozinha) e depois a nuvem conjunta:</p>
<div class="viz" data-viz="continua" data-params='{"dist":"normal","valores":{"mu":0,"sigma":1},"de":-1,"ate":1,"area":true}'></div>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.5}'></div>

<h3>Agora em R</h3>
<pre class="r"># densidade normal multivariada escrita à mão
dmvn &lt;- function(x, mu, Sigma) {
  p  &lt;- length(mu)
  d2 &lt;- mahalanobis(x, mu, Sigma)          # distância estatística ao quadrado
  exp(-d2 / 2) / sqrt((2 * pi)^p * det(Sigma))
}
mu &lt;- c(0, 0); Sigma &lt;- matrix(c(1, 0.5, 0.5, 1), 2)

dmvn(c(0, 0), mu, Sigma)            # altura do pico
1 / (2 * pi * sqrt(1 - 0.5^2))      # a fórmula bivariada dá o mesmo
dmvn(c(1, 1), mu, Sigma)            # ao longo da correlação
dmvn(c(1, -1), mu, Sigma)           # contra a correlação

# curvas de nível e superfície numa grade
g &lt;- seq(-3, 3, length.out = 61)
grade &lt;- as.matrix(expand.grid(g, g))
z &lt;- matrix(dmvn(grade, mu, Sigma), 61, 61)
contour(g, g, z, asp = 1, xlab = "x1", ylab = "x2")
persp(g, g, z, theta = 35, phi = 30, xlab = "x1", ylab = "x2", zlab = "densidade")</pre>
<p>Observe: 0,184 no pico, 0,094 em (1,1) e 0,025 em (1,−1). As curvas de nível são elipses inclinadas para cima: a correlação positiva alonga a nuvem na diagonal.</p>

<div class="quiz" data-correta="2">
  <p>Duas normais bivariadas têm a mesma média, mas a segunda tem \( |\boldsymbol{\Sigma}| \) quatro vezes maior. O que acontece com a altura do pico?</p>
  <ol><li>Fica 4 vezes maior</li><li>Fica 2 vezes menor (o fator é \( |\boldsymbol{\Sigma}|^{-1/2} \))</li><li>Não muda</li></ol>
  <div class="explica">O pico é \( (2\pi)^{-p/2}|\boldsymbol{\Sigma}|^{-1/2} \). Com determinante 4 vezes maior, o pico cai por \( \sqrt4=2 \). A massa se espalha por uma região maior.</div>
</div>

<div class="sintese"><ul>
<li>\( f(\mathbf{x})=(2\pi)^{-p/2}|\boldsymbol{\Sigma}|^{-1/2}\exp\{-\tfrac12 d^2\} \), com \( d^2=(\mathbf{x}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu}) \).</li>
<li>Densidade constante \( \Leftrightarrow \) \( d^2 \) constante: curvas de nível elípticas.</li>
<li>\( \rho=0 \) na bivariada: produto de duas normais.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-2',
      titulo: 'Contornos elípticos e seus eixos',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Num mapa topográfico, as curvas de nível ligam pontos de mesma altitude. O morro da normal multivariada tem curvas de nível de densidade constante, e elas são <b>elipses</b> (em \( p=3 \), elipsoides). Saber desenhá-las dá o formato da nuvem sem precisar plotar os dados.</p>

<div class="ideia"><p><b>Ideia central:</b> o contorno de densidade constante é o conjunto \( \{\mathbf{x}:(\mathbf{x}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu})=c^2\} \). Ele é uma elipse centrada em \( \boldsymbol{\mu} \), com eixos nas direções dos autovetores \( \mathbf{e}_i \) de \( \boldsymbol{\Sigma} \) e semieixos \( c\sqrt{\lambda_i} \).</p></div>

<h3>Por que os eixos são esses</h3>
<p>Escreva \( \boldsymbol{\Sigma}=\sum\lambda_i\mathbf{e}_i\mathbf{e}_i' \). Então \( \boldsymbol{\Sigma}^{-1}=\sum\lambda_i^{-1}\mathbf{e}_i\mathbf{e}_i' \), e, com \( y_i=\mathbf{e}_i'(\mathbf{x}-\boldsymbol{\mu}) \) (as coordenadas nos eixos dos autovetores),</p>
<div class="formula">\[ (\mathbf{x}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu})=\sum_{i=1}^p\frac{y_i^2}{\lambda_i}=c^2 \quad\Longleftrightarrow\quad \sum_{i=1}^p\frac{y_i^2}{c^2\lambda_i}=1. \]</div>
<p>Essa é a equação de uma elipse "alinhada" com semieixos \( c\sqrt{\lambda_i} \) nas coordenadas \( y_i \). A direção de maior variância (\( \lambda_1 \) maior) é o eixo mais longo. Compare com o capítulo 5: lá a forma quadrática era \( \mathbf{x}'\mathbf{A}\mathbf{x} \) e o eixo longo ficava no <i>menor</i> autovalor de \( \mathbf{A} \). Aqui \( \mathbf{A}=\boldsymbol{\Sigma}^{-1} \), cujos autovalores são \( 1/\lambda_i \): tudo consistente.</p>

<div class="exemplo"><h4>\( \boldsymbol{\mu}=(1,2)' \) e \( \boldsymbol{\Sigma}=\begin{bmatrix}5&2\\2&2\end{bmatrix} \)</h4>
<p>Do capítulo 5: \( \lambda_1=6 \), \( \mathbf{e}_1=(2,1)/\sqrt5 \); \( \lambda_2=1 \), \( \mathbf{e}_2=(-1,2)/\sqrt5 \). Para o contorno que contém 90% da probabilidade (em \( p=2 \), \( c^2=\chi^2_2(0{,}90)=4{,}605 \); veja a seção 6-3), \( c=2{,}146 \):</p>
<ul>
<li>semieixo maior: \( c\sqrt{\lambda_1}=2{,}146\cdot2{,}449=5{,}26 \), na direção \( (2,1) \);</li>
<li>semieixo menor: \( c\sqrt{\lambda_2}=2{,}146 \), na direção \( (-1,2) \).</li>
</ul>
<p>Para o contorno de 50% (\( c^2=1{,}386 \), \( c=1{,}177 \)): semieixos 2,88 e 1,18.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 360 260" width="360">
  <defs><marker id="ar62" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <ellipse cx="180" cy="130" rx="131" ry="54" transform="rotate(-26.57 180 130)" style="fill:var(--c1);fill-opacity:.10;stroke:var(--c1);stroke-width:2"/>
  <ellipse cx="180" cy="130" rx="72" ry="29" transform="rotate(-26.57 180 130)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <line x1="180" y1="130" x2="298" y2="71" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#ar62)"/>
  <line x1="180" y1="130" x2="156" y2="82" style="stroke:var(--c3);stroke-width:2.5" marker-end="url(#ar62)"/>
  <circle cx="180" cy="130" r="3" style="fill:currentColor"/>
  <text x="300" y="68" style="fill:var(--c2);font-size:12px;font-weight:700">e₁, c√λ₁ = 5,26</text>
  <text x="70" y="76" style="fill:var(--c3);font-size:12px;font-weight:700">e₂, c√λ₂ = 2,15</text>
  <text x="186" y="146" style="fill:currentColor;font-size:11px">μ = (1, 2)</text>
  <text x="10" y="248" style="fill:var(--c1);font-size:11px">elipses de 50% e de 90% (escala: 1 unidade = 25 px nos dois eixos)</text>
</svg>
<figcaption>Contornos da normal bivariada com os eixos principais. O eixo maior segue o autovetor do maior autovalor.</figcaption>
</figure>

<p>Arraste \( \rho \) e acompanhe a elipse: com \( \rho=0 \) e variâncias iguais ela é um círculo; ao crescer \( |\rho| \), vira uma elipse cada vez mais estreita, com eixo maior na diagonal (positiva se \( \rho>0 \), negativa se \( \rho<0 \)).</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":-0.6}'></div>

<div class="atencao"><p><b>Pegadinha:</b> o <i>comprimento</i> dos eixos depende da probabilidade escolhida (via \( c^2 \)), mas a <i>direção</i> e a <i>razão</i> entre eles dependem só de \( \boldsymbol{\Sigma} \). Aqui, razão \( \sqrt{\lambda_1/\lambda_2}=\sqrt6\approx2{,}45 \) para qualquer contorno.</p></div>

<h3>Agora em R</h3>
<pre class="r">mu &lt;- c(1, 2); Sigma &lt;- matrix(c(5, 2, 2, 2), 2)
e  &lt;- eigen(Sigma)
c2 &lt;- qchisq(0.90, df = 2)             # c^2 do contorno de 90%
sqrt(c2 * e$values)                    # semieixos: 5,26 e 2,15
e$vectors                              # direções dos eixos (sinal é arbitrário)

# desenhar a elipse: transformar o círculo unitário
t &lt;- seq(0, 2 * pi, length.out = 200)
circulo &lt;- rbind(cos(t), sin(t))
elipse  &lt;- mu + e$vectors %*% diag(sqrt(c2 * e$values)) %*% circulo

plot(t(elipse), type = "l", asp = 1, xlab = "x1", ylab = "x2", lwd = 2)
points(mu[1], mu[2], pch = 19)
for (i in 1:2) {                       # os dois eixos principais
  ponta &lt;- sqrt(c2 * e$values[i]) * e$vectors[, i]
  segments(mu[1] - ponta[1], mu[2] - ponta[2], mu[1] + ponta[1], mu[2] + ponta[2], col = i + 1, lwd = 2)
}</pre>
<p>Os semieixos impressos conferem com a conta manual. No gráfico, o segmento vermelho (maior autovalor) é bem mais comprido que o verde, e os dois são perpendiculares.</p>

<div class="quiz" data-correta="3">
  <p>Numa normal bivariada com variâncias iguais e \( \rho>0 \), qual a direção do eixo maior do contorno?</p>
  <ol><li>Horizontal</li><li>A diagonal "descendo" (inclinação −1)</li><li>A diagonal "subindo" (inclinação +1)</li></ol>
  <div class="explica">Com variâncias iguais, o autovetor de maior autovalor é \( (1,1)/\sqrt2 \) se \( \rho>0 \), isto é, a diagonal que sobe. Com \( \rho<0 \) seria \( (1,-1)/\sqrt2 \).</div>
</div>

<div class="sintese"><ul>
<li>Contorno: \( (\mathbf{x}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu})=c^2 \): elipse (elipsoide) centrada em \( \boldsymbol{\mu} \).</li>
<li>Eixos nas direções \( \mathbf{e}_i \), semieixos \( c\sqrt{\lambda_i} \); eixo maior = maior variância.</li>
<li>\( c^2 \) vem da qui-quadrado (próxima seção).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-3',
      titulo: 'Distância de Mahalanobis e a qui-quadrado',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Quanto de probabilidade cabe dentro de uma elipse? E a partir de que distância um caso passa a ser suspeito? Há uma resposta exata, e ela usa uma distribuição que você já conhece, a qui-quadrado.</p>

<div class="ideia"><p><b>Ideia central:</b> se \( \mathbf{X}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}) \), então a <b>distância de Mahalanobis ao quadrado</b> \( d^2=(\mathbf{X}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{X}-\boldsymbol{\mu}) \) tem distribuição \( \chi^2_p \).</p></div>

<h3>Por quê?</h3>
<p>Branqueie o vetor (seção 5-9): \( \mathbf{Z}=\boldsymbol{\Sigma}^{-1/2}(\mathbf{X}-\boldsymbol{\mu})\sim N_p(\mathbf{0},\mathbf{I}) \). Seus \( p \) componentes são normais padrão independentes, e \( d^2=\mathbf{Z}'\mathbf{Z}=Z_1^2+\cdots+Z_p^2 \) é, por definição, uma qui-quadrado com \( p \) graus de liberdade. Daí:</p>
<div class="formula">\[ P\big(d^2\le\chi^2_p(1-\alpha)\big)=1-\alpha \]</div>
<p>O elipsoide sólido \( \{\mathbf{x}:d^2\le\chi^2_p(1-\alpha)\} \) contém probabilidade \( 1-\alpha \). Ele é o análogo multivariado do intervalo \( \mu\pm1{,}96\sigma \). Valores críticos (\( c^2 \)):</p>
<table>
<tr><th>p</th><th>50%</th><th>90%</th><th>95%</th><th>99%</th></tr>
<tr><td>1</td><td>0,45</td><td>2,71</td><td>3,84</td><td>6,63</td></tr>
<tr><td>2</td><td>1,39</td><td>4,61</td><td>5,99</td><td>9,21</td></tr>
<tr><td>3</td><td>2,37</td><td>6,25</td><td>7,81</td><td>11,34</td></tr>
<tr><td>5</td><td>4,35</td><td>9,24</td><td>11,07</td><td>15,09</td></tr>
<tr><td>10</td><td>9,34</td><td>15,99</td><td>18,31</td><td>23,21</td></tr>
</table>
<p>Em \( p=1 \), \( c^2=3{,}84=1{,}96^2 \): é o intervalo de 95% que você conhece. Note que, para a mesma cobertura, o elipsoide <i>cresce</i> com \( p \): em 10 dimensões o contorno de 95% está a \( \sqrt{18{,}31}\approx4{,}3 \) desvios-padrão do centro.</p>

<div class="exemplo"><h4>Quão raro é um caso?</h4>
<p>Seja \( \boldsymbol{\mu}=(0,0)' \) e \( \boldsymbol{\Sigma}=\begin{bmatrix}5&4\\4&5\end{bmatrix} \) (\( |\boldsymbol{\Sigma}|=9 \), \( \boldsymbol{\Sigma}^{-1}=\tfrac19\begin{bmatrix}5&-4\\-4&5\end{bmatrix} \)).</p>
<ul>
<li>\( \mathbf{x}=(3,3) \): \( d^2=(5\cdot9-2\cdot4\cdot9+5\cdot9)/9=2 \). Como \( 2&lt;5{,}99 \), está dentro do contorno de 95%: nada de estranho.</li>
<li>\( \mathbf{x}=(3,-3) \): \( d^2=(45+72+45)/9=18 \). \( P(\chi^2_2>18)=e^{-9}\approx0{,}00012 \): um caso em oito mil. Muito atípico.</li>
</ul>
<p>Mesma distância euclidiana (\( \sqrt{18} \)), probabilidades muito diferentes. Para \( p=2 \) vale a fórmula exata \( P(\chi^2_2>c^2)=e^{-c^2/2} \).</p></div>

<p>A área sombreada abaixo é \( P(\chi^2_2\le5{,}99)=0{,}95 \): mude \( k \) para ver como a distribuição desloca para a direita quando \( p \) cresce.</p>
<div class="viz" data-viz="continua" data-params='{"dist":"qui2","valores":{"k":2},"de":0,"ate":5.99,"area":true}'></div>

<div class="atencao"><p><b>Pegadinha:</b> o resultado exato vale com \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \) <i>conhecidos</i>. Com \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) estimados, \( d^2 \) é só aproximadamente qui-quadrado, e a aproximação melhora com \( n \) grande (simplificação usada em todo o capítulo). O exercício 10 mostra o efeito em amostras pequenas.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">mu &lt;- c(1, 2); Sigma &lt;- matrix(c(5, 2, 2, 2), 2)
qchisq(c(0.5, 0.9, 0.95), df = 2)          # valores críticos para p = 2
set.seed(7)
X  &lt;- MASS::mvrnorm(5000, mu, Sigma)        # 5000 observações da normal
d2 &lt;- mahalanobis(X, mu, Sigma)             # d^2 de cada uma

mean(d2 &lt;= qchisq(0.50, 2))                # fração dentro do contorno de 50%
mean(d2 &lt;= qchisq(0.90, 2))                # de 90%
mean(d2 &lt;= qchisq(0.95, 2))                # de 95%
c(mean(d2), var(d2))                        # qui-quadrado(2): média 2, variância 4

hist(d2, freq = FALSE, breaks = 30, main = "d2 e a densidade qui-quadrado(2)")
curve(dchisq(x, df = 2), add = TRUE, lwd = 2)
pchisq(18, df = 2, lower.tail = FALSE)      # o caso (3,-3) do exemplo, com Sigma = [[5,4],[4,5]]</pre>
<p>As frações simuladas ficam em 0,50, 0,90 e 0,95 (aproximadamente), a média de \( d^2 \) perto de 2 e a variância perto de 4, e o histograma acompanha a curva. O último valor é 0,00012.</p>

<div class="quiz" data-correta="1">
  <p>Uma observação de uma normal com p = 3 tem d² = 9. O que se conclui?</p>
  <ol><li>Está além do contorno de 95% (valor crítico 7,81): é um caso atípico</li><li>Está dentro do contorno de 95%</li><li>Nada, pois d² não se compara com a qui-quadrado</li></ol>
  <div class="explica">\( \chi^2_3(0{,}95)=7{,}81 \) e \( 9>7{,}81 \): menos de 5% das observações ficam tão longe. (Com \( \chi^2_3(0{,}99)=11{,}34 \), ainda não passa de 1%.)</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{X}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma})\Rightarrow d^2\sim\chi^2_p \).</li>
<li>Elipsoide \( d^2\le\chi^2_p(1-\alpha) \): contém probabilidade \( 1-\alpha \). Semieixos \( \sqrt{\chi^2_p(1-\alpha)\lambda_i} \).</li>
<li>\( d^2>\chi^2_p(0{,}975) \) é uma regra comum para sinalizar casos atípicos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-4',
      titulo: 'Propriedades: combinações lineares e marginais',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Por que a normal domina a estatística multivariada? Porque ela é "fechada" sob as operações que mais fazemos: somar variáveis, tirar subconjuntos, fazer combinações. O resultado continua sendo normal, e os parâmetros saem direto de \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \).</p>

<div class="ideia"><p><b>Ideia central:</b> qualquer combinação linear de variáveis conjuntamente normais é normal. Os parâmetros são os do capítulo 5: média \( \mathbf{a}'\boldsymbol{\mu} \), variância \( \mathbf{a}'\boldsymbol{\Sigma}\mathbf{a} \).</p></div>

<h3>As propriedades (para \( \mathbf{X}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}) \))</h3>
<table>
<tr><th>#</th><th>Propriedade</th><th>Em símbolos</th></tr>
<tr><td>1</td><td>Combinação linear escalar</td><td>\( \mathbf{a}'\mathbf{X}\sim N(\mathbf{a}'\boldsymbol{\mu},\ \mathbf{a}'\boldsymbol{\Sigma}\mathbf{a}) \)</td></tr>
<tr><td>2</td><td>Várias combinações</td><td>\( \mathbf{A}\mathbf{X}+\mathbf{d}\sim N_q(\mathbf{A}\boldsymbol{\mu}+\mathbf{d},\ \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}') \)</td></tr>
<tr><td>3</td><td>Subvetores (marginais) são normais</td><td>\( \mathbf{X}_1\sim N_q(\boldsymbol{\mu}_1,\boldsymbol{\Sigma}_{11}) \): basta pegar as linhas e colunas certas</td></tr>
<tr><td>4</td><td>Covariância zero entre blocos \( \Leftrightarrow \) independência</td><td>\( \boldsymbol{\Sigma}_{12}=\mathbf{0}\Leftrightarrow\mathbf{X}_1\perp\mathbf{X}_2 \)</td></tr>
<tr><td>5</td><td>Condicionais são normais</td><td>seção 6-5</td></tr>
<tr><td>6</td><td>\( d^2\sim\chi^2_p \)</td><td>seção 6-3</td></tr>
</table>

<p>A prova usa a <b>função característica</b> \( \varphi(\mathbf{t})=E(e^{i\mathbf{t}'\mathbf{X}})=\exp\{i\mathbf{t}'\boldsymbol{\mu}-\tfrac12\mathbf{t}'\boldsymbol{\Sigma}\mathbf{t}\} \), que identifica a distribuição de modo único. Aplicá-la a \( \mathbf{A}\mathbf{X} \) mostra a propriedade 2. Há uma recíproca valiosa (<i>Cramér-Wold</i>): \( \mathbf{X} \) é normal multivariado <b>se e somente se toda</b> combinação \( \mathbf{a}'\mathbf{X} \) é normal. É por isso que, para testar normalidade, olhamos combinações lineares (seção 6-7).</p>

<figure class="diagrama">
<svg viewBox="0 0 340 220" width="340">
  <ellipse cx="170" cy="100" rx="105" ry="38" transform="rotate(-30 170 100)" style="fill:var(--c1);fill-opacity:.13;stroke:var(--c1);stroke-width:2"/>
  <line x1="40" y1="175" x2="300" y2="25" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/>
  <path d="M 60 190 C 100 190 125 190 150 150 C 165 125 175 125 190 150 C 215 190 240 190 280 190" transform="translate(0 0)" style="fill:none;stroke:var(--c3);stroke-width:2"/>
  <text x="60" y="210" style="fill:var(--c3);font-size:12px">distribuição de a'X: também normal</text>
  <text x="236" y="26" style="fill:var(--c2);font-size:12px">direção a</text>
</svg>
<figcaption>Projetar a nuvem normal numa direção qualquer a produz uma distribuição normal unidimensional. Todas as projeções têm formato de sino.</figcaption>
</figure>

<div class="exemplo"><h4>Duas combinações independentes</h4>
<p>\( \mathbf{X}\sim N_2(\boldsymbol{\mu},\boldsymbol{\Sigma}) \) com \( \boldsymbol{\mu}=(2,4)' \), \( \boldsymbol{\Sigma}=\begin{bmatrix}4&1\\1&2\end{bmatrix} \).</p>
<ul>
<li>\( U=X_1+X_2 \): média 6; variância \( 4+2+2=8 \). \( U\sim N(6,8) \).</li>
<li>\( V=3X_1-5X_2 \): média \( 6-20=-14 \); variância \( 9\cdot4+25\cdot2-2\cdot15\cdot1=56 \). \( V\sim N(-14,56) \).</li>
<li>\( \mathrm{Cov}(U,V)=3\cdot4+(-5+3)\cdot1-5\cdot2=12-2-10=0 \). Como \( (U,V) \) é conjuntamente normal (função linear de \( \mathbf{X} \)), \( U \) e \( V \) são <b>independentes</b>.</li>
<li>Marginal: \( X_2\sim N(4,2) \), lida diretamente de \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \).</li>
</ul></div>

<div class="atencao"><p><b>Pegadinha:</b> \( X_1 \) e \( X_2 \) <i>cada uma</i> normal <b>não garante</b> que o par seja normal bivariado (seção 6-5 traz um contraexemplo). Por isso, verificar só histogramas das marginais não basta para afirmar normalidade multivariada, embora a falha das marginais já a refute.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">set.seed(3)
mu &lt;- c(2, 4); Sigma &lt;- matrix(c(4, 1, 1, 2), 2)
X &lt;- MASS::mvrnorm(20000, mu, Sigma)

U &lt;- X[, 1] + X[, 2]            # teoria: N(6, 8)
V &lt;- 3 * X[, 1] - 5 * X[, 2]    # teoria: N(-14, 56)
c(mean(U), var(U))
c(mean(V), var(V))
cor(U, V)                       # perto de 0: independentes

a &lt;- c(3, -5)
drop(t(a) %*% Sigma %*% a)      # variância teórica de V: 56
qqnorm(V); qqline(V)            # combinação linear de normais: pontos sobre a reta</pre>
<p>Médias e variâncias simuladas ficam perto dos valores teóricos (6 e 8; −14 e 56), a correlação fica perto de 0 (0,008) e o Q-Q plot de \( V \) é uma reta.</p>

<div class="quiz" data-correta="2">
  <p>Se \( X_1\sim N(0,1) \), \( X_2\sim N(0,1) \) e \( \mathrm{Cov}(X_1,X_2)=0 \), podemos concluir que são independentes?</p>
  <ol><li>Sim, sempre</li><li>Só se \( (X_1,X_2) \) for conjuntamente normal</li><li>Nunca</li></ol>
  <div class="explica">Covariância zero implica independência apenas dentro da normal <i>conjunta</i>. Normais marginais com covariância zero podem ser dependentes (próxima seção).</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{A}\mathbf{X}+\mathbf{d}\sim N_q(\mathbf{A}\boldsymbol{\mu}+\mathbf{d},\mathbf{A}\boldsymbol{\Sigma}\mathbf{A}') \); marginais também são normais.</li>
<li>\( \mathbf{X} \) é normal \( \Leftrightarrow \) toda \( \mathbf{a}'\mathbf{X} \) é normal.</li>
<li>Marginais normais não bastam para normalidade conjunta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-5',
      titulo: 'Distribuições condicionais e independência',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Você sabe a altura de uma pessoa. O que isso diz sobre o peso dela? Na normal multivariada, a resposta é limpa: o peso condicionado à altura é <i>normal</i>, com média que é uma <b>reta</b> na altura e variância <b>menor</b> que a original.</p>

<div class="ideia"><p><b>Ideia central:</b> condicionar uma normal multivariada dá outra normal. A média condicional é linear no valor observado (é a regressão) e a variância condicional não depende desse valor.</p></div>

<h3>A fórmula</h3>
<p>Particione \( \mathbf{X}=\begin{bmatrix}\mathbf{X}_1\\\mathbf{X}_2\end{bmatrix} \), \( \boldsymbol{\mu}=\begin{bmatrix}\boldsymbol{\mu}_1\\\boldsymbol{\mu}_2\end{bmatrix} \), \( \boldsymbol{\Sigma}=\begin{bmatrix}\boldsymbol{\Sigma}_{11}&\boldsymbol{\Sigma}_{12}\\\boldsymbol{\Sigma}_{21}&\boldsymbol{\Sigma}_{22}\end{bmatrix} \). Então</p>
<div class="formula">\[ \mathbf{X}_1\mid\mathbf{X}_2=\mathbf{x}_2\ \sim\ N\Big(\boldsymbol{\mu}_1+\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}(\mathbf{x}_2-\boldsymbol{\mu}_2),\ \ \boldsymbol{\Sigma}_{11}-\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21}\Big) \]</div>
<p>No caso bivariado, com \( \rho \) a correlação:</p>
<div class="formula">\[ E(X_1\mid x_2)=\mu_1+\rho\frac{\sigma_1}{\sigma_2}(x_2-\mu_2),\qquad \mathrm{Var}(X_1\mid x_2)=\sigma_1^2(1-\rho^2) \]</div>
<p>Interpretação: saber \( x_2 \) <b>desloca</b> a média (na direção da correlação) e <b>encolhe</b> a variância pelo fator \( 1-\rho^2 \). Com \( \rho=0{,}8 \), a variância cai 64%.</p>

<div class="exemplo"><h4>Voltando a \( \boldsymbol{\mu}=(2,4)' \), \( \boldsymbol{\Sigma}=\begin{bmatrix}4&1\\1&2\end{bmatrix} \)</h4>
<p>Observamos \( x_2=6 \). \( E(X_1\mid x_2=6)=2+\tfrac12(6-4)=3 \). \( \mathrm{Var}(X_1\mid x_2)=4-\tfrac{1^2}{2}=3{,}5 \) (a variância original era 4). Portanto, \( X_1\mid X_2=6\sim N(3;\,3{,}5) \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 340 250" width="340">
  <line x1="30" y1="215" x2="320" y2="215" style="stroke:var(--muted)"/><line x1="30" y1="215" x2="30" y2="15" style="stroke:var(--muted)"/>
  <ellipse cx="170" cy="115" rx="92" ry="55" transform="rotate(-67.5 170 115)" style="fill:var(--c1);fill-opacity:.12;stroke:var(--c1);stroke-width:2"/>
  <line x1="70" y1="165" x2="270" y2="65" style="stroke:var(--c2);stroke-width:2.5"/>
  <line x1="206" y1="20" x2="206" y2="205" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="204" y1="29" x2="208" y2="29" style="stroke:var(--c3);stroke-width:2"/>
  <line x1="206" y1="29" x2="206" y2="161" style="stroke:var(--c3);stroke-width:5;opacity:.5"/>
  <circle cx="206" cy="97" r="4" style="fill:var(--c3)"/>
  <circle cx="170" cy="115" r="3" style="fill:currentColor"/>
  <text x="272" y="62" style="fill:var(--c2);font-size:12px">E(X₁ | x₂)</text>
  <text x="212" y="190" style="fill:var(--c3);font-size:11px">faixa condicional</text>
  <text x="290" y="232" style="fill:currentColor;font-size:12px">x₂</text><text x="14" y="22" style="fill:currentColor;font-size:12px">x₁</text>
</svg>
<figcaption>A reta é a média condicional de X₁ dado x₂. Em x₂ = 6 (tracejado), a faixa verde é a distribuição condicional: centrada na reta e mais estreita que a faixa de X₁ sem condição.</figcaption>
</figure>

<h3>Independência e o contraexemplo</h3>
<p>Dentro da normal conjunta, \( \boldsymbol{\Sigma}_{12}=\mathbf{0} \) torna a média condicional constante e a variância condicional igual à marginal: condicionar não muda nada, ou seja, independência. Fora da normal conjunta isso falha. Contraexemplo clássico: \( X_1\sim N(0,1) \) e \( X_2=S\cdot X_1 \), onde \( S=\pm1 \) com chance igual e independente de \( X_1 \). Então \( X_2\sim N(0,1) \) também, \( \mathrm{Cov}(X_1,X_2)=E(S)E(X_1^2)=0 \), mas \( |X_2|=|X_1| \): totalmente dependentes. O par vive em duas retas e não é normal bivariado.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">mu &lt;- c(2, 4); Sigma &lt;- matrix(c(4, 1, 1, 2), 2)
x2 &lt;- 6
mu_c  &lt;- mu[1] + Sigma[1, 2] / Sigma[2, 2] * (x2 - mu[2])   # média condicional
var_c &lt;- Sigma[1, 1] - Sigma[1, 2]^2 / Sigma[2, 2]           # variância condicional
c(mu_c, var_c)

# conferindo: simular muito e olhar só os casos com X2 perto de 6
set.seed(5)
X &lt;- MASS::mvrnorm(200000, mu, Sigma)
sel &lt;- X[abs(X[, 2] - x2) &lt; 0.05, 1]
c(length(sel), mean(sel), var(sel))

# caso geral em blocos: X1 dado (X2, X3) = (4, 1)
mu3 &lt;- c(1, 2, 3); S3 &lt;- matrix(c(4, 1, 0, 1, 9, 3, 0, 3, 16), 3)
S12 &lt;- S3[1, 2:3, drop = FALSE]; S22 &lt;- S3[2:3, 2:3]
x23 &lt;- c(4, 1)
mu3[1] + S12 %*% solve(S22) %*% (x23 - mu3[2:3])      # média condicional
S3[1, 1] - S12 %*% solve(S22) %*% t(S12)              # variância condicional

# contraexemplo: marginais normais, covariância zero, mas dependentes
set.seed(11)
x1 &lt;- rnorm(10000); s &lt;- sample(c(-1, 1), 10000, replace = TRUE); x2s &lt;- s * x1
cor(x1, x2s)            # ~ 0
cor(x1^2, x2s^2)        # 1: |x2| = |x1|</pre>
<p>A simulação reproduz 3,0 e 3,5 (3,05 e 3,60 com 2090 casos selecionados). No caso de 3 variáveis a média condicional é 1,28 e a variância 3,88 (menor que 4). No contraexemplo, a correlação é praticamente 0, mas \( \mathrm{cor}(x_1^2,x_2^2)=1 \) revela a dependência.</p>

<div class="quiz" data-correta="3">
  <p>Numa normal bivariada com σ₁² = 25 e ρ = 0,6, qual é a variância de X₁ dado X₂ = x₂?</p>
  <ol><li>25</li><li>25 · 0,6 = 15</li><li>25 · (1 − 0,36) = 16</li></ol>
  <div class="explica">\( \mathrm{Var}(X_1\mid x_2)=\sigma_1^2(1-\rho^2)=25\cdot0{,}64=16 \), qualquer que seja \( x_2 \).</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{X}_1\mid\mathbf{x}_2 \) é normal: média \( \boldsymbol{\mu}_1+\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}(\mathbf{x}_2-\boldsymbol{\mu}_2) \), covariância \( \boldsymbol{\Sigma}_{11}-\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21} \).</li>
<li>Bivariada: média \( \mu_1+\rho\frac{\sigma_1}{\sigma_2}(x_2-\mu_2) \), variância \( \sigma_1^2(1-\rho^2) \).</li>
<li>Covariância zero \( \Leftrightarrow \) independência só na normal conjunta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-6',
      titulo: 'Estimação e distribuição amostral de X̄ e S',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Na prática ninguém conhece \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \): temos uma amostra e estimamos. Como a normal é tão bem comportada, sabemos exatamente como \( \bar{\mathbf{X}} \) e \( \mathbf{S} \) variam de amostra para amostra, e é isso que sustenta os testes do capítulo 7.</p>

<div class="ideia"><p><b>Ideia central:</b> numa amostra aleatória \( \mathbf{X}_1,\dots,\mathbf{X}_n \) de \( N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}) \), \( \bar{\mathbf{X}} \) e \( \mathbf{S} \) são os estimadores de máxima verossimilhança (a menos do divisor), são independentes e têm distribuições conhecidas: \( \bar{\mathbf{X}}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}/n) \) e \( (n-1)\mathbf{S}\sim W_{n-1}(\boldsymbol{\Sigma}) \) (Wishart).</p></div>

<h3>Máxima verossimilhança</h3>
<p>Com observações independentes, a verossimilhança é o produto das densidades. Tomando o logaritmo e usando \( \sum_j(\mathbf{x}_j-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\mathbf{x}_j-\boldsymbol{\mu})=\mathrm{tr}\big[\boldsymbol{\Sigma}^{-1}\sum_j(\mathbf{x}_j-\bar{\mathbf{x}})(\mathbf{x}_j-\bar{\mathbf{x}})'\big]+n(\bar{\mathbf{x}}-\boldsymbol{\mu})'\boldsymbol{\Sigma}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu}) \), o máximo ocorre em</p>
<div class="formula">\[ \hat{\boldsymbol{\mu}}=\bar{\mathbf{x}},\qquad \hat{\boldsymbol{\Sigma}}=\frac1n\sum_{j=1}^n(\mathbf{x}_j-\bar{\mathbf{x}})(\mathbf{x}_j-\bar{\mathbf{x}})'=\frac{n-1}{n}\mathbf{S} \]</div>
<ul>
<li>O EMV de \( \boldsymbol{\Sigma} \) é <i>levemente viesado</i>; por isso se usa \( \mathbf{S} \) (divisor \( n-1 \)), não viesado.</li>
<li><b>Invariância:</b> o EMV de uma função dos parâmetros é a função dos EMVs. Ex.: o EMV da correlação \( \rho_{12} \) é \( r_{12} \); o de \( |\boldsymbol{\Sigma}| \) é \( |\hat{\boldsymbol{\Sigma}}| \).</li>
<li><b>Estatísticas suficientes:</b> \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) resumem <i>toda</i> a informação da amostra sobre \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \) (sob normalidade). Os dados individuais não acrescentam nada.</li>
</ul>

<h3>Distribuições amostrais</h3>
<table>
<tr><th>Quantidade</th><th>Distribuição</th><th>Univariado correspondente</th></tr>
<tr><td>\( \bar{\mathbf{X}} \)</td><td>\( N_p(\boldsymbol{\mu},\ \tfrac1n\boldsymbol{\Sigma}) \)</td><td>\( \bar X\sim N(\mu,\sigma^2/n) \)</td></tr>
<tr><td>\( (n-1)\mathbf{S} \)</td><td>Wishart \( W_{n-1}(\boldsymbol{\Sigma}) \): soma de \( n-1 \) produtos externos \( \mathbf{Z}_j\mathbf{Z}_j' \), com \( \mathbf{Z}_j\sim N_p(\mathbf{0},\boldsymbol{\Sigma}) \)</td><td>\( (n-1)s^2\sim\sigma^2\chi^2_{n-1} \)</td></tr>
<tr><td>\( \bar{\mathbf{X}} \) e \( \mathbf{S} \)</td><td>independentes</td><td>\( \bar X \) e \( s^2 \) independentes</td></tr>
</table>
<p>A Wishart é a "qui-quadrado de matrizes": com \( p=1 \) ela se reduz à \( \sigma^2\chi^2_{n-1} \). O ponto prático é que a matriz \( \mathbf{S} \) tem distribuição conhecida, e isso gera a exata do \( T^2 \) (capítulo 7).</p>

<h3>Amostras grandes: não precisa de normalidade</h3>
<p>A <b>lei dos grandes números</b> multivariada garante \( \bar{\mathbf{X}}\to\boldsymbol{\mu} \) e \( \mathbf{S}\to\boldsymbol{\Sigma} \). O <b>teorema central do limite</b> multivariado diz que, para qualquer população com média \( \boldsymbol{\mu} \) e covariância \( \boldsymbol{\Sigma} \) finitas, \( \sqrt n(\bar{\mathbf{X}}-\boldsymbol{\mu}) \) é aproximadamente \( N_p(\mathbf{0},\boldsymbol{\Sigma}) \), e portanto \( n(\bar{\mathbf{X}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{X}}-\boldsymbol{\mu})\approx\chi^2_p \). Isso permite inferência sobre médias mesmo sem normalidade se \( n-p \) for grande (a aproximação precisa de \( n \) maior quanto maior o \( p \) e a assimetria).</p>

<div class="viz" data-viz="tlc" data-params='{"base":"exponencial","n":10}'></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">set.seed(10)
mu &lt;- c(2, 4); Sigma &lt;- matrix(c(4, 1, 1, 2), 2); n &lt;- 20; B &lt;- 2000

# 2000 amostras de tamanho 20: guardamos a média de cada uma
medias &lt;- t(replicate(B, colMeans(MASS::mvrnorm(n, mu, Sigma))))
colMeans(medias)          # perto de mu
cov(medias)               # perto de Sigma / n
Sigma / n

# S é não viesado; o EMV (divisor n) tem viés para baixo
Ss &lt;- replicate(B, { x &lt;- MASS::mvrnorm(n, mu, Sigma)
                    c(cov(x)[1, 1], cov(x)[1, 2], cov(x)[2, 2]) })
rowMeans(Ss)                     # perto de 4, 1, 2 (s11, s12, s22)
rowMeans(Ss) * (n - 1) / n       # com divisor n: perto de 3,8 / 0,95 / 1,9</pre>
<p>A covariância das médias amostrais fica próxima de \( \boldsymbol{\Sigma}/20=\begin{bmatrix}0{,}20&0{,}05\\0{,}05&0{,}10\end{bmatrix} \). A média das \( \mathbf{S} \) recupera 4, 1 e 2 (cerca de 4,01; 0,97; 1,99), enquanto com divisor \( n \) ficam 5% abaixo (3,81; 0,92; 1,89).</p>

<div class="quiz" data-correta="2">
  <p>Qual é a matriz de covariância de \( \bar{\mathbf{X}} \), a média de n = 25 vetores independentes com covariância \( \boldsymbol{\Sigma} \)?</p>
  <ol><li>\( \boldsymbol{\Sigma} \)</li><li>\( \boldsymbol{\Sigma}/25 \)</li><li>\( \boldsymbol{\Sigma}/5 \)</li></ol>
  <div class="explica">Como na univariada (\( \sigma^2/n \)), toda a matriz é dividida por \( n \): \( \mathrm{Cov}(\bar{\mathbf{X}})=\boldsymbol{\Sigma}/n \). O desvio-padrão cai por \( \sqrt{25}=5 \), a variância por 25.</div>
</div>

<div class="sintese"><ul>
<li>EMV: \( \hat{\boldsymbol{\mu}}=\bar{\mathbf{x}} \), \( \hat{\boldsymbol{\Sigma}}=\frac{n-1}{n}\mathbf{S} \); \( (\bar{\mathbf{x}},\mathbf{S}) \) são suficientes.</li>
<li>\( \bar{\mathbf{X}}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}/n) \), \( (n-1)\mathbf{S}\sim W_{n-1}(\boldsymbol{\Sigma}) \), independentes.</li>
<li>Amostra grande: TCL multivariado e \( n(\bar{\mathbf{X}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{X}}-\boldsymbol{\mu})\approx\chi^2_p \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-7',
      titulo: 'Verificando normalidade multivariada e detectando outliers',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Quase todos os métodos dos próximos capítulos supõem dados normais multivariados. Como saber se a suposição é razoável? Não existe um teste perfeito, mas há um roteiro: olhar as marginais, olhar os pares, olhar \( d^2 \) e, por fim, aplicar testes formais.</p>

<div class="ideia"><p><b>Ideia central:</b> se os dados são normais multivariados, então (i) cada variável é normal, (ii) todo par forma nuvem elíptica, e (iii) os \( d_j^2 \) seguem uma \( \chi^2_p \). O <b>gráfico qui-quadrado</b> compara os \( d_j^2 \) ordenados com os quantis da \( \chi^2_p \): os pontos devem seguir a reta de 45° pela origem.</p></div>

<h3>O roteiro</h3>
<ol>
<li><b>Marginais:</b> Q-Q plot de cada variável (de preferência com envelope de confiança) e teste de Shapiro-Wilk ou Anderson-Darling. Histograma sozinho é um mau teste: não tem incerteza.</li>
<li><b>Pares:</b> gráficos de dispersão com formato elíptico.</li>
<li><b>Gráfico qui-quadrado:</b> calcule \( d_j^2=(\mathbf{x}_j-\bar{\mathbf{x}})'\mathbf{S}^{-1}(\mathbf{x}_j-\bar{\mathbf{x}}) \), ordene \( d^2_{(1)}\le\cdots\le d^2_{(n)} \) e plote contra \( \chi^2_p\big((j-\tfrac12)/n\big) \).</li>
<li><b>Testes formais:</b> ver tabela.</li>
</ol>

<table>
<tr><th>Teste</th><th>Ideia</th></tr>
<tr><td><b>Mardia</b></td><td>Assimetria multivariada (estatística \( \approx\chi^2 \) com \( p(p+1)(p+2)/6 \) g.l.) e curtose multivariada (\( \approx \) normal, com valor esperado \( p(p+2) \) sob normalidade). Dois testes, um para cada característica.</td></tr>
<tr><td><b>Henze-Zirkler</b></td><td>Distância ponderada entre a função característica empírica e a da normal. Consistente contra muitas alternativas.</td></tr>
<tr><td><b>Royston</b></td><td>Aplica Shapiro-Wilk em cada variável e combina os resultados numa estatística única (\( \approx\chi^2 \)).</td></tr>
</table>
<p>No R, o pacote <code>MVN</code> reúne esses testes em <code>mvn(dados, mvn_test = "mardia" | "hz" | "royston")</code>. (Aqui usamos a interface da versão 6.)</p>

<div class="atencao"><p><b>Pegadinha:</b> p-valor não é prova de normalidade. Com \( n \) pequeno os testes têm pouco poder e quase nunca rejeitam; com \( n \) enorme, rejeitam desvios que não importam na prática. Use os testes junto com os gráficos. Além disso, métodos que dependem só de \( \bar{\mathbf{X}} \) (como o \( T^2 \)) toleram desvios moderados quando \( n \) é grande (seção 6-6).</p></div>

<h3>Outliers multivariados</h3>
<p>Um outlier multivariado é um caso com \( d^2 \) grande, mesmo que cada coordenada pareça normal (como na figura da seção 5-1). Regra prática: investigue casos com \( d_j^2>\chi^2_p(0{,}975) \). Esperam-se 2,5% de falsos alarmes sob normalidade, então 2 ou 3 casos em 100 nessa condição <i>não</i> são problema. Antes de apagar, verifique erro de digitação ou de medida; a decisão deve ser justificada, não automática.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS,MVN">library(MVN)
set.seed(21)
Xn &lt;- MASS::mvrnorm(100, c(10, 5), matrix(c(4, 1.5, 1.5, 2), 2))        # normal
Xs &lt;- exp(MASS::mvrnorm(100, c(1, 0.5), matrix(c(.3, .15, .15, .4), 2)))  # lognormal: assimétrica
colnames(Xn) &lt;- colnames(Xs) &lt;- c("X1", "X2")

# gráfico qui-quadrado: d2 ordenado x quantis qui-quadrado
graf_qui2 &lt;- function(X, titulo) {
  n &lt;- nrow(X); p &lt;- ncol(X)
  d2 &lt;- sort(mahalanobis(X, colMeans(X), cov(X)))
  q  &lt;- qchisq((1:n - 0.5) / n, df = p)
  plot(q, d2, pch = 19, cex = 0.6, main = titulo, xlab = "quantis qui-quadrado", ylab = "d2 ordenado")
  abline(0, 1)
}
par(mfrow = c(1, 2))
graf_qui2(Xn, "Dados normais"); graf_qui2(Xs, "Dados lognormais")
par(mfrow = c(1, 1))

# testes formais (olhe a coluna 'p.value')
mvn(Xn, mvn_test = "mardia")$multivariate_normality
mvn(Xn, mvn_test = "hz")$multivariate_normality
mvn(Xs, mvn_test = "mardia")$multivariate_normality
mvn(Xs, mvn_test = "hz")$multivariate_normality
mvn(Xs, mvn_test = "royston")$multivariate_normality

# outliers por d2: quantos acima de qui2(0,975) com p = 2?
sum(mahalanobis(Xn, colMeans(Xn), cov(Xn)) &gt; qchisq(0.975, 2))
sum(mahalanobis(Xs, colMeans(Xs), cov(Xs)) &gt; qchisq(0.975, 2))</pre>
<p>No gráfico, os dados normais seguem a reta; os lognormais sobem acima dela na cauda direita (distâncias grandes demais). Nos testes, os dados normais não são rejeitados (p-valores 0,30 e 0,49 em Mardia, 0,76 em Henze-Zirkler) e os lognormais são rejeitados por todos (p &lt; 0,001). Nos dois conjuntos aparecem 4 pontos acima do corte de 97,5%: esperado ≈ 2,5, sem alarme.</p>

<div class="quiz" data-correta="3">
  <p>No gráfico qui-quadrado, os pontos formam uma curva que se afasta bem acima da reta nas últimas observações. O que isso sugere?</p>
  <ol><li>Que os dados são normais</li><li>Que há muito pouca variabilidade</li><li>Caudas mais pesadas que a normal (há observações com d² maior que o esperado)</li></ol>
  <div class="explica">Pontos acima da reta no final significam que os maiores \( d^2 \) são maiores do que a \( \chi^2_p \) prevê: outliers ou assimetria/caudas pesadas.</div>
</div>

<div class="sintese"><ul>
<li>Roteiro: marginais, pares, gráfico qui-quadrado de \( d^2 \), testes (Mardia, Henze-Zirkler, Royston).</li>
<li>Outliers: \( d^2>\chi^2_p(0{,}975) \) são suspeitos, não culpados.</li>
<li>Testes dependem de \( n \): sempre combine com gráficos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-8',
      titulo: 'Transformações para quase-normalidade: Box-Cox',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Se os dados forem assimétricos (tempos de espera, rendas, concentrações), a normal não serve. Muitas vezes um bom "esticador" resolve: tirar o logaritmo, a raiz quadrada, o inverso. Em vez de chutar, a família de Box-Cox escolhe a potência pelos dados.</p>

<div class="ideia"><p><b>Ideia central:</b> a transformação de <b>Box-Cox</b> aplica a cada variável positiva uma potência \( \lambda \): \( x^{(\lambda)}=\dfrac{x^\lambda-1}{\lambda} \) para \( \lambda\ne0 \) e \( \ln x \) para \( \lambda=0 \). O \( \lambda \) é escolhido para tornar os dados o mais normais possível.</p></div>

<h3>Como se escolhe \( \lambda \)</h3>
<p>Para cada \( \lambda \), supõe-se que \( x^{(\lambda)} \) é normal e calcula-se a log-verossimilhança <b>perfilada</b> (já com \( \mu \) e \( \sigma^2 \) no máximo):</p>
<div class="formula">\[ \ell(\lambda)=-\frac n2\ln\hat\sigma^2(\lambda)+(\lambda-1)\sum_{j=1}^n\ln x_j \]</div>
<p>O termo \( (\lambda-1)\sum\ln x_j \) é o jacobiano da transformação (corrige a mudança de escala). O \( \hat\lambda \) maximiza \( \ell(\lambda) \). Um <b>intervalo de 95%</b> é o conjunto de \( \lambda \) com \( \ell(\hat\lambda)-\ell(\lambda)\le\tfrac12\chi^2_1(0{,}95)=1{,}92 \). Se o intervalo contém um valor "bonito", use-o: \( \lambda=1 \) (nada), \( 0{,}5 \) (raiz), \( 0 \) (log), \( -1 \) (inverso).</p>
<p>No caso multivariado, a prática simples (Johnson &amp; Wichern, seção 4.8) é transformar cada variável separadamente e <b>re-checar a normalidade conjunta</b>. Também existe a versão conjunta, que escolhe os \( p \) valores de \( \lambda \) maximizando a verossimilhança normal multivariada (por exemplo, <code>car::powerTransform</code>). Sempre confira o resultado: a normalidade das marginais não garante a conjunta.</p>

<p>As curvas abaixo (todas \( x^{(\lambda)} \)) mostram o que cada \( \lambda \) faz: com \( \lambda<1 \) a transformação comprime valores grandes (reduz assimetria à direita); \( \lambda=0 \) é o log.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["log(x)","(pow(x,0.5)-1)/0.5","x-1","(pow(x,-1)-1)/(-1)"],"x":[0.2,4],"y":[-4,3],"rotulos":["λ = 0 (log)","λ = 0,5","λ = 1","λ = −1"],"titulo":"Box-Cox: x^(λ)","xl":"x","yl":"x^(λ)"}'></div>

<div class="exemplo"><h4>Uma amostra lognormal</h4>
<p>Gerando \( n=100 \) valores de uma lognormal, o logaritmo é normal por construção, então esperamos \( \hat\lambda\approx0 \). Resultado típico: \( \hat\lambda=-0{,}1 \), com intervalo de 95% aproximado \( (-0{,}35;\ 0{,}20) \), que contém 0: use o log. Para o par lognormal da seção 6-7, o intervalo de cada variável também contém 0, e após o log os três testes (Mardia, Henze-Zirkler, Royston) deixam de rejeitar.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS,MVN">library(MVN)
set.seed(2)
x &lt;- rlnorm(100, meanlog = 1, sdlog = 0.6)          # amostra assimétrica positiva
bc &lt;- MASS::boxcox(x ~ 1, lambda = seq(-1, 1, 0.05), plotit = FALSE)
lambda_hat &lt;- bc$x[which.max(bc$y)]
lambda_hat                                          # estimativa pontual
range(bc$x[bc$y &gt; max(bc$y) - qchisq(0.95, 1) / 2])  # intervalo de 95%

# caso bivariado: transformar cada variável e re-testar
set.seed(21)
Xn &lt;- MASS::mvrnorm(100, c(10, 5), matrix(c(4, 1.5, 1.5, 2), 2))   # (mesma sequência da seção 6-7)
Xs &lt;- exp(MASS::mvrnorm(100, c(1, 0.5), matrix(c(.3, .15, .15, .4), 2)))
colnames(Xs) &lt;- c("X1", "X2")
for (j in 1:2) {
  b &lt;- MASS::boxcox(Xs[, j] ~ 1, lambda = seq(-1, 1, 0.05), plotit = FALSE)
  print(c(estimativa = b$x[which.max(b$y)], range(b$x[b$y &gt; max(b$y) - 1.92])))
}
mvn(Xs,      mvn_test = "hz")$multivariate_normality   # antes: rejeita
mvn(log(Xs), mvn_test = "hz")$multivariate_normality   # depois do log: não rejeita</pre>
<p>Para a amostra isolada, o \( \hat\lambda \) fica perto de zero (−0,1). Para as duas variáveis, as estimativas são −0,2 e 0,15, com intervalos que incluem o 0. O teste de Henze-Zirkler passa de \( p&lt;0{,}001 \) para \( p\approx0{,}21 \).</p>

<div class="quiz" data-correta="1">
  <p>Uma variável tem intervalo de 95% para λ igual a (0,3; 0,8). Qual transformação "bonita" faz sentido?</p>
  <ol><li>λ = 0,5, a raiz quadrada</li><li>λ = 0, o logaritmo</li><li>λ = 1, nenhuma transformação</li></ol>
  <div class="explica">Só valores dentro do intervalo são compatíveis com os dados. 0,5 está dentro; 0 e 1 estão fora. A raiz quadrada é uma escolha simples e interpretável.</div>
</div>

<div class="sintese"><ul>
<li>Box-Cox: \( (x^\lambda-1)/\lambda \) (ou \( \ln x \) se \( \lambda=0 \)), só para \( x>0 \); \( \hat\lambda \) maximiza a log-verossimilhança perfilada.</li>
<li>Intervalo de 95%: queda de até 1,92 na log-verossimilhança. Prefira valores simples (1, 0,5, 0, −1) dentro dele.</li>
<li>Multivariado: transforme cada variável (ou use a versão conjunta) e <b>re-teste</b> a normalidade conjunta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-9',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<p>Os de 1 a 8 são conceituais e de cálculo. Os de 9 e 10 usam o R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> \( \mathbf{X}\sim N_2(\mathbf{0},\boldsymbol{\Sigma}) \) com variâncias 1 e \( \rho=0{,}6 \). Calcule a densidade em \( (0,0) \) e em \( (1,1) \).</p>
  <details><summary>Dica</summary><p>Pico: \( 1/(2\pi\sqrt{1-\rho^2}) \). Em \( (1,1) \): \( d^2=(z_1^2+z_2^2-2\rho z_1z_2)/(1-\rho^2) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \sqrt{1-0{,}36}=0{,}8 \). Pico: \( 1/(2\pi\cdot0{,}8)=0{,}199 \).</p>
  <p>Em \( (1,1) \): \( d^2=(1+1-1{,}2)/0{,}64=1{,}25 \), então \( f=0{,}199\,e^{-0{,}625}=0{,}199\cdot0{,}535=0{,}106 \).</p>
  <p><b>Resposta:</b> 0,199 e 0,106.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Numa normal com \( p=3 \), uma observação tem \( d^2=9 \). (a) Ela está dentro do contorno de 95%? (b) O p-valor está entre quais valores da tabela?</p>
  <details><summary>Dica</summary><p>Consulte a linha \( p=3 \) da tabela: 95% é 7,81; 99% é 11,34.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( 9>7{,}81 \): fora do contorno de 95%. (b) Como \( 7{,}81<9<11{,}34 \), \( P(\chi^2_3>9) \) está entre 0,01 e 0,05 (valor exato: 0,029).</p>
  <p><b>Resposta:</b> fora do contorno de 95%; p-valor entre 0,01 e 0,05.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> \( \boldsymbol{\mu}=(0,0)' \), \( \boldsymbol{\Sigma}=\begin{bmatrix}5&4\\4&5\end{bmatrix} \). Ache direção e comprimento dos semieixos do contorno de 95%.</p>
  <details><summary>Dica</summary><p>Autovalores 9 e 1, autovetores \( (1,1)/\sqrt2 \) e \( (1,-1)/\sqrt2 \) (exercício 5 do cap. 5). \( c^2=\chi^2_2(0{,}95)=5{,}99 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Semieixos \( c\sqrt{\lambda_i} \): \( \sqrt{5{,}99\cdot9}=7{,}34 \) na direção \( (1,1) \) e \( \sqrt{5{,}99\cdot1}=2{,}45 \) na direção \( (1,-1) \).</p>
  <p><b>Resposta:</b> 7,34 ao longo de \( (1,1) \); 2,45 ao longo de \( (1,-1) \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Para \( \boldsymbol{\Sigma}=\begin{bmatrix}1&\rho\\\rho&1\end{bmatrix} \), mostre que os autovalores são \( 1\pm\rho \) e calcule a razão entre os comprimentos dos eixos quando \( \rho=0{,}8 \).</p>
  <details><summary>Dica</summary><p>\( |\boldsymbol{\Sigma}-\lambda\mathbf{I}|=(1-\lambda)^2-\rho^2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( (1-\lambda)^2=\rho^2\Rightarrow\lambda=1\pm\rho \). Razão dos eixos: \( \sqrt{\lambda_1/\lambda_2}=\sqrt{1{,}8/0{,}2}=\sqrt9=3 \). Para qualquer contorno, o eixo maior é 3 vezes o menor, ao longo de \( (1,1) \) porque \( \rho>0 \).</p>
  <p><b>Resposta:</b> \( \lambda=1\pm\rho \); razão 3:1.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> \( \mathbf{X}\sim N_3(\boldsymbol{\mu},\boldsymbol{\Sigma}) \) com \( \boldsymbol{\mu}=(1,2,3)' \), \( \boldsymbol{\Sigma}=\begin{bmatrix}4&1&0\\1&9&3\\0&3&16\end{bmatrix} \). Qual é a distribuição de \( Y=X_1-X_2+2X_3 \) e \( P(Y>15) \)? (Use \( \Phi(1{,}26)\approx0{,}896 \).)</p>
  <details><summary>Dica</summary><p>Propriedade 1: \( Y\sim N(\mathbf{c}'\boldsymbol{\mu},\mathbf{c}'\boldsymbol{\Sigma}\mathbf{c}) \). Já calculamos no cap. 5 (exercício 6).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \mathbf{c}=(1,-1,2)' \): média 5 e variância 63. \( Y\sim N(5,63) \). \( P(Y>15)=P(Z>(15-5)/\sqrt{63})=P(Z>1{,}26)=1-0{,}896=0{,}104 \).</p>
  <p><b>Resposta:</b> \( N(5,63) \); cerca de 10,4%.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> \( \mathbf{X}\sim N_2 \) com \( \boldsymbol{\mu}=(10,20)' \), \( \boldsymbol{\Sigma}=\begin{bmatrix}25&15\\15&36\end{bmatrix} \). (a) Ache \( \rho \). (b) Distribuição de \( X_1 \) dado \( X_2=26 \). (c) \( P(X_1>15\mid X_2=26) \). (\( \Phi(0{,}577)\approx0{,}718 \).)</p>
  <details><summary>Dica</summary><p>\( \rho=15/(5\cdot6) \). Use as fórmulas condicionais bivariadas.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( \rho=15/30=0{,}5 \).</p>
  <p>(b) Média: \( 10+\tfrac{15}{36}(26-20)=12{,}5 \). Variância: \( 25-\tfrac{15^2}{36}=25-6{,}25=18{,}75 \) (ou \( 25(1-0{,}25) \)). \( X_1\mid x_2=26\sim N(12{,}5;\,18{,}75) \).</p>
  <p>(c) \( z=(15-12{,}5)/\sqrt{18{,}75}=2{,}5/4{,}33=0{,}577 \); \( P=1-0{,}718=0{,}282 \).</p>
  <p><b>Resposta:</b> \( \rho=0{,}5 \); \( N(12{,}5;18{,}75) \); \( \approx28\% \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Seja \( X_1\sim N(0,1) \) e \( X_2=S\,X_1 \), com \( S=\pm1 \) equiprováveis, independente de \( X_1 \). (a) \( X_2 \) é normal? (b) \( X_1+X_2 \) é normal? (c) O que isso diz sobre \( (X_1,X_2) \)?</p>
  <details><summary>Dica</summary><p>Quando \( S=-1 \), quanto vale \( X_1+X_2 \)?</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) Sim: dado \( S \), \( X_2=\pm X_1 \) é \( N(0,1) \) (simetria), então \( X_2\sim N(0,1) \).</p>
  <p>(b) Não: com probabilidade 1/2 (\( S=-1 \)) tem-se \( X_1+X_2=0 \), isto é, um ponto com massa 1/2. Uma normal não tem massa pontual.</p>
  <p>(c) Se \( (X_1,X_2) \) fosse normal bivariada, toda combinação linear seria normal (propriedade 1). Como \( X_1+X_2 \) não é, o par <b>não</b> é normal bivariado, embora as duas marginais sejam normais.</p>
  <p><b>Resposta:</b> (a) sim; (b) não; (c) marginais normais não implicam normal conjunta.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> A log-verossimilhança de Box-Cox de uma variável (concentração de um metabólito) dá \( \hat\lambda=0{,}48 \) com intervalo de 95% \( (0{,}2;\ 0{,}8) \). (a) Qual transformação você usa e por quê? (b) Há valores zero na amostra. O que fazer?</p>
  <details><summary>Dica</summary><p>Box-Cox exige \( x>0 \). Procure o valor "bonito" dentro do intervalo.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) O intervalo exclui 0 (log) e 1 (nada) e contém 0,5. Use a raiz quadrada: é compatível com os dados e fácil de interpretar.</p>
  <p>(b) Com zeros, \( x^\lambda \) e o log falham para \( \lambda\le0 \). Soma-se uma constante pequena e positiva \( c \) a todos os valores (\( x+c \)) antes de ajustar, ou usa-se outra família (por exemplo, Yeo-Johnson). Para \( \lambda=0{,}5 \) os zeros são tolerados (\( \sqrt0=0 \)), mas a estimativa de \( \lambda \) em si exige \( x+c>0 \). Em qualquer caso, re-teste a normalidade depois.</p>
  <p><b>Resposta:</b> raiz quadrada (\( \lambda=0{,}5 \)); somar constante \( c \) ou usar Yeo-Johnson se houver zeros.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Para as 50 flores de <i>Iris versicolor</i> (4 variáveis): faça o gráfico qui-quadrado, rode os testes de Mardia, Henze-Zirkler e Royston, e liste os casos com \( d^2>\chi^2_4(0{,}975) \).</p>
  <details><summary>Dica</summary><p>Use <code>mvn(dados, mvn_test = ...)</code> e <code>mahalanobis</code>; \( p=4 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Selecionamos as colunas, calculamos \( d^2 \) com \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) da própria espécie, plotamos contra os quantis da \( \chi^2_4 \) e aplicamos os testes.</p>
  <pre class="r" data-pacotes="MVN">library(MVN)
Xv &lt;- iris[iris$Species == "versicolor", 1:4]
d2 &lt;- mahalanobis(Xv, colMeans(Xv), cov(Xv))
n &lt;- nrow(Xv)
plot(qchisq((1:n - 0.5) / n, df = 4), sort(d2), pch = 19, xlab = "quantis qui-quadrado(4)", ylab = "d2 ordenado")
abline(0, 1)

mvn(Xv, mvn_test = "mardia")$multivariate_normality
mvn(Xv, mvn_test = "hz")$multivariate_normality
mvn(Xv, mvn_test = "royston")$multivariate_normality

corte &lt;- qchisq(0.975, 4)
corte
round(sort(d2, decreasing = TRUE)[1:3], 2)   # as três maiores distâncias
which(d2 &gt; corte)                            # casos acima do corte</pre>
  <p><b>Resposta:</b> nenhum teste rejeita (Mardia p = 0,19 e 0,57; Henze-Zirkler p = 0,23; Royston p = 0,085). O corte é 11,14; só a flor de linha 69 de <code>iris</code> o ultrapassa (\( d^2=12{,}49 \)). Esperaria-se cerca de 1,25 casos em 50, então nada alarmante. Atenção: com \( n=50 \) e \( p=4 \), a ausência de rejeição também reflete o poder limitado dos testes.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Simule \( n=30 \) observações de \( N_4(\mathbf{0},\mathbf{I}) \). Compare a fração dos pontos com \( d^2\le\chi^2_4(0{,}95) \) usando \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) estimados (a) nos próprios 30 pontos e (b) em 500 pontos <i>novos</i>. Repita 500 vezes e discuta.</p>
  <details><summary>Dica</summary><p>Use <code>replicate</code>. Em (b) sorteie os pontos novos com <code>MASS::mvrnorm</code>, mas calcule \( d^2 \) com a média e a covariância da amostra de 30.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Raciocínio: o resultado exato (\( d^2\sim\chi^2_p \)) vale com parâmetros verdadeiros. Em (a), o ponto participou do cálculo de \( \bar{\mathbf{x}} \) e \( \mathbf{S} \), então fica "mais perto" do centro do que um ponto novo: a fração tende a passar de 0,95. Em (b), a incerteza de \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) aumenta as distâncias dos pontos novos: a fração tende a ficar abaixo de 0,95.</p>
  <pre class="r" data-pacotes="MASS">set.seed(1)
p &lt;- 4; n &lt;- 30; B &lt;- 500
corte &lt;- qchisq(0.95, p)
dentro &lt;- replicate(B, {
  x &lt;- MASS::mvrnorm(n, rep(0, p), diag(p))
  mean(mahalanobis(x, colMeans(x), cov(x)) &lt;= corte)          # (a) nos próprios pontos
})
mean(dentro)

novos &lt;- replicate(B, {
  x  &lt;- MASS::mvrnorm(n, rep(0, p), diag(p))
  xn &lt;- MASS::mvrnorm(500, rep(0, p), diag(p))                 # (b) pontos novos
  mean(mahalanobis(xn, colMeans(x), cov(x)) &lt;= corte)
})
mean(novos)</pre>
  <p><b>Resposta:</b> (a) cerca de 0,97 (acima de 0,95); (b) cerca de 0,88 (abaixo de 0,95). Com amostras pequenas, os contornos baseados em \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) subestimam a variabilidade para casos novos: por isso, no capítulo 7, os intervalos usam \( F \) em vez de \( \chi^2 \).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '6-10',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206866',
      html: String.raw`
<table>
<tr><th>Ideia</th><th>Fórmula / regra</th><th>Em R</th></tr>
<tr><td>Densidade</td><td>\( f(\mathbf{x})=(2\pi)^{-p/2}|\boldsymbol{\Sigma}|^{-1/2}e^{-d^2/2} \)</td><td><code>exp(-mahalanobis(x,mu,S)/2)/sqrt((2*pi)^p*det(S))</code></td></tr>
<tr><td>Bivariada</td><td>pico \( 1/(2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}) \); \( \rho=0\Rightarrow \) independência</td><td>—</td></tr>
<tr><td>Contorno elíptico</td><td>\( d^2=c^2 \): eixos \( \mathbf{e}_i \), semieixos \( c\sqrt{\lambda_i} \)</td><td><code>eigen(Sigma)</code></td></tr>
<tr><td>Mahalanobis e \( \chi^2 \)</td><td>\( d^2\sim\chi^2_p \); contorno de \( 1-\alpha \): \( c^2=\chi^2_p(1-\alpha) \)</td><td><code>mahalanobis</code>, <code>qchisq</code>, <code>pchisq</code></td></tr>
<tr><td>Combinações lineares</td><td>\( \mathbf{A}\mathbf{X}\sim N(\mathbf{A}\boldsymbol{\mu},\mathbf{A}\boldsymbol{\Sigma}\mathbf{A}') \); marginais normais</td><td><code>A %*% Sigma %*% t(A)</code></td></tr>
<tr><td>Condicional</td><td>\( \boldsymbol{\mu}_1+\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}(\mathbf{x}_2-\boldsymbol{\mu}_2) \); \( \boldsymbol{\Sigma}_{11}-\boldsymbol{\Sigma}_{12}\boldsymbol{\Sigma}_{22}^{-1}\boldsymbol{\Sigma}_{21} \)</td><td><code>solve(S22)</code></td></tr>
<tr><td>Independência</td><td>\( \boldsymbol{\Sigma}_{12}=\mathbf{0}\Leftrightarrow\perp \) (só na normal conjunta)</td><td>—</td></tr>
<tr><td>EMV</td><td>\( \hat{\boldsymbol{\mu}}=\bar{\mathbf{x}} \), \( \hat{\boldsymbol{\Sigma}}=\frac{n-1}{n}\mathbf{S} \); \( (\bar{\mathbf{x}},\mathbf{S}) \) suficientes</td><td><code>colMeans</code>, <code>cov</code></td></tr>
<tr><td>Amostrais</td><td>\( \bar{\mathbf{X}}\sim N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}/n) \); \( (n-1)\mathbf{S}\sim W_{n-1}(\boldsymbol{\Sigma}) \)</td><td><code>MASS::mvrnorm</code></td></tr>
<tr><td>Checar normalidade</td><td>Q-Q marginais, gráfico qui-quadrado, Mardia, Henze-Zirkler, Royston</td><td><code>MVN::mvn(x, mvn_test=...)</code></td></tr>
<tr><td>Outliers</td><td>\( d^2>\chi^2_p(0{,}975) \)</td><td><code>which(d2 &gt; qchisq(.975, p))</code></td></tr>
<tr><td>Box-Cox</td><td>\( (x^\lambda-1)/\lambda \), ou \( \ln x \); \( \hat\lambda \) por log-verossimilhança perfilada</td><td><code>MASS::boxcox(x ~ 1)</code></td></tr>
</table>

<div class="ideia"><p><b>O que levar para o capítulo 7:</b> \( n(\bar{\mathbf{X}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{X}}-\boldsymbol{\mu}) \) é a distância de Mahalanobis de \( \bar{\mathbf{X}} \) a \( \boldsymbol{\mu} \). Como \( \mathbf{S} \) é estimado, ela não é \( \chi^2_p \) exata, mas o \( T^2 \) de Hotelling, uma \( F \) escalada.</p></div>

<p><b>Referência:</b> Johnson, R. A.; Wichern, D. W. (2007). <i>Applied Multivariate Statistical Analysis</i>, 6.ª ed., cap. 4. Pearson.</p>
`,
    },
  ],
});
