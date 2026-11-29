registrarCapitulo('biomatematica', {
  n: 2,
  titulo: 'Função e relação',
  objetivos: [
    'Descrever relações e funções com o plano e o produto cartesiano',
    'Distinguir relação de função; achar domínio, imagem, composta e inversa',
    'Dominar a função constante e a linear (afim) e usar elasticidade e semi-elasticidade para medir sensibilidade relativa',
    'Reconhecer função limitada, máximos e mínimos, monotonicidade, raízes e outras propriedades do gráfico',
    'Formular um problema simples de programação linear e resolvê-lo pelos vértices',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '2-1',
      titulo: 'Plano e produto cartesiano',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Um experimento testa três doses de um fármaco (0, 5 e 10 mg) em quatro tempos de observação (1, 2, 4 e 8 h). Quantos tratamentos distintos existem? E como desenhá-los num mapa? A matemática dessa pergunta é o produto cartesiano.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>par ordenado</b> \( (x,y) \) é um ponto do plano: \( x \) é a abscissa, \( y \) a ordenada. A <b>ordem importa</b>: \( (3,2)\neq(2,3) \). O conjunto de todos os pares com \( x\in A \) e \( y\in B \) é o <b>produto cartesiano</b> \( A\times B \).</p></div>

<h3>Par ordenado e plano cartesiano</h3>
<p>Dois pares são iguais se e somente se as coordenadas correspondentes são iguais: \( (x_1,y_1)=(x_2,y_2)\iff x_1=x_2 \) e \( y_1=y_2 \). O conjunto de todos os pares de reais é \( \mathbb{R}^2=\mathbb{R}\times\mathbb{R} \), o <b>plano cartesiano</b>: duas retas reais perpendiculares que se cruzam na origem \( (0,0) \).</p>
<p>Na matemática pura as coordenadas são números. Nas aplicações, cada eixo carrega uma <b>unidade</b> (dose em mg, tempo em h), e é preciso rotular os eixos.</p>

<figure class="diagrama">
<svg viewBox="0 0 600 240" width="600" style="max-width:100%">
  <g style="stroke:currentColor"><line x1="40" y1="205" x2="250" y2="205"/><line x1="40" y1="205" x2="40" y2="10"/>
  <line x1="340" y1="205" x2="550" y2="205"/><line x1="340" y1="205" x2="340" y2="10"/></g>
  <g style="fill:currentColor;font-size:11px;text-anchor:middle">
    <text x="78" y="220">1</text><text x="116" y="220">2</text><text x="154" y="220">3</text><text x="192" y="220">4</text><text x="230" y="220">5</text>
    <text x="378" y="220">1</text><text x="416" y="220">2</text><text x="454" y="220">3</text><text x="492" y="220">4</text><text x="530" y="220">5</text>
    <text x="30" y="171">1</text><text x="30" y="133">2</text><text x="30" y="95">3</text><text x="30" y="57">4</text>
    <text x="330" y="171">1</text><text x="330" y="133">2</text><text x="330" y="95">3</text><text x="330" y="57">4</text>
    <text x="255" y="224">x</text><text x="30" y="14">y</text><text x="555" y="224">x</text><text x="330" y="14">y</text>
  </g>
  <g style="stroke:var(--muted);stroke-dasharray:3 3"><line x1="154" y1="205" x2="154" y2="129"/><line x1="40" y1="129" x2="154" y2="129"/><line x1="116" y1="205" x2="116" y2="91"/><line x1="40" y1="91" x2="116" y2="91"/></g>
  <circle cx="154" cy="129" r="5" style="fill:var(--c1)"/><text x="162" y="124" style="fill:var(--c1);font-size:12px">(3, 2)</text>
  <circle cx="116" cy="91" r="5" style="fill:var(--c2)"/><text x="124" y="86" style="fill:var(--c2);font-size:12px">(2, 3)</text>
  <rect x="378" y="129" width="76" height="38" style="fill:var(--c3);fill-opacity:.22;stroke:var(--c3)"/>
  <g style="fill:var(--c3)"><circle cx="378" cy="167" r="4"/><circle cx="416" cy="167" r="4"/><circle cx="454" cy="167" r="4"/><circle cx="378" cy="129" r="4"/><circle cx="416" cy="129" r="4"/><circle cx="454" cy="129" r="4"/></g>
  <text x="470" y="100" style="fill:var(--c3);font-size:11px">A×B com A = {1,2,3}, B = {1,2}: 6 pontos</text>
  <text x="470" y="114" style="fill:var(--c3);font-size:11px">dentro do retângulo [1,3]×[1,2]</text>
</svg>
<figcaption>Esquerda: (3,2) e (2,3) são pontos diferentes. Direita: produto cartesiano de dois conjuntos finitos (pontos) e de dois intervalos (retângulo).</figcaption>
</figure>

<h3>Produto cartesiano</h3>
<div class="formula">\[ A\times B=\{(x,y)\mid x\in A,\ y\in B\}. \]</div>
<p>Se \( A \) e \( B \) são finitos, \( |A\times B|=|A|\cdot|B| \). O produto <b>não é comutativo</b>: se \( A\neq B \), então \( A\times B\neq B\times A \). Com intervalos, o produto é uma região: \( [-1,1]\times\{1\} \) é um segmento horizontal; \( \{1\}\times[-1,1] \) é um segmento vertical.</p>

<div class="exemplo"><h4>Delineamento experimental</h4>
<p>Doses \( A=\{0,5,10\} \) mg e tempos \( B=\{1,2,4,8\} \) h dão \( 3\times4=12 \) combinações (um delineamento fatorial completo). Cada par (dose, tempo) é um tratamento; o conjunto das 12 combinações é \( A\times B \).</p></div>

<h3>Agora em R</h3>
<pre class="r">doses &lt;- c(0, 5, 10)         # mg
tempos &lt;- c(1, 2, 4, 8)       # h
plano &lt;- expand.grid(dose = doses, tempo = tempos)   # produto cartesiano
head(plano, 5)
nrow(plano)                   # 3 x 4 = 12
plot(plano$dose, plano$tempo, pch = 19,
     xlab = "dose (mg)", ylab = "tempo (h)")        # os 12 pontos</pre>
<p>Observe que <code>expand.grid()</code> varre o primeiro fator mais rápido e produz 12 linhas, uma por par ordenado.</p>

<div class="quiz" data-correta="3">
  <p>Se \( A=\{1,2\} \) e \( B=\{a,b,c\} \), quantos elementos tem \( A\times B \)?</p>
  <ol><li>5</li><li>3</li><li>6</li></ol>
  <div class="explica">\( |A|\cdot|B|=2\cdot3=6 \): (1,a), (1,b), (1,c), (2,a), (2,b), (2,c).</div>
</div>

<div class="sintese"><ul>
<li>\( (x,y) \) é um ponto; \( (x,y)\neq(y,x) \) em geral.</li>
<li>\( A\times B \): todos os pares com 1ª coordenada em \( A \) e 2ª em \( B \); \( |A\times B|=|A||B| \).</li>
<li>No R, <code>expand.grid()</code> gera o produto cartesiano.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-2',
      titulo: 'Relação',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Nem toda ligação entre duas coisas na biologia é uma fórmula. "A coruja come o rato" liga dois seres; "o gene A regula o gene B" liga dois genes. Precisamos de um conceito de ligação que cubra tudo isso, quantitativo ou não.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>relação</b> de \( A \) em \( B \) é qualquer subconjunto de \( A\times B \). Quando \( A=B=\mathbb{R} \), é qualquer subconjunto do plano \( \mathbb{R}^2 \), e esse conjunto é o <b>gráfico</b> da relação.</p></div>

<h3>Relações qualitativas</h3>
<p>Seja \( P=\{\text{coruja},\text{cobra}\} \) (predadores) e \( Q=\{\text{rato},\text{sapo}\} \) (presas). A relação "come" pode ser \( R=\{(\text{coruja},\text{rato}),(\text{coruja},\text{sapo}),(\text{cobra},\text{rato})\}\subset P\times Q \). Não há fórmula, mas a relação está perfeitamente definida.</p>

<h3>Relações no plano</h3>
<p>Equações e inequações definem relações: cada uma é o conjunto dos pares que a satisfazem.</p>
<figure class="diagrama">
<svg viewBox="0 0 600 170" width="600" style="max-width:100%">
  <g style="stroke:var(--muted)"><line x1="5" y1="75" x2="135" y2="75"/><line x1="70" y1="8" x2="70" y2="142"/><line x1="155" y1="75" x2="285" y2="75"/><line x1="220" y1="8" x2="220" y2="142"/><line x1="305" y1="75" x2="435" y2="75"/><line x1="370" y1="8" x2="370" y2="142"/><line x1="455" y1="75" x2="585" y2="75"/><line x1="520" y1="8" x2="520" y2="142"/></g>
  <polygon points="40.0,135.0 100.0,15.0 130.0,15.0 130.0,135.0" style="fill:var(--c1);fill-opacity:.3"/>
  <line x1="40.0" y1="135" x2="100.0" y2="15" style="stroke:var(--c1);stroke-dasharray:4 3"/>
  <circle cx="220" cy="75" r="30" style="fill:var(--c2);fill-opacity:.3;stroke:var(--c2);stroke-dasharray:4 3"/>
  <polyline points="385.0,15.0 388.0,25.0 391.0,32.1 394.0,37.5 397.0,41.7 400.0,45.0 403.0,47.7 406.0,50.0 409.0,51.9 412.0,53.6 415.0,55.0 418.0,56.3 421.0,57.4 424.0,58.3 427.0,59.2 430.0,60.0 433.0,60.7" style="fill:none;stroke:var(--c3);stroke-width:2.5"/>
  <polyline points="355.0,135.0 352.0,125.0 349.0,117.9 346.0,112.5 343.0,108.3 340.0,105.0 337.0,102.3 334.0,100.0 331.0,98.1 328.0,96.4 325.0,95.0 322.0,93.8 319.0,92.6 316.0,91.7 313.0,90.8 310.0,90.0 307.0,89.3" style="fill:none;stroke:var(--c3);stroke-width:2.5"/>
  <line x1="505.0" y1="15.0" x2="565.0" y2="135.0" style="stroke:var(--c4);stroke-width:2.5"/>
  <g style="fill:currentColor;font-size:11px;text-anchor:middle"><text x="70" y="162">2x &gt; y</text><text x="220" y="162">x² + y² &lt; 1</text><text x="370" y="162">x·y = 1</text><text x="520" y="162">2x + y − 1 = 0</text></g>
</svg>
<figcaption>Quatro relações no plano. As bordas tracejadas indicam desigualdade estrita (a fronteira não pertence ao conjunto).</figcaption>
</figure>

<table>
<tr><th>Relação</th><th>Forma no plano</th></tr>
<tr><td>\( \{(x,y)\mid 2x>y\} \)</td><td>semiplano abaixo da reta \( y=2x \)</td></tr>
<tr><td>\( \{(x,y)\mid x^2+y^2\lt1\} \)</td><td>interior do círculo unitário</td></tr>
<tr><td>\( \{(x,y)\mid xy=1\} \)</td><td>hipérbole (dois ramos)</td></tr>
<tr><td>\( \{(x,y)\mid 2x+y-1=0\} \)</td><td>reta</td></tr>
</table>

<h3>Agora em R</h3>
<p>Uma relação pode ser visualizada testando a condição em uma grade fina de pontos. Vamos pintar o interior do círculo e estimar sua área.</p>
<pre class="r">g &lt;- expand.grid(x = seq(-1.5, 1.5, by = 0.05),
                 y = seq(-1.5, 1.5, by = 0.05))     # grade de pontos do plano
dentro &lt;- g$x^2 + g$y^2 &lt; 1                          # condição da relação
plot(g$x[dentro], g$y[dentro], pch = 20, asp = 1,
     xlim = c(-1.5, 1.5), ylim = c(-1.5, 1.5), xlab = "x", ylab = "y")
sum(dentro) * 0.05^2                                # área aproximada: cada ponto "vale" 0,05^2
pi</pre>
<p>A área estimada (cerca de 3,12) fica perto de \( \pi\approx3{,}14 \): quanto mais fina a grade, melhor.</p>

<div class="quiz" data-correta="2">
  <p>O ponto \( (0{,}5;\ 0{,}5) \) pertence à relação \( x^2+y^2\lt1 \)?</p>
  <ol><li>Não, pois está fora do círculo</li><li>Sim: \( 0{,}25+0{,}25=0{,}5\lt1 \)</li><li>Não, pois não está sobre a circunferência</li></ol>
  <div class="explica">Basta substituir: \( 0{,}5\lt1 \), então o ponto está no interior. Pertencer à relação é satisfazer a condição, e a condição aqui é uma desigualdade estrita.</div>
</div>

<div class="sintese"><ul>
<li>Relação = subconjunto de \( A\times B \); no plano, qualquer subconjunto de \( \mathbb{R}^2 \).</li>
<li>Relações qualitativas (presa–predador, regulação gênica) também são relações.</li>
<li>Equações dão curvas; inequações dão regiões.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-3',
      titulo: 'Função: domínio, imagem e gráfico',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Você mede a dose \( x \) e registra a resposta \( y \). Se a mesma dose 5 mg tivesse produzido, em condições idênticas, duas respostas diferentes, a "resposta em função da dose" não estaria bem definida. A função é a relação em que isso nunca acontece.</p>

<div class="ideia"><p><b>Ideia central:</b> uma relação plana é uma <b>função</b> quando cada abscissa \( x \) tem <b>no máximo uma</b> ordenada \( y \): se \( (x,y_1) \) e \( (x,y_2) \) pertencem a ela, então \( y_1=y_2 \). Escrevemos \( y=f(x) \) ou \( f:x\mapsto y \). \( x \) é a variável independente; \( y \), a dependente.</p></div>

<h3>Teste da reta vertical</h3>
<p>Uma relação é função se e somente se toda reta vertical a cruza em no máximo um ponto.</p>
<figure class="diagrama">
<svg viewBox="0 0 520 170" width="520" style="max-width:100%">
  <g style="stroke:var(--muted)"><line x1="10" y1="120" x2="240" y2="120"/><line x1="125" y1="15" x2="125" y2="160"/><line x1="280" y1="120" x2="510" y2="120"/><line x1="395" y1="15" x2="395" y2="160"/></g>
  <path d="M 65 25 Q 125 215 185 25" style="fill:none;stroke:var(--c1);stroke-width:2.5"/>
  <line x1="165" y1="10" x2="165" y2="155" style="stroke:var(--c4);stroke-dasharray:4 3"/>
  <circle cx="165" cy="63" r="4" style="fill:var(--c4)"/>
  <circle cx="395" cy="75" r="45" style="fill:none;stroke:var(--c2);stroke-width:2.5"/>
  <line x1="420" y1="10" x2="420" y2="155" style="stroke:var(--c4);stroke-dasharray:4 3"/>
  <circle cx="420" cy="38" r="4" style="fill:var(--c4)"/><circle cx="420" cy="112" r="4" style="fill:var(--c4)"/>
  <g style="fill:currentColor;font-size:12px;text-anchor:middle"><text x="125" y="164">y = x²: função (1 ponto)</text><text x="395" y="164">círculo: não é função (2 pontos)</text></g>
</svg>
<figcaption>A reta vertical cruza a parábola uma vez e o círculo duas vezes.</figcaption>
</figure>

<h3>Domínio, imagem e gráfico</h3>
<ul>
<li><b>Domínio</b> \( D(f) \): valores de \( x \) para os quais \( f(x) \) é um número real (mais as restrições do problema: por exemplo, \( t\ge0 \)).</li>
<li><b>Imagem</b> \( \mathrm{Im}(f) \): valores \( f(x) \) que a função realmente assume.</li>
<li><b>Gráfico</b> \( G(f)=\{(x,f(x))\mid x\in D(f)\} \).</li>
</ul>
<table>
<tr><th>\( f(x) \)</th><th>\( D(f) \)</th><th>\( \mathrm{Im}(f) \)</th></tr>
<tr><td>\( 1-2x \)</td><td>\( \mathbb{R} \)</td><td>\( \mathbb{R} \)</td></tr>
<tr><td>\( \sqrt{x-1} \)</td><td>\( [1,\infty) \)</td><td>\( [0,\infty) \)</td></tr>
<tr><td>\( 1/(x-2) \)</td><td>\( \mathbb{R}\setminus\{2\} \)</td><td>\( \mathbb{R}\setminus\{0\} \)</td></tr>
<tr><td>\( \ln x \)</td><td>\( (0,\infty) \)</td><td>\( \mathbb{R} \)</td></tr>
</table>
<p>Arrume o domínio mexendo em \( a \): a curva \( \sqrt{x-a} \) só existe à direita de \( a \).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"sqrt(x-a)","params":{"a":[-2,3,0.5,1]},"x":[-3,6],"y":[0,3],"rotulos":["f(x) = √(x − a)"],"info":"Domínio: x ≥ a. Imagem: [0, ∞)."}'></div>

<div class="exemplo"><h4>Domínio biológico</h4>
<p>A velocidade do sangue em um vaso de raio \( R \) é função da distância \( r \) ao eixo, mas só para \( 0\le r\le R \). O domínio da <i>fórmula</i> pode ser maior que o do <i>fenômeno</i>; a biologia impõe a restrição (você verá isso no capítulo 3).</p></div>

<div class="atencao"><p><b>Pegadinha:</b> "\( x^2+y^2=1 \)" e "\( y\lt x^2 \)" definem relações que <i>não</i> são funções. Em particular, <b>qualquer região</b> (inequação) com área não é função, e a fórmula \( y=\pm\sqrt{1-x^2} \) mistura duas funções, uma para cada sinal.</p></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(x) sqrt(x - 1)
suppressWarnings(f(c(0, 1, 5)))     # NaN fora do domínio (x &lt; 1)
curve(f(x), from = 1, to = 10, ylab = "f(x)")   # gráfico no domínio

# teste da reta vertical em dados: quantos y diferentes há para cada x?
pares &lt;- data.frame(x = c(1, 2, 2, 3), y = c(5, 7, 8, 9))
tapply(pares$y, pares$x, function(v) length(unique(v)))</pre>
<p>Observe que \( x=2 \) aparece com dois valores de \( y \) (7 e 8): esses pares <i>não</i> formam uma função de \( x \).</p>

<div class="quiz" data-correta="1">
  <p>Qual é o domínio de \( f(x)=\sqrt{4-x^2} \)?</p>
  <ol><li>\( [-2,2] \)</li><li>\( \mathbb{R} \)</li><li>\( [0,2] \)</li></ol>
  <div class="explica">Precisamos de \( 4-x^2\ge0 \), isto é, \( |x|\le2 \). A imagem, aí sim, é \( [0,2] \).</div>
</div>

<div class="sintese"><ul>
<li>Função: cada \( x \) tem no máximo um \( y \) (teste da reta vertical).</li>
<li>\( D(f) \): onde \( f \) é real (e onde o problema permite); \( \mathrm{Im}(f) \): valores atingidos.</li>
<li>Regiões e círculos completos não são gráficos de função.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-4',
      titulo: 'Função composta',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Você aplica uma dose \( d \). A concentração no plasma depende da dose; o efeito depende da concentração. Logo o efeito depende da dose, passando por uma etapa intermediária. Isso é composição de funções.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>composta</b> \( f\circ g \) aplica primeiro \( g \) e depois \( f \): \( (f\circ g)(x)=f(g(x)) \). Só funciona se o que \( g \) produz estiver no domínio de \( f \): \( D(f\circ g)=\{x\in D(g)\mid g(x)\in D(f)\} \).</p></div>

<h3>A ordem importa</h3>
<p>Com \( f(x)=x+1 \) e \( g(x)=x^2 \):</p>
\[ f(g(x))=x^2+1,\qquad g(f(x))=(x+1)^2. \]
<p>A composição <b>não é comutativa</b>. Compare as duas curvas:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["x^2+1","(x+1)^2"],"rotulos":["f(g(x)) = x² + 1","g(f(x)) = (x + 1)²"],"x":[-3,3],"y":[0,12],"info":"Mesmas funções, ordem trocada: curvas diferentes."}'></div>

<p>O domínio também muda: com \( f(x)=\sqrt{x} \) e \( g(x)=x-4 \), \( f\circ g=\sqrt{x-4} \) (domínio \( [4,\infty) \)) e \( g\circ f=\sqrt{x}-4 \) (domínio \( [0,\infty) \)).</p>

<div class="exemplo"><h4>Da dose ao efeito</h4>
<p>Suponha concentração \( C=g(d)=d/V \), com volume de distribuição \( V=40 \) L, e efeito \( E=f(C)=E_{\max}\,C/(\mathrm{EC}_{50}+C) \), com \( E_{\max}=100\% \) e \( \mathrm{EC}_{50}=2 \) mg/L. A composta é</p>
\[ E(d)=f(g(d))=\frac{100\,(d/40)}{2+d/40}=\frac{100\,d}{80+d}. \]
<p>Com \( d=80 \) mg, \( C=2 \) mg/L e \( E=50\% \). A composta ainda é uma função hiperbólica: a "\( \mathrm{EC}_{50} \) em dose" é \( V\cdot\mathrm{EC}_{50}=80 \) mg. Mexa em \( V \) e \( \mathrm{EC}_{50} \):</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":"100*(x/V)/(EC+x/V)","params":{"V":[10,100,1,40],"EC":[0.5,10,0.1,2]},"x":[0,400],"y":[0,100],"xl":"dose d (mg)","yl":"efeito E (%)","rotulos":["E(d) = f(g(d))"],"info":"Maior volume V desloca a curva para a direita: é preciso mais dose para a mesma concentração."}'></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(x) x + 1
g &lt;- function(x) x^2
comp &lt;- function(f, g) function(x) f(g(x))    # fabrica f∘g
fog &lt;- comp(f, g)
gof &lt;- comp(g, f)
x &lt;- c(-2, 0, 3)
fog(x)        # g primeiro, depois f: x^2 + 1
gof(x)        # f primeiro, depois g: (x + 1)^2

V &lt;- 40; EC50 &lt;- 2; Emax &lt;- 100
conc   &lt;- function(d) d / V
efeito &lt;- function(C) Emax * C / (EC50 + C)
dose_efeito &lt;- comp(efeito, conc)
dose_efeito(c(20, 80, 320))</pre>
<p>Confira: <code>fog</code> dá 5, 1 e 10; <code>gof</code> dá 1, 1 e 16. E o efeito vale 20%, 50% e 80% para 20, 80 e 320 mg, igual a \( 100d/(80+d) \).</p>

<div class="quiz" data-correta="3">
  <p>Se \( f(x)=2x \) e \( g(x)=x+3 \), então \( (f\circ g)(1) \) é:</p>
  <ol><li>5</li><li>6</li><li>8</li></ol>
  <div class="explica">Primeiro \( g(1)=4 \); depois \( f(4)=8 \). (A outra ordem daria \( g(f(1))=g(2)=5 \).)</div>
</div>

<div class="sintese"><ul>
<li>\( (f\circ g)(x)=f(g(x)) \): aplica \( g \) primeiro.</li>
<li>\( f\circ g\neq g\circ f \) em geral; o domínio da composta exige \( g(x)\in D(f) \).</li>
<li>Cadeias biológicas (dose → concentração → efeito) são composições.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-5',
      titulo: 'Função bijetora e função inversa',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Dada a dose, você calcula o efeito. Mas o clínico pergunta o contrário: "que dose dá 50% de efeito?". Responder exige <i>desfazer</i> a função. Isso só é possível sem ambiguidade se a função for bijetora.</p>

<div class="ideia"><p><b>Ideia central:</b> \( f \) é <b>bijetora</b> (um-a-um) se valores diferentes de \( x \) dão valores diferentes de \( y \): \( x_1\neq x_2\Rightarrow f(x_1)\neq f(x_2) \). Então cada \( y \) da imagem vem de um único \( x \), e podemos definir a <b>inversa</b> \( f^{-1}=\{(y,x)\mid (x,y)\in f\} \).</p></div>

<h3>Teste da reta horizontal</h3>
<p>\( f \) é bijetora se toda reta horizontal a cruza em no máximo um ponto. A parábola \( f(x)=x^2 \) em \( \mathbb{R} \) <b>não</b> é (\( f(-2)=f(2) \)). Restringindo o domínio a \( [0,\infty) \), passa a ser.</p>

<h3>Inversa</h3>
<ul>
<li>\( D(f^{-1})=\mathrm{Im}(f) \) e \( \mathrm{Im}(f^{-1})=D(f) \): domínio e imagem trocam de papel.</li>
<li>O gráfico de \( f^{-1} \) é o de \( f \) <b>refletido na reta</b> \( y=x \).</li>
<li>\( f^{-1}(f(x))=x \) e \( f(f^{-1}(y))=y \).</li>
<li>Cuidado com a notação: \( f^{-1}(x) \) <b>não</b> é \( 1/f(x) \).</li>
<li>Inversa da composta: \( (f\circ g)^{-1}=g^{-1}\circ f^{-1} \) (desfaz-se na ordem contrária, como tirar meias e sapatos).</li>
</ul>
<div class="viz" data-viz="funcao" data-params='{"expr":["x^2","sqrt(x)","x"],"rotulos":["f(x) = x² (x ≥ 0)","f⁻¹(x) = √x","y = x"],"x":[0,3],"y":[0,3],"info":"As curvas azul e laranja são espelhos uma da outra na reta y = x."}'></div>

<div class="exemplo"><h4>Encontrar a inversa</h4>
<p>Troque os papéis e isole. Para \( y=ax+b \) (\( a\neq0 \)): \( x=(y-b)/a \). Para a conversão \( F=1{,}8\,C+32 \): \( C=(F-32)/1{,}8 \). Para o efeito \( E=100d/(80+d) \): \( E(80+d)=100d\Rightarrow d=80E/(100-E) \). Para \( E=50 \): \( d=80 \) mg, e \( E\to100 \) exige dose cada vez maior (\( E=100 \) é inatingível: fora da imagem).</p></div>

<h3>Agora em R</h3>
<p>Quando não há fórmula fechada, a inversa pode ser encontrada numericamente, resolvendo \( f(x)-y=0 \) com <code>uniroot()</code>.</p>
<pre class="r">f &lt;- function(x) x^2
f_inv &lt;- function(y) sqrt(y)              # inversa no ramo x &gt;= 0
f_inv(f(c(0, 1.5, 3)))                    # desfaz f

inversa &lt;- function(f, y, intervalo)      # inversa numérica
  uniroot(function(x) f(x) - y, intervalo, tol = 1e-10)$root
inversa(f, 7, c(0, 10))                   # o x tal que x^2 = 7
sqrt(7)

C2F &lt;- function(C) 1.8 * C + 32
F2C &lt;- function(F) (F - 32) / 1.8
F2C(C2F(37))                              # volta a 37</pre>
<p>As duas últimas respostas coincidem em 2,645751, e <code>F2C(C2F(37))</code> volta a 37.</p>

<div class="quiz" data-correta="2">
  <p>A função \( f(x)=x^2 \), \( x\in\mathbb{R} \), NÃO tem inversa porque:</p>
  <ol><li>não é contínua</li><li>não é bijetora: \( f(-2)=f(2) \)</li><li>seu domínio é infinito</li></ol>
  <div class="explica">Dois \( x \) diferentes dão o mesmo \( y \). Restrita a \( [0,\infty) \), tem inversa \( \sqrt{x} \).</div>
</div>

<div class="sintese"><ul>
<li>Bijetora: \( x_1\neq x_2\Rightarrow f(x_1)\neq f(x_2) \) (reta horizontal cruza uma vez).</li>
<li>\( f^{-1} \) troca domínio e imagem; gráfico refletido em \( y=x \); \( f^{-1}\neq1/f \).</li>
<li>\( (f\circ g)^{-1}=g^{-1}\circ f^{-1} \); sem fórmula, use <code>uniroot()</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-6',
      titulo: 'Funções constante e linear',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>A frequência de cantos de um grilo cresce com a temperatura. Duas medidas bastam para escrever uma fórmula que prevê a frequência em qualquer temperatura da faixa? Se a relação for uma reta, sim.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>função constante</b> \( f(x)=k \) não muda com \( x \). A <b>função linear</b> (no sentido deste curso, também chamada <i>afim</i>) é \( f(x)=ax+b \), com \( a\neq0 \): \( a \) é a <b>inclinação</b> e \( b \) o <b>intercepto</b> (valor em \( x=0 \)).</p></div>

<h3>Propriedades</h3>
<ul>
<li><b>Constante:</b> \( D=\mathbb{R} \), \( \mathrm{Im}=\{k\} \); não é bijetora.</li>
<li><b>Linear:</b> \( D=\mathrm{Im}=\mathbb{R} \); é bijetora, com inversa \( x=(y-b)/a \).</li>
<li>\( a=\dfrac{\Delta y}{\Delta x}=\dfrac{y_1-y_0}{x_1-x_0} \) e \( b=y_0-a\,x_0 \). A unidade de \( a \) é (unidade de \( y \))/(unidade de \( x \)).</li>
<li>\( a>0 \): estritamente crescente; \( a\lt0 \): estritamente decrescente.</li>
<li>Raiz: \( x=-b/a \).</li>
</ul>
<p>Uma equação implícita \( Ax+By+C=0 \) vira explícita, \( y=-\tfrac{A}{B}x-\tfrac{C}{B} \), se \( B\neq0 \). Se \( B=0 \), a reta é vertical e \( y \) não é função de \( x \).</p>

<div class="exemplo"><h4>Grilo (valores didáticos, inspirados na lei de Dolbear)</h4>
<p>Pontos: \( (15\,{}^\circ\text{C};\,40) \) e \( (25\,{}^\circ\text{C};\,100) \) cantos/min. Então \( a=(100-40)/(25-15)=6 \) (cantos/min) por °C e \( b=40-6\cdot15=-50 \) cantos/min. A fórmula \( f(T)=6T-50 \) dá \( f(20)=70 \). O intercepto \( -50 \) é <b>extrapolação</b> (0 °C está fora da faixa medida) e não tem sentido biológico; a raiz \( T=8{,}3 \) °C é onde o modelo prevê silêncio, também só aproximada.</p></div>

<h3>Comparando dois métodos de medida</h3>
<p>Medimos a pressão arterial \( y \) por um método novo e \( x \) por um método de referência. Sem erro, \( y=x \) (reta de 45° <i>se os eixos têm a mesma escala</i>). Desvios indicam viés: \( b\neq0 \) é <b>viés constante</b>; \( a\neq1 \) é <b>viés proporcional</b>. Mexa nos coeficientes:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["x","a*x+b"],"rotulos":["método novo = referência (ideal)","reta observada y = ax + b"],"params":{"a":[0.7,1.3,0.01,1.1],"b":[-15,15,1,5]},"x":[80,180],"y":[60,200],"xl":"pressão, método de referência (mmHg)","yl":"pressão, método novo (mmHg)","info":"b ≠ 0 desloca a reta (viés constante); a ≠ 1 gira a reta (viés proporcional)."}'></div>

