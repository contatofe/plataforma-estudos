registrarCapitulo('biomatematica', {
  n: 3,
  titulo: 'Funções potência, exponencial, logarítmica e periódica',
  objetivos: [
    'Reconhecer a função potência e usá-la em alometria (escala de células e corpos de animais)',
    'Trabalhar com polinômios, diferenças finitas, a lei de Poiseuille e a equação quadrática',
    'Dominar exponencial e logaritmo, sequências aritmética e geométrica e as escalas logarítmicas da biologia',
    'Descrever ritmos biológicos com funções periódicas (amplitude, mesor, período, acrófase) e Fourier',
    'Calcular e interpretar a elasticidade e a semi-elasticidade de cada família de funções',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '3-1',
      titulo: 'A função potência',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Um golfinho salta 4 m acima da água. Quanto tempo leva para cair? A distância percorrida na queda livre cresce com o <i>quadrado</i> do tempo. Essa relação do tipo "uma grandeza proporcional à potência de outra" é uma das mais comuns na biologia.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>função potência</b> é \( f(x)=a\,x^{n} \), com \( a \) e \( n \) constantes (<b>parâmetros</b>), em geral para \( x>0 \). Dobrar \( x \) multiplica \( f \) por \( 2^{n} \), seja qual for \( x \). A elasticidade é <b>constante</b> e vale \( n \).</p></div>

<h3>O formato depende do expoente</h3>
<table>
<tr><th>Expoente \( n \)</th><th>Formato (para \( x>0 \), \( a>0 \))</th><th>Exemplo</th></tr>
<tr><td>\( n\lt0 \)</td><td>decrescente, tende a 0 (hiperbólica)</td><td>\( 1/x \), \( x^{-1/2} \)</td></tr>
<tr><td>\( n=0 \)</td><td>constante</td><td>\( a \)</td></tr>
<tr><td>\( 0\lt n\lt1 \)</td><td>crescente, côncava (cresce cada vez mais devagar)</td><td>\( \sqrt{x} \)</td></tr>
<tr><td>\( n=1 \)</td><td>reta pela origem (proporcionalidade)</td><td>\( a\,x \)</td></tr>
<tr><td>\( n>1 \)</td><td>crescente, convexa (acelera)</td><td>\( x^2 \), \( x^3 \)</td></tr>
</table>
<p>Domínio e imagem: em geral \( D=\mathrm{Im}=(0,\infty) \) (para \( n \) inteiro positivo, \( x \) pode ser qualquer real).</p>

<h3>Duas propriedades-chave</h3>
<ul>
<li><b>Linearização em log-log:</b> \( \log f=\log a+n\log x \). Em papel log-log, \( f \) vira uma <b>reta</b> de inclinação \( n \) e intercepto \( \log a \).</li>
<li><b>Elasticidade constante:</b> \( \eta=x\cdot\dfrac{n a x^{n-1}}{a x^n}=n \). Cada 1% a mais em \( x \) dá \( n\% \) a mais em \( f \).</li>
</ul>
<p>Mexa em \( a \) e \( n \) e use o seletor de escala "log-log": todas as potências viram retas. Mova \( x_0 \): a elasticidade mostrada é sempre \( n \).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"a*pow(x,n)","params":{"a":[0.2,5,0.1,1],"n":[-2,3,0.1,1.5]},"x":[0.1,5],"escalas":true,"derivada":2,"xl":"x","yl":"f(x)","rotulos":["f(x) = a·x^n"],"info":"Em log-log, a inclinação da reta é n e a elasticidade é n em qualquer ponto."}'></div>

<div class="exemplo"><h4>O salto do golfinho</h4>
<p>Na queda livre (sem atrito do ar), a distância vertical \( s \) abaixo do ponto mais alto é \( s(t)=\tfrac{g}{2}t^2 \), com \( g\approx9{,}81 \) m/s². É uma função potência com \( n=2 \) (uma parábola): dobrar o tempo quadruplica a distância. Para cair \( s=4 \) m: \( t=\sqrt{2s/g}=\sqrt{8/9{,}81}\approx0{,}90 \) s, e a velocidade ao tocar a água é \( g\,t\approx8{,}9 \) m/s. A trajetória do centro de gravidade do animal é a mesma, qualquer que seja o movimento que ele faça no ar.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> não confunda \( x^{n} \) (potência: variável na base) com \( a^{x} \) (exponencial: variável no expoente, seção 3-7). \( x^2 \) cresce devagar comparada a \( 2^x \) para \( x \) grande.</p></div>

<h3>Agora em R</h3>
<pre class="r">curve(x^0.5, 0, 4, ylab = "y", lty = 1)        # n &lt; 1: côncava
curve(x^1,   0, 4, add = TRUE, lty = 2)         # n = 1: reta
curve(x^2,   0, 4, add = TRUE, lty = 3)         # n &gt; 1: convexa
legend("topleft", legend = c("n = 0,5", "n = 1", "n = 2"), lty = 1:3)

x &lt;- c(1, 2, 4, 8, 16)
y &lt;- 3 * x^1.5                                  # f(x) = 3 x^1,5
ajuste &lt;- lm(log(y) ~ log(x))                   # linearização log-log
coef(ajuste)                                    # intercepto = log(a), inclinação = n
exp(coef(ajuste)[1])                            # recupera a = 3

g &lt;- 9.81
sqrt(2 * 4 / g)                                 # tempo de queda de 4 m
g * sqrt(2 * 4 / g)                             # velocidade ao tocar a água</pre>
<p>A regressão log-log devolve inclinação 1,5 (o expoente) e \( a=3 \) exatamente, pois os dados não têm ruído. O tempo de queda sai 0,90 s e a velocidade, 8,86 m/s.</p>

<div class="quiz" data-correta="3">
  <p>Se \( f(x)=5x^{3} \) e \( x \) dobra, \( f \) fica multiplicada por:</p>
  <ol><li>2</li><li>6</li><li>8</li></ol>
  <div class="explica">\( f(2x)=5(2x)^3=8\cdot5x^3=8f(x) \): fator \( 2^3=8 \), qualquer que seja \( x \). A elasticidade é 3.</div>
</div>

<div class="sintese"><ul>
<li>\( f=a x^n \); dobrar \( x \) multiplica \( f \) por \( 2^n \).</li>
<li>Em log-log vira reta de inclinação \( n \); elasticidade \( \eta=n \) (constante).</li>
<li>\( x^n \) (potência) ≠ \( a^x \) (exponencial).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-2',
      titulo: 'Alometria I: área e volume de uma célula esférica',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Por que as células são microscópicas? Por que uma bactéria troca gases por simples difusão, e um mamífero precisa de pulmões? A resposta começa com duas potências: área ~ \( r^2 \) e volume ~ \( r^3 \).</p>

<div class="ideia"><p><b>Ideia central:</b> numa esfera de raio \( r \), a superfície é \( S=4\pi r^2 \) e o volume \( V=\tfrac43\pi r^3 \). Ao crescer, o <b>volume cresce mais depressa que a superfície</b>: a razão \( S/V=3/r \) <i>cai</i>. Logo, quanto maior a célula, menos superfície ela tem por unidade de volume.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 420 170" width="420" style="max-width:100%">
  <circle cx="110" cy="105" r="25" style="fill:var(--c1);fill-opacity:.35;stroke:var(--c1);stroke-width:2"/>
  <circle cx="290" cy="85" r="50" style="fill:var(--c2);fill-opacity:.3;stroke:var(--c2);stroke-width:2"/>
  <line x1="110" y1="105" x2="135" y2="105" style="stroke:currentColor"/><line x1="290" y1="85" x2="340" y2="85" style="stroke:currentColor"/>
  <g style="fill:currentColor;font-size:12px;text-anchor:middle">
    <text x="123" y="100">r</text><text x="315" y="80">2r</text>
    <text x="110" y="150">S, V</text><text x="290" y="150">S × 4, V × 8</text>
    <text x="210" y="14" style="font-weight:700">dobrar o raio: S/V cai pela metade</text>
  </g>
</svg>
<figcaption>Dobrando o raio, a área fica 4 vezes maior e o volume 8 vezes maior.</figcaption>
</figure>

<div class="exemplo"><h4>Quatro células</h4>
<table>
<tr><th>\( r \) (µm)</th><th>\( S \) (µm²)</th><th>\( V \) (µm³)</th><th>\( S/V \) (µm⁻¹)</th></tr>
<tr><td>1</td><td>12,6</td><td>4,19</td><td>3,0</td></tr>
<tr><td>2</td><td>50,3</td><td>33,5</td><td>1,5</td></tr>
<tr><td>5</td><td>314</td><td>524</td><td>0,6</td></tr>
<tr><td>10</td><td>1257</td><td>4189</td><td>0,3</td></tr>
</table>
<p>De 1 a 10 µm (raio 10 vezes maior): \( S \) aumenta 100 vezes e \( V \) mil vezes; \( S/V \) cai 10 vezes. As elasticidades são \( \eta(S)=2 \) e \( \eta(V)=3 \): 1% a mais no raio dá cerca de 2% a mais de superfície e 3% a mais de volume.</p></div>

<h3>Por que existe um tamanho "bom"</h3>
<p>Suponha (simplificação) que a demanda metabólica da célula seja proporcional ao volume e que o suprimento (entrada de O₂, nutrientes; saída de CO₂) passe pela superfície. A razão suprimento/demanda é proporcional a \( S/V=3/r \). Se o raio é grande demais, o suprimento não atende a demanda; se é pequeno demais, a célula não comporta o aparato necessário. Por isso os seres unicelulares têm tamanhos limitados (bactérias com raios de ordem de 1 µm; células eucarióticas típicas, de ordem de 10 µm; oócitos, bem maiores, são exceção sustentada por mecanismos especiais). O modelo não prevê os valores exatos de \( r_1 \) e \( r_2 \), só mostra por que existe uma faixa.</p>

<p>Superfície e volume em escala linear, com elasticidade no ponto \( x_0 \) (raio):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["4*PI*x^2","4/3*PI*x^3"],"rotulos":["S = 4πr²","V = (4/3)πr³"],"x":[0.2,10],"escalas":true,"derivada":2,"xl":"raio r (µm)","yl":"S (µm²) e V (µm³)","info":"Em log-log, S e V são retas de inclinação 2 e 3. A elasticidade exibida é a de S (η = 2)."}'></div>
<p>E a razão \( S/V=3/r \), uma potência com expoente \( -1 \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"3/x","x":[0.5,10],"y":[0,6],"derivada":2,"xl":"raio r (µm)","yl":"S/V (1/µm)","rotulos":["S/V = 3/r"],"info":"Elasticidade −1: aumentar o raio em 1% reduz S/V em 1%."}'></div>

<h3>Agora em R</h3>
<pre class="r">r &lt;- c(1, 2, 5, 10)                   # raios em µm
S &lt;- 4 * pi * r^2                     # superfície
V &lt;- 4 / 3 * pi * r^3                 # volume
data.frame(r, S = round(S, 1), V = round(V, 1), razao = round(S / V, 2))
log(S[2] / S[1]) / log(r[2] / r[1])   # elasticidade de S entre r = 1 e 2
log(V[2] / V[1]) / log(r[2] / r[1])   # elasticidade de V</pre>
<p>A tabela reproduz os números acima; as duas últimas linhas dão exatamente 2 e 3, os expoentes. Essa "inclinação entre dois pontos em log-log" é um jeito prático de estimar elasticidade.</p>

<div class="quiz" data-correta="2">
  <p>Uma célula esférica triplica o raio. A razão \( S/V \):</p>
  <ol><li>triplica</li><li>cai para 1/3</li><li>não muda</li></ol>
  <div class="explica">\( S/V=3/r \): com \( r\to3r \), a razão fica dividida por 3.</div>
</div>

<div class="sintese"><ul>
<li>\( S\propto r^2 \), \( V\propto r^3 \), \( S/V=3/r \): células maiores têm menos superfície por volume.</li>
<li>Elasticidades: \( \eta(S)=2 \), \( \eta(V)=3 \), \( \eta(S/V)=-1 \).</li>
<li>Suprimento (superfície) × demanda (volume) limita o tamanho celular (modelo simplificado).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-3',
      titulo: 'Alometria II: corpo animal, semelhança geométrica e a lei de Kleiber',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Um camundongo ampliado 10 vezes em todas as dimensões, com a mesma forma, sobreviveria? A resposta é não, e as potências explicam por quê.</p>

<div class="ideia"><p><b>Ideia central:</b> em corpos de <b>mesma forma</b> (geometricamente semelhantes), com uma dimensão linear \( L \) qualquer (comprimento, altura, largura): área \( S\propto L^2 \), volume \( V\propto L^3 \), e, com densidade constante, massa \( M\propto L^3 \). Eliminando \( L \): \( S\propto V^{2/3}\propto M^{2/3} \). Esse é o <b>escalonamento isométrico</b>.</p></div>

<div class="exemplo"><h4>Crescer 25% em todas as dimensões</h4>
<p>Um esferoide tumoral cresce 25% em diâmetro. Fator linear \( c=1{,}25 \). Superfície: \( c^2=1{,}5625 \) (+56%). Volume: \( c^3=1{,}953 \) (+95%). Por isso um tumor "só" 25% mais largo tem quase o dobro do volume.</p></div>

<div class="exemplo"><h4>O camundongo gigante e o anão</h4>
<p>Fator linear 10: superfície ×100 (inclusive pulmões e intestino), volume e massa ×1000. A troca de gases e a absorção ficam 10 vezes menores <i>por unidade de massa</i>: não sustenta. Fator 1/10: superfície ×1/100, volume ×1/1000; a perda de calor (proporcional à superfície) fica 10 vezes maior por unidade de massa: um animal de sangue quente minúsculo gasta energia demais. A relação \( S/V\propto1/L \) vale para todo organismo. Por isso animais pequenos têm metabolismo por grama muito mais alto e animais grandes ganham superfícies internas dobradas (alvéolos, vilosidades, brânquias).</p></div>

<h3>A lei de Kleiber</h3>
<p>Se a taxa metabólica fosse proporcional à superfície, teríamos \( B\propto M^{2/3} \). Os dados de Kleiber (1932), de mamíferos e depois de muitos outros grupos, apontam para</p>
<div class="formula">\[ B\propto M^{3/4}\qquad(\text{em kcal/dia, } B\approx70\,M^{3/4},\ M \text{ em kg}). \]</div>
<p>Como \( S\propto M^{2/3} \), segue que \( B\propto S^{9/8} \). Em elasticidades: \( \eta(B,M)=0{,}75 \) (<b>inelástica</b>: 1% mais massa dá só 0,75% mais metabolismo) e \( \eta(B,S)=1{,}125 \) (elástica). A taxa por unidade de massa cai com o tamanho: \( B/M\propto M^{-1/4} \).</p>
<table>
<tr><th>Animal</th><th>\( M \) (kg)</th><th>\( B=70M^{3/4} \) (kcal/dia)</th><th>\( B/M \) (kcal/kg/dia)</th></tr>
<tr><td>camundongo</td><td>0,025</td><td>4,4</td><td>176</td></tr>
<tr><td>humano</td><td>70</td><td>1694</td><td>24</td></tr>
<tr><td>elefante</td><td>4000</td><td>35 208</td><td>8,8</td></tr>
</table>
<p>O elefante pesa 160 000 vezes mais que o camundongo e gasta apenas cerca de 8000 vezes mais energia. Compare as retas em log-log com expoentes 2/3 (superfície pura), 3/4 (Kleiber) e 1 (proporcional à massa):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["70*pow(x,2/3)","70*pow(x,3/4)","70*x"],"rotulos":["B ∝ M^(2/3)","B = 70·M^(3/4) (Kleiber)","B ∝ M"],"x":[0.01,5000],"escala":"loglog","escalas":true,"xl":"massa M (kg)","yl":"taxa metabólica B (kcal/dia)","info":"Em log-log, o expoente é a inclinação. Os dados reais seguem aproximadamente a reta de inclinação 3/4."}'></div>

