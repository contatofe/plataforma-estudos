registrarCapitulo('probabilidade', {
  n: 9,
  titulo: 'Inferência estatística II: inferência bayesiana',
  objetivos: [
    'Combinar uma crença inicial (priori) com dados para obter a posteriori',
    'Calcular e comparar os estimadores MAP, EMV e MMSE (esperança condicional)',
    'Medir a qualidade de um estimador pelo erro quadrático médio e usar o MMSE linear',
    'Decidir entre hipóteses com custos e resumir a incerteza com intervalos de credibilidade',
  ],
  secoes: [
    {
      id: '9-1',
      titulo: 'Priori e posteriori: aprender com os dados',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_1_prior_and_posterior.php',
      html: String.raw`
        <p>Imagine que você pega uma moeda comum no bolso e acha que ela é justa. Você a lança 10 vezes e saem 7 caras. Você muda de ideia sobre a moeda? <b>Quanto</b> muda?</p>
        <p>Se você mal conhecia a moeda, 7 caras em 10 já levantam suspeita. Se você mesmo fabricou a moeda com precisão de laboratório, 7 caras em 10 parecem só acaso. A <b>inferência bayesiana</b> transforma exatamente essa intuição — combinar o que você acreditava antes com o que acabou de ver — em matemática precisa.</p>

        <p>Antes de entrar nas contas, vale enxergar o que muda em relação ao Capítulo 8:</p>
        <table>
          <tr><th>Pergunta</th><th>Capítulo 8 (Clássico / Frequentista)</th><th>Capítulo 9 (Bayesiano)</th></tr>
          <tr><td>O que é o parâmetro?</td><td>Um número <b>fixo</b> e desconhecido (\(\theta\) minúsculo).</td><td>Nossa incerteza sobre ele vira uma <b>variável aleatória</b> (\(\Theta\) maiúsculo).</td></tr>
          <tr><td>Onde está a probabilidade?</td><td>Só nos dados (que variam se repetirmos a amostra).</td><td>Também na nossa crença sobre \(\Theta\), que se atualiza quando chegam dados.</td></tr>
          <tr><td>Usa conhecimento prévio?</td><td>Não entra diretamente nas fórmulas.</td><td>Sim, por meio de uma distribuição inicial (a <b>priori</b>).</td></tr>
        </table>

        <div class="ideia"><p><b>Ideia central:</b> no mundo bayesiano, tratamos nossa incerteza sobre o parâmetro desconhecido \(\Theta\) como uma distribuição de probabilidade. Começamos com uma crença <i>antes</i> dos dados (<b>priori</b>) e a atualizamos quando os dados chegam (<b>posteriori</b>).</p></div>

        <p>Tudo gira em torno de três peças conectadas pela regra de Bayes:</p>
        <ul>
          <li><b>Priori</b> \(f_\Theta(\theta)\): a distribuição que resume o que você acredita <i>antes</i> de ver os dados.</li>
          <li><b>Verossimilhança</b> \(f_{X\mid\Theta}(x\mid\theta)\): o quão compatíveis os dados \(x\) são com cada possível valor \(\theta\).</li>
          <li><b>Posteriori</b> \(f_{\Theta\mid X}(\theta\mid x)\): a sua crença <i>atualizada</i> depois de juntar a priori com os dados.</li>
        </ul>

        <div class="formula">\[ f_{\Theta\mid X}(\theta\mid x)=\frac{f_{X\mid\Theta}(x\mid\theta)\,f_\Theta(\theta)}{f_X(x)}\;\propto\; f_{X\mid\Theta}(x\mid\theta)\,f_\Theta(\theta) \]</div>

        <p><b>O que significa o símbolo \(\propto\) ("proporcional a")?</b> Ele quer dizer simplesmente: <i>"é igual a essa expressão multiplicada por uma constante que não depende de \(\theta\)"</i>. Olhe para o denominador \(f_X(x)\): como os dados \(x\) já foram observados, \(f_X(x)\) é apenas um número fixo — ele não muda quando \(\theta\) varia. A única função dele é ajustar a altura da curva para que a área total dê 1.</p>
        <p>Isso nos poupa de calcular integrais difíceis! Na prática, basta fazer <b>posteriori \(\propto\) verossimilhança \(\times\) priori</b>, olhar para a "cara" da fórmula em \(\theta\) e reconhecer a família da distribuição. A constante de normalização se ajusta sozinha no final para a área fechar em 1. (No caso discreto, é a mesma regra trocando densidades por probabilidades.)</p>

        <div class="exemplo"><h4>Exemplo: moeda com priori Beta(2, 2)</h4>
          <p>Seja \(\Theta\) a probabilidade de sair cara. Nossa priori é \(\Theta\sim\text{Beta}(2,2)\), uma curva suave em forma de arco centrada em \(0{,}5\) (você acha que a moeda tende a ser equilibrada, mas não tem certeza absoluta). Então você lança a moeda \(10\) vezes e observa \(7\) caras e \(3\) coroas.</p>
          <p>Lembre a "cara" de uma distribuição \(\text{Beta}(\alpha,\beta)\): sua densidade é proporcional a \(\theta^{\alpha-1}(1-\theta)^{\beta-1}\). Vamos multiplicar verossimilhança e priori jogando fora tudo o que não depende de \(\theta\):</p>
          <ul>
            <li><b>Verossimilhança (binomial):</b> \(\binom{10}{7}\theta^{7}(1-\theta)^{3}\propto \theta^{7}(1-\theta)^{3}\) (o número \(\binom{10}{7}\) não depende de \(\theta\)).</li>
            <li><b>Priori \(\text{Beta}(2,2)\):</b> \(\propto \theta^{2-1}(1-\theta)^{2-1}=\theta^{1}(1-\theta)^{1}\).</li>
          </ul>
          <p>Multiplicando e somando os expoentes:</p>
          \[ f(\theta\mid x)\propto \big[\theta^{7}(1-\theta)^{3}\big]\cdot\big[\theta^{1}(1-\theta)^{1}\big]=\theta^{8}(1-\theta)^{4}. \]
          <p>Agora reconheça a cara da curva! Escrevendo os expoentes como \(8=9-1\) e \(4=5-1\), vemos na hora que \(\theta^{9-1}(1-\theta)^{5-1}\) é a cara exata de uma \(\text{Beta}(9,5)\):</p>
          \[ \Theta\mid x\sim\text{Beta}(9,5). \]
          <p>Sem calcular uma única integral! E isso funciona sempre: priori \(\text{Beta}(\alpha,\beta)\) com \(s\) caras e \(n-s\) coroas gera posteriori \(\text{Beta}(\alpha+s,\;\beta+n-s)\).</p>
          <p><b>A metáfora das pseudo-contagens:</b> pense em \(\alpha-1\) e \(\beta-1\) como <b>"caras e coroas imaginárias"</b> que você já carregava antes do experimento. Uma \(\text{Beta}(2,2)\) equivale a começar com \(1\) cara e \(1\) coroa imaginárias. Quando chegam \(7\) caras e \(3\) coroas reais, basta somar tudo (\(1+7=8\) caras e \(1+3=4\) coroas, que dão os parâmetros \(9\) e \(5\)). Quando priori e posteriori pertencem à mesma família, dizemos que a priori é <b>conjugada</b> da verossimilhança.</p>
        </div>

        <div class="viz" data-viz="posterior" data-params='{"alfa": 2, "beta": 2, "n": 10, "sucessos": 7}'></div>
        <p>Mexa nos controles acima para sentir a atualização acontecendo: com poucos dados a posteriori fica próxima da priori; aumentando \(n\), os dados dominam e a curva se estreita em torno da proporção observada.</p>

        <div class="atencao"><p><b>Pegadinha:</b> a posteriori não "joga fora" a priori, nem a priori "manda" para sempre. A posteriori é sempre um compromisso entre as duas. Uma priori muito concentrada (como se você já tivesse visto 100 caras e 100 coroas imaginárias) vai exigir muitos dados novos para mudar de ideia.</p></div>

        <div class="quiz" data-correta="2">
          <p>Priori \(\text{Beta}(1,1)\) (uniforme: zero caras e zero coroas imaginárias). Você observa 3 caras em 4 lançamentos. Qual a posteriori?</p>
          <ol><li>\(\text{Beta}(3,1)\)</li><li>\(\text{Beta}(4,2)\)</li><li>\(\text{Beta}(3,4)\)</li></ol>
          <div class="explica">Temos \(s=3\) caras e \(n-s=4-3=1\) coroa. Somando aos parâmetros da priori: \(\alpha+s=1+3=4\) e \(\beta+n-s=1+1=2\). Logo \(\text{Beta}(4,2)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>No mundo bayesiano, nossa incerteza sobre \(\Theta\) é uma distribuição atualizada pelos dados.</li>
          <li>Posteriori \(\propto\) verossimilhança \(\times\) priori: o \(\propto\) evita calcular integrais difíceis — basta reconhecer a família da curva.</li>
          <li>Conjugação Beta-binomial: \(\text{Beta}(\alpha,\beta)\) + \(s\) sucessos em \(n\) tentativas \(\to\) \(\text{Beta}(\alpha+s,\;\beta+n-s)\), somando dados reais às pseudo-contagens.</li>
        </ul></div>
      `,
    },
    {
      id: '9-2',
      titulo: 'Estimativa MAP: o valor mais provável depois dos dados',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_2_MAP_estimation.php',
      html: String.raw`
        <p>A posteriori nos dá uma curva inteira — toda a nossa incerteza atualizada sobre \(\Theta\). Mas muitas vezes precisamos responder com <b>um único número</b>: "afinal, qual é a probabilidade de cara?" ou "o bit enviado foi 0 ou 1?". A escolha mais intuitiva é apontar para o lugar onde a posteriori é mais alta.</p>

        <div class="ideia"><p><b>Ideia central:</b> o estimador <b>MAP</b> (<i>maximum a posteriori</i>, ou máximo a posteriori) escolhe o valor de \(\theta\) que fica no <b>pico</b> (moda) da distribuição posteriori.</p></div>

        <div class="formula">\[ \hat\theta_{\text{MAP}}=\arg\max_\theta f_{\Theta\mid X}(\theta\mid x)=\arg\max_\theta\; f_{X\mid\Theta}(x\mid\theta)\,f_\Theta(\theta) \]</div>
        <p><b>Lendo a notação \(\arg\max_\theta\):</b> leia isso como <i>"o valor de \(\theta\) que faz a função atingir o máximo"</i>. Atenção: não queremos a altura do pico, e sim a <b>posição \(\theta\)</b> no eixo horizontal onde o pico acontece! E por que podemos ignorar o denominador \(f_X(x)\)? Porque dividir uma curva por uma constante positiva só achata ou estica a altura, mas nunca muda o lugar onde está o pico. (Se \(\Theta\) for discreta, basta maximizar \(P(x\mid\theta)P(\theta)\)).</p>

        <div class="exemplo"><h4>Exemplo 1: moda da Beta</h4>
          <p>Na seção anterior chegamos à posteriori \(\text{Beta}(9,5)\). Para qualquer \(\text{Beta}(a,b)\) com \(a,b\gt 1\), o pico fica na moda \(\frac{a-1}{a+b-2}\). Logo:</p>
          \[ \hat\theta_{\text{MAP}}=\frac{9-1}{9+5-2}=\frac{8}{12}\approx 0{,}667. \]
          <p>Repare na metáfora das pseudo-contagens funcionando de novo: \(a-1=8\) caras (7 reais + 1 imaginária) divididas por \(a+b-2=12\) lançamentos (10 reais + 2 imaginários) dá exatamente \(8/12\).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: sinal binário no ruído (passo a passo!)</h4>
          <p>Um transmissor envia um bit \(\Theta\in\{0,1\}\), mas o bit "1" é mais raro: \(P(\Theta=1)=0{,}2\) e \(P(\Theta=0)=0{,}8\). O canal adiciona ruído normal \(W\sim N(0,1)\), então o receptor observa \(X=\Theta+W\). Assim, dado \(\Theta=0\), temos \(X\sim N(0,1)\); dado \(\Theta=1\), temos \(X\sim N(1,1)\).</p>
          <p>O MAP compara \(P(\Theta=1)f(x\mid\Theta=1)\) com \(P(\Theta=0)f(x\mid\Theta=0)\) e escolhe o maior. Vamos decidir \(\hat\Theta=1\) quando:</p>
          \[ 0{,}2\cdot\frac{1}{\sqrt{2\pi}}e^{-(x-1)^2/2}\;\gt\;0{,}8\cdot\frac{1}{\sqrt{2\pi}}e^{-x^2/2}. \]
          <p>Vamos abrir a álgebra com calma, passo a passo:</p>
          <ol>
            <li><b>Corte o fator comum \(\frac{1}{\sqrt{2\pi}}\) e divida os dois lados por \(0{,}2\):</b> como \(0{,}8/0{,}2=4\), ficamos com
              \[ e^{-(x-1)^2/2}\;\gt\;4\,e^{-x^2/2}. \]
            </li>
            <li><b>Aplique o logaritmo natural \(\ln\) nos dois lados</b> (como \(\ln\) é crescente, o sinal \(\gt\) não muda; lembre que \(\ln(a\cdot b)=\ln a+\ln b\) e \(\ln(e^u)=u\)):
              \[ -\frac{(x-1)^2}{2}\;\gt\;\ln 4-\frac{x^2}{2}. \]
            </li>
            <li><b>Expanda o quadrado \((x-1)^2=x^2-2x+1\):</b>
              \[ -\frac{x^2}{2}+x-\frac{1}{2}\;\gt\;\ln 4-\frac{x^2}{2}. \]
            </li>
            <li><b>Cancele o termo \(-\frac{x^2}{2}\) dos dois lados!</b> A conta fica super limpa:
              \[ x-\frac{1}{2}\;\gt\;\ln 4\;\Longleftrightarrow\; x\;\gt\;0{,}5+1{,}386=1{,}886. \]
            </li>
          </ol>
          <p><b>Intuição:</b> se 0 e 1 tivessem a mesma priori (\(50\%\) cada), o limiar seria exatamente o ponto médio \(0{,}5\). Como o "1" é quatro vezes mais raro que o "0", o limiar sobe para \(1{,}886\): você só aposta no evento raro quando o sinal observado é realmente convincente.</p>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 600 240" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="40" y1="190" x2="560" y2="190" stroke="currentColor" stroke-width="1"/><line x1="262.9" y1="20" x2="262.9" y2="190" stroke="currentColor" stroke-width="0.5" opacity="0.4"/><path d="M40 188.2 L44.3 187.9 L48.7 187.5 L53 187 L57.3 186.5 L61.7 185.9 L66 185.2 L70.3 184.4 L74.7 183.6 L79 182.5 L83.3 181.4 L87.7 180.1 L92 178.7 L96.3 177.1 L100.7 175.3 L105 173.3 L109.3 171.1 L113.7 168.8 L118 166.2 L122.3 163.3 L126.7 160.3 L131 157 L135.3 153.4 L139.7 149.7 L144 145.6 L148.3 141.4 L152.7 136.9 L157 132.2 L161.3 127.3 L165.7 122.2 L170 116.9 L174.3 111.5 L178.7 106 L183 100.5 L187.3 94.8 L191.7 89.2 L196 83.6 L200.3 78 L204.7 72.6 L209 67.3 L213.3 62.2 L217.7 57.4 L222 52.8 L226.3 48.6 L230.7 44.7 L235 41.3 L239.3 38.2 L243.7 35.7 L248 33.6 L252.3 32 L256.7 31 L261 30.5 L265.3 30.5 L269.7 31.1 L274 32.2 L278.3 33.8 L282.7 36 L287 38.6 L291.3 41.7 L295.7 45.3 L300 49.2 L304.3 53.5 L308.7 58.1 L313 62.9 L317.3 68 L321.7 73.4 L326 78.8 L330.3 84.4 L334.7 90 L339 95.6 L343.3 101.3 L347.7 106.8 L352 112.3 L356.3 117.7 L360.7 122.9 L365 128 L369.3 132.9 L373.7 137.5 L378 142 L382.3 146.2 L386.7 150.2 L391 154 L395.3 157.5 L399.7 160.7 L404 163.8 L408.3 166.5 L412.7 169.1 L417 171.5 L421.3 173.6 L425.7 175.5 L430 177.3 L434.3 178.9 L438.7 180.3 L443 181.6 L447.3 182.7 L451.7 183.7 L456 184.6 L460.3 185.3 L464.7 186 L469 186.6 L473.3 187.1 L477.7 187.6 L482 187.9 L486.3 188.3 L490.7 188.6 L495 188.8 L499.3 189 L503.7 189.2 L508 189.3 L512.3 189.4 L516.7 189.5 L521 189.6 L525.3 189.7 L529.7 189.7 L534 189.8 L538.3 189.8 L542.7 189.9 L547 189.9 L551.3 189.9 L555.7 189.9 L560 189.9 " fill="none" stroke="var(--c1)" stroke-width="2.5"/><path d="M40 190 L44.3 190 L48.7 190 L53 190 L57.3 190 L61.7 190 L66 189.9 L70.3 189.9 L74.7 189.9 L79 189.9 L83.3 189.9 L87.7 189.9 L92 189.8 L96.3 189.8 L100.7 189.7 L105 189.7 L109.3 189.6 L113.7 189.6 L118 189.5 L122.3 189.4 L126.7 189.3 L131 189.2 L135.3 189 L139.7 188.8 L144 188.6 L148.3 188.4 L152.7 188.2 L157 187.9 L161.3 187.6 L165.7 187.2 L170 186.8 L174.3 186.4 L178.7 185.9 L183 185.4 L187.3 184.8 L191.7 184.1 L196 183.4 L200.3 182.7 L204.7 181.9 L209 181 L213.3 180.1 L217.7 179.1 L222 178 L226.3 176.9 L230.7 175.7 L235 174.5 L239.3 173.2 L243.7 171.9 L248 170.6 L252.3 169.2 L256.7 167.8 L261 166.4 L265.3 165 L269.7 163.6 L274 162.2 L278.3 160.8 L282.7 159.5 L287 158.2 L291.3 157 L295.7 155.9 L300 154.8 L304.3 153.8 L308.7 152.9 L313 152.2 L317.3 151.5 L321.7 151 L326 150.6 L330.3 150.3 L334.7 150.1 L339 150.1 L343.3 150.2 L347.7 150.5 L352 150.9 L356.3 151.4 L360.7 152.1 L365 152.8 L369.3 153.7 L373.7 154.6 L378 155.7 L382.3 156.8 L386.7 158.1 L391 159.3 L395.3 160.6 L399.7 162 L404 163.4 L408.3 164.8 L412.7 166.2 L417 167.6 L421.3 169 L425.7 170.4 L430 171.7 L434.3 173 L438.7 174.3 L443 175.5 L447.3 176.7 L451.7 177.8 L456 178.9 L460.3 179.9 L464.7 180.9 L469 181.7 L473.3 182.6 L477.7 183.3 L482 184 L486.3 184.7 L490.7 185.3 L495 185.8 L499.3 186.3 L503.7 186.8 L508 187.2 L512.3 187.5 L516.7 187.8 L521 188.1 L525.3 188.4 L529.7 188.6 L534 188.8 L538.3 189 L542.7 189.1 L547 189.3 L551.3 189.4 L555.7 189.5 L560 189.6 " fill="none" stroke="var(--c2)" stroke-width="2.5"/><line x1="403" y1="20" x2="403" y2="190" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><text x="114.3" y="206" text-anchor="middle" font-size="12" fill="currentColor" >-2</text><text x="262.9" y="206" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="337.1" y="206" text-anchor="middle" font-size="12" fill="currentColor" >1</text><text x="411.4" y="206" text-anchor="middle" font-size="12" fill="currentColor" >2</text><text x="485.7" y="206" text-anchor="middle" font-size="12" fill="currentColor" >3</text><text x="409" y="32" text-anchor="start" font-size="12" fill="currentColor" >limiar x = 1,886</text><text x="121.7" y="86" text-anchor="middle" font-size="12" fill="var(--c1)">0,8 · f(x|Θ=0)</text><text x="485.7" y="140" text-anchor="middle" font-size="12" fill="var(--c2)">0,2 · f(x|Θ=1)</text><text x="560" y="222" text-anchor="end" font-size="12" fill="currentColor" >x observado</text></svg><figcaption>Curvas ponderadas pela priori. O MAP escolhe, em cada x, a curva mais alta. Elas se cruzam em x = 1,886.</figcaption></figure>

        <p>Quando \(\Theta\) é discreta (como escolher entre os bits 0 e 1), o MAP tem um bônus especial: ele é a regra de decisão que <b>minimiza a probabilidade de erro</b>. Afinal, para qualquer valor observado \(x\), apostar sempre na opção mais provável é a melhor estratégia possível.</p>

        <div class="quiz" data-correta="1">
          <p>No exemplo 2, se \(P(\Theta=1)=0{,}5\) (priori igual para 0 e 1), o limiar do MAP seria:</p>
          <ol><li>\(0{,}5\), o ponto médio entre 0 e 1</li><li>\(1{,}886\), igual ao anterior</li><li>\(0\)</li></ol>
          <div class="explica">Com priori igual (\(0{,}5\) e \(0{,}5\)), a razão dá \(0{,}5/0{,}5=1\), e \(\ln 1=0\). Então \(x-\tfrac12\gt 0\), ou seja, \(x\gt 0{,}5\).</div>
        </div>

        <div class="sintese"><ul>
          <li>MAP = posição (\(\arg\max_\theta\)) do pico da posteriori = ponto que maximiza verossimilhança \(\times\) priori.</li>
          <li>Para \(\text{Beta}(a, b)\) com \(a,b\gt 1\), a moda é \((a-1)/(a+b-2)\).</li>
          <li>Para \(\Theta\) discreta, o MAP minimiza a chance de erro; uma priori desigual desloca o limiar contra o evento raro.</li>
        </ul></div>
      `,
    },
    {
      id: '9-3',
      titulo: 'MAP versus máxima verossimilhança',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_3_comparison_to_ML_estimation.php',
      html: String.raw`
        <p>Você lança uma moeda 3 vezes e saem 3 caras. O estimador de máxima verossimilhança (EMV, do Capítulo 8) olha só para esses dados e dispara: "a probabilidade de cara é \(100\%\)!". Você apostaria tudo que a próxima jogada também será cara? Provavelmente não. A priori é exatamente o "freio de bom senso" que segura essa empolgação com amostras pequenas.</p>

        <div class="ideia"><p><b>Ideia central:</b> o <b>EMV</b> escolhe o \(\theta\) que maximiza apenas a verossimilhança (só os dados falam). O <b>MAP</b> maximiza verossimilhança <b>vezes</b> priori (os dados conversam com o conhecimento prévio). Com priori plana (constante), os dois dão exatamente a mesma resposta.</p></div>

        <div class="formula">\[ \hat\theta_{\text{EMV}}=\arg\max_\theta \ln f(x\mid\theta)\qquad \hat\theta_{\text{MAP}}=\arg\max_\theta \big[\ln f(x\mid\theta)+\ln f(\theta)\big] \]</div>
        <p>Usando o logaritmo (que transforma produto em soma sem mudar o lugar do máximo), a comparação fica cristalina: o MAP é literalmente o EMV somado a um <b>termo de penalização</b> \(\ln f(\theta)\). Valores de \(\theta\) que a priori considera improváveis têm \(f(\theta)\) pequeno e \(\ln f(\theta)\) bem negativo — ou seja, recebem uma "multa" que puxa a estimativa de volta para regiões plausíveis.</p>
        <p>Se você já ouviu falar de <b>regularização</b> em aprendizado de máquina (como Ridge ou Lasso), é exatamente isso: regularizar um modelo equivale a colocar uma priori sobre os parâmetros e usar MAP em vez de EMV!</p>

        <div class="exemplo"><h4>Exemplo: 3 caras em 3 lançamentos</h4>
          <p>Observamos \(s=3\) caras em \(n=3\) lançamentos. Vamos comparar as três estimativas:</p>
          <ul>
            <li><b>EMV (sem priori):</b> \(\hat\theta_{\text{EMV}}=s/n=3/3=1\) (crava \(100\%\) de chance de cara).</li>
            <li><b>MAP com priori \(\text{Beta}(2,2)\):</b> a posteriori é \(\text{Beta}(2+3,\,2+0)=\text{Beta}(5,2)\). O pico fica em
              \[ \hat\theta_{\text{MAP}}=\frac{5-1}{5+2-2}=\frac{4}{5}=0{,}8. \]
              O "freio" da priori (1 cara e 1 coroa imaginárias) segura a estimativa em \(0{,}8\) em vez de ir até \(1\).
            </li>
            <li><b>MAP com priori uniforme \(\text{Beta}(1,1)\):</b> como \(f(\theta)=1\) é constante (nenhuma preferência inicial), a posteriori é \(\text{Beta}(4,1)\) e o MAP dá \(\frac{4-1}{4+1-2}=1\) — idêntico ao EMV!</li>
          </ul>
        </div>

        <div class="viz" data-viz="posterior" data-params='{"alfa": 2, "beta": 2, "n": 3, "sucessos": 3}'></div>

        <p>E se a moeda continuar dando só caras? O EMV fica travado em \(1\) desde o começo; já o MAP começa cauteloso e vai se rendendo aos dados conforme a evidência se acumula:</p>
        <table>
          <tr><th>Dados observados</th><th>EMV</th><th>Posteriori (priori Beta(2,2))</th><th>MAP</th></tr>
          <tr><td>3 caras em 3</td><td>1</td><td>Beta(5, 2)</td><td>0,800</td></tr>
          <tr><td>10 caras em 10</td><td>1</td><td>Beta(12, 2)</td><td>0,917</td></tr>
          <tr><td>30 caras em 30</td><td>1</td><td>Beta(32, 2)</td><td>0,969</td></tr>
        </table>

        <div class="atencao"><p><b>Pegadinha:</b> "bayesiano" não é sinônimo automático de "melhor". Com poucos dados, a priori tem grande influência — se ela for forte e muito errada, vai puxar sua estimativa para o lugar errado. Com muitos dados, porém, a verossimilhança domina e MAP e EMV ficam praticamente iguais.</p></div>

        <div class="quiz" data-correta="3">
          <p>Quando o MAP e o EMV coincidem exatamente?</p>
          <ol><li>Sempre que \(n\) é par</li><li>Nunca</li><li>Quando a priori é constante em \(\theta\) (plana)</li></ol>
          <div class="explica">Se \(f(\theta)\) é constante em todo o domínio, \(\ln f(\theta)\) é apenas um número fixo somado à função: ele sobe ou desce o gráfico inteiro, mas não muda o ponto \(\theta\) onde ocorre o máximo.</div>
        </div>

        <div class="sintese"><ul>
          <li>EMV maximiza só \(\ln f(x\mid\theta)\); MAP maximiza \(\ln f(x\mid\theta)+\ln f(\theta)\).</li>
          <li>Priori plana (constante) \(\implies\) MAP = EMV.</li>
          <li>Com poucos dados a priori evita conclusões extremas; com muitos dados ela perde peso e os dois métodos convergem.</li>
        </ul></div>
      `,
    },
    {
      id: '9-4',
      titulo: 'Esperança condicional: o estimador MMSE',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_4_conditional_expectation_MMSE.php',
      html: String.raw`
        <p>O MAP escolhe o <b>pico</b> (a moda) da curva posteriori. Mas pense numa curva bem assimétrica, com uma cauda longa para um dos lados: o pico só enxerga o ponto mais alto e ignora completamente todo o peso espalhado na cauda.</p>
        <p>Existe outra forma muito natural de resumir a curva em um único número: imagine recortar a curva da posteriori em papelão e tentar equilibrá-la na ponta do dedo. O <b>ponto de equilíbrio</b> (o centro de massa, ou média) leva em conta a curva inteira, inclusive as caudas!</p>

        <div class="ideia"><p><b>Ideia central:</b> enquanto o <b>MAP</b> escolhe o <b>pico</b> (moda) da posteriori, o estimador <b>MMSE</b> (<i>minimum mean squared error</i>, ou erro quadrático médio mínimo) escolhe o <b>ponto de equilíbrio</b> (média) da posteriori:</p></div>
        <div class="formula">\[ \hat\Theta_M(x)=E[\Theta\mid X=x]=\int \theta\, f_{\Theta\mid X}(\theta\mid x)\,d\theta \]</div>
        <p>(No caso discreto, a integral vira uma soma \(\sum \theta\,P(\Theta=\theta\mid X=x)\).) Como o nome já adianta, escolher a média da posteriori é a estratégia que minimiza o erro médio ao quadrado — e na próxima seção vamos provar o porquê em duas linhas!</p>

        <div class="exemplo"><h4>Exemplo 1: a moeda de novo (pico vs ponto de equilíbrio)</h4>
          <p>Para a moeda com posteriori \(\text{Beta}(9,5)\), a média de uma \(\text{Beta}(a,b)\) é \(\frac{a}{a+b}\). Então:</p>
          \[ \hat\Theta_M(x)=E[\Theta\mid x]=\frac{9}{9+5}=\frac{9}{14}\approx 0{,}643\qquad\text{(enquanto o MAP era }\tfrac{8}{12}\approx 0{,}667\text{)}. \]
          <p>Por que o MMSE deu um pouco menor que o MAP? Porque a curva \(\text{Beta}(9,5)\) tem uma cauda um pouco mais comprida para a esquerda, puxando o centro de massa ligeiramente abaixo do pico.</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: priori normal, ruído normal (e a ideia de precisão!)</h4>
          <p>Suponha que queremos medir uma grandeza \(\Theta\) cuja priori é \(\Theta\sim N(\mu_0,\tau^2)\) com \(\mu_0=0\) e \(\tau^2=4\). Nosso sensor mede \(X=\Theta+W\), onde o ruído \(W\sim N(0,\sigma^2)\) é independente de \(\Theta\) e tem variância \(\sigma^2=1\). Você olha o visor e lê \(x=3\).</p>
          <p>Antes de jogar qualquer fórmula, pense na noção de <b>precisão</b>: variância mede "espalhamento/ruído". O inverso dela, \(\frac{1}{\text{variância}}\), mede <b>precisão</b> (confiabilidade)! Quem tem menos ruído tem mais precisão e merece receber mais peso na hora de combinar as informações:</p>
          <ul>
            <li><b>Precisão da priori:</b> \(1/\tau^2 = 1/4 = 0{,}25\) (mais espalhada, menos confiável).</li>
            <li><b>Precisão da medição:</b> \(1/\sigma^2 = 1/1 = 1{,}00\) (menos ruído, 4 vezes mais precisa que a priori!).</li>
          </ul>
          <p>No modelo Normal-Normal, a posteriori também é normal (outra dupla conjugada!), e acontece algo lindo: <b>as precisões simplesmente se somam!</b></p>
          <ul>
            <li><b>Precisão da posteriori:</b> \(\frac{1}{\tau^2}+\frac{1}{\sigma^2}=0{,}25+1=1{,}25\), logo a nova variância é \(\text{Var}(\Theta\mid x)=\frac{1}{1{,}25}=0{,}8\).</li>
            <li><b>Peso do dado \(x\):</b> é a fração da precisão total que veio do sensor:
              \[ w=\frac{1/\sigma^2}{1/\tau^2+1/\sigma^2}=\frac{\tau^2}{\tau^2+\sigma^2}=\frac{4}{4+1}=0{,}8. \]
            </li>
          </ul>
          <p>Juntando tudo em forma compacta:</p>
          \[ E[\Theta\mid x]=w\,x+(1-w)\,\mu_0=\mu_0+w(x-\mu_0),\qquad \text{Var}(\Theta\mid x)=\frac{\tau^2\sigma^2}{\tau^2+\sigma^2}=0{,}8. \]
          <p>Para \(x=3\): \(E[\Theta\mid x]=0{,}8\cdot 3+0{,}2\cdot 0=2{,}4\). A estimativa é uma <b>média ponderada</b> entre o dado (\(3\)) e a priori (\(0\)), puxada muito mais para o dado porque o sensor tem 4 vezes mais precisão que a priori. E a nova variância (\(0{,}8\)) é menor tanto que a da priori (\(4\)) quanto que a do ruído (\(1\)): combinar duas fontes de informação sempre reduz a incerteza!</p>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 600 250" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="40" y1="190" x2="560" y2="190" stroke="currentColor" stroke-width="1"/><path d="M40 189.3 L44.3 189.1 L48.7 189 L53 188.8 L57.3 188.6 L61.7 188.3 L66 188.1 L70.3 187.7 L74.7 187.4 L79 187 L83.3 186.5 L87.7 186 L92 185.4 L96.3 184.7 L100.7 184 L105 183.2 L109.3 182.3 L113.7 181.3 L118 180.3 L122.3 179.1 L126.7 177.9 L131 176.5 L135.3 175.1 L139.7 173.5 L144 171.9 L148.3 170.1 L152.7 168.3 L157 166.4 L161.3 164.4 L165.7 162.3 L170 160.1 L174.3 157.9 L178.7 155.7 L183 153.4 L187.3 151.1 L191.7 148.8 L196 146.5 L200.3 144.2 L204.7 142 L209 139.9 L213.3 137.8 L217.7 135.8 L222 133.9 L226.3 132.2 L230.7 130.6 L235 129.2 L239.3 128 L243.7 126.9 L248 126.1 L252.3 125.4 L256.7 125 L261 124.8 L265.3 124.8 L269.7 125.1 L274 125.5 L278.3 126.2 L282.7 127.1 L287 128.1 L291.3 129.4 L295.7 130.8 L300 132.5 L304.3 134.2 L308.7 136.1 L313 138.1 L317.3 140.2 L321.7 142.3 L326 144.6 L330.3 146.8 L334.7 149.1 L339 151.4 L343.3 153.7 L347.7 156 L352 158.3 L356.3 160.5 L360.7 162.6 L365 164.7 L369.3 166.7 L373.7 168.6 L378 170.4 L382.3 172.1 L386.7 173.7 L391 175.3 L395.3 176.7 L399.7 178 L404 179.3 L408.3 180.4 L412.7 181.5 L417 182.4 L421.3 183.3 L425.7 184.1 L430 184.8 L434.3 185.5 L438.7 186 L443 186.6 L447.3 187 L451.7 187.4 L456 187.8 L460.3 188.1 L464.7 188.4 L469 188.6 L473.3 188.8 L477.7 189 L482 189.2 L486.3 189.3 L490.7 189.4 L495 189.5 L499.3 189.6 L503.7 189.7 L508 189.7 L512.3 189.8 L516.7 189.8 L521 189.8 L525.3 189.9 L529.7 189.9 L534 189.9 L538.3 189.9 L542.7 189.9 L547 190 L551.3 190 L555.7 190 L560 190 " fill="none" stroke="var(--c1)" stroke-width="2.5"/><path d="M40 190 L44.3 190 L48.7 190 L53 190 L57.3 190 L61.7 190 L66 190 L70.3 190 L74.7 190 L79 190 L83.3 190 L87.7 190 L92 190 L96.3 190 L100.7 190 L105 190 L109.3 190 L113.7 190 L118 190 L122.3 190 L126.7 190 L131 190 L135.3 190 L139.7 190 L144 190 L148.3 190 L152.7 190 L157 190 L161.3 190 L165.7 190 L170 190 L174.3 190 L178.7 190 L183 190 L187.3 190 L191.7 190 L196 190 L200.3 190 L204.7 190 L209 190 L213.3 190 L217.7 190 L222 190 L226.3 190 L230.7 189.9 L235 189.9 L239.3 189.8 L243.7 189.7 L248 189.6 L252.3 189.4 L256.7 189.1 L261 188.8 L265.3 188.2 L269.7 187.5 L274 186.6 L278.3 185.4 L282.7 183.8 L287 181.8 L291.3 179.2 L295.7 176.1 L300 172.3 L304.3 167.9 L308.7 162.6 L313 156.6 L317.3 149.7 L321.7 142.2 L326 134 L330.3 125.2 L334.7 116.2 L339 106.9 L343.3 97.8 L347.7 89.1 L352 81.1 L356.3 74 L360.7 68.1 L365 63.6 L369.3 60.7 L373.7 59.6 L378 60.2 L382.3 62.6 L386.7 66.6 L391 72.1 L395.3 78.9 L399.7 86.7 L404 95.3 L408.3 104.3 L412.7 113.5 L417 122.7 L421.3 131.5 L425.7 139.9 L430 147.7 L434.3 154.7 L438.7 161 L443 166.4 L447.3 171.1 L451.7 175.1 L456 178.4 L460.3 181.1 L464.7 183.2 L469 184.9 L473.3 186.3 L477.7 187.3 L482 188.1 L486.3 188.6 L490.7 189 L495 189.3 L499.3 189.5 L503.7 189.7 L508 189.8 L512.3 189.9 L516.7 189.9 L521 189.9 L525.3 190 L529.7 190 L534 190 L538.3 190 L542.7 190 L547 190 L551.3 190 L555.7 190 L560 190 " fill="none" stroke="var(--c3)" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M40 190 L44.3 190 L48.7 190 L53 190 L57.3 190 L61.7 190 L66 190 L70.3 190 L74.7 190 L79 190 L83.3 190 L87.7 190 L92 190 L96.3 190 L100.7 190 L105 190 L109.3 190 L113.7 190 L118 190 L122.3 190 L126.7 190 L131 190 L135.3 190 L139.7 190 L144 190 L148.3 190 L152.7 190 L157 190 L161.3 190 L165.7 190 L170 190 L174.3 190 L178.7 190 L183 190 L187.3 190 L191.7 190 L196 190 L200.3 190 L204.7 190 L209 190 L213.3 190 L217.7 190 L222 189.9 L226.3 189.9 L230.7 189.8 L235 189.7 L239.3 189.5 L243.7 189.3 L248 188.9 L252.3 188.4 L256.7 187.6 L261 186.6 L265.3 185.1 L269.7 183.2 L274 180.7 L278.3 177.5 L282.7 173.5 L287 168.5 L291.3 162.5 L295.7 155.4 L300 147.2 L304.3 137.9 L308.7 127.7 L313 116.8 L317.3 105.4 L321.7 93.9 L326 82.6 L330.3 72.1 L334.7 62.7 L339 54.9 L343.3 49.1 L347.7 45.4 L352 44.2 L356.3 45.4 L360.7 49.1 L365 54.9 L369.3 62.7 L373.7 72.1 L378 82.6 L382.3 93.9 L386.7 105.4 L391 116.8 L395.3 127.7 L399.7 137.9 L404 147.2 L408.3 155.4 L412.7 162.5 L417 168.5 L421.3 173.5 L425.7 177.5 L430 180.7 L434.3 183.2 L438.7 185.1 L443 186.6 L447.3 187.6 L451.7 188.4 L456 188.9 L460.3 189.3 L464.7 189.5 L469 189.7 L473.3 189.8 L477.7 189.9 L482 189.9 L486.3 190 L490.7 190 L495 190 L499.3 190 L503.7 190 L508 190 L512.3 190 L516.7 190 L521 190 L525.3 190 L529.7 190 L534 190 L538.3 190 L542.7 190 L547 190 L551.3 190 L555.7 190 L560 190 " fill="none" stroke="var(--c2)" stroke-width="3"/><text x="114.3" y="206" text-anchor="middle" font-size="12" fill="currentColor" >-4</text><text x="188.6" y="206" text-anchor="middle" font-size="12" fill="currentColor" >-2</text><text x="262.9" y="206" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="337.1" y="206" text-anchor="middle" font-size="12" fill="currentColor" >2</text><text x="411.4" y="206" text-anchor="middle" font-size="12" fill="currentColor" >4</text><text x="485.7" y="206" text-anchor="middle" font-size="12" fill="currentColor" >6</text><line x1="352" y1="190" x2="352" y2="44.2" stroke="var(--c2)" stroke-width="1.5"/><text x="129.1" y="157.3" text-anchor="middle" font-size="12" fill="var(--c1)">priori N(0; 4)</text><text x="456" y="85.4" text-anchor="start" font-size="12" fill="var(--c3)">verossimilhança (x = 3)</text><text x="360" y="28.5" text-anchor="start" font-size="12" fill="var(--c2)">posteriori: média 2,4</text><text x="560" y="224" text-anchor="end" font-size="12" fill="currentColor" >θ</text></svg><figcaption>A posteriori (cheia) fica entre a priori e a verossimilhança, mais perto da mais estreita, e é mais estreita que as duas.</figcaption></figure>

        <div class="atencao"><p><b>Pegadinha:</b> quando a posteriori é simétrica e tem um só pico (como na normal), o pico e o ponto de equilíbrio coincidem: <b>MAP = MMSE</b>. Já em curvas assimétricas (como muitas Betas), os dois dão valores diferentes.</p></div>

        <div class="quiz" data-correta="2">
          <p>No exemplo 2, se o ruído tivesse variância 16 (muito maior que a da priori, 4), a estimativa se aproximaria mais de:</p>
          <ol><li>O dado \(x=3\)</li><li>A média da priori (0)</li><li>Nenhum dos dois</li></ol>
          <div class="explica">Com \(\sigma^2=16\), a precisão do sensor (\(1/16\)) é quatro vezes menor que a da priori (\(1/4\)). Assim \(w=4/(4+16)=0{,}2\): \(80\%\) do peso vai para a priori. Dado muito ruidoso inspira pouca confiança!</div>
        </div>

        <div class="sintese"><ul>
          <li>MAP = pico (moda) da posteriori; MMSE = ponto de equilíbrio (média) \(E[\Theta\mid X=x]\).</li>
          <li>Normal-normal: média ponderada entre dado e priori, com pesos proporcionais à <b>precisão</b> (\(1/\text{variância}\)).</li>
          <li>Posteriori simétrica e unimodal \(\implies\) MAP = MMSE.</li>
        </ul></div>
      `,
    },
    {
      id: '9-5',
      titulo: 'Erro quadrático médio e a ortogonalidade',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_5_mean_squared_error_MSE.php',
      html: String.raw`
        <p>Como saber se um estimador é "bom"? Precisamos de uma régua para medir o erro. A régua mais famosa é o <b>erro quadrático médio (EQM)</b>: elevamos o erro ao quadrado para que erros para cima e para baixo não se cancelem (e para punir mais severamente erros grandes) e tiramos a média de tudo.</p>

        <div class="formula">\[ \text{EQM}=E\big[(\Theta-\hat\Theta)^2\big] \]</div>

        <div class="ideia"><p><b>Ideia central:</b> entre <i>todos</i> os estimadores possíveis \(g(X)\) — lineares ou não —, o de menor EQM é a esperança condicional \(\hat\Theta_M=E[\Theta\mid X]\). E o EQM mínimo é exatamente a média da variância que ainda <b>sobra</b> na posteriori.</p></div>

        <p><b>Por que \(E[\Theta\mid X]\) ganha de todo mundo?</b> A prova cabe em 2 passos limpos! Fixe a observação \(X=x\) e chame a média da posteriori de \(m=E[\Theta\mid x]\). Queremos escolher um palpite \(c\) que torne \(E[(\Theta-c)^2\mid x]\) o menor possível:</p>
        <ol>
          <li><b>Some e subtraia \(m\) lá dentro e abra o quadrado:</b> escreva \(\Theta-c=(\Theta-m)+(m-c)\), então
            \[ (\Theta-c)^2=(\Theta-m)^2+2(\Theta-m)(m-c)+(m-c)^2. \]
          </li>
          <li><b>Tire a esperança condicional dado \(x\):</b> como \(m\) e \(c\) são números fixos (dado \(x\)), eles saem para fora da esperança. O termo do meio fica \(2(m-c)\,E[\Theta-m\mid x]=2(m-c)\cdot(m-m)=0\) e desaparece! Sobra apenas:
            \[ E[(\Theta-c)^2\mid x]=\underbrace{E[(\Theta-m)^2\mid x]}_{\text{Var}(\Theta\mid x)}+(m-c)^2. \]
          </li>
        </ol>
        <p>Olhe para o resultado: \(\text{Var}(\Theta\mid x)\) não depende da sua escolha \(c\), e \((m-c)^2\) é sempre \(\ge 0\). O único jeito de zerar essa parcela extra é escolher \(c=m=E[\Theta\mid x]\)! Tirando a média sobre todos os possíveis \(X\), o menor EQM possível é \(\text{EQM}_{\min}=E\big[\text{Var}(\Theta\mid X)\big]\).</p>

        <p><b>O Princípio da Ortogonalidade.</b> Chame o erro de estimação de \(\tilde\Theta=\Theta-\hat\Theta_M\). Esse erro tem duas propriedades notáveis:</p>
        <ul>
          <li><b>Média zero:</b> \(E[\tilde\Theta]=0\) — em média, o estimador não erra "para cima" nem "para baixo".</li>
          <li><b>Ortogonalidade:</b> \(E[\tilde\Theta\,g(X)]=0\) para <i>qualquer</i> função \(g(X)\) dos dados. Em português direto: <b>se o erro ainda tivesse alguma correlação com qualquer função dos dados \(X\), isso significaria que deixamos informação útil na mesa e poderíamos melhorar o palpite!</b> No estimador ótimo, toda a informação útil de \(X\) já foi espremida — o erro \(\tilde\Theta\) é puro resto imprevisível.</li>
        </ul>
        <p>Por que o nome "ortogonal"? Na geometria, dois vetores perpendiculares (ortogonais) têm produto interno zero e obedecem ao teorema de Pitágoras. Aqui acontece a mesma mágica: como o palpite \(\hat\Theta_M\) e o erro \(\tilde\Theta\) não têm correlação nenhuma, vale o <b>"Pitágoras das variâncias"</b>:</p>
        <div class="formula">\[ \text{Var}(\Theta)=\text{Var}(\hat\Theta_M)+E[\tilde\Theta^2] \]</div>
        <p>Ou seja: a incerteza total que você tinha no começo (\(\text{Var}(\Theta)\)) se divide em duas fatias que não se sobrepõem — a parte que os dados explicaram (\(\text{Var}(\hat\Theta_M)\)) mais o erro que ainda restou (\(\text{EQM}\)).</p>

        <div class="exemplo"><h4>Exemplo: quanto a observação ajuda?</h4>
          <p>Seja \(\Theta\sim N(0,1)\) e \(X=\Theta+W\), com ruído independente \(W\sim N(0,1)\). Pela fórmula da seção 9.4 (com \(\tau^2=1\) e \(\sigma^2=1\)), o peso é \(w=\frac{1}{1+1}=\frac12\) e a variância posterior é \(\frac{1\cdot 1}{1+1}=\frac12\), logo \(\Theta\mid x\sim N(x/2,\,1/2)\).</p>
          <ul>
            <li><b>Sem olhar \(X\):</b> o melhor palpite é \(0\) e o EQM é \(\text{Var}(\Theta)=1\).</li>
            <li><b>Olhando \(X\):</b> o estimador é \(\hat\Theta_M=X/2\) e o EQM cai pela metade, para \(1/2=0{,}5\).</li>
          </ul>
          <p>Conferindo o "Pitágoras": como \(\text{Var}(X)=\text{Var}(\Theta)+\text{Var}(W)=1+1=2\), temos \(\text{Var}(\hat\Theta_M)=\text{Var}(X/2)=\tfrac{1}{4}\cdot 2=0{,}5\). Somando: \(0{,}5+0{,}5=1=\text{Var}(\Theta)\). ✓</p>
        </div>

        <figure class="diagrama"><svg viewBox="0 0 600 150" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><text x="40" y="22" text-anchor="start" font-size="12" fill="currentColor" >Var(Θ) = 1 (incerteza antes de observar)</text><rect x="40" y="32" width="520" height="34" fill="none" stroke="currentColor"/><rect x="40" y="86" width="260" height="34" fill="var(--c2)" opacity="0.75"/><rect x="300" y="86" width="260" height="34" fill="var(--c1)" opacity="0.75"/><text x="170" y="108" text-anchor="middle" font-size="12" fill="#fff">Var(Θ̂) = 0,5: o que X explica</text><text x="430" y="108" text-anchor="middle" font-size="12" fill="#fff">EQM = 0,5: o que sobra</text><text x="300" y="142" text-anchor="middle" font-size="12" fill="currentColor" >Var(Θ) = Var(Θ̂_M) + EQM</text></svg><figcaption>A variância inicial se divide em "parte explicada pelos dados" e "erro que sobra".</figcaption></figure>

        <div class="quiz" data-correta="3">
          <p>Se o EQM do estimador MMSE for igual a \(\text{Var}(\Theta)\), o que isso diz sobre \(X\)?</p>
          <ol><li>\(X\) é perfeito</li><li>O estimador está errado</li><li>\(X\) não ajuda a estimar \(\Theta\) (\(\hat\Theta_M\) é constante)</li></ol>
          <div class="explica">Pelo "Pitágoras das variâncias", \(\text{Var}(\Theta)=\text{Var}(\hat\Theta_M)+\text{EQM}\). Se \(\text{EQM}=\text{Var}(\Theta)\), então \(\text{Var}(\hat\Theta_M)=0\): o estimador não muda com \(X\), ou seja, os dados não trouxeram informação útil.</div>
        </div>

        <div class="sintese"><ul>
          <li>EQM mínimo \(=E[\text{Var}(\Theta\mid X)]\), atingido pela esperança condicional \(E[\Theta\mid X]\).</li>
          <li>Ortogonalidade (\(E[\tilde\Theta\,g(X)]=0\)): no estimador ótimo, o erro é puro resto imprevisível — não sobrou informação útil em \(X\).</li>
          <li>"Pitágoras das variâncias": \(\text{Var}(\Theta)=\text{Var}(\hat\Theta_M)+\text{EQM}\).</li>
        </ul></div>
      `,
    },
    {
      id: '9-6',
      titulo: 'MMSE linear: quando só temos médias e correlações',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_6_linear_MMSE_estimat_of_random_vars.php',
      html: String.raw`
        <p>A esperança condicional \(E[\Theta\mid X]\) é imbatível, mas tem um preço: para calculá-la, você precisa conhecer a distribuição conjunta inteira de \((X,\Theta)\). Na prática, muitas vezes só conhecemos cinco resumos básicos: as duas médias, os dois desvios-padrão e a correlação. Dá para fazer uma ótima estimativa mesmo assim — basta nos restringirmos a estimadores que sejam <b>retas</b>, da forma \(aX+b\).</p>

        <div class="ideia"><p><b>Ideia central:</b> entre todos os estimadores lineares \(aX+b\), o de menor EQM (o <b>MMSE linear</b>) só precisa de \(\mu_X,\;\mu_\Theta,\;\sigma_X,\;\sigma_\Theta\) e da correlação \(\rho\).</p></div>

        <div class="formula">\[ \hat\Theta_L=\mu_\Theta+\rho\,\frac{\sigma_\Theta}{\sigma_X}\,(X-\mu_X)=\mu_\Theta+\frac{\text{Cov}(X,\Theta)}{\text{Var}(X)}(X-\mu_X),\qquad \text{EQM}_L=(1-\rho^2)\,\text{Var}(\Theta) \]</div>
        <p>Em vez de decorar essa fórmula, leia cada pedaço dela como uma receita intuitiva:</p>
        <ul>
          <li><b>\(\mu_\Theta\):</b> comece pelo palpite padrão (o valor médio de \(\Theta\) antes de ver \(X\)).</li>
          <li><b>\(\dfrac{X-\mu_X}{\sigma_X}\):</b> veja quantos desvios-padrão o dado \(X\) ficou acima (ou abaixo) da média dele.</li>
          <li><b>\(\times\,\rho\):</b> multiplique pela correlação \(\rho\) — ela diz que fração desse desvio realmente "se transfere" para \(\Theta\). Se \(\rho=0\), você não sai de \(\mu_\Theta\).</li>
          <li><b>\(\times\,\sigma_\Theta\):</b> converta esse ajuste de volta para a escala (e unidade) de \(\Theta\)!</li>
        </ul>
        <p>(A segunda forma da fórmula é idêntica: basta substituir \(\rho=\frac{\text{Cov}(X,\Theta)}{\sigma_X\sigma_\Theta}\).) Já o erro \(\text{EQM}_L=(1-\rho^2)\,\text{Var}(\Theta)\) diz que a reta explica uma fração \(\rho^2\) da variância original de \(\Theta\); se \(|\rho|=1\), o erro zera.</p>

        <div class="exemplo"><h4>Exemplo: peso e altura (lendo peça por peça)</h4>
          <p>Seja \(X\) a altura em cm (\(\mu_X=170\), \(\sigma_X=10\)) e \(\Theta\) o peso em kg (\(\mu_\Theta=70\), \(\sigma_\Theta=12\)), com correlação \(\rho=0{,}6\). Qual o peso estimado para alguém com \(180\text{ cm}\)?</p>
          <ul>
            <li><b>1.</b> Comece no peso médio: \(70\text{ kg}\).</li>
            <li><b>2.</b> A pessoa tem \(180-170=10\text{ cm}\) acima da média, isto é, \(\frac{10}{10}=+1\) desvio-padrão de altura.</li>
            <li><b>3.</b> Multiplique pela correlação: \(0{,}6\cdot(+1)=+0{,}6\) desvios-padrão esperados de peso.</li>
            <li><b>4.</b> Converta para kg multiplicando por \(\sigma_\Theta=12\): \(0{,}6\cdot 12=+7{,}2\text{ kg}\).</li>
          </ul>
          \[ \hat\Theta_L=70+0{,}6\cdot\frac{12}{10}\,(180-170)=70+7{,}2=77{,}2\ \text{kg}. \]
          <p>E o erro? \(\text{EQM}_L=(1-0{,}6^2)\cdot 12^2=(1-0{,}36)\cdot 144=92{,}16\ \text{kg}^2\). Tirando a raiz, o desvio típico do erro cai de \(12\text{ kg}\) (sem olhar a altura) para \(\sqrt{92{,}16}\approx 9{,}6\text{ kg}\).</p>
        </div>

        <div class="viz" data-viz="dispersao" data-params='{"rho": 0.8}'></div>
        <p>A reta que atravessa o "miolo" da nuvem de pontos é \(\hat\Theta_L\). Quanto maior \(|\rho|\), mais estreita fica a nuvem e menor é o erro: com \(\rho=0{,}8\), a reta explica \(\rho^2=64\%\) da variância e sobram apenas \(1-\rho^2=36\%\).</p>

        <div class="atencao"><p><b>Pegadinha:</b> o estimador linear só enxerga relação <i>em linha reta</i>. Imagine \(X\sim U(-1,1)\) e \(\Theta=X^2\). Aqui \(X\) determina \(\Theta\) com \(100\%\) de certeza! Mas, por simetria, a metade negativa e a positiva se cancelam: \(\text{Cov}(X,X^2)=E[X^3]=0\). Para o estimador linear, parece que \(\rho=0\): a melhor reta é horizontal (\(\hat\Theta_L=E[X^2]=1/3\)), com \(\text{EQM}_L=\text{Var}(X^2)=4/45\approx 0{,}089\). Já o MMSE geral (não linear) enxerga a parábola \(\hat\Theta_M=X^2\) e tem \(\text{EQM}=0\).</p></div>

        <figure class="diagrama"><svg viewBox="0 0 460 260" role="img" style="width:100%;max-width:460px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="40" y1="194.2" x2="420" y2="194.2" stroke="currentColor" stroke-width="1"/><line x1="230" y1="20" x2="230" y2="210" stroke="currentColor" stroke-width="0.5" opacity="0.5"/><path d="M40 35.8 L43.2 41.1 L46.3 46.2 L49.5 51.3 L52.7 56.2 L55.8 61.1 L59 65.9 L62.2 70.6 L65.3 75.2 L68.5 79.8 L71.7 84.2 L74.8 88.6 L78 92.8 L81.2 97 L84.3 101.1 L87.5 105.1 L90.7 109 L93.8 112.8 L97 116.6 L100.2 120.2 L103.3 123.8 L106.5 127.3 L109.7 130.7 L112.8 134 L116 137.2 L119.2 140.3 L122.3 143.3 L125.5 146.3 L128.7 149.1 L131.8 151.9 L135 154.6 L138.2 157.2 L141.3 159.7 L144.5 162.1 L147.7 164.4 L150.8 166.7 L154 168.8 L157.2 170.9 L160.3 172.9 L163.5 174.8 L166.7 176.6 L169.8 178.3 L173 179.9 L176.2 181.5 L179.3 182.9 L182.5 184.3 L185.7 185.5 L188.8 186.7 L192 187.8 L195.2 188.8 L198.3 189.8 L201.5 190.6 L204.7 191.4 L207.8 192 L211 192.6 L214.2 193.1 L217.3 193.5 L220.5 193.8 L223.7 194 L226.8 194.1 L230 194.2 L233.2 194.1 L236.3 194 L239.5 193.8 L242.7 193.5 L245.8 193.1 L249 192.6 L252.2 192 L255.3 191.4 L258.5 190.6 L261.7 189.8 L264.8 188.8 L268 187.8 L271.2 186.7 L274.3 185.5 L277.5 184.3 L280.7 182.9 L283.8 181.5 L287 179.9 L290.2 178.3 L293.3 176.6 L296.5 174.8 L299.7 172.9 L302.8 170.9 L306 168.8 L309.2 166.7 L312.3 164.4 L315.5 162.1 L318.7 159.7 L321.8 157.2 L325 154.6 L328.2 151.9 L331.3 149.1 L334.5 146.3 L337.7 143.3 L340.8 140.3 L344 137.2 L347.2 134 L350.3 130.7 L353.5 127.3 L356.7 123.8 L359.8 120.2 L363 116.6 L366.2 112.8 L369.3 109 L372.5 105.1 L375.7 101.1 L378.8 97 L382 92.8 L385.2 88.6 L388.3 84.2 L391.5 79.8 L394.7 75.2 L397.8 70.6 L401 65.9 L404.2 61.1 L407.3 56.2 L410.5 51.3 L413.7 46.2 L416.8 41.1 L420 35.8 " fill="none" stroke="var(--c2)" stroke-width="3"/><line x1="40" y1="141.4" x2="420" y2="141.4" stroke="var(--c1)" stroke-width="2.5" stroke-dasharray="6 4"/><text x="40" y="228" text-anchor="middle" font-size="12" fill="currentColor" >−1</text><text x="230" y="228" text-anchor="middle" font-size="12" fill="currentColor" >0</text><text x="420" y="228" text-anchor="middle" font-size="12" fill="currentColor" >1</text><text x="428" y="145.4" text-anchor="start" font-size="12" fill="var(--c1)">melhor reta: 1/3</text><text x="347.8" y="43.8" text-anchor="start" font-size="12" fill="var(--c2)">MMSE: Θ̂ = x²</text><text x="230" y="248" text-anchor="middle" font-size="12" fill="currentColor" >x observado</text></svg><figcaption>Dependência perfeita, correlação zero: a reta (tracejada) é inútil, a parábola acerta tudo.</figcaption></figure>

        <p>E uma boa notícia: quando \(X\) e \(\Theta\) são <b>conjuntamente normais</b>, a esperança condicional \(E[\Theta\mid X]\) já é uma reta exata — ou seja, no mundo normal, <b>MMSE linear = MMSE geral</b>, sem perder nada!</p>

        <div class="quiz" data-correta="2">
          <p>Se \(\rho=0{,}6\), o EQM do estimador linear é que fração de \(\text{Var}(\Theta)\)?</p>
          <ol><li>\(0{,}36\)</li><li>\(0{,}64\)</li><li>\(0{,}60\)</li></ol>
          <div class="explica">A fórmula é \(\text{EQM}_L=(1-\rho^2)\,\text{Var}(\Theta)\). Como \(\rho^2=0{,}36\), sobra \(1-0{,}36=0{,}64\) (64% da variância original).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\hat\Theta_L=\mu_\Theta+\rho\,\frac{\sigma_\Theta}{\sigma_X}(X-\mu_X)=\mu_\Theta+\frac{\text{Cov}(X,\Theta)}{\text{Var}(X)}(X-\mu_X)\); \(\text{EQM}_L=(1-\rho^2)\,\text{Var}(\Theta)\).</li>
          <li>Usa apenas médias, variâncias e correlação (não precisa da distribuição inteira).</li>
          <li>Correlação zero não garante independência: a reta pode falhar quando a relação é curva.</li>
          <li>Conjuntamente normais \(\implies\) MMSE linear = MMSE geral.</li>
        </ul></div>
      `,
    },
    {
      id: '9-7',
      titulo: 'Várias observações: o MMSE linear com vetores',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_7_estimation_for_random_vectors.php',
      html: String.raw`
        <p>Um termômetro é ruidoso. Dois termômetros ajudam. Dez ajudam mais ainda. Como combinar várias leituras ao mesmo tempo da melhor maneira linear, e quanto cada medição reduz o erro?</p>

        <div class="ideia"><p><b>Ideia central:</b> com várias observações agrupadas num vetor \(\mathbf{X}=(X_1,\dots,X_n)^T\), o estimador linear ótimo segue a mesmíssima receita da seção 9.6 — só trocamos números por vetores e matrizes de covariância.</p></div>

        <div class="formula">\[ \hat\Theta_L=\mu_\Theta+\mathbf{C}_{\Theta X}\,\mathbf{C}_X^{-1}\,(\mathbf{X}-\boldsymbol\mu_X),\qquad \text{EQM}_L=\text{Var}(\Theta)-\mathbf{C}_{\Theta X}\,\mathbf{C}_X^{-1}\,\mathbf{C}_{X\Theta} \]</div>
        <p>Compare com a seção anterior: lá tínhamos \(\text{Cov}(\Theta,X)\cdot[\text{Var}(X)]^{-1}\). Aqui, \(\mathbf{C}_{\Theta X}\) é o vetor-linha com as covariâncias \(\text{Cov}(\Theta,X_i)\), \(\mathbf{C}_{X\Theta}=\mathbf{C}_{\Theta X}^T\) é a mesma lista em coluna, e \(\mathbf{C}_X\) é a matriz de covariância entre as próprias observações.</p>
        <p><b>Mas por que aparece a matriz inversa \(\mathbf{C}_X^{-1}\)?</b> Pense assim: se dois sensores medem coisas parecidas (ou a mesma grandeza \(\Theta\)), eles são correlacionados e repetem parte da mesma informação. Se você desse peso cheio para cada um sem descontar essa sobreposição, acabaria <b>contando o mesmo dado duas vezes</b>! A matriz \(\mathbf{C}_X\) registra tanto o ruído de cada sensor (na diagonal) quanto a sobreposição entre eles (fora da diagonal). Multiplicar por \(\mathbf{C}_X^{-1}\) <b>desconta essa redundância</b> para entregar o peso justo a cada leitura — e, de quebra, garante a ortogonalidade do erro com todo \(X_i\).</p>

        <div class="exemplo"><h4>Exemplo: duas medições da mesma grandeza (passo a passo!)</h4>
          <p>Suponha que \(\Theta\) tem média \(\mu_\Theta=0\) e variância \(\text{Var}(\Theta)=4\). Fazemos duas medições: \(X_1=\Theta+W_1\) e \(X_2=\Theta+W_2\), com ruídos independentes de média 0 e variância 2 cada (e independentes de \(\Theta\)).</p>
          <ol>
            <li><b>Montar \(\mathbf{C}_X\) e \(\mathbf{C}_{\Theta X}\):</b>
              <ul>
                <li>Na diagonal de \(\mathbf{C}_X\): \(\text{Var}(X_1)=\text{Var}(\Theta)+\text{Var}(W_1)=4+2=6\) (idem para \(X_2\)).</li>
                <li>Fora da diagonal: \(\text{Cov}(X_1,X_2)=\text{Cov}(\Theta+W_1,\Theta+W_2)=\text{Var}(\Theta)=4\) (os ruídos são independentes, então só o \(\Theta\) compartilhado cria covariância!).</li>
                <li>Covariância com \(\Theta\): \(\text{Cov}(\Theta,X_i)=\text{Cov}(\Theta,\Theta+W_i)=4\).</li>
              </ul>
              Logo, \(\mathbf{C}_X=\begin{pmatrix}6&4\\4&6\end{pmatrix}\) e \(\mathbf{C}_{\Theta X}=(4\;\;4)\).
            </li>
            <li><b>Inverter a matriz \(2\times 2\) passo a passo:</b> lembre a regra prática para inverter \(\begin{pmatrix}a&b\\c&d\end{pmatrix}\): calcule o determinante \(\det=ad-bc\), troque \(a\) com \(d\) na diagonal principal e inverta os sinais de \(b\) e \(c\):
              \[ \det(\mathbf{C}_X)=6\cdot 6-4\cdot 4=36-16=20\;\implies\;\mathbf{C}_X^{-1}=\frac{1}{20}\begin{pmatrix}6&-4\\-4&6\end{pmatrix}. \]
            </li>
            <li><b>Calcular os pesos \(\mathbf{w}^T=\mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}\):</b>
              \[ \mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}=\frac{1}{20}\,(4\;\;4)\begin{pmatrix}6&-4\\-4&6\end{pmatrix}=\frac{1}{20}\big(4\cdot 6+4\cdot(-4),\;\;4\cdot(-4)+4\cdot 6\big)=\frac{1}{20}(8,\;8)=(0{,}4\;\;0{,}4). \]
              Portanto, o estimador é \(\hat\Theta_L=0{,}4\,X_1+0{,}4\,X_2=0{,}4\,(X_1+X_2)\).
            </li>
            <li><b>Calcular o EQM:</b>
              \[ \text{EQM}_L=4-(0{,}4\;\;0{,}4)\begin{pmatrix}4\\4\end{pmatrix}=4-(1{,}6+1{,}6)=0{,}8. \]
            </li>
          </ol>
          <p><b>Interpretação:</b> sem nenhuma medição o EQM era \(4\). Com 1 medição só, cairia para \(4-16/6\approx 1{,}33\). Com 2 medições, caiu para \(0{,}80\). Repare também que \(0{,}4(X_1+X_2)=0{,}8\cdot\bar X\): o estimador pega a <b>média das leituras</b> (\(\bar X\)) e a "encolhe" ligeiramente em direção à média da priori (\(0\)).</p>
        </div>

        <p>Com \(n\) medições desse tipo, a conta fecha na fórmula limpa \(\text{EQM}_n=\dfrac{4\cdot 2}{4n+2}=\dfrac{8}{4n+2}\): o erro despenca nas primeiras medições e depois cai com ganho decrescente.</p>
        <figure class="diagrama"><svg viewBox="0 0 600 230" role="img" style="width:100%;max-width:600px;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="inherit"><line x1="50" y1="170" x2="550" y2="170" stroke="currentColor" stroke-width="1"/><line x1="50" y1="20" x2="50" y2="170" stroke="currentColor" stroke-width="1"/><rect x="66.7" y="27.1" width="50" height="142.9" fill="var(--c1)" opacity="0.8"/><text x="91.7" y="22.1" text-anchor="middle" font-size="12" fill="currentColor" >4,00</text><text x="91.7" y="186" text-anchor="middle" font-size="12" fill="currentColor" >só priori</text><rect x="150" y="122.4" width="50" height="47.6" fill="var(--c2)" opacity="0.8"/><text x="175" y="117.4" text-anchor="middle" font-size="12" fill="currentColor" >1,33</text><text x="175" y="186" text-anchor="middle" font-size="12" fill="currentColor" >1</text><rect x="233.3" y="141.4" width="50" height="28.6" fill="var(--c2)" opacity="0.8"/><text x="258.3" y="136.4" text-anchor="middle" font-size="12" fill="currentColor" >0,80</text><text x="258.3" y="186" text-anchor="middle" font-size="12" fill="currentColor" >2</text><rect x="316.7" y="149.6" width="50" height="20.4" fill="var(--c2)" opacity="0.8"/><text x="341.7" y="144.6" text-anchor="middle" font-size="12" fill="currentColor" >0,57</text><text x="341.7" y="186" text-anchor="middle" font-size="12" fill="currentColor" >3</text><rect x="400" y="154.1" width="50" height="15.9" fill="var(--c2)" opacity="0.8"/><text x="425" y="149.1" text-anchor="middle" font-size="12" fill="currentColor" >0,44</text><text x="425" y="186" text-anchor="middle" font-size="12" fill="currentColor" >4</text><rect x="483.3" y="157" width="50" height="13" fill="var(--c2)" opacity="0.8"/><text x="508.3" y="152" text-anchor="middle" font-size="12" fill="currentColor" >0,36</text><text x="508.3" y="186" text-anchor="middle" font-size="12" fill="currentColor" >5</text><text x="300" y="206" text-anchor="middle" font-size="12" fill="currentColor" >número n de medições</text><text x="42" y="28" text-anchor="end" font-size="12" fill="currentColor" >EQM</text></svg><figcaption>EQM em função do número de medições (variância da priori 4, ruído 2 por medição).</figcaption></figure>

        <p>Conferindo no computador (em Python, <code>np.linalg.solve</code> resolve \(\mathbf{C}_X\mathbf{w}=\mathbf{C}_{X\Theta}\) sem nem precisar inverter na mão — rode e mude os números):</p>
        <pre class="python">import numpy as np
CX = np.array([[6., 4.], [4., 6.]])   # covariância de (X1, X2)
CTX = np.array([4., 4.])              # Cov(Theta, X1) e Cov(Theta, X2)
w = np.linalg.solve(CX, CTX)          # pesos do estimador linear
eqm = 4 - CTX @ w
print("pesos:", w, " EQM:", eqm)</pre>

        <div class="quiz" data-correta="1">
          <p>Qual é o limite do EQM quando o número de medições \(n\to\infty\) no exemplo?</p>
          <ol><li>Zero: com infinitas medições conhecemos \(\Theta\) exatamente</li><li>\(0{,}8\)</li><li>\(\text{Var}(\Theta)=4\)</li></ol>
          <div class="explica">Como \(\text{EQM}_n=8/(4n+2)\), quando \(n\to\infty\) o denominador explode e o EQM tende a \(0\). O ruído é independente entre medições, então a média acaba cancelando o ruído.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\hat\Theta_L=\mu_\Theta+\mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}(\mathbf{X}-\boldsymbol\mu_X)\) e \(\text{EQM}_L=\text{Var}(\Theta)-\mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}\mathbf{C}_{X\Theta}\).</li>
          <li>A inversa \(\mathbf{C}_X^{-1}\) desconta a correlação/redundância entre observações para não contar a mesma informação duas vezes.</li>
          <li>Mais medições independentes reduzem o EQM, mas cada nova medição ajuda um pouco menos que a anterior.</li>
        </ul></div>
      `,
    },
    {
      id: '9-8',
      titulo: 'Teste de hipóteses bayesiano',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_8_bayesian_hypothesis_testing.php',
      html: String.raw`
        <p>O exame deu positivo. Você está doente? Aqui não queremos estimar um número contínuo, e sim fazer uma <b>escolha</b> entre duas hipóteses: \(H_0\) (saudável) ou \(H_1\) (doente). No Capítulo 8, o teste clássico não atribuía probabilidade às hipóteses. No mundo bayesiano, fazemos exatamente isso: calculamos \(P(H_0\mid x)\) e \(P(H_1\mid x)\) e decidimos levando em conta o <b>custo</b> de cada erro.</p>

        <div class="ideia"><p><b>Ideia central:</b> calcule as probabilidades posteriores \(P(H_0\mid x)\) e \(P(H_1\mid x)\) e escolha a decisão que gera o <b>menor custo esperado</b>. Quando os dois tipos de erro custam igual, basta escolher a hipótese mais provável (que é exatamente o MAP!).</p></div>

        <div class="formula">\[ P(H_1\mid x)=\frac{f(x\mid H_1)P(H_1)}{f(x\mid H_1)P(H_1)+f(x\mid H_0)P(H_0)} \]</div>

        <p><b>Como entram os custos na conta?</b> Existem duas maneiras de errar:</p>
        <ul>
          <li><b>Falso alarme (custo \(c_{fa}\)):</b> decidir \(H_1\) quando a verdade é \(H_0\). Se você escolhe \(H_1\), só erra se \(H_0\) for verdade — logo, o custo esperado dessa decisão é \(P(H_0\mid x)\cdot c_{fa}\).</li>
          <li><b>Perda / falso negativo (custo \(c_p\)):</b> decidir \(H_0\) quando a verdade é \(H_1\). Se você escolhe \(H_0\), só erra se \(H_1\) for verdade — logo, o custo esperado dessa decisão é \(P(H_1\mid x)\cdot c_p\).</li>
        </ul>
        <p>Queremos o menor custo esperado! Portanto, decidimos \(H_1\) quando \(P(H_0\mid x)\,c_{fa}\lt P(H_1\mid x)\,c_p\). Reorganizando os termos (e usando a regra de Bayes):</p>
        <div class="formula">\[ \text{decida }H_1\iff \frac{P(H_1\mid x)}{P(H_0\mid x)}\gt\frac{c_{fa}}{c_p}\iff \frac{f(x\mid H_1)}{f(x\mid H_0)}\gt\frac{c_{fa}}{c_p}\cdot\frac{P(H_0)}{P(H_1)} \]</div>
        <p>Olhe que elegante: do lado esquerdo fica a <b>razão de verossimilhanças</b> \(f(x\mid H_1)/f(x\mid H_0)\) (o que os dados dizem). Custos e probabilidades a priori só ajustam o <b>limiar</b> do lado direito!</p>

        <div class="exemplo"><h4>Exemplo: teste diagnóstico com e sem custos</h4>
          <p>Uma doença rara afeta \(1\%\) da população (\(P(H_1)=0{,}01\), \(P(H_0)=0{,}99\)). Um exame tem sensibilidade \(90\%\) (\(P(+\mid H_1)=0{,}90\)) e especificidade \(95\%\) (logo, a taxa de falso positivo em saudáveis é \(P(+\mid H_0)=1-0{,}95=0{,}05\)). O exame deu positivo:</p>
          \[ P(H_1\mid +)=\frac{0{,}90\cdot 0{,}01}{0{,}90\cdot 0{,}01+0{,}05\cdot 0{,}99}=\frac{0{,}009}{0{,}0585}\approx 15{,}4\%\qquad\big(\text{e }P(H_0\mid +)\approx 84{,}6\%\big). \]
          <ul>
            <li><b>Se os dois erros custam igual (\(c_p=c_{fa}=1\)):</b> o MAP olha para \(15{,}4\%\) contra \(84{,}6\%\) e decide \(H_0\) (saudável), mesmo com o teste positivo!</li>
            <li><b>Se deixar passar a doença custa 20 vezes mais que um susto (\(c_p=20\), \(c_{fa}=1\)):</b>
              <ul>
                <li>Custo esperado de mandar para casa (\(H_0\)): \(0{,}154\cdot 20=3{,}08\).</li>
                <li>Custo esperado de investigar (\(H_1\)): \(0{,}846\cdot 1=0{,}846\).</li>
              </ul>
              Como \(0{,}846\lt 3{,}08\), agora decidimos \(H_1\) (fazer exame confirmatório)! A probabilidade da doença não mudou, mas a decisão certa mudou porque o erro de deixar passar custa muito mais caro.
            </li>
          </ul>
        </div>

        <div class="viz" data-viz="bayes" data-params='{"prevalencia": 0.01, "sensibilidade": 0.9, "especificidade": 0.95}'></div>
        <p>Em 1.000 pessoas, cerca de 9 doentes dão positivo e cerca de 50 saudáveis dão falso positivo. Por isso, entre os positivos, a maioria é falso alarme.</p>

        <p><b>Qual é a probabilidade total de erro da regra MAP?</b> Vamos calcular para o sinal binário da seção 9.2 (onde o limiar foi \(1{,}886\)): erramos se o bit for \(0\) e o sinal passar de \(1{,}886\) (sob \(\Theta=0\), \(X\sim N(0,1)\)), ou se o bit for \(1\) e o sinal ficar abaixo de \(1{,}886\) (sob \(\Theta=1\), \(X\sim N(1,1)\), então padronizando temos \(1{,}886-1=0{,}886\)). Pela lei da probabilidade total:</p>
        \[ P(\text{erro})=0{,}8\,[1-\Phi(1{,}886)]+0{,}2\,\Phi(0{,}886)\approx 0{,}8\cdot 0{,}030+0{,}2\cdot 0{,}812\approx 0{,}186. \]
        <p>Repare que chutar "0" de olhos fechados já erraria apenas \(0{,}20\): como o sinal é fraco perto do ruído e o "1" é raro, observar \(X\) reduz o erro só um pouquinho (de \(20\%\) para \(18{,}6\%\)).</p>

        <div class="quiz" data-correta="2">
          <p>Se perder um doente (\(c_p\)) custa muito mais que um falso alarme (\(c_{fa}\)), o limiar \(c_{fa}/c_p\) fica:</p>
          <ol><li>Grande: exige evidência forte para dizer \(H_1\)</li><li>Pequeno: basta uma evidência modesta para dizer \(H_1\)</li><li>Igual a 1 sempre</li></ol>
          <div class="explica">Um \(c_p\) grande no denominador faz \(c_{fa}/c_p\) ficar pequeno: assim fica fácil cruzar o limiar e decidir \(H_1\) (alarmar/investigar), porque deixar passar um doente custa caro demais.</div>
        </div>

        <div class="sintese"><ul>
          <li>Calcule as posteriores \(P(H_0\mid x)\) e \(P(H_1\mid x)\) e escolha a decisão de menor custo esperado.</li>
          <li>Custos iguais \(\implies\) regra MAP; custos desiguais só deslocam o limiar da razão de verossimilhanças.</li>
          <li>Uma priori baixa para \(H_1\) pode manter \(H_0\) mais provável mesmo após evidência positiva, mas custos altos de perda podem inverter a decisão.</li>
        </ul></div>
      `,
    },
    {
      id: '9-9',
      titulo: 'Intervalos de credibilidade',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_9_bayesian_interval_estimation.php',
      html: String.raw`
        <p>Responder apenas "0,64" esconde quanta incerteza ainda temos. Será que a moeda está entre \(0{,}62\) e \(0{,}66\), ou entre \(0{,}40\) e \(0{,}85\)? Para comunicar essa margem de dúvida, construímos uma faixa de valores plausíveis.</p>
        <p>Lembra do alerta rigoroso do Capítulo 8, de que num intervalo de confiança você <i>não</i> pode dizer "há 95% de probabilidade de o parâmetro estar neste intervalo"? Pois no mundo bayesiano, <b>aqui SIM você pode dizer exatamente isso!</b></p>

        <div class="ideia"><p><b>Ideia central:</b> um <b>intervalo de credibilidade</b> de nível \(1-\alpha\) é uma faixa \([a,b]\) que concentra \(1-\alpha\) da área sob a curva posteriori:</p></div>
        <div class="formula">\[ P(a\le\Theta\le b\mid X=x)=1-\alpha \]</div>
        <p>Como a posteriori já é uma distribuição de probabilidade sobre \(\Theta\), achar \([a,b]\) é super direto: basta escolher quantis! A forma mais comum é o <b>intervalo simétrico em probabilidade</b> (caudas iguais), que deixa \(\alpha/2\) de probabilidade de fora à esquerda e \(\alpha/2\) à direita. (Outra opção é o intervalo de maior densidade — HPD —, que escolhe a faixa mais curta possível que ainda soma \(1-\alpha\) de área.)</p>

        <div class="exemplo"><h4>Exemplo 1: a moeda (posteriori Beta)</h4>
          <p>Para a nossa posteriori \(\text{Beta}(9,5)\), queremos um intervalo de credibilidade de \(90\%\) (\(\alpha=0{,}10\), logo \(5\%\) em cada cauda). Os quantis \(5\%\) e \(95\%\) da \(\text{Beta}(9,5)\) são \(0{,}427\) e \(0{,}834\). Portanto, o intervalo de credibilidade de \(90\%\) é \([0{,}43;\,0{,}83]\).</p>
          <p><b>Leitura direta:</b> dados os \(7\) caras em \(10\) lançamentos e nossa priori \(\text{Beta}(2,2)\), há \(90\%\) de probabilidade de \(\Theta\) estar entre \(0{,}43\) e \(0{,}83\). E ainda podemos responder perguntas diretas como \(P(\Theta\gt 0{,}5\mid x)\approx 0{,}87\): "há cerca de \(87\%\) de chance de esta moeda favorecer cara".</p>
        </div>

        <pre class="python">from scipy import stats
a, b = 9, 5                                    # posteriori Beta(9, 5)
lo, hi = stats.beta.ppf([0.05, 0.95], a, b)    # quantis 5% e 95%
print("IC 90%:", round(lo, 3), round(hi, 3))
print("P(theta &gt; 0,5) =", round(1 - stats.beta.cdf(0.5, a, b), 3))</pre>

        <div class="exemplo"><h4>Exemplo 2: caso normal (conta na mão!)</h4>
          <p>Na seção 9.4 obtivemos \(\Theta\mid x\sim N(2{,}4;\;0{,}8)\). O desvio-padrão da posteriori é \(\sqrt{0{,}8}\approx 0{,}894\). Como uma normal concentra \(95\%\) da sua área em \(\text{média}\pm 1{,}96\cdot\text{desvio}\), o intervalo de credibilidade de \(95\%\) é:</p>
          \[ 2{,}4\pm 1{,}96\cdot 0{,}894=2{,}4\pm 1{,}75\;\implies\;[0{,}65;\;4{,}15]. \]
        </div>

        <div class="viz" data-viz="posterior" data-params='{"alfa": 2, "beta": 2, "n": 10, "sucessos": 7}'></div>

        <p><b>Intervalo de credibilidade vs. intervalo de confiança (Cap. 8):</b> compare lado a lado para nunca mais confundir os dois!</p>
        <table>
          <tr><th>Aspecto</th><th>Intervalo de confiança (Cap. 8)</th><th>Intervalo de credibilidade (Cap. 9)</th></tr>
          <tr><td>O que é aleatório?</td><td>O <b>intervalo</b> (muda a cada nova amostra); \(\theta\) é fixo.</td><td>O <b>parâmetro \(\Theta\)</b> (nossa incerteza sobre ele); os dados \(x\) estão fixos.</td></tr>
          <tr><td>O que significa "95%"?</td><td>Se repetirmos o experimento muitas vezes, 95% dos intervalos produzidos pelo <i>método</i> conterão \(\theta\).</td><td><b>Há 95% de probabilidade de \(\Theta\) estar neste intervalo</b>, dados \(x\) e a priori escolhida!</td></tr>
          <tr><td>Precisa de priori?</td><td>Não.</td><td>Sim — o resultado depende da priori adotada.</td></tr>
        </table>

        <p>Veja abaixo a simulação clássica do Capítulo 8 (intervalos de confiança saltando a cada amostra em torno de um valor fixo):</p>
        <div class="viz" data-viz="ic" data-params='{"n": 30, "confianca": 0.95}'></div>
        <p>No intervalo de credibilidade, a foto é outra: os dados já estão na mesa, você olha para a curva posteriori de \(\Theta\) e lê diretamente a probabilidade dentro de \([a,b]\). O preço dessa interpretação super natural é explícito: ela sempre vale <b>condicionada à priori escolhida</b>.</p>

        <div class="atencao"><p><b>Pegadinha:</b> a clareza do intervalo de credibilidade não faz milagre se o modelo ou a priori estiverem muito errados. A boa notícia é que, com muitos dados e uma priori razoavelmente aberta (vaga), o intervalo de credibilidade e o intervalo de confiança ficam numericamente quase idênticos!</p></div>

        <div class="quiz" data-correta="3">
          <p>Posteriori \(N(10,4)\) (atenção: o segundo número é a variância!). O intervalo de credibilidade de 95% é aproximadamente:</p>
          <ol><li>\(10\pm 1{,}96\cdot 4\)</li><li>\(10\pm 1{,}96\cdot 4^2\)</li><li>\(10\pm 1{,}96\cdot 2\)</li></ol>
          <div class="explica">Em \(N(10,4)\), a variância é \(\sigma^2=4\), então o desvio-padrão é \(\sigma=\sqrt{4}=2\). Logo o intervalo de 95% é \(10\pm 1{,}96\cdot 2=10\pm 3{,}92\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Intervalo de credibilidade: \(P(a\le\Theta\le b\mid X=x)=1-\alpha\), lido direto da curva posteriori.</li>
          <li>Aqui SIM você pode dizer "há \(1-\alpha\) de probabilidade de \(\Theta\) estar em \([a,b]\)" (dada a priori).</li>
          <li>Confiança (Cap. 8) fala da taxa de acerto do método em repetições; credibilidade (Cap. 9) fala da probabilidade de \(\Theta\) após os dados.</li>
        </ul></div>
      `,
    },
    {
      id: '9-10',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_10_solved_probs.php',
      html: String.raw`
        <p>Tente resolver sozinho primeiro; abra a dica só se travar e use a solução passo a passo para conferir seu raciocínio.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> Priori uniforme \(\text{Beta}(1,1)\) para a probabilidade de cara. Saem 4 caras em 5 lançamentos. Dê a posteriori, o MAP e a média da posteriori.</p>
          <details><summary>Dica</summary><p>Atualize \(\alpha+s\) e \(\beta+n-s\). Depois use moda \(=(a-1)/(a+b-2)\) e média \(=a/(a+b)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Identifique os dados:</b> temos \(\alpha=1\), \(\beta=1\), \(s=4\) caras e \(n-s=5-4=1\) coroa.</li>
              <li><b>Posteriori (conjugação Beta-binomial):</b> somamos sucessos em \(\alpha\) e fracassos em \(\beta\):
                \[ \Theta\mid x\sim\text{Beta}(1+4,\;1+1)=\text{Beta}(5,2). \]
              </li>
              <li><b>MAP (pico/moda):</b> para \(\text{Beta}(a,b)\) com \(a,b\gt 1\):
                \[ \hat\theta_{\text{MAP}}=\frac{a-1}{a+b-2}=\frac{5-1}{5+2-2}=\frac{4}{5}=0{,}8. \]
                (Deu igual ao EMV \(4/5\) justamente porque a priori \(\text{Beta}(1,1)\) é plana!)
              </li>
              <li><b>MMSE (ponto de equilíbrio/média):</b>
                \[ E[\Theta\mid x]=\frac{a}{a+b}=\frac{5}{5+2}=\frac{5}{7}\approx 0{,}714. \]
              </li>
            </ol>
            <p><b>Resposta:</b> posteriori \(\text{Beta}(5, 2)\); MAP \(=0{,}8\); média \(\approx 0{,}714\).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Priori \(\text{Beta}(3,3)\). Em 4 lançamentos, nenhuma cara. Dê a posteriori, o MAP e a média, e compare com o EMV.</p>
          <details><summary>Dica</summary><p>Aqui \(s=0\) caras e \(n-s=4\) coroas. Pense nas pseudo-contagens da \(\text{Beta}(3,3)\): são 2 caras e 2 coroas imaginárias.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Posteriori:</b> com \(\alpha=3\), \(\beta=3\), \(s=0\) e \(n-s=4\):
                \[ \Theta\mid x\sim\text{Beta}(3+0,\;3+4)=\text{Beta}(3,7). \]
              </li>
              <li><b>MAP:</b> \(\hat\theta_{\text{MAP}}=\frac{3-1}{3+7-2}=\frac{2}{8}=0{,}25\).</li>
              <li><b>Média (MMSE):</b> \(E[\Theta\mid x]=\frac{3}{3+7}=\frac{3}{10}=0{,}30\).</li>
              <li><b>Comparação com o EMV:</b> o EMV olha só para a amostra e dá \(\hat\theta_{\text{EMV}}=0/4=0\) — como se fosse impossível sair cara! A priori \(\text{Beta}(3,3)\) (2 caras e 2 coroas imaginárias) funciona como um freio de bom senso e evita essa conclusão extrema.</li>
            </ol>
            <p><b>Resposta:</b> \(\text{Beta}(3, 7)\); MAP \(=0{,}25\); média \(=0{,}3\); EMV \(=0\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>3.</b> Atualização em etapas. Priori \(\text{Beta}(1,1)\). Num lote observam-se 3 sucessos em 10; depois, num segundo lote, 5 sucessos em 10. (a) Use a posteriori do primeiro lote como priori do segundo e dê o resultado final. (b) Compare com analisar os 20 dados de uma vez.</p>
          <details><summary>Dica</summary><p>Em cada lote, some sucessos no primeiro parâmetro e fracassos no segundo.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>(a) Em duas etapas:</b>
                <ul>
                  <li><b>1º lote (3 sucessos e 7 fracassos):</b> partindo de \(\text{Beta}(1,1)\), chegamos a \(\text{Beta}(1+3,\;1+7)=\text{Beta}(4,8)\).</li>
                  <li><b>2º lote (5 sucessos e 5 fracassos):</b> agora \(\text{Beta}(4,8)\) vira nossa nova priori! Atualizando: \(\text{Beta}(4+5,\;8+5)=\text{Beta}(9,13)\).</li>
                </ul>
              </li>
              <li><b>(b) Tudo de uma vez:</b> no total temos \(3+5=8\) sucessos e \(7+5=12\) fracassos em \(20\) tentativas. Partindo de \(\text{Beta}(1,1)\):
                \[ \text{Beta}(1+8,\;1+12)=\text{Beta}(9,13). \]
                Exatamente a mesma distribuição! A média final é \(9/(9+13)=9/22\approx 0{,}409\).
              </li>
            </ol>
            <p><b>Resposta:</b> \(\text{Beta}(9, 13)\) nos dois caminhos; na inferência bayesiana, a posteriori de hoje vira a priori de amanhã, e a ordem dos lotes não muda o resultado.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> \(\Theta\sim N(20,9)\) e \(X=\Theta+W\), \(W\sim N(0,4)\) independente. Observou-se \(x=26\). Calcule a estimativa MMSE, a variância da posteriori e um intervalo de credibilidade de 95%.</p>
          <details><summary>Dica</summary><p>Identifique \(\mu_0=20\), \(\tau^2=9\), \(\sigma^2=4\). Use \(w=\tau^2/(\tau^2+\sigma^2)\), estimativa \(=\mu_0+w(x-\mu_0)\) e variância \(=\tau^2\sigma^2/(\tau^2+\sigma^2)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Peso do dado (via precisões):</b> a priori tem variância \(\tau^2=9\) (precisão \(1/9\)) e o ruído tem variância \(\sigma^2=4\) (precisão \(1/4\), mais preciso!). O peso da observação é:
                \[ w=\frac{\tau^2}{\tau^2+\sigma^2}=\frac{9}{9+4}=\frac{9}{13}\approx 0{,}6923. \]
              </li>
              <li><b>Estimativa MMSE (média da posteriori):</b> partimos de \(\mu_0=20\) e caminhamos \(9/13\) da distância até \(x=26\):
                \[ E[\Theta\mid x]=20+\frac{9}{13}\,(26-20)=20+\frac{54}{13}\approx 24{,}15. \]
              </li>
              <li><b>Variância e desvio-padrão da posteriori:</b>
                \[ \text{Var}(\Theta\mid x)=\frac{\tau^2\sigma^2}{\tau^2+\sigma^2}=\frac{9\cdot 4}{13}=\frac{36}{13}\approx 2{,}77\;\implies\;\text{desvio}=\sqrt{2{,}77}\approx 1{,}664. \]
              </li>
              <li><b>Intervalo de credibilidade de 95%:</b> como a posteriori é normal \(N(24{,}15;\;2{,}77)\), somamos e subtraímos \(1{,}96\) desvios-padrão:
                \[ 24{,}15\pm 1{,}96\cdot 1{,}664=24{,}15\pm 3{,}26\approx [20{,}89;\;27{,}42]. \]
              </li>
            </ol>
            <p><b>Resposta:</b> MMSE \(\approx 24{,}15\); variância \(\approx 2{,}77\); IC 95% \(\approx [20{,}9;\,27{,}4]\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Decidir entre \(H_0: X\sim N(0,1)\) e \(H_1: X\sim N(2,1)\), com \(P(H_1)=0{,}3\) e custos iguais. (a) Ache o limiar do MAP. (b) Calcule a probabilidade de erro (use \(\Phi(1{,}42)\approx 0{,}922\) e \(\Phi(-0{,}58)\approx 0{,}281\)).</p>
          <details><summary>Dica</summary><p>Com custos iguais, decida \(H_1\) quando \(0{,}3\,e^{-(x-2)^2/2}\gt 0{,}7\,e^{-x^2/2}\). Divida por \(0{,}3\), aplique \(\ln\) e expanda \((x-2)^2\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>(a) Limiar do MAP passo a passo:</b> cortando o fator comum \(\frac{1}{\sqrt{2\pi}}\) das duas normais, decidimos \(H_1\) quando
                \[ 0{,}3\,e^{-(x-2)^2/2}\gt 0{,}7\,e^{-x^2/2}. \]
                Dividindo por \(0{,}3\) e aplicando \(\ln\) nos dois lados:
                \[ -\frac{(x-2)^2}{2}\gt \ln\!\left(\frac{0{,}7}{0{,}3}\right)-\frac{x^2}{2}. \]
                Expandindo \((x-2)^2=x^2-4x+4\):
                \[ -\frac{x^2}{2}+2x-2\gt \ln\!\left(\frac{7}{3}\right)-\frac{x^2}{2}. \]
                Cancelando \(-\frac{x^2}{2}\) dos dois lados (e usando \(\ln(7/3)\approx 0{,}847\)):
                \[ 2x-2\gt 0{,}847\;\Longleftrightarrow\; 2x\gt 2{,}847\;\Longleftrightarrow\; x\gt 1{,}424. \]
                (Sem priori o limiar seria o ponto médio \(1{,}0\); como \(H_1\) é mais rara, o limiar sobe para \(1{,}424\).)
              </li>
              <li><b>(b) Probabilidade de erro:</b> há dois jeitos de errar — dizer \(H_1\) quando vale \(H_0\) (\(X\gt 1{,}424\) com \(X\sim N(0,1)\)), ou dizer \(H_0\) quando vale \(H_1\) (\(X\lt 1{,}424\) com \(X\sim N(2,1)\)):
                <ul>
                  <li>Sob \(H_0\): \(P(X\gt 1{,}424\mid H_0)=1-\Phi(1{,}424)\approx 1-0{,}922=0{,}078\).</li>
                  <li>Sob \(H_1\): padronizando \(Z=(X-2)/1\), temos \(P(X\lt 1{,}424\mid H_1)=\Phi(1{,}424-2)=\Phi(-0{,}576)\approx 0{,}281\).</li>
                </ul>
                Ponderando pelas prioris (\(0{,}7\) e \(0{,}3\)):
                \[ P(\text{erro})=0{,}7\cdot 0{,}078+0{,}3\cdot 0{,}281\approx 0{,}055+0{,}084=0{,}139. \]
              </li>
            </ol>
            <p><b>Resposta:</b> limiar \(1{,}424\); erro \(\approx 13{,}9\%\) (bem menor que os \(30\%\) de chutar sempre \(H_0\)).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Sabe-se: \(\mu_X=5\), \(\mu_\Theta=2\), \(\text{Var}(X)=4\), \(\text{Var}(\Theta)=9\), \(\text{Cov}(X,\Theta)=3\). Ache o estimador linear MMSE, a previsão para \(x=7\) e o EQM.</p>
          <details><summary>Dica</summary><p>Inclinação \(=\text{Cov}(X,\Theta)/\text{Var}(X)\); \(\rho=\text{Cov}(X,\Theta)/(\sigma_X\sigma_\Theta)\); \(\text{EQM}=(1-\rho^2)\text{Var}(\Theta)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Estimador linear MMSE:</b> a inclinação da reta é \(\frac{\text{Cov}(X,\Theta)}{\text{Var}(X)}=\frac{3}{4}=0{,}75\). Logo:
                \[ \hat\Theta_L=\mu_\Theta+0{,}75\,(X-\mu_X)=2+0{,}75\,(X-5). \]
              </li>
              <li><b>Previsão para \(x=7\):</b> como \(x=7\) está \(2\) unidades acima de \(\mu_X=5\):
                \[ \hat\Theta_L(7)=2+0{,}75\cdot(7-5)=2+1{,}5=3{,}5. \]
              </li>
              <li><b>Correlação e EQM:</b> os desvios são \(\sigma_X=\sqrt{4}=2\) e \(\sigma_\Theta=\sqrt{9}=3\), logo \(\rho=\frac{3}{2\cdot 3}=0{,}5\). Assim:
                \[ \text{EQM}_L=(1-\rho^2)\,\text{Var}(\Theta)=(1-0{,}25)\cdot 9=6{,}75. \]
                (Conferindo pela outra fórmula: \(\text{Var}(\Theta)-\frac{\text{Cov}^2}{\text{Var}(X)}=9-\frac{9}{4}=6{,}75\). ✓)
              </li>
            </ol>
            <p><b>Resposta:</b> \(\hat\Theta_L=2+0{,}75(X-5)\); previsão \(3{,}5\); EQM \(=6{,}75\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> Exame com prevalência \(2\%\), sensibilidade \(95\%\) e especificidade \(90\%\). Perder um doente custa \(10\) e um falso alarme custa \(1\). Qual a decisão após teste positivo? E após teste negativo?</p>
          <details><summary>Dica</summary><p>Lembre: falso positivo \(=1-\text{especificidade}=0{,}10\) e falso negativo \(=1-\text{sensibilidade}=0{,}05\). Depois compare o custo esperado de dizer \(H_0\) (\(P(H_1\mid\cdot)\cdot 10\)) com o de dizer \(H_1\) (\(P(H_0\mid\cdot)\cdot 1\)).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Após teste positivo (\(+\)):</b>
                <ul>
                  <li>Probabilidade posterior de doença (usando \(P(+\mid H_0)=1-0{,}90=0{,}10\)):
                    \[ P(H_1\mid +)=\frac{0{,}95\cdot 0{,}02}{0{,}95\cdot 0{,}02+0{,}10\cdot 0{,}98}=\frac{0{,}019}{0{,}019+0{,}098}=\frac{0{,}019}{0{,}117}\approx 0{,}162, \]
                    e \(P(H_0\mid +)\approx 1-0{,}162=0{,}838\).
                  </li>
                  <li>Comparando custos esperados: dizer \(H_0\) custa \(0{,}162\cdot 10=1{,}62\); dizer \(H_1\) custa \(0{,}838\cdot 1=0{,}838\). Como \(0{,}838\lt 1{,}62\), <b>decidimos \(H_1\)</b> (investigar).</li>
                </ul>
              </li>
              <li><b>Após teste negativo (\(-\)):</b>
                <ul>
                  <li>Probabilidade posterior de doença (usando \(P(-\mid H_1)=1-0{,}95=0{,}05\)):
                    \[ P(H_1\mid -)=\frac{0{,}05\cdot 0{,}02}{0{,}05\cdot 0{,}02+0{,}90\cdot 0{,}98}=\frac{0{,}001}{0{,}001+0{,}882}=\frac{0{,}001}{0{,}883}\approx 0{,}0011, \]
                    e \(P(H_0\mid -)\approx 0{,}9989\).
                  </li>
                  <li>Comparando custos esperados: dizer \(H_0\) custa \(0{,}0011\cdot 10=0{,}011\); dizer \(H_1\) custa \(0{,}9989\cdot 1\approx 0{,}999\). Como \(0{,}011\lt 0{,}999\), <b>decidimos \(H_0\)</b>.</li>
                </ul>
              </li>
            </ol>
            <p><b>Resposta:</b> após positivo, investigar (\(H_1\)); após negativo, \(H_0\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>8.</b> \(\Theta\) tem média 0 e variância 4. Duas medições \(X_1=\Theta+W_1\) (variância do ruído 1) e \(X_2=\Theta+W_2\) (variância 4), ruídos independentes. Ache o estimador linear MMSE e o EQM. Qual medição pesa mais?</p>
          <details><summary>Dica</summary><p>Monte \(\mathbf{C}_X=\begin{pmatrix}5&4\\4&8\end{pmatrix}\) e \(\mathbf{C}_{\Theta X}=(4\;\;4)\), inverta a matriz \(2\times 2\) e multiplique \(\mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Montar as matrizes:</b> \(\text{Var}(X_1)=4+1=5\), \(\text{Var}(X_2)=4+4=8\), \(\text{Cov}(X_1,X_2)=\text{Var}(\Theta)=4\) e \(\text{Cov}(\Theta,X_i)=4\). Logo:
                \[ \mathbf{C}_X=\begin{pmatrix}5&4\\4&8\end{pmatrix},\qquad \mathbf{C}_{\Theta X}=(4\;\;4). \]
              </li>
              <li><b>Inverter \(\mathbf{C}_X\):</b> \(\det(\mathbf{C}_X)=5\cdot 8-4\cdot 4=40-16=24\). Trocando a diagonal principal e invertendo o sinal da secundária:
                \[ \mathbf{C}_X^{-1}=\frac{1}{24}\begin{pmatrix}8&-4\\-4&5\end{pmatrix}. \]
              </li>
              <li><b>Calcular os pesos \(\mathbf{w}^T=\mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}\):</b>
                \[ \mathbf{w}^T=\frac{1}{24}\,(4\;\;4)\begin{pmatrix}8&-4\\-4&5\end{pmatrix}=\frac{1}{24}\big(32-16,\;-16+20\big)=\frac{1}{24}(16,\;4)=\left(\frac{2}{3},\;\frac{1}{6}\right). \]
                Portanto, \(\hat\Theta_L=\tfrac{2}{3}X_1+\tfrac{1}{6}X_2\).
              </li>
              <li><b>Calcular o EQM:</b>
                \[ \text{EQM}_L=4-\left(\frac{2}{3}\cdot 4+\frac{1}{6}\cdot 4\right)=4-\left(\frac{8}{3}+\frac{2}{3}\right)=4-\frac{10}{3}=\frac{2}{3}\approx 0{,}67. \]
              </li>
              <li><b>Conferência rápida pela soma de precisões:</b> a priori tem precisão \(1/4\), \(X_1\) tem precisão \(1/1=1\) e \(X_2\) tem precisão \(1/4\). Precisão total \(=1/4+1+1/4=3/2=1{,}5\), logo a variância resultante é \(1/1{,}5=2/3\)! E como \(X_1\) tem 4 vezes mais precisão que \(X_2\), ela recebe exatamente 4 vezes mais peso (\(\tfrac23=4\cdot\tfrac16\)). ✓</li>
            </ol>
            <p><b>Resposta:</b> \(\hat\Theta_L=\tfrac23X_1+\tfrac16X_2\); EQM \(=2/3\). A medição menos ruidosa (\(X_1\)) pesa 4 vezes mais.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> \(\Theta\in\{0,1\}\) com \(P(\Theta=1)=0{,}5\). \(X\in\{1,2,3\}\) com \(P(X=1,2,3\mid\Theta=0)=(0{,}6;\,0{,}3;\,0{,}1)\) e \(P(X=1,2,3\mid\Theta=1)=(0{,}1;\,0{,}3;\,0{,}6)\). Ache \(P(\Theta=1\mid x)\), o estimador MMSE e o EQM mínimo.</p>
          <details><summary>Dica</summary><p>Calcule \(P(X=x)\) pela probabilidade total. Como \(\Theta\) só assume \(0\) ou \(1\) (Bernoulli!), \(E[\Theta\mid x]=P(\Theta=1\mid x)=p(x)\) e \(\text{Var}(\Theta\mid x)=p(x)(1-p(x))\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ol>
              <li><b>Probabilidades marginais \(P(X=x)\) (probabilidade total):</b>
                <ul>
                  <li>\(P(X=1)=0{,}5\cdot 0{,}6+0{,}5\cdot 0{,}1=0{,}35\);</li>
                  <li>\(P(X=2)=0{,}5\cdot 0{,}3+0{,}5\cdot 0{,}3=0{,}30\);</li>
                  <li>\(P(X=3)=0{,}5\cdot 0{,}1+0{,}5\cdot 0{,}6=0{,}35\).</li>
                </ul>
              </li>
              <li><b>Posteriori \(p(x)=P(\Theta=1\mid X=x)\):</b> como a priori é \(0{,}5\) para ambos, o \(0{,}5\) cancela em Bayes e fica \(p(x)=\frac{P(x\mid 1)}{P(x\mid 0)+P(x\mid 1)}\):
                <ul>
                  <li>\(p(1)=\frac{0{,}1}{0{,}6+0{,}1}=\frac{1}{7}\);</li>
                  <li>\(p(2)=\frac{0{,}3}{0{,}3+0{,}3}=\frac{1}{2}\) (\(X=2\) não diferencia 0 de 1!);</li>
                  <li>\(p(3)=\frac{0{,}6}{0{,}1+0{,}6}=\frac{6}{7}\).</li>
                </ul>
              </li>
              <li><b>Estimador MMSE:</b> como \(\Theta\mid X=x\sim\text{Bernoulli}(p(x))\), a esperança condicional é a própria probabilidade \(p(x)\): \(\hat\Theta_M(1,2,3)=(\tfrac{1}{7},\;\tfrac{1}{2},\;\tfrac{6}{7})\).</li>
              <li><b>EQM mínimo:</b> usamos \(\text{EQM}_{\min}=E[\text{Var}(\Theta\mid X)]=\sum_x P(X=x)\,p(x)(1-p(x))\):
                \[ \text{EQM}_{\min}=0{,}35\cdot\left(\frac{1}{7}\cdot\frac{6}{7}\right)+0{,}30\cdot\left(\frac{1}{2}\cdot\frac{1}{2}\right)+0{,}35\cdot\left(\frac{6}{7}\cdot\frac{1}{7}\right) \]
                \[ =2\cdot 0{,}35\cdot\frac{6}{49}+0{,}30\cdot\frac{1}{4}=\frac{4{,}2}{49}+0{,}075=\frac{3}{35}+\frac{3}{40}=\frac{9}{56}\approx 0{,}161. \]
              </li>
            </ol>
            <p><b>Resposta:</b> \(p=(1/7,\,1/2,\,6/7)\); \(\hat\Theta_M=p(X)\); EQM \(=9/56\approx 0{,}161\) (caiu em relação à variância inicial \(0{,}5\cdot 0{,}5=0{,}25\) sem observar \(X\)).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> (Computacional.) Priori \(\text{Beta}(2,2)\), dados: 14 sucessos em 20. Use Python para obter o intervalo de credibilidade de 90% (quantis 5% e 95%) e \(P(\Theta\gt 0{,}5\mid x)\). Interprete.</p>
          <details><summary>Dica</summary><p>Posteriori: \(\text{Beta}(2+14,\,2+6)=\text{Beta}(16,8)\). Use <code>stats.beta.ppf</code> para os quantis e <code>1 - stats.beta.cdf(0.5, a, b)</code> para a cauda direita.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <pre class="python">from scipy import stats
a, b = 2 + 14, 2 + 6               # Beta(16, 8)
print(stats.beta.ppf([0.05, 0.95], a, b))
print(1 - stats.beta.cdf(0.5, a, b))</pre>
            <p><b>Passo a passo da interpretação:</b></p>
            <ul>
              <li>A posteriori é \(\text{Beta}(16,8)\), cuja média é \(16/(16+8)=16/24\approx 0{,}667\).</li>
              <li>Os quantis \(5\%\) e \(95\%\) dão o intervalo de credibilidade de \(90\%\): \(\approx[0{,}50;\,0{,}81]\). Repare como ele ficou bem mais estreito que o intervalo \([0{,}43;\,0{,}83]\) da seção 9.9 (com 10 lançamentos): o dobro de dados encolheu nossa incerteza!</li>
              <li>E \(P(\Theta\gt 0{,}5\mid x)\approx 0{,}95\): dados esses 20 lançamentos e a priori \(\text{Beta}(2,2)\), há cerca de \(95\%\) de probabilidade de a moeda favorecer cara.</li>
            </ul>
            <p><b>Resposta:</b> posteriori \(\text{Beta}(16, 8)\); IC 90% \(\approx[0{,}50;\,0{,}81]\); cerca de 95% de chance de a moeda favorecer cara.</p></details>
        </div>
      `,
    },
    {
      id: '9-11',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter9/9_1_0_bayesian_inference.php',
      html: String.raw`
        <p>Tabela-cola para revisão rápida. Se você consegue explicar cada linha com suas próprias palavras, dominou o capítulo!</p>
        <table>
          <tr><th>Conceito</th><th>Fórmula / regra</th><th>Intuição</th></tr>
          <tr><td>Clássico vs Bayes</td><td>\(\theta\) fixo (Cap. 8) vs \(\Theta\) aleatório (Cap. 9)</td><td>Em Bayes, nossa incerteza sobre \(\Theta\) vira uma distribuição atualizada pelos dados</td></tr>
          <tr><td>Posteriori</td><td>\(f(\theta\mid x)\propto f(x\mid\theta)f(\theta)\)</td><td>\(\propto\) ignora constantes em \(\theta\): reconheça a curva sem calcular integrais</td></tr>
          <tr><td>Beta-binomial</td><td>\(\text{Beta}(\alpha,\beta)\) + \(s\) em \(n\) \(\to\) \(\text{Beta}(\alpha+s,\beta+n-s)\)</td><td>\(\alpha-1,\;\beta-1\) = caras e coroas "imaginárias" (priori conjugada)</td></tr>
          <tr><td>MAP</td><td>\(\arg\max_\theta f(x\mid\theta)f(\theta)\)</td><td>posição do <b>pico</b> (moda) da posteriori; Beta(a,b): \((a-1)/(a+b-2)\)</td></tr>
          <tr><td>EMV vs MAP</td><td>MAP = EMV + penalização \(\ln f(\theta)\)</td><td>priori plana (constante) \(\implies\) MAP = EMV</td></tr>
          <tr><td>MMSE</td><td>\(\hat\Theta_M=E[\Theta\mid X]\)</td><td><b>ponto de equilíbrio</b> (média) da posteriori; Beta(a,b): \(a/(a+b)\)</td></tr>
          <tr><td>Normal-normal</td><td>\(w=\tau^2/(\tau^2+\sigma^2)\); média \(=\mu_0+w(x-\mu_0)\); var \(=\tau^2\sigma^2/(\tau^2+\sigma^2)\)</td><td>média ponderada por <b>precisão</b> (\(1/\text{variância}\))</td></tr>
          <tr><td>EQM</td><td>\(E[(\Theta-\hat\Theta)^2]\); mínimo \(=E[\text{Var}(\Theta\mid X)]\)</td><td>"Pitágoras": \(\text{Var}(\Theta)=\text{Var}(\hat\Theta_M)+\text{EQM}\)</td></tr>
          <tr><td>Ortogonalidade</td><td>\(E[\tilde\Theta]=0\) e \(E[\tilde\Theta\,g(X)]=0\)</td><td>no estimador ótimo, o erro é puro resto imprevisível (sem relação com \(X\))</td></tr>
          <tr><td>MMSE linear</td><td>\(\mu_\Theta+\rho\frac{\sigma_\Theta}{\sigma_X}(X-\mu_X)\); EQM \(=(1-\rho^2)\text{Var}(\Theta)\)</td><td>só precisa de médias, desvios e correlação</td></tr>
          <tr><td>Vetores</td><td>\(\mu_\Theta+\mathbf{C}_{\Theta X}\mathbf{C}_X^{-1}(\mathbf{X}-\boldsymbol\mu_X)\)</td><td>\(\mathbf{C}_X^{-1}\) desconta redundância entre sensores correlacionados</td></tr>
          <tr><td>Teste bayesiano</td><td>decida \(H_1\) se \(\frac{P(H_1\mid x)}{P(H_0\mid x)}\gt\frac{c_{fa}}{c_p}\)</td><td>escolha o menor custo esperado; custos e priori deslocam o limiar</td></tr>
          <tr><td>Intervalo de credibilidade</td><td>\(P(a\le\Theta\le b\mid x)=1-\alpha\)</td><td>aqui SIM há \(1-\alpha\) de probabilidade de \(\Theta\) estar em \([a,b]\) (dada a priori)</td></tr>
        </table>
        <div class="sintese"><ul>
          <li>Tudo nasce da mesma curva — a <b>posteriori</b>. O que muda é como você a resume: pico (MAP), média (MMSE), reta (MMSE linear), decisão com custos (teste) ou faixa (credibilidade).</li>
          <li>Mais dados \(\implies\) posteriori mais estreita e menos dependência da priori.</li>
          <li>Escolha o resumo de acordo com a sua pergunta e com o custo de errar, não por hábito.</li>
        </ul></div>
      `,
    },
  ],
});