<h3>Agora em R</h3>
<pre class="r">x0 &lt;- 15; y0 &lt;- 40; x1 &lt;- 25; y1 &lt;- 100
a &lt;- (y1 - y0) / (x1 - x0)         # inclinação
b &lt;- y0 - a * x0                   # intercepto
c(a = a, b = b)
f &lt;- function(T) a * T + b
f(20)
-b / a                             # raiz: onde f = 0
plot(c(x0, x1), c(y0, y1), pch = 19, xlim = c(5, 30), ylim = c(0, 120),
     xlab = "temperatura (°C)", ylab = "cantos/min")
abline(a = b, b = a)               # reta com intercepto b e inclinação a</pre>
<p>Observe \( a=6 \), \( b=-50 \), \( f(20)=70 \) e raiz em 8,33. A reta passa pelos dois pontos, mas só vale dentro da faixa de 15 a 25 °C.</p>

<div class="quiz" data-correta="2">
  <p>Uma reta passa por \( (2,5) \) e \( (6,17) \). Sua equação é:</p>
  <ol><li>\( y=2x+1 \)</li><li>\( y=3x-1 \)</li><li>\( y=4x-3 \)</li></ol>
  <div class="explica">\( a=(17-5)/(6-2)=3 \) e \( b=5-3\cdot2=-1 \).</div>
