registrarCapitulo('probabilidade', {
  n: 10,
  titulo: 'Introdução aos processos aleatórios',
  objetivos: [
    'Entender um processo aleatório como família de variáveis (ou como curva sorteada)',
    'Calcular média, autocorrelação e correlação cruzada; reconhecer processos estacionários e gaussianos',
    'Entender Fourier de forma intuitiva e usar a densidade espectral de potência (PSD)',
    'Prever a saída de sistemas lineares com entrada aleatória e trabalhar com ruído branco',
  ],
  secoes: [
    {
      id: '10-1',
      titulo: 'O que é um processo aleatório',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_1_PDFs_and_CDFs.php',
      html: String.raw`
        <p>Nos capítulos anteriores, fomos subindo de degrau em degrau: no capítulo 3, um sorteio produzia <b>um único número</b> (uma variável aleatória); no capítulo 6, um sorteio produzia um <b>vetor de \(n\) números</b>. Agora damos o próximo passo natural: o sorteio escolhe uma <b>curva inteira ao longo do tempo</b>.</p>
        <p>Pense numa caixa enorme cheia de gráficos desenhados em folhas transparentes, e você puxa uma dessas folhas ao acaso. Ou imagine gravar o ruído ambiente de uma sala por 4 segundos. Se você gravar de novo, a onda será outra. Cada gravação é uma <b>curva</b> diferente, e o processo aleatório é a ferramenta matemática para estudar essa família de curvas.</p>

        <div class="ideia"><p><b>Ideia central:</b> um <b>processo aleatório</b> (ou estocástico) \(\{X(t)\}\) é uma coleção de variáveis aleatórias, uma para cada instante \(t\). Você pode enxergar o mesmo objeto de dois jeitos complementares:</p></div>
        <ul>
          <li><b>Fatia vertical (fixe o instante \(t_0\)):</b> olhando todas as curvas possíveis exatamente na hora \(t_0\), o valor \(X(t_0)\) é uma <b>variável aleatória</b> comum, como as que você já conhece.</li>
          <li><b>Fatia horizontal (fixe o resultado do sorteio):</b> depois que você tirou uma folha da caixa e deixou o relógio \(t\) correr, o que aparece é uma <b>função do tempo</b> comum — chamada de <i>realização</i> ou <i>trajetória</i>.</li>
        </ul>
        <p><b>Exemplo do dia a dia:</b> pense na temperatura de São Paulo ao longo das 24 horas. Cada dia do ano desenha uma curva diferente — cada dia é uma <b>realização</b> (fatia horizontal). Agora, se você anotar a temperatura sempre às 15h em vários dias diferentes, obtém um conjunto de números que variam ao acaso — essa é a variável aleatória \(X(15\text{h})\) (fatia vertical).</p>
        <p>O índice de tempo pode ser <b>discreto</b> (escrito com colchetes, \(X[n]\), como o resultado do \(n\)-ésimo lançamento de uma moeda ou o preço de fechamento diário de uma ação) ou <b>contínuo</b> (escrito com parênteses, \(X(t)\), como a temperatura ou uma tensão elétrica medida a todo instante).</p>

        <figure class="diagrama"><svg viewBox="0 0 600 260" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="40" y1="115" x2="560" y2="115" stroke="currentColor" stroke-width="1"/><path d="M40 75.2 L43.3 76.3 L46.5 77.6 L49.8 79.2 L53 80.9 L56.3 82.9 L59.5 85.1 L62.8 87.5 L66 90 L69.3 92.7 L72.5 95.6 L75.8 98.5 L79 101.6 L82.3 104.7 L85.5 107.9 L88.8 111.1 L92 114.4 L95.3 117.7 L98.5 120.9 L101.8 124.2 L105 127.3 L108.3 130.4 L111.5 133.4 L114.8 136.3 L118 139 L121.3 141.6 L124.5 144 L127.8 146.3 L131 148.4 L134.3 150.2 L137.5 151.9 L140.8 153.3 L144 154.4 L147.3 155.4 L150.5 156.1 L153.8 156.5 L157 156.7 L160.3 156.6 L163.5 156.2 L166.8 155.6 L170 154.8 L173.3 153.7 L176.5 152.4 L179.8 150.8 L183 149.1 L186.3 147.1 L189.5 144.9 L192.8 142.5 L196 140 L199.3 137.3 L202.5 134.4 L205.8 131.5 L209 128.4 L212.3 125.3 L215.5 122.1 L218.8 118.9 L222 115.6 L225.3 112.3 L228.5 109.1 L231.8 105.8 L235 102.7 L238.3 99.6 L241.5 96.6 L244.8 93.7 L248 91 L251.3 88.4 L254.5 86 L257.8 83.7 L261 81.6 L264.3 79.8 L267.5 78.1 L270.8 76.7 L274 75.6 L277.3 74.6 L280.5 73.9 L283.8 73.5 L287 73.3 L290.3 73.4 L293.5 73.8 L296.8 74.4 L300 75.2 L303.3 76.3 L306.5 77.6 L309.8 79.2 L313 80.9 L316.3 82.9 L319.5 85.1 L322.8 87.5 L326 90 L329.3 92.7 L332.5 95.6 L335.8 98.5 L339 101.6 L342.3 104.7 L345.5 107.9 L348.8 111.1 L352 114.4 L355.3 117.7 L358.5 120.9 L361.8 124.2 L365 127.3 L368.3 130.4 L371.5 133.4 L374.8 136.3 L378 139 L381.3 141.6 L384.5 144 L387.8 146.3 L391 148.4 L394.3 150.2 L397.5 151.9 L400.8 153.3 L404 154.4 L407.3 155.4 L410.5 156.1 L413.8 156.5 L417 156.7 L420.3 156.6 L423.5 156.2 L426.8 155.6 L430 154.8 L433.3 153.7 L436.5 152.4 L439.8 150.8 L443 149.1 L446.3 147.1 L449.5 144.9 L452.8 142.5 L456 140 L459.3 137.3 L462.5 134.4 L465.8 131.5 L469 128.4 L472.3 125.3 L475.5 122.1 L478.8 118.9 L482 115.6 L485.3 112.3 L488.5 109.1 L491.8 105.8 L495 102.7 L498.3 99.6 L501.5 96.6 L504.8 93.7 L508 91 L511.3 88.4 L514.5 86 L517.8 83.7 L521 81.6 L524.3 79.8 L527.5 78.1 L530.8 76.7 L534 75.6 L537.3 74.6 L540.5 73.9 L543.8 73.5 L547 73.3 L550.3 73.4 L553.5 73.8 L556.8 74.4 L560 75.2 " fill="none" stroke="var(--c1)" stroke-width="2"/><path d="M40 142.7 L43.3 147.4 L46.5 151.9 L49.8 156.1 L53 160.1 L56.3 163.8 L59.5 167.2 L62.8 170.3 L66 173.1 L69.3 175.5 L72.5 177.5 L75.8 179.1 L79 180.3 L82.3 181.2 L85.5 181.6 L88.8 181.6 L92 181.2 L95.3 180.4 L98.5 179.2 L101.8 177.6 L105 175.6 L108.3 173.3 L111.5 170.5 L114.8 167.5 L118 164.1 L121.3 160.4 L124.5 156.4 L127.8 152.2 L131 147.7 L134.3 143.1 L137.5 138.2 L140.8 133.3 L144 128.2 L147.3 123 L150.5 117.8 L153.8 112.6 L157 107.3 L160.3 102.2 L163.5 97.1 L166.8 92.1 L170 87.3 L173.3 82.6 L176.5 78.1 L179.8 73.9 L183 69.9 L186.3 66.2 L189.5 62.8 L192.8 59.7 L196 56.9 L199.3 54.5 L202.5 52.5 L205.8 50.9 L209 49.7 L212.3 48.8 L215.5 48.4 L218.8 48.4 L222 48.8 L225.3 49.6 L228.5 50.8 L231.8 52.4 L235 54.4 L238.3 56.7 L241.5 59.5 L244.8 62.5 L248 65.9 L251.3 69.6 L254.5 73.6 L257.8 77.8 L261 82.3 L264.3 86.9 L267.5 91.8 L270.8 96.7 L274 101.8 L277.3 107 L280.5 112.2 L283.8 117.4 L287 122.7 L290.3 127.8 L293.5 132.9 L296.8 137.9 L300 142.7 L303.3 147.4 L306.5 151.9 L309.8 156.1 L313 160.1 L316.3 163.8 L319.5 167.2 L322.8 170.3 L326 173.1 L329.3 175.5 L332.5 177.5 L335.8 179.1 L339 180.3 L342.3 181.2 L345.5 181.6 L348.8 181.6 L352 181.2 L355.3 180.4 L358.5 179.2 L361.8 177.6 L365 175.6 L368.3 173.3 L371.5 170.5 L374.8 167.5 L378 164.1 L381.3 160.4 L384.5 156.4 L387.8 152.2 L391 147.7 L394.3 143.1 L397.5 138.2 L400.8 133.3 L404 128.2 L407.3 123 L410.5 117.8 L413.8 112.6 L417 107.3 L420.3 102.2 L423.5 97.1 L426.8 92.1 L430 87.3 L433.3 82.6 L436.5 78.1 L439.8 73.9 L443 69.9 L446.3 66.2 L449.5 62.8 L452.8 59.7 L456 56.9 L459.3 54.5 L462.5 52.5 L465.8 50.9 L469 49.7 L472.3 48.8 L475.5 48.4 L478.8 48.4 L482 48.8 L485.3 49.6 L488.5 50.8 L491.8 52.4 L495 54.4 L498.3 56.7 L501.5 59.5 L504.8 62.5 L508 65.9 L511.3 69.6 L514.5 73.6 L517.8 77.8 L521 82.3 L524.3 86.9 L527.5 91.8 L530.8 96.7 L534 101.8 L537.3 107 L540.5 112.2 L543.8 117.4 L547 122.7 L550.3 127.8 L553.5 132.9 L556.8 137.9 L560 142.7 " fill="none" stroke="var(--c2)" stroke-width="2"/><path d="M40 134.1 L43.3 132.3 L46.5 130.4 L49.8 128.4 L53 126.3 L56.3 124.2 L59.5 122 L62.8 119.7 L66 117.4 L69.3 115.2 L72.5 112.9 L75.8 110.6 L79 108.3 L82.3 106.1 L85.5 104 L88.8 101.9 L92 99.9 L95.3 98 L98.5 96.2 L101.8 94.5 L105 92.9 L108.3 91.5 L111.5 90.2 L114.8 89.1 L118 88.1 L121.3 87.3 L124.5 86.7 L127.8 86.2 L131 85.9 L134.3 85.8 L137.5 85.9 L140.8 86.2 L144 86.6 L147.3 87.2 L150.5 88 L153.8 88.9 L157 90 L160.3 91.3 L163.5 92.7 L166.8 94.3 L170 95.9 L173.3 97.7 L176.5 99.6 L179.8 101.6 L183 103.7 L186.3 105.8 L189.5 108 L192.8 110.3 L196 112.6 L199.3 114.8 L202.5 117.1 L205.8 119.4 L209 121.7 L212.3 123.9 L215.5 126 L218.8 128.1 L222 130.1 L225.3 132 L228.5 133.8 L231.8 135.5 L235 137.1 L238.3 138.5 L241.5 139.8 L244.8 140.9 L248 141.9 L251.3 142.7 L254.5 143.3 L257.8 143.8 L261 144.1 L264.3 144.2 L267.5 144.1 L270.8 143.8 L274 143.4 L277.3 142.8 L280.5 142 L283.8 141.1 L287 140 L290.3 138.7 L293.5 137.3 L296.8 135.7 L300 134.1 L303.3 132.3 L306.5 130.4 L309.8 128.4 L313 126.3 L316.3 124.2 L319.5 122 L322.8 119.7 L326 117.4 L329.3 115.2 L332.5 112.9 L335.8 110.6 L339 108.3 L342.3 106.1 L345.5 104 L348.8 101.9 L352 99.9 L355.3 98 L358.5 96.2 L361.8 94.5 L365 92.9 L368.3 91.5 L371.5 90.2 L374.8 89.1 L378 88.1 L381.3 87.3 L384.5 86.7 L387.8 86.2 L391 85.9 L394.3 85.8 L397.5 85.9 L400.8 86.2 L404 86.6 L407.3 87.2 L410.5 88 L413.8 88.9 L417 90 L420.3 91.3 L423.5 92.7 L426.8 94.3 L430 95.9 L433.3 97.7 L436.5 99.6 L439.8 101.6 L443 103.7 L446.3 105.8 L449.5 108 L452.8 110.3 L456 112.6 L459.3 114.8 L462.5 117.1 L465.8 119.4 L469 121.7 L472.3 123.9 L475.5 126 L478.8 128.1 L482 130.1 L485.3 132 L488.5 133.8 L491.8 135.5 L495 137.1 L498.3 138.5 L501.5 139.8 L504.8 140.9 L508 141.9 L511.3 142.7 L514.5 143.3 L517.8 143.8 L521 144.1 L524.3 144.2 L527.5 144.1 L530.8 143.8 L534 143.4 L537.3 142.8 L540.5 142 L543.8 141.1 L547 140 L550.3 138.7 L553.5 137.3 L556.8 135.7 L560 134.1 " fill="none" stroke="var(--c3)" stroke-width="2"/><path d="M40 91.6 L43.3 88.2 L46.5 85 L49.8 81.9 L53 79.1 L56.3 76.5 L59.5 74.1 L62.8 71.9 L66 70.1 L69.3 68.5 L72.5 67.2 L75.8 66.2 L79 65.5 L82.3 65.1 L85.5 65 L88.8 65.2 L92 65.8 L95.3 66.6 L98.5 67.7 L101.8 69.1 L105 70.8 L108.3 72.8 L111.5 75 L114.8 77.5 L118 80.2 L121.3 83.2 L124.5 86.3 L127.8 89.6 L131 93 L134.3 96.6 L137.5 100.3 L140.8 104.1 L144 108 L147.3 111.9 L150.5 115.8 L153.8 119.7 L157 123.6 L160.3 127.5 L163.5 131.2 L166.8 134.9 L170 138.4 L173.3 141.8 L176.5 145 L179.8 148.1 L183 150.9 L186.3 153.5 L189.5 155.9 L192.8 158.1 L196 159.9 L199.3 161.5 L202.5 162.8 L205.8 163.8 L209 164.5 L212.3 164.9 L215.5 165 L218.8 164.8 L222 164.2 L225.3 163.4 L228.5 162.3 L231.8 160.9 L235 159.2 L238.3 157.2 L241.5 155 L244.8 152.5 L248 149.8 L251.3 146.8 L254.5 143.7 L257.8 140.4 L261 137 L264.3 133.4 L267.5 129.7 L270.8 125.9 L274 122 L277.3 118.1 L280.5 114.2 L283.8 110.3 L287 106.4 L290.3 102.5 L293.5 98.8 L296.8 95.1 L300 91.6 L303.3 88.2 L306.5 85 L309.8 81.9 L313 79.1 L316.3 76.5 L319.5 74.1 L322.8 71.9 L326 70.1 L329.3 68.5 L332.5 67.2 L335.8 66.2 L339 65.5 L342.3 65.1 L345.5 65 L348.8 65.2 L352 65.8 L355.3 66.6 L358.5 67.7 L361.8 69.1 L365 70.8 L368.3 72.8 L371.5 75 L374.8 77.5 L378 80.2 L381.3 83.2 L384.5 86.3 L387.8 89.6 L391 93 L394.3 96.6 L397.5 100.3 L400.8 104.1 L404 108 L407.3 111.9 L410.5 115.8 L413.8 119.7 L417 123.6 L420.3 127.5 L423.5 131.2 L426.8 134.9 L430 138.4 L433.3 141.8 L436.5 145 L439.8 148.1 L443 150.9 L446.3 153.5 L449.5 155.9 L452.8 158.1 L456 159.9 L459.3 161.5 L462.5 162.8 L465.8 163.8 L469 164.5 L472.3 164.9 L475.5 165 L478.8 164.8 L482 164.2 L485.3 163.4 L488.5 162.3 L491.8 160.9 L495 159.2 L498.3 157.2 L501.5 155 L504.8 152.5 L508 149.8 L511.3 146.8 L514.5 143.7 L517.8 140.4 L521 137 L524.3 133.4 L527.5 129.7 L530.8 125.9 L534 122 L537.3 118.1 L540.5 114.2 L543.8 110.3 L547 106.4 L550.3 102.5 L553.5 98.8 L556.8 95.1 L560 91.6 " fill="none" stroke="var(--c4)" stroke-width="2"/><line x1="365" y1="15" x2="365" y2="215" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="365" cy="127.3" r="4.5" fill="var(--c1)"/><circle cx="365" cy="175.6" r="4.5" fill="var(--c2)"/><circle cx="365" cy="92.9" r="4.5" fill="var(--c3)"/><circle cx="365" cy="70.8" r="4.5" fill="var(--c4)"/><text x="373" y="27" text-anchor="start" font-size="12" fill="currentColor" >t = t₀: os pontos formam a v.a. X(t₀)</text><text x="100" y="29" text-anchor="start" font-size="12" fill="currentColor" >cada curva = uma realização</text><text x="560" y="247" text-anchor="end" font-size="12" fill="currentColor" >tempo t</text></svg><figcaption>Quatro realizações de um mesmo processo. A linha tracejada em t₀ corta todas elas: os pontos são amostras da variável X(t₀).</figcaption></figure>

        <div class="viz" data-viz="processo" data-params='{"tipo": "cosseno"}'></div>

        <p><b>Como descrever estatisticamente um processo?</b> Se olharmos para um único instante \(t\), basta a distribuição acumulada (CDF) comum de primeira ordem: \(F_{X(t)}(x)=P(X(t)\le x)\). Mas como os instantes podem depender uns dos outros (a temperatura às 15h05 é quase igual à das 15h!), para ter a fotografia completa precisamos das CDFs conjuntas para qualquer grupo de instantes \(t_1,\dots,t_n\):</p>
        <div class="formula">\[ F(x_1,\dots,x_n;\,t_1,\dots,t_n)=P\big(X(t_1)\le x_1,\dots,X(t_n)\le x_n\big) \]</div>
        <p>Em teoria, conhecer todas essas distribuições conjuntas descreve o processo por completo. Na prática, você logo vai ver que na maioria das vezes trabalhamos com resumos muito mais leves.</p>

        <div class="exemplo"><h4>Exemplo 1: uma reta aleatória</h4>
          <p>Considere \(X(t)=A+Bt\), onde \(A\) e \(B\) são variáveis independentes com distribuição \(N(0,1)\). Como funciona esse sorteio? Sorteamos uma única vez o intercepto \(A\) e a inclinação \(B\): isso define uma <b>reta inteira</b> (uma realização).</p>
          <p>Agora fixe um instante \(t\) qualquer (fatia vertical). Como \(t\) é uma constante e \(A, B\) são normais independentes, a soma \(X(t)=A+Bt\) também é normal, com:</p>
          \[ E[X(t)]=E[A]+t\,E[B]=0,\qquad \text{Var}(X(t))=\text{Var}(A)+t^2\,\text{Var}(B)=1+t^2. \]
          <p>Ou seja, \(X(t)\sim N(0,\,1+t^2)\). Em \(t=2\), temos \(X(2)\sim N(0,5)\), com desvio padrão \(\sqrt{5}\approx 2{,}236\). Padronizando, a chance de a curva estar acima de \(2\) nesse instante é:</p>
          \[ P(X(2)\gt 2)=1-\Phi\!\left(\frac{2}{\sqrt{5}}\right)=1-\Phi(0{,}894)\approx 0{,}186. \]
        </div>

        <div class="exemplo"><h4>Exemplo 2: lançamentos independentes (tempo discreto)</h4>
          <p>Defina \(X[n]=1\) se o \(n\)-ésimo lançamento de uma moeda der cara (com probabilidade \(p\)), e \(X[n]=0\) se der coroa, todos independentes. Aqui cada realização é uma sequência de zeros e uns (como \(1, 0, 1, 1, 0, \dots\)). Como os lançamentos são independentes, a probabilidade conjunta é simplesmente o <b>produto</b> das marginais:</p>
          \[ P(X[1]=1,\,X[2]=0,\,X[3]=1)=p\,(1-p)\,p=p^2(1-p). \]
        </div>

        <div class="quiz" data-correta="2">
          <p>Fixando o resultado do sorteio e deixando \(t\) variar, obtemos:</p>
          <ol><li>Uma variável aleatória</li><li>Uma função do tempo (uma realização)</li><li>Uma distribuição de probabilidade</li></ol>
          <div class="explica">Fixar o sorteio é como puxar uma folha da caixa: você ganha uma curva completa \(t\mapsto x(t)\), que é uma realização. Fixar o instante \(t\) é que dá uma variável aleatória.</div>
        </div>

        <div class="sintese"><ul>
          <li>Processo aleatório = um sorteio que escolhe uma curva inteira (ou uma família de variáveis indexada pelo tempo).</li>
          <li>Fatia vertical (\(t\) fixo) → variável aleatória; fatia horizontal (sorteio fixo) → realização (curva).</li>
          <li>Descrição completa: CDFs conjuntas para qualquer conjunto de instantes.</li>
        </ul></div>
      `,
    },
    {
      id: '10-2',
      titulo: 'Média e função de correlação',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_2_mean_and_correlation_functions.php',
      html: String.raw`
        <p>Descrever um processo listando todas as CDFs conjuntas possíveis dá um trabalho enorme (e quase nunca temos esses dados). Na prática, duas funções costumam resumir o essencial: <b>em torno de qual valor</b> a curva oscila em cada instante e <b>quanto o valor de agora se parece com o valor de depois</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>função média</b> \(\mu_X(t)\) mostra o "centro" do processo em cada instante \(t\); a <b>autocorrelação</b> \(R_X(t_1,t_2)\) mede a "memória" ligando dois instantes \(t_1\) e \(t_2\).</p></div>

        <div class="formula">\[ \mu_X(t)=E[X(t)],\qquad R_X(t_1,t_2)=E[X(t_1)\,X(t_2)] \]</div>
        <p>Se quisermos medir a semelhança já descontando o nível médio (a versão centrada), usamos a <b>autocovariância</b>:</p>
        <div class="formula">\[ C_X(t_1,t_2)=E\big[(X(t_1)-\mu_X(t_1))(X(t_2)-\mu_X(t_2))\big]=R_X(t_1,t_2)-\mu_X(t_1)\,\mu_X(t_2) \]</div>
        <p>Note um caso especial muito útil, quando \(t_1=t_2=t\): \(C_X(t,t)=\text{Var}(X(t))\) é a variância no instante \(t\), e \(R_X(t,t)=E[X(t)^2]\) é chamado de <b>potência média</b> no instante \(t\) (o nome vem da física: num resistor de \(1\,\Omega\), a potência de uma tensão \(X\) é \(X^2\), então \(E[X(t)^2]\) mede a "força" média do sinal).</p>

        <p><b>Como ler \(R_X(t_1,t_2)\) em português?</b> Olhe para o produto \(X(t_1)X(t_2)\). A autocorrelação mede se, quando a curva está alta (positiva) em \(t_1\), ela tende a continuar alta em \(t_2\):</p>
        <ul>
          <li><b>\(R_X(t_1,t_2)\) grande e positiva:</b> se a curva está alta em \(t_1\), costuma estar alta em \(t_2\) também (o sinal "lembra" onde estava).</li>
          <li><b>\(R_X(t_1,t_2)\) negativa:</b> quando está positiva em \(t_1\), tende a estar negativa em \(t_2\) (como uma onda meio ciclo depois).</li>
          <li><b>\(R_X(t_1,t_2)\) perto de zero:</b> saber o valor em \(t_1\) quase não ajuda a adivinhar o valor em \(t_2\).</li>
        </ul>

        <p><b>Cuidado com um conceito-chave — média do conjunto vs. média temporal:</b> a esperança \(\mu_X(t)=E[X(t)]\) é uma <b>média do conjunto</b> (uma média <i>vertical</i> entre todas as realizações possíveis, todas congeladas no mesmo instante \(t\)). No exemplo da temperatura de São Paulo, a média do conjunto às 15h é a temperatura média às 15h ao longo de muitos dias diferentes. Já a <b>média temporal</b> é a média <i>horizontal</i> ao longo de uma única curva (por exemplo, a temperatura média de uma única segunda-feira das 0h às 24h). São médias em direções opostas!</p>

        <div class="exemplo"><h4>Exemplo 1: a reta aleatória \(X(t)=A+Bt\)</h4>
          <p>Voltemos a \(X(t)=A+Bt\), com \(A,B\) independentes, média \(0\) e variância \(1\) (logo \(E[A^2]=\text{Var}(A)+(E[A])^2=1\), e o mesmo para \(E[B^2]=1\)). A média é \(\mu_X(t)=E[A]+t\,E[B]=0\).</p>
          <p>Para a autocorrelação, fazemos a distributiva passo a passo:</p>
          \[ R_X(t_1,t_2)=E\big[(A+Bt_1)(A+Bt_2)\big]=E\big[A^2 + A B t_2 + B A t_1 + B^2 t_1 t_2\big]. \]
          <p>Pela linearidade da esperança, abrimos termo a termo:</p>
          \[ R_X(t_1,t_2)=E[A^2] + (t_1+t_2)\,E[AB] + t_1t_2\,E[B^2]. \]
          <p>Como \(A\) e \(B\) são independentes de média zero, \(E[AB]=E[A]\,E[B]=0\cdot 0=0\). Substituindo \(E[A^2]=1\) e \(E[B^2]=1\), sobra:</p>
          \[ R_X(t_1,t_2)=1+t_1t_2. \]
          <p>Repare num detalhe importante: esse resultado depende dos valores de \(t_1\) e \(t_2\) separadamente, e não apenas da distância entre eles.</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: cosseno com fase aleatória</h4>
          <p>Considere uma onda \(X(t)=\cos(2\pi t+\Phi)\), onde a fase inicial \(\Phi\sim U(0,2\pi)\) é sorteada uniformemente numa volta completa. Qual é a média? Como \(\Phi\) escolhe com igual chance qualquer ponto do ciclo, a parte positiva e a parte negativa do cosseno têm o mesmo peso e se cancelam: \(\mu_X(t)=E[\cos(2\pi t+\Phi)]=0\).</p>
          <p>Agora vamos à autocorrelação \(R_X(t_1,t_2)=E\big[\cos(2\pi t_1+\Phi)\cos(2\pi t_2+\Phi)\big]\). Lembrando da identidade trigonométrica do produto de cossenos, \(\cos a\cos b=\tfrac12[\cos(a-b)+\cos(a+b)]\), com \(a=2\pi t_1+\Phi\) e \(b=2\pi t_2+\Phi\):</p>
          <ul>
            <li>Na diferença \(a-b\), a fase aleatória \(\Phi\) <b>cancela</b>: \(a-b=2\pi(t_1-t_2)\).</li>
            <li>Na soma \(a+b\), ela dobra: \(a+b=2\pi(t_1+t_2)+2\Phi\).</li>
          </ul>
          <p>Substituindo na esperança (lembre que o primeiro termo nem é mais aleatório, então sai da esperança!):</p>
          \[ R_X(t_1,t_2)=\tfrac12\cos\!\big(2\pi(t_1-t_2)\big)+\tfrac12 E\big[\cos(2\pi(t_1+t_2)+2\Phi)\big]. \]
          <p>Quanto vale o segundo termo? Enquanto \(\Phi\) percorre uniformemente o intervalo \((0,2\pi)\), o ângulo \(2\Phi\) dá <b>duas voltas completas</b> uniformes no círculo. Ao varrer voltas completas com igual probabilidade, cada pico positivo do cosseno é anulado por um vale negativo idêntico — logo \(E[\cos(2\pi(t_1+t_2)+2\Phi)]=0\)! Sobrou apenas:</p>
          \[ R_X(t_1,t_2)=\tfrac12\cos\!\big(2\pi(t_1-t_2)\big). \]
          <p>Olhe que bonito: aqui não importa a hora no relógio, só a <b>diferença</b> \(t_1-t_2\). Guarde essa ideia: ela é o coração da estacionariedade (seção 10.4).</p>
        </div>

        <div class="viz" data-viz="processo" data-params='{"tipo": "cosseno"}'></div>
        <p>Veja na prática a <b>média do conjunto</b> em ação: o código abaixo sorteia 200 mil realizações (fases diferentes), congela os instantes \(t_1=0{,}3\) e \(t_2=0{,}5\) e calcula a média vertical do produto \(X(t_1)X(t_2)\):</p>
        <pre class="python">import numpy as np
rng = np.random.default_rng(0)
phi = rng.uniform(0, 2*np.pi, 200000)       # fase aleatória, muitas realizações
t1, t2 = 0.3, 0.5
x1 = np.cos(2*np.pi*t1 + phi)
x2 = np.cos(2*np.pi*t2 + phi)
print("simulado :", np.mean(x1*x2))
print("teórico  :", 0.5*np.cos(2*np.pi*(t1 - t2)))</pre>

        <div class="atencao"><p><b>Pegadinha clássica:</b> \(R_X\) (autocorrelação) <b>não</b> subtrai a média, ao contrário da covariância \(C_X\). As duas só são iguais quando \(\mu_X(t)=0\). Se o processo tiver média diferente de zero, use \(C_X\) sempre que quiser medir variações em torno da média.</p></div>

        <div class="quiz" data-correta="1">
          <p>\(C_X(t,t)\) é igual a:</p>
          <ol><li>\(\text{Var}(X(t))\)</li><li>\(E[X(t)]\)</li><li>\(R_X(t,t)^2\)</li></ol>
          <div class="explica">Fazendo \(t_1=t_2=t\) na fórmula de \(C_X\), temos \(C_X(t,t)=E[X(t)^2]-\mu_X(t)^2=\text{Var}(X(t))\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\mu_X(t)=E[X(t)]\) (média vertical entre realizações); \(R_X(t_1,t_2)=E[X(t_1)X(t_2)]\) (autocorrelação); \(C_X=R_X-\mu_X(t_1)\mu_X(t_2)\) (autocovariância).</li>
          <li>\(R_X(t,t)=E[X(t)^2]\) é a potência média; \(C_X(t,t)\) é a variância.</li>
          <li>Média e autocorrelação formam a descrição "de segunda ordem" — leve, prática e suficiente na maioria das aplicações.</li>
        </ul></div>
      `,
    },
    {
      id: '10-3',
      titulo: 'Dois processos ao mesmo tempo: correlação cruzada',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_3_multiple_random_processes.php',
      html: String.raw`
        <p>Na vida real, raramente temos um único sinal isolado. Um microfone capta a sua voz misturada com o barulho do ventilador; um sensor mede a temperatura real somada a um ruído eletrônico. Como medir quanto a curva observada \(Y(t)\) se parece com o sinal verdadeiro \(X(t)\)?</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>correlação cruzada</b> \(R_{XY}(t_1,t_2)\) mede a semelhança entre um processo \(X\) num instante \(t_1\) e outro processo \(Y\) num instante \(t_2\).</p></div>
        <div class="formula">\[ R_{XY}(t_1,t_2)=E[X(t_1)\,Y(t_2)],\qquad C_{XY}(t_1,t_2)=R_{XY}(t_1,t_2)-\mu_X(t_1)\,\mu_Y(t_2) \]</div>
        <p><b>Atenção à ordem dos índices!</b> Em \(R_{XY}(t_1,t_2)\), o primeiro processo (\(X\)) recebe o primeiro instante (\(t_1\)) e o segundo processo (\(Y\)) recebe o segundo instante (\(t_2\)). Por isso, se trocarmos \(X\) e \(Y\) de lugar, precisamos trocar também os instantes:</p>
        <div class="formula">\[ R_{YX}(t_1,t_2)=E[Y(t_1)\,X(t_2)]=E[X(t_2)\,Y(t_1)]=R_{XY}(t_2,t_1) \]</div>
        <p>Pense num eco: se \(Y(t)\) é o eco do sinal \(X(t)\) atrasado em 1 segundo, comparar \(X\) agora com \(Y\) daqui a 1 segundo dá correlação máxima — já comparar \(Y\) agora com \(X\) daqui a 1 segundo não combina nada! Por isso a ordem importa.</p>

        <p>Para dizer que dois processos "não têm relação", existem três graus de exigência, do mais forte ao mais específico:</p>
        <ul>
          <li><b>Independentes:</b> quaisquer valores de \(X\) não dão informação nenhuma sobre quaisquer valores de \(Y\) (todas as distribuições conjuntas fatoram em produto). É a condição mais forte.</li>
          <li><b>Descorrelacionados:</b> \(C_{XY}(t_1,t_2)=0\) para todos \(t_1,t_2\) (ou seja, \(R_{XY}(t_1,t_2)=\mu_X(t_1)\mu_Y(t_2)\)). Não há relação linear entre eles.</li>
          <li><b>Ortogonais:</b> \(R_{XY}(t_1,t_2)=0\) para todos \(t_1,t_2\).</li>
        </ul>
        <p>Lembre da hierarquia que você já viu em capítulos anteriores: <b>independentes ⇒ descorrelacionados</b> (mas a volta nem sempre é verdade!). E se pelo menos um dos dois processos tiver média zero, \(\mu_X(t_1)\mu_Y(t_2)=0\), então <b>descorrelacionados e ortogonais viram exatamente a mesma coisa</b>.</p>

        <div class="exemplo"><h4>Exemplo: sinal mais ruído e a razão sinal-ruído (SNR)</h4>
          <p>Suponha que medimos \(Y(t)=X(t)+N(t)\), onde \(X\) é o sinal útil e \(N\) é um ruído, sendo os dois independentes e de média zero. Vamos calcular a correlação cruzada entre o sinal verdadeiro e a medida:</p>
          \[ R_{XY}(t_1,t_2)=E\big[X(t_1)\,(X(t_2)+N(t_2))\big]=E[X(t_1)X(t_2)]+E[X(t_1)N(t_2)]. \]
          <p>Como \(X\) e \(N\) são independentes de média zero, \(E[X(t_1)N(t_2)]=E[X(t_1)]\,E[N(t_2)]=0\). Logo \(R_{XY}(t_1,t_2)=R_X(t_1,t_2)\): o ruído some da correlação cruzada!</p>
          <p>Agora calculemos a autocorrelação da medida \(Y\):</p>
          \[ R_Y(t_1,t_2)=E\big[(X(t_1)+N(t_1))(X(t_2)+N(t_2))\big]=R_X(t_1,t_2)+R_N(t_1,t_2), \]
          <p>pois os dois termos cruzados \(E[X(t_1)N(t_2)]\) e \(E[N(t_1)X(t_2)]\) zeram. Em \(t_1=t_2=t\), isso significa que <b>as potências se somam</b>: \(R_Y(t,t)=R_X(t,t)+R_N(t,t)\).</p>
          <p>Para saber se a gravação está "limpa" ou "chiada", usamos a <b>razão sinal-ruído</b> (SNR, <i>signal-to-noise ratio</i>): é simplesmente quantas vezes a potência do sinal é maior que a potência do ruído:</p>
          \[ \text{SNR}=\frac{R_X(t,t)}{R_N(t,t)}. \]
          <p>Por exemplo, com \(R_X(t,t)=4\) e \(R_N(t,t)=1\), temos \(\text{SNR}=4\) — o sinal tem 4 vezes mais potência que o ruído. Em decibéis (\(10\log_{10}(\text{SNR})\)), isso dá cerca de \(6\) dB.</p>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 620 190" role="img" style="width:100%;max-width:620px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><rect x="20" y="25" width="130" height="44" rx="8" fill="none" stroke="var(--c1)" stroke-width="2"/><text x="85" y="51" text-anchor="middle" font-size="12" fill="currentColor" >sinal X(t)</text><rect x="20" y="115" width="130" height="44" rx="8" fill="none" stroke="var(--c3)" stroke-width="2"/><text x="85" y="141" text-anchor="middle" font-size="12" fill="currentColor" >ruído N(t)</text><circle cx="260" cy="92" r="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="260" y="98" text-anchor="middle" fill="currentColor" font-size="20">+</text><line x1="150" y1="47" x2="260" y2="72" stroke="currentColor" stroke-width="1"/><line x1="150" y1="137" x2="260" y2="112" stroke="currentColor" stroke-width="1"/><line x1="280" y1="92" x2="360" y2="92" stroke="currentColor" stroke-width="1"/><rect x="360" y="70" width="150" height="44" rx="8" fill="none" stroke="var(--c2)" stroke-width="2"/><text x="435" y="96" text-anchor="middle" font-size="12" fill="currentColor" >medida Y(t)</text><text x="560" y="80" text-anchor="middle" font-size="12" fill="currentColor" >R_XY = R_X</text><text x="560" y="100" text-anchor="middle" font-size="12" fill="currentColor" >R_Y = R_X + R_N</text><text x="560" y="124" text-anchor="middle" font-size="12" fill="currentColor" >(X e N independentes,</text><text x="560" y="140" text-anchor="middle" font-size="12" fill="currentColor" >média zero)</text></svg><figcaption>Medida = sinal + ruído independente. A correlação cruzada recupera a autocorrelação do sinal.</figcaption></figure>

        <div class="viz" data-viz="processo" data-params='{"tipo": "ar1"}'></div>
        <p>Imagine essa curva como o sinal limpo \(X(t)\) e some a ela um ruído independente: a curva observada \(Y(t)\) fica "tremida", mas a correlação cruzada \(R_{XY}\) ainda consegue enxergar o sinal por baixo do ruído.</p>

        <div class="quiz" data-correta="3">
          <p>\(X\) e \(N\) independentes, média zero. Qual é \(R_Y(t,t)\) para \(Y=X+N\)?</p>
          <ol><li>\(R_X(t,t)\)</li><li>\(R_X(t,t)\cdot R_N(t,t)\)</li><li>\(R_X(t,t)+R_N(t,t)\)</li></ol>
          <div class="explica">Abrindo o quadrado: \(E[(X+N)^2]=E[X^2]+2E[XN]+E[N^2]\). Como são independentes com média zero, \(E[XN]=E[X]\,E[N]=0\), e sobra \(R_X(t,t)+R_N(t,t)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(R_{XY}(t_1,t_2)=E[X(t_1)Y(t_2)]\) e a ordem importa: \(R_{YX}(t_1,t_2)=R_{XY}(t_2,t_1)\).</li>
          <li>Independentes ⇒ descorrelacionados; descorrelacionados com média zero ⇒ ortogonais.</li>
          <li>Sinal + ruído independente: potências se somam, e \(\text{SNR}=R_X(t,t)/R_N(t,t)\) mede quantas vezes o sinal supera o ruído.</li>
        </ul></div>
      `,
    },
    {
      id: '10-4',
      titulo: 'Processos estacionários',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_4_stationary_processes.php',
      html: String.raw`
        <p>O barulho de um chuveiro ligado há 10 minutos soa exatamente igual agora e daqui a 5 minutos. O valor muda o tempo todo, claro, mas a "personalidade estatística" do som não muda com a hora no relógio. Já uma gota de tinta se espalhando num copo d'água (ou um preço que vai ficando cada vez mais incerto) muda de comportamento à medida que o tempo passa.</p>

        <div class="ideia"><p><b>Ideia central:</b> um processo é <b>estacionário</b> quando suas regras estatísticas não mudam se deslocarmos o relógio — hoje, amanhã ou daqui a uma hora, a estatística é a mesma; só importa a <i>distância</i> entre os instantes observados.</p></div>

        <p>Existem dois níveis de estacionariedade — um bem exigente e outro mais prático:</p>
        <ul>
          <li><b>Estacionário em sentido estrito:</b> <i>toda</i> a estatística é idêntica hoje e amanhã. Formalmente, a distribuição conjunta de \((X(t_1),\dots,X(t_n))\) é exatamente igual à de \((X(t_1+\Delta),\dots,X(t_n+\Delta))\) para qualquer deslocamento \(\Delta\) e qualquer quantidade \(n\) de instantes.</li>
          <li><b>Estacionário em sentido amplo (WSS, <i>wide-sense stationary</i>):</b> muito mais fácil de checar e suficiente para quase toda a teoria de sinais! Só exigimos duas coisas: que a <b>média seja constante</b> e que a <b>autocorrelação dependa apenas da diferença</b> \(\tau=t_1-t_2\) (a distância entre os instantes, não a hora no relógio):</li>
        </ul>
        <div class="formula">\[ \mu_X(t)=\mu\ \ (\text{constante}),\qquad R_X(t_1,t_2)=R_X(t_1-t_2)=R_X(\tau),\ \ \tau=t_1-t_2 \]</div>
        <p>Todo processo estacionário em sentido estrito (com variância finita) também é WSS. A volta em geral não vale — exceto para os processos gaussianos, que veremos na próxima seção!</p>

        <p><b>Três propriedades preciosas de \(R_X(\tau)\) para um processo WSS real:</b></p>
        <ul>
          <li><b>Potência média:</b> fazendo \(\tau=0\) (isto é, \(t_1=t_2=t\)), obtemos \(R_X(0)=E[X(t)^2]\). A potência média agora é um número fixo, igual em qualquer instante \(t\).</li>
          <li><b>Simetria (função par):</b> \(R_X(-\tau)=R_X(\tau)\). Olhar \(\tau\) segundos para frente dá a mesma correlação que olhar \(\tau\) segundos para trás, pois \(E[X(t)X(t-\tau)]=E[X(t+\tau)X(t)]\).</li>
          <li><b>Pico no zero:</b> \(|R_X(\tau)|\le R_X(0)\) para todo \(\tau\). Intuitivamente, nenhum sinal deslocado no tempo se parece consigo mesmo mais do que ele perfeitamente alinhado (\(\tau=0\)). Dá para ver isso em uma linha: como \((X(t+\tau)\pm X(t))^2\ge 0\), sua esperança dá \(2R_X(0)\pm 2R_X(\tau)\ge 0\), logo \(-R_X(0)\le R_X(\tau)\le R_X(0)\).</li>
        </ul>

        <div class="exemplo"><h4>Exemplos: quem é WSS e quem não é?</h4>
          <ul>
            <li><b>Cosseno com fase uniforme \(\Phi\sim U(0,2\pi)\):</b> média constante \(0\) e \(R_X(t_1,t_2)=\tfrac12\cos(2\pi(t_1-t_2))\), que só depende de \(\tau=t_1-t_2\). É WSS! ✓</li>
            <li><b>Reta aleatória \(X(t)=A+Bt\)</b> (seção 10.2): a média é constante (\(0\)), mas \(R_X(t_1,t_2)=1+t_1t_2\) não depende só de \(t_1-t_2\). Repare que em \(t_1=t_2=t\) a potência é \(1+t^2\), que cresce sem parar com o tempo. Não é WSS. ✗</li>
            <li><b>Movimento browniano:</b> a variância \(\text{Var}(X(t))\) cresce proporcionalmente a \(t\) (o processo vai se espalhando). Não é estacionário. ✗</li>
          </ul>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 620 220" role="img" style="width:100%;max-width:620px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="30" y1="90" x2="280" y2="90" stroke="currentColor" stroke-width="1"/><line x1="155" y1="25" x2="155" y2="155" stroke="currentColor" stroke-width="0.5" opacity="0.5"/><line x1="340" y1="135" x2="590" y2="135" stroke="currentColor" stroke-width="1"/><line x1="465" y1="25" x2="465" y2="155" stroke="currentColor" stroke-width="0.5" opacity="0.5"/><path d="M30 149.1 L31.6 148.7 L33.1 147.5 L34.7 145.4 L36.3 142.7 L37.8 139.1 L39.4 134.9 L40.9 130.1 L42.5 124.7 L44.1 118.9 L45.6 112.6 L47.2 106 L48.8 99.2 L50.3 92.3 L51.9 85.4 L53.4 78.5 L55 71.7 L56.6 65.3 L58.1 59.1 L59.7 53.4 L61.3 48.2 L62.8 43.6 L64.4 39.6 L65.9 36.3 L67.5 33.8 L69.1 32 L70.6 31.1 L72.2 31 L73.8 31.6 L75.3 33.1 L76.9 35.4 L78.4 38.4 L80 42.2 L81.6 46.6 L83.1 51.6 L84.7 57.2 L86.3 63.2 L87.8 69.5 L89.4 76.2 L90.9 83.1 L92.5 90 L94.1 96.9 L95.6 103.8 L97.2 110.5 L98.7 116.8 L100.3 122.8 L101.9 128.4 L103.4 133.4 L105 137.8 L106.6 141.6 L108.1 144.6 L109.7 146.9 L111.3 148.4 L112.8 149 L114.4 148.9 L115.9 148 L117.5 146.2 L119.1 143.7 L120.6 140.4 L122.2 136.4 L123.8 131.8 L125.3 126.6 L126.9 120.9 L128.4 114.7 L130 108.3 L131.6 101.5 L133.1 94.6 L134.7 87.7 L136.3 80.8 L137.8 74 L139.4 67.4 L140.9 61.1 L142.5 55.3 L144.1 49.9 L145.6 45.1 L147.2 40.9 L148.8 37.3 L150.3 34.6 L151.9 32.5 L153.4 31.3 L155 30.9 L156.6 31.3 L158.1 32.5 L159.7 34.6 L161.3 37.3 L162.8 40.9 L164.4 45.1 L165.9 49.9 L167.5 55.3 L169.1 61.1 L170.6 67.4 L172.2 74 L173.8 80.8 L175.3 87.7 L176.9 94.6 L178.4 101.5 L180 108.3 L181.6 114.7 L183.1 120.9 L184.7 126.6 L186.3 131.8 L187.8 136.4 L189.4 140.4 L190.9 143.7 L192.5 146.2 L194.1 148 L195.6 148.9 L197.2 149 L198.7 148.4 L200.3 146.9 L201.9 144.6 L203.4 141.6 L205 137.8 L206.6 133.4 L208.1 128.4 L209.7 122.8 L211.3 116.8 L212.8 110.5 L214.4 103.8 L215.9 96.9 L217.5 90 L219.1 83.1 L220.6 76.2 L222.2 69.5 L223.8 63.2 L225.3 57.2 L226.9 51.6 L228.4 46.6 L230 42.2 L231.6 38.4 L233.1 35.4 L234.7 33.1 L236.3 31.6 L237.8 31 L239.4 31.1 L240.9 32 L242.5 33.8 L244.1 36.3 L245.6 39.6 L247.2 43.6 L248.8 48.2 L250.3 53.4 L251.9 59.1 L253.4 65.3 L255 71.7 L256.6 78.5 L258.1 85.4 L259.7 92.3 L261.3 99.2 L262.8 106 L264.4 112.6 L265.9 118.9 L267.5 124.7 L269.1 130.1 L270.6 134.9 L272.2 139.1 L273.8 142.7 L275.3 145.4 L276.9 147.5 L278.4 148.7 L280 149.1 " fill="none" stroke="var(--c1)" stroke-width="2.5"/><path d="M340 130 L341.6 129.8 L343.1 129.6 L344.7 129.4 L346.3 129.2 L347.8 129 L349.4 128.8 L350.9 128.5 L352.5 128.3 L354.1 128 L355.6 127.8 L357.2 127.5 L358.8 127.2 L360.3 126.9 L361.9 126.6 L363.4 126.3 L365 125.9 L366.6 125.6 L368.1 125.2 L369.7 124.8 L371.3 124.5 L372.8 124.1 L374.4 123.6 L375.9 123.2 L377.5 122.8 L379.1 122.3 L380.6 121.8 L382.2 121.3 L383.8 120.8 L385.3 120.2 L386.9 119.7 L388.4 119.1 L390 118.5 L391.6 117.8 L393.1 117.2 L394.7 116.5 L396.3 115.8 L397.8 115.1 L399.4 114.3 L400.9 113.5 L402.5 112.7 L404.1 111.8 L405.6 110.9 L407.2 110 L408.8 109.1 L410.3 108.1 L411.9 107.1 L413.4 106 L415 104.9 L416.6 103.7 L418.1 102.5 L419.7 101.3 L421.3 100 L422.8 98.7 L424.4 97.3 L425.9 95.8 L427.5 94.3 L429.1 92.8 L430.6 91.2 L432.2 89.5 L433.8 87.8 L435.3 86 L436.9 84.1 L438.4 82.1 L440 80.1 L441.6 78 L443.1 75.8 L444.7 73.6 L446.3 71.2 L447.8 68.8 L449.4 66.3 L450.9 63.6 L452.5 60.9 L454.1 58.1 L455.6 55.1 L457.2 52.1 L458.8 48.9 L460.3 45.6 L461.9 42.2 L463.4 38.7 L465 35 L466.6 38.7 L468.1 42.2 L469.7 45.6 L471.3 48.9 L472.8 52.1 L474.4 55.1 L475.9 58.1 L477.5 60.9 L479.1 63.6 L480.6 66.3 L482.2 68.8 L483.8 71.2 L485.3 73.6 L486.9 75.8 L488.4 78 L490 80.1 L491.6 82.1 L493.1 84.1 L494.7 86 L496.3 87.8 L497.8 89.5 L499.4 91.2 L500.9 92.8 L502.5 94.3 L504.1 95.8 L505.6 97.3 L507.2 98.7 L508.8 100 L510.3 101.3 L511.9 102.5 L513.4 103.7 L515 104.9 L516.6 106 L518.1 107.1 L519.7 108.1 L521.3 109.1 L522.8 110 L524.4 110.9 L525.9 111.8 L527.5 112.7 L529.1 113.5 L530.6 114.3 L532.2 115.1 L533.8 115.8 L535.3 116.5 L536.9 117.2 L538.4 117.8 L540 118.5 L541.6 119.1 L543.1 119.7 L544.7 120.2 L546.3 120.8 L547.8 121.3 L549.4 121.8 L550.9 122.3 L552.5 122.8 L554.1 123.2 L555.6 123.6 L557.2 124.1 L558.8 124.5 L560.3 124.8 L561.9 125.2 L563.4 125.6 L565 125.9 L566.6 126.3 L568.1 126.6 L569.7 126.9 L571.3 127.2 L572.8 127.5 L574.4 127.8 L575.9 128 L577.5 128.3 L579.1 128.5 L580.6 128.8 L582.2 129 L583.8 129.2 L585.3 129.4 L586.9 129.6 L588.4 129.8 L590 130 " fill="none" stroke="var(--c2)" stroke-width="2.5"/><text x="155" y="177" text-anchor="middle" font-size="12" fill="currentColor" >R(τ) periódica: processo com "ritmo"</text><text x="465" y="177" text-anchor="middle" font-size="12" fill="currentColor" >R(τ) decai: memória que se apaga</text><text x="155" y="17" text-anchor="middle" font-size="12" fill="currentColor" >cos aleatório (fase uniforme)</text><text x="465" y="17" text-anchor="middle" font-size="12" fill="currentColor" >R(τ) = e^(−|τ|)</text><text x="280" y="163" text-anchor="end" font-size="12" fill="currentColor" >τ</text><text x="590" y="163" text-anchor="end" font-size="12" fill="currentColor" >τ</text></svg><figcaption>Duas formas típicas de R(τ) de processos WSS: periódica (cosseno) e com decaimento (memória curta).</figcaption></figure>

        <p>Compare visualmente um processo estacionário (AR1, que oscila sempre dentro da mesma faixa porque "esquece" o passado) com o movimento browniano (que vai se espalhando):</p>
        <div class="viz" data-viz="processo" data-params='{"tipo": "ar1"}'></div>
        <div class="viz" data-viz="processo" data-params='{"tipo": "browniano"}'></div>
        <p>No primeiro, o "enxame" de curvas mantém sempre a mesma largura ao longo do tempo. No segundo, o enxame abre como um leque: a variância cresce com \(t\).</p>

        <div class="quiz" data-correta="3">
          <p>Qual destes é estacionário em sentido amplo?</p>
          <ol><li>Movimento browniano \(W(t)\)</li><li>\(X(t)=A\cos(2\pi t)\) com \(A\sim N(0,1)\)</li><li>\(X(t)=\cos(2\pi t+\Phi)\) com \(\Phi\sim U(0,2\pi)\)</li></ol>
          <div class="explica">O browniano tem variância crescente com o tempo. No segundo, \(R_X(t_1,t_2)=\cos(2\pi t_1)\cos(2\pi t_2)\) não depende só de \(t_1-t_2\) (por exemplo, em \(t_1=t_2=t\) vale \(\cos^2(2\pi t)\), que oscila com a hora no relógio). Só a fase aleatória uniforme torna o processo estacionário.</div>
        </div>

        <div class="sintese"><ul>
          <li>WSS: média constante \(\mu\) e autocorrelação \(R_X(\tau)\) dependendo só da distância \(\tau=t_1-t_2\).</li>
          <li>\(R_X(0)\) é a potência média; \(R_X(\tau)\) é simétrica (par) e tem pico no zero: \(|R_X(\tau)|\le R_X(0)\).</li>
          <li>Estrito ⇒ WSS; a volta só é garantida no caso gaussiano.</li>
        </ul></div>
      `,
    },
    {
      id: '10-5',
      titulo: 'Processos gaussianos',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_5_gaussian_random_processes.php',
      html: String.raw`
        <p>A distribuição normal é a queridinha da estatística por um motivo simples: basta informar a média e a variância (ou covariância) e você já sabe a distribuição inteira. Existe um processo aleatório com essa mesma superpoder? Sim — o <b>processo gaussiano</b>, amado em engenharia, física e aprendizado de máquina justamente porque você só precisa dar <b>duas funções</b> (média e autocovariância) e todo o resto vem de graça!</p>

        <div class="ideia"><p><b>Ideia central:</b> um processo é <b>gaussiano</b> se, para <i>qualquer</i> escolha de instantes \(t_1,\dots,t_n\), o vetor \((X(t_1),\dots,X(t_n))\) tem distribuição <b>normal conjunta</b> (multivariada).</p></div>
        <p>Por que eles facilitam tanto a vida?</p>
        <ul>
          <li><b>Duas funções dizem tudo:</b> conhecendo apenas \(\mu_X(t)\) e \(C_X(t_1,t_2)\), todas as distribuições conjuntas de qualquer ordem ficam automaticamente determinadas.</li>
          <li><b>WSS vira estrito de graça:</b> se média e \(R_X\) não mudam com deslocamentos no tempo, todas as normais conjuntas também não mudam!</li>
          <li><b>Fechado sob operações lineares:</b> somas, diferenças, médias, derivadas e filtros lineares aplicados a processos gaussianos continuam sendo gaussianos.</li>
          <li><b>Descorrelacionado ⇒ independente:</b> como toda coleção é normal conjunta, covariância zero garante independência total.</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: calculando a chance de um salto grande</h4>
          <p>Seja \(X(t)\) um processo gaussiano WSS de média \(0\) e autocorrelação \(R_X(\tau)=2e^{-|\tau|}\). Como a média é zero, \(C_X(\tau)=R_X(\tau)\). Olhando os instantes \(t=0\) e \(t=1\):</p>
          <ul>
            <li>Cada um é normal com média \(0\) e variância \(\text{Var}(X(0))=\text{Var}(X(1))=R_X(0)=2e^0=2\).</li>
            <li>A covariância entre eles é \(\text{Cov}(X(1),X(0))=R_X(1-0)=2e^{-1}\approx 0{,}736\).</li>
            <li>Logo a correlação entre \(X(0)\) e \(X(1)\) é \(\rho=\dfrac{R_X(1)}{R_X(0)}=e^{-1}\approx 0{,}37\).</li>
          </ul>
          <p>Agora queremos a probabilidade de o processo dar um salto maior que \(2\) entre \(t=0\) e \(t=1\), isto é, \(P(|Y|\gt 2)\) para \(Y=X(1)-X(0)\). Como \(X(0)\) e \(X(1)\) são conjuntamente normais, a diferença \(Y\) também é normal! Vamos achar sua média e variância passo a passo:</p>
          \[ E[Y]=E[X(1)]-E[X(0)]=0-0=0, \]
          \[ \text{Var}(X(1)-X(0))=\text{Var}(X(1))+\text{Var}(X(0))-2\,\text{Cov}(X(1),X(0))=2+2-2(0{,}736)=2{,}528. \]
          <p>O desvio padrão é \(\sigma_Y=\sqrt{2{,}528}\approx 1{,}59\). Padronizando e usando a simetria da normal em torno do zero:</p>
          \[ P(|Y|\gt 2)=2\,P(Y\gt 2)=2\big(1-\Phi(2/1{,}59)\big)=2\big(1-\Phi(1{,}258)\big)\approx 0{,}208. \]
          <p>Ou seja, há cerca de \(20{,}8\%\) de chance de o processo variar mais que \(2\) unidades em 1 segundo.</p>
        </div>

        <p>Como o par \((X(t),X(t+\tau))\) é normal bivariado, ele forma uma nuvem elíptica com correlação \(\rho(\tau)=R_X(\tau)/R_X(0)\). Para \(\tau=1\) no exemplo acima, \(\rho\approx 0{,}37\):</p>
        <div class="viz" data-viz="dispersao" data-params='{"rho": 0.37}'></div>
        <p>Com \(\tau\) bem pequeno, \(\rho\) fica perto de \(1\) (a nuvem se estreita virando uma reta: o valor quase não muda num piscar de olhos). Com \(\tau\) grande, \(\rho\to 0\) (a nuvem vira um círculo: o futuro já "esqueceu" o presente).</p>

        <div class="viz" data-viz="processo" data-params='{"tipo": "ar1"}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> a regra "WSS ⇒ estacionário em sentido estrito" é um privilégio dos processos gaussianos. Para processos não gaussianos, conhecer apenas média e \(R_X\) não garante que as distribuições completas permaneçam iguais no tempo.</p></div>

        <div class="quiz" data-correta="2">
          <p>O que basta para especificar completamente um processo gaussiano?</p>
          <ol><li>Só a média \(\mu_X(t)\)</li><li>A média \(\mu_X(t)\) e a autocovariância \(C_X(t_1,t_2)\)</li><li>Só a variância em cada instante</li></ol>
          <div class="explica">Qualquer vetor normal conjunto é totalmente definido pelo vetor de médias e pela matriz de covariâncias — e esses vêm inteiramente de \(\mu_X(t)\) e \(C_X(t_1,t_2)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Processo gaussiano: qualquer coleção finita \((X(t_1),\dots,X(t_n))\) é normal conjunta.</li>
          <li>Basta dar duas funções (\(\mu_X\) e \(C_X\)) e todo o resto vem de graça; além disso, WSS ⇒ estrito.</li>
          <li>Combinações e filtros lineares preservam a gaussianidade.</li>
        </ul></div>
      `,
    },
    {
      id: '10-6',
      titulo: 'Fourier sem medo: a receita de frequências',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_2_0_processing_of_random_signals.php',
      html: String.raw`
        <p>Quando você ouve um acorde de piano, o ar carrega uma única onda toda recortada, mas o seu ouvido separa naturalmente quais notas foram tocadas (um dó grave, um mi médio, um sol agudo). A transformada de Fourier faz exatamente isso matematicamente: ela pega um sinal no tempo e <b>descobre quais "notas" (frequências) estão misturadas ali e quanto de cada uma entra na receita</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> qualquer sinal bem-comportado pode ser escrito como uma <b>soma de ondas senoidais puras</b>. O espectro \(X(f)\) é a lista de ingredientes: quanto de cada frequência \(f\) compõe a curva.</p></div>

        <p>A frequência \(f\) é medida em <b>hertz (Hz)</b>, ou seja, ciclos completos por segundo. Uma onda \(\cos(2\pi f t)\) completa exatamente \(f\) voltas a cada segundo — frequências baixas são ondas lentas ("graves"), e frequências altas são ondas rápidas ("agudos").</p>

        <figure class="diagrama"><svg viewBox="0 0 620 300" role="img" style="width:100%;max-width:620px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="30" y1="70" x2="590" y2="70" stroke="currentColor" stroke-width="1"/><path d="M30 28.3 L31.9 28.7 L33.7 29.6 L35.6 31.2 L37.5 33.3 L39.3 35.9 L41.2 38.8 L43.1 42 L44.9 45.2 L46.8 48.5 L48.7 51.6 L50.5 54.4 L52.4 56.9 L54.3 58.9 L56.1 60.4 L58 61.4 L59.9 61.8 L61.7 61.7 L63.6 61 L65.5 59.9 L67.3 58.4 L69.2 56.6 L71.1 54.7 L72.9 52.7 L74.8 50.8 L76.7 49.2 L78.5 47.8 L80.4 46.9 L82.3 46.5 L84.1 46.7 L86 47.5 L87.9 48.9 L89.7 51 L91.6 53.6 L93.5 56.6 L95.3 60.2 L97.2 64 L99.1 68 L100.9 72 L102.8 76 L104.7 79.8 L106.5 83.4 L108.4 86.4 L110.3 89 L112.1 91.1 L114 92.5 L115.9 93.3 L117.7 93.5 L119.6 93.1 L121.5 92.2 L123.3 90.8 L125.2 89.2 L127.1 87.3 L128.9 85.3 L130.8 83.4 L132.7 81.6 L134.5 80.1 L136.4 79 L138.3 78.3 L140.1 78.2 L142 78.6 L143.9 79.6 L145.7 81.1 L147.6 83.1 L149.5 85.6 L151.3 88.4 L153.2 91.5 L155.1 94.8 L156.9 98 L158.8 101.2 L160.7 104.1 L162.5 106.7 L164.4 108.8 L166.3 110.4 L168.1 111.3 L170 111.7 L171.9 111.3 L173.7 110.4 L175.6 108.8 L177.5 106.7 L179.3 104.1 L181.2 101.2 L183.1 98 L184.9 94.8 L186.8 91.5 L188.7 88.4 L190.5 85.6 L192.4 83.1 L194.3 81.1 L196.1 79.6 L198 78.6 L199.9 78.2 L201.7 78.3 L203.6 79 L205.5 80.1 L207.3 81.6 L209.2 83.4 L211.1 85.3 L212.9 87.3 L214.8 89.2 L216.7 90.8 L218.5 92.2 L220.4 93.1 L222.3 93.5 L224.1 93.3 L226 92.5 L227.9 91.1 L229.7 89 L231.6 86.4 L233.5 83.4 L235.3 79.8 L237.2 76 L239.1 72 L240.9 68 L242.8 64 L244.7 60.2 L246.5 56.6 L248.4 53.6 L250.3 51 L252.1 48.9 L254 47.5 L255.9 46.7 L257.7 46.5 L259.6 46.9 L261.5 47.8 L263.3 49.2 L265.2 50.8 L267.1 52.7 L268.9 54.7 L270.8 56.6 L272.7 58.4 L274.5 59.9 L276.4 61 L278.3 61.7 L280.1 61.8 L282 61.4 L283.9 60.4 L285.7 58.9 L287.6 56.9 L289.5 54.4 L291.3 51.6 L293.2 48.5 L295.1 45.2 L296.9 42 L298.8 38.8 L300.7 35.9 L302.5 33.3 L304.4 31.2 L306.3 29.6 L308.1 28.7 L310 28.3 L311.9 28.7 L313.7 29.6 L315.6 31.2 L317.5 33.3 L319.3 35.9 L321.2 38.8 L323.1 42 L324.9 45.2 L326.8 48.5 L328.7 51.6 L330.5 54.4 L332.4 56.9 L334.3 58.9 L336.1 60.4 L338 61.4 L339.9 61.8 L341.7 61.7 L343.6 61 L345.5 59.9 L347.3 58.4 L349.2 56.6 L351.1 54.7 L352.9 52.7 L354.8 50.8 L356.7 49.2 L358.5 47.8 L360.4 46.9 L362.3 46.5 L364.1 46.7 L366 47.5 L367.9 48.9 L369.7 51 L371.6 53.6 L373.5 56.6 L375.3 60.2 L377.2 64 L379.1 68 L380.9 72 L382.8 76 L384.7 79.8 L386.5 83.4 L388.4 86.4 L390.3 89 L392.1 91.1 L394 92.5 L395.9 93.3 L397.7 93.5 L399.6 93.1 L401.5 92.2 L403.3 90.8 L405.2 89.2 L407.1 87.3 L408.9 85.3 L410.8 83.4 L412.7 81.6 L414.5 80.1 L416.4 79 L418.3 78.3 L420.1 78.2 L422 78.6 L423.9 79.6 L425.7 81.1 L427.6 83.1 L429.5 85.6 L431.3 88.4 L433.2 91.5 L435.1 94.8 L436.9 98 L438.8 101.2 L440.7 104.1 L442.5 106.7 L444.4 108.8 L446.3 110.4 L448.1 111.3 L450 111.7 L451.9 111.3 L453.7 110.4 L455.6 108.8 L457.5 106.7 L459.3 104.1 L461.2 101.2 L463.1 98 L464.9 94.8 L466.8 91.5 L468.7 88.4 L470.5 85.6 L472.4 83.1 L474.3 81.1 L476.1 79.6 L478 78.6 L479.9 78.2 L481.7 78.3 L483.6 79 L485.5 80.1 L487.3 81.6 L489.2 83.4 L491.1 85.3 L492.9 87.3 L494.8 89.2 L496.7 90.8 L498.5 92.2 L500.4 93.1 L502.3 93.5 L504.1 93.3 L506 92.5 L507.9 91.1 L509.7 89 L511.6 86.4 L513.5 83.4 L515.3 79.8 L517.2 76 L519.1 72 L520.9 68 L522.8 64 L524.7 60.2 L526.5 56.6 L528.4 53.6 L530.3 51 L532.1 48.9 L534 47.5 L535.9 46.7 L537.7 46.5 L539.6 46.9 L541.5 47.8 L543.3 49.2 L545.2 50.8 L547.1 52.7 L548.9 54.7 L550.8 56.6 L552.7 58.4 L554.5 59.9 L556.4 61 L558.3 61.7 L560.1 61.8 L562 61.4 L563.9 60.4 L565.7 58.9 L567.6 56.9 L569.5 54.4 L571.3 51.6 L573.2 48.5 L575.1 45.2 L576.9 42 L578.8 38.8 L580.7 35.9 L582.5 33.3 L584.4 31.2 L586.3 29.6 L588.1 28.7 L590 28.3 " fill="none" stroke="var(--c1)" stroke-width="2"/><text x="30" y="16" text-anchor="start" font-size="12" fill="currentColor" >no tempo: x(t) = cos(2π·1·t) + 0,5·cos(2π·5·t)</text><text x="590" y="136" text-anchor="end" font-size="12" fill="currentColor" >t (s)</text><line x1="30" y1="265" x2="590" y2="265" stroke="currentColor" stroke-width="1"/><line x1="135" y1="265" x2="135" y2="227.9" stroke="var(--c2)" stroke-width="4"/><circle cx="135" cy="227.9" r="5" fill="var(--c2)"/><line x1="275" y1="265" x2="275" y2="190.8" stroke="var(--c2)" stroke-width="4"/><circle cx="275" cy="190.8" r="5" fill="var(--c2)"/><line x1="345" y1="265" x2="345" y2="190.8" stroke="var(--c2)" stroke-width="4"/><circle cx="345" cy="190.8" r="5" fill="var(--c2)"/><line x1="485" y1="265" x2="485" y2="227.9" stroke="var(--c2)" stroke-width="4"/><circle cx="485" cy="227.9" r="5" fill="var(--c2)"/><text x="30" y="169" text-anchor="start" font-size="12" fill="currentColor" >na frequência: dois "picos" (e seus espelhos negativos)</text><text x="135" y="281" text-anchor="middle" font-size="12" fill="currentColor" >-5</text><text x="275" y="281" text-anchor="middle" font-size="12" fill="currentColor" >-1</text><text x="310" y="281" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="345" y="281" text-anchor="middle" font-size="12" fill="currentColor" >1</text><text x="485" y="281" text-anchor="middle" font-size="12" fill="currentColor" >5</text><text x="590" y="295" text-anchor="end" font-size="12" fill="currentColor" >f (Hz)</text><text x="355" y="194" text-anchor="start" font-size="12" fill="var(--c2)">altura ∝ 1</text><text x="495" y="231.5" text-anchor="start" font-size="12" fill="var(--c2)">altura ∝ 0,5</text></svg><figcaption>O mesmo sinal visto de dois jeitos. A curva embaralhada é uma soma de uma onda lenta (1 Hz) e uma rápida pequena (5 Hz). O espectro mostra só a receita: dois picos.</figcaption></figure>

        <p><b>Como funciona a fórmula?</b> A transformada de Fourier de um sinal \(x(t)\) (e sua inversa, que reconstrói o sinal a partir da receita) são:</p>
        <div class="formula">\[ X(f)=\int_{-\infty}^{\infty}x(t)\,e^{-j2\pi f t}\,dt,\qquad x(t)=\int_{-\infty}^{\infty}X(f)\,e^{j2\pi f t}\,df \]</div>

        <div class="atencao"><p><b>Aviso rápido de notação:</b> reparou na letra \(j\) ali em \(e^{-j2\pi f t}\)? Não se assuste: \(j=\sqrt{-1}\) é <b>exatamente o mesmo número imaginário \(i\)</b> que vimos no capítulo 6! Em processamento de sinais e engenharia elétrica usa-se \(j\) apenas para não confundir com a letra \(i\) de corrente elétrica.</p></div>

        <p><b>A intuição por trás da integral:</b> lembre que \(e^{j\theta}=\cos\theta+j\sin\theta\) é simplesmente um ponteiro girando no círculo unitário. Multiplicar o sinal \(x(t)\) por \(e^{-j2\pi f t}\) equivale a "girar o sinal ao contrário" à velocidade de \(f\) voltas por segundo e depois somar (integrar) tudo:</p>
        <ul>
          <li>Se \(x(t)\) contém uma onda de frequência \(f\), o giro ao contrário <b>trava</b> essa componente parada sempre do mesmo lado — e a soma vai acumulando, gerando um <b>pico</b> em \(X(f)\).</li>
          <li>Todas as outras frequências continuam girando em torno da origem, apontando ora para um lado ora para o outro, e acabam se <b>cancelando</b>: \(X\approx 0\).</li>
        </ul>
        <p><b>Por que aparecem frequências negativas?</b> Porque um cosseno real pode ser escrito como a média de dois ponteiros girando em sentidos opostos: \(\cos\theta=\tfrac12(e^{j\theta}+e^{-j\theta})\). Por isso, para sinais reais, o espectro sempre vem com picos espelhados em \(+f_0\) e \(-f_0\).</p>

        <p>Você não precisa decorar integrais difíceis — na prática, usamos uma pequena tabela de pares famosos (aqui \(\delta(t)\) é o <b>impulso</b>, um "estalo" instantâneo de área \(1\) concentrado em \(t=0\), e \(\text{sinc}(u)=\sin(\pi u)/(\pi u)\)):</p>
        <table>
          <tr><th>No tempo</th><th>Na frequência</th><th>Recado intuitivo</th></tr>
          <tr><td>\(\delta(t)\) (impulso)</td><td>\(1\) (constante)</td><td>um estalo instantâneo mistura todas as frequências por igual</td></tr>
          <tr><td>\(1\) (constante)</td><td>\(\delta(f)\)</td><td>algo que nunca muda só tem frequência zero (nível constante)</td></tr>
          <tr><td>\(\cos(2\pi f_0 t)\)</td><td>\(\tfrac12[\delta(f-f_0)+\delta(f+f_0)]\)</td><td>uma nota pura = dois picos espelhados em \(\pm f_0\)</td></tr>
          <tr><td>\(e^{-a|t|}\) (\(a\gt 0\))</td><td>\(\dfrac{2a}{a^2+4\pi^2f^2}\)</td><td>pico suave em \(f=0\) que cai conforme \(f\) cresce</td></tr>
          <tr><td>pulso de largura \(T\), altura 1</td><td>\(T\,\text{sinc}(fT)\)</td><td>pulso curto no tempo → espectro largo na frequência</td></tr>
        </table>
        <p><b>Duas regras que valem ouro:</b></p>
        <ul>
          <li><b>Balança tempo–frequência:</b> o que é <b>estreito no tempo</b> (muda muito rápido) é <b>largo na frequência</b> (precisa de muitos agudos), e vice-versa.</li>
          <li><b>Convolução vira produto:</b> aplicar um filtro no tempo envolve uma operação pesada chamada convolução; na frequência, ela vira uma simples <b>multiplicação</b>. Essa regra é o segredo da seção 10.8!</li>
        </ul>

        <p>Experimente no código: mude as frequências e amplitudes e veja os picos do espectro se moverem na hora.</p>
        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
fs = 100                                   # amostras por segundo
t = np.arange(0, 4, 1/fs)
x = np.cos(2*np.pi*2*t) + 0.5*np.cos(2*np.pi*7*t)   # notas de 2 Hz e 7 Hz
X = np.abs(np.fft.rfft(x)) / len(t) * 2    # amplitudes
f = np.fft.rfftfreq(len(t), 1/fs)
fig, ax = plt.subplots(1, 2, figsize=(9, 3))
ax[0].plot(t, x); ax[0].set_title("sinal no tempo"); ax[0].set_xlabel("t (s)")
ax[1].stem(f[:60], X[:60]); ax[1].set_title("espectro"); ax[1].set_xlabel("f (Hz)")
plt.tight_layout(); plt.show()</pre>

        <div class="quiz" data-correta="2">
          <p>O sinal \(x(t)=\cos(2\pi\cdot 50\,t)\) tem espectro com picos em:</p>
          <ol><li>\(f=0\)</li><li>\(f=+50\) Hz e \(f=-50\) Hz</li><li>Em todas as frequências, igualmente</li></ol>
          <div class="explica">Uma nota pura de 50 Hz concentra toda a receita em \(f=+50\) Hz e seu espelho \(f=-50\) Hz. "Todas as frequências igualmente" é o impulso \(\delta(t)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Fourier decompõe um sinal em ondas puras; o espectro \(X(f)\) é a receita de frequências.</li>
          <li>\(j=\sqrt{-1}\) é o mesmo \(i\) dos números complexos; multiplicar por \(e^{-j2\pi f t}\) e integrar "pesca" a frequência \(f\).</li>
          <li>Estreito no tempo ↔ largo na frequência; convolução no tempo ↔ produto na frequência.</li>
        </ul></div>
      `,
    },
    {
      id: '10-7',
      titulo: 'Densidade espectral de potência (PSD)',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_2_1_power_spectral_density.php',
      html: String.raw`
        <p>Com um sinal comum e determinístico, basta tirar a transformada de Fourier para ver sua receita de frequências. Mas e num <b>processo aleatório</b>? Cada realização é uma curva diferente que continua oscilando para sempre — não faz sentido tirar uma única transformada de Fourier. Ainda assim, a <b>potência média em cada frequência</b> é perfeitamente estável!</p>

        <p><b>Analogia do equalizador de música:</b> imagine aquelas barrinhas coloridas de um equalizador — graves à esquerda, médios no centro e agudos à direita. A <b>Densidade Espectral de Potência</b> (PSD, de <i>power spectral density</i>), escrita \(S_X(f)\), é o equalizador contínuo do nosso processo aleatório: ela mostra quanta potência o ruído ou sinal concentra nos graves, nos médios e nos agudos! E, somando todas as barrinhas (ou seja, calculando a <b>área total</b> sob a curva \(S_X(f)\)), obtemos exatamente a <b>potência total</b> \(R_X(0)\).</p>

        <div class="ideia"><p><b>Ideia central:</b> para um processo WSS, a <b>PSD</b> \(S_X(f)\) diz <i>quanta potência por hertz</i> mora em cada frequência. Pelo <b>teorema de Wiener–Khinchin</b>, basta tirar a transformada de Fourier da autocorrelação \(R_X(\tau)\) — que é uma curva determinística e bem-comportada!</p></div>

        <div class="formula">\[ S_X(f)=\int_{-\infty}^{\infty}R_X(\tau)\,e^{-j2\pi f\tau}\,d\tau,\qquad R_X(\tau)=\int_{-\infty}^{\infty}S_X(f)\,e^{j2\pi f\tau}\,df \]</div>
        <p>Colocando \(\tau=0\) na fórmula da direita (como \(e^{0}=1\)), confirmamos a ideia do equalizador:</p>
        <div class="formula">\[ E[X(t)^2]=R_X(0)=\int_{-\infty}^{\infty}S_X(f)\,df \]</div>
        <p>Para qualquer processo real, \(S_X(f)\) tem três características que fazem todo sentido físico: é sempre <b>real</b>, <b>nunca negativa</b> (\(S_X(f)\ge 0\), pois não existe potência negativa!) e <b>simétrica</b> (\(S_X(-f)=S_X(f)\)).</p>

        <p><b>Ligando o tempo à frequência:</b> \(R_X(\tau)\) e \(S_X(f)\) contam a mesma história em idiomas diferentes:</p>
        <ul>
          <li><b>Memória longa</b> (\(R_X(\tau)\) decai devagar) ⇒ a curva muda lentamente (mais "grave") ⇒ potência concentrada perto de \(f=0\) (<b>espectro estreito</b>).</li>
          <li><b>Memória curta</b> (\(R_X(\tau)\) decai depressa) ⇒ a curva chacoalha rápido (muitos "agudos") ⇒ potência espalhada por muitas frequências (<b>espectro largo</b>).</li>
        </ul>

        <div class="exemplo"><h4>Exemplo 1: cosseno de fase aleatória</h4>
          <p>Vimos que \(X(t)=\cos(2\pi f_0 t+\Phi)\) com \(\Phi\sim U(0,2\pi)\) tem \(R_X(\tau)=\tfrac12\cos(2\pi f_0\tau)\). Usando o par do cosseno na tabela da seção 10.6 (multiplicado pelo fator \(\tfrac12\) na frente):</p>
          \[ S_X(f)=\tfrac12\cdot\tfrac12\big[\delta(f-f_0)+\delta(f+f_0)\big]=\tfrac14\big[\delta(f-f_0)+\delta(f+f_0)\big]. \]
          <p>Toda a potência mora exclusivamente na nota \(\pm f_0\). Conferindo a área total: \(\tfrac14+\tfrac14=\tfrac12=R_X(0)\). Bateu certinho! ✓</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: autocorrelação exponencial</h4>
          <p>Suponha \(R_X(\tau)=e^{-a|\tau|}\) com \(a\gt 0\). Repare que a potência total é \(R_X(0)=e^0=1\), qualquer que seja \(a\). Aplicando o par \(e^{-a|\tau|}\leftrightarrow\dfrac{2a}{a^2+4\pi^2f^2}\) da tabela:</p>
          \[ S_X(f)=\frac{2a}{a^2+4\pi^2f^2}. \]
          <p>Em \(f=0\) (o pico do equalizador), a altura vale \(S_X(0)=2/a\). Compare no gráfico abaixo \(a=1\) (memória longa, curva alta e estreita) com \(a=4\) (memória curta, curva baixa e espalhada):</p>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 600 245" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="40" y1="185" x2="560" y2="185" stroke="currentColor" stroke-width="1"/><line x1="300" y1="25" x2="300" y2="185" stroke="currentColor" stroke-width="0.5" opacity="0.5"/><path d="M40 184.1 L42.6 184.1 L45.2 184 L47.8 184 L50.4 184 L53 184 L55.6 184 L58.2 183.9 L60.8 183.9 L63.4 183.9 L66 183.9 L68.6 183.8 L71.2 183.8 L73.8 183.8 L76.4 183.8 L79 183.7 L81.6 183.7 L84.2 183.7 L86.8 183.6 L89.4 183.6 L92 183.6 L94.6 183.5 L97.2 183.5 L99.8 183.5 L102.4 183.4 L105 183.4 L107.6 183.3 L110.2 183.3 L112.8 183.2 L115.4 183.2 L118 183.1 L120.6 183.1 L123.2 183 L125.8 183 L128.4 182.9 L131 182.9 L133.6 182.8 L136.2 182.7 L138.8 182.6 L141.4 182.6 L144 182.5 L146.6 182.4 L149.2 182.3 L151.8 182.2 L154.4 182.1 L157 182 L159.6 181.9 L162.2 181.8 L164.8 181.7 L167.4 181.5 L170 181.4 L172.6 181.3 L175.2 181.1 L177.8 180.9 L180.4 180.8 L183 180.6 L185.6 180.4 L188.2 180.2 L190.8 180 L193.4 179.7 L196 179.5 L198.6 179.2 L201.2 178.9 L203.8 178.6 L206.4 178.2 L209 177.9 L211.6 177.4 L214.2 177 L216.8 176.5 L219.4 176 L222 175.4 L224.6 174.8 L227.2 174.1 L229.8 173.4 L232.4 172.5 L235 171.6 L237.6 170.6 L240.2 169.4 L242.8 168.2 L245.4 166.7 L248 165.1 L250.6 163.3 L253.2 161.2 L255.8 158.9 L258.4 156.2 L261 153.1 L263.6 149.5 L266.2 145.4 L268.8 140.6 L271.4 135 L274 128.6 L276.6 121.2 L279.2 112.7 L281.8 103 L284.4 92.3 L287 80.7 L289.6 68.9 L292.2 57.6 L294.8 48.2 L297.4 41.8 L300 39.5 L302.6 41.8 L305.2 48.2 L307.8 57.6 L310.4 68.9 L313 80.7 L315.6 92.3 L318.2 103 L320.8 112.7 L323.4 121.2 L326 128.6 L328.6 135 L331.2 140.6 L333.8 145.4 L336.4 149.5 L339 153.1 L341.6 156.2 L344.2 158.9 L346.8 161.2 L349.4 163.3 L352 165.1 L354.6 166.7 L357.2 168.2 L359.8 169.4 L362.4 170.6 L365 171.6 L367.6 172.5 L370.2 173.4 L372.8 174.1 L375.4 174.8 L378 175.4 L380.6 176 L383.2 176.5 L385.8 177 L388.4 177.4 L391 177.9 L393.6 178.2 L396.2 178.6 L398.8 178.9 L401.4 179.2 L404 179.5 L406.6 179.7 L409.2 180 L411.8 180.2 L414.4 180.4 L417 180.6 L419.6 180.8 L422.2 180.9 L424.8 181.1 L427.4 181.3 L430 181.4 L432.6 181.5 L435.2 181.7 L437.8 181.8 L440.4 181.9 L443 182 L445.6 182.1 L448.2 182.2 L450.8 182.3 L453.4 182.4 L456 182.5 L458.6 182.6 L461.2 182.6 L463.8 182.7 L466.4 182.8 L469 182.9 L471.6 182.9 L474.2 183 L476.8 183 L479.4 183.1 L482 183.1 L484.6 183.2 L487.2 183.2 L489.8 183.3 L492.4 183.3 L495 183.4 L497.6 183.4 L500.2 183.5 L502.8 183.5 L505.4 183.5 L508 183.6 L510.6 183.6 L513.2 183.6 L515.8 183.7 L518.4 183.7 L521 183.7 L523.6 183.8 L526.2 183.8 L528.8 183.8 L531.4 183.8 L534 183.9 L536.6 183.9 L539.2 183.9 L541.8 183.9 L544.4 184 L547 184 L549.6 184 L552.2 184 L554.8 184 L557.4 184.1 L560 184.1 " fill="none" stroke="var(--c1)" stroke-width="2.5"/><path d="M40 181.7 L42.6 181.6 L45.2 181.5 L47.8 181.5 L50.4 181.4 L53 181.3 L55.6 181.3 L58.2 181.2 L60.8 181.1 L63.4 181 L66 181 L68.6 180.9 L71.2 180.8 L73.8 180.7 L76.4 180.6 L79 180.5 L81.6 180.4 L84.2 180.3 L86.8 180.2 L89.4 180.1 L92 180 L94.6 179.9 L97.2 179.8 L99.8 179.7 L102.4 179.6 L105 179.4 L107.6 179.3 L110.2 179.2 L112.8 179.1 L115.4 178.9 L118 178.8 L120.6 178.6 L123.2 178.5 L125.8 178.3 L128.4 178.1 L131 178 L133.6 177.8 L136.2 177.6 L138.8 177.4 L141.4 177.2 L144 177 L146.6 176.8 L149.2 176.6 L151.8 176.4 L154.4 176.1 L157 175.9 L159.6 175.6 L162.2 175.4 L164.8 175.1 L167.4 174.8 L170 174.5 L172.6 174.2 L175.2 173.9 L177.8 173.6 L180.4 173.2 L183 172.9 L185.6 172.5 L188.2 172.1 L190.8 171.7 L193.4 171.3 L196 170.9 L198.6 170.5 L201.2 170 L203.8 169.5 L206.4 169 L209 168.5 L211.6 168 L214.2 167.5 L216.8 166.9 L219.4 166.3 L222 165.7 L224.6 165.1 L227.2 164.5 L229.8 163.9 L232.4 163.2 L235 162.5 L237.6 161.8 L240.2 161.1 L242.8 160.4 L245.4 159.7 L248 158.9 L250.6 158.2 L253.2 157.4 L255.8 156.7 L258.4 156 L261 155.2 L263.6 154.5 L266.2 153.8 L268.8 153.2 L271.4 152.5 L274 151.9 L276.6 151.3 L279.2 150.8 L281.8 150.3 L284.4 149.9 L287 149.5 L289.6 149.2 L292.2 149 L294.8 148.8 L297.4 148.7 L300 148.6 L302.6 148.7 L305.2 148.8 L307.8 149 L310.4 149.2 L313 149.5 L315.6 149.9 L318.2 150.3 L320.8 150.8 L323.4 151.3 L326 151.9 L328.6 152.5 L331.2 153.2 L333.8 153.8 L336.4 154.5 L339 155.2 L341.6 156 L344.2 156.7 L346.8 157.4 L349.4 158.2 L352 158.9 L354.6 159.7 L357.2 160.4 L359.8 161.1 L362.4 161.8 L365 162.5 L367.6 163.2 L370.2 163.9 L372.8 164.5 L375.4 165.1 L378 165.7 L380.6 166.3 L383.2 166.9 L385.8 167.5 L388.4 168 L391 168.5 L393.6 169 L396.2 169.5 L398.8 170 L401.4 170.5 L404 170.9 L406.6 171.3 L409.2 171.7 L411.8 172.1 L414.4 172.5 L417 172.9 L419.6 173.2 L422.2 173.6 L424.8 173.9 L427.4 174.2 L430 174.5 L432.6 174.8 L435.2 175.1 L437.8 175.4 L440.4 175.6 L443 175.9 L445.6 176.1 L448.2 176.4 L450.8 176.6 L453.4 176.8 L456 177 L458.6 177.2 L461.2 177.4 L463.8 177.6 L466.4 177.8 L469 178 L471.6 178.1 L474.2 178.3 L476.8 178.5 L479.4 178.6 L482 178.8 L484.6 178.9 L487.2 179.1 L489.8 179.2 L492.4 179.3 L495 179.4 L497.6 179.6 L500.2 179.7 L502.8 179.8 L505.4 179.9 L508 180 L510.6 180.1 L513.2 180.2 L515.8 180.3 L518.4 180.4 L521 180.5 L523.6 180.6 L526.2 180.7 L528.8 180.8 L531.4 180.9 L534 181 L536.6 181 L539.2 181.1 L541.8 181.2 L544.4 181.3 L547 181.3 L549.6 181.4 L552.2 181.5 L554.8 181.5 L557.4 181.6 L560 181.7 " fill="none" stroke="var(--c2)" stroke-width="2.5"/><text x="40" y="201" text-anchor="middle" font-size="12" fill="currentColor" >-2</text><text x="170" y="201" text-anchor="middle" font-size="12" fill="currentColor" >-1</text><text x="300" y="201" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="430" y="201" text-anchor="middle" font-size="12" fill="currentColor" >1</text><text x="560" y="201" text-anchor="middle" font-size="12" fill="currentColor" >2</text><text x="332.5" y="43.5" text-anchor="start" font-size="12" fill="var(--c1)">a = 1 (R decai devagar): espectro estreito e alto</text><text x="365" y="131.9" text-anchor="start" font-size="12" fill="var(--c2)">a = 4 (R decai rápido): espectro largo e baixo</text><text x="560" y="219" text-anchor="end" font-size="12" fill="currentColor" >f (Hz)</text></svg><figcaption>Mesma potência total (área = 1), formas diferentes. Memória curta (a grande) espalha a potência.</figcaption></figure>

        <div class="atencao"><p><b>Pegadinha:</b> a PSD mede potência, não amplitude, e é uma <i>densidade</i> (potência por hertz): para obter potência de verdade, você precisa <b>integrar</b> numa faixa de frequências (é igualzinho à relação entre PDF e probabilidade!). Além disso, a PSD não guarda informação de fase: dois processos bem diferentes no tempo podem ter o mesmo "equalizador".</p></div>

        <div class="quiz" data-correta="1">
          <p>Se \(R_X(\tau)\) decai muito devagar com \(\tau\), a PSD é:</p>
          <ol><li>Estreita e concentrada perto de \(f=0\)</li><li>Larga, espalhada por muitas frequências</li><li>Idêntica à de um ruído branco</li></ol>
          <div class="explica">Memória longa significa que o processo varia devagar (só tem "graves"), logo toda a potência se concentra em frequências baixas, perto de \(f=0\).</div>
        </div>

        <div class="sintese"><ul>
          <li>PSD \(S_X(f)\) = "equalizador" do processo = transformada de Fourier de \(R_X(\tau)\) (Wiener–Khinchin).</li>
          <li>A área total \(\int S_X(f)\,df=R_X(0)\) é a potência média total; \(S_X(f)\ge 0\) e simétrica.</li>
          <li>\(R_X\) decai devagar (variação lenta) ↔ espectro estreito; \(R_X\) decai rápido (variação brusca) ↔ espectro largo.</li>
        </ul></div>
      `,
    },
    {
      id: '10-8',
      titulo: 'Sistemas lineares com entrada aleatória',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_2_2_LTI_systems_with_random_inputs.php',
      html: String.raw`
        <p>Imagine ouvir um chiado através de uma caixa de som que abafa os agudos (ou passando pelo abafamento de uma parede). O que sai do outro lado ainda é um ruído aleatório, mas soa bem mais grave e suave. A pergunta mágica é: dá para prever <i>exatamente</i> como fica o espectro da saída conhecendo o espectro da entrada e o filtro, sem precisar simular milhões de curvas?</p>

        <div class="ideia"><p><b>Ideia central:</b> num <b>sistema linear e invariante no tempo (LTI)</b> — um filtro cuja regra de soma/escala é linear e não muda com o passar do tempo —, o efeito sobre o equalizador é espantosamente simples: ele apenas <b>multiplica a PSD de entrada por \(|H(f)|^2\)</b>!</p></div>

        <p>Vamos traduzir os dois termos de engenharia que aparecem aqui para português bem direto:</p>
        <ul>
          <li><b>Resposta ao impulso \(h(t)\):</b> é o <b>"eco" que o sistema faz quando leva um tapinha instantâneo</b> \(\delta(t)\) na entrada — pense em bater uma palma seca dentro de uma sala e escutar o som que reverbera. Para uma entrada qualquer \(X(t)\), o filtro mistura valores passados usando \(h\) como pesos (a <i>convolução</i> \(Y(t)=\int h(s)\,X(t-s)\,ds\)).</li>
          <li><b>Resposta em frequência \(H(f)\):</b> é a transformada de Fourier de \(h(t)\), ou seja, \(H(f)=\int h(t)\,e^{-j2\pi ft}\,dt\). Pense nela como o <b>botão de ganho/volume</b> que o filtro dá para cada frequência \(f\). Como a potência cresce com o <i>quadrado</i> da amplitude, se o filtro multiplica a amplitude da nota \(f\) por \(|H(f)|\), ele multiplica a potência por \(|H(f)|^2\)!</li>
        </ul>
        <p>Se a entrada \(X(t)\) é WSS, a saída \(Y(t)\) também é WSS (e se \(X\) for gaussiano, \(Y\) continua gaussiano!), obedecendo a três relações diretas:</p>
        <div class="formula">\[ \mu_Y=\mu_X\,H(0),\qquad S_Y(f)=|H(f)|^2\,S_X(f),\qquad R_Y(\tau)=h(\tau)*h(-\tau)*R_X(\tau) \]</div>
        <p>Olhe como a frequência facilita tudo: no tempo teríamos duas convoluções (\(h(\tau)*h(-\tau)*R_X(\tau)\)), mas na frequência é só uma multiplicação! E \(H(0)=\int h(t)\,dt\) é o ganho que o filtro aplica à componente constante (frequência zero, chamada de nível DC).</p>

        <figure class="diagrama"><svg viewBox="0 0 640 260" role="img" style="width:100%;max-width:640px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="15" y1="180" x2="185" y2="180" stroke="currentColor" stroke-width="1"/><path d="M15 180 L15 95.4 L17.1 95.4 L19.2 95.4 L21.4 95.4 L23.5 95.4 L25.6 95.4 L27.8 95.4 L29.9 95.4 L32 95.4 L34.1 95.4 L36.3 95.4 L38.4 95.4 L40.5 95.4 L42.6 95.4 L44.8 95.4 L46.9 95.4 L49 95.4 L51.1 95.4 L53.3 95.4 L55.4 95.4 L57.5 95.4 L59.6 95.4 L61.7 95.4 L63.9 95.4 L66 95.4 L68.1 95.4 L70.3 95.4 L72.4 95.4 L74.5 95.4 L76.6 95.4 L78.8 95.4 L80.9 95.4 L83 95.4 L85.1 95.4 L87.3 95.4 L89.4 95.4 L91.5 95.4 L93.6 95.4 L95.8 95.4 L97.9 95.4 L100 95.4 L102.1 95.4 L104.3 95.4 L106.4 95.4 L108.5 95.4 L110.6 95.4 L112.8 95.4 L114.9 95.4 L117 95.4 L119.1 95.4 L121.3 95.4 L123.4 95.4 L125.5 95.4 L127.6 95.4 L129.8 95.4 L131.9 95.4 L134 95.4 L136.1 95.4 L138.3 95.4 L140.4 95.4 L142.5 95.4 L144.6 95.4 L146.8 95.4 L148.9 95.4 L151 95.4 L153.1 95.4 L155.3 95.4 L157.4 95.4 L159.5 95.4 L161.6 95.4 L163.8 95.4 L165.9 95.4 L168 95.4 L170.1 95.4 L172.3 95.4 L174.4 95.4 L176.5 95.4 L178.6 95.4 L180.8 95.4 L182.9 95.4 L185 95.4 L185 180 Z" fill="var(--c1)" opacity="0.25"/><path d="M15 95.4 L16.1 95.4 L17.3 95.4 L18.4 95.4 L19.5 95.4 L20.7 95.4 L21.8 95.4 L22.9 95.4 L24.1 95.4 L25.2 95.4 L26.3 95.4 L27.5 95.4 L28.6 95.4 L29.7 95.4 L30.9 95.4 L32 95.4 L33.1 95.4 L34.3 95.4 L35.4 95.4 L36.5 95.4 L37.7 95.4 L38.8 95.4 L39.9 95.4 L41.1 95.4 L42.2 95.4 L43.3 95.4 L44.5 95.4 L45.6 95.4 L46.7 95.4 L47.9 95.4 L49 95.4 L50.1 95.4 L51.3 95.4 L52.4 95.4 L53.5 95.4 L54.7 95.4 L55.8 95.4 L56.9 95.4 L58.1 95.4 L59.2 95.4 L60.3 95.4 L61.5 95.4 L62.6 95.4 L63.7 95.4 L64.9 95.4 L66 95.4 L67.1 95.4 L68.3 95.4 L69.4 95.4 L70.5 95.4 L71.7 95.4 L72.8 95.4 L73.9 95.4 L75.1 95.4 L76.2 95.4 L77.3 95.4 L78.5 95.4 L79.6 95.4 L80.7 95.4 L81.9 95.4 L83 95.4 L84.1 95.4 L85.3 95.4 L86.4 95.4 L87.5 95.4 L88.7 95.4 L89.8 95.4 L90.9 95.4 L92.1 95.4 L93.2 95.4 L94.3 95.4 L95.5 95.4 L96.6 95.4 L97.7 95.4 L98.9 95.4 L100 95.4 L101.1 95.4 L102.3 95.4 L103.4 95.4 L104.5 95.4 L105.7 95.4 L106.8 95.4 L107.9 95.4 L109.1 95.4 L110.2 95.4 L111.3 95.4 L112.5 95.4 L113.6 95.4 L114.7 95.4 L115.9 95.4 L117 95.4 L118.1 95.4 L119.3 95.4 L120.4 95.4 L121.5 95.4 L122.7 95.4 L123.8 95.4 L124.9 95.4 L126.1 95.4 L127.2 95.4 L128.3 95.4 L129.5 95.4 L130.6 95.4 L131.7 95.4 L132.9 95.4 L134 95.4 L135.1 95.4 L136.3 95.4 L137.4 95.4 L138.5 95.4 L139.7 95.4 L140.8 95.4 L141.9 95.4 L143.1 95.4 L144.2 95.4 L145.3 95.4 L146.5 95.4 L147.6 95.4 L148.7 95.4 L149.9 95.4 L151 95.4 L152.1 95.4 L153.3 95.4 L154.4 95.4 L155.5 95.4 L156.7 95.4 L157.8 95.4 L158.9 95.4 L160.1 95.4 L161.2 95.4 L162.3 95.4 L163.5 95.4 L164.6 95.4 L165.7 95.4 L166.9 95.4 L168 95.4 L169.1 95.4 L170.3 95.4 L171.4 95.4 L172.5 95.4 L173.7 95.4 L174.8 95.4 L175.9 95.4 L177.1 95.4 L178.2 95.4 L179.3 95.4 L180.5 95.4 L181.6 95.4 L182.7 95.4 L183.9 95.4 L185 95.4 " fill="none" stroke="var(--c1)" stroke-width="2.5"/><text x="100" y="56" text-anchor="middle" font-size="12" fill="currentColor" >S_X(f): plano (ruído branco)</text><text x="100" y="196" text-anchor="middle" font-size="12" fill="currentColor" >f</text><line x1="235" y1="180" x2="405" y2="180" stroke="currentColor" stroke-width="1"/><path d="M235 180 L235 179.1 L237.1 179 L239.3 179 L241.4 178.9 L243.5 178.8 L245.6 178.8 L247.8 178.7 L249.9 178.6 L252 178.5 L254.1 178.4 L256.3 178.3 L258.4 178.2 L260.5 178.1 L262.6 178 L264.8 177.8 L266.9 177.6 L269 177.4 L271.1 177.2 L273.3 177 L275.4 176.7 L277.5 176.4 L279.6 176 L281.8 175.5 L283.9 175 L286 174.4 L288.1 173.7 L290.3 172.9 L292.4 171.9 L294.5 170.6 L296.6 169 L298.8 167.1 L300.9 164.6 L303 161.4 L305.1 157.3 L307.3 151.8 L309.4 144.6 L311.5 135.2 L313.6 123.6 L315.8 110.8 L317.9 99.8 L320 95.4 L322.1 99.8 L324.3 110.8 L326.4 123.6 L328.5 135.2 L330.6 144.6 L332.8 151.8 L334.9 157.3 L337 161.4 L339.1 164.6 L341.3 167.1 L343.4 169 L345.5 170.6 L347.6 171.9 L349.8 172.9 L351.9 173.7 L354 174.4 L356.1 175 L358.3 175.5 L360.4 176 L362.5 176.4 L364.6 176.7 L366.8 177 L368.9 177.2 L371 177.4 L373.1 177.6 L375.3 177.8 L377.4 178 L379.5 178.1 L381.6 178.2 L383.8 178.3 L385.9 178.4 L388 178.5 L390.1 178.6 L392.3 178.7 L394.4 178.8 L396.5 178.8 L398.6 178.9 L400.8 179 L402.9 179 L405 179.1 L405 180 Z" fill="var(--c3)" opacity="0.25"/><path d="M235 179.1 L236.1 179 L237.3 179 L238.4 179 L239.5 179 L240.7 178.9 L241.8 178.9 L242.9 178.9 L244.1 178.8 L245.2 178.8 L246.3 178.8 L247.5 178.7 L248.6 178.7 L249.7 178.6 L250.9 178.6 L252 178.5 L253.1 178.5 L254.3 178.4 L255.4 178.4 L256.5 178.3 L257.7 178.3 L258.8 178.2 L259.9 178.1 L261.1 178.1 L262.2 178 L263.3 177.9 L264.5 177.8 L265.6 177.7 L266.7 177.6 L267.9 177.5 L269 177.4 L270.1 177.3 L271.3 177.2 L272.4 177.1 L273.5 176.9 L274.7 176.8 L275.8 176.6 L276.9 176.4 L278.1 176.3 L279.2 176.1 L280.3 175.8 L281.5 175.6 L282.6 175.3 L283.7 175.1 L284.9 174.8 L286 174.4 L287.1 174.1 L288.3 173.7 L289.4 173.2 L290.5 172.8 L291.7 172.2 L292.8 171.6 L293.9 171 L295.1 170.2 L296.2 169.4 L297.3 168.4 L298.5 167.4 L299.6 166.2 L300.7 164.8 L301.9 163.2 L303 161.4 L304.1 159.3 L305.3 156.9 L306.4 154.2 L307.5 150.9 L308.7 147.2 L309.8 142.9 L310.9 137.9 L312.1 132.3 L313.2 126.1 L314.3 119.3 L315.5 112.5 L316.6 105.9 L317.7 100.4 L318.9 96.7 L320 95.4 L321.1 96.7 L322.3 100.4 L323.4 105.9 L324.5 112.5 L325.7 119.3 L326.8 126.1 L327.9 132.3 L329.1 137.9 L330.2 142.9 L331.3 147.2 L332.5 150.9 L333.6 154.2 L334.7 156.9 L335.9 159.3 L337 161.4 L338.1 163.2 L339.3 164.8 L340.4 166.2 L341.5 167.4 L342.7 168.4 L343.8 169.4 L344.9 170.2 L346.1 171 L347.2 171.6 L348.3 172.2 L349.5 172.8 L350.6 173.2 L351.7 173.7 L352.9 174.1 L354 174.4 L355.1 174.8 L356.3 175.1 L357.4 175.3 L358.5 175.6 L359.7 175.8 L360.8 176.1 L361.9 176.3 L363.1 176.4 L364.2 176.6 L365.3 176.8 L366.5 176.9 L367.6 177.1 L368.7 177.2 L369.9 177.3 L371 177.4 L372.1 177.5 L373.3 177.6 L374.4 177.7 L375.5 177.8 L376.7 177.9 L377.8 178 L378.9 178.1 L380.1 178.1 L381.2 178.2 L382.3 178.3 L383.5 178.3 L384.6 178.4 L385.7 178.4 L386.9 178.5 L388 178.5 L389.1 178.6 L390.3 178.6 L391.4 178.7 L392.5 178.7 L393.7 178.8 L394.8 178.8 L395.9 178.8 L397.1 178.9 L398.2 178.9 L399.3 178.9 L400.5 179 L401.6 179 L402.7 179 L403.9 179 L405 179.1 " fill="none" stroke="var(--c3)" stroke-width="2.5"/><text x="320" y="56" text-anchor="middle" font-size="12" fill="currentColor" >|H(f)|²: passa-baixas</text><text x="320" y="196" text-anchor="middle" font-size="12" fill="currentColor" >f</text><line x1="455" y1="180" x2="625" y2="180" stroke="currentColor" stroke-width="1"/><path d="M455 180 L455 179.1 L457.1 179 L459.3 179 L461.4 178.9 L463.5 178.8 L465.6 178.8 L467.8 178.7 L469.9 178.6 L472 178.5 L474.1 178.4 L476.3 178.3 L478.4 178.2 L480.5 178.1 L482.6 178 L484.8 177.8 L486.9 177.6 L489 177.4 L491.1 177.2 L493.3 177 L495.4 176.7 L497.5 176.4 L499.6 176 L501.8 175.5 L503.9 175 L506 174.4 L508.1 173.7 L510.3 172.9 L512.4 171.9 L514.5 170.6 L516.6 169 L518.8 167.1 L520.9 164.6 L523 161.4 L525.1 157.3 L527.3 151.8 L529.4 144.6 L531.5 135.2 L533.6 123.6 L535.8 110.8 L537.9 99.8 L540 95.4 L542.1 99.8 L544.3 110.8 L546.4 123.6 L548.5 135.2 L550.6 144.6 L552.8 151.8 L554.9 157.3 L557 161.4 L559.1 164.6 L561.3 167.1 L563.4 169 L565.5 170.6 L567.6 171.9 L569.8 172.9 L571.9 173.7 L574 174.4 L576.1 175 L578.3 175.5 L580.4 176 L582.5 176.4 L584.6 176.7 L586.8 177 L588.9 177.2 L591 177.4 L593.1 177.6 L595.3 177.8 L597.4 178 L599.5 178.1 L601.6 178.2 L603.8 178.3 L605.9 178.4 L608 178.5 L610.1 178.6 L612.3 178.7 L614.4 178.8 L616.5 178.8 L618.6 178.9 L620.8 179 L622.9 179 L625 179.1 L625 180 Z" fill="var(--c2)" opacity="0.25"/><path d="M455 179.1 L456.1 179 L457.3 179 L458.4 179 L459.5 179 L460.7 178.9 L461.8 178.9 L462.9 178.9 L464.1 178.8 L465.2 178.8 L466.3 178.8 L467.5 178.7 L468.6 178.7 L469.7 178.6 L470.9 178.6 L472 178.5 L473.1 178.5 L474.3 178.4 L475.4 178.4 L476.5 178.3 L477.7 178.3 L478.8 178.2 L479.9 178.1 L481.1 178.1 L482.2 178 L483.3 177.9 L484.5 177.8 L485.6 177.7 L486.7 177.6 L487.9 177.5 L489 177.4 L490.1 177.3 L491.3 177.2 L492.4 177.1 L493.5 176.9 L494.7 176.8 L495.8 176.6 L496.9 176.4 L498.1 176.3 L499.2 176.1 L500.3 175.8 L501.5 175.6 L502.6 175.3 L503.7 175.1 L504.9 174.8 L506 174.4 L507.1 174.1 L508.3 173.7 L509.4 173.2 L510.5 172.8 L511.7 172.2 L512.8 171.6 L513.9 171 L515.1 170.2 L516.2 169.4 L517.3 168.4 L518.5 167.4 L519.6 166.2 L520.7 164.8 L521.9 163.2 L523 161.4 L524.1 159.3 L525.3 156.9 L526.4 154.2 L527.5 150.9 L528.7 147.2 L529.8 142.9 L530.9 137.9 L532.1 132.3 L533.2 126.1 L534.3 119.3 L535.5 112.5 L536.6 105.9 L537.7 100.4 L538.9 96.7 L540 95.4 L541.1 96.7 L542.3 100.4 L543.4 105.9 L544.5 112.5 L545.7 119.3 L546.8 126.1 L547.9 132.3 L549.1 137.9 L550.2 142.9 L551.3 147.2 L552.5 150.9 L553.6 154.2 L554.7 156.9 L555.9 159.3 L557 161.4 L558.1 163.2 L559.3 164.8 L560.4 166.2 L561.5 167.4 L562.7 168.4 L563.8 169.4 L564.9 170.2 L566.1 171 L567.2 171.6 L568.3 172.2 L569.5 172.8 L570.6 173.2 L571.7 173.7 L572.9 174.1 L574 174.4 L575.1 174.8 L576.3 175.1 L577.4 175.3 L578.5 175.6 L579.7 175.8 L580.8 176.1 L581.9 176.3 L583.1 176.4 L584.2 176.6 L585.3 176.8 L586.5 176.9 L587.6 177.1 L588.7 177.2 L589.9 177.3 L591 177.4 L592.1 177.5 L593.3 177.6 L594.4 177.7 L595.5 177.8 L596.7 177.9 L597.8 178 L598.9 178.1 L600.1 178.1 L601.2 178.2 L602.3 178.3 L603.5 178.3 L604.6 178.4 L605.7 178.4 L606.9 178.5 L608 178.5 L609.1 178.6 L610.3 178.6 L611.4 178.7 L612.5 178.7 L613.7 178.8 L614.8 178.8 L615.9 178.8 L617.1 178.9 L618.2 178.9 L619.3 178.9 L620.5 179 L621.6 179 L622.7 179 L623.9 179 L625 179.1 " fill="none" stroke="var(--c2)" stroke-width="2.5"/><text x="540" y="56" text-anchor="middle" font-size="12" fill="currentColor" >S_Y(f) = |H|²·S_X</text><text x="540" y="196" text-anchor="middle" font-size="12" fill="currentColor" >f</text><text x="220" y="125" text-anchor="middle" fill="currentColor" font-size="22">×</text><text x="440" y="125" text-anchor="middle" fill="currentColor" font-size="22">=</text><text x="320" y="24" text-anchor="middle" font-size="12" fill="currentColor" >Entrada X(t) → [ filtro h(t) ] → saída Y(t). No espectro, o filtro só multiplica.</text></svg><figcaption>Entrada com PSD plana, filtro passa-baixas, saída com PSD "arredondada": só sobram as frequências baixas.</figcaption></figure>

        <div class="exemplo"><h4>Exemplo 1: ruído branco num filtro RC (passa-baixas)</h4>
          <p>O circuito RC é o filtro passa-baixas mais famoso da eletrônica (deixa passar os graves e abafa os agudos). Quando leva um tapinha em \(t=0\), seu "eco" decai exponencialmente: \(h(t)=\tfrac{1}{RC}e^{-t/RC}u(t)\) (onde \(u(t)\) vale \(1\) para \(t\ge 0\) e \(0\) para \(t\lt 0\), garantindo que o filtro só reage <i>depois</i> do tapinha). Sua resposta em frequência é:</p>
          \[ H(f)=\frac{1}{1+j2\pi fRC}. \]
          <p>Lembrando que o módulo ao quadrado de \(a+jb\) é \(a^2+b^2\), temos \(|1+j2\pi fRC|^2=1+(2\pi fRC)^2\), e portanto:</p>
          \[ |H(f)|^2=\frac{1}{1+(2\pi fRC)^2}. \]
          <p>Agora jogamos na entrada um ruído com PSD perfeitamente plana \(S_X(f)=N_0/2\) (o ruído branco da seção 10.10). Multiplicando \(S_Y(f)=|H(f)|^2 S_X(f)\), obtemos na hora:</p>
          \[ S_Y(f)=\frac{N_0/2}{1+(2\pi fRC)^2}. \]
          <p>Para voltar ao tempo e achar \(R_Y(\tau)\), basta comparar com o par \(e^{-a|\tau|}\leftrightarrow\dfrac{2a}{a^2+4\pi^2f^2}\) da tabela! Dividindo em cima e embaixo por \(a^2\), aquele par diz \(\dfrac{1}{1+(2\pi f/a)^2}\leftrightarrow \dfrac{a}{2}e^{-a|\tau|}\). Com \(a=1/(RC)\) e multiplicando por \(N_0/2\):</p>
          \[ R_Y(\tau)=\frac{N_0}{4RC}\,e^{-|\tau|/RC}. \]
          <p>Veja que resultado revelador: a potência de saída é \(R_Y(0)=\dfrac{N_0}{4RC}\) — quanto maior \(RC\) (filtro mais lento, que corta mais agudos), <b>menor</b> a potência que consegue atravessar. Além disso, o filtro <b>criou memória</b> no ruído (agora \(R_Y\) decai na escala de tempo \(RC\)), mesmo que a entrada não tivesse memória nenhuma!</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: como fica a média na saída?</h4>
          <p>Se uma entrada WSS tem média \(\mu_X=3\) e entra num filtro cujo ganho em frequência zero é \(H(0)=2\), a média da saída será \(\mu_Y=3\cdot 2=6\). Já um filtro que bloqueia o nível constante (\(H(0)=0\), como um filtro passa-altas) devolve sempre média \(\mu_Y=0\).</p>
        </div>

        <div class="quiz" data-correta="3">
          <p>Um atenuador simples tem \(H(f)=0{,}5\) para todo \(f\). Em relação a \(S_X\), a PSD de saída é:</p>
          <ol><li>\(0{,}5\,S_X(f)\)</li><li>\(S_X(f)\)</li><li>\(0{,}25\,S_X(f)\)</li></ol>
          <div class="explica">Pela fórmula \(S_Y(f)=|H(f)|^2 S_X(f)=(0{,}5)^2 S_X(f)=0{,}25\,S_X(f)\). Cortar a amplitude pela metade reduz a potência a um quarto!</div>
        </div>

        <div class="sintese"><ul>
          <li>\(h(t)\) é o "eco" do sistema a um tapinha; \(H(f)\) é o ganho de volume em cada frequência \(f\).</li>
          <li>Em sistemas LTI: \(\mu_Y=\mu_X H(0)\) e \(S_Y(f)=|H(f)|^2 S_X(f)\).</li>
          <li>Entrada WSS ⇒ saída WSS (e entrada gaussiana ⇒ saída gaussiana).</li>
        </ul></div>
      `,
    },
    {
      id: '10-9',
      titulo: 'Potência numa faixa de frequências',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_2_3_power_in_a_frequency_band.php',
      html: String.raw`
        <p>Quando você sintoniza uma estação de rádio, o aparelho escolhe só uma fatia estreita de frequências e descarta o resto. Quanta potência de ruído consegue entrar nessa fatia? Voltando à analogia do equalizador, basta <b>somar a área sob a curva da PSD dentro daquela faixa</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> a potência contida entre as frequências \(f_1\) e \(f_2\) (\(0\le f_1\lt f_2\)) é a área sob \(S_X(f)\) nessa faixa — lembrando de somar tanto o lado positivo (\(+f\)) quanto o espelho negativo (\(-f\)).</p></div>

        <div class="formula">\[ P_{[f_1,f_2]}=\int_{-f_2}^{-f_1}S_X(f)\,df+\int_{f_1}^{f_2}S_X(f)\,df=2\int_{f_1}^{f_2}S_X(f)\,df \]</div>
        <p>Como a PSD de um processo real é simétrica (\(S_X(-f)=S_X(f)\)), as duas integrais são idênticas — daí o fator \(2\). Essa é exatamente a potência que sai de um filtro passa-faixa ideal que deixa passar só \(f_1\le |f|\le f_2\). Quando começamos do zero (\(f_1=0\)), a potência até a frequência \(B\) vale \(P_B=2\int_0^{B}S_X(f)\,df\).</p>

        <div class="exemplo"><h4>Exemplo: onde mora a potência de \(R_X(\tau)=e^{-|\tau|}\)</h4>
          <p>Para \(R_X(\tau)=e^{-|\tau|}\) (\(a=1\)), a potência total é \(R_X(0)=1\) e a PSD é \(S_X(f)=\dfrac{2}{1+4\pi^2f^2}\). Vamos calcular a potência concentrada em \(|f|\le B\):</p>
          \[ P_B=2\int_0^B \frac{2}{1+(2\pi f)^2}\,df. \]
          <p>Fazendo a substituição \(u=2\pi f\) (logo \(du=2\pi\,df\), ou \(df=\dfrac{du}{2\pi}\)) e lembrando que \(\int \dfrac{du}{1+u^2}=\arctan(u)\):</p>
          \[ P_B=\frac{4}{2\pi}\Big[\arctan(2\pi f)\Big]_0^B=\frac{2}{\pi}\arctan(2\pi B). \]
          <p>Vamos testar alguns valores de largura de banda \(B\) (lembre que a calculadora precisa estar em radianos!):</p>
          <ul>
            <li><b>Até \(B=0{,}25\) Hz:</b> \(P_{0{,}25}=\frac2\pi\arctan(0{,}5\pi)\approx\frac2\pi\arctan(1{,}571)\approx 0{,}639\). Quase \(64\%\) de toda a potência já está abaixo de \(0{,}25\) Hz!</li>
            <li><b>Até \(B=1\) Hz:</b> \(P_1=\frac2\pi\arctan(2\pi)\approx 0{,}900\). Até \(1\) Hz já concentramos \(90\%\) da potência.</li>
            <li><b>Na faixa entre \(1\) Hz e \(2\) Hz:</b> basta subtrair as áreas acumuladas: \(P_{[1,2]}=P_2-P_1\approx 0{,}950-0{,}900=0{,}05\). Apenas \(5\%\) da potência vive nessa faixa.</li>
          </ul>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 600 235" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><path d="M267.5 175 L267.5 135.7 L268.3 134.2 L269.1 132.7 L269.9 131.2 L270.8 129.5 L271.6 127.8 L272.4 126 L273.2 124.1 L274 122.1 L274.8 120.1 L275.6 117.9 L276.4 115.6 L277.3 113.3 L278.1 110.8 L278.9 108.2 L279.7 105.6 L280.5 102.8 L281.3 99.9 L282.1 96.9 L282.9 93.8 L283.8 90.7 L284.6 87.4 L285.4 84.1 L286.2 80.7 L287 77.2 L287.8 73.8 L288.6 70.3 L289.4 66.8 L290.3 63.4 L291.1 60.1 L291.9 56.9 L292.7 53.8 L293.5 50.9 L294.3 48.2 L295.1 45.8 L295.9 43.7 L296.8 41.9 L297.6 40.5 L298.4 39.5 L299.2 38.8 L300 38.6 L300.8 38.8 L301.6 39.5 L302.4 40.5 L303.3 41.9 L304.1 43.7 L304.9 45.8 L305.7 48.2 L306.5 50.9 L307.3 53.8 L308.1 56.9 L308.9 60.1 L309.8 63.4 L310.6 66.8 L311.4 70.3 L312.2 73.8 L313 77.2 L313.8 80.7 L314.6 84.1 L315.4 87.4 L316.3 90.7 L317.1 93.8 L317.9 96.9 L318.7 99.9 L319.5 102.8 L320.3 105.6 L321.1 108.2 L321.9 110.8 L322.8 113.3 L323.6 115.6 L324.4 117.9 L325.2 120.1 L326 122.1 L326.8 124.1 L327.6 126 L328.4 127.8 L329.3 129.5 L330.1 131.2 L330.9 132.7 L331.7 134.2 L332.5 135.7 L332.5 175 Z" fill="var(--c2)" opacity="0.4"/><line x1="40" y1="175" x2="560" y2="175" stroke="currentColor" stroke-width="1"/><path d="M40 174.1 L42.6 174.1 L45.2 174.1 L47.8 174.1 L50.4 174.1 L53 174 L55.6 174 L58.2 174 L60.8 174 L63.4 174 L66 173.9 L68.6 173.9 L71.2 173.9 L73.8 173.9 L76.4 173.8 L79 173.8 L81.6 173.8 L84.2 173.8 L86.8 173.7 L89.4 173.7 L92 173.7 L94.6 173.6 L97.2 173.6 L99.8 173.6 L102.4 173.5 L105 173.5 L107.6 173.4 L110.2 173.4 L112.8 173.4 L115.4 173.3 L118 173.3 L120.6 173.2 L123.2 173.2 L125.8 173.1 L128.4 173 L131 173 L133.6 172.9 L136.2 172.9 L138.8 172.8 L141.4 172.7 L144 172.6 L146.6 172.6 L149.2 172.5 L151.8 172.4 L154.4 172.3 L157 172.2 L159.6 172.1 L162.2 172 L164.8 171.9 L167.4 171.8 L170 171.6 L172.6 171.5 L175.2 171.4 L177.8 171.2 L180.4 171 L183 170.9 L185.6 170.7 L188.2 170.5 L190.8 170.3 L193.4 170 L196 169.8 L198.6 169.5 L201.2 169.3 L203.8 169 L206.4 168.6 L209 168.3 L211.6 167.9 L214.2 167.5 L216.8 167.1 L219.4 166.6 L222 166 L224.6 165.5 L227.2 164.8 L229.8 164.1 L232.4 163.3 L235 162.5 L237.6 161.5 L240.2 160.4 L242.8 159.2 L245.4 157.9 L248 156.4 L250.6 154.6 L253.2 152.7 L255.8 150.5 L258.4 148 L261 145.1 L263.6 141.7 L266.2 137.8 L268.8 133.3 L271.4 128.2 L274 122.1 L276.6 115.2 L279.2 107.2 L281.8 98.1 L284.4 88.1 L287 77.2 L289.6 66.1 L292.2 55.6 L294.8 46.7 L297.4 40.8 L300 38.6 L302.6 40.8 L305.2 46.7 L307.8 55.6 L310.4 66.1 L313 77.2 L315.6 88.1 L318.2 98.1 L320.8 107.2 L323.4 115.2 L326 122.1 L328.6 128.2 L331.2 133.3 L333.8 137.8 L336.4 141.7 L339 145.1 L341.6 148 L344.2 150.5 L346.8 152.7 L349.4 154.6 L352 156.4 L354.6 157.9 L357.2 159.2 L359.8 160.4 L362.4 161.5 L365 162.5 L367.6 163.3 L370.2 164.1 L372.8 164.8 L375.4 165.5 L378 166 L380.6 166.6 L383.2 167.1 L385.8 167.5 L388.4 167.9 L391 168.3 L393.6 168.6 L396.2 169 L398.8 169.3 L401.4 169.5 L404 169.8 L406.6 170 L409.2 170.3 L411.8 170.5 L414.4 170.7 L417 170.9 L419.6 171 L422.2 171.2 L424.8 171.4 L427.4 171.5 L430 171.6 L432.6 171.8 L435.2 171.9 L437.8 172 L440.4 172.1 L443 172.2 L445.6 172.3 L448.2 172.4 L450.8 172.5 L453.4 172.6 L456 172.6 L458.6 172.7 L461.2 172.8 L463.8 172.9 L466.4 172.9 L469 173 L471.6 173 L474.2 173.1 L476.8 173.2 L479.4 173.2 L482 173.3 L484.6 173.3 L487.2 173.4 L489.8 173.4 L492.4 173.4 L495 173.5 L497.6 173.5 L500.2 173.6 L502.8 173.6 L505.4 173.6 L508 173.7 L510.6 173.7 L513.2 173.7 L515.8 173.8 L518.4 173.8 L521 173.8 L523.6 173.8 L526.2 173.9 L528.8 173.9 L531.4 173.9 L534 173.9 L536.6 174 L539.2 174 L541.8 174 L544.4 174 L547 174 L549.6 174.1 L552.2 174.1 L554.8 174.1 L557.4 174.1 L560 174.1 " fill="none" stroke="var(--c1)" stroke-width="2.5"/><text x="40" y="191" text-anchor="middle" font-size="12" fill="currentColor" >-2</text><text x="170" y="191" text-anchor="middle" font-size="12" fill="currentColor" >-1</text><text x="267.5" y="191" text-anchor="middle" font-size="12" fill="currentColor" >-0,25</text><text x="300" y="191" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="332.5" y="191" text-anchor="middle" font-size="12" fill="currentColor" >0,25</text><text x="430" y="191" text-anchor="middle" font-size="12" fill="currentColor" >1</text><text x="560" y="191" text-anchor="middle" font-size="12" fill="currentColor" >2</text><text x="345.5" y="93.2" text-anchor="start" font-size="12" fill="var(--c2)">área sombreada = potência em |f| ≤ 0,25 Hz ≈ 64% do total</text><text x="560" y="209" text-anchor="end" font-size="12" fill="currentColor" >f (Hz)</text></svg><figcaption>A área sombreada é a potência na faixa |f| ≤ 0,25 Hz (cerca de 64% do total).</figcaption></figure>

        <div class="atencao"><p><b>Pegadinha frequente:</b> nunca esqueça o fator <b>2</b> quando integrar só no lado positivo \(f\ge 0\)! Metade da potência de um sinal real fica em \(+f\) e a outra metade no seu espelho \(-f\).</p></div>

        <div class="quiz" data-correta="2">
          <p>Uma PSD par vale \(S_X(f)=3\) para \(10\le|f|\le 20\) Hz e zero fora. Qual a potência total?</p>
          <ol><li>\(30\)</li><li>\(60\)</li><li>\(120\)</li></ol>
          <div class="explica">São duas faixas retangulares (de \(-20\) a \(-10\) e de \(10\) a \(20\)), cada uma de largura \(10\) e altura \(3\): área total \(=2\times (10\times 3)=60\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Potência na faixa \([f_1,f_2]\) = área da PSD contando \(+f\) e \(-f\): \(2\int_{f_1}^{f_2}S_X(f)\,df\).</li>
          <li>Potência total = \(\int_{-\infty}^{\infty} S_X(f)\,df=R_X(0)\).</li>
          <li>Serve para calcular exatamente quanta potência atravessa um filtro passa-faixa ou passa-baixas.</li>
        </ul></div>
      `,
    },
    {
      id: '10-10',
      titulo: 'Ruído branco',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_2_4_white_noise.php',
      html: String.raw`
        <p>Pense no chiado constante de um rádio fora de sintonia ou de uma TV antiga sem sinal. Esse é o retrato do <b>ruído branco</b>. Por que "branco"? <b>Assim como a luz branca mistura todas as cores (frequências visíveis) na mesma intensidade, o ruído branco mistura todas as frequências com exatamente a mesma potência</b> — no equalizador, todas as barrinhas ficam na mesma altura, formando uma linha perfeitamente plana!</p>

        <div class="ideia"><p><b>Ideia central:</b> o <b>ruído branco</b> tem PSD constante, \(S_X(f)=N_0/2\) para toda frequência \(f\). Voltando para o tempo (pelo par \(1\leftrightarrow\delta\) da tabela de Fourier), sua autocorrelação é um impulso: dois instantes distintos são <b>completamente descorrelacionados</b>, por mais próximos que estejam.</p></div>

        <div class="formula">\[ S_X(f)=\frac{N_0}{2}\quad\Longleftrightarrow\quad R_X(\tau)=\frac{N_0}{2}\,\delta(\tau) \]</div>
        <p>Repare em dois detalhes dessa fórmula:</p>
        <ul>
          <li><b>Zero memória:</b> para qualquer separação \(\tau\neq 0\), mesmo um milionésimo de segundo, \(R_X(\tau)=0\). Saber o valor agora não dá nenhuma pista sobre o próximo instante.</li>
          <li><b>Por que escrever \(N_0/2\) em vez de \(N_0\)?</b> É uma convenção prática de engenharia: \(N_0\) representa a densidade de potência somando frequências positivas e negativas, então cada lado fica com \(N_0/2\). Como você vai ver no exemplo abaixo, isso faz a potência numa faixa \(|f|\le B\) ficar redondinha: \(N_0 B\)!</li>
        </ul>
        <p>Se, além de branco, o processo for gaussiano, temos o famoso <b>ruído branco gaussiano</b> (AWGN, <i>additive white Gaussian noise</i>), o modelo padrão de ruído em comunicações. Como "descorrelacionado + gaussiano = independente", seus valores em instantes distintos são totalmente independentes.</p>

        <div class="viz" data-viz="processo" data-params='{"tipo": "ruido-branco"}'></div>

        <p><b>Um detalhe importante — é uma idealização!</b> Se integrarmos uma PSD plana de \(-\infty\) a \(+\infty\), a potência total dá \(\int_{-\infty}^{\infty}\tfrac{N_0}{2}\,df=\infty\). Nenhum sinal físico real tem potência infinita! Na prática, o ruído térmico de um circuito é plano até frequências altíssimas (muito maiores que a faixa do aparelho). Como qualquer instrumento real age como um filtro, o que medimos de verdade é sempre o ruído branco <i>depois de passar por um filtro</i> — e aí a potência fica bem comportada e finita.</p>

        <div class="exemplo"><h4>Exemplo: ruído branco num filtro passa-baixas ideal</h4>
          <p>Imagine um filtro passa-baixas ideal de largura de banda \(B\): ele deixa passar sem alterar tudo que está em \(|f|\le B\) (ganho \(H(f)=1\)) e zera tudo que está acima de \(B\) (\(H(f)=0\)). Multiplicando \(S_Y(f)=|H(f)|^2 S_X(f)\):</p>
          <ul>
            <li><b>PSD da saída:</b> vira um retângulo de altura \(N_0/2\) indo de \(-B\) até \(+B\) (largura total \(2B\)).</li>
            <li><b>Potência na saída:</b> é a área desse retângulo (base \(\times\) altura):</li>
          </ul>
          \[ P=\int_{-B}^{B}\frac{N_0}{2}\,df=(2B)\cdot\frac{N_0}{2}=N_0B. \]
          <p>Usando o par "retângulo ↔ sinc" da tabela de Fourier (com \(T=2B\) na frequência), a autocorrelação da saída é \(R_Y(\tau)=N_0B\,\text{sinc}(2B\tau)\).</p>
          <p><b>Conta numérica:</b> com \(N_0/2=2\times 10^{-3}\) W/Hz (logo \(N_0=4\times 10^{-3}\) W/Hz) e \(B=500\) Hz, a potência que passa é \(P=0{,}004\cdot 500=2\) W.</p>
          <p><b>Curiosidade ligada à música digital:</b> \(\text{sinc}(2B\tau)\) vale zero exatamente em \(\tau=k/(2B)\) para todo inteiro \(k\neq 0\). Isso quer dizer que, se você tirar \(2B\) amostras por segundo da saída, as amostras caem justamente nos zeros de \(R_Y(\tau)\) e ficam <b>descorrelacionadas</b>. Essa é a raiz do famoso critério de amostragem de Nyquist!</p>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 600 225" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><rect x="213.3" y="65" width="173.3" height="100" fill="var(--c2)" opacity="0.4"/><line x1="40" y1="165" x2="560" y2="165" stroke="currentColor" stroke-width="1"/><line x1="40" y1="65" x2="560" y2="65" stroke="var(--c1)" stroke-width="2.5"/><line x1="213.3" y1="165" x2="213.3" y2="65" stroke="var(--c2)" stroke-width="2" stroke-dasharray="5 4"/><line x1="386.7" y1="165" x2="386.7" y2="65" stroke="var(--c2)" stroke-width="2" stroke-dasharray="5 4"/><text x="109.3" y="57" text-anchor="middle" font-size="12" fill="var(--c1)">S(f) = N₀/2 (plano)</text><text x="300" y="115" text-anchor="middle" font-size="12" fill="currentColor" >potência = N₀·B</text><text x="213.3" y="181" text-anchor="middle" font-size="12" fill="currentColor" >−B</text><text x="386.7" y="181" text-anchor="middle" font-size="12" fill="currentColor" >B</text><text x="300" y="181" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="560" y="199" text-anchor="end" font-size="12" fill="currentColor" >f</text></svg><figcaption>PSD plana em N₀/2. Só a faixa |f| ≤ B passa pelo filtro: a área sombreada vale N₀·B.</figcaption></figure>

        <p><b>E no tempo discreto?</b> Uma sequência \(X[n]\) de variáveis independentes de média \(0\) e variância \(\sigma^2\) tem autocorrelação \(R_X[k]=\sigma^2\delta[k]\) (vale \(\sigma^2\) em \(k=0\) e \(0\) para qualquer \(k\neq 0\)) e PSD constante igual a \(\sigma^2\). Esse é o <b>ruído branco de tempo discreto</b> — e ele não sofre com o problema da potência infinita, pois a potência de cada amostra é simplesmente \(\sigma^2\)!</p>

        <div class="atencao"><p><b>Pegadinha:</b> "branco" <b>não</b> significa "gaussiano"! "Branco" fala sobre a correlação no tempo (ou o formato plano da PSD); "gaussiano" fala sobre a distribuição dos valores em cada instante (curva em sino). Um processo pode perfeitamente ser branco com valores uniformes ou jogando moedas \(\pm 1\), por exemplo.</p></div>

        <div class="quiz" data-correta="1">
          <p>Por que o ruído branco ideal de tempo contínuo não existe fisicamente?</p>
          <ol><li>Teria potência total infinita</li><li>Teria média diferente de zero</li><li>Não seria gaussiano</li></ol>
          <div class="explica">Uma PSD plana \(S_X(f)=N_0/2\) estendida por todas as frequências de \(-\infty\) a \(+\infty\) tem área infinita, o que exigiria potência infinita. Na prática, o ruído é aproximadamente plano apenas numa faixa muito larga.</div>
        </div>

        <div class="sintese"><ul>
          <li>Ruído branco: mistura todas as frequências por igual (\(S_X(f)=N_0/2\), plana) ⇔ \(R_X(\tau)=\tfrac{N_0}{2}\delta(\tau)\) (zero memória).</li>
          <li>É uma idealização (potência total infinita); passando por um filtro ideal de banda \(B\), a potência vira \(N_0 B\).</li>
          <li>Ruído branco gaussiano (AWGN): valores em instantes distintos são independentes.</li>
        </ul></div>
      `,
    },
    {
      id: '10-11',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_6_solved_probs.php',
      html: String.raw`
        <p>Tente resolver cada item com calma primeiro; abra a dica só se travar e use a solução para conferir o passo a passo.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> \(X(t)=A\) para todo \(t\), com \(A\sim U(0,1)\) (cada realização é uma reta horizontal na altura sorteada \(A\)). Ache \(\mu_X(t)\), \(R_X(t_1,t_2)\) e \(C_X(t_1,t_2)\). O processo é WSS?</p>
          <details><summary>Dica</summary><p>Para \(A\sim U(0,1)\), lembre que \(E[A]=\tfrac12\) e \(E[A^2]=\int_0^1 a^2\,da=\tfrac13\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (média):</b> para qualquer instante \(t\), \(\mu_X(t)=E[X(t)]=E[A]=\tfrac12\).</p>
            <p><b>Passo 2 (autocorrelação):</b> como o valor é o mesmo em \(t_1\) e \(t_2\),</p>
            \[ R_X(t_1,t_2)=E[X(t_1)X(t_2)]=E[A\cdot A]=E[A^2]=\int_0^1 a^2\,da=\frac13. \]
            <p><b>Passo 3 (autocovariância):</b> descontando o produto das médias,</p>
            \[ C_X(t_1,t_2)=R_X(t_1,t_2)-\mu_X(t_1)\mu_X(t_2)=\frac13-\left(\frac12\right)\!\left(\frac12\right)=\frac13-\frac14=\frac{1}{12}=\text{Var}(A). \]
            <p><b>Passo 4 (é WSS?):</b> a média \(\mu_X(t)=\tfrac12\) é constante, e \(R_X(t_1,t_2)=\tfrac13\) é constante (logo depende só de \(\tau=t_1-t_2\), de forma trivial). Portanto, <b>sim, é WSS</b>.</p>
            <p><b>Resposta:</b> \(\mu=1/2\); \(R=1/3\); \(C=1/12\); sim, é WSS.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> \(X(t)=A\cos(2\pi t)\), com \(A\sim N(0,1)\). Ache \(\mu_X(t)\) e \(R_X(t_1,t_2)\). É WSS?</p>
          <details><summary>Dica</summary><p>\(E[A]=0\) e \(E[A^2]=\text{Var}(A)+(E[A])^2=1\). Repare que a fase aqui é fixa, não aleatória.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (média):</b> como \(\cos(2\pi t)\) não é aleatório, sai da esperança:</p>
            \[ \mu_X(t)=E[A\cos(2\pi t)]=\cos(2\pi t)\,E[A]=\cos(2\pi t)\cdot 0=0. \]
            <p><b>Passo 2 (autocorrelação):</b></p>
            \[ R_X(t_1,t_2)=E\big[A\cos(2\pi t_1)\cdot A\cos(2\pi t_2)\big]=E[A^2]\cos(2\pi t_1)\cos(2\pi t_2)=\cos(2\pi t_1)\cos(2\pi t_2). \]
            <p><b>Passo 3 (é WSS?):</b> embora a média seja constante (\(0\)), a autocorrelação <b>não</b> depende só da diferença \(t_1-t_2\). Veja um contraexemplo direto: fazendo \(t_1=t_2=t\), a potência média é \(R_X(t,t)=\cos^2(2\pi t)\), que varia com \(t\) (por exemplo, vale \(1\) em \(t=0\), mas cai para \(0\) em \(t=0{,}25\)). Logo <b>não é WSS</b>.</p>
            <p><b>Resposta:</b> \(\mu=0\); \(R(t_1,t_2)=\cos(2\pi t_1)\cos(2\pi t_2)\); não é WSS.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>3.</b> \(X(t)=3\cos(2\pi\cdot 5\,t+\Phi)\), com \(\Phi\sim U(0,2\pi)\). Ache \(R_X(\tau)\), a potência média, a PSD e \(R_X(0{,}1)\).</p>
          <details><summary>Dica</summary><p>Para \(A\cos(2\pi f_0t+\Phi)\) com fase uniforme, vale \(R_X(\tau)=\tfrac{A^2}{2}\cos(2\pi f_0\tau)\). Aqui \(A=3\) e \(f_0=5\) Hz.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (autocorrelação):</b> identificando \(A=3\) e \(f_0=5\) Hz, e usando o mesmo cálculo do Exemplo 2 da seção 10.2:</p>
            \[ R_X(\tau)=\frac{3^2}{2}\cos(2\pi\cdot 5\,\tau)=\frac{9}{2}\cos(10\pi\tau)=4{,}5\cos(10\pi\tau). \]
            <p><b>Passo 2 (potência média):</b> basta avaliar em \(\tau=0\): \(R_X(0)=4{,}5\cos(0)=4{,}5\).</p>
            <p><b>Passo 3 (PSD):</b> pelo par \(\cos(2\pi f_0\tau)\leftrightarrow \tfrac12[\delta(f-f_0)+\delta(f+f_0)]\) multiplicado por \(\tfrac92\):</p>
            \[ S_X(f)=\frac{9}{2}\cdot\frac12\big[\delta(f-5)+\delta(f+5)\big]=\frac{9}{4}\big[\delta(f-5)+\delta(f+5)\big]. \]
            <p>(Conferindo: a área total é \(\tfrac94+\tfrac94=\tfrac92=4{,}5=R_X(0)\). ✓)</p>
            <p><b>Passo 4 (valor em \(\tau=0{,}1\) s):</b> \(R_X(0{,}1)=4{,}5\cos(10\pi\cdot 0{,}1)=4{,}5\cos(\pi)=-4{,}5\). Faz todo sentido físico: como a frequência é \(5\) Hz, o período é \(1/5=0{,}2\) s; logo \(0{,}1\) s é exatamente meio período — a onda está sempre invertida em relação ao instante atual!</p>
            <p><b>Resposta:</b> \(R_X(\tau)=4{,}5\cos(10\pi\tau)\); potência \(=4{,}5\); \(S_X(f)=\tfrac94[\delta(f-5)+\delta(f+5)]\); \(R_X(0{,}1)=-4{,}5\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Um processo WSS tem \(R_X(\tau)=4e^{-2|\tau|}\). Ache a PSD, a potência média e a correlação entre \(X(t)\) e \(X(t+0{,}5)\) (supondo média zero).</p>
          <details><summary>Dica</summary><p>Use o par da tabela \(e^{-a|\tau|}\leftrightarrow\dfrac{2a}{a^2+4\pi^2f^2}\) com \(a=2\). Com média zero, a correlação é \(\rho(\tau)=R_X(\tau)/R_X(0)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (PSD):</b> aplicando o par com \(a=2\) e multiplicando pela constante \(4\):</p>
            \[ S_X(f)=4\cdot\frac{2\cdot 2}{2^2+4\pi^2f^2}=4\cdot\frac{4}{4+4\pi^2f^2}=\frac{4}{1+\pi^2f^2}, \]
            <p>onde no último passo dividimos numerador e denominador da fração por \(4\).</p>
            <p><b>Passo 2 (potência média):</b> \(R_X(0)=4e^{0}=4\). (Note também que o pico do espectro em \(f=0\) vale \(S_X(0)=4\).)</p>
            <p><b>Passo 3 (correlação para \(\tau=0{,}5\)):</b> como \(\mu_X=0\), \(\text{Var}(X(t))=R_X(0)=4\) e \(\text{Cov}(X(t),X(t+0{,}5))=R_X(0{,}5)=4e^{-2(0{,}5)}=4e^{-1}\). Logo:</p>
            \[ \rho(0{,}5)=\frac{R_X(0{,}5)}{R_X(0)}=\frac{4e^{-1}}{4}=e^{-1}\approx 0{,}368. \]
            <p><b>Resposta:</b> \(S_X(f)=4/(1+\pi^2f^2)\); potência \(=4\); \(\rho(0{,}5)\approx 0{,}37\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> \(Y(t)=X(t)+X(t-1)\), com \(X\) WSS e \(R_X(\tau)=e^{-|\tau|}\). Ache \(R_Y(0)\) (potência de saída), \(H(f)\) e \(S_Y(0)\).</p>
          <details><summary>Dica</summary><p>O sistema soma o sinal atual com uma cópia atrasada em 1 s, logo \(h(t)=\delta(t)+\delta(t-1)\) e \(H(f)=1+e^{-j2\pi f}\). Para \(R_Y(0)\), expanda \(E[(X(t)+X(t-1))^2]\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (potência de saída \(R_Y(0)\)):</b> expandindo diretamente o quadrado:</p>
            \[ R_Y(0)=E\big[(X(t)+X(t-1))^2\big]=E[X(t)^2]+2E[X(t)X(t-1)]+E[X(t-1)^2]. \]
            <p>Como \(X\) é WSS, \(E[X(t)^2]=E[X(t-1)^2]=R_X(0)=1\) e \(E[X(t)X(t-1)]=R_X(1)=e^{-1}\). Portanto:</p>
            \[ R_Y(0)=1+2e^{-1}+1=2+2e^{-1}\approx 2+2(0{,}368)=2{,}736. \]
            <p><b>Passo 2 (resposta em frequência \(H(f)\)):</b> dando um tapinha \(\delta(t)\) na entrada, sai \(h(t)=\delta(t)+\delta(t-1)\). Tirando Fourier (lembre que atrasar em \(1\) s multiplica por \(e^{-j2\pi f\cdot 1}\)):</p>
            \[ H(f)=1+e^{-j2\pi f}. \]
            <p>Usando \(e^{-j2\pi f}=\cos(2\pi f)-j\sin(2\pi f)\), o ganho de potência é:</p>
            \[ |H(f)|^2=\big(1+\cos(2\pi f)\big)^2+\big(-\sin(2\pi f)\big)^2=1+2\cos(2\pi f)+\cos^2(2\pi f)+\sin^2(2\pi f)=2+2\cos(2\pi f). \]
            <p><b>Passo 3 (valor da PSD em \(f=0\)):</b> para \(R_X(\tau)=e^{-|\tau|}\) (\(a=1\)), temos \(S_X(f)=\dfrac{2}{1+4\pi^2f^2}\), logo \(S_X(0)=2\). Em \(f=0\), \(H(0)=1+e^0=2\), portanto \(|H(0)|^2=4\) e:</p>
            \[ S_Y(0)=|H(0)|^2\,S_X(0)=4\cdot 2=8. \]
            <p><b>Resposta:</b> \(R_Y(0)\approx 2{,}736\); \(H(f)=1+e^{-j2\pi f}\) (com \(|H(f)|^2=2+2\cos(2\pi f)\)); \(S_Y(0)=8\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Ruído branco com \(N_0/2=10^{-6}\) W/Hz entra num filtro RC com \(RC=1\) ms. Ache a potência de saída e a frequência \(f_c\) em que \(|H(f)|^2\) cai à metade do seu valor máximo.</p>
          <details><summary>Dica</summary><p>Atenção: o enunciado deu \(N_0/2\), então \(N_0=2\times 10^{-6}\). Use a potência do filtro RC (seção 10.8): \(P=N_0/(4RC)\), e lembre que \(1\text{ ms}=10^{-3}\text{ s}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (potência de saída):</b> primeiro convertemos as grandezas: \(N_0/2=10^{-6}\Rightarrow N_0=2\times 10^{-6}\) W/Hz, e \(RC=1\text{ ms}=10^{-3}\text{ s}\). Pela fórmula do filtro RC com ruído branco (seção 10.8):</p>
            \[ P=R_Y(0)=\frac{N_0}{4RC}=\frac{2\times 10^{-6}}{4\times 10^{-3}}=0{,}5\times 10^{-3}=5\times 10^{-4}\text{ W}\ \ (0{,}5\text{ mW}). \]
            <p><b>Passo 2 (frequência de corte \(f_c\)):</b> o ganho de potência do filtro RC é \(|H(f)|^2=\dfrac{1}{1+(2\pi fRC)^2}\), cujo máximo é \(1\) (em \(f=0\)). Ele cai à metade (\(\tfrac12\)) quando o denominador vale \(2\), isto é, \((2\pi f_c RC)^2=1 \Rightarrow 2\pi f_c RC=1\):</p>
            \[ f_c=\frac{1}{2\pi RC}=\frac{1}{2\pi\cdot 10^{-3}}=\frac{1000}{2\pi}\approx 159\text{ Hz}. \]
            <p><b>Resposta:</b> \(5\times 10^{-4}\) W; \(f_c\approx 159\) Hz.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> \(X(t)\) é gaussiano, média 0, WSS, com \(R_X(\tau)=5e^{-|\tau|}\). Calcule \(P\big(X(1)-X(0)\gt 3\big)\). (Use \(\Phi(1{,}19)\approx 0{,}883\).)</p>
          <details><summary>Dica</summary><p>\(D=X(1)-X(0)\) é normal de média 0. Abra \(\text{Var}(D)=\text{Var}(X(1))+\text{Var}(X(0))-2\,\text{Cov}(X(1),X(0))\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (distribuição de \(D\)):</b> como \(X(t)\) é um processo gaussiano, o par \((X(0),X(1))\) é normal conjunto, logo a diferença \(D=X(1)-X(0)\) também é normal.</p>
            <p><b>Passo 2 (média e variância de \(D\)):</b> a média é \(E[D]=E[X(1)]-E[X(0)]=0\). Como a média é zero, \(C_X(\tau)=R_X(\tau)\), então \(\text{Var}(X(1))=\text{Var}(X(0))=R_X(0)=5\) e \(\text{Cov}(X(1),X(0))=R_X(1)=5e^{-1}\):</p>
            \[ \text{Var}(D)=\text{Var}(X(1))+\text{Var}(X(0))-2\,\text{Cov}(X(1),X(0))=5+5-2\cdot 5e^{-1}=10(1-e^{-1})\approx 10(1-0{,}368)=6{,}32. \]
            <p>O desvio padrão é \(\sigma_D=\sqrt{6{,}32}\approx 2{,}514\).</p>
            <p><b>Passo 3 (padronização):</b></p>
            \[ P(D\gt 3)=1-\Phi\!\left(\frac{3}{2{,}514}\right)=1-\Phi(1{,}19)\approx 1-0{,}883=0{,}117. \]
            <p><b>Resposta:</b> \(\approx 0{,}12\) (cerca de \(11{,}7\%\)).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> \(Y(t)=X(t)+N(t)\), com \(X\) e \(N\) independentes, média zero, WSS, tendo \(R_X(\tau)=4e^{-|\tau|}\) e \(R_N(\tau)=e^{-3|\tau|}\). Ache \(R_{XY}(\tau)\), \(R_Y(0)\), a SNR e \(S_Y(0)\).</p>
          <details><summary>Dica</summary><p>Como são independentes de média zero, \(R_{XY}=R_X\), \(R_Y=R_X+R_N\) e \(S_Y=S_X+S_N\). Use \(e^{-a|\tau|}\leftrightarrow \dfrac{2a}{a^2+4\pi^2f^2}\) avaliado em \(f=0\), que dá \(\dfrac{2}{a}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (\(R_{XY}\) e potência \(R_Y(0)\)):</b> como \(X\) e \(N\) são independentes de média zero, o termo cruzado zera:</p>
            \[ R_{XY}(\tau)=R_X(\tau)=4e^{-|\tau|},\qquad R_Y(0)=R_X(0)+R_N(0)=4e^0+1e^0=4+1=5. \]
            <p><b>Passo 2 (razão sinal-ruído):</b> dividimos a potência do sinal pela do ruído:</p>
            \[ \text{SNR}=\frac{R_X(0)}{R_N(0)}=\frac{4}{1}=4\quad (\text{ou }10\log_{10}4\approx 6\text{ dB}). \]
            <p><b>Passo 3 (PSD em \(f=0\)):</b> como \(R_Y=R_X+R_N\), pela linearidade de Fourier temos \(S_Y(f)=S_X(f)+S_N(f)\). Para \(e^{-a|\tau|}\), o valor da PSD em \(f=0\) é \(\dfrac{2a}{a^2}=\dfrac{2}{a}\):</p>
            <ul>
              <li>Para \(X\) (\(a=1\), multiplicado por \(4\)): \(S_X(0)=4\cdot\dfrac{2}{1}=8\).</li>
              <li>Para \(N\) (\(a=3\)): \(S_N(0)=\dfrac{2}{3}\).</li>
            </ul>
            <p>Somando os dois: \(S_Y(0)=8+\dfrac{2}{3}=\dfrac{26}{3}\approx 8{,}67\).</p>
            <p><b>Resposta:</b> \(R_{XY}(\tau)=4e^{-|\tau|}\); \(R_Y(0)=5\); \(\text{SNR}=4\); \(S_Y(0)\approx 8{,}67\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> \(X(t)=A\cos(\omega t)+B\sin(\omega t)\), com \(A,B\) independentes, média 0 e variância \(\sigma^2\), e \(\omega\) fixo. Mostre que \(X\) é WSS e ache \(R_X(\tau)\).</p>
          <details><summary>Dica</summary><p>Expanda o produto \((A\cos\omega t_1+B\sin\omega t_1)(A\cos\omega t_2+B\sin\omega t_2)\), zere os termos com \(E[AB]\) e aplique \(\cos a\cos b+\sin a\sin b=\cos(a-b)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (média constante):</b> pela linearidade da esperança,</p>
            \[ \mu_X(t)=\cos(\omega t)\,E[A]+\sin(\omega t)\,E[B]=0+0=0. \]
            <p><b>Passo 2 (autocorrelação):</b> multiplicando \(X(t_1)X(t_2)\) e tirando a esperança termo a termo:</p>
            \[ R_X(t_1,t_2)=E[A^2]\cos\omega t_1\cos\omega t_2 + E[AB]\cos\omega t_1\sin\omega t_2 + E[BA]\sin\omega t_1\cos\omega t_2 + E[B^2]\sin\omega t_1\sin\omega t_2. \]
            <p>Como \(A\) e \(B\) são independentes de média zero, \(E[AB]=E[BA]=E[A]\,E[B]=0\). Além disso, \(E[A^2]=E[B^2]=\text{Var}(A)=\sigma^2\). Colocando \(\sigma^2\) em evidência:</p>
            \[ R_X(t_1,t_2)=\sigma^2\big(\cos\omega t_1\cos\omega t_2+\sin\omega t_1\sin\omega t_2\big)=\sigma^2\cos\!\big(\omega(t_1-t_2)\big). \]
            <p><b>Passo 3 (conclusão):</b> a média é constante (\(0\)) e \(R_X(t_1,t_2)\) depende apenas da diferença \(\tau=t_1-t_2\). Portanto, \(X(t)\) é <b>WSS</b>!</p>
            <p><b>Resposta:</b> \(R_X(\tau)=\sigma^2\cos(\omega\tau)\). (Curiosidade: tem a mesma forma do cosseno de fase aleatória! É um jeito elegante de gerar uma onda estacionária com amplitude e fase aleatórias.)</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> Com \(R_X(\tau)=e^{-|\tau|}\), a potência total é 1. Qual a menor largura de banda \(B\) tal que a faixa \(|f|\le B\) contenha \(90\%\) da potência?</p>
          <details><summary>Dica</summary><p>Da seção 10.9, sabemos que \(P_B=\dfrac{2}{\pi}\arctan(2\pi B)\). Iguale \(P_B=0{,}9\) e isole \(B\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (montar a equação):</b> queremos \(P_B=0{,}90\) (já que a potência total é \(1\)):</p>
            \[ \frac{2}{\pi}\arctan(2\pi B)=0{,}9. \]
            <p><b>Passo 2 (isolar o arco-tangente):</b> multiplicando os dois lados por \(\pi/2\):</p>
            \[ \arctan(2\pi B)=0{,}45\pi\text{ rad}. \]
            <p>Se preferir converter para graus para conferir na calculadora: \(0{,}45\times 180^\circ=81^\circ\).</p>
            <p><b>Passo 3 (aplicar tangente e achar \(B\)):</b></p>
            \[ 2\pi B=\tan(0{,}45\pi)=\tan(81^\circ)\approx 6{,}314 \implies B\approx\frac{6{,}314}{2\pi}\approx 1{,}005\text{ Hz}. \]
            <p><b>Resposta:</b> \(B\approx 1{,}0\) Hz. (Repare como o custo dispara quando queremos quase \(100\%\): para \(99\%\) precisaríamos de \(\tan(89{,}1^\circ)/(2\pi)\approx 10\) Hz — dez vezes mais banda só para capturar os últimos \(9\%\) da potência!)</p></details>
        </div>
      `,
    },
    {
      id: '10-12',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter10/10_1_0_basic_concepts.php',
      html: String.raw`
        <p>Sua tabela-cola do capítulo 10 para revisar rápido antes de qualquer exercício.</p>
        <table>
          <tr><th>Conceito</th><th>Fórmula / regra</th><th>Ideia em português</th></tr>
          <tr><td>Processo aleatório</td><td>\(\{X(t)\}\): v.a. para cada instante</td><td>\(t\) fixo (vertical) → v.a.; sorteio fixo (horizontal) → curva</td></tr>
          <tr><td>Média e autocorrelação</td><td>\(\mu_X(t)=E[X(t)]\); \(R_X(t_1,t_2)=E[X(t_1)X(t_2)]\)</td><td>média do conjunto (centro) e "memória" entre instantes</td></tr>
          <tr><td>Autocovariância</td><td>\(C_X=R_X-\mu_X(t_1)\mu_X(t_2)\)</td><td>correlação centrada; \(C_X(t,t)=\text{Var}(X(t))\)</td></tr>
          <tr><td>Correlação cruzada</td><td>\(R_{XY}(t_1,t_2)=E[X(t_1)Y(t_2)]\)</td><td>ordem importa: \(R_{YX}(t_1,t_2)=R_{XY}(t_2,t_1)\)</td></tr>
          <tr><td>Sinal + ruído</td><td>\(Y=X+N\) indep., média 0: \(R_Y=R_X+R_N\), \(R_{XY}=R_X\)</td><td>potências se somam; \(\text{SNR}=R_X(t,t)/R_N(t,t)\)</td></tr>
          <tr><td>WSS</td><td>\(\mu\) constante; \(R_X(t_1,t_2)=R_X(\tau)\)</td><td>\(R_X(0)\) potência; simétrica; pico no zero \(|R_X(\tau)|\le R_X(0)\)</td></tr>
          <tr><td>Processo gaussiano</td><td>qualquer \((X(t_1),\dots,X(t_n))\) normal conjunta</td><td>só precisa dar \(\mu_X\) e \(C_X\); WSS ⇒ estrito</td></tr>
          <tr><td>Fourier (\(j=\sqrt{-1}\))</td><td>\(X(f)=\int x(t)e^{-j2\pi ft}dt\)</td><td>receita de frequências; convolução ↔ produto</td></tr>
          <tr><td>PSD (Wiener–Khinchin)</td><td>\(S_X(f)=\int R_X(\tau)e^{-j2\pi f\tau}d\tau\); \(\int S_X\,df=R_X(0)\)</td><td>"equalizador" de potência; \(\ge 0\), par, área = potência total</td></tr>
          <tr><td>Par exponencial</td><td>\(e^{-a|\tau|}\leftrightarrow\frac{2a}{a^2+4\pi^2f^2}\)</td><td>memória longa ↔ espectro estreito</td></tr>
          <tr><td>Sistema LTI (filtro)</td><td>\(\mu_Y=\mu_XH(0)\); \(S_Y(f)=|H(f)|^2S_X(f)\)</td><td>\(h(t)\) = eco do tapinha; \(H(f)\) = volume por frequência</td></tr>
          <tr><td>Potência em faixa</td><td>\(P_{[f_1,f_2]}=2\int_{f_1}^{f_2}S_X(f)\,df\)</td><td>área da PSD na faixa, contando \(+f\) e \(-f\)</td></tr>
          <tr><td>Ruído branco</td><td>\(S_X=N_0/2\); \(R_X=\tfrac{N_0}{2}\delta(\tau)\); após banda \(B\): \(P=N_0B\)</td><td>como a luz branca: PSD plana, zero memória</td></tr>
          <tr><td>Filtro RC + ruído branco</td><td>\(S_Y=\frac{N_0/2}{1+(2\pi fRC)^2}\); \(R_Y=\frac{N_0}{4RC}e^{-|\tau|/RC}\)</td><td>o filtro corta agudos e cria memória de escala \(RC\)</td></tr>
        </table>
        <div class="sintese"><ul>
          <li>Dois idiomas para o mesmo processo: o <b>tempo</b> (\(R_X(\tau)\), que mede a memória) e a <b>frequência</b> (\(S_X(f)\), o equalizador de potência), ligados por Fourier.</li>
          <li>Para filtros lineares (LTI), a frequência transforma convoluções difíceis num simples produto: \(S_Y(f)=|H(f)|^2S_X(f)\).</li>
          <li>O ruído branco é o bloco básico para modelar ruído: PSD plana, sem memória e, na prática, sempre observado através de um filtro.</li>
        </ul></div>
      `,
    },
  ],
});
