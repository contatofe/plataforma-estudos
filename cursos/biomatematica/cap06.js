registrarCapitulo('biomatematica', {
  n: 6,
  titulo: 'Derivada e integral',
  objetivos: [
    'Distinguir taxa média e taxa instantânea e definir a derivada como limite',
    'Interpretar a derivada (inclinação, velocidade, sensibilidade, elasticidade) e saber quando ela não existe',
    'Aplicar as regras de derivação, a derivada implícita, as taxas relacionadas e as derivadas parciais',
    'Usar derivadas de segunda ordem, extremos, otimização e aproximação de Taylor em problemas biológicos',
    'Entender a integral como acúmulo e área, o teorema fundamental e a integração numérica em R',
    'Calcular médias de funções, centroides e fluxos como integrais',
  ],
  secoes: [
    // ------------------------------------------------------------------ 6-1
    {
      id: '6-1',
      titulo: 'Taxa de crescimento: média e instantânea',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Uma cultura de bactérias tinha 911 células às 2 h e 3 025 às 6 h. Quão rápido ela crescia? Uma resposta é "529 células por hora, em média". Mas e exatamente às 2 h? A cultura estava acelerando, então a velocidade em cada instante era diferente da média.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>taxa média</b> entre dois instantes é a inclinação da <b>reta secante</b>. Encolhendo o intervalo até um único instante, a secante vira a <b>reta tangente</b>, e sua inclinação é a <b>taxa instantânea</b>: a derivada.</p></div>

<h3>Da média à taxa instantânea</h3>
<p>Para \( N(t) \), a taxa média entre \( t \) e \( t+h \) é</p>
<div class="formula">\[ \frac{\Delta N}{\Delta t}=\frac{N(t+h)-N(t)}{h} \]</div>
<p>Se esse quociente se aproxima de um número quando \( h\to0 \), esse número é a taxa instantânea. Em linguagem do capítulo 5: é um <b>limite</b>.</p>
<div class="exemplo"><h4>Cultura \( N(t)=500\,e^{0{,}3t} \) (células, \( t \) em horas)</h4>
<p>Em \( t=2 \), \( N=911 \). Taxa média de 2 a 6 h: \( (3025-911)/4\approx528 \) células/h. Reduzindo o intervalo \( h=2,1,0{,}1,0{,}01,0{,}001 \) h, as taxas médias são \( 374{,}5;\ 318{,}7;\ 277{,}5;\ 273{,}7;\ 273{,}4 \). Elas se aproximam de \( 273{,}3=0{,}3\times911 \), a taxa instantânea em \( t=2 \). (Para uma exponencial, taxa instantânea = \( 0{,}3\times \)tamanho atual: crescer mais rápido quanto maior.)</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"K/(1+exp(-r*(x-m)))","params":{"K":[50,200,10,100],"r":[0.3,1.5,0.1,0.8],"m":[2,12,0.5,6]},"x":[0,14],"derivada":6,"titulo":"Crescimento logístico: a tangente mostra a taxa instantânea","xl":"tempo","yl":"N","info":"Arraste x₀: a inclinação da reta tangente (derivada) é máxima no ponto de inflexão e quase zero perto da assíntota."}'></div>

<h3>Agora em R</h3>
<pre class="r"># cultura N(t) = 500 * exp(0.3 t)
N &lt;- function(t) 500 * exp(0.3 * t)
# taxa média em [2, 2 + h] para h cada vez menor
h &lt;- c(2, 1, 0.1, 0.01, 0.001)
taxa_media &lt;- (N(2 + h) - N(2)) / h
cbind(h, taxa_media)
# taxa instantânea exata em t = 2 (derivada de 500 e^(0.3 t) é 0.3 * N)
0.3 * N(2)</pre>
<p>A coluna <code>taxa_media</code> converge para 273,3, o valor da última linha. Isso é, numericamente, "tomar o limite".</p>

<div class="quiz" data-correta="2">
  <p>Qual objeto geométrico tem inclinação igual à <b>taxa média</b> de variação entre dois pontos de uma curva?</p>
  <ol><li>A reta tangente</li><li>A reta secante</li><li>A reta normal</li></ol>
  <div class="explica">A secante passa pelos dois pontos e sua inclinação é \( \Delta y/\Delta x \). A tangente é o limite das secantes quando os pontos se juntam.</div>
</div>

<div class="sintese"><ul>
<li>Taxa média = inclinação da secante = \( \Delta f/\Delta x \).</li>
<li>Taxa instantânea = limite da taxa média quando \( h\to0 \) = inclinação da tangente.</li>
<li>Em crescimento exponencial, a taxa instantânea é proporcional ao tamanho atual.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-2
    {
      id: '6-2',
      titulo: 'A derivada e seus significados',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>A derivada é a mesma ideia com várias roupas: inclinação do gráfico, velocidade, sensibilidade. Saber ler as várias roupas é o que a torna útil em biologia.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>derivada</b> de \( f \) em \( x \) é o limite da taxa média quando o intervalo encolhe. Se o limite existe, \( f \) é <b>diferenciável</b> em \( x \).</p></div>

<h3>Definição</h3>
<div class="formula">\[ f'(x)=\frac{df}{dx}=\lim_{h\to0}\frac{f(x+h)-f(x)}{h} \]</div>
<div class="exemplo"><h4>Derivada de \( f(x)=x^2 \) pela definição</h4>
<p>\( \dfrac{(x+h)^2-x^2}{h}=\dfrac{2xh+h^2}{h}=2x+h\ \to\ 2x \). Logo \( f'(x)=2x \): a parábola em \( x=3 \) sobe com inclinação 6; em \( x=-2 \), desce com inclinação \( -4 \); em \( x=0 \), é plana.</p></div>

<h3>Quatro leituras de \( f'(x_0) \)</h3>
<ul>
<li><b>Inclinação</b> da reta tangente ao gráfico em \( x_0 \). Positiva: função subindo; negativa: descendo; zero: ponto estacionário.</li>
<li><b>Velocidade</b>: se \( f \) é a posição no tempo, \( f' \) é a velocidade.</li>
<li><b>Sensibilidade</b>: \( f' \) grande significa que uma pequena mudança em \( x \) muda muito \( f \).</li>
<li><b>Variação por unidade:</b> \( f'(x_0) \) é aproximadamente a variação de \( f \) quando \( x \) aumenta 1 unidade (se 1 for pequeno nessa escala).</li>
</ul>
<p>A reta tangente em \( x_0 \) é \( t(x)=f(x_0)+f'(x_0)(x-x_0) \). Perto de \( x_0 \), \( f(x)\approx t(x) \): é a <b>aproximação linear</b>.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":"x^3-3*x","x":[-2.5,2.5],"y":[-5,5],"derivada":1,"titulo":"f(x) = x³ − 3x e a tangente em x₀","info":"Onde a tangente é horizontal, f′ = 0 (máximo ou mínimo local aqui)."}'></div>

<h3>Agora em R</h3>
<pre class="r"># f(x) = x^3 em x = 2: o quociente de diferenças se aproxima de f'(2) = 3 * 2^2 = 12
f &lt;- function(x) x^3
h &lt;- 10^-(1:5)
(f(2 + h) - f(2)) / h
# derivada simbólica com D(): precisa de uma expressão (expression)
d &lt;- D(expression(x^3), "x")
d
eval(d, list(x = 2))
# aproximação linear: f(2.1) real versus f(2) + f'(2) * 0.1
c(real = f(2.1), linear = f(2) + 12 * 0.1)</pre>
<p>Os quocientes vão a 12 (começam em 12,61 e chegam a 12,00006). <code>D()</code> devolve a derivada exata, \( 3x^2 \). E a aproximação linear (9,2) chega perto do valor real (9,261) porque 0,1 é pequeno.</p>

<div class="quiz" data-correta="3">
  <p>Se \( f'(x_0)\lt0 \), então, perto de \( x_0 \), \( f \) é:</p>
  <ol><li>crescente</li><li>constante</li><li>decrescente</li></ol>
  <div class="explica">Inclinação negativa significa que, ao aumentar \( x \), \( f \) diminui.</div>
</div>

<div class="sintese"><ul>
<li>\( f'(x)=\lim_{h\to0}[f(x+h)-f(x)]/h \).</li>
<li>É inclinação da tangente, velocidade, sensibilidade e variação por unidade.</li>
<li>Aproximação linear: \( f(x)\approx f(x_0)+f'(x_0)(x-x_0) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-3
    {
      id: '6-3',
      titulo: 'Continuidade × diferenciabilidade',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Toda função de que falamos até agora tinha uma derivada em cada ponto. Será sempre assim? Pense num sinal de ligar/desligar (o número de gatos numa casa pula de 2 para 3 num instante) ou numa trilha com uma quina. Onde está a inclinação ali?</p>

<div class="ideia"><p><b>Ideia central:</b> <b>diferenciável \( \Rightarrow \) contínua</b>, mas <b>contínua \( \not\Rightarrow \) diferenciável</b>. Diferenciar exige mais que continuar: exige uma tangente bem definida.</p></div>

<h3>Por que diferenciável implica contínua</h3>
<p>Se o quociente \( [f(x+h)-f(x)]/h \) tem limite finito \( f'(x) \), então \( f(x+h)-f(x)=h\cdot\text{quociente}\to0\cdot f'(x)=0 \): \( f(x+h)\to f(x) \). Um salto impede isso, então não há derivada num salto.</p>

<h3>Três maneiras de não ser diferenciável</h3>
<figure class="diagrama">
<svg viewBox="0 0 470 170" role="img" aria-label="Três funções que não são diferenciáveis em zero: salto, bico e tangente vertical" style="max-width:100%;height:auto"><g transform="translate(10,0)"><line x1="10" y1="120" x2="140" y2="120" stroke="var(--muted)"/><line x1="75" y1="20" x2="75" y2="130" stroke="var(--muted)"/><polyline points="14.5,103.5 15.5,103.5 16.5,103.5 17.5,103.5 18.5,103.5 19.5,103.5 20.5,103.5 21.6,103.5 22.6,103.5 23.6,103.5 24.6,103.5 25.6,103.5 26.6,103.5 27.6,103.5 28.6,103.5 29.6,103.5 30.6,103.5 31.6,103.5 32.6,103.5 33.6,103.5 34.6,103.5 35.7,103.5 36.7,103.5 37.7,103.5 38.7,103.5 39.7,103.5 40.7,103.5 41.7,103.5 42.7,103.5 43.7,103.5 44.7,103.5 45.7,103.5 46.7,103.5 47.7,103.5 48.8,103.5 49.8,103.5 50.8,103.5 51.8,103.5 52.8,103.5 53.8,103.5 54.8,103.5 55.8,103.5 56.8,103.5 57.8,103.5 58.8,103.5 59.8,103.5 60.8,103.5 61.8,103.5 62.9,103.5 63.9,103.5 64.9,103.5 65.9,103.5 66.9,103.5 67.9,103.5 68.9,103.5 69.9,103.5 70.9,103.5 71.9,103.5 72.9,103.5 73.9,103.5 74.9,103.5" fill="none" stroke="var(--c1)" stroke-width="2.5"/><polyline points="75.1,48.5 76.1,48.5 77.1,48.5 78.1,48.5 79.1,48.5 80.1,48.5 81.1,48.5 82.1,48.5 83.1,48.5 84.1,48.5 85.1,48.5 86.1,48.5 87.1,48.5 88.2,48.5 89.2,48.5 90.2,48.5 91.2,48.5 92.2,48.5 93.2,48.5 94.2,48.5 95.2,48.5 96.2,48.5 97.2,48.5 98.2,48.5 99.2,48.5 100.2,48.5 101.2,48.5 102.3,48.5 103.3,48.5 104.3,48.5 105.3,48.5 106.3,48.5 107.3,48.5 108.3,48.5 109.3,48.5 110.3,48.5 111.3,48.5 112.3,48.5 113.3,48.5 114.3,48.5 115.4,48.5 116.4,48.5 117.4,48.5 118.4,48.5 119.4,48.5 120.4,48.5 121.4,48.5 122.4,48.5 123.4,48.5 124.4,48.5 125.4,48.5 126.4,48.5 127.4,48.5 128.4,48.5 129.5,48.5 130.5,48.5 131.5,48.5 132.5,48.5 133.5,48.5 134.5,48.5 135.5,48.5" fill="none" stroke="var(--c1)" stroke-width="2.5"/><circle cx="75" cy="103.5" r="3.5" fill="none" stroke="var(--c1)" stroke-width="2"/><circle cx="75" cy="48.5" r="3.5" style="fill:var(--c1)"/><text x="75" y="152" font-size="12" fill="currentColor" text-anchor="middle">salto: não é contínua</text></g><g transform="translate(160,0)"><line x1="10" y1="120" x2="140" y2="120" stroke="var(--muted)"/><line x1="75" y1="20" x2="75" y2="130" stroke="var(--muted)"/><polyline points="14.5,59.5 16.5,61.5 18.5,63.5 20.5,65.6 22.6,67.6 24.6,69.6 26.6,71.6 28.6,73.6 30.6,75.6 32.7,77.7 34.7,79.7 36.7,81.7 38.7,83.7 40.7,85.7 42.7,87.7 44.8,89.8 46.8,91.8 48.8,93.8 50.8,95.8 52.8,97.8 54.8,99.8 56.9,101.9 58.9,103.9 60.9,105.9 62.9,107.9 64.9,109.9 66.9,111.9 69,114 71,116 73,118 75,120 77,118 79,116 81.1,114 83.1,111.9 85.1,109.9 87.1,107.9 89.1,105.9 91.1,103.9 93.2,101.9 95.2,99.8 97.2,97.8 99.2,95.8 101.2,93.8 103.2,91.8 105.3,89.8 107.3,87.7 109.3,85.7 111.3,83.7 113.3,81.7 115.3,79.7 117.4,77.7 119.4,75.6 121.4,73.6 123.4,71.6 125.4,69.6 127.4,67.6 129.5,65.5 131.5,63.5 133.5,61.5 135.5,59.5" fill="none" stroke="var(--c2)" stroke-width="2.5"/><text x="75" y="152" font-size="12" fill="currentColor" text-anchor="middle">bico: |x|</text></g><g transform="translate(310,0)"><line x1="10" y1="120" x2="140" y2="120" stroke="var(--muted)"/><line x1="75" y1="20" x2="75" y2="130" stroke="var(--muted)"/><polyline points="14.5,176.8 16.5,176.1 18.5,175.5 20.5,174.8 22.6,174.1 24.6,173.4 26.6,172.7 28.6,172 30.6,171.2 32.7,170.4 34.7,169.6 36.7,168.8 38.7,167.9 40.7,167 42.7,166 44.8,165.1 46.8,164 48.8,163 50.8,161.8 52.8,160.6 54.8,159.4 56.9,158 58.9,156.5 60.9,155 62.9,153.2 64.9,151.2 66.9,149 69,146.4 71,143 73,138.3 75,120 77,101.7 79,97 81.1,93.6 83.1,91 85.1,88.8 87.1,86.8 89.1,85 91.1,83.5 93.2,82 95.2,80.6 97.2,79.4 99.2,78.2 101.2,77 103.2,76 105.3,74.9 107.3,74 109.3,73 111.3,72.1 113.3,71.2 115.3,70.4 117.4,69.6 119.4,68.8 121.4,68 123.4,67.3 125.4,66.6 127.4,65.9 129.5,65.2 131.5,64.5 133.5,63.9 135.5,63.2" fill="none" stroke="var(--c3)" stroke-width="2.5"/><text x="75" y="152" font-size="12" fill="currentColor" text-anchor="middle">tangente vertical: raiz cúbica</text></g></svg>
<figcaption>Salto (descontínua), bico (contínua, mas com dois lados de inclinações diferentes) e tangente vertical (inclinação infinita).</figcaption>
</figure>
<ul>
<li><b>Salto (descontinuidade):</b> como o degrau do número de animais. Sem continuidade, não há derivada.</li>
<li><b>Bico (quina):</b> \( f(x)=|x| \) em \( 0 \). Pela direita, o quociente vale \( +1 \); pela esquerda, \( -1 \). As derivadas laterais diferem, então não há derivada em 0.</li>
<li><b>Tangente vertical:</b> \( f(x)=\sqrt[3]{x} \) em 0 é contínua e "suave", mas o quociente \( h^{1/3}/h=h^{-2/3}\to\infty \): a inclinação é infinita.</li>
</ul>
<div class="atencao"><p><b>Pegadinha:</b> programas calculam inclinações numéricas e podem devolver um número finito (por exemplo, 0 para \( |x| \) em zero, usando diferença centrada). Se o gráfico tem um bico, desconfie do número.</p></div>

<h3>Agora em R</h3>
<pre class="r"># quociente lateral de |x| em 0: +1 pela direita, -1 pela esquerda
h &lt;- 10^-(1:4)
cbind(h, direita = abs(h) / h, esquerda = abs(-h) / (-h))
# raiz cúbica em 0: o quociente explode
h^(1/3) / h
# função degrau: o valor salta de 1 para 10 em x = 5
degrau &lt;- function(x) ifelse(x &lt; 5, 1, 10)
c(esquerda = degrau(4.999), direita = degrau(5.001))</pre>
<p>As colunas da primeira tabela são \( +1 \) e \( -1 \): derivadas laterais diferentes. O segundo vetor cresce sem parar (4,6; 21,5; 100; 464...). E o degrau salta de 1 a 10: não é contínuo em 5, logo não é diferenciável ali.</p>

<div class="quiz" data-correta="1">
  <p>A função \( f(x)=|x| \) em \( x=0 \) é:</p>
  <ol><li>contínua, mas não diferenciável</li><li>diferenciável, mas não contínua</li><li>contínua e diferenciável</li></ol>
  <div class="explica">O gráfico não tem buraco nem salto em 0 (contínua), mas tem um bico: as inclinações dos dois lados diferem.</div>
</div>

<div class="sintese"><ul>
<li>Diferenciável implica contínua; o contrário é falso.</li>
<li>Falham a derivada: saltos, bicos (laterais diferentes) e tangentes verticais.</li>
<li>Desconfie de derivadas numéricas perto de quinas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-4
    {
      id: '6-4',
      titulo: 'Regras de derivação',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Calcular todo limite à mão seria cansativo. Felizmente, poucas regras cobrem quase tudo. A ideia é partir de derivadas simples e combiná-las.</p>

<div class="ideia"><p><b>Ideia central:</b> derivadas de somas, produtos, quocientes e composições se obtêm das derivadas das partes por regras fixas.</p></div>

<table>
<tr><th>Regra</th><th>Fórmula</th></tr>
<tr><td>Constante</td><td>\( (c)'=0 \)</td></tr>
<tr><td>Constante vezes função</td><td>\( (cf)'=c\,f' \)</td></tr>
<tr><td>Potência</td><td>\( (x^n)'=n\,x^{n-1} \)</td></tr>
<tr><td>Soma e diferença</td><td>\( (f\pm g)'=f'\pm g' \)</td></tr>
<tr><td>Produto</td><td>\( (fg)'=f'g+fg' \)</td></tr>
<tr><td>Quociente</td><td>\( \Bigl(\dfrac fg\Bigr)'=\dfrac{f'g-fg'}{g^2} \)</td></tr>
<tr><td>Cadeia (função de função)</td><td>\( [f(g(x))]'=f'(g(x))\cdot g'(x) \)</td></tr>
</table>
<p>A regra do quociente tem uma forma elegante: o numerador \( f'g-fg' \) é o oposto do <b>wronskiano</b>, o determinante \( \det\begin{pmatrix}f&g\\f'&g'\end{pmatrix} \). Não precisamos dele agora; só reconheça o nome quando aparecer em equações diferenciais.</p>

<div class="exemplo"><h4>Michaelis–Menten pela regra do quociente</h4>
<p>A velocidade de uma reação enzimática é \( v(S)=\dfrac{V_{max}S}{K_m+S} \). Com \( f=V_{max}S \) e \( g=K_m+S \): \( v'(S)=\dfrac{V_{max}(K_m+S)-V_{max}S}{(K_m+S)^2}=\dfrac{V_{max}K_m}{(K_m+S)^2} \). É sempre positiva (mais substrato, mais velocidade) e decresce com \( S \) (saturação). Em \( S=K_m \): \( v'=V_{max}/(4K_m) \). Com \( V_{max}=10 \) e \( K_m=2 \): \( v'(2)=1{,}25 \).</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"Vmax*x/(Km+x)","params":{"Vmax":[2,20,1,10],"Km":[0.5,10,0.5,2]},"x":[0,20],"derivada":2,"titulo":"Michaelis–Menten e a inclinação da tangente","xl":"substrato S","yl":"velocidade v","info":"A inclinação cai à medida que S cresce: a enzima satura. Em S = Km a inclinação vale Vmax/(4·Km)."}'></div>

<h3>Agora em R</h3>
<pre class="r"># D() aplica as regras simbolicamente
mm &lt;- expression(Vmax * S / (Km + S))
dmm &lt;- D(mm, "S")
dmm
# valor em S = 2 com Vmax = 10 e Km = 2
eval(dmm, list(Vmax = 10, Km = 2, S = 2))
# regra do produto + cadeia: d/dx [x * exp(-x)]
D(expression(x * exp(-x)), "x")</pre>
<p>O R devolve \( V_{max}/(K_m+S)-V_{max}S/(K_m+S)^2 \), que é a mesma derivada escrita de outro jeito (some as frações para conferir), e 1,25 no ponto pedido. Para \( x\,e^{-x} \), a saída \( e^{-x}-xe^{-x}=(1-x)e^{-x} \) usa produto e cadeia.</p>

<div class="quiz" data-correta="2">
  <p>A derivada de \( f(x)=5x^3-2x+7 \) é:</p>
  <ol><li>\( 15x^3-2 \)</li><li>\( 15x^2-2 \)</li><li>\( 5x^2-2x \)</li></ol>
  <div class="explica">Potência: \( (x^3)'=3x^2 \), então \( 5\cdot3x^2=15x^2 \); \( (-2x)'=-2 \); a constante 7 some.</div>
</div>

<div class="sintese"><ul>
<li>Regras: constante, potência, soma, produto, quociente e cadeia.</li>
<li>Michaelis–Menten: \( v'=V_{max}K_m/(K_m+S)^2\gt0 \) e decrescente.</li>
<li>Em R, <code>D(expression, "x")</code> deriva simbolicamente.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-5
    {
      id: '6-5',
      titulo: 'Derivada implícita',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Nem toda relação entre \( x \) e \( y \) vem escrita como \( y=f(x) \). A circunferência \( x^2+y^2=1 \) é uma <b>relação</b>: dois valores de \( y \) para cada \( x \). Ainda assim, em cada ponto ela tem uma tangente. Como achar a inclinação sem isolar \( y \)?</p>

<div class="ideia"><p><b>Ideia central:</b> derive os dois lados da equação em relação a \( x \), lembrando que \( y \) depende de \( x \) (regra da cadeia: \( \frac{d}{dx}y^2=2y\,\frac{dy}{dx} \)). Depois isole \( \frac{dy}{dx} \).</p></div>

<div class="exemplo"><h4>A circunferência</h4>
<p>De \( x^2+y^2=1 \): \( 2x+2y\,y'=0\Rightarrow y'=-\dfrac xy \). No ponto \( (0{,}6;\,0{,}8) \): \( y'=-0{,}6/0{,}8=-0{,}75 \). No ponto \( (\tfrac{\sqrt2}2,\tfrac{\sqrt2}2) \): \( y'=-1 \). No topo, \( (0,1) \): \( y'=0 \) (tangente horizontal). Em \( (1,0) \), \( y=0 \) e a fórmula explode: tangente vertical.</p></div>
<figure class="diagrama">
<svg viewBox="0 0 470 220" role="img" aria-label="Circunferência de raio 1 com a reta tangente no ponto de coordenadas 0,6 e 0,8" style="max-width:100%;height:auto"><line x1="30" y1="110" x2="290" y2="110" stroke="var(--muted)"/><line x1="160" y1="15" x2="160" y2="205" stroke="var(--muted)"/><circle cx="160" cy="110" r="85" fill="none" stroke="currentColor" stroke-width="2"/><line x1="131" y1="-18" x2="291" y2="102" stroke="var(--c4)" stroke-width="2.5"/><circle cx="211" cy="42" r="5" style="fill:var(--c4)"/><g font-size="13" fill="currentColor"><text x="219" y="34">(0,6; 0,8)</text><text x="300" y="80">x² + y² = 1</text><text x="300" y="104">dy/dx = −x/y</text><text x="300" y="128" style="fill:var(--c4)">inclinação em (0,6; 0,8): −0,75</text></g></svg>
<figcaption>A tangente à circunferência em (0,6; 0,8) tem inclinação −x/y = −0,75, obtida sem isolar y.</figcaption>
</figure>

<div class="exemplo"><h4>Lei de Boyle para o ar nos pulmões</h4>
<p>A temperatura constante, \( PV=k \) (pressão vezes volume). Derivando em relação a \( P \): \( V+P\,\dfrac{dV}{dP}=0\Rightarrow\dfrac{dV}{dP}=-\dfrac VP \). Com \( V=2 \) L a \( P=1 \) atm: \( dV/dP=-2 \) L/atm. Aumentar a pressão em 0,1 atm reduz o volume em cerca de 0,2 L (exato: \( 2/1{,}1=1{,}818 \), perda de 0,182 L).</p></div>

<h3>Agora em R</h3>
<pre class="r"># conferir y' = -x/y na circunferência, por diferença finita em y = sqrt(1 - x^2)
x0 &lt;- 0.6
e &lt;- 1e-4
(sqrt(1 - (x0 + e)^2) - sqrt(1 - (x0 - e)^2)) / (2 * e)
-0.6 / 0.8
# Boyle: V = 2/P; compare a taxa -V/P com a variação real para +0,1 atm
V &lt;- function(P) 2 / P
c(taxa = -V(1) / 1, real_por_atm = (V(1.1) - V(1)) / 0.1)</pre>
<p>Os dois primeiros números coincidem (\( -0{,}75 \)): a fórmula implícita confere. No Boyle, a taxa instantânea é \( -2 \) e a variação média em 0,1 atm é \( -1{,}82 \) por atm: perto, não idêntica, porque 0,1 não é infinitesimal.</p>

<div class="quiz" data-correta="2">
  <p>Na equação \( xy=k \) (constante), \( \dfrac{dy}{dx} \) é:</p>
  <ol><li>\( y/x \)</li><li>\( -y/x \)</li><li>\( -x/y \)</li></ol>
  <div class="explica">Derivando: \( y+x\,y'=0\Rightarrow y'=-y/x \). (A opção 3 é a da circunferência.)</div>
</div>

<div class="sintese"><ul>
<li>Derive os dois lados em \( x \), com \( y=y(x) \) (regra da cadeia), e isole \( y' \).</li>
<li>Circunferência: \( y'=-x/y \). Boyle: \( dV/dP=-V/P \).</li>
<li>Onde o denominador se anula, a tangente é vertical.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-6
    {
      id: '6-6',
      titulo: 'Taxas relacionadas',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Um tumor esférico cresce: seu raio aumenta 0,05 mm por dia. E o volume, quão rápido aumenta? Raio e volume estão ligados por uma fórmula, então suas taxas de variação também estão.</p>

<div class="ideia"><p><b>Ideia central:</b> se \( x \) e \( y \) estão ligadas por uma equação e ambas dependem do tempo \( t \), derivar a equação em relação a \( t \) (derivada implícita) liga \( \frac{dx}{dt} \) e \( \frac{dy}{dt} \).</p></div>

<h3>Receita</h3>
<ol>
<li>Escreva a relação entre as grandezas (ex.: \( V=\tfrac43\pi r^3 \)).</li>
<li>Derive em relação a \( t \), com a regra da cadeia.</li>
<li>Substitua os valores do instante pedido e isole a taxa desconhecida.</li>
</ol>

<div class="exemplo"><h4>Tumor esférico</h4>
<p>\( V=\tfrac43\pi r^3\Rightarrow\dfrac{dV}{dt}=4\pi r^2\dfrac{dr}{dt} \). Quando \( r=5 \) mm e \( dr/dt=0{,}05 \) mm/dia: \( dV/dt=4\pi\cdot25\cdot0{,}05\approx15{,}7 \) mm³/dia. O mesmo \( dr/dt \) a \( r=10 \) mm daria 62,8 mm³/dia: quatro vezes mais, porque a "superfície" \( 4\pi r^2 \) é quatro vezes maior. Um crescimento linear do raio é um crescimento cúbico do volume.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"4/3*PI*x^3","x":[0,10],"y":[0,4300],"derivada":5,"titulo":"Volume V(r) da esfera: inclinação dV/dr = 4πr²","xl":"raio r (mm)","yl":"volume (mm³)","info":"A inclinação da tangente dV/dr aumenta com r. Para obter dV/dt, multiplique por dr/dt."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> substitua os números <b>depois</b> de derivar. Se trocar \( r=5 \) antes, o volume vira uma constante e a derivada some.</p></div>

<h3>Agora em R</h3>
<pre class="r"># dV/dt = 4 pi r^2 dr/dt, com r = 5 mm e dr/dt = 0.05 mm/dia
4 * pi * 5^2 * 0.05
# conferir simulando r(t) = 5 + 0.05 t e olhando V(t) num intervalo minúsculo
V &lt;- function(r) 4 / 3 * pi * r^3
r &lt;- function(t) 5 + 0.05 * t
dt &lt;- 1e-6
(V(r(dt)) - V(r(0))) / dt</pre>
<p>As duas contas dão 15,708 mm³/dia, a fórmula e a simulação numérica.</p>

<div class="quiz" data-correta="3">
  <p>Uma esfera cresce com \( dr/dt=1 \) cm/min. Quando \( r=2 \) cm, \( dV/dt \) vale:</p>
  <ol><li>\( 4\pi \) cm³/min</li><li>\( 8\pi \) cm³/min</li><li>\( 16\pi \) cm³/min</li></ol>
  <div class="explica">\( dV/dt=4\pi r^2\,dr/dt=4\pi\cdot4\cdot1=16\pi \).</div>
</div>

<div class="sintese"><ul>
<li>Taxas relacionadas: derive a relação em \( t \), depois substitua os valores.</li>
<li>Esfera: \( dV/dt=4\pi r^2\,dr/dt \).</li>
<li>Crescimento linear do raio dá crescimento cúbico do volume.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-7
    {
      id: '6-7',
      titulo: 'Elasticidade: sensibilidade relativa via derivada',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>"Se a massa de um animal aumentar 1%, em quanto aumenta seu gasto de energia?" A derivada responde em unidades absolutas (kcal por kg). Mas comparar um camundongo com um elefante pede uma resposta <b>em porcentagem</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>elasticidade</b> \( \eta(x) \) é a variação percentual de \( f \) provocada por 1% de variação de \( x \). Em termos da derivada: \( \eta(x)=x\,\dfrac{f'(x)}{f(x)} \).</p></div>

<h3>De onde vem a fórmula</h3>
<p>Aumentar \( x \) em 1% é somar \( h=0{,}01x \). Pela aproximação linear, \( f(x+h)-f(x)\approx f'(x)\,0{,}01x \). A variação percentual de \( f \) é</p>
<div class="formula">\[ \eta(x)\approx\frac{f'(x)\cdot0{,}01x}{f(x)}\times100=x\,\frac{f'(x)}{f(x)}=\frac{d\ln f}{d\ln x} \]</div>
<p>A última igualdade liga com o capítulo 4: a <b>elasticidade é a inclinação do gráfico log-log</b> no ponto.</p>

<h3>Classificação</h3>
<table>
<tr><th>\( |\eta| \)</th><th>Nome</th><th>Leitura</th></tr>
<tr><td>\( \gt1 \)</td><td>elástica</td><td>\( f \) varia proporcionalmente mais que \( x \)</td></tr>
<tr><td>\( =1 \)</td><td>isoelástica</td><td>variam na mesma proporção</td></tr>
<tr><td>\( \lt1 \)</td><td>inelástica</td><td>\( f \) varia menos que \( x \)</td></tr>
<tr><td>\( =0 \)</td><td>totalmente inelástica</td><td>\( f \) não reage</td></tr>
<tr><td>\( =\infty \)</td><td>totalmente elástica</td><td>reação desproporcional</td></tr>
</table>

<h3>Elasticidade de funções comuns</h3>
<table>
<tr><th>Função</th><th>\( \eta(x) \)</th></tr>
<tr><td>potência \( a x^b \)</td><td>\( b \) (constante!)</td></tr>
<tr><td>exponencial \( a e^{bx} \)</td><td>\( bx \)</td></tr>
<tr><td>recíproca \( b/x \)</td><td>\( -1 \)</td></tr>
<tr><td>linear \( a+bx \)</td><td>\( bx/(a+bx) \)</td></tr>
<tr><td>\( a+b\ln x \)</td><td>\( b/(a+b\ln x) \)</td></tr>
<tr><td>Michaelis–Menten \( V_{max}S/(K_m+S) \)</td><td>\( K_m/(K_m+S) \)</td></tr>
</table>
<p>Por isso a taxa metabólica \( B=70M^{0{,}75} \) tem elasticidade \( 0{,}75 \) para <b>qualquer</b> massa: é inelástica. E na enzima, a elasticidade vai de quase 1 (\( S\ll K_m \), velocidade quase proporcional ao substrato) a quase 0 (\( S\gg K_m \), saturada).</p>

<div class="viz" data-viz="funcao" data-params='{"expr":"a*x^b","params":{"a":[0.5,5,0.1,1],"b":[-2,3,0.1,0.75]},"x":[0.5,10],"derivada":3,"titulo":"Potência a·x^b: a elasticidade (no painel abaixo) é sempre b","xl":"x","yl":"y","info":"Mude x₀: f′ muda, mas a elasticidade x·f′/f continua igual a b."}'></div>

<h3>Agora em R</h3>
<pre class="r"># elasticidade numérica: x * f'(x) / f(x), com derivada por diferença centrada
eta &lt;- function(f, x, h = 1e-6) x * (f(x + h) - f(x - h)) / (2 * h) / f(x)
# potência de Kleiber: elasticidade 0.75 em qualquer massa
eta(function(m) 70 * m^0.75, c(1, 10, 1000))
# Michaelis-Menten (Vmax = 10, Km = 2): elasticidade em S = 2 deve ser Km/(Km+S) = 0.5
mm &lt;- function(S) 10 * S / (2 + S)
eta(mm, 2)
# conferir pela definição: +1% em S dá quantos % em v?
(mm(2 * 1.01) - mm(2)) / mm(2) * 100</pre>
<p>A primeira linha dá 0,75 nas três massas. A elasticidade de Michaelis–Menten em \( S=2 \) é 0,5. A conferência pela definição dá 0,4975%: bem perto de 0,5, porque 1% é pequeno mas não infinitesimal.</p>

<div class="quiz" data-correta="1">
  <p>Uma função tem \( \eta=-1 \) em todo ponto (como \( b/x \)). Se \( x \) aumenta 10% (pequeno), \( f \) aproximadamente:</p>
  <ol><li>diminui 10%</li><li>aumenta 10%</li><li>não muda</li></ol>
  <div class="explica">\( \eta=-1 \): 1% a mais em \( x \) dá 1% a menos em \( f \). É o caso de \( xy=k \), em que o produto fica constante.</div>
</div>

<div class="sintese"><ul>
<li>\( \eta=x f'/f \) = % de variação de \( f \) por 1% de variação de \( x \) = inclinação no log-log.</li>
<li>Potência \( ax^b \): \( \eta=b \). Exponencial \( ae^{bx} \): \( \eta=bx \).</li>
<li>\( |\eta|\gt1 \) elástica; \( \lt1 \) inelástica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-8
    {
      id: '6-8',
      titulo: 'Pequenas variações e taxa de variação relativa',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>A pupila do olho se dilata no escuro. Se o raio aumentar um pouco, quanto aumenta a luz que entra? Em sistemas biológicos estáveis, uma pequena mudança numa parte provoca uma pequena mudança em outra, e o cálculo diz quanto.</p>

<div class="ideia"><p><b>Ideia central:</b> para um pequeno incremento \( \delta x \), a variação absoluta é \( \delta f\approx f'(x)\,\delta x \). Dividindo por \( f \), a <b>variação relativa</b> é \( \dfrac{\delta f}{f}\approx\tau\,\delta x \), com a <b>taxa de variação relativa</b> \( \tau=\dfrac{f'}{f} \).</p></div>

<h3>Definições</h3>
<div class="formula">\[ \tau(x)=\frac{f'(x)}{f(x)},\qquad \nu=\Bigl|\frac{\delta f}{f}\Bigr|\approx|\tau(x)\,\delta x| \]</div>
<ul>
<li><b>Taxa de variação relativa</b> (\( \tau \)): quão rápido \( f \) varia em proporção ao seu tamanho atual. Para \( N=N_0e^{rt} \), \( \tau=r \) (constante). Por isso \( r \) é chamada "taxa de crescimento per capita".</li>
<li><b>Variação relativa</b> (\( \nu \)): equivale ao erro relativo ao usar um valor impreciso de \( x \).</li>
<li>Relação com a elasticidade: \( \eta=x\tau \). Ou seja, \( \dfrac{\delta f}{f}\approx\eta\,\dfrac{\delta x}{x} \).</li>
</ul>

<div class="exemplo"><h4>Pupila e área</h4>
<p>A luz que entra é proporcional à área: \( I=c\,r^2 \). Então \( \delta I\approx2cr\,\delta r \) e \( \dfrac{\delta I}{I}\approx2\,\dfrac{\delta r}r \). Um aumento de 10% no raio dá \( \approx20\% \) a mais de luz (exato: \( 1{,}1^2-1=21\% \)). A diferença entre 20% e 21% vem do termo \( c(\delta r)^2 \), que a aproximação ignora: ele é pequeno enquanto \( \delta r\le0{,}1\,r \).</p></div>
<div class="exemplo"><h4>Erro de medida no raio do tumor</h4>
<p>Superfície \( S=4\pi r^2 \) e volume \( V=\tfrac43\pi r^3 \) têm elasticidades 2 e 3 em relação a \( r \). Um erro de 5% no raio gera \( \approx10\% \) de erro na superfície e \( \approx15\% \) no volume. (Exato: 10,25% e 15,76%.) Erros relativos se multiplicam pelo expoente.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"c*x*x","params":{"c":[0.5,4,0.1,1]},"x":[0,4],"derivada":2,"titulo":"I = c·r²: perto de r₀, a tangente aproxima a curva","xl":"raio r","yl":"luz I","info":"Para pequenos δr, a reta tangente dá δI ≈ 2c·r·δr. Longe de r₀ a aproximação piora."}'></div>

<h3>Agora em R</h3>
<pre class="r"># pupila: +10% no raio; variação exata de I = c r^2 versus a aproximação 2 * (dr/r)
r0 &lt;- 1; dr &lt;- 0.1
c(exata = (r0 + dr)^2 / r0^2 - 1, aproximada = 2 * dr / r0)
# erro de 5% no raio: erro relativo exato na superfície e no volume
erro &lt;- 0.05
c(superficie = (1 + erro)^2 - 1, volume = (1 + erro)^3 - 1)
# taxa relativa de N = N0 exp(r t) é constante e igual a r
N &lt;- function(t) 100 * exp(0.3 * t)
dN &lt;- function(t) 0.3 * N(t)
dN(c(0, 5, 10)) / N(c(0, 5, 10))</pre>
<p>Primeiro: a variação exata do raio +10% é 0,21 e a aproximada, 0,20. Depois: erro de 5% no raio dá 0,1025 na superfície e 0,1576 no volume. Por último, a taxa relativa é 0,3 em qualquer instante, como previsto.</p>

<div class="quiz" data-correta="2">
  <p>Se o raio de um círculo é medido com erro relativo de 2%, o erro relativo aproximado na <b>área</b> é:</p>
  <ol><li>2%</li><li>4%</li><li>8%</li></ol>
  <div class="explica">Área \( \propto r^2 \): elasticidade 2, então \( 2\times2\%=4\% \).</div>
</div>

<div class="sintese"><ul>
<li>\( \delta f\approx f'\delta x \); variação relativa \( \delta f/f\approx\tau\,\delta x=\eta\,\delta x/x \).</li>
<li>\( \tau=f'/f \) é constante (\( =r \)) no crescimento exponencial.</li>
<li>Erros relativos se multiplicam pelo expoente: área \( \times2 \), volume \( \times3 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-9
    {
      id: '6-9',
      titulo: 'Derivadas de potência, exponencial e logaritmo, e aplicações',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>As funções do capítulo 3 (potência, exponencial, logarítmica, seno e cosseno) aparecem em quase todo modelo. Suas derivadas completam a caixa de ferramentas.</p>

<div class="ideia"><p><b>Ideia central:</b> \( e^{x} \) é a função que é a própria derivada, e é por isso que ela descreve processos com taxa proporcional ao tamanho. Com a regra da cadeia, \( (e^{kx})'=k\,e^{kx} \).</p></div>

<table>
<tr><th>\( f(x) \)</th><th>\( f'(x) \)</th></tr>
<tr><td>\( x^n \)</td><td>\( n\,x^{n-1} \) (vale para \( n \) real, ex.: \( x^{3/4} \))</td></tr>
<tr><td>\( e^{kx} \)</td><td>\( k\,e^{kx} \)</td></tr>
<tr><td>\( a^x \)</td><td>\( a^x\ln a \)</td></tr>
<tr><td>\( \ln x \)</td><td>\( 1/x \)</td></tr>
<tr><td>\( \log_a x \)</td><td>\( 1/(x\ln a) \)</td></tr>
<tr><td>\( \sin x,\ \cos x \)</td><td>\( \cos x,\ -\sin x \)</td></tr>
</table>

<h3>Quatro aplicações rápidas</h3>
<div class="exemplo"><h4>1) Energia de Lennard–Jones (potência)</h4>
<p>A energia entre duas moléculas neutras é \( V(r)=4\varepsilon\bigl[(r_0/r)^{12}-(r_0/r)^6\bigr] \). Derivando termo a termo: \( V'(r)=4\varepsilon\bigl[-12r_0^{12}r^{-13}+6r_0^6r^{-7}\bigr] \). Igualando a zero: \( r=2^{1/6}r_0\approx1{,}122\,r_0 \), distância de equilíbrio, onde \( V=-\varepsilon \) (o fundo do poço). Repulsão forte perto, atração fraca longe.</p></div>
<div class="exemplo"><h4>2) Taxa de mortalidade de Gompertz (exponencial de exponencial)</h4>
<p>A sobrevivência \( N(t)=a\,e^{-b\,e^{kt}} \) (com \( a,k\gt0 \), \( 0\lt b\lt1 \)) tem taxa relativa \( \tau=N'/N=-bk\,e^{kt} \): a <b>mortalidade</b> \( bk\,e^{kt} \) cresce exponencialmente com o tempo. É a reta do semi-log da mortalidade por idade do capítulo 4.</p></div>
<div class="exemplo"><h4>3) Temperatura e metabolismo (\( Q_{10} \))</h4>
<p>Em animais ectotérmicos, uma taxa fisiológica segue \( R(T)=R_0\,Q_{10}^{(T-T_0)/10} \). Derivando: \( R'(T)=R\,\dfrac{\ln Q_{10}}{10} \). Com \( Q_{10}=2{,}5 \), a taxa cresce cerca de 9,2% por grau Celsius (taxa relativa constante: \( \ln2{,}5/10=0{,}0916 \)).</p></div>
<div class="exemplo"><h4>4) Absorção oral e o tempo do pico</h4>
<p>Depois de uma dose oral, \( c(t)=c_0\dfrac{k_a}{k-k_a}\bigl(e^{-k_at}-e^{-kt}\bigr) \), com absorção \( k_a \) e eliminação \( k \). Derivando: \( c'(t)\propto-k_ae^{-k_at}+ke^{-kt}=0\Rightarrow t_{max}=\dfrac{\ln(k/k_a)}{k-k_a} \). Com \( k_a=1{,}5 \) h⁻¹ e \( k=0{,}2 \) h⁻¹: \( t_{max}\approx1{,}55 \) h.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"ka/(k-ka)*(exp(-ka*x)-exp(-k*x))","params":{"ka":[0.5,3,0.1,1.5],"k":[0.05,0.45,0.05,0.2]},"x":[0,16],"derivada":1.55,"titulo":"Dose oral: concentração relativa, com tangente horizontal no pico","xl":"tempo (h)","yl":"c / c0","info":"No pico a derivada é zero. Aumente ka (absorção rápida) e o pico chega mais cedo."}'></div>

<h3>Agora em R</h3>
<pre class="r"># Lennard-Jones: o mínimo da energia está em 2^(1/6) * r0
V &lt;- function(r, eps = 1, r0 = 1) 4 * eps * ((r0 / r)^12 - (r0 / r)^6)
optimize(V, c(0.9, 2))      # $minimum e $objective (= -eps)
2^(1 / 6)
# tmax da absorção oral: máximo numérico versus fórmula
ka &lt;- 1.5; k &lt;- 0.2
cp &lt;- function(t) ka / (k - ka) * (exp(-ka * t) - exp(-k * t))
c(numerico = optimize(cp, c(0, 10), maximum = TRUE)$maximum, formula = log(k / ka) / (k - ka))
# Gompertz: taxa relativa numérica versus -b k exp(k t)
a &lt;- 144; b &lt;- 0.05; kk &lt;- 0.25
N &lt;- function(t) a * exp(-b * exp(kk * t))
tau_num &lt;- function(t, h = 1e-6) (N(t + h) - N(t - h)) / (2 * h) / N(t)
rbind(numerica = tau_num(c(5, 10, 15)), formula = -b * kk * exp(kk * c(5, 10, 15)))</pre>
<p>O mínimo de Lennard–Jones é 1,1225 com valor \( -1 \). O \( t_{max} \) numérico e o da fórmula são ambos 1,55 h. E as duas linhas da tabela de Gompertz coincidem: a taxa relativa de morte cresce exponencialmente.</p>

<div class="quiz" data-correta="3">
  <p>A derivada de \( f(x)=e^{-0{,}5x} \) é:</p>
  <ol><li>\( e^{-0{,}5x} \)</li><li>\( 0{,}5\,e^{-0{,}5x} \)</li><li>\( -0{,}5\,e^{-0{,}5x} \)</li></ol>
  <div class="explica">Cadeia: \( (e^{u})'=e^{u}u' \) com \( u=-0{,}5x \) e \( u'=-0{,}5 \). Em decaimentos, a derivada é negativa e proporcional ao valor atual.</div>
</div>

<div class="sintese"><ul>
<li>\( (x^n)'=nx^{n-1} \), \( (e^{kx})'=ke^{kx} \), \( (\ln x)'=1/x \), \( (\sin x)'=\cos x \).</li>
<li>Pontos onde \( f'=0 \) dão equilíbrio (Lennard–Jones) ou pico (absorção oral).</li>
<li>Taxa relativa de \( ae^{kt} \) é \( k \); Gompertz tem mortalidade exponencial.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-10
    {
      id: '6-10',
      titulo: 'Funções hiperbólicas e a logística padrão',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Em teoria biológica, às vezes a soma ou a diferença de \( e^{x} \) e \( e^{-x} \) aparece numa fórmula: a forma de um fio pendurado, a transformação de uma correlação, a curva em S de uma probabilidade. Elas têm nomes próprios.</p>

<div class="ideia"><p><b>Ideia central:</b> as funções hiperbólicas são combinações de \( e^{x} \) e \( e^{-x} \), e se parecem com as trigonométricas: \( \cosh^2x-\sinh^2x=1 \) (como \( \cos^2+\sin^2=1 \)).</p></div>

<div class="formula">\[ \sinh x=\frac{e^{x}-e^{-x}}2,\quad \cosh x=\frac{e^{x}+e^{-x}}2,\quad \tanh x=\frac{\sinh x}{\cosh x} \]</div>
<div class="formula">\[ (\sinh x)'=\cosh x,\qquad(\cosh x)'=\sinh x,\qquad(\tanh x)'=\operatorname{sech}^2x=\frac1{\cosh^2x} \]</div>
<p>Usos: \( \cosh \) descreve a <b>catenária</b>, a curva de um fio flexível pendurado pelas pontas sob o próprio peso (como um fio de teia de aranha, \( y=a\cosh(x/a) \)); \( \tanh \) é uma curva em S com limites \( -1 \) e \( +1 \); e a inversa \( \operatorname{atanh}(r)=\tfrac12\ln\frac{1+r}{1-r} \) é a <b>transformação z de Fisher</b> do coeficiente de correlação.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":["sinh(x)","cosh(x)","tanh(x)"],"rotulos":["senh","cosh","tanh"],"x":[-3,3],"y":[-3,5],"titulo":"Funções hiperbólicas","info":"cosh é a catenária (sempre ≥ 1); tanh é uma curva em S entre −1 e 1."}'></div>

<h3>A logística padrão</h3>
<div class="formula">\[ f(x)=\frac1{1+e^{-x}}=\frac12\Bigl(1+\tanh\frac x2\Bigr),\qquad f'(x)=f(x)\bigl(1-f(x)\bigr) \]</div>
<p>A derivada é o produto "quanto já tem" vezes "quanto falta": é o coração dos modelos de crescimento limitado (capítulo 7) e da regressão logística. Máxima em \( x=0 \), onde \( f=\tfrac12 \) e \( f'=\tfrac14 \).</p>

<h3>Agora em R</h3>
<pre class="r">x &lt;- c(-1, 0.5, 2)
# identidade fundamental cosh^2 - sinh^2 = 1
cosh(x)^2 - sinh(x)^2
# logística: relação com tanh, e derivada f(1 - f) versus diferença finita
f &lt;- function(x) 1 / (1 + exp(-x))
c(f(1), 0.5 * (1 + tanh(0.5)))
h &lt;- 1e-6
c(numerica = (f(1 + h) - f(1 - h)) / (2 * h), formula = f(1) * (1 - f(1)))
# transformação de Fisher: atanh(r) = 0.5 * log((1 + r) / (1 - r))
c(atanh(0.5), 0.5 * log(1.5 / 0.5))</pre>
<p>A primeira linha dá 1 nos três pontos. As logísticas coincidem (0,7311). As derivadas, numérica e por fórmula, são iguais (0,1966). E a transformação de Fisher de \( r=0{,}5 \) é 0,5493 pelas duas contas.</p>

<div class="quiz" data-correta="1">
  <p>Na logística padrão, a inclinação é máxima em:</p>
  <ol><li>\( x=0 \), onde \( f=1/2 \)</li><li>\( x\to\infty \)</li><li>\( x=-5 \)</li></ol>
  <div class="explica">\( f'=f(1-f) \) é máxima quando \( f=\tfrac12 \), isto é, em \( x=0 \). Nas caudas \( f \) é quase 0 ou 1 e \( f' \) quase zero.</div>
</div>

<div class="sintese"><ul>
<li>\( \sinh,\cosh,\tanh \) combinam \( e^{x} \) e \( e^{-x} \); \( \cosh^2-\sinh^2=1 \); catenária \( =a\cosh(x/a) \).</li>
<li>Logística padrão \( f'=f(1-f) \), com \( f=\tfrac12(1+\tanh\tfrac x2) \).</li>
<li>\( z=\operatorname{atanh}(r) \) é a transformação de Fisher.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-11
    {
      id: '6-11',
      titulo: 'Segunda derivada, concavidade, curvatura e cinemática',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>A primeira derivada diz se \( f \) sobe ou desce. A pergunta seguinte é: sobe cada vez mais rápido ou cada vez mais devagar? É a derivada da derivada.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>segunda derivada</b> \( f'' \) mede como a inclinação muda. \( f''\gt0 \): curva <b>côncava para cima</b> (inclinação aumentando, como um sorriso). \( f''\lt0 \): <b>côncava para baixo</b>. Onde \( f'' \) troca de sinal há um <b>ponto de inflexão</b>.</p></div>

<h3>Curvatura</h3>
<p>A <b>curvatura</b> mede o quanto a curva se afasta de uma reta, num ponto liso (sem bico):</p>
<div class="formula">\[ \kappa(x)=\frac{f''(x)}{\bigl(1+f'(x)^2\bigr)^{3/2}},\qquad r(x)=\frac1{|\kappa(x)|} \]</div>
<p>\( \kappa \) tem o sinal de \( f'' \). Reta: \( \kappa=0 \). Quanto maior \( |\kappa| \), mais fechada a curva; o raio \( r \) é o da <b>circunferência osculadora</b>, a que melhor "abraça" a curva ali.</p>
<div class="exemplo"><h4>O sino \( f(x)=e^{-x^2} \)</h4>
<p>\( f'=-2xe^{-x^2} \), \( f''=(4x^2-2)e^{-x^2} \). Então \( f''\lt0 \) perto de 0 (côncava para baixo, no cume) e \( f''\gt0 \) longe (côncava para cima, nas caudas). A inflexão ocorre em \( 4x^2=2 \), isto é, \( x=\pm1/\sqrt2\approx\pm0{,}707 \). No cume, \( f'(0)=0 \) e \( f''(0)=-2 \), então \( \kappa(0)=-2 \) e o raio de curvatura é 0,5. (Este é o formato de uma distribuição normal sem normalização: os pontos de inflexão ficam a um desvio-padrão da média.)</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":["exp(-x*x)","-2*x*exp(-x*x)","(4*x*x-2)*exp(-x*x)"],"rotulos":["f","f′ (inclinação)","f″ (concavidade)"],"x":[-3,3],"y":[-2,2],"titulo":"f = e^(−x²), f′ e f″","info":"f′ = 0 no cume; f″ muda de sinal em ±0,707 (inflexões)."}'></div>

<h3>Cinemática: posição, velocidade, aceleração</h3>
<p>Se \( s(t) \) é a posição, \( v=s' \) é a velocidade e \( a=v'=s'' \) é a aceleração. Corpo em queda: \( s=\tfrac12gt^2 \), \( v=gt \), \( a=g\approx9{,}8 \) m/s². Corpo oscilando (um membro, um pêndulo): \( s=A\sin\omega t \), \( v=A\omega\cos\omega t \), \( a=-\omega^2s \): a aceleração sempre aponta contra o deslocamento, é o que "puxa de volta".</p>

<h3>Agora em R</h3>
<pre class="r">f &lt;- expression(exp(-x^2))
f1 &lt;- D(f, "x")
f2 &lt;- D(f1, "x")
# valores em x = 0 e na inflexão x = 1/sqrt(2)
vals &lt;- function(x) c(f = eval(f, list(x = x)), f1 = eval(f1, list(x = x)), f2 = eval(f2, list(x = x)))
rbind(x0 = vals(0), inflexao = vals(1 / sqrt(2)))
# curvatura no cume: kappa = f'' / (1 + f'^2)^(3/2)
kappa &lt;- function(x) eval(f2, list(x = x)) / (1 + eval(f1, list(x = x))^2)^(3 / 2)
c(kappa_0 = kappa(0), raio = 1 / abs(kappa(0)))</pre>
<p>Em \( x=0 \): \( f''=-2 \) (côncava para baixo). Em \( x=1/\sqrt2 \): \( f''=0 \) (inflexão). A curvatura no cume é \( -2 \) e o raio, 0,5, como calculado.</p>

<div class="quiz" data-correta="2">
  <p>Se \( f''(x)\gt0 \) num intervalo, o gráfico de \( f \) ali é:</p>
  <ol><li>côncavo para baixo</li><li>côncavo para cima</li><li>uma reta</li></ol>
  <div class="explica">\( f''\gt0 \): a inclinação aumenta com \( x \), a curva "sorri". Reta tem \( f''=0 \).</div>
</div>

<div class="sintese"><ul>
<li>\( f''\gt0 \): côncava para cima; \( f''\lt0 \): para baixo; troca de sinal: inflexão.</li>
<li>\( \kappa=f''/(1+f'^2)^{3/2} \); raio de curvatura \( 1/|\kappa| \).</li>
<li>Cinemática: \( v=s' \), \( a=s'' \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-12
    {
      id: '6-12',
      titulo: 'Extremos locais: condições necessária e suficiente',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Onde a concentração de um fármaco atinge o pico? Qual tamanho de corpo minimiza o custo energético? Máximos e mínimos são os pontos de interesse de quase todo problema aplicado. A derivada ajuda a achá-los, mas com uma ressalva importante.</p>

<div class="ideia"><p><b>Ideia central:</b> num máximo ou mínimo local no <b>interior</b> do domínio, onde \( f \) é diferenciável, a tangente é horizontal: \( f'(x_0)=0 \) (ponto estacionário). Mas ter \( f'=0 \) <b>não basta</b> para ser extremo.</p></div>

<h3>Testes</h3>
<ul>
<li><b>Segunda derivada:</b> se \( f'(x_0)=0 \) e \( f''(x_0)\lt0 \), máximo local; se \( f''(x_0)\gt0 \), mínimo local. Se \( f''(x_0)=0 \), o teste é inconclusivo.</li>
<li><b>Primeira derivada:</b> se \( f' \) muda de + para −, máximo; de − para +, mínimo; se não muda de sinal, não é extremo.</li>
</ul>

<h3>Necessário, suficiente, nenhum, ou os dois?</h3>
<table>
<tr><th>Condição</th><th>Tipo</th><th>Por quê</th></tr>
<tr><td>\( f'(x_0)=0 \) (para extremo interior diferenciável)</td><td>necessária, não suficiente</td><td>todo extremo desse tipo a cumpre, mas \( x^3 \) em 0 a cumpre sem ser extremo</td></tr>
<tr><td>\( f'(x_0)=0 \) e \( f''(x_0)\gt0 \)</td><td>suficiente, não necessária</td><td>garante mínimo, mas \( x^4 \) tem mínimo em 0 com \( f''(0)=0 \)</td></tr>
<tr><td>\( f' \) muda de sinal em \( x_0 \) (\( f \) contínua)</td><td>necessária e suficiente</td><td>é exatamente o que define o extremo</td></tr>
</table>
<p>Há ainda o caso em que nem \( f' \) existe: \( |x| \) tem mínimo em 0 sem derivada.</p>

<h3>Os três casos clássicos em \( x=0 \)</h3>
<table>
<tr><th>Função</th><th>\( f'(0) \)</th><th>\( f''(0) \)</th><th>O que acontece</th></tr>
<tr><td>\( x^4 \)</td><td>0</td><td>0</td><td><b>mínimo</b> (\( f' \) vai de − a +): suficiente falha, e mesmo assim é extremo</td></tr>
<tr><td>\( x^3 \)</td><td>0</td><td>0</td><td><b>não é extremo</b>: ponto de inflexão estacionário (\( f'\ge0 \) dos dois lados)</td></tr>
<tr><td>\( \sqrt[3]{x} \)</td><td>não existe (\( +\infty \))</td><td>não existe</td><td><b>não é extremo</b>: tangente vertical, sempre crescente</td></tr>
</table>

<div class="viz" data-viz="funcao" data-params='{"expr":["x^3","x^4","cbrt(x)"],"rotulos":["x³","x⁴","raiz cúbica"],"x":[-1.5,1.5],"y":[-1.5,2],"titulo":"Três pontos especiais em x = 0","info":"Só x⁴ tem extremo em 0. As outras duas atravessam o ponto sempre crescendo."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> máximos e mínimos também podem estar na <b>fronteira</b> do domínio, onde a derivada pode não ser zero (veja otimização). E um extremo local pode não ser o <b>absoluto</b>: o maior ou menor valor em todo o domínio.</p></div>

<h3>Agora em R</h3>
<pre class="r"># teste da primeira derivada: sinal de f' logo antes e logo depois de x = 0
d &lt;- function(f, x, h = 1e-6) (f(x + h) - f(x - h)) / (2 * h)
fs &lt;- list(x3 = function(x) x^3,
           x4 = function(x) x^4,
           raiz_cubica = function(x) sign(x) * abs(x)^(1 / 3))
sapply(fs, function(f) c(antes = sign(d(f, -0.1)), depois = sign(d(f, 0.1))))</pre>
<p>Cada coluna mostra o sinal de \( f' \) antes e depois de 0. \( x^4 \): \( -1 \) e \( +1 \) (mínimo). \( x^3 \) e a raiz cúbica: \( +1 \) e \( +1 \) (sem extremo).</p>

<div class="quiz" data-correta="3">
  <p>\( f'(x_0)=0 \) é, para extremos interiores de funções diferenciáveis:</p>
  <ol><li>condição suficiente</li><li>condição necessária e suficiente</li><li>condição necessária, mas não suficiente</li></ol>
  <div class="explica">Todo extremo interior diferenciável cumpre \( f'=0 \) (necessária), mas \( x^3 \) cumpre sem ter extremo (não suficiente).</div>
</div>

<div class="sintese"><ul>
<li>Extremo interior diferenciável exige \( f'=0 \); \( f'=0 \) sozinho não garante extremo.</li>
<li>\( f'=0 \) com \( f''\lt0 \): máximo; com \( f''\gt0 \): mínimo; com \( f''=0 \): use a primeira derivada.</li>
<li>\( x^4 \): mínimo; \( x^3 \): inflexão estacionária; \( \sqrt[3]{x} \): tangente vertical, sem extremo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-13
    {
      id: '6-13',
      titulo: 'Otimização: voo de pombo, favo de abelha',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>A seleção natural frequentemente favorece soluções que gastam menos (energia, cera, tempo). Quando o custo é uma função de uma variável, o cálculo encontra o menor valor.</p>

<div class="ideia"><p><b>Ideia central:</b> para minimizar (ou maximizar) uma função \( f \) num intervalo: (1) ache os pontos com \( f'=0 \); (2) compare \( f \) neles <b>e nas extremidades</b> do intervalo; (3) o menor (ou maior) valor é o absoluto.</p></div>

<div class="exemplo"><h4>Pombo-correio e o lago</h4>
<p>Um pombo solto num ponto a 4 km da margem (perpendicular à margem) quer chegar a um pombal situado 10 km adiante ao longo da margem. Voar sobre a água custa mais energia: \( 1{,}5 \) unidades por km, contra 1 por km em terra (modelo simplificado). Se ele alcança a margem a \( x \) km do ponto mais próximo:</p>
<div class="formula">\[ E(x)=1{,}5\sqrt{16+x^2}+(10-x),\qquad E'(x)=\frac{1{,}5\,x}{\sqrt{16+x^2}}-1=0\ \Rightarrow\ x^*=\frac{4}{\sqrt{1{,}5^2-1}}\approx3{,}58\text{ km} \]</div>
<p>\( E(x^*)\approx14{,}47 \). Nas extremidades: \( E(0)=16 \) (atravessar direto até o ponto mais próximo e voar em terra) e \( E(10)\approx16{,}16 \) (voar direto sobre a água). O mínimo é interior: <b>fazer um desvio compensa</b>. Se a água custasse só 1,05 vez o custo em terra, \( x^*\gt10 \) e o ótimo cairia na fronteira (voo direto).</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"cw*sqrt(16+x*x)+(10-x)","params":{"cw":[1.05,3,0.05,1.5]},"x":[0,10],"derivada":3.58,"titulo":"Custo de energia E(x) do voo, em função do ponto de chegada à margem","xl":"x (km ao longo da margem)","yl":"energia (unidades)","info":"No mínimo a tangente é horizontal. Reduza cw perto de 1: o mínimo vai para a fronteira x = 10."}'></div>

<h3>Outros exemplos clássicos</h3>
<ul>
<li><b>Favo de abelha:</b> a área de cera de cada célula, para um volume dado, depende do ângulo \( \theta \) do fundo. Derivando e igualando a zero obtém-se \( \cos\theta=1/\sqrt3 \), isto é, \( \theta\approx54{,}74^\circ \), independente do tamanho da célula. Medidas nos favos reais ficam muito perto desse ângulo, o que sugere seleção natural.</li>
<li><b>Ramificação vascular:</b> o ângulo em que um vaso se ramifica pode ser escolhido de modo a minimizar a resistência total ao fluxo; o mesmo procedimento (derivar a resistência e igualar a zero) dá o ângulo ótimo em função dos raios dos vasos.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r"># pombo: mínimo numérico de E(x) em [0, 10]
cw &lt;- 1.5
E &lt;- function(x) cw * sqrt(16 + x^2) + (10 - x)
optimize(E, c(0, 10))
# fórmula do ponto ótimo e valores nas fronteiras
c(x_otimo = 4 / sqrt(cw^2 - 1), E_em_0 = E(0), E_em_10 = E(10))
# favo de abelha: f(theta) = 6hs + 1.5 s^2 (sqrt(3)/sin(theta) - cot(theta)); com h = s = 1
fa &lt;- function(th) 6 + 1.5 * (sqrt(3) / sin(th) - cos(th) / sin(th))
c(otimo = optimize(fa, c(0.3, 1.5))$minimum, formula = acos(1 / sqrt(3)))</pre>
<p>O pombo tem mínimo em \( x\approx3{,}578 \) com \( E=14{,}47 \), menor que nas duas fronteiras (16 e 16,16). Para o favo, o ângulo numérico e \( \arccos(1/\sqrt3) \) coincidem em 0,9553 rad (54,7°).</p>

<div class="quiz" data-correta="2">
  <p>Para achar o mínimo absoluto de \( f \) em \( [a,b] \), você deve comparar \( f \):</p>
  <ol><li>só nos pontos com \( f'=0 \)</li><li>nos pontos com \( f'=0 \) e em \( a \) e \( b \)</li><li>só em \( a \) e \( b \)</li></ol>
  <div class="explica">O extremo pode estar no interior (\( f'=0 \)) ou na fronteira. Só comparando todos os candidatos se acha o absoluto.</div>
</div>

<div class="sintese"><ul>
<li>Candidatos a extremo absoluto: pontos com \( f'=0 \) e as fronteiras do domínio.</li>
<li>Pombo: desvio ótimo \( x^*=4/\sqrt{c^2-1} \); favo: \( \theta=\arccos(1/\sqrt3)\approx54{,}7^\circ \).</li>
<li>Em R, <code>optimize()</code> confere o resultado analítico.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-14
    {
      id: '6-14',
      titulo: 'Aproximação de Taylor',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Quase todo gráfico é curvo, e muitas funções (\( e^x \), \( \sin x \)) são trabalhosas de calcular. Perto de um ponto, porém, podemos trocá-las por polinômios simples, com erro pequeno.</p>

<div class="ideia"><p><b>Ideia central:</b> perto de \( x_0 \), \( f \) é bem aproximada por um polinômio construído com suas derivadas em \( x_0 \). A aproximação de ordem 1 é a <b>reta tangente</b>; a de ordem 2 acrescenta a <b>curvatura</b>.</p></div>

<div class="formula">\[ f(x)\approx\underbrace{f(x_0)+f'(x_0)(x-x_0)}_{\text{afim (reta tangente)}}+\underbrace{\tfrac12f''(x_0)(x-x_0)^2}_{\text{correção quadrática}} \]</div>

<div class="exemplo"><h4>\( e^{x} \) perto de 0</h4>
<p>\( f=f'=f''=e^x \) vale 1 em 0. Logo \( e^x\approx1+x \) (afim) e \( e^x\approx1+x+\tfrac{x^2}2 \) (quadrática). Em \( x=0{,}5 \): real \( 1{,}6487 \); afim \( 1{,}5 \); quadrática \( 1{,}625 \). Cada termo a mais melhora a aproximação perto de 0.</p></div>
<div class="exemplo"><h4>\( \sin x \) perto de 0</h4>
<p>\( f(0)=0 \), \( f'(0)=1 \), \( f''(0)=0 \). Então \( \sin x\approx x \) (a mesma da seção de limites, \( \sin x/x\to1 \)); o próximo termo é \( -x^3/6 \). Em \( x=0{,}5 \): real \( 0{,}4794 \); \( x=0{,}5 \); \( x-x^3/6=0{,}4792 \).</p></div>
<p>Foi justamente a aproximação afim que usamos para justificar a fórmula da elasticidade e as pequenas variações.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":["exp(x)","1+x","1+x+x*x/2"],"rotulos":["e^x","afim 1 + x","quadrática 1 + x + x²/2"],"x":[-2,2],"y":[-1,8],"titulo":"Taylor de e^x em torno de 0","info":"Perto de 0 as três coincidem; longe, a quadrática segue a curva por mais tempo que a reta."}'></div>

<h3>Agora em R</h3>
<pre class="r">x &lt;- c(0.1, 0.5, 1)
afim &lt;- 1 + x
quad &lt;- 1 + x + x^2 / 2
# valor real e erros absolutos das duas aproximações
data.frame(x, real = exp(x), erro_afim = abs(exp(x) - afim), erro_quad = abs(exp(x) - quad))
# seno: x e x - x^3/6 em x = 0.5
c(real = sin(0.5), afim = 0.5, cubica = 0.5 - 0.5^3 / 6)</pre>
<p>Em cada linha o erro da quadrática é bem menor que o da afim, e ambos crescem à medida que \( x \) se afasta de 0. Para o seno, o termo cúbico traz \( 0{,}4792 \), quase igual a \( 0{,}4794 \).</p>

<div class="quiz" data-correta="1">
  <p>A aproximação de Taylor de ordem 1 de \( f \) em \( x_0 \) é:</p>
  <ol><li>a reta tangente em \( x_0 \)</li><li>uma parábola</li><li>a reta secante entre \( x_0 \) e 0</li></ol>
  <div class="explica">\( f(x_0)+f'(x_0)(x-x_0) \) é a equação da reta tangente.</div>
</div>

<div class="sintese"><ul>
<li>Ordem 1: \( f(x_0)+f'(x_0)(x-x_0) \) (tangente). Ordem 2: soma \( \tfrac12f''(x_0)(x-x_0)^2 \).</li>
<li>\( e^x\approx1+x+x^2/2 \); \( \sin x\approx x-x^3/6 \) perto de 0.</li>
<li>O erro cresce com a distância a \( x_0 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-15
    {
      id: '6-15',
      titulo: 'Derivada de função definida por partes',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Quando uma segunda dose de um remédio é tomada, a curva de concentração passa a obedecer a outra fórmula. Muitos fenômenos têm "regimes". Como derivar uma função que muda de expressão num ponto?</p>

<div class="ideia"><p><b>Ideia central:</b> em cada pedaço, derive normalmente. Na <b>junção</b> \( x_0 \), verifique duas coisas: a função é <b>contínua</b> ali e as <b>derivadas laterais coincidem</b>: \( f'_-(x_0)=f'_+(x_0) \). Se as duas condições valem, há derivada; caso contrário, não.</p></div>

<div class="exemplo"><h4>Junção suave</h4>
<p>\( f(x)=x^2 \) se \( x\lt1 \) e \( f(x)=2x-1 \) se \( x\ge1 \). Continuidade em 1: \( 1^2=1 \) e \( 2\cdot1-1=1 \) ✓. Derivadas laterais: \( 2x|_{x=1}=2 \) e \( (2x-1)'=2 \) ✓. Logo \( f \) é diferenciável em 1, com \( f'(1)=2 \). A reta \( 2x-1 \) é exatamente a tangente da parábola em 1, por isso a junção é suave.</p></div>
<div class="exemplo"><h4>Junção com bico</h4>
<p>\( g(x)=x^2 \) se \( x\lt0 \) e \( g(x)=x \) se \( x\ge0 \). Contínua em 0 (ambos valem 0), mas as derivadas laterais são \( 0 \) (da esquerda) e \( 1 \) (da direita): <b>não é diferenciável</b> em 0.</p></div>
<p>Em farmacocinética, ao descrever duas doses orais, a concentração deve ser <b>contínua</b> no instante da segunda dose: a curva errada tem um salto. Já a derivada pode ter um bico ali (a inclinação muda de repente quando a nova dose começa a ser absorvida).</p>

<div class="viz" data-viz="funcao" data-params='{"expr":"x<1 ? x*x : 2*x-1","x":[-1,3],"y":[-1,6],"derivada":1,"titulo":"Função por partes com junção suave em x = 1","info":"Passe a tangente por x₀ = 1: a inclinação é 2 dos dois lados."}'></div>

<h3>Agora em R</h3>
<pre class="r"># quocientes laterais na junção, com h pequeno
h &lt;- 1e-6
f &lt;- function(x) ifelse(x &lt; 1, x^2, 2 * x - 1)
g &lt;- function(x) ifelse(x &lt; 0, x^2, x)
rbind(f_em_1 = c(esquerda = (f(1) - f(1 - h)) / h, direita = (f(1 + h) - f(1)) / h),
      g_em_0 = c(esquerda = (g(0) - g(-h)) / h, direita = (g(h) - g(0)) / h))</pre>
<p>Para \( f \), as duas derivadas laterais são \( \approx2 \) (diferenciável). Para \( g \), são \( \approx0 \) e \( 1 \) (bico, não diferenciável).</p>

<div class="quiz" data-correta="3">
  <p>Uma função por partes é derivável na junção \( x_0 \) quando:</p>
  <ol><li>os dois pedaços têm o mesmo valor em \( x_0 \), apenas</li><li>os dois pedaços têm a mesma fórmula</li><li>é contínua em \( x_0 \) e as derivadas laterais coincidem</li></ol>
  <div class="explica">Só a continuidade não basta (bico); as duas condições juntas garantem a derivada.</div>
</div>

<div class="sintese"><ul>
<li>Derive cada pedaço; na junção teste continuidade e derivadas laterais.</li>
<li>Contínua mas com laterais diferentes: bico, sem derivada.</li>
<li>Saltos impedem a derivada.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-16
    {
      id: '6-16',
      titulo: 'Derivadas parciais: gasto energético basal',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>O gasto de energia em repouso de uma pessoa depende da massa, da estatura e da idade. Quanto muda o gasto se só a massa aumentar um quilo, mantendo tudo o mais igual?</p>

<div class="ideia"><p><b>Ideia central:</b> numa função de várias variáveis, a <b>derivada parcial</b> em relação a uma variável é a derivada comum, tratando as demais como <b>constantes</b>. Mede o efeito de uma variável com as outras fixas. (Prévia do capítulo 8.)</p></div>

<div class="exemplo"><h4>Equação de Harris–Benedict</h4>
<p>Uma versão da equação estima o gasto energético basal (GEB, kcal/dia), para homens adultos, por \( \text{GEB}=66+13{,}7P+5H-6{,}8A \), com massa \( P \) (kg), estatura \( H \) (cm) e idade \( A \) (anos). As derivadas parciais são \( \partial\text{GEB}/\partial P=13{,}7 \), \( \partial\text{GEB}/\partial H=5 \) e \( \partial\text{GEB}/\partial A=-6{,}8 \) kcal/dia por unidade: um quilo a mais soma 13,7 kcal/dia; um ano a mais subtrai 6,8.</p>
<p>Para \( P=70 \), \( H=175 \), \( A=30 \): \( \text{GEB}=66+959+875-204=1\,696 \) kcal/dia. Elasticidades parciais \( \eta_x=x\,\partial f/\partial x\,/f \): massa \( 13{,}7\cdot70/1696=0{,}565 \); estatura \( 5\cdot175/1696=0{,}516 \); idade \( -6{,}8\cdot30/1696=-0{,}120 \). Um aumento de 1% na massa muda o GEB em cerca de 0,57%, o maior efeito percentual; 1% a mais de idade reduz 0,12%. (Fórmula de uso didático; há versões revisadas e para mulheres.)</p></div>

<div class="atencao"><p><b>Pegadinha:</b> o símbolo \( \partial \) (e não \( d \)) avisa que há outras variáveis fixas. Comparar derivadas absolutas (13,7 contra 5) é enganoso porque as unidades diferem. Use as <b>elasticidades</b> para comparar.</p></div>

<h3>Agora em R</h3>
<pre class="r">geb &lt;- expression(66 + 13.7 * P + 5 * H - 6.8 * A)
pt &lt;- list(P = 70, H = 175, A = 30)
valor &lt;- eval(geb, pt)
parciais &lt;- sapply(c("P", "H", "A"), function(v) eval(D(geb, v), pt))
elasticidade &lt;- parciais * unlist(pt) / valor
rbind(parciais, elasticidade)
valor</pre>
<p>A primeira linha traz 13,7; 5; −6,8 (as derivadas parciais). A segunda traz 0,565; 0,516; −0,120 (as elasticidades). O GEB é 1696 kcal/dia.</p>

<div class="quiz" data-correta="2">
  <p>Ao calcular \( \partial f/\partial x \) de \( f(x,y)=3x+y^2 \), trata-se \( y \) como:</p>
  <ol><li>variável que também muda</li><li>constante</li><li>zero</li></ol>
  <div class="explica">\( y \) fica fixo: \( \partial f/\partial x=3 \). Para \( \partial f/\partial y=2y \), \( x \) é que fica fixo.</div>
</div>

<div class="sintese"><ul>
<li>\( \partial f/\partial x \): derive em \( x \), com as outras variáveis constantes.</li>
<li>Para comparar variáveis de unidades diferentes, use elasticidades parciais.</li>
<li>No GEB, a massa é a variável de maior efeito percentual.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-17
    {
      id: '6-17',
      titulo: 'Integral e antiderivada: acumular e medir áreas',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Um fármaco é eliminado e sua concentração cai de hora em hora. Quanto "exposição total" o corpo recebeu em 10 horas? Não é a concentração; é a concentração <b>acumulada ao longo do tempo</b>. A derivada decompõe uma quantidade em taxas; a integral faz o caminho de volta: soma pedacinhos para recuperar o total.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>integral definida</b> \( \int_a^bf(x)\,dx \) é a <b>área com sinal</b> entre o gráfico de \( f \) e o eixo \( x \), de \( a \) a \( b \). Ela é o limite de somas de retângulos finos.</p></div>

<h3>Da soma de retângulos ao limite</h3>
<p>Divida \( [a,b] \) em fatias de largura \( \Delta x \). Se \( f \) é positiva e decrescente, retângulos <b>por dentro</b> dão uma área menor \( A_l \) e retângulos <b>por fora</b> dão uma área maior \( A_u \). A diferença é só a faixa mais à esquerda menos a mais à direita: \( A_u-A_l=[f(a)-f(b)]\,\Delta x\to0 \) quando \( \Delta x\to0 \). Como as duas se espremem no mesmo valor, esse limite comum é a área:</p>
<div class="formula">\[ A=\lim_{\Delta x\to0}A_l=\lim_{\Delta x\to0}A_u=\int_a^bf(x)\,dx \]</div>
<ul>
<li><b>Integrando:</b> \( f(x) \). <b>Variável de integração:</b> \( x \). <b>Limites:</b> \( a \) e \( b \).</li>
<li>Áreas acima do eixo \( x \) contam <b>positivo</b>; abaixo, <b>negativo</b>.</li>
<li>Se \( f \) é uma taxa (por unidade de \( x \)), a integral é o total acumulado.</li>
</ul>

<h3>Antiderivada (integral indefinida)</h3>
<p>Uma <b>antiderivada</b> de \( f \) é uma função \( I \) com \( I'=f \). Há infinitas: \( x^2+c \) tem derivada \( 2x \) para qualquer constante \( c \). Escreve-se \( \int f(x)\,dx=I(x)+C \).</p>

<div class="exemplo"><h4>Exposição total a um fármaco (AUC)</h4>
<p>Com \( C(t)=20\,e^{-0{,}2t} \) mg/L, a área sob a curva (<b>AUC</b>, em mg·h/L) de 0 a 10 h é \( \int_0^{10}20e^{-0{,}2t}dt=100(1-e^{-2})\approx86{,}5 \). É a medida padrão de exposição em farmacologia.</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":"20*exp(-0.2*x)","x":[0,15],"y":[0,22],"area":[0,10],"titulo":"Área sob C(t) = 20·e^(−0,2t): a exposição acumulada (AUC)","xl":"tempo (h)","yl":"concentração (mg/L)","info":"Mexa em a e b: a área acumulada aparece no painel abaixo."}'></div>

<h3>Agora em R</h3>
<pre class="r"># somas de retângulos (esquerda e direita) para C(t) = 20 exp(-0.2 t) em [0, 10]
g &lt;- function(t) 20 * exp(-0.2 * t)
exato &lt;- 100 * (1 - exp(-2))
for (n in c(5, 20, 100, 1000)) {
  dx &lt;- 10 / n
  esq &lt;- sum(g(seq(0, 10 - dx, length.out = n)) * dx)   # usa o início de cada fatia
  dir &lt;- sum(g(seq(dx, 10, length.out = n)) * dx)       # usa o fim de cada fatia
  cat(n, round(esq, 3), round(dir, 3), round(exato, 3), "\n")
}</pre>
<p>Cada linha mostra o número de retângulos, a soma pela esquerda, a soma pela direita e o valor exato (86,466). Como \( C \) é decrescente, a soma da esquerda é sempre maior e a da direita menor; as duas se espremem em 86,47 quando \( n \) cresce (com 1000 retângulos: 86,553 e 86,380).</p>

<div class="quiz" data-correta="3">
  <p>Uma função positiva e decrescente é aproximada por retângulos usando o <b>valor da esquerda</b> de cada fatia. A soma obtida é:</p>
  <ol><li>menor que a área</li><li>igual à área</li><li>maior que a área</li></ol>
  <div class="explica">Como a função cai, o valor à esquerda de cada fatia é o maior da fatia; o retângulo "sobra" acima da curva. É a soma superior \( A_u \).</div>
</div>

<div class="sintese"><ul>
<li>\( \int_a^bf \) = área com sinal = limite de somas de retângulos.</li>
<li>Antiderivada: \( I'=f \); \( \int f=I+C \).</li>
<li>Se \( f \) é uma taxa, a integral é o total acumulado (AUC, dose, deslocamento).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-18
    {
      id: '6-18',
      titulo: 'Teorema fundamental do cálculo e propriedades da integral',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Somar infinitos retângulos parece difícil. Mas existe um atalho espetacular: se você conhece uma função cuja derivada é \( f \), a integral de \( f \) vira uma subtração de dois números.</p>

<div class="ideia"><p><b>Ideia central:</b> <b>derivar e integrar são operações inversas</b>. Se \( I'=f \), então \( \int_a^bf(x)\,dx=I(b)-I(a) \).</p></div>

<h3>Teorema fundamental do cálculo (TFC)</h3>
<p>Seja \( F(x)=\int_a^xf(t)\,dt \) a "área acumulada" de \( a \) até \( x \). Então \( F(a)=0 \) e</p>
<div class="formula">\[ F'(x)=f(x)\qquad\Longleftrightarrow\qquad \frac{d}{dx}\int_a^xf(t)\,dt=f(x) \]</div>
<p>Intuição: quando \( x \) avança um pouquinho \( dx \), a área ganha uma faixa de altura \( f(x) \) e largura \( dx \); logo a taxa de crescimento da área é \( f(x) \). Como duas antiderivadas diferem por constante, \( F=I-I(a) \) e</p>
<div class="formula">\[ \int_a^bf(x)\,dx=I(b)-I(a)=\bigl[I(x)\bigr]_a^b \]</div>
<div class="exemplo"><h4>Dois cálculos</h4>
<p>\( \int_0^5(x^2+3x)\,dx=\Bigl[\tfrac{x^3}3+\tfrac{3x^2}2\Bigr]_0^5=\tfrac{125}3+\tfrac{75}2\approx79{,}17 \). E \( \int_0^{\pi}\sin x\,dx=[-\cos x]_0^{\pi}=1-(-1)=2 \). Já \( \int_0^{2\pi}\sin x\,dx=0 \): a área positiva (de 0 a \( \pi \)) cancela a negativa (de \( \pi \) a \( 2\pi \)). A <i>área total</i> (sem sinal) é 4.</p></div>

<h3>Propriedades</h3>
<table>
<tr><th>Propriedade</th><th>Fórmula</th></tr>
<tr><td>Aditividade nos intervalos</td><td>\( \int_a^bf=\int_a^cf+\int_c^bf \)</td></tr>
<tr><td>Inverter os limites</td><td>\( \int_a^bf=-\int_b^af \)</td></tr>
<tr><td>Constante</td><td>\( \int kf=k\int f \)</td></tr>
<tr><td>Soma</td><td>\( \int(f+g)=\int f+\int g \)</td></tr>
</table>

<div class="viz" data-viz="funcao" data-params='{"expr":"sin(x)","x":[0,6.2832],"y":[-1.3,1.3],"area":[0,3.1416],"titulo":"Área com sinal de sen(x): mexa nos limites","info":"De 0 a π: +2. De 0 a 2π: 0 (as áreas se cancelam)."}'></div>

<h3>Agora em R</h3>
<pre class="r"># integral definida numérica com integrate()
integrate(sin, 0, 2 * pi)                          # área com sinal: ~0
integrate(function(x) abs(sin(x)), 0, 2 * pi)      # área total sem sinal: 4
# TFC: a derivada da área acumulada F(x) é f(x). Teste com f(t) = 3 t^2 (F(x) = x^3)
F &lt;- function(x) integrate(function(t) 3 * t^2, 0, x)$value
h &lt;- 1e-6
c(dF_dx = (F(2 + h) - F(2)) / h, f_em_2 = 3 * 2^2)</pre>
<p>A primeira integral dá ~0 (da ordem de \( 10^{-16} \)), a segunda dá 4. E a taxa de crescimento da área acumulada em \( x=2 \) é 12, igual ao valor de \( f(2)=3\cdot4 \): é o TFC em ação.</p>

<div class="quiz" data-correta="1">
  <p>Se \( F(x)=\int_0^xe^{-t^2}dt \), então \( F'(x) \) é:</p>
  <ol><li>\( e^{-x^2} \)</li><li>\( -2xe^{-x^2} \)</li><li>\( F(x)/x \)</li></ol>
  <div class="explica">Pelo TFC, derivar a integral com limite superior \( x \) devolve o integrando calculado em \( x \), sem precisar achar uma antiderivada.</div>
</div>

<div class="sintese"><ul>
<li>TFC: \( \frac{d}{dx}\int_a^xf=f(x) \) e \( \int_a^bf=I(b)-I(a) \).</li>
<li>Áreas abaixo do eixo contam negativo (\( \int_0^{2\pi}\sin=0 \)).</li>
<li>Propriedades: aditividade, inversão dos limites, linearidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-19
    {
      id: '6-19',
      titulo: 'Integral numérica em R e tabela de integrais',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Nem toda função tem antiderivada em fórmula, e muitas vezes você só tem <b>medidas</b> (concentrações em horários discretos). Aí a integral é calculada numericamente.</p>

<div class="ideia"><p><b>Ideia central:</b> com a <b>tabela de antiderivadas</b> e o TFC você resolve os casos simples; para o resto, o computador soma pedacinhos (<code>integrate()</code>) ou integra dados medidos com a <b>regra do trapézio</b>.</p></div>

<h3>Tabela essencial (\( C \) é a constante de integração)</h3>
<table>
<tr><th>\( f(x) \)</th><th>\( \int f(x)\,dx \)</th></tr>
<tr><td>\( x^n \) (\( n\ne-1 \))</td><td>\( \dfrac{x^{n+1}}{n+1}+C \)</td></tr>
<tr><td>\( 1/x \)</td><td>\( \ln|x|+C \)</td></tr>
<tr><td>\( e^{kx} \) (\( k\ne0 \))</td><td>\( \dfrac{e^{kx}}k+C \)</td></tr>
<tr><td>\( a^x \)</td><td>\( \dfrac{a^x}{\ln a}+C \)</td></tr>
<tr><td>\( \sin x \), \( \cos x \)</td><td>\( -\cos x+C \), \( \sin x+C \)</td></tr>
<tr><td>\( \cosh x \), \( \sinh x \)</td><td>\( \sinh x+C \), \( \cosh x+C \)</td></tr>
<tr><td>\( \dfrac1{1+x^2} \)</td><td>\( \arctan x+C \)</td></tr>
</table>
<p>Cada linha é a tabela de derivadas lida de trás para frente. Para casos mais ricos, existem listas longas de integrais (Wikipédia, tábuas) e programas simbólicos.</p>

<h3>Regra do trapézio para dados medidos</h3>
<p>Com pares \( (t_i,C_i) \), ligue os pontos por retas e some as áreas dos trapézios: \( \sum\frac{C_i+C_{i+1}}2\,(t_{i+1}-t_i) \). Para \( \text{AUC}_{0\to\infty} \) acrescenta-se a cauda extrapolada \( C_{\text{último}}/k \), onde \( k \) é a taxa de eliminação.</p>
<div class="exemplo"><h4>AUC por trapézios</h4>
<p>Concentrações (mg/L) em \( t=0,1,2,4,6,8,12 \) h: 20; 16,4; 13,4; 9,0; 6,0; 4,0; 1,8. A regra do trapézio dá \( \text{AUC}_{0\to12}\approx92{,}1 \) mg·h/L. O valor exato da curva \( 20e^{-0{,}2t} \) é 90,9: o trapézio <b>superestima</b> porque a curva é convexa (fica abaixo das cordas). Acrescentando a cauda \( 1{,}8/0{,}2=9 \): \( \text{AUC}_{0\to\infty}\approx101{,}1 \) (o valor teórico é 100).</p></div>

<div class="atencao"><p><b>Pegadinha:</b> integral imprópria (limite infinito) pode divergir. <code>integrate(function(x) x, 0, Inf)</code> dá erro "probably divergent". Já uma exponencial decrescente converge.</p></div>

<h3>Agora em R</h3>
<pre class="r"># (1) integrate(): a integral da exponencial até o infinito converge (AUC total = 20/0.2 = 100)
integrate(function(t) 20 * exp(-0.2 * t), 0, Inf)
# (2) uma integral que não converge: o R avisa
r &lt;- try(integrate(function(x) x, 0, Inf), silent = TRUE)
cat(r)
# (3) polinômio: conferir com a antiderivada x^3/3 + 1.5 x^2 em [0, 5]
integrate(function(x) x^2 + 3 * x, 0, 5)
5^3 / 3 + 1.5 * 5^2
# (4) regra do trapézio com dados medidos
t &lt;- c(0, 1, 2, 4, 6, 8, 12)
C &lt;- c(20, 16.4, 13.4, 9.0, 6.0, 4.0, 1.8)
auc12 &lt;- sum(diff(t) * (head(C, -1) + tail(C, -1)) / 2)
k &lt;- -coef(lm(log(C) ~ t))[[2]]       # taxa de eliminação estimada nos logs
c(AUC_0_12 = auc12, AUC_infinito = auc12 + tail(C, 1) / k)</pre>
<p>(1) dá 100. (2) mostra a mensagem de divergência. (3) dá 79,1667 nas duas formas. (4) dá \( \text{AUC}_{0\to12}=92{,}1 \), \( k\approx0{,}201 \) e \( \text{AUC}_{0\to\infty}\approx101{,}1 \).</p>

<div class="quiz" data-correta="2">
  <p>A antiderivada de \( e^{3x} \) é:</p>
  <ol><li>\( 3e^{3x}+C \)</li><li>\( \tfrac13e^{3x}+C \)</li><li>\( e^{3x}+C \)</li></ol>
  <div class="explica">Derive a resposta: \( (\tfrac13e^{3x})'=\tfrac13\cdot3e^{3x}=e^{3x} \) ✓. A regra da cadeia "pede" dividir por \( k \).</div>
</div>

<div class="sintese"><ul>
<li>Tabela de antiderivadas = tabela de derivadas ao contrário.</li>
<li><code>integrate(f, a, b)</code> aceita limites infinitos e avisa se divergir.</li>
<li>Dados medidos: regra do trapézio; AUC\( _\infty \) = AUC\( _{0\to t_{ult}} \) + \( C_{ult}/k \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-20
    {
      id: '6-20',
      titulo: 'Média de uma função: concentração média, PAM e AUIC',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>A temperatura de um laboratório oscila ao longo do dia. Qual é "a" temperatura? A pressão no pulso sobe e desce a cada batimento. Qual é "a" pressão arterial? Para uma grandeza que varia continuamente, a média é uma integral.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>média de \( f \) em \( [t_0,t_1] \)</b> é a área dividida pela largura \( T=t_1-t_0 \). Geometricamente: troque a figura curva por um retângulo de mesma base e mesma área; a altura é a média.</p></div>
<div class="formula">\[ \bar u=\frac1T\int_{t_0}^{t_1}f(t)\,dt \]</div>

<div class="exemplo"><h4>Concentração média</h4>
<p>Para \( C(t)=20e^{-0{,}2t} \) de 0 a 10 h: \( \bar C=86{,}47/10\approx8{,}65 \) mg/L. A concentração começa em 20 e acaba em 2,7; a média, 8,65, fica mais perto do fim, porque a curva passa mais tempo nos valores baixos.</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":["20*exp(-0.2*x)","8.6466"],"rotulos":["C(t)","média em [0, 10]"],"x":[0,12],"y":[0,22],"area":[0,10],"titulo":"A média de C(t) em [0, 10] h é a altura do retângulo de mesma área","xl":"tempo (h)","yl":"mg/L","info":"A área sombreada é igual à do retângulo de altura 8,65 e largura 10."}'></div>

<div class="exemplo"><h4>Pressão arterial média (PAM)</h4>
<p>A PAM é a média da pressão ao longo do ciclo cardíaco. Como a pressão passa mais tempo perto da diastólica do que da sistólica, a PAM é <b>menor que a média aritmética</b> das duas. Em repouso, uma aproximação clássica é \( \text{PAM}\approx\text{PAD}+\tfrac13(\text{PAS}-\text{PAD}) \). Para 120/80 mmHg: \( 80+13{,}3=93 \) mmHg. Para 112/47 mmHg: \( 47+21{,}7\approx69 \), contra 79,5 da média aritmética. (Aproximação válida para frequências cardíacas normais; em taquicardia a fração muda.)</p></div>
<div class="exemplo"><h4>AUIC (área sob a curva inibitória)</h4>
<p>Em antimicrobianos, relaciona-se a exposição ao fármaco com a sensibilidade do microrganismo: \( \text{AUIC}=\dfrac{\text{AUC}_{0\to24}}{\text{CIM}} \), com CIM = concentração inibitória mínima. Para nossa curva, \( \text{AUC}_{0\to24}=100(1-e^{-4{,}8})\approx99{,}2 \) mg·h/L. Com CIM = 2 mg/L: \( \text{AUIC}\approx49{,}6 \) h (a meta clínica depende do fármaco e do patógeno).</p></div>

<h3>Agora em R</h3>
<pre class="r">C &lt;- function(t) 20 * exp(-0.2 * t)
# média de C em [0, 10]: integral dividida pela largura
integrate(C, 0, 10)$value / 10
# AUC de 0 a 24 h e AUIC com CIM = 2 mg/L
auc24 &lt;- integrate(C, 0, 24)$value
c(AUC24 = auc24, AUIC = auc24 / 2)
# PAM aproximada: PAD + (PAS - PAD)/3
pam &lt;- function(pas, pad) pad + (pas - pad) / 3
c(pam(120, 80), pam(112, 47))</pre>
<p>A média é 8,65 mg/L. A AUC de 24 h é 99,18 e o AUIC, 49,6. As PAMs são 93,3 e 68,7 mmHg.</p>

<div class="quiz" data-correta="1">
  <p>A média de \( f(t)=2t \) em \( [0,4] \) é:</p>
  <ol><li>4</li><li>8</li><li>16</li></ol>
  <div class="explica">\( \int_0^42t\,dt=16 \), dividida pela largura 4, dá 4. (É o valor no meio do intervalo, porque \( f \) é linear.)</div>
</div>

<div class="sintese"><ul>
<li>\( \bar u=\frac1T\int f \): altura do retângulo de mesma área.</li>
<li>PAM \( \approx \) PAD \( +\tfrac13 \)(PAS \( - \)PAD); AUIC \( =\text{AUC}_{24}/\text{CIM} \).</li>
<li>Média aritmética e média por integral só coincidem em casos simétricos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-21
    {
      id: '6-21',
      titulo: 'Centroide, fluxo laminar e volume por fatias',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Onde fica o "ponto de equilíbrio" de uma região plana? Quanto sangue passa por um vaso por segundo? E como estimar o volume de um órgão a partir de cortes? Três perguntas diferentes, uma mesma ferramenta: somar contribuições infinitesimais.</p>

<div class="ideia"><p><b>Ideia central:</b> quando a grandeza varia de ponto a ponto, "total" e "média ponderada" viram integrais: integre (valor local) \( \times \) (tamanho do pedacinho).</p></div>

<h3>Centroide (centro de massa) de uma região sob \( y=f(x) \)</h3>
<p>Para a região entre a curva e o eixo \( x \), de \( a \) a \( b \), com área \( A=\int_a^bf \):</p>
<div class="formula">\[ \bar x=\frac1A\int_a^bx\,f(x)\,dx,\qquad \bar y=\frac1A\int_a^b\tfrac12f(x)^2\,dx \]</div>
<div class="exemplo"><h4>O arco \( f(x)=1-x^2 \) em \( [-1,1] \)</h4>
<p>\( A=\tfrac43 \). Por simetria, \( \bar x=0 \). \( \bar y=\dfrac{1}{4/3}\cdot\tfrac12\int_{-1}^1(1-x^2)^2dx=\dfrac34\cdot\tfrac12\cdot\tfrac{16}{15}=\tfrac25 \). O centroide é \( (0;\,0{,}4) \): abaixo da metade da altura (1), porque a região é mais larga embaixo.</p></div>

<h3>Fluxo laminar de sangue (Poiseuille)</h3>
<p>Num vaso cilíndrico de raio \( R \), o escoamento laminar tem perfil parabólico: velocidade máxima no eixo e zero na parede, \( v(r)=v_{max}(1-r^2/R^2) \). O fluxo total \( Q \) soma a velocidade por todos os anéis de raio \( r \) e espessura \( dr \) (área \( 2\pi r\,dr \)):</p>
<div class="formula">\[ Q=\int_0^Rv(r)\,2\pi r\,dr=v_{max}\,2\pi\Bigl[\tfrac{R^2}2-\tfrac{R^2}4\Bigr]=\frac{\pi R^2\,v_{max}}2,\qquad \bar v=\frac{Q}{\pi R^2}=\frac{v_{max}}2 \]</div>
<p>A velocidade média no vaso é <b>metade da máxima</b>. (Se \( R \) duplica com o mesmo \( v_{max} \), o fluxo quadruplica.)</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"vm*(1-x*x)","params":{"vm":[0.2,2,0.1,1]},"x":[-1,1],"y":[0,2],"titulo":"Perfil parabólico de velocidade no vaso (R = 1)","xl":"posição radial r/R","yl":"velocidade","info":"A velocidade é máxima no eixo e nula na parede. Fluxo Q = π R² vmax/2."}'></div>

<h3>Volume por fatias</h3>
<p>Se a área da seção transversal de um órgão numa altura \( z \) é \( A(z) \), seu volume é \( V=\int A(z)\,dz \) (princípio de Cavalieri). Na estereologia (medir estruturas 3D a partir de cortes 2D), vale ainda que, para cortes aleatórios, a <b>fração de área</b> ocupada por uma estrutura estima sua <b>fração de volume</b> (princípio de Delesse).</p>

<h3>Agora em R</h3>
<pre class="r"># centroide de f(x) = 1 - x^2 em [-1, 1]
f &lt;- function(x) 1 - x^2
A &lt;- integrate(f, -1, 1)$value
xbar &lt;- integrate(function(x) x * f(x), -1, 1)$value / A
ybar &lt;- integrate(function(x) 0.5 * f(x)^2, -1, 1)$value / A
c(A = A, xbar = xbar, ybar = ybar)
# fluxo de Poiseuille com R = 1 e vmax = 1: Q = pi/2 e velocidade média 1/2
Q &lt;- integrate(function(r) (1 - r^2) * 2 * pi * r, 0, 1)$value
c(Q = Q, pi_sobre_2 = pi / 2, v_media = Q / pi)</pre>
<p>Os resultados são \( A=1{,}333 \), \( \bar x=0 \), \( \bar y=0{,}4 \), e \( Q=1{,}5708=\pi/2 \) com velocidade média 0,5.</p>

<div class="quiz" data-correta="2">
  <p>Num fluxo laminar de sangue em um vaso, a velocidade média é, em relação à velocidade máxima (no eixo):</p>
  <ol><li>igual</li><li>metade</li><li>um quarto</li></ol>
  <div class="explica">Com perfil parabólico \( v=v_{max}(1-r^2/R^2) \), a integral sobre a seção dá \( \bar v=v_{max}/2 \).</div>
</div>

<div class="sintese"><ul>
<li>Centroide: \( \bar x=\frac1A\int xf \), \( \bar y=\frac1A\int\frac12f^2 \).</li>
<li>Fluxo laminar: \( Q=\int v\,2\pi r\,dr=\pi R^2v_{max}/2 \); \( \bar v=v_{max}/2 \).</li>
<li>Volume = \( \int A(z)\,dz \); fração de área estima fração de volume.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-22
    {
      id: '6-22',
      titulo: 'Derivada e integral em R: simbólico e numérico',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>O R faz cálculo de dois jeitos: <b>simbólico</b> (devolve uma fórmula) e <b>numérico</b> (devolve números por aproximação). Saber qual usar poupa tempo e evita erros.</p>

<div class="ideia"><p><b>Ideia central:</b> para <b>derivadas</b>, use <code>D()</code> (ou <code>Deriv</code>, <code>calculus</code>) quando tiver uma fórmula, e <code>numDeriv</code> quando tiver apenas uma função. Para <b>integrais</b>, use <code>integrate()</code>.</p></div>

<table>
<tr><th>Ferramenta</th><th>O que faz</th><th>Exemplo</th></tr>
<tr><td><code>D(expression(...), "x")</code></td><td>derivada simbólica (base)</td><td><code>D(expression(x^2+3*x), "x")</code></td></tr>
<tr><td><code>deriv(~ f, "x", function.arg = TRUE)</code></td><td>função que devolve valor e gradiente (base)</td><td>usada em ajustes de curvas</td></tr>
<tr><td><code>Deriv::Deriv()</code></td><td>derivada simbólica, com simplificação</td><td><code>Deriv("x^2+3*x")</code></td></tr>
<tr><td><code>calculus::derivative()</code></td><td>simbólica ou numérica, de ordem qualquer</td><td><code>order = 2</code></td></tr>
<tr><td><code>numDeriv::grad()</code>, <code>hessian()</code></td><td>derivadas numéricas de qualquer função</td><td>funções com <code>if</code> e laços</td></tr>
<tr><td><code>integrate(f, a, b)</code></td><td>integral definida numérica</td><td>aceita <code>Inf</code></td></tr>
</table>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="Deriv,numDeriv,calculus">f &lt;- expression(x^2 + 3 * x)
# 1) base: derivada de 1ª e 2ª ordem, e valor em x = 2
d1 &lt;- D(f, "x")
d2 &lt;- D(d1, "x")
d1
c(d1_em_2 = eval(d1, list(x = 2)), d2 = eval(d2, list(x = 2)))
# 2) pacote Deriv: devolve uma fórmula já simplificada
Deriv::Deriv("x^2 * exp(-x)")
# 3) numDeriv: gradiente e hessiana numéricos de uma função qualquer
g &lt;- function(x) x^2 + 3 * x
c(grad = numDeriv::grad(g, 2), hess = numDeriv::hessian(g, 2))
# 4) calculus: derivada simbólica e valor numérico
calculus::derivative(f = f, var = c(x = 2))
# 5) deriv() com function.arg: valor e gradiente juntos
fd &lt;- deriv(~ x^2 + 3 * x, "x", function.arg = TRUE)
fd(2)</pre>
<p>As quatro abordagens devolvem a mesma derivada em \( x=2 \) (7), e <code>hessian</code> dá a segunda derivada (2). <code>deriv(..., function.arg = TRUE)</code> devolve uma função que calcula valor e gradiente juntos. Em geral, use <code>D()</code> ou <code>Deriv</code> quando quiser a fórmula, e <code>numDeriv</code> quando só tiver uma função de R sem fórmula manipulável.</p>

<div class="quiz" data-correta="2">
  <p>Você tem uma função de R complicada (com <code>if</code> e laços) e quer sua derivada num ponto. O mais prático é:</p>
  <ol><li><code>D()</code></li><li><code>numDeriv::grad()</code></li><li>derivar à mão e digitar</li></ol>
  <div class="explica"><code>D()</code> só entende expressões simples. <code>numDeriv</code> calcula por diferenças finitas com extrapolação, para qualquer função numérica.</div>
</div>

<div class="sintese"><ul>
<li>Simbólico: <code>D()</code>, <code>deriv()</code>, <code>Deriv::Deriv()</code>, <code>calculus::derivative()</code>.</li>
<li>Numérico: <code>numDeriv::grad()</code> e <code>hessian()</code>; <code>integrate()</code> para integrais.</li>
<li>Sempre confira um caso simples à mão.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 6-23
    {
      id: '6-23',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<p>Os primeiros são conceituais e de cálculo; os três últimos usam R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Para \( f(t)=t^2 \), calcule a taxa média entre \( t=1 \) e \( t=3 \) e a taxa instantânea em \( t=2 \). Compare.</p>
  <details><summary>Dica</summary><p>Média: \( [f(3)-f(1)]/2 \). Instantânea: \( f'(2) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Média: \( (9-1)/2=4 \). Instantânea: \( f'(t)=2t\Rightarrow f'(2)=4 \). Coincidem porque, numa parábola, a inclinação da secante é a da tangente no ponto médio do intervalo.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Derive: (a) \( 3x^2-5x+2 \); (b) \( x\,e^{2x} \); (c) \( \dfrac{x+1}{x-1} \).</p>
  <details><summary>Dica</summary><p>(a) regra da potência; (b) produto e cadeia; (c) quociente.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( 6x-5 \). (b) \( e^{2x}+x\cdot2e^{2x}=(1+2x)e^{2x} \). (c) \( \dfrac{1\cdot(x-1)-(x+1)\cdot1}{(x-1)^2}=\dfrac{-2}{(x-1)^2} \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Classifique cada função em \( x=2 \) (contínua? diferenciável?): (a) \( |x-2| \); (b) \( x^2 \); (c) \( f(x)=1 \) se \( x\lt2 \), \( f(x)=3 \) se \( x\ge2 \).</p>
  <details><summary>Dica</summary><p>Procure bico ou salto.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) Contínua, com bico: não diferenciável. (b) Contínua e diferenciável (\( f'(2)=4 \)). (c) Salto de 1 para 3: descontínua, logo não diferenciável.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Na elipse \( x^2+4y^2=4 \), ache \( dy/dx \) no ponto \( (\sqrt2,\ \sqrt2/2) \).</p>
  <details><summary>Dica</summary><p>Derive implicitamente: \( 2x+8y\,y'=0 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( y'=-\dfrac{x}{4y}=-\dfrac{\sqrt2}{4\cdot\sqrt2/2}=-\dfrac12 \). (Confira que o ponto está na elipse: \( 2+4\cdot\tfrac12=4 \) ✓.)</p><p><b>Resposta:</b> \( -1/2 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Uma pessoa de 1,7 m anda a 1,2 m/s afastando-se de um poste de 4 m. Com que rapidez cresce o comprimento da sombra? E a ponta da sombra, com que velocidade se move no chão?</p>
  <details><summary>Dica</summary><p>Triângulos semelhantes: com \( x \) a distância da pessoa ao poste e \( s \) o comprimento da sombra, \( s/1{,}7=(x+s)/4 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>De \( 4s=1{,}7x+1{,}7s \): \( s=\dfrac{1{,}7}{2{,}3}x \). Então \( ds/dt=\dfrac{1{,}7}{2{,}3}\cdot1{,}2\approx0{,}887 \) m/s. A ponta está em \( x+s=\dfrac4{2{,}3}x \), com velocidade \( \dfrac4{2{,}3}\cdot1{,}2\approx2{,}087 \) m/s. As duas taxas são constantes, independentes da posição.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> (a) Se \( B\propto M^{3/4} \), em quanto aumenta aproximadamente \( B \) quando \( M \) aumenta 20%? Compare com o valor exato. (b) Para Michaelis–Menten com \( K_m=2 \), em que \( S \) a elasticidade vale 0,9?</p>
  <details><summary>Dica</summary><p>(a) \( \delta B/B\approx\eta\,\delta M/M \). (b) \( \eta=K_m/(K_m+S) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( \eta=0{,}75 \): \( 0{,}75\cdot20\%=15\% \). Exato: \( 1{,}2^{0{,}75}-1\approx14{,}65\% \). (b) \( 2/(2+S)=0{,}9\Rightarrow2+S=2{,}22\Rightarrow S\approx0{,}222 \). Quando \( S\ll K_m \), a elasticidade é quase 1.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Para \( f(x)=x^3-3x \), ache os extremos locais e os extremos absolutos em \( [-2,2] \).</p>
  <details><summary>Dica</summary><p>\( f'=0 \); classifique com \( f'' \); compare também as pontas.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( f'=3x^2-3=0\Rightarrow x=\pm1 \). \( f''=6x \): em \( x=-1 \), \( f''\lt0 \): máximo local (\( f=2 \)); em \( x=1 \), \( f''\gt0 \): mínimo local (\( f=-2 \)). Pontas: \( f(-2)=-2 \), \( f(2)=2 \). Máximo absoluto 2 (em \( x=-1 \) e em \( x=2 \)); mínimo absoluto \( -2 \) (em \( x=1 \) e em \( x=-2 \)).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Calcule: (a) \( \int_0^2(3x^2+2)\,dx \); (b) \( \int_1^e\dfrac1x\,dx \); (c) a média de \( x^2 \) em \( [0,3] \).</p>
  <details><summary>Dica</summary><p>Use a tabela de antiderivadas e o TFC; a média é a integral dividida pela largura.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( [x^3+2x]_0^2=8+4=12 \). (b) \( [\ln x]_1^e=1-0=1 \). (c) \( \int_0^3x^2dx=9 \); dividido por 3: média 3.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Para \( f(x)=e^{-x^2/2} \) (o "sino" padrão sem normalização), calcule \( f'(1) \) de três modos: <code>D()</code>, <code>numDeriv::grad</code> e a fórmula \( -xe^{-x^2/2} \).</p>
  <details><summary>Dica</summary><p>Use <code>expression(exp(-x^2/2))</code> com <code>eval(..., list(x = 1))</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>A derivada é \( -x\,e^{-x^2/2} \), que em \( x=1 \) vale \( -e^{-0{,}5}\approx-0{,}6065 \). Os três métodos concordam; o numérico tem erro minúsculo.</p>
<pre class="r" data-pacotes="numDeriv">f &lt;- expression(exp(-x^2 / 2))
c(simbolico = eval(D(f, "x"), list(x = 1)),
  numerico = numDeriv::grad(function(x) exp(-x^2 / 2), 1),
  formula = -exp(-0.5))</pre>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> No problema do pombo (4 km de água, 10 km ao longo da margem), ache o ponto ótimo se a água custar 2 vezes a terra. Em seguida, calcule a razão de custos \( c \) abaixo da qual o ótimo cai na fronteira \( x=10 \) (voo direto).</p>
  <details><summary>Dica</summary><p>\( x^*=4/\sqrt{c^2-1} \). A fronteira é atingida quando \( x^*\ge10 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Com \( c=2 \): \( x^*=4/\sqrt3\approx2{,}309 \) km. O ótimo cai na fronteira quando \( 4/\sqrt{c^2-1}\ge10\iff c^2-1\le0{,}16\iff c\le\sqrt{1{,}16}\approx1{,}077 \): se a água custa menos de 7,7% a mais que a terra, o voo direto é o melhor.</p>
<pre class="r">E &lt;- function(x, cw) cw * sqrt(16 + x^2) + (10 - x)
optimize(E, c(0, 10), cw = 2)$minimum     # perto de 2.309
4 / sqrt(3)
sqrt(1 + (4 / 10)^2)                        # razão crítica, ~1.077</pre>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R)</b> Concentrações (mg/L) após dose oral, nos tempos 0; 0,5; 1; 2; 4; 8; 12 h: 0; 12; 15; 11; 6,5; 1,9; 0,55. Calcule \( \text{AUC}_{0\to12} \) pela regra do trapézio, o tempo observado do pico, a taxa terminal \( k \) (com os 3 últimos pontos, em escala log), \( \text{AUC}_{0\to\infty} \) e a concentração média em 0–12 h.</p>
  <details><summary>Dica</summary><p>Trapézio: <code>sum(diff(t) * (head(C,-1) + tail(C,-1)) / 2)</code>; \( k \) é menos a inclinação de <code>lm(log(C[5:7]) ~ t[5:7])</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>A fase terminal é de eliminação exponencial, por isso o ajuste em log com os três últimos pontos dá \( k \). \( \text{AUC}_{0\to12}\approx61{,}95 \) mg·h/L; pico observado em \( t=1 \) h; \( k\approx0{,}309 \) h⁻¹; cauda \( 0{,}55/0{,}309\approx1{,}78 \); \( \text{AUC}_{0\to\infty}\approx63{,}7 \); média em 12 h \( =61{,}95/12\approx5{,}16 \) mg/L.</p>
<pre class="r">t &lt;- c(0, 0.5, 1, 2, 4, 8, 12)
C &lt;- c(0, 12, 15, 11, 6.5, 1.9, 0.55)
auc &lt;- sum(diff(t) * (head(C, -1) + tail(C, -1)) / 2)
k &lt;- -coef(lm(log(C[5:7]) ~ t[5:7]))[[2]]
c(AUC_0_12 = auc, t_pico = t[which.max(C)], k = k,
  AUC_inf = auc + tail(C, 1) / k, media_0_12 = auc / 12)</pre>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------ 6-24
    {
      id: '6-24',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206610',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>Taxa média e instantânea</td><td>\( \Delta f/\Delta x \) (secante) \( \to f'(x) \) (tangente)</td><td><code>(f(x+h)-f(x))/h</code></td></tr>
<tr><td>Derivada</td><td>\( f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h \); aproximação linear</td><td><code>D()</code></td></tr>
<tr><td>Diferenciabilidade</td><td>diferenciável \( \Rightarrow \) contínua; falham salto, bico, tangente vertical</td><td>quocientes laterais</td></tr>
<tr><td>Regras</td><td>potência, soma, produto, quociente, cadeia; \( (e^{kx})'=ke^{kx} \), \( (\ln x)'=1/x \)</td><td><code>D()</code>, <code>Deriv</code></td></tr>
<tr><td>Implícita e taxas relacionadas</td><td>derive os dois lados; \( x^2+y^2=1\Rightarrow y'=-x/y \); \( dV/dt=4\pi r^2dr/dt \)</td><td>conferir por diferenças</td></tr>
<tr><td>Elasticidade e variação relativa</td><td>\( \eta=xf'/f=d\ln f/d\ln x \); \( \delta f/f\approx\eta\,\delta x/x \); \( \tau=f'/f \)</td><td>função <code>eta()</code></td></tr>
<tr><td>Hiperbólicas, logística</td><td>\( \cosh^2-\sinh^2=1 \); \( f'=f(1-f) \); \( z=\operatorname{atanh}r \)</td><td><code>tanh()</code>, <code>atanh()</code></td></tr>
<tr><td>\( f'' \), curvatura</td><td>\( f''\gt0 \) para cima; \( \kappa=f''/(1+f'^2)^{3/2} \)</td><td><code>D(D(f,"x"),"x")</code></td></tr>
<tr><td>Extremos, otimização</td><td>\( f'=0 \) necessário, não suficiente; compare com as fronteiras</td><td><code>optimize()</code></td></tr>
<tr><td>Taylor</td><td>\( f(x_0)+f'(x_0)(x-x_0)+\tfrac12f''(x_0)(x-x_0)^2 \)</td><td>erro numérico em tabela</td></tr>
<tr><td>Por partes e parciais</td><td>continuidade e laterais iguais; \( \partial f/\partial x \) com as outras constantes</td><td><code>D(expr, "P")</code></td></tr>
<tr><td>Integral e TFC</td><td>\( \int_a^bf=I(b)-I(a) \); \( \frac d{dx}\int_a^xf=f(x) \)</td><td><code>integrate()</code></td></tr>
<tr><td>Integral numérica</td><td>trapézios: \( \sum\frac{C_i+C_{i+1}}2\Delta t \); \( \text{AUC}_\infty=\text{AUC}+C_{ult}/k \)</td><td><code>diff()</code>, <code>head()</code>, <code>tail()</code></td></tr>
<tr><td>Aplicações da integral</td><td>média \( \frac1T\int f \); centroide; \( Q=\int v\,2\pi r\,dr \)</td><td><code>integrate()</code></td></tr>
</table>

<div class="sintese"><ul>
<li>A derivada mede a taxa instantânea de variação; a integral acumula taxas em totais, e o TFC mostra que são inversas.</li>
<li>Elasticidade e taxa relativa transformam derivadas em percentuais, comparáveis entre escalas.</li>
<li>Extremos, otimização e aproximação de Taylor aproveitam \( f' \) e \( f'' \) para entender e simplificar funções biológicas.</li>
</ul></div>
`,
    },
  ],
});
