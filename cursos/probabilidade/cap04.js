registrarCapitulo('probabilidade', {
  n: 4,
  titulo: 'Variáveis aleatórias contínuas e mistas',
  objetivos: [
    'Trocar somas por integrais: PDF, CDF, esperança e variância no caso contínuo',
    'Obter a distribuição de uma função Y = g(X)',
    'Dominar uniforme, exponencial, normal e gama (e conhecer qui-quadrado, t, log-normal e beta)',
    'Lidar com variáveis mistas e com a função delta',
  ],
  secoes: [
    {
      id: '4-1',
      titulo: 'Variável contínua e função densidade (PDF)',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_1_1_pdf.php',
      html: String.raw`
        <p>No Capítulo 3, nossas variáveis davam saltos: 0, 1, 2 caras; 3 ou 4 clientes na fila. Agora vamos medir coisas que variam <b>sem saltos</b> — tempo de espera, altura, temperatura —, onde entre quaisquer dois números sempre cabe outro.</p>

        <p>Imagine um ônibus que chega em algum instante entre 0 e 10 minutos, sem preferência por nenhum horário. Qual é a chance de ele chegar <i>exatamente</i> em 3,000000... minutos (com infinitos zeros depois da vírgula)? <b>Zero.</b> Mas e a chance de chegar entre 3 e 4 minutos? Aí faz todo sentido dizer 10%. Como um evento pode ter probabilidade 0 em cada ponto isolado e, mesmo assim, somar 10% num trecho?</p>

        <p>Pense num dardo ideal, com a ponta sem espessura nenhuma, lançado sobre uma régua de 0 a 10. Existem infinitos pontos dentro desse pedaço finito: a chance de acertar um único ponto exato é zero, mesmo que o dardo <i>sempre</i> acerte algum ponto. Por isso, no mundo contínuo, a pergunta certa nunca é "qual a chance de dar exatamente 3?", e sim "qual a chance de cair <b>entre</b> 3 e 4?".</p>

        <div class="ideia"><p><b>Ideia central:</b> numa variável contínua, probabilidade é <b>área</b>, não altura. Pense na função densidade de probabilidade (PDF), escrita \(f_X(x)\), como a <b>concentração de tinta</b> ao longo do eixo — ou como um histograma cujas barras foram ficando infinitamente finas até formar uma curva suave. Onde a curva é mais alta, há mais "tinta" concentrada; a probabilidade de cair num intervalo \([a,b]\) é a <b>área</b> sob a curva naquele trecho.</p></div>

        <div class="formula">\[ P(a \le X \le b)=\int_a^b f_X(x)\,dx, \qquad f_X(x)\ge 0, \qquad \int_{-\infty}^{\infty} f_X(x)\,dx=1 \]</div>

        <p>Não se assuste com o símbolo de integral \(\int_a^b\): geometricamente, ele é apenas a ferramenta do Cálculo que soma a área sob a curva \(f_X(x)\) de \(a\) até \(b\). Duas consequências imediatas vêm dessa geometria:</p>
        <ul>
          <li><b>Pontos isolados não têm área:</b> um segmento vertical tem largura zero, logo \(P(X=x)=\int_x^x f_X(t)\,dt=0\). Por isso, incluir ou não as pontas do intervalo não muda o resultado: \(P(a &lt; X &lt; b)=P(a \le X \le b)\).</li>
          <li><b>CDF é área acumulada; PDF é a derivada:</b> a função de distribuição acumulada \(F_X(x)=P(X\le x)=\int_{-\infty}^{x} f_X(t)\,dt\) vai "varrendo" a área desde \(-\infty\) até \(x\). A taxa com que essa área cresce em cada ponto \(x\) é justamente a altura da curva naquele ponto, ou seja, \(f_X(x)=F_X'(x)\).</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: achando a constante e calculando a área</h4>
          <p>Seja \(f(x)=c\,x^2\) para \(0\le x\le 2\) (e 0 fora desse intervalo). Qual deve ser o valor de \(c\) para que \(f\) seja uma PDF válida? E quanto vale \(P(1&lt;X&lt;2)\)?</p>
          <p><b>Passo 1 (achar \(c\)):</b> a área total sob a curva precisa ser 1. Vamos lembrar a regra da potência para integrais: uma primitiva de \(x^n\) é \(\dfrac{x^{n+1}}{n+1}\). Aqui \(n=2\), então a primitiva de \(x^2\) é \(\dfrac{x^3}{3}\):</p>
          <div class="formula">\[ \int_0^2 c x^2\,dx = c\left[\frac{x^3}{3}\right]_0^2 = c\left(\frac{2^3}{3} - \frac{0^3}{3}\right) = c\cdot\frac{8}{3} = 1 \implies c = \frac{3}{8} \]</div>
          <p><b>Passo 2 (calcular \(P(1&lt;X&lt;2)\)):</b> agora integramos \(f(x)=\tfrac{3}{8}x^2\) de \(1\) até \(2\):</p>
          <div class="formula">\[ P(1&lt;X&lt;2) = \int_1^2 \frac{3}{8}x^2\,dx = \left[\frac{3}{8}\cdot\frac{x^3}{3}\right]_1^2 = \left[\frac{x^3}{8}\right]_1^2 = \frac{2^3}{8} - \frac{1^3}{8} = \frac{8-1}{8} = \frac{7}{8} \]</div>
          <p><b>Passo 3 (achar a CDF):</b> para qualquer \(x\) entre \(0\) e \(2\), acumulamos a área de \(0\) até \(x\):</p>
          <div class="formula">\[ F(x) = \int_0^x \frac{3}{8}t^2\,dt = \left[\frac{t^3}{8}\right]_0^x = \frac{x^3}{8} \]</div>
          <p>Fora de \([0,2]\), vale \(F(x)=0\) para \(x&lt;0\) (ainda não acumulou nada) e \(F(x)=1\) para \(x&gt;2\) (já acumulou tudo). Note que derivando \(x^3/8\) voltamos exatamente para \(3x^2/8\).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> a densidade \(f_X(x)\) <b>pode ser maior que 1</b>! Por exemplo, se \(f(x)=2\) em \(0\le x\le \tfrac{1}{2}\) e zero fora, o gráfico é um retângulo de base \(\tfrac{1}{2}\) e altura \(2\), cuja área é \(2\cdot\tfrac{1}{2}=1\). O que nunca pode passar de 1 é a <i>área</i> (a probabilidade), não a altura da curva.</p></div>

        <p>Mexa nos controles abaixo e observe como a probabilidade é exatamente a área sombreada entre \(a\) e \(b\):</p>
        <div class="viz" data-viz="continua" data-params='{"dist":"uniforme","valores":{"a":0,"b":10},"area":true}'></div>

        <div class="quiz" data-correta="2">
          <p>A função \(f(x)=2\) em \(0\le x\le 1/2\) (zero fora) é uma PDF válida?</p>
          <ol>
            <li>Não, porque vale mais que 1.</li>
            <li>Sim, porque é não negativa e a área total é 1.</li>
            <li>Não, porque uma PDF precisa ser decrescente.</li>
          </ol>
          <div class="explica">A condição é área total igual a 1 e \(f\ge0\). Altura 2 com base 1/2 dá área 1.</div>
        </div>

        <div class="sintese"><ul>
          <li>Contínua: probabilidade = área sob a PDF; pontos isolados têm probabilidade 0.</li>
          <li>PDF não negativa, com área total 1. CDF é a área acumulada; PDF é a derivada da CDF.</li>
          <li>Densidade é concentração de probabilidade (não é probabilidade em si) e pode passar de 1.</li>
        </ul></div>
      `,
    },
    {
      id: '4-2',
      titulo: 'Esperança e variância',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_1_2_expected_val_variance.php',
      html: String.raw`
        <p>Se você já entendeu esperança e variância no Capítulo 3, a boa notícia é que não há nenhuma ideia nova aqui — só uma troca de ferramentas. No caso discreto, somávamos cada valor multiplicado pelo seu peso \(P_X(x)\). No contínuo, a soma vira integral e o peso \(P_X(x)\) vira a densidade \(f_X(x)\).</p>

        <div class="ideia"><p><b>Ideia central:</b> imagine recortar em papelão a figura desenhada sob a curva \(f_X(x)\). A esperança \(E[X]\) é o <b>ponto de equilíbrio</b> (centro de massa) onde esse recorte equilibra na ponta do dedo. Tudo o que você já sabe sobre média e variância continua valendo intacto.</p></div>

        <table>
          <tr><th>Conceito</th><th>Caso discreto (Cap. 3)</th><th>Caso contínuo (Cap. 4)</th></tr>
          <tr><td>Função de peso</td><td>PMF: \(P_X(x)\)</td><td>PDF: \(f_X(x)\)</td></tr>
          <tr><td>Soma total = 1</td><td>\(\sum_x P_X(x) = 1\)</td><td>\(\int_{-\infty}^{\infty} f_X(x)\,dx = 1\)</td></tr>
          <tr><td>Probabilidade de intervalo</td><td>\(\sum_{a\le x\le b} P_X(x)\)</td><td>\(\int_a^b f_X(x)\,dx\)</td></tr>
          <tr><td>Esperança \(E[X]\)</td><td>\(\sum_x x\,P_X(x)\)</td><td>\(\int_{-\infty}^{\infty} x\,f_X(x)\,dx\)</td></tr>
          <tr><td>Esperança de \(g(X)\) (LOTUS)</td><td>\(\sum_x g(x)\,P_X(x)\)</td><td>\(\int_{-\infty}^{\infty} g(x)\,f_X(x)\,dx\)</td></tr>
        </table>

        <div class="formula">\[ E[X]=\int_{-\infty}^{\infty} x\,f_X(x)\,dx, \qquad E[g(X)]=\int_{-\infty}^{\infty} g(x)\,f_X(x)\,dx \]</div>
        <div class="formula">\[ \mathrm{Var}(X)=E[(X-\mu)^2]=E[X^2]-\mu^2, \qquad \mathrm{Var}(aX+b)=a^2\,\mathrm{Var}(X) \]</div>

        <p>A segunda fórmula da esperança (o famoso "truque do estatístico inconsciente", LOTUS) poupa muito trabalho: para calcular \(E[X^2]\), por exemplo, você não precisa achar a PDF de \(X^2\); basta trocar \(x\) por \(x^2\) dentro da integral. A linearidade também continua valendo: \(E[aX+b]=aE[X]+b\).</p>

        <div class="exemplo"><h4>Exemplo: \(f(x)=2x\) em \([0,1]\)</h4>
          <p>Aqui a densidade é uma rampa que sobe de \(0\) até \(2\) (um triângulo de base \(1\) e altura \(2\), área \(1\cdot 2/2=1\)). Vamos calcular \(E[X]\) e \(\mathrm{Var}(X)\) passo a passo, usando a regra \(\int x^n\,dx = x^{n+1}/(n+1)\):</p>
          <p><b>1. Esperança \(E[X]\):</b> multiplicamos \(f(x)=2x\) por \(x\), obtendo \(2x^2\):</p>
          <div class="formula">\[ E[X] = \int_0^1 x\cdot 2x\,dx = \int_0^1 2x^2\,dx = \left[2\cdot\frac{x^3}{3}\right]_0^1 = \frac{2\cdot 1^3}{3} - 0 = \frac{2}{3} \]</div>
          <p><b>2. Segundo momento \(E[X^2]\):</b> pela LOTUS, multiplicamos \(f(x)=2x\) por \(x^2\), obtendo \(2x^3\):</p>
          <div class="formula">\[ E[X^2] = \int_0^1 x^2\cdot 2x\,dx = \int_0^1 2x^3\,dx = \left[2\cdot\frac{x^4}{4}\right]_0^1 = \left[\frac{x^4}{2}\right]_0^1 = \frac{1^4}{2} - 0 = \frac{1}{2} \]</div>
          <p><b>3. Variância \(\mathrm{Var}(X)\):</b> usamos o atalho \(E[X^2]-(E[X])^2\):</p>
          <div class="formula">\[ \mathrm{Var}(X) = \frac{1}{2} - \left(\frac{2}{3}\right)^2 = \frac{1}{2} - \frac{4}{9} = \frac{9}{18} - \frac{8}{18} = \frac{1}{18} \]</div>
          <p>Note a intuição geométrica: como a densidade cresce da esquerda para a direita, há mais "massa" perto de \(1\), então o ponto de equilíbrio (\(2/3 \approx 0{,}67\)) fica deslocado para a direita do meio (\(0{,}5\)).</p>
        </div>

        <p>O gráfico abaixo mostra exatamente essa densidade \(2x\) (que é um caso especial da distribuição Beta, com \(\alpha=2\) e \(\beta=1\)). Repare na média deslocada para a direita:</p>
        <div class="viz" data-viz="continua" data-params='{"dist":"beta","valores":{"alfa":2,"beta":1},"area":false}'></div>

        <div class="quiz" data-correta="3">
          <p>Se \(\mathrm{Var}(X)=4\) e \(Y=3X-1\), quanto vale \(\mathrm{Var}(Y)\)?</p>
          <ol>
            <li>11</li>
            <li>12</li>
            <li>36</li>
          </ol>
          <div class="explica">\(\mathrm{Var}(3X-1)=3^2\cdot 4=36\). Somar ou subtrair constante só desloca o gráfico e não muda a dispersão.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(E[X]=\int x f(x)\,dx\) e \(E[g(X)]=\int g(x)f(x)\,dx\) (LOTUS).</li>
          <li>\(\mathrm{Var}(X)=E[X^2]-(E[X])^2\); \(\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)\).</li>
          <li>Mesmas propriedades do caso discreto: só trocamos \(\sum\) por \(\int\) e PMF por PDF.</li>
        </ul></div>
      `,
    },
    {
      id: '4-3',
      titulo: 'Funções de variáveis contínuas',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_1_3_functions_continuous_var.php',
      html: String.raw`
        <p>Se o lado \(X\) de um quadrado é sorteado ao acaso, qual é a distribuição da sua área \(Y=X^2\)? Em geral, quando conhecemos a densidade de \(X\) e aplicamos uma função \(Y=g(X)\), como descobrir a densidade de \(Y\)?</p>

        <div class="ideia"><p><b>Ideia central:</b> não tente transformar a PDF diretamente de cabeça — <b>passe sempre pela CDF</b>. Por quê? Porque probabilidades de eventos (como "\(Y\le y\)") são imunes a distorções de escala: basta traduzir o evento "\(g(X)\le y\)" para a linguagem de \(X\), calcular a probabilidade usando o que já sabemos sobre \(X\) e, só no último passo, derivar para obter \(f_Y(y)\).</p></div>

        <p><b>Passo a passo (método da CDF — funciona sempre):</b></p>
        <ol>
          <li>Descubra qual é o intervalo de valores possíveis de \(Y\).</li>
          <li>Para um \(y\) dentro desse intervalo, escreva \(F_Y(y)=P(g(X)\le y)\) e isole \(X\) dentro da probabilidade.</li>
          <li>Calcule essa probabilidade usando \(F_X\) ou integrando \(f_X\).</li>
          <li>Derive em relação a \(y\): \(f_Y(y)=F_Y'(y)\).</li>
        </ol>

        <p><b>Atalho para funções monótonas (só crescem ou só decrescem):</b> se \(g\) é estritamente crescente ou decrescente e derivável, podemos ir direto para a densidade usando a inversa \(x=g^{-1}(y)\):</p>
        <div class="formula">\[ f_Y(y)=f_X\big(g^{-1}(y)\big)\left|\frac{d\,g^{-1}(y)}{dy}\right| \]</div>

        <p><b>De onde vem esse fator \(\left|\dfrac{d\,g^{-1}(y)}{dy}\right|\)?</b> Pense numa régua de borracha onde está pintada a densidade de \(X\). Se fizermos \(Y=2X\), esticamos a régua para o dobro do tamanho: a mesma probabilidade que antes cabia num tracinho de largura \(dx\) agora fica espalhada num trecho de largura \(dy = 2\,dx\). Como a área (probabilidade) precisa continuar a mesma, dobrar a base obriga a <b>cortar a altura (densidade) pela metade</b>! Esse fator é justamente \(\left|\dfrac{dx}{dy}\right|=\dfrac{1}{2}\). Se a função comprimir a régua, a densidade sobe; o módulo \(|\cdot|\) serve apenas para manter a densidade positiva quando a função é decrescente (inverte a régua).</p>

        <div class="exemplo"><h4>Exemplo 1: \(Y=X^2\) com \(X\sim U(-1,1)\)</h4>
          <p>Aqui \(g(x)=x^2\) não é monótona (tanto valores negativos quanto positivos viram o mesmo quadrado), então o método da CDF brilha. Como \(X\) vai de \(-1\) a \(1\), o quadrado \(Y=X^2\) varia em \([0,1]\).</p>
          <p>Para qualquer \(y\in[0,1]\), dizer que \(X^2 \le y\) significa que \(X\) está entre \(-\sqrt{y}\) e \(+\sqrt{y}\):</p>
          <div class="formula">\[ F_Y(y) = P(X^2 \le y) = P(-\sqrt{y} \le X \le \sqrt{y}) \]</div>
          <p>Como \(X\) é uniforme em \([-1,1]\) (comprimento total \(1-(-1)=2\)), a probabilidade é o comprimento do trecho \([-\sqrt{y},\sqrt{y}]\), que mede \(\sqrt{y}-(-\sqrt{y})=2\sqrt{y}\), dividido por \(2\):</p>
          <div class="formula">\[ F_Y(y) = \frac{2\sqrt{y}}{2} = \sqrt{y} = y^{1/2} \]</div>
          <p>Por fim, derivamos \(y^{1/2}\) usando a regra da potência \((y^n)' = n\,y^{n-1}\):</p>
          <div class="formula">\[ f_Y(y) = F_Y'(y) = \frac{1}{2}y^{-1/2} = \frac{1}{2\sqrt{y}} \qquad (0 &lt; y \le 1) \]</div>
          <p>Repare que a densidade explode perto de \(0\): números pequenos (como \(0{,}1\) ou \(-0{,}2\)) ficam ainda menores ao quadrado (\(0{,}01\) e \(0{,}04\)), empilhando muita probabilidade perto do zero.</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 360 210" style="max-width:420px;width:100%" role="img" aria-label="Parábola y igual a x ao quadrado com o intervalo de x correspondente a Y menor ou igual a y">
            <line x1="30" y1="170" x2="340" y2="170" stroke="currentColor" stroke-width="1"/>
            <line x1="180" y1="30" x2="180" y2="175" stroke="currentColor" stroke-width="1"/>
            <polyline fill="none" stroke="var(--c1)" stroke-width="2.5" points="60,40 90,97 120,138 150,162 180,170 210,162 240,138 270,97 300,40"/>
            <line x1="60" y1="106" x2="300" y2="106" stroke="var(--c2)" stroke-width="1.5" stroke-dasharray="5 4"/>
            <line x1="96" y1="170" x2="264" y2="170" stroke="var(--c2)" stroke-width="6"/>
            <line x1="96" y1="106" x2="96" y2="170" stroke="var(--muted)" stroke-dasharray="2 3"/>
            <line x1="264" y1="106" x2="264" y2="170" stroke="var(--muted)" stroke-dasharray="2 3"/>
            <text x="304" y="104" font-size="13" fill="var(--c2)">y</text>
            <text x="60" y="188" font-size="12" fill="currentColor">-1</text>
            <text x="296" y="188" font-size="12" fill="currentColor">1</text>
            <text x="76" y="200" font-size="12" fill="var(--c2)">-√y</text>
            <text x="252" y="200" font-size="12" fill="var(--c2)">√y</text>
            <text x="150" y="60" font-size="12" fill="var(--c1)">Y = X²</text>
          </svg>
          <figcaption>Para "Y ≤ y", X precisa estar entre −√y e √y (segmento grosso).</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo 2: gerando uma exponencial a partir de uma uniforme</h4>
          <p>Seja \(U\sim U(0,1)\) e defina \(Y=-\ln(U)/\lambda\), com \(\lambda &gt; 0\). Como \(0 &lt; U &lt; 1\), o logaritmo \(\ln(U)\) é sempre negativo, logo \(Y\) é sempre positivo (\(y \ge 0\)). Vamos achar \(F_Y(y)\) cuidando de cada passagem algébrica:</p>
          <ol>
            <li>Comece pela definição: \(F_Y(y) = P(Y \le y) = P\!\left(-\dfrac{\ln U}{\lambda} \le y\right)\).</li>
            <li>Multiplique os dois lados por \(\lambda\) (que é positivo, então o sinal \(\le\) não muda): \(P(-\ln U \le \lambda y)\).</li>
            <li>Multiplique os dois lados por \(-1\). <b>Atenção:</b> multiplicar uma desigualdade por número negativo <b>inverte o sinal</b> (\(\le\) vira \(\ge\)): \(P(\ln U \ge -\lambda y)\).</li>
            <li>Aplique a exponencial \(e^{(\cdot)}\) nos dois lados (como \(e^t\) é crescente, o sinal \(\ge\) se mantém): \(P(U \ge e^{-\lambda y})\).</li>
          </ol>
          <p>Como \(U\sim U(0,1)\) e \(e^{-\lambda y}\) está entre \(0\) e \(1\), a chance de cair entre \(e^{-\lambda y}\) e \(1\) é o comprimento desse intervalo:</p>
          <div class="formula">\[ F_Y(y) = P(U \ge e^{-\lambda y}) = 1 - e^{-\lambda y} \qquad (y \ge 0) \]</div>
          <p>Essa é exatamente a CDF de uma exponencial de taxa \(\lambda\) (que veremos na seção 4-5)! É exatamente esse truque que os computadores usam para sortear tempos de espera a partir de um gerador simples de números entre 0 e 1.</p>
        </div>

        <pre class="python">import numpy as np
import matplotlib.pyplot as plt

lam = 2.0
u = np.random.rand(100000)
y = -np.log(u) / lam
plt.hist(y, bins=60, density=True, alpha=0.6, label="simulado")
t = np.linspace(0, 3, 200)
plt.plot(t, lam * np.exp(-lam * t), label="densidade exponencial")
plt.legend()
plt.show()</pre>

        <div class="quiz" data-correta="1">
          <p>Para \(X\sim U(0,1)\) e \(Y=\sqrt X\), qual é \(F_Y(y)\) em \(0\le y\le1\)?</p>
          <ol>
            <li>\(y^2\)</li>
            <li>\(\sqrt y\)</li>
            <li>\(2y\)</li>
          </ol>
          <div class="explica">\(P(\sqrt X\le y)=P(X\le y^2)=y^2\), pois a CDF da uniforme em [0,1] é \(F_X(t)=t\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Método geral: escreva \(F_Y(y)=P(g(X)\le y)\), isole \(X\) (cuidado ao multiplicar por negativo!) e derive no fim.</li>
          <li>Se \(g\) é monótona: \(f_Y(y)=f_X(g^{-1}(y))\,|d g^{-1}/dy|\), onde o fator corrige o esticamento ou compressão da régua.</li>
          <li>Se \(g\) dobra o eixo (como \(x^2\)), o método da CDF evita erros e já junta todos os ramos.</li>
        </ul></div>
      `,
    },
    {
      id: '4-4',
      titulo: 'Distribuição uniforme',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_2_1_uniform.php',
      html: String.raw`
        <p>A distribuição contínua mais simples de todas é o sorteio "sem favoritos" dentro de um intervalo \([a,b]\): o ônibus que pode chegar a qualquer instante entre 0 e 10 minutos, ou um ponteiro que gira e para num ângulo qualquer.</p>

        <div class="ideia"><p><b>Ideia central:</b> se nenhum trecho do intervalo \([a,b]\) é privilegiado, a densidade tem de ser <b>constante</b> — um retângulo perfeitamente plano. Como a área de um retângulo é \(\text{base}\times\text{altura}\) e a área total tem de valer 1, uma base de tamanho \(b-a\) obriga a altura a ser exatamente \(\dfrac{1}{b-a}\).</p></div>

        <div class="formula">\[ X\sim U(a,b):\quad f_X(x)=\frac{1}{b-a}\ (a\le x\le b), \qquad F_X(x)=\frac{x-a}{b-a}\ (a\le x\le b) \]</div>
        <div class="formula">\[ E[X]=\frac{a+b}{2}, \qquad \mathrm{Var}(X)=\frac{(b-a)^2}{12} \]</div>

        <p>Essa geometria retangular facilita demais as contas: para achar a probabilidade de cair num subintervalo \([c,d]\) dentro de \([a,b]\), você só calcula a área de um retângulo menor de base \(d-c\) e altura \(\tfrac{1}{b-a}\):</p>
        <div class="formula">\[ P(c \le X \le d) = (d-c)\cdot\frac{1}{b-a} = \frac{d-c}{b-a} = \frac{\text{comprimento favorável}}{\text{comprimento total}} \]</div>

        <p>A CDF \(F_X(x)\) vale \(0\) antes de \(a\), sobe em linha reta até \(1\) em \(b\), e fica estacionada em \(1\) dali em diante. A média é o ponto médio \((a+b)/2\) (o centro do retângulo), e a variância cresce com o quadrado da largura.</p>

        <div class="exemplo"><h4>Exemplo: o ônibus</h4>
          <p>O tempo de espera é \(X\sim U(0,10)\) minutos (comprimento total \(10\)).</p>
          <p><b>Esperar mais de 7 minutos:</b> o trecho favorável é \((7,10)\), de comprimento \(10-7=3\). Logo \(P(X&gt;7)=\dfrac{10-7}{10}=0{,}3\).</p>
          <p><b>Média e dispersão:</b> \(E[X]=\dfrac{0+10}{2}=5\) min e \(\mathrm{Var}(X)=\dfrac{(10-0)^2}{12}=\dfrac{100}{12}\approx 8{,}33\) min², com desvio-padrão \(\sqrt{8{,}33}\approx 2{,}89\) min.</p>
          <p><b>Condicionando:</b> você já esperou 5 minutos e o ônibus não veio. Qual a chance de passar de 8 minutos? Pela definição de probabilidade condicional:</p>
          <div class="formula">\[ P(X&gt;8\mid X&gt;5)=\frac{P(X&gt;8)}{P(X&gt;5)}=\frac{0{,}2}{0{,}5}=0{,}4 \]</div>
          <p>Faz todo sentido: sabendo que passou de 5, sobrou o intervalo \((5,10)\) de comprimento 5, e o trecho \((8,10)\) mede 2 — exatamente \(2/5=0{,}4\). Condicionada a um trecho menor, a uniforme continua uniforme!</p>
        </div>

        <div class="viz" data-viz="continua" data-params='{"dist":"uniforme","valores":{"a":2,"b":8},"area":true}'></div>

        <div class="quiz" data-correta="2">
          <p>Se \(X\sim U(0,12)\), quanto vale \(\mathrm{Var}(X)\)?</p>
          <ol>
            <li>6</li>
            <li>12</li>
            <li>144</li>
          </ol>
          <div class="explica">\((12-0)^2/12=144/12=12\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(U(a,b)\): retângulo de base \(b-a\) e altura \(1/(b-a)\), garantindo área 1.</li>
          <li>Probabilidade de subintervalo = comprimento favorável dividido por comprimento total.</li>
          <li>Média \((a+b)/2\); variância \((b-a)^2/12\).</li>
        </ul></div>
      `,
    },
    {
      id: '4-5',
      titulo: 'Distribuição exponencial',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_2_2_exponential.php',
      html: String.raw`
        <p>No Capítulo 3, a distribuição <b>Geométrica</b> contava quantas tentativas discretas precisávamos esperar até o primeiro sucesso — e tinha uma mania curiosa: fracassar dez vezes seguidas não deixava o próximo lançamento "mais perto" de dar certo. Agora imagine que, em vez de contar tentativas, ligamos um cronômetro contínuo e esperamos um evento acontecer (uma ligação no call center, o decaimento de um átomo, a falha de um componente). Essa é a <b>exponencial</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> a exponencial é a <b>versão contínua da geométrica</b>. Ela modela o tempo de espera até um evento que ocorre a uma taxa constante \(\lambda\) (eventos por unidade de tempo) e <b>sem memória</b>: o tempo que você já esperou não ajuda nem atrapalha o que falta esperar.</p></div>

        <div class="formula">\[ X\sim \mathrm{Exp}(\lambda):\quad f_X(x)=\lambda e^{-\lambda x}\ (x\ge0), \qquad F_X(x)=1-e^{-\lambda x} \]</div>
        <div class="formula">\[ E[X]=\frac{1}{\lambda}, \qquad \mathrm{Var}(X)=\frac{1}{\lambda^2}, \qquad P(X&gt;x)=e^{-\lambda x} \]</div>
        <div class="formula">\[ \text{Falta de memória: } P(X&gt;s+t\mid X&gt;s)=P(X&gt;t) \]</div>

        <p><b>O que "falta de memória" quer dizer no dia a dia?</b> Suponha que você já esperou \(s=10\) minutos pelo atendimento. A chance de ainda esperar mais \(t=5\) minutos (ou seja, passar de \(15\) no total) é exatamente igual à chance de quem acabou de chegar esperar mais de \(5\) minutos. O relógio "esquece" o passado; o sistema não se cansa e nem fica "devendo" um evento.</p>

        <p><b>Prova passo a passo da falta de memória:</b> vamos usar a definição de probabilidade condicional e a fórmula da cauda \(P(X&gt;x)=e^{-\lambda x}\):</p>
        <div class="formula">\[ P(X&gt;s+t\mid X&gt;s) = \frac{P(X&gt;s+t \text{ e } X&gt;s)}{P(X&gt;s)} = \frac{P(X&gt;s+t)}{P(X&gt;s)} \]</div>
        <p>(Porque se \(X\) já é maior que \(s+t\), com \(t&gt;0\), ele automaticamente é maior que \(s\)!) Agora substituímos a exponencial e cortamos o termo comum:</p>
        <div class="formula">\[ \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = \frac{e^{-\lambda s}\cdot e^{-\lambda t}}{e^{-\lambda s}} = e^{-\lambda t} = P(X&gt;t) \]</div>

        <p>A exponencial é a <i>única</i> distribuição contínua com essa propriedade. Ela também tem ligação direta com a distribuição de Poisson do Capítulo 3: se eventos chegam aleatoriamente à taxa média de \(\lambda\) por hora (processo de Poisson), o tempo entre duas chegadas consecutivas segue \(\mathrm{Exp}(\lambda)\).</p>

        <div class="exemplo"><h4>Exemplo: fila de atendimento</h4>
          <p>O tempo médio de espera é de 4 minutos. Como a média é \(1/\lambda = 4\), a taxa é \(\lambda = 1/4 = 0{,}25\) atendimento por minuto.</p>
          <p><b>Chance de esperar mais de 6 minutos:</b> \(P(X&gt;6)=e^{-(1/4)\cdot 6}=e^{-1{,}5}\approx 0{,}223\) (cerca de 22,3%).</p>
          <p><b>Já esperou 4 minutos; qual a chance de passar de 10 minutos no total?</b> Passar de 10 significa esperar <i>mais 6 minutos</i> além dos 4 já gastos. Pela falta de memória:</p>
          <div class="formula">\[ P(X&gt;10\mid X&gt;4) = P(X&gt;4+6\mid X&gt;4) = P(X&gt;6) = e^{-1{,}5} \approx 0{,}223 \]</div>
          <p>Os 4 minutos já passados na fila não melhoram (nem pioram) suas chances daqui para frente.</p>
        </div>

        <div class="viz" data-viz="continua" data-params='{"dist":"exponencial","valores":{"lambda":0.25},"area":true}'></div>

        <div class="atencao"><p><b>Pegadinha clássica:</b> \(\lambda\) é a <i>taxa</i> e \(1/\lambda\) é a <i>média</i>. "Média de 4 minutos" significa \(\lambda=1/4=0{,}25\) (um quarto de evento por minuto), e <b>não</b> \(\lambda=4\). Sempre confira se o enunciado deu a média ou a taxa!</p></div>

        <div class="quiz" data-correta="3">
          <p>Uma peça dura, em média, 200 horas (exponencial). Ela já funcionou 300 horas. A probabilidade de durar mais 200 é:</p>
          <ol>
            <li>menor que a de uma peça nova durar 200</li>
            <li>maior que a de uma peça nova durar 200</li>
            <li>igual a \(e^{-1}\), a mesma de uma peça nova</li>
          </ol>
          <div class="explica">Sem memória: \(P(X&gt;500\mid X&gt;300)=P(X&gt;200)=e^{-200/200}=e^{-1}\approx0{,}368\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\mathrm{Exp}(\lambda)\): versão contínua da geométrica; \(f=\lambda e^{-\lambda x}\), \(P(X&gt;x)=e^{-\lambda x}\).</li>
          <li>Média \(1/\lambda\) e variância \(1/\lambda^2\) (cuidado para não confundir taxa com média!).</li>
          <li>Sem memória: \(P(X&gt;s+t\mid X&gt;s)=P(X&gt;t)\); modela o tempo entre chegadas num processo de Poisson.</li>
        </ul></div>
      `,
    },
    {
      id: '4-6',
      titulo: 'Distribuição normal (gaussiana)',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_2_3_normal.php',
      html: String.raw`
        <p>Alturas de pessoas, erros de medição em laboratório, ruído eletrônico: por que fenômenos tão diferentes acabam desenhando a mesma curva em forma de sino? (No Capítulo 7 veremos o motivo profundo no Teorema Central do Limite: somar muitos efeitos pequenos e independentes quase sempre gera um sino.)</p>

        <div class="ideia"><p><b>Ideia central:</b> uma normal fica completamente definida por dois números: a <b>média</b> \(\mu\) (onde fica o pico do sino) e o <b>desvio-padrão</b> \(\sigma\) (o quão aberto ou estreito é o sino). E o melhor: qualquer normal pode ser convertida na <b>normal padrão</b> \(Z\sim N(0,1)\) — o que permite usar uma única tabela para todos os problemas do mundo.</p></div>

        <p><b>Traduzindo os símbolos:</b></p>
        <ul>
          <li>\(X\sim N(\mu,\sigma^2)\) lê-se: "\(X\) segue uma distribuição normal com média \(\mu\) e <b>variância</b> \(\sigma^2\)" (logo o desvio-padrão é \(\sigma\)).</li>
          <li><b>O z-score (padronização):</b> \(Z = \dfrac{X-\mu}{\sigma}\) responde a uma pergunta bem cotidiana: <i>"quantos desvios-padrão o valor \(X\) está acima (se positivo) ou abaixo (se negativo) da média?"</i>. Por exemplo, se a média da turma é 70 e o desvio-padrão é 10, tirar 85 é ficar \(15\) pontos acima — ou seja, \(z = +1{,}5\) desvios-padrão acima da média.</li>
          <li>\(\Phi(z) = P(Z \le z)\) é a CDF da normal padrão: representa a <b>área sob o sino padrão à esquerda do número \(z\)</b>. Como a integral da curva normal não tem fórmula fechada elementar, lemos \(\Phi(z)\) numa tabela ou no computador.</li>
        </ul>

        <div class="formula">\[ X\sim N(\mu,\sigma^2):\quad f_X(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right) \]</div>
        <div class="formula">\[ Z=\frac{X-\mu}{\sigma}\sim N(0,1), \qquad P(X\le x)=\Phi\!\left(\frac{x-\mu}{\sigma}\right), \qquad \Phi(-z)=1-\Phi(z) \]</div>

        <p><b>Como ler a tabela e lidar com \(z\) negativo?</b> A tabela abaixo só traz valores positivos de \(z\) (metade direita do sino). E se precisarmos de \(\Phi(-1)\), a área à esquerda de \(-1\)? Como o sino é perfeitamente simétrico em torno do \(0\), a ponta esquerda (abaixo de \(-1\)) tem exatamente a mesma área que a ponta direita (acima de \(+1\)). Como a área total é \(1\) e a área à esquerda de \(+1\) é \(\Phi(1)=0{,}8413\), o que sobra à direita de \(+1\) é \(1-0{,}8413=0{,}1587\). Daí vem a regra de ouro \(\Phi(-z)=1-\Phi(z)\).</p>

        <table>
          <tr><th>z</th><th>0,5</th><th>1</th><th>1,5</th><th>2</th><th>2,5</th><th>3</th><th>1,645</th><th>1,96</th></tr>
          <tr><td>\(\Phi(z)\)</td><td>0,6915</td><td>0,8413</td><td>0,9332</td><td>0,9772</td><td>0,9938</td><td>0,9987</td><td>0,95</td><td>0,975</td></tr>
        </table>
        <p><b>Regra prática 68-95-99,7:</b> numa normal, cerca de 68% dos valores ficam a até 1 desvio-padrão da média, 95% a até 2 desvios e 99,7% a até 3 desvios. Além disso, qualquer transformação linear de uma normal continua sendo normal: \(aX+b\sim N(a\mu+b,\ a^2\sigma^2)\).</p>

        <div class="exemplo"><h4>Exemplo: alturas passo a passo</h4>
          <p>Suponha que a altura (em cm) de uma população siga \(X\sim N(170,\,10^2)\), ou seja, média \(\mu=170\) e desvio-padrão \(\sigma=10\).</p>
          <p><b>1. Qual é a chance de alguém medir mais de 185 cm?</b></p>
          <p>Primeiro convertemos 185 para z-score: \(z = \dfrac{185-170}{10} = \dfrac{15}{10} = 1{,}5\) (1,5 desvio-padrão acima da média). Na tabela, a área à esquerda de \(1{,}5\) é \(\Phi(1{,}5)=0{,}9332\). Como queremos <i>mais</i> que 185 (a área à direita), subtraímos de 1:</p>
          <div class="formula">\[ P(X&gt;185) = 1 - P(X\le 185) = 1 - \Phi(1{,}5) = 1 - 0{,}9332 = 0{,}0668 \]</div>
          <p><b>2. Qual é a chance de ficar entre 160 cm e 180 cm?</b></p>
          <p>Padronizamos as duas pontas: \(160\) vira \(z_1 = \dfrac{160-170}{10} = -1\) e \(180\) vira \(z_2 = \dfrac{180-170}{10} = +1\). A área entre os dois é a área até \(+1\) menos a área até \(-1\):</p>
          <div class="formula">\[ P(160&lt;X&lt;180) = \Phi(1) - \Phi(-1) = \Phi(1) - \big(1 - \Phi(1)\big) = 0{,}8413 - 0{,}1587 = 0{,}6826 \]</div>
          <p>Exatamente os ~68% previstos pela regra prática!</p>
        </div>

        <div class="viz" data-viz="continua" data-params='{"dist":"normal","valores":{"mu":170,"sigma":10},"area":true}'></div>

        <pre class="python">from scipy.stats import norm
print(1 - norm.cdf(185, loc=170, scale=10))   # P(X &gt; 185)
print(norm.cdf(180, 170, 10) - norm.cdf(160, 170, 10))
print(norm.ppf(0.975))                          # z tal que Phi(z) = 0,975</pre>

        <div class="atencao"><p><b>Pegadinha:</b> na notação \(N(\mu,\sigma^2)\), o segundo número é a <i>variância</i>, não o desvio-padrão. Em \(N(5,4)\), a variância é 4, então o desvio-padrão é \(\sigma=\sqrt{4}=2\), e não 4!</p></div>

        <div class="quiz" data-correta="1">
          <p>Para \(Z\sim N(0,1)\), quanto vale \(P(Z&lt;-1{,}96)\)?</p>
          <ol>
            <li>0,025</li>
            <li>0,975</li>
            <li>0,05</li>
          </ol>
          <div class="explica">Por simetria, \(\Phi(-1{,}96)=1-\Phi(1{,}96)=1-0{,}975=0{,}025\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(N(\mu,\sigma^2)\): sino simétrico centrado em \(\mu\), com desvio-padrão \(\sigma\).</li>
          <li>Z-score \(Z=(X-\mu)/\sigma\) mede quantos desvios o valor está da média; use \(\Phi\) e \(\Phi(-z)=1-\Phi(z)\).</li>
          <li>Transformação linear de normal continua normal; regra 68-95-99,7.</li>
        </ul></div>
      `,
    },
    {
      id: '4-7',
      titulo: 'Distribuição gama',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_2_4_Gamma_distribution.php',
      html: String.raw`
        <p>A exponencial mede o tempo de espera até o <b>primeiro</b> evento. Mas e se um serviço só terminar depois de passar por 3 etapas seguidas, ou se você quiser saber quanto tempo leva até chegarem 5 pedidos? É aí que entra a distribuição <b>gama</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> faça a ponte com o Capítulo 3! Lá, a distribuição de <b>Pascal</b> (binomial negativa) contava quantas tentativas discretas eram necessárias para conseguir \(m\) sucessos. A <b>Gama</b> é a versão contínua da Pascal: quando \(\alpha\) é inteiro, \(\mathrm{Gama}(\alpha,\lambda)\) é o tempo total de espera até acontecerem \(\alpha\) eventos independentes — isto é, a <b>soma de \(\alpha\) exponenciais independentes</b> de taxa \(\lambda\).</p></div>

        <p><b>Desmistificando a função \(\Gamma(\alpha)\):</b> a fórmula da gama traz um símbolo grego que costuma assustar à primeira vista, \(\Gamma(\alpha)=\int_0^\infty t^{\alpha-1}e^{-t}\,dt\). Respire tranquilo: pense nela apenas como um <b>fatorial turbinado</b> que funciona até para números quebrados! Para qualquer inteiro positivo \(n\), ela devolve simplesmente:</p>
        <div class="formula">\[ \Gamma(n) = (n-1)! \qquad \text{(por exemplo, } \Gamma(1)=0!=1,\ \Gamma(3)=2!=2,\ \Gamma(4)=3!=6\text{)} \]</div>
        <p>Para valores não inteiros, valem duas propriedades muito úteis: \(\Gamma(\alpha+1)=\alpha\,\Gamma(\alpha)\) e \(\Gamma(1/2)=\sqrt{\pi}\).</p>

        <div class="formula">\[ X\sim \mathrm{Gama}(\alpha,\lambda):\quad f_X(x)=\frac{\lambda^\alpha x^{\alpha-1}e^{-\lambda x}}{\Gamma(\alpha)}\ (x&gt;0) \]</div>
        <div class="formula">\[ E[X]=\frac{\alpha}{\lambda}, \qquad \mathrm{Var}(X)=\frac{\alpha}{\lambda^2} \]</div>

        <p>Repare como a média e a variância fazem sentido imediato quando \(\alpha\) é inteiro: se cada exponencial tem média \(1/\lambda\) e variância \(1/\lambda^2\), somar \(\alpha\) delas independentes dá média \(\alpha/\lambda\) e variância \(\alpha/\lambda^2\)! Casos especiais famosos: \(\alpha=1\) devolve a exponencial; \(\alpha=k/2,\ \lambda=1/2\) gera a qui-quadrado (seção 4-8).</p>

        <p><b>De onde vem a cauda de Erlang (quando \(\alpha\) é inteiro)?</b> Pense num processo de Poisson de taxa \(\lambda\). Dizer que o tempo \(X\) até o \(\alpha\)-ésimo evento é <b>maior que \(x\)</b> (\(X&gt;x\)) é exatamente a mesma coisa que dizer: <i>"na janela de tempo \([0,x]\), ainda não aconteceram \(\alpha\) eventos"</i> — ou seja, aconteceram \(0, 1, \dots, \alpha-1\) eventos! Como o número de eventos em \([0,x]\) segue uma Poisson de média \(\lambda x\) (Capítulo 3), basta somar essas probabilidades de Poisson:</p>
        <div class="formula">\[ P(X&gt;x)=e^{-\lambda x}\sum_{j=0}^{\alpha-1}\frac{(\lambda x)^j}{j!} \]</div>

        <div class="exemplo"><h4>Exemplo: três etapas de um serviço</h4>
          <p>Um atendimento passa por 3 etapas independentes, cada uma com duração exponencial de média meia hora. Se a média é \(0{,}5\) h, a taxa é \(\lambda = 1/0{,}5 = 2\) etapas por hora. O tempo total é \(T\sim\mathrm{Gama}(3,2)\).</p>
          <p><b>Média e variância:</b> \(E[T]=\dfrac{3}{2}=1{,}5\) h e \(\mathrm{Var}(T)=\dfrac{3}{2^2}=\dfrac{3}{4}=0{,}75\) h².</p>
          <p><b>Chance de terminar em até 1 hora, \(P(T\le 1)\):</b> primeiro calculamos a cauda \(P(T&gt;1)\) pela fórmula de Erlang com \(\alpha=3\) e \(\lambda x = 2\cdot 1 = 2\), somando para \(j=0, 1, 2\):</p>
          <div class="formula">\[ P(T&gt;1) = e^{-2}\left(\frac{2^0}{0!} + \frac{2^1}{1!} + \frac{2^2}{2!}\right) = e^{-2}(1 + 2 + 2) = 5e^{-2} \approx 0{,}677 \]</div>
          <p>Logo, a chance de terminar em até 1 hora é o complemento: \(P(T\le 1)=1-5e^{-2}\approx 0{,}323\) (cerca de 32,3%).</p>
        </div>

        <p>Varie \(\alpha\) nos controles abaixo e veja a curva deixar de ser uma "rampa exponencial" (\(\alpha=1\)) e ganhar a forma de um sino assimétrico:</p>
        <div class="viz" data-viz="continua" data-params='{"dist":"gamma","valores":{"alfa":3,"lambda":1,"beta":1},"area":true}'></div>

        <div class="quiz" data-correta="2">
          <p>Soma de 5 exponenciais independentes, cada uma com taxa 0,5. Qual a média da soma?</p>
          <ol>
            <li>2,5</li>
            <li>10</li>
            <li>5</li>
          </ol>
          <div class="explica">Gama(5; 0,5): média \(\alpha/\lambda=5/0{,}5=10\). Também é 5 vezes a média 2 de cada exponencial.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\mathrm{Gama}(\alpha,\lambda)\): versão contínua da Pascal; para \(\alpha\) inteiro, soma de \(\alpha\) exponenciais independentes.</li>
          <li>Média \(\alpha/\lambda\), variância \(\alpha/\lambda^2\); \(\Gamma(n)=(n-1)!\) é só o fatorial generalizado.</li>
          <li>\(\alpha=1\) é a exponencial; para \(\alpha\) inteiro, \(P(X&gt;x)\) é a chance de menos de \(\alpha\) eventos de Poisson em \([0,x]\).</li>
        </ul></div>
      `,
    },
    {
      id: '4-8',
      titulo: 'Outras distribuições: qui-quadrado, t, log-normal, beta',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_2_5_other_distr.php',
      html: String.raw`
        <p>Quatro distribuições aparecem o tempo todo em estatística aplicada e ciência de dados. Você não precisa decorar as densidades delas de cabeça, mas precisa entender <b>de onde nascem</b> e <b>que problema cada uma resolve</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> quase todas são "parentes diretas" da normal ou da gama. Em vez de memorizar fórmulas longas, guarde a <b>receita de construção</b> e a intuição de cada uma.</p></div>

        <table>
          <tr><th>Nome</th><th>Receita</th><th>Média</th><th>Variância</th><th>Para quê</th></tr>
          <tr><td>Qui-quadrado \(\chi^2_k\)</td><td>\(Z_1^2+\cdots+Z_k^2\), com \(Z_i\) normais padrão independentes</td><td>\(k\)</td><td>\(2k\)</td><td>Variâncias, testes de ajuste</td></tr>
          <tr><td>t de Student, \(\nu\) graus</td><td>\(T=Z/\sqrt{V/\nu}\), com \(V\sim\chi^2_\nu\) independente de \(Z\)</td><td>0 (se \(\nu&gt;1\))</td><td>\(\nu/(\nu-2)\) (se \(\nu&gt;2\))</td><td>Média com \(\sigma\) desconhecido, amostras pequenas</td></tr>
          <tr><td>Log-normal</td><td>\(Y=e^{X}\), com \(X\sim N(\mu,\sigma^2)\)</td><td>\(e^{\mu+\sigma^2/2}\)</td><td>\((e^{\sigma^2}-1)e^{2\mu+\sigma^2}\)</td><td>Preços, rendas, tamanhos (sempre positivos e assimétricos)</td></tr>
          <tr><td>Beta\((\alpha,\beta)\)</td><td>Densidade \(\propto x^{\alpha-1}(1-x)^{\beta-1}\) em \([0,1]\)</td><td>\(\alpha/(\alpha+\beta)\)</td><td>\(\dfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}\)</td><td>Proporções e probabilidades desconhecidas</td></tr>
        </table>

        <p><b>Intuição cotidiana de cada uma das quatro:</b></p>
        <ul>
          <li><b>Qui-quadrado (\(\chi^2_k\)):</b> imagine somar \(k\) erros normais elevados ao quadrado. Como o quadrado apaga sinais negativos, o resultado é sempre positivo e mede o "tamanho total dos desvios" — por isso aparece tanto para testar se uma variância ou uma tabela de frequências está longe demais do esperado.</li>
          <li><b>t de Student (\(t_\nu\)):</b> parece o sino da normal, mas com <b>caudas mais pesadas</b> (mais chance de valores extremos). Por quê? Porque no mundo real quase nunca conhecemos o desvio-padrão verdadeiro \(\sigma\) e precisamos estimá-lo com poucos dados; essa incerteza extra alarga as pontas da curva, e conforme a amostra cresce (\(\nu\) grande) a \(t\) encosta na normal padrão.</li>
          <li><b>Log-normal:</b> enquanto somar fatores aleatórios gera uma normal, <i>multiplicar</i> fatores positivos (juros compostos, variações percentuais de preços, rendas, tempo de carregamento) gera uma log-normal. Como \(\ln(Y)=X\) é normal, \(Y=e^X\) é sempre positiva e tem cauda longa para a direita (poucos valores muito altos).</li>
          <li><b>Beta(\(\alpha,\beta\)):</b> vive confinada entre \(0\) e \(1\) e é um verdadeiro camaleão: mudando \(\alpha\) e \(\beta\), ela vira uniforme, rampa (como a \(f(x)=2x\) da seção 4-2!), curva em U ou sino. É a distribuição favorita para modelar incerteza sobre uma proporção ou taxa — como a taxa de cliques de um anúncio ou a chance real de uma moeda dar cara.</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: lendo a receita</h4>
          <p>Se \(Z_1,Z_2,Z_3\) são normais padrão independentes, então \(Z_1^2+Z_2^2+Z_3^2\sim\chi^2_3\), de média \(3\) e variância \(2\cdot 3 = 6\). Além disso, vale o parentesco \(\chi^2_k=\mathrm{Gama}(k/2,\,1/2)\): confira a média da gama, \(\alpha/\lambda=(k/2)/(1/2)=k\), que bate certinho!</p>
        </div>

        <p>O qui-quadrado é assimétrico à direita e vai ficando parecido com um sino quando \(k\) cresce:</p>
        <div class="viz" data-viz="continua" data-params='{"dist":"qui2","valores":{"k":4},"area":true}'></div>

        <p>A t de Student lembra a normal, mas repare nas caudas mais grossas quando \(\nu\) é pequeno; aumente \(\nu\) e veja ela se transformar na normal padrão:</p>
        <div class="viz" data-viz="continua" data-params='{"dist":"t","valores":{"nu":3},"area":true}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> a log-normal é \(Y=e^X\) com \(X\sim N(\mu,\sigma^2)\), então \(\mu\) e \(\sigma\) são a média e o desvio-padrão de \(\ln(Y)\) — <b>não</b> a média e o desvio-padrão da própria \(Y\)!</p></div>

        <div class="quiz" data-correta="3">
          <p>Qual é a média de uma \(\chi^2\) com 5 graus de liberdade?</p>
          <ol>
            <li>2,5</li>
            <li>10</li>
            <li>5</li>
          </ol>
          <div class="explica">É a soma de 5 quadrados de normais padrão, cada um com média \(E[Z_i^2]=\mathrm{Var}(Z_i)=1\). Logo a média é \(k=5\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\chi^2_k\): soma de \(k\) normais padrão ao quadrado (caso da gama). Média \(k\), variância \(2k\).</li>
          <li>t de Student: normal dividida pela raiz de um qui-quadrado; caudas pesadas pela incerteza em \(\sigma\), tende à normal.</li>
          <li>Log-normal: \(e^X\) com \(X\) normal (positiva e assimétrica). Beta: vive em \([0,1]\), ideal para proporções.</li>
        </ul></div>
      `,
    },
    {
      id: '4-9',
      titulo: 'Variáveis mistas',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_3_1_mixed.php',
      html: String.raw`
        <p>Num guichê de atendimento, 40% das pessoas encontram o caixa livre e são atendidas na hora (tempo de espera <i>exatamente</i> 0 minutos). As outras 60% pegam fila e esperam um tempo contínuo entre 0 e 10 minutos. Essa variável é discreta ou contínua? Na verdade, ela mistura as duas coisas.</p>

        <div class="ideia"><p><b>Ideia central:</b> uma variável mista junta uma parte <b>discreta</b> (alguns pontos específicos concentram probabilidade maior que zero) com uma parte <b>contínua</b> (o restante da probabilidade se espalha como densidade suave). O jeito mais fácil de reconhecer uma mista é olhar para a CDF \(F_X(x)\): ela <b>dá saltos verticais</b> nos pontos discretos e <b>sobe suavemente</b> nos trechos contínuos.</p></div>

        <p>O tamanho de cada salto em um ponto \(x_0\) é exatamente a probabilidade acumulada naquele ponto: \(P(X=x_0) = F_X(x_0) - F_X(x_0^-)\). Na hora de calcular a esperança, simplesmente somamos a contribuição discreta (com \(\sum\)) e a contínua (com \(\int\)):</p>
        <div class="formula">\[ E[X]=\sum_k x_k\,P(X=x_k)\;+\;\int_{-\infty}^{\infty} x\,f_c(x)\,dx \]</div>
        <p>Aqui \(f_c(x)\) é a densidade apenas da parte contínua. Repare que a área de \(f_c\) sozinha é <i>menor que 1</i>: o que precisa fechar 100% (ou seja, 1) é a soma dos saltos mais a área sob \(f_c\).</p>

        <div class="exemplo"><h4>Exemplo: a espera no guichê</h4>
          <p>Com probabilidade \(0{,}4\), a espera é \(X=0\). Com probabilidade \(0{,}6\), a espera segue \(U(0,10)\) minutos.</p>
          <p><b>Montando a CDF \(F(x)\):</b></p>
          <ul>
            <li>Para \(x &lt; 0\): ninguém espera tempo negativo, logo \(F(x)=0\).</li>
            <li>Em \(x = 0\): a CDF dá um salto imediato de \(0\) para \(0{,}4\), pois \(P(X=0)=0{,}4\).</li>
            <li>Para \(0\le x\le 10\): além do salto inicial de \(0{,}4\), vamos acumulando a parte contínua (peso \(0{,}6\) vezes a fração \(x/10\)): \(F(x)=0{,}4 + 0{,}6\cdot\dfrac{x}{10} = 0{,}4 + 0{,}06x\).</li>
            <li>Para \(x &gt; 10\): já acumulou toda a probabilidade, logo \(F(x)=1\).</li>
          </ul>
          <p><b>Probabilidades e média:</b> \(P(X\le 5) = F(5) = 0{,}4 + 0{,}06\cdot 5 = 0{,}7\). A densidade contínua em \((0,10)\) é a derivada da rampa, \(f_c(x)=0{,}06\) (cuja área é \(10\cdot 0{,}06=0{,}6\)). Logo:</p>
          <div class="formula">\[ E[X] = 0\cdot 0{,}4 + \int_0^{10} x\cdot 0{,}06\,dx = 0 + \left[0{,}06\cdot\frac{x^2}{2}\right]_0^{10} = 0{,}03\cdot 100 = 3 \text{ minutos} \]</div>
          <p>Você também chega ao mesmo resultado pensando por casos: \(0{,}4\cdot 0 + 0{,}6\cdot 5 = 3\) minutos.</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 480 220" style="max-width:520px;width:100%" role="img" aria-label="CDF de uma variável mista com salto de 0,4 em zero">
            <line x1="40" y1="180" x2="460" y2="180" stroke="currentColor"/>
            <line x1="107" y1="20" x2="107" y2="185" stroke="currentColor"/>
            <line x1="50" y1="180" x2="107" y2="180" stroke="var(--c1)" stroke-width="3"/>
            <circle cx="107" cy="180" r="4.5" fill="none" stroke="var(--c1)" stroke-width="2"/>
            <line x1="107" y1="180" x2="107" y2="120" stroke="var(--c2)" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="107" cy="120" r="4.5" fill="var(--c1)"/>
            <line x1="107" y1="120" x2="336" y2="30" stroke="var(--c1)" stroke-width="3"/>
            <line x1="336" y1="30" x2="455" y2="30" stroke="var(--c1)" stroke-width="3"/>
            <text x="68" y="124" font-size="12" fill="var(--c2)">0,4</text>
            <text x="110" y="150" font-size="12" fill="var(--c2)">salto = P(X=0)</text>
            <text x="12" y="34" font-size="12" fill="currentColor">1</text>
            <text x="12" y="184" font-size="12" fill="currentColor">0</text>
            <text x="330" y="198" font-size="12" fill="currentColor">10</text>
            <text x="200" y="76" font-size="12" fill="var(--c1)">trecho contínuo</text>
          </svg>
          <figcaption>CDF mista: o salto em 0 é a parte discreta; a rampa é a parte contínua.</figcaption>
        </figure>

        <div class="atencao"><p><b>Pegadinha:</b> numa variável mista, a CDF tem "degraus" e não é derivável nesses pontos, então a regra "PDF = derivada da CDF" falha justamente nos saltos. A próxima seção traz uma ferramenta engenhosa — a função delta — para unificar tudo numa só expressão.</p></div>

        <div class="quiz" data-correta="1">
          <p>Qual é o tamanho do salto da CDF do exemplo em \(x=0\)?</p>
          <ol>
            <li>0,4, que é \(P(X=0)\)</li>
            <li>0,6, que é \(P(X&gt;0)\)</li>
            <li>1, porque a CDF termina em 1</li>
          </ol>
          <div class="explica">O salto em \(x_0\) é \(F(x_0)-F(x_0^-)=P(X=x_0)\). Aqui, a CDF salta de 0 para 0,4.</div>
        </div>

        <div class="sintese"><ul>
          <li>Mista = pontos isolados com massa positiva + trechos contínuos com densidade.</li>
          <li>Na CDF: saltos revelam a parte discreta; trechos suaves revelam a parte contínua.</li>
          <li>\(E[X]\) soma as duas contribuições: \(\sum x_k\,p_k + \int x f_c(x)\,dx\).</li>
        </ul></div>
      `,
    },
    {
      id: '4-10',
      titulo: 'A função delta e a "PDF" de uma mista',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_3_2_delta_function.php',
      html: String.raw`
        <p>Existe um jeito de escrever uma única "PDF" que inclua tanto a parte contínua quanto os saltos discretos? Sim — e, apesar do nome pomposo (<b>função delta de Dirac</b>), a imagem mental por trás dela é bem simples.</p>

        <p>Imagine um retângulo estreito centrado num ponto \(a\), com largura \(\varepsilon\) e altura \(\dfrac{1}{\varepsilon}\). Quanto vale a área dele? Sempre \(\varepsilon \cdot \dfrac{1}{\varepsilon} = 1\), não importa o quão fino ele seja! Agora vá espremendo a largura \(\varepsilon \to 0\): o retângulo fica infinitamente fino e infinitamente alto, concentrando toda a sua área (igual a 1) exatamente em cima de \(x=a\). Esse "pico ideal" de área 1 é \(\delta(x-a)\).</p>

        <div class="ideia"><p><b>Ideia central:</b> a delta de Dirac \(\delta(x-a)\) é a derivada do degrau unitário \(u(x-a)\): fora de \(a\) ela vale \(0\), e em \(a\) concentra área \(1\). Por isso, todo salto de tamanho \(p\) na CDF vira um termo \(p\,\delta(x-a)\) na "PDF" generalizada — desenhado como uma seta vertical com peso \(p\).</p></div>

        <div class="formula">\[ \int_{-\infty}^{\infty} g(x)\,\delta(x-a)\,dx=g(a), \qquad f_X(x)=\sum_k p_k\,\delta(x-x_k)+f_c(x) \]</div>

        <p>A primeira fórmula faz total sentido com a imagem do retângulo espremido: como toda a área 1 da delta está concentrada em \(x=a\), ao integrá-la contra uma função \(g(x)\), a integral simplesmente <b>pinça o valor \(g(a)\)</b> e ignora o resto! Assim, a fórmula \(E[g(X)]=\int g(x)f_X(x)\,dx\) passa a funcionar para qualquer variável: cada termo \(p_k\delta(x-x_k)\) devolve \(p_k\,g(x_k)\), e \(f_c(x)\) vira a integral comum.</p>

        <div class="exemplo"><h4>Exemplo: um medidor que "satura" em 2</h4>
          <p>Seja \(X\sim\mathrm{Exp}(1)\) e \(Y=\min(X,2)\) (um sensor que mede normalmente até 2, mas trava e marca 2 sempre que \(X\ge 2\)).</p>
          <p><b>Parte discreta (em \(y=2\)):</b> toda a cauda de \(X\) a partir de \(2\) é empilhada no ponto \(y=2\), com probabilidade \(P(Y=2)=P(X\ge 2)=e^{-2}\).</p>
          <p><b>Parte contínua (para \(0\le y&lt;2\)):</b> abaixo de 2, o sensor não trava, então \(Y\) herda a densidade \(e^{-y}\) de \(X\). Juntando tudo:</p>
          <div class="formula">\[ f_Y(y)=e^{-y}\ (0\le y&lt;2)\;+\;e^{-2}\,\delta(y-2) \]</div>
          <p><b>Calculando \(E[Y]\) passo a passo:</b></p>
          <div class="formula">\[ E[Y] = \int_0^2 y\,e^{-y}\,dy + 2\,e^{-2} \]</div>
          <p>Para resolver \(\int_0^2 y\,e^{-y}\,dy\), usamos <b>integração por partes</b> (\(\int u\,dv = u\,v - \int v\,du\)). Escolhemos \(u=y\) (então \(du=dy\)) e \(dv=e^{-y}\,dy\) (então \(v=-e^{-y}\)):</p>
          <div class="formula">\[ \int_0^2 y\,e^{-y}\,dy = \big[-y\,e^{-y}\big]_0^2 - \int_0^2 (-e^{-y})\,dy = \big[-y\,e^{-y}\big]_0^2 + \int_0^2 e^{-y}\,dy = \big[-y\,e^{-y} - e^{-y}\big]_0^2 \]</div>
          <p>Substituindo os extremos \(y=2\) e \(y=0\):</p>
          <div class="formula">\[ \big(-2e^{-2} - e^{-2}\big) - \big(-0 - e^{0}\big) = -3e^{-2} - (-1) = 1 - 3e^{-2} \]</div>
          <p>Agora somamos a parte discreta (\(2e^{-2}\)):</p>
          <div class="formula">\[ E[Y] = (1 - 3e^{-2}) + 2e^{-2} = 1 - e^{-2} \approx 0{,}865 \]</div>
          <p>Faz sentido: sem travar em 2, a média de \(X\sim\mathrm{Exp}(1)\) seria \(1\); cortando tudo acima de 2, a média cai um pouco para \(0{,}865\).</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 440 210" style="max-width:480px;width:100%" role="img" aria-label="Densidade exponencial truncada em 2 com seta de delta">
            <line x1="40" y1="170" x2="420" y2="170" stroke="currentColor"/>
            <line x1="50" y1="25" x2="50" y2="175" stroke="currentColor"/>
            <polyline fill="none" stroke="var(--c1)" stroke-width="2.5" points="50,40 80,69 110,91 140,109 170,122 200,133 230,141 260,147 290,152"/>
            <line x1="290" y1="170" x2="290" y2="50" stroke="var(--c2)" stroke-width="3"/>
            <polygon points="283,60 297,60 290,44" fill="var(--c2)"/>
            <text x="300" y="62" font-size="13" fill="var(--c2)">e⁻² · δ(y−2)</text>
            <text x="286" y="190" font-size="12" fill="currentColor">2</text>
            <text x="52" y="190" font-size="12" fill="currentColor">0</text>
            <text x="110" y="70" font-size="12" fill="var(--c1)">e^(−y), 0 ≤ y &lt; 2</text>
          </svg>
          <figcaption>Parte contínua (curva) + massa pontual (seta) cuja "altura" representa o peso (área) e⁻².</figcaption>
        </figure>

        <div class="atencao"><p><b>Pegadinha:</b> a delta não é uma função comum (sua "altura" real é infinita). No desenho, o comprimento da seta é apenas uma convenção visual: o que importa é o <i>peso</i> (a área) escrito ao lado dela.</p></div>

        <div class="quiz" data-correta="2">
          <p>Quanto vale \(\int_{-\infty}^{\infty} x^2\,\delta(x-3)\,dx\)?</p>
          <ol>
            <li>3</li>
            <li>9</li>
            <li>0</li>
          </ol>
          <div class="explica">A delta "pinça" o valor da função \(g(x)=x^2\) no ponto \(x=3\): \(g(3)=3^2=9\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\delta(x-a)\): limite de um retângulo de largura \(\varepsilon\) e altura \(1/\varepsilon\) (área 1 em \(a\)); \(\int g(x)\,\delta(x-a)\,dx=g(a)\).</li>
          <li>PDF generalizada: \(f_X(x)=\sum p_k\delta(x-x_k)+f_c(x)\).</li>
          <li>Com ela, \(E[g(X)]=\int g(x)f_X(x)\,dx\) vale de uma vez só para discretas, contínuas e mistas.</li>
        </ul></div>
      `,
    },
    {
      id: '4-11',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_4_0_chapter4_problems.php',
      html: String.raw`
        <p>Tente resolver cada item com papel e caneta antes de abrir a dica. Se travar em alguma integral ou troca de sinal, abra a solução e acompanhe cada passagem com calma.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> A densidade de \(X\) é \(f(x)=k x^3\) para \(0\le x\le2\) (zero fora). Ache \(k\) e \(P(X&gt;1)\).</p>
          <details><summary>Dica</summary><p>A área total sob \(f\) deve ser 1 (lembre que a primitiva de \(x^3\) é \(x^4/4\)). Depois ache a CDF ou integre de 1 a 2.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (achar \(k\)):</b> integramos \(k x^3\) em \([0,2]\) e igualamos a 1:</p>
            <p>\(\int_0^2 k x^3\,dx = k\left[\dfrac{x^4}{4}\right]_0^2 = k\left(\dfrac{2^4}{4} - 0\right) = k\cdot\dfrac{16}{4} = 4k = 1 \implies k = \dfrac{1}{4}\).</p>
            <p><b>Passo 2 (achar \(F(x)\) e \(P(X&gt;1)\)):</b> para \(0\le x\le 2\):</p>
            <p>\(F(x) = \int_0^x \dfrac{1}{4}t^3\,dt = \left[\dfrac{1}{4}\cdot\dfrac{t^4}{4}\right]_0^x = \dfrac{x^4}{16}\).</p>
            <p>Logo \(P(X&gt;1) = 1 - F(1) = 1 - \dfrac{1^4}{16} = \dfrac{15}{16}\).</p>
            <p><b>Resposta:</b> \(k=1/4\) e \(P(X&gt;1)=15/16\).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> \(X\sim U(2,8)\). Calcule \(P(3&lt;X&lt;5{,}5)\), \(E[X]\) e \(\mathrm{Var}(X)\).</p>
          <details><summary>Dica</summary><p>Na uniforme, probabilidade é comprimento favorável dividido pelo comprimento total \(8-2\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>O intervalo total mede \(b-a = 8-2 = 6\), e o trecho favorável mede \(5{,}5-3 = 2{,}5\):</p>
            <p>\(P(3&lt;X&lt;5{,}5)=\dfrac{5{,}5-3}{8-2}=\dfrac{2{,}5}{6}=\dfrac{5}{12}\approx 0{,}417\).</p>
            <p>\(E[X]=\dfrac{2+8}{2}=5\) e \(\mathrm{Var}(X)=\dfrac{(8-2)^2}{12}=\dfrac{36}{12}=3\).</p>
            <p><b>Resposta:</b> \(5/12\approx0{,}417\); média 5; variância 3.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>3.</b> A vida de uma lâmpada é exponencial com média 1000 h. Qual a probabilidade de durar mais de 1500 h? E de durar mais 500 h, sabendo que já durou 1000 h?</p>
          <details><summary>Dica</summary><p>Média \(1/\lambda = 1000 \implies \lambda=1/1000\). Para a segunda pergunta, use a falta de memória.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Como \(E[X]=1/\lambda=1000\), temos \(\lambda=1/1000\) por hora e cauda \(P(X&gt;x)=e^{-x/1000}\).</p>
            <p><b>Item 1:</b> \(P(X&gt;1500)=e^{-1500/1000}=e^{-1{,}5}\approx 0{,}223\).</p>
            <p><b>Item 2:</b> durar mais 500 h além das 1000 h já cumpridas é \(P(X&gt;1500\mid X&gt;1000)\). Pela falta de memória, as 1000 h passadas não contam:</p>
            <p>\(P(X&gt;1000+500\mid X&gt;1000)=P(X&gt;500)=e^{-500/1000}=e^{-0{,}5}\approx 0{,}607\).</p>
            <p><b>Resposta:</b> 0,223 e 0,607.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> As notas de uma prova seguem \(N(70,\,10^2)\). Qual a probabilidade de uma nota entre 60 e 85? E qual a nota mínima para estar entre os 10% melhores? (Use \(\Phi(1{,}5)=0{,}9332\), \(\Phi(1)=0{,}8413\) e \(\Phi(1{,}28)\approx0{,}90\).)</p>
          <details><summary>Dica</summary><p>Padronize as notas usando \(z=(x-70)/10\). Para o item 2, estar entre os 10% melhores significa ficar acima de 90% da turma, isto é, \(\Phi(z)=0{,}90\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Aqui \(\mu=70\) e \(\sigma=10\).</p>
            <p><b>Item 1:</b> padronizamos os extremos: \(z_1=\dfrac{60-70}{10}=-1\) e \(z_2=\dfrac{85-70}{10}=1{,}5\). Pela simetria \(\Phi(-1)=1-\Phi(1)=1-0{,}8413=0{,}1587\):</p>
            <p>\(P(60&lt;X&lt;85)=\Phi(1{,}5)-\Phi(-1)=0{,}9332-0{,}1587=0{,}7745\).</p>
            <p><b>Item 2:</b> queremos a nota \(x\) com 10% acima dela, logo 90% abaixo dela: \(P(X\le x)=\Phi\!\left(\dfrac{x-70}{10}\right)=0{,}90\). Como \(\Phi(1{,}28)\approx 0{,}90\), igualamos:</p>
            <p>\(\dfrac{x-70}{10}=1{,}28 \implies x = 70 + 1{,}28\cdot 10 = 82{,}8\).</p>
            <p><b>Resposta:</b> cerca de 0,7745 e nota mínima próxima de 82,8.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Se \(f(x)=3x^2\) em \([0,1]\), calcule \(E[X]\) e \(\mathrm{Var}(X)\).</p>
          <details><summary>Dica</summary><p>Calcule \(E[X]=\int_0^1 x\cdot 3x^2\,dx\) e \(E[X^2]=\int_0^1 x^2\cdot 3x^2\,dx\), depois use \(E[X^2]-(E[X])^2\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Esperança:</b> \(E[X]=\int_0^1 x\cdot 3x^2\,dx=\int_0^1 3x^3\,dx=\left[3\cdot\dfrac{x^4}{4}\right]_0^1=\dfrac{3}{4}\).</p>
            <p><b>Segundo momento:</b> \(E[X^2]=\int_0^1 x^2\cdot 3x^2\,dx=\int_0^1 3x^4\,dx=\left[3\cdot\dfrac{x^5}{5}\right]_0^1=\dfrac{3}{5}\).</p>
            <p><b>Variância:</b> \(\mathrm{Var}(X)=\dfrac{3}{5}-\left(\dfrac{3}{4}\right)^2=\dfrac{3}{5}-\dfrac{9}{16}=\dfrac{48-45}{80}=\dfrac{3}{80}=0{,}0375\).</p>
            <p><b>Resposta:</b> média 3/4 e variância 3/80 = 0,0375.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Seja \(X\sim U(0,1)\) e \(Y=\sqrt X\). Ache a PDF de \(Y\) e \(E[Y]\) de duas formas.</p>
          <details><summary>Dica</summary><p>Passe pela CDF: \(F_Y(y)=P(\sqrt X\le y)=P(X\le y^2)\) e derive. Depois calcule \(E[Y]\) pela PDF de \(Y\) e compare com a LOTUS: \(E[\sqrt X]=\int_0^1 x^{1/2}\,dx\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>PDF de \(Y\):</b> como \(0\le X\le 1\), temos \(0\le Y\le 1\). Elevando ambos os lados ao quadrado (são positivos, então o sinal \(\le\) se mantém):</p>
            <p>\(F_Y(y)=P(\sqrt X\le y)=P(X\le y^2)=y^2\) para \(0\le y\le 1\).</p>
            <p>Derivando: \(f_Y(y)=F_Y'(y)=2y\) em \([0,1]\).</p>
            <p><b>Forma 1 (pela PDF de \(Y\)):</b> \(E[Y]=\int_0^1 y\cdot 2y\,dy=\int_0^1 2y^2\,dy=\left[2\cdot\dfrac{y^3}{3}\right]_0^1=\dfrac{2}{3}\).</p>
            <p><b>Forma 2 (pela LOTUS em \(X\)):</b> \(E[\sqrt X]=\int_0^1 x^{1/2}\cdot 1\,dx=\left[\dfrac{x^{3/2}}{3/2}\right]_0^1=\left[\dfrac{2}{3}x^{3/2}\right]_0^1=\dfrac{2}{3}\). Os dois caminhos dão o mesmo valor!</p>
            <p><b>Resposta:</b> \(f_Y(y)=2y\) em \([0,1]\) e \(E[Y]=2/3\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> Um processo tem 4 etapas independentes, cada uma com duração exponencial de taxa 0,5 por minuto. Para o tempo total \(T\): média, variância e \(P(T&gt;8)\).</p>
          <details><summary>Dica</summary><p>\(T\sim\mathrm{Gama}(4;\,0{,}5)\). Use a fórmula da cauda de Erlang somando de \(j=0\) até \(3\), com \(\lambda x = 0{,}5\cdot 8 = 4\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Como \(T\sim\mathrm{Gama}(\alpha=4,\,\lambda=0{,}5)\):</p>
            <p><b>Média e variância:</b> \(E[T]=\dfrac{4}{0{,}5}=8\) min; \(\mathrm{Var}(T)=\dfrac{4}{0{,}5^2}=\dfrac{4}{0{,}25}=16\) min².</p>
            <p><b>Cauda \(P(T&gt;8)\):</b> aqui \(\lambda x = 0{,}5\cdot 8 = 4\). Somando os termos de Poisson para \(j=0, 1, 2, 3\):</p>
            <p>\(P(T&gt;8)=e^{-4}\left(\dfrac{4^0}{0!}+\dfrac{4^1}{1!}+\dfrac{4^2}{2!}+\dfrac{4^3}{3!}\right)=e^{-4}\left(1+4+8+\dfrac{64}{6}\right)=e^{-4}\cdot\dfrac{71}{3}\approx 0{,}01832\cdot 23{,}67\approx 0{,}433\).</p>
            <p><b>Resposta:</b> 8 min, 16 min² e \(\approx 0{,}433\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> \(X\sim N(5,\,4)\) e \(Y=3-2X\). Qual a distribuição de \(Y\) e quanto vale \(P(Y&gt;-3)\)?</p>
          <details><summary>Dica</summary><p>Atenção: em \(N(5,4)\), a variância é 4 (logo \(\sigma=2\)). Use \(aX+b\sim N(a\mu+b,\,a^2\sigma^2)\), e lembre de inverter a desigualdade se dividir por \(-2\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Distribuição de \(Y\):</b> com \(a=-2\) e \(b=3\), temos \(\mu_Y = 3 - 2\cdot 5 = -7\) e \(\sigma_Y^2 = (-2)^2\cdot 4 = 4\cdot 4 = 16\). Logo \(Y\sim N(-7,\,16)\) (desvio-padrão \(\sigma_Y=\sqrt{16}=4\)).</p>
            <p><b>Calculando \(P(Y&gt;-3)\) — caminho 1 (isolando \(X\)):</b></p>
            <p>\(3-2X &gt; -3 \iff -2X &gt; -6\). Dividindo por \(-2\) (negativo, <b>inverte o sinal</b>): \(X &lt; 3\). Com \(\mu=5\) e \(\sigma=2\):</p>
            <p>\(P(X&lt;3)=\Phi\!\left(\dfrac{3-5}{2}\right)=\Phi(-1)=1-\Phi(1)=1-0{,}8413=0{,}1587\).</p>
            <p><b>Caminho 2 (direto em \(Y\)):</b> \(P(Y&gt;-3)=1-\Phi\!\left(\dfrac{-3-(-7)}{4}\right)=1-\Phi(1)=0{,}1587\). Mesmo resultado!</p>
            <p><b>Resposta:</b> \(Y\sim N(-7,16)\) e \(P\approx 0{,}159\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> Seja \(Y=\max(Z,0)\) com \(Z\sim N(0,1)\). Ache \(P(Y=0)\), a parte contínua de \(Y\) e \(E[Y]\).</p>
          <details><summary>Dica</summary><p>\(Y=0\) sempre que \(Z\le 0\). Para \(y&gt;0\), \(Y\) herda a densidade \(\phi(y)\) de \(Z\). Na integral \(\int_0^\infty y\,e^{-y^2/2}\,dy\), faça a substituição \(u=y^2/2\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Parte discreta:</b> todo valor negativo ou nulo de \(Z\) vira \(Y=0\), então \(P(Y=0)=P(Z\le 0)=\dfrac{1}{2}\) (salto de 0,5 na CDF em 0).</p>
            <p><b>Parte contínua:</b> para \(y&gt;0\), o máximo é o próprio \(Z\), logo \(f_c(y)=\phi(y)=\dfrac{1}{\sqrt{2\pi}}e^{-y^2/2}\). Em notação com delta: \(f_Y(y)=\dfrac{1}{2}\delta(y)+\phi(y)\) para \(y\ge 0\).</p>
            <p><b>Esperança \(E[Y]\):</b> somamos a parte discreta e a contínua:</p>
            <p>\(E[Y]=0\cdot\dfrac{1}{2}+\dfrac{1}{\sqrt{2\pi}}\int_0^\infty y\,e^{-y^2/2}\,dy\).</p>
            <p>Fazemos a substituição \(u=\dfrac{y^2}{2}\), que dá \(du = y\,dy\). Quando \(y=0\), \(u=0\); quando \(y\to\infty\), \(u\to\infty\). A integral fica:</p>
            <p>\(\int_0^\infty e^{-u}\,du = \big[-e^{-u}\big]_0^\infty = 0 - (-e^0) = 1\).</p>
            <p>Portanto, \(E[Y]=\dfrac{1}{\sqrt{2\pi}}\approx 0{,}399\).</p>
            <p><b>Resposta:</b> \(P(Y=0)=1/2\), \(f_c(y)=\phi(y)\) em \(y&gt;0\), e \(E[Y]=1/\sqrt{2\pi}\approx 0{,}399\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> Um seguro tem franquia de 500 reais: o dano \(X\) é exponencial de média 1000 reais, e a seguradora paga \(Y=\max(X-500,\,0)\). Ache \(P(Y=0)\) e \(E[Y]\).</p>
          <details><summary>Dica</summary><p>\(\lambda=1/1000\). A seguradora não paga nada quando \(X\le 500\). Dado que \(X&gt;500\), pela falta de memória o excesso \(X-500\) continua sendo exponencial de média 1000.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Temos \(X\sim\mathrm{Exp}(\lambda)\) com \(\lambda=1/1000\).</p>
            <p><b>Chance de não acionar o seguro (\(Y=0\)):</b> ocorre quando o dano não passa da franquia:</p>
            <p>\(P(Y=0)=P(X\le 500)=1-e^{-500/1000}=1-e^{-0{,}5}\approx 1-0{,}6065=0{,}3935\).</p>
            <p><b>Pagamento esperado \(E[Y]\):</b> dividimos em dois casos. Com probabilidade \(P(X\le 500)\), o pagamento é \(0\). Com probabilidade \(P(X&gt;500)=e^{-0{,}5}\), o dano passa da franquia e a seguradora paga o excesso \(X-500\). Pela falta de memória da exponencial, dado \(X&gt;500\), esse excesso ainda tem média \(1000\) reais:</p>
            <p>\(E[Y] = 0\cdot P(X\le 500) + E[X-500\mid X&gt;500]\cdot P(X&gt;500) = 1000\cdot e^{-0{,}5} \approx 606{,}5\) reais.</p>
            <p><b>Resposta:</b> 0,393 e cerca de 606,5 reais de pagamento esperado.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>11.</b> Se \(X\sim\mathrm{Exp}(\lambda)\), mostre que \(Y=e^{-\lambda X}\) é \(U(0,1)\).</p>
          <details><summary>Dica</summary><p>Use o método da CDF para \(0&lt;y&lt;1\): escreva \(F_Y(y)=P(e^{-\lambda X}\le y)\) e isole \(X\) tomando cuidado ao dividir por \(-\lambda\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Como \(X\ge 0\) e \(\lambda&gt;0\), temos \(0 &lt; Y \le 1\). Para qualquer \(y\in(0,1)\), isolamos \(X\) passo a passo:</p>
            <p>1. Comece com \(e^{-\lambda X} \le y\).</p>
            <p>2. Aplique \(\ln\) nos dois lados (função crescente, mantém \(\le\)): \(-\lambda X \le \ln y\).</p>
            <p>3. Divida os dois lados por \(-\lambda\) (como \(-\lambda &lt; 0\), o sinal <b>inverte</b> de \(\le\) para \(\ge\)): \(X \ge -\dfrac{\ln y}{\lambda}\).</p>
            <p>Repare que, como \(0&lt;y&lt;1\), temos \(\ln y &lt; 0\), logo \(t = -\dfrac{\ln y}{\lambda}\) é um número positivo. Usando a cauda da exponencial \(P(X\ge t)=e^{-\lambda t}\):</p>
            <p>\(F_Y(y) = P\!\left(X \ge -\dfrac{\ln y}{\lambda}\right) = e^{-\lambda \cdot \left(-\frac{\ln y}{\lambda}\right)} = e^{\ln y} = y \qquad (0 &lt; y &lt; 1)\).</p>
            <p><b>Resposta:</b> \(F_Y(y)=y\) em \((0,1)\), que é exatamente a CDF de \(U(0,1)\).</p></details>
        </div>
      `,
    },
    {
      id: '4-12',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter4/4_0_0_intro.php',
      html: String.raw`
        <div class="ideia"><p><b>Em uma frase:</b> o caso contínuo é o mesmo mundo do Capítulo 3 trocando somas (\(\sum\)) por integrais (\(\int\)) e pesos pontuais (PMF) por densidade de área (PDF).</p></div>

        <table>
          <tr><th>Ideia</th><th>Fórmula</th></tr>
          <tr><td>Probabilidade</td><td>\(P(a\le X\le b)=\int_a^b f_X(x)\,dx\); \(P(X=x)=0\)</td></tr>
          <tr><td>PDF e CDF</td><td>\(f\ge0\), \(\int f=1\); \(F(x)=\int_{-\infty}^x f(t)\,dt\); \(f=F'\)</td></tr>
          <tr><td>Esperança, LOTUS</td><td>\(E[g(X)]=\int g(x)f_X(x)\,dx\)</td></tr>
          <tr><td>Variância</td><td>\(E[X^2]-\mu^2\); \(\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)\)</td></tr>
          <tr><td>Função \(Y=g(X)\)</td><td>\(F_Y(y)=P(g(X)\le y)\), derive; monótona: \(f_X(g^{-1})\,|dg^{-1}/dy|\)</td></tr>
          <tr><td>Mista e delta</td><td>\(f_X=\sum p_k\delta(x-x_k)+f_c\); salto da CDF = massa pontual</td></tr>
        </table>

        <table>
          <tr><th>Distribuição</th><th>Densidade</th><th>Média</th><th>Variância</th><th>Lembrete</th></tr>
          <tr><td>\(U(a,b)\)</td><td>\(\tfrac1{b-a}\)</td><td>\(\tfrac{a+b}2\)</td><td>\(\tfrac{(b-a)^2}{12}\)</td><td>Sem favoritos; retângulo de área 1</td></tr>
          <tr><td>\(\mathrm{Exp}(\lambda)\)</td><td>\(\lambda e^{-\lambda x}\)</td><td>\(1/\lambda\)</td><td>\(1/\lambda^2\)</td><td>Sem memória; prima contínua da geométrica</td></tr>
          <tr><td>\(N(\mu,\sigma^2)\)</td><td>\(\tfrac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}\)</td><td>\(\mu\)</td><td>\(\sigma^2\)</td><td>Padronize: \(Z=(X-\mu)/\sigma\)</td></tr>
          <tr><td>\(\mathrm{Gama}(\alpha,\lambda)\)</td><td>\(\tfrac{\lambda^\alpha x^{\alpha-1}e^{-\lambda x}}{\Gamma(\alpha)}\)</td><td>\(\alpha/\lambda\)</td><td>\(\alpha/\lambda^2\)</td><td>Soma de \(\alpha\) exponenciais; prima da Pascal</td></tr>
          <tr><td>\(\chi^2_k\)</td><td>Gama\((k/2,\,1/2)\)</td><td>\(k\)</td><td>\(2k\)</td><td>Soma de \(k\) normais padrão ao quadrado</td></tr>
          <tr><td>t (\(\nu\))</td><td>\(Z/\sqrt{V/\nu}\)</td><td>0</td><td>\(\tfrac{\nu}{\nu-2}\)</td><td>Caudas pesadas (\(\sigma\) estimado)</td></tr>
          <tr><td>Log-normal</td><td>\(Y=e^X\), \(X\) normal</td><td>\(e^{\mu+\sigma^2/2}\)</td><td>\((e^{\sigma^2}-1)e^{2\mu+\sigma^2}\)</td><td>Sempre positiva e assimétrica à direita</td></tr>
          <tr><td>Beta\((\alpha,\beta)\)</td><td>\(\propto x^{\alpha-1}(1-x)^{\beta-1}\)</td><td>\(\tfrac{\alpha}{\alpha+\beta}\)</td><td>\(\tfrac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}\)</td><td>Proporções e taxas em \([0,1]\)</td></tr>
        </table>

        <div class="sintese"><ul>
          <li>Probabilidade contínua é área; pontos isolados têm probabilidade 0 e a densidade pode passar de 1.</li>
          <li>Para \(Y=g(X)\), o caminho seguro é passar pela CDF e derivar só no final.</li>
          <li>Exponencial e gama medem tempos de espera; normal, \(\chi^2\) e t formam a base da estatística clássica.</li>
          <li>Mistas juntam saltos (discreta) e rampas (contínua); a função delta permite escrever tudo numa só fórmula.</li>
        </ul></div>
      `,
    },
  ],
});