<div class="atencao"><p><b>Rigor.</b> A lei de Kleiber é <i>empírica</i>: o expoente exato (2/3? 3/4?) ainda é debatido. West, Brown e Enquist (1997) deram uma explicação teórica baseada em redes ramificadas fractais de transporte (vasos, bronquíolos). Também não vale para células isoladas, e a "superfície" relevante para o metabolismo é a <i>interna</i> especializada (capilares, alvéolos, vilosidades), não a pele.</p></div>

<h3>Agora em R</h3>
<p>Vamos gerar dados sintéticos com expoente 3/4 e ruído e ver se a regressão log-log o recupera.</p>
<pre class="r">M &lt;- c(0.025, 70, 4000)
70 * M^0.75                       # B de camundongo, humano e elefante
70 * M^0.75 / M                   # B por kg: cai com o tamanho

set.seed(7)
M &lt;- 10^runif(40, -2, 3.5)                   # massas de 0,01 kg a ~3000 kg
B &lt;- 70 * M^0.75 * exp(rnorm(40, 0, 0.15))   # ruído multiplicativo
ajuste &lt;- lm(log(B) ~ log(M))
coef(ajuste)                                 # inclinação = expoente alométrico
confint(ajuste)["log(M)", ]                  # intervalo de confiança de 95%
plot(M, B, log = "xy", xlab = "M (kg)", ylab = "B (kcal/dia)")
abline(ajuste)</pre>
<p>Observe: a inclinação estimada fica perto de 0,75 e o intervalo de confiança a inclui. A figura log-log mostra os pontos ao redor de uma reta.</p>

<div class="quiz" data-correta="1">
  <p>Segundo a lei de Kleiber (\( B\propto M^{3/4} \)), se a massa de um animal for multiplicada por 16, a taxa metabólica total é multiplicada por:</p>
  <ol><li>8</li><li>12</li><li>16</li></ol>
  <div class="explica">\( 16^{3/4}=(16^{1/4})^3=2^3=8 \). Por unidade de massa, a taxa cai por \( 16^{-1/4}=1/2 \).</div>
</div>

<div class="sintese"><ul>
<li>Semelhança geométrica: \( S\propto L^2 \), \( V,M\propto L^3 \), \( S\propto M^{2/3} \).</li>
<li>Kleiber: \( B\propto M^{3/4} \) (empírica): \( \eta(B,M)=0{,}75 \); \( B/M\propto M^{-1/4} \).</li>
<li>Estime expoente alométrico com a inclinação da regressão \( \log B \) contra \( \log M \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-4',
      titulo: 'Polinômios e diferenças finitas',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Somas de funções potência aparecem quando uma grandeza tem várias contribuições: por exemplo, a energia gasta por um animal pode ter um termo constante (repouso), um linear (locomoção) e um quadrático (resistência do ar). Essas somas são os polinômios.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>polinômio de grau \( n \)</b> é \( f(x)=a_0+a_1x+\cdots+a_nx^n=\sum_{i=0}^{n}a_ix^i \), com \( a_n\neq0 \). Tem domínio \( \mathbb{R} \). Graus 0, 1 e 2 são a constante, a linear e a quadrática.</p></div>

<h3>Fatos úteis</h3>
<ul>
<li><b>Raízes:</b> um polinômio de grau \( n \) tem \( n \) raízes complexas (contadas com multiplicidade). Com coeficientes reais, as raízes complexas vêm em <b>pares conjugados</b>. Logo, grau ímpar tem ao menos uma raiz real; grau par pode não ter nenhuma.</li>
<li><b>Imagem:</b> grau ímpar: \( \mathrm{Im}=\mathbb{R} \). Grau par: limitado de um lado (tem máximo ou mínimo).</li>
<li>Para \( x \) grande, o termo de maior grau domina: \( f(x)\approx a_nx^n \) (a elasticidade tende a \( n \)).</li>
</ul>
<p>Exemplo: \( x^4-1 \) tem 4 raízes: \( 1,\,-1,\,i,\,-i \): duas reais e duas complexas conjugadas.</p>

<p>Mexa nos coeficientes de um cúbico e acompanhe raízes e formato:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"c0+c1*x+c2*x^2+c3*x^3","params":{"c0":[-5,5,0.5,0],"c1":[-5,5,0.5,-2],"c2":[-3,3,0.5,0],"c3":[-1,1,0.1,0.5]},"x":[-4,4],"y":[-15,15],"rotulos":["f(x) = c₀ + c₁x + c₂x² + c₃x³"],"info":"Com c₃ ≠ 0, o gráfico cruza o eixo x de 1 a 3 vezes: grau ímpar sempre tem raiz real."}'></div>

<h3>Diferenças finitas</h3>
<p>Para dados com \( x \) igualmente espaçados (de 1 em 1), a <b>diferença finita</b> é \( \Delta f(x)=f(x+1)-f(x) \). Para \( f(x)=c+bx+ax^2 \):</p>
\[ \Delta f(x)=2ax+a+b\ (\text{linear}),\qquad \Delta^2f(x)=2a\ (\text{constante}),\qquad \Delta^3f=0. \]
<p>Em geral, num polinômio de grau \( n \), a diferença de ordem \( n \) é constante e a de ordem \( n+1 \) é zero. Isso dá um <b>teste</b>: se a \( n \)-ésima diferença de uma tabela é constante, os dados seguem um polinômio de grau \( n \).</p>
<div class="exemplo"><h4>Descobrindo o grau</h4>
<p>\( x=0,\dots,5 \) e \( f=2,\ 4,\ 4,\ 2,\ -2,\ -8 \). Primeira diferença: \( 2,\,0,\,-2,\,-4,\,-6 \) (varia). Segunda: \( -2,\,-2,\,-2,\,-2 \) (constante). Grau 2, com \( 2a=-2\Rightarrow a=-1 \) (a função é \( 2+3x-x^2 \)).</p></div>
<div class="atencao"><p><b>Pegadinha:</b> com dados <i>ruidosos</i> as diferenças amplificam o ruído e nunca ficam exatamente constantes. O teste serve para dados exatos ou como guia grosseiro.</p></div>

<h3>Agora em R</h3>
<pre class="r">y &lt;- c(2, 4, 4, 2, -2, -8)
diff(y)                               # primeira diferença
diff(y, differences = 2)              # segunda: constante = 2a
x &lt;- 0:5
y3 &lt;- x^3
diff(y3, differences = 3)             # terceira diferença de um cúbico: constante (6)
polyroot(c(-1, 0, 0, 0, 1))           # raízes de x^4 - 1 (coeficientes crescentes)</pre>
<p>A segunda diferença é −2, −2, −2, −2 e a terceira de \( x^3 \) é 6 constante; \( x^4-1 \) tem raízes \( \pm1 \) e \( \pm i \) (as complexas aparecem como \( 0\pm1i \); valores como \( 10^{-17} \) são zero numérico).</p>

<div class="quiz" data-correta="2">
  <p>A segunda diferença de uma sequência é constante e igual a 6. O polinômio é de grau 2 com coeficiente \( a \) igual a:</p>
  <ol><li>6</li><li>3</li><li>12</li></ol>
  <div class="explica">\( \Delta^2f=2a=6\Rightarrow a=3 \).</div>
</div>

<div class="sintese"><ul>
<li>Polinômio de grau \( n \): \( n \) raízes complexas; as complexas vêm em pares conjugados.</li>
<li>\( \Delta f=f(x+1)-f(x) \); grau \( n \) ⇒ \( \Delta^nf \) constante, \( \Delta^{n+1}f=0 \).</li>
<li>R: <code>diff(y, differences = k)</code> e <code>polyroot()</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-5',
      titulo: 'Aplicação: fluxo de sangue em um vaso (lei de Poiseuille)',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Em um vaso parcialmente obstruído o sangue passa mais devagar, e o corpo sente o efeito. Quanto uma pequena redução do raio reduz o fluxo? A resposta é uma função potência com um expoente surpreendente.</p>

<div class="ideia"><p><b>Ideia central:</b> em um tubo cilíndrico de raio \( R \) e comprimento \( l \), com fluxo <b>laminar</b> e diferença de pressão \( \Delta p \), a velocidade a uma distância \( r \) do eixo é um polinômio de grau 2 em \( r \). A vazão total é proporcional a \( R^4 \).</p></div>

<h3>O perfil de velocidade</h3>
<p>O sangue tem atrito interno, a <b>viscosidade</b> \( \mu \) (em Pa·s = kg m⁻¹ s⁻¹; muitos textos usam \( \eta \); aqui reservamos \( \eta \) para a elasticidade). Junto à parede a velocidade é zero; é máxima no eixo. No regime laminar (todas as camadas se deslocam paralelas, como os tubos de um telescópio):</p>
<div class="formula">\[ v(r)=\frac{\Delta p}{4\mu l}\left(R^2-r^2\right)=v_{\max}\left(1-\frac{r^2}{R^2}\right),\qquad 0\le r\le R,\quad v_{\max}=\frac{\Delta p\,R^2}{4\mu l}. \]</div>
<p>É da forma \( a-br^2 \): uma parábola. Domínio biológico: \( 0\le r\le R \) (a fórmula, fora disso, daria velocidade negativa, sem sentido). Se a velocidade passa de um valor crítico (por exemplo, numa estenose), o fluxo vira <b>turbulento</b> e o modelo deixa de valer (é o som que o médico ouve).</p>

<div class="exemplo"><h4>Uma arteríola</h4>
<p>Valores aproximados: \( \mu=0{,}0035 \) Pa·s, \( l=0{,}01 \) m, \( R=50 \) µm \( =5\times10^{-5} \) m, \( \Delta p=500 \) Pa. Então \( v_{\max}=\dfrac{500\,(5\times10^{-5})^2}{4\cdot0{,}0035\cdot0{,}01}\approx8{,}9\times10^{-3} \) m/s \( =8{,}9 \) mm/s. A \( r=R/2 \), \( v=0{,}75\,v_{\max}\approx6{,}7 \) mm/s.</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":"max(0, vmax*(1-pow(x/R,2)))","params":{"vmax":[1,20,0.1,8.9],"R":[10,100,1,50]},"x":[-100,100],"y":[0,20],"xl":"posição r (µm; negativo = lado oposto)","yl":"velocidade v (mm/s)","rotulos":["v(r) = v_max·(1 − r²/R²)"],"info":"Perfil parabólico: máximo no centro, zero na parede (|r| = R)."}'></div>

<h3>A vazão e a quarta potência</h3>
<p>Somando a contribuição de todas as camadas (uma integral, capítulo 6), obtém-se a <b>vazão</b> (volume por tempo):</p>
\[ Q=\frac{\pi\,\Delta p\,R^{4}}{8\,\mu\,l}\qquad(\text{e a velocidade média é } v_{\max}/2). \]
<p>\( Q \) é uma função potência de \( R \) com \( n=4 \): <b>elasticidade 4</b>. Cada 1% de redução no raio reduz a vazão em cerca de 4%. Reduzir o raio em 10% multiplica a vazão por \( 0{,}9^4=0{,}656 \) (queda de 34%); em 20%, por \( 0{,}8^4=0{,}41 \) (queda de 59%). Para manter a mesma vazão com raio 20% menor, a pressão teria de subir \( 1/0{,}41\approx2{,}44 \) vezes: o coração trabalha muito mais. No exemplo, \( Q\approx3{,}5\times10^{-11} \) m³/s (35 nL/s).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"k*pow(x,4)","params":{"k":[0.5,5,0.1,1]},"x":[0.2,1.5],"derivada":0.8,"xl":"raio relativo R/R₀","yl":"vazão relativa Q","rotulos":["Q = k·R⁴"],"info":"A elasticidade da vazão em relação ao raio é 4 em qualquer ponto."}'></div>

<h3>Agora em R</h3>
<pre class="r">mu &lt;- 0.0035; l &lt;- 0.01; R &lt;- 5e-5; dp &lt;- 500   # SI: Pa s, m, m, Pa
vmax &lt;- dp * R^2 / (4 * mu * l)
vmax * 1000                                    # em mm/s
v &lt;- function(r) dp / (4 * mu * l) * (R^2 - r^2)
v(c(0, R / 2, R)) * 1000                       # centro, meio e parede (mm/s)

Q &lt;- pi * R^4 * dp / (8 * mu * l)
Q * 1e12                                       # em nL/s
pi * R^2 * vmax / 2                            # confere: área x velocidade média
Q2 &lt;- pi * (0.9 * R)^4 * dp / (8 * mu * l)       # raio 10% menor
Q2 / Q                                         # 0,9^4</pre>
<p>Observe: \( v_{\max}=8{,}93 \) mm/s, \( 6{,}70 \) mm/s a meio caminho e 0 na parede; \( Q\approx35 \) nL/s; a conferência \( \pi R^2 v_{\max}/2 \) dá o mesmo valor; e reduzir o raio em 10% leva a razão 0,656.</p>

<div class="quiz" data-correta="3">
  <p>Se a vasoconstrição reduz o raio de um vaso à metade (mantendo \( \Delta p \), \( \mu \) e \( l \)), a vazão fica:</p>
  <ol><li>metade</li><li>1/4</li><li>1/16</li></ol>
  <div class="explica">\( Q\propto R^4 \): \( (1/2)^4=1/16 \).</div>
</div>

<div class="sintese"><ul>
<li>\( v(r)=v_{\max}(1-r^2/R^2) \): polinômio de grau 2, válido em \( 0\le r\le R \) e em regime laminar.</li>
<li>\( Q=\pi\Delta pR^4/(8\mu l)\propto R^4 \): elasticidade 4 em relação ao raio.</li>
<li>Pequenas mudanças no raio têm grande efeito no fluxo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-6',
      titulo: 'A equação quadrática: Hardy–Weinberg',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Numa população em equilíbrio de Hardy–Weinberg, com dois alelos de frequências \( p \) e \( q=1-p \), a proporção de heterozigotos é \( H=2pq=2p(1-p) \). Você mede \( H=0{,}32 \) (por exemplo, por genotipagem). Quais as frequências alélicas? É preciso resolver uma equação do segundo grau.</p>

<div class="ideia"><p><b>Ideia central:</b> \( ax^2+bx+c=0 \) (\( a\neq0 \)) tem soluções \( x=\dfrac{-b\pm\sqrt{\Delta}}{2a} \), com o <b>discriminante</b> \( \Delta=b^2-4ac \). Se \( \Delta>0 \): duas raízes reais; \( \Delta=0 \): uma raiz dupla; \( \Delta\lt0 \): nenhuma real (duas complexas conjugadas).</p></div>