</div>

<div class="sintese"><ul>
<li>Constante: \( f=k \), imagem \( \{k\} \). Linear: \( f=ax+b \), bijetora se \( a\neq0 \).</li>
<li>\( a=\Delta y/\Delta x \); \( b=y_0-ax_0 \); raiz \( -b/a \).</li>
<li>Não extrapole a reta além da faixa de dados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-7',
      titulo: 'Elasticidade: a sensibilidade relativa',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Um fármaco eleva a pressão em 2 mmHg por mg. É muito ou pouco? Se medíssemos a dose em gramas, a inclinação viraria 2000 mmHg por grama. Uma inclinação sozinha depende das unidades. O que o biocientista quer saber é: <b>se a dose aumentar 1%, em quantos % a resposta muda?</b></p>

<div class="ideia"><p><b>Ideia central:</b> a <b>elasticidade</b> \( \eta(x) \) de \( f \) em \( x \) é a razão entre a variação <i>percentual</i> de \( f \) e a variação <i>percentual</i> de \( x \), para variações pequenas. Uma variação de 1% em \( x \) causa uma variação de cerca de \( \eta(x)\% \) em \( f \). Ela <b>não tem unidade</b>.</p></div>

<h3>Definição</h3>
<p>Para uma variação pequena \( \Delta x \), \( \Delta f\approx f'(x)\,\Delta x \), onde \( f'(x) \) é a inclinação da reta tangente ao gráfico em \( x \) (o capítulo 6 formaliza a derivada). Dividindo por \( f \) e reescrevendo \( \Delta x \) como \( x\cdot(\Delta x/x) \):</p>
\[ \frac{\Delta f}{f}\approx\underbrace{\frac{x\,f'(x)}{f(x)}}_{\eta(x)}\cdot\frac{\Delta x}{x}. \]
<div class="formula">\[ \eta(x)=\frac{x\,f'(x)}{f(x)}=\frac{d\,\ln f(x)}{d\,\ln x}. \]</div>
<p>A segunda forma diz algo importante: a elasticidade é a <b>inclinação do gráfico em escalas logarítmicas</b> (log de \( f \) contra log de \( x \)). Voltaremos a isso no capítulo 4.</p>

<h3>Propriedades</h3>
<ul>
<li><b>Adimensional</b>: é razão de duas variações percentuais.</li>
<li><b>Independe das unidades</b>: trocar \( x \) por \( c\,x \) (mg → g) e \( f \) por \( d\,f \) deixa \( \eta \) igual. Pois a variação relativa não muda ao reescalar.</li>
<li><b>Local</b>: em geral muda de ponto para ponto (as exceções, funções potência, vêm no capítulo 3).</li>
<li>Exige que percentual faça sentido: \( x \) e \( f \) em escala de razão (capítulo 1), com \( x\neq0 \) e \( f\neq0 \).</li>
</ul>

<div class="exemplo"><h4>Dose e pressão</h4>
<p>\( f(x)=20+2x \) mmHg, \( x \) em mg. Em \( x=10 \): \( f=40 \), \( f'=2 \), logo \( \eta=10\cdot2/40=0{,}5 \). Conferindo: de 10 para 10,1 mg (+1%), \( f \) vai de 40 para 40,2 (+0,5%). Em gramas: \( f=20+2000\,x_g \), \( x_g=0{,}01 \): \( \eta=0{,}01\cdot2000/40=0{,}5 \). Igual, como previsto.</p></div>

<p>Mova \( x_0 \) e observe: a inclinação da tangente (2) <b>não muda</b>, mas a elasticidade sim, porque \( f \) cresce e o mesmo ganho absoluto vale cada vez menos em termos relativos.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"20+2*x","x":[0,40],"y":[0,110],"derivada":10,"xl":"dose x (mg)","yl":"f(x) (mmHg)","rotulos":["f(x) = 20 + 2x"],"info":"A linha tracejada é a tangente; o texto abaixo mostra f, f′ e a elasticidade em x₀."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> elasticidade ≠ inclinação. Uma função pode ter inclinação enorme e elasticidade baixa (resposta já alta em valor absoluto) ou o contrário. E elasticidade 0,5 não diz que "\( f \) é 50% de \( x \)": diz que \( f \) varia 0,5% para cada 1% de \( x \).</p></div>

<h3>Agora em R</h3>
<p>Vamos conferir a definição numericamente: variação de 1% em \( x \) e a resposta percentual em \( f \).</p>
<pre class="r">f &lt;- function(x) 20 + 2 * x
eta_num &lt;- function(f, x, h = 0.01) {      # (variação % de f) / (variação % de x)
  ((f(x * (1 + h)) - f(x)) / f(x)) / h
}
eta_num(f, 10)                  # 0,5
eta_num(f, 40)                  # a elasticidade cresce com x
f_g &lt;- function(xg) 20 + 2000 * xg           # mesma função, x em gramas
eta_num(f_g, 0.010)             # igual a eta_num(f, 10): independe da unidade</pre>
<p>Observe que \( \eta(10)=0{,}5 \) em mg e em g, e que em \( x=40 \) a elasticidade é maior (0,8): 1% de dose rende mais resposta relativa.</p>

<div class="quiz" data-correta="1">
  <p>Para \( f(x)=5x \) (função proporcional), a elasticidade em qualquer \( x>0 \) é:</p>
  <ol><li>1</li><li>5</li><li>depende de \( x \)</li></ol>
  <div class="explica">\( \eta=x\cdot5/(5x)=1 \): 1% a mais em \( x \) dá 1% a mais em \( f \).</div>
</div>

<div class="sintese"><ul>
<li>\( \eta=x f'/f=d\ln f/d\ln x \): variação % de \( f \) por 1% de \( x \).</li>
<li>Adimensional e independente das unidades; local.</li>
<li>É a inclinação do gráfico em escala log-log.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-8',
      titulo: 'Classificação da elasticidade e a função linear',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Num lago estratificado, o oxigênio dissolvido cai com a profundidade. A que profundidade o peixe sente mais a perda, relativamente? A elasticidade responde, e ela muda de ponto a ponto mesmo numa reta.</p>

<div class="ideia"><p><b>Ideia central:</b> para \( f(x)=ax+b \), \( \eta(x)=\dfrac{a\,x}{a\,x+b} \). Dependendo de \( |\eta| \), a função é <b>elástica</b>, <b>inelástica</b> ou <b>isoelástica</b> naquele ponto.</p></div>

<table>
<tr><th>Valor</th><th>Nome</th><th>Leitura</th></tr>
<tr><td>\( |\eta|>1 \)</td><td>elástica</td><td>\( f \) reage mais que proporcionalmente</td></tr>
<tr><td>\( |\eta|\lt1 \)</td><td>inelástica</td><td>\( f \) reage menos que proporcionalmente</td></tr>
<tr><td>\( |\eta|=1 \)</td><td>isoelástica (unitária)</td><td>variação percentual igual</td></tr>
<tr><td>\( \eta=0 \)</td><td>totalmente inelástica</td><td>\( f \) não reage (constante)</td></tr>
<tr><td>\( |\eta|=\infty \)</td><td>totalmente elástica</td><td>ocorre onde \( f\to0 \)</td></tr>
</table>

<div class="exemplo"><h4>Oxigênio dissolvido × profundidade</h4>
<p>Modelo didático: \( C(z)=8-0{,}4\,z \) mg/L, com \( z \) em metros, \( 0\le z\lt20 \). Então \( \eta(z)=\dfrac{-0{,}4z}{8-0{,}4z} \):</p>
<ul>
<li>\( z=5 \): \( \eta=-2/6=-0{,}33 \). Inelástica: descer 1% (5 cm) reduz o O₂ em ~0,33%.</li>
<li>\( z=10 \): \( \eta=-4/4=-1 \). Isoelástica.</li>
<li>\( z=15 \): \( \eta=-6/2=-3 \). Elástica: 1% mais fundo reduz o O₂ em ~3%.</li>
<li>\( z\to20 \) (\( C\to0 \)): \( |\eta|\to\infty \).</li>
</ul>
<p>O sinal negativo indica que \( C \) <i>diminui</i> quando \( z \) aumenta. A inclinação (\( -0{,}4 \) mg/L por m) é constante, mas a sensibilidade <i>relativa</i> cresce sem limite à medida que o oxigênio se esgota.</p></div>

<p>Mova \( x_0 \) (aqui, a profundidade) e confira os valores:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"a-b*x","params":{"a":[4,12,0.5,8],"b":[0.1,1,0.05,0.4]},"x":[0,20],"y":[0,12],"derivada":5,"xl":"profundidade z (m)","yl":"O₂ dissolvido (mg/L)","rotulos":["C(z) = a − b·z"],"info":"Modelo didático linear. Com a = 8 e b = 0,4: η(5) = −0,33; η(10) = −1; η(15) = −3."}'></div>
<p>E o gráfico da própria elasticidade, que diverge na raiz (\( z=20 \)):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"-0.4*x/(8-0.4*x)","x":[0,19],"y":[-10,0],"xl":"profundidade z (m)","yl":"elasticidade η(z)","rotulos":["η(z) = −0,4z/(8 − 0,4z)"],"info":"|η| = 1 em z = 10 m; para z > 10 a função é elástica."}'></div>

<h3>Outro exemplo: frequência cardíaca máxima</h3>
<p>Uma fórmula usada em fisiologia do exercício: \( \mathrm{FC}_{\max}\approx208-0{,}7\,\text{idade} \) (bpm). \( \eta=\dfrac{-0{,}7\,t}{208-0{,}7\,t} \): aos 20 anos, \( -0{,}07 \); aos 60 anos, \( -0{,}25 \). Em toda a faixa realista de idades, a função é <b>inelástica</b> (\( |\eta|=1 \) só em \( t\approx149 \) anos): envelhecer 1% muda a \( \mathrm{FC}_{\max} \) em muito menos de 1%.</p>

<h3>Agora em R</h3>
<p>O R deriva expressões simbolicamente com <code>D()</code>, o que permite montar a elasticidade exata.</p>
<pre class="r">f &lt;- expression(8 - 0.4 * x)                  # C(z), com x = profundidade
dfdx &lt;- D(f[[1]], "x")                        # derivada simbólica
dfdx
eta &lt;- function(x) x * eval(dfdx, list(x = x)) / eval(f[[1]], list(x = x))
sapply(c(5, 10, 15), eta)                     # -1/3, -1, -3
# conferência pela definição: +1% em x = 5
x &lt;- 5
(eval(f[[1]], list(x = 1.01 * x)) / eval(f[[1]], list(x = x)) - 1) / 0.01</pre>
<p>Os três valores batem com a tabela do exemplo e a conferência por +1% dá −0,3333, confirmando a fórmula.</p>

<div class="quiz" data-correta="3">
  <p>Em \( f(x)=12+3x \), a elasticidade em \( x=4 \) é:</p>
  <ol><li>3</li><li>1</li><li>0,5</li></ol>
  <div class="explica">\( \eta=3\cdot4/(12+12)=12/24=0{,}5\): inelástica.</div>
</div>

<div class="sintese"><ul>
<li>\( |\eta|>1 \) elástica; \( \lt1 \) inelástica; \( =1 \) isoelástica; \( 0 \) constante.</li>
<li>Linear: \( \eta=ax/(ax+b) \); muda de ponto a ponto e diverge perto da raiz.</li>
<li>No R: <code>D()</code> dá a derivada e permite calcular \( \eta \) exata.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-9',
      titulo: 'Semi-elasticidade',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>A taxa metabólica de um ectotérmico aumenta com a temperatura. Faz sentido perguntar "em quantos % ela cresce se a temperatura subir 1%"? Subir 1% de 20 °C (0,2 °C) não tem significado físico, pois o zero Celsius é arbitrário. A pergunta natural é: <b>em quantos % a taxa cresce por grau a mais?</b></p>

<div class="ideia"><p><b>Ideia central:</b> a <b>semi-elasticidade</b> \( \xi(x) \) dá a variação <i>percentual</i> de \( f \) para uma variação <i>absoluta</i> (de 1 unidade) em \( x \). Útil quando \( x \) é tempo, temperatura, idade, ou qualquer variável em que "1%" de \( x \) não faz sentido.</p></div>

<div class="formula">\[ \xi(x)=\frac{f'(x)}{f(x)}=\frac{d\,\ln f(x)}{dx},\qquad \eta(x)=x\,\xi(x). \]</div>
<p>Multiplicada por 100, \( \xi \) é "% de variação em \( f \) por unidade de \( x \)". Sua unidade é <b>1/(unidade de \( x \))</b>: por °C, por dia, por mg. Isso a distingue da elasticidade, que não tem unidade.</p>

<table>
<tr><th>Variável independente</th><th>Medida de sensibilidade</th><th>Exemplo de frase</th></tr>
<tr><td>\( x \) em escala de razão, com variação relativa natural (dose, massa, tamanho)</td><td>elasticidade \( \eta \)</td><td>"1% a mais de dose → \( \eta\% \) a mais de efeito"</td></tr>
<tr><td>\( x \) em que "1 unidade" é natural (tempo, °C, idade)</td><td>semi-elasticidade \( \xi \)</td><td>"cada °C a mais → \( 100\,\xi\% \) a mais na taxa"</td></tr>
</table>

<div class="exemplo"><h4>O coeficiente \( Q_{10} \)</h4>
<p>Em fisiologia, \( Q_{10} \) é o fator pelo qual a taxa de um processo se multiplica a cada aumento de 10 °C. Se a taxa é \( f(T)=f_0\,Q_{10}^{(T-T_0)/10} \), então \( \ln f=\ln f_0+\frac{T-T_0}{10}\ln Q_{10} \) e</p>
\[ \xi=\frac{\ln Q_{10}}{10}\quad\text{(constante)}. \]
<p>Para \( Q_{10}=2 \): \( \xi=0{,}693/10\approx0{,}069 \) por °C, ou seja, cerca de 7% por °C. Para \( Q_{10}=2{,}3 \): \( \xi=0{,}0833 \). A semi-elasticidade é <b>constante</b> porque a função é exponencial. Veremos no capítulo 3 que isso define o crescimento exponencial: percentual constante por unidade de tempo.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"r0*pow(q,(x-20)/10)","params":{"r0":[0.5,3,0.1,1.5],"q":[1,4,0.1,2.3]},"x":[0,40],"xl":"temperatura (°C)","yl":"taxa metabólica","rotulos":["f(T) = r₀·Q₁₀^((T−20)/10)"],"derivada":20,"info":"A semi-elasticidade é constante = ln(Q₁₀)/10 em qualquer T; a elasticidade mostrada abaixo (x·f′/f) cresce com T."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> \( \xi \) é a variação percentual <i>instantânea</i>. Para um aumento finito de 1 °C o aumento real é \( Q_{10}^{0{,}1}-1 \), um pouco maior que \( \xi \) (para \( Q_{10}=2{,}3 \): 8,69% contra 8,33%). A diferença desaparece para variações pequenas.</p></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- expression(1.5 * 2.3^((x - 20) / 10))     # Q10 = 2,3; x em °C
dq &lt;- D(f[[1]], "x")
xi &lt;- function(x) eval(dq, list(x = x)) / eval(f[[1]], list(x = x))
xi(c(10, 20, 30))                              # constante
log(2.3) / 10                                  # fórmula analítica

x &lt;- 20                                        # aumento real de 1 °C
eval(f[[1]], list(x = x + 1)) / eval(f[[1]], list(x = x)) - 1</pre>
<p>Os três valores de \( \xi \) coincidem com \( \ln(2{,}3)/10=0{,}0833 \), e o aumento real por 1 °C é 0,0869.</p>

<div class="quiz" data-correta="2">
  <p>Uma população segue \( N(t)=N_0e^{0{,}3t} \) (\( t \) em dias). A semi-elasticidade em relação ao tempo é:</p>
  <ol><li>\( 0{,}3\,t \)</li><li>0,3 por dia (30% por dia, em ritmo instantâneo)</li><li>\( N_0 \)</li></ol>
  <div class="explica">\( \ln N=\ln N_0+0{,}3t \), logo \( \xi=0{,}3 \), constante. (Já a elasticidade \( \eta=x\xi=0{,}3\,t \) cresce com \( t \).)</div>
</div>

<div class="sintese"><ul>
<li>\( \xi=f'/f=d\ln f/dx \): % de variação em \( f \) por unidade absoluta de \( x \); unidade \( 1/[x] \).</li>
<li>\( \eta=x\,\xi \). Use \( \xi \) para tempo, °C, idade; \( \eta \) para dose, massa, tamanho.</li>
<li>Exponencial: \( \xi \) constante (\( \ln Q_{10}/10 \) no caso do \( Q_{10} \)).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-10',
      titulo: 'Função limitada, máximo e mínimo',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Uma enzima não trabalha mais rápido que sua capacidade máxima, por mais substrato que se ofereça. Uma probabilidade nunca passa de 1. Essas são funções com um "teto". Saber se o teto existe e se é atingido é parte de entender o modelo.</p>

<div class="ideia"><p><b>Ideia central:</b> \( f \) é <b>limitada superiormente</b> se existe \( M \) com \( f(x)\le M \) para todo \( x\in D(f) \); <b>limitada inferiormente</b> se existe \( m \) com \( f(x)\ge m \); <b>limitada</b> se as duas valem. O <b>máximo</b> existe quando algum \( x^{*} \) <i>atinge</i> o teto; senão, o teto é só um limite que a função nunca alcança.</p></div>

<table>
<tr><th>Função</th><th>Limitada?</th><th>Máximo / mínimo</th></tr>
<tr><td>\( |x| \)</td><td>inferiormente, por 0</td><td>mínimo 0 em \( x=0 \); sem máximo</td></tr>
<tr><td>\( \operatorname{sinal}(x) \) (−1, 0 ou 1)</td><td>sim, em \( [-1,1] \)</td><td>máximo 1, mínimo −1</td></tr>
<tr><td>\( ax+b \)</td><td>não</td><td>nenhum</td></tr>
<tr><td>\( -x^2+4x \)</td><td>superiormente, por 4</td><td>máximo 4 em \( x=2 \)</td></tr>
<tr><td>\( 1-e^{-x} \), \( x\ge0 \)</td><td>sim, em \( [0,1) \)</td><td>mínimo 0; <b>sem máximo</b> (o teto 1 não é atingido)</td></tr>
</table>

<h3>Funções saturantes</h3>
<p>A velocidade de uma reação enzimática (equação de Michaelis–Menten) é \( v(S)=\dfrac{V\,S}{K+S} \), com \( S\ge0 \). É limitada por \( V \) mas nunca atinge \( V \). Em \( S=K \), \( v=V/2 \). Sua elasticidade vale \( \eta=\dfrac{K}{K+S} \): vai de 1 (substrato baixo, resposta proporcional) até 0 (saturação, resposta não reage).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"V*x/(K+x)","params":{"V":[1,10,0.5,8],"K":[0.5,10,0.5,3]},"x":[0,40],"y":[0,10.5],"derivada":3,"xl":"substrato S","yl":"velocidade v","rotulos":["v(S) = V·S/(K + S)"],"info":"Em S = K a velocidade é V/2 e η = 1/2. O teto V nunca é atingido."}'></div>

<h3>Máximos sem cálculo: completar o quadrado</h3>
<p>Para uma quadrática, completar o quadrado revela o máximo ou mínimo. Como um quadrado nunca é negativo:</p>
\[ -x^2+4x=4-(x-2)^2\le4 \quad(\text{igualdade em } x=2). \]
<div class="exemplo"><h4>Variância de uma Bernoulli</h4>
<p>Num evento com probabilidade \( p \) (por exemplo, recombinação), a variância é \( p(1-p) \). Completando o quadrado: \( p(1-p)=\tfrac14-(p-\tfrac12)^2\le\tfrac14 \), com máximo \( 1/4 \) em \( p=1/2 \). A variabilidade é máxima quando o evento é um "cara ou coroa".</p></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(p) p * (1 - p)
optimize(f, c(0, 1), maximum = TRUE)     # máximo numérico em [0, 1]
xx &lt;- seq(0, 1, by = 0.01)
xx[which.max(f(xx))]                     # máximo por varredura de grade

mm &lt;- function(S, V = 8, K = 3) V * S / (K + S)
mm(c(3, 30, 300, 3000))                  # sobe, mas nunca chega a V = 8</pre>
<p>O máximo de \( p(1-p) \) fica em 0,5 com valor 0,25. E a velocidade passa de 4 (em \( S=K \)) para 7,27, 7,92 e 7,99: aproxima-se de 8 sem atingi-lo.</p>

<div class="quiz" data-correta="3">
  <p>A função \( f(x)=-2x^2+8x-3 \) tem máximo de:</p>
  <ol><li>−3</li><li>8</li><li>5</li></ol>
  <div class="explica">\( f=-2(x-2)^2+5\le5 \), com máximo 5 em \( x=2 \).</div>
</div>

<div class="sintese"><ul>
<li>Limitada = teto e/ou piso; máximo/mínimo exige que o valor seja <i>atingido</i>.</li>
<li>Saturação (Michaelis–Menten): teto \( V \) nunca atingido; \( \eta=K/(K+S) \).</li>
<li>Completar o quadrado dá extremos de quadráticas sem derivar.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-11',
      titulo: 'Crescimento, decrescimento e raízes',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Em que faixa de dose o efeito sobe? Para que valor de \( x \) a função cruza o zero? Duas perguntas que descrevem o "formato" de uma função: onde ela cresce ou decresce e onde ela se anula.</p>

<div class="ideia"><p><b>Ideia central:</b> \( f \) é <b>crescente</b> num intervalo se \( x''>x' \) implica \( f(x'')\ge f(x') \); <b>estritamente</b> crescente se vale \( > \). Decrescente: troque os sentidos. Se mantém o mesmo sentido em todo o domínio, é <b>monótona</b>. Uma <b>raiz</b> (ou zero) é um \( x \) com \( f(x)=0 \).</p></div>

<h3>Monotonicidade</h3>
<ul>
<li>A linear \( ax+b \) é estritamente crescente se \( a>0 \) e estritamente decrescente se \( a\lt0 \).</li>
<li>\( x^2 \) em \( \mathbb{R} \) <b>não</b> é monótona: decresce em \( (-\infty,0] \) e cresce em \( [0,\infty) \).</li>
<li><b>Estritamente monótona ⇒ bijetora ⇒ tem inversa</b>. (Não vale o contrário em geral, mas para funções contínuas sim.)</li>
</ul>

<h3>Raízes</h3>
<p>Geometricamente, é onde o gráfico toca o eixo \( x \). Linear: \( x=-b/a \). Quadrática \( ax^2+bx+c \): fórmula de Bhaskara (capítulo 3). Por fatoração: \( x(x-3)=0\Rightarrow x=0 \) ou \( x=3 \). As raízes dividem o domínio em trechos onde o <i>sinal</i> de \( f \) é constante.</p>

<div class="exemplo"><h4>O cúbico \( x^3-a\,x \)</h4>
<p>Se \( a\le0 \), a função é estritamente crescente e tem uma única raiz (\( x=0 \)). Se \( a>0 \), ganha dois "morros" e três raízes: \( 0 \) e \( \pm\sqrt a \); deixa de ser monótona e perde a inversa. Mexa em \( a \) e observe a transição em \( a=0 \).</p></div>
<div class="viz" data-viz="funcao" data-params='{"expr":"x^3-a*x","params":{"a":[-2,6,0.5,3]},"x":[-3,3],"y":[-10,10],"rotulos":["f(x) = x³ − a·x"],"info":"a ≤ 0: monótona, 1 raiz. a > 0: não monótona, 3 raízes (0 e ±√a)."}'></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(x) x^3 - 3 * x
x &lt;- seq(-3, 3, by = 0.01)
all(diff(f(x)) &gt; 0)                   # estritamente crescente em todo o intervalo?
uniroot(f, c(1, 2), tol = 1e-10)$root  # raiz refinada entre 1 e 2
sqrt(3)
Re(polyroot(c(0, -3, 0, 1)))           # todas as raízes: 0 e ±sqrt(3)</pre>
<p>O teste de monotonicidade dá <code>FALSE</code> (a função não é monótona com \( a=3 \)); <code>uniroot()</code> acha \( \sqrt3=1{,}732 \) e <code>polyroot()</code> devolve as três raízes (a ordem pode variar).</p>

<div class="quiz" data-correta="2">
  <p>\( f(x)=2^{-x} \) em \( \mathbb{R} \) é:</p>
  <ol><li>estritamente crescente</li><li>estritamente decrescente (portanto inversível)</li><li>não monótona</li></ol>
  <div class="explica">Quando \( x \) aumenta, \( 2^{-x}=(1/2)^x \) diminui sempre. Sendo estritamente monótona, tem inversa (o logaritmo).</div>
</div>

<div class="sintese"><ul>
<li>Crescente/decrescente (largo ou estrito); monótona = um sentido só.</li>
<li>Estritamente monótona ⇒ inversível; raiz: \( f(x)=0 \).</li>
<li>R: <code>diff()</code> para monotonicidade, <code>uniroot()</code> e <code>polyroot()</code> para raízes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-12',
      titulo: 'Outras propriedades do gráfico: continuidade, concavidade, inflexão, assíntota, homogeneidade',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Ao olhar o gráfico de uma função você nota se há saltos, bicos, curvas "para cima" ou "para baixo", retas das quais a curva se aproxima. Vamos dar nomes a essas características, que vão reaparecer nos próximos capítulos.</p>

<table>
<tr><th>Propriedade</th><th>Ideia</th><th>Exemplo / contraexemplo</th></tr>
<tr><td><b>Contínua</b> em um ponto</td><td>o gráfico não salta (lápis não sai do papel)</td><td>linear é contínua; \( \operatorname{sinal}(x) \) salta em 0</td></tr>
<tr><td><b>Lisa</b> (suave)</td><td>sem bico (cúspide)</td><td>\( |x| \) tem bico em 0</td></tr>
<tr><td><b>Convexa</b> (côncava para cima)</td><td>o segmento entre dois pontos do gráfico fica <i>acima</i> da curva: \( f(tx'+(1-t)x'')\le tf(x')+(1-t)f(x'') \), \( t\in[0,1] \)</td><td>\( ax^2+bx+c \) com \( a>0 \)</td></tr>
<tr><td><b>Côncava</b> (côncava para baixo)</td><td>o segmento fica <i>abaixo</i> (desigualdade invertida)</td><td>\( ax^2+bx+c \) com \( a\lt0 \)</td></tr>
<tr><td><b>Ponto de inflexão</b></td><td>troca de concavidade</td><td>\( x^3 \) em 0; a quadrática não tem</td></tr>
<tr><td><b>Assíntota</b></td><td>reta (ou curva) da qual o gráfico se aproxima sem tocar</td><td>\( 1/x \): eixos; \( e^{-x} \): eixo \( x \); Michaelis–Menten: \( y=V \)</td></tr>
<tr><td><b>Homogênea</b> de grau \( g \)</td><td>\( f(hx)=h^{g}f(x) \)</td><td>\( x^a \) tem grau \( a \); \( ax+b \) só se \( b=0 \)</td></tr>
</table>
<p>A linear é convexa e côncava ao mesmo tempo (a igualdade vale), mas não estritamente. Atenção: os livros variam na nomenclatura "côncava/convexa"; use "para cima/para baixo" na dúvida. A soma de duas convexas é convexa.</p>

<p>O sinal de \( a \) controla a concavidade. Mexa em \( a \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"a*x^2+b*x","params":{"a":[-2,2,0.1,1],"b":[-3,3,0.1,0]},"x":[-3,3],"y":[-8,8],"rotulos":["f(x) = a·x² + b·x"],"info":"a > 0: convexa (vale). a < 0: côncava (morro). a = 0: reta."}'></div>
<p>E uma função com assíntotas (os dois eixos) e descontinuidade em \( x=0 \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"1/x","x":[-5,5],"y":[-5,5],"rotulos":["f(x) = 1/x"],"info":"Assíntotas: x = 0 (vertical) e y = 0 (horizontal). 0 não pertence ao domínio."}'></div>

<div class="exemplo"><h4>Homogeneidade e elasticidade</h4>
<p>\( f(x)=3x^2 \): dobrar \( x \) quadruplica \( f \) (\( f(2x)=4f(x) \)); é homogênea de grau 2, e sua elasticidade é 2. Já \( g(x)=3x+2 \) não é homogênea: \( g(2x)=6x+2\neq2g(x) \). Para funções potência, grau de homogeneidade = elasticidade (capítulo 3).</p></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(x) 3 * x^2
g &lt;- function(x) 3 * x + 2
f(2 * 5) / f(5)            # 4 = 2^2: homogênea de grau 2
g(2 * 5) / g(5)            # não é 2: tem intercepto
x1 &lt;- 1; x2 &lt;- 5
f((x1 + x2) / 2) &lt;= (f(x1) + f(x2)) / 2   # convexidade (ponto médio)</pre>
<p>As razões são 4 e 1,88 e o teste de convexidade dá <code>TRUE</code> (27 ≤ 39).</p>

<div class="quiz" data-correta="1">
  <p>A função \( f(x)=-x^2 \) é:</p>
  <ol><li>côncava (para baixo)</li><li>convexa (para cima)</li><li>com ponto de inflexão em 0</li></ol>
  <div class="explica">É um "morro", côncava para baixo em todo o domínio. Não há inflexão porque a concavidade não muda.</div>
</div>

<div class="sintese"><ul>
<li>Contínua (sem salto), lisa (sem bico), convexa/côncava (formato), inflexão (muda a concavidade), assíntota (limite do gráfico).</li>
<li>Homogênea de grau \( g \): \( f(hx)=h^g f(x) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-13',
      titulo: 'Ajuste de curva: escolhendo a função que descreve os dados',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Você mede a concentração de um fármaco no sangue ao longo de 12 horas e quer uma função que a descreva. Uma reta? Uma exponencial? O olho dá palpite; precisamos de um critério.</p>

<div class="ideia"><p><b>Ideia central:</b> <b>ajustar uma curva</b> é escolher uma <i>família</i> de funções (reta, exponencial, potência…) e achar os parâmetros que deixam a curva o mais próxima possível dos pontos, minimizando alguma discrepância (aqui, a soma dos quadrados dos desvios). A escolha da família vem do conhecimento biológico e do formato dos dados.</p></div>

<h3>Dados didáticos</h3>
<table>
<tr><th>tempo (h)</th><td>0</td><td>1</td><td>2</td><td>4</td><td>6</td><td>8</td><td>12</td></tr>
<tr><th>concentração (mg/L)</th><td>10,0</td><td>7,9</td><td>6,2</td><td>3,9</td><td>2,6</td><td>1,5</td><td>0,6</td></tr>
</table>
<p>A concentração cai sempre, mas cada vez mais devagar, e nunca fica negativa: uma reta decrescente acabaria cruzando o zero. Compare as duas famílias:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["a-b*x","C0*exp(-k*x)"],"rotulos":["reta: a − b·t","exponencial: C₀·e^(−k t)"],"params":{"a":[8,12,0.1,8.3],"b":[0.4,1.2,0.01,0.76],"C0":[5,15,0.1,10],"k":[0.1,0.5,0.01,0.23]},"x":[0,14],"y":[-2,12],"xl":"tempo (h)","yl":"concentração (mg/L)","info":"Ajuste os parâmetros: a reta fica negativa para t grande; a exponencial, não."}'></div>

<h3>Linearizar para ajustar</h3>
<p>Se \( C=C_0e^{-kt} \), então \( \ln C=\ln C_0-kt \): uma <i>reta</i> em \( (t,\ln C) \). Ajustar a reta nesse par de variáveis dá \( \ln C_0 \) (intercepto) e \( -k \) (inclinação). Isso é a ideia do papel semi-log (capítulo 4).</p>

<div class="atencao"><p><b>Cuidados.</b> (i) O \( R^2 \) de um ajuste em \( \ln C \) e o de outro em \( C \) <i>não são comparáveis</i>: as escalas diferem. Compare a soma dos quadrados dos erros <b>na mesma escala</b> (a original). (ii) Um bom ajuste dentro da faixa de dados não autoriza <i>extrapolar</i>. (iii) Ajuste matemático não prova mecanismo biológico.</p></div>

<h3>Agora em R</h3>
<pre class="r">t &lt;- c(0, 1, 2, 4, 6, 8, 12)
C &lt;- c(10.0, 7.9, 6.2, 3.9, 2.6, 1.5, 0.6)
m1 &lt;- lm(C ~ t)               # reta
m2 &lt;- lm(log(C) ~ t)          # exponencial linearizada
coef(m1)
coef(m2)
exp(coef(m2)[1])              # C0 estimado
# erro na MESMA escala (a original)
sse1 &lt;- sum((C - fitted(m1))^2)
sse2 &lt;- sum((C - exp(fitted(m2)))^2)
c(reta = sse1, exponencial = sse2)
plot(t, C, pch = 19, xlab = "tempo (h)", ylab = "mg/L")
abline(m1, lty = 2)
curve(exp(coef(m2)[1] + coef(m2)[2] * x), add = TRUE)</pre>
<p>A reta tem inclinação −0,76 e erro quadrático 9,0; a exponencial dá \( C_0\approx10{,}0 \), \( k\approx0{,}234 \)/h e erro 0,028, centenas de vezes menor. A curva sólida segue os pontos; a tracejada (reta) falha nos extremos.</p>

<div class="quiz" data-correta="2">
  <p>Para testar se dados seguem \( y=y_0e^{-kt} \), a melhor ideia é:</p>
  <ol><li>fazer o gráfico de \( y \) contra \( t \) e ver se parece curva</li><li>fazer o gráfico de \( \ln y \) contra \( t \) e ver se é uma reta</li><li>fazer o gráfico de \( t \) contra \( t^2 \)</li></ol>
  <div class="explica">A exponencial se torna reta em escala semi-log; essa linearização é a forma mais clara de julgar o ajuste.</div>
</div>

<div class="sintese"><ul>
<li>Ajuste de curva: família de funções + parâmetros que minimizam o erro.</li>
<li>Linearize (log) para ajustar com <code>lm()</code>; compare erros na mesma escala.</li>
<li>Não extrapole; ajuste não prova mecanismo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-14',
      titulo: 'Equação, inequação e programação linear',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Uma nutricionista de zoológico precisa montar a dieta diária de um animal misturando dois alimentos, atendendo exigências mínimas de proteína e energia ao <b>menor custo</b>. Há infinitas misturas possíveis. Como achar a melhor? A matemática é a da reta e do semiplano, estendida para otimizar.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>programa linear</b> maximiza ou minimiza uma <b>função-objetivo linear</b> sujeita a <b>restrições lineares</b> (equações ou inequações). As restrições desenham uma região poligonal convexa, a <b>região viável</b>; o ótimo está sempre em um <b>vértice</b> (ou numa aresta inteira, em caso de empate).</p></div>

<h3>Equação e inequação lineares em duas variáveis</h3>
<ul>
<li>\( Ax+By=C \) é uma reta: todas as misturas que dão <i>exatamente</i> \( C \).</li>
<li>\( Ax+By\ge C \) é um <b>semiplano</b> fechado: todas as misturas que dão <i>pelo menos</i> \( C \). Para desenhar, trace a reta e teste um ponto (por exemplo, a origem) para saber de que lado fica a região.</li>
</ul>

<h3>O problema</h3>
<p>\( x \) kg/dia de ração A e \( y \) kg/dia de grão B. Dados (didáticos):</p>
<table>
<tr><th></th><th>proteína (g/kg)</th><th>energia (Mcal/kg)</th><th>custo (R$/kg)</th></tr>
<tr><td>A (ração)</td><td>240</td><td>4</td><td>6</td></tr>
<tr><td>B (grão)</td><td>100</td><td>6</td><td>4</td></tr>
</table>
<p>Exigências: pelo menos 600 g de proteína e 12 Mcal por dia, e no máximo 6 kg de alimento (capacidade do cocho).</p>
<div class="formula">\[ \min\ C=6x+4y\quad\text{s.a.}\quad 240x+100y\ge600,\ \ 4x+6y\ge12,\ \ x+y\le6,\ \ x,y\ge0. \]</div>

<figure class="diagrama">
<svg viewBox="0 0 400 340" width="400" style="max-width:100%">
  <g style="stroke:currentColor"><line x1="50" y1="300" x2="360" y2="300"/><line x1="50" y1="300" x2="50" y2="8"/></g>
  <polygon points="50,12 160.8,277.8 194,300 338,300" style="fill:var(--c3);fill-opacity:.25;stroke:var(--c3);stroke-width:1.5"/>
  <g style="stroke:var(--muted);stroke-dasharray:4 3"><line x1="50" y1="12" x2="170" y2="300"/><line x1="50" y1="204" x2="194" y2="300"/><line x1="50" y1="12" x2="338" y2="300"/></g>
  <line x1="175.5" y1="300" x2="50" y2="111.7" style="stroke:var(--c4);stroke-width:2"/>
  <g style="fill:var(--c2)"><circle cx="50" cy="12" r="4"/><circle cx="194" cy="300" r="4"/><circle cx="338" cy="300" r="4"/></g>
  <circle cx="160.8" cy="277.8" r="6" style="fill:var(--c4)"/>
  <g style="fill:currentColor;font-size:11px">
    <text x="354" y="316">x (kg de A)</text><text x="56" y="20">y (kg de B)</text>
    <text x="64" y="40" style="fill:var(--muted)">proteína ≥ 600 g</text>
    <text x="98" y="215" style="fill:var(--muted)">energia ≥ 12 Mcal</text>
    <text x="240" y="130" style="fill:var(--muted)">x + y ≤ 6 kg</text>
    <text x="215" y="250" style="fill:var(--c3);font-weight:700">região viável</text>
    <text x="172" y="268" style="fill:var(--c4);font-weight:700">ótimo (2,31; 0,46)</text>
    <text x="60" y="105" style="fill:var(--c4)">C = 15,69 (curva de nível)</text>
  </g>
</svg>
<figcaption>Região viável (verde): vértices (0; 6), (2,31; 0,46), (3; 0) e (6; 0). A reta de custo constante C = 15,69 toca a região apenas no vértice ótimo.</figcaption>
</figure>

<h3>Resolvendo pelos vértices</h3>
<p>A reta de custo constante \( 6x+4y=c \) se desloca em paralelo quando \( c \) muda; o menor \( c \) que ainda toca a região é atingido num vértice. Basta calcular o custo em cada vértice viável:</p>
<table>
<tr><th>Vértice</th><th>Como se obtém</th><th>Custo \( 6x+4y \)</th></tr>
<tr><td>\( (0;\,6) \)</td><td>proteína ∩ eixo \( y \)</td><td>24,00</td></tr>
<tr><td>\( (30/13;\,6/13)\approx(2{,}31;\,0{,}46) \)</td><td>proteína ∩ energia</td><td><b>15,69</b></td></tr>
<tr><td>\( (3;\,0) \)</td><td>energia ∩ eixo \( x \)</td><td>18,00</td></tr>
<tr><td>\( (6;\,0) \)</td><td>capacidade ∩ eixo \( x \)</td><td>36,00</td></tr>
</table>
<p><b>Resposta:</b> 2,31 kg de A e 0,46 kg de B por dia, a R$ 15,69. O algoritmo <b>simplex</b> (Dantzig, 1947) faz essa busca pelos vértices de forma eficiente quando há muitas variáveis.</p>

<div class="atencao"><p><b>Igualdade × desigualdade, mínimo × máximo.</b> Trocar "\( \ge \)" por "=" (a dieta deve dar <i>exatamente</i> 600 g) reduz a região a um segmento de reta, e o ótimo ainda cai numa ponta. Para <i>maximizar</i> (lucro, bem-estar), vale o mesmo raciocínio: compare o valor da função nos vértices e escolha o maior. Se a região for vazia, o problema é inviável.</p></div>

<h3>Agora em R</h3>
<pre class="r">custo &lt;- function(x, y) 6 * x + 4 * y
A &lt;- rbind(c(240, 100), c(4, 6))      # coeficientes: proteína e energia
b &lt;- c(600, 12)
v &lt;- solve(A, b)                     # interseção das duas fronteiras
v
custo(v[1], v[2])
c(custo(0, 6), custo(3, 0), custo(6, 0))   # outros vértices viáveis

# conferência por força bruta: varrer uma grade e pegar o menor custo viável
g &lt;- expand.grid(x = seq(0, 6, by = 0.01), y = seq(0, 6, by = 0.01))
viavel &lt;- with(g, 240 * x + 100 * y &gt;= 600 &amp; 4 * x + 6 * y &gt;= 12 &amp; x + y &lt;= 6)
gv &lt;- g[viavel, ]
gv[which.min(custo(gv$x, gv$y)), ]</pre>
<p>O sistema dá \( (2{,}3077;\ 0{,}4615) \) e custo 15,692; os outros vértices custam 24, 18 e 36. A grade confirma o ponto próximo de (2,31; 0,46).</p>

<div class="quiz" data-correta="1">
  <p>Numa região viável poligonal e função-objetivo linear, o ótimo ocorre:</p>
  <ol><li>em um vértice (ou em toda uma aresta, se houver empate)</li><li>sempre no centro da região</li><li>em qualquer ponto do interior</li></ol>
  <div class="explica">A função linear não tem máximo nem mínimo no interior: sempre dá para melhorar andando na direção do gradiente até a fronteira, e então até um vértice.</div>
</div>

<div class="sintese"><ul>
<li>\( Ax+By=C \): reta; \( Ax+By\ge C \): semiplano.</li>
<li>Programa linear: objetivo linear + restrições lineares; região viável convexa; ótimo num vértice.</li>
<li>Método: calcule a função em cada vértice viável (ou use o simplex).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-15',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; os dois últimos usam o R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Seja \( A=\{a,b,c\} \) e \( B=\{1,2\} \). Quantos elementos tem \( A\times B \)? O par \( (b,1) \) pertence a \( A\times B \)? E a \( B\times A \)?</p>
  <details><summary>Dica</summary><p>A primeira coordenada vem do primeiro conjunto do produto.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( |A\times B|=3\cdot2=6 \). \( (b,1) \) tem \( b\in A \) e \( 1\in B \): pertence a \( A\times B \). Em \( B\times A \) o primeiro elemento deveria estar em \( B \), e \( b\notin B \): não pertence.</p>
    <p><b>Resposta:</b> 6; sim; não. O produto cartesiano não é comutativo.</p>
  </details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Diga quais relações são funções de \( x \): (a) \( y=x^2 \); (b) \( x=y^2 \); (c) \( x^2+y^2=1 \); (d) \( y=\sqrt{x} \); (e) \( y\le x \).</p>
  <details><summary>Dica</summary><p>Teste da reta vertical: para um \( x \) escolhido, quantos \( y \) existem?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) sim. (b) não: \( x=4 \) dá \( y=\pm2 \). (c) não: \( x=0 \) dá \( y=\pm1 \). (d) sim. (e) não: toda uma semirreta de \( y \) para cada \( x \).</p>
    <p><b>Resposta:</b> (a) e (d).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Determine domínio e imagem de (a) \( f(x)=\sqrt{4-x^2} \) e (b) \( g(x)=1/(x-3) \).</p>
  <details><summary>Dica</summary><p>(a) Raiz exige radicando \( \ge0 \). (b) Denominador não pode ser zero; a imagem exclui o valor que \( g \) nunca atinge.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( 4-x^2\ge0\iff|x|\le2 \): \( D=[-2,2] \); os valores de \( \sqrt{4-x^2} \) vão de 0 a 2: \( \mathrm{Im}=[0,2] \) (é a semicircunferência superior).</p>
    <p>(b) \( D=\mathbb{R}\setminus\{3\} \); \( 1/(x-3)=0 \) é impossível: \( \mathrm{Im}=\mathbb{R}\setminus\{0\} \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Com \( f(x)=2x+1 \) e \( g(x)=x^2-3 \), calcule \( f\circ g \), \( g\circ f \) e \( (f\circ g)(2) \).</p>
  <details><summary>Dica</summary><p>\( f\circ g \): substitua \( g(x) \) em \( f \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( (f\circ g)(x)=2(x^2-3)+1=2x^2-5 \). \( (g\circ f)(x)=(2x+1)^2-3=4x^2+4x-2 \). \( (f\circ g)(2)=2\cdot4-5=3 \).</p>
    <p><b>Resposta:</b> \( 2x^2-5 \); \( 4x^2+4x-2 \); 3.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Encontre a inversa de \( f(x)=\dfrac{3x}{1+x} \) e diga domínio e imagem de \( f \) e de \( f^{-1} \).</p>
  <details><summary>Dica</summary><p>Escreva \( y=3x/(1+x) \) e isole \( x \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( y(1+x)=3x\Rightarrow y=x(3-y)\Rightarrow x=\dfrac{y}{3-y} \). Logo \( f^{-1}(x)=\dfrac{x}{3-x} \).</p>
    <p>\( D(f)=\mathbb{R}\setminus\{-1\} \); \( \mathrm{Im}(f)=\mathbb{R}\setminus\{3\} \) (\( y=3 \) exigiria \( 3(1+x)=3x \), isto é, \( 3=0 \): impossível). Para a inversa, os papéis trocam: \( D(f^{-1})=\mathbb{R}\setminus\{3\} \), \( \mathrm{Im}(f^{-1})=\mathbb{R}\setminus\{-1\} \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Um filhote pesa 120 g no dia 10 e 320 g no dia 30. Suponha crescimento linear. (a) Ache \( f(t)=at+b \). (b) Qual o peso no dia 20? (c) Qual a elasticidade em \( t=20 \)? Interprete.</p>
  <details><summary>Dica</summary><p>\( a=\Delta y/\Delta x \); \( \eta=at/(at+b) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( a=(320-120)/(30-10)=10 \) g/dia; \( b=120-10\cdot10=20 \) g: \( f(t)=10t+20 \). (b) \( f(20)=220 \) g. (c) \( \eta=10\cdot20/220=0{,}91 \).</p>
    <p><b>Resposta:</b> inelástica, mas perto de 1: no dia 20, 1% mais tempo corresponde a cerca de 0,91% mais peso.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> \( f(x)=50-2x \), \( 0\le x\lt25 \). Calcule \( \eta(10) \) e encontre o ponto onde \( |\eta|=1 \). Para \( x \) maior que esse ponto, a função é elástica ou inelástica?</p>
  <details><summary>Dica</summary><p>\( \eta=-2x/(50-2x) \); iguale \( |\eta| \) a 1.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( \eta(10)=-20/30=-0{,}67 \). \( |\eta|=1\iff2x=50-2x\iff x=12{,}5 \). Para \( x>12{,}5 \), \( 2x>50-2x \), logo \( |\eta|>1 \).</p>
    <p><b>Resposta:</b> \( -0{,}67 \); \( x=12{,}5 \); elástica.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Uma população segue \( N(t)=500\cdot1{,}08^t \) (\( t \) em anos). Calcule a semi-elasticidade e a elasticidade em \( t=10 \). Qual o crescimento real entre \( t=10 \) e \( t=11 \)?</p>
  <details><summary>Dica</summary><p>\( \ln N=\ln500+t\ln1{,}08 \). \( \eta=t\,\xi \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( \xi=\ln1{,}08\approx0{,}0770 \) por ano (constante). \( \eta(10)=10\cdot0{,}0770=0{,}77 \). O crescimento <i>real</i> em um ano é exatamente 8%, ligeiramente maior que \( \xi \) por ser variação finita.</p>
    <p><b>Resposta:</b> \( \xi=0{,}077 \)/ano; \( \eta(10)=0{,}77 \); +8%.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9.</b> Ache o máximo de \( f(x)=-3x^2+12x+1 \) e o ponto onde ocorre, sem usar derivada.</p>
  <details><summary>Dica</summary><p>Complete o quadrado: \( -3(x-h)^2+k \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( -3x^2+12x+1=-3(x^2-4x)+1=-3[(x-2)^2-4]+1=-3(x-2)^2+13 \le13 \), com igualdade em \( x=2 \).</p>
    <p><b>Resposta:</b> máximo 13, em \( x=2 \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10.</b> Maximize \( z=3x+2y \) sujeito a \( x+y\le8 \), \( x\le5 \), \( y\le6 \), \( x,y\ge0 \).</p>
  <details><summary>Dica</summary><p>Desenhe a região, ache os vértices e calcule \( z \) em cada um.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Vértices: \( (0,0) \), \( (5,0) \), \( (5,3) \) (interseção de \( x=5 \) e \( x+y=8 \)), \( (2,6) \) (interseção de \( y=6 \) e \( x+y=8 \)), \( (0,6) \). Valores de \( z \): 0, 15, 21, 18, 12.</p>
    <p><b>Resposta:</b> máximo \( z=21 \) em \( (5,3) \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11. (R)</b> Para a função de Michaelis–Menten \( v(S)=8S/(3+S) \), calcule numericamente a elasticidade em \( S=3 \) e \( S=30 \) e compare com a fórmula \( \eta=K/(K+S) \).</p>
  <details><summary>Dica</summary><p>Use a variação de 1% como na seção 2-7: <code>((f(x*1.01)-f(x))/f(x))/0.01</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: a definição diz que \( \eta \) é a variação relativa de \( f \) dividida pela variação relativa de \( x \). Com 1%, o resultado é uma boa aproximação (levemente menor, porque a curva é côncava) do valor exato \( K/(K+S) \).</p>
    <pre class="r">v &lt;- function(S) 8 * S / (3 + S)
eta_num &lt;- function(f, x, h = 0.01) ((f(x * (1 + h)) - f(x)) / f(x)) / h
S &lt;- c(3, 30)
eta_num(v, S)
3 / (3 + S)             # fórmula exata: K/(K+S)</pre>
    <p><b>Resposta:</b> valores numéricos próximos de 0,50 e 0,091 (a primeira diferença vem do passo de 1%). Para substrato baixo a resposta é quase proporcional; perto da saturação quase não reage.</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R)</b> Confirme a solução do exercício 10 por força bruta: varra uma grade de pontos, filtre os viáveis e ache o maior \( z \).</p>
  <details><summary>Dica</summary><p><code>expand.grid()</code>, depois <code>with()</code> com a condição lógica e <code>which.max()</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: a grade é um subconjunto fino da região; o máximo da grade se aproxima do máximo exato (e aqui a grade contém o vértice, pois 5 e 3 são múltiplos do passo).</p>
    <pre class="r">g &lt;- expand.grid(x = seq(0, 8, by = 0.05), y = seq(0, 8, by = 0.05))
viavel &lt;- with(g, x + y &lt;= 8 &amp; x &lt;= 5 &amp; y &lt;= 6)
gv &lt;- g[viavel, ]
z &lt;- 3 * gv$x + 2 * gv$y
gv[which.max(z), ]
max(z)</pre>
    <p><b>Resposta:</b> o ponto (5, 3) e \( z=21 \), em acordo com a solução pelos vértices.</p>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-16',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206605',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Cuidado</th><th>R</th></tr>
<tr><td>Produto cartesiano</td><td>\( A\times B=\{(x,y)\mid x\in A,\,y\in B\} \)</td><td>não comutativo; \( (x,y)\neq(y,x) \)</td><td><code>expand.grid()</code></td></tr>
<tr><td>Relação</td><td>subconjunto de \( A\times B \) (ou de \( \mathbb{R}^2 \))</td><td>inequações dão regiões</td><td>teste lógico em grade</td></tr>
<tr><td>Função</td><td>cada \( x \) tem no máximo um \( y \); \( D(f) \), \( \mathrm{Im}(f) \)</td><td>círculo e regiões não são funções</td><td><code>function()</code>, <code>curve()</code></td></tr>
<tr><td>Composta</td><td>\( (f\circ g)(x)=f(g(x)) \)</td><td>\( f\circ g\neq g\circ f \); domínio exige \( g(x)\in D(f) \)</td><td>função que devolve função</td></tr>
<tr><td>Bijetora e inversa</td><td>\( f^{-1}=\{(y,x)\} \); \( (f\circ g)^{-1}=g^{-1}\circ f^{-1} \)</td><td>\( f^{-1}\neq1/f \); precisa ser um-a-um</td><td><code>uniroot()</code></td></tr>
<tr><td>Constante e linear</td><td>\( ax+b \); \( a=\Delta y/\Delta x \); raiz \( -b/a \)</td><td>não extrapolar</td><td><code>abline()</code>, <code>lm()</code></td></tr>
<tr><td>Elasticidade</td><td>\( \eta=x f'/f=d\ln f/d\ln x \); linear: \( ax/(ax+b) \)</td><td>adimensional; local; ≠ inclinação</td><td><code>D()</code>, <code>eval()</code></td></tr>
<tr><td>Classificação de \( \eta \)</td><td>\( |\eta|>1 \) elástica; \( \lt1 \) inelástica; \( =1 \) isoelástica</td><td>diverge na raiz de \( f \)</td><td>—</td></tr>
<tr><td>Semi-elasticidade</td><td>\( \xi=f'/f=d\ln f/dx \); \( \eta=x\xi \)</td><td>unidade \( 1/[x] \); ex.: \( \xi=\ln Q_{10}/10 \)</td><td><code>D()</code></td></tr>
<tr><td>Limitada, máx./mín.</td><td>teto/piso; máximo só se atingido; completar o quadrado</td><td>Michaelis–Menten não atinge \( V \)</td><td><code>optimize()</code>, <code>which.max()</code></td></tr>
<tr><td>Monotonia e raízes</td><td>estrita monótona ⇒ inversível; \( f(x)=0 \)</td><td>\( x^2 \) em \( \mathbb{R} \) não é monótona</td><td><code>diff()</code>, <code>uniroot()</code>, <code>polyroot()</code></td></tr>
<tr><td>Outras propriedades</td><td>contínua, lisa, convexa/côncava, inflexão, assíntota, homogênea</td><td>nomenclatura côncava/convexa varia</td><td>—</td></tr>
<tr><td>Ajuste de curva</td><td>família + parâmetros; linearizar com log</td><td>comparar erros na mesma escala</td><td><code>lm()</code></td></tr>
<tr><td>Programação linear</td><td>objetivo e restrições lineares; ótimo num vértice</td><td>região vazia = inviável</td><td><code>solve()</code>, grade</td></tr>
</table>

<div class="ideia"><p><b>O que vem a seguir:</b> no <a href="#/biomatematica/3/3-1">capítulo 3</a> vemos as famílias de funções mais usadas em biologia (potência, exponencial, logaritmo, periódicas) e a elasticidade de cada uma.</p></div>
`,
    },
  ],
});
