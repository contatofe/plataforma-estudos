registrarCapitulo('estatistica', {
  n: 11,
  titulo: 'Análise discriminante e classificação',
  objetivos: [
    'Distinguir separação (discriminação) de classificação e relacionar a análise discriminante à regressão e à MANOVA',
    'Construir a regra de Bayes de classificação com custos e probabilidades a priori',
    'Aplicar a função discriminante linear (LDA) e a de Fisher, e saber quando usar QDA (premissas e teste M de Box)',
    'Avaliar um classificador com matriz de confusão, erro aparente e validação cruzada',
    'Estender a mais de dois grupos (iris) e conhecer árvores de classificação (CART) como alternativa não paramétrica',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '11-1',
      titulo: 'O que é análise discriminante',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Um biólogo mede pétalas e quer saber o que distingue duas espécies de flor. Um pescador encontra um salmão e quer saber, pelos anéis de crescimento, se ele veio do Alasca ou do Canadá. São duas perguntas diferentes sobre o mesmo tipo de dado: <b>o que separa os grupos?</b> e <b>de qual grupo é este novo indivíduo?</b></p>

<div class="ideia"><p><b>Ideia central:</b> na <b>análise discriminante</b> os grupos (populações \( \pi_1,\dots,\pi_g \)) já são conhecidos, e usamos um vetor de medidas \( \mathbf x \) para (1) <b>separar</b> os grupos e descrever no que diferem, e (2) <b>classificar</b> (alocar) novas observações em um deles.</p></div>

<p>Seguindo a convenção de Fisher (1936), chamamos o objetivo 1 de <b>discriminação</b> (ou separação) e o objetivo 2 de <b>classificação</b>. Na prática eles se misturam: uma função que separa bem costuma servir de alocador, e uma regra de alocação sugere como os grupos diferem. A classificação, porém, pede mais estrutura (custos, probabilidades a priori, premissas sobre as distribuições).</p>
<p>Atenção ao tipo de método: a análise discriminante linear (LDA) e a quadrática (QDA) não têm hipótese nula. São métodos <b>descritivos e exploratórios</b>, ou, na linguagem de aprendizado de máquina, <b>aprendizado supervisionado</b> (os rótulos são conhecidos). Descobrir grupos desconhecidos é outro problema (análise de agrupamentos, não supervisionada).</p>

<h3>Parentesco com MANOVA e com regressão</h3>
<table>
<tr><th></th><th>Pergunta</th><th>O que usa</th></tr>
<tr><td>MANOVA (cap. 8)</td><td>As médias dos grupos diferem? (\( H_0:\boldsymbol\mu_1=\cdots=\boldsymbol\mu_g \))</td><td>matrizes entre grupos \( \mathbf H \) e dentro dos grupos \( \mathbf E \)</td></tr>
<tr><td>Discriminante</td><td>Onde está a diferença e quão bem eu classifico?</td><td>as mesmas matrizes: as direções discriminantes são autovetores de \( \mathbf E^{-1}\mathbf H \)</td></tr>
<tr><td>Regressão</td><td>Com dois grupos, regredir um indicador 0/1 sobre \( \mathbf x \)</td><td>os coeficientes saem <b>proporcionais</b> aos da função discriminante linear de Fisher</td></tr>
</table>
<p>Para vários grupos, Horst (1956) usou uma regressão de indicador por grupo e alocava o indivíduo ao grupo cujo escore previsto ficasse mais perto de 1 (Huberty, 1972, 1975). A conexão com a MANOVA traz um alerta importante: uma <b>separação significativa não garante boa classificação</b> (médias podem diferir com muita sobreposição). Em compensação, se a MANOVA não encontra diferença, procurar uma boa regra de classificação provavelmente será inútil.</p>

<h3>Agora em R</h3>
<p>Vamos comparar a regressão de um indicador 0/1 com o discriminante, para as espécies versicolor e virginica de iris, e olhar a MANOVA.</p>
<pre class="r" data-pacotes="MASS">library(MASS)
d &lt;- droplevels(subset(iris, Species != "setosa"))        # 2 espécies, 100 flores
y &lt;- as.numeric(d$Species == "virginica")                 # indicador 0/1
b &lt;- coef(lm(y ~ Sepal.Length + Sepal.Width + Petal.Length + Petal.Width, data = d))[-1]
fit &lt;- lda(Species ~ ., data = d)
round(rbind(regressao = b / b[1], lda = fit$scaling[, 1] / fit$scaling[1, 1]), 3)

summary(manova(as.matrix(d[, 1:4]) ~ d$Species))          # as médias diferem?
ldahist(predict(fit)$x[, 1], d$Species)                   # histogramas do escore discriminante</pre>
<p>As duas linhas da tabela são idênticas: dividindo pelo primeiro coeficiente, regressão e discriminante dão a mesma direção. A MANOVA rejeita a igualdade de médias (valor-p minúsculo). O histograma mostra o escore discriminante por espécie: bem separado, com alguma sobreposição no meio.</p>

<div class="quiz" data-correta="3">
  <p>A MANOVA rejeitou a igualdade dos vetores de médias de dois grupos. Podemos concluir que um classificador baseado nessas variáveis terá erro baixo?</p>
  <ol><li>Sim, porque diferença significativa implica boa classificação</li><li>Não, porque a MANOVA não tem relação com discriminante</li><li>Não necessariamente: pode haver diferença significativa com muita sobreposição, e o erro de classificação precisa ser avaliado à parte</li></ol>
  <div class="explica">A significância depende também do tamanho da amostra. Com \( n \) grande, uma diferença minúscula de médias é "significativa" e mesmo assim os grupos continuam quase sobrepostos.</div>
</div>

<div class="sintese"><ul>
<li>Discriminação descreve o que separa os grupos; classificação aloca novos objetos. LDA e QDA não têm hipótese nula (aprendizado supervisionado).</li>
<li>Direções discriminantes = autovetores de \( \mathbf E^{-1}\mathbf H \) (as matrizes da MANOVA).</li>
<li>Com dois grupos, a regressão de um indicador 0/1 dá a mesma direção que o discriminante de Fisher.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-2',
      titulo: 'Duas populações: separar e classificar',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Uma seguradora de imóveis quer saber, só pela <b>renda anual</b> (em R$ mil) e pelo <b>tamanho do lote</b> (em dezenas de m²), se uma pessoa é <b>proprietária</b> ou <b>inquilina</b>. Ela tem uma amostra de cada tipo. Como transformar isso em uma regra?</p>

<h3>A formulação</h3>
<p>Rotule as classes \( \pi_1 \) (proprietários) e \( \pi_2 \) (inquilinos). Cada classe tem uma densidade conjunta das medidas \( \mathbf x=(x_1,x_2)' \): \( f_1(\mathbf x) \) e \( f_2(\mathbf x) \). Uma <b>regra de classificação</b> divide o espaço das medidas em duas regiões, \( R_1 \) e \( R_2 \): se \( \mathbf x\in R_1 \), alocamos a \( \pi_1 \); caso contrário, a \( \pi_2 \).</p>
<p>Como as nuvens se sobrepõem, <b>algum erro é inevitável</b>:</p>
<div class="formula">\[ P(2\mid1)=\int_{R_2}f_1(\mathbf x)\,d\mathbf x,\qquad P(1\mid2)=\int_{R_1}f_2(\mathbf x)\,d\mathbf x \]</div>
<p>\( P(2\mid1) \) é a chance de um proprietário ser classificado como inquilino; \( P(1\mid2) \), a do contrário. Com probabilidades a priori \( p_1,p_2 \) (a fração de cada grupo na população), a probabilidade total de classificar errado é \( p_1P(2\mid1)+p_2P(1\mid2) \).</p>

<figure class="diagrama">
<svg viewBox="0 0 460 270" width="460" role="img" aria-label="Duas nuvens elípticas de pontos, proprietários e inquilinos, separadas por uma reta, com sobreposição no meio">
<defs><marker id="m11a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs>
<line x1="40" y1="250" x2="440" y2="250" style="stroke:currentColor;stroke-width:1.5" marker-end="url(#m11a)"/>
<line x1="40" y1="250" x2="40" y2="14" style="stroke:currentColor;stroke-width:1.5" marker-end="url(#m11a)"/>
<text x="400" y="266" style="fill:currentColor;font-size:12px">renda</text><text x="46" y="22" style="fill:currentColor;font-size:12px">lote</text>
<ellipse cx="170" cy="170" rx="78" ry="34" transform="rotate(-25 170 170)" style="fill:var(--c2);fill-opacity:.2;stroke:var(--c2);stroke-width:2"/>
<ellipse cx="270" cy="120" rx="78" ry="34" transform="rotate(-25 270 120)" style="fill:var(--c1);fill-opacity:.2;stroke:var(--c1);stroke-width:2"/>
<line x1="185" y1="75" x2="255" y2="215" style="stroke:currentColor;stroke-width:2;stroke-dasharray:6 4"/>
<text x="95" y="215" style="fill:var(--c2);font-size:13px;font-weight:700">π₂ inquilinos</text><text x="95" y="231" style="fill:var(--c2);font-size:12px">região R₂</text>
<text x="290" y="70" style="fill:var(--c1);font-size:13px;font-weight:700">π₁ proprietários</text><text x="290" y="86" style="fill:var(--c1);font-size:12px">região R₁</text>
<text x="262" y="165" style="fill:currentColor;font-size:12px">zona de erro</text>
<line x1="270" y1="158" x2="232" y2="146" style="stroke:currentColor;stroke-width:1.3" marker-end="url(#m11a)"/>
</svg>
<figcaption>A reta tracejada divide o plano em R₁ e R₂. Os pontos de uma nuvem que caem do lado errado (a zona de sobreposição) são os erros de classificação.</figcaption>
</figure>

<div class="exemplo"><h4>Quanto erro esperar?</h4>
<p>Suponha normais com a mesma covariância. A distância de Mahalanobis (ao quadrado) entre os centros \( D^2=(\boldsymbol\mu_1-\boldsymbol\mu_2)'\boldsymbol\Sigma^{-1}(\boldsymbol\mu_1-\boldsymbol\mu_2) \) resume a separação. Com prioris iguais e a regra ótima, o erro de cada tipo é \( \Phi(-D/2) \), em que \( \Phi \) é a função de distribuição normal padrão. Com \( \boldsymbol\mu_1=(102;\,19{,}5)' \), \( \boldsymbol\mu_2=(88;\,17)' \) e \( \boldsymbol\Sigma=\begin{pmatrix}100&6\\6&4\end{pmatrix} \): \( D^2\approx2{,}72 \), \( D\approx1{,}65 \) e erro \( \Phi(-0{,}82)\approx0{,}205 \), cerca de 20%.</p></div>

<h3>Agora em R</h3>
<p>Vamos simular 20 proprietários e 20 inquilinos com esses parâmetros e olhar a nuvem. Esse conjunto simulado será reaproveitado nas próximas seções.</p>
<pre class="r" data-pacotes="MASS">library(MASS)
set.seed(1)
n &lt;- 20
S &lt;- matrix(c(100, 6, 6, 4), 2)                        # covariância comum (renda, lote)
prop &lt;- mvrnorm(n, c(102, 19.5), S)                    # proprietários
inq  &lt;- mvrnorm(n, c(88, 17), S)                       # inquilinos
d &lt;- data.frame(renda = c(prop[, 1], inq[, 1]), lote = c(prop[, 2], inq[, 2]),
                grupo = factor(rep(c("proprietario", "inquilino"), each = n),
                               levels = c("proprietario", "inquilino")))
aggregate(cbind(renda, lote) ~ grupo, data = d, FUN = mean)   # centroides amostrais

cores &lt;- c("blue", "red")[as.integer(d$grupo)]
plot(d$renda, d$lote, col = cores, pch = 19, xlab = "renda (R$ mil)", ylab = "lote (dezenas de m2)")
cen &lt;- aggregate(cbind(renda, lote) ~ grupo, data = d, FUN = mean)
points(cen$renda, cen$lote, pch = 4, cex = 2.5, lwd = 3)       # X = centroides

D2 &lt;- mahalanobis(c(102, 19.5), c(88, 17), S)                  # D^2 verdadeiro
c(D2 = D2, erro_teorico = pnorm(-sqrt(D2) / 2))</pre>
<p>Os centroides amostrais (cerca de 100 e 19,4 para proprietários; 87 e 16,7 para inquilinos) ficam perto dos verdadeiros. A nuvem azul está acima e à direita da vermelha, com uma faixa de sobreposição. A última linha confere a conta do exemplo: \( D^2=2{,}72 \) e erro teórico 0,205.</p>

<div class="quiz" data-correta="1">
  <p>Duas populações têm nuvens que se sobrepõem. O que isso implica para qualquer regra de classificação?</p>
  <ol><li>Alguma probabilidade de erro é inevitável</li><li>Basta escolher regiões \( R_1 \) e \( R_2 \) melhores para zerar o erro</li><li>As populações são idênticas</li></ol>
  <div class="explica">Na região de sobreposição, as duas populações geram valores parecidos. Nenhuma regra consegue distinguir com certeza, e o objetivo passa a ser minimizar o erro (ou o custo).</div>
</div>

<div class="sintese"><ul>
<li>Uma regra de classificação é uma partição \( R_1,R_2 \) do espaço das medidas.</li>
<li>Erros: \( P(2\mid1) \) e \( P(1\mid2) \); a sobreposição das nuvens os torna inevitáveis.</li>
<li>Com normais de mesma covariância, \( D^2 \) resume a separação e o erro ótimo é \( \Phi(-D/2) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-3',
      titulo: 'A regra de Bayes: custos e probabilidades a priori',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Um exame de triagem tem dois tipos de erro: mandar para casa um doente, ou chamar de volta um saudável. Os dois erros custam igual? E se só 10% da população tem a doença? A regra "ótima" precisa levar isso em conta.</p>

<h3>Custo esperado de má classificação (ECM)</h3>
<p>Seja \( c(2\mid1) \) o custo de alocar a \( \pi_2 \) um objeto que é de \( \pi_1 \) (e \( c(1\mid2) \) o inverso); acertos custam zero. O <b>custo esperado de má classificação</b> (<i>expected cost of misclassification</i>, ECM) é</p>
<div class="formula">\[ \mathrm{ECM}=c(2\mid1)\,P(2\mid1)\,p_1+c(1\mid2)\,P(1\mid2)\,p_2 \]</div>
<p>As regiões \( R_1 \) e \( R_2 \) que minimizam o ECM são</p>
<div class="formula">\[ R_1:\ \frac{f_1(\mathbf x)}{f_2(\mathbf x)}\ \ge\ \underbrace{\frac{c(1\mid2)}{c(2\mid1)}}_{\text{razão de custos}}\ \underbrace{\frac{p_2}{p_1}}_{\text{razão de prioris}},\qquad R_2:\ \text{caso contrário} \]</div>
<p>A razão de verossimilhanças \( f_1/f_2 \) só precisa superar um limiar \( t \). Três casos úteis:</p>
<ul>
<li><b>prioris iguais</b>: o limiar depende só dos custos;</li>
<li><b>custos iguais</b>: compara \( p_1f_1(\mathbf x) \) com \( p_2f_2(\mathbf x) \), ou seja, escolhe a classe de maior <b>probabilidade a posteriori</b> \( P(\pi_i\mid\mathbf x)=p_if_i/(p_1f_1+p_2f_2) \);</li>
<li><b>ambos iguais</b>: \( R_1 \) é onde \( f_1\ge f_2 \).</li>
</ul>

<div class="exemplo"><h4>Triagem com doença rara</h4>
<p>Um marcador \( x \) é \( N(2,1) \) nos doentes (\( \pi_1 \), com \( p_1=0{,}1 \)) e \( N(0,1) \) nos saudáveis (\( \pi_2 \), \( p_2=0{,}9 \)). Aqui \( \ln\frac{f_1}{f_2}=2x-2 \), então a regra "alocar a \( \pi_1 \) se \( f_1/f_2\ge t \)" vira \( x\ge 1+\tfrac12\ln t \).</p>
<p><b>Custos iguais:</b> \( t=1\cdot\frac{0{,}9}{0{,}1}=9 \), corte em \( x=1+\tfrac12\ln9\approx2{,}10 \). <b>Deixar passar um doente custa 10 vezes mais</b> (\( c(2\mid1)=10 \), \( c(1\mid2)=1 \)): \( t=\frac{1}{10}\cdot9=0{,}9 \), corte em \( x\approx0{,}95 \). Quando errar é caro, o limiar para "doente" cai, e muito mais gente é encaminhada.</p></div>

<p>Explore: mexa na priori \( p_1 \) e na razão de custos \( r=c(2\mid1)/c(1\mid2) \). As duas curvas são \( p_1\,r\,f_1(x) \) e \( p_2\,f_2(x) \); o ponto em que se cruzam é o corte da regra de Bayes.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["p*r*exp(-(x-2)^2/2)/sqrt(2*PI)","(1-p)*exp(-x^2/2)/sqrt(2*PI)"],"params":{"p":[0.05,0.95,0.05,0.1],"r":[0.2,10,0.1,1]},"x":[-3,5],"rotulos":["doentes (π₁): p₁·r·f₁(x)","saudáveis (π₂): p₂·f₂(x)"],"xl":"x","yl":"densidade ponderada","titulo":"Regra de Bayes em uma dimensão","info":"À direita do cruzamento a regra aloca a π₁ (doente). Com p₁ = 0,1 e r = 1 o corte é 2,10; com r = 10, cai para 0,95."}'></div>

<h3>Agora em R</h3>
<p>Vamos conferir os cortes e o custo esperado de cada um. O ECM é calculado com as probabilidades de erro de cada região.</p>
<pre class="r">p1 &lt;- 0.1; p2 &lt;- 0.9
# corte em x: aloca a pi1 (doente) se x &gt;= corte
corte &lt;- function(c21, c12) 1 + log((c12 / c21) * (p2 / p1)) / 2
# ECM: c(2|1)*P(2|1)*p1 + c(1|2)*P(1|2)*p2
ecm &lt;- function(x0, c21, c12) c21 * p1 * pnorm(x0, 2, 1) + c12 * p2 * (1 - pnorm(x0, 0, 1))

cat("custos iguais: corte =", round(corte(1, 1), 3), " ECM =", round(ecm(corte(1, 1), 1, 1), 4), "\n")
cat("c(2|1) = 10:   corte =", round(corte(10, 1), 3), " ECM =", round(ecm(corte(10, 1), 10, 1), 4), "\n")
cat("usar o corte 2,10 quando c(2|1) = 10: ECM =", round(ecm(corte(1, 1), 10, 1), 4), "\n")
# confirmação numérica: o corte que minimiza o ECM com c(2|1) = 10
round(optimize(function(x) ecm(x, 10, 1), c(-2, 5))$minimum, 3)</pre>
<p>Com custos iguais o corte é 2,10 (ECM 0,070). Com \( c(2\mid1)=10 \) o corte cai para 0,95 (ECM 0,301, em outra escala de custo, então os dois ECM não são comparáveis entre si). A terceira linha mostra o preço de ignorar os custos: usar o corte 2,10 quando errar um doente custa 10 dá ECM de 0,555, quase o dobro do mínimo. O <code>optimize()</code> confirma que 0,947 é o ótimo.</p>

<div class="quiz" data-correta="2">
  <p>Se classificar um doente como saudável custa muito mais que o contrário, o limiar \( t=\frac{c(1\mid2)}{c(2\mid1)}\frac{p_2}{p_1} \) para alocar a "doente":</p>
  <ol><li>aumenta, tornando a regra mais exigente</li><li>diminui, tornando a regra mais disposta a alocar a "doente"</li><li>não muda, pois só as prioris contam</li></ol>
  <div class="explica">\( c(2\mid1) \) grande reduz a razão de custos, logo reduz \( t \). Alocar a \( \pi_1 \) exige menos evidência (menor razão \( f_1/f_2 \)).</div>
</div>

<div class="sintese"><ul>
<li>ECM = \( c(2\mid1)P(2\mid1)p_1+c(1\mid2)P(1\mid2)p_2 \); minimizá-lo dá \( R_1:\ f_1/f_2\ge\frac{c(1\mid2)}{c(2\mid1)}\frac{p_2}{p_1} \).</li>
<li>Com custos iguais, a regra escolhe a maior probabilidade a posteriori.</li>
<li>Prioris e custos deslocam o corte; ignorá-los pode custar caro.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-4',
      titulo: 'Discriminante linear (LDA): normais com a mesma covariância',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>A regra de Bayes pede as densidades \( f_1,f_2 \). Se as duas são normais multivariadas com a mesma matriz de covariância, a conta simplifica de forma notável: a fronteira vira uma <b>reta</b> (um hiperplano, em mais dimensões).</p>

<h3>A regra linear</h3>
<p>Com \( f_i=N_p(\boldsymbol\mu_i,\boldsymbol\Sigma) \), o logaritmo de \( f_1/f_2 \) se reduz a uma função linear de \( \mathbf x \) (os termos quadráticos se cancelam porque \( \boldsymbol\Sigma \) é comum). A regra de mínimo ECM fica:</p>
<div class="formula">\[ \text{aloca a }\pi_1\ \text{se}\quad (\boldsymbol\mu_1-\boldsymbol\mu_2)'\boldsymbol\Sigma^{-1}\mathbf x-\tfrac12(\boldsymbol\mu_1-\boldsymbol\mu_2)'\boldsymbol\Sigma^{-1}(\boldsymbol\mu_1+\boldsymbol\mu_2)\ \ge\ \ln\!\Big[\frac{c(1\mid2)}{c(2\mid1)}\frac{p_2}{p_1}\Big] \]</div>
<p>Na prática, substituímos as médias pelas médias amostrais \( \bar{\mathbf x}_1,\bar{\mathbf x}_2 \) e \( \boldsymbol\Sigma \) pela <b>covariância combinada</b> (<i>pooled</i>) \( \mathbf S_p=\frac{(n_1-1)\mathbf S_1+(n_2-1)\mathbf S_2}{n_1+n_2-2} \). Definindo \( \hat{\mathbf a}=\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2) \), o <b>escore discriminante</b> é \( \hat y=\hat{\mathbf a}'\mathbf x \) e o <b>ponto médio</b> é \( \hat m=\tfrac12\hat{\mathbf a}'(\bar{\mathbf x}_1+\bar{\mathbf x}_2) \). A regra: alocar a \( \pi_1 \) se \( \hat y_0-\hat m\ge\ln t \), com \( t \) o limiar da seção anterior.</p>

<div class="exemplo"><h4>Um cliente na fronteira</h4>
<p>Com médias \( \bar{\mathbf x}_1=(102;\,19{,}5)' \), \( \bar{\mathbf x}_2=(88;\,17)' \) e \( \mathbf S_p=\begin{pmatrix}100&6\\6&4\end{pmatrix} \): \( \mathbf S_p^{-1}=\frac1{364}\begin{pmatrix}4&-6\\-6&100\end{pmatrix} \) e \( \hat{\mathbf a}=\mathbf S_p^{-1}(14;\,2{,}5)'=(0{,}1126;\ 0{,}4560)' \). O ponto médio é \( \hat m=\tfrac12(0{,}1126\cdot190+0{,}4560\cdot36{,}5)=19{,}02 \).</p>
<p>Novo cliente com renda 94 e lote 18: \( \hat y_0=0{,}1126\cdot94+0{,}4560\cdot18=18{,}80 \). A margem \( \hat y_0-\hat m=-0{,}23 \).</p>
<p><b>Prioris iguais, custos iguais</b> (\( \ln t=0 \)): \( -0{,}23\lt0 \), classifica como <b>inquilino</b>. <b>Prioris 0,75 e 0,25</b> (a população é 75% proprietária): \( \ln t=\ln(1/3)=-1{,}10 \) e \( -0{,}23\ge-1{,}10 \), classifica como <b>proprietário</b>. O caso estava no limite, e a priori decidiu.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 460 270" width="460" role="img" aria-label="As mesmas duas nuvens com três retas paralelas: a de prioris iguais no meio e as deslocadas para o lado do grupo menos provável">
<ellipse cx="170" cy="170" rx="78" ry="34" transform="rotate(-25 170 170)" style="fill:var(--c2);fill-opacity:.2;stroke:var(--c2);stroke-width:2"/>
<ellipse cx="270" cy="120" rx="78" ry="34" transform="rotate(-25 270 120)" style="fill:var(--c1);fill-opacity:.2;stroke:var(--c1);stroke-width:2"/>
<line x1="158" y1="88" x2="228" y2="228" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/>
<line x1="185" y1="75" x2="255" y2="215" style="stroke:currentColor;stroke-width:2.5"/>
<line x1="212" y1="62" x2="282" y2="202" style="stroke:var(--c1);stroke-width:2;stroke-dasharray:6 4"/>
<text x="20" y="236" style="fill:var(--c2);font-size:12px">p₁ grande:</text><text x="20" y="251" style="fill:var(--c2);font-size:12px">a reta recua para π₂</text>
<text x="300" y="228" style="fill:currentColor;font-size:12px">prioris e custos iguais</text>
<text x="300" y="245" style="fill:var(--c1);font-size:12px">p₂ grande: a reta avança para π₁</text>
</svg>
<figcaption>Prioris e custos só deslocam a reta, sem mudar a inclinação (\( \hat{\mathbf a} \) é o mesmo). A reta se afasta do grupo mais provável (ou mais caro de errar), que ganha território.</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> o <code>lda()</code> do R não devolve \( \hat{\mathbf a} \) exato: ele reescala os coeficientes para que o escore tenha variância 1 dentro dos grupos. A <i>direção</i> é a mesma (os coeficientes são proporcionais), o que muda é a escala. Use as <i>razões</i> entre coeficientes para comparar.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">library(MASS)
# Parte 1: a conta manual do exemplo (parâmetros verdadeiros)
m1 &lt;- c(102, 19.5); m2 &lt;- c(88, 17)
Sp &lt;- matrix(c(100, 6, 6, 4), 2)
a  &lt;- solve(Sp, m1 - m2)                    # a = Sp^-1 (m1 - m2)
mh &lt;- 0.5 * sum(a * (m1 + m2))              # ponto médio
y0 &lt;- sum(a * c(94, 18))                    # escore do novo cliente
round(c(a1 = a[1], a2 = a[2], ponto_medio = mh, y0 = y0, margem = y0 - mh), 3)
log(1/3)                                    # limiar com prioris 0,75 e 0,25

# Parte 2: lda() sobre os dados simulados da seção 11-2
set.seed(1)
n &lt;- 20
prop &lt;- mvrnorm(n, m1, Sp); inq &lt;- mvrnorm(n, m2, Sp)
d &lt;- data.frame(renda = c(prop[, 1], inq[, 1]), lote = c(prop[, 2], inq[, 2]),
                grupo = factor(rep(c("proprietario", "inquilino"), each = n),
                               levels = c("proprietario", "inquilino")))
fit &lt;- lda(grupo ~ renda + lote, data = d)
fit$scaling[, 1] / fit$scaling[1, 1]        # razão entre os coeficientes
novo &lt;- data.frame(renda = 94, lote = 18)
round(predict(fit, novo)$posterior, 3)                                    # prioris iguais
round(predict(lda(grupo ~ renda + lote, data = d, prior = c(0.75, 0.25)), novo)$posterior, 3)</pre>
<p>Parte 1: margem −0,227, que reproduz a conta à mão. Parte 2: como o <code>lda()</code> ajusta uma amostra de 40 pontos, e não os parâmetros verdadeiros, seus números diferem um pouco (a razão lote/renda sai em 3,7, contra 4,05 da conta exata) e o cliente fica em cima do muro (51,6% proprietário). Com prioris 0,75/0,25 a probabilidade a posteriori de "proprietário" sobe para cerca de 76%.</p>

<div class="quiz" data-correta="3">
  <p>Na regra linear, se a priori de proprietários \( p_1 \) aumenta (custos iguais), o que acontece com a fronteira?</p>
  <ol><li>Gira, mudando de inclinação</li><li>Avança sobre a região dos proprietários</li><li>Desloca-se paralelamente, aumentando a região de \( \pi_1 \)</li></ol>
  <div class="explica">\( p_1 \) maior reduz \( \ln t \) (limiar mais baixo), ampliando \( R_1 \). A inclinação depende só de \( \hat{\mathbf a}=\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2) \) e não muda.</div>
</div>

<div class="sintese"><ul>
<li>Normais com \( \boldsymbol\Sigma \) comum levam a uma regra <b>linear</b>: \( \hat y=\hat{\mathbf a}'\mathbf x \), \( \hat{\mathbf a}=\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2) \).</li>
<li>Alocar a \( \pi_1 \) se \( \hat y_0-\hat m\ge\ln t \); prioris e custos só deslocam o corte.</li>
<li>No R, <code>lda()</code> usa outra escala, mas a mesma direção.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-5',
      titulo: 'A abordagem de Fisher e o teste da separação',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Fisher chegou à mesma direção \( \hat{\mathbf a} \) por outro caminho, sem falar em normalidade: <i>qual combinação linear das medidas separa melhor os grupos?</i></p>

<h3>Projetar para separar</h3>
<p>Projete cada observação em uma direção \( \mathbf a \): \( y=\mathbf a'\mathbf x \). Os dois grupos viram duas amostras unidimensionais, com médias \( \bar y_1,\bar y_2 \) e variância combinada \( s_y^2=\mathbf a'\mathbf S_p\mathbf a \). Fisher escolheu \( \mathbf a \) para maximizar a separação relativa das médias:</p>
<div class="formula">\[ \max_{\mathbf a}\ \frac{(\bar y_1-\bar y_2)^2}{s_y^2}=\max_{\mathbf a}\ \frac{\big[\mathbf a'(\bar{\mathbf x}_1-\bar{\mathbf x}_2)\big]^2}{\mathbf a'\mathbf S_p\mathbf a}\ \Longrightarrow\ \hat{\mathbf a}\propto\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2),\quad \text{máximo}=D^2 \]</div>
<p>(consequência da desigualdade de Cauchy-Schwarz). Isto é exatamente a direção da seção anterior. A regra de Fisher aloca \( \mathbf x_0 \) a \( \pi_1 \) se \( \hat y_0\ge\hat m=\tfrac12(\bar y_1+\bar y_2) \): coincide com o LDA quando prioris e custos são iguais, mas só exige que os grupos tenham a <i>mesma matriz de covariância</i>, e não que sejam normais.</p>

<figure class="diagrama">
<svg viewBox="0 0 560 230" width="560" role="img" aria-label="Duas curvas em forma de sino com muita sobreposição ao projetar em uma variável, e menos sobreposição ao projetar na direção de Fisher">
<g style="fill:none;stroke-width:2.5">
<polyline points="20,169 26,168.3 32,167.2 38,165.6 44,163.2 50,159.8 56,155.4 62,149.7 68,142.8 74,134.8 80,126 86,116.9 92,108.2 98,100.5 104,94.6 110,91 116,90 122,91.9 128,96.3 134,102.9 140,111 146,120 152,129 158,137.6 164,145.2 170,151.7 176,157 182,161.1 188,164.1 194,166.2 200,167.7 206,168.6 212,169.2 218,169.5 224,169.8 230,169.9 236,169.9 242,170 248,170 254,170 260,170" style="stroke:var(--c1)"/>
<polyline points="20,170 26,170 32,170 38,169.9 44,169.9 50,169.8 56,169.6 62,169.3 68,168.7 74,167.8 80,166.5 86,164.5 92,161.6 98,157.8 104,152.7 110,146.4 116,138.9 122,130.5 128,121.5 134,112.5 140,104.2 146,97.3 152,92.5 158,90.2 164,90.6 170,93.8 176,99.4 182,106.8 188,115.4 194,124.5 200,133.4 206,141.5 212,148.6 218,154.5 224,159.2 230,162.7 236,165.2 242,167 248,168.2 254,168.9 260,169.4" style="stroke:var(--c2)"/>
<polyline points="300,170 306,169.9 312,169.8 318,169.3 324,168.4 330,166.5 336,162.9 342,156.8 348,147.8 354,135.6 360,121.5 366,107.4 372,96.2 378,90.4 384,91.6 390,99.4 396,111.9 402,126.3 408,140 414,151.1 420,159.2 426,164.3 432,167.3 438,168.8 444,169.5 450,169.8 456,169.9 462,170 468,170 474,170 480,170 486,170 492,170 498,170 504,170 510,170 516,170 522,170 528,170 534,170 540,170" style="stroke:var(--c1)"/>
<polyline points="300,170 306,170 312,170 318,170 324,170 330,170 336,170 342,170 348,169.9 354,169.8 360,169.5 366,168.8 372,167.3 378,164.3 384,159.2 390,151.1 396,140 402,126.3 408,111.9 414,99.4 420,91.6 426,90.4 432,96.2 438,107.4 444,121.5 450,135.6 456,147.8 462,156.8 468,162.9 474,166.5 480,168.4 486,169.3 492,169.8 498,169.9 504,170 510,170 516,170 522,170 528,170 534,170 540,170" style="stroke:var(--c2)"/>
</g>
<line x1="20" y1="170" x2="260" y2="170" style="stroke:currentColor"/><line x1="300" y1="170" x2="540" y2="170" style="stroke:currentColor"/>
<g style="fill:currentColor;font-size:12px;text-anchor:middle">
<text x="140" y="192" style="font-weight:700">projetando só em renda</text><text x="140" y="208">sobreposição grande</text>
<text x="420" y="192" style="font-weight:700">projetando em â′x (Fisher)</text><text x="420" y="208">sobreposição bem menor</text>
<text x="115" y="80" style="fill:var(--c1)">π₁</text><text x="165" y="80" style="fill:var(--c2)">π₂</text>
<text x="380" y="80" style="fill:var(--c1)">π₁</text><text x="424" y="80" style="fill:var(--c2)">π₂</text>
</g>
</svg>
<figcaption>Esquema: a direção de Fisher é aquela em que as duas distribuições projetadas ficam o mais afastadas possível em relação ao seu espalhamento.</figcaption>
</figure>

<h3>Separação significativa?</h3>
<p>Para duas populações normais com covariância comum, a separação máxima \( D^2=(\bar{\mathbf x}_1-\bar{\mathbf x}_2)'\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2) \) é a estatística do teste \( T^2 \) de Hotelling (cap. 7) para \( H_0:\boldsymbol\mu_1=\boldsymbol\mu_2 \):</p>
<div class="formula">\[ F=\frac{n_1+n_2-p-1}{(n_1+n_2-2)\,p}\ \frac{n_1n_2}{n_1+n_2}\ D^2\ \sim\ F_{p,\ n_1+n_2-p-1}\quad\text{sob }H_0 \]</div>
<p>Rejeitar \( H_0 \) diz que a separação é "significativa", mas, como na seção 11-1, <b>isso não mede a qualidade da classificação</b>, que se avalia à parte (seção 11-7).</p>

<h3>Agora em R</h3>
<p>Os dados simulados de 11-2 (a primeira parte repete a simulação para o bloco ficar autossuficiente).</p>
<pre class="r" data-pacotes="MASS">library(MASS)
set.seed(1); n &lt;- 20; S &lt;- matrix(c(100, 6, 6, 4), 2)
prop &lt;- mvrnorm(n, c(102, 19.5), S); inq &lt;- mvrnorm(n, c(88, 17), S)
d &lt;- data.frame(renda = c(prop[, 1], inq[, 1]), lote = c(prop[, 2], inq[, 2]),
                grupo = factor(rep(c("proprietario", "inquilino"), each = n),
                               levels = c("proprietario", "inquilino")))

x1 &lt;- as.matrix(d[d$grupo == "proprietario", 1:2]); x2 &lt;- as.matrix(d[d$grupo == "inquilino", 1:2])
n1 &lt;- nrow(x1); n2 &lt;- nrow(x2); p &lt;- 2
Sp  &lt;- ((n1 - 1) * cov(x1) + (n2 - 1) * cov(x2)) / (n1 + n2 - 2)   # covariância combinada
dif &lt;- colMeans(x1) - colMeans(x2)
a   &lt;- solve(Sp, dif)                      # direção de Fisher
round(a, 4)
y &lt;- as.matrix(d[, 1:2]) %*% a             # escores projetados
tapply(y, d$grupo, mean)                   # médias dos escores nos dois grupos

D2  &lt;- sum(dif * a)                        # distância de Mahalanobis ao quadrado
Fst &lt;- (n1 + n2 - p - 1) / ((n1 + n2 - 2) * p) * (n1 * n2 / (n1 + n2)) * D2
c(D2 = D2, F = Fst, valor_p = pf(Fst, p, n1 + n2 - p - 1, lower.tail = FALSE))
summary(manova(cbind(renda, lote) ~ grupo, data = d))      # confira: mesmo F e mesmo p</pre>
<p>Os escores médios ficam em 25,4 (proprietários) e 21,9 (inquilinos). Com \( D^2\approx3{,}45 \) o teste dá \( F\approx16{,}8 \) e valor-p em torno de \( 6\times10^{-6} \): a separação é significativa, e a MANOVA devolve exatamente o mesmo \( F \).</p>

<div class="quiz" data-correta="2">
  <p>O que a função discriminante linear de Fisher maximiza?</p>
  <ol><li>A variância total dos escores</li><li>A razão entre a diferença (ao quadrado) das médias dos escores e a variância dentro dos grupos</li><li>A probabilidade a priori do grupo maior</li></ol>
  <div class="explica">É a separação relativa das médias dos escores projetados: distância entre grupos dividida pelo espalhamento dentro. O máximo é \( D^2 \).</div>
</div>

<div class="sintese"><ul>
<li>Fisher: maximiza \( (\bar y_1-\bar y_2)^2/s_y^2 \); solução \( \hat{\mathbf a}\propto\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2) \), máximo \( D^2 \).</li>
<li>Coincide com o LDA (prioris e custos iguais), sem exigir normalidade, só covariâncias iguais.</li>
<li>\( D^2 \) leva ao teste \( F \) (\( T^2 \) de Hotelling) da separação; significância não é qualidade de classificação.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-6',
      titulo: 'Premissas, teste M de Box e discriminante quadrático (QDA)',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>O LDA assume normalidade multivariada em cada grupo e <b>covariâncias iguais</b>. E se os grupos têm formatos de nuvem diferentes: um alongado, outro redondo? Uma reta pode ser uma péssima fronteira.</p>

<h3>Conferindo as premissas</h3>
<ul>
<li><b>Normalidade multivariada em cada grupo.</b> Gráfico quantil-quantil das distâncias de Mahalanobis ao quadrado contra \( \chi^2_p \): pontos sobre a reta indicam normalidade (como no cap. 6).</li>
<li><b>Igualdade de covariâncias: teste M de Box.</b> \( H_0:\boldsymbol\Sigma_1=\cdots=\boldsymbol\Sigma_g \). A estatística compara o determinante da covariância combinada com os das covariâncias de cada grupo, \( M=(N-g)\ln|\mathbf S_p|-\sum_i(n_i-1)\ln|\mathbf S_i| \) (com uma correção de escala), e é aproximada por um \( \chi^2 \) com \( \tfrac12p(p+1)(g-1) \) graus de liberdade. Ele é muito sensível a desvios de normalidade e, com \( n \) grande, rejeita por diferenças pequenas: use como alerta, não como sentença. Como o LDA tolera desvios leves de igualdade, a rejeição de M de Box não obriga a abandonar o LDA, mas pede comparar com o QDA.</li>
</ul>

<h3>QDA: uma covariância por grupo</h3>
<p>Se \( \boldsymbol\Sigma_1\ne\boldsymbol\Sigma_2 \), os termos quadráticos não se cancelam. A regra de mínimo ECM, com \( f_i=N_p(\boldsymbol\mu_i,\boldsymbol\Sigma_i) \), aloca a \( \pi_1 \) se</p>
<div class="formula">\[ -\tfrac12\mathbf x'(\boldsymbol\Sigma_1^{-1}-\boldsymbol\Sigma_2^{-1})\mathbf x+(\boldsymbol\mu_1'\boldsymbol\Sigma_1^{-1}-\boldsymbol\mu_2'\boldsymbol\Sigma_2^{-1})\mathbf x-k\ \ge\ \ln t,\qquad k=\tfrac12\ln\frac{|\boldsymbol\Sigma_1|}{|\boldsymbol\Sigma_2|}+\tfrac12\big(\boldsymbol\mu_1'\boldsymbol\Sigma_1^{-1}\boldsymbol\mu_1-\boldsymbol\mu_2'\boldsymbol\Sigma_2^{-1}\boldsymbol\mu_2\big) \]</div>
<p>É o <b>discriminante quadrático</b> (QDA): a fronteira é uma cônica (elipse, parábola ou hipérbole). O preço é o número de parâmetros.</p>
<table>
<tr><th></th><th>LDA</th><th>QDA</th></tr>
<tr><td>Covariâncias</td><td>uma comum</td><td>uma por grupo</td></tr>
<tr><td>Fronteira</td><td>reta / hiperplano</td><td>curva (cônica)</td></tr>
<tr><td>Parâmetros de covariância (\( p \) variáveis, \( g \) grupos)</td><td>\( p(p+1)/2 \)</td><td>\( g\,p(p+1)/2 \)</td></tr>
<tr><td>Precisa de</td><td>menos dados; mais estável</td><td>mais dados por grupo; pode superajustar</td></tr>
</table>
<p>É o dilema entre <b>viés</b> (LDA impõe uma simplificação) e <b>variância</b> (QDA estima muita coisa). Com covariâncias realmente diferentes e amostra grande, o QDA ganha; com covariâncias iguais ou amostra pequena, o LDA costuma ser melhor.</p>

<p>Para sentir o que "covariâncias diferentes" significa, varie \( \rho \) abaixo: \( \rho=0{,}8 \) é uma nuvem inclinada para cima; \( \rho=-0{,}7 \), inclinada para baixo. Se um grupo tem uma e outro tem a outra, nenhuma reta separa bem.</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.8}'></div>

<h3>Agora em R</h3>
<p>Vamos simular dois grupos de médias próximas e covariâncias bem diferentes (correlação +0,8 e −0,7) e comparar LDA e QDA por validação cruzada.</p>
<pre class="r" data-pacotes="MASS,heplots">library(MASS)
set.seed(5)
n &lt;- 60
A &lt;- mvrnorm(n, c(0, 0),   matrix(c(1, .8, .8, 1), 2))               # correlação +0,8
B &lt;- mvrnorm(n, c(0.5, 0), 1.2 * matrix(c(1, -.7, -.7, 1), 2))       # correlação -0,7
g &lt;- data.frame(x1 = c(A[, 1], B[, 1]), x2 = c(A[, 2], B[, 2]),
                grupo = factor(rep(c("A", "B"), each = n)))

heplots::boxM(g[, 1:2], g$grupo)           # teste M de Box: H0 = covariâncias iguais

# normalidade do grupo A: distâncias de Mahalanobis^2 x quantis qui-quadrado
dm &lt;- mahalanobis(A, colMeans(A), cov(A))
qqplot(qchisq(ppoints(n), df = 2), dm, xlab = "quantis qui-quadrado (2 gl)", ylab = "distância de Mahalanobis^2")
abline(0, 1)

lc &lt;- lda(grupo ~ x1 + x2, data = g, CV = TRUE)    # CV = TRUE: validação cruzada (deixa um de fora)
qc &lt;- qda(grupo ~ x1 + x2, data = g, CV = TRUE)
c(LDA = mean(lc$class != g$grupo), QDA = mean(qc$class != g$grupo))</pre>
<p>O teste M de Box rejeita com folga (valor-p abaixo de 2,2e-16), e o gráfico quantil-quantil do grupo A deve acompanhar a reta (a normalidade vale por construção). Erro de validação cruzada: LDA 40% (quase um chute), QDA 19%. Quando as covariâncias diferem, a fronteira linear é inadequada.</p>

<div class="quiz" data-correta="1">
  <p>O teste M de Box dá valor-p muito pequeno em uma amostra grande. A conclusão mais prudente é:</p>
  <ol><li>Há evidência de covariâncias diferentes; compare LDA e QDA, lembrando que o teste é sensível a \( n \) grande e à não normalidade</li><li>O LDA é inválido e nunca deve ser usado</li><li>As médias dos grupos são iguais</li></ol>
  <div class="explica">M de Box testa covariâncias, não médias. Ele rejeita facilmente com \( n \) grande, então o ideal é comparar o desempenho (validação cruzada) dos dois métodos.</div>
</div>

<div class="sintese"><ul>
<li>LDA: normalidade e \( \boldsymbol\Sigma \) comum; confira com gráfico de Mahalanobis e teste M de Box (sensível).</li>
<li>QDA: uma \( \boldsymbol\Sigma_i \) por grupo, fronteira quadrática, mais parâmetros e mais dados necessários.</li>
<li>Decida por validação cruzada: viés (LDA) × variância (QDA).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-7',
      titulo: 'Avaliando um classificador: matriz de confusão e validação cruzada',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Você construiu uma regra. Quantas vezes ela erra? Se testá-la nos mesmos dados com que a construiu, a resposta é otimista, como corrigir uma prova que você mesmo escreveu depois de ver o gabarito.</p>

<h3>Matriz de confusão e taxa de erro aparente</h3>
<p>A <b>matriz de confusão</b> cruza o grupo real com o grupo previsto. Com \( n_{1C} \) acertos e \( n_{1M} \) erros em \( \pi_1 \), e \( n_{2C} \), \( n_{2M} \) em \( \pi_2 \), a <b>taxa de erro aparente</b> (APER, <i>apparent error rate</i>) é</p>
<div class="formula">\[ \mathrm{APER}=\frac{n_{1M}+n_{2M}}{n_1+n_2} \]</div>
<figure class="diagrama">
<svg viewBox="0 0 420 210" width="420" role="img" aria-label="Matriz de confusão 2 por 2 com 14 e 6 em pi1, 3 e 17 em pi2">
<g style="fill:currentColor;font-size:12px;text-anchor:middle"><text x="215" y="20" style="font-weight:700">previsto</text><text x="215" y="44">π₁</text><text x="335" y="44">π₂</text></g>
<text x="40" y="115" text-anchor="middle" transform="rotate(-90 40 115)" style="fill:currentColor;font-size:12px;font-weight:700">real</text>
<g style="fill:currentColor;font-size:12px;text-anchor:end"><text x="88" y="92">π₁</text><text x="88" y="162">π₂</text></g>
<rect x="95" y="55" width="120" height="70" style="fill:var(--c3);fill-opacity:.3;stroke:var(--muted)"/><rect x="215" y="55" width="120" height="70" style="fill:var(--c4);fill-opacity:.3;stroke:var(--muted)"/>
<rect x="95" y="125" width="120" height="70" style="fill:var(--c4);fill-opacity:.3;stroke:var(--muted)"/><rect x="215" y="125" width="120" height="70" style="fill:var(--c3);fill-opacity:.3;stroke:var(--muted)"/>
<g style="fill:currentColor;font-size:20px;text-anchor:middle;font-weight:700"><text x="155" y="98">14</text><text x="275" y="98">6</text><text x="155" y="168">3</text><text x="275" y="168">17</text></g>
<g style="fill:currentColor;font-size:11px;text-anchor:middle"><text x="155" y="114">n₁C</text><text x="275" y="114">n₁M</text><text x="155" y="184">n₂M</text><text x="275" y="184">n₂C</text></g>
<text x="345" y="92" style="fill:currentColor;font-size:12px">n₁ = 20</text><text x="345" y="162" style="fill:currentColor;font-size:12px">n₂ = 20</text>
</svg>
<figcaption>Exemplo: APER = (6 + 3)/40 = 0,225. A diagonal são os acertos.</figcaption>
</figure>
<p>O APER <b>subestima</b> o erro verdadeiro (AER, <i>actual error rate</i>, o erro esperado em dados novos), porque os mesmos dados ajustam a regra e a avaliam. A distorção piora quando há muitos parâmetros em relação a \( n \).</p>

<h3>Estimando o erro de forma honesta</h3>
<ul>
<li><b>Holdout</b>: separa parte dos dados para teste (precisa de amostra grande).</li>
<li><b>Validação cruzada "deixa um de fora"</b> (<i>leave-one-out</i>, o <i>holdout</i> de Lachenbruch): para cada observação, ajusta-se a regra com as outras \( n-1 \), classifica-se a que ficou de fora, e conta-se o erro. É quase não viesada e aproveita todos os dados.</li>
<li><b>k-fold</b>: variante com \( k \) blocos (5 ou 10), mais barata.</li>
</ul>
<p>Se a matriz da figura, por validação cruzada, passasse a ter 7 erros em \( \pi_1 \) e 4 em \( \pi_2 \), a taxa estimada seria \( 11/40=0{,}275 \), maior que o APER de 0,225. Olhe também os acertos de cada classe, não só a taxa total: um classificador pode acertar quase toda a classe grande e errar a pequena.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">library(MASS)
set.seed(1); n &lt;- 20; S &lt;- matrix(c(100, 6, 6, 4), 2)
prop &lt;- mvrnorm(n, c(102, 19.5), S); inq &lt;- mvrnorm(n, c(88, 17), S)
d &lt;- data.frame(renda = c(prop[, 1], inq[, 1]), lote = c(prop[, 2], inq[, 2]),
                grupo = factor(rep(c("proprietario", "inquilino"), each = n),
                               levels = c("proprietario", "inquilino")))

fit &lt;- lda(grupo ~ renda + lote, data = d)
tab_ap &lt;- table(real = d$grupo, previsto = predict(fit)$class)   # nos próprios dados
tab_ap
(sum(tab_ap) - sum(diag(tab_ap))) / sum(tab_ap)                   # APER

cv &lt;- lda(grupo ~ renda + lote, data = d, CV = TRUE)              # deixa um de fora
tab_cv &lt;- table(real = d$grupo, previsto = cv$class)
tab_cv
(sum(tab_cv) - sum(diag(tab_cv))) / sum(tab_cv)                   # erro por validação cruzada
diag(tab_cv) / rowSums(tab_cv)                                    # acerto por classe</pre>
<p>APER = 6/40 = 0,15 (2 proprietários e 4 inquilinos errados). Pela validação cruzada o erro sobe para 7/40 = 0,175 (um inquilino a mais errado): a estimativa honesta é pior que a aparente, como esperado. Acerto por classe: 90% dos proprietários e 75% dos inquilinos. O erro teórico do exemplo (11-2) era 0,205, e essa amostra pequena deu 0,15 a 0,175: a variabilidade amostral também conta.</p>

<div class="quiz" data-correta="2">
  <p>Por que o erro aparente tende a ser menor que o erro verdadeiro?</p>
  <ol><li>Porque o LDA sempre erra mais em dados novos por definição</li><li>Porque os mesmos dados são usados para ajustar a regra e para avaliá-la</li><li>Porque as classes têm tamanhos diferentes</li></ol>
  <div class="explica">A regra foi moldada para acertar esses pontos. Em dados novos o desempenho tende a piorar. A validação cruzada simula "dados novos" ao deixar cada ponto de fora do ajuste.</div>
</div>

<div class="sintese"><ul>
<li>Matriz de confusão: real × previsto; APER = erros/\( n \) nos próprios dados (otimista).</li>
<li>Estimativas honestas: holdout, validação cruzada deixa-um-de-fora (Lachenbruch), k-fold.</li>
<li>Examine o acerto por classe, não só o erro total.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-8',
      titulo: 'Fronteiras de decisão no plano',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Com duas variáveis dá para <i>ver</i> a regra: basta colorir cada ponto do plano pela classe que o classificador escolheria. A linha onde a probabilidade a posteriori é 50% é a <b>fronteira de decisão</b>.</p>

<h3>Reta ou curva</h3>
<p>No LDA a fronteira é a reta \( \hat a_1x_1+\hat a_2x_2=\hat m+\ln t \). No exemplo da seguradora, com prioris e custos iguais: \( 0{,}1126\,\text{renda}+0{,}4560\,\text{lote}=19{,}02 \), ou seja, \( \text{lote}=41{,}7-0{,}247\,\text{renda} \). Lê-se assim: cada R$ mil a mais de renda compensa 0,25 dezena de m² a menos de lote (2,5 m²) para ficar do mesmo lado. No QDA a fronteira é uma cônica e pode envolver um grupo inteiro.</p>

<figure class="diagrama">
<svg viewBox="0 0 560 240" width="560" role="img" aria-label="À esquerda, duas nuvens de mesma forma separadas por uma reta. À direita, uma nuvem alongada e outra redonda, separadas por uma curva fechada.">
<text x="135" y="18" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">LDA: mesma covariância, fronteira reta</text>
<text x="425" y="18" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">QDA: covariâncias diferentes, fronteira curva</text>
<ellipse cx="95" cy="160" rx="60" ry="26" transform="rotate(-25 95 160)" style="fill:var(--c2);fill-opacity:.2;stroke:var(--c2);stroke-width:2"/>
<ellipse cx="175" cy="100" rx="60" ry="26" transform="rotate(-25 175 100)" style="fill:var(--c1);fill-opacity:.2;stroke:var(--c1);stroke-width:2"/>
<line x1="94" y1="62" x2="176" y2="192" style="stroke:currentColor;stroke-width:2.5"/>
<ellipse cx="425" cy="130" rx="95" ry="20" transform="rotate(-35 425 130)" style="fill:var(--c1);fill-opacity:.2;stroke:var(--c1);stroke-width:2"/>
<ellipse cx="425" cy="130" rx="38" ry="38" style="fill:var(--c2);fill-opacity:.2;stroke:var(--c2);stroke-width:2"/>
<ellipse cx="425" cy="130" rx="52" ry="34" transform="rotate(-35 425 130)" style="fill:none;stroke:currentColor;stroke-width:2.5;stroke-dasharray:7 4"/>
<g style="font-size:12px"><text x="25" y="205" style="fill:var(--c2)">π₂</text><text x="230" y="60" style="fill:var(--c1)">π₁</text><text x="395" y="195" style="fill:var(--c2)">π₂ (redonda)</text><text x="475" y="58" style="fill:var(--c1)">π₁ (alongada)</text></g>
<text x="280" y="232" text-anchor="middle" style="fill:var(--muted);font-size:11px">esquemas ilustrativos</text>
</svg>
<figcaption>A linha grossa é a fronteira de decisão. No QDA ela pode se curvar para acomodar formatos diferentes.</figcaption>
</figure>

<h3>Agora em R</h3>
<p>Para desenhar, calculamos a probabilidade a posteriori de "proprietário" numa grade fina do plano e traçamos a curva de nível 0,5, tanto para LDA (linha cheia) quanto para QDA (tracejada).</p>
<pre class="r" data-pacotes="MASS">library(MASS)
set.seed(1); n &lt;- 20; S &lt;- matrix(c(100, 6, 6, 4), 2)
prop &lt;- mvrnorm(n, c(102, 19.5), S); inq &lt;- mvrnorm(n, c(88, 17), S)
d &lt;- data.frame(renda = c(prop[, 1], inq[, 1]), lote = c(prop[, 2], inq[, 2]),
                grupo = factor(rep(c("proprietario", "inquilino"), each = n),
                               levels = c("proprietario", "inquilino")))

fit_l &lt;- lda(grupo ~ renda + lote, data = d)
fit_q &lt;- qda(grupo ~ renda + lote, data = d)
gr &lt;- expand.grid(renda = seq(55, 135, length.out = 150),     # grade de pontos do plano
                  lote  = seq(8, 28, length.out = 150))
post_l &lt;- predict(fit_l, gr)$posterior[, "proprietario"]       # P(proprietário | x) no LDA
post_q &lt;- predict(fit_q, gr)$posterior[, "proprietario"]       # idem no QDA

plot(d$renda, d$lote, col = c("blue", "red")[as.integer(d$grupo)], pch = 19,
     xlab = "renda (R$ mil)", ylab = "lote (dezenas de m2)")
contour(unique(gr$renda), unique(gr$lote), matrix(post_l, 150), levels = 0.5,
        add = TRUE, drawlabels = FALSE, lwd = 2)
contour(unique(gr$renda), unique(gr$lote), matrix(post_q, 150), levels = 0.5,
        add = TRUE, drawlabels = FALSE, lwd = 2, lty = 2)
legend("topleft", c("LDA (reta)", "QDA (curva)"), lty = c(1, 2), lwd = 2, bty = "n")</pre>
<p>O que observar: a linha cheia (LDA) é reta; a tracejada (QDA) tem uma leve curvatura, porque as covariâncias amostrais dos dois grupos, embora iguais na população, diferem um pouco na amostra. Como os dados vieram de covariâncias iguais, as duas fronteiras ficam próximas, e o QDA gastou parâmetros à toa.</p>

<div class="quiz" data-correta="3">
  <p>Qual é a forma da fronteira de decisão do LDA com duas variáveis?</p>
  <ol><li>Uma elipse</li><li>Uma parábola</li><li>Uma reta</li></ol>
  <div class="explica">Com covariâncias iguais, os termos quadráticos se cancelam e resta uma função linear de \( \mathbf x \): a fronteira \( \hat{\mathbf a}'\mathbf x=\text{constante} \) é uma reta.</div>
</div>

<div class="sintese"><ul>
<li>Fronteira de decisão = onde a posteriori vale 0,5 (ou onde os custos esperados se igualam).</li>
<li>LDA: reta; QDA: cônica. Mais flexibilidade só compensa se as covariâncias realmente diferem.</li>
<li>No R: <code>predict(modelo, grade)$posterior</code> e <code>contour(..., levels = 0.5)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-9',
      titulo: 'Mais de dois grupos: o exemplo das três espécies de iris',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Três espécies de iris (setosa, versicolor, virginica), quatro medidas de sépala e pétala em 150 flores. Como estender tudo o que vimos para \( g=3 \) grupos?</p>

<h3>Classificação com g grupos</h3>
<p>A regra de mínimo ECM aloca \( \mathbf x \) ao grupo \( \pi_k \) que minimiza \( \sum_{i\ne k}p_i f_i(\mathbf x)\,c(k\mid i) \). Com custos iguais, isso equivale a escolher o grupo de maior \( p_kf_k(\mathbf x) \), isto é, a maior probabilidade a posteriori (regra de mínima probabilidade total de má classificação). Para normais com \( \boldsymbol\Sigma \) comum, cada grupo tem um <b>escore discriminante linear</b></p>
<div class="formula">\[ \hat d_i(\mathbf x)=\ln p_i+\bar{\mathbf x}_i'\mathbf S_p^{-1}\mathbf x-\tfrac12\bar{\mathbf x}_i'\mathbf S_p^{-1}\bar{\mathbf x}_i,\qquad \text{aloca ao grupo de maior }\hat d_i(\mathbf x) \]</div>

<h3>Discriminantes de Fisher para vários grupos</h3>
<p>Para <i>visualizar</i> a separação, usamos várias combinações lineares. Seja \( \mathbf W \) a matriz de somas de quadrados e produtos <b>dentro</b> dos grupos e \( \mathbf B \) a <b>entre</b> grupos (as mesmas \( \mathbf E \) e \( \mathbf H \) da MANOVA). Os discriminantes de Fisher são os autovetores de \( \mathbf W^{-1}\mathbf B \): o primeiro maximiza a razão entre variação entre e dentro; o segundo faz o mesmo sendo não correlacionado com o primeiro; e assim por diante. Há</p>
<div class="formula">\[ s=\min(g-1,\ p)\quad\text{discriminantes úteis},\qquad \text{proporção do traço do }j\text{-ésimo}=\frac{\lambda_j}{\lambda_1+\cdots+\lambda_s} \]</div>
<p>em que \( \lambda_j \) são os autovalores de \( \mathbf W^{-1}\mathbf B \). Com \( g=3 \) e \( p=4 \), \( s=2 \): dá para ver os três grupos em um plano. A <b>importância relativa</b> de cada variável pode ser lida nos coeficientes discriminantes, desde que padronizados (multiplicados pelo desvio-padrão dentro dos grupos), pois as variáveis têm escalas diferentes.</p>

<div class="exemplo"><h4>O que esperar nas iris</h4>
<p>Setosa tem pétalas bem menores, e versicolor × virginica se sobrepõem um pouco. Então o 1º discriminante já carrega quase toda a separação (cerca de 99% do traço), e o 2º separa o pouco que resta. O teste M de Box rejeita a igualdade das covariâncias nas iris (valor-p minúsculo), mas o LDA ainda funciona muito bem: premissas violadas não impedem um bom desempenho, e é o erro de validação cruzada que mostra isso.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS">library(MASS)
X &lt;- as.matrix(iris[, 1:4]); g &lt;- iris$Species
mg &lt;- colMeans(X)
# W: soma de quadrados e produtos dentro dos grupos; B: entre os grupos
W &lt;- Reduce("+", lapply(split(as.data.frame(X), g), function(z) crossprod(scale(z, scale = FALSE))))
B &lt;- Reduce("+", lapply(split(as.data.frame(X), g), function(z) nrow(z) * tcrossprod(colMeans(z) - mg)))
ev &lt;- Re(eigen(solve(W) %*% B)$values)       # autovalores de W^-1 B
round(ev / sum(ev), 4)                       # proporção do traço de cada discriminante

fit &lt;- lda(Species ~ ., data = iris)
round(fit$svd^2 / sum(fit$svd^2), 4)         # o lda() reproduz as proporções
round(fit$scaling[, 1] * sqrt(diag(W) / (nrow(X) - 3)), 2)   # coeficientes do LD1 padronizados

cv &lt;- lda(Species ~ ., data = iris, CV = TRUE)
table(real = iris$Species, previsto = cv$class)
c(aparente = mean(predict(fit)$class != iris$Species), validacao_cruzada = mean(cv$class != iris$Species))

esc &lt;- predict(fit)$x                        # escores nos dois discriminantes
plot(esc[, 1], esc[, 2], col = c("blue", "red", "darkgreen")[as.integer(iris$Species)], pch = 19,
     xlab = "LD1", ylab = "LD2")
legend("topright", levels(iris$Species), col = c("blue", "red", "darkgreen"), pch = 19, bty = "n")
mean(qda(Species ~ ., data = iris, CV = TRUE)$class != iris$Species)   # QDA por validação cruzada</pre>
<p>Os autovalores de \( \mathbf W^{-1}\mathbf B \) dão proporções 0,9912 e 0,0088, e o <code>lda()</code> reproduz o mesmo resultado. A matriz de confusão mostra que setosa é perfeitamente separada, com 2 versicolor e 1 virginica trocadas: erro de 2% tanto aparente quanto por validação cruzada (3 flores em 150). No gráfico, as três espécies formam três nuvens ao longo de LD1, com setosa isolada à esquerda. O QDA, mesmo com covariâncias de fato diferentes, erra um pouco mais (cerca de 2,7%): mais parâmetros nem sempre ajudam.</p>

<div class="quiz" data-correta="2">
  <p>Com \( g=4 \) grupos e \( p=2 \) variáveis, quantos discriminantes de Fisher úteis existem?</p>
  <ol><li>3</li><li>2</li><li>4</li></ol>
  <div class="explica">\( s=\min(g-1,p)=\min(3,2)=2 \). Com só duas variáveis não há como obter mais de dois eixos independentes.</div>
</div>

<div class="sintese"><ul>
<li>Com custos iguais, aloca-se ao grupo de maior \( p_kf_k(\mathbf x) \); no LDA, ao maior \( \hat d_i(\mathbf x) \).</li>
<li>Discriminantes de Fisher: autovetores de \( \mathbf W^{-1}\mathbf B \); há \( s=\min(g-1,p) \), com proporções do traço \( \lambda_j/\sum\lambda \).</li>
<li>Iris: LD1 carrega 99% da separação; erro de 2%, mesmo com M de Box rejeitando.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-10',
      titulo: 'Uma alternativa não paramétrica: árvores de classificação (CART)',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>E se as variáveis não são normais, as covariâncias diferem muito, ou parte dos preditores é categórica? Em vez de uma fórmula para as densidades, podemos fazer <b>perguntas de sim ou não</b> sobre os dados, como um fluxograma de triagem.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>árvore de classificação e regressão</b> (CART, Breiman et al., 1984) divide o espaço dos preditores por <b>partição recursiva binária</b>: a cada passo escolhe uma variável e um ponto de corte ("Petal.Width &lt; 1,75?") que tornem os dois pedaços o mais <i>puros</i> possível. Cada folha prevê a classe mais frequente dentro dela. Não há suposição de distribuição.</p></div>

<h3>Como a árvore escolhe os cortes</h3>
<p>A "pureza" de um nó é medida, por exemplo, pelo <b>índice de Gini</b>, em que \( p_k \) é a proporção da classe \( k \) no nó:</p>
<div class="formula">\[ G=1-\sum_{k}p_k^2 \qquad(G=0:\ \text{nó puro};\ G=1-1/g:\ \text{máxima mistura}) \]</div>
<p>O corte escolhido é o que mais reduz o Gini médio ponderado dos filhos. Nas iris, o nó com as 100 flores versicolor e virginica tem \( G=0{,}5 \). O corte "Petal.Width &lt; 1,75" gera um filho com 49 versicolor e 5 virginica (\( G=0{,}168 \)) e outro com 1 versicolor e 45 virginica (\( G=0{,}043 \)). O Gini ponderado é \( (54\cdot0{,}168+46\cdot0{,}043)/100=0{,}110 \): ganho de pureza \( 0{,}5-0{,}11=0{,}39 \).</p>

<figure class="diagrama">
<svg viewBox="0 0 640 250" width="640" role="img" aria-label="À esquerda, uma árvore de classificação das iris com dois cortes; à direita, a partição do plano largura versus comprimento da pétala em três regiões retangulares">
<defs><marker id="m11b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs>
<g style="fill:none;stroke:currentColor;stroke-width:1.5">
<rect x="70" y="14" width="140" height="30" rx="5"/><rect x="190" y="95" width="140" height="30" rx="5"/>
<line x1="110" y1="44" x2="62" y2="150" marker-end="url(#m11b)"/><line x1="170" y1="44" x2="240" y2="93" marker-end="url(#m11b)"/>
<line x1="220" y1="125" x2="170" y2="178" marker-end="url(#m11b)"/><line x1="300" y1="125" x2="310" y2="178" marker-end="url(#m11b)"/>
</g>
<g style="fill:none;stroke-width:2">
<rect x="10" y="150" width="110" height="46" rx="5" style="stroke:var(--c1)"/><rect x="110" y="178" width="120" height="46" rx="5" style="stroke:var(--c2)"/><rect x="250" y="178" width="120" height="46" rx="5" style="stroke:var(--c3)"/>
</g>
<g style="fill:currentColor;font-size:12px;text-anchor:middle">
<text x="140" y="33">Petal.Length &lt; 2,45 ?</text><text x="260" y="114">Petal.Width &lt; 1,75 ?</text>
<text x="65" y="168" style="font-weight:700">setosa</text><text x="65" y="186">50 / 0 / 0</text>
<text x="170" y="196" style="font-weight:700">versicolor</text><text x="170" y="214">0 / 49 / 5</text>
<text x="310" y="196" style="font-weight:700">virginica</text><text x="310" y="214">0 / 1 / 45</text>
<text x="76" y="92" style="fill:var(--muted)">sim</text><text x="218" y="76" style="fill:var(--muted)">não</text>
<text x="188" y="156" style="fill:var(--muted)">sim</text><text x="318" y="156" style="fill:var(--muted)">não</text>
</g>
<rect x="438" y="20" width="182" height="190" style="fill:none;stroke:currentColor"/>
<rect x="438" y="20" width="58" height="190" style="fill:var(--c1);fill-opacity:.25"/>
<rect x="496" y="77" width="124" height="133" style="fill:var(--c2);fill-opacity:.25"/>
<rect x="496" y="20" width="124" height="57" style="fill:var(--c3);fill-opacity:.25"/>
<line x1="496" y1="20" x2="496" y2="210" style="stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 3"/><line x1="496" y1="77" x2="620" y2="77" style="stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 3"/>
<g style="fill:currentColor;font-size:12px;text-anchor:middle">
<text x="467" y="118" style="fill:var(--c1);font-weight:700">setosa</text><text x="558" y="148" style="fill:var(--c2);font-weight:700">versicolor</text><text x="558" y="52" style="fill:var(--c3);font-weight:700">virginica</text>
<text x="529" y="232">Petal.Length (cm)</text><text x="496" y="222" style="font-size:10px">2,45</text><text x="428" y="82" style="font-size:10px">1,75</text>
<text x="428" y="18" style="font-size:11px">Petal.Width</text>
</g>
</svg>
<figcaption>A árvore (esquerda) e a partição do plano que ela produz (direita): regiões retangulares, com fronteiras paralelas aos eixos. Em cada folha, "a / b / c" são as contagens de setosa, versicolor e virginica.</figcaption>
</figure>

<h3>Crescer, podar, validar</h3>
<p>Se deixarmos a árvore crescer até folhas puras, ela memoriza os dados (superajuste). Faz-se então a <b>poda por custo-complexidade</b>: cada folha extra tem um custo \( \mathrm{cp} \), e a árvore é reduzida ao tamanho que minimiza o erro de <b>validação cruzada</b> (<code>xerror</code> no <code>rpart</code>). Comparada ao LDA:</p>
<table>
<tr><th></th><th>LDA/QDA</th><th>CART</th></tr>
<tr><td>Premissas</td><td>normalidade, covariâncias</td><td>nenhuma</td></tr>
<tr><td>Fronteira</td><td>reta ou cônica, oblíqua</td><td>retângulos, paralelos aos eixos</td></tr>
<tr><td>Variáveis categóricas</td><td>exigem codificação</td><td>tratadas naturalmente</td></tr>
<tr><td>Interpretação</td><td>coeficientes</td><td>regras "se... então" legíveis</td></tr>
<tr><td>Estabilidade</td><td>alta</td><td>baixa: pequenas mudanças nos dados mudam a árvore</td></tr>
</table>
<p>A instabilidade motiva extensões que combinam muitas árvores (florestas aleatórias, de Breiman) e variantes como as árvores de inferência condicional (<code>partykit</code>). Elas costumam classificar melhor, ao custo de perder a leitura simples de uma única árvore.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="rpart">library(rpart)
gini &lt;- function(n) 1 - sum((n / sum(n))^2)             # Gini a partir das contagens
c(raiz = gini(c(50, 50, 50)), no3 = gini(c(0, 50, 50)),
  esq = gini(c(49, 5)), dir = gini(c(1, 45)))
ponderado &lt;- (54 * gini(c(49, 5)) + 46 * gini(c(1, 45))) / 100
c(ponderado = ponderado, ganho = gini(c(0, 50, 50)) - ponderado)   # confere a conta à mão

arv &lt;- rpart(Species ~ Petal.Length + Petal.Width, data = iris)    # cresce a árvore
print(arv)
plot(arv, margin = 0.1); text(arv, use.n = TRUE)                   # desenha a árvore
table(real = iris$Species, previsto = predict(arv, type = "class"))
printcp(arv)                                                       # erro de validação cruzada interna</pre>
<p>Os Gini batem com a conta à mão (0,168 e 0,043; ganho 0,39). A árvore usa só os dois cortes da figura. Erro aparente: 6 flores em 150 (4%), 5 virginica classificadas como versicolor e 1 no sentido oposto. A tabela de <code>printcp</code> traz o <code>xerror</code> (erro relativo de validação cruzada, que varia um pouco a cada execução porque as partições são sorteadas) e <code>rel error</code>, ambos relativos ao erro da raiz (100/150).</p>

<div class="quiz" data-correta="1">
  <p>Qual a vantagem principal de uma árvore de classificação sobre o LDA?</p>
  <ol><li>Não exige suposições de normalidade nem de igualdade de covariâncias, e lida com preditores categóricos</li><li>Produz sempre fronteiras oblíquas, mais flexíveis que uma reta</li><li>É mais estável: pequenas mudanças nos dados não alteram a árvore</li></ol>
  <div class="explica">Árvores são não paramétricas. Mas suas fronteiras são paralelas aos eixos (não oblíquas) e elas são instáveis, razão pela qual se usam podas e florestas.</div>
</div>

<div class="sintese"><ul>
<li>CART: partição recursiva binária que reduz a impureza (Gini \( 1-\sum p_k^2 \)); cada folha prevê a classe majoritária.</li>
<li>Poda por custo-complexidade e validação cruzada evita superajuste.</li>
<li>Sem premissas distribucionais e legível, porém instável e com fronteiras retangulares.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-11',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; depois os de R. Tente antes de abrir a solução.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Duas populações com \( p_1=0{,}3 \), \( p_2=0{,}7 \), \( c(2\mid1)=4 \) e \( c(1\mid2)=1 \). Para uma observação com \( f_1(\mathbf x_0)=0{,}35 \) e \( f_2(\mathbf x_0)=0{,}50 \), qual a classificação pela regra de mínimo ECM? E se os custos fossem iguais?</p>
  <details><summary>Dica</summary><p>Compare \( f_1/f_2 \) com \( t=\frac{c(1\mid2)}{c(2\mid1)}\frac{p_2}{p_1} \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( f_1/f_2=0{,}70 \). Com custos diferentes: \( t=\frac14\cdot\frac{0{,}7}{0{,}3}=0{,}583 \); como \( 0{,}70\ge0{,}583 \), aloca a \( \pi_1 \). Com custos iguais: \( t=0{,}7/0{,}3=2{,}33 \); \( 0{,}70\lt2{,}33 \), aloca a \( \pi_2 \).</p><p><b>Resposta:</b> \( \pi_1 \) com os custos dados; \( \pi_2 \) com custos iguais. O custo alto de errar \( \pi_1 \) inverte a decisão.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Um classificador acerta 25 de 30 observações de \( \pi_1 \) e 36 de 40 de \( \pi_2 \). Por validação cruzada, os erros foram 7 e 6. Calcule o APER e a taxa por validação cruzada.</p>
  <details><summary>Dica</summary><p>\( \mathrm{APER}=(n_{1M}+n_{2M})/(n_1+n_2) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Erros aparentes: \( 5+4=9 \) em 70, então APER \( =9/70\approx0{,}129 \). Validação cruzada: \( (7+6)/70\approx0{,}186 \).</p><p><b>Resposta:</b> APER ≈ 12,9% e validação cruzada ≈ 18,6%. A estimativa honesta é maior que a aparente.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> \( \bar{\mathbf x}_1=(5;3)' \), \( \bar{\mathbf x}_2=(2;1)' \), \( \mathbf S_p=\mathrm{diag}(2,1) \). Calcule \( \hat{\mathbf a} \), o ponto médio \( \hat m \) e classifique \( \mathbf x_0=(4;2)' \) com prioris iguais e depois com \( p_1=0{,}2 \), \( p_2=0{,}8 \) (custos iguais).</p>
  <details><summary>Dica</summary><p>Com \( \mathbf S_p \) diagonal, \( \mathbf S_p^{-1}=\mathrm{diag}(1/2,1) \). O limiar é \( \ln(p_2/p_1) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \hat{\mathbf a}=\mathbf S_p^{-1}(3;2)'=(1{,}5;\ 2)' \). \( \hat m=\tfrac12(1{,}5\cdot7+2\cdot4)=\tfrac12(18{,}5)=9{,}25 \). \( \hat y_0=1{,}5\cdot4+2\cdot2=10 \), margem \( 10-9{,}25=0{,}75 \). Prioris iguais: \( 0{,}75\ge0 \), aloca a \( \pi_1 \). Com \( p_1=0{,}2 \): \( \ln(0{,}8/0{,}2)=1{,}386 \) e \( 0{,}75\lt1{,}386 \), aloca a \( \pi_2 \).</p><p><b>Resposta:</b> \( \hat{\mathbf a}=(1{,}5;2)' \), \( \hat m=9{,}25 \); \( \pi_1 \) com prioris iguais, \( \pi_2 \) com \( p_1=0{,}2 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Duas populações \( N(0,1) \) (\( \pi_2 \)) e \( N(2,1) \) (\( \pi_1 \)) com prioris iguais. Calcule a probabilidade a posteriori de \( \pi_1 \) em \( x_0=1{,}5 \). (Use \( \phi(-0{,}5)=0{,}3521 \) e \( \phi(1{,}5)=0{,}1295 \).)</p>
  <details><summary>Dica</summary><p>\( P(\pi_1\mid x_0)=p_1f_1/(p_1f_1+p_2f_2) \), com \( f_1(1{,}5)=\phi(1{,}5-2) \) e \( f_2(1{,}5)=\phi(1{,}5) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( f_1(1{,}5)=\phi(-0{,}5)=0{,}3521 \) e \( f_2(1{,}5)=\phi(1{,}5)=0{,}1295 \). Com \( p_1=p_2 \): \( 0{,}3521/(0{,}3521+0{,}1295)=0{,}731 \).</p><p><b>Resposta:</b> \( \approx73\% \) para \( \pi_1 \). Perto do ponto médio (x = 1) seria 50%.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Com \( p=5 \) variáveis e \( g=3 \) grupos, conte os parâmetros estimados (médias e covariâncias) no LDA e no QDA, e diga quantos discriminantes de Fisher úteis existem.</p>
  <details><summary>Dica</summary><p>Médias: \( gp \). Covariância: \( p(p+1)/2 \) por matriz.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Médias: \( 3\cdot5=15 \). Uma covariância: \( 5\cdot6/2=15 \). LDA: \( 15+15=30 \). QDA: \( 15+3\cdot15=60 \). Discriminantes: \( \min(g-1,p)=\min(2,5)=2 \).</p><p><b>Resposta:</b> LDA 30, QDA 60 parâmetros; 2 discriminantes. O QDA exige o dobro de parâmetros, daí o risco de superajuste em amostras pequenas.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Em um estudo com 800 observações, o teste M de Box dá valor-p = 0,001, mas a validação cruzada dá erro de 12,0% para o LDA e 11,8% para o QDA. Qual método escolher e por quê?</p>
  <details><summary>Dica</summary><p>Lembre da sensibilidade do M de Box a \( n \) grande e do princípio da parcimônia.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Com \( n=800 \), o M de Box detecta diferenças pequenas de covariância. A diferença prática de desempenho é desprezível (0,2 ponto percentual).</p><p><b>Resposta:</b> o LDA, mais simples e estável (menos parâmetros), com desempenho praticamente igual. A decisão pesa o erro de validação cruzada, não só o valor-p.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Um nó de uma árvore tem 40 observações da classe A e 10 da B. Um corte as divide em (36 A, 2 B) e (4 A, 8 B). Calcule o Gini do nó, o Gini ponderado dos filhos e o ganho.</p>
  <details><summary>Dica</summary><p>\( G=1-\sum p_k^2 \); pondere pelos tamanhos 38 e 12.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Nó: \( G=1-0{,}8^2-0{,}2^2=0{,}32 \). Filho 1 (38): \( 1-(36/38)^2-(2/38)^2\approx0{,}0997 \). Filho 2 (12): \( 1-(1/3)^2-(2/3)^2=0{,}4444 \). Ponderado: \( (38\cdot0{,}0997+12\cdot0{,}4444)/50\approx0{,}1824 \). Ganho: \( 0{,}32-0{,}1824\approx0{,}138 \).</p><p><b>Resposta:</b> Gini 0,32; ponderado ≈ 0,182; ganho ≈ 0,138.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R)</b> Para versicolor × virginica (iris), ajuste LDA com <code>Petal.Length</code> e <code>Petal.Width</code>. Calcule o erro aparente, o erro de validação cruzada e compare com o QDA por validação cruzada.</p>
  <details><summary>Dica</summary><p>Use <code>droplevels(subset(iris, Species != "setosa"))</code> e <code>CV = TRUE</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Filtramos duas espécies, ajustamos <code>lda</code> e <code>qda</code>, e comparamos as taxas de erro.</p>
<pre class="r" data-pacotes="MASS">library(MASS)
d2 &lt;- droplevels(subset(iris, Species != "setosa"))
f  &lt;- lda(Species ~ Petal.Length + Petal.Width, data = d2)
cv &lt;- lda(Species ~ Petal.Length + Petal.Width, data = d2, CV = TRUE)
table(real = d2$Species, previsto = cv$class)
c(aparente = mean(predict(f)$class != d2$Species), cv = mean(cv$class != d2$Species))
q &lt;- qda(Species ~ Petal.Length + Petal.Width, data = d2, CV = TRUE)
mean(q$class != d2$Species)</pre>
  <p><b>Resposta:</b> LDA: erro aparente 6% e de validação cruzada 6% (2 versicolor e 4 virginica erradas). QDA por validação cruzada: 5%. A diferença de uma flor é pequena demais para preferir o QDA.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9. (R)</b> Simule dois grupos (80 observações cada) normais bivariados com médias (0, 0) e (0,6, 0) e covariâncias com correlações +0,6 e −0,6. Compare LDA e QDA por validação cruzada e rode o teste M de Box.</p>
  <details><summary>Dica</summary><p>Use <code>mvrnorm</code>, <code>lda(..., CV = TRUE)</code>, <code>qda(..., CV = TRUE)</code> e <code>heplots::boxM</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>As médias estão quase juntas e só as covariâncias diferem. O LDA, que olha médias e uma covariância comum, não tem como separar bem; o QDA usa a diferença de formato.</p>
<pre class="r" data-pacotes="MASS,heplots">library(MASS)
set.seed(10)
n &lt;- 80
A &lt;- mvrnorm(n, c(0, 0),   matrix(c(1, .6, .6, 1), 2))
B &lt;- mvrnorm(n, c(0.6, 0), matrix(c(1, -.6, -.6, 1), 2))
g &lt;- data.frame(x1 = c(A[, 1], B[, 1]), x2 = c(A[, 2], B[, 2]), grupo = factor(rep(c("A", "B"), each = n)))
heplots::boxM(g[, 1:2], g$grupo)
c(LDA = mean(lda(grupo ~ x1 + x2, data = g, CV = TRUE)$class != g$grupo),
  QDA = mean(qda(grupo ~ x1 + x2, data = g, CV = TRUE)$class != g$grupo))</pre>
  <p><b>Resposta:</b> o M de Box rejeita (valor-p da ordem de 1e-11) e o QDA tem erro de validação cruzada menor que o LDA (cerca de 26% contra 30%). Como as médias quase coincidem, os dois erros são altos; o ganho do QDA vem só do formato das nuvens. Reproduza com outras sementes para ver a variação.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Com os dados <code>kyphosis</code> (do pacote <code>rpart</code>: 81 crianças, resposta <code>Kyphosis</code>, preditores <code>Age</code>, <code>Number</code>, <code>Start</code>), compare uma árvore e o LDA. Qual o erro de um classificador que sempre diz "ausente"?</p>
  <details><summary>Dica</summary><p>O erro do chute é a proporção da classe minoritária. Para a árvore, use o erro aparente e, se quiser, uma validação cruzada de 5 blocos escrita à mão.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Comparamos três referências: o chute, a árvore (erro aparente) e o LDA (validação cruzada).</p>
<pre class="r" data-pacotes="MASS,rpart">library(MASS); library(rpart)
mean(kyphosis$Kyphosis == "present")                     # erro de "sempre ausente"
arv &lt;- rpart(Kyphosis ~ Age + Number + Start, data = kyphosis)
tab &lt;- table(real = kyphosis$Kyphosis, previsto = predict(arv, type = "class"))
1 - sum(diag(tab)) / sum(tab)                            # erro aparente da árvore
l &lt;- lda(Kyphosis ~ Age + Number + Start, data = kyphosis, CV = TRUE)
mean(l$class != kyphosis$Kyphosis)                       # LDA: validação cruzada
set.seed(3)
k &lt;- sample(rep(1:5, length.out = nrow(kyphosis)))       # 5 blocos aleatórios
pred &lt;- character(nrow(kyphosis))
for (i in 1:5) {
  m &lt;- rpart(Kyphosis ~ Age + Number + Start, data = kyphosis[k != i, ])
  pred[k == i] &lt;- as.character(predict(m, kyphosis[k == i, ], type = "class"))
}
mean(pred != kyphosis$Kyphosis)                          # árvore: validação cruzada de 5 blocos</pre>
  <p><b>Resposta:</b> o chute "sempre ausente" erra 17/81 ≈ 21%. A árvore tem erro aparente de 16% (otimista), mas por validação cruzada fica em cerca de 21%, e o LDA, em cerca de 20%. Nenhum supera de forma clara o chute: com 81 casos e 17 positivos, os preditores trazem pouca informação e o erro aparente engana.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '11-12',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1384225',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia ou fórmula</th><th>Em R</th></tr>
<tr><td>Separação × classificação</td><td>descrever diferenças × alocar novos objetos; sem hipótese nula, aprendizado supervisionado</td><td>—</td></tr>
<tr><td>Relação com MANOVA e regressão</td><td>direções = autovetores de \( \mathbf E^{-1}\mathbf H \); com 2 grupos, regressão do indicador 0/1 dá a mesma direção</td><td><code>manova()</code>, <code>lm()</code></td></tr>
<tr><td>Erros e regiões</td><td>\( P(2\mid1)=\int_{R_2}f_1 \), \( P(1\mid2)=\int_{R_1}f_2 \)</td><td>—</td></tr>
<tr><td>Regra de Bayes (ECM)</td><td>\( R_1:\ f_1/f_2\ge\frac{c(1\mid2)}{c(2\mid1)}\frac{p_2}{p_1} \); custos iguais: maior posteriori</td><td><code>predict(...)$posterior</code>, <code>prior=</code></td></tr>
<tr><td>LDA</td><td>normais, \( \boldsymbol\Sigma \) comum; \( \hat{\mathbf a}=\mathbf S_p^{-1}(\bar{\mathbf x}_1-\bar{\mathbf x}_2) \); aloca a \( \pi_1 \) se \( \hat y_0-\hat m\ge\ln t \)</td><td><code>MASS::lda()</code></td></tr>
<tr><td>Fisher</td><td>maximiza \( (\bar y_1-\bar y_2)^2/s_y^2 \); máximo \( D^2 \); \( F \) de Hotelling para a separação</td><td><code>solve(Sp, dif)</code></td></tr>
<tr><td>Premissas e QDA</td><td>M de Box testa \( \boldsymbol\Sigma_i \) iguais; QDA com \( \boldsymbol\Sigma_i \) distintas, fronteira quadrática</td><td><code>heplots::boxM()</code>, <code>MASS::qda()</code></td></tr>
<tr><td>Avaliação</td><td>APER aparente (otimista); validação cruzada deixa-um-de-fora; acerto por classe</td><td><code>table()</code>, <code>CV = TRUE</code></td></tr>
<tr><td>Fronteira no plano</td><td>posteriori = 0,5; LDA reta, QDA curva</td><td><code>contour(..., levels = 0.5)</code></td></tr>
<tr><td>Vários grupos</td><td>maior \( \hat d_i(\mathbf x) \); discriminantes de Fisher = autovetores de \( \mathbf W^{-1}\mathbf B \), \( s=\min(g-1,p) \)</td><td><code>lda(Species ~ ., data)</code>, <code>$svd</code></td></tr>
<tr><td>CART</td><td>partição recursiva binária; Gini \( 1-\sum p_k^2 \); poda por \( \mathrm{cp} \) e validação cruzada</td><td><code>rpart::rpart()</code>, <code>printcp()</code></td></tr>
</table>

<div class="ideia"><p><b>Para levar:</b> classificar é decidir onde cortar o espaço das medidas. A regra de Bayes escolhe o corte a partir de custos e prioris; o LDA e o QDA o obtêm sob normalidade (com covariância comum ou não); a árvore o obtém sem premissas, ao custo de estabilidade. Qualquer que seja o método, avalie o erro fora da amostra, nunca só nos dados de ajuste.</p></div>
<p>Referências: Johnson e Wichern (2007), <i>Applied Multivariate Statistical Analysis</i>, cap. 11; Fisher (1936); Huberty (1972, 1975); Breiman et al. (1984).</p>
`,
    },
  ],
});
