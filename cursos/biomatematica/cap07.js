registrarCapitulo('biomatematica', {
  n: 7,
  titulo: 'Equações diferenciais ordinárias',
  objetivos: [
    'Entender uma EDO como regra de mudança e interpretá-la geometricamente (campo de direções)',
    'Resolver e interpretar as EDOs lineares de 1ª ordem: crescimento, decaimento, saturação e resfriamento',
    'Reconhecer a logística e outros modelos não lineares (infecção, autocatálise, von Bertalanffy) e a lei alométrica',
    'Analisar sistemas de EDOs: compartimentos, modelos de doença SI/SIS/SIR e o limiar R₀',
  ],
  secoes: [
    {
      id: '7-1',
      titulo: 'Por que equações diferenciais? Newton e a mola',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Você solta uma bola da janela. A física não lhe entrega a fórmula da posição em cada instante. Ela entrega uma <b>regra de mudança</b>: a força que age sobre a bola determina como a velocidade muda a cada instante. A posição é o que você precisa <i>reconstruir</i> a partir dessa regra.</p>

<div class="ideia"><p><b>Ideia central:</b> em muitos fenômenos naturais, o que conhecemos é a <b>taxa de variação</b> de uma grandeza, não a grandeza em si. Uma <b>equação diferencial</b> é a regra que liga a grandeza às suas taxas de variação. Resolvê-la é descobrir a função que obedece à regra.</p></div>

<h3>A segunda lei de Newton é uma equação diferencial</h3>
<p>Seja \( x(t) \) a posição de um corpo sobre uma reta, no instante \( t \). A velocidade é a taxa de variação da posição, e a aceleração é a taxa de variação da velocidade:</p>
<div class="formula">\[ v(t)=x'(t), \qquad a(t)=v'(t)=x''(t) \]</div>
<p>A segunda lei de Newton diz que a força resultante \( F \) é a massa \( m \) vezes a aceleração:</p>
<div class="formula">\[ F = m\,x''(t) \]</div>
<p>Para um corpo de massa constante, isso é uma equação que envolve a função desconhecida \( x(t) \) e a sua <i>segunda derivada</i>. A unidade de força é o newton: \( 1\,\text{N}=1\,\text{kg·m·s}^{-2} \).</p>

<h3>Caso 1: força constante</h3>
<p>Se \( F \) é constante, a aceleração \( a=F/m \) também é. Qual função tem segunda derivada constante? Um polinômio do segundo grau. Integrando duas vezes (a primeira dá a velocidade, a segunda dá a posição):</p>
<div class="formula">\[ x''(t)=a \;\Rightarrow\; x'(t)=v_0+a\,t \;\Rightarrow\; x(t)=x_0+v_0\,t+\tfrac12\,a\,t^2 \]</div>
<p>As constantes \( x_0 \) e \( v_0 \) são a posição e a velocidade em \( t=0 \). Como a equação é de segunda ordem, <b>precisamos de duas informações</b> para fixar uma única trajetória. Podem ser posição e velocidade iniciais (como acima) ou a posição em dois instantes diferentes (condições de contorno).</p>

<div class="viz" data-viz="edo" data-params='{"titulo":"Força constante: x′ = v, v′ = a","eqs":{"x":"v","v":"a"},"params":{"a":[-5,5,0.25,2]},"inicial":{"x":[-5,5,0.5,0],"v":[-6,6,0.5,1]},"t":[0,5],"rotulos":{"x":"posição x","v":"velocidade v"},"info":"Escrevemos a EDO de 2ª ordem como duas de 1ª ordem: x′ = v e v′ = a. A velocidade é uma reta; a posição é uma parábola"}'></div>

<h3>Caso 2: massa presa a uma mola</h3>
<p>Uma mola ideal puxa a massa de volta ao equilíbrio com força proporcional ao deslocamento (lei de Hooke): \( F=-k\,x \), com \( k>0 \) a rigidez da mola. O sinal negativo diz que a força é <b>restauradora</b>: se \( x>0 \), a força aponta para a esquerda. Igualando com Newton:</p>
<div class="formula">\[ m\,x''(t)=-k\,x(t) \;\Longleftrightarrow\; x''(t)=-\omega^2\,x(t), \qquad \omega=\sqrt{k/m} \]</div>
<p>Pergunta: que função, derivada duas vezes, volta a si mesma com sinal trocado? Seno e cosseno. A solução com posição inicial \( x_0 \) e velocidade inicial \( v_0 \) é</p>
<div class="formula">\[ x(t)=x_0\cos(\omega t)+\frac{v_0}{\omega}\sin(\omega t), \qquad \text{período } T=\frac{2\pi}{\omega} \]</div>

<div class="exemplo"><h4>Exemplo: uma mola de laboratório</h4>
<p>Massa \( m=0{,}5 \) kg, \( k=8 \) N/m. Então \( \omega=\sqrt{8/0{,}5}=4 \) rad/s e \( T=2\pi/4\approx 1{,}57 \) s. Puxando 0,10 m e soltando do repouso (\( x_0=0{,}1 \), \( v_0=0 \)): \( x(t)=0{,}1\cos(4t) \) e \( v(t)=-0{,}4\sin(4t) \). A velocidade máxima é \( 0{,}4 \) m/s, quando a massa passa pelo equilíbrio.</p></div>

<p>No visual, o painel de baixo é o <b>plano de fase</b>: cada ponto é um estado \( (x,v) \) e a curva mostra a trajetória. Oscilação sem atrito vira uma elipse fechada. Mexa em \( \omega^2=k/m \) e veja a frequência mudar.</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"Oscilador harmônico: x′ = v, v′ = −ω²·x","eqs":{"x":"v","v":"-w2*x"},"params":{"w2":[0.2,9,0.1,1]},"inicial":{"x":[-3,3,0.1,1],"v":[-3,3,0.1,0]},"t":[0,20],"fase":["x","v"],"rotulos":{"x":"posição x","v":"velocidade v"},"info":"w2 = ω² = k/m. Mola mais rígida (k maior) ou massa menor: oscila mais rápido"}'></div>

<div class="atencao"><p><b>Por que isso interessa em Biologia?</b> O mesmo raciocínio (taxa de variação determinada pelo estado atual) governa populações, concentrações de fármacos e epidemias. A mola é só o caso em que a regra é mais antiga e mais bem testada. Nos próximos modelos, a "força" será uma taxa de nascimento, de reação ou de contágio.</p></div>

<div class="atencao"><p><b>Nota histórica e conceitual.</b> Newton formulou a lei em termos da <i>quantidade de movimento</i> \( Q=m\,v \): \( F=\dfrac{dQ}{dt} \). Para massa constante, \( \dfrac{d(mv)}{dt}=m\,a \) e recuperamos \( F=ma \). Se a força externa resultante é nula, \( dQ/dt=0 \): a quantidade de movimento total se <b>conserva</b>. Assim \( F=ma \) é um caso particular, e a conservação é consequência da mesma EDO.</p></div>

<h3>Agora em R</h3>
<p>O pacote <code>deSolve</code> resolve EDOs numericamente. Escrevemos o lado direito como uma função que devolve as derivadas, e <code>ode()</code> faz o resto. Aqui comparamos o resultado numérico com a solução exata da mola.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
m &lt;- 0.5; k &lt;- 8                        # massa (kg) e rigidez da mola (N/m)
mola &lt;- function(t, y, p) {
  # y[1] = posição x, y[2] = velocidade v
  list(c(y[2], -(p$k / p$m) * y[1]))     # x' = v  e  v' = -(k/m) x
}
tempos &lt;- seq(0, 3, by = 0.25)
sol &lt;- ode(y = c(x = 0.1, v = 0), times = tempos, func = mola,
           parms = list(k = k, m = m))
exato &lt;- 0.1 * cos(sqrt(k / m) * tempos)  # solução analítica x0*cos(omega*t)
round(cbind(t = tempos, numerico = sol[, "x"], exato = exato)[1:6, ], 4)
max(abs(sol[, "x"] - exato))             # maior diferença entre os dois
plot(sol[, "time"], sol[, "x"], type = "l", xlab = "t (s)", ylab = "x (m)")
points(tempos, exato)                    # círculos: solução exata</pre>
<p>Observe que a diferença máxima é minúscula (da ordem de 1e-5): o método numérico reproduz o cosseno. Os círculos caem sobre a curva.</p>

<div class="quiz" data-correta="1">
  <p>Qual destas funções satisfaz \( x''(t)=-x(t) \)?</p>
  <ol><li>\( x(t)=\sin t \)</li><li>\( x(t)=e^{-t} \)</li><li>\( x(t)=t^2 \)</li></ol>
  <div class="explica">\( (\sin t)''=(\cos t)'=-\sin t \). Já \( (e^{-t})''=e^{-t} \) (sinal igual) e \( (t^2)''=2 \).</div>
</div>
<div class="quiz" data-correta="2">
  <p>Se a rigidez \( k \) da mola quadruplica (mesma massa), o período de oscilação...</p>
  <ol><li>quadruplica</li><li>cai pela metade</li><li>cai a um quarto</li></ol>
  <div class="explica">\( T=2\pi\sqrt{m/k} \). Com \( k \) quatro vezes maior, \( \sqrt{4}=2 \): o período cai pela metade.</div>
</div>

<div class="sintese"><ul>
<li>Newton: \( F=m\,x'' \). A aceleração é a segunda derivada da posição.</li>
<li>Equação de 2ª ordem pede duas condições (iniciais ou de contorno) para fixar a solução.</li>
<li>Força constante gera parábola; força restauradora linear (mola) gera oscilação senoidal de período \( 2\pi\sqrt{m/k} \).</li>
<li>Uma EDO de 2ª ordem vira um sistema de duas de 1ª ordem com \( v=x' \); é assim que o computador a resolve.</li>
</ul></div>
`,
    },
    {
      id: '7-2',
      titulo: 'O que é uma EDO e como enxergá-la: campo de direções',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Você sabe que o café esfria mais depressa quando está muito quente do que quando está morno. Você <i>não</i> sabe, de cabeça, a função \( T(t) \) da temperatura. Mas a regra "quanto mais quente, mais rápido esfria" já é uma equação que a função precisa obedecer.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>equação diferencial ordinária (EDO)</b> relaciona uma função desconhecida \( y(t) \) de <i>uma</i> variável independente com as suas derivadas. A <b>solução</b> é uma <b>função</b>, não um número: aquela que, substituída na equação, a torna verdadeira para todo \( t \).</p></div>

<p>"Ordinária" significa que há uma única variável independente (em geral, o tempo). Quando há duas ou mais (tempo e posição, por exemplo), a equação envolve derivadas parciais e se chama <b>equação diferencial parcial (EDP)</b>. Neste capítulo, só EDOs.</p>

<h3>Solução geral e condição inicial</h3>
<p>Considere a EDO</p>
<div class="formula">\[ y'(t)=t-y(t) \]</div>
<p>A regra diz: <i>a inclinação de y é a diferença entre t e y</i>. Teste \( y=t-1 \): então \( y'=1 \), e \( t-y=t-(t-1)=1 \). Confere. Mas \( y=t-1+Ce^{-t} \) também serve, para qualquer constante \( C \), porque \( y'=1-Ce^{-t} \) e \( t-y=1-Ce^{-t} \). Há uma <b>família</b> de soluções, uma para cada \( C \).</p>
<p>Para escolher uma, damos o valor da função num instante, a <b>condição inicial</b> \( y(0)=y_0 \). Aqui \( C=y_0+1 \). EDO mais condição inicial formam um <b>problema de valor inicial (PVI)</b>.</p>

<h3>O campo de direções</h3>
<p>Geometricamente, a EDO \( y'=f(t,y) \) é uma instrução: <i>em cada ponto \( (t,y) \) do plano, a curva solução que passa ali tem inclinação \( f(t,y) \)</i>. Desenhe, em muitos pontos, um tracinho com essa inclinação: é o <b>campo de direções</b> (<i>slope field</i>). Uma solução é qualquer curva que acompanha os tracinhos, como uma folha levada pela correnteza.</p>

<figure class="diagrama">
<svg viewBox="0 0 520 340" role="img" aria-label="Campo de direções de y linha igual a t menos y, com três curvas solução">
<line x1="48" y1="296" x2="500" y2="296" stroke="currentColor" stroke-width="1.2"/>
<line x1="48" y1="20" x2="48" y2="296" stroke="currentColor" stroke-width="1.2"/>
<line x1="48.0" y1="296" x2="48.0" y2="301" stroke="currentColor"/><text x="48.0" y="315" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<line x1="161.0" y1="296" x2="161.0" y2="301" stroke="currentColor"/><text x="161.0" y="315" text-anchor="middle" font-size="12" fill="currentColor">1</text>
<line x1="274.0" y1="296" x2="274.0" y2="301" stroke="currentColor"/><text x="274.0" y="315" text-anchor="middle" font-size="12" fill="currentColor">2</text>
<line x1="387.0" y1="296" x2="387.0" y2="301" stroke="currentColor"/><text x="387.0" y="315" text-anchor="middle" font-size="12" fill="currentColor">3</text>
<line x1="500.0" y1="296" x2="500.0" y2="301" stroke="currentColor"/><text x="500.0" y="315" text-anchor="middle" font-size="12" fill="currentColor">4</text>
<line x1="43" y1="296.0" x2="48" y2="296.0" stroke="currentColor"/><text x="39" y="300.0" text-anchor="end" font-size="12" fill="currentColor">-1</text>
<line x1="43" y1="240.8" x2="48" y2="240.8" stroke="currentColor"/><text x="39" y="244.8" text-anchor="end" font-size="12" fill="currentColor">0</text>
<line x1="43" y1="185.6" x2="48" y2="185.6" stroke="currentColor"/><text x="39" y="189.6" text-anchor="end" font-size="12" fill="currentColor">1</text>
<line x1="43" y1="130.4" x2="48" y2="130.4" stroke="currentColor"/><text x="39" y="134.4" text-anchor="end" font-size="12" fill="currentColor">2</text>
<line x1="43" y1="75.19999999999999" x2="48" y2="75.19999999999999" stroke="currentColor"/><text x="39" y="79.19999999999999" text-anchor="end" font-size="12" fill="currentColor">3</text>
<line x1="43" y1="20.0" x2="48" y2="20.0" stroke="currentColor"/><text x="39" y="24.0" text-anchor="end" font-size="12" fill="currentColor">4</text>
<text x="274.0" y="334" text-anchor="middle" font-size="13" fill="currentColor">t</text>
<text x="12" y="158.0" font-size="13" fill="currentColor" transform="rotate(-90 12 158.0)" text-anchor="middle">y</text>
<line x1="39.9" y1="300.0" x2="56.1" y2="292.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="39.3" y1="270.5" x2="56.7" y2="266.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="39.0" y1="240.8" x2="57.0" y2="240.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="39.3" y1="211.1" x2="56.7" y2="215.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="39.9" y1="181.6" x2="56.1" y2="189.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="40.7" y1="152.7" x2="55.3" y2="163.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="41.6" y1="124.1" x2="54.4" y2="136.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="42.3" y1="95.8" x2="53.7" y2="109.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="42.9" y1="67.8" x2="53.1" y2="82.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="43.5" y1="39.8" x2="52.5" y2="55.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="43.9" y1="12.0" x2="52.1" y2="28.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="78.1" y1="300.9" x2="93.2" y2="291.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="77.3" y1="271.8" x2="94.0" y2="265.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="76.8" y1="242.2" x2="94.5" y2="239.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="76.7" y1="212.5" x2="94.6" y2="213.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="77.1" y1="182.8" x2="94.2" y2="188.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="77.8" y1="153.5" x2="93.5" y2="162.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="78.7" y1="124.7" x2="92.6" y2="136.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="79.5" y1="96.3" x2="91.8" y2="109.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="80.2" y1="68.1" x2="91.1" y2="82.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="80.8" y1="40.0" x2="90.6" y2="55.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="81.3" y1="12.1" x2="90.1" y2="27.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="116.4" y1="301.7" x2="130.3" y2="290.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="115.5" y1="272.9" x2="131.2" y2="263.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="114.8" y1="243.6" x2="131.9" y2="238.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="114.4" y1="213.9" x2="132.3" y2="212.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="114.5" y1="184.2" x2="132.2" y2="187.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="115.0" y1="154.6" x2="131.7" y2="161.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="115.8" y1="125.5" x2="130.9" y2="135.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="116.6" y1="96.8" x2="130.0" y2="108.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="117.4" y1="68.4" x2="129.3" y2="82.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="118.1" y1="40.3" x2="128.6" y2="54.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="118.6" y1="12.3" x2="128.0" y2="27.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="154.6" y1="302.3" x2="167.4" y2="289.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="153.7" y1="273.7" x2="168.3" y2="263.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="152.9" y1="244.8" x2="169.1" y2="236.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="152.3" y1="215.3" x2="169.7" y2="211.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="152.0" y1="185.6" x2="170.0" y2="185.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="152.3" y1="155.9" x2="169.7" y2="160.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="152.9" y1="126.4" x2="169.1" y2="134.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="153.7" y1="97.5" x2="168.3" y2="108.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="154.6" y1="68.9" x2="167.4" y2="81.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="155.3" y1="40.6" x2="166.7" y2="54.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="155.9" y1="12.6" x2="166.1" y2="27.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="192.7" y1="302.8" x2="204.6" y2="289.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="192.0" y1="274.4" x2="205.4" y2="262.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="191.1" y1="245.7" x2="206.2" y2="235.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="190.3" y1="216.6" x2="207.0" y2="209.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="189.8" y1="187.0" x2="207.5" y2="184.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="189.7" y1="157.3" x2="207.6" y2="158.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="190.1" y1="127.6" x2="207.2" y2="133.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="190.8" y1="98.3" x2="206.5" y2="107.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="191.7" y1="69.5" x2="205.6" y2="80.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="192.5" y1="41.1" x2="204.8" y2="54.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="193.2" y1="12.9" x2="204.1" y2="27.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="230.9" y1="303.1" x2="241.8" y2="288.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="230.2" y1="274.9" x2="242.5" y2="261.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="229.4" y1="246.5" x2="243.3" y2="235.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="228.5" y1="217.7" x2="244.2" y2="208.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="227.8" y1="188.4" x2="244.9" y2="182.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="227.4" y1="158.7" x2="245.3" y2="157.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="227.5" y1="129.0" x2="245.2" y2="131.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="228.0" y1="99.4" x2="244.7" y2="106.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="228.8" y1="70.3" x2="243.9" y2="80.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="229.6" y1="41.6" x2="243.0" y2="53.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="230.4" y1="13.2" x2="242.3" y2="26.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="268.9" y1="303.4" x2="279.1" y2="288.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="268.3" y1="275.4" x2="279.7" y2="261.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="267.6" y1="247.1" x2="280.4" y2="234.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="266.7" y1="218.5" x2="281.3" y2="207.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="265.9" y1="189.6" x2="282.1" y2="181.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="265.3" y1="160.1" x2="282.7" y2="155.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="265.0" y1="130.4" x2="283.0" y2="130.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="265.3" y1="100.7" x2="282.7" y2="104.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="265.9" y1="71.2" x2="282.1" y2="79.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="266.7" y1="42.3" x2="281.3" y2="52.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="267.6" y1="13.7" x2="280.4" y2="26.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="307.0" y1="303.7" x2="316.4" y2="288.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="306.4" y1="275.7" x2="316.9" y2="261.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="305.7" y1="247.6" x2="317.6" y2="234.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="305.0" y1="219.2" x2="318.4" y2="207.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="304.1" y1="190.5" x2="319.2" y2="180.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="303.3" y1="161.4" x2="320.0" y2="154.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="302.8" y1="131.8" x2="320.5" y2="129.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="302.7" y1="102.1" x2="320.6" y2="103.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="303.1" y1="72.4" x2="320.2" y2="78.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="303.8" y1="43.1" x2="319.5" y2="52.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="304.7" y1="14.3" x2="318.6" y2="25.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="344.9" y1="303.9" x2="353.7" y2="288.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="344.4" y1="276.0" x2="354.2" y2="260.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="343.9" y1="247.9" x2="354.8" y2="233.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="343.2" y1="219.7" x2="355.5" y2="206.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="342.4" y1="191.3" x2="356.3" y2="179.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="341.5" y1="162.5" x2="357.2" y2="153.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="340.8" y1="133.2" x2="357.9" y2="127.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="340.4" y1="103.5" x2="358.3" y2="102.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="340.5" y1="73.8" x2="358.2" y2="76.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="341.0" y1="44.2" x2="357.7" y2="51.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="341.8" y1="15.1" x2="356.9" y2="24.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="382.9" y1="304.0" x2="391.1" y2="288.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="382.5" y1="276.2" x2="391.5" y2="260.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="381.9" y1="248.2" x2="392.1" y2="233.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="381.3" y1="220.2" x2="392.7" y2="206.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="380.6" y1="191.9" x2="393.4" y2="179.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="379.7" y1="163.3" x2="394.3" y2="152.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="378.9" y1="134.4" x2="395.1" y2="126.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="378.3" y1="104.9" x2="395.7" y2="100.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="378.0" y1="75.2" x2="396.0" y2="75.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="378.3" y1="45.5" x2="395.7" y2="49.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="378.9" y1="16.0" x2="395.1" y2="24.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="420.8" y1="304.1" x2="428.5" y2="287.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="420.4" y1="276.3" x2="428.9" y2="260.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="420.0" y1="248.5" x2="429.4" y2="233.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="419.4" y1="220.5" x2="429.9" y2="205.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="418.7" y1="192.4" x2="430.6" y2="178.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="418.0" y1="164.0" x2="431.4" y2="152.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="417.1" y1="135.3" x2="432.2" y2="125.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="416.3" y1="106.2" x2="433.0" y2="99.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="415.8" y1="76.6" x2="433.5" y2="73.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="415.7" y1="46.9" x2="433.6" y2="48.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="416.1" y1="17.2" x2="433.2" y2="22.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="458.7" y1="304.2" x2="465.9" y2="287.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="458.4" y1="276.5" x2="466.3" y2="260.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="457.9" y1="248.7" x2="466.7" y2="232.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="457.4" y1="220.8" x2="467.2" y2="205.6" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="456.9" y1="192.7" x2="467.8" y2="178.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="456.2" y1="164.5" x2="468.5" y2="151.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="455.4" y1="136.1" x2="469.3" y2="124.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="454.5" y1="107.3" x2="470.2" y2="98.3" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="453.8" y1="78.0" x2="470.9" y2="72.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="453.4" y1="48.3" x2="471.3" y2="46.9" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="453.5" y1="18.6" x2="471.2" y2="21.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="496.6" y1="304.3" x2="503.4" y2="287.7" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="496.3" y1="276.6" x2="503.7" y2="260.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="495.9" y1="248.8" x2="504.1" y2="232.8" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="495.5" y1="221.0" x2="504.5" y2="205.4" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="494.9" y1="193.0" x2="505.1" y2="178.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="494.3" y1="165.0" x2="505.7" y2="151.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="493.6" y1="136.7" x2="506.4" y2="124.1" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="492.7" y1="108.1" x2="507.3" y2="97.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="491.9" y1="79.2" x2="508.1" y2="71.2" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="491.3" y1="49.7" x2="508.7" y2="45.5" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<line x1="491.0" y1="20.0" x2="509.0" y2="20.0" stroke="var(--muted)" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
<polyline points="48.0,273.9 50.3,273.3 52.5,272.6 54.8,271.9 57.0,271.2 59.3,270.5 61.6,269.8 63.8,269.1 66.1,268.4 68.3,267.6 70.6,266.9 72.9,266.1 75.1,265.4 77.4,264.6 79.6,263.9 81.9,263.1 84.2,262.3 86.4,261.5 88.7,260.7 90.9,259.9 93.2,259.1 95.5,258.3 97.7,257.5 100.0,256.7 102.2,255.8 104.5,255.0 106.8,254.2 109.0,253.3 111.3,252.5 113.5,251.6 115.8,250.8 118.1,249.9 120.3,249.0 122.6,248.2 124.8,247.3 127.1,246.4 129.4,245.5 131.6,244.6 133.9,243.7 136.1,242.8 138.4,241.9 140.7,241.0 142.9,240.1 145.2,239.2 147.4,238.3 149.7,237.3 152.0,236.4 154.2,235.5 156.5,234.6 158.7,233.6 161.0,232.7 163.3,231.7 165.5,230.8 167.8,229.8 170.0,228.9 172.3,227.9 174.6,227.0 176.8,226.0 179.1,225.0 181.3,224.1 183.6,223.1 185.9,222.1 188.1,221.2 190.4,220.2 192.6,219.2 194.9,218.2 197.2,217.2 199.4,216.3 201.7,215.3 203.9,214.3 206.2,213.3 208.5,212.3 210.7,211.3 213.0,210.3 215.2,209.3 217.5,208.3 219.8,207.3 222.0,206.3 224.3,205.2 226.5,204.2 228.8,203.2 231.1,202.2 233.3,201.2 235.6,200.2 237.8,199.1 240.1,198.1 242.4,197.1 244.6,196.1 246.9,195.0 249.1,194.0 251.4,193.0 253.7,192.0 255.9,190.9 258.2,189.9 260.4,188.9 262.7,187.8 265.0,186.8 267.2,185.7 269.5,184.7 271.7,183.7 274.0,182.6 276.3,181.6 278.5,180.5 280.8,179.5 283.0,178.4 285.3,177.4 287.6,176.3 289.8,175.3 292.1,174.2 294.3,173.2 296.6,172.1 298.9,171.1 301.1,170.0 303.4,168.9 305.6,167.9 307.9,166.8 310.2,165.8 312.4,164.7 314.7,163.6 316.9,162.6 319.2,161.5 321.5,160.5 323.7,159.4 326.0,158.3 328.2,157.3 330.5,156.2 332.8,155.1 335.0,154.1 337.3,153.0 339.5,151.9 341.8,150.8 344.1,149.8 346.3,148.7 348.6,147.6 350.8,146.6 353.1,145.5 355.4,144.4 357.6,143.3 359.9,142.3 362.1,141.2 364.4,140.1 366.7,139.0 368.9,137.9 371.2,136.9 373.4,135.8 375.7,134.7 378.0,133.6 380.2,132.5 382.5,131.5 384.7,130.4 387.0,129.3 389.3,128.2 391.5,127.1 393.8,126.1 396.0,125.0 398.3,123.9 400.6,122.8 402.8,121.7 405.1,120.6 407.3,119.5 409.6,118.5 411.9,117.4 414.1,116.3 416.4,115.2 418.6,114.1 420.9,113.0 423.2,111.9 425.4,110.8 427.7,109.8 429.9,108.7 432.2,107.6 434.5,106.5 436.7,105.4 439.0,104.3 441.2,103.2 443.5,102.1 445.8,101.0 448.0,100.0 450.3,98.9 452.5,97.8 454.8,96.7 457.1,95.6 459.3,94.5 461.6,93.4 463.8,92.3 466.1,91.2 468.4,90.1 470.6,89.0 472.9,87.9 475.1,86.8 477.4,85.7 479.7,84.7 481.9,83.6 484.2,82.5 486.4,81.4 488.7,80.3 491.0,79.2 493.2,78.1 495.5,77.0 497.7,75.9 500.0,74.8" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<circle cx="48.0" cy="273.92" r="4.5" fill="var(--c1)"/>
<polyline points="48.0,174.6 50.3,175.9 52.5,177.1 54.8,178.3 57.0,179.5 59.3,180.6 61.6,181.7 63.8,182.7 66.1,183.7 68.3,184.6 70.6,185.5 72.9,186.4 75.1,187.2 77.4,188.0 79.6,188.8 81.9,189.5 84.2,190.2 86.4,190.8 88.7,191.4 90.9,192.0 93.2,192.5 95.5,193.0 97.7,193.5 100.0,193.9 102.2,194.4 104.5,194.7 106.8,195.1 109.0,195.4 111.3,195.7 113.5,196.0 115.8,196.2 118.1,196.4 120.3,196.6 122.6,196.8 124.8,196.9 127.1,197.1 129.4,197.1 131.6,197.2 133.9,197.3 136.1,197.3 138.4,197.3 140.7,197.2 142.9,197.2 145.2,197.1 147.4,197.1 149.7,196.9 152.0,196.8 154.2,196.7 156.5,196.5 158.7,196.3 161.0,196.1 163.3,195.9 165.5,195.7 167.8,195.4 170.0,195.1 172.3,194.9 174.6,194.6 176.8,194.2 179.1,193.9 181.3,193.5 183.6,193.2 185.9,192.8 188.1,192.4 190.4,192.0 192.6,191.6 194.9,191.1 197.2,190.7 199.4,190.2 201.7,189.8 203.9,189.3 206.2,188.8 208.5,188.3 210.7,187.7 213.0,187.2 215.2,186.7 217.5,186.1 219.8,185.5 222.0,185.0 224.3,184.4 226.5,183.8 228.8,183.2 231.1,182.5 233.3,181.9 235.6,181.3 237.8,180.6 240.1,180.0 242.4,179.3 244.6,178.6 246.9,178.0 249.1,177.3 251.4,176.6 253.7,175.9 255.9,175.1 258.2,174.4 260.4,173.7 262.7,173.0 265.0,172.2 267.2,171.5 269.5,170.7 271.7,169.9 274.0,169.2 276.3,168.4 278.5,167.6 280.8,166.8 283.0,166.0 285.3,165.2 287.6,164.4 289.8,163.6 292.1,162.8 294.3,161.9 296.6,161.1 298.9,160.3 301.1,159.4 303.4,158.6 305.6,157.7 307.9,156.9 310.2,156.0 312.4,155.1 314.7,154.3 316.9,153.4 319.2,152.5 321.5,151.6 323.7,150.7 326.0,149.8 328.2,148.9 330.5,148.0 332.8,147.1 335.0,146.2 337.3,145.3 339.5,144.4 341.8,143.5 344.1,142.5 346.3,141.6 348.6,140.7 350.8,139.7 353.1,138.8 355.4,137.9 357.6,136.9 359.9,136.0 362.1,135.0 364.4,134.1 366.7,133.1 368.9,132.1 371.2,131.2 373.4,130.2 375.7,129.2 378.0,128.3 380.2,127.3 382.5,126.3 384.7,125.3 387.0,124.4 389.3,123.4 391.5,122.4 393.8,121.4 396.0,120.4 398.3,119.4 400.6,118.4 402.8,117.4 405.1,116.4 407.3,115.4 409.6,114.4 411.9,113.4 414.1,112.4 416.4,111.4 418.6,110.4 420.9,109.4 423.2,108.3 425.4,107.3 427.7,106.3 429.9,105.3 432.2,104.3 434.5,103.2 436.7,102.2 439.0,101.2 441.2,100.2 443.5,99.1 445.8,98.1 448.0,97.1 450.3,96.0 452.5,95.0 454.8,94.0 457.1,92.9 459.3,91.9 461.6,90.8 463.8,89.8 466.1,88.8 468.4,87.7 470.6,86.7 472.9,85.6 475.1,84.6 477.4,83.5 479.7,82.5 481.9,81.4 484.2,80.4 486.4,79.3 488.7,78.3 491.0,77.2 493.2,76.2 495.5,75.1 497.7,74.0 500.0,73.0" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<circle cx="48.0" cy="174.56" r="4.5" fill="var(--c2)"/>
<polyline points="48.0,53.1 50.3,56.8 52.5,60.4 54.8,64.0 57.0,67.4 59.3,70.7 61.6,74.0 63.8,77.1 66.1,80.2 68.3,83.2 70.6,86.1 72.9,88.9 75.1,91.7 77.4,94.4 79.6,97.0 81.9,99.5 84.2,102.0 86.4,104.4 88.7,106.7 90.9,108.9 93.2,111.1 95.5,113.2 97.7,115.3 100.0,117.3 102.2,119.2 104.5,121.1 106.8,122.9 109.0,124.7 111.3,126.4 113.5,128.0 115.8,129.6 118.1,131.1 120.3,132.6 122.6,134.0 124.8,135.4 127.1,136.7 129.4,138.0 131.6,139.3 133.9,140.5 136.1,141.6 138.4,142.7 140.7,143.8 142.9,144.8 145.2,145.8 147.4,146.7 149.7,147.6 152.0,148.4 154.2,149.2 156.5,150.0 158.7,150.7 161.0,151.4 163.3,152.1 165.5,152.7 167.8,153.3 170.0,153.9 172.3,154.4 174.6,154.9 176.8,155.4 179.1,155.8 181.3,156.2 183.6,156.6 185.9,157.0 188.1,157.3 190.4,157.6 192.6,157.8 194.9,158.0 197.2,158.3 199.4,158.4 201.7,158.6 203.9,158.7 206.2,158.8 208.5,158.9 210.7,159.0 213.0,159.0 215.2,159.0 217.5,159.0 219.8,159.0 222.0,158.9 224.3,158.9 226.5,158.8 228.8,158.6 231.1,158.5 233.3,158.4 235.6,158.2 237.8,158.0 240.1,157.8 242.4,157.6 244.6,157.3 246.9,157.1 249.1,156.8 251.4,156.5 253.7,156.2 255.9,155.9 258.2,155.5 260.4,155.2 262.7,154.8 265.0,154.4 267.2,154.0 269.5,153.6 271.7,153.2 274.0,152.7 276.3,152.3 278.5,151.8 280.8,151.3 283.0,150.8 285.3,150.3 287.6,149.8 289.8,149.3 292.1,148.8 294.3,148.2 296.6,147.6 298.9,147.1 301.1,146.5 303.4,145.9 305.6,145.3 307.9,144.7 310.2,144.1 312.4,143.4 314.7,142.8 316.9,142.1 319.2,141.5 321.5,140.8 323.7,140.1 326.0,139.5 328.2,138.8 330.5,138.1 332.8,137.4 335.0,136.6 337.3,135.9 339.5,135.2 341.8,134.4 344.1,133.7 346.3,132.9 348.6,132.2 350.8,131.4 353.1,130.6 355.4,129.9 357.6,129.1 359.9,128.3 362.1,127.5 364.4,126.7 366.7,125.9 368.9,125.0 371.2,124.2 373.4,123.4 375.7,122.6 378.0,121.7 380.2,120.9 382.5,120.0 384.7,119.2 387.0,118.3 389.3,117.4 391.5,116.6 393.8,115.7 396.0,114.8 398.3,113.9 400.6,113.1 402.8,112.2 405.1,111.3 407.3,110.4 409.6,109.5 411.9,108.6 414.1,107.6 416.4,106.7 418.6,105.8 420.9,104.9 423.2,104.0 425.4,103.0 427.7,102.1 429.9,101.2 432.2,100.2 434.5,99.3 436.7,98.3 439.0,97.4 441.2,96.4 443.5,95.5 445.8,94.5 448.0,93.5 450.3,92.6 452.5,91.6 454.8,90.6 457.1,89.7 459.3,88.7 461.6,87.7 463.8,86.7 466.1,85.8 468.4,84.8 470.6,83.8 472.9,82.8 475.1,81.8 477.4,80.8 479.7,79.8 481.9,78.8 484.2,77.8 486.4,76.8 488.7,75.8 491.0,74.8 493.2,73.8 495.5,72.8 497.7,71.8 500.0,70.8" fill="none" stroke="var(--c3)" stroke-width="2.6"/>
<circle cx="48.0" cy="53.119999999999976" r="4.5" fill="var(--c3)"/>
<line x1="48.0" y1="296.0" x2="387.0" y2="130.4" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>
<text x="395.0" y="148.4" font-size="12" fill="currentColor">y = t − 1</text>
</svg>
<figcaption>Campo de direções de y′ = t − y. As três curvas partem de condições iniciais diferentes e convergem para a reta tracejada y = t − 1.</figcaption>
</figure>

<p>O visual abaixo traça a solução numérica do mesmo PVI. Varie \( y(0) \): todas as curvas se aproximam da mesma reta. Duas curvas nunca se cruzam, porque em cada ponto só há uma inclinação possível (isso vale quando o lado direito \( f \) é "bem comportado", o que é o caso de todos os modelos deste capítulo).</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"y′ = t − y · escolha a condição inicial","eqs":{"y":"t-y"},"inicial":{"y":[-2,5,0.1,1]},"t":[0,6],"y":[-2,6],"info":"Solução exata: y = t − 1 + (y(0)+1)e^(−t). A partir de qualquer y(0), a curva é atraída pela reta t − 1"}'></div>

<div class="exemplo"><h4>Lendo o campo sem resolver nada</h4>
<p>No ponto \( (t,y)=(2,0) \) a inclinação é \( 2-0=2 \): sobe depressa. No ponto \( (2,5) \) é \( 2-5=-3 \): desce. Sobre a reta \( y=t-1 \), a inclinação é 1, igual à inclinação da própria reta. É por isso que ela é solução, e por isso as outras curvas se alinham a ela.</p></div>

<h3>Agora em R</h3>
<p>Para desenhar um campo de direções basta avaliar \( f \) numa grade e plotar segmentos. Normalizamos o comprimento para que todos os tracinhos tenham o mesmo tamanho.</p>
<pre class="r">f &lt;- function(t, y) t - y                   # lado direito da EDO: y' = f(t, y)
g &lt;- expand.grid(t = seq(0, 4, length.out = 13),
                 y = seq(-1, 4, length.out = 11))  # grade de pontos (t, y)
g$m &lt;- f(g$t, g$y)                          # inclinação em cada ponto
d &lt;- 0.12 / sqrt(1 + g$m^2)                 # meio-comprimento do tracinho (normalizado)
plot(NA, xlim = c(0, 4), ylim = c(-1, 4), xlab = "t", ylab = "y")
segments(g$t - d, g$y - d * g$m, g$t + d, g$y + d * g$m, col = "grey50")
for (y0 in c(-0.6, 1.2, 3.4))               # três condições iniciais
  curve(x - 1 + (y0 + 1) * exp(-x), add = TRUE, col = "blue", lwd = 2)
abline(a = -1, b = 1, lty = 2)               # reta y = t - 1</pre>
<p>Observe como as curvas azuis acompanham os tracinhos e se juntam à reta tracejada. Nenhuma atravessa outra.</p>

<div class="quiz" data-correta="3">
  <p>Para a EDO \( y'=t-y \), qual é a inclinação da curva solução no ponto \( (t,y)=(3,1) \)?</p>
  <ol><li>1</li><li>3</li><li>2</li></ol>
  <div class="explica">\( f(3,1)=3-1=2 \). A inclinação depende só do ponto, não de qual solução passa ali.</div>
</div>
<div class="quiz" data-correta="2">
  <p>A solução de uma EDO sem condição inicial é...</p>
  <ol><li>um único número</li><li>uma família de funções, indexada por constantes</li><li>sempre uma reta</li></ol>
  <div class="explica">Sem condição inicial sobra uma constante livre (\( C \) no exemplo). A condição inicial escolhe uma curva da família.</div>
</div>

<div class="sintese"><ul>
<li>EDO: equação com função desconhecida de uma variável e suas derivadas. A solução é uma função.</li>
<li>Solução geral = família de curvas; condição inicial \( y(0)=y_0 \) escolhe uma (PVI).</li>
<li>Campo de direções: em cada ponto, a inclinação vale \( f(t,y) \). Soluções acompanham os tracinhos e não se cruzam.</li>
</ul></div>
`,
    },
    {
      id: '7-3',
      titulo: 'Classificando EDOs e resolvendo no computador',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Antes de resolver uma equação, o primeiro passo de quem trabalha com EDOs é <b>classificá-la</b>. A classe diz que ferramenta usar e o que esperar da solução, como um clínico que classifica o quadro antes de escolher o tratamento.</p>

<h3>Quatro perguntas sobre uma EDO</h3>
<table>
<tr><th>Pergunta</th><th>Respostas</th><th>Exemplos</th></tr>
<tr><td><b>Ordem:</b> qual a maior derivada?</td><td>1ª ordem (só \( y' \)), 2ª ordem (aparece \( y'' \)), etc.</td><td>\( y'=ay \) é de 1ª ordem; \( x''=-\omega^2x \) é de 2ª.</td></tr>
<tr><td><b>Linear?</b> \( y \) e suas derivadas aparecem só na 1ª potência, sem produtos entre si?</td><td>Linear ou não linear. Em uma linear, os coeficientes podem depender de \( t \), mas nunca de \( y \).</td><td>\( y'=ay+b \) é linear; \( y'=ry(1-y/K) \) não é (há \( y^2 \)); \( y'=ky^{2/3} \) não é.</td></tr>
<tr><td><b>Homogênea?</b> (só para lineares) Existe um termo que não multiplica \( y \)?</td><td>Homogênea se não há; não homogênea se há (a "fonte" ou "entrada").</td><td>\( y'=ay \) é homogênea; \( y'=ay+b \) tem fonte \( b \).</td></tr>
<tr><td><b>Autônoma?</b> O tempo \( t \) aparece explicitamente no lado direito?</td><td>Autônoma se não aparece: a regra não muda com o relógio.</td><td>\( y'=ay+b \) é autônoma; \( y'=t-y \) não é.</td></tr>
</table>

<p>A forma geral de uma EDO linear de ordem \( n \) é</p>
<div class="formula">\[ a_n(t)\,y^{(n)}+\dots+a_1(t)\,y'+a_0(t)\,y=g(t) \]</div>
<p>com \( g(t)=0 \) no caso homogêneo. A linearidade importa porque, nesse caso, <b>soma de soluções é solução</b> (no caso homogêneo): você monta a resposta geral combinando soluções simples. Em EDOs não lineares isso falha, e o comportamento pode ser bem mais rico (saturação, oscilações, explosão em tempo finito).</p>
<p>Um conjunto de EDOs com várias funções desconhecidas e interdependentes é um <b>sistema de EDOs</b>. Veremos sistemas nas seções 7-11 em diante.</p>

<div class="quiz" data-correta="2">
  <p>Classifique \( y'=-0{,}3\,y+5 \).</p>
  <ol><li>1ª ordem, não linear, autônoma</li><li>1ª ordem, linear, não homogênea, autônoma</li><li>2ª ordem, linear, homogênea</li></ol>
  <div class="explica">Só aparece \( y' \) (1ª ordem). \( y \) está na 1ª potência (linear). O termo 5 não multiplica \( y \) (não homogênea). \( t \) não aparece (autônoma).</div>
</div>
<div class="quiz" data-correta="3">
  <p>Qual EDO é não linear?</p>
  <ol><li>\( y''+4y=0 \)</li><li>\( y'=t\,y \)</li><li>\( y'=y^2-1 \)</li></ol>
  <div class="explica">\( y'=t\,y \) é linear (o coeficiente depende de \( t \), não de \( y \)). Em \( y'=y^2-1 \) há \( y^2 \), então é não linear.</div>
</div>

<h3>Como resolver: analítica ou numericamente</h3>
<p>Algumas EDOs têm solução em fórmula (analítica), e este capítulo mostra as principais. Muitas não têm, e o computador as resolve <b>numericamente</b>. A ideia mais simples é o <b>método de Euler</b>: partindo de \( (t_n,y_n) \), siga a "seta" do campo de direções por um passo de tamanho \( h \):</p>
<div class="formula">\[ y_{n+1}=y_n+h\,f(t_n,y_n), \qquad t_{n+1}=t_n+h \]</div>
<figure class="diagrama">
<svg viewBox="0 0 480 270" role="img" aria-label="Um passo do método de Euler: segue-se a reta tangente por um passo h e o ponto fica abaixo da curva verdadeira">
<line x1="60" y1="230" x2="460" y2="230" stroke="currentColor" stroke-width="1.2"/>
<line x1="60" y1="230" x2="60" y2="16" stroke="currentColor" stroke-width="1.2"/>
<text x="466" y="234" font-size="13" fill="currentColor">t</text><text x="56" y="12" font-size="13" fill="currentColor" text-anchor="end">y</text>
<polyline points="60.0,170.0 66.4,167.3 72.8,164.5 79.2,161.5 85.6,158.5 92.0,155.2 98.4,151.9 104.8,148.4 111.2,144.7 117.6,140.8 124.0,136.8 130.4,132.6 136.8,128.3 143.2,123.7 149.6,118.9 156.0,113.9 162.4,108.7 168.8,103.2 175.2,97.5 181.6,91.6 188.0,85.3 194.4,78.8 200.8,72.0 207.2,64.9 213.6,57.5 220.0,49.8 226.4,41.6 232.8,33.2 239.2,24.3 245.6,15.1 252.0,5.4 258.4,-4.7 264.8,-15.3 271.2,-26.3 277.6,-37.8 284.0,-49.9 290.4,-62.5 296.8,-75.6 303.2,-89.4 309.6,-103.7 316.0,-118.7 322.4,-134.4 328.8,-150.8 335.2,-168.0 341.6,-185.9 348.0,-204.6 354.4,-224.1 360.8,-244.5 367.2,-265.9 373.6,-288.2 380.0,-311.5" fill="none" stroke="var(--c1)" stroke-width="2.6"/>
<line x1="140.0" y1="126.0" x2="300.0" y2="11.6" stroke="var(--c2)" stroke-width="2.6"/>
<line x1="300.0" y1="11.6" x2="300.0" y2="-82.4" stroke="var(--c4)" stroke-width="2.2" stroke-dasharray="4 3"/>
<line x1="140.0" y1="126.0" x2="140.0" y2="230" stroke="var(--muted)" stroke-dasharray="3 3"/>
<line x1="300.0" y1="11.6" x2="300.0" y2="230" stroke="var(--muted)" stroke-dasharray="3 3"/>
<circle cx="140.0" cy="126.0" r="5" fill="var(--c1)"/><circle cx="300.0" cy="11.6" r="5" fill="var(--c2)"/><circle cx="300.0" cy="-82.4" r="5" fill="var(--c1)"/>
<text x="140.0" y="247" font-size="12" fill="currentColor" text-anchor="middle">tₙ</text>
<text x="300.0" y="247" font-size="12" fill="currentColor" text-anchor="middle">tₙ + h</text>
<text x="132.0" y="118.0" font-size="12" fill="currentColor" text-anchor="end">yₙ</text>
<text x="214.0" y="90.8" font-size="12" fill="var(--c2)" text-anchor="middle">inclinação f(tₙ, yₙ)</text>
<text x="292.0" y="27.6" font-size="12" fill="var(--c2)" text-anchor="end">yₙ₊₁ = yₙ + h·f</text>
<text x="308.0" y="-35.4" font-size="12" fill="var(--c4)">erro do passo</text>
<text x="290.0" y="-90.4" font-size="12" fill="var(--c1)" text-anchor="end">solução exata</text>
</svg>
<figcaption>Um passo de Euler: a reta tangente (laranja) é seguida por um passo h. Como a curva verdadeira se curva, sobra um erro (tracejado).</figcaption>
</figure>
<p>Quanto menor o passo \( h \), menor o erro (no método de Euler, o erro final é proporcional a \( h \)). Métodos melhores, como Runge-Kutta de 4ª ordem (os visuais desta página usam RK4) e o <code>lsoda</code> do <code>deSolve</code>, ajustam o passo e usam mais de uma inclinação por passo.</p>

<div class="exemplo"><h4>Euler à mão: dois passos</h4>
<p>Para \( y'=t-y \), \( y(0)=1 \), \( h=0{,}5 \). Passo 1: inclinação \( f(0,1)=-1 \), então \( y_1=1+0{,}5(-1)=0{,}5 \). Passo 2: \( f(0{,}5;0{,}5)=0 \), então \( y_2=0{,}5 \). A solução exata em \( t=1 \) é \( 1-1+2e^{-1}\approx 0{,}736 \). O erro é grande porque \( h \) é grande; veja no R como ele encolhe.</p></div>

<h3>Agora em R</h3>
<p>Implementamos Euler em poucas linhas e comparamos com a solução exata e com <code>ode()</code> para \( y'=t-y \), \( y(0)=1 \), em \( t=3 \).</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
f &lt;- function(t, y) t - y                       # lado direito da EDO
exato &lt;- function(t) t - 1 + 2 * exp(-t)        # solução com y(0) = 1
euler &lt;- function(h, tfim = 3) {
  t &lt;- seq(0, tfim, by = h)
  y &lt;- numeric(length(t)); y[1] &lt;- 1             # condição inicial
  for (i in 1:(length(t) - 1))
    y[i + 1] &lt;- y[i] + h * f(t[i], y[i])        # um passo ao longo da seta
  y[length(y)]                                  # valor em t = tfim
}
res &lt;- c(euler(0.5), euler(0.1), euler(0.01), exato(3))
names(res) &lt;- c("Euler h=0.5", "Euler h=0.1", "Euler h=0.01", "exato")
round(res, 4)
auto &lt;- ode(y = c(y = 1), times = c(0, 3),
            func = function(t, y, p) list(t - y))   # método adaptativo do deSolve
round(auto[2, "y"], 4)
round(abs(res[1:3] - exato(3)), 4)              # erro de cada Euler</pre>
<p>Observe que o erro cai cerca de dez vezes quando \( h \) cai dez vezes, e que <code>ode()</code> acerta o valor exato com folga.</p>

<div class="sintese"><ul>
<li>Classifique por ordem, linearidade, homogeneidade e autonomia.</li>
<li>Linear: \( y \) e derivadas na 1ª potência, sem produtos entre si. Isso permite combinar soluções.</li>
<li>Sem fórmula, resolve-se numericamente: Euler segue a seta do campo; métodos melhores (RK4, <code>ode()</code>) erram bem menos.</li>
</ul></div>
`,
    },
    {
      id: '7-4',
      titulo: 'A EDO linear mais simples: crescimento e decaimento exponencial',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Uma bactéria se divide em duas, e cada uma volta a se dividir. Quanto mais bactérias, mais divisões por hora. Um fármaco no sangue é eliminado mais depressa quando a concentração é alta. Nos dois casos, <b>a velocidade de variação é proporcional ao que existe agora</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> a EDO \( y'(t)=a\,y(t) \) diz que a taxa relativa de variação, \( y'/y \), é constante e igual a \( a \). Sua solução é a exponencial \( y(t)=y_0\,e^{at} \): cresce se \( a>0 \), decai se \( a<0 \), fica parada se \( a=0 \).</p></div>

<h3>Taxa absoluta × taxa relativa</h3>
<p>Dois animais ganham 1,2 g por dia. Um filhote de camundongo de 8 g e um gato adulto de 4000 g. Mesma taxa <i>absoluta</i> \( dy/dt \), mas o ganho é enorme para o filhote e desprezível para o gato. Por isso comparamos a taxa com o tamanho atual, a <b>taxa de crescimento específica</b> (ou relativa):</p>
<div class="formula">\[ \frac{1}{y}\frac{dy}{dt}\;:\qquad \text{filhote: } \frac{1{,}2}{8}=0{,}15\ \text{dia}^{-1}, \qquad \text{gato: } \frac{1{,}2}{4000}=0{,}0003\ \text{dia}^{-1} \]</div>
<p>A unidade é "por unidade de tempo". A EDO \( y'=ay \) é a hipótese de que a taxa específica \( a \) <b>não muda</b>.</p>

<h3>A solução e por que ela funciona</h3>
<p>Dado \( y(0)=y_0 \), a solução do PVI é \( y(t)=y_0e^{at} \). Verificação: \( y'(t)=a\,y_0e^{at}=a\,y(t) \) (a EDO vale) e \( y(0)=y_0e^0=y_0 \) (a condição vale). Duas consequências úteis:</p>
<ul>
<li><b>Tempo de duplicação</b> (se \( a>0 \)): \( y_0e^{at_2}=2y_0 \Rightarrow t_2=\dfrac{\ln 2}{a} \).</li>
<li><b>Meia-vida</b> (se \( a<0 \)): \( t_{1/2}=\dfrac{\ln 2}{|a|} \).</li>
</ul>
<p>Em escala logarítmica a solução vira reta: \( \ln y=\ln y_0+a\,t \), com inclinação \( a \). É a maneira clássica de estimar \( a \) em laboratório (capítulo 4).</p>

<h3>Quatro cenários biológicos e químicos</h3>
<table>
<tr><th>Situação</th><th>Equação</th><th>Leitura</th></tr>
<tr><td>Massa de uma célula</td><td>\( m'=a\,m \), \( a>0 \)</td><td>O metabolismo rende em proporção à massa. Vale até a célula atingir um tamanho em que se divide (o modelo tem validade limitada).</td></tr>
<tr><td>Processo de nascimento</td><td>\( N'=\lambda N \)</td><td>\( \lambda \): taxa de natalidade específica. Sem morte nem migração.</td></tr>
<tr><td>Nascimento e morte</td><td>\( N'=(\lambda-\mu)N \)</td><td>\( \lambda>\mu \): explosão; \( \lambda<\mu \): extinção; \( \lambda=\mu \): estável. O que importa é o saldo \( \lambda-\mu \).</td></tr>
<tr><td>Cinética química de 1ª ordem</td><td>\( C'=-kC \)</td><td>A velocidade da reação é proporcional à concentração. \( C=C_0e^{-kt} \) tende a zero, sem nunca chegar.</td></tr>
</table>

<div class="exemplo"><h4>Nascimento e morte numa cultura</h4>
<p>Uma cultura tem \( N_0=20 \) células, \( \lambda=0{,}8\ \text{h}^{-1} \) e \( \mu=0{,}5\ \text{h}^{-1} \). Saldo \( a=0{,}3\ \text{h}^{-1} \). Então \( N(t)=20e^{0{,}3t} \). Tempo de duplicação: \( \ln2/0{,}3\approx 2{,}31 \) h. Em \( t=10 \) h: \( 20e^{3}\approx 402 \) células.</p>
<p><b>Cinética de 1ª ordem:</b> com \( k=0{,}12\ \text{min}^{-1} \), a meia-vida é \( \ln2/0{,}12\approx 5{,}8 \) min. Após 20 min restam \( e^{-2{,}4}\approx 9{,}1\% \) da concentração inicial.</p></div>

<p>Mexa em \( \lambda \) e \( \mu \). A população só cresce se \( \lambda>\mu \):</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"Nascimento e morte: N′ = (λ − μ)·N","eqs":{"N":"(lam-mu)*N"},"params":{"lam":[0,2,0.05,0.8],"mu":[0,2,0.05,0.5]},"inicial":{"N":[1,100,1,20]},"t":[0,10],"info":"Saldo λ − μ positivo: exponencial crescente; negativo: decaimento até a extinção"}'></div>

<p>No decaimento, a escala semilogarítmica transforma a curva em reta. Escolha a escala no seletor:</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Decaimento de 1ª ordem: C = C₀·e^(−k t)","expr":"C0*exp(-k*x)","params":{"C0":[1,100,1,50],"k":[0.02,0.5,0.01,0.12]},"x":[0,40],"escalas":true,"xl":"t (min)","yl":"C","info":"Em semi-log (y em log) vira reta de inclinação −k·log₁₀(e)"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> o modelo exponencial supõe recursos ilimitados. Em populações reais ele só descreve a fase inicial; depois vem a saturação (seção 7-7). Em populações pequenas, ainda, os nascimentos e mortes são aleatórios (um modelo <i>estocástico</i> é mais apropriado); aqui tratamos \( N \) como contínuo e determinístico, o que é razoável para populações grandes.</p></div>

<h3>Agora em R</h3>
<p>Resolvemos \( N'=(\lambda-\mu)N \) com <code>ode()</code>, comparamos com \( 20e^{0{,}3t} \) e calculamos o tempo de duplicação. Depois, em escala logarítmica, o gráfico deve ser uma reta.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
lam &lt;- 0.8; mu &lt;- 0.5                         # taxas específicas (por hora)
nm &lt;- function(t, y, p) list((p$lam - p$mu) * y)   # N' = (lam - mu) N
tt &lt;- seq(0, 10, by = 2)
sol &lt;- ode(y = c(N = 20), times = tt, func = nm,
           parms = list(lam = lam, mu = mu))
exato &lt;- 20 * exp((lam - mu) * tt)             # solução analítica
round(cbind(t = tt, numerico = sol[, "N"], exato = exato), 1)
log(2) / (lam - mu)                            # tempo de duplicação (horas)
# meia-vida de uma reação de 1a ordem
k &lt;- 0.12
c(meia_vida = log(2) / k, fracao_20min = exp(-k * 20))
plot(tt, log(sol[, "N"]), type = "b", xlab = "t (h)", ylab = "ln N")
abline(a = log(20), b = lam - mu, lty = 2)     # reta ln(20) + (lam - mu) t</pre>
<p>Observe que numérico e exato coincidem, que o tempo de duplicação é 2,31 h e que os pontos de \( \ln N \) caem sobre a reta tracejada de inclinação \( \lambda-\mu \).</p>

<div class="quiz" data-correta="2">
  <p>Uma população tem \( \lambda=0{,}4 \) e \( \mu=0{,}7 \) (por dia). O que acontece?</p>
  <ol><li>Cresce exponencialmente</li><li>Decai exponencialmente, tendendo à extinção</li><li>Fica estável</li></ol>
  <div class="explica">\( \lambda-\mu=-0{,}3<0 \): \( N(t)=N_0e^{-0{,}3t} \), que tende a zero.</div>
</div>
<div class="quiz" data-correta="3">
  <p>Uma substância decai com \( k=0{,}07\ \text{h}^{-1} \). Qual é a meia-vida aproximada?</p>
  <ol><li>0,07 h</li><li>14,3 h</li><li>9,9 h</li></ol>
  <div class="explica">\( t_{1/2}=\ln2/k=0{,}693/0{,}07\approx 9{,}9 \) h. (14,3 h seria \( 1/k \), o "tempo característico", que não é a meia-vida.)</div>
</div>

<div class="sintese"><ul>
<li>\( y'=ay \): taxa específica \( y'/y=a \) constante; solução \( y_0e^{at} \).</li>
<li>Crescimento (\( a>0 \)), decaimento (\( a<0 \)); duplicação \( \ln2/a \), meia-vida \( \ln2/|a|\).</li>
<li>Nascimento e morte: só o saldo \( \lambda-\mu \) importa. Cinética de 1ª ordem: \( C=C_0e^{-kt} \).</li>
<li>Em escala semi-log a solução é uma reta de inclinação \( a \).</li>
</ul></div>
`,
    },
    {
      id: '7-5',
      titulo: 'EDO linear geral y′ = ay + b: o equilíbrio atrai',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Uma banheira com a torneira aberta e o ralo aberto. A torneira joga água a um ritmo fixo (\( b \)); o ralo escoa mais depressa quanto mais cheia a banheira (\( -a\,y \)). O nível sobe até um valor em que entrada e saída se igualam, e fica ali. Esse "valor em que nada mais muda" é o <b>equilíbrio</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> em \( y'=ay+b \) há um termo proporcional a \( y \) e uma entrada constante. O equilíbrio é \( y^*=-b/a \). Reescrevendo \( y'=a(y-y^*) \), o desvio \( y-y^* \) obedece à EDO mais simples, e a solução é \( y(t)=y^*+(y_0-y^*)e^{at} \).</p></div>

<h3>Passo a passo</h3>
<ol>
<li><b>Equilíbrio:</b> impõe-se \( y'=0 \): \( a\,y^*+b=0 \Rightarrow y^*=-b/a \) (se \( a\ne0 \)).</li>
<li><b>Mudança de variável:</b> \( u=y-y^* \). Como \( y^* \) é constante, \( u'=y'=a y+b=a(y-y^*)=a\,u \).</li>
<li><b>Solução:</b> \( u=u_0e^{at} \), logo \( y(t)=y^*+(y_0-y^*)\,e^{at} \). Isso é o mesmo que \( \left(y_0+\tfrac{b}{a}\right)e^{at}-\tfrac{b}{a} \).</li>
</ol>
<p><b>Estabilidade:</b> se \( a<0 \), \( e^{at}\to0 \) e todas as soluções <b>convergem</b> para \( y^* \) (equilíbrio estável, atrator). Se \( a>0 \), elas se <b>afastam</b> (instável, repulsor).</p>
<p>Quando \( a<0 \), define-se a <b>constante de tempo</b> \( \tau=1/|a| \): a cada \( \tau \), a distância ao equilíbrio é multiplicada por \( e^{-1}\approx0{,}37 \). Após \( 1\tau \) o sistema percorreu 63% do caminho; após \( 3\tau \), 95%; após \( 5\tau \), 99%.</p>

<h3>Crescimento limitado (Mitscherlich)</h3>
<p>Suponha que um organismo ou cultura não passa de um tamanho máximo \( B \) e que a velocidade de crescimento é proporcional à "folga" restante:</p>
<div class="formula">\[ y'=k\,(B-y)=-k\,y+kB \;\Rightarrow\; a=-k,\ b=kB,\ y^*=B,\qquad y(0)=0:\ \ y(t)=B\left(1-e^{-kt}\right) \]</div>
<p>No início, \( y\ll B \) e \( y'\approx kB \): o crescimento é quase linear. Perto de \( B \), a folga é pequena e o crescimento desacelera. O modelo foi proposto por Mitscherlich para a resposta de plantas à adubação.</p>

<div class="exemplo"><h4>Massa de uma cultura vegetal</h4>
<p>\( B=50 \) g, \( k=0{,}2\ \text{dia}^{-1} \), \( y(0)=0 \). Constante de tempo \( \tau=1/0{,}2=5 \) dias. Para atingir 90% de \( B \): \( 1-e^{-kt}=0{,}9\Rightarrow t=\ln10/k\approx 11{,}5 \) dias.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Crescimento limitado: y′ = k·(B − y)","eqs":{"y":"k*(B-y)"},"params":{"k":[0.02,1,0.02,0.2],"B":[10,100,5,50]},"inicial":{"y":[0,120,5,0]},"t":[0,30],"y":[0,125],"info":"Comece acima de B: a curva desce até B. Dobre k: o equilíbrio é o mesmo, mas chega-se a ele mais rápido"}'></div>

<h3>Nascimento com imigração</h3>
<p>Acrescente a uma população entrada constante de \( \nu \) indivíduos por unidade de tempo (imigração): \( N'=\lambda N+\nu \). Aqui \( a=\lambda \), \( b=\nu \) e \( N^*=-\nu/\lambda \).</p>
<ul>
<li>Se \( \lambda>0 \) (natalidade líquida positiva): \( N^*<0 \) não tem sentido biológico, e a imigração só <i>acelera</i> o crescimento exponencial.</li>
<li>Se \( \lambda<0 \) (mortalidade supera natalidade, mas há imigração): existe \( N^*=\nu/|\lambda|>0 \) estável. A população se mantém graças à chegada de novos indivíduos (população "sumidouro", em Ecologia).</li>
</ul>
<div class="viz" data-viz="edo" data-params='{"titulo":"Imigração: N′ = λ·N + ν","eqs":{"N":"lam*N+nu"},"params":{"lam":[-1,0.5,0.05,-0.2],"nu":[0,30,1,10]},"inicial":{"N":[0,100,5,0]},"t":[0,25],"info":"Com λ negativo, N tende a ν/|λ|. Passe λ para positivo: o equilíbrio some e a população explode"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> o equilíbrio de \( y'=ay+b \) só atrai se \( a<0 \). Se \( a>0 \), qualquer desvio, por menor que seja, cresce exponencialmente. "Estar em equilíbrio" e "ser estável" são ideias diferentes.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="deSolve">library(deSolve)
k &lt;- 0.2; B &lt;- 50                              # taxa (1/dia) e limite superior (g)
cresc &lt;- function(t, y, p) list(p$k * (p$B - y))   # y' = k (B - y)
tt &lt;- seq(0, 30, by = 5)
sol &lt;- ode(c(y = 0), tt, cresc, list(k = k, B = B))
exato &lt;- B * (1 - exp(-k * tt))                # y* + (y0 - y*) e^(a t), com y* = B e a = -k
round(cbind(t = tt, numerico = sol[, "y"], exato = exato), 2)
log(10) / k                                    # tempo para atingir 90% de B (dias)
round(1 - exp(-c(1, 3, 5)), 3)                 # fração do caminho após 1, 3 e 5 constantes de tempo
# imigração com perdas: N' = -0.2 N + 10, partindo de N = 0
imig &lt;- function(t, y, p) list(p$lam * y + p$nu)
s2 &lt;- ode(c(N = 0), seq(0, 40, by = 10), imig, list(lam = -0.2, nu = 10))
round(s2[, "N"], 2)                            # tende a nu / |lam| = 50</pre>
<p>Observe que os valores numéricos coincidem com a fórmula, que 90% de \( B \) chega em 11,5 dias e que a população com imigração se aproxima de 50.</p>

<div class="quiz" data-correta="1">
  <p>Qual é o equilíbrio de \( y'=-0{,}5\,y+3 \)?</p>
  <ol><li>6</li><li>−6</li><li>1,5</li></ol>
  <div class="explica">\( y^*=-b/a=-3/(-0{,}5)=6 \). Como \( a<0 \), é estável.</div>
</div>
<div class="quiz" data-correta="2">
  <p>Em \( y'=k(B-y) \) com \( k>0 \), o que acontece se \( y(0)>B \)?</p>
  <ol><li>y cresce sem limite</li><li>y decresce e tende a B</li><li>y permanece constante</li></ol>
  <div class="explica">Se \( y>B \), então \( B-y<0 \) e \( y'<0 \): a curva desce, aproximando-se de \( B \) por cima.</div>
</div>

<div class="sintese"><ul>
<li>\( y'=ay+b \): equilíbrio \( y^*=-b/a \); solução \( y^*+(y_0-y^*)e^{at} \).</li>
<li>\( a<0 \): equilíbrio estável; constante de tempo \( \tau=1/|a| \) (63% do caminho em \( \tau \), 95% em \( 3\tau \)).</li>
<li>Crescimento limitado \( y'=k(B-y) \): sobe (ou desce) para \( B \) de modo assintótico.</li>
<li>Imigração constante desloca o equilíbrio; com \( \lambda<0 \), mantém a população.</li>
</ul></div>
`,
    },
    {
      id: '7-6',
      titulo: 'Resfriamento de Newton e difusão na célula',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Um café a 90 °C numa sala a 22 °C. Um soluto fora de uma célula, difundindo para dentro. Parecem fenômenos sem relação, mas obedecem à mesma EDO: <b>a taxa de variação é proporcional à distância até o equilíbrio</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> quando a velocidade de um processo é proporcional à <i>diferença</i> entre o estado atual e o do ambiente, a EDO é \( y'=-\kappa\,(y-y_{\text{amb}}) \) e a solução é \( y=y_{\text{amb}}+(y_0-y_{\text{amb}})e^{-\kappa t} \). A constante de tempo é \( 1/\kappa \).</p></div>

<h3>Lei do resfriamento de Newton</h3>
<p>Seja \( T(t) \) a temperatura de um corpo sem fonte interna de calor, e \( T_s \) a do ambiente (constante). A taxa de resfriamento \( dT/dt \) é proporcional à diferença \( T-T_s \):</p>
<div class="formula">\[ \frac{dT}{dt}=-k\,(T-T_s)\ \Longrightarrow\ T(t)=T_s+(T_0-T_s)\,e^{-kt}, \qquad k>0 \]</div>
<p>É a EDO da seção anterior com \( a=-k \) e \( b=kT_s \). O corpo se aproxima de \( T_s \) pelos dois lados: se \( T_0\lt T_s \) (leite que sai da geladeira), ele <i>esquenta</i>. A constante \( k \) depende das condições físicas da troca de calor (isolamento, área, circulação de ar). Simplificação: vale para diferenças moderadas de temperatura e ambiente de temperatura constante.</p>

<div class="exemplo"><h4>Quando o café chega a 60 °C?</h4>
<p>\( T_0=90 \), \( T_s=22 \), \( k=0{,}07\ \text{min}^{-1} \). Resolvendo \( 22+68e^{-0{,}07t}=60 \): \( e^{-0{,}07t}=38/68 \), logo \( t=\ln(68/38)/0{,}07\approx 8{,}3 \) min. Após 30 min: \( 22+68e^{-2{,}1}\approx 30{,}3 \) °C.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Resfriamento de Newton: T′ = −k·(T − Ts)","eqs":{"T":"-k*(T-Ts)"},"params":{"k":[0.01,0.3,0.01,0.07],"Ts":[0,40,1,22]},"inicial":{"T":[0,100,1,90]},"t":[0,60],"y":[0,105],"info":"Experimente T(0) abaixo de Ts: o corpo esquenta. Aumente k (melhor troca de calor) e o equilíbrio é atingido mais cedo"}'></div>

<h3>Difusão de um soluto para dentro da célula</h3>
<p>Uma célula de volume constante \( V \) e área de membrana \( A \) está num líquido grande, de concentração \( c_0 \) constante. Dentro, a concentração \( c(t) \) é uniforme. A <b>1ª lei de Fick</b> diz que o fluxo líquido de massa \( dm/dt \) é proporcional à área e à diferença de concentração:</p>
<div class="formula">\[ \frac{dm}{dt}=P\,A\,(c_0-c),\qquad m=V\,c \ \Longrightarrow\ \frac{dc}{dt}=\frac{P\,A}{V}\,(c_0-c) \]</div>
<p>\( P \) é a <b>permeabilidade</b> da membrana ao soluto (unidade: comprimento/tempo, por exemplo µm/s). Mesma forma do resfriamento, com \( \kappa=PA/V \). Solução: \( c(t)=c_0+(c(0)-c_0)e^{-\kappa t} \).</p>
<p><b>Consequência biológica:</b> o que manda é a razão área/volume. Para uma célula esférica de raio \( r \): \( A/V=\dfrac{4\pi r^2}{\tfrac43\pi r^3}=\dfrac3r \), então \( \kappa=3P/r \). Células pequenas equilibram-se mais rápido, e um aumento de 10 vezes no raio torna o equilíbrio 10 vezes mais lento.</p>
<div class="exemplo"><h4>Duas células</h4>
<p>\( P=2 \) µm/s. Raio 10 µm: \( \kappa=3\cdot2/10=0{,}6\ \text{s}^{-1} \), meia-vida \( \ln2/0{,}6\approx 1{,}2 \) s, 95% do equilíbrio em \( \ln20/0{,}6\approx 5{,}0 \) s. Raio 100 µm: \( \kappa=0{,}06\ \text{s}^{-1} \) e 95% em cerca de 50 s.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Difusão para dentro da célula: c′ = (3P/r)·(c0 − c)","eqs":{"c":"(3*P/r)*(c0-c)"},"params":{"r":[2,100,1,10],"P":[0.5,10,0.5,2],"c0":[1,10,0.5,5]},"inicial":{"c":[0,10,0.5,0]},"t":[0,30],"y":[0,10.5],"xl":"t (s)","yl":"concentração","info":"r em µm, P em µm/s, tempo em s. Aumente o raio r: a célula leva muito mais tempo para se equilibrar"}'></div>
<div class="atencao"><p><b>Simplificação:</b> a difusão real atravessa membranas por canais e transportadores e a concentração interna não é perfeitamente uniforme. O modelo é uma aproximação grosseira, útil para ordem de grandeza e para entender o papel de \( A/V \).</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="deSolve">library(deSolve)
T0 &lt;- 90; Ts &lt;- 22; k &lt;- 0.07                  # °C, °C, 1/min
resf &lt;- function(t, y, p) list(-p$k * (y - p$Ts))   # T' = -k (T - Ts)
sol &lt;- ode(c(T = T0), c(0, 10, 30), resf, list(k = k, Ts = Ts))
round(sol[, "T"], 2)                            # numérico em t = 0, 10, 30
round(Ts + (T0 - Ts) * exp(-k * c(0, 10, 30)), 2)   # fórmula
log((T0 - Ts) / (60 - Ts)) / k                  # minutos até 60 °C
# difusão: tempo para chegar a 95% do equilíbrio, por tamanho de célula
P &lt;- 2                                          # permeabilidade (µm/s)
r &lt;- c(5, 10, 50, 100)                          # raio da célula esférica (µm)
kappa &lt;- 3 * P / r                              # kappa = P*A/V = 3P/r (1/s)
data.frame(raio = r, kappa = kappa, meia_vida = log(2) / kappa, t95 = log(20) / kappa)</pre>
<p>Observe que numérico e fórmula coincidem, que o café leva cerca de 8,3 min para chegar a 60 °C, e que o tempo de equilíbrio da célula cresce proporcionalmente ao raio.</p>

<div class="quiz" data-correta="2">
  <p>Um corpo a 80 °C esfria numa sala a 20 °C e leva 10 min para chegar a 50 °C. Qual é \( k \)?</p>
  <ol><li>0,035 min⁻¹</li><li>0,069 min⁻¹</li><li>0,5 min⁻¹</li></ol>
  <div class="explica">\( 20+60e^{-10k}=50\Rightarrow e^{-10k}=0{,}5\Rightarrow k=\ln2/10\approx0{,}069 \). A diferença de temperatura caiu pela metade em 10 min (meia-vida de 10 min).</div>
</div>
<div class="quiz" data-correta="3">
  <p>Duas células esféricas têm a mesma permeabilidade. A segunda tem o triplo do raio da primeira. O tempo de equilíbrio da segunda é...</p>
  <ol><li>o mesmo</li><li>9 vezes maior</li><li>3 vezes maior</li></ol>
  <div class="explica">\( \kappa=3P/r \): triplicar \( r \) divide \( \kappa \) por 3, e o tempo característico \( 1/\kappa \) triplica. (Seria 9 vezes se dependesse da área, mas o que importa é a razão área/volume.)</div>
</div>

<div class="sintese"><ul>
<li>Taxa proporcional à diferença até o ambiente: \( y'=-\kappa(y-y_{\text{amb}}) \), \( y=y_{\text{amb}}+(y_0-y_{\text{amb}})e^{-\kappa t} \).</li>
<li>Resfriamento de Newton: \( \kappa=k \), determinado pela troca de calor. Difusão em célula: \( \kappa=PA/V \).</li>
<li>Em células esféricas \( \kappa=3P/r \): quanto menor a célula, mais rápida a difusão.</li>
</ul></div>
`,
    },
    {
      id: '7-7',
      titulo: 'EDOs não lineares: a equação logística',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>A exponencial \( N'=rN \) prevê uma população que cresce para sempre. Nenhum ambiente aguenta isso: falta comida, espaço, abrigo. Como colocar um freio no modelo, de modo que o crescimento desacelere sozinho quando a população se aproxima do limite?</p>

<div class="ideia"><p><b>Ideia central:</b> faça a taxa <i>por indivíduo</i> cair linearmente com o tamanho da população: \( \dfrac{1}{N}\dfrac{dN}{dt}=r\left(1-\dfrac NK\right) \). Resulta na <b>equação logística</b> \( N'=rN(1-N/K) \). Ela é <b>não linear</b> (tem \( N^2 \)) e produz uma curva em S.</p></div>

<h3>O modelo</h3>
<div class="formula">\[ \frac{dN}{dt}=r\,N\left(1-\frac{N}{K}\right) \]</div>
<ul>
<li>\( r>0 \): taxa de crescimento <b>intrínseca</b> (por indivíduo, quando \( N\approx0 \) e há fartura).</li>
<li>\( K>0 \): <b>capacidade de suporte</b>, o tamanho que o ambiente sustenta.</li>
<li>Quando \( N\ll K \): \( N'\approx rN \) (exponencial). Quando \( N\to K \): \( N'\to0 \).</li>
</ul>
<p>(Verhulst a propôs em 1838. Outra forma comum é \( y'=\lambda y(B-y) \), idêntica com \( B=K \) e \( \lambda=r/K \).)</p>

<h3>Equilíbrios e estabilidade, lendo o gráfico de \( N' \) contra \( N \)</h3>
<p>Os equilíbrios resolvem \( N'=0 \): \( N=0 \) e \( N=K \). Para saber qual atrai, olhe o sinal de \( N' \) entre eles. É uma parábola voltada para baixo:</p>
<ul>
<li>Entre 0 e \( K \): \( N'>0 \), a população <b>sobe</b>. Perto de 0 ela se afasta de 0: <b>\( N=0 \) é instável</b>.</li>
<li>Acima de \( K \): \( N'<0 \), a população <b>desce</b>. <b>\( N=K \) é estável</b>.</li>
<li>O topo da parábola está em \( N=K/2 \), onde a taxa é máxima: \( N'_{\max}=rK/4 \). Esse é o <b>ponto de inflexão</b> da curva em S, o momento de crescimento mais rápido.</li>
</ul>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Taxa de crescimento dN/dt em função de N","expr":"r*x*(1-x/K)","params":{"r":[0.1,2,0.05,0.5],"K":[20,200,10,100]},"x":[0,210],"xl":"N","yl":"dN/dt","info":"A parábola corta o eixo em N = 0 e N = K. O máximo, r·K/4, ocorre em N = K/2"}'></div>

<h3>A solução</h3>
<div class="formula">\[ N(t)=\frac{K}{1+\dfrac{K-N_0}{N_0}\,e^{-rt}}\qquad t_{\text{inflexão}}=\frac1r\ln\!\left(\frac{K-N_0}{N_0}\right) \]</div>
<p>(O tempo de inflexão só é positivo se \( N_0\lt K/2 \).) Qualquer \( N_0>0 \) leva a \( N\to K \); \( N_0=0 \) fica em 0.</p>
<div class="exemplo"><h4>Uma cultura em frasco</h4>
<p>\( K=1000 \), \( r=0{,}5\ \text{h}^{-1} \), \( N_0=10 \). Inflexão: \( t=\ln(99)/0{,}5\approx 9{,}2 \) h, quando \( N=500 \). Taxa máxima: \( rK/4=125 \) células/h. Em \( t=12 \) h: \( N=1000/(1+99e^{-6})\approx 803 \).</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Crescimento logístico: N′ = r·N·(1 − N/K)","eqs":{"N":"r*N*(1-N/K)"},"params":{"r":[0.1,2,0.05,0.5],"K":[200,2000,50,1000]},"inicial":{"N":[0,2500,10,10]},"t":[0,30],"info":"Comece com N(0) acima de K: a população desce até K. Com N(0) = 0 nada acontece (equilíbrio instável)"}'></div>

<h3>Forma geral: dois equilíbrios</h3>
<p>Toda EDO quadrática \( y'=a(y-A)(y-B) \) com \( A\ne B \) reais tem equilíbrios \( A \) e \( B \), e sua solução é uma logística deslocada e reescalada entre esses dois níveis. A logística é o caso \( A=0 \), \( B=K \), \( a=-r/K \). Um dos equilíbrios atrai e o outro repele, conforme o sinal de \( a \).</p>
<div class="atencao"><p><b>Pegadinha:</b> a logística ajusta bem protozoários e bactérias em laboratório, mas fracassa em muitas populações naturais (defasagens, ambiente variável, estrutura etária). É um modelo conceitual, não uma lei.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="deSolve">library(deSolve)
r &lt;- 0.5; K &lt;- 1000; N0 &lt;- 10
logis &lt;- function(t, y, p) list(p$r * y * (1 - y / p$K))   # N' = r N (1 - N/K)
tt &lt;- seq(0, 20, by = 2)
sol &lt;- ode(c(N = N0), tt, logis, list(r = r, K = K))
exato &lt;- K / (1 + (K - N0) / N0 * exp(-r * tt))               # fórmula da logística
round(cbind(t = tt, numerico = sol[, "N"], exato = exato), 1)
log((K - N0) / N0) / r                          # instante da inflexão (N = K/2)
r * K / 4                                       # taxa máxima de crescimento
fino &lt;- ode(c(N = N0), seq(0, 20, by = 0.01), logis, list(r = r, K = K))
dN &lt;- diff(fino[, "N"]) / 0.01                  # derivada numérica de N(t)
fino[which.max(dN), "time"]                     # instante em que a taxa é máxima
plot(fino[, "time"], fino[, "N"], type = "l", xlab = "t (h)", ylab = "N")
abline(h = c(K / 2, K), lty = 2)                # K/2 e K</pre>
<p>Observe que a curva é um S, que o instante de taxa máxima calculado numericamente (cerca de 9,2 h) bate com a fórmula, e que nesse instante \( N=K/2 \).</p>

<div class="quiz" data-correta="2">
  <p>Na logística com \( K=200 \) e \( r=0{,}8 \), em que tamanho a população cresce mais depressa e qual é essa taxa?</p>
  <ol><li>N = 200; taxa 160</li><li>N = 100; taxa 40</li><li>N = 100; taxa 80</li></ol>
  <div class="explica">Máximo em \( N=K/2=100 \), com \( N'=rK/4=0{,}8\cdot200/4=40 \).</div>
</div>
<div class="quiz" data-correta="3">
  <p>O equilíbrio \( N=0 \) da logística é...</p>
  <ol><li>estável, pois a população some</li><li>estável, pois \( N'=0 \)</li><li>instável: qualquer \( N_0>0 \) pequeno cresce</li></ol>
  <div class="explica">Perto de 0, \( N'\approx rN>0 \): o desvio cresce. Estável é o equilíbrio \( N=K \).</div>
</div>

<div class="sintese"><ul>
<li>Logística: \( N'=rN(1-N/K) \); taxa por indivíduo cai linearmente com \( N \).</li>
<li>Equilíbrios: \( N=0 \) (instável) e \( N=K \) (estável). Taxa máxima \( rK/4 \) em \( N=K/2 \) (inflexão).</li>
<li>Solução em S: \( N=K/\big(1+\tfrac{K-N_0}{N_0}e^{-rt}\big) \).</li>
<li>Modelo conceitual; ajusta bem em laboratório, mal em muitas populações reais.</li>
</ul></div>
`,
    },
    {
      id: '7-8',
      titulo: 'Mesma forma, três fenômenos: infecção, reação de 2ª ordem e autocatálise',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Uma doença se espalha por um rebanho. Duas substâncias reagem ao se encontrar. Uma enzima ativa a produção de mais enzima. Em todos os três casos, o ritmo depende de um <b>encontro</b> entre duas coisas, e encontros são proporcionais ao <b>produto</b> das quantidades. Daí a EDO quadrática.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>lei da ação das massas</b> (mass action): a taxa de encontros entre duas populações de tamanhos \( u \) e \( w \) é proporcional a \( u\cdot w \). Isso introduz o produto, que é o que torna a EDO não linear.</p></div>

<h3>1. Propagação de uma infecção (sem recuperação)</h3>
<p>Um infectado é introduzido num grupo de \( n \) suscetíveis. Seja \( x \) o número de suscetíveis e \( y \) o de infectados, com \( x+y=n+1 \) sempre (ninguém sai nem entra, e quem se infecta permanece infectado). Contatos entre suscetíveis e infectados ocorrem a uma taxa proporcional a \( x\,y \):</p>
<div class="formula">\[ \frac{dy}{dt}=\beta\,x\,y=\beta\,y\,(n+1-y) \;\Rightarrow\; y(t)=\frac{n+1}{1+n\,e^{-\beta(n+1)t}}, \quad y(0)=1 \]</div>
<p>É a logística, com capacidade de suporte \( n+1 \) e taxa \( r=\beta(n+1) \). Inflexão em \( t=\ln(n)/\big(\beta(n+1)\big) \), quando metade do grupo está infectada. \( \beta \) é a <b>taxa de infecção específica</b>.</p>
<div class="exemplo"><h4>Um lote de 500 animais</h4>
<p>\( n+1=500 \), \( \beta=0{,}004 \) por animal por dia, um infectado em \( t=0 \). Então \( r=2\ \text{dia}^{-1} \) e \( y(t)=500/(1+499e^{-2t}) \). Inflexão: \( \ln499/2\approx3{,}1 \) dias. Em \( t=5 \) dias já há cerca de 489 infectados. A epidemia é lenta no começo (poucos infectados para espalhar), explosiva no meio e esgota os suscetíveis no fim.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Infecção sem recuperação: y′ = β·y·(N − y)","eqs":{"y":"beta*y*(N-y)"},"params":{"beta":[0.001,0.01,0.0005,0.004],"N":[100,1000,50,500]},"inicial":{"y":[1,50,1,1]},"t":[0,12],"y":[0,1050],"info":"N = n + 1 = tamanho do grupo. Mais infectados iniciais ou β maior antecipam o pico da curva em S"}'></div>

<h3>2. Cinética química de 2ª ordem</h3>
<p>Na reação \( A+B\to \) produtos, uma molécula de cada tipo é consumida por reação. Se \( A \) e \( B \) são as concentrações iniciais (com \( A\ne B \)) e \( x(t) \) é o que já reagiu, restam \( A-x \) e \( B-x \). Colisões são proporcionais ao produto:</p>
<div class="formula">\[ \frac{dx}{dt}=r\,(A-x)(B-x),\quad x(0)=0 \;\Rightarrow\; x(t)=\frac{AB\left(e^{(B-A)rt}-1\right)}{B\,e^{(B-A)rt}-A} \]</div>
<p>\( r \) é a constante de velocidade (unidade: litro/(mol·tempo)), constante se a temperatura for. Quando \( t\to\infty \), \( x\to\min(A,B) \): o reagente em falta se esgota. Diferente da infecção, <b>aqui não há curva em S</b>: a velocidade é máxima no instante inicial (\( rAB \)) e só diminui, porque ambos os fatores começam grandes.</p>
<div class="exemplo"><h4>Números</h4>
<p>\( A=0{,}4 \) mol/L, \( B=1{,}0 \) mol/L, \( r=0{,}3 \) L/(mol·min). Velocidade inicial \( rAB=0{,}12 \) mol/(L·min). O expoente é \( (B-A)r=0{,}18\ \text{min}^{-1} \). Em \( t=10 \) min: \( x\approx0{,}36 \) mol/L, quase 90% do reagente limitante \( A \) já consumido.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Reação de 2ª ordem: x′ = r·(A − x)·(B − x)","eqs":{"x":"r*(A-x)*(B-x)"},"params":{"r":[0.05,1,0.05,0.3],"A":[0.1,2,0.1,0.4],"B":[0.1,2,0.1,1]},"inicial":{"x":0},"t":[0,30],"info":"x tende ao menor entre A e B. Faça A = B quase igual: a reação desacelera muito (a fórmula acima exige A ≠ B)"}'></div>

<h3>3. Autocatálise</h3>
<p>Em uma reação autocatalítica, o produto catalisa a própria formação. Exemplo: o tripsinogênio vira tripsina, mas a conversão só decola na presença de um pouco de tripsina. Seja \( s \) a concentração inicial da enzima (a "semente"), \( y(t) \) a quantidade adicional formada, e \( B \) o tripsinogênio inicial. A velocidade é proporcional ao catalisador presente (\( s+y \)) e ao substrato restante (\( B-y \)):</p>
<div class="formula">\[ \frac{dy}{dt}=r\,(s+y)(B-y)\;\Rightarrow\; y(t)=\frac{B+s}{1+\dfrac Bs\,e^{-r(B+s)t}}-s,\quad y(0)=0 \]</div>
<p>Agora há <b>curva em S</b> e uma <b>fase de latência</b>: no início há pouco catalisador (\( s \) pequeno), a reação mal anda; depois o produto acelera a si mesmo; no fim falta substrato. O instante em que \( y=B/2 \) é \( t_{50}=\dfrac{\ln\big((B+2s)/s\big)}{r\,(B+s)} \): quanto menor a semente, maior a latência.</p>
<p><b>Caso extremo:</b> se \( s=0 \), então \( y=0 \) é um equilíbrio e nada acontece. Sem o catalisador inicial, a reação nunca parte.</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"Autocatálise: y′ = r·(s + y)·(B − y)","eqs":{"y":"r*(s+y)*(B-y)"},"params":{"r":[0.2,4,0.1,2],"B":[0.5,2,0.1,1],"s":[0.001,0.3,0.001,0.02]},"inicial":{"y":0},"t":[0,12],"info":"Reduza a semente s: a fase de latência aumenta, mas a curva tem sempre a mesma forma de S, só deslocada no tempo"}'></div>

<table>
<tr><th>Fenômeno</th><th>EDO</th><th>Forma da curva</th><th>Por que</th></tr>
<tr><td>Infecção sem recuperação</td><td>\( y'=\beta y(N-y) \)</td><td>S (logística)</td><td>começa com poucos infectados</td></tr>
<tr><td>2ª ordem \( A+B \)</td><td>\( x'=r(A-x)(B-x) \)</td><td>côncava, sem S</td><td>começa com muito reagente</td></tr>
<tr><td>Autocatálise</td><td>\( y'=r(s+y)(B-y) \)</td><td>S, com latência</td><td>começa com pouco catalisador</td></tr>
</table>

<h3>Agora em R</h3>
<p>Comparamos as fórmulas fechadas com a solução numérica das três equações e calculamos os tempos característicos.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
um &lt;- function(f, y0, tt, p) ode(c(y = y0), tt, function(t, y, p) list(f(y, p)), p)[, "y"]
# 1. infecção: y' = beta y (N - y), y(0) = 1
beta &lt;- 0.004; N &lt;- 500; tt &lt;- c(0, 2, 3.1, 5)
y1 &lt;- um(function(y, p) p$beta * y * (p$N - y), 1, tt, list(beta = beta, N = N))
cbind(t = tt, numerico = y1, exato = N / (1 + (N - 1) * exp(-beta * N * tt)))
log(N - 1) / (beta * N)                          # instante da inflexão (dias)
# 2. 2a ordem: x' = r (A - x)(B - x), x(0) = 0
A &lt;- 0.4; B &lt;- 1; r &lt;- 0.3
x2 &lt;- um(function(y, p) p$r * (p$A - y) * (p$B - y), 0, c(0, 10), list(r = r, A = A, B = B))
c(numerico = x2[2], exato = A * B * (exp((B - A) * r * 10) - 1) / (B * exp((B - A) * r * 10) - A))
# 3. autocatálise: tempo para y = B/2 conforme a semente s
t50 &lt;- function(s, B = 1, r = 2) log((B + 2 * s) / s) / (r * (B + s))
round(sapply(c(0.1, 0.01, 0.001), t50), 2)       # latência cresce quando a semente diminui</pre>
<p>Observe: numérico e exato coincidem nos três casos; a inflexão da infecção ocorre perto de 3,1 dias; e cada vez que a semente é dividida por 10, o tempo até a metade aumenta cerca de 1,16 unidade (aproximadamente \( \ln10/(rB) \)).</p>

<div class="quiz" data-correta="1">
  <p>Na autocatálise \( y'=r(s+y)(B-y) \), o que acontece quando \( s=0 \) e \( y(0)=0 \)?</p>
  <ol><li>Nada: \( y=0 \) é um equilíbrio e a reação nunca começa</li><li>A reação é instantânea</li><li>Ocorre como uma reação de 2ª ordem</li></ol>
  <div class="explica">Com \( s=0 \) e \( y=0 \), \( y'=r\cdot0\cdot B=0 \). Sem catalisador inicial, o sistema fica no equilíbrio.</div>
</div>
<div class="quiz" data-correta="2">
  <p>Qual destas curvas começa com a velocidade máxima?</p>
  <ol><li>Infecção \( y'=\beta y(N-y) \) com \( y(0)=1 \)</li><li>Reação \( x'=r(A-x)(B-x) \) com \( x(0)=0 \)</li><li>Autocatálise com semente pequena</li></ol>
  <div class="explica">Na de 2ª ordem os dois fatores \( (A-x) \) e \( (B-x) \) são máximos em \( x=0 \). Nas outras duas, um fator é pequeno no início (poucos infectados; pouco catalisador).</div>
</div>

<div class="sintese"><ul>
<li>Ação das massas: encontros ∝ produto das quantidades ⇒ EDO quadrática.</li>
<li>Infecção sem recuperação: logística com \( K=n+1 \) e \( r=\beta(n+1) \).</li>
<li>Reação de 2ª ordem: \( x\to\min(A,B) \), sem S. Autocatálise: S com latência que depende da semente.</li>
</ul></div>
`,
    },
    {
      id: '7-9',
      titulo: 'Crescimento ontogênico: von Bertalanffy',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Filhotes crescem depressa e depois estabilizam num tamanho adulto, mas a curva de crescimento de um peixe não tem a mesma cara da de uma cultura de bactérias. Existe uma teoria, de Ludwig von Bertalanffy, que explica a forma da curva a partir do <b>metabolismo</b> do animal.</p>

<div class="ideia"><p><b>Ideia central:</b> o crescimento é o saldo entre <b>construção</b> (anabolismo) e <b>degradação</b> (catabolismo) dos tecidos: \( W'=\eta\,W^{m}-\kappa\,W^{n} \). Como a construção depende de uma <i>superfície</i> (absorção de nutrientes, respiração) e a degradação do <i>volume</i> inteiro, o animal para de crescer quando os dois se igualam.</p></div>

<h3>Primeiro: uma célula que cresce pela superfície</h3>
<p>Seja \( W \) a massa de uma célula. Se ela absorve nutrientes pela superfície e a forma não muda (isometria), a área \( S \) cresce como o quadrado de um comprimento \( L \), e a massa como o cubo: \( S\propto L^2 \) e \( W\propto L^3 \), logo \( S\propto W^{2/3} \). Então</p>
<div class="formula">\[ \frac{dW}{dt}=k\,W^{2/3}\ \Longrightarrow\ W(t)=\left(W_0^{1/3}+\frac{k}{3}\,t\right)^{3} \]</div>
<p><b>Como resolver (truque útil):</b> faça \( u=W^{1/3} \). Pela regra da cadeia, \( u'=\tfrac13W^{-2/3}W'=\tfrac13k \), constante! Logo \( u \) é uma reta no tempo e \( W=u^3 \) é um polinômio cúbico. Esse crescimento não tem limite (só é válido por um tempo limitado, até a célula se dividir).</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"Célula crescendo pela superfície: W′ = k·W^(2/3)","eqs":{"W":"k*W^(2/3)"},"params":{"k":[0.05,1,0.05,0.3]},"inicial":{"W":[0.1,5,0.1,1]},"t":[0,30],"info":"Crescimento cúbico no tempo: mais lento que a exponencial, e sem teto"}'></div>

<h3>Segundo: o animal inteiro</h3>
<p>Von Bertalanffy propôs, para a massa corporal \( W \):</p>
<div class="formula">\[ \frac{dW}{dt}=\eta\,W^{m}-\kappa\,W \qquad(\text{anabolismo}\ \propto W^{m};\ \text{catabolismo}\ \propto W,\ 0\lt m<1) \]</div>
<p>\( \eta \) e \( \kappa \) são as constantes de anabolismo e catabolismo. O expoente \( m \) vem do que se mede para a dependência do metabolismo basal da massa: \( m=2/3 \) (regra da superfície) ou \( m=3/4 \) (lei de Kleiber, apoiada por dados em mamíferos, aves, peixes e plantas, por West e colaboradores).</p>
<p><b>Mesmo truque:</b> com \( u=W^{1-m} \), a EDO vira linear: \( u'=(1-m)(\eta-\kappa u) \), a de crescimento limitado (seção 7-5)! Logo</p>
<div class="formula">\[ W(t)=\left[\frac{\eta}{\kappa}-\left(\frac{\eta}{\kappa}-W_0^{\,1-m}\right)e^{-(1-m)\kappa t}\right]^{\frac1{1-m}},\qquad W_\infty=\left(\frac{\eta}{\kappa}\right)^{\frac1{1-m}} \]</div>
<p>O tamanho adulto é o equilíbrio em que anabolismo = catabolismo. Com \( m=2/3 \): \( W_\infty=(\eta/\kappa)^3 \); com \( m=3/4 \): \( W_\infty=(\eta/\kappa)^4 \).</p>
<div class="exemplo"><h4>Um peixe de aquário</h4>
<p>\( m=2/3 \), \( \eta=0{,}9 \), \( \kappa=0{,}3\ \text{dia}^{-1} \), \( W_0=1 \) g. Massa adulta \( W_\infty=(0{,}9/0{,}3)^3=27 \) g. Aqui \( u=W^{1/3} \) vai de 1 a 3 com \( u(t)=3-2e^{-0{,}1t} \). Em \( t=20 \) dias: \( u=2{,}73 \) e \( W=2{,}73^3\approx20{,}3 \) g. Os números são ilustrativos.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"von Bertalanffy: W′ = η·W^m − κ·W","eqs":{"W":"eta*W^m-kappa*W"},"params":{"eta":[0.3,2,0.05,0.9],"kappa":[0.1,1,0.05,0.3],"m":[0.5,0.9,0.01,0.667]},"inicial":{"W":[0.1,40,0.1,1]},"t":[0,60],"info":"O platô é W∞ = (η/κ)^(1/(1−m)). Mudar m com η/κ fixo muda muito o tamanho adulto; comece acima de W∞ e a massa desce"}'></div>

<h3>A curva universal</h3>
<p>Para \( m=3/4 \), escrevendo \( \eta=a \) e \( \kappa=a/M^{1/4} \) (com \( M \) a massa adulta), a EDO fica \( W'=aW^{3/4}\big(1-(W/M)^{1/4}\big) \). A quantidade \( R=1-(W/M)^{1/4} \) satisfaz \( R(t)=R(0)e^{-at/(4M^{1/4})} \): decai exponencialmente. Reescalando massa e tempo, as curvas de animais de 1 g a 1000 kg <b>colapsam em uma só</b>, \( r=1-e^{-\tau} \). É o resultado de West, Brown e Enquist (2001).</p>
<div class="atencao"><p><b>Pegadinha:</b> o expoente \( m \) é <i>empírico</i>, e o modelo de von Bertalanffy não tem a fase inicial lenta da logística: a curva é mais rápida logo no começo e desacelera até o teto. Isso descreve bem muitos animais, mas deve ser conferido com dados de cada espécie.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="deSolve">library(deSolve)
eta &lt;- 0.9; kappa &lt;- 0.3; m &lt;- 2/3; W0 &lt;- 1       # parâmetros do peixe de aquário
bert &lt;- function(t, y, p) list(p$eta * y^p$m - p$kappa * y)   # W' = eta W^m - kappa W
tt &lt;- c(0, 10, 20, 40, 80)
sol &lt;- ode(c(W = W0), tt, bert, list(eta = eta, kappa = kappa, m = m))
u &lt;- eta / kappa - (eta / kappa - W0^(1 - m)) * exp(-(1 - m) * kappa * tt)
round(cbind(t = tt, numerico = sol[, "W"], exato = u^(1 / (1 - m))), 2)
(eta / kappa)^(1 / (1 - m))                    # massa adulta W_inf = 27 g
# tempo para chegar a 95% da massa adulta
Winf &lt;- (eta / kappa)^(1 / (1 - m))
log((eta / kappa - W0^(1 - m)) / (eta / kappa - (0.95 * Winf)^(1 - m))) / ((1 - m) * kappa)
# crescimento da célula pela superfície: W = (W0^(1/3) + k t / 3)^3
k &lt;- 0.3
(1 + k * 30 / 3)^3                             # massa em t = 30 (W0 = 1)</pre>
<p>Observe que a solução numérica concorda com a fórmula, que a massa se aproxima de 27 g (95% por volta de 37 dias) e que a célula cresce sem teto (64 vezes a massa inicial em 30 unidades de tempo).</p>

<div class="quiz" data-correta="3">
  <p>Em \( W'=\eta W^{3/4}-\kappa W \), a massa adulta é...</p>
  <ol><li>\( \eta/\kappa \)</li><li>\( (\eta/\kappa)^3 \)</li><li>\( (\eta/\kappa)^4 \)</li></ol>
  <div class="explica">No equilíbrio, \( \eta W^{3/4}=\kappa W \Rightarrow W^{1/4}=\eta/\kappa \Rightarrow W=(\eta/\kappa)^4 \). Em geral, \( W_\infty=(\eta/\kappa)^{1/(1-m)} \).</div>
</div>
<div class="quiz" data-correta="1">
  <p>Por que \( S\propto W^{2/3} \) para uma célula de forma constante?</p>
  <ol><li>A área varia com o quadrado de um comprimento e a massa com o cubo</li><li>A massa varia com a raiz da área</li><li>É uma convenção sem justificativa</li></ol>
  <div class="explica">\( S\propto L^2 \) e \( W\propto L^3 \Rightarrow L\propto W^{1/3}\Rightarrow S\propto W^{2/3} \). Vale se a forma não muda (isometria).</div>
</div>

<div class="sintese"><ul>
<li>Célula que cresce pela superfície: \( W'=kW^{2/3} \), crescimento cúbico, sem teto.</li>
<li>Animal: \( W'=\eta W^m-\kappa W \). Com \( u=W^{1-m} \) a EDO vira linear e dá \( W_\infty=(\eta/\kappa)^{1/(1-m)} \).</li>
<li>\( m=2/3 \) (superfície) ou \( 3/4 \) (Kleiber). Reescalando, os animais colapsam numa curva universal.</li>
</ul></div>
`,
    },
    {
      id: '7-10',
      titulo: 'Lei alométrica: crescer em proporções diferentes',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Num bebê, a cabeça é enorme em relação ao corpo; num adulto, é proporcionalmente bem menor. Os olhos crescem ainda menos que a cabeça. Cada parte cresce em um ritmo próprio. A <b>alometria</b> estuda como o tamanho de uma parte se relaciona com o de outra, e a matemática é uma EDO simples.</p>

<div class="ideia"><p><b>Ideia central:</b> compare partes pela <b>taxa de crescimento relativa</b> (a específica, da seção 7-4), não pela absoluta. A <b>lei alométrica</b> diz que as taxas relativas de duas partes são proporcionais; eliminando o tempo, resulta numa <b>potência</b>: \( y=c\,x^{k} \).</p></div>

<h3>Da EDO à potência</h3>
<p>Sejam \( x(t) \) e \( y(t) \) os tamanhos de duas partes do mesmo indivíduo (comprimentos, volumes ou massas). Dizemos que \( x \) cresce mais devagar que \( y \) se \( \dfrac1x\dfrac{dx}{dt}<\dfrac1y\dfrac{dy}{dt} \). Muitos dados apoiam que essas taxas relativas são proporcionais:</p>
<div class="formula">\[ \frac1y\frac{dy}{dt}=k\,\frac1x\frac{dx}{dt}\qquad(k>0\ \text{depende só do par de partes}) \]</div>
<p>Multiplicando por \( dt \), temos \( \dfrac{dy}{y}=k\dfrac{dx}{x} \): o tempo sumiu. Integrando os dois lados:</p>
<div class="formula">\[ \ln y=k\ln x+C\ \Longleftrightarrow\ y=c\,x^{k},\quad c=e^{C} \]</div>
<p>Três formas equivalentes: a EDO \( \dfrac{dy}{dx}=k\dfrac yx \); a <b>potência</b> \( y=cx^k \); e a <b>reta em escala log-log</b> \( \ln y=\ln c+k\ln x \), de inclinação \( k \).</p>

<h3>Como interpretar o expoente \( k \)</h3>
<table>
<tr><th>\( k \)</th><th>Nome</th><th>Leitura</th></tr>
<tr><td>\( k=1 \)</td><td>isometria</td><td>as duas partes mantêm a proporção ao crescer</td></tr>
<tr><td>\( k>1 \)</td><td>alometria positiva</td><td>\( y \) cresce, em termos relativos, mais depressa que \( x \)</td></tr>
<tr><td>\( 0\lt k<1 \)</td><td>alometria negativa</td><td>\( y \) cresce, em termos relativos, mais devagar que \( x \)</td></tr>
</table>
<p>O expoente é também uma <b>elasticidade</b>: \( \dfrac xy\dfrac{dy}{dx}=k \) para todo \( x \). Se \( x \) aumenta 1%, \( y \) aumenta \( k\% \) (aproximadamente). Se \( x \) é multiplicado por 10, \( y \) é multiplicado por \( 10^k \).</p>
<div class="atencao"><p><b>Pegadinha:</b> a lei alométrica <i>não</i> fala em velocidade de crescimento. O tempo foi eliminado. Cada parte pode crescer no tempo de modo exponencial, logístico ou outro, e a relação entre elas continua sendo \( y=cx^k \).</p></div>

<p>Escolha a escala "log-log" no visual: a potência vira reta. A elasticidade impressa embaixo é igual a \( k \) em qualquer ponto.</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Lei alométrica: y = c·x^k","expr":"c*x^k","params":{"c":[0.5,5,0.1,2],"k":[0.2,2.5,0.05,0.75]},"x":[0.1,100],"derivada":10,"escalas":true,"xl":"x","yl":"y","info":"Em escala log-log o gráfico é uma reta de inclinação k. A elasticidade x·y′/y é constante e igual a k"}'></div>

<div class="exemplo"><h4>Cérebro e corpo de mamíferos</h4>
<p>Com \( k\approx0{,}75 \): um animal 10 vezes mais pesado tem cérebro \( 10^{0{,}75}\approx5{,}6 \) vezes maior (e não 10). Um animal 1000 vezes mais pesado: \( 1000^{0{,}75}\approx178 \) vezes. O cérebro cresce mais devagar que o corpo (alometria negativa), por isso animais grandes têm cérebro <i>proporcionalmente</i> menor.</p></div>

<h3>Agora em R</h3>
<p>Para estimar \( k \) a partir de dados, usamos o fato de que \( \ln y=\ln c+k\ln x \) é uma reta: ajustamos regressão linear nos logaritmos. O conjunto <code>Animals</code> (pacote <code>MASS</code>) traz massa corporal (kg) e cerebral (g) de 28 espécies. Excluímos três dinossauros, que são extintos e têm massas estimadas, para ajustar só os mamíferos.</p>
<pre class="r" data-pacotes="MASS">library(MASS)
dados &lt;- Animals[!rownames(Animals) %in% c("Dipliodocus", "Triceratops", "Brachiosaurus"), ]
plot(dados$body, dados$brain, log = "xy",
     xlab = "massa corporal (kg)", ylab = "massa do cérebro (g)")
ajuste &lt;- lm(log(brain) ~ log(body), data = dados)  # ln y = ln c + k ln x
coef(ajuste)                                         # intercepto = ln c; inclinação = k
exp(coef(ajuste)[1])                                 # c
confint(ajuste)["log(body)", ]                       # intervalo de confiança de 95% para k
10^coef(ajuste)[2]                                   # fator no cérebro se o corpo fica 10x maior
curve(exp(coef(ajuste)[1]) * x^coef(ajuste)[2], add = TRUE, col = "red", lwd = 2)</pre>
<p>Observe que a inclinação estimada fica perto de 0,75 (com intervalo de confiança de cerca de 0,66 a 0,85) e que os pontos se alinham ao longo da reta em escala log-log. Simplificações: o ajuste em logaritmos supõe erro multiplicativo e ignora que espécies aparentadas não são observações independentes.</p>

<div class="quiz" data-correta="2">
  <p>Se \( y=3x^{0{,}5} \) e \( x \) é multiplicado por 16, \( y \) é multiplicado por...</p>
  <ol><li>8</li><li>4</li><li>16</li></ol>
  <div class="explica">\( 16^{0{,}5}=4 \). O fator só depende do expoente \( k \), não de \( c \).</div>
</div>
<div class="quiz" data-correta="1">
  <p>Num gráfico log-log, os pontos de duas medidas de um organismo formam uma reta de inclinação 1,3. Isso significa que...</p>
  <ol><li>y cresce relativamente mais que x (alometria positiva)</li><li>y cresce mais devagar que x</li><li>y e x são isométricos</li></ol>
  <div class="explica">\( k=1{,}3>1 \): para cada 1% de aumento em \( x \), \( y \) aumenta cerca de 1,3%.</div>
</div>

<div class="sintese"><ul>
<li>Lei alométrica: taxas relativas proporcionais, \( \dfrac{y'}{y}=k\dfrac{x'}{x} \), eliminando o tempo dá \( y=cx^k \).</li>
<li>\( k \) é uma elasticidade constante; \( k=1 \) isometria, \( k>1 \) positiva, \( k<1 \) negativa.</li>
<li>Em log-log vira reta de inclinação \( k \): estima-se por regressão de \( \ln y \) em \( \ln x \).</li>
</ul></div>
`,
    },
    {
      id: '7-11',
      titulo: 'Sistemas lineares de duas equações: autovalores e plano de fase',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Duas grandezas que se influenciam: a concentração de um fármaco no sangue e no tecido, a temperatura de dois cômodos ligados, duas espécies em interação. A taxa de variação de cada uma depende de <b>ambas</b>. Isso cria laços de retroalimentação (<i>feedback</i>): o que muda \( x \) muda \( y \), que volta a mudar \( x \).</p>

<div class="ideia"><p><b>Ideia central:</b> o sistema linear \( x'=ax+by,\ y'=cx+dy \) é resolvido com funções-teste exponenciais \( e^{\lambda t} \). Os valores de \( \lambda \) (autovalores) saem de uma equação do 2º grau, e <b>o sinal deles decide o destino do sistema</b>: convergir à origem, divergir ou oscilar.</p></div>

<h3>O sistema e a ideia da solução</h3>
<div class="formula">\[ \begin{cases} x'=a\,x+b\,y\\ y'=c\,x+d\,y\end{cases}\quad\Longleftrightarrow\quad \mathbf v'=A\,\mathbf v,\ \ A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\ \mathbf v=\begin{pmatrix}x\\y\end{pmatrix} \]</div>
<p>É um sistema <b>linear homogêneo</b>, e a origem \( (0,0) \) é sempre um equilíbrio. Experimente \( x=Pe^{\lambda t} \), \( y=Qe^{\lambda t} \) (com \( P,Q \) constantes não nulas). Substituindo, o fator \( e^{\lambda t} \) some e sobra \( A\,(P,Q)^T=\lambda\,(P,Q)^T \): \( \lambda \) é um <b>autovalor</b> de \( A \) e \( (P,Q) \) um <b>autovetor</b>. Os autovalores resolvem a <b>equação característica</b>:</p>
<div class="formula">\[ \lambda^2-(a+d)\,\lambda+(ad-bc)=0\quad\Longleftrightarrow\quad \lambda^2-\tau\,\lambda+\Delta=0,\qquad \tau=\text{traço}=a+d,\ \ \Delta=\text{det}=ad-bc \]</div>
<p>Se \( \lambda_1\ne\lambda_2 \) são reais, com autovetores \( \mathbf w_1,\mathbf w_2 \), a solução geral é \( \mathbf v(t)=c_1e^{\lambda_1t}\mathbf w_1+c_2e^{\lambda_2t}\mathbf w_2 \), onde \( c_1,c_2 \) vêm da condição inicial. Se os autovalores são complexos, \( \lambda=\alpha\pm i\beta \), aparecem \( e^{\alpha t}\cos\beta t \) e \( e^{\alpha t}\sin\beta t \): oscilações. (O caso \( \lambda_1=\lambda_2 \) tem um termo extra \( t\,e^{\lambda t} \), que não trataremos.)</p>

<h3>O traço e o determinante dizem tudo</h3>
<table>
<tr><th>Condição</th><th>Autovalores</th><th>Comportamento (plano de fase)</th></tr>
<tr><td>\( \Delta<0 \)</td><td>um positivo, um negativo</td><td><b>Sela</b>: instável (quase todas as trajetórias fogem)</td></tr>
<tr><td>\( \Delta>0,\ \tau<0,\ \tau^2>4\Delta \)</td><td>dois reais negativos</td><td><b>Nó estável</b>: tudo converge à origem</td></tr>
<tr><td>\( \Delta>0,\ \tau>0,\ \tau^2>4\Delta \)</td><td>dois reais positivos</td><td><b>Nó instável</b>: tudo se afasta</td></tr>
<tr><td>\( \Delta>0,\ \tau<0,\ \tau^2<4\Delta \)</td><td>complexos, parte real negativa</td><td><b>Espiral estável</b>: oscilação amortecida</td></tr>
<tr><td>\( \Delta>0,\ \tau>0,\ \tau^2<4\Delta \)</td><td>complexos, parte real positiva</td><td><b>Espiral instável</b>: oscilação crescente</td></tr>
<tr><td>\( \Delta>0,\ \tau=0 \)</td><td>imaginários puros</td><td><b>Centro</b>: oscilação sustentada, curvas fechadas</td></tr>
</table>
<p><b>Regra prática:</b> a origem é <b>estável</b> se e somente se \( \tau<0 \) e \( \Delta>0 \) (as duas partes reais são negativas).</p>

<div class="exemplo"><h4>Dois compartimentos de tecido</h4>
<p>Uma substância passa entre dois tecidos vizinhos (taxa 1 em cada sentido) e é eliminada de cada um (taxa 1): \( x'=-2x+y \), \( y'=x-2y \). Aqui \( \tau=-4 \), \( \Delta=4-1=3 \), \( \tau^2-4\Delta=4>0 \). Autovalores \( \lambda=-1 \) e \( -3 \), autovetores \( (1,1) \) e \( (1,-1) \): um nó estável. A diferença \( x-y \) some mais depressa (\( e^{-3t} \)) e a soma \( x+y \) decai devagar (\( e^{-t} \)), isto é, primeiro os dois se igualam, depois ambos são eliminados.</p></div>

<p>Mexa em \( a,b,c,d \) e acompanhe o plano de fase (\( x \) contra \( y \)); o ponto verde marca o início. Teste: \( (a,b,c,d)=(-0{,}5;\,2;\,-2;\,-0{,}5) \) dá \( \tau=-1 \), \( \Delta=4{,}25 \): espiral estável. \( (1;\,2;\,3;\,2) \) dá \( \Delta=-4 \): sela.</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"Sistema linear: x′ = a·x + b·y, y′ = c·x + d·y","eqs":{"x":"a*x+b*y","y":"c*x+d*y"},"params":{"a":[-3,3,0.1,-2],"b":[-3,3,0.1,1],"c":[-3,3,0.1,1],"d":[-3,3,0.1,-2]},"inicial":{"x":[-3,3,0.5,1],"y":[-3,3,0.5,0.5]},"t":[0,6],"fase":["x","y"],"info":"Traço τ = a + d e determinante Δ = ad − bc decidem: τ<0 e Δ>0 converge; Δ<0 é sela; τ²<4Δ gira em espiral"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> "autovalor positivo" não significa que todas as variáveis crescem. Na sela, \( \lambda_1=4 \) e \( \lambda_2=-1 \): as trajetórias que começam exatamente sobre o autovetor de \( \lambda_2 \) convergem; qualquer outra é capturada pelo modo que cresce. Na prática, diverge.</p></div>

<h3>Agora em R</h3>
<p>A função <code>eigen()</code> calcula autovalores e autovetores. Com eles, montamos a solução exata e conferimos contra <code>ode()</code>.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
A &lt;- matrix(c(-2, 1,
               1, -2), nrow = 2, byrow = TRUE)     # a, b / c, d
e &lt;- eigen(A)
e$values                                           # autovalores: -1 e -3
c(traco = sum(diag(A)), det = det(A))              # tau = -4 e Delta = 3
v0 &lt;- c(1, 0)                                      # condição inicial (x, y)
coef &lt;- solve(e$vectors, v0)                       # c1, c2 tais que V c = v0
solucao &lt;- function(t) as.numeric(e$vectors %*% (coef * exp(e$values * t)))
solucao(1)                                         # (x, y) em t = 1, pela fórmula
sis &lt;- function(t, y, p) list(as.numeric(A %*% y)) # v' = A v
out &lt;- ode(y = c(x = 1, y = 0), times = c(0, 1), func = sis, parms = NULL)
out[2, c("x", "y")]                                # (x, y) em t = 1, numérico
# um caso com espiral: autovalores complexos
B &lt;- matrix(c(-0.5, 2, -2, -0.5), nrow = 2, byrow = TRUE)
eigen(B)$values                                    # -0.5 +/- 2i</pre>
<p>Observe que fórmula e simulação dão o mesmo par \( (x,y) \), e que os autovalores de \( B \) têm parte real \( -0{,}5 \) (amortecimento) e parte imaginária \( \pm2 \) (frequência da oscilação).</p>

<div class="quiz" data-correta="3">
  <p>Para \( x'=3x-2y,\ y'=2x-2y \), \( \tau=1 \) e \( \Delta=-2 \). O que ocorre?</p>
  <ol><li>Nó estável</li><li>Espiral estável</li><li>Sela, instável</li></ol>
  <div class="explica">\( \Delta<0 \) implica autovalores de sinais opostos (aqui \( 2 \) e \( -1 \)): sela. Em geral, o sistema diverge.</div>
</div>
<div class="quiz" data-correta="2">
  <p>Uma matriz com \( \tau=-2 \) e \( \Delta=5 \) tem...</p>
  <ol><li>nó estável</li><li>espiral estável</li><li>centro</li></ol>
  <div class="explica">\( \tau^2-4\Delta=4-20<0 \): autovalores complexos, \( \lambda=-1\pm2i \), parte real negativa: espiral estável.</div>
</div>

<div class="sintese"><ul>
<li>Sistema linear \( \mathbf v'=A\mathbf v \): soluções \( e^{\lambda t} \), com \( \lambda^2-\tau\lambda+\Delta=0 \).</li>
<li>Estável se \( \tau<0 \) e \( \Delta>0 \). \( \Delta<0 \): sela. \( \tau^2<4\Delta \): oscilação (espiral ou centro).</li>
<li>No R: <code>eigen(A)</code> para autovalores e autovetores; <code>ode()</code> para simular.</li>
</ul></div>
`,
    },
    {
      id: '7-12',
      titulo: 'Modelos compartimentais e o trato digestivo dos ruminantes',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Você engole um comprimido, ou uma vaca engole um punhado de capim. Onde está o material uma hora depois? Em que quantidade? Quando será máxima a quantidade no intestino? Para responder, desenhamos <b>caixas</b> (compartimentos) e <b>setas</b> (fluxos) entre elas, e escrevemos um balanço para cada caixa.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>modelo compartimental</b> divide o sistema em compartimentos <i>bem misturados</i> e escreve, para cada um, a conservação de massa: \( \dfrac{dX_j}{dt}=\text{entradas}-\text{saídas} \). Se cada saída é proporcional ao conteúdo do compartimento de origem, o modelo é um <b>sistema linear</b> de EDOs.</p></div>

<h3>O modelo do rúmen</h3>
<p>Um ruminante (boi, ovelha, cabra) tem um estômago dividido: o alimento fica no <b>rúmen</b>, depois passa ao <b>abomaso</b> e então ao <b>duodeno</b>, de onde segue para o intestino. Sejam \( r(t) \), \( u(t) \) e \( v(t) \) as quantidades de alimento no rúmen, no abomaso e já acumulada no duodeno. Hipóteses: saída de cada compartimento proporcional ao conteúdo, com taxas específicas \( k_1 \) (rúmen) e \( k_2 \) (abomaso):</p>
<div class="formula">\[ r'=-k_1\,r,\qquad u'=k_1\,r-k_2\,u,\qquad v'=k_2\,u,\qquad r(0)=r_0,\ u(0)=v(0)=0 \]</div>
<p>Leia a segunda equação como balanço: o abomaso <i>ganha</i> exatamente o que o rúmen perde (\( k_1r \)) e <i>perde</i> \( k_2u \). Somando as três, \( (r+u+v)'=0 \): <b>a massa total se conserva</b>, \( r+u+v=r_0 \). Nada se perde (desprezamos absorção no sangue).</p>
<p>A solução vem em cascata (resolva \( r \), depois \( u \), depois \( v \)). Com \( k_1\ne k_2 \):</p>
<div class="formula">\[ r=r_0e^{-k_1t},\qquad u=\frac{r_0\,k_1}{k_2-k_1}\left(e^{-k_1t}-e^{-k_2t}\right),\qquad v=r_0-r-u \]</div>
<p>\( u \) sobe, passa por um <b>pico</b> e desce. O pico acontece quando \( u'=0 \), isto é, em \( t^*=\dfrac{\ln(k_1/k_2)}{k_1-k_2} \). Os autovalores do sistema são \( -k_1 \) e \( -k_2 \) (a matriz é triangular), então as duas exponenciais da fórmula são os "modos".</p>
<p><b>Atraso das fezes.</b> O material atravessa o intestino com um atraso fixo \( \tau \). Se \( w(t) \) é a quantidade de fezes, \( w(t)=r_0-r(t-\tau)-u(t-\tau)=v(t-\tau) \) para \( t>\tau \): a curva de \( v \) deslocada de \( \tau \) para a direita. Isso é uma EDO <i>com atraso</i>, que não trataremos em detalhe.</p>

<div class="exemplo"><h4>Números ilustrativos</h4>
<p>\( r_0=100 \) g, \( k_1=0{,}05\ \text{h}^{-1} \) (permanência média de \( 1/k_1=20 \) h no rúmen) e \( k_2=0{,}4\ \text{h}^{-1} \) (2,5 h no abomaso). Então \( u(t)=14{,}3\,(e^{-0{,}05t}-e^{-0{,}4t}) \) e o pico está em \( t^*=\ln(0{,}125)/(-0{,}35)\approx5{,}9 \) h, com \( u(t^*)\approx9{,}3 \) g.</p></div>

<div class="viz" data-viz="edo" data-params='{"titulo":"Rúmen → abomaso → duodeno","eqs":{"r":"-k1*r","u":"k1*r-k2*u","v":"k2*u"},"params":{"k1":[0.01,0.6,0.01,0.05],"k2":[0.01,0.6,0.01,0.4]},"inicial":{"r":[10,200,10,100]},"t":[0,100],"rotulos":{"r":"rúmen r","u":"abomaso u","v":"duodeno v (acumulado)"},"info":"Troque k₁ e k₂: o rúmen esvazia de forma exponencial e o abomaso passa por um pico. A soma r + u + v é sempre r(0)"}'></div>

<div class="atencao"><p><b>Pegadinhas.</b> (1) A fórmula de \( u \) exige \( k_1\ne k_2 \); com taxas iguais o resultado é \( u=r_0k\,t\,e^{-kt} \). (2) "Bem misturado" é uma simplificação: um compartimento não é um órgão, é um grupo de tecidos com comportamento semelhante. (3) O pico de \( u \) depende de <i>ambas</i> as taxas, não só da mais lenta.</p></div>

<h3>A mesma estrutura em farmacocinética</h3>
<p>Um fármaco por via oral passa do trato gastrintestinal para o plasma e é eliminado: dois compartimentos em série, exatamente a estrutura \( r\to u \) (com a eliminação no lugar de \( v \)). Por isso a curva "concentração × tempo" após uma dose oral sobe, tem um pico (o \( C_{\max} \), em \( t_{\max}=\ln(k_a/k_e)/(k_a-k_e) \)) e desce. Os modelos farmacocinéticos clássicos de um, dois ou mais compartimentos são sistemas lineares como este.</p>

<h3>Agora em R</h3>
<p>Resolvemos o sistema de três equações, confirmamos a conservação de massa e comparamos o pico com a fórmula.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
k1 &lt;- 0.05; k2 &lt;- 0.4; r0 &lt;- 100                 # taxas (1/h) e quantidade inicial (g)
rum &lt;- function(t, y, p) {
  r &lt;- y[1]; u &lt;- y[2]
  list(c(-p$k1 * r,                              # rúmen: só perde
         p$k1 * r - p$k2 * u,                    # abomaso: ganha do rúmen, perde ao duodeno
         p$k2 * u))                              # duodeno: só acumula
}
tt &lt;- seq(0, 120, by = 0.1)
sol &lt;- ode(c(r = r0, u = 0, v = 0), tt, rum, list(k1 = k1, k2 = k2))
range(rowSums(sol[, c("r", "u", "v")]))          # conservação: total sempre 100
u_exato &lt;- r0 * k1 / (k2 - k1) * (exp(-k1 * tt) - exp(-k2 * tt))
max(abs(sol[, "u"] - u_exato))                   # diferença numérico x fórmula
t_pico &lt;- log(k1 / k2) / (k1 - k2)               # instante do pico (fórmula)
c(formula = t_pico, numerico = tt[which.max(sol[, "u"])], u_max = max(sol[, "u"]))
matplot(tt, sol[, c("r", "u", "v")], type = "l", lty = 1, lwd = 2,
        xlab = "t (h)", ylab = "g de alimento")
legend("right", c("rúmen", "abomaso", "duodeno"), col = 1:3, lty = 1)</pre>
<p>Observe que a soma é constante (100), que o pico do abomaso ocorre em cerca de 5,9 h com cerca de 9,3 g, e que a curva do duodeno sobe e se aproxima de 100.</p>

<div class="quiz" data-correta="1">
  <p>Por que \( r+u+v \) é constante no modelo do rúmen?</p>
  <ol><li>Porque o que sai de um compartimento entra exatamente no seguinte: os termos se cancelam ao somar</li><li>Porque \( k_1=k_2 \)</li><li>Porque o alimento é digerido a uma taxa constante</li></ol>
  <div class="explica">Somando: \( -k_1r+(k_1r-k_2u)+k_2u=0 \). É a conservação de massa, base de qualquer modelo compartimental fechado.</div>
</div>
<div class="quiz" data-correta="2">
  <p>Em \( u'=k_1r-k_2u \), o termo \( -k_2u \) representa...</p>
  <ol><li>a entrada de alimento vinda do rúmen</li><li>a saída do abomaso para o duodeno, proporcional ao que há no abomaso</li><li>a absorção no sangue</li></ol>
  <div class="explica">É a saída (o sinal negativo), proporcional ao conteúdo \( u \). A entrada vinda do rúmen é \( +k_1r \).</div>
</div>

<div class="sintese"><ul>
<li>Modelo compartimental: caixas bem misturadas e balanço \( X_j'=\text{entradas}-\text{saídas} \).</li>
<li>Rúmen → abomaso → duodeno: \( r'=-k_1r,\ u'=k_1r-k_2u,\ v'=k_2u \); \( r+u+v \) se conserva.</li>
<li>\( u \) tem pico em \( t^*=\ln(k_1/k_2)/(k_1-k_2) \). Mesma estrutura da absorção oral de um fármaco.</li>
</ul></div>
`,
    },
    {
      id: '7-13',
      titulo: 'Modelos de doença SI e SIS: o limiar da persistência',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Uma infecção entra num rebanho. Ela some sozinha, ou fica para sempre circulando? A resposta depende de uma comparação simples entre duas taxas: a da <b>transmissão</b> e a da <b>saída</b> de infectados (recuperação e morte). Os modelos compartimentais de doença mostram isso com clareza.</p>

<div class="ideia"><p><b>Ideia central:</b> divida a população em compartimentos (S = suscetíveis, I = infectados) e escreva o fluxo entre eles. A infecção persiste quando a taxa de transmissão \( \beta \) supera a taxa total de saída \( \theta \) dos infectados. A razão \( R_0=\beta/\theta \) é o <b>número básico de reprodução</b>: persiste se \( R_0>1 \).</p></div>

<h3>Os ingredientes</h3>
<p>Trabalhamos com <b>proporções</b>: \( S(t)+I(t)=1 \). Parâmetros (todos em unidade 1/tempo, por exemplo dia⁻¹):</p>
<ul>
<li>\( \beta \): transmissão. O termo \( \beta SI \) é a taxa de novos casos (ação das massas, seção 7-8).</li>
<li>\( \gamma \): recuperação. O tempo médio infectado é \( 1/\gamma \).</li>
<li>\( \mu \): natalidade e mortalidade natural por indivíduo. Usa-se o <b>mesmo</b> \( \mu \) para nascer e morrer para manter a população constante (\( N'=\mu N-\mu(S+I)=0 \)). É uma simplificação; com taxas diferentes seriam necessários parâmetros distintos.</li>
</ul>
<p><b>Verificação de unidades:</b> se \( S \) e \( I \) são proporções (adimensionais), \( \beta SI \) deve ter unidade de dia⁻¹, logo \( \beta \) tem unidade dia⁻¹. Se fossem números de indivíduos, \( \beta \) teria unidade 1/(indivíduo·dia).</p>

<h3>SI e SIS: com e sem dinâmica vital</h3>
<p>No <b>SI</b> o infectado nunca volta a ser suscetível. No <b>SIS</b> ele se recupera e volta a ser suscetível (sem imunidade). "Dinâmica vital" é a presença de nascimentos e mortes. O modelo mais completo é o SIS com dinâmica vital:</p>
<div class="formula">\[ S'=\mu-\beta SI+\gamma I-\mu S,\qquad I'=\beta SI-\gamma I-\mu I \]</div>
<p>Somando, \( (S+I)'=0 \). Com \( S=1-I \), as duas equações viram <b>uma só</b>, a logística da seção 7-7:</p>
<div class="formula">\[ I'=\beta(1-I)I-(\gamma+\mu)I=I\big[(\beta-\theta)-\beta I\big],\qquad \theta=\gamma+\mu \]</div>
<p>Isto é \( I'=rI(1-I/K) \) com \( r=\beta-\theta \) e \( K=1-\theta/\beta \). Os equilíbrios são \( I^*=0 \) (livre de doença) e \( I^*=1-\theta/\beta=1-1/R_0 \) (<b>endêmico</b>), este último biologicamente viável só se \( \beta>\theta \).</p>

<table>
<tr><th>Modelo</th><th>\( \theta \) (saída de infectados)</th><th>Persiste se</th><th>Equilíbrio endêmico \( I^* \)</th></tr>
<tr><td>SI sem dinâmica vital</td><td>\( 0 \)</td><td>sempre (não há limiar)</td><td>\( 1 \): todos infectados</td></tr>
<tr><td>SI com dinâmica vital</td><td>\( \mu \)</td><td>\( \beta>\mu \)</td><td>\( 1-\mu/\beta \)</td></tr>
<tr><td>SIS sem dinâmica vital</td><td>\( \gamma \)</td><td>\( \beta>\gamma \)</td><td>\( 1-\gamma/\beta \)</td></tr>
<tr><td>SIS com dinâmica vital</td><td>\( \gamma+\mu \)</td><td>\( \beta>\gamma+\mu \)</td><td>\( 1-(\gamma+\mu)/\beta \)</td></tr>
</table>

<h3>R₀: o que o limiar significa</h3>
<p>\( R_0=\beta/\theta \) é o número médio de casos novos gerados por <i>um</i> infectado, durante todo o tempo em que ele permanece infectado (\( 1/\theta \)), numa população toda suscetível: \( \beta\times(1/\theta) \). Se \( R_0<1 \), cada caso gera menos de um caso novo e a doença se extingue. Se \( R_0>1 \), ela se estabelece, e no equilíbrio a fração de suscetíveis é \( S^*=1/R_0 \).</p>
<div class="exemplo"><h4>Uma infecção em cães</h4>
<p>\( \beta=0{,}6 \) dia⁻¹, \( \gamma=0{,}25 \) dia⁻¹ (infecção de 4 dias) e \( \mu=0{,}0004 \) dia⁻¹ (vida média de ~7 anos). Então \( \theta=0{,}2504 \), \( R_0=0{,}6/0{,}2504\approx2{,}40 \) e \( I^*=1-1/2{,}40\approx0{,}58 \): cerca de 58% da população infectada no equilíbrio. A taxa de aproximação é \( r=\beta-\theta\approx0{,}35 \) dia⁻¹.</p></div>

<div class="viz" data-viz="edo" data-params='{"titulo":"SIS com dinâmica vital reduzido a I: I′ = I·[(β − γ − μ) − β·I]","eqs":{"I":"I*((beta-gamma-mu)-beta*I)"},"params":{"beta":[0.05,1.5,0.01,0.6],"gamma":[0.05,1,0.01,0.25],"mu":[0,0.5,0.005,0.0004]},"inicial":{"I":[0.001,1,0.001,0.01]},"t":[0,60],"y":[0,1],"info":"A curva tende a I* = 1 − (γ+μ)/β se β > γ + μ; caso contrário cai a zero. Procure o valor de β em que a doença deixa de persistir"}'></div>

<div class="atencao"><p><b>Pegadinhas.</b> (1) \( R_0 \) é um limiar de <i>persistência</i> (a "tendência" inicial), não prevê o tamanho do surto. (2) Quando \( R_0 \) está logo acima de 1, a prevalência endêmica é pequena e demora a ser atingida: \( r=\beta-\theta \) é pequeno. (3) O modelo supõe população bem misturada, tamanho constante e parâmetros fixos. Estruturas de contato, idade e sazonalidade exigem modelos mais ricos.</p></div>

<h3>Agora em R</h3>
<p>Simulamos o SIS com dinâmica vital com duas variáveis, conferimos que \( S+I=1 \) e comparamos com a fórmula logística e com \( R_0 \). Depois, tabulamos os quatro modelos.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
beta &lt;- 0.6; gamma &lt;- 0.25; mu &lt;- 0.0004            # taxas por dia
sis &lt;- function(t, y, p) {
  S &lt;- y[1]; I &lt;- y[2]
  list(c(p$mu - p$beta * S * I + p$gamma * I - p$mu * S,   # S'
         p$beta * S * I - p$gamma * I - p$mu * I))         # I'
}
tt &lt;- c(0, 5, 10, 20, 40, 60)
sol &lt;- ode(c(S = 0.99, I = 0.01), tt, sis, list(beta = beta, gamma = gamma, mu = mu))
range(rowSums(sol[, c("S", "I")]))                 # S + I = 1 em todo instante
theta &lt;- gamma + mu
R0 &lt;- beta / theta; Ieq &lt;- 1 - 1 / R0
c(R0 = R0, I_equilibrio = Ieq)
r &lt;- beta - theta                                  # taxa da logística reduzida
logist &lt;- Ieq / (1 + (Ieq / 0.01 - 1) * exp(-r * tt))
round(cbind(t = tt, simulado = sol[, "I"], logistica = logist), 4)
# os quatro modelos: theta e persistência
m &lt;- data.frame(modelo = c("SI sem vital", "SI com vital", "SIS sem vital", "SIS com vital"),
                theta = c(0, mu, gamma, gamma + mu))
m$persiste &lt;- beta &gt; m$theta
m$I_eq &lt;- pmax(0, 1 - m$theta / beta)
m</pre>
<p>Observe que \( S+I \) fica em 1, que as colunas "simulado" e "logistica" coincidem e que \( I \) se aproxima de 0,58. Na tabela, o SI sem dinâmica vital tem \( I^*=1 \).</p>

<div class="quiz" data-correta="1">
  <p>Um SIS com dinâmica vital tem \( \beta=0{,}3 \), \( \gamma=0{,}2 \) e \( \mu=0{,}15 \) (por dia). A doença...</p>
  <ol><li>se extingue, pois \( \beta<\gamma+\mu \) (\( R_0\approx0{,}86 \))</li><li>persiste com \( I^*=0{,}5 \)</li><li>infecta toda a população</li></ol>
  <div class="explica">\( \theta=\gamma+\mu=0{,}35>\beta=0{,}3 \), então \( R_0=0{,}3/0{,}35\approx0{,}86<1 \) e \( I\to0 \).</div>
</div>
<div class="quiz" data-correta="3">
  <p>Se \( R_0=4 \) num SIS, qual é a fração de infectados no equilíbrio endêmico?</p>
  <ol><li>0,25</li><li>0,5</li><li>0,75</li></ol>
  <div class="explica">\( I^*=1-1/R_0=1-1/4=0{,}75 \), e a fração de suscetíveis é \( 1/R_0=0{,}25 \).</div>
</div>

<div class="sintese"><ul>
<li>Com \( S+I=1 \), SI e SIS reduzem-se a uma logística em \( I \): \( I'=I[(\beta-\theta)-\beta I] \).</li>
<li>\( \theta \) é a taxa de saída dos infectados (0, \( \mu \), \( \gamma \) ou \( \gamma+\mu \)); persiste se \( \beta>\theta \).</li>
<li>\( R_0=\beta/\theta \); \( I^*=1-1/R_0 \) e \( S^*=1/R_0 \).</li>
</ul></div>
`,
    },
    {
      id: '7-14',
      titulo: 'Modelo SIR e o número básico de reprodução R₀',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Na gripe, no sarampo, na COVID-19, quem se recupera fica imune por um bom tempo. A epidemia sobe, atinge um pico e <b>acaba sozinha</b>, mesmo sem que todos tenham sido infectados. Para capturar isso, acrescentamos um terceiro compartimento: os <b>recuperados</b> (R).</p>

<div class="ideia"><p><b>Ideia central:</b> no modelo SIR, uma epidemia só decola se \( R_0=\beta/\gamma>1 \). Ela cresce enquanto \( S>1/R_0 \), tem o pico quando \( S=1/R_0 \) e termina porque os suscetíveis se esgotam, não porque a infecção "cansa".</p></div>

<h3>O modelo</h3>
<p>População fechada (sem nascimentos nem mortes), normalizada para \( S+I+R=1 \):</p>
<div class="formula">\[ S'=-\beta\,S\,I,\qquad I'=\beta\,S\,I-\gamma\,I,\qquad R'=\gamma\,I \]</div>
<p>\( \beta \) é a taxa de transmissão e \( \gamma \) a de recuperação (\( 1/\gamma \) é a duração média da infecção). A soma das três equações é zero, então \( S+I+R=1 \) sempre. Observe que \( R \) não aparece nas duas primeiras: \( S \) e \( I \) bastam, e \( R=1-S-I \).</p>

<h3>R₀ e o início da epidemia</h3>
<p>Fatorando \( I'=I\,(\beta S-\gamma) \): a infecção cresce enquanto \( \beta S>\gamma \), isto é, enquanto \( S>\gamma/\beta=1/R_0 \). No começo, \( S\approx1 \) e \( I'\approx(\beta-\gamma)I \):</p>
<ul>
<li>\( R_0=\beta/\gamma>1 \): \( I \) cresce exponencialmente (epidemia).</li>
<li>\( R_0<1 \): \( I \) só decai (o surto morre).</li>
</ul>
<p>\( R_0=\beta\times\tfrac1\gamma \): casos novos por infectado durante o período infeccioso (mesmo significado da seção anterior; com dinâmica vital \( R_0=\beta/(\gamma+\mu) \)). Com parte da população já imune, o número efetivo de reprodução é \( R_t=R_0\,S \). A epidemia cresce se \( R_t>1 \).</p>

<h3>Pico, tamanho final e imunidade coletiva</h3>
<p>Dividindo \( I' \) por \( S' \): \( \dfrac{dI}{dS}=-1+\dfrac1{R_0S} \). Integrando a partir de \( S\approx1,\ I\approx0 \):</p>
<div class="formula">\[ I=1-S+\frac{\ln S}{R_0} \]</div>
<ul>
<li><b>Pico</b> quando \( S=1/R_0 \): \( I_{\max}=1-\dfrac1{R_0}-\dfrac{\ln R_0}{R_0} \).</li>
<li><b>Tamanho final</b>: quando \( I=0 \) de novo, \( S_\infty \) cumpre \( \ln S_\infty=-R_0(1-S_\infty) \). A fração que foi infectada, \( z=1-S_\infty \), resolve \( z=1-e^{-R_0z} \).</li>
<li><b>Imunidade coletiva</b>: para impedir a epidemia, é preciso que \( R_0S\le1 \) no início, isto é, que uma fração \( 1-1/R_0 \) esteja imune (por vacinação, por exemplo).</li>
</ul>
<div class="exemplo"><h4>R₀ = 2,5</h4>
<p>\( \beta=0{,}5 \) dia⁻¹ e \( \gamma=0{,}2 \) dia⁻¹ (infecção de 5 dias). O pico ocorre com \( S=0{,}4 \), e \( I_{\max}=1-0{,}4-\ln2{,}5/2{,}5\approx0{,}23 \) (23% infectados ao mesmo tempo). O tamanho final resolve \( z=1-e^{-2{,}5z} \), dando \( z\approx0{,}89 \): cerca de 89% são infectados no total. Para evitar a epidemia seria preciso imunizar \( 1-1/2{,}5=60\% \) da população.</p></div>

<p>No visual, o painel de baixo é o plano de fase \( (S,I) \): a trajetória sobe até o pico (em \( S=1/R_0 \)) e desce até \( I=0 \), sempre com \( S \) diminuindo. Reduza \( S(0) \) para simular uma população parcialmente imune (vacinada): o surto encolhe e desaparece abaixo do limiar.</p>
<div class="viz" data-viz="edo" data-params='{"titulo":"SIR: S′ = −β·S·I, I′ = β·S·I − γ·I, R′ = γ·I","eqs":{"S":"-beta*S*I","I":"beta*S*I-gamma*I","R":"gamma*I"},"params":{"beta":[0.05,1.2,0.01,0.5],"gamma":[0.05,0.6,0.01,0.2]},"inicial":{"S":[0.1,0.99,0.01,0.99],"I":0.01,"R":0},"t":[0,100],"y":[0,1],"fase":["S","I"],"rotulos":{"S":"suscetíveis S","I":"infectados I","R":"recuperados R"},"info":"R₀ = β/γ. S(0) menor representa parte da população já imune. Se R₀·S(0) < 1, não há epidemia"}'></div>

<div class="atencao"><p><b>Pegadinhas.</b> (1) A epidemia termina com \( S_\infty>0 \): sobram suscetíveis, e o surto acaba porque \( S \) caiu abaixo de \( 1/R_0 \), não porque todos adoeceram. (2) A epidemia "passa do ponto": depois que \( S \) cai abaixo de \( 1/R_0 \) ainda há infectados contagiando, então o tamanho final (89% no exemplo) excede em muito o limiar de imunidade coletiva (60%). (3) O modelo supõe mistura homogênea, imunidade permanente e parâmetros constantes. Intervenções (distanciamento, vacinação) mudam \( \beta \) ou \( S \) ao longo do tempo.</p></div>

<h3>Agora em R</h3>
<p>Simulamos o SIR com \( R_0=2{,}5 \) e comparamos pico, tamanho final e limiar de imunidade coletiva com as fórmulas. As fórmulas supõem \( I(0)\to0 \); usamos \( I(0)=0{,}001 \), de modo que a concordância é aproximada.</p>
<pre class="r" data-pacotes="deSolve">library(deSolve)
beta &lt;- 0.5; gamma &lt;- 0.2; R0 &lt;- beta / gamma         # R0 = 2.5
sir &lt;- function(t, y, p) {
  S &lt;- y[1]; I &lt;- y[2]
  list(c(-p$beta * S * I,                          # S'
         p$beta * S * I - p$gamma * I,             # I'
         p$gamma * I))                             # R'
}
tt &lt;- seq(0, 150, by = 0.1)
sol &lt;- ode(c(S = 0.999, I = 0.001, R = 0), tt, sir, list(beta = beta, gamma = gamma))
k &lt;- which.max(sol[, "I"])                         # linha do pico
c(dia_pico = sol[k, "time"], I_max = sol[k, "I"], S_no_pico = sol[k, "S"])
c(S_pico_teoria = 1 / R0, I_max_teoria = 1 - 1 / R0 - log(R0) / R0)
1 - tail(sol[, "S"], 1)                            # fração infectada no total (simulação)
uniroot(function(z) z - (1 - exp(-R0 * z)), c(0.01, 1))$root   # fórmula do tamanho final
1 - 1 / R0                                         # limiar de imunidade coletiva
matplot(tt, sol[, c("S", "I", "R")], type = "l", lty = 1, lwd = 2,
        xlab = "dias", ylab = "proporção da população")
legend("right", c("S", "I", "R"), col = 1:3, lty = 1)</pre>
<p>Observe que o pico (S em torno de 0,4; I em torno de 0,23) e o tamanho final (cerca de 0,89) concordam com as fórmulas, e que \( S \) termina acima de zero.</p>

<div class="quiz" data-correta="2">
  <p>Num SIR com \( \beta=0{,}15 \) e \( \gamma=0{,}2 \), um pequeno número de infectados introduzido numa população toda suscetível...</p>
  <ol><li>provoca uma epidemia, pois há suscetíveis demais</li><li>não provoca epidemia: \( R_0=0{,}75<1 \)</li><li>infecta exatamente metade da população</li></ol>
  <div class="explica">\( R_0=\beta/\gamma=0{,}75<1 \): cada infectado gera menos de um caso novo, e \( I \) decai desde o início.</div>
</div>
<div class="quiz" data-correta="3">
  <p>Com \( R_0=4 \), qual fração mínima precisa estar imune para que um surto não decole?</p>
  <ol><li>25%</li><li>50%</li><li>75%</li></ol>
  <div class="explica">\( 1-1/R_0=1-1/4=0{,}75 \). Com 75% imunes, \( R_0S=4\times0{,}25=1 \).</div>
</div>

<div class="sintese"><ul>
<li>SIR: \( S'=-\beta SI \), \( I'=\beta SI-\gamma I \), \( R'=\gamma I \); \( S+I+R=1 \).</li>
<li>\( R_0=\beta/\gamma \): epidemia só se \( R_0>1 \); cresce enquanto \( S>1/R_0 \), com pico em \( S=1/R_0 \).</li>
<li>\( I_{\max}=1-\tfrac1{R_0}-\tfrac{\ln R_0}{R_0} \); tamanho final \( z=1-e^{-R_0z} \); imunidade coletiva \( 1-1/R_0 \).</li>
</ul></div>
`,
    },
    {
      id: '7-15',
      titulo: 'Farmacocinética: um e dois compartimentos',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Quanto tempo um anestésico dura? Que dose repetir, e de quanto em quanto tempo? A <b>farmacocinética</b> estuda o que o organismo faz com o fármaco: como a quantidade no sangue e nos tecidos varia com o tempo. É a aplicação mais direta dos modelos compartimentais da seção 7-12. O mesmo vale em toxicologia, para agentes tóxicos.</p>

<div class="ideia"><p><b>Ideia central:</b> cada compartimento é um grupo de tecidos com comportamento parecido (não um órgão específico), e a conservação da massa dá a EDO: \( \dot m=\text{entrada}-\text{saída} \), com saída proporcional à massa presente. A <b>forma de administração</b> só muda o termo de entrada e a condição inicial.</p></div>

<table>
<tr><th>Administração</th><th>Entrada no sangue</th><th>Condição inicial</th></tr>
<tr><td>Intravenosa (dose única)</td><td>nenhuma depois da dose</td><td>\( m(0)=D \)</td></tr>
<tr><td>Perfusão contínua</td><td>constante \( R \) (massa/tempo)</td><td>\( m(0)=0 \)</td></tr>
<tr><td>Oral / extravascular</td><td>\( k_a\,m_{\text{abs}} \) (absorção do local, como o rúmen da 7-12)</td><td>\( m_{\text{abs}}(0)=F\,D \), \( F \) = fração absorvida</td></tr>
</table>

<h3>Um compartimento</h3>
<p>O organismo todo é uma caixa bem misturada, e a eliminação (renal, hepática) é proporcional à massa: \( m'=-k_{el}\,m \), com \( m(0)=D \). É a EDO da seção 7-4:</p>
<div class="formula">\[ m(t)=D\,e^{-k_{el}t},\qquad c(t)=\frac{m(t)}{V}=\frac DV\,e^{-k_{el}t},\qquad t_{1/2}=\frac{\ln2}{k_{el}} \]</div>
<p>\( V \) é o <b>volume de distribuição</b>, o volume "aparente" em que a dose teria de se espalhar para dar a concentração medida no plasma. Em escala logarítmica, \( \ln c \) é uma reta de inclinação \( -k_{el} \).</p>

<h3>Dois compartimentos</h3>
<p>Quando a distribuição não é instantânea, separamos o <b>sangue</b> (1) de um <b>tecido</b> (2) que troca com ele, com constantes de transferência \( k_{12} \) (1→2), \( k_{21} \) (2→1) e eliminação \( k_{el} \) a partir do sangue. Com dose intravenosa \( D \):</p>
<div class="formula">\[ \begin{cases} m_1'=-(k_{12}+k_{el})\,m_1+k_{21}\,m_2\\ m_2'=k_{12}\,m_1-k_{21}\,m_2\end{cases},\qquad m_1(0)=D,\ m_2(0)=0 \]</div>
<p>É um sistema linear \( 2\times2 \) como o da seção 7-11. O traço é negativo e o determinante, \( \Delta=k_{el}k_{21}>0 \), é positivo; além disso \( \tau^2>4\Delta \) (verifique no exemplo), então os dois autovalores são reais e negativos: o sangue cai em <b>duas fases</b> (curva biexponencial). Primeiro, uma queda rápida de <i>distribuição</i> (parte da dose vai para o tecido); depois, uma queda lenta de <i>eliminação</i>, governada pelo autovalor de menor módulo.</p>
<div class="exemplo"><h4>Números ilustrativos</h4>
<p>\( D=10 \) mg, \( k_{12}=0{,}10 \), \( k_{21}=0{,}05 \), \( k_{el}=0{,}03\ \text{min}^{-1} \). Então \( \tau=-0{,}18 \), \( \Delta=0{,}0015 \) e \( \lambda\approx-0{,}171 \) e \( -0{,}0088\ \text{min}^{-1} \). A fase rápida tem meia-vida \( \approx4 \) min; a lenta, \( \ln2/0{,}0088\approx79 \) min. A massa no tecido sobe, passa por um máximo e depois decai junto com o sangue.</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Dois compartimentos: sangue (m₁) e tecido (m₂)","eqs":{"m1":"-(k12+kel)*m1+k21*m2","m2":"k12*m1-k21*m2"},"params":{"k12":[0.01,0.4,0.01,0.1],"k21":[0.01,0.4,0.01,0.05],"kel":[0.005,0.2,0.005,0.03]},"inicial":{"m1":[1,20,1,10],"m2":0},"t":[0,120],"rotulos":{"m1":"sangue m₁","m2":"tecido m₂"},"info":"Aumente k₁₂: mais fármaco vai para o tecido e a queda inicial do sangue é mais brusca. Aumente k_el: tudo some mais depressa"}'></div>

<h3>Modelos de base fisiológica</h3>
<p>O ponto fraco dos compartimentos é que eles não correspondem a órgãos reais; assim não dão a concentração em cada tecido. Os modelos <b>de base fisiológica (PBPK)</b> usam um compartimento por órgão (fígado, rim, pulmão, gordura...), com volume \( V_i \), fluxo sanguíneo \( Q_i \) e afinidade do tecido pelo fármaco (coeficiente de partição \( K_i \)). Para cada órgão, a mesma ideia de balanço:</p>
<div class="formula">\[ V_i\,\frac{dC_i}{dt}=Q_i\left(C_{\text{art}}-\frac{C_i}{K_i}\right)\ \ (-\ \text{eliminação, se o órgão metaboliza}) \]</div>
<p>O preço é o número de parâmetros anatômicos e fisiológicos a conhecer. Exemplo clássico: exposição a um solvente inalado, com troca nos pulmões e metabolismo no fígado. Não resolvemos um PBPK aqui; basta saber que é o mesmo princípio em escala maior.</p>

<div class="atencao"><p><b>Pegadinha:</b> "meia-vida" num modelo de dois compartimentos tem <i>duas</i> versões (a da fase rápida e a da lenta). A meia-vida terminal, a que importa para o intervalo entre doses, é a da fase lenta. Os valores acima são ilustrativos; para uso clínico, os parâmetros vêm de dados de cada fármaco.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="deSolve">library(deSolve)
# um compartimento
D &lt;- 10; kel &lt;- 0.03; V &lt;- 20                      # mg, 1/min, L
c(meia_vida = log(2) / kel, c0 = D / V)           # min e mg/L
# dois compartimentos
k12 &lt;- 0.10; k21 &lt;- 0.05
A &lt;- matrix(c(-(k12 + kel), k21,
               k12, -k21), nrow = 2, byrow = TRUE)
e &lt;- eigen(A)$values
e                                                 # dois autovalores reais negativos
log(2) / abs(e)                                   # meias-vidas da fase rápida e da lenta
pk &lt;- function(t, y, p) list(as.numeric(A %*% y))  # m' = A m
tt &lt;- c(0, 10, 30, 60, 120)
sol &lt;- ode(c(m1 = D, m2 = 0), tt, pk, NULL)
round(sol, 3)
tt2 &lt;- seq(0, 240, by = 1)
s2 &lt;- ode(c(m1 = D, m2 = 0), tt2, pk, NULL)
tt2[which.max(s2[, "m2"])]                        # instante do máximo no tecido (min)
plot(tt2, log(s2[, "m1"]), type = "l", xlab = "t (min)", ylab = "ln m1 (sangue)")</pre>
<p>Observe que há dois autovalores negativos (meias-vidas de 4 e de 79 min) e que o gráfico de \( \ln m_1 \) tem <b>duas retas</b> de inclinações diferentes: queda rápida seguida de queda lenta.</p>

<div class="quiz" data-correta="2">
  <p>Qual é a meia-vida de um fármaco com \( k_{el}=0{,}1\ \text{h}^{-1} \) (um compartimento)?</p>
  <ol><li>10 h</li><li>6,9 h</li><li>0,1 h</li></ol>
  <div class="explica">\( t_{1/2}=\ln2/k_{el}=0{,}693/0{,}1\approx6{,}9 \) h. (10 h é \( 1/k_{el} \), a constante de tempo.)</div>
</div>
<div class="quiz" data-correta="3">
  <p>Por que a curva \( \ln m_1(t) \) de um modelo de dois compartimentos tem duas inclinações?</p>
  <ol><li>Porque há duas doses</li><li>Porque o fármaco muda de natureza</li><li>Porque há dois autovalores: um modo rápido (distribuição) e um lento (eliminação)</li></ol>
  <div class="explica">\( m_1 \) é soma de duas exponenciais. No começo domina a rápida; depois que ela se extingue, resta a lenta, que aparece como reta no gráfico semilog.</div>
</div>

<div class="sintese"><ul>
<li>Farmacocinética: compartimentos + conservação da massa; a via de administração define entrada e condição inicial.</li>
<li>Um compartimento: \( m=De^{-k_{el}t} \), \( t_{1/2}=\ln2/k_{el} \), \( c=m/V \).</li>
<li>Dois compartimentos: sistema linear com dois autovalores negativos (curva biexponencial).</li>
<li>PBPK: um compartimento por órgão, com fluxo e partição; mesma lógica, mais parâmetros.</li>
</ul></div>
`,
    },
    {
      id: '7-16',
      titulo: 'Sistema não linear: presa e predador de Lotka-Volterra',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Coelhos e raposas. Com muitos coelhos, as raposas prosperam. Com muitas raposas, os coelhos diminuem. Com poucos coelhos, as raposas passam fome. Com poucas raposas, os coelhos voltam a crescer. O ciclo se fecha sozinho. Lotka e Volterra escreveram esse ciclo como um sistema de EDOs <b>não lineares</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o encontro presa-predador (ação das massas, \( x\,y \)) tira presas e dá alimento aos predadores. O resultado são <b>oscilações periódicas</b>, com o pico de predadores <i>atrás</i> do de presas, e trajetórias fechadas em torno de um equilíbrio no plano de fase.</p></div>

<h3>O modelo</h3>
<p>\( x(t) \) = presas, \( y(t) \) = predadores, todos os parâmetros positivos:</p>
<div class="formula">\[ x'=a\,x-b\,x\,y=x\,(a-b\,y),\qquad y'=c\,x\,y-d\,y=y\,(c\,x-d) \]</div>
<ul>
<li>\( a\,x \): crescimento das presas sem predadores (exponencial, sem limite de recursos).</li>
<li>\( -b\,xy \): presas capturadas, proporcional aos encontros.</li>
<li>\( c\,xy \): predadores gerados pelo alimento capturado (\( c/b \) é a "eficiência" de conversão).</li>
<li>\( -d\,y \): mortalidade dos predadores sem alimento.</li>
</ul>
<p>Em linguagem de compartimentos: cada população é uma caixa com entradas e saídas, mas as caixas <b>não conservam massa</b> entre si (uma presa capturada não vira exatamente um predador).</p>

<h3>Equilíbrio e leitura do plano de fase</h3>
<p>Impondo \( x'=y'=0 \) com \( x,y>0 \): \( y^*=a/b \) e \( x^*=d/c \). Note a lógica cruzada: o equilíbrio das <i>presas</i> depende das taxas do <i>predador</i> (\( d/c \)), e vice-versa. As retas \( x=d/c \) e \( y=a/b \) dividem o plano em quatro quadrantes:</p>
<ul>
<li>\( y\lt a/b \): presas crescem; \( y>a/b \): presas diminuem.</li>
<li>\( x\lt d/c \): predadores diminuem; \( x>d/c \): predadores crescem.</li>
</ul>
<p>O resultado é a trajetória girando em sentido anti-horário em torno do equilíbrio. Dividindo \( y' \) por \( x' \) e integrando, descobre-se uma grandeza <b>conservada</b>:</p>
<div class="formula">\[ V(x,y)=c\,x-d\ln x+b\,y-a\ln y=\text{constante} \]</div>
<p>Cada valor da constante é uma curva fechada; qual delas o sistema segue depende só da condição inicial. Órbitas mais longe do equilíbrio têm oscilação maior. Por pequena que seja a perturbação, o sistema não volta ao equilíbrio: continua no ciclo em que foi colocado (estabilidade "neutra").</p>
<div class="exemplo"><h4>Números ilustrativos</h4>
<p>\( a=0{,}6 \), \( b=0{,}02 \), \( c=0{,}01 \), \( d=0{,}4 \). Equilíbrio: \( x^*=0{,}4/0{,}01=40 \) presas e \( y^*=0{,}6/0{,}02=30 \) predadores. Para oscilações pequenas, o período é aproximadamente \( 2\pi/\sqrt{ad}=2\pi/\sqrt{0{,}24}\approx12{,}8 \). Partindo de \( (60,20) \), o período fica perto de 13 unidades de tempo, e o máximo de presas (\( \approx71 \)) vem antes do de predadores (\( \approx48 \)).</p></div>
<div class="viz" data-viz="edo" data-params='{"titulo":"Presa (x) e predador (y): x′ = a·x − b·x·y, y′ = c·x·y − d·y","eqs":{"x":"a*x-b*x*y","y":"c*x*y-d*y"},"params":{"a":[0.2,1.2,0.05,0.6],"b":[0.005,0.05,0.005,0.02],"c":[0.002,0.03,0.002,0.01],"d":[0.1,0.9,0.05,0.4]},"inicial":{"x":[5,100,5,60],"y":[5,100,5,20]},"t":[0,60],"fase":["x","y"],"rotulos":{"x":"presas x","y":"predadores y"},"info":"Equilíbrio em (d/c, a/b). O pico dos predadores vem depois do das presas. Comece em (40, 30): o sistema fica parado"}'></div>

<div class="atencao"><p><b>Simplificações:</b> o modelo clássico ignora a limitação de recursos das presas, a competição dentro de cada espécie, a saturação do predador (ninguém come sem parar), migração, sazonalidade e aleatoriedade. É um modelo <b>conceitual</b>: mostra que oscilações podem nascer só da interação, sem causa externa. As oscilações perfeitas (curvas fechadas) são uma propriedade desse modelo idealizado, e não de ecossistemas reais.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="deSolve">library(deSolve)
a &lt;- 0.6; b &lt;- 0.02; c &lt;- 0.01; d &lt;- 0.4
lv &lt;- function(t, y, p) {
  x &lt;- y[1]; z &lt;- y[2]                              # presas e predadores
  list(c(p$a * x - p$b * x * z,                    # x'
         p$c * x * z - p$d * z))                   # y'
}
tt &lt;- seq(0, 100, by = 0.05)
sol &lt;- ode(c(x = 60, y = 20), tt, lv, list(a = a, b = b, c = c, d = d))
c(x_eq = d / c, y_eq = a / b)                      # equilíbrio (40, 30)
H &lt;- c * sol[, "x"] - d * log(sol[, "x"]) + b * sol[, "y"] - a * log(sol[, "y"])
range(H)                                           # grandeza conservada: quase constante
x &lt;- sol[, "x"]
pk &lt;- which(diff(sign(diff(x))) == -2) + 1         # índices dos picos de presas
diff(sol[pk, "time"])                              # períodos entre picos
par(mfrow = c(1, 2))
matplot(tt[1:1200], sol[1:1200, c("x", "y")], type = "l", lty = 1, xlab = "t", ylab = "população")
plot(sol[, "x"], sol[, "y"], type = "l", xlab = "presas", ylab = "predadores")  # órbita fechada
points(d / c, a / b, pch = 19)                     # equilíbrio</pre>
<p>Observe que \( V \) varia só na 6ª casa decimal (é conservada), que o período é de cerca de 13,2, e que no plano de fase a órbita é uma curva fechada ao redor do ponto (40, 30).</p>

<div class="quiz" data-correta="1">
  <p>No modelo de Lotka-Volterra, o equilíbrio das <i>presas</i> é \( x^*=d/c \). O que isso diz?</p>
  <ol><li>Depende apenas dos parâmetros dos predadores (mortalidade \( d \) e eficiência \( c \))</li><li>Depende só do crescimento \( a \) das presas</li><li>Depende da condição inicial</li></ol>
  <div class="explica">Para as presas ficarem estáveis, os predadores têm de ficar estáveis: \( y'=0\Rightarrow x=d/c \). É um resultado contraintuitivo do modelo.</div>
</div>
<div class="quiz" data-correta="2">
  <p>No ciclo, qual população atinge o pico primeiro?</p>
  <ol><li>Os predadores</li><li>As presas</li><li>Os dois ao mesmo tempo</li></ol>
  <div class="explica">Primeiro cresce o alimento (presas); só depois os predadores têm base para crescer. O pico dos predadores vem atrasado.</div>
</div>

<div class="sintese"><ul>
<li>Lotka-Volterra: \( x'=ax-bxy \), \( y'=cxy-dy \); equilíbrio \( (d/c,\,a/b) \).</li>
<li>Oscilações em curvas fechadas no plano de fase; \( V=cx-d\ln x+by-a\ln y \) é conservada.</li>
<li>Pico dos predadores atrasado em relação ao das presas. Modelo conceitual, sem limite de recursos.</li>
</ul></div>
`,
    },
    {
      id: '7-17',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; os três últimos usam R. Tente sozinho antes de abrir a dica e a solução.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Classifique cada EDO quanto à ordem, linearidade e autonomia: (a) \( y'=t\,y \); (b) \( x''+3x'+2x=0 \); (c) \( y'=y^2-1 \); (d) \( N'=0{,}5N-10 \).</p>
  <details><summary>Dica</summary><p>Ordem = maior derivada. Linear = \( y \) e derivadas só na 1ª potência e sem produtos entre si. Autônoma = \( t \) não aparece.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) 1ª ordem, linear (o coeficiente \( t \) não é função de \( y \)), homogênea, <i>não</i> autônoma (aparece \( t \)). (b) 2ª ordem, linear, homogênea, autônoma, com coeficientes constantes. (c) 1ª ordem, <b>não linear</b> (há \( y^2 \)), autônoma. (d) 1ª ordem, linear, não homogênea (termo \( -10 \)), autônoma.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Mostre que \( y(t)=5-3e^{-0{,}4t} \) é solução do PVI \( y'=0{,}4\,(5-y) \), \( y(0)=2 \). Qual é o equilíbrio e ele é estável?</p>
  <details><summary>Dica</summary><p>Derive \( y \) e compare com \( 0{,}4(5-y) \). Depois confira \( y(0) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( y'=-3\cdot(-0{,}4)e^{-0{,}4t}=1{,}2e^{-0{,}4t} \). Por outro lado, \( 5-y=3e^{-0{,}4t} \), então \( 0{,}4(5-y)=1{,}2e^{-0{,}4t} \): a EDO vale. \( y(0)=5-3=2 \): a condição vale. O equilíbrio (\( y'=0 \)) é \( y^*=5 \). Como o fator é \( e^{-0{,}4t}\to0 \) (\( a=-0{,}4<0 \)), é estável.</p><p><b>Resposta:</b> confere; equilíbrio 5, estável.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Um fármaco é eliminado segundo \( m'=-k\,m \). Em 2 h, 30% da dose foi eliminada. Calcule \( k \), a meia-vida e a fração da dose que resta após 12 h.</p>
  <details><summary>Dica</summary><p>Se 30% saíram, resta 0,7: \( e^{-2k}=0{,}7 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( e^{-2k}=0{,}7\Rightarrow k=-\ln0{,}7/2\approx0{,}178\ \text{h}^{-1} \). Meia-vida: \( \ln2/k\approx3{,}9 \) h. Em 12 h: \( e^{-12k}=(e^{-2k})^6=0{,}7^6\approx0{,}118 \).</p><p><b>Resposta:</b> \( k\approx0{,}178 \) h⁻¹; \( t_{1/2}\approx3{,}9 \) h; restam cerca de 11,8%.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Um objeto a 80 °C é colocado numa sala a 20 °C e chega a 50 °C em 10 min (lei de Newton). Encontre \( k \) e o instante em que ele atinge 30 °C.</p>
  <details><summary>Dica</summary><p>\( T=20+60e^{-kt} \). Com \( T=50 \) em \( t=10 \), \( e^{-10k}=30/60 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( 20+60e^{-10k}=50\Rightarrow e^{-10k}=0{,}5\Rightarrow k=\ln2/10\approx0{,}0693\ \text{min}^{-1} \). Para 30 °C: \( 60e^{-kt}=10\Rightarrow e^{-kt}=1/6\Rightarrow t=\ln6/k=10\ln6/\ln2\approx25{,}8 \) min.</p><p><b>Resposta:</b> \( k\approx0{,}069 \) min⁻¹; \( t\approx25{,}8 \) min.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Logística com \( K=500 \), \( r=0{,}4 \) dia⁻¹ e \( N_0=20 \). (a) Quando \( N=250 \)? (b) Qual a taxa máxima de crescimento e em que \( N \) ela ocorre?</p>
  <details><summary>Dica</summary><p>Inflexão em \( t=\frac1r\ln\frac{K-N_0}{N_0} \). Taxa máxima: \( rK/4 \) em \( N=K/2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( 250=K/2 \) é o ponto de inflexão: \( t=\ln(480/20)/0{,}4=\ln24/0{,}4\approx7{,}9 \) dias. (b) \( rK/4=0{,}4\cdot500/4=50 \) indivíduos/dia, em \( N=250 \).</p><p><b>Resposta:</b> \( t\approx7{,}9 \) dias; taxa máxima 50/dia em \( N=250 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Medidas de dois órgãos de um animal: \( (x,y)=(2;\,3) \) e \( (32;\,24) \). Supondo \( y=c\,x^k \), encontre \( k \) e \( c \). Que tipo de alometria é essa?</p>
  <details><summary>Dica</summary><p>Divida as duas equações: \( 24/3=(32/2)^k \). Depois use um dos pontos para achar \( c \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( 8=16^k\Rightarrow k=\ln8/\ln16=3/4=0{,}75 \). Então \( c=3/2^{0{,}75}\approx1{,}78 \). Como \( k<1 \), é alometria <b>negativa</b>: \( y \) cresce, em termos relativos, mais devagar que \( x \).</p><p><b>Resposta:</b> \( y\approx1{,}78\,x^{0{,}75} \); alometria negativa.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Classifique o equilíbrio na origem de \( x'=y,\ y'=-4x-2y \). Dê os autovalores.</p>
  <details><summary>Dica</summary><p>Matriz \( A=\begin{pmatrix}0&1\\-4&-2\end{pmatrix} \). Calcule traço, determinante e \( \tau^2-4\Delta \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \tau=-2 \), \( \Delta=0\cdot(-2)-1\cdot(-4)=4 \), \( \tau^2-4\Delta=4-16=-12<0 \). Equação \( \lambda^2+2\lambda+4=0 \), \( \lambda=-1\pm i\sqrt3 \). Parte real negativa e parte imaginária não nula: <b>espiral estável</b> (oscilação amortecida, como uma mola com atrito).</p><p><b>Resposta:</b> espiral estável, \( \lambda=-1\pm i\sqrt3 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Um SIR tem \( \beta=0{,}6 \) e \( \gamma=0{,}3 \) (dia⁻¹). Calcule \( R_0 \), o valor de \( S \) no pico, o pico de infectados e a fração que deve ser vacinada para evitar a epidemia (suponha \( I(0)\to0 \)).</p>
  <details><summary>Dica</summary><p>\( R_0=\beta/\gamma \); pico em \( S=1/R_0 \); \( I_{\max}=1-1/R_0-\ln R_0/R_0 \); imunização \( 1-1/R_0 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( R_0=2 \). Pico com \( S=0{,}5 \). \( I_{\max}=1-0{,}5-\ln2/2\approx0{,}5-0{,}347=0{,}153 \). Vacinar \( 1-1/2=50\% \).</p><p><b>Resposta:</b> \( R_0=2 \); \( S=0{,}5 \); \( I_{\max}\approx15\% \); vacinar 50%.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9.</b> Num SIS com dinâmica vital, \( \beta=0{,}5 \), \( \gamma=0{,}3 \), \( \mu=0{,}05 \) (dia⁻¹). Calcule \( R_0 \) e a prevalência endêmica \( I^* \). Se a mortalidade natural (e a natalidade) subir para \( \mu=0{,}25 \), a doença persiste? Interprete.</p>
  <details><summary>Dica</summary><p>\( \theta=\gamma+\mu \), \( R_0=\beta/\theta \), \( I^*=1-1/R_0 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Com \( \mu=0{,}05 \): \( \theta=0{,}35 \), \( R_0=0{,}5/0{,}35\approx1{,}43 \), \( I^*=1-0{,}35/0{,}5=0{,}30 \). Com \( \mu=0{,}25 \): \( \theta=0{,}55>\beta \), \( R_0\approx0{,}91<1 \): a doença se extingue. Interpretação: com renovação rápida, os infectados saem (morrem) antes de transmitir o bastante.</p><p><b>Resposta:</b> \( R_0\approx1{,}43 \), \( I^*=30\% \); com \( \mu=0{,}25 \) não persiste.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10. (R)</b> Simule o SIS do exercício 9 (\( \mu=0{,}05 \)) com \( I(0)=0{,}01 \) e compare a simulação em \( t=60 \) com \( I^* \) e com a solução logística \( I(t)=K/\big(1+(K/I_0-1)e^{-rt}\big) \), \( K=I^* \), \( r=\beta-\theta \).</p>
  <details><summary>Dica</summary><p>Use a EDO reduzida em \( I \) (com \( S=1-I \)) e <code>ode()</code>. Compare em vários instantes.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>A EDO reduzida é \( I'=\beta(1-I)I-(\gamma+\mu)I \). A logística tem \( r=\beta-\theta=0{,}15 \) e \( K=0{,}30 \). Esperamos que simulação e fórmula coincidam, e que \( I(60) \) esteja muito perto de 0,30.</p>
  <pre class="r" data-pacotes="deSolve">library(deSolve)
beta &lt;- 0.5; gamma &lt;- 0.3; mu &lt;- 0.05
theta &lt;- gamma + mu
sis &lt;- function(t, y, p) list(p$beta * (1 - y) * y - p$theta * y)   # I' com S = 1 - I
tt &lt;- c(0, 10, 30, 60)
s &lt;- ode(c(I = 0.01), tt, sis, list(beta = beta, theta = theta))
K &lt;- 1 - theta / beta; r &lt;- beta - theta
formula &lt;- K / (1 + (K / 0.01 - 1) * exp(-r * tt))
round(cbind(t = tt, simulado = s[, "I"], formula = formula), 4)
c(R0 = beta / theta, I_eq = K)</pre>
  <p><b>Resposta:</b> as duas colunas coincidem e \( I(60)\approx0{,}299 \), perto de \( I^*=0{,}30 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11. (R)</b> Gere dados de resfriamento \( T=22+68e^{-0{,}07t} \) com ruído (\( \sigma=0{,}5 \) °C) para \( t=0,2,\dots,30 \) min e estime \( k \) por regressão linear de \( \ln(T-T_s) \) em \( t \), supondo \( T_s=22 \) conhecido.</p>
  <details><summary>Dica</summary><p>\( \ln(T-T_s)=\ln(T_0-T_s)-k\,t \) é uma reta: a inclinação estimada é \( -k \). Limite \( t\le30 \) para não tomar o log de diferenças minúsculas.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Linearizamos a solução da EDO e usamos <code>lm()</code>. O ruído é aditivo em \( T \), e o logaritmo o distorce quando \( T-T_s \) é pequeno; por isso a janela curta. Esperamos \( \hat k \) próximo de 0,07.</p>
  <pre class="r">set.seed(1)
t &lt;- seq(0, 30, by = 2)
Temp &lt;- 22 + 68 * exp(-0.07 * t) + rnorm(length(t), sd = 0.5)   # dados simulados
ajuste &lt;- lm(log(Temp - 22) ~ t)                                # ln(T - Ts) = ln(T0 - Ts) - k t
-coef(ajuste)["t"]                                              # estimativa de k
exp(coef(ajuste)["(Intercept)"]) + 22                           # estimativa de T0</pre>
  <p><b>Resposta:</b> \( \hat k\approx0{,}070 \) min⁻¹ e \( \hat T_0\approx 90 \) °C, perto dos valores verdadeiros (0,07 e 90).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R)</b> No modelo de Lotka-Volterra do capítulo (\( a=0{,}6 \), \( b=0{,}02 \), \( c=0{,}01 \)), dobre a mortalidade dos predadores de \( d=0{,}4 \) para \( d=0{,}8 \). Preveja o novo equilíbrio e confira simulando: as <i>médias temporais</i> de \( x \) e \( y \) ao longo de muitos ciclos devem aproximar o equilíbrio.</p>
  <details><summary>Dica</summary><p>Equilíbrio \( (d/c,\,a/b) \). Qual das duas populações muda?</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>O novo equilíbrio é \( (80,\,30) \): dobrar a mortalidade do predador dobra o equilíbrio das <b>presas</b>, e o dos predadores não muda (resultado contraintuitivo do modelo). Simulamos 200 unidades de tempo e tiramos a média; a média temporal só aproxima o equilíbrio, porque as oscilações não são simétricas.</p>
  <pre class="r" data-pacotes="deSolve">library(deSolve)
a &lt;- 0.6; b &lt;- 0.02; c &lt;- 0.01; d &lt;- 0.8
lv &lt;- function(t, y, p) {
  x &lt;- y[1]; z &lt;- y[2]
  list(c(p$a * x - p$b * x * z, p$c * x * z - p$d * z))
}
tt &lt;- seq(0, 200, by = 0.05)
sol &lt;- ode(c(x = 60, y = 20), tt, lv, list(a = a, b = b, c = c, d = d))
c(media_x = mean(sol[, "x"]), media_y = mean(sol[, "y"]))   # médias ao longo do tempo
c(eq_x = d / c, eq_y = a / b)                               # equilíbrio previsto</pre>
  <p><b>Resposta:</b> médias \( \approx(80{,}4;\ 30{,}0) \), próximas do equilíbrio previsto \( (80;\ 30) \).</p></details>
</div>
`,
    },
    {
      id: '7-18',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206611',
      html: String.raw`
<table>
<tr><th>Tópico</th><th>Equação</th><th>Solução e ideias-chave</th></tr>
<tr><td>Newton / mola</td><td>\( m x''=F \); \( x''=-\omega^2x \)</td><td>força constante: parábola; mola: \( \cos\omega t \), \( \omega=\sqrt{k/m} \), \( T=2\pi/\omega \)</td></tr>
<tr><td>EDO, PVI, campo</td><td>\( y'=f(t,y) \), \( y(0)=y_0 \)</td><td>solução é função; campo de direções: inclinação \( f(t,y) \); curvas não se cruzam</td></tr>
<tr><td>Classificação</td><td>ordem, linear, homogênea, autônoma</td><td>Euler: \( y_{n+1}=y_n+hf \); no R, <code>deSolve::ode</code></td></tr>
<tr><td>Exponencial</td><td>\( y'=ay \)</td><td>\( y_0e^{at} \); duplicação / meia-vida \( \ln2/|a| \); \( N'=(\lambda-\mu)N \)</td></tr>
<tr><td>Linear com fonte</td><td>\( y'=ay+b \)</td><td>\( y^*=-b/a \); \( y=y^*+(y_0-y^*)e^{at} \); estável se \( a<0 \); \( \tau=1/|a| \)</td></tr>
<tr><td>Limitado / Newton / difusão</td><td>\( y'=k(B-y) \); \( T'=-k(T-T_s) \); \( c'=\tfrac{PA}{V}(c_0-c) \)</td><td>aproximação exponencial do equilíbrio; célula esférica \( \kappa=3P/r \)</td></tr>
<tr><td>Logística</td><td>\( N'=rN(1-N/K) \)</td><td>\( N=K/(1+\tfrac{K-N_0}{N_0}e^{-rt}) \); equilíbrios 0 (instável), \( K \) (estável); taxa máx. \( rK/4 \) em \( K/2 \)</td></tr>
<tr><td>Infecção, 2ª ordem, autocatálise</td><td>\( \beta y(N-y) \); \( r(A-x)(B-x) \); \( r(s+y)(B-y) \)</td><td>ação das massas; S só quando o início é "pobre" em um fator; latência na autocatálise</td></tr>
<tr><td>von Bertalanffy</td><td>\( W'=\eta W^m-\kappa W \)</td><td>\( u=W^{1-m} \) linear; \( W_\infty=(\eta/\kappa)^{1/(1-m)} \); \( m=2/3 \) ou \( 3/4 \)</td></tr>
<tr><td>Alometria</td><td>\( \tfrac{y'}{y}=k\tfrac{x'}{x} \)</td><td>\( y=cx^k \); reta log-log; \( k \) = elasticidade; estimar com <code>lm(log(y) ~ log(x))</code></td></tr>
<tr><td>Sistema linear 2×2</td><td>\( \mathbf v'=A\mathbf v \)</td><td>\( \lambda^2-\tau\lambda+\Delta=0 \); estável se \( \tau<0,\Delta>0 \); sela se \( \Delta<0 \); espiral se \( \tau^2<4\Delta \); <code>eigen(A)</code></td></tr>
<tr><td>Compartimentos</td><td>\( X_j'=\text{entradas}-\text{saídas} \)</td><td>massa conservada; rúmen: pico em \( \ln(k_1/k_2)/(k_1-k_2) \); farmacocinética: \( m=De^{-k_{el}t} \), biexponencial</td></tr>
<tr><td>SI / SIS</td><td>\( I'=I[(\beta-\theta)-\beta I] \)</td><td>\( \theta=0,\mu,\gamma,\gamma+\mu \); persiste se \( \beta>\theta \); \( R_0=\beta/\theta \); \( I^*=1-1/R_0 \)</td></tr>
<tr><td>SIR</td><td>\( S'=-\beta SI,\ I'=\beta SI-\gamma I,\ R'=\gamma I \)</td><td>\( R_0=\beta/\gamma \); pico em \( S=1/R_0 \); \( z=1-e^{-R_0z} \); imunidade coletiva \( 1-1/R_0 \)</td></tr>
<tr><td>Lotka-Volterra</td><td>\( x'=ax-bxy,\ y'=cxy-dy \)</td><td>equilíbrio \( (d/c,a/b) \); ciclos fechados; \( V=cx-d\ln x+by-a\ln y \) conservada</td></tr>
</table>

<h3>Funções R do capítulo</h3>
<table>
<tr><th>Função</th><th>Para quê</th></tr>
<tr><td><code>deSolve::ode(y, times, func, parms)</code></td><td>resolve EDOs e sistemas; <code>func(t, y, p)</code> devolve <code>list(derivadas)</code></td></tr>
<tr><td><code>eigen(A)</code></td><td>autovalores e autovetores de um sistema linear</td></tr>
<tr><td><code>uniroot(f, c(a, b))</code></td><td>raiz de uma equação (tamanho final da epidemia)</td></tr>
<tr><td><code>which.max(x)</code>, <code>diff(x)</code></td><td>pico de uma curva; derivada numérica e períodos</td></tr>
<tr><td><code>lm(log(y) ~ log(x))</code>, <code>lm(log(y) ~ t)</code></td><td>estimar \( k \) alométrico ou taxa exponencial por linearização</td></tr>
</table>

<div class="sintese"><ul>
<li>Escreva a regra de mudança (balanço entrada − saída), identifique o tipo, ache equilíbrios e estabilidade, e só então resolva.</li>
<li>Muitos modelos são variações de dois blocos: \( y'=ay+b \) (aproximação exponencial) e o quadrático (logística).</li>
<li>Em sistemas, traço e determinante (ou \( R_0 \)) dão o destino sem resolver.</li>
</ul></div>
<p>Referências: Batschelet (1978), <i>Introdução à matemática para biocientistas</i>, cap. 11; Edelstein-Keshet (2005), <i>Mathematical Models in Biology</i>; von Bertalanffy (1957); West, Brown e Enquist (2001), <i>Nature</i> 413: 628-631. Aulas de J. O. Siqueira (MSP4092) em <a href="https://rpubs.com/josiqueira/1206611">rpubs.com/josiqueira/1206611</a>.</p>
`,
    },
  ],
});
