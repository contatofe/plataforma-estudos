registrarCapitulo('biomatematica', {
  n: 4,
  titulo: 'Método gráfico e escalas logarítmicas',
  objetivos: [
    'Entender por que o logaritmo cria uma escala em que razões iguais ocupam distâncias iguais',
    'Reconhecer exponenciais em gráficos semi-log e potências em gráficos log-log, e extrair seus parâmetros',
    'Decidir entre semi-log e log-log para um conjunto de dados',
    'Ler e construir gráficos ternários para composições de três partes',
    'Fazer gráficos mais claros em R (dois eixos, expressões matemáticas nos rótulos)',
    'Usar curvas de nível como prévia das funções de duas variáveis',
  ],
  secoes: [
    // ------------------------------------------------------------------ 4-1
    {
      id: '4-1',
      titulo: 'Escala não linear e a régua de cálculo',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Um camundongo pesa uns 25 g e um elefante-africano, uns 4 000 kg. Se você marcar os dois num eixo comum, o camundongo vira um ponto colado no zero e todos os animais pequenos ficam amontoados ali. A <b>escala linear</b> reserva o mesmo espaço para cada <i>diferença</i> (de 0 a 1 kg, de 1 a 2 kg, de 2 a 3 kg...). Quando os valores variam por ordens de grandeza, o que importa é a <i>razão</i> entre eles, e não a diferença.</p>

<div class="ideia"><p><b>Ideia central:</b> numa <b>escala logarítmica</b> a posição de um número \( v \) é proporcional a \( \log_{10} v \). Passos iguais no papel significam <b>multiplicar pelo mesmo fator</b>, e não somar a mesma quantidade.</p></div>

<h3>Como a escala é construída</h3>
<p>Cada "década" (1 a 10, 10 a 100, 100 a 1000) ocupa o <b>mesmo comprimento</b>, porque cada uma multiplica por 10. Dentro da década os números se apertam à medida que crescem: o espaço de 1 a 2 é grande (dobrou), o de 9 a 10 é pequeno (cresceu só 11%).</p>

<figure class="diagrama">
<svg viewBox="0 0 470 250" role="img" aria-label="Escala linear de 1 a 10, escala logarítmica de 1 a 10 e régua de cálculo multiplicando 2 por 3" style="max-width:100%;height:auto"><g font-size="12" fill="currentColor" text-anchor="middle"><text x="20" y="18" text-anchor="start">Escala linear: espaços iguais entre 1, 2, 3...</text><line x1="20" y1="40" x2="440" y2="40" stroke="currentColor"/><line x1="20" y1="34" x2="20" y2="46" stroke="currentColor"/><text x="20" y="62">1</text><line x1="66.7" y1="34" x2="66.7" y2="46" stroke="currentColor"/><text x="66.7" y="62">2</text><line x1="113.3" y1="34" x2="113.3" y2="46" stroke="currentColor"/><text x="113.3" y="62">3</text><line x1="160" y1="34" x2="160" y2="46" stroke="currentColor"/><text x="160" y="62">4</text><line x1="206.7" y1="34" x2="206.7" y2="46" stroke="currentColor"/><text x="206.7" y="62">5</text><line x1="253.3" y1="34" x2="253.3" y2="46" stroke="currentColor"/><text x="253.3" y="62">6</text><line x1="300" y1="34" x2="300" y2="46" stroke="currentColor"/><text x="300" y="62">7</text><line x1="346.7" y1="34" x2="346.7" y2="46" stroke="currentColor"/><text x="346.7" y="62">8</text><line x1="393.3" y1="34" x2="393.3" y2="46" stroke="currentColor"/><text x="393.3" y="62">9</text><line x1="440" y1="34" x2="440" y2="46" stroke="currentColor"/><text x="440" y="62">10</text><text x="20" y="92" text-anchor="start">Escala logarítmica (base 10): espaços iguais para razões iguais</text><line x1="20" y1="114" x2="440" y2="114" stroke="currentColor"/><line x1="20" y1="108" x2="20" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="20" y="136" style="fill:var(--c1)">1</text><line x1="146.4" y1="108" x2="146.4" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="146.4" y="136" style="fill:var(--c1)">2</text><line x1="220.4" y1="108" x2="220.4" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="220.4" y="136" style="fill:var(--c1)">3</text><line x1="272.9" y1="108" x2="272.9" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="272.9" y="136" style="fill:var(--c1)">4</text><line x1="313.6" y1="108" x2="313.6" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="313.6" y="136" style="fill:var(--c1)">5</text><line x1="346.8" y1="108" x2="346.8" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="346.8" y="136" style="fill:var(--c1)">6</text><line x1="374.9" y1="108" x2="374.9" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="374.9" y="136" style="fill:var(--c1)">7</text><line x1="399.3" y1="108" x2="399.3" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="399.3" y="136" style="fill:var(--c1)">8</text><line x1="420.8" y1="108" x2="420.8" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="420.8" y="136" style="fill:var(--c1)">9</text><line x1="440" y1="108" x2="440" y2="120" stroke="var(--c1)" stroke-width="2"/><text x="440" y="136" style="fill:var(--c1)">10</text><text x="20" y="168" text-anchor="start">Régua de cálculo: 2 × 3 = 6 (somar comprimentos = multiplicar números)</text><line x1="146.4325981788721" y1="188" x2="566.4325981788721" y2="188" stroke="var(--c2)" stroke-width="1.5"/><line x1="20" y1="212" x2="440" y2="212" stroke="currentColor"/><line x1="146.4" y1="182" x2="146.4" y2="194" stroke="var(--c2)" stroke-width="2"/><text x="146.4" y="178" style="fill:var(--c2)">1</text><line x1="272.9" y1="182" x2="272.9" y2="194" stroke="var(--c2)" stroke-width="2"/><text x="272.9" y="178" style="fill:var(--c2)">2</text><line x1="346.8" y1="182" x2="346.8" y2="194" stroke="var(--c2)" stroke-width="2"/><text x="346.8" y="178" style="fill:var(--c2)">3</text><line x1="399.3" y1="182" x2="399.3" y2="194" stroke="var(--c2)" stroke-width="2"/><text x="399.3" y="178" style="fill:var(--c2)">4</text><line x1="440" y1="182" x2="440" y2="194" stroke="var(--c2)" stroke-width="2"/><text x="440" y="178" style="fill:var(--c2)">5</text><line x1="20" y1="206" x2="20" y2="218" stroke="currentColor"/><text x="20" y="234">1</text><line x1="146.4" y1="206" x2="146.4" y2="218" stroke="currentColor"/><text x="146.4" y="234">2</text><line x1="220.4" y1="206" x2="220.4" y2="218" stroke="currentColor"/><text x="220.4" y="234">3</text><line x1="272.9" y1="206" x2="272.9" y2="218" stroke="currentColor"/><text x="272.9" y="234">4</text><line x1="313.6" y1="206" x2="313.6" y2="218" stroke="currentColor"/><text x="313.6" y="234">5</text><line x1="346.8" y1="206" x2="346.8" y2="218" stroke="currentColor"/><text x="346.8" y="234">6</text><line x1="374.9" y1="206" x2="374.9" y2="218" stroke="currentColor"/><text x="374.9" y="234">7</text><line x1="399.3" y1="206" x2="399.3" y2="218" stroke="currentColor"/><text x="399.3" y="234">8</text><line x1="420.8" y1="206" x2="420.8" y2="218" stroke="currentColor"/><text x="420.8" y="234">9</text><line x1="440" y1="206" x2="440" y2="218" stroke="currentColor"/><text x="440" y="234">10</text><line x1="346.8" y1="194" x2="346.8" y2="206" stroke="var(--c4)" stroke-width="2" stroke-dasharray="3 2"/><text x="146.4" y="160" style="fill:var(--c2)" font-size="11">o 1 da régua de cima fica sobre o 2</text></g></svg>
<figcaption>Em cima, escala linear. No meio, escala logarítmica de 1 a 10. Embaixo, uma régua de cálculo: a escala de cima desliza até o 1 ficar sobre o 2, e o 3 de cima cai sobre o 6.</figcaption>
</figure>

<h3>A régua de cálculo: logaritmo de verdade, em madeira</h3>
<p>O que torna isso útil é a propriedade fundamental do logaritmo:</p>
<div class="formula">\[ \log(a\cdot b)=\log a+\log b \]</div>
<p>Somar <i>comprimentos</i> é fácil: basta encostar duas réguas. Se os comprimentos forem logaritmos, somá-los equivale a <b>multiplicar</b> os números. Foi o que fez a régua de cálculo (<i>slide rule</i>), criada por William Oughtred por volta de 1622, a partir das tábuas de logaritmos de John Napier (1614). Para calcular 2 × 3, desliza-se a escala de cima até o 1 ficar sobre o 2 e lê-se embaixo o que está sob o 3: aparece o 6. Engenheiros e biólogos usaram esse instrumento até a década de 1970.</p>

<div class="atencao"><p><b>Pegadinha:</b> não existe zero numa escala logarítmica, porque \( \log 0=-\infty \). Valores iguais a zero (ou negativos) simplesmente <b>não podem ser desenhados</b>. Quando um dado tem zeros, é preciso decidir o que fazer antes de usar escala log (por exemplo, somar uma constante pequena, mas isso muda a leitura).</p></div>

<h3>Agora em R</h3>
<p>O R tem o logaritmo na base 10 como <code>log10</code>. Vamos conferir a propriedade que sustenta a régua.</p>
<pre class="r"># posição do número 2 na escala log (fração da década)
log10(2)
# voltando: 10 elevado a esse valor devolve o número
10^log10(2)
# somar logs = multiplicar números
log10(2) + log10(3)
log10(6)
# e a conta inversa: desfazer a soma de logs dá o produto
10^(log10(2) + log10(3))</pre>
<p>Observe que <code>log10(2) + log10(3)</code> e <code>log10(6)</code> dão o mesmo valor (0,7781513), e que elevar 10 a essa soma devolve 6. É exatamente o que a régua faz com as mãos.</p>

<div class="quiz" data-correta="2">
  <p>Numa escala logarítmica, qual par de pontos está separado pela <b>mesma distância</b> que o par 1 e 10?</p>
  <ol><li>100 e 109</li><li>100 e 1000</li><li>5 e 14</li></ol>
  <div class="explica">A distância na escala log depende da razão: 1 para 10 multiplica por 10, e 100 para 1000 também. Nas outras opções as razões são 1,09 e 2,8.</div>
</div>

<div class="sintese"><ul>
<li>Escala log: a posição é \( \log v \); razões iguais viram distâncias iguais.</li>
<li>\( \log(ab)=\log a+\log b \) explica a régua de cálculo: somar comprimentos multiplica números.</li>
<li>Não há zero (nem negativos) numa escala log.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-2
    {
      id: '4-2',
      titulo: 'Gráfico semi-logarítmico: exponenciais viram retas',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>A mortalidade humana (mortes por 100 000 pessoas por ano) é de uns poucos casos aos 10 anos e passa de milhares aos 80. São <b>quatro ordens de grandeza</b>. Num gráfico linear, a parte jovem fica achatada contra o eixo; todo o detalhe está onde a curva é invisível.</p>

<div class="ideia"><p><b>Ideia central:</b> num gráfico <b>semi-log</b> o eixo \( y \) é logarítmico e o eixo \( x \) continua linear. Uma <b>exponencial</b> \( y=a\,e^{bx} \) aparece como uma <b>reta</b>.</p></div>

<h3>Por que vira reta</h3>
<p>Aplique o logaritmo natural dos dois lados de \( y=a\,e^{bx} \):</p>
<div class="formula">\[ \ln y=\ln a+b\,x \]</div>
<p>Isso é uma reta em \( (x,\ \ln y) \): o <b>intercepto</b> é \( \ln a \) e a <b>inclinação</b> é \( b \). Duas leituras úteis:</p>
<ul>
<li>\( a \) é o valor de \( y \) em \( x=0 \) (onde a reta cruza o eixo vertical).</li>
<li>Se \( b>0 \), \( y \) <b>dobra</b> a cada \( \ln 2/b \) unidades de \( x \) (tempo de dobra); se \( b\lt 0 \), \( y \) cai pela metade a cada \( \ln 2/|b| \) (meia-vida).</li>
</ul>

<div class="exemplo"><h4>Mortalidade por idade (valores ilustrativos)</h4>
<p>Suponha \( m(x)=4\,e^{0{,}09\,x} \) mortes por 100 000, com \( x \) em anos. Aos 30: \( 4e^{2{,}7}\approx 60 \). Aos 60: \( 4e^{5{,}4}\approx 886 \). Aos 80: \( 4e^{7{,}2}\approx 5\,356 \). A razão entre 60 e 30 anos é \( 886/60\approx 14{,}8 \), e \( \ln(14{,}8)/30\approx 0{,}09 \), a inclinação. O risco dobra a cada \( \ln 2/0{,}09\approx 7{,}7 \) anos. Esse "dobra a cada oito anos" é o que a literatura chama de lei de Gompertz (a mortalidade de adultos cresce quase exponencialmente com a idade; nos primeiros anos de vida o padrão é outro).</p></div>

<p>Mexa nos parâmetros e use o seletor de escala para alternar entre linear e semi-log:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"a*exp(b*x)","params":{"a":[1,10,0.5,4],"b":[0.02,0.15,0.005,0.09]},"x":[0,90],"escala":"semilog","escalas":true,"titulo":"Mortalidade ilustrativa m(x) = a·e^(b·x): linear × semi-log","yl":"mortes por 100 mil","xl":"idade (anos)","info":"Na escala semi-log a curva é uma reta; mudar b muda a inclinação, mudar a desloca a reta para cima ou para baixo."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> os números nos eixos de uma escala log são os valores <b>originais</b> (1, 10, 100...), e não os logaritmos. A inclinação lida "no papel" em base 10 vale \( b/\ln 10\approx 0{,}434\,b \), e não \( b \). Para obter \( b \), use \( b=\ln(y_2/y_1)/(x_2-x_1) \) com dois pontos da reta.</p></div>

<h3>Agora em R</h3>
<pre class="r"># idades e mortalidade por 100 mil (valores ilustrativos)
idade &lt;- seq(30, 80, by = 10)
m &lt;- c(62, 150, 370, 880, 2200, 5300)
# eixo y em escala log com o argumento log = "y"
plot(idade, m, log = "y", pch = 19,
     xlab = "idade (anos)", ylab = "mortalidade (escala log)")
# ajustar a reta nos logaritmos: ln(m) = ln(a) + b * idade
ajuste &lt;- lm(log(m) ~ idade)
# desenhar a curva ajustada (voltando a escala original com exp)
lines(idade, exp(fitted(ajuste)))
b &lt;- coef(ajuste)[["idade"]]
a &lt;- exp(coef(ajuste)[[1]])
c(a = a, b = b, tempo_de_dobra = log(2) / b)</pre>
<p>Os pontos ficam sobre uma reta. A saída dá \( b\approx 0{,}089 \) por ano e tempo de dobra de cerca de 7,8 anos, perto do valor 7,7 que calculamos à mão.</p>

<div class="quiz" data-correta="3">
  <p>Num gráfico semi-log (y em log), os pontos de um fenômeno formam uma reta <b>decrescente</b>. Que modelo isso sugere?</p>
  <ol><li>Uma função linear decrescente</li><li>Uma potência \( y=ax^{-1} \)</li><li>Um decaimento exponencial \( y=ae^{-kx} \)</li></ol>
  <div class="explica">Reta em semi-log significa \( \ln y \) linear em \( x \), isto é, exponencial. Inclinação negativa é decaimento. Uma potência é que formaria reta no log-log.</div>
</div>

<div class="sintese"><ul>
<li>Semi-log: eixo \( y \) em log, eixo \( x \) linear.</li>
<li>\( y=ae^{bx} \Rightarrow \ln y=\ln a+bx \): reta com inclinação \( b \) e intercepto \( \ln a \).</li>
<li>Tempo de dobra \( =\ln 2/b \); meia-vida \( =\ln 2/|b| \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-3
    {
      id: '4-3',
      titulo: 'Semi-log na prática: concentração plasmática e volume de sangue',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Como medir o volume de plasma de uma pessoa (ou de um animal) sem abri-la? Injeta-se uma quantidade conhecida de uma substância e mede-se sua concentração no sangue. Se a substância se misturasse instantaneamente e nunca saísse, bastaria dividir: volume = dose / concentração. Na vida real os rins eliminam a substância enquanto ela ainda se mistura. A saída é <b>extrapolar para trás</b> até o instante da injeção.</p>

<div class="ideia"><p><b>Ideia central:</b> a eliminação renal é aproximadamente de primeira ordem (a taxa é proporcional à concentração), então \( C(t)=C_0e^{-kt} \). No gráfico semi-log vira reta, e prolongar a reta até \( t=0 \) dá \( C_0 \), a concentração que haveria sem eliminação.</p></div>

<h3>O modelo e o que ele supõe</h3>
<div class="formula">\[ C(t)=C_0\,e^{-kt},\qquad \ln C=\ln C_0-k\,t,\qquad V=\frac{\text{dose}}{C_0},\qquad t_{1/2}=\frac{\ln 2}{k} \]</div>
<p>Premissas (simplificações): um único compartimento de distribuição, eliminação de primeira ordem e dose injetada direto na veia (injeção em bolus). Os primeiros minutos, com mistura incompleta, ficam fora do ajuste, e por isso extrapolamos.</p>

<div class="exemplo"><h4>Dose de 400 mg, cinco medidas</h4>
<p>Concentração (mg/L) em \( t=1,2,3,4,5 \) h: 16,5; 13,2; 11,1; 8,8; 7,5. Ajustando uma reta a \( \ln C \) contra \( t \): \( \ln C\approx 2{,}991-0{,}198\,t \). Então \( k\approx 0{,}198\ \text{h}^{-1} \), \( C_0=e^{2{,}991}\approx 19{,}9 \) mg/L, \( t_{1/2}=\ln2/0{,}198\approx 3{,}5 \) h e \( V=400/19{,}9\approx 20 \) L.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"C0*exp(-k*x)","params":{"C0":[5,40,0.5,20],"k":[0.05,0.5,0.01,0.2]},"x":[0,12],"escala":"semilog","escalas":true,"titulo":"C(t) = C0·e^(−k·t) em escala linear e semi-log","xl":"tempo (h)","yl":"concentração (mg/L)","info":"Na escala semi-log a reta cruza t = 0 em C0. Quanto maior k, mais íngreme a descida."}'></div>

<h3>Agora em R</h3>
<pre class="r"># tempos (h) e concentrações medidas (mg/L)
t &lt;- c(1, 2, 3, 4, 5)
C &lt;- c(16.5, 13.2, 11.1, 8.8, 7.5)
# semi-log: eixo y em log; xlim começa em 0 para ver a extrapolação
plot(t, C, log = "y", pch = 19, xlim = c(0, 6), ylim = c(5, 25),
     xlab = "tempo (h)", ylab = "concentração (mg/L, escala log)")
# reta nos logaritmos
fit &lt;- lm(log(C) ~ t)
# curva ajustada, estendida até t = 0
tt &lt;- seq(0, 6, 0.1)
lines(tt, exp(coef(fit)[1] + coef(fit)[2] * tt))
k &lt;- -coef(fit)[[2]]          # constante de eliminação (por hora)
C0 &lt;- exp(coef(fit)[[1]])      # concentração extrapolada em t = 0
c(k = k, C0 = C0, meia_vida = log(2) / k, V_litros = 400 / C0)</pre>
<p>A saída traz \( k\approx 0{,}198 \) h⁻¹, \( C_0\approx 19{,}9 \) mg/L, meia-vida \( \approx 3{,}5 \) h e volume \( \approx 20{,}1 \) L, como no cálculo à mão. O \( R^2 \) do ajuste (0,997) mostra que a reta descreve bem os cinco pontos.</p>

<div class="atencao"><p><b>Pegadinha:</b> extrapolar é arriscado. Aqui só podemos recuar até \( t=0 \) porque o modelo (um compartimento) é plausível. Prolongar a reta para muito longe do intervalo medido pode dar resultados sem sentido.</p></div>

<div class="quiz" data-correta="1">
  <p>No gráfico semi-log da concentração, a reta ajustada cruza o eixo vertical em \( t=0 \) em 25 mg/L, e a dose foi de 500 mg. Qual o volume de distribuição?</p>
  <ol><li>20 L</li><li>12 500 L</li><li>0,05 L</li></ol>
  <div class="explica">\( V=\text{dose}/C_0=500\ \text{mg}/25\ \text{mg/L}=20 \) L. Confira sempre as unidades: mg dividido por mg/L dá L.</div>
</div>

<div class="sintese"><ul>
<li>Eliminação de primeira ordem: \( C=C_0e^{-kt} \), reta em semi-log.</li>
<li>A reta prolongada até \( t=0 \) dá \( C_0 \); então \( V=\text{dose}/C_0 \).</li>
<li>\( k=- \)inclinação (nos logs naturais) e \( t_{1/2}=\ln2/k \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-4
    {
      id: '4-4',
      titulo: 'Gráfico log-log: potências viram retas',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Se você dobra o comprimento de uma cobra mantendo a forma, quanto sua massa aumenta? Não dobra: aumenta oito vezes, porque o volume cresce com o cubo do comprimento. Relações em que uma grandeza é <b>proporcional a uma potência</b> de outra aparecem em todo lugar na biologia (área, volume, massa, taxa metabólica). Como reconhecê-las e medir o expoente?</p>

<div class="ideia"><p><b>Ideia central:</b> num gráfico <b>log-log</b> os dois eixos são logarítmicos. Uma <b>potência</b> \( y=a\,x^{b} \) aparece como uma <b>reta</b>, e a inclinação é o próprio <b>expoente</b> \( b \).</p></div>

<h3>Por que vira reta</h3>
<div class="formula">\[ y=a\,x^{b}\ \Longrightarrow\ \log y=\log a+b\,\log x \]</div>
<p>Reta em \( (\log x,\ \log y) \): inclinação \( b \), intercepto \( \log a \). Aqui, diferentemente do semi-log, a inclinação lida no papel (contando décadas em \( y \) por décadas em \( x \)) é exatamente \( b \), qualquer que seja a base do log, porque a base cancela na razão.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":"a*x^b","params":{"a":[0.2,5,0.1,1],"b":[-2,4,0.1,2]},"x":[0.1,100],"escala":"loglog","escalas":true,"titulo":"y = a·x^b: linear × semi-log × log-log","info":"No log-log toda potência é reta, com inclinação b. Tente b = 3 (massa × comprimento) e b negativo."}'></div>

<div class="exemplo"><h4>Massa × comprimento: isometria</h4>
<p>Se os animais de uma espécie, jovens ou velhos, têm <b>a mesma forma</b> (só mudam de escala), então a massa é proporcional ao volume: \( W=a\,L^{3} \). No log-log: \( \log W=\log a+3\log L \), reta de inclinação 3. Se a inclinação medida for menor que 3, o animal fica mais "esguio" ao crescer; se for maior, mais "gordo".</p></div>

<h3>Agora em R</h3>
<p>Vamos simular 40 serpentes (dados fictícios, só para treinar) com \( W=0{,}004\,L^3 \) mais um erro multiplicativo, e recuperar o expoente.</p>
<pre class="r">set.seed(42)                          # resultados reprodutíveis
L &lt;- runif(40, 20, 90)                 # comprimento (cm)
W &lt;- 0.004 * L^3 * exp(rnorm(40, 0, 0.12))   # massa (g) com ruído multiplicativo
# gráfico log-log: log = "xy"
plot(L, W, log = "xy", pch = 19, xlab = "comprimento (cm)", ylab = "massa (g)")
# ajuste nos logaritmos: ln W = ln a + b ln L
fit &lt;- lm(log(W) ~ log(L))
coef(fit)               # intercepto e inclinação b
confint(fit)[2, ]       # intervalo de confiança de 95% para b
exp(coef(fit)[1])       # estimativa de a</pre>
<p>A inclinação sai em torno de 3,03, com intervalo de confiança de 95% de aproximadamente 2,93 a 3,12, compatível com a isometria (\( b=3 \)). O erro foi multiplicativo, e é por isso que ajustar nos logaritmos é o jeito natural de estimar \( b \).</p>

<div class="atencao"><p><b>Pegadinha:</b> o intercepto do ajuste é \( \ln a \), e não \( a \). Para voltar à escala original, aplique <code>exp()</code> (se usou log natural). Aqui \( \exp(-5{,}64)\approx 0{,}0036 \), perto de 0,004.</p></div>

<div class="quiz" data-correta="2">
  <p>Num log-log, os pontos de \( y=5/x^{2} \) formam uma reta de inclinação:</p>
  <ol><li>+2</li><li>−2</li><li>5</li></ol>
  <div class="explica">\( y=5x^{-2}\Rightarrow \log y=\log 5-2\log x \). A inclinação é o expoente, −2. O número 5 aparece só no intercepto.</div>
</div>

<div class="sintese"><ul>
<li>Log-log: os dois eixos em log.</li>
<li>\( y=ax^b\Rightarrow\log y=\log a+b\log x \): a inclinação é o expoente \( b \).</li>
<li>Isometria: \( W\propto L^3 \), reta de inclinação 3.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-5
    {
      id: '4-5',
      titulo: 'Alometria: taxa metabólica e massa corporal',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Um camundongo come, por grama de corpo, muito mais que um elefante. Por quê? A resposta é uma lei de potência, e o log-log é a ferramenta para enxergá-la.</p>

<div class="ideia"><p><b>Ideia central:</b> o gasto de energia em repouso (taxa metabólica basal, \( B \)) cresce com a massa \( M \) <b>mais devagar</b> que a massa: \( B\propto M^{3/4} \). A massa de um animal cresce 16 vezes; a energia, só 8 vezes.</p></div>

<h3>Dois argumentos para o expoente</h3>
<p><b>Argumento geométrico.</b> Um animal produz calor no volume (proporcional a \( M\propto L^3 \)) e o perde pela superfície (proporcional a \( L^2 \)). Como \( L\propto M^{1/3} \), a superfície é \( S\propto L^2\propto M^{2/3} \). Se a taxa metabólica acompanhasse a superfície, teríamos \( B\propto M^{2/3}\approx M^{0{,}67} \).</p>
<p><b>Evidência empírica.</b> Medidas em muitas espécies de mamíferos, aves, peixes e plantas dão um expoente mais perto de \( 3/4 \) (Kleiber, 1932; West, Brown e Enquist, 1997). A forma clássica para mamíferos é \( B\approx 70\,M^{0{,}75} \) kcal/dia, com \( M \) em kg. O valor exato (2/3 ou 3/4) ainda é debatido na literatura; aqui tratamos 3/4 como uma boa aproximação.</p>

<div class="exemplo"><h4>Quanta energia por quilo?</h4>
<p>Com \( B=70\,M^{0{,}75} \): um camundongo (0,025 kg) gasta \( \approx 4{,}4 \) kcal/dia, ou 176 kcal/kg/dia; uma pessoa (70 kg), 1 694 kcal/dia, ou 24 kcal/kg/dia; um elefante (4 000 kg), \( \approx 35\,000 \) kcal/dia, só 8,8 kcal/kg/dia. Por unidade de massa: \( B/M\propto M^{-1/4} \). Quanto menor o bicho, mais ele gasta por grama.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":["70*x^0.75","70*x^(2/3)"],"rotulos":["expoente 3/4 (empírico)","expoente 2/3 (superfície)"],"x":[0.01,10000],"escala":"loglog","escalas":true,"titulo":"Taxa metabólica B(M): dois expoentes","xl":"massa M (kg)","yl":"B (kcal/dia)","info":"No log-log as duas são retas; a mais inclinada tem expoente 3/4. A inclinação mede a elasticidade: 1% a mais de massa dá cerca de 0,75% a mais de energia."}'></div>

<p>Em linguagem de <b>elasticidade</b> (capítulo 6): numa potência \( y=ax^b \), um aumento de 1% em \( x \) produz \( b\% \) de aumento em \( y \) (aproximadamente). Expoente \( \lt 1 \) é "inelástico" (cresce menos que proporcional); \( \gt 1 \) é "elástico".</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(1)
M &lt;- c(0.025, 0.3, 4, 70, 500, 4000)           # massas (kg)
B &lt;- 70 * M^0.75 * exp(rnorm(6, 0, 0.08))      # "medidas" com ruído de 8%
# log-log dos seis animais
plot(M, B, log = "xy", pch = 19,
     xlab = "massa (kg)", ylab = "taxa metabólica (kcal/dia)")
fit &lt;- lm(log(B) ~ log(M))
coef(fit)                      # inclinação = expoente alométrico
confint(fit)[2, ]              # IC 95% do expoente
B / M                          # gasto por kg, cai com a massa</pre>
<p>O expoente estimado fica perto de 0,75 e o intervalo (aproximadamente 0,73 a 0,78) exclui 2/3, mas lembre que são dados simulados com erro pequeno. Na vida real o intervalo é mais largo. A última linha mostra a queda do gasto por quilo.</p>

<div class="quiz" data-correta="2">
  <p>Se \( B\propto M^{3/4} \), um animal 16 vezes mais pesado gasta quantas vezes mais energia (no total)?</p>
  <ol><li>16 vezes</li><li>8 vezes</li><li>12 vezes</li></ol>
  <div class="explica">\( 16^{3/4}=(2^4)^{3/4}=2^3=8 \). Por quilo, gasta \( 8/16=0{,}5 \) do que o animal leve gastava.</div>
</div>

<div class="sintese"><ul>
<li>Alometria é a lei de potência entre tamanho e uma característica biológica.</li>
<li>\( B\propto M^{3/4} \): a energia por quilo cai como \( M^{-1/4} \).</li>
<li>No log-log o expoente é a inclinação e também a elasticidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-6
    {
      id: '4-6',
      titulo: 'Peso e altura: de onde vem o IMC',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>O índice de massa corporal (IMC) é uma conta que você já viu em consultório. Ela é uma relação de potência disfarçada, e o log-log mostra isso.</p>

<div class="ideia"><p><b>Ideia central:</b> \( \text{IMC}=M/h^2 \) equivale a \( M=\text{IMC}\cdot h^2 \): para cada valor fixo de IMC, a massa é uma <b>potência de expoente 2</b> da estatura. No log-log cada valor de IMC é uma <b>reta paralela</b> de inclinação 2.</p></div>

<h3>A definição</h3>
<p>Proposto pelo matemático belga Adolphe Quetelet por volta de 1832, o índice é a massa em kg dividida pelo quadrado da estatura em metros:</p>
<div class="formula">\[ \text{IMC}=\frac{M\ (\text{kg})}{h^{2}\ (\text{m}^2)},\qquad \log M=\log\text{IMC}+2\log h \]</div>
<p>Exemplo: \( 70/1{,}75^2\approx 22{,}9 \) kg/m². As faixas da OMS para adultos: abaixo do peso, \( \lt 18{,}5 \); normal, \( [18{,}5;\,25) \); sobrepeso, \( [25;\,30) \); obesidade I, \( [30;\,35) \); II, \( [35;\,40) \); III, \( \ge 40 \).</p>

<div class="viz" data-viz="funcao" data-params='{"expr":["18.5*x^2","25*x^2","30*x^2"],"rotulos":["IMC 18,5","IMC 25","IMC 30"],"x":[1.4,2.0],"escala":"loglog","escalas":true,"titulo":"Massa correspondente a um IMC fixo, em função da estatura","xl":"estatura (m)","yl":"massa (kg)","info":"Entre as duas primeiras linhas fica a faixa de IMC normal. No log-log são três retas paralelas, de inclinação 2."}'></div>

<div class="atencao"><p><b>Pegadinha (limite do modelo):</b> se as pessoas apenas mudassem de escala (isometria), a massa cresceria com \( h^3 \), e o IMC subiria com a estatura. Os dados de adultos mostram expoente entre 2 e 3 (alguns autores propõem usar 2,5), de modo que o IMC é uma <b>aproximação conveniente</b>, e não uma lei. Ele não distingue gordura de músculo e funciona pior em estaturas extremas.</p></div>

<h3>Agora em R</h3>
<pre class="r"># IMC como função: massa em kg, estatura em m
imc &lt;- function(massa, altura) massa / altura^2
imc(70, 1.75)
# classificação em faixas: right = FALSE faz os intervalos [a, b)
massa  &lt;- c(48, 70, 85, 102, 130)
altura &lt;- c(1.65, 1.75, 1.72, 1.80, 1.78)
valores &lt;- imc(massa, altura)
faixa &lt;- cut(valores, breaks = c(0, 18.5, 25, 30, 35, 40, Inf), right = FALSE,
             labels = c("abaixo", "normal", "sobrepeso", "obes. I", "obes. II", "obes. III"))
data.frame(massa, altura, IMC = round(valores, 1), faixa)</pre>
<p>Observe o argumento <code>right = FALSE</code>: com ele um IMC de exatamente 25 cai em "sobrepeso", como na definição \( [25;\,30) \). Sem ele, cairia em "normal".</p>

<div class="quiz" data-correta="3">
  <p>Duas pessoas têm o mesmo IMC. Uma mede 1,60 m e outra 1,92 m (20% mais alta). A mais alta pesa:</p>
  <ol><li>20% a mais</li><li>O mesmo</li><li>44% a mais</li></ol>
  <div class="explica">\( M=\text{IMC}\,h^2 \), então a razão das massas é \( (1{,}92/1{,}60)^2=1{,}2^2=1{,}44 \).</div>
</div>

<div class="sintese"><ul>
<li>\( \text{IMC}=M/h^2 \) é uma relação de potência de expoente 2.</li>
<li>No log-log, IMC constante é reta de inclinação 2.</li>
<li>O IMC é uma aproximação: o expoente real da população pode diferir de 2.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-7
    {
      id: '4-7',
      titulo: 'Semi-log ou log-log? Como decidir',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Você tem dados e uma suspeita: "isso parece exponencial" ou "isso parece potência". Qual gráfico fazer? A regra é simples e testável.</p>

<div class="ideia"><p><b>Ideia central:</b> teste o gráfico que <b>endireita</b> a curva. Se endireita no <b>semi-log</b>, é exponencial. Se endireita no <b>log-log</b>, é potência. Se não endireita em nenhum dos dois, o modelo é outro.</p></div>

<table>
<tr><th>Você vê uma reta em...</th><th>Modelo</th><th>O que a reta informa</th></tr>
<tr><td>\( x \) linear × \( \ln y \)</td><td>\( y=a\,e^{bx} \)</td><td>inclinação \( b \) (taxa); intercepto \( \ln a \)</td></tr>
<tr><td>\( \ln x \) × \( \ln y \)</td><td>\( y=a\,x^{b} \)</td><td>inclinação \( b \) (expoente, elasticidade); intercepto \( \ln a \)</td></tr>
<tr><td>\( \ln x \) × \( y \) linear</td><td>\( y=a+b\ln x \)</td><td>"log-linear" (eixo x em log, y linear)</td></tr>
<tr><td>Nenhum dos dois</td><td>logística, Michaelis–Menten, polinômio...</td><td>é preciso outro modelo</td></tr>
</table>

<p>Teste você mesmo. As duas curvas abaixo têm formas parecidas no gráfico linear. Alterne a escala e veja qual vira reta em cada caso:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["3*exp(0.25*x)","0.8*x^2"],"rotulos":["exponencial 3·e^(0,25x)","potência 0,8·x²"],"x":[1,20],"escala":"linear","escalas":true,"titulo":"Qual escala endireita cada curva?","info":"Semi-log: a exponencial vira reta e a potência fica curva (côncava). Log-log: a potência vira reta e a exponencial fica curva."}'></div>

<div class="exemplo"><h4>Cérebro × corpo em 28 espécies</h4>
<p>O conjunto <code>MASS::Animals</code> traz a massa corporal (kg) e a massa do cérebro (g) de 28 animais terrestres, de um camundongo (0,023 kg) a um <i>Brachiosaurus</i> (87 000 kg). No gráfico linear, quase todos os pontos ficam espremidos no canto. No log-log, aparece uma reta de inclinação próxima de 3/4... com três exceções: os dinossauros, de cérebros pequenos para o tamanho do corpo.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="MASS"># (1) o que o gráfico linear esconde
d &lt;- MASS::Animals
plot(brain ~ body, data = d)                  # tudo amontoado
# (2) no log-log aparece a relação
plot(brain ~ body, data = d, log = "xy", pch = 19,
     xlab = "corpo (kg)", ylab = "cérebro (g)")
# (3) ajuste com todos e sem os três dinossauros
fit_todos &lt;- lm(log(brain) ~ log(body), data = d)
dino &lt;- c("Dipliodocus", "Triceratops", "Brachiosaurus")
fit_sem &lt;- lm(log(brain) ~ log(body), data = d[!rownames(d) %in% dino, ])
rbind(todos = coef(fit_todos), sem_dinossauros = coef(fit_sem))
c(R2_todos = summary(fit_todos)$r.squared, R2_sem = summary(fit_sem)$r.squared)</pre>
<p>Com todos os animais a inclinação é 0,50 (\( R^2=0{,}61 \)); sem os três dinossauros, 0,75 (\( R^2=0{,}92 \)). Os dinossauros puxam a reta para baixo. Em ciência, um ponto fora da reta costuma ser a parte mais interessante dos dados, e não um incômodo a esconder.</p>

<p>Um segundo teste, numérico: comparar o \( R^2 \) da reta nos dois gráficos.</p>
<pre class="r">set.seed(7)
x &lt;- 1:20
y_exp &lt;- 3 * exp(0.25 * x) * exp(rnorm(20, 0, 0.1))   # exponencial com ruído
y_pot &lt;- 0.8 * x^2 * exp(rnorm(20, 0, 0.1))           # potência com ruído
# R2 da reta no semi-log (ln y ~ x) e no log-log (ln y ~ ln x)
r2 &lt;- function(y) c(semilog = summary(lm(log(y) ~ x))$r.squared,
                   loglog  = summary(lm(log(y) ~ log(x)))$r.squared)
round(rbind(exponencial = r2(y_exp), potencia = r2(y_pot)), 3)</pre>
<p>Na linha "exponencial" o semi-log ganha (\( R^2\approx 0{,}99 \) contra 0,86); na "potência", o log-log (0,998 contra 0,87). Mas cuidado: quando o intervalo de \( x \) é curto, os dois \( R^2 \) ficam altos e parecidos. Olhe o gráfico e os resíduos, e use também o conhecimento biológico do fenômeno (por exemplo, uma taxa de eliminação constante sugere exponencial).</p>

<div class="quiz" data-correta="1">
  <p>Os pontos de um crescimento bacteriano (população dobrando a cada 30 min) formam uma reta em qual gráfico?</p>
  <ol><li>Semi-log (população em log, tempo linear)</li><li>Log-log</li><li>Nenhum dos dois</li></ol>
  <div class="explica">Dobrar a cada intervalo fixo é crescimento exponencial, \( N=N_0\,2^{t/0{,}5} \). O \( \ln N \) é linear no tempo. No log-log (tempo em log) a curva se curvaria.</div>
</div>

<div class="sintese"><ul>
<li>Reta no semi-log: exponencial. Reta no log-log: potência.</li>
<li>Compare retas e \( R^2 \) nos dois gráficos, mas confie mais no gráfico e no conhecimento do fenômeno.</li>
<li>Pontos que fogem da reta (os dinossauros) contam uma história biológica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-8
    {
      id: '4-8',
      titulo: 'Gráfico ternário: composições de três partes',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Uma amostra de solo é areia, silte e argila; um ecossistema, produtores, consumidores e decompositores; uma população, genótipos AA, Aa e aa. Em todos os casos há <b>três partes que somam 100%</b>. Como desenhar isso numa folha de papel? São três números, mas com uma restrição: só dois são livres.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>gráfico ternário</b> (ou trilinear) coloca cada composição \( (A,B,C) \) com \( A+B+C=100\% \) como um <b>ponto dentro de um triângulo equilátero</b>. Quanto mais perto de um vértice, maior a parte correspondente.</p></div>

<h3>Por que um triângulo equilátero funciona</h3>
<p>Num triângulo equilátero, a <b>soma das distâncias</b> de qualquer ponto interior aos três lados é <b>constante</b> e igual à altura \( h \). É a restrição \( A+B+C=100\% \) escrita em geometria: se você se afasta de um lado, necessariamente se aproxima de outro.</p>

<figure class="diagrama">
<svg viewBox="0 0 470 270" role="img" aria-label="Triângulo equilátero com um ponto interior e as distâncias aos três lados" style="max-width:100%;height:auto"><polygon points="60,230 400,230 230,-64.44863728670913" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="179" y1="141.7" x2="179" y2="230" stroke="var(--c1)" stroke-width="2.5"/><text x="187" y="189.8" font-size="13" style="fill:var(--c1)">h₁</text><line x1="179" y1="141.7" x2="306.5" y2="68.1" stroke="var(--c2)" stroke-width="2.5"/><text x="250.8" y="108.9" font-size="13" style="fill:var(--c2)">h₂</text><line x1="179" y1="141.7" x2="128" y2="112.2" stroke="var(--c3)" stroke-width="2.5"/><text x="139.5" y="130.9" font-size="13" style="fill:var(--c3)">h₃</text><circle cx="179" cy="141.7" r="5" style="fill:var(--c4)"/><text x="187" y="135.7" font-size="13" fill="currentColor">P</text><g font-size="13" fill="currentColor"><text x="40" y="248">A = 100%</text><text x="390" y="248">B = 100%</text><text x="240" y="-60.44863728670913">C = 100%</text></g><text x="240" y="-24.44863728670913" font-size="13" fill="currentColor">h₁ + h₂ + h₃ = altura</text></svg>
<figcaption>Em qualquer ponto P do triângulo, \( h_1+h_2+h_3 \) é a altura. A distância ao lado oposto a um vértice mede a parte correspondente a esse vértice.</figcaption>
</figure>

<p>Para desenhar (por exemplo, em R), é preciso converter \( (A,B,C) \) em coordenadas \( (x,y) \) do plano. Com os vértices em \( (0,0) \) para A, \( (1,0) \) para B e \( (1/2,\sqrt3/2) \) para C, o ponto é a <b>média ponderada</b> dos vértices:</p>
<div class="formula">\[ x=\frac{B+C/2}{A+B+C},\qquad y=\frac{\sqrt3}{2}\cdot\frac{C}{A+B+C} \]</div>

<h3>Um exemplo genético: Hardy–Weinberg</h3>
<p>Num lócus com dois alelos \( A \) e \( a \), cada indivíduo é AA, Aa ou aa, com frequências \( p_{AA}+p_{Aa}+p_{aa}=1 \). Numa população grande, de acasalamento ao acaso e sem seleção, migração ou mutação (<b>equilíbrio de Hardy–Weinberg</b>), se a frequência do alelo \( A \) é \( p \) (e \( q=1-p \)), os genótipos têm frequências \( p^2 \), \( 2pq \) e \( q^2 \). Logo,</p>
<div class="formula">\[ p_{Aa}^{2}=(2pq)^2=4p^2q^2=4\,p_{AA}\,p_{aa} \]</div>
<p>Essa equação descreve uma <b>parábola</b> no triângulo. Qualquer população em equilíbrio cai sobre ela. Populações fora da parábola não estão em equilíbrio (por exemplo, falta de heterozigotos sugere endogamia).</p>

<figure class="diagrama">
<svg viewBox="0 0 470 275" role="img" aria-label="Triângulo de genótipos AA, Aa, aa com a parábola de Hardy-Weinberg e duas populações" style="max-width:100%;height:auto"><polygon points="60,235 400,235 230,-59.44863728670913" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="332" y1="235" x2="196" y2="-0.6" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="128" y1="235" x2="264" y2="-0.6" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="94" y1="176.1" x2="366" y2="176.1" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="264" y1="235" x2="162" y2="58.3" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="196" y1="235" x2="298" y2="58.3" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="128" y1="117.2" x2="332" y2="117.2" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="196" y1="235" x2="128" y2="117.2" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="264" y1="235" x2="332" y2="117.2" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="162" y1="58.3" x2="298" y2="58.3" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="128" y1="235" x2="94" y2="176.1" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="332" y1="235" x2="366" y2="176.1" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><line x1="196" y1="-0.6" x2="264" y2="-0.6" stroke="var(--muted)" stroke-width="0.6" opacity="0.5"/><polyline points="400,235 396.6,229.2 393.2,223.5 389.8,217.9 386.4,212.4 383,207 379.6,201.8 376.2,196.7 372.8,191.7 369.4,186.8 366,182 362.6,177.3 359.2,172.8 355.8,168.4 352.4,164.1 349,159.9 345.6,155.9 342.2,151.9 338.8,148.1 335.4,144.4 332,140.8 328.6,137.3 325.2,133.9 321.8,130.7 318.4,127.6 315,124.6 311.6,121.7 308.2,118.9 304.8,116.3 301.4,113.7 298,111.3 294.6,109 291.2,106.9 287.8,104.8 284.4,102.9 281,101 277.6,99.3 274.2,97.7 270.8,96.3 267.4,94.9 264,93.7 260.6,92.5 257.2,91.5 253.8,90.7 250.4,89.9 247,89.2 243.6,88.7 240.2,88.3 236.8,88 233.4,87.8 230,87.8 226.6,87.8 223.2,88 219.8,88.3 216.4,88.7 213,89.2 209.6,89.9 206.2,90.7 202.8,91.5 199.4,92.5 196,93.7 192.6,94.9 189.2,96.3 185.8,97.7 182.4,99.3 179,101 175.6,102.9 172.2,104.8 168.8,106.9 165.4,109 162,111.3 158.6,113.7 155.2,116.3 151.8,118.9 148.4,121.7 145,124.6 141.6,127.6 138.2,130.7 134.8,133.9 131.4,137.3 128,140.8 124.6,144.4 121.2,148.1 117.8,151.9 114.4,155.9 111,159.9 107.6,164.1 104.2,168.4 100.8,172.8 97.4,177.3 94,182 90.6,186.8 87.2,191.7 83.8,196.7 80.4,201.8 77,207 73.6,212.4 70.2,217.9 66.8,223.5 63.4,229.2 60,235" fill="none" stroke="var(--c1)" stroke-width="3"/><circle cx="196" cy="93.7" r="6" style="fill:var(--c3)"/><text x="205" y="97.7" font-size="12" fill="currentColor">X (em equilíbrio)</text><circle cx="196" cy="176.1" r="6" style="fill:var(--c4)"/><text x="187" y="194.1" font-size="12" fill="currentColor" text-anchor="end">Y (fora)</text><g font-size="13" fill="currentColor"><text x="32" y="251">100% AA</text><text x="382" y="251">100% aa</text><text x="240" y="-55.44863728670913">100% Aa</text></g></svg>
<figcaption>Parábola de Hardy–Weinberg no triângulo AA–Aa–aa. X = (0,36; 0,48; 0,16) está sobre a curva; Y = (0,50; 0,20; 0,30) está fora (poucos heterozigotos).</figcaption>
</figure>

<h3>Agora em R</h3>
<p>Sem pacote nenhum, a conversão acima basta para construir o gráfico:</p>
<pre class="r"># (A, B, C) -> (x, y) no triângulo equilátero
tern_xy &lt;- function(a, b, c) {
  s &lt;- a + b + c
  cbind(x = (b + c / 2) / s, y = (sqrt(3) / 2) * c / s)
}
# moldura do triângulo
plot(NA, xlim = c(-0.1, 1.1), ylim = c(-0.1, 1), asp = 1, axes = FALSE, xlab = "", ylab = "")
polygon(c(0, 1, 0.5), c(0, 0, sqrt(3) / 2))
# vértices: a = AA, b = aa, c = Aa
text(c(0, 1, 0.5), c(-0.05, -0.05, 0.93), c("AA", "aa", "Aa"))
# curva de Hardy-Weinberg: p^2, q^2, 2pq
p &lt;- seq(0, 1, 0.01)
hw &lt;- tern_xy(p^2, (1 - p)^2, 2 * p * (1 - p))
lines(hw[, "x"], hw[, "y"], lwd = 2)
# duas populações, na ordem (AA, aa, Aa)
pops &lt;- rbind(X = c(0.36, 0.16, 0.48), Y = c(0.50, 0.30, 0.20))
pt &lt;- tern_xy(pops[, 1], pops[, 2], pops[, 3])
points(pt[, "x"], pt[, "y"], pch = 19, col = c("blue", "red"))
# conferir a condição de HW: pAa^2 versus 4 pAA paa
cbind(pAa_ao_quadrado = pops[, 3]^2, quatro_pAA_paa = 4 * pops[, 1] * pops[, 2])</pre>
<p>Na tabela final, X dá 0,2304 nos dois lados (em equilíbrio) e Y dá 0,04 contra 0,60 (muito longe do equilíbrio: faltam heterozigotos). No gráfico, X cai sobre a curva e Y fica afastado dela.</p>

<div class="quiz" data-correta="2">
  <p>Uma composição de 60% A, 30% B e 10% C está desenhada num triângulo ternário. O ponto fica mais perto de qual vértice?</p>
  <ol><li>C</li><li>A</li><li>B</li></ol>
  <div class="explica">A parte maior (60%) é a de A, então o ponto fica mais perto do vértice A. Estar perto de um vértice significa ter muito daquela componente.</div>
</div>

<div class="sintese"><ul>
<li>Ternário: composições de três partes que somam 100% viram pontos num triângulo equilátero.</li>
<li>A soma das distâncias aos lados é constante, e perto de um vértice significa muito daquela parte.</li>
<li>Hardy–Weinberg \( p_{Aa}^2=4p_{AA}p_{aa} \) é uma parábola no triângulo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-9 (ferramentas e funções por partes)
    {
      id: '4-9',
      titulo: 'Gráficos de funções: ferramentas, funções por partes e famílias de curvas',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Antes de ajustar dados, muitas vezes você só quer <i>ver</i> uma fórmula: como é \( 2^{-x} \)? E se eu mudar o parâmetro? Para isso há ferramentas gráficas que desenham funções sem programar nada.</p>

<div class="ideia"><p><b>Ideia central:</b> o olho reconhece formas muito rápido. Um gráfico bem escolhido de uma função (ou de uma <b>família</b> de funções, variando um parâmetro) mostra de relance o que uma tabela escondia.</p></div>

<h3>Ferramentas gráficas</h3>
<ul>
<li><b>Desmos</b> (calculadora gráfica 2D e 3D, no navegador): digite <code>y = 2^(-x)</code> e crie controles deslizantes para os parâmetros.</li>
<li><b>WolframAlpha</b>: comandos como <code>plot x^2, 0 &lt;= x &lt;= 3</code> ou funções por partes (<code>Piecewise</code>).</li>
<li><b>R</b>: <code>curve()</code> para uma função de uma variável e <code>plot()</code> com vetores; é a que você usa em relatórios reprodutíveis.</li>
<li>Os visuais interativos deste livro (<code>funcao</code>) também servem para explorar parâmetros.</li>
</ul>

<h3>Funções por partes (mistas)</h3>
<p>Uma função por partes usa uma fórmula diferente em cada trecho do domínio. Exemplo clínico: a necessidade diária de água de manutenção em crianças (regra de Holliday–Segar, uma aproximação de uso comum): 100 mL por kg nos primeiros 10 kg, 50 mL por kg nos 10 kg seguintes e 20 mL por kg acima disso.</p>
<div class="formula">\[ V(x)=\begin{cases}100\,x,&x\le10\\ 1000+50\,(x-10),&10\lt x\le20\\ 1500+20\,(x-20),&x\gt20\end{cases} \]</div>
<p>Os trechos se encontram sem salto (a função é contínua: \( V(10)=1000 \), \( V(20)=1500 \)), mas a inclinação muda em 10 e 20 kg (há "bicos").</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"x<=10 ? 100*x : (x<=20 ? 1000+50*(x-10) : 1500+20*(x-20))","x":[0,50],"y":[0,2500],"titulo":"Necessidade diária de água (função por partes)","xl":"massa (kg)","yl":"mL por dia","info":"Cada trecho é uma reta; as inclinações 100, 50 e 20 mL/kg diminuem com a massa."}'></div>

<h3>Famílias de curvas</h3>
<p>Variar um parâmetro gera uma <b>família</b>. Com \( y=k\,x^2+k \) e \( k=-3,\dots,3 \) vemos parábolas abrindo para cima ou para baixo, mais ou menos fechadas:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"k*x*x+k","params":{"k":[-3,3,0.5,1]},"x":[-2,2],"y":[-12,12],"titulo":"Família y = k·x² + k: mexa em k","info":"k > 0: parábola para cima; k < 0: para baixo; k = 0: reta y = 0."}'></div>

<h3>Agora em R</h3>
<pre class="r"># função por partes com ifelse() aninhado (vetorizada, por isso serve em curve())
V &lt;- function(x) ifelse(x &lt;= 10, 100 * x,
              ifelse(x &lt;= 20, 1000 + 50 * (x - 10), 1500 + 20 * (x - 20)))
V(c(5, 10, 15, 20, 30))
curve(V, from = 0, to = 50, xlab = "massa (kg)", ylab = "mL por dia")
# família de curvas: uma curva por valor de k, somadas com add = TRUE
curve(1 * x^2 + 1, -2, 2, ylim = c(-12, 12), ylab = "y")
for (k in c(-3, -2, -1, 2, 3)) curve(k * x^2 + k, -2, 2, add = TRUE, col = k + 4)</pre>
<p>A primeira linha devolve 500, 1000, 1250, 1500 e 1700 mL: 10 kg dá 1000 mL, 15 kg dá 1250 mL, 30 kg dá 1700 mL. Os gráficos mostram a função com dois bicos e a família de parábolas.</p>

<div class="quiz" data-correta="2">
  <p>Na função da água diária, quantos mL por dia precisa uma criança de 14 kg?</p>
  <ol><li>1 400</li><li>1 200</li><li>1 000</li></ol>
  <div class="explica">Está no segundo trecho: \( 1000+50\,(14-10)=1200 \) mL. Cada kg depois de 10 vale 50 mL, e não 100.</div>
</div>

<div class="sintese"><ul>
<li>Desmos, WolframAlpha e <code>curve()</code> do R desenham funções rapidamente.</li>
<li>Função por partes: uma fórmula por trecho; verifique a continuidade nas junções.</li>
<li>Famílias de curvas (parâmetro variando) mostram o papel de cada parâmetro.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-9
    {
      id: '4-10',
      titulo: 'Boas práticas: dois eixos e matemática nos rótulos',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Um bom gráfico faz o leitor entender o fenômeno sem precisar adivinhar. Duas necessidades aparecem o tempo todo na biologia: mostrar duas grandezas com unidades diferentes no mesmo gráfico e escrever símbolos matemáticos (\( \alpha \), \( x^2 \), \( e^{-kt} \)) nos títulos e rótulos.</p>

<div class="ideia"><p><b>Ideia central:</b> o gráfico deve responder a uma pergunta. Escolha a escala (linear, semi-log, log-log) que deixa a resposta visível, rotule eixos com <b>grandeza e unidade</b> e escreva os símbolos como símbolos.</p></div>

<h3>Lista de verificação</h3>
<ul>
<li><b>Eixos:</b> nome da grandeza e unidade ("concentração (mg/L)"). Se a escala for log, escreva isso no rótulo.</li>
<li><b>Escala:</b> log quando os dados cobrem várias ordens de grandeza ou quando a lei é exponencial/potência.</li>
<li><b>Dois eixos verticais:</b> só para variáveis que compartilham o eixo \( x \) e unidades diferentes. Use cores iguais para a curva e o eixo correspondente. Cuidado: a escala de cada eixo é arbitrária e pode sugerir relações que não existem.</li>
<li><b>Símbolos:</b> <code>expression()</code> (nativo do R, sintaxe <code>plotmath</code>) ou <code>latex2exp::TeX()</code>, que aceita uma notação parecida com o LaTeX.</li>
<li><b>Cores:</b> não dependa só de vermelho e verde (daltonismo); varie também o tipo de linha ou o símbolo.</li>
</ul>

<h3>Dois eixos verticais em R</h3>
<p>A receita: desenhar o primeiro gráfico; chamar <code>par(new = TRUE)</code> para o segundo desenhar por cima, sem apagar; e acrescentar o eixo da direita com <code>axis(4)</code>.</p>
<pre class="r"># margem maior à direita para caber o segundo rótulo
op &lt;- par(mar = c(4, 4, 3, 4))
t &lt;- seq(0, 12, 0.1)
# 1º gráfico: concentração (azul), eixo esquerdo
plot(t, 20 * exp(-0.2 * t), type = "l", col = "blue", lwd = 2,
     xlab = "tempo (h)", ylab = "concentração (mg/L)", col.axis = "blue", col.lab = "blue")
# 2º gráfico por cima: % eliminada (vermelho), sem eixos
par(new = TRUE)
plot(t, 100 * (1 - exp(-0.2 * t)), type = "l", col = "red", lwd = 2,
     axes = FALSE, xlab = "", ylab = "")
axis(4, col.axis = "red")                       # eixo da direita
mtext("fração eliminada (%)", side = 4, line = 2.5, col = "red")
par(op)                                          # restaura os parâmetros gráficos</pre>
<p>As duas curvas são complementares: quando uma cai, a outra sobe. Note que cada eixo tem sua cor, para o leitor saber qual curva lê em qual eixo.</p>

<h3>Cores para quem tem daltonismo</h3>
<p>Cerca de 1 em cada 12 homens tem alguma dificuldade em distinguir vermelho de verde. Prefira paletas projetadas para isso e combine cor com símbolo ou tipo de linha. O R traz a paleta de Okabe–Ito (<code>palette.colors</code>), pensada para ser distinguível por todos.</p>
<pre class="r"># 8 cores distinguíveis também por daltônicos
cores &lt;- palette.colors(8, "Okabe-Ito")
cores
t &lt;- seq(0, 10, 0.1)
plot(t, exp(-0.1 * t), type = "l", col = cores[6], lwd = 2, lty = 1, ylab = "fração remanescente")
lines(t, exp(-0.3 * t), col = cores[7], lwd = 2, lty = 2)    # cor E tipo de linha diferentes
legend("topright", c("k = 0,1", "k = 0,3"), col = cores[6:7], lty = 1:2, lwd = 2, bty = "n")</pre>
<p>As duas curvas diferem pela cor <b>e</b> pelo tipo de linha, então continuam legíveis em impressão preto e branco ou para um leitor daltônico.</p>

<h3>Matemática nos rótulos</h3>
<pre class="r" data-pacotes="latex2exp"># (a) plotmath nativo: o til (~) separa pedaços; * junta sem espaço
plot(1, 1, type = "n", xlim = c(0, 10), ylim = c(0, 20),
     main = expression(y == a * e^{-k * t}),
     xlab = expression(italic(t) ~ "(h)"),
     ylab = expression(C[plasma] ~ "(mg/L)"))
# (b) latex2exp: escreve-se como em LaTeX (use \\ para a barra)
plot(1, 1, type = "n", xlim = c(0, 10), ylim = c(0, 20),
     main = latex2exp::TeX("$y = \\alpha\\, e^{-k t}$"),
     xlab = latex2exp::TeX("$t$ (h)"), ylab = latex2exp::TeX("$C_{plasma}$ (mg/L)"))</pre>
<p>Os dois gráficos mostram o mesmo título matemático. Em <code>TeX()</code> a barra invertida precisa ser dobrada (<code>\\alpha</code>) porque o R também usa <code>\</code> como caractere especial dentro de textos.</p>

<div class="quiz" data-correta="2">
  <p>Para colocar um segundo gráfico sobre o primeiro, no mesmo quadro, usamos:</p>
  <ol><li><code>par(mfrow = c(1, 2))</code></li><li><code>par(new = TRUE)</code></li><li><code>dev.off()</code></li></ol>
  <div class="explica"><code>par(new = TRUE)</code> diz ao R que a próxima chamada de <code>plot()</code> deve desenhar no mesmo quadro, sem limpá-lo. <code>mfrow</code> divide o quadro em painéis lado a lado.</div>
</div>

<div class="sintese"><ul>
<li>Todo eixo: grandeza e unidade; avise quando a escala for log.</li>
<li>Dois eixos verticais: <code>par(new = TRUE)</code> mais <code>axis(4)</code>, com cores correspondentes.</li>
<li>Símbolos: <code>expression()</code> ou <code>latex2exp::TeX()</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-10
    {
      id: '4-11',
      titulo: 'Superfícies e curvas de nível (prévia do capítulo 8)',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Até aqui, uma variável explicava outra: \( y=f(x) \). Mas a área da pele de uma pessoa depende da <b>massa e da estatura juntas</b>. Duas variáveis de entrada, uma de saída. O gráfico passa a ser uma <b>superfície</b> em 3 dimensões. Como desenhar isso numa folha plana?</p>

<div class="ideia"><p><b>Ideia central:</b> uma função de duas variáveis \( z=f(a,b) \) pode ser mostrada de duas formas: em <b>perspectiva</b> (uma superfície) ou como <b>curvas de nível</b>: linhas do plano \( (a,b) \) em que \( f \) tem o <b>mesmo valor</b>, como as isoietas de um mapa topográfico.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 470 200" role="img" aria-label="Um morro visto de lado com cortes horizontais e visto de cima como curvas de nível" style="max-width:100%;height:auto"><polygon points="30,160 30.8,158 31.7,156 32.5,154 33.3,152 34.2,150 35.1,148 35.9,146 36.8,144 37.7,142 38.6,140 39.5,138 40.4,136 41.4,134 42.3,132 43.2,130 44.2,128 45.2,126 46.2,124 47.2,122 48.2,120 49.2,118 50.3,116 51.4,114 52.4,112 53.5,110 54.6,108 55.8,106 56.9,104 58.1,102 59.3,100 60.5,98 61.8,96 63.1,94 64.4,92 65.7,90 67.1,88 68.5,86 70,84 71.5,82 73,80 74.6,78 76.2,76 78,74 79.8,72 81.6,70 83.6,68 85.7,66 87.9,64 90.3,62 92.9,60 95.7,58 99,56 102.8,54 107.9,52 120,50 120,50 132.1,52 137.2,54 141,56 144.3,58 147.1,60 149.7,62 152.1,64 154.3,66 156.4,68 158.4,70 160.2,72 162,74 163.8,76 165.4,78 167,80 168.5,82 170,84 171.5,86 172.9,88 174.3,90 175.6,92 176.9,94 178.2,96 179.5,98 180.7,100 181.9,102 183.1,104 184.2,106 185.4,108 186.5,110 187.6,112 188.6,114 189.7,116 190.8,118 191.8,120 192.8,122 193.8,124 194.8,126 195.8,128 196.8,130 197.7,132 198.6,134 199.6,136 200.5,138 201.4,140 202.3,142 203.2,144 204.1,146 204.9,148 205.8,150 206.7,152 207.5,154 208.3,156 209.2,158 210,160" fill="var(--c1)" opacity="0.25" stroke="var(--c1)" stroke-width="2"/><line x1="43.2" y1="130" x2="196.8" y2="130" stroke="var(--c4)" stroke-dasharray="4 3"/><text x="200.8" y="134" font-size="11" fill="currentColor">z = 1</text><line x1="59.3" y1="100" x2="180.7" y2="100" stroke="var(--c4)" stroke-dasharray="4 3"/><text x="184.7" y="104" font-size="11" fill="currentColor">z = 2</text><line x1="81.6" y1="70" x2="158.4" y2="70" stroke="var(--c4)" stroke-dasharray="4 3"/><text x="162.4" y="74" font-size="11" fill="currentColor">z = 3</text><text x="120" y="188" font-size="12" fill="currentColor" text-anchor="middle">vista de lado</text><ellipse cx="340" cy="90" rx="38.4" ry="26.9" fill="none" stroke="var(--c4)" stroke-width="2"/><text x="366.9" y="82.8" font-size="11" fill="currentColor">3</text><ellipse cx="340" cy="90" rx="60.7" ry="42.5" fill="none" stroke="var(--c4)" stroke-width="2"/><text x="382.5" y="71.7" font-size="11" fill="currentColor">2</text><ellipse cx="340" cy="90" rx="76.8" ry="53.7" fill="none" stroke="var(--c4)" stroke-width="2"/><text x="393.7" y="63.6" font-size="11" fill="currentColor">1</text><text x="340" y="188" font-size="12" fill="currentColor" text-anchor="middle">vista de cima: curvas de nível</text></svg>
<figcaption>Cortar um morro em alturas fixas e olhar de cima produz as curvas de nível. Linhas muito próximas indicam encosta íngreme; afastadas, terreno quase plano.</figcaption>
</figure>

<div class="exemplo"><h4>Área de superfície corporal (fórmula de Du Bois)</h4>
<p>Usada em clínica para ajustar doses (por exemplo, quimioterápicos), a área de superfície corporal (ASC, em m²) é estimada por \( \text{ASC}=0{,}007184\ M^{0{,}425}\,H^{0{,}725} \), com \( M \) em kg e \( H \) em cm. Para 70 kg e 175 cm, \( \text{ASC}\approx 1{,}85 \) m². É uma <b>potência em duas variáveis</b>: tirando logaritmos, \( \ln\text{ASC}=\ln 0{,}007184+0{,}425\ln M+0{,}725\ln H \) é um <b>plano</b> no espaço log-log. A ideia do capítulo 4 se estende sem esforço.</p></div>

<h3>Agora em R</h3>
<pre class="r"># ASC (Du Bois) como função de massa (kg) e estatura (cm)
asc &lt;- function(M, H) 0.007184 * M^0.425 * H^0.725
asc(70, 175)
# grade de valores: outer() calcula f para todas as combinações
M &lt;- seq(40, 120, length.out = 60)
H &lt;- seq(150, 200, length.out = 60)
z &lt;- outer(M, H, asc)
# curvas de nível: cada linha é um valor constante de ASC
contour(M, H, z, xlab = "massa (kg)", ylab = "estatura (cm)",
        main = "Área de superfície corporal (m2)")
# a mesma função como superfície em perspectiva
persp(M, H, z, theta = 40, phi = 25, xlab = "massa", ylab = "estatura", zlab = "ASC")</pre>
<p>No gráfico de contorno, cada linha liga as combinações de massa e estatura que dão a mesma ASC. Pessoas na mesma linha recebem o mesmo cálculo de dose por área. Você verá o que o capítulo 8 vai formalizar: em cada ponto, a superfície sobe mais rápido na direção em que as linhas estão mais juntas.</p>

<div class="quiz" data-correta="3">
  <p>Num mapa de curvas de nível, as linhas estão muito próximas numa região. Isso significa que lá a função:</p>
  <ol><li>é constante</li><li>é zero</li><li>varia rapidamente (encosta íngreme)</li></ol>
  <div class="explica">As linhas representam valores igualmente espaçados da função. Se elas se apertam, o valor muda muito numa distância curta, isto é, a inclinação é grande.</div>
</div>

<div class="sintese"><ul>
<li>\( z=f(a,b) \) é uma superfície; curvas de nível são os conjuntos em que \( f \) é constante.</li>
<li>Em R: <code>outer()</code> monta a grade; <code>contour()</code> e <code>persp()</code> desenham.</li>
<li>Potências em várias variáveis viram planos no espaço log-log (capítulo 8 aprofunda).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-12 (superfícies de dados)
    {
      id: '4-12',
      titulo: 'Superfícies de dados: relevo, plano de regressão e mínimos',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Superfícies não vêm só de fórmulas. Um mapa de relevo é uma superfície medida (altitude em cada ponto), e uma regressão com dois preditores ajusta um <b>plano</b> a nuvens de pontos em 3D. As mesmas ferramentas (curvas de nível e perspectiva) servem para os dois.</p>

<div class="ideia"><p><b>Ideia central:</b> três leituras de uma superfície \( z=f(a,b) \): <b>relevo</b> (dados em grade), <b>plano</b> (\( z=\beta_0+\beta_1a+\beta_2b \), curvas de nível são retas paralelas) e <b>mínimo</b> (o centro das curvas de nível fechadas).</p></div>

<h3>Relevo: o conjunto <code>volcano</code></h3>
<p>O R traz <code>volcano</code>, uma matriz \( 87\times61 \) com a altitude (em metros) do vulcão Maunga Whau, em Auckland (Nova Zelândia). Cada célula é um ponto da grade; <code>image()</code>, <code>contour()</code> e <code>persp()</code> mostram a mesma matriz de três jeitos.</p>

<h3>Plano de regressão</h3>
<p>Na base <code>trees</code>, o volume de madeira de 31 cerejeiras depende do diâmetro (<code>Girth</code>) e da altura (<code>Height</code>). O ajuste <code>lm(Volume ~ Girth + Height)</code> é um plano; suas curvas de nível são retas paralelas: ao longo de cada reta, o volume previsto é o mesmo.</p>

<h3>Mínimo de uma superfície</h3>
<div class="exemplo"><h4>Caixa aberta de 20 L com o menor gasto de material</h4>
<p>Base \( a\times b \) (dm), altura \( h=20/(ab) \) para o volume ser 20 L. Material = base + quatro lados: \( C(a,b)=ab+2h(a+b)=ab+\dfrac{40}{b}+\dfrac{40}{a} \). Derivando em cada variável (capítulo 8 formaliza): \( b=40/a^2 \) e \( a=40/b^2 \), logo \( a=b=40^{1/3}\approx3{,}42 \) dm e \( C\approx35{,}1 \) dm². No mapa de curvas de nível, o mínimo é o centro das curvas fechadas.</p></div>

<h3>Agora em R</h3>
<pre class="r"># (1) relevo: três vistas da mesma matriz
dim(volcano)
image(volcano, main = "Vulcão: cores = altitude")
contour(volcano, add = TRUE)
persp(volcano, theta = 30, phi = 35, expand = 0.5, col = "grey80", border = NA)
# (2) plano de regressão: volume ~ diâmetro + altura
m &lt;- lm(Volume ~ Girth + Height, data = trees)
coef(m)
g &lt;- seq(8, 21, length.out = 40); h &lt;- seq(63, 87, length.out = 40)
z &lt;- outer(g, h, function(g, h) coef(m)[1] + coef(m)[2] * g + coef(m)[3] * h)
contour(g, h, z, xlab = "diâmetro (pol)", ylab = "altura (pés)")     # retas paralelas
points(trees$Girth, trees$Height, pch = 19)
# (3) mínimo da caixa aberta: optim() parte de um chute inicial
custo &lt;- function(p) p[1] * p[2] + 40 / p[2] + 40 / p[1]
res &lt;- optim(c(2, 2), custo)
round(c(res$par, custo = res$value), 2)
40^(1 / 3)</pre>
<p>A matriz do vulcão tem 87 linhas e 61 colunas. O plano ajustado é Volume \( \approx-57{,}99+4{,}71\times \)Girth \( +0{,}34\times \)Height: cada polegada a mais de diâmetro soma cerca de 4,7 pés cúbicos, com a altura fixa. As curvas de nível do plano são retas. E o <code>optim</code> devolve \( a=b\approx3{,}42 \) e custo 35,09, igual à solução analítica \( 40^{1/3} \).</p>

<div class="quiz" data-correta="1">
  <p>As curvas de nível de um <b>plano</b> \( z=\beta_0+\beta_1a+\beta_2b \) são:</p>
  <ol><li>retas paralelas</li><li>círculos concêntricos</li><li>parábolas</li></ol>
  <div class="explica">\( z \) constante dá \( \beta_1a+\beta_2b=\text{const} \), uma reta; níveis diferentes dão retas paralelas.</div>
</div>

<div class="sintese"><ul>
<li>Relevo, plano de regressão e mínimo são três faces do mesmo objeto: \( z=f(a,b) \).</li>
<li>Plano: curvas de nível retas e paralelas. Mínimo: centro das curvas fechadas.</li>
<li>Em R: <code>image</code>, <code>contour</code>, <code>persp</code>, <code>lm</code>, <code>optim</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 4-11
    {
      id: '4-13',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<p>Os primeiros são conceituais e de cálculo; os dois últimos usam R. Tente antes de abrir a dica.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Uma escala logarítmica cobre de 0,3 a 3 000. Quantas "décadas" (fatores de 10) ela abrange?</p>
  <details><summary>Dica</summary><p>Conte quantas vezes é preciso multiplicar 0,3 por 10 para chegar em 3 000.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( 3\,000/0{,}3=10\,000=10^4 \). Cada década é um fator 10, então são 4 décadas. Em log: \( \log_{10}3000-\log_{10}0{,}3\approx 3{,}48-(-0{,}52)=4 \).</p><p><b>Resposta:</b> 4 décadas.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Num gráfico semi-log (y em log) os pontos \( (2;\,15) \) e \( (6;\,240) \) estão sobre uma mesma reta. Encontre \( a \) e \( b \) em \( y=ae^{bx} \) e o tempo de dobra.</p>
  <details><summary>Dica</summary><p>\( b=\ln(y_2/y_1)/(x_2-x_1) \). Depois use um dos pontos para achar \( a \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( b=\ln(240/15)/(6-2)=\ln 16/4=4\ln2/4=\ln 2\approx 0{,}693 \). Em \( x=2 \): \( 15=a\,e^{2\ln2}=4a \), logo \( a=3{,}75 \). Tempo de dobra \( =\ln2/b=1 \).</p><p><b>Resposta:</b> \( y=3{,}75\,e^{0{,}693x}=3{,}75\cdot2^{x} \); dobra a cada unidade de \( x \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Num gráfico log-log os pontos \( (10;\,2) \) e \( (1000;\,20) \) estão numa reta. Escreva \( y=ax^b \).</p>
  <details><summary>Dica</summary><p>A inclinação no log-log é \( \log(y_2/y_1)/\log(x_2/x_1) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( b=\log_{10}(20/2)/\log_{10}(1000/10)=1/2 \). De \( 2=a\cdot10^{1/2} \) vem \( a=2/\sqrt{10}\approx0{,}632 \).</p><p><b>Resposta:</b> \( y\approx0{,}632\,\sqrt{x} \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Que gráfico (linear, semi-log ou log-log) você usaria para cada caso? Justifique. (a) Decaimento da concentração de um fármaco. (b) Massa de folha em função da área foliar, em 200 espécies. (c) Crescimento de bactérias em fase exponencial. (d) Altura de uma criança ao longo de 18 anos.</p>
  <details><summary>Dica</summary><p>Pergunte qual modelo é natural: exponencial, potência ou nenhum dos dois.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) Semi-log: eliminação de primeira ordem é exponencial. (b) Log-log: relação alométrica entre duas medidas de tamanho, que cobre várias ordens de grandeza. (c) Semi-log: \( \ln N \) é linear no tempo. (d) Linear: o crescimento humano não é exponencial nem potência, e a escala linear mostra o "estirão" da puberdade.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Se a taxa metabólica segue \( B\propto M^{3/4} \), por quanto ela é multiplicada quando a massa é multiplicada por 16? E o gasto por quilo?</p>
  <details><summary>Dica</summary><p>\( 16=2^4 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( B_2/B_1=16^{3/4}=2^{3}=8 \). Por quilo: \( (B_2/M_2)/(B_1/M_1)=8/16=1/2 \).</p><p><b>Resposta:</b> multiplica por 8; por quilo, cai pela metade.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Verifique se as populações com \( (p_{AA},p_{Aa},p_{aa}) \) iguais a (a) \( (0{,}25;\,0{,}50;\,0{,}25) \) e (b) \( (0{,}10;\,0{,}80;\,0{,}10) \) estão em equilíbrio de Hardy–Weinberg. Se estiver, qual a frequência \( p \) do alelo A?</p>
  <details><summary>Dica</summary><p>Compare \( p_{Aa}^2 \) com \( 4p_{AA}p_{aa} \). Se valer, \( p=p_{AA}+p_{Aa}/2 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( 0{,}5^2=0{,}25 \) e \( 4\cdot0{,}25\cdot0{,}25=0{,}25 \): em equilíbrio, com \( p=0{,}25+0{,}25=0{,}5 \). (b) \( 0{,}8^2=0{,}64 \) e \( 4\cdot0{,}1\cdot0{,}1=0{,}04 \): <b>fora</b> do equilíbrio (excesso enorme de heterozigotos).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Calcule as coordenadas \( (x,y) \) do ponto ternário \( (A,B,C)=(0{,}2;\,0{,}3;\,0{,}5) \) com a conversão do texto. Esse ponto está mais perto de qual vértice?</p>
  <details><summary>Dica</summary><p>\( x=(B+C/2)/(A+B+C) \) e \( y=(\sqrt3/2)\,C/(A+B+C) \). Aqui a soma já é 1.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( x=0{,}3+0{,}25=0{,}55 \); \( y=0{,}866\cdot0{,}5\approx0{,}433 \). A maior componente é C (50%), e o vértice C está em \( (0{,}5;\,0{,}866) \): o ponto fica na metade da altura, mais perto de C do que dos outros.</p><p><b>Resposta:</b> \( (0{,}55;\,0{,}43) \), perto do vértice C.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Um conjunto de contagens de células tem alguns valores iguais a zero. Por que isso é um problema no gráfico log, e que cuidado você teria?</p>
  <details><summary>Dica</summary><p>Lembre-se de \( \log 0 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \log 0=-\infty \): o ponto não tem posição no eixo, e o R os descarta (com aviso). Cuidados: (i) dizer no texto que os zeros foram omitidos; (ii) se for o caso, usar uma transformação como \( \log(y+1) \), lembrando que ela muda a leitura (a reta deixa de ser exata para valores pequenos); (iii) considerar se os zeros são "ausência real" ou limite de detecção, pois isso muda o tratamento estatístico.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Concentrações de um fármaco (mg/L) nos tempos 0,5; 1; 2; 4; 6; 8 h foram 18,2; 16,5; 13,4; 8,9; 5,9; 3,9. Ajuste \( \ln C=\ln C_0-kt \), estime a meia-vida e a concentração prevista em 10 h.</p>
  <details><summary>Dica</summary><p><code>lm(log(C) ~ t)</code>; depois <code>log(2)/k</code> e <code>exp(predict(...))</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>O modelo é exponencial, então a reta vem do ajuste nos logaritmos. A inclinação (negativa) é \( -k \). A meia-vida é \( \ln2/k \). Para prever em 10 h, calcula-se o valor da reta em \( t=10 \) e volta-se com <code>exp()</code>. Obtemos \( k\approx 0{,}206 \), \( C_0\approx 20{,}2 \), meia-vida \( \approx 3{,}4 \) h e \( C(10)\approx 2{,}6 \) mg/L (interpolação é segura; 10 h está só um pouco além dos dados).</p>
<pre class="r">t &lt;- c(0.5, 1, 2, 4, 6, 8)
C &lt;- c(18.2, 16.5, 13.4, 8.9, 5.9, 3.9)
fit &lt;- lm(log(C) ~ t)
k &lt;- -coef(fit)[[2]]
c(k = k, C0 = exp(coef(fit)[[1]]), meia_vida = log(2) / k)
exp(predict(fit, data.frame(t = 10)))</pre>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Com <code>MASS::Animals</code> sem os três dinossauros, estime o cérebro esperado de um animal de 62 kg e compare com o do humano (1 320 g). A razão observado/esperado é o "quociente de encefalização".</p>
  <details><summary>Dica</summary><p>Ajuste <code>lm(log(brain) ~ log(body))</code>, use <code>predict</code> com <code>data.frame(body = 62)</code> e lembre de aplicar <code>exp()</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>A lei de potência dá, nos logaritmos, uma reta. Prevendo para \( \log 62 \) e voltando com <code>exp()</code>, o cérebro esperado de um mamífero "típico" de 62 kg é \( \approx 191{,}5 \) g. O humano tem 1 320 g, ou seja, \( \approx 6{,}9 \) vezes mais. (O valor depende do conjunto de animais usado.)</p>
<pre class="r" data-pacotes="MASS">d &lt;- MASS::Animals
dino &lt;- c("Dipliodocus", "Triceratops", "Brachiosaurus")
fit &lt;- lm(log(brain) ~ log(body), data = d[!rownames(d) %in% dino, ])
esperado &lt;- exp(predict(fit, data.frame(body = 62)))
c(esperado = esperado, QE = 1320 / esperado)</pre>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R)</b> Desenhe as curvas de nível do IMC como função de massa (40 a 130 kg) e estatura (1,5 a 2,0 m), destacando os níveis 18,5; 25 e 30. Explique por que as curvas são parábolas.</p>
  <details><summary>Dica</summary><p>Use <code>outer()</code> com a função <code>M / h^2</code> e <code>contour(..., levels = c(18.5, 25, 30))</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Fixado o IMC, \( M=\text{IMC}\cdot h^2 \), e o gráfico de \( M \) contra \( h \) é uma parábola (potência 2). Valores maiores de IMC dão parábolas mais altas. As curvas ficam mais afastadas entre si em estaturas pequenas e mais abertas em estaturas grandes (pelo fator \( h^2 \)).</p>
<pre class="r">M &lt;- seq(40, 130, length.out = 80)
h &lt;- seq(1.5, 2.0, length.out = 80)
z &lt;- outer(M, h, function(M, h) M / h^2)
contour(M, h, z, levels = c(18.5, 25, 30), xlab = "massa (kg)", ylab = "estatura (m)",
        main = "IMC = 18,5; 25; 30")</pre>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------ 4-12
    {
      id: '4-14',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1299731',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>Escala log</td><td>posição \( =\log v \); razões iguais, distâncias iguais; sem zero</td><td><code>log10()</code>, <code>log()</code></td></tr>
<tr><td>Semi-log</td><td>\( y=ae^{bx}\Rightarrow\ln y=\ln a+bx \); dobra em \( \ln2/b \)</td><td><code>plot(..., log = "y")</code>; <code>lm(log(y) ~ x)</code></td></tr>
<tr><td>Log-log</td><td>\( y=ax^b\Rightarrow\log y=\log a+b\log x \); inclinação \( =b \)</td><td><code>plot(..., log = "xy")</code>; <code>lm(log(y) ~ log(x))</code></td></tr>
<tr><td>Decidir</td><td>reta no semi-log: exponencial; reta no log-log: potência</td><td>comparar gráficos e \( R^2 \)</td></tr>
<tr><td>Concentração plasmática</td><td>\( C=C_0e^{-kt} \); \( V=\text{dose}/C_0 \); \( t_{1/2}=\ln2/k \)</td><td><code>exp(coef(fit)[1])</code></td></tr>
<tr><td>Alometria</td><td>\( W\propto L^3 \) (isometria); \( B\propto M^{3/4} \)</td><td>inclinação do <code>lm</code> no log-log</td></tr>
<tr><td>IMC</td><td>\( M=\text{IMC}\,h^2 \): reta de inclinação 2 no log-log</td><td><code>cut(..., right = FALSE)</code></td></tr>
<tr><td>Ternário</td><td>\( A+B+C=100\% \); \( x=\frac{B+C/2}{A+B+C},\ y=\frac{\sqrt3}{2}\frac{C}{A+B+C} \); HW: \( p_{Aa}^2=4p_{AA}p_{aa} \)</td><td>função própria <code>tern_xy()</code></td></tr>
<tr><td>Gráficos</td><td>grandeza e unidade nos eixos; dois eixos com cores</td><td><code>par(new = TRUE)</code>, <code>axis(4)</code>, <code>expression()</code>, <code>latex2exp::TeX()</code></td></tr>
<tr><td>Funções e cores</td><td>funções por partes (continuidade nas junções); famílias de curvas; paleta Okabe–Ito</td><td><code>curve()</code>, <code>ifelse()</code>, <code>palette.colors()</code></td></tr>
<tr><td>Superfícies de dados</td><td>relevo, plano de regressão (curvas de nível retas), mínimo no centro das curvas fechadas</td><td><code>image()</code>, <code>lm()</code>, <code>optim()</code></td></tr>
<tr><td>Superfície</td><td>\( z=f(a,b) \); curvas de nível = \( f \) constante</td><td><code>outer()</code>, <code>contour()</code>, <code>persp()</code></td></tr>
</table>

<div class="sintese"><ul>
<li>Um logaritmo transforma multiplicação em soma, e por isso transforma exponenciais e potências em retas.</li>
<li>Antes de ajustar, olhe os dois gráficos: a reta mostra o modelo e a inclinação mostra o parâmetro.</li>
<li>Um gráfico bem rotulado, com unidade e escala declarada, vale mais que muito texto.</li>
</ul></div>
`,
    },
  ],
});
