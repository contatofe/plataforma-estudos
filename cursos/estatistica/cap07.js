registrarCapitulo('estatistica', {
  n: 7,
  titulo: 'Inferência sobre vetor de médias: T² de Hotelling',
  objetivos: [
    'Testar se um vetor μ₀ é plausível como média populacional, generalizando o teste t com o T² de Hotelling',
    'Relacionar T² e F, e T² e a razão de verossimilhanças',
    'Construir a região de confiança elíptica para μ e entender por que ela é mais informativa que dois intervalos separados',
    'Construir intervalos simultâneos (projeções, T², Bonferroni) e compará-los com intervalos univariados',
    'Usar a aproximação qui-quadrado em grandes amostras, e conhecer controle de qualidade multivariado, dados faltantes e dependência temporal',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '7-1',
      titulo: 'A plausibilidade de μ₀: do t ao T²',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Uma referência clínica diz que a pressão arterial "de referência" é 120 (sistólica) por 80 (diastólica). Medimos 20 pacientes e a média amostral é 124 por 76. A sistólica está um pouco alta, a diastólica um pouco baixa. Isso é só flutuação amostral ou o grupo difere da referência?</p>
<p>Com uma variável, você usaria o teste t. Com duas, medidas nos mesmos pacientes e correlacionadas, precisamos de um teste que olhe as duas juntas.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>\( T^2 \) de Hotelling</b> mede a distância (de Mahalanobis, em unidades do erro-padrão) entre a média amostral \( \bar{\mathbf{x}} \) e o valor hipotético \( \boldsymbol{\mu}_0 \). Distância grande = \( \boldsymbol{\mu}_0 \) pouco plausível.</p></div>

<h3>O caso univariado, reescrito</h3>
<p>Para testar \( H_0:\mu=\mu_0 \) usamos \( t=\dfrac{\bar x-\mu_0}{s/\sqrt n} \). Elevando ao quadrado:</p>
<div class="formula">\[ t^2=\frac{(\bar x-\mu_0)^2}{s^2/n}=n(\bar x-\mu_0)(s^2)^{-1}(\bar x-\mu_0) \]</div>
<p>Agora basta trocar números por vetores e matrizes (\( s^2\to\mathbf{S} \)):</p>
<div class="formula">\[ T^2=n\,(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)'\,\mathbf{S}^{-1}\,(\bar{\mathbf{x}}-\boldsymbol{\mu}_0),\qquad H_0:\ \boldsymbol{\mu}=\boldsymbol{\mu}_0 \]</div>
<p><b>Premissas:</b> amostra aleatória (observações independentes) de uma população \( N_p(\boldsymbol{\mu},\boldsymbol{\Sigma}) \), com \( n>p \) para que \( \mathbf{S} \) tenha inversa. A estatística pode ser lida como \( \big(\)distância de Mahalanobis\( \big)^2 \) entre \( \bar{\mathbf{x}} \) e \( \boldsymbol{\mu}_0 \), usando \( \mathbf{S}/n \), a covariância estimada da média (seção 6-6).</p>

<div class="exemplo"><h4>Os 20 pacientes</h4>
<p>\( n=20 \), \( \bar{\mathbf{x}}=(124,76)' \), \( \boldsymbol{\mu}_0=(120,80)' \). Suponha \( \mathbf{S}=\begin{bmatrix}100&80\\80&100\end{bmatrix} \) (desvio-padrão 10 em cada medida e correlação 0,8: pressão sistólica e diastólica costumam subir juntas).</p>
<ul>
<li>Diferença: \( \mathbf{d}=\bar{\mathbf{x}}-\boldsymbol{\mu}_0=(4,-4)' \).</li>
<li>\( |\mathbf{S}|=10000-6400=3600 \) e \( \mathbf{S}^{-1}=\tfrac1{3600}\begin{bmatrix}100&-80\\-80&100\end{bmatrix} \).</li>
<li>\( \mathbf{S}^{-1}\mathbf{d}=\tfrac1{3600}(720,-720)'=(0{,}2;-0{,}2)' \), então \( \mathbf{d}'\mathbf{S}^{-1}\mathbf{d}=4(0{,}2)+(-4)(-0{,}2)=1{,}6 \).</li>
<li>\( T^2=20\cdot1{,}6=32 \).</li>
</ul>
<p>Precisamos saber se 32 é "grande". Isso depende da distribuição de \( T^2 \) sob \( H_0 \) (próxima seção).</p></div>

<p>Para comparação, o teste t univariado: o análogo para uma variável, com a região crítica e o p-valor, é este (aqui com \( \alpha=0{,}05 \) bilateral):</p>
<div class="viz" data-viz="teste" data-params='{"alfa":0.05,"lado":"bilateral"}'></div>

<h3>Agora em R</h3>
<pre class="r">n    &lt;- 20
xbar &lt;- c(124, 76)                 # média amostral (sistólica, diastólica)
mu0  &lt;- c(120, 80)                 # valor hipotético
S    &lt;- matrix(c(100, 80, 80, 100), 2)

d  &lt;- xbar - mu0
T2 &lt;- n * drop(t(d) %*% solve(S) %*% d)   # T2 = n d' S^-1 d
T2

# t de cada variável isoladamente
t_uni &lt;- sqrt(n) * d / sqrt(diag(S))
t_uni                                      # só 1,79 em valor absoluto, cada uma
2 * pt(-abs(t_uni), df = n - 1)            # p-valores univariados (~0,09)</pre>
<p>Observe: \( T^2=32 \), mas cada teste t isolado dá só \( |t|=1{,}79 \) (p ≈ 0,09, abaixo do limiar de rejeição). A combinação das duas medidas é muito mais surpreendente que cada uma sozinha. A próxima seção diz se 32 é grande o bastante.</p>

<div class="quiz" data-correta="2">
  <p>Com p = 1, T² = n(x̄ − μ₀)²/s² coincide com…</p>
  <ol><li>a variância amostral</li><li>o quadrado da estatística t</li><li>a distância euclidiana</li></ol>
  <div class="explica">Para uma variável, \( T^2=t^2 \). O \( T^2 \) é a generalização multivariada do teste t.</div>
</div>

<div class="sintese"><ul>
<li>\( T^2=n(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)'\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu}_0) \): distância de Mahalanobis de \( \bar{\mathbf{x}} \) a \( \boldsymbol{\mu}_0 \), em unidades de \( \mathbf{S}/n \).</li>
<li>Para \( p=1 \) é \( t^2 \).</li>
<li>Premissas: amostra aleatória, população normal multivariada, \( n>p \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-2',
      titulo: 'T² de Hotelling e a distribuição F',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>O valor 32 só significa algo se soubermos quanto \( T^2 \) varia quando \( H_0 \) é verdadeira. Em 1931, Harold Hotelling mostrou que essa distribuição é uma \( F \) disfarçada.</p>

<div class="ideia"><p><b>Ideia central:</b> se \( \mathbf{X}_1,\dots,\mathbf{X}_n \) são uma amostra aleatória de \( N_p(\boldsymbol{\mu}_0,\boldsymbol{\Sigma}) \), então sob \( H_0:\boldsymbol{\mu}=\boldsymbol{\mu}_0 \)</p></div>
<div class="formula">\[ T^2\ \sim\ \frac{(n-1)p}{n-p}\,F_{p,\,n-p},\qquad\text{ou}\qquad F=\frac{n-p}{(n-1)p}\,T^2\ \sim\ F_{p,\,n-p} \]</div>

<h3>Regra de decisão</h3>
<p>Rejeita-se \( H_0 \) ao nível \( \alpha \) se
\( T^2>c^2=\dfrac{(n-1)p}{n-p}F_{p,n-p}(\alpha) \), onde \( F_{p,n-p}(\alpha) \) é o ponto crítico de cauda superior \( \alpha \).</p>
<ul>
<li><b>Por que \( F \) e não \( \chi^2 \)?</b> Porque \( \mathbf{S} \) é <i>estimada</i>: acrescenta incerteza, e a cauda fica mais pesada. A \( \chi^2_p \) só valeria com \( \boldsymbol{\Sigma} \) conhecida (ou \( n \) grande, seção 7-7). Os \( n-p \) graus de liberdade medem quanta informação existe para estimar \( \mathbf{S} \).</li>
<li><b>Caso \( p=1 \):</b> \( T^2=t^2_{n-1} \) e \( F_{1,n-1}=t^2_{n-1} \). O teste é idêntico ao t bilateral.</li>
<li><b>Invariância:</b> \( T^2 \) não muda se multiplicarmos as variáveis por constantes ou combinarmos linearmente (transformação \( \mathbf{C}\mathbf{X}+\mathbf{d} \) com \( \mathbf{C} \) invertível). A unidade de medida não afeta a conclusão, o que é falso para distâncias euclidianas.</li>
</ul>

<div class="exemplo"><h4>Continuando: pressão arterial</h4>
<p>\( n=20 \), \( p=2 \), \( T^2=32 \). Valor crítico: \( F_{2,18}(0{,}05)=3{,}555 \), então \( c^2=\tfrac{19\cdot2}{18}\cdot3{,}555=7{,}50 \). Como \( 32>7{,}50 \), <b>rejeita-se</b> \( H_0 \).</p>
<p>Na escala \( F \): \( F=\tfrac{18}{19\cdot2}\cdot32=15{,}16 \) e o p-valor é \( P(F_{2,18}>15{,}16)\approx0{,}00014 \). Compare com os testes univariados, ambos com \( p\approx0{,}09 \) (não rejeitam). A diferença será explicada em 7-6.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> o \( T^2 \) tem <b>duas</b> escalas e é fácil trocar. Ou compare \( T^2 \) com \( c^2 \), ou compare \( F=\frac{n-p}{(n-1)p}T^2 \) com \( F_{p,n-p}(\alpha) \). Nunca compare \( T^2 \) direto com um quantil de \( F \).</p></div>

<h3>Agora em R</h3>
<pre class="r"># função do T2 de Hotelling para uma amostra (uma população)
hotelling1 &lt;- function(X, mu0) {
  X &lt;- as.matrix(X); n &lt;- nrow(X); p &lt;- ncol(X)
  xbar &lt;- colMeans(X); S &lt;- cov(X)
  d  &lt;- xbar - mu0
  T2 &lt;- n * drop(t(d) %*% solve(S) %*% d)
  Fobs &lt;- (n - p) / ((n - 1) * p) * T2
  c(T2 = T2, F = Fobs, gl1 = p, gl2 = n - p,
    p_valor = pf(Fobs, p, n - p, lower.tail = FALSE))
}

# 50 flores setosa: comprimento e largura da sépala
X   &lt;- iris[iris$Species == "setosa", c("Sepal.Length", "Sepal.Width")]
mu0 &lt;- c(5.1, 3.35)
hotelling1(X, mu0)
(50 - 1) * 2 / (50 - 2) * qf(0.95, 2, 50 - 2)     # valor crítico de T2 (c^2)

t.test(X[, 1], mu = mu0[1])$p.value               # testes univariados, para comparar
t.test(X[, 2], mu = mu0[2])$p.value

# invariância: multiplicar a 1ª variável por 10 (e mu0 também) não muda o T2
hotelling1(cbind(X[, 1] * 10, X[, 2]), c(mu0[1] * 10, mu0[2]))
</pre>
<p>Com \( \mu_0=(5{,}1;\,3{,}35) \) obtém-se \( T^2=21{,}7 \), muito acima do valor crítico 6,51 (p ≈ 0,0001). Mas os testes t isolados dão p = 0,065 e 0,152: nenhum rejeita. A última linha dá o mesmo \( T^2 \) de antes: a unidade de medida não importa.</p>

<div class="quiz" data-correta="3">
  <p>Com n = 30 e p = 4, qual é a distribuição de F = [(n − p)/((n − 1)p)] T² sob H₀?</p>
  <ol><li>F com 30 e 4 g.l.</li><li>F com 29 e 4 g.l.</li><li>F com 4 e 26 g.l.</li></ol>
  <div class="explica">\( F\sim F_{p,\,n-p}=F_{4,26} \): numerador com \( p \) graus de liberdade (dimensão), denominador com \( n-p \).</div>
</div>

<div class="sintese"><ul>
<li>Sob \( H_0 \): \( T^2\sim\frac{(n-1)p}{n-p}F_{p,n-p} \); rejeita se \( T^2>c^2 \).</li>
<li>\( p=1 \): é o teste t bilateral. \( T^2 \) é invariante a mudanças de escala.</li>
<li>Cuidado com a escala: ou \( T^2 \) vs \( c^2 \), ou \( F \) vs \( F_{p,n-p}(\alpha) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-3',
      titulo: 'Razão de verossimilhanças e T²',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Há uma forma muito geral de construir testes: comparar o quanto os dados "gostam" da hipótese nula com o quanto "gostam" do melhor modelo possível. O \( T^2 \) acaba sendo esse teste, em roupa diferente.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>razão de verossimilhanças</b> (\( \Lambda \)) compara o máximo da verossimilhança com \( \boldsymbol{\mu}=\boldsymbol{\mu}_0 \) fixo ao máximo livre. Para a normal multivariada, \( \Lambda \) é uma função crescente do \( T^2 \): são o mesmo teste.</p></div>

<h3>Construção</h3>
<ul>
<li><b>Modelo livre:</b> máximo em \( \hat{\boldsymbol{\mu}}=\bar{\mathbf{x}} \), \( \hat{\boldsymbol{\Sigma}}=\frac1n\sum(\mathbf{x}_j-\bar{\mathbf{x}})(\mathbf{x}_j-\bar{\mathbf{x}})' \).</li>
<li><b>Sob \( H_0 \):</b> \( \boldsymbol{\mu}=\boldsymbol{\mu}_0 \) e o EMV de \( \boldsymbol{\Sigma} \) é \( \hat{\boldsymbol{\Sigma}}_0=\frac1n\sum(\mathbf{x}_j-\boldsymbol{\mu}_0)(\mathbf{x}_j-\boldsymbol{\mu}_0)' \) (os desvios agora são medidos em torno de \( \boldsymbol{\mu}_0 \), logo \( \hat{\boldsymbol{\Sigma}}_0 \) é "maior").</li>
</ul>
<div class="formula">\[ \Lambda=\frac{\max_{\boldsymbol{\Sigma}}L(\boldsymbol{\mu}_0,\boldsymbol{\Sigma})}{\max_{\boldsymbol{\mu},\boldsymbol{\Sigma}}L(\boldsymbol{\mu},\boldsymbol{\Sigma})}=\left(\frac{|\hat{\boldsymbol{\Sigma}}|}{|\hat{\boldsymbol{\Sigma}}_0|}\right)^{n/2} \]</div>
<p>Aparece a <b>variância generalizada</b> (determinante, seção 5-12): \( \Lambda \) pequeno quer dizer que impor \( \boldsymbol{\mu}_0 \) aumenta muito o volume da dispersão, ou seja, \( \boldsymbol{\mu}_0 \) combina mal com os dados. Uma identidade algébrica (JW, cap. 5) liga os dois testes:</p>
<div class="formula">\[ \Lambda^{2/n}=\frac{|\hat{\boldsymbol{\Sigma}}|}{|\hat{\boldsymbol{\Sigma}}_0|}=\Big(1+\frac{T^2}{n-1}\Big)^{-1}\quad\Longleftrightarrow\quad T^2=(n-1)\Big(\frac{|\hat{\boldsymbol{\Sigma}}_0|}{|\hat{\boldsymbol{\Sigma}}|}-1\Big) \]</div>
<p>Como \( \Lambda \) decresce quando \( T^2 \) cresce, "rejeitar quando \( \Lambda \) é pequeno" equivale a "rejeitar quando \( T^2 \) é grande": mesma região crítica, mesmo teste. Em amostras grandes, \( -2\ln\Lambda=n\ln\big(1+\tfrac{T^2}{n-1}\big)\approx\chi^2_p \) (a regra geral da razão de verossimilhanças: graus de liberdade = número de parâmetros livres no modelo completo menos sob \( H_0 \); aqui \( p \)).</p>

<figure class="diagrama">
<svg viewBox="0 0 400 170" width="400">
  <ellipse cx="130" cy="85" rx="75" ry="28" transform="rotate(-35 130 85)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <circle cx="130" cy="85" r="3" style="fill:var(--c1)"/>
  <ellipse cx="290" cy="85" rx="75" ry="28" transform="rotate(-35 290 85)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <circle cx="290" cy="85" r="3" style="fill:var(--c1)"/>
  <ellipse cx="318" cy="52" rx="100" ry="56" transform="rotate(-35 318 52)" style="fill:none;stroke:var(--c3);stroke-width:2;stroke-dasharray:6 4"/>
  <circle cx="318" cy="52" r="4" style="fill:var(--c3)"/>
  <text x="60" y="150" style="fill:var(--c1);font-size:12px">dispersão em torno de x̄ (|Σ̂| menor)</text>
  <text x="240" y="150" style="fill:var(--c3);font-size:12px">em torno de μ₀ (|Σ̂₀| maior)</text>
  <text x="332" y="48" style="fill:var(--c3);font-size:11px">μ₀</text>
</svg>
<figcaption>Medir a dispersão a partir de um μ₀ distante da nuvem (tracejado) aumenta o volume em relação a medi-la em torno de x̄. A razão |Σ̂₀|/|Σ̂| mede quanto, e se relaciona ao T².</figcaption>
</figure>

<div class="exemplo"><h4>Pressão arterial (n = 20, T² = 32)</h4>
<p>\( \Lambda^{2/n}=1/(1+32/19)=0{,}3725 \); então \( |\hat{\boldsymbol{\Sigma}}_0|/|\hat{\boldsymbol{\Sigma}}|=2{,}68 \): ao centrar em \( \boldsymbol{\mu}_0 \) a variância generalizada fica 2,7 vezes maior. \( \Lambda=0{,}3725^{10}\approx5\cdot10^{-5} \), e \( -2\ln\Lambda=20\ln(2{,}684)=19{,}7 \), maior que \( \chi^2_2(0{,}95)=5{,}99 \): rejeita, em acordo com o teste exato.</p></div>

<h3>Agora em R</h3>
<pre class="r">X   &lt;- as.matrix(iris[iris$Species == "setosa", c("Sepal.Length", "Sepal.Width")])
mu0 &lt;- c(5.1, 3.35)
n &lt;- nrow(X); xbar &lt;- colMeans(X)

Sig_hat  &lt;- crossprod(sweep(X, 2, xbar)) / n    # EMV sem restrição
Sig_hat0 &lt;- crossprod(sweep(X, 2, mu0)) / n     # EMV com mu = mu0

razao &lt;- det(Sig_hat0) / det(Sig_hat)            # razão das variâncias generalizadas
T2 &lt;- n * drop(t(xbar - mu0) %*% solve(cov(X)) %*% (xbar - mu0))
c(razao = razao, um_mais_T2 = 1 + T2 / (n - 1))  # idênticos

Lambda2n &lt;- det(Sig_hat) / det(Sig_hat0)         # Lambda^(2/n)
c(menos2lnLambda = -n * log(Lambda2n), formula = n * log(1 + T2 / (n - 1)))
qchisq(0.95, df = 2)                              # valor crítico aproximado
</pre>
<p>As duas expressões (<code>razao</code> e \( 1+T^2/(n-1) \), ambas ≈ 1,44) coincidem, e o mesmo vale para as duas formas de \( -2\ln\Lambda \) (≈ 18,4, contra o corte de 5,99). Atenção: o corte \( \chi^2 \) é só aproximado, e para \( n \) pequeno prefira sempre o teste exato \( F \).</p>

<div class="quiz" data-correta="1">
  <p>Se |Σ̂₀|/|Σ̂| = 1 (a razão é mínima possível), o que se pode dizer de T²?</p>
  <ol><li>T² = 0: x̄ = μ₀</li><li>T² é muito grande</li><li>Nada, pois não há relação entre as duas</li></ol>
  <div class="explica">\( T^2=(n-1)(|\hat{\boldsymbol{\Sigma}}_0|/|\hat{\boldsymbol{\Sigma}}|-1)=0 \). Centrar em \( \boldsymbol{\mu}_0 \) não aumenta a dispersão porque \( \bar{\mathbf{x}}=\boldsymbol{\mu}_0 \).</div>
</div>

<div class="sintese"><ul>
<li>\( \Lambda=(|\hat{\boldsymbol{\Sigma}}|/|\hat{\boldsymbol{\Sigma}}_0|)^{n/2} \); pequeno \( \Rightarrow \) rejeita.</li>
<li>\( \Lambda^{2/n}=(1+T^2/(n-1))^{-1} \): teste da razão de verossimilhanças \( \equiv \) teste do \( T^2 \).</li>
<li>Amostra grande: \( -2\ln\Lambda\approx\chi^2_p \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-4',
      titulo: 'Região de confiança elíptica para μ',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Um teste responde "sim ou não" para um único \( \boldsymbol{\mu}_0 \). E se quisermos todos os \( \boldsymbol{\mu} \) que <i>não</i> seriam rejeitados? Isso é uma região de confiança: o conjunto dos valores plausíveis para a média. Em uma variável é um intervalo; em duas, uma elipse.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>região de confiança de \( 100(1-\alpha)\% \)</b> para \( \boldsymbol{\mu} \) é o conjunto de todos os \( \boldsymbol{\mu} \) tais que \( n(\bar{\mathbf{x}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu})\le c^2 \), com \( c^2=\frac{(n-1)p}{n-p}F_{p,n-p}(\alpha) \). É um elipsoide centrado em \( \bar{\mathbf{x}} \).</p></div>

<h3>Dualidade teste e região</h3>
<p>\( \boldsymbol{\mu}_0 \) está <b>dentro</b> da região se e só se o teste de \( H_0:\boldsymbol{\mu}=\boldsymbol{\mu}_0 \) <b>não rejeita</b> ao nível \( \alpha \). Portanto, rejeitar equivale a achar \( \boldsymbol{\mu}_0 \) fora da elipse. Sob as premissas, a região cobre o verdadeiro \( \boldsymbol{\mu} \) em \( 100(1-\alpha)\% \) das amostras.</p>

<h3>Forma e eixos</h3>
<p>É a mesma elipse da seção 6-2, mas com \( \mathbf{S}/n \) no lugar de \( \boldsymbol{\Sigma} \) e \( c^2 \) no lugar da \( \chi^2 \). Se \( \mathbf{S}\mathbf{e}_i=\hat\lambda_i\mathbf{e}_i \), os eixos estão nas direções \( \mathbf{e}_i \) e os semieixos medem</p>
<div class="formula">\[ \sqrt{\hat\lambda_i}\,\sqrt{\frac{c^2}{n}}\quad\text{(em cada direção }\mathbf{e}_i\text{)} \]</div>
<p>O fator \( 1/\sqrt n \) mostra que a região encolhe com \( n \) (ela descreve a incerteza sobre a <i>média</i>, não a dispersão dos dados).</p>

<div class="exemplo"><h4>Pressão arterial: a região de 95%</h4>
<p>\( n=20 \), \( c^2=7{,}50 \), \( \mathbf{S}=\begin{bmatrix}100&80\\80&100\end{bmatrix} \): autovalores \( \hat\lambda_1=180 \) (direção \( (1,1)/\sqrt2 \)) e \( \hat\lambda_2=20 \) (direção \( (-1,1)/\sqrt2 \)).</p>
<ul>
<li>Semieixo maior: \( \sqrt{180\cdot7{,}50/20}=8{,}22 \), na direção em que sistólica e diastólica sobem juntas.</li>
<li>Semieixo menor: \( \sqrt{20\cdot7{,}50/20}=2{,}74 \), na direção em que uma sobe e a outra desce.</li>
<li>\( \boldsymbol{\mu}_0=(120,80) \) fica a \( \sqrt{(-4)^2+4^2}=5{,}66 \) do centro, na direção do eixo <i>menor</i> (que só vai até 2,74): bem fora da elipse. Logo, rejeita-se, como no teste.</li>
</ul></div>

<figure class="diagrama">
<svg viewBox="0 0 360 260" width="360">
  <defs><marker id="ar74" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="30" y1="235" x2="340" y2="235" style="stroke:var(--muted)"/><line x1="30" y1="235" x2="30" y2="15" style="stroke:var(--muted)"/>
  <ellipse cx="180" cy="130" rx="115" ry="38" transform="rotate(-45 180 130)" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1);stroke-width:2"/>
  <line x1="180" y1="130" x2="261" y2="49" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#ar74)"/>
  <line x1="180" y1="130" x2="153" y2="103" style="stroke:var(--c3);stroke-width:2.5" marker-end="url(#ar74)"/>
  <circle cx="180" cy="130" r="3.5" style="fill:currentColor"/>
  <text x="188" y="146" style="fill:currentColor;font-size:11px">x̄ = (124, 76)</text>
  <circle cx="124" cy="74" r="5" style="fill:#d33"/>
  <text x="60" y="66" style="fill:#d33;font-size:12px;font-weight:700">μ₀ = (120, 80): fora</text>
  <text x="262" y="52" style="fill:var(--c2);font-size:11px">8,22</text><text x="120" y="108" style="fill:var(--c3);font-size:11px">2,74</text>
  <text x="305" y="252" style="fill:currentColor;font-size:12px">μ₁ (sistólica)</text><text x="36" y="24" style="fill:currentColor;font-size:12px">μ₂ (diastólica)</text>
</svg>
<figcaption>Região de confiança de 95% para (μ₁, μ₂): elipse inclinada, estreita na direção "uma sobe, outra desce". O ponto de referência (120, 80) está fora (escala: 1 mmHg = 14 px).</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r">n &lt;- 20; p &lt;- 2
xbar &lt;- c(124, 76); mu0 &lt;- c(120, 80)
S  &lt;- matrix(c(100, 80, 80, 100), 2)
c2 &lt;- (n - 1) * p / (n - p) * qf(0.95, p, n - p)    # c^2 = 7,50

e &lt;- eigen(S)
sqrt(c2 * e$values / n)                # semieixos: 8,22 e 2,74
e$vectors                              # direções (sinal arbitrário)

# desenhar a elipse de confiança
t &lt;- seq(0, 2 * pi, length.out = 200)
elipse &lt;- xbar + e$vectors %*% diag(sqrt(c2 * e$values / n)) %*% rbind(cos(t), sin(t))
plot(t(elipse), type = "l", asp = 1, lwd = 2, xlab = "mu1 (sistólica)", ylab = "mu2 (diastólica)")
points(xbar[1], xbar[2], pch = 19)
points(mu0[1], mu0[2], pch = 4, cex = 2, col = "red")

# mu0 está dentro da região? (equivale a: T2 &lt;= c2)
T2 &lt;- n * drop(t(xbar - mu0) %*% solve(S) %*% (xbar - mu0))
c(T2 = T2, c2 = c2, dentro = T2 &lt;= c2)
</pre>
<p>Os semieixos impressos (8,22 e 2,74) conferem com a conta manual. O gráfico mostra a elipse inclinada para cima, com o ponto vermelho bem fora. Na última linha, \( T^2=32>c^2=7{,}50 \) e <code>dentro</code> vale 0 (isto é, <code>FALSE</code>: \( \boldsymbol{\mu}_0 \) fora da região).</p>

<div class="quiz" data-correta="2">
  <p>Se o valor μ₀ está dentro da região de confiança de 95% para μ, o que acontece no teste de H₀: μ = μ₀ com α = 0,05?</p>
  <ol><li>Rejeita-se H₀</li><li>Não se rejeita H₀</li><li>O teste é inconclusivo</li></ol>
  <div class="explica">Dualidade: a região contém exatamente os \( \boldsymbol{\mu}_0 \) que o teste ao nível \( \alpha \) não rejeita.</div>
</div>

<div class="sintese"><ul>
<li>Região: \( n(\bar{\mathbf{x}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu})\le c^2 \), \( c^2=\frac{(n-1)p}{n-p}F_{p,n-p}(\alpha) \).</li>
<li>Eixos nos autovetores de \( \mathbf{S} \); semieixos \( \sqrt{\hat\lambda_i c^2/n} \).</li>
<li>\( \boldsymbol{\mu}_0 \) dentro \( \Leftrightarrow \) o teste não rejeita.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-5',
      titulo: 'Intervalos simultâneos: projeções, T² e Bonferroni',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>A elipse é ótima, mas difícil de comunicar com \( p=5 \) variáveis. Gostaríamos de dar, para cada variável (ou para qualquer comparação entre elas), um intervalo, e ter a garantia de que <b>todos</b> cobrem os verdadeiros valores ao mesmo tempo com 95%. Esses são os <b>intervalos simultâneos</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> cada intervalo "isolado" tem 95% de cobertura, mas os \( p \) juntos têm menos. Para cobertura <i>conjunta</i> de 95%, aumentamos a margem de cada um. Há duas receitas: <b>\( T^2 \)</b> (vale para todas as combinações lineares) e <b>Bonferroni</b> (para um número \( m \) de intervalos escolhidos antes dos dados).</p></div>

<h3>De onde vêm: sombras da elipse</h3>
<p>Para uma combinação \( \mathbf{a}'\boldsymbol{\mu} \), o teste t é \( t_{\mathbf{a}}^2=n(\mathbf{a}'\bar{\mathbf{x}}-\mathbf{a}'\boldsymbol{\mu})^2/(\mathbf{a}'\mathbf{S}\mathbf{a}) \). O máximo desse valor sobre todas as direções \( \mathbf{a} \) é exatamente \( T^2 \) (pelo lema da maximização, caso \( \mathbf{a}\propto\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu}) \)). Assim, \( T^2\le c^2 \) significa \( t_{\mathbf{a}}^2\le c^2 \) <b>para toda</b> \( \mathbf{a} \) ao mesmo tempo. Geometricamente, o intervalo de \( \mathbf{a}'\boldsymbol{\mu} \) é a <b>sombra</b> (projeção) da elipse sobre a reta \( \mathbf{a} \).</p>

<h3>As três receitas</h3>
<table>
<tr><th>Tipo</th><th>Intervalo para \( \mu_i \) (ou \( \mathbf{a}'\boldsymbol{\mu} \))</th><th>Garantia</th></tr>
<tr><td>Isolado (t)</td><td>\( \bar x_i\pm t_{n-1}(\alpha/2)\sqrt{s_{ii}/n} \)</td><td>95% <i>cada um</i>; juntos, menos</td></tr>
<tr><td>Simultâneo \( T^2 \)</td><td>\( \bar x_i\pm\sqrt{c^2}\sqrt{s_{ii}/n} \); geral: \( \mathbf{a}'\bar{\mathbf{x}}\pm\sqrt{c^2}\sqrt{\mathbf{a}'\mathbf{S}\mathbf{a}/n} \)</td><td>95% para <b>todas</b> as \( \mathbf{a} \), mesmo escolhidas depois de olhar os dados</td></tr>
<tr><td>Bonferroni</td><td>\( \bar x_i\pm t_{n-1}\!\big(\tfrac{\alpha}{2m}\big)\sqrt{s_{ii}/n} \)</td><td>95% para os \( m \) intervalos escolhidos antes</td></tr>
</table>
<ul>
<li>\( c^2=\frac{(n-1)p}{n-p}F_{p,n-p}(\alpha) \), o mesmo da região elíptica.</li>
<li><b>Bonferroni</b> divide \( \alpha \) pelo número de intervalos \( m \) (desigualdade \( P(\cup A_i)\le\sum P(A_i) \)). Com \( m\approx p \) pequeno costuma ser mais curto que o \( T^2 \); com \( m \) muito grande, o \( T^2 \) ganha.</li>
</ul>

<div class="exemplo"><h4>Pressão arterial: três conjuntos de intervalos (n = 20)</h4>
<p>\( \sqrt{s_{ii}/n}=\sqrt{100/20}=2{,}236 \) para as duas variáveis. Multiplicadores: \( t_{19}(0{,}025)=2{,}093 \) (isolado); \( t_{19}(0{,}0125)=2{,}433 \) (Bonferroni, \( m=2 \)); \( \sqrt{c^2}=2{,}739 \) (\( T^2 \)).</p>
<table>
<tr><th></th><th>sistólica \( \mu_1 \)</th><th>diastólica \( \mu_2 \)</th></tr>
<tr><td>Isolado</td><td>(119,3; 128,7)</td><td>(71,3; 80,7)</td></tr>
<tr><td>Bonferroni</td><td>(118,6; 129,4)</td><td>(70,6; 81,4)</td></tr>
<tr><td>\( T^2 \)</td><td>(117,9; 130,1)</td><td>(69,9; 82,1)</td></tr>
</table>
<p>Quanto mais forte a garantia, mais largo o intervalo. Agora uma comparação não prevista: a diferença \( \mu_1-\mu_2 \) (\( \mathbf{a}=(1,-1) \)). \( \bar x_1-\bar x_2=48 \) e \( \mathbf{a}'\mathbf{S}\mathbf{a}=100+100-160=40 \), então o intervalo \( T^2 \) é \( 48\pm2{,}739\sqrt{40/20}=48\pm3{,}87=(44{,}1;\,51{,}9) \). O valor de referência é \( 120-80=40 \): <b>fora</b>. A diferença entre as pressões é a direção que revela o desvio, e é a que "causa" a rejeição de \( T^2 \). Nenhuma das duas médias, sozinha, a mostra.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> usar os intervalos <i>isolados</i> para todas as variáveis e dizer "95% de confiança" é errado: a cobertura conjunta é menor (com \( p=2 \) independentes, cerca de 90%). E, se você olhar os dados para escolher quais combinações examinar, só o \( T^2 \) é válido; Bonferroni exige que as \( m \) comparações sejam fixadas antes.</p></div>

<h3>Agora em R</h3>
<pre class="r">n &lt;- 20; p &lt;- 2
xbar &lt;- c(124, 76); S &lt;- matrix(c(100, 80, 80, 100), 2)
c2 &lt;- (n - 1) * p / (n - p) * qf(0.95, p, n - p)
dp &lt;- sqrt(diag(S) / n)                          # erros-padrão de cada média

ic &lt;- function(mult) cbind(inf = xbar - mult * dp, sup = xbar + mult * dp)
ic(qt(0.975, n - 1))                             # isolados
ic(qt(1 - 0.05 / (2 * p), n - 1))                # Bonferroni, m = p
ic(sqrt(c2))                                     # simultâneos T2

# qualquer combinação linear: a diferença mu1 - mu2
a  &lt;- c(1, -1)
ep &lt;- sqrt(drop(t(a) %*% S %*% a) / n)
sum(a * xbar) + c(-1, 1) * sqrt(c2) * ep         # IC T2 da diferença
sum(a * c(120, 80))                              # valor de referência: 40, fora do intervalo
</pre>
<p>Os três blocos de intervalos reproduzem a tabela, na ordem do mais curto ao mais largo. O intervalo da diferença é (44,1; 51,9), e o valor de referência 40 fica fora dele.</p>

<div class="quiz" data-correta="3">
  <p>Você decide, depois de olhar os dados, comparar a variável 3 com a variável 7. Qual método de intervalo simultâneo ainda é válido?</p>
  <ol><li>Bonferroni com m = 1</li><li>Intervalos t isolados</li><li>Intervalos \( T^2 \), que valem para todas as combinações lineares, escolhidas ou não antes</li></ol>
  <div class="explica">Só os intervalos \( T^2 \) cobrem <i>todas</i> as combinações \( \mathbf{a}'\boldsymbol{\mu} \) ao mesmo tempo. Bonferroni exige comparações fixadas antes de olhar os dados.</div>
</div>

<div class="sintese"><ul>
<li>Intervalo de \( \mathbf{a}'\boldsymbol{\mu} \) por \( T^2 \): \( \mathbf{a}'\bar{\mathbf{x}}\pm\sqrt{c^2}\sqrt{\mathbf{a}'\mathbf{S}\mathbf{a}/n} \). É a sombra da elipse e vale para todas as \( \mathbf{a} \).</li>
<li>Bonferroni: \( t_{n-1}(\alpha/2m) \) para \( m \) intervalos pré-definidos; costuma ser mais curto se \( m \) é pequeno.</li>
<li>Isolados: mais curtos, porém sem garantia conjunta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-6',
      titulo: 'Intervalos univariados × região conjunta',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Na pressão arterial, nenhum dos dois testes t rejeitava, mas o \( T^2 \) rejeitou com folga. Quem está certo? Os dois, porque respondem perguntas diferentes, e a figura abaixo mostra por quê.</p>

<div class="ideia"><p><b>Ideia central:</b> dois intervalos univariados definem um <b>retângulo</b>; a região conjunta é uma <b>elipse</b>. Os dois formatos só coincidem se as variáveis forem não correlacionadas. Com correlação, o retângulo inclui cantos de baixa plausibilidade, e a elipse deixa fora regiões que o retângulo aceitaria.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 360 260" width="360">
  <rect x="94.2" y="44.2" width="171.6" height="171.6" style="fill:none;stroke:var(--c3);stroke-width:2"/>
  <rect x="103.8" y="53.8" width="152.4" height="152.4" style="fill:none;stroke:var(--c4);stroke-width:2;stroke-dasharray:7 4"/>
  <rect x="114.5" y="64.5" width="131" height="131" style="fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:3 3"/>
  <ellipse cx="180" cy="130" rx="115" ry="38" transform="rotate(-45 180 130)" style="fill:var(--c1);fill-opacity:.2;stroke:var(--c1);stroke-width:2"/>
  <circle cx="180" cy="130" r="3" style="fill:currentColor"/>
  <circle cx="124" cy="74" r="5" style="fill:#d33"/>
  <text x="130" y="72" style="fill:#d33;font-size:12px;font-weight:700">μ₀</text>
  <text x="270" y="56" style="fill:var(--c3);font-size:11px">T² simultâneo</text>
  <text x="270" y="72" style="fill:var(--c4);font-size:11px">Bonferroni</text>
  <text x="270" y="88" style="fill:var(--muted);font-size:11px">t isolados</text>
  <text x="270" y="104" style="fill:var(--c1);font-size:11px">elipse (T²)</text>
  <text x="12" y="248" style="fill:currentColor;font-size:11px">As caixas incluem o ponto μ₀, a elipse não: μ₀ está num canto "vazio".</text>
</svg>
<figcaption>Retângulos univariados (tracejados e sólido) e elipse conjunta para os dados de pressão. A elipse é a sua "sombra" nas laterais, e o retângulo de T² é justamente a caixa que a envolve.</figcaption>
</figure>

<h3>Três fatos para guardar</h3>
<ol>
<li><b>O retângulo T² é a caixa que circunscreve a elipse</b> (sombras sobre os eixos). Por isso as caixas \( T^2 \) são grandes: elas sacrificam precisão para valer para todas as combinações.</li>
<li><b>Aceitar nos dois eixos não implica aceitar na elipse.</b> Se \( \rho>0 \) e a diferença \( \bar{\mathbf{x}}-\boldsymbol{\mu}_0 \) vai "contra" a correlação (um sobe, outro desce), cada variável parece normal, mas o par é raro. O ponto \( (120,80) \) é assim. O contrário também pode ocorrer: um t univariado pode rejeitar enquanto \( \boldsymbol{\mu}_0 \) está dentro da elipse.</li>
<li><b>Dois testes t separados inflam o erro tipo I.</b> Com \( \alpha=0{,}05 \) em cada um, a chance de rejeitar <i>pelo menos um</i> sob \( H_0 \) é maior que 5% (9,75% se as variáveis fossem independentes; com correlação, algo intermediário). O \( T^2 \) tem erro exato de 5%.</li>
</ol>

<div class="exemplo"><h4>Quando preferir cada um</h4>
<ul>
<li>A pergunta é <i>"o vetor \( \boldsymbol{\mu} \) mudou?"</i>: use o \( T^2 \) (ou a elipse).</li>
<li>Depois da rejeição, pergunta-se <i>"em quê?"</i>: use intervalos simultâneos \( T^2 \) ou Bonferroni para variáveis ou diferenças específicas (seção 7-5).</li>
<li>Se há muitas variáveis e poucos casos (\( n \) perto de \( p \)), o \( T^2 \) perde poder: a \( \mathbf{S} \) fica instável.</li>
</ul></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">set.seed(2)
n &lt;- 20; p &lt;- 2; B &lt;- 4000
Sg &lt;- matrix(c(1, 0.8, 0.8, 1), 2)               # duas variáveis com correlação 0,8
c2 &lt;- (n - 1) * p / (n - p) * qf(0.95, p, n - p)

# H0 verdadeira (mu = 0): com que frequência cada método rejeita?
res &lt;- t(replicate(B, {
  X  &lt;- MASS::mvrnorm(n, c(0, 0), Sg)
  xb &lt;- colMeans(X); S &lt;- cov(X)
  T2 &lt;- n * drop(t(xb) %*% solve(S) %*% xb)
  pv &lt;- 2 * pt(-abs(sqrt(n) * xb / sqrt(diag(S))), n - 1)   # p-valores de cada t
  c(T2 = T2 &gt; c2, dois_t = any(pv &lt; 0.05), bonferroni = any(pv &lt; 0.05 / 2))
}))
colMeans(res)</pre>
<p>O \( T^2 \) rejeita em cerca de 5% (0,05), o conjunto "dois testes t, rejeitar se qualquer um" em cerca de 8% (0,084) e Bonferroni em cerca de 4% (0,043, levemente conservador). Essa inflação do "dois testes t" é o preço de ignorar a multiplicidade.</p>

<div class="quiz" data-correta="1">
  <p>Dois intervalos t de 95% não excluem μ₀ = (μ₁₀, μ₂₀), mas o ponto está fora da elipse de 95%. Isso é…</p>
  <ol><li>Possível e esperado se as variáveis forem correlacionadas</li><li>Impossível: contradiz a teoria</li><li>Sinal de erro de cálculo</li></ol>
  <div class="explica">A elipse e o retângulo têm formatos diferentes; com correlação, o ponto cai num canto do retângulo fora da elipse.</div>
</div>

<div class="sintese"><ul>
<li>Univariados = retângulo; \( T^2 \) = elipse. A elipse é a região correta quando as variáveis se correlacionam.</li>
<li>O retângulo \( T^2 \) é a caixa que envolve a elipse; Bonferroni fica entre ela e os t isolados.</li>
<li>Vários testes t separados inflam o erro tipo I (simulação: ≈ 8% em vez de 5%).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-7',
      titulo: 'Grandes amostras: qui-quadrado e proporções',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Quando \( n \) é grande, as duas incertezas se dissolvem: \( \mathbf{S} \) fica quase igual a \( \boldsymbol{\Sigma} \), e o teorema central do limite faz \( \bar{\mathbf{X}} \) ser aproximadamente normal <i>mesmo que a população não seja</i> (seção 6-6). A \( F \) vira \( \chi^2 \).</p>

<div class="ideia"><p><b>Ideia central:</b> para \( n-p \) grande, sob \( H_0 \), \( T^2=n(\bar{\mathbf{X}}-\boldsymbol{\mu}_0)'\mathbf{S}^{-1}(\bar{\mathbf{X}}-\boldsymbol{\mu}_0)\approx\chi^2_p \), sem exigir normalidade da população. Rejeita-se se \( T^2>\chi^2_p(\alpha) \).</p></div>

<h3>O quanto "grande" é grande</h3>
<p>Compare o corte exato \( c^2=\frac{(n-1)p}{n-p}F_{p,n-p}(0{,}95) \) com \( \chi^2_p(0{,}95) \):</p>
<table>
<tr><th>n (p = 2)</th><th>10</th><th>20</th><th>30</th><th>50</th><th>100</th><th>1000</th><th>\( \chi^2_2 \)</th></tr>
<tr><td>\( c^2 \)</td><td>10,03</td><td>7,50</td><td>6,92</td><td>6,51</td><td>6,24</td><td>6,02</td><td>5,99</td></tr>
</table>
<table>
<tr><th>p (com n = 30)</th><th>2</th><th>5</th><th>10</th></tr>
<tr><td>\( c^2 \) (exato)</td><td>6,92</td><td>15,10</td><td>34,04</td></tr>
<tr><td>\( \chi^2_p(0{,}95) \)</td><td>5,99</td><td>11,07</td><td>18,31</td></tr>
</table>
<p>Quanto maior \( p \), mais \( n \) é preciso para a aproximação funcionar: a razão \( n/p \) é que importa. Usar a \( \chi^2 \) com amostra pequena dá <b>rejeições demais</b> (o corte é menor do que deveria).</p>

<p>Para grandes amostras as demais ferramentas também trocam \( c^2 \) por \( \chi^2_p(\alpha) \): região \( n(\bar{\mathbf{x}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu})\le\chi^2_p(\alpha) \); intervalos simultâneos \( \bar x_i\pm\sqrt{\chi^2_p(\alpha)}\sqrt{s_{ii}/n} \); Bonferroni com \( z_{\alpha/2m} \) no lugar de \( t \).</p>
<div class="viz" data-viz="continua" data-params='{"dist":"qui2","valores":{"k":2},"de":5.99,"ate":20,"area":true}'></div>
<p>A área sombreada é a probabilidade acima do corte 5,99 numa \( \chi^2_2 \): 5%. Aumente \( k \) para ver o corte subir com \( p \).</p>

<h3>Inferência sobre um vetor de proporções</h3>
<p>Uma pesquisa classifica cada pessoa em uma de \( p+1 \) categorias. Codifique cada resposta como um vetor de indicadores; sua média é o vetor de proporções amostrais \( \hat{\mathbf{p}} \). Mas as componentes somam 1, então usam-se só as \( p \) primeiras. Pela teoria multinomial, a covariância de \( \hat{\mathbf{p}} \) é \( \frac1n(\mathrm{diag}(\mathbf{p})-\mathbf{p}\mathbf{p}') \), estimada trocando \( \mathbf{p} \) por \( \hat{\mathbf{p}} \). A estatística de Wald:</p>
<div class="formula">\[ (\hat{\mathbf{p}}-\mathbf{p}_0)'\,\widehat{\mathrm{Cov}}(\hat{\mathbf{p}})^{-1}\,(\hat{\mathbf{p}}-\mathbf{p}_0)\ \approx\ \chi^2_p\ \ \text{sob }H_0:\mathbf{p}=\mathbf{p}_0 \]</div>

<div class="exemplo"><h4>Preferência entre 3 marcas</h4>
<p>\( n=200 \), \( \hat{\mathbf{p}}=(0{,}45;\,0{,}35;\,0{,}20) \). \( H_0 \): \( \mathbf{p}_0=(0{,}40;\,0{,}40;\,0{,}20) \). Usam-se as duas primeiras componentes (\( p=2 \)): \( \mathbf{d}=(0{,}05;-0{,}05) \), \( \widehat{\mathrm{Cov}}=\tfrac1{200}\begin{bmatrix}0{,}2475&-0{,}1575\\-0{,}1575&0{,}2275\end{bmatrix} \). A estatística dá 2,54. Como \( 2{,}54<5{,}99 \) (p = 0,28), não há evidência contra \( H_0 \).</p></div>

<h3>Agora em R</h3>
<pre class="r">n &lt;- c(10, 20, 30, 50, 100, 1000); p &lt;- 2
data.frame(n,
           c2_exato = round((n - 1) * p / (n - p) * qf(0.95, p, n - p), 2),
           qui2     = round(qchisq(0.95, p), 2))

# vetor de proporções
ph &lt;- c(0.45, 0.35)               # 2 primeiras categorias (a 3ª é 1 - soma)
p0 &lt;- c(0.40, 0.40)
n  &lt;- 200
V  &lt;- (diag(ph) - tcrossprod(ph)) / n     # covariância estimada de p-chapéu
d  &lt;- ph - p0
W  &lt;- drop(t(d) %*% solve(V) %*% d)       # estatística de Wald
c(W = W, p_valor = pchisq(W, df = 2, lower.tail = FALSE))</pre>
<p>A tabela mostra o corte exato caindo de 10,03 para 6,02 e convergindo ao 5,99 da \( \chi^2_2 \). A estatística de Wald é 2,54, com p = 0,28.</p>

<div class="quiz" data-correta="2">
  <p>Com n = 40 e p = 8, usar o corte χ²₈(0,95) = 15,51 em vez do exato (n−1)p/(n−p)·F está…</p>
  <ol><li>Perfeitamente correto</li><li>Errado: o corte exato é bem maior, e a χ² produzirá rejeições demais</li><li>Errado: o corte exato é menor</li></ol>
  <div class="explica">Para n/p pequeno a \( F \) escalada é bem maior que a \( \chi^2_p \) (aqui o exato é cerca de 21,9). Usar a \( \chi^2 \) rejeitaria \( H_0 \) verdadeira mais que 5% das vezes.</div>
</div>

<div class="sintese"><ul>
<li>\( n-p \) grande: \( T^2\approx\chi^2_p \), sem normalidade da população (TCL).</li>
<li>A aproximação depende de \( n/p \), não só de \( n \); com amostra pequena use a \( F \).</li>
<li>Proporções: Wald com covariância multinomial \( \frac1n(\mathrm{diag}(\hat{\mathbf{p}})-\hat{\mathbf{p}}\hat{\mathbf{p}}') \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-8',
      titulo: 'Gráficos de controle de qualidade multivariados',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Uma linha de produção mede duas dimensões de cada peça. Se as medidas são correlacionadas, uma peça pode ficar dentro dos limites de cada gráfico de controle separado e, mesmo assim, ser claramente anormal como par. Precisamos de um gráfico que enxergue as variáveis juntas: o gráfico \( T^2 \).</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>gráfico de controle \( T^2 \)</b> (ou \( d^2 \)) plota, no tempo, a distância estatística de cada observação (ou média de subgrupo) ao alvo do processo. Um ponto acima do <b>limite superior de controle</b> (UCL) sinaliza que o processo saiu de controle. É o \( T^2 \) aplicado várias vezes ao longo do tempo.</p></div>

<h3>Duas fases</h3>
<ul>
<li><b>Fase I (calibração):</b> com dados históricos "sob controle", estimam-se \( \bar{\mathbf{x}} \) e \( \mathbf{S} \) e removem-se pontos fora de controle.</li>
<li><b>Fase II (monitoramento):</b> para cada observação nova, calcula-se \( d_j^2=(\mathbf{x}_j-\bar{\mathbf{x}})'\mathbf{S}^{-1}(\mathbf{x}_j-\bar{\mathbf{x}}) \) e compara-se ao UCL.</li>
</ul>
<table>
<tr><th>Situação</th><th>Estatística</th><th>UCL</th></tr>
<tr><td>Observação individual, \( n \) grande</td><td>\( d_j^2 \)</td><td>\( \chi^2_p(\alpha) \)</td></tr>
<tr><td>Observação individual futura (exato, normal)</td><td>\( d_j^2 \)</td><td>\( \dfrac{(n^2-1)p}{n(n-p)}F_{p,n-p}(\alpha) \)</td></tr>
<tr><td>Média de subgrupo de tamanho \( m \) (alvo \( \boldsymbol{\mu}_0 \) conhecido)</td><td>\( m(\bar{\mathbf{x}}_k-\boldsymbol{\mu}_0)'\mathbf{S}^{-1}(\bar{\mathbf{x}}_k-\boldsymbol{\mu}_0) \)</td><td>\( \chi^2_p(\alpha) \) (aprox.)</td></tr>
</table>
<p>Um formato alternativo é o <b>gráfico em elipse</b> (p = 2): plota-se o par \( (x_1,x_2) \) de cada observação com a elipse de controle (seção 6-2) desenhada ao redor do alvo. O gráfico \( d^2 \) tem a vantagem de mostrar a <i>ordem temporal</i> e de funcionar para qualquer \( p \). A elipse mostra a <i>direção</i> do desvio.</p>

<div class="atencao"><p><b>Pegadinha:</b> o limite \( \alpha=0{,}01 \) significa um falso alarme a cada 100 pontos, na média. Com monitoramento contínuo, o "falso alarme" aparece, então a decisão deve vir com investigação, não com parada automática. E o gráfico \( T^2 \) diz <i>que</i> algo mudou, não <i>qual variável</i>: use as decomposições e os intervalos da seção 7-5 para localizar.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">set.seed(12)
Sg &lt;- matrix(c(1, 0.7, 0.7, 1), 2)
X1 &lt;- MASS::mvrnorm(30, c(0, 0), Sg)                  # fase I: 30 peças sob controle
X2 &lt;- MASS::mvrnorm(10, c(1.08, -1.08), Sg)           # fase II: média deslocada (contra a correlação)
Xc &lt;- rbind(X1, X2)

d2  &lt;- mahalanobis(Xc, colMeans(X1), cov(X1))         # distâncias ao alvo estimado na fase I
ucl &lt;- qchisq(0.99, df = 2)                           # limite de controle (aprox.)
plot(d2, type = "b", pch = 19, xlab = "peça", ylab = "d2")
abline(h = ucl, col = "red", lty = 2)
abline(v = 30.5, col = "grey")                        # início do desvio
which(d2 &gt; ucl)                                       # peças sinalizadas
</pre>
<p>As 30 primeiras peças ficam abaixo da linha vermelha (nenhum falso alarme) e as 10 últimas, todas com média deslocada, passam do limite: <code>which</code> devolve 31 a 40. Note que o deslocamento (cerca de 1 desvio-padrão em cada variável) seria difícil de ver em gráficos univariados porque vai contra a correlação.</p>

<div class="quiz" data-correta="1">
  <p>Qual a vantagem do gráfico T² sobre dois gráficos de controle univariados separados?</p>
  <ol><li>Detecta desvios que violam a correlação entre as variáveis e controla o alarme falso global</li><li>Diz exatamente qual variável saiu de controle</li><li>Dispensa a fase I de calibração</li></ol>
  <div class="explica">O \( T^2 \) usa \( \mathbf{S}^{-1} \), então enxerga combinações atípicas, e tem uma única taxa de falsos alarmes. Mas não localiza a variável, e precisa de dados da fase I.</div>
</div>

<div class="sintese"><ul>
<li>Gráfico \( T^2 \)/\( d^2 \): distância estatística de cada ponto ao alvo; UCL \( \approx\chi^2_p(\alpha) \) (ou \( F \) escalada, no exato).</li>
<li>Fase I estima \( \bar{\mathbf{x}} \), \( \mathbf{S} \); fase II monitora.</li>
<li>Sinaliza <i>que</i> mudou; para saber <i>onde</i>, use intervalos e diferenças.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-9',
      titulo: 'Dados faltantes e dependência temporal',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Duas situações reais quebram as hipóteses do \( T^2 \): (1) alguns valores estão faltando; (2) as observações não são independentes, como em medidas repetidas ao longo do tempo. Vale conhecer os dois problemas, mesmo que as soluções completas fiquem para cursos mais avançados.</p>

<h3>Dados faltantes e o algoritmo EM</h3>
<p>Descartar todos os casos com algum valor ausente (<i>análise de casos completos</i>) joga fora informação e pode enviesar. Usar a média de cada variável só com os valores disponíveis ignora a correlação e também pode enviesar. Se os dados faltam por motivos que dependem apenas do que foi observado (mecanismo <b>MAR</b>, <i>missing at random</i>), o <b>algoritmo EM</b> (<i>Expectation-Maximization</i>) dá os estimadores de máxima verossimilhança de \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \), repetindo dois passos:</p>
<ol>
<li><b>E (esperança):</b> preencher cada valor ausente com sua <i>esperança condicional</i> dados os valores observados do mesmo caso, usando a fórmula da seção 6-5 com \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \) atuais. Também se acumula a variância condicional (a incerteza do preenchimento).</li>
<li><b>M (maximização):</b> recalcular \( \boldsymbol{\mu} \) e \( \boldsymbol{\Sigma} \) como se os dados estivessem completos (somando a parte da variância condicional).</li>
</ol>
<p>O ciclo repete-se até a convergência. Depois, \( \hat{\boldsymbol{\mu}} \) e \( \hat{\boldsymbol{\Sigma}} \) podem ser usados no \( T^2 \) (com cuidado nos graus de liberdade, por causa da informação perdida). A simulação abaixo cria dados em que \( X_2 \) falta quando \( X_1 \) é grande; como \( X_1 \) e \( X_2 \) são correlacionados, a média de \( X_2 \) calculada só com os valores disponíveis fica viesada para baixo.</p>

<h3>Dependência temporal</h3>
<p>O \( T^2 \) supõe observações independentes. Se as medidas vêm de uma série temporal (o mesmo indivíduo medido por dias seguidos), valores vizinhos se parecem (<b>autocorrelação</b>). Então \( \mathrm{Cov}(\bar{\mathbf{X}})\ne\boldsymbol{\Sigma}/n \): em geral é maior (para autocorrelação positiva), porque \( n \) observações trazem menos informação que \( n \) independentes. Para um AR(1) com coeficiente \( \phi \), o "tamanho efetivo de amostra" é aproximadamente \( n(1-\phi)/(1+\phi) \): com \( \phi=0{,}6 \), 30 observações valem cerca de 7,5 independentes. O \( T^2 \) usa \( \mathbf{S}/n \), subestima a incerteza e rejeita demais.</p>
<div class="viz" data-viz="processo" data-params='{"tipo":"ar1"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> não existe "correção rápida" no \( T^2 \) para autocorrelação; é preciso modelar a dependência (séries temporais multivariadas, modelos de efeitos mistos). O primeiro passo é saber que o problema existe: faça um gráfico dos dados em ordem de coleta.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">## 1) EM para a média e a covariância de uma normal multivariada com NA
em_mvn &lt;- function(X, iter = 50) {
  n &lt;- nrow(X); p &lt;- ncol(X)
  mu &lt;- colMeans(X, na.rm = TRUE); S &lt;- diag(apply(X, 2, var, na.rm = TRUE), p)
  for (it in 1:iter) {
    T1 &lt;- numeric(p); T2 &lt;- matrix(0, p, p)
    for (j in 1:n) {
      x &lt;- X[j, ]; o &lt;- !is.na(x); m &lt;- !o
      xhat &lt;- x; C &lt;- matrix(0, p, p)
      if (any(m)) {                                       # passo E: esperança condicional
        B &lt;- S[m, o, drop = FALSE] %*% solve(S[o, o, drop = FALSE])
        xhat[m] &lt;- mu[m] + B %*% (x[o] - mu[o])
        C[m, m] &lt;- S[m, m, drop = FALSE] - B %*% t(S[m, o, drop = FALSE])
      }
      T1 &lt;- T1 + xhat; T2 &lt;- T2 + tcrossprod(xhat) + C
    }
    mu &lt;- T1 / n; S &lt;- T2 / n - tcrossprod(mu)              # passo M
  }
  list(mu = mu, Sigma = S)
}
set.seed(8)
Y  &lt;- MASS::mvrnorm(60, c(10, 5), matrix(c(4, 3, 3, 4), 2))
Ym &lt;- Y; Ym[Y[, 1] &gt; 11, 2] &lt;- NA                         # X2 falta quando X1 é grande
sum(is.na(Ym[, 2]))
colMeans(Y)                                # verdade amostral completa
colMeans(Ym, na.rm = TRUE)                 # só os disponíveis: média de X2 viesada
em_mvn(Ym)$mu                              # EM: recupera quase tudo

## 2) autocorrelação: T2 rejeita demais
set.seed(4)
n &lt;- 30; B &lt;- 2000; p &lt;- 2; c2 &lt;- (n - 1) * p / (n - p) * qf(0.95, p, n - p)
rejeita &lt;- function(phi) mean(replicate(B, {
  X  &lt;- cbind(arima.sim(list(ar = phi), n), arima.sim(list(ar = phi), n))   # 2 séries AR(1), mu = 0
  xb &lt;- colMeans(X)
  n * drop(t(xb) %*% solve(cov(X)) %*% xb) &gt; c2                              # H0 (mu = 0) é verdadeira
}))
rejeita(0)       # séries independentes: perto de 5%
rejeita(0.6)     # autocorrelação positiva: bem acima de 5%
</pre>
<p>Na primeira parte, 14 valores de \( X_2 \) faltam (quando \( X_1>11 \)). A média de \( X_2 \) cai de 4,81 (dados completos) para 4,19 (só disponíveis), e o EM a traz para 4,77, quase a verdade. Na segunda parte, com séries independentes o \( T^2 \) rejeita perto de 5% (0,055); com \( \phi=0{,}6 \), rejeita em cerca de 48%: uma \( H_0 \) verdadeira é "derrubada" quase metade das vezes.</p>

<div class="quiz" data-correta="3">
  <p>Observações de um mesmo paciente medidas em dias consecutivos, com autocorrelação positiva, são analisadas com o T² como se fossem independentes. O efeito típico é…</p>
  <ol><li>O teste fica conservador (rejeita menos que 5%)</li><li>Nada muda</li><li>O teste rejeita H₀ verdadeira mais que 5% das vezes</li></ol>
  <div class="explica">Com autocorrelação positiva a variância real de \( \bar{\mathbf{X}} \) é maior que \( \mathbf{S}/n \). O \( T^2 \) subestima a incerteza e produz falsos positivos.</div>
</div>

<div class="sintese"><ul>
<li>Faltantes (MAR): EM alterna esperança condicional (E) e atualização de \( \boldsymbol{\mu},\boldsymbol{\Sigma} \) (M). Casos completos e médias parciais podem enviesar.</li>
<li>Dependência temporal invalida \( \mathrm{Cov}(\bar{\mathbf{X}})=\boldsymbol{\Sigma}/n \): o \( T^2 \) rejeita demais (tamanho efetivo \( \approx n\frac{1-\phi}{1+\phi} \)).</li>
<li>Primeiro passo: gráfico dos dados na ordem de coleta e inspeção dos padrões de dados ausentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-10',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<p>Os de 1 a 7 são de cálculo e conceito. Os de 8 a 10 usam o R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Uma amostra de \( n=14 \) tem \( \bar{\mathbf{x}}-\boldsymbol{\mu}_0=(1,-1)' \) e \( \mathbf{S}=\begin{bmatrix}4&1\\1&2\end{bmatrix} \). Calcule \( T^2 \), o valor crítico (\( \alpha=0{,}05 \), \( F_{2,12}(0{,}05)=3{,}885 \)) e decida.</p>
  <details><summary>Dica</summary><p>\( |\mathbf{S}|=7 \), \( \mathbf{S}^{-1}=\tfrac17\begin{bmatrix}2&-1\\-1&4\end{bmatrix} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \mathbf{S}^{-1}\mathbf{d}=\tfrac17(2+1,\,-1-4)'=\tfrac17(3,-5)' \); \( \mathbf{d}'\mathbf{S}^{-1}\mathbf{d}=\tfrac17(3+5)=8/7 \). \( T^2=14\cdot8/7=16 \).</p>
  <p>\( c^2=\tfrac{13\cdot2}{12}\cdot3{,}885=2{,}167\cdot3{,}885=8{,}42 \). Como \( 16>8{,}42 \), rejeita-se \( H_0 \). (Na escala \( F \): \( F=\tfrac{12}{26}\cdot16=7{,}38 \) com p = 0,008.)</p>
  <p><b>Resposta:</b> \( T^2=16 \), \( c^2=8{,}42 \): rejeita \( H_0 \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Para \( p=1 \), \( n=16 \) e \( t=2{,}5 \): calcule \( T^2 \), o valor crítico \( c^2 \) para \( \alpha=0{,}05 \) e mostre que o resultado coincide com o do teste t bilateral (\( t_{15}(0{,}025)=2{,}131 \), \( F_{1,15}(0{,}05)=4{,}543 \)).</p>
  <details><summary>Dica</summary><p>Com \( p=1 \): \( c^2=\frac{(n-1)\cdot1}{n-1}F_{1,n-1}=F_{1,n-1}(\alpha) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( T^2=t^2=6{,}25 \). \( c^2=\tfrac{15}{15}\cdot4{,}543=4{,}543 \). Como \( 6{,}25>4{,}543 \), rejeita-se. No teste t: \( |t|=2{,}5>2{,}131 \), rejeita. E \( 2{,}131^2=4{,}541\approx4{,}543 \): os pontos críticos coincidem.</p>
  <p><b>Resposta:</b> \( T^2=6{,}25>c^2=4{,}54 \), mesma decisão do teste t (\( F_{1,n-1}=t^2_{n-1} \)).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Mostre que \( T^2 \) é invariante à transformação \( \mathbf{Y}=\mathbf{C}\mathbf{X} \) (\( \mathbf{C} \) quadrada e invertível), isto é, que mudar a unidade de medida das variáveis não altera \( T^2 \).</p>
  <details><summary>Dica</summary><p>Se \( \mathbf{Y}=\mathbf{C}\mathbf{X} \): \( \bar{\mathbf{y}}=\mathbf{C}\bar{\mathbf{x}} \), \( \mathbf{S}_y=\mathbf{C}\mathbf{S}\mathbf{C}' \), \( \boldsymbol{\mu}_{0y}=\mathbf{C}\boldsymbol{\mu}_0 \). Use \( (\mathbf{C}\mathbf{S}\mathbf{C}')^{-1}=\mathbf{C}'^{-1}\mathbf{S}^{-1}\mathbf{C}^{-1} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( T_y^2=n(\mathbf{C}\bar{\mathbf{x}}-\mathbf{C}\boldsymbol{\mu}_0)'(\mathbf{C}\mathbf{S}\mathbf{C}')^{-1}(\mathbf{C}\bar{\mathbf{x}}-\mathbf{C}\boldsymbol{\mu}_0)=n(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)'\mathbf{C}'\,\mathbf{C}'^{-1}\mathbf{S}^{-1}\mathbf{C}^{-1}\,\mathbf{C}(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)=T_x^2. \)</p>
  <p><b>Resposta:</b> os fatores \( \mathbf{C} \) se cancelam: \( T^2 \) não depende da escala (nem de combinações lineares invertíveis das variáveis).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Com \( n=14 \) e \( T^2=16 \), calcule \( \Lambda^{2/n} \), \( \Lambda \) e \( -2\ln\Lambda \). Compare \( -2\ln\Lambda \) com \( \chi^2_2(0{,}95)=5{,}99 \).</p>
  <details><summary>Dica</summary><p>\( \Lambda^{2/n}=(1+T^2/(n-1))^{-1} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( 1+16/13=2{,}231 \), então \( \Lambda^{2/n}=0{,}448 \). \( \Lambda=0{,}448^{7}=0{,}0036 \). \( -2\ln\Lambda=14\ln(2{,}231)=14\cdot0{,}802=11{,}23 \).</p>
  <p><b>Resposta:</b> 0,448; 0,0036; 11,2 (\( >5{,}99 \): rejeita, em acordo com o teste exato).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Com os dados do exercício 1 (\( \mathbf{S}=\begin{bmatrix}4&1\\1&2\end{bmatrix} \), \( n=14 \), \( c^2=8{,}42 \)), ache os semieixos da região de confiança de 95% para \( \boldsymbol{\mu} \).</p>
  <details><summary>Dica</summary><p>Autovalores de \( \mathbf{S} \): \( 3\pm\sqrt2 \). Semieixos: \( \sqrt{\hat\lambda_i c^2/n} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \hat\lambda_1=4{,}414 \), \( \hat\lambda_2=1{,}586 \). \( \sqrt{4{,}414\cdot8{,}42/14}=\sqrt{2{,}654}=1{,}63 \); \( \sqrt{1{,}586\cdot8{,}42/14}=\sqrt{0{,}954}=0{,}98 \).</p>
  <p><b>Resposta:</b> semieixos 1,63 (direção do autovetor de \( 4{,}41 \)) e 0,98.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Com \( n=14 \), \( s_{11}=4 \), \( p=2 \), calcule a <i>meia-largura</i> do intervalo para \( \mu_1 \) pelos três métodos: t isolado (\( t_{13}(0{,}025)=2{,}160 \)), Bonferroni com \( m=2 \) (\( t_{13}(0{,}0125)=2{,}533 \)) e \( T^2 \) (\( c^2=8{,}42 \)). Ordene.</p>
  <details><summary>Dica</summary><p>Erro-padrão: \( \sqrt{4/14}=0{,}5345 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Isolado: \( 2{,}160\cdot0{,}5345=1{,}155 \). Bonferroni: \( 2{,}533\cdot0{,}5345=1{,}354 \). \( T^2 \): \( \sqrt{8{,}42}=2{,}901 \); \( 2{,}901\cdot0{,}5345=1{,}551 \).</p>
  <p><b>Resposta:</b> 1,16 &lt; 1,35 &lt; 1,55: isolado &lt; Bonferroni &lt; \( T^2 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Mesmo que as duas variáveis sejam <i>não correlacionadas</i> (\( \rho=0 \)), por que dois testes t separados (cada um com \( \alpha=0{,}05 \)) não equivalem ao \( T^2 \) a 5%?</p>
  <details><summary>Dica</summary><p>Pense na probabilidade de pelo menos uma rejeição e no formato das regiões.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Com \( \rho=0 \) e \( H_0 \) verdadeira, os dois testes são (aproximadamente) independentes, então \( P(\text{rejeitar algum})=1-0{,}95^2=0{,}0975 \), quase o dobro do nível desejado. Além disso, a região de aceitação dos dois t é um retângulo, e a do \( T^2 \), uma elipse (um círculo se as variâncias forem iguais): os testes divergem nos cantos do retângulo.</p>
  <p><b>Resposta:</b> o erro tipo I global dos t é ≈ 9,75%, e as regiões têm formatos diferentes. Para corrigir os t, use Bonferroni (\( \alpha/2 \) cada).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>8. (R)</b> Para as 50 <i>Iris versicolor</i>, teste \( H_0:\boldsymbol{\mu}=(5{,}85;\ 4{,}35) \) para <code>Sepal.Length</code> e <code>Petal.Length</code> com o \( T^2 \), e compare com os testes t separados. Dê os intervalos simultâneos \( T^2 \) de 95%.</p>
  <details><summary>Dica</summary><p>Reaproveite a função <code>hotelling1</code> da seção 7-2.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Calculamos \( T^2 \) e o p-valor exato, os dois testes t e os intervalos \( \bar x_i\pm\sqrt{c^2}\sqrt{s_{ii}/n} \).</p>
  <pre class="r">hotelling1 &lt;- function(X, mu0) {
  X &lt;- as.matrix(X); n &lt;- nrow(X); p &lt;- ncol(X)
  xbar &lt;- colMeans(X); S &lt;- cov(X); d &lt;- xbar - mu0
  T2 &lt;- n * drop(t(d) %*% solve(S) %*% d)
  Fobs &lt;- (n - p) / ((n - 1) * p) * T2
  c(T2 = T2, F = Fobs, p_valor = pf(Fobs, p, n - p, lower.tail = FALSE))
}
X &lt;- iris[iris$Species == "versicolor", c("Sepal.Length", "Petal.Length")]
mu0 &lt;- c(5.85, 4.35)
hotelling1(X, mu0)
t.test(X[, 1], mu = mu0[1])$p.value
t.test(X[, 2], mu = mu0[2])$p.value

n &lt;- nrow(X); c2 &lt;- (n - 1) * 2 / (n - 2) * qf(0.95, 2, n - 2)
dp &lt;- apply(X, 2, sd) / sqrt(n)
rbind(inf = colMeans(X) - sqrt(c2) * dp, sup = colMeans(X) + sqrt(c2) * dp)</pre>
  <p><b>Resposta:</b> \( T^2=13{,}05 \) (p = 0,0035: rejeita), enquanto os testes t isolados dão p = 0,244 e 0,182 (nenhum rejeita). Intervalos \( T^2 \): sépala (5,75; 6,12) e pétala (4,09; 4,43); \( \boldsymbol{\mu}_0 \) está dentro de ambos, mas fora da elipse: o caso típico de correlação (\( r\approx0{,}75 \)) com desvios "contra" ela.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Repita a simulação da seção 7-6 com \( \rho=0 \) (variáveis independentes). Quais as taxas de rejeição do \( T^2 \), de "dois t, rejeitar se qualquer um" e de Bonferroni? O resultado confirma o exercício 7?</p>
  <details><summary>Dica</summary><p>Troque a matriz <code>Sg</code> por <code>diag(2)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Mesma estrutura da seção 7-6, só mudando a covariância verdadeira. Esperamos ≈ 5% para o \( T^2 \), ≈ 9,75% para os dois t e ≈ 5% para Bonferroni (um pouco menos).</p>
  <pre class="r" data-pacotes="MASS">set.seed(2)
n &lt;- 20; p &lt;- 2; B &lt;- 4000
c2 &lt;- (n - 1) * p / (n - p) * qf(0.95, p, n - p)
res &lt;- t(replicate(B, {
  X  &lt;- MASS::mvrnorm(n, c(0, 0), diag(2))            # rho = 0
  xb &lt;- colMeans(X); S &lt;- cov(X)
  T2 &lt;- n * drop(t(xb) %*% solve(S) %*% xb)
  pv &lt;- 2 * pt(-abs(sqrt(n) * xb / sqrt(diag(S))), n - 1)
  c(T2 = T2 &gt; c2, dois_t = any(pv &lt; 0.05), bonferroni = any(pv &lt; 0.05 / 2))
}))
colMeans(res)</pre>
  <p><b>Resposta:</b> cerca de 0,053; 0,106 e 0,049. Com \( \rho=0 \) o "dois t" chega a ≈ 10,5% (próximo dos 9,75% teóricos): a inflação é pior sem correlação, porque os testes são independentes. Confirma o exercício 7.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> O \( T^2 \) exato supõe população normal. Simule dados claramente <i>não normais</i> (duas exponenciais independentes, média verdadeira \( (1,1) \)) e estime a taxa de rejeição de \( H_0:\boldsymbol{\mu}=(1,1) \) ao nível 5% para \( n=15,\,30,\,100,\,300 \). O que acontece?</p>
  <details><summary>Dica</summary><p>Compare \( T^2 \) com \( c^2=\frac{(n-1)p}{n-p}F_{p,n-p}(0{,}05) \) em cada réplica. Use <code>sapply</code> sobre os tamanhos.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Raciocínio: a distribuição exata do \( T^2 \) depende da normalidade. Com assimetria forte, \( \bar{\mathbf{X}} \) só fica aproximadamente normal quando \( n \) cresce (TCL), e \( \mathbf{S} \) também precisa estabilizar. Esperamos taxas acima de 5% com \( n \) pequeno, convergindo para 5%.</p>
  <pre class="r">set.seed(3)
sim &lt;- function(n) mean(replicate(3000, {
  X  &lt;- cbind(rexp(n), rexp(n))                          # média verdadeira (1, 1), assimétrica
  xb &lt;- colMeans(X); S &lt;- cov(X)
  T2 &lt;- n * drop(t(xb - 1) %*% solve(S) %*% (xb - 1))
  T2 &gt; (n - 1) * 2 / (n - 2) * qf(0.95, 2, n - 2)
}))
sapply(c(15, 30, 100, 300), sim)</pre>
  <p><b>Resposta:</b> aproximadamente 0,11; 0,10; 0,06 e 0,06. O teste é <i>inflado</i> (cerca de 2 vezes o nível) para \( n \) pequeno, e se aproxima de 5% com \( n \) grande. É o argumento da seção 7-7: sem normalidade, o \( T^2 \) só é confiável para \( n \) grande.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-11',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206865',
      html: String.raw`
<table>
<tr><th>Ideia</th><th>Fórmula / regra</th><th>Em R</th></tr>
<tr><td>Estatística \( T^2 \)</td><td>\( T^2=n(\bar{\mathbf{x}}-\boldsymbol{\mu}_0)'\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu}_0) \); \( p=1\Rightarrow t^2 \)</td><td><code>n * t(d) %*% solve(S) %*% d</code></td></tr>
<tr><td>Distribuição exata</td><td>\( T^2\sim\frac{(n-1)p}{n-p}F_{p,n-p} \); \( F=\frac{n-p}{(n-1)p}T^2 \)</td><td><code>qf</code>, <code>pf</code></td></tr>
<tr><td>Regra de decisão</td><td>rejeitar se \( T^2>c^2=\frac{(n-1)p}{n-p}F_{p,n-p}(\alpha) \)</td><td><code>(n-1)*p/(n-p)*qf(.95,p,n-p)</code></td></tr>
<tr><td>Invariância</td><td>\( T^2 \) não muda com \( \mathbf{C}\mathbf{X} \), \( \mathbf{C} \) invertível</td><td>—</td></tr>
<tr><td>Razão de verossimilhanças</td><td>\( \Lambda^{2/n}=(1+T^2/(n-1))^{-1}=|\hat{\boldsymbol{\Sigma}}|/|\hat{\boldsymbol{\Sigma}}_0| \); \( -2\ln\Lambda\approx\chi^2_p \)</td><td><code>det</code>, <code>crossprod</code></td></tr>
<tr><td>Região de confiança</td><td>\( n(\bar{\mathbf{x}}-\boldsymbol{\mu})'\mathbf{S}^{-1}(\bar{\mathbf{x}}-\boldsymbol{\mu})\le c^2 \); semieixos \( \sqrt{\hat\lambda_i c^2/n} \)</td><td><code>eigen(S)</code></td></tr>
<tr><td>Simultâneos \( T^2 \)</td><td>\( \mathbf{a}'\bar{\mathbf{x}}\pm\sqrt{c^2}\sqrt{\mathbf{a}'\mathbf{S}\mathbf{a}/n} \), para todas as \( \mathbf{a} \)</td><td><code>sqrt(c2*diag(S)/n)</code></td></tr>
<tr><td>Bonferroni</td><td>\( \bar x_i\pm t_{n-1}(\alpha/2m)\sqrt{s_{ii}/n} \)</td><td><code>qt(1-.05/(2*m), n-1)</code></td></tr>
<tr><td>Univariados × conjunta</td><td>retângulo × elipse; dois t inflam o erro tipo I (≈ 9,75% se \( \rho=0 \))</td><td>simulação</td></tr>
<tr><td>Grande amostra</td><td>\( T^2\approx\chi^2_p \) (sem normalidade); corte \( \chi^2_p(\alpha) \); \( n/p \) importa</td><td><code>qchisq</code></td></tr>
<tr><td>Proporções</td><td>\( \widehat{\mathrm{Cov}}(\hat{\mathbf{p}})=\frac1n(\mathrm{diag}(\hat{\mathbf{p}})-\hat{\mathbf{p}}\hat{\mathbf{p}}') \); Wald \( \approx\chi^2_p \)</td><td><code>solve(V)</code></td></tr>
<tr><td>Controle de qualidade</td><td>gráfico \( d^2 \) ou \( T^2 \), UCL \( \chi^2_p(\alpha) \) ou \( F \) escalada</td><td><code>mahalanobis</code></td></tr>
<tr><td>Faltantes e dependência</td><td>EM (MAR); autocorrelação invalida \( \boldsymbol{\Sigma}/n \)</td><td><code>arima.sim</code></td></tr>
</table>

<div class="ideia"><p><b>O que levar para o capítulo 8:</b> comparar <i>dois ou mais</i> vetores de médias é a extensão natural do \( T^2 \): primeiro \( T^2 \) para duas populações, depois a MANOVA com a estatística lambda de Wilks (outra razão de determinantes, como em 7-3).</p></div>

<p><b>Referência:</b> Johnson, R. A.; Wichern, D. W. (2007). <i>Applied Multivariate Statistical Analysis</i>, 6.ª ed., cap. 5. Pearson.</p>
`,
    },
  ],
});