<h3>Da fórmula ao problema</h3>
<p>\( 2p(1-p)=H\Rightarrow 2p^2-2p+H=0\Rightarrow p^2-p+H/2=0 \), logo</p>
\[ p=\frac{1\pm\sqrt{1-2H}}{2}. \]
<div class="exemplo"><h4>\( H=0{,}32 \)</h4>
<p>\( 1-2H=0{,}36 \), \( \sqrt{0{,}36}=0{,}6 \): \( p=(1\pm0{,}6)/2=0{,}8 \) ou \( 0{,}2 \). As duas soluções são válidas e simétricas: \( p=0{,}2 \) e \( q=0{,}8 \), ou o contrário. A heterozigosidade, sozinha, não distingue qual alelo é o raro (\( 2\cdot0{,}2\cdot0{,}8=0{,}32 \)). Para saber qual é qual é preciso mais informação (por exemplo, contar os homozigotos).</p></div>

<h3>E se \( H \) for grande demais?</h3>
<p>\( \Delta=1-2H\ge0\iff H\le0{,}5 \). O máximo possível é \( H=0{,}5 \), em \( p=0{,}5 \) (raiz dupla). Se alguém reporta \( H=0{,}6 \), não existe \( p \) real: dados incompatíveis com a hipótese de Hardy–Weinberg com dois alelos. O discriminante negativo é uma <i>mensagem biológica</i>. Veja no gráfico: a curva \( 2p(1-p) \) nunca passa de 0,5. Mexa em \( h \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["2*x*(1-x)","h"],"rotulos":["H(p) = 2p(1 − p)","valor observado h"],"params":{"h":[0,0.6,0.01,0.32]},"x":[0,1],"y":[0,0.6],"xl":"frequência p","yl":"heterozigosidade H","info":"Onde a reta h cruza a curva estão as soluções: duas (h < 0,5), uma (h = 0,5) ou nenhuma (h > 0,5)."}'></div>

<p>O vértice da parábola \( ax^2+bx+c \) está em \( x=-b/(2a) \); aqui \( p=0{,}5 \), de onde vem o máximo \( H=0{,}5 \).</p>

<h3>Agora em R</h3>
<pre class="r">raizes_quad &lt;- function(a, b, c) {
  delta &lt;- b^2 - 4 * a * c
  if (delta &lt; 0) return(NA)                  # sem raiz real
  (-b + c(-1, 1) * sqrt(delta)) / (2 * a)
}
H &lt;- 0.32
raizes_quad(1, -1, H / 2)                     # p^2 - p + H/2 = 0
raizes_quad(1, -1, 0.6 / 2)                   # H = 0,6: sem solução real
Re(polyroot(c(H / 2, -1, 1)))                 # mesma coisa com polyroot
2 * 0.2 * 0.8                                 # confere</pre>
<p>As raízes saem 0,2 e 0,8; para \( H=0{,}6 \) a função devolve <code>NA</code>; <code>polyroot()</code> concorda (a ordem pode variar).</p>

<div class="quiz" data-correta="1">
  <p>Qual \( H \) dá raiz dupla em \( p^2-p+H/2=0 \)?</p>
  <ol><li>\( H=0{,}5 \)</li><li>\( H=0 \)</li><li>\( H=1 \)</li></ol>
  <div class="explica">\( \Delta=1-2H=0\Rightarrow H=0{,}5 \), com \( p=0{,}5 \): é o máximo de heterozigosidade.</div>
</div>

