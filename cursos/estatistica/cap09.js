registrarCapitulo('estatistica', {
  n: 9,
  titulo: 'Regressão linear múltipla e multivariada',
  objetivos: [
    'Escrever o modelo clássico de regressão (premissas, notação do processo gerador de dados, erro de medição)',
    'Estimar por mínimos quadrados com a matriz de delineamento e interpretar coeficientes, testes e intervalos',
    'Ver ANOVA e teste t como casos de regressão (variáveis indicadoras) e usar ANCOVA',
    'Medir tamanho de efeito (η² parcial com IC), diagnosticar resíduos, influência e multicolinearidade',
    'Estender o modelo a várias variáveis dependentes: lm(cbind(y1, y2) ~ ...), testes multivariados e predição',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '9-1',
      titulo: 'O modelo clássico e a notação do processo gerador de dados',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Você mede a altura de um grupo de pessoas e quer prever o peso. Duas pessoas com a mesma altura raramente têm o mesmo peso. A regressão é a forma de separar o que é <b>padrão</b> (o peso médio de quem tem aquela altura) do que é <b>variação aleatória</b> (o quanto cada pessoa se afasta dessa média).</p>

<div class="ideia"><p><b>Ideia central:</b> o modelo de regressão descreve um <b>processo gerador de dados</b> (DGP, <i>data generating process</i>): a resposta é uma parte previsível, que depende dos preditores, mais um erro aleatório. Tudo o que fazemos em regressão (estimar, testar, prever) vale <i>se</i> esse processo descreve bem a realidade.</p></div>

<h3>Notação para falar de variáveis aleatórias</h3>
<table>
<tr><th>Sigla</th><th>Lê-se</th><th>Significa</th></tr>
<tr><td>ID</td><td>independentemente distribuídas</td><td>cada observação é independente das outras (cada uma pode ter média diferente)</td></tr>
<tr><td>IID</td><td>independentes e identicamente distribuídas</td><td>independentes e com a <i>mesma</i> distribuição</td></tr>
<tr><td>\( \mathcal{N}\text{ID} \)</td><td>normais e independentes</td><td>independentes, cada uma normal (médias possivelmente diferentes)</td></tr>
<tr><td>\( \mathcal{N}\text{IID} \)</td><td>normais, independentes e idênticas</td><td>amostra aleatória de uma única normal</td></tr>
</table>
<p>Exemplo: \( \varepsilon_j\sim\mathcal{N}\text{IID}(0,\sigma^2) \) diz que os erros são independentes, todos normais, com média 0 e variância \( \sigma^2 \). Já \( Y_j\sim\mathcal{N}\text{ID}(\mu_j,\sigma^2) \) diz que as respostas são independentes e normais, mas cada uma com sua média \( \mu_j \) (que é o que a regressão modela).</p>

<h3>O modelo clássico de regressão linear múltipla</h3>
<p>Sejam \( z_1,\dots,z_r \) os \( r \) <b>preditores</b> (também chamados variáveis independentes, explicativas ou covariáveis) e \( Y \) a resposta. Para a unidade \( j=1,\dots,n \):</p>
<div class="formula">\[ Y_j=\beta_0+\beta_1 z_{j1}+\beta_2 z_{j2}+\dots+\beta_r z_{jr}+\varepsilon_j \]</div>
<p>\( \beta_0 \) é o intercepto, \( \beta_i \) é o efeito esperado em \( Y \) de aumentar \( z_i \) em uma unidade <i>mantendo os demais fixos</i>, e \( \varepsilon_j \) é o erro. As premissas clássicas:</p>
<ol>
<li><b>Linearidade nos parâmetros:</b> a média de \( Y \) é uma combinação linear dos \( \beta \) (os preditores podem estar transformados, por exemplo \( z^2 \)).</li>
<li>\( E(\varepsilon_j)=0 \): o erro não tem viés.</li>
<li>\( \operatorname{Var}(\varepsilon_j)=\sigma^2 \) igual para todas as unidades (<b>homocedasticidade</b>).</li>
<li>\( \operatorname{Cov}(\varepsilon_j,\varepsilon_k)=0 \) para \( j\neq k \) (<b>independência</b>).</li>
<li>Para inferência exata em amostras pequenas: \( \varepsilon_j\sim\mathcal{N}(0,\sigma^2) \), ou seja, \( Y_j\sim\mathcal{N}\text{ID}(\beta_0+\sum\beta_i z_{ji},\sigma^2) \).</li>
<li>Os valores \( z \) são tratados como <b>fixos</b> (dados, ou definidos pelo pesquisador). Todas as probabilidades são <i>condicionais</i> aos preditores observados.</li>
</ol>
<p>Há dois usos do modelo: <b>preditivo</b> (prever \( Y \) para novos \( z \); a seleção de variáveis importa) e <b>explicativo</b> (estimar o efeito de cada preditor com os demais controlados; entram as variáveis que a teoria pede, sem seleção automática). As premissas e os cálculos são os mesmos; muda o que se faz com o resultado.</p>

<h3>Erro de medição</h3>
<p>Os dados reais são medidos com imprecisão. Importa <b>onde</b> o erro está:</p>
<ul>
<li><b>Erro na resposta \( Y \)</b> (aleatório, sem viés, não correlacionado): é absorvido por \( \varepsilon \). Aumenta \( \sigma^2 \), mas as estimativas continuam sem viés.</li>
<li><b>Erro no preditor \( z \)</b>: a regressão supõe \( z \) sem erro. Se \( z \) é medido com ruído, o coeficiente estimado fica <b>subestimado em módulo</b> (<i>atenuação</i>, ou diluição da regressão). Aproximadamente, \( \hat\beta_1\to\lambda\,\beta_1 \), com \( \lambda=\dfrac{\sigma_z^2}{\sigma_z^2+\sigma_u^2} \) (a "confiabilidade" de \( z \), cap. de psicometria), em que \( \sigma_u^2 \) é a variância do ruído de medição.</li>
</ul>
<p>Se os dois eixos têm erro, a regressão de Deming (ou ortogonal) é mais adequada que a de mínimos quadrados comum.</p>

<figure class="diagrama">
<svg viewBox="0 0 360 230" width="360" role="img" aria-label="Reta verdadeira e reta atenuada pelo erro de medição no preditor">
  <line x1="40" y1="200" x2="340" y2="200" style="stroke:currentColor"/><line x1="40" y1="200" x2="40" y2="20" style="stroke:currentColor"/>
  <text x="318" y="218" style="fill:currentColor;font-size:12px">z</text><text x="22" y="30" style="fill:currentColor;font-size:12px">Y</text>
  <line x1="60" y1="185" x2="320" y2="35" style="stroke:var(--c1);stroke-width:2.5"/>
  <line x1="60" y1="150" x2="320" y2="95" style="stroke:var(--c2);stroke-width:2.5;stroke-dasharray:6 4"/>
  <text x="200" y="60" style="fill:var(--c1);font-size:12px;font-weight:700">inclinação verdadeira β₁</text>
  <text x="170" y="135" style="fill:var(--c2);font-size:12px;font-weight:700">com erro em z: λ·β₁ (mais plana)</text>
</svg>
<figcaption>Ruído no preditor "achata" a reta estimada. Ruído na resposta apenas espalha os pontos, sem mudar a inclinação esperada.</figcaption>
</figure>

<p>O visual mostra uma reta ajustada a dados gerados por esse modelo. Aumente o ruído \( \sigma \) e veja que a reta fica mais incerta, mas a ideia (parte previsível mais erro) é a mesma:</p>
<div class="viz" data-viz="regressao" data-params='{"ruido":1}'></div>

<h4>Agora em R</h4>
<pre class="r"># gera dados do DGP: Y = 2 + 1,5 z + erro (n grande para ver o efeito com clareza)
set.seed(10)
n &lt;- 5000
z &lt;- rnorm(n, 0, 1)
y &lt;- 2 + 1.5 * z + rnorm(n, 0, 1)

# erro de medição: ruído de mesma variância que z, ora em z, ora em y
z_obs &lt;- z + rnorm(n, 0, 1)     # preditor medido com erro
y_obs &lt;- y + rnorm(n, 0, 1)     # resposta medida com erro

# inclinação estimada em cada caso
round(c(sem_erro  = coef(lm(y ~ z))[2],
        erro_em_y = coef(lm(y_obs ~ z))[2],
        erro_em_z = coef(lm(y ~ z_obs))[2]), 3)

# confiabilidade lambda = var(z) / var(z observado)
var(z) / var(z_obs)</pre>
<p>Observe: a inclinação verdadeira é 1,5. Com erro só em \( Y \) ela continua perto de 1,49. Com erro em \( z \) cai para cerca de 0,77, quase exatamente \( \lambda\beta_1=0{,}50\times1{,}5=0{,}75 \).</p>

<div class="quiz" data-correta="3">
  <p>Uma balança imprecisa mede o <b>preditor</b> "massa" com erro aleatório sem viés. O que acontece com o coeficiente de regressão estimado?</p>
  <ol><li>Fica sem viés, só mais incerto</li><li>Fica superestimado em módulo</li><li>Fica subestimado em módulo (atenuado)</li></ol>
  <div class="explica">Erro de medição no preditor produz atenuação: a inclinação é multiplicada, aproximadamente, pela confiabilidade \( \lambda<1 \). Já o erro na resposta é absorvido pelo termo de erro.</div>
</div>

<div class="sintese"><ul>
<li>DGP: \( Y_j=\beta_0+\sum\beta_i z_{ji}+\varepsilon_j \), com erros de média 0, variância constante, independentes (e normais para inferência exata).</li>
<li>Preditores são tratados como fixos; os modelos podem ser preditivos ou explicativos.</li>
<li>Erro na resposta é absorvido; erro no preditor atenua os coeficientes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-2',
      titulo: 'Regressão linear simples: mínimos quadrados',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Seis estudantes, horas de estudo e nota. Os pontos quase caem numa reta. Qual reta? Há infinitas retas "razoáveis". Precisamos de um critério para escolher <b>uma</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o método dos <b>mínimos quadrados</b> (MQO, ou OLS) escolhe a reta que torna mínima a soma dos quadrados dos resíduos, isto é, das distâncias verticais entre cada ponto e a reta.</p></div>

<h3>A reta de mínimos quadrados</h3>
<p>No modelo simples, \( Y_j=\beta_0+\beta_1x_j+\varepsilon_j \) (um só preditor \( x \)). Procuramos \( b_0,b_1 \) que minimizam \( \sum_j(y_j-b_0-b_1x_j)^2 \). Derivando e igualando a zero, obtém-se</p>
<div class="formula">\[ b_1=\frac{S_{xy}}{S_{xx}}=\frac{\sum(x_j-\bar x)(y_j-\bar y)}{\sum(x_j-\bar x)^2},\qquad b_0=\bar y-b_1\bar x \]</div>
<p>Leitura: \( b_1 \) é a covariância entre \( x \) e \( y \) dividida pela variância de \( x \) (em unidades de soma); a reta sempre passa pelo ponto médio \( (\bar x,\bar y) \). Os valores ajustados são \( \hat y_j=b_0+b_1x_j \) e os resíduos \( e_j=y_j-\hat y_j \).</p>

<h3>Decomposição da variação e \( R^2 \)</h3>
<div class="formula">\[ \underbrace{\sum(y_j-\bar y)^2}_{\text{SQT}}=\underbrace{\sum(\hat y_j-\bar y)^2}_{\text{SQR (regressão)}}+\underbrace{\sum(y_j-\hat y_j)^2}_{\text{SQE (erro)}},\qquad R^2=\frac{\text{SQR}}{\text{SQT}}=1-\frac{\text{SQE}}{\text{SQT}} \]</div>
<p>\( R^2 \) é a fração da variação de \( Y \) explicada pela reta. A variância do erro é estimada por \( s^2=\text{SQE}/(n-2) \) (perdemos 2 graus de liberdade ao estimar \( b_0 \) e \( b_1 \)). O erro-padrão da inclinação é \( \operatorname{EP}(b_1)=s/\sqrt{S_{xx}} \), e para \( H_0:\beta_1=0 \), \( t=b_1/\operatorname{EP}(b_1)\sim t_{n-2} \). Equivalentemente, \( F=\dfrac{\text{SQR}/1}{\text{SQE}/(n-2)}=t^2 \).</p>

<div class="exemplo"><h4>Exemplo: seis estudantes</h4>
<p>Horas \( x=1,2,3,4,5,6 \) e notas \( y=52,55,61,64,70,71 \). Médias: \( \bar x=3{,}5 \), \( \bar y=62{,}17 \). \( S_{xx}=17{,}5 \), \( S_{xy}=71{,}5 \). Então \( b_1=71{,}5/17{,}5=4{,}086 \) pontos por hora e \( b_0=62{,}17-4{,}086\cdot3{,}5=47{,}87 \). Somas de quadrados: SQT = 298,83, SQE = 6,70, SQR = 292,13, logo \( R^2=0{,}978 \). \( s^2=6{,}70/4=1{,}676 \) (\( s=1{,}29 \)), \( \operatorname{EP}(b_1)=1{,}295/\sqrt{17{,}5}=0{,}309 \), \( t=13{,}2 \) com 4 g.l. (\( p=0{,}0002 \)) e \( F=174{,}3 \).</p></div>

<p>O visual abaixo ajusta a reta de mínimos quadrados a dados simulados e mostra os resíduos. Arraste o ruído e veja o \( R^2 \) cair:</p>
<div class="viz" data-viz="regressao" data-params='{"ruido":2}'></div>

<h4>Agora em R</h4>
<pre class="r"># os dados do exemplo
x &lt;- 1:6
y &lt;- c(52, 55, 61, 64, 70, 71)

# fórmulas "na mão"
Sxx &lt;- sum((x - mean(x))^2); Sxy &lt;- sum((x - mean(x)) * (y - mean(y)))
b1 &lt;- Sxy / Sxx; b0 &lt;- mean(y) - b1 * mean(x)
c(b0 = b0, b1 = b1)

# decomposição da variação
SQT &lt;- sum((y - mean(y))^2)
SQE &lt;- sum((y - (b0 + b1 * x))^2)
c(SQT = SQT, SQE = SQE, SQR = SQT - SQE, R2 = 1 - SQE / SQT)

# erro padrão de b1 e t
s2 &lt;- SQE / (length(x) - 2)
c(s = sqrt(s2), EP_b1 = sqrt(s2 / Sxx), t = b1 / sqrt(s2 / Sxx))

# o mesmo, com lm()
fit &lt;- lm(y ~ x)
summary(fit)
plot(x, y, pch = 19); abline(fit)</pre>
<p>Observe: \( b_0 \) = 47,87 e \( b_1 \) = 4,086 coincidem com as colunas <code>Estimate</code> do <code>summary</code>; \( t \) = 13,2 e \( R^2 \) = 0,9776 também. O <code>F-statistic</code> (174,3) é o quadrado do \( t \) da inclinação.</p>

<div class="atencao"><p><b>Pegadinha:</b> \( R^2 \) alto não prova que o modelo é correto. Uma reta pode ter \( R^2 \) alto num fenômeno curvo, e um \( R^2 \) baixo pode conviver com uma relação real, só muito ruidosa. Sempre olhe o gráfico e os resíduos (seção 9-11).</p></div>

<div class="quiz" data-correta="2">
  <p>Em uma regressão simples com \( n=20 \), com quantos graus de liberdade se faz o teste t da inclinação?</p>
  <ol><li>20</li><li>18</li><li>19</li></ol>
  <div class="explica">São \( n-2=18 \): perdem-se dois graus de liberdade por estimar \( \beta_0 \) e \( \beta_1 \).</div>
</div>

<div class="sintese"><ul>
<li>MQO minimiza \( \sum e_j^2 \): \( b_1=S_{xy}/S_{xx} \), \( b_0=\bar y-b_1\bar x \).</li>
<li>SQT = SQR + SQE; \( R^2=\text{SQR}/\text{SQT} \); \( s^2=\text{SQE}/(n-2) \).</li>
<li>\( t=b_1/\operatorname{EP}(b_1)\sim t_{n-2} \) e \( F=t^2 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-3',
      titulo: 'A mesma pergunta de três jeitos: teste t, ANOVA e regressão',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>O conjunto <code>ToothGrowth</code> traz o comprimento dos dentes de 60 porquinhos-da-índia que receberam vitamina C como suco de laranja (OJ) ou como ácido ascórbico (VC). O suco muda o comprimento médio? Você pode responder com um teste t, uma ANOVA ou uma regressão. Será que dão respostas diferentes?</p>

<div class="ideia"><p><b>Ideia central:</b> são <b>o mesmo modelo</b>. Um fator com dois níveis é uma regressão simples em que o preditor vale 0 ou 1 (variável indicadora). A estatística \( t \) da inclinação é o \( t \) do teste de duas amostras, e \( F=t^2 \).</p></div>

<h3>A regressão com uma variável indicadora</h3>
<p>Defina \( x=1 \) se o animal recebeu VC e \( x=0 \) se recebeu OJ. O modelo é \( \text{comprimento}_j=\beta_0+\beta_1x_j+\varepsilon_j \). Então:</p>
<ul>
<li>média de OJ (\( x=0 \)): \( \beta_0 \);</li>
<li>média de VC (\( x=1 \)): \( \beta_0+\beta_1 \);</li>
<li>logo \( \beta_1 \) é a <b>diferença entre as médias</b> (VC − OJ).</li>
</ul>
<p>Testar \( H_0:\beta_1=0 \) é testar "as médias são iguais". As três análises usam a mesma variância combinada \( s^2 \) entre os grupos, a mesma diferença e o mesmo \( t \).</p>

<figure class="diagrama">
<svg viewBox="0 0 340 230" width="340" role="img" aria-label="Duas colunas de pontos e a reta que une as médias">
  <line x1="50" y1="200" x2="320" y2="200" style="stroke:currentColor"/><line x1="50" y1="200" x2="50" y2="20" style="stroke:currentColor"/>
  <g style="fill:var(--c1);fill-opacity:.7"><circle cx="110" cy="95" r="4"/><circle cx="116" cy="120" r="4"/><circle cx="106" cy="135" r="4"/><circle cx="113" cy="75" r="4"/><circle cx="108" cy="150" r="4"/><circle cx="117" cy="108" r="4"/></g>
  <g style="fill:var(--c2);fill-opacity:.7"><circle cx="260" cy="145" r="4"/><circle cx="266" cy="115" r="4"/><circle cx="256" cy="170" r="4"/><circle cx="263" cy="98" r="4"/><circle cx="258" cy="130" r="4"/><circle cx="267" cy="160" r="4"/></g>
  <circle cx="112" cy="120" r="7" style="fill:none;stroke:var(--c1);stroke-width:3"/><circle cx="262" cy="139" r="7" style="fill:none;stroke:var(--c2);stroke-width:3"/>
  <line x1="112" y1="120" x2="262" y2="139" style="stroke:currentColor;stroke-width:2"/>
  <text x="95" y="218" style="fill:currentColor;font-size:12px">x = 0 (OJ)</text><text x="243" y="218" style="fill:currentColor;font-size:12px">x = 1 (VC)</text>
  <text x="150" y="108" style="fill:currentColor;font-size:12px">inclinação = β₁ = diferença das médias</text>
  <text x="56" y="34" style="fill:var(--muted);font-size:11px">comprimento (pontos ilustrativos)</text>
</svg>
<figcaption>A reta passa exatamente sobre as duas médias. A inclinação é a diferença entre elas.</figcaption>
</figure>

<div class="exemplo"><h4>Os números</h4>
<p>Médias: OJ = 20,66 e VC = 16,96, diferença −3,70. Tanto o teste t de variâncias iguais quanto a regressão dão \( t=-1{,}915 \) com 58 g.l. e \( p=0{,}0604 \); a ANOVA dá \( F=3{,}668=(1{,}915)^2 \), com o mesmo \( p \). O teste de Welch (sem supor variâncias iguais) dá \( p=0{,}0606 \), praticamente igual. Ao nível de 5%, não rejeitamos a igualdade das médias.</p></div>

<h4>Agora em R</h4>
<pre class="r"># médias por tipo de suplemento
tapply(ToothGrowth$len, ToothGrowth$supp, mean)

# 1) teste t de duas amostras (variâncias iguais)
t.test(len ~ supp, data = ToothGrowth, var.equal = TRUE)

# 2) regressão com variável indicadora (R cria a indicadora do fator automaticamente)
fit &lt;- lm(len ~ supp, data = ToothGrowth)
summary(fit)$coef

# 3) ANOVA do mesmo modelo
anova(fit)

# conferência: t ao quadrado = F
summary(fit)$coef[2, "t value"]^2</pre>
<p>Observe: a linha <code>suppVC</code> traz Estimate = −3,70 (a diferença das médias), \( t \) = −1,915 e \( p \) = 0,0604, os mesmos números do <code>t.test</code>. O <code>F value</code> da ANOVA (3,668) é o último valor impresso.</p>

<div class="quiz" data-correta="1">
  <p>Na regressão <code>lm(len ~ supp)</code>, qual é o significado do coeficiente da indicadora (<code>suppVC</code>)?</p>
  <ol><li>A diferença entre as médias de VC e de OJ</li><li>A média de VC</li><li>A variância entre os grupos</li></ol>
  <div class="explica">O intercepto é a média do grupo de referência (OJ) e o coeficiente da indicadora é quanto a média do outro grupo (VC) difere dela.</div>
</div>

<div class="sintese"><ul>
<li>Teste t de duas amostras, ANOVA de um fator com dois níveis e regressão com indicadora são o mesmo modelo.</li>
<li>Intercepto = média do grupo de referência; inclinação = diferença das médias.</li>
<li>\( F=t^2 \), com os mesmos graus de liberdade do erro e o mesmo \( p \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-4',
      titulo: 'Regressão múltipla e matriz de delineamento',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>O consumo de um carro (milhas por galão, <code>mpg</code>) depende do peso, mas também da potência. Se só olharmos para o peso, parte do efeito da potência vem misturada. Como separar os dois?</p>

<div class="ideia"><p><b>Ideia central:</b> com vários preditores, organizamos tudo em matrizes: \( \mathbf{y}=\mathbf{Z}\boldsymbol{\beta}+\boldsymbol{\varepsilon} \). A estimativa de mínimos quadrados vira uma <b>projeção</b>: \( \hat{\mathbf{y}} \) é a "sombra" de \( \mathbf{y} \) no espaço gerado pelas colunas de \( \mathbf{Z} \).</p></div>

<h3>A matriz de delineamento</h3>
<p>Empilhando as \( n \) unidades, \( \mathbf{y} \) é um vetor \( n\times1 \), \( \boldsymbol{\beta}=(\beta_0,\dots,\beta_r)^{\prime} \) e a <b>matriz de delineamento</b> \( \mathbf{Z} \) (\( n\times(r+1) \)) tem uma coluna de uns (para o intercepto) e uma coluna por preditor:</p>
\[ \mathbf{Z}=\begin{pmatrix}1&z_{11}&\cdots&z_{1r}\\1&z_{21}&\cdots&z_{2r}\\\vdots&\vdots&&\vdots\\1&z_{n1}&\cdots&z_{nr}\end{pmatrix} \]

<h3>Estimação</h3>
<p>Minimizar \( \|\mathbf{y}-\mathbf{Z}\mathbf{b}\|^2 \) leva às <b>equações normais</b> \( \mathbf{Z}^{\prime}\mathbf{Z}\,\mathbf{b}=\mathbf{Z}^{\prime}\mathbf{y} \), cuja solução (se as colunas de \( \mathbf{Z} \) são linearmente independentes) é</p>
<div class="formula">\[ \hat{\boldsymbol{\beta}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{y},\qquad \hat{\mathbf{y}}=\mathbf{Z}\hat{\boldsymbol{\beta}}=\mathbf{H}\mathbf{y},\quad \mathbf{H}=\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime},\qquad \hat{\boldsymbol{\varepsilon}}=(\mathbf{I}-\mathbf{H})\mathbf{y} \]</div>
<p>\( \mathbf{H} \) é a <b>matriz chapéu</b> (<i>hat matrix</i>): ela "põe o chapéu" em \( \mathbf{y} \). É simétrica, idempotente (\( \mathbf{H}\mathbf{H}=\mathbf{H} \)) e \( \operatorname{tr}(\mathbf{H})=r+1 \).</p>

<h3>A geometria</h3>
<p>Pense nos dados como um ponto no espaço de dimensão \( n \). As colunas de \( \mathbf{Z} \) geram um subespaço (um "plano" de dimensão \( r+1 \)). Os mínimos quadrados escolhem o ponto desse plano mais próximo de \( \mathbf{y} \): a projeção ortogonal. O resíduo é perpendicular ao plano; por Pitágoras, \( \|\mathbf{y}-\bar y\mathbf{1}\|^2=\|\hat{\mathbf{y}}-\bar y\mathbf{1}\|^2+\|\hat{\boldsymbol{\varepsilon}}\|^2 \), que é a decomposição SQT = SQR + SQE da seção anterior.</p>

<figure class="diagrama">
<svg viewBox="0 0 360 220" width="360" role="img" aria-label="Projeção ortogonal do vetor y no plano gerado pelas colunas de Z">
  <polygon points="40,185 250,185 330,120 120,120" style="fill:var(--c1);fill-opacity:.15;stroke:var(--c1)"/>
  <text x="48" y="178" style="fill:var(--c1);font-size:12px">espaço gerado pelas colunas de Z</text>
  <line x1="120" y1="155" x2="220" y2="50" style="stroke:currentColor;stroke-width:2"/>
  <line x1="120" y1="155" x2="220" y2="140" style="stroke:var(--c2);stroke-width:2.5"/>
  <line x1="220" y1="140" x2="220" y2="50" style="stroke:var(--c3);stroke-width:2.5;stroke-dasharray:5 3"/>
  <rect x="212" y="132" width="8" height="8" style="fill:none;stroke:currentColor"/>
  <circle cx="120" cy="155" r="3" style="fill:currentColor"/>
  <text x="222" y="45" style="fill:currentColor;font-size:13px;font-weight:700">y</text>
  <text x="226" y="150" style="fill:var(--c2);font-size:13px;font-weight:700">ŷ = Hy</text>
  <text x="228" y="98" style="fill:var(--c3);font-size:13px;font-weight:700">e (⊥ ao plano)</text>
</svg>
<figcaption>O vetor ajustado ŷ é a projeção de y no plano; o resíduo e é perpendicular a ele.</figcaption>
</figure>

<h3>Interpretação: "mantendo os demais fixos"</h3>
<p>O coeficiente \( \hat\beta_i \) é a variação esperada em \( Y \) para uma unidade a mais em \( z_i \), com os outros preditores <b>mantidos constantes</b>. Isso difere do coeficiente da regressão simples, porque os preditores costumam ser correlacionados entre si (ver seção 9-12). Um truque conceitual: \( \hat\beta_i \) é o coeficiente da regressão simples dos resíduos de \( Y \) sobre os resíduos de \( z_i \), ambos "limpos" dos outros preditores.</p>

<div class="exemplo"><h4>Exemplo: mpg ~ peso + potência (32 carros)</h4>
<p>\( \hat\beta_0=37{,}23 \), \( \hat\beta_{\text{peso}}=-3{,}878 \) (milhas/galão por 1000 libras) e \( \hat\beta_{\text{hp}}=-0{,}0318 \) (por cavalo-vapor adicional). Leitura: dois carros com a mesma potência, e um mais pesado em 1000 libras, rendem em média 3,9 mpg a menos. O \( R^2 \) é 0,827 e \( s=2{,}59 \) mpg. Como \( \operatorname{tr}(\mathbf{H})=3 \) (intercepto e dois preditores), o resíduo tem \( 32-3=29 \) graus de liberdade.</p></div>

<h4>Agora em R</h4>
<pre class="r"># ajuste com lm
m &lt;- lm(mpg ~ wt + hp, data = mtcars)
coef(m)

# a mesma coisa em matrizes: Z (matriz de delineamento) e y
Z &lt;- model.matrix(m)
y &lt;- mtcars$mpg
head(Z, 3)
b &lt;- solve(t(Z) %*% Z) %*% t(Z) %*% y        # (Z'Z)^-1 Z'y
round(drop(b), 4)

# matriz chapéu: traço = número de parâmetros, e H y = valores ajustados
H &lt;- Z %*% solve(t(Z) %*% Z) %*% t(Z)
sum(diag(H))
max(abs(H %*% y - fitted(m)))                  # praticamente zero
round(c(R2 = summary(m)$r.squared, s = summary(m)$sigma), 4)</pre>
<p>Observe: os coeficientes calculados em matrizes são iguais aos de <code>lm</code> (37,23; −3,878; −0,0318); o traço de \( \mathbf{H} \) é 3 e \( \mathbf{H}\mathbf{y} \) reproduz os valores ajustados (diferença da ordem de \( 10^{-14} \), erro numérico).</p>

<div class="quiz" data-correta="2">
  <p>Em uma regressão com \( n=50 \) observações e \( r=4 \) preditores (mais intercepto), qual é o traço da matriz chapéu \( \mathbf{H} \)?</p>
  <ol><li>4</li><li>5</li><li>50</li></ol>
  <div class="explica">\( \operatorname{tr}(\mathbf{H})=r+1=5 \), o número de colunas de \( \mathbf{Z} \) (o número de parâmetros estimados). Sobram \( 50-5=45 \) graus de liberdade para o erro.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{y}=\mathbf{Z}\boldsymbol{\beta}+\boldsymbol{\varepsilon} \); \( \hat{\boldsymbol{\beta}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{y} \).</li>
<li>\( \hat{\mathbf{y}}=\mathbf{H}\mathbf{y} \) é a projeção ortogonal de \( \mathbf{y} \) no espaço das colunas de \( \mathbf{Z} \); \( \operatorname{tr}\mathbf{H}=r+1 \).</li>
<li>Cada \( \hat\beta_i \) mede o efeito de \( z_i \) mantendo os demais preditores fixos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-5',
      titulo: 'Propriedades dos estimadores e inferência sobre os coeficientes',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Estimamos \( \hat\beta_{\text{peso}}=-3{,}88 \). Se coletássemos outros 32 carros, obteríamos outro número. Quanto ele varia? Esse "quanto" é o erro-padrão, e é com ele que se fazem testes e intervalos.</p>

<div class="ideia"><p><b>Ideia central:</b> como \( \hat{\boldsymbol{\beta}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{y} \) é uma função linear de \( \mathbf{y} \), sua média e sua covariância saem direto das premissas do modelo.</p></div>

<h3>Propriedades</h3>
<div class="formula">\[ E(\hat{\boldsymbol{\beta}})=\boldsymbol{\beta},\qquad \operatorname{Cov}(\hat{\boldsymbol{\beta}})=\sigma^2(\mathbf{Z}^{\prime}\mathbf{Z})^{-1},\qquad s^2=\frac{\text{SQE}}{n-r-1}\ \text{ é não viesada para }\sigma^2 \]</div>
<ul>
<li><b>Gauss-Markov:</b> se os erros têm média 0, variância constante e são não correlacionados (<i>sem exigir normalidade</i>), o estimador de mínimos quadrados é o de menor variância entre os estimadores lineares e não viesados (BLUE).</li>
<li>O erro-padrão de \( \hat\beta_i \) é \( \sqrt{s^2\,[(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}]_{ii}} \).</li>
<li>Se os erros são também normais, \( \hat{\boldsymbol{\beta}}\sim N(\boldsymbol{\beta},\sigma^2(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}) \) e \( (n-r-1)s^2/\sigma^2\sim\chi^2_{n-r-1} \), independentes.</li>
</ul>

<h3>Testes e intervalos</h3>
<table>
<tr><th>Pergunta</th><th>Estatística</th><th>Distribuição sob \( H_0 \)</th></tr>
<tr><td>\( \beta_i=0 \)? (efeito do preditor \( i \), dados os outros)</td><td>\( t=\hat\beta_i/\operatorname{EP}(\hat\beta_i) \)</td><td>\( t_{n-r-1} \)</td></tr>
<tr><td>Intervalo de \( (1-\alpha) \) para \( \beta_i \)</td><td>\( \hat\beta_i\pm t_{n-r-1}(\alpha/2)\operatorname{EP}(\hat\beta_i) \)</td><td></td></tr>
<tr><td>Algum preditor importa? (\( \beta_1=\dots=\beta_r=0 \))</td><td>\( F=\dfrac{\text{SQR}/r}{\text{SQE}/(n-r-1)} \)</td><td>\( F_{r,\,n-r-1} \)</td></tr>
</table>

<h3>Coeficiente padronizado, correlação parcial e semiparcial</h3>
<p>Coeficientes em unidades diferentes (libras e cavalos-vapor) não se comparam. Três medidas ajudam:</p>
<ul>
<li><b>Coeficiente padronizado</b> \( \hat\beta_i^{*}=\hat\beta_i\,s_{z_i}/s_y \): o efeito em desvios-padrão de \( Y \) por desvio-padrão de \( z_i \).</li>
<li><b>Correlação parcial</b> \( r_{y z_i\cdot\text{outros}}=\dfrac{t_i}{\sqrt{t_i^2+n-r-1}} \): a correlação entre \( Y \) e \( z_i \) depois de retirar dos dois o efeito dos outros preditores.</li>
<li><b>Correlação semiparcial ao quadrado</b> \( sr_i^2 \): o quanto o \( R^2 \) cai ao tirar \( z_i \) do modelo. É a parte da variação de \( Y \) que <i>só</i> \( z_i \) explica.</li>
</ul>

<div class="exemplo"><h4>Exemplo: mpg ~ peso + potência</h4>
<p>Peso: \( \hat\beta=-3{,}878 \), \( \operatorname{EP}=0{,}633 \), \( t=-6{,}13 \), \( p=1{,}1\times10^{-6} \), IC 95% (−5,17; −2,58). Potência: \( \hat\beta=-0{,}0318 \), \( \operatorname{EP}=0{,}0090 \), \( t=-3{,}52 \), \( p=0{,}0015 \), IC (−0,050; −0,013). Teste global: \( F=69{,}2 \) com 2 e 29 g.l. Coeficientes padronizados: −0,630 (peso) e −0,361 (potência). Correlações parciais: −0,751 e −0,547. Semiparciais ao quadrado: 0,224 (peso) e 0,074 (potência).</p>
<p>Repare que \( 0{,}224+0{,}074=0{,}298 \) é bem menor que \( R^2=0{,}827 \). A diferença (0,529) é variação que peso e potência explicam <b>em comum</b>, porque são correlacionados (\( r=0{,}66 \)).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 400 110" width="400" role="img" aria-label="Barra com a variação de mpg dividida em partes">
  <rect x="20" y="30" width="67" height="40" style="fill:var(--c1)"/><rect x="87" y="30" width="159" height="40" style="fill:var(--c4)"/><rect x="246" y="30" width="22" height="40" style="fill:var(--c2)"/><rect x="268" y="30" width="52" height="40" style="fill:var(--muted);fill-opacity:.5"/>
  <g style="fill:currentColor;font-size:11px"><text x="22" y="22">só peso</text><text x="132" y="22">compartilhada</text><text x="232" y="22">só hp</text><text x="276" y="22">resíduo</text>
  <text x="24" y="88">22,4%</text><text x="140" y="88">52,9%</text><text x="238" y="88">7,4%</text><text x="276" y="88">17,3%</text></g>
</svg>
<figcaption>Variação total de mpg (100%): a parte exclusiva de cada preditor (semiparcial²), a parte compartilhada e o resíduo.</figcaption>
</figure>

<h4>Agora em R</h4>
<pre class="r">m &lt;- lm(mpg ~ wt + hp, data = mtcars)
summary(m)                         # estimativas, EP, t, p e o teste F global
round(confint(m), 3)               # IC de 95% dos coeficientes

# erros-padrão calculados direto de s2 * (Z'Z)^-1
Z &lt;- model.matrix(m)
s2 &lt;- sum(resid(m)^2) / df.residual(m)
round(sqrt(diag(s2 * solve(t(Z) %*% Z))), 4)

# coeficientes padronizados (variáveis em desvios-padrão)
zs &lt;- as.data.frame(scale(mtcars[, c("mpg", "wt", "hp")]))
round(coef(lm(mpg ~ wt + hp, data = zs)), 3)

# correlação parcial (a partir de t) e semiparcial ao quadrado (queda do R2)
tt &lt;- summary(m)$coef[-1, "t value"]
round(tt / sqrt(tt^2 + df.residual(m)), 3)
r2 &lt;- function(f) summary(lm(f, data = mtcars))$r.squared
round(c(wt = r2(mpg ~ wt + hp) - r2(mpg ~ hp),
        hp = r2(mpg ~ wt + hp) - r2(mpg ~ wt)), 4)</pre>
<p>Observe: os erros-padrão manuais (0,6327 e 0,0090) são os do <code>summary</code>. As correlações parciais (−0,751 e −0,547) estão em \( [-1,1] \) e as semiparciais ao quadrado (0,2243 e 0,0740) somam menos que o \( R^2 \).</p>

<div class="quiz" data-correta="3">
  <p>Dois preditores correlacionados explicam juntos \( R^2=0{,}80 \). Os \( sr^2 \) de cada um são 0,10 e 0,05. Como interpretar?</p>
  <ol><li>Algum dos preditores está errado</li><li>Os \( sr^2 \) deveriam somar 0,80</li><li>A maior parte (0,65) da variação explicada é compartilhada entre os dois</li></ol>
  <div class="explica">\( sr^2 \) mede a parte <i>exclusiva</i> de cada preditor. Com preditores correlacionados, o resto, \( 0{,}80-0{,}15=0{,}65 \), é explicado em comum e não pode ser atribuído a um só.</div>
</div>

<div class="sintese"><ul>
<li>\( E(\hat{\boldsymbol{\beta}})=\boldsymbol{\beta} \), \( \operatorname{Cov}(\hat{\boldsymbol{\beta}})=\sigma^2(\mathbf{Z}^{\prime}\mathbf{Z})^{-1} \); Gauss-Markov dispensa normalidade.</li>
<li>\( t=\hat\beta_i/\operatorname{EP} \) com \( n-r-1 \) g.l.; \( F \) global com \( (r,\,n-r-1) \) g.l.</li>
<li>Padronizado, parcial e semiparcial² ajudam a comparar preditores; os \( sr^2 \) não somam \( R^2 \) quando há correlação entre preditores.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-6',
      titulo: 'Testando vários preditores de uma vez: soma extra de quadrados',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Você já tem o peso no modelo. Vale a pena acrescentar potência, aceleração e relação do eixo, todos de uma vez? O teste t olha um coeficiente por vez. Precisamos de um teste para <b>um bloco</b> de coeficientes.</p>

<div class="ideia"><p><b>Ideia central:</b> compare dois modelos <b>aninhados</b> (o menor está contido no maior). Se os preditores extras não importam, a soma de quadrados do erro quase não cai quando eles entram. O teste F mede essa queda em relação ao erro do modelo completo.</p></div>

<h3>O teste F da soma extra de quadrados</h3>
<p>Seja o modelo completo com \( r \) preditores e o reduzido com apenas \( q \) deles. A hipótese é \( H_0:\) os \( r-q \) coeficientes extras são zero. Então</p>
<div class="formula">\[ F=\frac{(\text{SQE}_{\text{red}}-\text{SQE}_{\text{comp}})/(r-q)}{\text{SQE}_{\text{comp}}/(n-r-1)}\ \sim\ F_{r-q,\;n-r-1} \]</div>
<p>É o mesmo teste que o teste de razão de verossimilhanças para esses coeficientes (sob normalidade): a estatística \( n\ln(\text{SQE}_{\text{red}}/\text{SQE}_{\text{comp}}) \) é, aproximadamente, \( \chi^2_{r-q} \) em amostras grandes. Dois casos conhecidos:</p>
<ul>
<li>acrescentar <b>um</b> preditor: \( F=t^2 \), o teste t daquele coeficiente;</li>
<li>testar <b>todos</b> os preditores (\( q=0 \)): é o teste F global da seção anterior.</li>
</ul>

<figure class="diagrama">
<svg viewBox="0 0 360 120" width="360" role="img" aria-label="Soma de quadrados do erro nos dois modelos">
  <g style="fill:currentColor;font-size:11px"><text x="5" y="38">reduzido</text><text x="5" y="88">completo</text></g>
  <rect x="62" y="22" width="250" height="24" style="fill:var(--c1)"/>
  <rect x="62" y="72" width="156" height="24" style="fill:var(--c2)"/><rect x="218" y="72" width="94" height="24" style="fill:none;stroke:var(--c3);stroke-width:2;stroke-dasharray:5 3"/>
  <g style="fill:currentColor;font-size:11px"><text x="130" y="38">SQE = 278,3</text><text x="95" y="88">SQE = 174,1</text><text x="228" y="88">queda = 104,2</text></g>
</svg>
<figcaption>Peso sozinho (SQE 278,3) contra peso + hp + qsec + drat (SQE 174,1). O teste F pergunta se a queda tracejada é maior do que o acaso produziria.</figcaption>
</figure>

<div class="exemplo"><h4>Exemplo: três preditores extras</h4>
<p>Modelo reduzido: <code>mpg ~ wt</code> (SQE = 278,32; 30 g.l.). Completo: <code>mpg ~ wt + hp + qsec + drat</code> (SQE = 174,10; 27 g.l.). Então \( F=\dfrac{(278{,}32-174{,}10)/3}{174{,}10/27}=5{,}39 \) com 3 e 27 g.l., \( p=0{,}0049 \): o bloco acrescenta informação. No caso de um preditor só (acrescentar <code>hp</code> a <code>wt</code>), \( F=12{,}38=(-3{,}52)^2 \).</p></div>

<div class="atencao"><p><b>Testes sequenciais dependem da ordem.</b> A função <code>anova()</code> aplicada a um só <code>lm</code> testa os termos <i>na ordem em que aparecem</i> (soma de quadrados "tipo I"): cada preditor é testado dado apenas os anteriores. Com preditores correlacionados, mudar a ordem muda os resultados. Para testar cada termo dado <i>todos os outros</i>, use <code>car::Anova(modelo, type = "II")</code>.</p></div>

<h4>Agora em R</h4>
<pre class="r">m0 &lt;- lm(mpg ~ wt, data = mtcars)                      # reduzido
m1 &lt;- lm(mpg ~ wt + hp + qsec + drat, data = mtcars)    # completo

# a função anova compara os dois modelos
anova(m0, m1)

# o mesmo F "na mão"
rss0 &lt;- sum(resid(m0)^2); rss1 &lt;- sum(resid(m1)^2)
Fv &lt;- ((rss0 - rss1) / 3) / (rss1 / df.residual(m1))
c(F = Fv, p = pf(Fv, 3, df.residual(m1), lower.tail = FALSE))

# um preditor só: F = t ao quadrado
anova(m0, lm(mpg ~ wt + hp, data = mtcars))$F[2]
summary(lm(mpg ~ wt + hp, data = mtcars))$coef["hp", "t value"]^2</pre>
<p>Observe: \( F \) = 5,387 (3 e 27 g.l.), \( p \) = 0,0049, igual nas duas formas. Nas duas últimas linhas, 12,38 e 12,38: \( F=t^2 \).</p>

<div class="quiz" data-correta="1">
  <p>Para testar se 3 preditores adicionais melhoram o modelo, usamos qual teste?</p>
  <ol><li>O F da soma extra de quadrados, comparando os modelos aninhado e completo</li><li>Três testes t separados, cada um a 5%, sem correção</li><li>O \( R^2 \) do modelo completo</li></ol>
  <div class="explica">O F testa os três coeficientes conjuntamente, com um único nível de significância. Três testes t separados inflam o erro tipo I e ignoram a correlação entre os estimadores.</div>
</div>

<div class="sintese"><ul>
<li>Modelos aninhados: \( F=\frac{(\text{SQE}_{\text{red}}-\text{SQE}_{\text{comp}})/(r-q)}{\text{SQE}_{\text{comp}}/(n-r-1)} \).</li>
<li>Um preditor extra: \( F=t^2 \). Todos os preditores: o F global.</li>
<li><code>anova(m)</code> é sequencial (depende da ordem); <code>car::Anova(type = "II")</code> testa cada termo dado os demais.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-7',
      titulo: 'Variáveis indicadoras: a ANOVA como regressão',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Seus preditores nem sempre são números. "Tipo de suplemento" e "dose em três níveis" são categorias. Como entrar com elas numa regressão?</p>

<div class="ideia"><p><b>Ideia central:</b> um fator com \( k \) níveis vira \( k-1 \) <b>variáveis indicadoras</b> (0/1), uma por nível exceto o de referência. A ANOVA de um ou mais fatores é, então, uma regressão múltipla sobre a matriz de delineamento de indicadoras.</p></div>

<h3>Um fator com 3 níveis</h3>
<p>Dose da vitamina C: 0,5; 1; 2 mg/dia. Tomando 0,5 como referência, criamos \( x_1=1 \) se a dose é 1 e \( x_2=1 \) se é 2:</p>
<table>
<tr><th>Dose</th><th>Intercepto</th><th>\( x_1 \)</th><th>\( x_2 \)</th><th>Média esperada</th></tr>
<tr><td>0,5 (referência)</td><td>1</td><td>0</td><td>0</td><td>\( \beta_0 \)</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>0</td><td>\( \beta_0+\beta_1 \)</td></tr>
<tr><td>2</td><td>1</td><td>0</td><td>1</td><td>\( \beta_0+\beta_2 \)</td></tr>
</table>
<p>Assim, \( \beta_0 \) é a média da referência e cada \( \beta \) é a diferença para ela. O teste de "todas as médias iguais" é \( H_0:\beta_1=\beta_2=0 \): exatamente o teste F de soma extra da seção anterior, e é a ANOVA de um fator. Com dados de <code>ToothGrowth</code>: médias 10,61; 19,74; 26,10, logo \( \hat\beta_0=10{,}61 \), \( \hat\beta_1=9{,}13 \) e \( \hat\beta_2=15{,}50 \); \( F=67{,}4 \) (2 e 57 g.l.).</p>

<h3>Dois fatores e a interação</h3>
<p>Com suplemento (2 níveis) e dose (3 níveis): <code>len ~ supp * dose</code> equivale a <code>supp + dose + supp:dose</code>. A interação é o produto das indicadoras. Como existem 6 células, o modelo tem 6 parâmetros: o intercepto (a média da célula de referência, OJ com 0,5 mg: 13,23), 1 efeito de suplemento, 2 de dose e 2 de interação. Um coeficiente de interação mede <i>quanto o efeito de um fator muda</i> ao passar ao nível do outro. Exemplo: o termo <code>suppVC:dose_f2</code> (+5,33) diz que a desvantagem de VC em relação a OJ (−5,25 com 0,5 mg) praticamente desaparece com 2 mg (−5,25+5,33 = +0,08).</p>
<p>Tabela ANOVA do modelo completo: suplemento \( F=15{,}6 \) (\( p=0{,}0002 \)); dose \( F=92{,}0 \) (\( p<10^{-15} \)); interação \( F=4{,}11 \) (\( p=0{,}022 \)), todos com 2 ou 1 e 54 g.l.</p>

<div class="atencao"><p><b>O que o coeficiente significa depende da codificação.</b> Com indicadoras de referência (o padrão <code>contr.treatment</code>), os "efeitos principais" são efeitos <i>na célula de referência</i>. Com contrastes de soma zero (<code>contr.sum</code>), o intercepto vira a média geral das células (18,81) e os efeitos são desvios dela. Os testes F da ANOVA <b>não</b> mudam, mas os coeficientes sim. Diga sempre qual codificação usou.</p></div>

<h4>Agora em R</h4>
<pre class="r">tg &lt;- ToothGrowth
tg$dose_f &lt;- factor(tg$dose)            # dose como fator (3 níveis)

# um fator: o R cria as duas indicadoras
m1 &lt;- lm(len ~ dose_f, data = tg)
round(coef(m1), 3)
model.matrix(m1)[c(1, 21, 41), ]       # uma linha de cada dose
anova(m1)

# dois fatores com interação
m2 &lt;- lm(len ~ supp * dose_f, data = tg)
round(summary(m2)$coef, 3)
anova(m2)

# mesma ANOVA com contrastes de soma zero: os F não mudam, os coeficientes sim
m3 &lt;- lm(len ~ supp * dose_f, data = tg,
         contrasts = list(supp = "contr.sum", dose_f = "contr.sum"))
round(coef(m3), 3)

# gráfico das médias: linhas não paralelas = interação
interaction.plot(tg$dose_f, tg$supp, tg$len, xlab = "dose (mg)", ylab = "comprimento", trace.label = "suplemento")</pre>
<p>Observe: as três linhas de <code>model.matrix</code> mostram (1,0,0), (1,0,1) e (1,1,0), as indicadoras de cada dose. Em <code>m2</code>, o intercepto é 13,23 e <code>suppVC:dose_f2</code> vale 5,33. No gráfico, as duas linhas se encontram na dose 2: a interação.</p>

<div class="quiz" data-correta="2">
  <p>Um fator tem 5 níveis. Quantas variáveis indicadoras entram no modelo (além do intercepto)?</p>
  <ol><li>5</li><li>4</li><li>6</li></ol>
  <div class="explica">\( k-1=4 \). Com as 5 indicadoras e o intercepto, as colunas seriam linearmente dependentes (a soma das 5 indicadoras é a coluna de uns) e \( \mathbf{Z}^{\prime}\mathbf{Z} \) não teria inversa.</div>
</div>

<div class="sintese"><ul>
<li>Fator com \( k \) níveis: \( k-1 \) indicadoras; intercepto = média da referência; coeficientes = diferenças.</li>
<li>ANOVA = regressão sobre indicadoras; interação = produto das indicadoras (<code>A * B</code> = <code>A + B + A:B</code>).</li>
<li>Os testes F não dependem da codificação; os coeficientes, sim.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-8',
      titulo: 'Análise de covariância (ANCOVA)',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Dois métodos de ensino, A e B. Os alunos do método B já chegaram com notas de pré-teste mais altas. Se B termina com média maior, é mérito do método ou do ponto de partida?</p>

<div class="ideia"><p><b>Ideia central:</b> a ANCOVA é uma regressão com um fator (grupos) <b>e</b> uma covariância intervalar. Ela compara os grupos <i>ao mesmo valor da covariável</i>, descontando o efeito de chegar mais alto ou mais baixo. É o "controle estatístico" de uma variável de confusão.</p></div>

<h3>O modelo</h3>
<div class="formula">\[ Y_{j}=\beta_0+\beta_1\,\text{pré}_j+\beta_2\,\text{método}_j+\varepsilon_j,\qquad \text{método}=1\text{ para B}, 0\text{ para A} \]</div>
<p>\( \beta_2 \) é a diferença entre os métodos para pessoas com o <b>mesmo pré-teste</b>: a <i>diferença ajustada</i>. As médias ajustadas são as previsões do modelo no valor médio da covariável. Premissas, além das da regressão:</p>
<ol>
<li><b>Inclinações paralelas:</b> a relação entre pré e pós é a mesma nos grupos (sem interação grupo × covariável). Teste a interação antes; se for significativa, a diferença entre grupos depende do pré-teste e o modelo de ANCOVA simples não vale.</li>
<li>A covariável é medida <b>antes</b> do tratamento e não é afetada por ele (senão, ajustar por ela remove parte do efeito real).</li>
<li>Relação linear entre covariável e resposta.</li>
</ol>

<div class="exemplo"><h4>Exemplo simulado: pré-teste e método</h4>
<p>Dados simulados com 30 alunos por método: a média do pré é 48,5 (A) e 52,1 (B). Médias do pós: 49,2 (A) e 55,5 (B). A diferença <b>bruta</b> é 6,33 (\( p=0{,}013 \)). Ajustando pelo pré, \( \hat\beta_1=0{,}861 \) (cada ponto de pré vale 0,86 de pós) e a diferença <b>ajustada</b> cai para \( \hat\beta_2=3{,}20 \) (\( p=0{,}012 \)). Parte da vantagem aparente de B vinha de ele ter começado mais alto. A interação pré × método não é significativa (\( p=0{,}175 \)), então as retas podem ser tomadas como paralelas. Médias ajustadas (no pré médio, 50,3): 50,8 (A) e 54,0 (B).</p></div>

<div class="atencao"><p><b>O contrário também acontece.</b> Em <code>mtcars</code>, os carros de câmbio manual rendem 7,2 mpg a mais, mas ajustando pelo peso, a diferença some (coeficiente \( \approx 0 \)): eles são mais leves. Nesse caso, porém, o teste da interação peso × câmbio dá \( p=0{,}001 \): as inclinações <i>não</i> são paralelas e a "diferença ajustada" única não existe. A ANCOVA simples exige olhar essa premissa primeiro.</p></div>

<h4>Agora em R</h4>
<pre class="r"># simula pré-teste e pós-teste para 2 métodos (B começa mais alto e tem efeito +5)
set.seed(99)
n &lt;- 30
pre &lt;- c(rnorm(n, 50, 10), rnorm(n, 56, 10))
metodo &lt;- factor(rep(c("A", "B"), each = n))
pos &lt;- 10 + 0.8 * pre + ifelse(metodo == "B", 5, 0) + rnorm(2 * n, 0, 5)
d &lt;- data.frame(metodo, pre, pos)

# diferença bruta (sem covariável)
summary(lm(pos ~ metodo, data = d))$coef

# ANCOVA: diferença ajustada pelo pré
a &lt;- lm(pos ~ pre + metodo, data = d)
summary(a)$coef

# premissa: inclinações paralelas? (a linha pre:metodo deve ser não significativa)
anova(lm(pos ~ pre * metodo, data = d))

# médias ajustadas: previsões no pré médio
predict(a, data.frame(pre = mean(d$pre), metodo = c("A", "B")))

# gráfico: duas retas paralelas e o pré médio
cores &lt;- c("steelblue", "tomato")
plot(d$pre, d$pos, col = cores[as.integer(d$metodo)], pch = 19, xlab = "pré", ylab = "pós")
abline(a = coef(a)[1], b = coef(a)[2], col = cores[1])
abline(a = coef(a)[1] + coef(a)[3], b = coef(a)[2], col = cores[2])
abline(v = mean(d$pre), lty = 2)

# o caso do mtcars: interação peso x câmbio
anova(lm(mpg ~ wt * am, data = mtcars))</pre>
<p>Observe: o coeficiente de <code>metodoB</code> passa de 6,33 (bruto) para 3,20 (ajustado), e a interação <code>pre:metodo</code> tem \( p \) = 0,175. No gráfico, as duas retas são paralelas e a distância vertical entre elas é a diferença ajustada. Na última tabela, <code>wt:am</code> tem \( p \) = 0,001.</p>

<div class="quiz" data-correta="3">
  <p>Qual verificação é indispensável antes de interpretar uma diferença ajustada de ANCOVA?</p>
  <ol><li>Que as médias da covariável sejam idênticas nos grupos</li><li>Que o \( R^2 \) seja maior que 0,5</li><li>Que as inclinações da covariável sejam paralelas entre os grupos (interação não significativa)</li></ol>
  <div class="explica">Com inclinações diferentes, a diferença entre grupos muda com o valor da covariável, e uma única diferença ajustada engana. Os grupos não precisam ter a mesma média na covariável; é para isso que se ajusta.</div>
</div>

<div class="sintese"><ul>
<li>ANCOVA = regressão com fator + covariável; compara grupos ao mesmo valor da covariável.</li>
<li>Premissas extras: inclinações paralelas, covariável anterior ao tratamento, linearidade.</li>
<li>A diferença ajustada pode ser menor, maior ou até nula em relação à bruta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-9',
      titulo: 'Tamanho de efeito: R², f² e η² parcial com intervalo de confiança',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Na seção 9-7, a dose teve \( p<10^{-15} \), o suplemento \( p=0{,}0002 \) e a interação \( p=0{,}022 \). Todos "significativos". Mas qual deles importa <i>mais</i>? O valor \( p \) não responde: depende de \( n \). Precisamos medir <b>quanto</b> da variação cada efeito explica.</p>

<div class="ideia"><p><b>Ideia central:</b> o \( \eta^2 \) <b>parcial</b> de um efeito é a fração da variação que sobra (depois de descontar os outros efeitos) que esse efeito explica. Como é estimado, deve vir com um intervalo de confiança.</p></div>

<h3>As medidas</h3>
<table>
<tr><th>Medida</th><th>Fórmula</th><th>Leitura</th></tr>
<tr><td>\( R^2 \) do modelo</td><td>\( \text{SQR}/\text{SQT} \)</td><td>fração total explicada pelo modelo</td></tr>
<tr><td>\( R^2 \) ajustado</td><td>\( 1-\dfrac{\text{SQE}/(n-r-1)}{\text{SQT}/(n-1)} \)</td><td>desconta o número de preditores</td></tr>
<tr><td>\( f^2 \) de Cohen</td><td>\( R^2/(1-R^2) \)</td><td>razão entre variação explicada e não explicada (0,02 / 0,15 / 0,35: pequeno, médio, grande)</td></tr>
<tr><td>\( \eta^2 \) de um efeito</td><td>\( \text{SQ}_{\text{efeito}}/\text{SQT} \)</td><td>fração <i>da variação total</i> explicada pelo efeito</td></tr>
<tr><td>\( \eta^2 \) parcial</td><td>\( \dfrac{\text{SQ}_{\text{efeito}}}{\text{SQ}_{\text{efeito}}+\text{SQE}}=\dfrac{F\,\nu_1}{F\,\nu_1+\nu_2} \)</td><td>fração da variação "livre" dos outros efeitos</td></tr>
</table>
<p>Em um modelo com um só termo, \( \eta^2 \) e \( \eta^2 \) parcial coincidem. Com vários termos, o parcial é maior, porque o denominador exclui os outros efeitos.</p>

<h3>Intervalo de confiança para \( \eta^2 \) parcial</h3>
<p>Sob \( H_1 \), a estatística \( F \) tem distribuição \( F \) <b>não central</b>, com parâmetro de não centralidade \( \lambda \) ligado ao tamanho do efeito: \( \eta_p^2=\lambda/(\lambda+\nu_1+\nu_2+1) \). O intervalo de confiança é obtido "invertendo" essa distribuição: o limite inferior é o \( \lambda \) para o qual o \( F \) observado é o quantil \( 1-\alpha/2 \), e o superior aquele em que é o quantil \( \alpha/2 \). Cada limite é então convertido em \( \eta_p^2 \). (Se \( F \) está abaixo do que o acaso produz, o limite inferior é 0.)</p>

<div class="exemplo"><h4>Exemplo: ToothGrowth, suplemento × dose</h4>
<table>
<tr><th>Efeito</th><th>\( F \)</th><th>\( \eta_p^2 \)</th><th>IC 95%</th><th>\( \eta^2 \) (da variação total)</th></tr>
<tr><td>Suplemento</td><td>15,6</td><td>0,224</td><td>(0,057; 0,393)</td><td>0,059</td></tr>
<tr><td>Dose</td><td>92,0</td><td>0,773</td><td>(0,649; 0,831)</td><td>0,703</td></tr>
<tr><td>Interação</td><td>4,11</td><td>0,132</td><td>(0,001; 0,284)</td><td>0,031</td></tr>
</table>
<p>A dose é, de longe, o efeito dominante (explica cerca de 77% da variação que sobra). O suplemento é moderado; a interação é pequena e seu intervalo quase inclui o zero. No modelo todo, \( R^2=0{,}794 \) (ajustado 0,775) e \( f^2=3{,}85 \).</p></div>

<h4>Agora em R</h4>
<pre class="r">tg &lt;- ToothGrowth; tg$dose_f &lt;- factor(tg$dose)
m &lt;- lm(len ~ supp * dose_f, data = tg)
a &lt;- anova(m)                          # tabela com SQ, g.l. e F

# eta2 parcial de cada termo: SQ_efeito / (SQ_efeito + SQ_erro)
ss &lt;- a[["Sum Sq"]]; gl &lt;- a$Df; Fv &lt;- a[["F value"]]
round(ss[1:3] / (ss[1:3] + ss[4]), 3)
round(ss[1:3] / sum(ss), 3)             # eta2 simples

# IC via F não central: acha os parâmetros de não centralidade por uniroot
ci_eta &lt;- function(F, df1, df2, nivel = .95) {
  al &lt;- (1 - nivel) / 2
  f &lt;- function(ncp, p) pf(F, df1, df2, ncp) - p
  inf &lt;- if (f(0, 1 - al) &lt; 0) 0 else uniroot(f, c(0, 1e4), p = 1 - al)$root
  sup &lt;- if (f(0, al) &lt; 0) 0 else uniroot(f, c(0, 1e5), p = al)$root
  c(inf, sup) / (c(inf, sup) + df1 + df2 + 1)
}
ics &lt;- t(sapply(1:3, function(i) ci_eta(Fv[i], gl[i], gl[4])))
rownames(ics) &lt;- rownames(a)[1:3]; colnames(ics) &lt;- c("inf", "sup")
round(ics, 3)

# R2, R2 ajustado e f2 do modelo inteiro
r2 &lt;- summary(m)$r.squared
round(c(R2 = r2, R2aj = summary(m)$adj.r.squared, f2 = r2 / (1 - r2)), 3)

# gráfico dos IC
pe &lt;- ss[1:3] / (ss[1:3] + ss[4])
plot(pe, 1:3, xlim = c(0, 1), pch = 19, yaxt = "n", ylab = "", xlab = "eta2 parcial")
segments(ics[, 1], 1:3, ics[, 2], 1:3); axis(2, at = 1:3, labels = rownames(ics), las = 1)</pre>
<p>Observe: os \( \eta_p^2 \) são 0,224; 0,773 e 0,132, com os intervalos da tabela. O intervalo da interação encosta no zero (limite inferior 0,001), em linha com seu \( p=0{,}022 \) modesto. Um \( p \) pequeno não garante um efeito grande: compare a interação (\( p=0{,}022 \), \( \eta_p^2=0{,}13 \)) com a dose (\( \eta_p^2=0{,}77 \)).</p>

<div class="quiz" data-correta="2">
  <p>Qual é a vantagem de relatar o IC do \( \eta^2 \) parcial, além do valor pontual?</p>
  <ol><li>Dispensa o valor \( p \) e o teste F</li><li>Mostra a incerteza sobre o tamanho do efeito: um intervalo largo ou encostado no zero avisa que a magnitude é pouco precisa</li><li>Garante que o efeito é causal</li></ol>
  <div class="explica">O \( \eta_p^2 \) é uma estimativa com erro amostral. O intervalo comunica a faixa plausível de tamanhos. Ele não substitui o desenho do estudo, e não indica causalidade.</div>
</div>

<div class="sintese"><ul>
<li>\( \eta_p^2=\text{SQ}_{\text{ef}}/(\text{SQ}_{\text{ef}}+\text{SQE})=F\nu_1/(F\nu_1+\nu_2) \); \( f^2=R^2/(1-R^2) \).</li>
<li>O IC vem da distribuição \( F \) não central (inversão por <code>uniroot</code>).</li>
<li>\( p \) depende de \( n \); o tamanho de efeito não. Relate os dois, com o intervalo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-10',
      titulo: 'Estimando a resposta média e prevendo uma nova observação',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Um carro anda a 15 milhas por hora e freia. Duas perguntas diferentes: (a) <b>em média</b>, quantos pés ele precisa para parar? (b) <b>este</b> carro, no dia de hoje, quantos pés ele vai precisar? A resposta (b) é menos precisa. Por quê?</p>

<div class="ideia"><p><b>Ideia central:</b> estimar a <i>média</i> da resposta em \( \mathbf{z}_0 \) tem só a incerteza dos coeficientes. Prever um <i>novo valor</i> inclui, além disso, o ruído individual \( \varepsilon_0 \). Por isso o intervalo de predição é sempre mais largo que o de confiança.</p></div>

<h3>As fórmulas</h3>
<p>Para um vetor de preditores \( \mathbf{z}_0=(1,z_{01},\dots,z_{0r})^{\prime} \), a estimativa é \( \hat y_0=\mathbf{z}_0^{\prime}\hat{\boldsymbol{\beta}} \), e \( h_0=\mathbf{z}_0^{\prime}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{z}_0 \). Com \( t=t_{n-r-1}(\alpha/2) \):</p>
<div class="formula">\[ \text{IC da média: }\ \hat y_0\pm t\,s\sqrt{h_0}\qquad\qquad \text{IP de uma nova obs.: }\ \hat y_0\pm t\,s\sqrt{1+h_0} \]</div>
<p>O termo extra "1" dentro da raiz é a variância do erro individual: mesmo conhecendo a reta com perfeição, a observação nova ainda varia em torno dela. Já \( h_0 \) cresce quando \( \mathbf{z}_0 \) está longe da "região central" dos dados, então as bandas <b>se abrem nas extremidades</b>. Na regressão simples, \( h_0=\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}} \). Extrapolar (usar \( \mathbf{z}_0 \) fora da faixa observada) amplia a incerteza e, pior, depende da linearidade valer fora dos dados.</p>

<div class="exemplo"><h4>Exemplo: velocidade e distância de frenagem (<code>cars</code>)</h4>
<p>A reta ajustada é \( \widehat{\text{dist}}=-17{,}58+3{,}932\cdot\text{vel} \), com \( s=15{,}38 \) pés e 48 g.l. Em \( \text{vel}=15 \): \( \hat y_0=41{,}4 \) pés. IC de 95% para a média: (37,0; 45,8). IP de 95% para um carro novo: (10,2; 72,6). O intervalo de predição é cerca de 7 vezes mais largo, porque a dispersão individual (\( s=15{,}4 \)) domina a incerteza da média.</p></div>

<h4>Agora em R</h4>
<pre class="r">m &lt;- lm(dist ~ speed, data = cars)
nd &lt;- data.frame(speed = 15)

# intervalos pelo predict()
predict(m, nd, interval = "confidence")    # média esperada
predict(m, nd, interval = "prediction")    # nova observação

# a mesma conta "na mão": h0 = z0' (Z'Z)^-1 z0
Z &lt;- model.matrix(m); z0 &lt;- c(1, 15)
h0 &lt;- drop(t(z0) %*% solve(t(Z) %*% Z) %*% z0)
s &lt;- summary(m)$sigma; tc &lt;- qt(.975, df.residual(m))
yh &lt;- sum(coef(m) * z0)
rbind(IC = yh + c(-1, 1) * tc * s * sqrt(h0),
      IP = yh + c(-1, 1) * tc * s * sqrt(1 + h0))

# bandas ao longo de toda a faixa
x &lt;- seq(min(cars$speed), max(cars$speed), length.out = 100)
ic &lt;- predict(m, data.frame(speed = x), interval = "confidence")
ip &lt;- predict(m, data.frame(speed = x), interval = "prediction")
plot(cars, pch = 19, col = "grey50", xlab = "velocidade (mph)", ylab = "distância (pés)")
matlines(x, ic, lty = c(1, 2, 2), col = "steelblue", lwd = 2)
matlines(x, ip[, 2:3], lty = 3, col = "tomato", lwd = 2)</pre>
<p>Observe: <code>predict</code> e a conta manual dão os mesmos limites (37,0 a 45,8 e 10,2 a 72,6). No gráfico, a banda azul (média) é estreita e se abre nas pontas; a vermelha (nova observação) é bem mais larga e engloba quase todos os pontos.</p>

<div class="quiz" data-correta="1">
  <p>O intervalo de predição de uma nova observação é mais largo que o intervalo de confiança da média porque:</p>
  <ol><li>inclui a variabilidade individual \( \varepsilon_0 \), além da incerteza dos coeficientes</li><li>usa um nível de confiança maior</li><li>usa um \( t \) com menos graus de liberdade</li></ol>
  <div class="explica">A fórmula tem \( \sqrt{1+h_0} \) no lugar de \( \sqrt{h_0} \). Esse "1" é a variância do erro da nova observação, que não diminui com \( n \).</div>
</div>

<div class="sintese"><ul>
<li>\( \hat y_0=\mathbf{z}_0^{\prime}\hat{\boldsymbol{\beta}} \); IC da média usa \( \sqrt{h_0} \); IP da nova observação usa \( \sqrt{1+h_0} \).</li>
<li>As bandas se abrem longe do centro dos dados; evite extrapolar.</li>
<li>Com \( n \) enorme, o IC da média encolhe, mas o IP não passa de \( \pm t\,s \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-11',
      titulo: 'Diagnóstico: resíduos, alavancagem e influência',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>O R devolve coeficientes e valores \( p \) para qualquer dado, mesmo que o modelo seja inadequado. Como saber se as premissas se sustentam? Os próprios <b>resíduos</b> são o termômetro: se o modelo está certo, eles devem parecer "ruído sem estrutura".</p>

<div class="ideia"><p><b>Ideia central:</b> examine (1) o <b>formato</b> dos resíduos (linearidade, variância constante, normalidade) e (2) <b>quais observações</b> mandam no ajuste (alavancagem e influência).</p></div>

<h3>Resíduos e suas versões</h3>
<ul>
<li><b>Resíduo:</b> \( e_j=y_j-\hat y_j \). Têm variâncias diferentes: \( \operatorname{Var}(e_j)=\sigma^2(1-h_{jj}) \).</li>
<li><b>Padronizado:</b> \( e_j/(s\sqrt{1-h_{jj}}) \), com variância 1 aproximadamente.</li>
<li><b>Studentizado externo</b> (<code>rstudent</code>): usa \( s \) calculado <i>sem</i> a observação \( j \); segue \( t_{n-r-2} \) e destaca <i>outliers</i> (valores acima de \( |2| \) a \( |3| \) merecem atenção).</li>
</ul>

<h3>Gráficos que revelam problemas</h3>
<figure class="diagrama">
<svg viewBox="0 0 400 250" width="400" role="img" aria-label="Quatro gráficos de resíduos contra valores ajustados: ideal, curvatura, funil e outlier">
  <g style="stroke:currentColor;fill:none"><rect x="5" y="5" width="190" height="105"/><rect x="205" y="5" width="190" height="105"/><rect x="5" y="135" width="190" height="105"/><rect x="205" y="135" width="190" height="105"/></g>
  <g style="stroke:currentColor;stroke-dasharray:4 3"><line x1="5" y1="57" x2="195" y2="57"/><line x1="205" y1="57" x2="395" y2="57"/><line x1="5" y1="187" x2="195" y2="187"/><line x1="205" y1="187" x2="395" y2="187"/></g>
  <g style="fill:var(--c1)">
    <circle cx="25" cy="45" r="3"/><circle cx="45" cy="70" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="80" cy="65" r="3"/><circle cx="100" cy="50" r="3"/><circle cx="120" cy="75" r="3"/><circle cx="140" cy="42" r="3"/><circle cx="160" cy="62" r="3"/><circle cx="178" cy="55" r="3"/>
  </g>
  <g style="fill:var(--c2)">
    <circle cx="225" cy="22" r="3"/><circle cx="245" cy="42" r="3"/><circle cx="265" cy="64" r="3"/><circle cx="285" cy="84" r="3"/><circle cx="305" cy="92" r="3"/><circle cx="325" cy="82" r="3"/><circle cx="345" cy="62" r="3"/><circle cx="365" cy="38" r="3"/><circle cx="383" cy="18" r="3"/>
  </g>
  <g style="fill:var(--c3)">
    <circle cx="25" cy="185" r="3"/><circle cx="45" cy="190" r="3"/><circle cx="65" cy="180" r="3"/><circle cx="85" cy="196" r="3"/><circle cx="105" cy="170" r="3"/><circle cx="125" cy="205" r="3"/><circle cx="145" cy="158" r="3"/><circle cx="165" cy="218" r="3"/><circle cx="184" cy="148" r="3"/>
  </g>
  <g style="fill:var(--c4)">
    <circle cx="225" cy="175" r="3"/><circle cx="245" cy="200" r="3"/><circle cx="265" cy="170" r="3"/><circle cx="285" cy="195" r="3"/><circle cx="305" cy="180" r="3"/><circle cx="325" cy="200" r="3"/><circle cx="345" cy="172" r="3"/><circle cx="365" cy="190" r="3"/>
    <circle cx="380" cy="145" r="5" style="fill:tomato"/>
  </g>
  <g style="fill:currentColor;font-size:11px"><text x="12" y="20">1. Ideal: nuvem sem forma</text><text x="212" y="20">2. Curvatura: falta um termo</text><text x="12" y="150">3. Funil: variância cresce</text><text x="212" y="150">4. Um ponto distante (outlier)</text></g>
</svg>
<figcaption>Resíduos (vertical) contra valores ajustados (horizontal). Só o painel 1 não revela problema.</figcaption>
</figure>

<p>Além disso: o <b>gráfico quantil-quantil</b> dos resíduos checa a normalidade; o gráfico de <b>resíduos × ordem de coleta</b> checa a independência (padrões ao longo do tempo).</p>

<h3>Alavancagem e influência</h3>
<ul>
<li><b>Alavancagem</b> \( h_{jj} \) (diagonal da matriz chapéu): o quanto os preditores da unidade \( j \) são atípicos. Média \( (r+1)/n \); valores acima de \( 2(r+1)/n \) chamam atenção. Alavancagem alta é <i>potencial</i> de influenciar o ajuste.</li>
<li><b>Distância de Cook</b> \( D_j \): o quanto os coeficientes mudam ao retirar a observação \( j \). Combina resíduo grande <i>e</i> alavancagem alta. Regra prática: \( D_j>4/n \) merece investigação.</li>
</ul>
<p>Um ponto de alavancagem alta com resíduo pequeno "confirma" a reta; um ponto com resíduo grande e alavancagem baixa é outlier mas move pouco o ajuste; <b>resíduo grande + alavancagem alta</b> é o caso perigoso.</p>

<div class="exemplo"><h4>Exemplo: mpg ~ peso + potência</h4>
<p>Com \( n=32 \) e 3 parâmetros, o limite de alavancagem é \( 2\cdot3/32=0{,}19 \): <i>Maserati Bora</i> (0,39), <i>Lincoln Continental</i> (0,21) e <i>Ford Pantera L</i> (0,20) passam. Pela distância de Cook (limite \( 4/32=0{,}125 \)): <i>Chrysler Imperial</i> (0,42), <i>Maserati Bora</i> (0,27) e <i>Toyota Corolla</i> (0,21). O maior resíduo studentizado é 2,61 (<i>Toyota Corolla</i>). O teste de Shapiro-Wilk nos resíduos dá \( p=0{,}034 \) (leve afastamento da normalidade) e o teste de variância não constante (estilo Breusch-Pagan, \( n R^2 \) dos resíduos² sobre os ajustados) dá \( \chi^2_1=0{,}60 \), \( p=0{,}44 \): sem evidência de heterocedasticidade. Antes de remover qualquer carro, convém checar se o dado está correto e refazer o modelo sem ele para ver se a conclusão muda.</p></div>

<h4>Agora em R</h4>
<pre class="r">m &lt;- lm(mpg ~ wt + hp, data = mtcars)
par(mfrow = c(2, 2)); plot(m)                # os 4 gráficos-padrão de diagnóstico
par(mfrow = c(1, 1))

h &lt;- hatvalues(m); cd &lt;- cooks.distance(m); rs &lt;- rstudent(m)
round(sort(h, decreasing = TRUE)[1:3], 3)    # maiores alavancagens
2 * 3 / 32                                    # limite 2(r+1)/n
round(sort(cd, decreasing = TRUE)[1:3], 3)   # maiores distâncias de Cook
4 / 32                                        # limite 4/n
round(rs[order(-abs(rs))][1:3], 2)           # maiores resíduos studentizados

# normalidade dos resíduos
shapiro.test(resid(m))

# variância constante: n * R2 da regressão de e^2 sobre os valores ajustados ~ qui-quadrado(1)
bp &lt;- lm(resid(m)^2 ~ fitted(m))
est &lt;- 32 * summary(bp)$r.squared
c(est = est, p = pchisq(est, 1, lower.tail = FALSE))</pre>
<p>Observe: os carros apontados nas três listas são os mesmos do texto, e todos são carros "diferentes" (muito potentes ou pesados). O teste de variância dá \( p \) = 0,44.</p>

<div class="quiz" data-correta="3">
  <p>Um gráfico de resíduos contra valores ajustados mostra uma forma de "U". O que isso sugere?</p>
  <ol><li>Variância não constante</li><li>Erros não normais</li><li>A relação não é linear: falta um termo (por exemplo, quadrático) ou uma transformação</li></ol>
  <div class="explica">O "U" indica que o modelo erra de forma sistemática (resíduos positivos nas pontas, negativos no meio). A média de \( Y \) não é uma função linear dos preditores como especificado.</div>
</div>

<div class="sintese"><ul>
<li>Cheque resíduos × ajustados (linearidade, variância), QQ (normalidade) e ordem (independência).</li>
<li>Alavancagem \( h_{jj}>2(r+1)/n \) e Cook \( D_j>4/n \) apontam observações influentes.</li>
<li>Investigue antes de remover: confira o dado e veja se a conclusão muda sem ele.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-12',
      titulo: 'Multicolinearidade',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>O volume do motor (<code>disp</code>), a potência, o peso e o número de cilindros crescem juntos nos carros. Se todos entram no modelo, o R pode dizer que o conjunto prevê muito bem o consumo e, ao mesmo tempo, que <i>nenhum</i> deles tem coeficiente significativo. Como isso é possível?</p>

<div class="ideia"><p><b>Ideia central:</b> quando preditores são fortemente correlacionados entre si, o modelo não consegue separar a contribuição de cada um. As previsões continuam boas, mas os <b>coeficientes ficam instáveis</b>, com erros-padrão inflados.</p></div>

<p>Geometricamente, os preditores formam uma nuvem alongada ao longo de uma diagonal. Há muitas combinações de coeficientes que ajustam igualmente bem ao longo dessa diagonal. Mexa na correlação:</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.9}'></div>

<h3>Como medir</h3>
<ul>
<li><b>Fator de inflação da variância (VIF):</b> para o preditor \( j \), \( \text{VIF}_j=\dfrac{1}{1-R_j^2} \), em que \( R_j^2 \) é o \( R^2 \) da regressão de \( z_j \) sobre os <i>outros</i> preditores. Vem de \( \operatorname{Var}(\hat\beta_j)=\dfrac{\sigma^2}{(1-R_j^2)\,S_{jj}} \): o erro-padrão cresce por \( \sqrt{\text{VIF}} \). Regras práticas: VIF acima de 4 a 5 pede atenção; acima de 10, problema sério. (Tolerância = 1/VIF.)</li>
<li><b>Índice de condição:</b> \( \sqrt{\lambda_{\max}/\lambda_k} \), com \( \lambda_k \) os autovalores da matriz de correlação dos preditores. Valores acima de 30 indicam colinearidade forte.</li>
</ul>

<h3>O que fazer</h3>
<ul>
<li>Retirar ou combinar preditores redundantes (média, índice, componente principal).</li>
<li>Centrar variáveis se houver termos de ordem superior (\( z \) e \( z^2 \)).</li>
<li>Coletar dados que variem os preditores de forma independente (se há controle experimental).</li>
<li>Regressão regularizada (ridge, lasso) quando o objetivo é prever.</li>
</ul>
<p>Note que colinearidade <b>não viola</b> as premissas do modelo (a estimação continua não viesada); ela só torna a estimativa imprecisa. Quando a colinearidade é <i>perfeita</i> (\( z_3=z_1+z_2 \)), \( \mathbf{Z}^{\prime}\mathbf{Z} \) não é invertível e o modelo não é identificável.</p>

<div class="exemplo"><h4>Exemplo: quatro preditores do motor</h4>
<p><code>mpg ~ disp + hp + wt + cyl</code>: VIF = 10,4 (disp), 3,4 (hp), 4,9 (wt), 6,7 (cyl). O \( R^2 \) de <code>disp</code> sobre os outros três é 0,904, daí \( 1/(1-0{,}904)=10{,}4 \). Os valores \( p \) dos coeficientes: disp 0,33; hp 0,10; wt 0,001; cyl 0,059. O erro-padrão do peso é 1,02 aqui, contra 0,63 no modelo só com peso e potência: o peso "perdeu precisão" por dividir informação com <code>disp</code> e <code>cyl</code>. Os autovalores da correlação são 3,43; 0,36; 0,14; 0,07, com índices de condição de até 7,2 (abaixo de 30).</p></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="car">library(car)
m4 &lt;- lm(mpg ~ disp + hp + wt + cyl, data = mtcars)
round(vif(m4), 2)                                          # VIF de cada preditor

# VIF "na mão" para disp: regredir disp nos outros preditores
r2_disp &lt;- summary(lm(disp ~ hp + wt + cyl, data = mtcars))$r.squared
c(R2 = r2_disp, VIF = 1 / (1 - r2_disp))

# correlações entre preditores e índice de condição
X &lt;- mtcars[, c("disp", "hp", "wt", "cyl")]
round(cor(X), 2)
ev &lt;- eigen(cor(X))$values
round(ev, 3)
round(sqrt(ev[1] / ev), 2)

# efeito sobre os erros-padrão: com e sem os preditores redundantes
round(summary(m4)$coef[, 2], 3)
round(summary(lm(mpg ~ wt + hp, data = mtcars))$coef[, 2], 3)</pre>
<p>Observe: disp tem o maior VIF (10,4) e correlação de 0,9 com <code>cyl</code> e 0,89 com <code>wt</code>. O EP de <code>wt</code> cai de 1,015 para 0,633 quando <code>disp</code> e <code>cyl</code> saem do modelo.</p>

<div class="quiz" data-correta="2">
  <p>Um preditor tem \( R_j^2=0{,}96 \) na regressão sobre os outros preditores. Qual é o VIF e o que ele diz?</p>
  <ol><li>VIF = 0,04: o preditor é pouco redundante</li><li>VIF = 25: o erro-padrão do coeficiente é 5 vezes maior do que seria com preditores não correlacionados</li><li>VIF = 0,96: o coeficiente é não significativo</li></ol>
  <div class="explica">\( \text{VIF}=1/(1-0{,}96)=25 \), e o erro-padrão é inflado por \( \sqrt{25}=5 \).</div>
</div>

<div class="sintese"><ul>
<li>Preditores correlacionados tornam os coeficientes instáveis (EP inflado); as previsões podem continuar boas.</li>
<li>\( \text{VIF}_j=1/(1-R_j^2) \); EP cresce por \( \sqrt{\text{VIF}} \); índice de condição acima de 30 é alerta.</li>
<li>Soluções: tirar ou combinar variáveis, centrar, regularizar; colinearidade não viola as premissas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-13',
      titulo: 'Seleção de modelos e viés de especificação',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Você tem 20 variáveis candidatas a preditoras. Colocar todas? Escolher as "melhores" automaticamente? A resposta depende do que você quer fazer com o modelo.</p>

<div class="ideia"><p><b>Ideia central:</b> modelo <b>preditivo</b> e modelo <b>explicativo</b> pedem estratégias diferentes. Para prever, seleciona-se o modelo que melhor generaliza. Para explicar o efeito de uma variável, incluem-se as variáveis que a teoria exige, <i>sem seleção automática</i>, porque omitir uma variável relevante enviesa os coeficientes.</p></div>

<h3>Seleção para predição: critérios</h3>
<p>\( R^2 \) sempre sobe ao acrescentar preditores, então não serve para escolher. Critérios que penalizam a complexidade (menores são melhores, exceto o \( R^2 \) ajustado):</p>
<table>
<tr><th>Critério</th><th>Ideia</th></tr>
<tr><td>\( R^2 \) ajustado</td><td>\( R^2 \) descontado pelos graus de liberdade; maior é melhor</td></tr>
<tr><td>AIC</td><td>\( n\ln(\text{SQE}/n)+2k \) (\( k \) = número de parâmetros); equilibra ajuste e complexidade, favorece previsão</td></tr>
<tr><td>BIC</td><td>\( n\ln(\text{SQE}/n)+k\ln n \); penaliza mais (prefere modelos menores)</td></tr>
<tr><td>\( C_p \) de Mallows</td><td>\( \text{SQE}_k/s^2_{\text{completo}}-n+2k \); bom modelo tem \( C_p\approx k \)</td></tr>
</table>
<p>Métodos: <b>todos os subconjuntos</b> (viável com poucos candidatos), ou passo a passo (<i>stepwise</i>: forward, backward). O passo a passo é guloso e pode parar em um modelo que não é o melhor. Seus valores \( p \) e intervalos <b>não são válidos</b> depois da seleção (o modelo foi escolhido olhando os dados). A melhor defesa é a <b>validação cruzada</b> ou uma amostra de teste separada.</p>

<h3>Viés por modelo mal especificado</h3>
<p>Suponha que o verdadeiro processo é \( Y=\beta_0+\beta_1z_1+\beta_2z_2+\varepsilon \), mas ajustamos só \( Y\sim z_1 \) (omitindo \( z_2 \)). Se \( z_1 \) e \( z_2 \) são correlacionados, \( z_1 \) "empresta" o efeito de \( z_2 \). Com regressão de \( z_2 \) sobre \( z_1 \) de inclinação \( \delta \):</p>
<div class="formula">\[ E(\hat\beta_1^{\text{omitido}})=\beta_1+\beta_2\,\delta \]</div>
<p>O viés é zero se \( \beta_2=0 \) (a variável omitida é irrelevante) ou \( \delta=0 \) (não correlacionada com \( z_1 \)). Em experimentos aleatorizados, \( \delta\approx0 \) por construção; em estudos observacionais, não.</p>

<figure class="diagrama">
<svg viewBox="0 0 360 130" width="360" role="img" aria-label="z1 e z2 correlacionados, ambos afetando Y">
  <g style="fill:none;stroke:currentColor;stroke-width:1.5"><ellipse cx="50" cy="35" rx="30" ry="18"/><ellipse cx="50" cy="100" rx="30" ry="18"/><ellipse cx="300" cy="68" rx="30" ry="18"/></g>
  <g style="fill:currentColor;font-size:13px"><text x="42" y="40">z₁</text><text x="42" y="105">z₂</text><text x="294" y="73">Y</text><text x="95" y="72">δ (correlação)</text><text x="160" y="40">β₁</text><text x="160" y="104">β₂</text></g>
  <g style="stroke:currentColor;stroke-width:1.8"><line x1="80" y1="40" x2="270" y2="62"/><line x1="80" y1="95" x2="270" y2="76"/><line x1="50" y1="55" x2="50" y2="82" style="stroke-dasharray:4 3"/></g>
</svg>
<figcaption>Se z₂ é omitida, parte de β₂ é atribuída a z₁ pela via da correlação δ.</figcaption>
</figure>

<div class="exemplo"><h4>Exemplo: todos os subconjuntos em mtcars</h4>
<p>Cinco candidatos (<code>wt, hp, qsec, drat, disp</code>) dão 31 modelos. O melhor pelo BIC é <code>wt + hp</code> (BIC 162,5; AIC 156,7; \( R^2 \) ajustado 0,815); os melhores pelo AIC empatam de forma prática (<code>wt+qsec</code>, <code>wt+qsec+drat</code>…, todos perto de 156,7). O <code>step</code> (backward) escolhe <code>wt + qsec + drat</code>: outro modelo, igualmente bom. Quando vários modelos empatam, escolher entre eles com base nos dados é arriscado; a teoria deve decidir.</p>
<p>Simulação do viés: \( z_1 \) e \( z_2 \) com correlação 0,61, \( \beta_1=\beta_2=1 \). Modelo completo: \( \hat\beta_1=0{,}98 \). Omitindo \( z_2 \): \( \hat\beta_1=1{,}58\approx1+1\cdot0{,}6 \).</p></div>

<h4>Agora em R</h4>
<pre class="r"># todos os subconjuntos de 5 preditores, comparados por BIC
vars &lt;- c("wt", "hp", "qsec", "drat", "disp")
res &lt;- NULL
for (k in 1:length(vars)) for (cmb in combn(vars, k, simplify = FALSE)) {
  f &lt;- lm(reformulate(cmb, "mpg"), data = mtcars)
  res &lt;- rbind(res, data.frame(modelo = paste(cmb, collapse = "+"), k = k,
                               R2aj = summary(f)$adj.r.squared, AIC = AIC(f), BIC = BIC(f)))
}
res &lt;- res[order(res$BIC), ]
head(res, 5)

# o passo a passo (backward, por AIC) a partir do modelo completo
full &lt;- lm(mpg ~ wt + hp + qsec + drat + disp, data = mtcars)
formula(step(full, trace = 0))

# viés de omissão de variável: simulação
set.seed(3); n &lt;- 5000
z1 &lt;- rnorm(n); z2 &lt;- 0.6 * z1 + 0.8 * rnorm(n)     # z1 e z2 correlacionadas
y &lt;- 1 + 1 * z1 + 1 * z2 + rnorm(n)                  # os dois importam, beta = 1
round(c(completo = coef(lm(y ~ z1 + z2))[2], omitido = coef(lm(y ~ z1))[2]), 3)
round(cor(z1, z2), 3)</pre>
<p>Observe: a primeira linha da tabela é <code>wt+hp</code> pelo BIC. O <code>step</code> devolve <code>mpg ~ wt + qsec + drat</code>. Na simulação, o coeficiente de \( z_1 \) é 0,98 com \( z_2 \) no modelo e 1,58 sem ele.</p>

<div class="quiz" data-correta="1">
  <p>Você quer estimar o efeito de um tratamento ajustando por idade, sexo e renda (modelo explicativo). Qual é a estratégia adequada?</p>
  <ol><li>Incluir idade, sexo e renda por razões teóricas, sem seleção automática de variáveis</li><li>Rodar stepwise e manter só as variáveis significativas</li><li>Usar o modelo com maior \( R^2 \), mesmo com dezenas de variáveis</li></ol>
  <div class="explica">Em modelos explicativos, as variáveis de controle vêm da teoria. A seleção automática descarta confundidores com base em \( p \) e invalida os testes e os intervalos; o \( R^2 \) maior só reflete mais parâmetros.</div>
</div>

<div class="sintese"><ul>
<li>Predição: compare modelos por AIC/BIC/\( C_p \)/validação cruzada; stepwise é guloso e seus \( p \) não valem.</li>
<li>Explicação: inclua os controles teóricos; omitir variável relevante correlacionada gera viés \( \beta_2\delta \).</li>
<li>Modelos empatados: decida pela teoria, não pelo acaso dos dados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-14',
      titulo: 'Regressão multivariada: várias respostas ao mesmo tempo',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Até aqui havia uma resposta \( Y \). Mas e se medirmos duas respostas nos mesmos carros, o consumo (<code>mpg</code>) e o tempo para percorrer 1/4 de milha (<code>qsec</code>), e quisermos ver como peso e potência afetam as duas? Podemos rodar duas regressões separadas. Isso perde o que há de comum entre as duas respostas.</p>

<div class="ideia"><p><b>Ideia central:</b> o modelo de <b>regressão linear multivariada</b> ajusta \( m \) respostas com os mesmos preditores, \( \mathbf{Y}=\mathbf{Z}\mathbf{B}+\mathbf{E} \). Os coeficientes são os mesmos de \( m \) regressões separadas, mas os <b>erros são correlacionados entre as respostas</b> (matriz \( \boldsymbol{\Sigma} \)) e isso permite testes conjuntos.</p></div>

<h3>O modelo</h3>
<div class="formula">\[ \underset{n\times m}{\mathbf{Y}}=\underset{n\times(r+1)}{\mathbf{Z}}\ \underset{(r+1)\times m}{\mathbf{B}}+\underset{n\times m}{\mathbf{E}},\qquad \text{cada linha de }\mathbf{E}\sim N_m(\mathbf{0},\boldsymbol{\Sigma})\ \text{(independentes entre unidades)} \]</div>
<p>(O \( m \) aqui é o \( p \) do capítulo 8: o número de respostas.) A coluna \( i \) de \( \mathbf{B} \) contém os coeficientes da resposta \( i \). Em cada unidade, as \( m \) respostas têm covariância \( \boldsymbol{\Sigma} \) entre si; unidades diferentes são independentes. Premissas: as da regressão univariada, aplicadas a cada resposta, mais a <b>normalidade multivariada</b> dos erros (para inferência exata) e \( \boldsymbol{\Sigma} \) igual para todas as unidades.</p>

<h3>Estimação</h3>
<div class="formula">\[ \hat{\mathbf{B}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{Y},\qquad \hat{\mathbf{E}}=\mathbf{Y}-\mathbf{Z}\hat{\mathbf{B}},\qquad \mathbf{S}=\frac{\hat{\mathbf{E}}^{\prime}\hat{\mathbf{E}}}{n-r-1} \]</div>
<p>Cada coluna de \( \hat{\mathbf{B}} \) é exatamente a estimativa de mínimos quadrados da regressão univariada da respectiva resposta. A novidade está em \( \mathbf{S} \): a diagonal traz as variâncias residuais de cada resposta; a <b>parte fora da diagonal</b> traz a covariância entre os erros das respostas. Sob normalidade, \( \hat{\mathbf{B}} \) também é o estimador de máxima verossimilhança.</p>

<figure class="diagrama">
<svg viewBox="0 0 400 170" width="400" role="img" aria-label="Preditores comuns alimentam duas respostas com erros correlacionados">
  <g style="fill:none;stroke:currentColor;stroke-width:1.5"><rect x="10" y="30" width="80" height="34" rx="6"/><rect x="10" y="95" width="80" height="34" rx="6"/><rect x="290" y="30" width="100" height="34" rx="6"/><rect x="290" y="95" width="100" height="34" rx="6"/></g>
  <g style="fill:currentColor;font-size:12px"><text x="30" y="52">peso</text><text x="30" y="117">potência</text><text x="318" y="52">mpg</text><text x="316" y="117">qsec</text><text x="150" y="20">mesmos preditores Z</text><text x="313" y="85" style="fill:var(--c2)">ε₁ ↔ ε₂</text></g>
  <g style="stroke:currentColor"><line x1="90" y1="47" x2="290" y2="47"/><line x1="90" y1="47" x2="290" y2="112"/><line x1="90" y1="112" x2="290" y2="47"/><line x1="90" y1="112" x2="290" y2="112"/></g>
  <line x1="340" y1="67" x2="340" y2="93" style="stroke:var(--c2);stroke-width:2.5;stroke-dasharray:4 3"/>
</svg>
<figcaption>Cada preditor afeta cada resposta (os coeficientes em B). Os erros das duas respostas, no mesmo carro, são correlacionados (tracejado).</figcaption>
</figure>

<div class="exemplo"><h4>Exemplo: mpg e qsec contra peso e potência</h4>
<table>
<tr><th></th><th>mpg</th><th>qsec</th></tr>
<tr><td>Intercepto</td><td>37,227</td><td>18,826</td></tr>
<tr><td>peso</td><td>−3,878</td><td>0,942</td></tr>
<tr><td>potência (hp)</td><td>−0,0318</td><td>−0,0273</td></tr>
<tr><td>\( R^2 \)</td><td>0,827</td><td>0,652</td></tr>
</table>
<p>Carros mais pesados rendem menos e levam mais tempo no 1/4 de milha (a potência fixa); mais potência reduz ambos. A matriz de covariância residual é \( \mathbf{S}=\begin{pmatrix}6{,}73&0{,}61\\0{,}61&1{,}19\end{pmatrix} \), correlação residual 0,22: mesmo depois de descontar peso e potência, carros com "mais mpg do que o esperado" tendem a ter também mais qsec do que o esperado.</p></div>

<h4>Agora em R</h4>
<pre class="r"># duas respostas num só lm, com cbind()
fit &lt;- lm(cbind(mpg, qsec) ~ wt + hp, data = mtcars)
round(coef(fit), 4)                              # uma coluna por resposta

# as mesmas colunas, em regressões separadas
round(coef(lm(mpg ~ wt + hp, data = mtcars)), 4)
round(coef(lm(qsec ~ wt + hp, data = mtcars)), 4)

# estimativa matricial: B = (Z'Z)^-1 Z'Y
Z &lt;- model.matrix(fit); Y &lt;- as.matrix(mtcars[, c("mpg", "qsec")])
round(solve(crossprod(Z)) %*% crossprod(Z, Y), 4)

# covariância e correlação residuais entre as respostas
E &lt;- residuals(fit)
S &lt;- crossprod(E) / df.residual(fit)
round(S, 4)
round(cov2cor(S), 3)</pre>
<p>Observe: os coeficientes de <code>lm(cbind(...))</code>, das regressões separadas e da fórmula matricial são idênticos. A matriz \( \mathbf{S} \) tem 6,73 e 1,19 na diagonal e 0,61 fora dela (correlação 0,22).</p>

<div class="quiz" data-correta="2">
  <p>Qual a relação entre os coeficientes de <code>lm(cbind(y1, y2) ~ x)</code> e os de <code>lm(y1 ~ x)</code> e <code>lm(y2 ~ x)</code>?</p>
  <ol><li>São diferentes, pois o modelo conjunto usa a correlação entre \( y_1 \) e \( y_2 \) para estimar</li><li>São idênticos; a diferença está nos testes conjuntos e na covariância dos erros</li><li>Só coincidem se \( y_1 \) e \( y_2 \) forem independentes</li></ol>
  <div class="explica">Com os mesmos preditores nas duas equações, os mínimos quadrados coluna a coluna dão os mesmos coeficientes, qualquer que seja a correlação dos erros. A correlação entra nos testes multivariados e nas regiões de confiança.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{Y}=\mathbf{Z}\mathbf{B}+\mathbf{E} \); linhas de \( \mathbf{E} \) independentes, \( N_m(\mathbf{0},\boldsymbol{\Sigma}) \).</li>
<li>\( \hat{\mathbf{B}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{Y} \): equivale a \( m \) regressões separadas; \( \mathbf{S}=\hat{\mathbf{E}}^{\prime}\hat{\mathbf{E}}/(n-r-1) \).</li>
<li>No R: <code>lm(cbind(y1, y2) ~ preditores)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-15',
      titulo: 'Testes multivariados e a regressão como MANOVA',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>O peso afeta o <i>conjunto</i> (mpg, qsec)? Cada coeficiente tem dois testes t (um por resposta), mas queremos uma única resposta, com um único nível de significância: "o peso importa para alguma das respostas?".</p>

<div class="ideia"><p><b>Ideia central:</b> o teste de um preditor (ou de um bloco de preditores) é uma comparação entre o modelo completo e o reduzido, como na seção 9-6, mas com <b>matrizes</b> de somas de quadrados no lugar de números. Reaparecem as estatísticas de Wilks, Pillai, Hotelling-Lawley e Roy do capítulo 8.</p></div>

<h3>A hipótese e as estatísticas</h3>
<p>Divida os preditores em dois blocos: os \( q \) primeiros (mantidos) e os \( r-q \) últimos (em teste). \( H_0 \): todas as linhas de \( \mathbf{B} \) correspondentes ao segundo bloco são zero, isto é, o bloco não afeta <i>nenhuma</i> das respostas. Sejam \( \mathbf{E} \) a matriz de somas de quadrados e produtos cruzados residual do modelo completo e \( \mathbf{H}=\mathbf{E}_{\text{red}}-\mathbf{E} \) o aumento do erro ao retirar o bloco. Então:</p>
<div class="formula">\[ \Lambda=\frac{|\mathbf{E}|}{|\mathbf{E}+\mathbf{H}|}=\frac{|\hat{\boldsymbol{\Sigma}}|}{|\hat{\boldsymbol{\Sigma}}_{\text{red}}|},\qquad -\Big[n-r-1-\tfrac12(m-r+q+1)\Big]\ln\Lambda\ \approx\ \chi^2_{m(r-q)} \]</div>
<p>(\( \hat{\boldsymbol{\Sigma}} \) é o estimador de máxima verossimilhança, \( \mathbf{E}/n \).) É exatamente a mesma estrutura \( |\mathbf{W}|/|\mathbf{B}+\mathbf{W}| \) da MANOVA: o "erro" é \( \mathbf{E} \) e o "efeito" é \( \mathbf{H} \). As quatro estatísticas são funções dos autovalores de \( \mathbf{E}^{-1}\mathbf{H} \), e valem as mesmas regras de escolha (Pillai é a mais robusta). Para um único preditor testado, só há um autovalor e as quatro dão o mesmo \( F \).</p>

<h3>MANOVA é regressão multivariada com indicadoras</h3>
<p>Se os preditores são indicadoras de um fator, \( \mathbf{Z} \) é a matriz de delineamento da ANOVA (seção 9-7) e o teste do fator <b>é</b> a MANOVA de um fator. O capítulo 8 inteiro cabe aqui: <code>manova(Y ~ grupo)</code> e <code>lm(Y ~ grupo)</code> ajustam o mesmo modelo, e a mesma tabela de testes sai de <code>anova(lm(...))</code>. Do mesmo jeito, preditores intervalares com fatores formam a "MANCOVA".</p>

<div class="exemplo"><h4>Exemplo: peso e potência para (mpg, qsec)</h4>
<p>Para testar a potência dado o peso (um só preditor em teste): \( \Lambda=0{,}342 \); qui-quadrado de Bartlett \( =30{,}07 \) com 2 g.l., \( p=2{,}95\times10^{-7} \). A conversão exata em \( F \) (26,98 com 2 e 28 g.l.) dá o mesmo \( p \). Para o peso (dada a potência): Pillai \( =0{,}682 \), \( F=30{,}1 \) (2 e 28 g.l.), \( p=1{,}1\times10^{-7} \). Os dois preditores afetam o par (mpg, qsec).</p>
<p>Testes separados: para <code>mpg</code>, peso (\( p=10^{-6} \)) e potência (\( p=0{,}0015 \)); para <code>qsec</code>, peso (\( p=0{,}0014 \)) e potência (\( p=6\times10^{-8} \)). O teste conjunto resume o efeito de cada preditor com um só \( p \), sem inflar o erro tipo I.</p></div>

<h4>Agora em R</h4>
<pre class="r" data-pacotes="car">library(car)
fit &lt;- lm(cbind(mpg, qsec) ~ wt + hp, data = mtcars)

# teste de cada preditor sobre o par de respostas (Pillai por padrão)
Anova(fit, type = "II")

# razão de verossimilhanças "na mão" para retirar hp (modelo reduzido: só wt)
fit1 &lt;- lm(cbind(mpg, qsec) ~ wt, data = mtcars)
n &lt;- 32; r &lt;- 2; q &lt;- 1; m &lt;- 2
Lam &lt;- det(crossprod(residuals(fit))) / det(crossprod(residuals(fit1)))
est &lt;- -(n - r - 1 - 0.5 * (m - r + q + 1)) * log(Lam)
c(Lambda = Lam, qui2 = est, gl = m * (r - q), p = pchisq(est, m * (r - q), lower.tail = FALSE))

# o mesmo teste, comparando os dois modelos com anova() (Wilks)
anova(fit, fit1, test = "Wilks")

# MANOVA é o caso particular com indicadoras: lm(cbind) e manova coincidem
fm &lt;- lm(cbind(Sepal.Length, Sepal.Width) ~ Species, data = iris)
anova(fm)
summary(manova(cbind(Sepal.Length, Sepal.Width) ~ Species, data = iris))</pre>
<p>Observe: \( \Lambda \) = 0,342 e \( \chi^2 \) = 30,07 (\( p \) = 2,95e-07) na conta manual; o <code>anova</code> com Wilks dá \( F \) = 26,98 e o mesmo \( p \). Nas duas últimas saídas, a linha <code>Species</code> tem Pillai = 0,945, \( F \) = 65,9: idêntica.</p>

<div class="quiz" data-correta="3">
  <p>Por que preferir o teste multivariado de um preditor a dois testes t (um por resposta)?</p>
  <ol><li>Porque os coeficientes estimados mudam no modelo multivariado</li><li>Porque o teste multivariado dispensa a normalidade</li><li>Porque responde "o preditor afeta alguma resposta?" com um único \( p \), considerando a correlação entre as respostas</li></ol>
  <div class="explica">Os coeficientes são os mesmos. O teste conjunto controla o erro tipo I global e usa a matriz de covariância dos erros; dois testes t ignoram a correlação entre as respostas.</div>
</div>

<div class="sintese"><ul>
<li>Testar um bloco de preditores: \( \Lambda=|\mathbf{E}|/|\mathbf{E}+\mathbf{H}| \) e as quatro estatísticas do capítulo 8; Bartlett: \( \chi^2_{m(r-q)} \).</li>
<li>MANOVA = regressão multivariada com preditores indicadores: <code>lm(cbind(...) ~ fator)</code> e <code>manova</code> coincidem.</li>
<li>No R: <code>car::Anova(fit)</code> (por preditor) e <code>anova(fit, fit1, test = "Wilks")</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-16',
      titulo: 'Predição de um vetor de respostas: elipses de confiança e de predição',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Na regressão simples, a banda de predição era um intervalo. Com duas respostas ao mesmo tempo, qual é a região plausível para o par (mpg, qsec) de um carro com peso 3 (3000 libras) e 150 cv? Um retângulo de dois intervalos separados ignora a correlação entre as respostas. A região correta é uma <b>elipse</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> para um vetor de respostas, as regiões de confiança e de predição são elipses cujos eixos seguem a correlação dos erros. Como no caso univariado, a de predição é maior que a de confiança porque inclui o ruído individual.</p></div>

<h3>As duas elipses</h3>
<p>Para \( \mathbf{z}_0 \) dado, \( \hat{\mathbf{y}}_0=\hat{\mathbf{B}}^{\prime}\mathbf{z}_0 \), \( h_0=\mathbf{z}_0^{\prime}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{z}_0 \) e \( c^2=\dfrac{m(n-r-1)}{n-r-m}F_{m,\,n-r-m}(\alpha) \):</p>
<ul>
<li><b>Elipse de confiança</b> para a <i>média</i> \( \mathbf{B}^{\prime}\mathbf{z}_0 \): \( (\mathbf{y}-\hat{\mathbf{y}}_0)^{\prime}\mathbf{S}^{-1}(\mathbf{y}-\hat{\mathbf{y}}_0)\le h_0\,c^2 \).</li>
<li><b>Elipse de predição</b> para uma <i>nova observação</i> \( \mathbf{Y}_0 \): \( (\mathbf{y}-\hat{\mathbf{y}}_0)^{\prime}\mathbf{S}^{-1}(\mathbf{y}-\hat{\mathbf{y}}_0)\le(1+h_0)\,c^2 \).</li>
</ul>
<p>É a versão multivariada dos fatores \( \sqrt{h_0} \) e \( \sqrt{1+h_0} \) da seção 9-10. A orientação das elipses vem de \( \mathbf{S} \): correlação positiva entre os erros inclina a elipse para cima.</p>

<div class="exemplo"><h4>Exemplo: carro de 3000 libras e 150 cv</h4>
<p>A previsão é \( \hat{\mathbf{y}}_0=(20{,}83;\ 17{,}55) \) (mpg, qsec). Com \( n=32 \), \( r=2 \), \( m=2 \): \( h_0=0{,}035 \) e \( c^2=6{,}92 \). A elipse de confiança tem "raio" \( h_0c^2=0{,}24 \) (em unidades de \( \mathbf{S} \)); a de predição, \( (1+h_0)c^2=7{,}16 \): cerca de 30 vezes maior em área relativa, pois o termo "1" domina quando \( n \) é razoavelmente grande.</p></div>

<h4>Agora em R</h4>
<pre class="r">fit &lt;- lm(cbind(mpg, qsec) ~ wt + hp, data = mtcars)
Z &lt;- model.matrix(fit)
n &lt;- nrow(Z); r &lt;- 2; m &lt;- 2
S &lt;- crossprod(residuals(fit)) / (n - r - 1)

# ponto de predição: peso 3 (1000 lb), potência 150
z0 &lt;- c(1, 3, 150)
yh &lt;- drop(t(coef(fit)) %*% z0)
h0 &lt;- drop(t(z0) %*% solve(crossprod(Z)) %*% z0)
c2 &lt;- m * (n - r - 1) / (n - r - m) * qf(.95, m, n - r - m)
round(c(yh, h0 = h0, c2 = c2), 3)

# pontos da elipse com centro yh e "raio" K
elipse &lt;- function(centro, S, K) {
  th &lt;- seq(0, 2 * pi, length.out = 200); e &lt;- eigen(S)
  t(centro + sqrt(K) * (e$vectors %*% diag(sqrt(e$values)) %*% rbind(cos(th), sin(th))))
}
ec &lt;- elipse(yh, S, h0 * c2)               # confiança (média)
ep &lt;- elipse(yh, S, (1 + h0) * c2)         # predição (nova observação)
plot(mtcars$mpg, mtcars$qsec, pch = 19, col = "grey60", xlab = "mpg", ylab = "qsec",
     xlim = range(ep[, 1]), ylim = range(ep[, 2]))
lines(ep, col = "tomato", lwd = 2); lines(ec, col = "steelblue", lwd = 2)
points(yh[1], yh[2], pch = 3, cex = 2)</pre>
<p>Observe: a elipse azul (média esperada) é minúscula, quase um ponto; a vermelha (um novo carro) é grande e inclinada, já que a correlação residual entre as respostas é positiva. Os \( h_0 \) e \( c^2 \) impressos são 0,035 e 6,919.</p>

<div class="quiz" data-correta="1">
  <p>Por que usar uma elipse de predição em vez de dois intervalos de predição separados (um por resposta)?</p>
  <ol><li>Porque a elipse respeita a correlação entre as respostas e dá o nível de confiança conjunto desejado</li><li>Porque a elipse é sempre menor</li><li>Porque o retângulo só vale para \( m=1 \)</li></ol>
  <div class="explica">Dois intervalos de 95% formam um retângulo com cobertura conjunta menor que 95% e ignoram a inclinação da nuvem. A elipse tem a cobertura conjunta correta e segue a correlação.</div>
</div>

<div class="sintese"><ul>
<li>Média esperada: elipse com raio \( h_0c^2 \); nova observação: \( (1+h_0)c^2 \), com \( c^2=\frac{m(n-r-1)}{n-r-m}F_{m,n-r-m}(\alpha) \).</li>
<li>Os eixos seguem a correlação dos erros (\( \mathbf{S} \)).</li>
<li>É a versão multivariada dos intervalos de confiança e de predição.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-17',
      titulo: 'Erros dependentes no tempo e regressão duplamente multivariada',
      fonte: 'https://rpubs.com/josiqueira/1206861',
      html: String.raw`
<p>Você mede a temperatura de uma cidade todo dia e ajusta uma tendência linear. Os resíduos de hoje se parecem com os de ontem: um dia quente tende a ser seguido de outro. A premissa de erros <b>independentes</b> falha. O que acontece?</p>

<div class="ideia"><p><b>Ideia central:</b> com erros correlacionados no tempo, os coeficientes de mínimos quadrados continuam sem viés, mas os <b>erros-padrão ficam errados</b> (em geral pequenos demais), e os testes rejeitam além do nível nominal. Corrige-se modelando a dependência e "branqueando" os dados (mínimos quadrados generalizados, GLS).</p></div>

<h3>Erros AR(1)</h3>
<p>No modelo autorregressivo de ordem 1, \( \varepsilon_t=\rho\,\varepsilon_{t-1}+u_t \), com \( u_t \) ruído independente e \( |\rho|<1 \). A correlação entre erros a \( k \) instantes de distância é \( \rho^k \). Como detectar:</p>
<ul>
<li>a <b>função de autocorrelação</b> dos resíduos (<code>acf</code>): valores significativos nos primeiros lags;</li>
<li>a estatística de <b>Durbin-Watson</b> \( d=\sum(e_t-e_{t-1})^2/\sum e_t^2\approx2(1-\hat\rho) \): perto de 2 não há autocorrelação; bem abaixo de 2, autocorrelação positiva.</li>
</ul>
<p>A correção de Prais-Winsten e de Cochrane-Orcutt é simples: com \( \hat\rho \) estimado, regride-se \( y_t-\hat\rho\,y_{t-1} \) sobre \( z_t-\hat\rho\,z_{t-1} \) (uma "diferença quase") e os erros transformados ficam, aproximadamente, independentes. É um caso de GLS: se \( \operatorname{Cov}(\boldsymbol{\varepsilon})=\sigma^2\boldsymbol{\Psi} \), multiplicam-se os dois lados do modelo por \( \boldsymbol{\Psi}^{-1/2} \) e aplicam-se mínimos quadrados comuns.</p>

<h3>Regressão duplamente multivariada</h3>
<p>Quando cada unidade tem <b>várias respostas em vários instantes</b> (por exemplo, notas de Anatomia e Fisiologia em quatro semestres), o vetor de erros de uma unidade tem estrutura \( \boldsymbol{\Sigma}\otimes\boldsymbol{\Psi} \): \( \boldsymbol{\Sigma} \) (\( m\times m \)) descreve a correlação <i>entre respostas</i> e \( \boldsymbol{\Psi} \) (\( q\times q \)) a correlação <i>entre instantes</i>. Duas abordagens: (i) tratar as \( mq \) medidas como um vetor de respostas livre, o que é flexível mas gasta muitos parâmetros em \( \boldsymbol{\Sigma} \), ou (ii) impor uma estrutura a \( \boldsymbol{\Psi} \) (simetria composta, AR(1)), mais econômica. Os testes dos efeitos usam o mesmo esquema de matrizes \( \mathbf{E} \) e \( \mathbf{H} \). É o tema da transição para os modelos mistos, fora do escopo deste capítulo.</p>

<div class="exemplo"><h4>Exemplo: tendência com erros AR(1)</h4>
<p>Série de 80 pontos com \( y=2+0{,}05\,t+\varepsilon_t \) e \( \rho=0{,}8 \). Os resíduos de mínimos quadrados têm autocorrelação 0,475 no lag 1 e \( d=1{,}04 \). Os mínimos quadrados dão \( \hat\beta_1=0{,}0197 \), \( \operatorname{EP}=0{,}0056 \), \( t=3{,}50 \) (\( p=0{,}0008 \)). Depois da correção (\( \hat\rho=0{,}475 \)), o erro-padrão sobe para 0,0096 e \( t=2{,}29 \) (\( p=0{,}025 \)): menos evidência. Em 1000 séries com <b>tendência verdadeira zero</b> e \( \rho=0{,}8 \), o teste t "ingênuo" a 5% rejeita 53% das vezes.</p></div>

<h4>Agora em R</h4>
<pre class="r"># série com tendência e erros AR(1)
set.seed(8); n &lt;- 80; t &lt;- 1:n
e &lt;- as.numeric(arima.sim(list(ar = .8), n, sd = 1))
y &lt;- 2 + 0.05 * t + e

# mínimos quadrados ingênuos e diagnóstico dos resíduos
m &lt;- lm(y ~ t); r &lt;- resid(m)
round(acf(r, plot = FALSE)$acf[2:4], 3)       # autocorrelações nos lags 1 a 3
sum(diff(r)^2) / sum(r^2)                      # Durbin-Watson
round(summary(m)$coef, 4)

# correção por diferença quase: usa rho estimado
rho &lt;- sum(r[-1] * r[-n]) / sum(r^2)
ys &lt;- y[-1] - rho * y[-n]; ts &lt;- t[-1] - rho * t[-n]
round(summary(lm(ys ~ ts))$coef, 4)            # o coeficiente de ts é a inclinação

# erro tipo I do teste t ingênuo quando o verdadeiro efeito é zero
sim &lt;- replicate(1000, {
  e0 &lt;- as.numeric(arima.sim(list(ar = .8), n))
  summary(lm(e0 ~ t))$coef[2, 4] &lt; .05
})
mean(sim)</pre>
<p>Observe: a autocorrelação de lag 1 é 0,475 e o Durbin-Watson é 1,04, longe de 2. O erro-padrão da inclinação sobe de 0,0056 para 0,0096 depois da correção. A última linha, cerca de 0,53, é a proporção de falsos positivos de um teste que deveria errar 5%.</p>

<div class="quiz" data-correta="2">
  <p>Erros AR(1) positivos foram ignorados em uma regressão no tempo. Qual é a consequência mais provável?</p>
  <ol><li>Coeficientes viesados e testes conservadores</li><li>Coeficientes sem viés, mas erros-padrão subestimados e excesso de falsos positivos</li><li>Nenhuma consequência</li></ol>
  <div class="explica">Observações vizinhas carregam informação repetida, então a amostra tem "menos informação independente" do que \( n \) sugere. Os mínimos quadrados continuam sem viés, mas o erro-padrão usual é pequeno demais.</div>
</div>

<div class="sintese"><ul>
<li>Erros dependentes: coeficientes sem viés, erro-padrão errado. Detecte com <code>acf</code> e Durbin-Watson.</li>
<li>Correção: GLS (branqueamento por \( \boldsymbol{\Psi}^{-1/2} \)), por exemplo diferença quase com \( \hat\rho \).</li>
<li>Várias respostas em vários instantes: covariância \( \boldsymbol{\Sigma}\otimes\boldsymbol{\Psi} \) (regressão duplamente multivariada).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-18',
      titulo: 'Exercícios',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo, depois os de R. Tente antes de abrir a solução.</p>

<div class="exercicio" data-nivel="facil">
<p><b>1.</b> Um modelo ajustado para o preço de casas (em milhares de reais) é \( \widehat{\text{preço}}=50+4{,}0\cdot\text{área}-1{,}5\cdot\text{idade} \) (área em m², idade em anos). Qual a previsão para uma casa de 80 m² e 10 anos? Interprete o coeficiente \( -1{,}5 \).</p>
<details><summary>Dica</summary><p>Substitua os valores. Para a interpretação, lembre-se de "mantendo os demais fixos".</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( \hat y=50+4{,}0\cdot80-1{,}5\cdot10=50+320-15=355 \), isto é, R$ 355 mil.</p>
<p>O coeficiente \( -1{,}5 \): para casas com a <b>mesma área</b>, cada ano a mais de idade reduz o preço esperado em R$ 1500.</p>
<p><b>Resposta:</b> R$ 355 mil; −1,5 é o efeito esperado de um ano a mais de idade com a área fixa.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p><b>2.</b> Com os dados \( x=(1,2,3) \) e \( y=(2,4,5) \), calcule \( b_0 \), \( b_1 \), SQT, SQE, SQR e \( R^2 \).</p>
<details><summary>Dica</summary><p>\( \bar x=2 \), \( \bar y=11/3 \). Use \( b_1=S_{xy}/S_{xx} \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( S_{xx}=(-1)^2+0+1^2=2 \). \( S_{xy}=(-1)(2-\tfrac{11}3)+0+(1)(5-\tfrac{11}3)=\tfrac53+\tfrac43=3 \). Então \( b_1=3/2=1{,}5 \) e \( b_0=\tfrac{11}3-1{,}5\cdot2=\tfrac23=0{,}667 \).</p>
<p>Ajustados: \( 2{,}167;\ 3{,}667;\ 5{,}167 \). Resíduos: \( -0{,}167;\ 0{,}333;\ -0{,}167 \). SQE \( =0{,}0278+0{,}1111+0{,}0278=0{,}167 \). SQT \( =(2-\tfrac{11}3)^2+(4-\tfrac{11}3)^2+(5-\tfrac{11}3)^2=2{,}778+0{,}111+1{,}778=4{,}667 \). SQR \( =4{,}667-0{,}167=4{,}5 \) (confira: \( b_1^2S_{xx}=2{,}25\cdot2=4{,}5 \)).</p>
<p><b>Resposta:</b> \( b_0=0{,}667 \), \( b_1=1{,}5 \), SQT = 4,667, SQE = 0,167, SQR = 4,5, \( R^2=0{,}964 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>3.</b> Em uma regressão simples com \( n=42 \), o teste t da inclinação deu \( t=-2{,}5 \). Qual é o \( F \) do teste global equivalente, seus graus de liberdade e o valor \( p \)?</p>
<details><summary>Dica</summary><p>\( F=t^2 \) com \( 1 \) e \( n-2 \) graus de liberdade.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( F=(-2{,}5)^2=6{,}25 \) com 1 e 40 g.l. O valor \( p \) bilateral do teste t é \( 2\cdot P(t_{40}\lt-2{,}5)=0{,}0166 \); é igual a \( P(F_{1,40}\gt6{,}25) \).</p>
<p><b>Resposta:</b> \( F=6{,}25 \) (1 e 40 g.l.), \( p=0{,}0166 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>4.</b> Com \( n=50 \), um modelo completo (4 preditores, 45 g.l. de erro) tem SQE = 420; o reduzido (2 preditores, 47 g.l. de erro) tem SQE = 500. Teste, a 5%, se os 2 preditores extras são úteis (crítico \( F_{2,45;\,0{,}05}\approx3{,}20 \)).</p>
<details><summary>Dica</summary><p>\( F=\frac{(\text{SQE}_{\text{red}}-\text{SQE}_{\text{comp}})/(r-q)}{\text{SQE}_{\text{comp}}/\text{g.l.}_{\text{comp}}} \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( F=\dfrac{(500-420)/2}{420/45}=\dfrac{40}{9{,}333}=4{,}29 \) com 2 e 45 g.l. Como \( 4{,}29>3{,}20 \), rejeitamos \( H_0 \) (\( p=0{,}020 \)).</p>
<p><b>Resposta:</b> \( F=4{,}29 \); o par de preditores extras melhora o modelo.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>5.</b> Na regressão de um preditor \( z_j \) sobre os demais, \( R_j^2=0{,}84 \). Calcule o VIF e diga por quanto o erro-padrão de \( \hat\beta_j \) é multiplicado.</p>
<details><summary>Dica</summary><p>\( \text{VIF}=1/(1-R_j^2) \); o EP cresce por \( \sqrt{\text{VIF}} \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( \text{VIF}=1/0{,}16=6{,}25 \). O erro-padrão é \( \sqrt{6{,}25}=2{,}5 \) vezes maior que seria sem correlação entre os preditores. O VIF passa de 4 a 5, então merece atenção.</p>
<p><b>Resposta:</b> VIF = 6,25; EP × 2,5.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>6.</b> Em uma ANCOVA, a diferença bruta entre dois grupos no pós-teste é 10 pontos. A inclinação do pré sobre o pós é \( \hat\beta_1=0{,}8 \) e o grupo B tem média de pré 10 pontos maior que o A. Qual é a diferença ajustada? Interprete.</p>
<details><summary>Dica</summary><p>A diferença ajustada é a bruta menos a parte atribuível à diferença no pré: \( \hat\beta_1\cdot(\bar x_B-\bar x_A) \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Parte atribuível ao pré: \( 0{,}8\cdot10=8 \) pontos. Diferença ajustada \( =10-8=2 \) pontos.</p>
<p><b>Resposta:</b> 2 pontos. Dos 10 pontos de vantagem do grupo B, 8 vêm de ter começado mais alto; só 2 podem ser atribuídos ao grupo em si (supondo inclinações paralelas e linearidade).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>7.</b> Mostre que a matriz chapéu \( \mathbf{H}=\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime} \) é idempotente e que \( \operatorname{tr}(\mathbf{H})=r+1 \). Por que isso explica os \( n-r-1 \) graus de liberdade do erro?</p>
<details><summary>Dica</summary><p>Use a propriedade cíclica do traço: \( \operatorname{tr}(\mathbf{A}\mathbf{B})=\operatorname{tr}(\mathbf{B}\mathbf{A}) \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Idempotência: \( \mathbf{H}\mathbf{H}=\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}=\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}=\mathbf{H} \), pois o miolo \( \mathbf{Z}^{\prime}\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}=\mathbf{I} \).</p>
<p>Traço: \( \operatorname{tr}(\mathbf{H})=\operatorname{tr}\big(\mathbf{Z}(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\big)=\operatorname{tr}\big((\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{Z}\big)=\operatorname{tr}(\mathbf{I}_{r+1})=r+1 \).</p>
<p>Como \( \mathbf{H} \) projeta num espaço de dimensão \( r+1 \), \( \mathbf{I}-\mathbf{H} \) projeta no complemento ortogonal, de dimensão \( n-r-1 \): os resíduos vivem nesse espaço, que é onde se "mede" o erro. Daí \( s^2=\text{SQE}/(n-r-1) \).</p>
<p><b>Resposta:</b> \( \mathbf{H}^2=\mathbf{H} \), \( \operatorname{tr}\mathbf{H}=r+1 \); os resíduos têm \( n-r-1 \) graus de liberdade.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>8. (R)</b> Em <code>mtcars</code>, ajuste <code>mpg ~ wt + qsec + am</code>. Obtenha os coeficientes, os VIFs, o \( \eta^2 \) parcial de cada termo (tipo II) e as maiores distâncias de Cook. Há multicolinearidade? Algum carro é influente?</p>
<details><summary>Dica</summary><p>Use <code>car::vif</code>, <code>car::Anova(m, type = "II")</code> e <code>cooks.distance</code> (limite \( 4/n \)).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>O modelo dá \( \hat\beta_{\text{wt}}=-3{,}92 \), \( \hat\beta_{\text{qsec}}=1{,}23 \), \( \hat\beta_{\text{am}}=2{,}94 \) (\( p=0{,}047 \)); \( R^2=0{,}85 \). Os VIFs (2,48; 1,36; 2,54) são baixos: sem multicolinearidade preocupante. Os \( \eta^2 \) parciais são 0,520 (peso), 0,392 (qsec) e 0,134 (câmbio). A maior distância de Cook é 0,348 (<i>Chrysler Imperial</i>), acima do limite \( 4/32=0{,}125 \): vale investigar e refazer o ajuste sem ele.</p>
<pre class="r" data-pacotes="car">library(car)
m &lt;- lm(mpg ~ wt + qsec + am, data = mtcars)
summary(m)$coef
round(vif(m), 2)
a &lt;- Anova(m, type = "II")
ss &lt;- a[["Sum Sq"]]
round(ss[1:3] / (ss[1:3] + ss[4]), 3)      # eta2 parcial de wt, qsec, am
round(sort(cooks.distance(m), decreasing = TRUE)[1:2], 3)</pre>
<p><b>Resposta:</b> sem colinearidade relevante; peso é o efeito dominante; um carro (Chrysler Imperial) é influente.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>9. (R)</b> Com <code>iris</code>, ajuste a regressão multivariada <code>cbind(Sepal.Length, Sepal.Width) ~ Petal.Length + Petal.Width</code>. Teste cada preditor sobre o par de respostas e calcule a correlação residual entre as respostas.</p>
<details><summary>Dica</summary><p>Use <code>car::Anova(fit, type = "II")</code>. A correlação residual vem de <code>cor(residuals(fit))</code>.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>O comprimento da pétala afeta o par (Pillai \( =0{,}561 \), \( F=93{,}3 \), 2 e 146 g.l., \( p<10^{-15} \)); a largura da pétala também (Pillai \( =0{,}147 \), \( F=12{,}6 \), \( p=8{,}8\times10^{-6} \)). Os coeficientes: sépala-comprimento sobe 0,542 por cm de comprimento da pétala e cai 0,320 por cm de largura; sépala-largura cai 0,257 e sobe 0,364. A correlação residual entre as duas respostas é 0,63 (alta), o que justifica o teste conjunto.</p>
<pre class="r" data-pacotes="car">library(car)
fit &lt;- lm(cbind(Sepal.Length, Sepal.Width) ~ Petal.Length + Petal.Width, data = iris)
round(coef(fit), 3)
Anova(fit, type = "II")
round(cor(residuals(fit)), 3)</pre>
<p><b>Resposta:</b> os dois preditores afetam o par; correlação residual 0,63.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>10. (R)</b> Com <code>cars</code>, ajuste <code>dist ~ speed</code> e calcule o IC (média) e o IP (nova observação) a 95% para <code>speed = 10</code>. Compare as larguras e comente o limite inferior do IP.</p>
<details><summary>Dica</summary><p>Use <code>predict(m, newdata, interval = "confidence")</code> e <code>interval = "prediction"</code>.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>A previsão é 21,7 pés. IC: (15,5; 28,0), largura 12,6. IP: (−9,8; 53,3), largura 63,1: cerca de 5 vezes maior. O limite inferior do IP é <b>negativo</b>, o que é impossível para uma distância: é sinal de que a normalidade e a variância constante não descrevem bem a cauda inferior (a variância cresce com a velocidade). Uma transformação (por exemplo, raiz quadrada da distância) costuma ajudar.</p>
<pre class="r">m &lt;- lm(dist ~ speed, data = cars)
nd &lt;- data.frame(speed = 10)
predict(m, nd, interval = "confidence")
predict(m, nd, interval = "prediction")</pre>
<p><b>Resposta:</b> IC (15,5; 28,0); IP (−9,8; 53,3). O IP é muito mais largo e inclui valores impossíveis.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-19',
      titulo: 'Resumo do capítulo',
      html: String.raw`
<p>O capítulo 9 numa página. Volte aqui sempre que precisar.</p>
<table>
<tr><th>Tema</th><th>Fórmula / ideia</th><th>Em R</th></tr>
<tr><td>Modelo clássico</td><td>\( Y_j=\beta_0+\sum\beta_iz_{ji}+\varepsilon_j \); \( \varepsilon\sim\mathcal{N}\text{IID}(0,\sigma^2) \); preditores fixos</td><td><code>lm(y ~ z1 + z2)</code></td></tr>
<tr><td>Erro de medição</td><td>em \( Y \): absorvido. Em \( z \): atenuação \( \hat\beta\to\lambda\beta \)</td><td>simulação</td></tr>
<tr><td>Regressão simples</td><td>\( b_1=S_{xy}/S_{xx} \); SQT = SQR + SQE; \( R^2 \); \( t=b_1/\operatorname{EP} \), \( F=t^2 \)</td><td><code>summary(lm)</code></td></tr>
<tr><td>Teste t = ANOVA = regressão</td><td>indicadora 0/1; \( \beta_1 \) = diferença de médias</td><td><code>t.test</code>, <code>anova(lm)</code></td></tr>
<tr><td>Matriz de delineamento</td><td>\( \hat{\boldsymbol{\beta}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{y} \); \( \mathbf{H} \) projeta; \( \operatorname{tr}\mathbf{H}=r+1 \)</td><td><code>model.matrix</code></td></tr>
<tr><td>Inferência nos coeficientes</td><td>\( \operatorname{Cov}(\hat{\boldsymbol{\beta}})=\sigma^2(\mathbf{Z}^{\prime}\mathbf{Z})^{-1} \); \( t_{n-r-1} \); \( F_{r,n-r-1} \) global; parcial \( =t/\sqrt{t^2+\text{g.l.}} \)</td><td><code>confint</code>, <code>summary</code></td></tr>
<tr><td>Soma extra de quadrados</td><td>\( F=\frac{(\text{SQE}_{\text{red}}-\text{SQE}_{\text{comp}})/(r-q)}{\text{SQE}_{\text{comp}}/(n-r-1)} \)</td><td><code>anova(m0, m1)</code></td></tr>
<tr><td>Indicadoras e interação</td><td>\( k-1 \) indicadoras por fator; <code>A*B</code> = <code>A + B + A:B</code>; F não depende da codificação</td><td><code>factor()</code>, <code>contrasts</code></td></tr>
<tr><td>ANCOVA</td><td>fator + covariável; diferença ajustada; inclinações paralelas</td><td><code>lm(y ~ cov + grupo)</code></td></tr>
<tr><td>Tamanho de efeito</td><td>\( \eta_p^2=F\nu_1/(F\nu_1+\nu_2) \); \( f^2=R^2/(1-R^2) \); IC por \( F \) não central</td><td><code>uniroot</code>, <code>pf(..., ncp)</code></td></tr>
<tr><td>Média × nova observação</td><td>\( \hat y_0\pm ts\sqrt{h_0} \) vs. \( \pm ts\sqrt{1+h_0} \)</td><td><code>predict(interval = )</code></td></tr>
<tr><td>Diagnóstico</td><td>\( h_{jj}>2(r+1)/n \); Cook \( >4/n \); \( |r_{\text{stud}}|>2 \)–3; resíduos × ajustados, QQ</td><td><code>plot(m)</code>, <code>hatvalues</code>, <code>cooks.distance</code></td></tr>
<tr><td>Multicolinearidade</td><td>\( \text{VIF}_j=1/(1-R_j^2) \); índice de condição \( >30 \)</td><td><code>car::vif</code></td></tr>
<tr><td>Seleção e viés</td><td>AIC, BIC, \( C_p \); omissão: \( E(\hat\beta_1)=\beta_1+\beta_2\delta \)</td><td><code>AIC</code>, <code>BIC</code>, <code>step</code></td></tr>
<tr><td>Regressão multivariada</td><td>\( \mathbf{Y}=\mathbf{Z}\mathbf{B}+\mathbf{E} \); \( \hat{\mathbf{B}}=(\mathbf{Z}^{\prime}\mathbf{Z})^{-1}\mathbf{Z}^{\prime}\mathbf{Y} \); \( \mathbf{S}=\hat{\mathbf{E}}^{\prime}\hat{\mathbf{E}}/(n-r-1) \)</td><td><code>lm(cbind(y1, y2) ~ ...)</code></td></tr>
<tr><td>Teste multivariado</td><td>\( \Lambda=|\mathbf{E}|/|\mathbf{E}+\mathbf{H}| \); Pillai, Wilks, HL, Roy; MANOVA = caso com indicadoras</td><td><code>car::Anova(fit)</code>, <code>anova(fit, fit1, test = )</code></td></tr>
<tr><td>Predição de vetor</td><td>elipses: \( h_0c^2 \) (média) e \( (1+h_0)c^2 \) (nova obs.)</td><td>cálculo com <code>eigen</code></td></tr>
<tr><td>Erros no tempo</td><td>AR(1), Durbin-Watson, GLS por branqueamento</td><td><code>acf</code></td></tr>
</table>

<div class="ideia"><p><b>As 4 perguntas ao ajustar uma regressão:</b></p>
<ol><li>O objetivo é <b>explicar</b> (controles teóricos, sem seleção) ou <b>prever</b> (comparar modelos por validação)?</li><li>As premissas valem? (resíduos, alavancagem, colinearidade, independência)</li><li>Qual o <b>tamanho</b> do efeito, com intervalo, e não só o \( p \)?</li><li>Há mais de uma resposta? Então use o modelo multivariado e teste conjuntamente.</li></ol></div>
`,
    },
  ],
});