<div class="sintese"><ul>
<li>\( x=(-b\pm\sqrt{\Delta})/(2a) \), \( \Delta=b^2-4ac \): sinal de \( \Delta \) conta as raízes reais.</li>
<li>Hardy–Weinberg: \( p=(1\pm\sqrt{1-2H})/2 \); \( H\le0{,}5 \); as duas raízes são simétricas.</li>
<li>Vértice em \( -b/2a \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-7',
      titulo: 'A função exponencial',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Uma cultura de bactérias dobra a cada 30 minutos. Em 3 horas, quantas vezes cresceu? \( 2^6=64 \). Quando a variável está <b>no expoente</b>, o crescimento acelera de um jeito que nenhuma potência acompanha.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>função exponencial</b> é \( f(x)=a^{x} \), com base \( a>0 \), \( a\neq1 \). Domínio \( \mathbb{R} \); imagem \( (0,\infty) \). Se \( a>1 \), cresce; se \( 0\lt a\lt1 \), decai. Qualquer base se reescreve na base \( e\approx2{,}718 \): \( a^x=e^{x\ln a} \). Por isso se usa \( N(t)=N_0e^{kt} \).</p></div>

<h3>Por que \( e^{kt} \) é o "crescimento percentual constante"</h3>
<p>Em \( f(x)=N_0e^{kx} \), \( \ln f=\ln N_0+kx \): uma reta em escala semi-log. As medidas de sensibilidade ficam muito simples:</p>
<div class="formula">\[ \xi(x)=\frac{f'}{f}=k\ (\text{constante}),\qquad \eta(x)=x\,\xi=k\,x\ (\text{linear em } x). \]</div>
<ul>
<li><b>Semi-elasticidade constante</b> \( k \): a quantidade varia \( 100k\% \) por unidade de \( x \) (de tempo, normalmente), em qualquer momento. Essa é a definição do crescimento exponencial.</li>
<li><b>Elasticidade</b> \( kx \) cresce linearmente: "1% a mais de tempo" rende cada vez mais, porque o tempo decorrido é maior.</li>
<li>Para a base \( a \): \( k=\ln a \) (taxa instantânea) e \( \eta=x\ln a=\ln f(x) \) quando \( N_0=1 \).</li>
</ul>

<div class="exemplo"><h4>Bactéria que dobra a cada 0,5 h</h4>
<p>\( N(t)=N_02^{t/0{,}5}=N_0e^{kt} \) com \( k=\ln2/0{,}5=1{,}386 \) por hora: a cultura cresce 139% por hora em ritmo instantâneo, o que é um fator de \( e^{1{,}386}=4 \) a cada hora completa. Após 3 h: \( 4^3=64 \) vezes (1000 células viram 64 000). Observe a distinção: 100% por <i>meia hora</i> (um fator 2) é uma taxa composta por meia hora; \( k=1{,}386 \) é a taxa <i>instantânea</i> por hora.</p></div>

<p>Mexa em \( k \) (negativo = decaimento) e mude para escala semi-log: a curva vira reta. A elasticidade mostrada em \( x_0 \) é \( kx_0 \).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"N0*exp(k*x)","params":{"N0":[0.5,5,0.1,1],"k":[-0.5,0.8,0.02,0.3]},"x":[0,10],"escalas":true,"derivada":5,"xl":"tempo x","yl":"N(x)","rotulos":["N(x) = N₀·e^(kx)"],"info":"Semi-elasticidade = k (constante); elasticidade = k·x_0 (cresce com x)."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> "taxa de 100% por período" não significa \( k=1 \). Com período discreto, fator \( 1+p=2 \) (\( p=1 \)) equivale a \( k=\ln2=0{,}69 \). A relação é \( k=\ln(1+p) \): a taxa instantânea é menor que a taxa composta por período.</p></div>

<h3>Agora em R</h3>
<pre class="r">N0 &lt;- 1000
k &lt;- log(2) / 0.5                  # dobra a cada 0,5 h
k
t &lt;- 0:6
N0 * exp(k * t)                    # N nas horas 0 a 6
N0 * 2^(t / 0.5)                   # mesma coisa com a base 2
diff(log(N0 * exp(k * t)))         # semi-elasticidade: constante = k

op &lt;- par(mfrow = c(1, 2))
curve(N0 * exp(k * x), 0, 3, xlab = "tempo (h)", ylab = "N")
curve(N0 * exp(k * x), 0, 3, log = "y", xlab = "tempo (h)", ylab = "N (escala log)")
par(op)</pre>
<p>Os valores são 1000, 4000, 16 000, … (fator 4 por hora); <code>diff(log(...))</code> dá 1,386 em todas as horas; no gráfico da direita, a exponencial é uma reta.</p>

<div class="quiz" data-correta="2">
  <p>Uma substância decai como \( N(t)=N_0e^{-0{,}2t} \) (\( t \) em dias). Em cada dia, em ritmo instantâneo, ela diminui:</p>
  <ol><li>0,2 unidades</li><li>20% do valor atual</li><li>20% do valor inicial</li></ol>
  <div class="explica">\( \xi=-0{,}2 \): a variação <i>relativa</i> ao valor atual é −20% por dia, não uma quantidade fixa.</div>
</div>

<div class="sintese"><ul>
<li>\( a^x=e^{x\ln a} \); \( D=\mathbb{R} \), \( \mathrm{Im}=(0,\infty) \).</li>
<li>\( N=N_0e^{kx} \): \( \xi=k \) (constante), \( \eta=kx \); semi-log vira reta.</li>
<li>Taxa instantânea \( k=\ln(1+p) \) ≠ taxa composta por período \( p \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-8',
      titulo: 'Sequências aritmética e geométrica',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Uma célula se divide em duas, cada uma em outras duas, e assim por diante: 1, 2, 4, 8, 16… Já o número de dias de um experimento de coleta: 10, 20, 30, 40… Duas listas, dois comportamentos bem diferentes. São as sequências geométrica e aritmética: funções definidas só para \( x=0,1,2,\dots \)</p>

<div class="ideia"><p><b>Ideia central:</b> numa <b>sequência aritmética</b> soma-se sempre o mesmo valor \( d \): \( a_n=a_0+n\,d \) (função linear discreta). Numa <b>sequência geométrica</b> multiplica-se sempre pelo mesmo fator \( r \): \( a_n=a_0\,r^{n} \) (função exponencial discreta).</p></div>

<ul>
<li>Em uma sequência aritmética, cada termo é a <b>média aritmética</b> dos vizinhos: \( a_n=(a_{n-1}+a_{n+1})/2 \).</li>
<li>Em uma sequência geométrica, cada termo é a <b>média geométrica</b> dos vizinhos: \( a_n=\sqrt{a_{n-1}a_{n+1}} \).</li>
</ul>
<p>Compare as duas: mexa em \( r \) e \( d \).</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"G":"G*r","A":"A+d"},"params":{"r":[0.6,2,0.05,1.5],"d":[0,5,0.1,2]},"inicial":{"G":1,"A":1},"t":[0,12],"discreto":true,"xl":"n","rotulos":{"G":"geométrica: a₀·rⁿ","A":"aritmética: a₀ + n·d"}}'></div>

<h3>Exemplos</h3>
<div class="exemplo"><h4>Divisão celular</h4>
<p>Sem mortes, o número de células a cada geração é \( N(t)=2^{t} \): 1, 2, 4, …, 1024 (10 gerações), cerca de 16,8 milhões em 24 gerações. \( r=2 \).</p></div>
<div class="exemplo"><h4>Decaimento radioativo e meia-vida</h4>
<p>Meia-vida \( T_{1/2} \) é o tempo para a quantidade cair à metade: \( N(t)=N_0\,2^{-t/T_{1/2}} \). Para o carbono-14, \( T_{1/2}\approx5730 \) anos. Em 5730 anos resta 50%; em 11 460 anos, 25%. Após 2000 anos: \( 2^{-2000/5730}=0{,}785 \), ou seja, 78,5%. É uma sequência geométrica com \( r=1/2 \) por meia-vida.</p></div>
<div class="exemplo"><h4>Doses em ensaio biológico</h4>
<p>A resposta a uma droga muda com a <i>proporção</i> de aumento da dose (seção 3-10). Assim, as doses de um ensaio devem formar uma sequência <b>geométrica</b>: 10, 20, 40, 80 mg (\( r=2 \)), não 10, 20, 30, 40. Para cobrir de 1 a 100 mg em 5 doses: \( r^4=100\Rightarrow r=100^{1/4}=3{,}16 \): 1; 3,16; 10; 31,6; 100 mg (passos iguais em \( \log \)). O mesmo vale para escolher faixas etárias de animais experimentais.</p></div>

<h3>Agora em R</h3>
<pre class="r">n &lt;- 0:10
aritm &lt;- 1 + 2 * n                  # a0 = 1, d = 2
geom &lt;- 1 * 1.5^n                   # a0 = 1, r = 1,5
rbind(aritm, geom)[, 1:6]
all.equal(aritm[3], (aritm[2] + aritm[4]) / 2)   # média aritmética dos vizinhos
all.equal(geom[3], sqrt(geom[2] * geom[4]))      # média geométrica dos vizinhos

2^(0:10)                           # 1 2 4 ... 1024
100 * 2^(-2000 / 5730)             # % de carbono-14 restante após 2000 anos
10^seq(0, 2, length.out = 5)       # 5 doses geométricas entre 1 e 100 mg</pre>
<p>A aritmética cresce de 2 em 2 (1, 3, 5…), a geométrica multiplica por 1,5; os dois <code>all.equal</code> dão <code>TRUE</code>; o carbono-14 restante é 78,5% e as doses são 1; 3,16; 10; 31,6; 100.</p>

<div class="quiz" data-correta="3">
  <p>A sequência 3, 6, 12, 24, … é:</p>
  <ol><li>aritmética de razão 3</li><li>aritmética de diferença 3</li><li>geométrica de razão 2</li></ol>
  <div class="explica">Cada termo é o dobro do anterior: fator \( r=2 \). (As diferenças 3, 6, 12… não são constantes.)</div>
</div>

<div class="sintese"><ul>
<li>Aritmética: \( a_0+nd \) (linear); geométrica: \( a_0r^n \) (exponencial).</li>
<li>Termo = média aritmética (ou geométrica) dos vizinhos.</li>
<li>Meia-vida: \( N_02^{-t/T_{1/2}} \); doses de ensaios: sequência geométrica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-9',
      titulo: 'A função logarítmica',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Um bosque jovem tem sua biomassa crescendo 4,2% ao ano. Em quantos anos ela dobra? A incógnita está no expoente de \( 1{,}042^{n}=2 \). Para "descer" do expoente, precisamos da operação inversa da exponencial: o logaritmo.</p>

<div class="ideia"><p><b>Ideia central:</b> \( \log_a x \) é o <b>expoente</b> ao qual se eleva \( a \) para obter \( x \): \( \log_a x=y\iff a^{y}=x \). É a <b>inversa da exponencial</b>: domínio \( (0,\infty) \), imagem \( \mathbb{R} \). Com base \( e \), escrevemos \( \ln x \).</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":["exp(x)","log(x)","x"],"rotulos":["eˣ","ln x","y = x"],"x":[-3,5],"y":[-3,5],"info":"ln x e eˣ são espelhos na reta y = x: uma desfaz a outra."}'></div>

<h3>Propriedades</h3>
<ul>
<li>\( \log(xy)=\log x+\log y \) (produto vira soma) e \( \log(x/y)=\log x-\log y \).</li>
<li>\( \log(x^{k})=k\log x \) (potência vira produto): é o que permite "descer" o expoente.</li>
<li>Mudança de base: \( \log_a x=\dfrac{\ln x}{\ln a} \).</li>
<li>\( \log x\lt0 \) para \( 0\lt x\lt1 \); \( \log1=0 \).</li>
<li>Para \( p \) pequeno, \( \ln(1+p)\approx p \) (5% ⇒ \( \ln1{,}05=0{,}0488 \)): é a ponte entre taxa composta e taxa instantânea.</li>
</ul>

<h3>Elasticidade e semi-elasticidade</h3>
<p>Para \( f=\ln x \): \( f'=1/x \), logo \( \xi=\dfrac{1}{x\ln x} \), e</p>
<div class="formula">\[ \eta(x)=\frac{x\,f'}{f}=\frac{1}{\ln x}=\frac{1}{f(x)}. \]</div>
<p>A elasticidade diverge em \( x=1 \) (onde \( f=0 \)) e diminui para \( x \) grande: retornos decrescentes. Mova \( x_0 \) e confira \( \eta=1/\ln x_0 \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"log(x)","x":[0.2,10],"y":[-2,3],"derivada":2,"rotulos":["f(x) = ln x"],"info":"η = 1/ln x_0: em x₀ = 2, η ≈ 1,44; em x₀ = 10, η ≈ 0,43."}'></div>

<h3>Resolver equações exponenciais</h3>
<div class="exemplo"><h4>Biomassa do bosque</h4>
<p>Crescimento de 4,2% ao ano: \( V(t)=V_0(1{,}042)^t \). Após 10 anos: \( 1{,}042^{10}=1{,}509 \), ou seja, +51%. Tempo para dobrar: \( 1{,}042^n=2\Rightarrow n=\dfrac{\ln2}{\ln1{,}042}=\dfrac{0{,}693}{0{,}0411}\approx16{,}9 \) anos. Atalho (regra dos 70, boa para taxas pequenas): \( 70/4{,}2=16{,}7 \) anos.</p></div>

<h3>Agora em R</h3>
<pre class="r">log(100, base = 10); log10(1000); log2(8)    # logaritmos em várias bases
log(6); log(2) + log(3)                       # log do produto = soma dos logs
log(8^2); 2 * log(8)                          # log da potência
log(10, base = 2); log(10) / log(2)           # mudança de base

p &lt;- 0.042
(1 + p)^10                                    # fator em 10 anos
log(2) / log(1 + p)                           # tempo de duplicação
70 / (100 * p)                                # regra dos 70
log(1 + c(0.01, 0.05, 0.5, 1))                # ln(1+p) vs p: bom só para p pequeno</pre>
<p>Observe que \( \ln(1+p) \) é quase \( p \) para 1% e 5% (0,00995; 0,0488) mas se afasta para 50% (0,405) e 100% (0,693).</p>

<div class="quiz" data-correta="2">
  <p>Quanto vale \( \log_2 64 \)?</p>
  <ol><li>32</li><li>6</li><li>8</li></ol>
  <div class="explica">\( 2^6=64 \), então \( \log_2 64=6 \).</div>
</div>

<div class="sintese"><ul>
<li>\( \log_a x=y\iff a^y=x \); inversa da exponencial (\( D=(0,\infty) \), \( \mathrm{Im}=\mathbb{R} \)).</li>
<li>Produto → soma; potência → produto; \( \eta(\ln x)=1/\ln x \).</li>
<li>Tempo de duplicação: \( \ln2/\ln(1+p)\approx70/(100p) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-10',
      titulo: 'Escalas logarítmicas na biologia: Weber–Fechner, Stevens, pH, decibel',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Um som de 60 dB é "só" um pouco mais forte que um de 50 dB? Na verdade tem 10 vezes mais intensidade. Nossos sentidos, e muitos fenômenos biológicos, respondem à <i>proporção</i> de variação do estímulo, não à diferença absoluta.</p>

<div class="ideia"><p><b>Ideia central:</b> para medir sensação (ou resposta) em função de um estímulo \( I \) de escala muito ampla, usa-se frequentemente o <b>logaritmo</b>. Duas leis clássicas: <b>Weber–Fechner</b> \( \psi=k\ln(I/I_0) \) e a <b>potência de Stevens</b> \( \psi=kI^{a} \).</p></div>

<h3>Weber–Fechner</h3>
<p>Weber observou que a menor variação perceptível \( \Delta I \) é proporcional ao estímulo: \( \Delta I/I=\text{constante} \) (pesos: a diferença entre 10 g e 11 g é percebida como a entre 100 g e 110 g). Integrando (capítulo 6), Fechner obteve \( \psi=k\ln(I/I_0) \), com \( I_0 \) o limiar de detecção. Vale em faixas moderadas.</p>

<h3>Stevens e o caso-limite</h3>
<p>Stevens propôs \( \psi=kI^{a} \), com expoente que depende do estímulo (valores aproximados da literatura: sonoridade \( a\approx0{,}67 \); brilho \( a\approx0{,}33 \) a 0,5; choque elétrico \( a\approx3{,}5 \)). Para \( a\lt1 \) a sensação é "comprimida"; para \( a>1 \), "expandida". Quando \( a\to0 \), \( I^{a}=e^{a\ln I}\approx1+a\ln I \), e a forma normalizada \( (I^a-1)/a \) tende a \( \ln I \): <b>Fechner é o caso-limite de Stevens</b>. Mexa em \( a \) e veja a curva laranja colapsar sobre \( \ln I \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["(pow(x,a)-1)/a","log(x)"],"rotulos":["(Iᵃ − 1)/a (Stevens normalizada)","ln I (Weber–Fechner)"],"params":{"a":[0.01,1,0.01,0.5]},"x":[0.2,10],"y":[-3,6],"xl":"intensidade I","yl":"sensação ψ","info":"Quanto menor a, mais a curva de Stevens se aproxima do logaritmo."}'></div>

<h3>Onde as escalas log aparecem</h3>
<div class="exemplo"><h4>pH</h4>
<p>\( \mathrm{pH}=-\log_{10}[\mathrm{H^+}] \) (concentração em mol/L). Sangue arterial: \( [\mathrm{H^+}]\approx4\times10^{-8} \) mol/L ⇒ \( \mathrm{pH}\approx7{,}4 \). Suco gástrico: \( 10^{-2} \) ⇒ \( \mathrm{pH}=2 \). Cada unidade de pH é um fator 10: o estômago é \( 10^{-2}/(4\times10^{-8})=250\,000 \) vezes mais ácido que o sangue. (Atenção: é \( \log_{10} \), não \( \ln \).)</p></div>
<div class="exemplo"><h4>Decibel</h4>
<p>\( L=10\log_{10}(I/I_0) \) dB. Dobrar a intensidade soma \( 10\log_{10}2=3{,}01 \) dB; multiplicar por 10 soma 10 dB.</p></div>
<div class="exemplo"><h4>Tom musical</h4>
<p>As frequências 110, 220 e 440 Hz soam como intervalos iguais (oitavas), embora as diferenças absolutas sejam 110 e 220 Hz. Percebemos o <i>logaritmo</i> da frequência; 220 é a média geométrica de 110 e 440.</p></div>
<div class="exemplo"><h4>Brilho estelar</h4>
<p>A magnitude aparente é \( m=c-2{,}5\log_{10}I \): uma diferença de 5 magnitudes é um fator 100 em brilho. Sirius (\( m\approx-1{,}46 \)) e Vega (\( m\approx0{,}03 \)) diferem por 1,49 magnitudes: \( 10^{0{,}4\times1{,}49}\approx3{,}9 \) vezes.</p></div>
<div class="exemplo"><h4>Dose-resposta</h4>
<p>Aumentar 5 mg a uma dose de 10 mg (+50%) muda muito a resposta; aumentar 5 mg a uma de 100 mg (+5%) quase nada. Como o que importa é a proporção, modela-se a resposta como linear em \( \log(\text{dose}) \) e escolhem-se doses em sequência geométrica (seção 3-8).</p></div>
<div class="exemplo"><h4>Lei de Hick (tempo de escolha)</h4>
<p>O tempo de reação para escolher entre \( n \) alternativas equiprováveis cresce com \( \log_2(n+1) \): \( \mathrm{TR}=a+b\log_2(n+1) \), onde \( \log_2 \) mede bits de incerteza. Valores ilustrativos (\( a=0{,}2 \) s, \( b=0{,}15 \) s/bit): dobrar o número de alternativas (mais um bit) soma 0,15 s ao tempo.</p></div>

<h3>Agora em R</h3>
<pre class="r">pH &lt;- function(H) -log10(H)
pH(c(plasma = 4e-8, gastrico = 1e-2))      # pH aproximado de cada fluido
1e-2 / 4e-8                                # razão de acidez estômago/sangue
10 * log10(2)                              # dobrar intensidade = +3 dB
2.5 * log10(100)                           # fator 100 em brilho = 5 magnitudes
10^(0.4 * 1.49)                            # Sirius vs Vega
sqrt(110 * 440)                            # média geométrica: 220 Hz
n &lt;- c(1, 3, 7, 15)
0.2 + 0.15 * log2(n + 1)                   # Hick: soma 0,15 s por duplicação</pre>
<p>O pH sai 7,40 e 2,00; a razão de acidez, 250 000; dobrar intensidade soma 3,01 dB; a média geométrica é 220; e o tempo de Hick vai de 0,35 a 0,80 s em passos de 0,15.</p>

<div class="quiz" data-correta="1">
  <p>Uma solução A tem pH 3 e uma B tem pH 5. A concentração de \( \mathrm{H^+} \) em A é:</p>
  <ol><li>100 vezes a de B</li><li>2 vezes a de B</li><li>1/100 da de B</li></ol>
  <div class="explica">\( [\mathrm{H^+}]=10^{-\mathrm{pH}} \): \( 10^{-3}/10^{-5}=100 \).</div>
</div>

<div class="sintese"><ul>
<li>Weber–Fechner: \( \psi=k\ln(I/I_0) \); Stevens: \( \psi=kI^a \); \( a\to0 \) dá Fechner.</li>
<li>pH, dB, magnitude estelar, oitavas e dose-resposta são escalas logarítmicas.</li>
<li>Variação de 1 unidade na escala log = fator multiplicativo constante.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-11',
      titulo: 'Régua de cálculo: somar logaritmos para multiplicar',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Antes das calculadoras, engenheiros e biólogos multiplicavam números com uma régua de madeira. Ela mostra, de forma palpável, que logaritmo transforma produto em soma.</p>

<div class="ideia"><p><b>Ideia central:</b> numa régua de cálculo, a posição do número \( x \) é proporcional a \( \log_{10}x \). Deslizar uma escala sobre a outra <b>soma comprimentos</b>, e somar logaritmos é multiplicar números: \( \log a+\log b=\log(ab) \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 620 150" width="620" style="max-width:100%">
  <line x1="40" y1="50" x2="460" y2="50" style="stroke:var(--c1);stroke-width:1.5"/>
  <line x1="40.0" y1="44" x2="40.0" y2="56" style="stroke:var(--c1)"/><text x="40.0" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">1</text>
  <line x1="166.4" y1="44" x2="166.4" y2="56" style="stroke:var(--c1)"/><text x="166.4" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">2</text>
  <line x1="240.4" y1="44" x2="240.4" y2="56" style="stroke:var(--c1)"/><text x="240.4" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">3</text>
  <line x1="292.9" y1="44" x2="292.9" y2="56" style="stroke:var(--c1)"/><text x="292.9" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">4</text>
  <line x1="333.6" y1="44" x2="333.6" y2="56" style="stroke:var(--c1)"/><text x="333.6" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">5</text>
  <line x1="366.8" y1="44" x2="366.8" y2="56" style="stroke:var(--c1)"/><text x="366.8" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">6</text>
  <line x1="394.9" y1="44" x2="394.9" y2="56" style="stroke:var(--c1)"/><text x="394.9" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">7</text>
  <line x1="419.3" y1="44" x2="419.3" y2="56" style="stroke:var(--c1)"/><text x="419.3" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">8</text>
  <line x1="440.8" y1="44" x2="440.8" y2="56" style="stroke:var(--c1)"/><text x="440.8" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">9</text>
  <line x1="460.0" y1="44" x2="460.0" y2="56" style="stroke:var(--c1)"/><text x="460.0" y="40" style="fill:var(--c1);font-size:11px;text-anchor:middle">10</text>
  <line x1="166.4325981788721" y1="80" x2="586.4325981788721" y2="80" style="stroke:var(--c2);stroke-width:1.5"/>
  <line x1="166.4" y1="74" x2="166.4" y2="86" style="stroke:var(--c2)"/><text x="166.4" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">1</text>
  <line x1="292.9" y1="74" x2="292.9" y2="86" style="stroke:var(--c2)"/><text x="292.9" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">2</text>
  <line x1="366.8" y1="74" x2="366.8" y2="86" style="stroke:var(--c2)"/><text x="366.8" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">3</text>
  <line x1="419.3" y1="74" x2="419.3" y2="86" style="stroke:var(--c2)"/><text x="419.3" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">4</text>
  <line x1="460.0" y1="74" x2="460.0" y2="86" style="stroke:var(--c2)"/><text x="460.0" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">5</text>
  <line x1="493.3" y1="74" x2="493.3" y2="86" style="stroke:var(--c2)"/><text x="493.3" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">6</text>
  <line x1="521.4" y1="74" x2="521.4" y2="86" style="stroke:var(--c2)"/><text x="521.4" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">7</text>
  <line x1="545.7" y1="74" x2="545.7" y2="86" style="stroke:var(--c2)"/><text x="545.7" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">8</text>
  <line x1="567.2" y1="74" x2="567.2" y2="86" style="stroke:var(--c2)"/><text x="567.2" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">9</text>
  <line x1="586.4" y1="74" x2="586.4" y2="86" style="stroke:var(--c2)"/><text x="586.4" y="100" style="fill:var(--c2);font-size:11px;text-anchor:middle">10</text>
  <line x1="366.8" y1="30" x2="366.8" y2="100" style="stroke:var(--c4);stroke-width:2"/>
  <text x="310" y="130" style="fill:currentColor;font-size:12px;text-anchor:middle">o 3 da escala móvel (laranja) fica sob o 6 da escala fixa (azul): 2 × 3 = 6</text>
</svg>
<figcaption>Régua de cálculo: alinhar o 1 da escala móvel com o 2 da fixa; o 3 da móvel cai sobre o 6 da fixa.</figcaption>
</figure>

<p>Inventada por William Oughtred em 1622, a partir das tábuas de logaritmos de John Napier (1614), foi a calculadora do cientista por mais de 300 anos. Repare que os espaços entre 1 e 2 são maiores que entre 9 e 10: a escala é logarítmica, não linear (\( \log2=0{,}301 \) ocupa 30% do comprimento; \( \log3-\log2=0{,}176 \) só 17,6%).</p>

<div class="exemplo"><h4>\( 2\times3 \)</h4>
<p>\( \log2=0{,}301 \) e \( \log3=0{,}477 \); a soma \( 0{,}778 \) é \( \log6 \). A régua faz essa soma "com os olhos".</p></div>

<h3>Agora em R</h3>
<pre class="r">a &lt;- 2; b &lt;- 3
log10(a) + log10(b)          # soma dos logs
log10(a * b)                 # log do produto: igual
10^(log10(a) + log10(b))     # voltar do log: o produto
x &lt;- c(1.5, 4.7, 8.2)
10^sum(log10(x))             # produto de vários números via soma de logs
prod(x)</pre>
<p>As quatro formas coincidem: 6 e 57,8. Hoje o mesmo truque evita estouro numérico ao multiplicar muitos números pequenos (por exemplo, verossimilhanças): somam-se logs.</p>

<div class="quiz" data-correta="2">
  <p>Para multiplicar 4 por 5 numa régua de cálculo, somamos:</p>
  <ol><li>4 e 5</li><li>\( \log4 \) e \( \log5 \)</li><li>\( 4^5 \)</li></ol>
  <div class="explica">\( \log4+\log5=\log20 \).</div>
</div>

<div class="sintese"><ul>
<li>Posição na régua ∝ \( \log x \); somar posições = multiplicar números.</li>
<li>\( \log(ab)=\log a+\log b \): a propriedade que sustenta as escalas log.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-12',
      titulo: 'Coordenadas polares e espirais',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Conchas de moluscos, amonites, sementes de girassol: a natureza adora espirais. Para descrevê-las, o plano cartesiano é desajeitado; é melhor dar a distância ao centro e o ângulo.</p>

<div class="ideia"><p><b>Ideia central:</b> em <b>coordenadas polares</b>, um ponto é \( (r,\theta) \): distância \( r \) à origem e ângulo \( \theta \) (em radianos) com o eixo \( x \). A conversão é \( x=r\cos\theta \), \( y=r\sin\theta \). Uma curva \( r=f(\theta) \) é uma <b>espiral</b> quando \( f \) é crescente.</p></div>

<h3>As duas espirais clássicas</h3>
<ul>
<li><b>Espiral de Arquimedes</b>: \( r=a\theta+b \) (\( a>0 \)). \( r \) é <i>linear</i> em \( \theta \): as voltas ficam igualmente espaçadas.</li>
<li><b>Espiral logarítmica</b>: \( r=a\,q^{\theta} \) (\( a>0 \), \( q>1 \)). \( r \) é <i>exponencial</i> em \( \theta \): cada volta é uma cópia ampliada da anterior (autossemelhança); o raio é multiplicado por \( W=q^{2\pi} \) a cada volta completa.</li>
</ul>
<figure class="diagrama">
<svg viewBox="0 0 560 250" width="560" style="max-width:100%">
  <g style="stroke:var(--muted)"><line x1="20" y1="125" x2="260" y2="125"/><line x1="140" y1="10" x2="140" y2="240"/><line x1="300" y1="125" x2="540" y2="125"/><line x1="420" y1="10" x2="420" y2="240"/></g>
  <polyline points="140.0,125.0 140.4,125.0 140.7,124.9 141.1,124.8 141.5,124.6 141.8,124.4 142.1,124.2 142.4,123.9 142.6,123.5 142.9,123.2 143.0,122.8 143.2,122.4 143.3,121.9 143.4,121.4 143.4,120.9 143.3,120.4 143.2,119.9 143.1,119.4 142.9,118.9 142.6,118.3 142.3,117.8 142.0,117.3 141.6,116.9 141.1,116.4 140.6,116.0 140.0,115.6 139.4,115.2 138.7,114.9 138.0,114.6 137.3,114.4 136.5,114.2 135.7,114.1 134.9,114.1 134.0,114.1 133.1,114.2 132.2,114.3 131.3,114.5 130.5,114.8 129.6,115.2 128.7,115.6 127.8,116.1 126.9,116.7 126.1,117.4 125.3,118.1 124.6,118.9 123.9,119.8 123.2,120.7 122.6,121.7 122.0,122.7 121.6,123.8 121.2,125.0 120.8,126.2 120.6,127.5 120.4,128.7 120.3,130.1 120.3,131.4 120.4,132.8 120.6,134.1 120.8,135.5 121.2,136.9 121.7,138.3 122.3,139.7 123.0,141.0 123.7,142.3 124.6,143.6 125.6,144.8 126.7,146.0 127.8,147.1 129.1,148.2 130.4,149.2 131.8,150.1 133.3,150.9 134.9,151.7 136.6,152.3 138.2,152.8 140.0,153.3 141.8,153.6 143.6,153.8 145.5,153.9 147.4,153.8 149.3,153.7 151.2,153.4 153.2,153.0 155.1,152.4 157.0,151.7 158.8,150.9 160.7,150.0 162.5,148.9 164.2,147.7 165.9,146.4 167.4,144.9 169.0,143.4 170.4,141.7 171.7,139.9 172.9,138.0 174.1,136.1 175.1,134.0 175.9,131.9 176.7,129.6 177.2,127.3 177.7,125.0 178.0,122.6 178.1,120.2 178.1,117.7 178.0,115.2 177.6,112.8 177.2,110.3 176.5,107.8 175.7,105.4 174.7,103.0 173.5,100.6 172.2,98.3 170.8,96.1 169.2,93.9 167.4,91.9 165.5,89.9 163.4,88.1 161.2,86.3 158.9,84.7 156.5,83.3 154.0,82.0 151.3,80.8 148.6,79.8 145.8,79.0 142.9,78.3 140.0,77.9 137.0,77.6 134.0,77.5 131.0,77.6 127.9,77.9 124.9,78.4 121.8,79.1 118.8,80.0 115.8,81.1 112.9,82.3 110.1,83.8 107.3,85.5 104.6,87.4 102.1,89.4 99.6,91.6 97.3,94.0 95.1,96.5 93.1,99.2 91.2,102.0 89.5,105.0 88.0,108.1 86.7,111.3 85.6,114.6 84.6,118.0 83.9,121.5 83.5,125.0 83.2,128.6 83.1,132.2 83.3,135.8 83.8,139.4 84.4,143.1 85.3,146.6 86.4,150.2 87.8,153.7 89.4,157.1 91.2,160.5 93.2,163.7 95.5,166.8 97.9,169.8 100.6,172.6 103.4,175.3 106.5,177.8 109.7,180.2 113.0,182.3 116.5,184.2 120.2,186.0 124.0,187.4 127.8,188.7 131.8,189.7 135.9,190.5 140.0,191.0 144.2,191.2 148.4,191.2 152.6,190.9 156.8,190.4 161.0,189.5 165.1,188.4 169.2,187.1 173.2,185.5 177.2,183.6 181.0,181.4 184.7,179.0 188.3,176.4 191.7,173.5 194.9,170.4 197.9,167.1 200.8,163.6 203.4,159.9 205.8,156.0 208.0,151.9 209.9,147.7 211.6,143.4 213.0,138.9 214.1,134.4 214.9,129.7 215.4,125.0 215.6,120.2 215.6,115.5 215.2,110.7 214.5,105.9 213.5,101.1 212.2,96.4 210.6,91.8 208.7,87.2 206.5,82.8 204.0,78.5 201.3,74.3 198.3,70.3 195.0,66.5 191.4,62.8 187.6,59.4 183.6,56.2 179.4,53.3 175.0,50.6 170.4,48.2 165.6,46.1 160.7,44.3 155.7,42.8 150.5,41.6 145.3,40.7 140.0,40.2 134.7,40.0 129.3,40.1 123.9,40.6 118.5,41.4 113.2,42.5 107.9,44.0 102.8,45.9 97.7,48.0 92.7,50.5 87.9,53.3 83.3,56.4 78.8,59.9 74.6,63.6 70.6,67.6 66.8,71.8 63.3,76.3 60.1,81.0 57.1,86.0 54.5,91.1 52.2,96.5 50.2,101.9 48.5,107.6 47.2,113.3 46.3,119.1 45.8,125.0 45.6,130.9 45.7,136.9 46.3,142.9 47.3,148.8 48.6,154.7 50.3,160.5 52.3,166.3 54.8,171.9 57.6,177.3 60.7,182.6 64.2,187.7 68.0,192.6 72.1,197.3 76.6,201.7 81.3,205.8 86.3,209.7 91.5,213.2 97.0,216.4 102.7,219.3 108.5,221.8 114.6,224.0 120.8,225.7 127.1,227.1 133.5,228.1 140.0,228.7 146.5,228.8 153.1,228.6 159.6,227.9 166.2,226.9 172.6,225.4 179.0,223.5 185.3,221.2 191.4,218.5 197.4,215.4 203.2,211.9 208.7,208.1 214.1,203.9 219.1,199.3 223.9,194.4 228.4,189.3 232.6,183.8 236.5,178.0 239.9,172.0 243.1,165.8 245.8,159.4 248.1,152.8 250.0,146.0 251.5,139.1 252.5,132.1 253.1,125.0" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <polyline points="427.0,125.0 427.1,124.6 427.1,124.3 427.1,123.9 427.1,123.5 427.1,123.1 427.0,122.7 427.0,122.3 426.9,121.9 426.8,121.6 426.6,121.2 426.5,120.8 426.3,120.4 426.1,120.0 425.9,119.7 425.7,119.3 425.4,119.0 425.1,118.6 424.8,118.3 424.5,118.0 424.2,117.7 423.8,117.4 423.5,117.2 423.1,116.9 422.7,116.7 422.3,116.5 421.8,116.3 421.4,116.2 420.9,116.0 420.5,115.9 420.0,115.8 419.5,115.7 419.0,115.7 418.5,115.7 418.0,115.7 417.5,115.7 417.0,115.8 416.5,115.8 416.0,116.0 415.5,116.1 415.0,116.3 414.5,116.5 414.0,116.7 413.5,117.0 413.0,117.2 412.5,117.5 412.1,117.9 411.7,118.2 411.2,118.6 410.8,119.0 410.4,119.5 410.1,119.9 409.7,120.4 409.4,120.9 409.1,121.5 408.8,122.0 408.6,122.6 408.4,123.2 408.2,123.8 408.0,124.4 407.9,125.0 407.8,125.6 407.8,126.3 407.7,126.9 407.7,127.6 407.8,128.3 407.9,128.9 408.0,129.6 408.1,130.3 408.3,131.0 408.5,131.6 408.8,132.3 409.1,132.9 409.4,133.6 409.8,134.2 410.2,134.8 410.6,135.4 411.1,136.0 411.6,136.5 412.2,137.1 412.7,137.6 413.4,138.0 414.0,138.5 414.7,138.9 415.4,139.3 416.1,139.7 416.8,140.0 417.6,140.3 418.4,140.5 419.2,140.7 420.0,140.9 420.8,141.0 421.7,141.1 422.6,141.1 423.4,141.1 424.3,141.1 425.2,141.0 426.1,140.8 427.0,140.6 427.8,140.4 428.7,140.1 429.6,139.7 430.4,139.3 431.3,138.9 432.1,138.4 432.9,137.9 433.7,137.3 434.4,136.7 435.1,136.0 435.8,135.3 436.5,134.5 437.1,133.7 437.7,132.9 438.3,132.0 438.8,131.1 439.3,130.2 439.7,129.2 440.1,128.2 440.4,127.1 440.7,126.1 440.9,125.0 441.0,123.9 441.1,122.8 441.2,121.6 441.2,120.5 441.1,119.3 441.0,118.2 440.8,117.0 440.5,115.9 440.2,114.7 439.8,113.6 439.4,112.4 438.8,111.3 438.3,110.2 437.6,109.1 436.9,108.1 436.2,107.0 435.3,106.1 434.5,105.1 433.5,104.2 432.5,103.3 431.5,102.5 430.4,101.7 429.2,101.0 428.0,100.3 426.8,99.7 425.5,99.1 424.2,98.6 422.8,98.2 421.4,97.8 420.0,97.6 418.6,97.3 417.1,97.2 415.6,97.1 414.1,97.2 412.6,97.3 411.0,97.4 409.5,97.7 408.0,98.0 406.5,98.5 405.0,99.0 403.5,99.6 402.0,100.2 400.6,101.0 399.1,101.8 397.8,102.8 396.4,103.8 395.1,104.8 393.8,106.0 392.6,107.2 391.5,108.5 390.4,109.9 389.4,111.4 388.4,112.9 387.5,114.4 386.7,116.1 386.0,117.8 385.3,119.5 384.8,121.3 384.3,123.1 383.9,125.0 383.7,126.9 383.5,128.8 383.4,130.8 383.4,132.8 383.5,134.8 383.8,136.8 384.1,138.8 384.6,140.8 385.1,142.8 385.8,144.8 386.6,146.7 387.5,148.6 388.4,150.6 389.6,152.4 390.8,154.2 392.1,156.0 393.5,157.7 395.0,159.4 396.6,161.0 398.4,162.5 400.2,163.9 402.1,165.3 404.1,166.5 406.1,167.7 408.3,168.7 410.5,169.7 412.8,170.6 415.1,171.3 417.5,171.9 420.0,172.4 422.5,172.8 425.0,173.0 427.6,173.1 430.2,173.1 432.8,172.9 435.5,172.6 438.1,172.2 440.7,171.6 443.4,170.8 446.0,170.0 448.5,168.9 451.1,167.8 453.6,166.5 456.0,165.0 458.4,163.4 460.8,161.7 463.0,159.8 465.2,157.8 467.3,155.7 469.3,153.4 471.1,151.1 472.9,148.6 474.6,145.9 476.1,143.2 477.5,140.4 478.8,137.5 479.9,134.5 480.8,131.4 481.6,128.2 482.3,125.0 482.8,121.7 483.1,118.4 483.2,115.0 483.2,111.6 483.0,108.1 482.6,104.7 482.0,101.2 481.2,97.7 480.2,94.3 479.1,90.9 477.8,87.5 476.2,84.2 474.5,80.9 472.6,77.6 470.5,74.5 468.2,71.4 465.8,68.5 463.1,65.6 460.3,62.9 457.4,60.3 454.2,57.8 451.0,55.5 447.5,53.3 444.0,51.3 440.2,49.4 436.4,47.8 432.5,46.3 428.4,45.0 424.2,44.0 420.0,43.1 415.7,42.5 411.3,42.1 406.8,41.9 402.3,41.9 397.8,42.2 393.3,42.8 388.7,43.5 384.2,44.6 379.7,45.8 375.2,47.3 370.7,49.1 366.3,51.1 362.0,53.4 357.8,55.9 353.6,58.6 349.6,61.6 345.7,64.9 342.0,68.3 338.4,72.0 334.9,75.9 331.7,80.0 328.6,84.3 325.8,88.8 323.1,93.5 320.7,98.4 318.5,103.4 316.6,108.6 314.9,114.0 313.5,119.4 312.4,125.0" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <g style="fill:currentColor;font-size:12px;text-anchor:middle"><text x="140" y="246">Arquimedes: r = 0,5·θ</text><text x="420" y="246">logarítmica: r = 1,19^θ</text></g>
</svg>
<figcaption>Esquerda: espaçamento constante entre voltas. Direita: espaçamento que cresce geometricamente.</figcaption>
</figure>

<div class="exemplo"><h4>Concha de crescimento logarítmico</h4>
<p>Uma concha cujo raio triplica a cada volta tem \( W=3 \), logo \( q=3^{1/(2\pi)}=e^{\ln3/(2\pi)}\approx1{,}19 \). Como uma concha cresce sem mudar de forma, é a espiral logarítmica que a descreve (nautiloides e muitos moluscos se aproximam dela). A relação entre \( r \) e \( \theta \) é exponencial, e a elasticidade do raio em relação ao ângulo cresce com \( \theta \): \( \eta=\theta\ln q \).</p></div>

<h3>Outras curvas polares</h3>
<ul>
<li><b>Cardioide</b>: \( r=a(1+\cos\theta) \) (forma de coração).</li>
<li><b>Rosa</b> (pétalas): \( r=a|\sin(k\theta)| \); \( k \) controla o número de pétalas.</li>
<li><b>Elipse</b> com foco na origem: \( r(\theta)=\dfrac{a(1-e^2)}{1+e\cos\theta} \), com \( a \) o semieixo maior e \( e \) a excentricidade. Se \( e\ll1 \), \( r\approx a \): quase um círculo, pois o semieixo menor é \( b=a\sqrt{1-e^2}\approx a \). Terra: \( e\approx0{,}017 \) (\( b/a=0{,}9999 \)); Mercúrio: \( e\approx0{,}206 \) (\( b/a=0{,}979 \)).</li>
</ul>

<h3>Agora em R</h3>
<pre class="r">theta &lt;- seq(0, 6 * pi, length.out = 600)
r &lt;- 1.19^theta                                  # espiral logarítmica
plot(r * cos(theta), r * sin(theta), type = "l", asp = 1, xlab = "x", ylab = "y")
q &lt;- 3^(1 / (2 * pi))
q                                                # ≈ 1,19
1.19^(2 * pi)                                    # fator de crescimento por volta

th &lt;- seq(0, 2 * pi, length.out = 400)
rc &lt;- 2 * (1 + cos(th))                          # cardioide
plot(rc * cos(th), rc * sin(th), type = "l", asp = 1, xlab = "x", ylab = "y")
e &lt;- c(Venus = 0.0068, Terra = 0.0167, Mercurio = 0.206)
sqrt(1 - e^2)                                    # razão b/a (1 = círculo perfeito)</pre>
<p>Com \( q=1{,}19 \) o fator por volta dá cerca de 2,98 (≈ 3). A razão \( b/a \) fica 0,99998, 0,99986 e 0,979: as órbitas de Vênus e da Terra são praticamente circulares.</p>

<div class="quiz" data-correta="3">
  <p>Uma concha com \( W=4 \) (raio quadruplica a cada volta) tem \( q \) igual a:</p>
  <ol><li>\( 4 \)</li><li>\( 4/(2\pi) \)</li><li>\( 4^{1/(2\pi)}\approx1{,}25 \)</li></ol>
  <div class="explica">\( q^{2\pi}=4\Rightarrow q=4^{1/(2\pi)}=e^{\ln4/(2\pi)}=e^{0{,}2206}\approx1{,}25 \).</div>
</div>

<div class="sintese"><ul>
<li>Polares: \( x=r\cos\theta \), \( y=r\sin\theta \).</li>
<li>Arquimedes: \( r \) linear em \( \theta \). Logarítmica: \( r=aq^{\theta} \), fator \( q^{2\pi} \) por volta.</li>
<li>Elipse com \( e\ll1 \) ≈ círculo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-13',
      titulo: 'Ajuste de curva: qual família? Retas em escalas diferentes',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Chegou o momento de usar o que aprendemos: dados à mão, e a pergunta "que função os descreve?". Cada família que vimos vira <b>reta</b> em uma escala específica. Olhar em qual escala os pontos se alinham indica a família.</p>

<div class="ideia"><p><b>Ideia central:</b> escolha a família pela escala em que os dados ficam retos: linear–linear (\( y=ax+b \)), semi-log (\( \ln y \) contra \( x \): exponencial), log-log (\( \ln y \) contra \( \ln x \): potência), ou \( x \) em log (\( y=a+b\ln x \): logarítmica).</p></div>

<table>
<tr><th>Família</th><th>Equação</th><th>Vira reta em…</th><th>Intercepto e inclinação</th></tr>
<tr><td>Linear</td><td>\( y=ax+b \)</td><td>\( y \) × \( x \)</td><td>\( b \) e \( a \)</td></tr>
<tr><td>Exponencial</td><td>\( y=A\,e^{kx} \)</td><td>\( \ln y \) × \( x \)</td><td>\( \ln A \) e \( k \)</td></tr>
<tr><td>Potência</td><td>\( y=A\,x^{n} \)</td><td>\( \ln y \) × \( \ln x \)</td><td>\( \ln A \) e \( n \)</td></tr>
<tr><td>Logarítmica</td><td>\( y=a+b\ln x \)</td><td>\( y \) × \( \ln x \)</td><td>\( a \) e \( b \)</td></tr>
</table>
<p>Isso conecta tudo: a inclinação em log-log é a <b>elasticidade</b> (constante) da potência; a inclinação em semi-log é a <b>semi-elasticidade</b> (constante) da exponencial. Exemplo de quando prevalece a escolha biológica: decaimento de concentração (exponencial, seção 2-13), relações de tamanho (potência, seções 3-2 e 3-3).</p>

<div class="atencao"><p><b>Cuidado:</b> compare ajustes pelo \( R^2 \) <i>apenas</i> entre modelos com a <b>mesma variável resposta</b> (por exemplo, \( \ln y \) em ambos). Comparar o \( R^2 \) de \( y \) contra \( x \) com o de \( \ln y \) contra \( x \) não vale, pois a variância total é de grandezas diferentes. E nunca extrapole muito além dos dados.</p></div>

<h3>Agora em R</h3>
<p>Dados simulados de uma relação de potência com ruído pequeno (\( n=0{,}6 \), \( A=4 \)). Qual escala deixa os pontos mais retos?</p>
<pre class="r">set.seed(3)
x &lt;- c(1, 2, 3, 5, 8, 12, 20)
y &lt;- 4 * x^0.6 * exp(rnorm(7, 0, 0.05))
m_semilog &lt;- lm(log(y) ~ x)           # exponencial?
m_loglog  &lt;- lm(log(y) ~ log(x))      # potência?
c(semilog = summary(m_semilog)$r.squared,
  loglog  = summary(m_loglog)$r.squared)    # mesma resposta: log(y)
coef(m_loglog)                              # intercepto = ln A; inclinação = n
exp(coef(m_loglog)[1])
par(mfrow = c(1, 2))
plot(x, y, pch = 19, main = "escala linear")
plot(x, y, pch = 19, log = "xy", main = "escala log-log")
abline(m_loglog)</pre>
<p>O \( R^2 \) log-log fica bem maior; a inclinação estimada (\( n\approx0{,}6 \)) e \( A\approx4 \) recuperam os valores simulados; na figura da direita os pontos ficam sobre uma reta.</p>

<div class="quiz" data-correta="3">
  <p>Dados que formam uma reta num gráfico log-log seguem aproximadamente:</p>
  <ol><li>\( y=ax+b \)</li><li>\( y=Ae^{kx} \)</li><li>\( y=Ax^{n} \)</li></ol>
  <div class="explica">\( \ln y=\ln A+n\ln x \) é uma reta em \( (\ln x,\ln y) \). A exponencial seria reta em semi-log.</div>
</div>

<div class="sintese"><ul>
<li>Escala em que os pontos ficam retos revela a família (semi-log: exponencial; log-log: potência).</li>
<li>Inclinação log-log = elasticidade; semi-log = semi-elasticidade.</li>
<li>Compare \( R^2 \) apenas com mesma resposta; não extrapole.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-14',
      titulo: 'Funções periódicas e trigonométricas',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>O coração bate, o pulmão respira, a temperatura do corpo oscila ao longo do dia, as estações se repetem. Em todos esses <b>ritmos</b>, o mesmo padrão volta a cada ciclo. Precisamos de funções que se repitam.</p>

<div class="ideia"><p><b>Ideia central:</b> uma função é <b>periódica</b> de período \( T \) se \( f(t+T)=f(t) \) para todo \( t \). Cada ponto do gráfico é uma <b>fase</b> do ritmo; pontos que diferem por um número inteiro de períodos estão em fase. As funções periódicas básicas são o <b>seno</b> e o <b>cosseno</b>.</p></div>

<h3>O círculo unitário</h3>
<p>Num círculo de raio 1, um ponto que partiu do eixo \( x \) e percorreu o ângulo \( \alpha \) (anti-horário) tem coordenadas \( (\cos\alpha,\ \sin\alpha) \). Ângulos em <b>radianos</b>: \( \alpha=\) comprimento do arco / raio, de modo que \( 360^\circ=2\pi \) rad e \( 180^\circ=\pi \) rad. Num triângulo retângulo: \( \sin\alpha \) = cateto oposto / hipotenusa; \( \cos\alpha \) = cateto adjacente / hipotenusa.</p>
<figure class="diagrama">
<svg viewBox="0 0 300 250" width="300" style="max-width:100%">
  <g style="stroke:var(--muted)"><line x1="10" y1="120" x2="230" y2="120"/><line x1="120" y1="10" x2="120" y2="230"/></g>
  <circle cx="120" cy="120" r="90" style="fill:none;stroke:currentColor"/>
  <line x1="120" y1="120" x2="188.9" y2="62.2" style="stroke:var(--c1);stroke-width:2.5"/>
  <line x1="188.9" y1="62.2" x2="188.9" y2="120" style="stroke:var(--c2);stroke-width:3"/>
  <line x1="120" y1="120" x2="188.9" y2="120" style="stroke:var(--c3);stroke-width:3"/>
  <path d="M 150 120 A 30 30 0 0 0 143 100.7" style="fill:none;stroke:currentColor"/>
  <circle cx="188.9" cy="62.2" r="4" style="fill:var(--c1)"/>
  <g style="font-size:12px"><text x="154" y="136" style="fill:var(--c3)">cos α</text><text x="194" y="94" style="fill:var(--c2)">sen α</text><text x="160" y="106" style="fill:currentColor">α</text><text x="150" y="80" style="fill:var(--c1)">1</text><text x="192" y="56" style="fill:var(--c1)">(cos α, sen α)</text></g>
</svg>
<figcaption>Círculo unitário com α = 40°: o cosseno é a projeção horizontal e o seno a vertical.</figcaption>
</figure>

<h3>Seno e cosseno</h3>
<ul>
<li>\( D=\mathbb{R} \), \( \mathrm{Im}=[-1,1] \) (limitadas, com máximo 1 e mínimo −1).</li>
<li>Período \( 2\pi \): \( \sin(x+2\pi)=\sin x \).</li>
<li>\( \cos x=\sin(x+\pi/2) \): o cosseno é o seno adiantado em um quarto de ciclo.</li>
<li>\( \sin^2x+\cos^2x=1 \).</li>
</ul>
<div class="viz" data-viz="funcao" data-params='{"expr":["sin(x)","cos(x)"],"rotulos":["sen x","cos x"],"x":[-7,7],"y":[-1.5,1.5],"info":"Período 2π ≈ 6,28. O cosseno é o seno deslocado de π/2."}'></div>

<h3>As outras quatro</h3>
<table>
<tr><th>Função</th><th>Definição</th><th>Domínio</th><th>Imagem</th><th>Período</th></tr>
<tr><td>tangente</td><td>\( \sin x/\cos x \)</td><td>\( \mathbb{R}\setminus\{\pi/2+k\pi\} \)</td><td>\( \mathbb{R} \)</td><td>\( \pi \)</td></tr>
<tr><td>cotangente</td><td>\( \cos x/\sin x \)</td><td>\( \mathbb{R}\setminus\{k\pi\} \)</td><td>\( \mathbb{R} \)</td><td>\( \pi \)</td></tr>
<tr><td>secante</td><td>\( 1/\cos x \)</td><td>\( \mathbb{R}\setminus\{\pi/2+k\pi\} \)</td><td>\( (-\infty,-1]\cup[1,\infty) \)</td><td>\( 2\pi \)</td></tr>
<tr><td>cossecante</td><td>\( 1/\sin x \)</td><td>\( \mathbb{R}\setminus\{k\pi\} \)</td><td>\( (-\infty,-1]\cup[1,\infty) \)</td><td>\( 2\pi \)</td></tr>
</table>
<p>(\( k\in\mathbb{Z} \)). Há ainda as inversas (arcosseno, arcosseno, arcotangente…), definidas após restringir o domínio para tornar a função bijetora, como vimos na seção 2-5.</p>

<h3>Agora em R</h3>
<pre class="r">x &lt;- c(0, pi / 6, pi / 4, pi / 3, pi / 2)
round(sin(x), 4)
round(cos(x), 4)
isTRUE(all.equal(sin(x + 2 * pi), sin(x)))     # período 2*pi
30 * pi / 180                                  # 30 graus em radianos
tan(pi / 4)                                    # 1
1 / cos(pi / 3)                                # secante de 60 graus = 2
curve(sin(x), 0, 4 * pi, ylab = "y")
curve(cos(x), 0, 4 * pi, add = TRUE, lty = 2)</pre>
<p>Observe \( \sin(\pi/6)=0{,}5 \), \( \cos(\pi/3)=0{,}5 \), \( \tan(\pi/4)=1 \) e secante de 60° igual a 2. Atenção: as funções trigonométricas do R usam <b>radianos</b>.</p>

<div class="quiz" data-correta="3">
  <p>Qual o período da função \( \sin(3t) \)?</p>
  <ol><li>\( 2\pi \)</li><li>\( 6\pi \)</li><li>\( 2\pi/3 \)</li></ol>
  <div class="explica">\( \sin(3t) \) completa um ciclo quando \( 3t \) avança \( 2\pi \), isto é, \( t \) avança \( 2\pi/3 \).</div>
</div>

<div class="sintese"><ul>
<li>Periódica: \( f(t+T)=f(t) \); fase, período, ciclo.</li>
<li>\( (\cos\alpha,\sin\alpha) \) é o ponto do círculo unitário; radianos: \( 180^\circ=\pi \).</li>
<li>Seno e cosseno: \( D=\mathbb{R} \), \( \mathrm{Im}=[-1,1] \), período \( 2\pi \); tangente e cotangente têm período \( \pi \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-15',
      titulo: 'Ritmos biológicos: amplitude, mesor, período e acrófase',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>A temperatura corporal de uma pessoa oscila cerca de 1 °C ao longo de 24 h, com mínimo de madrugada e máximo no fim da tarde. Como descrever isso com poucos números que possam ser comparados entre indivíduos ou condições?</p>

<div class="ideia"><p><b>Ideia central:</b> um ritmo aproximadamente senoidal é descrito por</p>
\[ y(t)=M+A\cos\big(\omega\,(t-t_0)\big),\qquad \omega=\frac{2\pi}{T}. \]
<p>\( M \) é o <b>mesor</b> (nível médio), \( A \) a <b>amplitude</b> (meia diferença entre máximo e mínimo), \( T \) o <b>período</b>, \( \omega \) a <b>frequência angular</b> e \( t_0 \) a <b>acrófase</b> (instante do máximo).</p></div>

<h3>O papel de cada parâmetro</h3>
<ul>
<li>\( M \) desloca a curva para cima/baixo; o ritmo oscila entre \( M-A \) e \( M+A \).</li>
<li>\( A \) estica na vertical.</li>
<li>\( T \) controla o ciclo; quanto menor \( T \), maior \( \omega \) (mais rápido).</li>
<li>\( t_0 \) desloca a curva no tempo: o máximo ocorre em \( t=t_0 \) (e em \( t_0\pm T,\,t_0\pm2T,\dots \)).</li>
</ul>
<div class="exemplo"><h4>Temperatura corporal</h4>
<p>\( M=37{,}0 \) °C, \( A=0{,}5 \) °C, \( T=24 \) h, \( t_0=18 \) h: \( y(t)=37+0{,}5\cos\!\big(\tfrac{2\pi}{24}(t-18)\big) \). Máximo \( 37{,}5 \) °C às 18 h; mínimo \( 36{,}5 \) °C às 6 h (meio ciclo, 12 h depois). Mexa nos cursores:</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":"M+A*cos(2*PI/T*(x-t0))","params":{"M":[36,38,0.05,37],"A":[0,1.5,0.05,0.5],"T":[12,36,1,24],"t0":[0,24,0.5,18]},"x":[0,72],"y":[35.5,38.5],"xl":"tempo (h)","yl":"temperatura (°C)","rotulos":["y = M + A·cos(2π(t − t₀)/T)"],"info":"Mude M (nível), A (altura), T (ciclo) e t₀ (instante do máximo)."}'></div>

<h3>Estimar os parâmetros a partir de dados</h3>
<p>Com dados \( (t_i,y_i) \) e \( T \) conhecido (24 h), usamos a identidade \( \cos(\omega(t-t_0))=\cos\omega t\cos\omega t_0+\sin\omega t\sin\omega t_0 \). Então</p>
\[ y=M+\beta_1\cos\omega t+\beta_2\sin\omega t,\quad \beta_1=A\cos\omega t_0,\ \ \beta_2=A\sin\omega t_0. \]
<p>É uma <b>regressão linear</b> em \( \cos\omega t \) e \( \sin\omega t \) (método <i>cosinor</i>). Depois: \( A=\sqrt{\beta_1^2+\beta_2^2} \) e \( t_0=\operatorname{atan2}(\beta_2,\beta_1)/\omega \) (módulo \( T \)).</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(11)
t &lt;- seq(0, 48, by = 2)                           # leitura a cada 2 h, por 2 dias
y &lt;- 37 + 0.5 * cos(2 * pi / 24 * (t - 18)) + rnorm(length(t), 0, 0.08)
w &lt;- 2 * pi / 24
ajuste &lt;- lm(y ~ cos(w * t) + sin(w * t))          # regressão linear (cosinor)
b &lt;- unname(coef(ajuste))
mesor &lt;- b[1]
amplitude &lt;- sqrt(b[2]^2 + b[3]^2)
acrofase &lt;- (atan2(b[3], b[2]) / w) %% 24           # em horas, dentro de [0, 24)
round(c(mesor = mesor, amplitude = amplitude, acrofase = acrofase), 2)
plot(t, y, pch = 19, xlab = "tempo (h)", ylab = "temperatura (°C)")
curve(b[1] + b[2] * cos(w * x) + b[3] * sin(w * x), add = TRUE)</pre>
<p>As estimativas recuperam os valores simulados: mesor perto de 37, amplitude perto de 0,5 e acrófase perto de 18 h. A curva passa pelo meio da nuvem de pontos. Note a ordem de <code>atan2(y, x)</code>: primeiro o seno (\( \beta_2 \)), depois o cosseno (\( \beta_1 \)).</p>

<div class="quiz" data-correta="2">
  <p>Num ritmo \( y=36{,}8+0{,}4\cos(2\pi(t-17)/24) \), o valor máximo e o instante em que ocorre são:</p>
  <ol><li>36,4 °C às 17 h</li><li>37,2 °C às 17 h</li><li>37,2 °C às 5 h</li></ol>
  <div class="explica">Máximo = \( M+A=37{,}2 \) em \( t=t_0=17 \) h; o mínimo (36,4) ocorre 12 h depois, às 5 h.</div>
</div>

<div class="sintese"><ul>
<li>\( y=M+A\cos(2\pi(t-t_0)/T) \): mesor, amplitude, acrófase, período.</li>
<li>Oscila entre \( M-A \) e \( M+A \); máximo em \( t_0 \).</li>
<li>Cosinor: regressão linear em \( \cos\omega t \) e \( \sin\omega t \); \( A=\sqrt{\beta_1^2+\beta_2^2} \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-16',
      titulo: 'Aplicações da trigonometria: luz na folha e músculo peniforme',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Por que as folhas se orientam para o sol? Por que alguns músculos têm fibras "em pena", inclinadas em relação ao tendão? Os dois problemas se resolvem com seno, cosseno e cotangente.</p>

<h3>Luz solar numa folha</h3>
<p>Seja \( I \) a intensidade da luz (energia por área perpendicular aos raios, por tempo). Uma folha de área \( A_2 \) forma um ângulo \( \alpha \) com os raios. Os raios que a atingem têm seção transversal \( A_1=A_2\sin\alpha \). A mesma energia se distribui sobre uma área maior, e a intensidade na folha cai por \( A_1/A_2 \):</p>
<div class="formula">\[ I'=I\,\sin\alpha. \]</div>
<p>Com \( I=1000 \) W/m²: a 90° (raios perpendiculares), \( I'=1000 \); a 60°, 866; a 30°, 500; a 10°, 174. Mexa em \( I \) e acompanhe como a intensidade cai quando a folha fica quase paralela aos raios. A elasticidade mostrada em \( x_0 \) (ângulo) é \( x\cot x \), a do seno, que não depende de medirmos \( x \) em graus ou radianos.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"I*sin(x*PI/180)","params":{"I":[500,1200,50,1000]},"x":[0,90],"y":[0,1200],"derivada":30,"xl":"ângulo α entre raios e folha (graus)","yl":"intensidade na folha I′ (W/m²)","rotulos":["I′ = I·sen α"],"info":"A 30°, a folha recebe metade da intensidade de uma folha perpendicular aos raios."}'></div>

<h3>Músculo peniforme</h3>
<p>Em um músculo peniforme (de "pena"), as fibras são curtas e inclinadas em direção a um tendão central. Num modelo plano simplificado, as fibras de comprimento \( \lambda \) formam um ângulo \( \alpha \) com o tendão; o afastamento perpendicular \( y/2 \) (metade da distância entre as inserções ósseas) fica fixo: \( \sin\alpha=\dfrac{y/2}{\lambda} \). Quando a fibra se contrai para \( \lambda' \), o ângulo passa a \( \alpha' \) e o tendão se desloca</p>
\[ d=\lambda\cos\alpha-\lambda'\cos\alpha'=\frac{y}{2}\big(\cot\alpha-\cot\alpha'\big). \]
<div class="exemplo"><h4>Números</h4>
<p>\( \lambda=3 \) cm e \( y=3 \) cm: \( \sin\alpha=1{,}5/3=0{,}5\Rightarrow\alpha=30^\circ \). A fibra encurta para \( \lambda'=2{,}4 \) cm (−0,6 cm): \( \sin\alpha'=1{,}5/2{,}4=0{,}625\Rightarrow\alpha'=38{,}7^\circ \). Então \( d=3\cos30^\circ-2{,}4\cos38{,}7^\circ=2{,}598-1{,}874=0{,}72 \) cm. Mesmo valor pela fórmula: \( 1{,}5\,(\cot30^\circ-\cot38{,}7^\circ)=1{,}5\,(1{,}732-1{,}249)=0{,}72 \) cm. A fibra encurtou 0,6 cm e o tendão andou 0,72 cm: a rotação das fibras amplifica o deslocamento do tendão (neste modelo).</p></div>

<h3>Agora em R</h3>
<pre class="r">I &lt;- 1000
alfa_graus &lt;- c(90, 60, 30, 10)
I * sin(alfa_graus * pi / 180)                # intensidade na folha

y &lt;- 3; lam &lt;- 3; lam2 &lt;- 2.4                   # cm
alfa  &lt;- asin((y / 2) / lam)                    # ângulos em radianos
alfa2 &lt;- asin((y / 2) / lam2)
c(alfa, alfa2) * 180 / pi                       # em graus
lam * cos(alfa) - lam2 * cos(alfa2)             # deslocamento do tendão
(y / 2) * (1 / tan(alfa) - 1 / tan(alfa2))      # mesma coisa com cotangentes</pre>
<p>Observe as intensidades 1000, 866, 500 e 174; os ângulos 30 e 38,68 graus; e o mesmo deslocamento (0,72 cm) pelas duas expressões.</p>

<div class="quiz" data-correta="1">
  <p>Uma folha forma 30° com os raios solares. A intensidade na folha, em relação à de uma folha perpendicular, é:</p>
  <ol><li>50%</li><li>87%</li><li>100%</li></ol>
  <div class="explica">\( \sin30^\circ=0{,}5 \).</div>
</div>

<div class="sintese"><ul>
<li>Luz inclinada: \( I'=I\sin\alpha \) (α entre raios e superfície).</li>
<li>Músculo peniforme (modelo plano): \( d=\tfrac y2(\cot\alpha-\cot\alpha') \).</li>
<li>Em R, converta graus em radianos: \( \times\pi/180 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-17',
      titulo: 'Polinômio trigonométrico e análise de Fourier',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Nem todo ritmo é uma senoide perfeita. O eletrocardiograma tem picos agudos; a incidência mensal de uma doença infecciosa pode ter um pico no verão e um ombro no inverno; a onda de velocidade do sangue numa artéria carótida tem forma complexa. Dá para descrevê-los com seno e cosseno? Sim, somando vários.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>polinômio trigonométrico</b> soma <b>harmônicos</b> (senos e cossenos com frequências múltiplas da fundamental \( \omega=2\pi/T \)):</p>
\[ y(t)=a_0+\sum_{i=1}^{n}\Big(a_i\cos(i\,\omega t)+b_i\sin(i\,\omega t)\Big). \]
<p>Qualquer função periódica razoável pode ser aproximada tanto quanto se queira com \( n \) grande; no limite \( n\to\infty \) tem-se a <b>série de Fourier</b> (capítulo 5). Ajustar dados periódicos a esse polinômio é a <b>análise harmônica</b> ou de Fourier.</p></div>

<p>Cada harmônico tem seu próprio período \( T/i \). O 1º dá a oscilação principal (ciclo anual, no caso mensal); o 2º, um padrão de dois ciclos por ano que deforma a curva. Mexa nos coeficientes de uma série mensal (\( T=12 \)):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"a0+a1*cos(2*PI*x/12)+b1*sin(2*PI*x/12)+a2*cos(4*PI*x/12)+b2*sin(4*PI*x/12)","params":{"a0":[0,10,0.5,5],"a1":[-5,5,0.5,3],"b1":[-5,5,0.5,0],"a2":[-3,3,0.25,0],"b2":[-3,3,0.25,1.5]},"x":[0,24],"xl":"meses","yl":"y","rotulos":["a₀ + 1º harmônico + 2º harmônico"],"info":"Com a₂ = b₂ = 0 sobra uma senoide; os termos do 2º harmônico deformam o ciclo anual."}'></div>

<div class="exemplo"><h4>Sazonalidade</h4>
<p>Casos mensais de uma infecção respiratória: o 1º harmônico captura a variação anual (mais casos no inverno); o 2º corrige a assimetria (subida rápida, descida lenta). Em muitos dados biológicos 1 ou 2 harmônicos bastam; mais termos ajustam ruído.</p></div>

<div class="atencao"><p><b>Cuidado:</b> mais harmônicos sempre aumentam o \( R^2 \) (mais parâmetros, mais flexibilidade). Pare quando o ganho for pequeno ou o ajuste começar a "seguir o ruído". Exige-se ainda que o período \( T \) seja conhecido ou estimado antes.</p></div>

<h3>Agora em R</h3>
<pre class="r">set.seed(5)
mes &lt;- 1:36                                          # 3 anos de dados mensais
w &lt;- 2 * pi / 12
y &lt;- 20 + 8 * cos(w * (mes - 3)) + 3 * cos(2 * w * (mes - 5)) + rnorm(36, 0, 1.5)
m1 &lt;- lm(y ~ cos(w * mes) + sin(w * mes))             # 1 harmônico
m2 &lt;- lm(y ~ cos(w * mes) + sin(w * mes) +
              cos(2 * w * mes) + sin(2 * w * mes))   # 2 harmônicos
c(r2_1harm = summary(m1)$r.squared, r2_2harm = summary(m2)$r.squared)
plot(mes, y, pch = 19, xlab = "mês", ylab = "casos")
lines(mes, fitted(m1), lty = 2)
lines(mes, fitted(m2))</pre>
<p>O segundo harmônico eleva o \( R^2 \) (de cerca de 0,79 para cerca de 0,95 neste exemplo simulado): a curva contínua acompanha melhor os picos que a tracejada.</p>

<div class="quiz" data-correta="2">
  <p>Num polinômio trigonométrico com \( T=12 \) meses, o 2º harmônico tem período:</p>
  <ol><li>24 meses</li><li>6 meses</li><li>12 meses</li></ol>
  <div class="explica">O \( i \)-ésimo harmônico tem período \( T/i \): \( 12/2=6 \) meses (dois ciclos por ano).</div>
</div>

<div class="sintese"><ul>
<li>\( y=a_0+\sum(a_i\cos i\omega t+b_i\sin i\omega t) \): fundamental + harmônicos.</li>
<li>\( n\to\infty \): série de Fourier; ajuste de dados periódicos: análise harmônica (\( \texttt{lm} \) em senos e cossenos).</li>
<li>Mais termos sempre aumentam \( R^2 \): escolha \( n \) com parcimônia.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-18',
      titulo: 'Quadro das elasticidades de cada família',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Agora que conhecemos as famílias de funções, reunimos a sensibilidade relativa de cada uma. Esse quadro volta nos próximos capítulos (derivada, equações diferenciais, funções de várias variáveis).</p>

<div class="ideia"><p><b>Ideia central:</b> para qualquer \( f \): \( \eta=\dfrac{x f'}{f}=\dfrac{d\ln f}{d\ln x} \) (variação % de \( f \) por 1% de \( x \)) e \( \xi=\dfrac{f'}{f}=\dfrac{d\ln f}{dx} \) (variação % por unidade de \( x \)). Cada família tem um padrão característico.</p></div>

<table>
<tr><th>Família</th><th>\( f(x) \)</th><th>Elasticidade \( \eta \)</th><th>Semi-elasticidade \( \xi \)</th><th>Leitura</th></tr>
<tr><td>constante</td><td>\( k \)</td><td>0</td><td>0</td><td>não reage</td></tr>
<tr><td>linear</td><td>\( ax+b \)</td><td>\( \dfrac{ax}{ax+b} \)</td><td>\( \dfrac{a}{ax+b} \)</td><td>varia com o ponto</td></tr>
<tr><td>potência</td><td>\( a\,x^{n} \)</td><td>\( n \)</td><td>\( n/x \)</td><td><b>\( \eta \) constante</b></td></tr>
<tr><td>exponencial</td><td>\( N_0e^{kx} \), \( a^x \)</td><td>\( kx \), \( x\ln a \)</td><td>\( k \), \( \ln a \)</td><td><b>\( \xi \) constante</b></td></tr>
<tr><td>logarítmica</td><td>\( \ln x \)</td><td>\( 1/\ln x \)</td><td>\( 1/(x\ln x) \)</td><td>diverge em \( x=1 \)</td></tr>
<tr><td>seno</td><td>\( \sin x \)</td><td>\( x\cot x \)</td><td>\( \cot x \)</td><td>diverge nas raízes</td></tr>
<tr><td>cosseno</td><td>\( \cos x \)</td><td>\( -x\tan x \)</td><td>\( -\tan x \)</td><td>diverge nas raízes</td></tr>
<tr><td>saturante (Michaelis–Menten)</td><td>\( \dfrac{Vx}{K+x} \)</td><td>\( \dfrac{K}{K+x} \)</td><td>\( \dfrac{K}{x(K+x)} \)</td><td>de 1 a 0</td></tr>
</table>

<h3>Regras de ouro</h3>
<ul>
<li><b>Gráfico log-log reto</b> ⇒ potência; inclinação = \( \eta \) (constante).</li>
<li><b>Gráfico semi-log reto</b> ⇒ exponencial; inclinação = \( \xi \) (constante).</li>
<li>\( \eta=x\,\xi \) sempre.</li>
<li>Elasticidade do <b>produto</b>: \( \eta_{fg}=\eta_f+\eta_g \); do <b>quociente</b>: \( \eta_{f/g}=\eta_f-\eta_g \) (porque \( \ln(fg)=\ln f+\ln g \)). Por exemplo, \( B/M\propto M^{3/4-1}=M^{-1/4} \).</li>
</ul>

<p>Elasticidades das periódicas: oscilam e divergem onde \( f=0 \). (Curvas de \( \eta \) para seno e cosseno:)</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["x*cos(x)/sin(x)","-x*sin(x)/cos(x)"],"rotulos":["η(sen x) = x·cot x","η(cos x) = −x·tan x"],"x":[0.1,6],"y":[-10,10],"xl":"x (rad)","yl":"elasticidade","info":"Divergem onde a função se anula (raízes)."}'></div>
<p>E das famílias de crescimento: potência (constante), exponencial (reta) e logaritmo (decrescente):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["2","0.5*x","1/log(x)"],"rotulos":["potência x² (η = 2)","exponencial e^(0,5x) (η = 0,5x)","logaritmo ln x (η = 1/ln x)"],"x":[1.1,10],"y":[0,6],"xl":"x","yl":"elasticidade η","info":"Três padrões típicos: constante, linear crescente e decrescente."}'></div>

<h3>Agora em R</h3>
<p>Uma função geral que calcula \( \eta \) exata para qualquer expressão em \( x \), usando derivada simbólica:</p>
<pre class="r">elasticidade &lt;- function(expr_txt, x) {
  e &lt;- parse(text = expr_txt)[[1]]
  d &lt;- D(e, "x")
  x * eval(d, list(x = x)) / eval(e, list(x = x))
}
elasticidade("3 * x^2", c(1, 5))            # potência: 2 e 2
elasticidade("exp(0.3 * x)", c(1, 5))       # exponencial: 0,3 x
elasticidade("log(x)", c(2, 10))            # 1 / ln x
elasticidade("sin(x)", c(0.5, 1))           # x cot x
elasticidade("8 - 0.4 * x", 5)              # linear</pre>
<p>Confira: 2 e 2 (constante); 0,3 e 1,5 (cresce com \( x \)); 1,443 e 0,434 (\( =1/\ln x \)); \( 0{,}5\cot0{,}5=0{,}915 \) e \( 1\cdot\cot1=0{,}642 \); e \( -0{,}333 \) para a linear.</p>

<div class="quiz" data-correta="3">
  <p>\( B=3\,M^{3/4} \) e \( S=2\,M^{2/3} \). A elasticidade de \( B \) em relação a \( S \) é:</p>
  <ol><li>\( 3/4 \)</li><li>\( 2/3 \)</li><li>\( 9/8 \)</li></ol>
  <div class="explica">\( \eta(B,S)=\eta(B,M)/\eta(S,M)=(3/4)/(2/3)=9/8 \). (Elasticidades se encadeiam multiplicativamente: regra da cadeia em log-log.)</div>
</div>

<div class="sintese"><ul>
<li>Constante: 0. Potência: \( n \). Exponencial: \( kx \). Log: \( 1/\ln x \). Seno: \( x\cot x \).</li>
<li>\( \eta=x\xi \); produto soma elasticidades, quociente subtrai.</li>
<li>Em R: <code>D()</code> + <code>eval()</code> calculam \( \eta \) exata.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-19',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; os dois últimos usam o R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Seja \( f(x)=3x^{-2} \). Qual a elasticidade? Se \( x \) dobra, por quanto \( f \) fica multiplicada?</p>
  <details><summary>Dica</summary><p>Em \( a x^n \), \( \eta=n \) e dobrar \( x \) multiplica \( f \) por \( 2^n \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \eta=-2 \). Fator \( 2^{-2}=1/4 \): \( f \) cai 75%.</p><p><b>Resposta:</b> \( \eta=-2 \); fator 1/4.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> O raio de uma célula esférica cresce 30%. Em quanto crescem a superfície e o volume?</p>
  <details><summary>Dica</summary><p>Fator linear \( c=1{,}3 \): \( S\propto c^2 \), \( V\propto c^3 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( 1{,}3^2=1{,}69 \) (+69%); \( 1{,}3^3=2{,}197 \) (+119,7%). A razão \( S/V \) fica dividida por 1,3.</p><p><b>Resposta:</b> +69% na superfície e +120% no volume.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Pela lei de Kleiber (\( B\propto M^{3/4} \)), se a massa é multiplicada por 16, em quanto muda a taxa metabólica total e a por unidade de massa?</p>
  <details><summary>Dica</summary><p>\( 16=2^4 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( 16^{3/4}=2^3=8 \). Por unidade de massa: \( 16^{3/4-1}=16^{-1/4}=1/2 \).</p><p><b>Resposta:</b> total ×8; por massa ×1/2.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Uma tabela com \( x=0,1,2,3,4 \) dá \( y=1,\,3,\,9,\,19,\,33 \). Use diferenças finitas para achar o grau e a função.</p>
  <details><summary>Dica</summary><p>Calcule até a diferença que fica constante; nela, \( n!\,a_n \) para grau \( n \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \Delta y=2,6,10,14 \); \( \Delta^2y=4,4,4 \) (constante): grau 2, com \( 2a=4\Rightarrow a=2 \). Com \( f(0)=1 \) e \( f(1)=3 \): \( 2+b+1=3\Rightarrow b=0 \). Logo \( f(x)=2x^2+1 \) (confere: \( f(4)=33 \)).</p><p><b>Resposta:</b> grau 2; \( f(x)=2x^2+1 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Heterozigosidade observada \( H=2pq=0{,}42 \). Ache as frequências alélicas.</p>
  <details><summary>Dica</summary><p>\( p^2-p+H/2=0 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( p^2-p+0{,}21=0 \); \( \Delta=1-0{,}84=0{,}16 \); \( p=(1\pm0{,}4)/2=0{,}7 \) ou \( 0{,}3 \). Confere: \( 2\cdot0{,}7\cdot0{,}3=0{,}42 \).</p><p><b>Resposta:</b> (\( p \), \( q \)) = (0,7; 0,3) ou (0,3; 0,7).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Um vaso tem o raio reduzido em 20% (mesmos \( \Delta p \), \( \mu \), \( l \)). Qual a nova vazão relativa? Qual aumento de pressão restauraria a vazão original? Compare com a previsão linear usando a elasticidade 4.</p>
  <details><summary>Dica</summary><p>\( Q\propto R^4 \), \( Q\propto\Delta p \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( Q'/Q=0{,}8^4=0{,}4096 \) (−59%). Para restaurar: \( \Delta p'/\Delta p=1/0{,}4096\approx2{,}44 \). A previsão linear (\( \eta=4 \), −20%) daria −80%: boa só para variações pequenas, pois \( \eta \) é local.</p><p><b>Resposta:</b> 41% da vazão; pressão ×2,44; a aproximação linear (−80%) exagera.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Uma cultura cresce com semi-elasticidade 0,35 por hora. Quanto tempo leva para dobrar? Por quanto fica multiplicada após 6 h?</p>
  <details><summary>Dica</summary><p>\( N=N_0e^{0{,}35t} \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Dobrar: \( t=\ln2/0{,}35=1{,}98 \) h. Após 6 h: \( e^{0{,}35\cdot6}=e^{2{,}1}=8{,}17 \).</p><p><b>Resposta:</b> ≈ 2,0 h; fator 8,2.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>8.</b> Uma solução tem \( [\mathrm{H^+}]=2{,}5\times10^{-5} \) mol/L. Qual o pH? E qual a concentração se o pH for 6,3?</p>
  <details><summary>Dica</summary><p>\( \mathrm{pH}=-\log_{10}[\mathrm{H^+}] \); \( [\mathrm{H^+}]=10^{-\mathrm{pH}} \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( -\log_{10}(2{,}5\times10^{-5})=5-\log_{10}2{,}5=5-0{,}398=4{,}60 \). Para 6,3: \( 10^{-6{,}3}=5{,}0\times10^{-7} \) mol/L.</p><p><b>Resposta:</b> pH 4,60; \( 5\times10^{-7} \) mol/L.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9.</b> Um ritmo é \( y=36{,}8+0{,}4\cos\big(2\pi(t-17)/24\big) \). Dê máximo, mínimo (com os instantes) e \( y(8) \).</p>
  <details><summary>Dica</summary><p>Máximo \( M+A \) em \( t_0 \); mínimo \( M-A \) meio período depois.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Máximo 37,2 às 17 h; mínimo 36,4 às 5 h. \( y(8)=36{,}8+0{,}4\cos(-3\pi/4)=36{,}8-0{,}4\cdot0{,}707=36{,}52 \).</p><p><b>Resposta:</b> 37,2 (17 h); 36,4 (5 h); 36,52.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10.</b> Calcule \( \eta \) para (a) \( f=\ln x \) em \( x=e \) e em \( x=e^2 \); (b) \( N=N_0e^{0{,}2t} \) em \( t=5 \). Em que ponto de \( \ln x \) a função é isoelástica?</p>
  <details><summary>Dica</summary><p>\( \eta(\ln x)=1/\ln x \); \( \eta(e^{kt})=kt \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( 1/\ln e=1 \); \( 1/\ln e^2=1/2 \). (b) \( 0{,}2\cdot5=1 \). Isoelástica (\( |\eta|=1 \)): \( \ln x=\pm1\Rightarrow x=e \) ou \( x=1/e \).</p><p><b>Resposta:</b> 1; 0,5; 1; isoelástica em \( x=e \) (e em \( 1/e \)).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11. (R)</b> Simule 30 espécies com \( B=3M^{0{,}67} \) (ruído multiplicativo, desvio 0,1 em log), com \( M \) de 1 a 1000 kg. Estime o expoente e seu IC de 95%. O IC contém 2/3? E 3/4?</p>
  <details><summary>Dica</summary><p><code>lm(log(B) ~ log(M))</code> e <code>confint()</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: em log-log, \( \ln B=\ln3+0{,}67\ln M+\varepsilon \), uma reta; a inclinação estima o expoente.</p>
    <pre class="r">set.seed(1)
M &lt;- 10^runif(30, 0, 3)
B &lt;- 3 * M^0.67 * exp(rnorm(30, 0, 0.1))
aj &lt;- lm(log(B) ~ log(M))
coef(aj)
ic &lt;- confint(aj)["log(M)", ]
ic
c(contem_2_3 = ic[1] &lt;= 2/3 &amp;&amp; 2/3 &lt;= ic[2],
  contem_3_4 = ic[1] &lt;= 3/4 &amp;&amp; 3/4 &lt;= ic[2])</pre>
    <p><b>Resposta:</b> a inclinação fica perto de 0,67; com <code>set.seed(1)</code> o IC de 95% é aproximadamente 0,65 a 0,68, contém 2/3 e não contém 3/4. (Com amostras pequenas ou ruidosas, os dois expoentes poderiam ser compatíveis com os dados.)</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R)</b> Leituras horárias (0 a 23 h) de temperatura seguem \( 37+0{,}4\cos(2\pi(t-16)/24) \) com ruído (desvio 0,1). Estime mesor, amplitude e acrófase pelo método cosinor.</p>
  <details><summary>Dica</summary><p>Regressão em <code>cos(w*t)</code> e <code>sin(w*t)</code>; acrófase = <code>atan2(b2, b1)/w</code> módulo 24.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: \( y=M+\beta_1\cos\omega t+\beta_2\sin\omega t \) com \( \beta_1=A\cos\omega t_0 \) e \( \beta_2=A\sin\omega t_0 \).</p>
    <pre class="r">set.seed(21)
t &lt;- 0:23
w &lt;- 2 * pi / 24
y &lt;- 37 + 0.4 * cos(w * (t - 16)) + rnorm(24, 0, 0.1)
b &lt;- unname(coef(lm(y ~ cos(w * t) + sin(w * t))))
round(c(mesor = b[1], amplitude = sqrt(b[2]^2 + b[3]^2),
        acrofase = (atan2(b[3], b[2]) / w) %% 24), 2)</pre>
    <p><b>Resposta:</b> mesor ≈ 37,0; amplitude ≈ 0,4; acrófase ≈ 16 h (com pequenos desvios do ruído).</p>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-20',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206607',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Cuidado</th><th>R</th></tr>
<tr><td>Potência</td><td>\( ax^n \); \( \eta=n \); log-log reto</td><td>\( x^n\neq a^x \)</td><td><code>lm(log(y) ~ log(x))</code></td></tr>
<tr><td>Alometria</td><td>\( S\propto L^2 \), \( V\propto L^3 \), \( S/V=3/r \); Kleiber \( B\propto M^{3/4} \)</td><td>Kleiber é empírica e debatida</td><td><code>confint()</code></td></tr>
<tr><td>Polinômio</td><td>grau \( n \), \( n \) raízes complexas (conjugadas); \( \Delta^nf \) const.</td><td>diferenças amplificam ruído</td><td><code>diff()</code>, <code>polyroot()</code></td></tr>
<tr><td>Poiseuille</td><td>\( v=v_{\max}(1-r^2/R^2) \); \( Q\propto R^4 \)</td><td>só laminar; \( 0\le r\le R \)</td><td>—</td></tr>
<tr><td>Quadrática</td><td>\( x=(-b\pm\sqrt{\Delta})/2a \)</td><td>\( \Delta\lt0 \): sem raiz real</td><td><code>polyroot()</code></td></tr>
<tr><td>Exponencial</td><td>\( N_0e^{kx} \); \( \xi=k \); \( \eta=kx \)</td><td>\( k=\ln(1+p) \)</td><td><code>exp()</code>, <code>log = "y"</code></td></tr>
<tr><td>Sequências</td><td>\( a_0+nd \); \( a_0r^n \); meia-vida \( 2^{-t/T_{1/2}} \)</td><td>doses: geométricas</td><td><code>cumprod()</code>, <code>seq()</code></td></tr>
<tr><td>Logaritmo</td><td>\( \log_ax=y\iff a^y=x \); \( \eta=1/\ln x \)</td><td>\( \ln(1+p)\approx p \) só se \( p \) pequeno</td><td><code>log()</code>, <code>log10()</code></td></tr>
<tr><td>Escalas log</td><td>pH, dB, magnitude, Weber–Fechner, Stevens</td><td>pH usa \( \log_{10} \)</td><td><code>log10()</code></td></tr>
<tr><td>Polares e espirais</td><td>\( x=r\cos\theta \); \( r=aq^\theta \), fator \( q^{2\pi} \)</td><td>ângulo em rad</td><td><code>plot(r*cos, r*sin)</code></td></tr>
<tr><td>Ajuste de curva</td><td>semi-log: exponencial; log-log: potência</td><td>\( R^2 \) só com mesma resposta</td><td><code>lm()</code></td></tr>
<tr><td>Periódicas</td><td>\( f(t+T)=f(t) \); seno/cosseno: \( 2\pi \); círculo unitário</td><td>R usa radianos</td><td><code>sin()</code>, <code>cos()</code></td></tr>
<tr><td>Ritmos</td><td>\( M+A\cos(2\pi(t-t_0)/T) \)</td><td>acrófase = instante do máximo</td><td><code>atan2()</code>, <code>lm()</code> (cosinor)</td></tr>
<tr><td>Fourier</td><td>\( a_0+\sum(a_i\cos i\omega t+b_i\sin i\omega t) \)</td><td>mais termos ⇒ \( R^2 \) sempre maior</td><td><code>lm()</code></td></tr>
<tr><td>Elasticidades</td><td>cte 0; potência \( n \); exp. \( kx \); ln \( 1/\ln x \); sen \( x\cot x \); \( \eta=x\xi \)</td><td>produto soma \( \eta \); quociente subtrai</td><td><code>D()</code>, <code>eval()</code></td></tr>
</table>

<div class="ideia"><p><b>O que vem a seguir:</b> o capítulo 4 aprofunda o método gráfico e as escalas logarítmicas: papel semi-log e log-log para linearizar e ler parâmetros.</p></div>
`,
    },
  ],
});
