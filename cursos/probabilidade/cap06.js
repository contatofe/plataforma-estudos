registrarCapitulo('probabilidade', {
  n: 6,
  titulo: 'Várias variáveis aleatórias e desigualdades',
  objetivos: [
    'Descrever n variáveis aleatórias em conjunto e reconhecer independência',
    'Calcular média, variância e distribuição de somas de variáveis',
    'Usar a função geradora de momentos e a função característica',
    'Trabalhar com vetores aleatórios, matriz de covariância e normal multivariada',
    'Limitar probabilidades com união, Markov, Chebyshev e Chernoff',
    'Aplicar Cauchy-Schwarz e Jensen',
  ],
  secoes: [
    // ------------------------------------------------------------------ 6-1
    {
      id: '6-1',
      titulo: 'Várias variáveis em conjunto e independência',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_1_1_joint_distributions_independence.php',
      html: String.raw`
        <p>No capítulo 5 lidamos com um par \((X,Y)\). Agora damos um passo natural: generalizamos tudo para \(n\) variáveis \((X_1,X_2,\dots,X_n)\) — exatamente como uma amostra inteira de dados, vários sensores medindo a mesma sala ou os resultados de dezenas de lançamentos. E, de quebra, vamos ganhar ferramentas poderosas para lidar com somas, vetores aleatórios e garantias de probabilidade mesmo quando não conhecemos a distribuição exata.</p>

        <p>Pense em três sensores medindo a temperatura de uma sala. Cada leitura é uma variável aleatória, mas na prática raramente olhamos para um sensor isolado. Queremos responder perguntas sobre o grupo inteiro: "os três erraram juntos?", "qual marcou o maior valor?", "qual foi a média das leituras?". Para isso precisamos descrever o <b>trio inteiro de uma vez</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> tudo o que você aprendeu no capítulo 5 para duas variáveis continua valendo para \(n\) variáveis. Você só troca o par \((X,Y)\) pela lista \((X_1,\dots,X_n)\), e as somas ou integrais duplas passam a ter \(n\) índices. Não existe nenhum conceito misterioso novo aqui — só mais variáveis na mesma receita.</p></div>

        <h3>As três formas de descrever o grupo inteiro</h3>
        <ul>
          <li><b>PMF conjunta</b> (variáveis discretas): dá a chance de todos os valores acontecerem ao mesmo tempo, \( P(x_1,\dots,x_n)=P(X_1=x_1,\dots,X_n=x_n) \).</li>
          <li><b>CDF conjunta</b> (qualquer tipo): dá a chance de cada variável ficar abaixo do seu respectivo corte, \( F(x_1,\dots,x_n)=P(X_1\le x_1,\dots,X_n\le x_n) \).</li>
          <li><b>PDF conjunta</b> (variáveis contínuas): é a derivada mista da CDF, \( f(x_1,\dots,x_n)=\dfrac{\partial^n F}{\partial x_1\cdots\partial x_n} \), e probabilidades de regiões são calculadas por integrais múltiplas de \(f\).</li>
        </ul>
        <p>E se você tiver a distribuição conjunta, mas quiser olhar só para \(X_1\) e "esquecer" todas as outras? É a <b>distribuição marginal</b>: basta somar (no caso discreto) ou integrar (no caso contínuo) sobre todos os valores possíveis das variáveis que você quer eliminar:</p>
        <div class="formula">\[ f_{X_1}(x_1)=\int\!\cdots\!\int f(x_1,x_2,\dots,x_n)\,dx_2\cdots dx_n \]</div>

        <h3>Independência mútua e amostras i.i.d.</h3>
        <p>Dizemos que \(X_1,\dots,X_n\) são <b>(mutuamente) independentes</b> quando saber os valores de qualquer subgrupo delas não muda em nada a distribuição das restantes. Na prática, isso significa que a distribuição conjunta se quebra no <b>produto das marginais</b>:</p>
        <div class="formula">\[ f(x_1,\dots,x_n)=f_{X_1}(x_1)\,f_{X_2}(x_2)\cdots f_{X_n}(x_n) \]</div>
        <p>(Para variáveis discretas, a mesma regra vale com a PMF \(P\) no lugar de \(f\).)</p>
        <p>Uma consequência muito útil é que a esperança do produto vira o produto das esperanças: \(E[X_1X_2\cdots X_n]=E[X_1]\,E[X_2]\cdots E[X_n]\). Quando as variáveis são mutuamente independentes e, além disso, todas seguem a <b>mesma distribuição</b>, usamos a sigla famosa <b>i.i.d.</b> (<i>independentes e identicamente distribuídas</i>). Esse é o modelo matemático padrão de "uma amostra aleatória", como entrevistar \(n\) pessoas sorteadas ao acaso.</p>

        <h3>Independência par a par vs. independência mútua</h3>
        <div class="atencao"><p><b>Pegadinha clássica:</b> testar independência apenas <i>duas a duas</i> não basta para garantir que as variáveis são independentes <i>todas juntas</i>!</p></div>

        <p>Vamos ver isso bem devagar no exemplo mais famoso do assunto. Jogue duas moedas justas e independentes, \(X\) e \(Y\), que valem \(0\) (coroa) ou \(1\) (cara). Agora crie uma terceira variável \(Z\) usando a operação <b>xor</b> ("ou exclusivo"): \(Z = X\ \mathrm{xor}\ Y\).</p>
        <p>O que significa \(\mathrm{xor}\)? É super simples: \(Z\) vale <b>1 quando \(X\) e \(Y\) são diferentes</b>, e vale <b>0 quando \(X\) e \(Y\) são iguais</b>. Como o par \((X,Y)\) tem 4 resultados igualmente prováveis (\(1/4\) cada), só existem 4 triplas \((X,Y,Z)\) possíveis, cada uma com probabilidade \(1/4\):</p>
        <ul>
          <li>\(X=0,\ Y=0 \Rightarrow\) são iguais, então \(Z=0\): tripla <b>000</b> (prob. \(1/4\))</li>
          <li>\(X=0,\ Y=1 \Rightarrow\) são diferentes, então \(Z=1\): tripla <b>011</b> (prob. \(1/4\))</li>
          <li>\(X=1,\ Y=0 \Rightarrow\) são diferentes, então \(Z=1\): tripla <b>101</b> (prob. \(1/4\))</li>
          <li>\(X=1,\ Y=1 \Rightarrow\) são iguais, então \(Z=0\): tripla <b>110</b> (prob. \(1/4\))</li>
        </ul>
        <p>Primeiro, repare nas marginais: \(Z=1\) em duas das quatro triplas (011 e 101), logo \(P(Z=1)=2/4=1/2\) e \(P(Z=0)=1/2\), exatamente como \(X\) e \(Y\).</p>
        <p>Agora vamos checar na mão se o par \((X,Z)\) é independente! Olhe para as quatro combinações possíveis de \((X,Z)\):</p>
        <ul>
          <li>\(P(X=0, Z=0)\): só ocorre na tripla 000 \(\Rightarrow 1/4\). Confere com \(P(X=0)P(Z=0) = \tfrac12\cdot\tfrac12 = 1/4\).</li>
          <li>\(P(X=0, Z=1)\): só ocorre na tripla 011 \(\Rightarrow 1/4\). Confere com \(\tfrac12\cdot\tfrac12 = 1/4\).</li>
          <li>\(P(X=1, Z=0)\): só ocorre na tripla 110 \(\Rightarrow 1/4\). Confere com \(\tfrac12\cdot\tfrac12 = 1/4\).</li>
          <li>\(P(X=1, Z=1)\): só ocorre na tripla 101 \(\Rightarrow 1/4\). Confere com \(\tfrac12\cdot\tfrac12 = 1/4\).</li>
        </ul>
        <p>Ou seja, \(X\) e \(Z\) são perfeitamente independentes! Se alguém te contar apenas o valor de \(X\), você não tem pista nenhuma sobre \(Z\). Pela mesma conta, \((Y,Z)\) e \((X,Y)\) também são independentes. Mas <b>os três juntos falham feio</b>: se você souber que \(X=1\) e \(Y=1\), você sabe com 100% de certeza que \(Z=0\). Por isso, \(P(X=1,Y=1,Z=1)=0\), que é bem diferente de \(P(X=1)P(Y=1)P(Z=1)=\tfrac12\cdot\tfrac12\cdot\tfrac12=\tfrac18\).</p>

        <figure class="diagrama">
          <svg viewBox="0 0 460 170" role="img" aria-label="Oito triplas possíveis para moedas independentes e apenas quatro para Z igual a X xor Y" style="max-width:100%;height:auto">
            <text x="20" y="22" font-size="13" fill="currentColor">Independentes: 8 triplas (x,y,z), 1/8 cada</text>
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <rect x="20" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="44" y="52">000</text>
              <rect x="74" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="98" y="52">001</text>
              <rect x="128" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="152" y="52">010</text>
              <rect x="182" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="206" y="52">011</text>
              <rect x="236" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="260" y="52">100</text>
              <rect x="290" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="314" y="52">101</text>
              <rect x="344" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="368" y="52">110</text>
              <rect x="398" y="32" width="48" height="30" rx="4" fill="var(--c1)" opacity="0.35"/><text x="422" y="52">111</text>
            </g>
            <text x="20" y="100" font-size="13" fill="currentColor">Z = X xor Y: só 4 triplas possíveis, 1/4 cada</text>
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <rect x="20" y="110" width="48" height="30" rx="4" fill="var(--c2)" opacity="0.55"/><text x="44" y="130">000</text>
              <rect x="74" y="110" width="48" height="30" rx="4" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="98" y="130" fill="var(--muted)">001</text>
              <rect x="128" y="110" width="48" height="30" rx="4" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="152" y="130" fill="var(--muted)">010</text>
              <rect x="182" y="110" width="48" height="30" rx="4" fill="var(--c2)" opacity="0.55"/><text x="206" y="130">011</text>
              <rect x="236" y="110" width="48" height="30" rx="4" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="260" y="130" fill="var(--muted)">100</text>
              <rect x="290" y="110" width="48" height="30" rx="4" fill="var(--c2)" opacity="0.55"/><text x="314" y="130">101</text>
              <rect x="344" y="110" width="48" height="30" rx="4" fill="var(--c2)" opacity="0.55"/><text x="368" y="130">110</text>
              <rect x="398" y="110" width="48" height="30" rx="4" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="422" y="130" fill="var(--muted)">111</text>
            </g>
            <text x="20" y="162" font-size="11" fill="var(--muted)">Cada par (X,Z), (Y,Z) ou (X,Y) ainda tem 4 combinações com 1/4, mas a tripla 111 tem probabilidade 0, e não 1/8.</text>
          </svg>
          <figcaption>Independência par a par (cada par se comporta como moedas independentes) sem independência conjunta.</figcaption>
        </figure>

        <h3>Máximo e mínimo de variáveis independentes</h3>
        <p>Quando \(X_1,\dots,X_n\) são i.i.d. com CDF \(F(t)=P(X_i\le t)\), encontrar a distribuição do maior e do menor valor fica surpreendentemente direto — basta traduzir a frase para o português:</p>
        <ul>
          <li><b>Máximo:</b> dizer que "o maior de todos é \(\le t\)" é exatamente a mesma coisa que dizer "<b>todos</b> são \(\le t\)". Por independência, multiplicamos \(F(t)\) por ele mesmo \(n\) vezes.</li>
          <li><b>Mínimo:</b> fica mais fácil pensar no complemento! "O menor é \(\gt t\)" significa "<b>todos</b> são \(\gt t\)". Como a chance de um deles passar de \(t\) é \(1-F(t)\), a chance de todos passarem é \((1-F(t))^n\). Subtraindo de 1, obtemos \(P(\min \le t)\).</li>
        </ul>
        <div class="formula">\[ F_{\max}(t)=F(t)^n,\qquad F_{\min}(t)=1-\bigl(1-F(t)\bigr)^n \]</div>

        <div class="exemplo"><h4>Exemplo: três lâmpadas</h4>
          <p>Três lâmpadas independentes têm tempo de vida \(\mathrm{Exp}(\lambda=1/1000)\) por hora (ou seja, duram em média 1000 horas). Para uma única lâmpada, a chance de ainda estar acesa após 500 h é \(P(T\gt 500)=e^{-\lambda\cdot 500}=e^{-500/1000}=e^{-0{,}5}\approx 0{,}607\).</p>
          <p><b>Ligação em série</b> (o sistema só funciona se <i>todas</i> estiverem acesas — ou seja, o <i>mínimo</i> precisa passar de 500 h): multiplicamos as três chances, \(0{,}607^3 = (e^{-0{,}5})^3 = e^{-1{,}5}\approx 0{,}223\) (22,3%).</p>
          <p><b>Ligação em paralelo</b> (basta <i>pelo menos uma</i> acesa — ou seja, o <i>máximo</i> passa de 500 h): usamos o complemento de "todas queimaram". A chance de uma queimar é \(1-0{,}607=0{,}393\); de todas queimarem é \(0{,}393^3\approx 0{,}061\); logo a chance de o sistema seguir aceso é \(1-0{,}061=0{,}939\) (93,9%).</p>
          <p>Outro resultado elegante que sai direto dessa conta: o mínimo de \(n\) exponenciais i.i.d. de taxa \(\lambda\) também é exponencial, com taxa \(n\lambda\) — porque \(P(\min\gt t)=(e^{-\lambda t})^n=e^{-n\lambda t}\). Faz todo sentido: com \(n\) lâmpadas ligadas, o primeiro defeito aparece \(n\) vezes mais rápido.</p>
        </div>

        <div class="quiz" data-correta="3">
          <p>\(X\), \(Y\), \(Z\) são independentes duas a duas. Podemos concluir que \(P(X=1,Y=1,Z=1)=P(X=1)P(Y=1)P(Z=1)\)?</p>
          <ol><li>Sim, sempre</li><li>Sim, se forem identicamente distribuídas</li><li>Não necessariamente</li></ol>
          <div class="explica">O exemplo \(Z=X\ \mathrm{xor}\ Y\) mostra que a tripla pode ter probabilidade 0 mesmo com os três pares independentes.</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>Cinco variáveis i.i.d. com CDF \(F\). A CDF do máximo em \(t\) é:</p>
          <ol><li>\(5F(t)\)</li><li>\(F(t)^5\)</li><li>\(1-(1-F(t))^5\)</li></ol>
          <div class="explica">Máximo \(\le t\) exige as cinco \(\le t\); com independência, multiplica-se \(F(t)\) cinco vezes. A opção 3 é a CDF do mínimo.</div>
        </div>

        <div class="sintese"><ul>
          <li>Conjunta de \(n\) variáveis: PMF/PDF/CDF com \(n\) argumentos; marginal = somar/integrar as demais.</li>
          <li>Independência mútua: conjunta = produto das marginais; então \(E[\prod X_i]=\prod E[X_i]\).</li>
          <li>Independência par a par é mais fraca que a mútua (lembre-se de \(Z=X\ \mathrm{xor}\ Y\)).</li>
          <li>Para i.i.d.: \(F_{\max}(t)=F(t)^n\) e \(F_{\min}(t)=1-(1-F(t))^n\).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-2
    {
      id: '6-2',
      titulo: 'Somas de variáveis aleatórias',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_1_2_sums_random_variables.php',
      html: String.raw`
        <p>Seu tempo total até o trabalho é a soma de vários trechos; o lucro do mês é a soma dos lucros de cada dia; sua nota numa prova é a soma dos pontos de cada questão. Somas de variáveis aleatórias aparecem em quase todo problema real. Quando somamos variáveis, fazemos duas perguntas principais: qual é a <b>média e variância</b> da soma? E qual é a <b>distribuição completa</b> dela?</p>

        <h3>Média e variância da soma</h3>
        <div class="formula">\[ E\Bigl[\sum_i a_iX_i\Bigr]=\sum_i a_iE[X_i]\quad(\text{sempre!}) \]</div>
        <div class="formula">\[ \mathrm{Var}\Bigl(\sum_i X_i\Bigr)=\sum_i \mathrm{Var}(X_i)+2\sum_{i \lt j}\mathrm{Cov}(X_i,X_j) \]</div>
        <p>Preste atenção no contraste entre essas duas fórmulas:</p>
        <ul>
          <li>A <b>esperança</b> é linear <b>sem exigir nada</b> — mesmo que as variáveis sejam super dependentes, a média da soma é sempre a soma das médias.</li>
          <li>A <b>variância</b> precisa olhar para as covariâncias! Se duas variáveis tendem a subir juntas (\(\mathrm{Cov}\gt 0\)), os extremos se somam e a variância total cresce. Se uma tende a cair quando a outra sobe (\(\mathrm{Cov}\lt 0\)), elas se compensam e a variância diminui. Só quando as variáveis são independentes (ou ao menos não correlacionadas, \(\mathrm{Cov}=0\)) é que a variância da soma vira simplesmente a soma das variâncias.</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: o trajeto diário</h4>
          <p>Seu trajeto tem dois trechos: o trecho A leva \(N(20;\,3^2)\) min (média 20, desvio 3) e o trecho B leva \(N(15;\,4^2)\) min (média 15, desvio 4). Sejam \(T=A+B\).</p>
          <p><b>Caso 1 — trechos independentes:</b> a média é \(20+15=35\) min e a variância é \(3^2+4^2=9+16=25\), logo o desvio padrão é \(\sqrt{25}=5\) min. Como soma de normais independentes continua normal, \(T\sim N(35,\,5^2)\). Para saber a chance de demorar mais de 45 min, padronizamos:</p>
          <p>\(P(T\gt 45)=P\!\left(Z\gt \dfrac{45-35}{5}\right)=P(Z\gt 2)\approx 2{,}3\%\).</p>
          <p><b>Caso 2 — trechos correlacionados (\(\rho=0{,}5\)):</b> se o trânsito ruim num trecho costuma vir junto com trânsito ruim no outro, precisamos somar \(2\,\mathrm{Cov}(A,B)=2\,\rho\,\sigma_A\sigma_B=2\cdot 0{,}5\cdot 3\cdot 4=12\). A variância sobe para \(\mathrm{Var}(T)=9+16+12=37\), e o desvio sobe para \(\sqrt{37}\approx 6{,}08\) min. Agora o valor padronizado de 45 min é \((45-35)/6{,}08\approx 1{,}64\), e \(P(T\gt 45)\approx P(Z\gt 1{,}64)\approx 5\%\). A correlação mais que dobrou o risco de atraso!</p>
        </div>

        <h3>Distribuição da soma: convolução</h3>
        <p>Agora suponha que \(X\) e \(Y\) sejam independentes e queremos a distribuição completa da soma \(Z=X+Y\). A palavra <b>convolução</b> parece intimidadora, mas a ideia por trás dela é completamente intuitiva — vamos enxergá-la jogando dois dados honestos!</p>
        <p>Qual é a probabilidade de a soma dos dois dados dar exatamente \(z=7\)? Pense nos cenários possíveis para o primeiro dado (\(X\)):</p>
        <ul>
          <li>Se o primeiro dado deu \(x=1\), o segundo <i>precisa</i> dar \(7-1=6\).</li>
          <li>Se o primeiro dado deu \(x=2\), o segundo <i>precisa</i> dar \(7-2=5\).</li>
          <li>E assim por diante: \((3,4)\), \((4,3)\), \((5,2)\) e \((6,1)\).</li>
        </ul>
        <p>Como os dois dados são independentes, a chance de cada cenário específico \((x,\ 7-x)\) é o produto \(P_X(x)\,P_Y(7-x) = \tfrac16\cdot\tfrac16 = \tfrac{1}{36}\). E como esses cenários são mutuamente exclusivos, basta <b>somar sobre todos os \(x\) possíveis</b>: \(P(Z=7)=6\cdot\tfrac{1}{36}=\tfrac{6}{36}\). Já para obter \(z=2\), só existe um cenário \((1,1)\), dando \(\tfrac{1}{36}\).</p>
        <p>É exatamente isso que a fórmula da convolução escreve em símbolos (e no caso contínuo, a soma simplesmente vira integral):</p>
        <div class="formula">\[ P_Z(z)=\sum_x P_X(x)\,P_Y(z-x)\qquad\qquad f_Z(z)=\int_{-\infty}^{\infty}f_X(x)\,f_Y(z-x)\,dx \]</div>
        <p>Olhe que bonito o que acontece no código abaixo: quando repetimos a convolução somando 1, 2, 3 e 4 dados, o gráfico retangular de um dado vai se arredondando até ficar com cara de sino (uma prévia do Teorema Central do Limite do capítulo 7!):</p>

        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
dado = np.ones(6) / 6
soma = dado
fig, ax = plt.subplots(1, 4, figsize=(11, 2.6))
for i in range(4):
    valores = np.arange(i + 1, 6 * (i + 1) + 1)
    ax[i].bar(valores, soma)
    ax[i].set_title(str(i + 1) + ' dado(s)')
    soma = np.convolve(soma, dado)
plt.tight_layout()
plt.show()</pre>

        <h3>Famílias que se "fecham" na soma (independentes)</h3>
        <p>Nem sempre você precisa fazer a integral da convolução na mão. Algumas distribuições famosas têm uma propriedade maravilhosa: ao somar variáveis <b>independentes</b> da mesma família, o resultado continua sendo da mesma família (com os parâmetros somados):</p>
        <table>
          <tr><th>Parcelas independentes</th><th>Distribuição da soma</th><th>Por que faz sentido?</th></tr>
          <tr><td>\(\mathrm{Bin}(n_1,p)+\mathrm{Bin}(n_2,p)\)</td><td>\(\mathrm{Bin}(n_1+n_2,\,p)\)</td><td>Contar sucessos em \(n_1\) e depois em \(n_2\) tentativas com o mesmo \(p\) equivale a \(n_1+n_2\) tentativas.</td></tr>
          <tr><td>\(\mathrm{Poisson}(\lambda_1)+\mathrm{Poisson}(\lambda_2)\)</td><td>\(\mathrm{Poisson}(\lambda_1+\lambda_2)\)</td><td>Juntar dois fluxos independentes de chegadas soma as taxas médias.</td></tr>
          <tr><td>\(N(\mu_1,\sigma_1^2)+N(\mu_2,\sigma_2^2)\)</td><td>\(N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)\)</td><td>Médias somam e variâncias somam, mantendo a forma de sino.</td></tr>
          <tr><td>\(n\) vezes \(\mathrm{Exp}(\lambda)\) i.i.d.</td><td>\(\mathrm{Gamma}(n,\lambda)\)</td><td>Somar \(n\) tempos de espera sucessivos dá o tempo até a \(n\)-ésima chegada.</td></tr>
        </table>
        <p>Veja isso na prática: uma binomial nada mais é do que a soma de \(n\) variáveis Bernoulli(\(p\)) independentes. Mexa em \(n\) e \(p\) abaixo e observe como a forma da soma evolui:</p>
        <div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":10,"p":0.5}}'></div>

        <div class="quiz" data-correta="1">
          <p>\(X\) e \(Y\) têm variâncias 4 e 9 e covariância \(-2\). Qual é \(\mathrm{Var}(X+Y)\)?</p>
          <ol><li>9</li><li>13</li><li>17</li></ol>
          <div class="explica">\(4+9+2\cdot(-2)=9\). A covariância negativa faz as variáveis se compensarem, e a soma varia menos do que a soma das variâncias.</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>Chegam em média 3 e-mails de trabalho e 2 pessoais por hora, ambos Poisson e independentes. O total por hora é:</p>
          <ol><li>Poisson com média 6</li><li>Poisson com média 5</li><li>Normal com média 5</li></ol>
          <div class="explica">Soma de Poissons independentes é Poisson com as taxas somadas: \(3+2=5\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Esperança da soma = soma das esperanças, sempre (sem precisar de independência).</li>
          <li>Variância da soma inclui as covariâncias: \(\sum\mathrm{Var}+2\sum_{i \lt j}\mathrm{Cov}\).</li>
          <li>Distribuição da soma de independentes: convolução (somar/integrar todos os pares \((x, z-x)\) que formam \(z\)).</li>
          <li>Binomial (mesmo \(p\)), Poisson e Normal "fecham" na soma; soma de \(n\) exponenciais vira Gamma.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-3
    {
      id: '6-3',
      titulo: 'Função geradora de momentos',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_1_3_moment_functions.php',
      html: String.raw`
        <p>Calcular a distribuição de uma soma por convolução costuma dar integrais chatas. E se existisse um "atalho" capaz de transformar <b>somas de variáveis em simples multiplicações</b> — e que ainda entregasse \(E[X]\), \(E[X^2]\), \(E[X^3]\dots\) quase de graça? Esse atalho é a <b>função geradora de momentos (MGF)</b>.</p>

        <p>Todo iniciante olha para a fórmula \(M_X(s)=E[e^{sX}]\) e pensa imediatamente: <i>"de onde tiraram esse \(e^{sX}\)? O que é esse \(s\)?!"</i>. Calma — existe uma metáfora ótima para entender isso sem mistério.</p>

        <div class="ideia"><p><b>Ideia central:</b> pense na MGF como um <b>arquivo zip matemático</b> (ou um código de barras) que compacta todos os momentos da distribuição numa única função. A letra \(s\) não é uma variável aleatória nem um valor que \(X\) assume: é apenas uma <b>variável auxiliar</b> (um "gancho" ou botão giratório) que nos permite abrir cada momento quando precisarmos.</p></div>

        <div class="formula">\[ M_X(s)=E\bigl[e^{sX}\bigr],\qquad E[X^k]=M_X^{(k)}(0) \]</div>

        <h3>Por que esse truque funciona?</h3>
        <p>Lembra da série de Taylor da exponencial? Para qualquer número \(u\), temos \(e^u = 1 + u + \frac{u^2}{2!} + \frac{u^3}{3!} + \cdots\). Trocando \(u\) por \(sX\):</p>
        <div class="formula">\[ e^{sX}=1+sX+\frac{s^2X^2}{2!}+\frac{s^3X^3}{3!}+\cdots \]</div>
        <p>Agora tiramos a esperança dos dois lados. Como \(s\) é só um número fixo (constante na hora de tirar a esperança), ela entra termo a termo pela linearidade:</p>
        <div class="formula">\[ M_X(s)=1+s\,E[X]+\frac{s^2}{2!}\,E[X^2]+\frac{s^3}{3!}\,E[X^3]+\cdots \]</div>
        <p>Olha que genial: cada potência de \(s\) funciona como uma <b>gaveta separada</b> que guarda um momento \(E[X^k]\)! E como abrimos uma gaveta específica? <b>Derivando em relação a \(s\) e depois trocando \(s=0\)</b>:</p>
        <ul>
          <li>Derivando uma vez em \(s\): \(M_X'(s) = E[X] + s\,E[X^2] + \frac{s^2}{2}\,E[X^3] + \cdots\). Ao fazer \(s=0\), tudo que ainda tem \(s\) desaparece e sobra exatamente \(M_X'(0) = E[X]\)!</li>
          <li>Derivando duas vezes em \(s\): \(M_X''(s) = E[X^2] + s\,E[X^3] + \cdots\). Ao fazer \(s=0\), sobra exatamente \(M_X''(0) = E[X^2]\)!</li>
          <li>E assim por diante: a \(k\)-ésima derivada avaliada em \(s=0\) abre a \(k\)-ésima gaveta e entrega \(E[X^k]\).</li>
        </ul>

        <h3>Três propriedades que você vai usar o tempo todo</h3>
        <ol>
          <li><b>Soma de independentes vira produto:</b> \(M_{X+Y}(s)=E[e^{s(X+Y)}]=E[e^{sX}\,e^{sY}]=E[e^{sX}]\,E[e^{sY}]=M_X(s)\,M_Y(s)\). É a mágica da exponencial transformando soma no expoente em multiplicação!</li>
          <li><b>Transformação linear:</b> \(M_{aX+b}(s)=E[e^{s(aX+b)}]=e^{bs}E[e^{(as)X}]=e^{bs}M_X(as)\).</li>
          <li><b>Unicidade (identidade como código de barras):</b> se a MGF existe num intervalinho em torno de \(s=0\), ela identifica a distribuição de forma única. Mesma MGF significa exatamente a mesma distribuição!</li>
        </ol>

        <h3>Dicionário de MGFs famosas</h3>
        <table>
          <tr><th>Distribuição</th><th>\(M_X(s)\)</th></tr>
          <tr><td>Bernoulli(\(p\))</td><td>\(1-p+pe^{s}\)</td></tr>
          <tr><td>Binomial(\(n,p\))</td><td>\((1-p+pe^{s})^n\)</td></tr>
          <tr><td>Poisson(\(\lambda\))</td><td>\(e^{\lambda(e^{s}-1)}\)</td></tr>
          <tr><td>Exponencial(\(\lambda\))</td><td>\(\dfrac{\lambda}{\lambda-s}\), para \(s \lt \lambda\)</td></tr>
          <tr><td>Normal(\(\mu,\sigma^2\))</td><td>\(e^{\mu s+\sigma^2s^2/2}\)</td></tr>
        </table>

        <div class="exemplo"><h4>Exemplo 1: momentos da exponencial passo a passo</h4>
          <p>Para \(X\sim\mathrm{Exp}(\lambda)\), sabemos que \(M(s)=\dfrac{\lambda}{\lambda-s}\). Para derivar sem erro, reescreva como potência: \(M(s)=\lambda(\lambda-s)^{-1}\).</p>
          <p><b>1ª derivada</b> (regra da potência junto com a regra da cadeia — lembre que a derivada do miolo \(\lambda-s\) em relação a \(s\) é \(-1\)):</p>
          <p>\[ M'(s) = \lambda \cdot (-1)(\lambda-s)^{-2} \cdot (-1) = \frac{\lambda}{(\lambda-s)^2} \]</p>
          <p>Avaliando em \(s=0\): \(E[X] = M'(0) = \dfrac{\lambda}{\lambda^2} = \dfrac{1}{\lambda}\).</p>
          <p><b>2ª derivada</b> (mesma receita em \(M'(s)=\lambda(\lambda-s)^{-2}\)):</p>
          <p>\[ M''(s) = \lambda \cdot (-2)(\lambda-s)^{-3} \cdot (-1) = \frac{2\lambda}{(\lambda-s)^3} \]</p>
          <p>Avaliando em \(s=0\): \(E[X^2] = M''(0) = \dfrac{2\lambda}{\lambda^3} = \dfrac{2}{\lambda^2}\).</p>
          <p><b>Variância:</b> \(\mathrm{Var}(X) = E[X^2] - (E[X])^2 = \dfrac{2}{\lambda^2} - \left(\dfrac{1}{\lambda}\right)^2 = \dfrac{1}{\lambda^2}\). Saiu tudo sem fazer nenhuma integral por partes!</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: reconhecer a distribuição sem convolução</h4>
          <p>Suponha \(X_1\sim\mathrm{Poisson}(\lambda_1)\) e \(X_2\sim\mathrm{Poisson}(\lambda_2)\) independentes. Qual é a distribuição de \(X_1+X_2\)? Basta multiplicar as MGFs:</p>
          <p>\[ M_{X_1+X_2}(s)=e^{\lambda_1(e^s-1)}\cdot e^{\lambda_2(e^s-1)}=e^{(\lambda_1+\lambda_2)(e^s-1)} \]</p>
          <p>Olhe na tabela acima: essa é exatamente a MGF de \(\mathrm{Poisson}(\lambda_1+\lambda_2)\)! Pela propriedade da unicidade, acabamos de provar que a soma é \(\mathrm{Poisson}(\lambda_1+\lambda_2)\), em uma única linha.</p>
          <p>O mesmo vale ao contrário: se num cálculo aparecer \(M(s)=(0{,}3+0{,}7e^s)^5\), comparando com \((1-p+pe^s)^n\) reconhecemos na hora que a variável só pode ser \(\mathrm{Bin}(5;\,0{,}7)\).</p>
        </div>

        <h3>Ver para crer</h3>
        <p>O código compara a fórmula \(\lambda/(\lambda-s)\) com a média amostral de \(e^{sX}\) para \(X\sim\mathrm{Exp}(2)\). A inclinação da curva bem no ponto \(s=0\) é \(E[X]=0{,}5\).</p>
        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
lam = 2.0
x = np.random.exponential(1 / lam, 200000)
s = np.linspace(-3, 0.8, 40)
empirica = [np.mean(np.exp(si * x)) for si in s]
teorica = lam / (lam - s)
plt.plot(s, teorica, label='lambda/(lambda - s)')
plt.plot(s, empirica, 'o', ms=3, label='media amostral de e^(sX)')
plt.xlabel('s')
plt.legend()
plt.show()
h = 1e-3
print('inclinacao em 0:', (lam / (lam - h) - lam / (lam + h)) / (2 * h), ' (E[X] = 0.5)')</pre>

        <div class="atencao"><p><b>Pegadinha:</b> a MGF pode não existir! Como \(e^{sX}\) cresce muito rápido para valores grandes de \(X\), distribuições com caudas pesadas (como a Cauchy) têm \(E[e^{sX}]=\infty\) para todo \(s\ne 0\). Mesmo para a exponencial, ela só existe se \(s \lt \lambda\). Na próxima seção vamos consertar esse defeito de uma vez por todas.</p></div>

        <div class="quiz" data-correta="2">
          <p>\(X\) e \(Y\) são independentes com MGFs \(M_X\) e \(M_Y\). A MGF de \(X+Y\) é:</p>
          <ol><li>\(M_X(s)+M_Y(s)\)</li><li>\(M_X(s)\,M_Y(s)\)</li><li>\(M_X(s)^{M_Y(s)}\)</li></ol>
          <div class="explica">\(E[e^{s(X+Y)}]=E[e^{sX}e^{sY}]=E[e^{sX}]E[e^{sY}]\) por independência.</div>
        </div>

        <div class="quiz" data-correta="3">
          <p>Para obter \(E[X^3]\) a partir da MGF, fazemos:</p>
          <ol><li>\(M_X(3)\)</li><li>\(M_X'(3)\)</li><li>\(M_X'''(0)\)</li></ol>
          <div class="explica">O \(k\)-ésimo momento é a \(k\)-ésima derivada em \(s=0\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(M_X(s)=E[e^{sX}]\) compacta todos os momentos; derivar \(k\) vezes em \(s=0\) devolve \(E[X^k]\).</li>
          <li>Soma de independentes vira produto de MGFs.</li>
          <li>Quando existe perto de 0, a MGF identifica a distribuição de modo único.</li>
          <li>Ponto fraco: pode divergir para distribuições de cauda pesada.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-4
    {
      id: '6-4',
      titulo: 'Função característica',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_1_4_characteristic_functions.php',
      html: String.raw`
        <p>A MGF é maravilhosa, mas tem um defeito chato: para algumas distribuições, \(e^{sX}\) cresce rápido demais e a esperança diverge para o infinito. Como resolver isso? Trocando o crescimento exponencial por algo que <b>nunca explode</b> — um giro no círculo!</p>

        <p>Se números complexos te dão um friozinho na barriga, respire fundo: você só precisa lembrar de uma única identidade (a <b>fórmula de Euler</b>), onde \(i=\sqrt{-1}\) é a unidade imaginária: \(e^{i\theta}=\cos\theta + i\sin\theta\). Geometricamente, \(e^{i\theta}\) é apenas um <b>ponto girando sobre o círculo de raio 1</b> no plano (coordenada horizontal \(\cos\theta\), vertical \(\sin\theta\)). Por isso o seu tamanho (módulo) é sempre \(\sqrt{\cos^2\theta+\sin^2\theta}=1\): não importa quão gigantesco seja \(X\), \(|e^{itX}|=1\) sempre — nunca explode!</p>

        <div class="ideia"><p><b>Ideia central:</b> a função característica é a "MGF que sempre existe". Em vez de esticar \(X\) para o infinito, \(\varphi_X(t)=E[e^{itX}]\) coloca cada valor de \(X\) sobre o círculo unitário e calcula o <b>centro de massa</b> desses pontos. Como todo ponto está no círculo de raio 1, a média deles nunca sai do disco: \(|\varphi_X(t)|\le 1\).</p></div>

        <div class="formula">\[ \varphi_X(t)=E\bigl[e^{itX}\bigr]=M_X(it),\qquad |\varphi_X(t)|\le 1,\qquad \varphi_X(0)=1 \]</div>

        <figure class="diagrama">
          <svg viewBox="0 0 320 300" role="img" aria-label="Quatro pontos no círculo unitário e a média deles dentro do disco" style="max-width:100%;height:auto">
            <circle cx="150" cy="150" r="110" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <line x1="30" y1="150" x2="270" y2="150" stroke="var(--muted)"/>
            <line x1="150" y1="30" x2="150" y2="270" stroke="var(--muted)"/>
            <text x="273" y="154" font-size="12" fill="var(--muted)">Re</text>
            <text x="154" y="26" font-size="12" fill="var(--muted)">Im</text>
            <circle cx="209.4" cy="57.4" r="5" fill="var(--c1)"/><text x="216" y="56" font-size="12" fill="currentColor">x=1</text>
            <circle cx="104.2" cy="50" r="5" fill="var(--c1)"/><text x="78" y="44" font-size="12" fill="currentColor">x=2</text>
            <circle cx="41.1" cy="134.5" r="5" fill="var(--c1)"/><text x="4" y="124" font-size="12" fill="currentColor">x=3</text>
            <circle cx="78.1" cy="233.3" r="5" fill="var(--c1)"/><text x="40" y="254" font-size="12" fill="currentColor">x=4</text>
            <circle cx="108.2" cy="118.8" r="6" fill="var(--c2)"/>
            <text x="112" y="112" font-size="12" fill="currentColor">média</text>
            <text x="20" y="292" font-size="12" fill="currentColor">X uniforme em 1,2,3,4 e t = 1: pontos nos ângulos 1, 2, 3, 4 rad</text>
          </svg>
          <figcaption>\(\varphi_X(1)\) é o centro de massa dos pontos \(e^{ix}\): aqui \(\approx -0{,}38+0{,}28\,i\), com módulo \(\approx 0{,}47\).</figcaption>
        </figure>

        <h3>O que a função característica faz por você</h3>
        <ul>
          <li><b>Soma de independentes vira produto:</b> \(\varphi_{X+Y}(t)=\varphi_X(t)\,\varphi_Y(t)\), exatamente como na MGF.</li>
          <li><b>Momentos</b> (quando existirem): derivando \(k\) vezes em \(t=0\), cada derivada puxa um fator \(i\) para fora, então dividimos por \(i^k\): \(E[X^k]=\dfrac{\varphi_X^{(k)}(0)}{i^k}\).</li>
          <li><b>Unicidade universal:</b> toda distribuição de probabilidade tem a sua função característica (ela é a transformada de Fourier da distribuição), e duas distribuições são iguais se e somente se têm a mesma \(\varphi_X(t)\).</li>
          <li><b>Teorema da continuidade de Lévy:</b> se \(\varphi_{X_n}(t)\to\varphi_X(t)\) para todo \(t\), então \(X_n\) converge em distribuição para \(X\). É com esse motor que se prova o Teorema Central do Limite (capítulo 7)!</li>
        </ul>

        <p>Dica prática: sempre que a MGF já existir, você obtém \(\varphi_X(t)\) simplesmente trocando \(s\) por \(it\):</p>
        <table>
          <tr><th>Distribuição</th><th>\(\varphi_X(t)\)</th></tr>
          <tr><td>Bernoulli(\(p\))</td><td>\(1-p+pe^{it}\)</td></tr>
          <tr><td>Poisson(\(\lambda\))</td><td>\(e^{\lambda(e^{it}-1)}\)</td></tr>
          <tr><td>Exponencial(\(\lambda\))</td><td>\(\dfrac{\lambda}{\lambda-it}\)</td></tr>
          <tr><td>Normal(\(\mu,\sigma^2\))</td><td>\(e^{i\mu t-\sigma^2t^2/2}\) (pois \((it)^2=-t^2\))</td></tr>
          <tr><td>Cauchy (padrão)</td><td>\(e^{-|t|}\) — existe perfeitamente, mesmo sem MGF!</td></tr>
        </table>

        <div class="exemplo"><h4>Exemplo: passeio aleatório de ±1 passo a passo</h4>
          <p>Imagine um passo \(X\) que vai para a direita (\(+1\)) ou para a esquerda (\(-1\)), cada um com probabilidade \(1/2\). Vamos calcular \(\varphi_X(t)\) com calma:</p>
          <p>\[ \varphi_X(t) = E[e^{itX}] = \tfrac12\,e^{it(1)} + \tfrac12\,e^{it(-1)} = \tfrac12\,e^{it} + \tfrac12\,e^{-it} \]</p>
          <p>Agora abrimos os dois termos com a fórmula de Euler: \(e^{it}=\cos t + i\sin t\) e \(e^{-it}=\cos(-t)+i\sin(-t)=\cos t - i\sin t\). Quando somamos, as partes imaginárias \(+i\sin t\) e \(-i\sin t\) se cancelam:</p>
          <p>\[ \varphi_X(t) = \tfrac12\bigl((\cos t + i\sin t) + (\cos t - i\sin t)\bigr) = \tfrac12(2\cos t) = \cos t \]</p>
          <p>E para a posição após \(n\) passos independentes, \(S_n=X_1+\cdots+X_n\)? Como soma de independentes vira produto, basta multiplicar \(\cos t\) por ele mesmo \(n\) vezes: \(\varphi_{S_n}(t)=\cos^n t\). Sem convolução e sem somatório!</p>
          <p>Vamos conferir o caso \(n=2\) desfazendo o truque: usando a identidade trigonométrica \(\cos^2 t = \tfrac12 + \tfrac12\cos(2t)\) e lembrando que \(\cos(2t)=\tfrac12 e^{i2t}+\tfrac12 e^{-i2t}\), temos:</p>
          <p>\[ \varphi_{S_2}(t) = \tfrac12 + \tfrac12\bigl(\tfrac12 e^{i2t}+\tfrac12 e^{-i2t}\bigr) = \tfrac14 e^{-i2t} + \tfrac12 e^{i\cdot 0\cdot t} + \tfrac14 e^{i2t} \]</p>
          <p>Lendo os expoentes e seus pesos, descobrimos na hora que \(S_2\) vale \(-2\), \(0\) ou \(+2\) com probabilidades \(\tfrac14\), \(\tfrac12\) e \(\tfrac14\) — exatamente o resultado de dar dois passos independentes de \(\pm 1\)!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> em geral, \(\varphi_X(t)\) é um número complexo (tem parte real e parte imaginária). Ela vira puramente real exatamente quando a distribuição de \(X\) é simétrica em torno de 0 — porque os termos \(+i\sin(tx)\) e \(-i\sin(tx)\) se cancelam aos pares, como aconteceu no passeio de ±1.</p></div>

        <div class="quiz" data-correta="1">
          <p>Qual afirmação é verdadeira para toda variável aleatória \(X\)?</p>
          <ol><li>\(\varphi_X(t)\) existe para todo \(t\) real</li><li>\(M_X(s)\) existe para todo \(s\) real</li><li>\(\varphi_X(t)\) é sempre um número real</li></ol>
          <div class="explica">\(|e^{itX}|=1\), então a esperança é sempre finita. A MGF pode divergir e a característica costuma ser complexa.</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>\(X\) e \(Y\) independentes, \(\varphi_X(t)=e^{-t^2/2}\) e \(\varphi_Y(t)=e^{-t^2/2}\). Então \(\varphi_{X+Y}(t)\) é:</p>
          <ol><li>\(2e^{-t^2/2}\)</li><li>\(e^{-t^2}\)</li><li>\(e^{-t^4/4}\)</li></ol>
          <div class="explica">Produto: \(e^{-t^2/2}\cdot e^{-t^2/2}=e^{-t^2}\), que é a característica de \(N(0,2)\), coerente com somar variâncias.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\varphi_X(t)=E[e^{itX}]\): como \(|e^{itX}|=1\), sempre existe, com \(|\varphi_X(t)|\le 1\) e \(\varphi_X(0)=1\).</li>
          <li>Soma de independentes vira produto das funções características.</li>
          <li>Determina a distribuição de forma única e é a base da prova do Teorema Central do Limite.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-5
    {
      id: '6-5',
      titulo: 'Vetores aleatórios e a normal multivariada',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_1_5_random_vectors.php',
      html: String.raw`
        <p>Peso, altura e idade de uma pessoa sorteada: são três números aleatórios que andam juntos. Em vez de carregar três equações separadas para lá e para cá, empilhamos todas as variáveis num único <b>vetor aleatório</b> \(\mathbf X=(X_1,\dots,X_n)^T\) e deixamos a álgebra de matrizes fazer o trabalho pesado de uma vez só.</p>

        <p><i>Lembrete rápido de notação:</i> em álgebra linear, vetores são escritos "em pé" (uma coluna). O símbolo \(^T\) significa <b>transposta</b> — simplesmente deitar uma coluna em linha (ou, numa matriz, trocar linhas por colunas). Por isso escrevemos \((X_1,\dots,X_n)^T\) no meio do texto: é só um jeito compacto de representar a coluna \(\begin{pmatrix}X_1\\\vdots\\X_n\end{pmatrix}\).</p>

        <div class="ideia"><p><b>Ideia central:</b> a média vira um <b>vetor</b> \(\boldsymbol\mu\), e todas as variâncias e covariâncias são organizadas numa única <b>matriz</b> \(\mathbf C\). Assim, qualquer combinação linear das variáveis se calcula com uma multiplicação de matrizes.</p></div>

        <div class="formula">\[ \boldsymbol\mu=E[\mathbf X],\qquad \mathbf C=E\bigl[(\mathbf X-\boldsymbol\mu)(\mathbf X-\boldsymbol\mu)^T\bigr],\qquad C_{ij}=\mathrm{Cov}(X_i,X_j) \]</div>
        <p>Lendo a matriz de covariância \(\mathbf C\) em português: a entrada na <b>linha \(i\), coluna \(j\)</b> guarda a covariância entre \(X_i\) e \(X_j\). Olhe o que isso implica automaticamente:</p>
        <ul>
          <li>Na <b>diagonal principal</b> (\(i=j\)), temos \(\mathrm{Cov}(X_i,X_i)=\mathrm{Var}(X_i)\) — ou seja, a diagonal guarda as próprias variâncias!</li>
          <li>Fora da diagonal, como \(\mathrm{Cov}(X_i,X_j)=\mathrm{Cov}(X_j,X_i)\), a matriz \(\mathbf C\) é sempre <b>simétrica</b> (espelhada pela diagonal) e semidefinida positiva (nenhuma combinação linear pode ter variância negativa).</li>
          <li><b>Transformação linear:</b> se criarmos um novo vetor \(\mathbf Y=A\mathbf X+\mathbf b\), a nova média e a nova matriz de covariância seguem as versões matriciais de \(a\mu+b\) e \(a^2\sigma^2\):
          \[ E[\mathbf Y]=A\boldsymbol\mu+\mathbf b,\qquad \mathbf C_Y=A\,\mathbf C\,A^T \]</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: soma e diferença (fazendo \(A\mathbf C A^T\) passo a passo)</h4>
          <p>Suponha que \((X_1,X_2)^T\) tenha matriz de covariância \(\mathbf C=\begin{pmatrix}4&3\\3&9\end{pmatrix}\). Lendo a matriz: \(\mathrm{Var}(X_1)=4\), \(\mathrm{Var}(X_2)=9\) e \(\mathrm{Cov}(X_1,X_2)=3\).</p>
          <p>Agora definimos \(Y_1=X_1+X_2\) e \(Y_2=X_1-X_2\). Em forma matricial, \(\mathbf Y=A\mathbf X\) com \(A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\). Como \(A\) já é simétrica, sua transposta é igual a ela mesma: \(A^T=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\).</p>
          <p>Vamos calcular \(\mathbf C_Y = A\,\mathbf C\,A^T\) em dois passos, sem pular conta (lembre: linha da primeira vezes coluna da segunda):</p>
          <p><b>Passo 1 — calcular \(A\mathbf C\):</b></p>
          <p>\[ A\mathbf C = \begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}4&3\\3&9\end{pmatrix} = \begin{pmatrix}1\cdot 4+1\cdot 3 & 1\cdot 3+1\cdot 9\\1\cdot 4+(-1)\cdot 3 & 1\cdot 3+(-1)\cdot 9\end{pmatrix} = \begin{pmatrix}7&12\\1&-6\end{pmatrix} \]</p>
          <p><b>Passo 2 — multiplicar o resultado por \(A^T\):</b></p>
          <p>\[ \mathbf C_Y = (A\mathbf C)A^T = \begin{pmatrix}7&12\\1&-6\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix} = \begin{pmatrix}7\cdot 1+12\cdot 1 & 7\cdot 1+12\cdot(-1)\\1\cdot 1+(-6)\cdot 1 & 1\cdot 1+(-6)\cdot(-1)\end{pmatrix} = \begin{pmatrix}19&-5\\-5&7\end{pmatrix} \]</p>
          <p>Vamos conferir na mão com as fórmulas da seção 6-2? \(\mathrm{Var}(Y_1)=4+9+2\cdot 3=19\); \(\mathrm{Var}(Y_2)=4+9-2\cdot 3=7\); e \(\mathrm{Cov}(Y_1,Y_2)=\mathrm{Var}(X_1)-\mathrm{Var}(X_2)=4-9=-5\). Bateu em todas as quatro entradas!</p>
          <p><b>Truque de ouro:</b> \(\mathrm{Var}(\sum X_i)\) é sempre a <b>soma de todas as entradas</b> de \(\mathbf C\) (aqui: \(4+3+3+9=19\)).</p>
        </div>

        <h3>Normal multivariada</h3>
        <p>Dizemos que \(\mathbf X\sim N(\boldsymbol\mu,\mathbf C)\) quando toda combinação linear \(\mathbf a^T\mathbf X = a_1X_1+\cdots+a_nX_n\) tem distribuição normal. Quando \(\mathbf C\) é invertível, a densidade conjunta é:</p>
        <div class="formula">\[ f(\mathbf x)=\frac{1}{(2\pi)^{n/2}\sqrt{\det\mathbf C}}\exp\!\Bigl(-\tfrac12(\mathbf x-\boldsymbol\mu)^T\mathbf C^{-1}(\mathbf x-\boldsymbol\mu)\Bigr) \]</div>
        <p>Não se assuste com o visual dessa fórmula! Compare-a peça por peça com a velha normal 1D, \(\dfrac{1}{\sqrt{2\pi}\,\sigma}\exp\!\bigl(-\tfrac12\tfrac{(x-\mu)^2}{\sigma^2}\bigr)\):</p>
        <ul>
          <li>A fração \(\dfrac{1}{(2\pi)^{n/2}\sqrt{\det\mathbf C}}\) é só a constante de normalização que garante que o volume total sob o "morro" seja 1 (com \(\sqrt{\det\mathbf C}\) no lugar de \(\sigma\)).</li>
          <li>No expoente, \((\mathbf x-\boldsymbol\mu)^T\mathbf C^{-1}(\mathbf x-\boldsymbol\mu)\) faz exatamente o papel de \(\dfrac{(x-\mu)^2}{\sigma^2}\): mede a <b>distância ao quadrado até a média \(\boldsymbol\mu\)</b>, já ajustada pelas variâncias e pelas correlações entre as coordenadas.</li>
        </ul>
        <p>Propriedades que fazem da normal multivariada a queridinha da estatística e do aprendizado de máquina:</p>
        <ul>
          <li><b>Linearidade:</b> transformações lineares de normais conjuntas continuam normais: \(A\mathbf X+\mathbf b\sim N(A\boldsymbol\mu+\mathbf b,\ A\mathbf CA^T)\).</li>
          <li><b>Covariância zero basta:</b> para normais <b>conjuntas</b>, ser <i>não correlacionadas</i> (\(\mathrm{Cov}=0\)) equivale a ser <i>independentes</i> — porque, com \(\mathbf C\) diagonal, a densidade se fatora no produto das normais 1D! (Lembre: isso é falso para distribuições quaisquer.)</li>
          <li><b>Geometria:</b> em 2D, as curvas de nível da densidade são elipses, que ficam mais inclinadas e esticadas conforme a correlação \(\rho\) se aproxima de \(\pm 1\).</li>
        </ul>
        <p>Explore a nuvem de pontos de duas normais com correlação \(\rho\) (experimente \(\rho=0\), positivo e negativo):</p>
        <div class="viz" data-viz="dispersao" data-params='{"rho":0.7}'></div>

        <h3>Como simular no computador</h3>
        <p>Em 1D, para transformar uma normal padrão \(Z\sim N(0,1)\) em \(N(\mu,\sigma^2)\), fazemos \(\mu+\sigma Z\). Em várias dimensões, fazemos a mesma coisa trocando \(\sigma\) por uma "raiz quadrada" da matriz \(\mathbf C\): a <b>fatoração de Cholesky</b> encontra uma matriz triangular \(L\) tal que \(\mathbf C=LL^T\). Aí, se \(\mathbf Z\) tem entradas \(N(0,1)\) independentes, o vetor \(\boldsymbol\mu+L\mathbf Z\) tem exatamente distribuição \(N(\boldsymbol\mu,\mathbf C)\).</p>
        <pre class="python">import numpy as np
C = np.array([[4.0, 3.0], [3.0, 9.0]])
L = np.linalg.cholesky(C)
Z = np.random.randn(2, 100000)
X = L @ Z + np.array([[1.0], [2.0]])
print('media:', X.mean(axis=1))
print('covariancia estimada:')
print(np.cov(X))</pre>

        <div class="atencao"><p><b>Pegadinha:</b> "não correlacionadas implica independentes" só vale quando as variáveis são <i>conjuntamente</i> normais. É possível construir duas variáveis que são normais cada uma isoladamente, têm covariância 0, mas dependem fortemente uma da outra.</p></div>

        <div class="quiz" data-correta="3">
          <p>\(\mathbf C=\begin{pmatrix}2&1\\1&3\end{pmatrix}\). Qual é \(\mathrm{Var}(X_1+X_2)\)?</p>
          <ol><li>5</li><li>6</li><li>7</li></ol>
          <div class="explica">Soma de todas as entradas: \(2+1+1+3=7\), igual a \(2+3+2\cdot1\).</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>Na normal bivariada, \(\mathrm{Cov}(X_1,X_2)=0\) significa que:</p>
          <ol><li>\(X_1=X_2\)</li><li>\(X_1\) e \(X_2\) são independentes</li><li>\(X_1\) e \(X_2\) são constantes</li></ol>
          <div class="explica">Para normais conjuntas, covariância nula implica independência (a densidade se fatora).</div>
        </div>

        <div class="sintese"><ul>
          <li>Vetor de médias \(\boldsymbol\mu\) e matriz de covariância \(\mathbf C\) (\(C_{ij}=\mathrm{Cov}(X_i,X_j)\), variâncias na diagonal).</li>
          <li>\(\mathbf Y=A\mathbf X+\mathbf b\Rightarrow\ E[\mathbf Y]=A\boldsymbol\mu+\mathbf b\) e \(\mathbf C_Y=A\mathbf CA^T\).</li>
          <li>Normal multivariada: generaliza a curva normal 1D; transformações lineares preservam normalidade; não correlacionadas = independentes.</li>
          <li>Simulação: \(\boldsymbol\mu+L\mathbf Z\) com \(\mathbf C=LL^T\) (Cholesky).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-6
    {
      id: '6-6',
      titulo: 'Limite da união',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_2_1_union_bound_and_exten.php',
      html: String.raw`
        <p>A partir daqui começa a segunda metade do capítulo: <b>desigualdades de probabilidade</b>. Na vida real, quase nunca temos a distribuição exata e completa de um sistema — às vezes só sabemos probabilidades individuais, ou só a média, ou só média e variância. As desigualdades permitem dar <b>garantias seguras (tetos ou pisos)</b> mesmo com informação incompleta.</p>

        <p><b>Qual problema o limite da união resolve?</b> Imagine um sistema com 5 componentes, onde cada um falha com chance de 2% por ano. Qual é a chance de <i>pelo menos um</i> falhar? Se você não sabe se as falhas são independentes (talvez um pico de energia derrube dois de uma vez!), não dá para calcular o valor exato. Mas dá para garantir um teto com uma conta de padaria.</p>

        <div class="ideia"><p><b>Ideia central:</b> a probabilidade da união nunca passa da soma das probabilidades individuais. Por quê? Se dois ou mais eventos se sobrepõem, somar suas probabilidades conta a região em comum duas (ou mais) vezes — logo a soma é sempre um <b>limite superior</b> garantido.</p></div>

        <div class="formula">\[ P\Bigl(\bigcup_{i=1}^n A_i\Bigr)\le\sum_{i=1}^nP(A_i) \]</div>
        <p><b>Lendo em português:</b> a chance de acontecer "\(A_1\) ou \(A_2\) ou \(\dots\) ou \(A_n\)" é no máximo \(P(A_1)+P(A_2)+\cdots+P(A_n)\). E o melhor: vale <b>sempre</b>, sem precisar supor independência.</p>
        <p>E se quisermos corrigir a dupla contagem para obter um <b>piso</b> (limite inferior)? Subtraímos todas as interseções de pares — é a desigualdade de <b>Bonferroni</b>:</p>
        <div class="formula">\[ \sum_iP(A_i)-\sum_{i \lt j}P(A_i\cap A_j)\ \le\ P\Bigl(\bigcup_iA_i\Bigr)\ \le\ \sum_iP(A_i) \]</div>

        <p>Veja visualmente no diagrama de Venn para \(A\cup B\cup C\): somar \(P(A)+P(B)+P(C)\) conta as áreas sobrepostas mais de uma vez.</p>
        <div class="viz" data-viz="venn" data-params='{"conjuntos":3,"ops":["A∪B∪C"]}'></div>

        <div class="exemplo"><h4>Exemplo 1: o sistema com 5 componentes</h4>
          <p>Seja \(A_i\) o evento "o componente \(i\) falha" (\(P(A_i)=0{,}02\)). Queremos limitar \(P(A_1\cup\cdots\cup A_5)\):</p>
          <p>\[ P(\text{algum falha}) \le 0{,}02+0{,}02+0{,}02+0{,}02+0{,}02 = 5\cdot 0{,}02 = 0{,}10 = 10\% \]</p>
          <p>Essa garantia de "no máximo 10%" vale para <i>qualquer</i> tipo de dependência. Só para comparar: se as falhas fossem independentes, o valor exato seria \(1-0{,}98^5 = 1-0{,}9039 \approx 9{,}6\%\). Repare como o teto de 10% ficou coladinho no valor exato — isso sempre acontece quando as probabilidades são pequenas!</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: coincidência de aniversários</h4>
          <p>Numa sala com 10 pessoas, seja \(A_{ij}\) o evento "as pessoas \(i\) e \(j\) fazem aniversário no mesmo dia" (desconsiderando anos bissextos, \(P(A_{ij})=1/365\)). Quantos pares existem? \(\binom{10}{2}=\dfrac{10\cdot 9}{2}=45\) pares. Pelo limite da união:</p>
          <p>\[ P(\text{alguma coincidência}) \le 45\cdot\frac{1}{365} = \frac{45}{365} \approx 0{,}1233 \ (12{,}3\%) \]</p>
          <p>O valor exato é \(\approx 11{,}7\%\) — novamente muito próximo! Mas atenção: quando a sala cresce para 40 pessoas, existem \(\binom{40}{2}=\dfrac{40\cdot 39}{2}=780\) pares, e o limite dá \(780/365 \approx 2{,}14 \gt 1\). Como toda probabilidade já é \(\le 1\), esse teto ficou inútil.</p>
        </div>

        <div class="exemplo"><h4>Exemplo 3: corrigindo falsos alarmes em vários testes</h4>
          <p>Você roda 20 testes estatísticos diferentes (por exemplo, testando 20 remédios). Se cada teste tiver 5% de chance de falso alarme, o limite da união avisa que a chance de <i>pelo menos um</i> dar falso alarme pode chegar a \(20\cdot 5\% = 100\%\)! Para garantir que o risco global fique \(\le 5\%\), basta exigir nível \(0{,}05/20=0{,}0025\) em cada teste individual: pelo limite da união, \(20\cdot 0{,}0025 = 0{,}05 = 5\%\). Essa é a famosa <b>correção de Bonferroni</b>.</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> a soma \(\sum P(A_i)\) pode passar de 1 — e nesse caso a desigualdade continua verdadeira, mas não traz nenhuma informação útil. O limite da união brilha quando cada probabilidade é pequena.</p></div>

        <div class="quiz" data-correta="2">
          <p>Eventos \(A\), \(B\), \(C\) com probabilidades 0,1; 0,2; 0,3. O que se pode afirmar sobre \(P(A\cup B\cup C)\)?</p>
          <ol><li>É exatamente 0,6</li><li>É no máximo 0,6</li><li>É pelo menos 0,6</li></ol>
          <div class="explica">Limite da união: no máximo a soma. Só vale a igualdade se os eventos forem disjuntos.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(P(\cup A_i)\le\sum P(A_i)\): teto garantido sem exigir independência.</li>
          <li>Bonferroni: subtrair as interseções de pares fornece um limite inferior.</li>
          <li>Excelente para probabilidades pequenas e para controlar o risco de "alguma coisa dar errado".</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-7
    {
      id: '6-7',
      titulo: 'Desigualdades de Markov e Chebyshev',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_2_2_markov_chebyshev_inequalities.php',
      html: String.raw`
        <p><b>Qual problema elas resolvem?</b> Imagine que você sabe que o salário médio numa cidade é 4.000 reais, mas não tem o gráfico nem a fórmula da distribuição dos salários. Alguém pergunta: "qual é a fração máxima de pessoas que ganha 20.000 reais ou mais?". Parece impossível responder sem mais dados — mas existe uma resposta exata de teto: no máximo \(4000/20000 = 20\%\)!</p>

        <div class="ideia"><p><b>Ideia central:</b> quando você só conhece a <b>média</b> (e sabe que a variável não é negativa), usa <b>Markov</b>. Quando conhece a <b>média e a variância</b>, usa <b>Chebyshev</b>. Os dois limites são <b>frouxos, porém universais</b>: valem para absolutamente qualquer distribuição.</p></div>

        <h3>Desigualdade de Markov (só precisa da média e de \(X\ge 0\))</h3>
        <div class="formula">\[ X\ge 0,\ a\gt 0:\qquad P(X\ge a)\le\frac{E[X]}{a} \]</div>
        <p><b>Lendo em português:</b> se uma quantidade nunca é negativa, a chance de ela atingir pelo menos \(a\) nunca passa de "a média dividida por \(a\)".</p>
        <p><b>Por que isso tem que ser verdade?</b> Pense na intuição dos salários: <b>não dá para mais da metade das pessoas ganhar pelo menos o dobro da média!</b> Se mais de 50% ganhasse \(\ge 2\mu\), só esse grupo já puxaria a média geral acima de \(\mu\), mesmo que todo o resto ganhasse zero (já que ninguém tem salário negativo para compensar). Do mesmo jeito, no máximo \(1/5=20\%\) pode ganhar 5 vezes a média.</p>
        <p>Na forma matemática, a prova tem duas linhas: como \(X\ge 0\), a variável que vale \(a\) quando \(X\ge a\) e \(0\) caso contrário (\(a\cdot\mathbf 1\{X\ge a\}\)) é sempre menor ou igual a \(X\). Tirando a esperança dos dois lados, obtemos \(a\,P(X\ge a)\le E[X]\). Dividindo por \(a\gt 0\), chegamos a Markov! (Note que, se \(X\) pudesse ser negativa, valores negativos grandes poderiam compensar os positivos e quebrar a desigualdade — por isso \(X\ge 0\) é obrigatório.)</p>

        <h3>Desigualdade de Chebyshev (usa média \(\mu\) e desvio padrão \(\sigma\))</h3>
        <p>E se \(X\) puder ser negativa, ou se também conhecermos o quanto ela se espalha em torno da média (\(\sigma^2=\mathrm{Var}(X)\))? Basta aplicar Markov à variável \((X-\mu)^2\), que é <b>sempre não negativa</b> e tem média \(E[(X-\mu)^2]=\sigma^2\):</p>
        <div class="formula">\[ P\bigl(|X-\mu|\ge b\bigr) = P\bigl((X-\mu)^2\ge b^2\bigr) \le \frac{\sigma^2}{b^2} \qquad\Longleftrightarrow\qquad P\bigl(|X-\mu|\ge k\sigma\bigr)\le\frac{1}{k^2} \]</div>
        <p><b>Lendo em português:</b> a chance de uma variável se afastar da média por pelo menos \(k\) desvios padrão é no máximo \(1/k^2\) — para <i>qualquer</i> distribuição com variância finita!</p>
        <ul>
          <li>A chance de cair a mais de \(2\sigma\) da média é no máximo \(1/2^2 = 1/4 = 25\%\).</li>
          <li>A mais de \(3\sigma\): no máximo \(1/3^2 = 1/9 \approx 11{,}1\%\).</li>
          <li>A mais de \(10\sigma\): no máximo \(1/10^2 = 1/100 = 1\%\).</li>
        </ul>
        <p><b>Intuição:</b> a variância mede a média das distâncias ao quadrado até o centro. Se uma fatia grande dos dados ficasse muito longe de \(\mu\), a variância teria que ser enorme — como \(\sigma^2\) é fixa, só uma fração pequena pode morar longe.</p>

        <div class="exemplo"><h4>Exemplo 1: quão frouxos são esses limites?</h4>
          <p>Pegue \(X\sim\mathrm{Exp}(1)\), que tem \(\mu=1\) e \(\sigma=1\), e vamos comparar os tetos para o evento \(X\ge 3\):</p>
          <ul>
            <li><b>Valor exato:</b> \(P(X\ge 3)=e^{-3}\approx 0{,}050\) (5%).</li>
            <li><b>Markov</b> (usando só \(\mu=1\)): \(P(X\ge 3)\le \dfrac{1}{3}\approx 0{,}333\) (33,3%).</li>
            <li><b>Chebyshev</b> (usando \(\mu=1\) e \(\sigma=1\)): note que \(X\ge 3\) significa \(X-1\ge 2\), o que está contido em \(|X-1|\ge 2\) (aqui \(b=2\)). Logo \(P(X\ge 3)\le P(|X-1|\ge 2)\le \dfrac{1^2}{2^2}=\dfrac{1}{4}=0{,}25\) (25%).</li>
          </ul>
          <p>Ambos ficam bem acima dos 5% reais: é o preço que pagamos por não usar a forma da exponencial. Para a normal \(Z\sim N(0,1)\), \(P(|Z|\ge 2)\) vale apenas 4,6%, contra o teto universal de 25% de Chebyshev.</p>
        </div>

        <p>Brinque com o limiar abaixo e compare visualmente a probabilidade exata com os tetos de Markov e Chebyshev:</p>
        <div class="viz" data-viz="desigualdades" data-params='{"dist":"exponencial"}'></div>
        <div class="viz" data-viz="desigualdades" data-params='{"dist":"normal"}'></div>

        <div class="exemplo"><h4>Exemplo 2: tamanho de amostra garantido numa pesquisa</h4>
          <p>Você quer estimar a intenção de voto \(p\) de uma população usando a proporção amostral \(\hat p\) de \(n\) pessoas entrevistadas de forma independente. Sabemos que \(E[\hat p]=p\) e \(\mathrm{Var}(\hat p)=\dfrac{p(1-p)}{n}\).</p>
          <p>Como não conhecemos \(p\), usamos o pior caso possível para \(p(1-p)\): esse produto atinge o valor máximo em \(p=0{,}5\), onde \(0{,}5\cdot 0{,}5 = 1/4\). Logo \(\mathrm{Var}(\hat p)\le \dfrac{1}{4n}\).</p>
          <p>Queremos garantir margem de erro menor que \(0{,}05\) (5 pontos percentuais) com confiança de pelo menos 95% — ou seja, \(P(|\hat p-p|\ge 0{,}05)\le 0{,}05\). Aplicando Chebyshev com \(b=0{,}05\) (\(b^2=0{,}0025\)):</p>
          <p>\[ P(|\hat p-p|\ge 0{,}05) \le \frac{1/(4n)}{0{,}0025} = \frac{1}{0{,}01\,n} = \frac{100}{n} \]</p>
          <p>Exigindo \(\dfrac{100}{n}\le 0{,}05\), multiplicamos por \(n\) e dividimos por \(0{,}05\): \(n\ge \dfrac{100}{0{,}05}=2000\) entrevistados.</p>
          <p>É uma garantia 100% rigorosa e sem aproximações, mas conservadora: usando o Teorema Central do Limite (próximo capítulo), veremos que cerca de 385 pessoas já bastam para a mesma margem!</p>
        </div>

        <div class="atencao"><p><b>Pegadinhas:</b> (1) Markov exige \(X\ge 0\) — nunca aplique se a variável puder assumir valores negativos! (2) Chebyshev limita os <i>dois</i> lados juntos (\(|X-\mu|\ge b\)); para um lado só, ele ainda dá um teto válido, mas ainda mais folgado. (3) Se \(b \lt \sigma\), o limite \(\sigma^2/b^2\) passa de 1 e não informa nada.</p></div>

        <div class="quiz" data-correta="2">
          <p>Uma variável não negativa tem média 10. O melhor limite que Markov dá para \(P(X\ge50)\) é:</p>
          <ol><li>5</li><li>0,2</li><li>0,02</li></ol>
          <div class="explica">\(E[X]/a=10/50=0{,}2\).</div>
        </div>

        <div class="quiz" data-correta="1">
          <p>\(X\) tem média 100 e desvio 5. Pelo Chebyshev, \(P(|X-100|\ge15)\le\)</p>
          <ol><li>1/9</li><li>1/3</li><li>3</li></ol>
          <div class="explica">\(15=3\sigma\), então o limite é \(1/3^2=1/9\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Markov (exige \(X\ge 0\)): \(P(X\ge a)\le E[X]/a\).</li>
          <li>Chebyshev: \(P(|X-\mu|\ge b)\le \sigma^2/b^2\) (ou \(1/k^2\) para \(k\) desvios).</li>
          <li>Universais, porém frouxos: o preço de não conhecer a forma da distribuição.</li>
          <li>Chebyshev será o alicerce da Lei Fraca dos Grandes Números no capítulo 7.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-8
    {
      id: '6-8',
      titulo: 'Limites de Chernoff',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_2_3_chernoff_bounds.php',
      html: String.raw`
        <p><b>Qual problema Chernoff resolve?</b> Acabamos de ver que Chebyshev é frouxo nas caudas: para 3 desvios padrão, ele só garante "no máximo 11,1%", enquanto numa normal a chance real é de 0,3%. Quando conhecemos a <b>MGF</b> da variável (o que é super fácil para somas de independentes!), podemos conseguir limites dramaticamente mais apertados — que caem <i>exponencialmente</i> rápido.</p>

        <div class="ideia"><p><b>Ideia central:</b> aplique Markov não em \(X\), mas em \(e^{sX}\) (que é sempre positiva, mesmo que \(X\) seja negativa!). A função exponencial estica fortemente os valores grandes na cauda, e depois nós escolhemos o parâmetro \(s\) que deixa o teto o menor possível.</p></div>

        <div class="formula">\[ P(X\ge a)\le\min_{s\gt 0}\ e^{-sa}M_X(s)\qquad\qquad P(X\le a)\le\min_{s \lt 0}\ e^{-sa}M_X(s) \]</div>
        <p><b>Lendo em português:</b> para cada número positivo \(s\) que você escolher, \(e^{-sa}M_X(s)\) é um teto válido para \(P(X\ge a)\). Como qualquer \(s\gt 0\) funciona, você gira esse "botão" \(s\) até achar o menor teto possível!</p>
        <p><b>Por que funciona?</b> Para qualquer \(s\gt 0\), a função \(x\mapsto e^{sx}\) é estritamente crescente, então o evento \(X\ge a\) é exatamente o mesmo evento que \(e^{sX}\ge e^{sa}\). Como \(e^{sX}\gt 0\), podemos aplicar Markov sem medo:</p>
        <p>\[ P(X\ge a) = P(e^{sX}\ge e^{sa}) \le \frac{E[e^{sX}]}{e^{sa}} = e^{-sa}M_X(s) \]</p>
        <p>(Para a cauda esquerda \(X\le a\), tomamos \(s\lt 0\): multiplicar por um número negativo inverte a desigualdade, \(X\le a \iff sX\ge sa \iff e^{sX}\ge e^{sa}\), e a mesma conta de Markov vale.)</p>

        <div class="exemplo"><h4>Exemplo 1: cauda da normal padrão passo a passo</h4>
          <p>Para \(Z\sim N(0,1)\), sabemos da tabela da seção 6-3 que \(M_Z(s)=e^{s^2/2}\). Queremos limitar \(P(Z\ge a)\) para \(a\gt 0\):</p>
          <p>\[ P(Z\ge a) \le e^{-sa}\,e^{s^2/2} = e^{-sa + s^2/2} \]</p>
          <p>Como a exponencial é crescente, minimizar \(e^{-sa+s^2/2}\) equivale a minimizar o expoente \(h(s) = -sa + \tfrac12 s^2\). Derivando em \(s\) e igualando a zero:</p>
          <p>\[ h'(s) = -a + s = 0 \ \Rightarrow\ s = a \]</p>
          <p>Substituindo \(s=a\) no expoente: \(-a\cdot a + \tfrac12 a^2 = -\tfrac12 a^2\). Portanto, \(P(Z\ge a)\le e^{-a^2/2}\).</p>
          <p>Testando \(a=3\): Chernoff dá \(e^{-9/2}=e^{-4{,}5}\approx 0{,}0111\) (1,1%); o valor exato de uma cauda é \(\approx 0{,}00135\) (0,135%); já Chebyshev (dois lados) só garantia \(1/9\approx 0{,}111\) (11,1%). Chernoff é 10 vezes mais apertado — e quanto maior \(a\), maior a diferença!</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: 100 moedas justas, chance de pelo menos 70 caras</h4>
          <p>Aqui \(X\sim\mathrm{Bin}(100;\,0{,}5)\), que tem média \(\mu=50\), variância \(\sigma^2=100\cdot 0{,}5\cdot 0{,}5=25\) e MGF \(M_X(s)=\bigl(\tfrac{1+e^s}{2}\bigr)^{100}\). Vamos calcular o teto de Chernoff para \(P(X\ge 70)\):</p>
          <p>Queremos minimizar \(e^{-70s}\bigl(\tfrac{1+e^s}{2}\bigr)^{100}\). É muito mais fácil minimizar o logaritmo disso, \(g(s)=-70s + 100\ln\!\bigl(\tfrac{1+e^s}{2}\bigr)\). Derivando em \(s\):</p>
          <p>\[ g'(s) = -70 + 100\cdot\frac{e^s/2}{(1+e^s)/2} = -70 + 100\,\frac{e^s}{1+e^s} = 0 \]</p>
          <p>Isolando \(e^s\): \(\dfrac{e^s}{1+e^s}=0{,}7 \Rightarrow e^s = 0{,}7 + 0{,}7\,e^s \Rightarrow 0{,}3\,e^s = 0{,}7 \Rightarrow e^s = \dfrac{7}{3}\), logo \(s=\ln(7/3)\approx 0{,}8473\).</p>
          <p>Substituindo de volta em \(g(s)\) (note que \(\tfrac{1+7/3}{2}=\tfrac{10/3}{2}=\tfrac{5}{3}\)):</p>
          <p>\[ g(0{,}8473) = -70(0{,}8473) + 100\ln(5/3) \approx -59{,}31 + 51{,}08 = -8{,}23 \]</p>
          <p>Portanto, \(P(X\ge 70)\le e^{-8{,}23}\approx 0{,}00027\). Veja a comparação com os outros métodos (para Chebyshev, o desvio até a média é \(b=70-50=20\), dando \(25/20^2=25/400\)):</p>
          <table>
            <tr><th>Método</th><th>Cálculo</th><th>Limite para \(P(X\ge 70)\)</th></tr>
            <tr><td>Markov</td><td>\(50/70\)</td><td>\(\approx 0{,}71\) (71%)</td></tr>
            <tr><td>Chebyshev</td><td>\(25/400\)</td><td>\(0{,}0625\) (6,25%)</td></tr>
            <tr><td>Chernoff</td><td>\(e^{-8{,}23}\)</td><td>\(\approx 0{,}00027\) (0,027%)</td></tr>
            <tr><td>Valor exato</td><td>soma binomial</td><td>\(\approx 0{,}000039\) (0,0039%)</td></tr>
          </table>
          <p>Enquanto Markov dizia "no máximo 71%" e Chebyshev dizia "no máximo 6,25%", Chernoff provou na hora que a chance é menor que 0,03%!</p>
        </div>

        <p>Veja o gráfico de \(e^{-sa}M(s)\) conforme variamos \(s\): a curva desce, atinge um fundo de vale e volta a subir. Escolher o \(s\) bem no fundo do vale é a otimização de Chernoff.</p>
        <pre class="python">import numpy as np
from scipy import stats
import matplotlib.pyplot as plt
n, p, a = 100, 0.5, 70
s = np.linspace(0.01, 2, 400)
cota = np.exp(-s * a) * (1 - p + p * np.exp(s)) ** n
s_otimo = s[np.argmin(cota)]
print('melhor s:', round(s_otimo, 3), ' Chernoff:', cota.min())
print('Markov:', n * p / a, ' Chebyshev:', n * p * (1 - p) / (a - n * p) ** 2)
print('exato:', stats.binom.sf(a - 1, n, p))
plt.semilogy(s, cota)
plt.axvline(s_otimo, color='r', ls='--')
plt.xlabel('s')
plt.ylabel('exp(-s a) M(s)')
plt.title('Chernoff: escolher o s que minimiza')
plt.show()</pre>

        <div class="atencao"><p><b>Pegadinha:</b> o sinal de \(s\) sempre segue a cauda. Para a cauda direita (\(X\ge a\)) use \(s\gt 0\); para a cauda esquerda (\(X\le a\)), use \(s \lt 0\). Além disso, Chernoff depende de a MGF existir — não serve para variáveis de cauda pesada como a Cauchy.</p></div>

        <div class="quiz" data-correta="3">
          <p>Qual das três desigualdades costuma dar o limite mais apertado para caudas de somas de muitas variáveis independentes?</p>
          <ol><li>Markov</li><li>Chebyshev</li><li>Chernoff</li></ol>
          <div class="explica">Chernoff usa a MGF inteira e decai exponencialmente; Markov e Chebyshev usam só um ou dois momentos.</div>
        </div>

        <div class="quiz" data-correta="1">
          <p>No limite de Chernoff, o número \(s\) é:</p>
          <ol><li>Um parâmetro livre, escolhido para minimizar o limite</li><li>Sempre igual a 1</li><li>A média de \(X\)</li></ol>
          <div class="explica">Qualquer \(s\gt 0\) gera um limite válido; o melhor é o que minimiza \(e^{-sa}M_X(s)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Chernoff = Markov aplicado a \(e^{sX}\): \(P(X\ge a)\le e^{-sa}M_X(s)\) para todo \(s\gt 0\).</li>
          <li>Minimize em relação a \(s\) (geralmente derivando o logaritmo) para o melhor teto.</li>
          <li>Decaimento exponencial: ordens de grandeza mais apertado que Chebyshev em caudas raras.</li>
          <li>Exige que a MGF exista.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-9
    {
      id: '6-9',
      titulo: 'Desigualdade de Cauchy-Schwarz',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_2_4_cauchy_schwarz.php',
      html: String.raw`
        <p><b>Qual problema ela resolve?</b> Você já aceitou como fato que a correlação \(\rho(X,Y)\) entre duas variáveis nunca passa de \(+1\) nem cai abaixo de \(-1\). Mas <i>por que</i> isso é obrigatório? E, de forma mais geral, se você conhece o tamanho de \(X\) e de \(Y\) separadamente (seus segundos momentos ou variâncias), qual o maior valor possível para a interação \(E[XY]\) entre eles? A resposta é a desigualdade de Cauchy-Schwarz.</p>

        <div class="ideia"><p><b>Ideia central:</b> variáveis aleatórias se comportam exatamente como <b>vetores</b> na geometria, onde \(E[XY]\) faz o papel do produto interno e \(\sqrt{E[X^2]}\) faz o papel do comprimento. Assim como \(|\mathbf u\cdot\mathbf v|=\|\mathbf u\|\|\mathbf v\||\cos\theta|\le\|\mathbf u\|\|\mathbf v\|\), o produto interno nunca supera o produto dos comprimentos.</p></div>

        <div class="formula">\[ \bigl|E[XY]\bigr|\le\sqrt{E[X^2]\,E[Y^2]} \]</div>
        <p><b>Lendo em português:</b> o valor absoluto da média do produto \(XY\) é no máximo a raiz quadrada do produto das médias dos quadrados \(E[X^2]\) e \(E[Y^2]\). A igualdade só acontece quando \(X\) e \(Y\) são perfeitamente proporcionais: \(X=cY\) com probabilidade 1 (vetores apontando exatamente na mesma direção ou em direções opostas).</p>

        <p><b>Por que ela é verdade? (A prova pela parábola):</b> para qualquer número real \(\alpha\), a quantidade \((X-\alpha Y)^2\) nunca é negativa, então sua média também é \(\ge 0\). Abrindo o quadrado e usando a linearidade da esperança:</p>
        <p>\[ 0 \le E\bigl[(X-\alpha Y)^2\bigr] = E[X^2] - 2\alpha\,E[XY] + \alpha^2\,E[Y^2] \]</p>
        <p>Olhe para o lado direito como uma função do 2º grau na variável \(\alpha\): \(A\alpha^2 + B\alpha + C \ge 0\) para todo \(\alpha\), com \(A=E[Y^2]\), \(B=-2E[XY]\) e \(C=E[X^2]\). Uma parábola que nunca fica abaixo do eixo horizontal tem no máximo uma raiz real — ou seja, seu discriminante \(\Delta=B^2-4AC\) precisa ser \(\le 0\):</p>
        <p>\[ (-2E[XY])^2 - 4\,E[Y^2]\,E[X^2] \le 0 \ \Longleftrightarrow\ \bigl(E[XY]\bigr)^2 \le E[X^2]\,E[Y^2] \]</p>
        <p>Tirando a raiz quadrada dos dois lados, obtemos Cauchy-Schwarz!</p>

        <figure class="diagrama">
          <svg viewBox="0 0 320 230" role="img" aria-label="Dois vetores com ângulo theta entre eles e a projeção de um sobre o outro" style="max-width:100%;height:auto">
            <defs><marker id="seta69" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
            <line x1="60" y1="200" x2="270" y2="200" stroke="currentColor" stroke-width="2" marker-end="url(#seta69)"/>
            <line x1="60" y1="200" x2="174.9" y2="103.6" stroke="var(--c2)" stroke-width="2" marker-end="url(#seta69)"/>
            <line x1="174.9" y1="103.6" x2="174.9" y2="200" stroke="var(--muted)" stroke-dasharray="4 3"/>
            <path d="M 100 200 A 40 40 0 0 0 90.6 174.3" fill="none" stroke="currentColor"/>
            <text x="104" y="190" font-size="14" fill="currentColor">θ</text>
            <text x="275" y="204" font-size="13" fill="currentColor">X</text>
            <text x="178" y="100" font-size="13" fill="var(--c2)">Y</text>
            <text x="190" y="218" font-size="12" fill="var(--muted)">projeção de Y sobre X</text>
            <text x="20" y="30" font-size="13" fill="currentColor">cos θ = ρ(X,Y)</text>
            <text x="20" y="48" font-size="12" fill="var(--muted)">(variáveis centradas: X-E[X], Y-E[Y])</text>
          </svg>
          <figcaption>Cauchy-Schwarz equivale a \(|\cos\theta|\le1\). Correlação 1 ou -1: vetores alinhados.</figcaption>
        </figure>

        <h3>Consequências imediatas</h3>
        <ul>
          <li><b>Correlação sempre entre \(-1\) e \(1\):</b> troque \(X\) por \(X-\mu_X\) e \(Y\) por \(Y-\mu_Y\). Então \(E[(X-\mu_X)(Y-\mu_Y)]=\mathrm{Cov}(X,Y)\), \(E[(X-\mu_X)^2]=\mathrm{Var}(X)\) e \(E[(Y-\mu_Y)^2]=\mathrm{Var}(Y)\). Cauchy-Schwarz dá direto \(|\mathrm{Cov}(X,Y)|\le \sqrt{\mathrm{Var}(X)\,\mathrm{Var}(Y)} = \sigma_X\sigma_Y\), isto é, \(|\rho(X,Y)|\le 1\)! E \(|\rho|=1\) só quando \(Y=aX+b\).</li>
          <li><b>Variância nunca é negativa:</b> escolhendo a constante \(Y=1\), temos \(|E[X]|\le \sqrt{E[X^2]\cdot 1}\), logo \((E[X])^2\le E[X^2]\), ou seja, \(\mathrm{Var}(X)=E[X^2]-(E[X])^2\ge 0\).</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: detectando números impossíveis</h4>
          <p><b>Caso 1:</b> sabemos apenas que \(E[X^2]=4\) e \(E[Y^2]=9\), sem nenhuma pista sobre como \(X\) e \(Y\) se relacionam. Mesmo assim, Cauchy-Schwarz garante: \(|E[XY]|\le \sqrt{4\cdot 9}=\sqrt{36}=6\). Ou seja, \(E[XY]\) está obrigatoriamente entre \(-6\) e \(+6\).</p>
          <p><b>Caso 2:</b> num relatório de dados, \(\mathrm{Var}(X)=4\) e \(\mathrm{Var}(Y)=1\), e um colega escreve \(\mathrm{Cov}(X,Y)=3\). Podemos bater o martelo na hora que há um erro de conta: pelo limite de covariância, \(|\mathrm{Cov}(X,Y)|\le\sqrt{4\cdot 1}=\sqrt{4}=2\). Uma covariância de 3 é matematicamente impossível!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> na forma original \(|E[XY]|\le\sqrt{E[X^2]E[Y^2]}\), aparecem os <i>segundos momentos</i> \(E[X^2]\) e \(E[Y^2]\), e não as variâncias. Só quando as médias são zero (ou quando você centra as variáveis em \(X-\mu_X\) e \(Y-\mu_Y\)) é que a fórmula envolve \(\mathrm{Cov}\) e \(\mathrm{Var}\).</p></div>

        <div class="quiz" data-correta="2">
          <p>\(\mathrm{Var}(X)=\mathrm{Var}(Y)=4\). Qual valor de \(\mathrm{Cov}(X,Y)\) é impossível?</p>
          <ol><li>\(-4\)</li><li>5</li><li>3</li></ol>
          <div class="explica">\(|\mathrm{Cov}|\le\sqrt{4\cdot4}=4\). Então 5 é impossível.</div>
        </div>

        <div class="quiz" data-correta="1">
          <p>Em Cauchy-Schwarz a igualdade \(|E[XY]|=\sqrt{E[X^2]E[Y^2]}\) ocorre quando:</p>
          <ol><li>\(X=cY\) (com probabilidade 1)</li><li>\(X\) e \(Y\) são independentes</li><li>\(E[XY]=0\)</li></ol>
          <div class="explica">É o caso dos vetores paralelos. Independência geralmente dá \(E[XY]=E[X]E[Y]\), que costuma ficar bem abaixo do teto.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(|E[XY]|\le\sqrt{E[X^2]E[Y^2]}\), com igualdade se \(X=cY\).</li>
          <li>Aplicada a variáveis centradas, prova que \(|\mathrm{Cov}(X,Y)|\le\sigma_X\sigma_Y\) e \(|\rho|\le 1\).</li>
          <li>Intuição geométrica: produto interno limitado pelo produto dos comprimentos (\(|\cos\theta|\le 1\)).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 6-10
    {
      id: '6-10',
      titulo: 'Desigualdade de Jensen',
      fonte: 'https://www.probabilitycourse.com/chapter6/6_2_5_jensen\'s_inequality.php',
      html: String.raw`
        <p><b>Qual problema Jensen resolve?</b> Um erro super comum em probabilidade é achar que podemos "enfiar a esperança dentro de qualquer função", achando que \(E[g(X)]\) é igual a \(g(E[X])\). Isso só funciona para funções lineares (\(aX+b\))! Para funções curvas — como \(x^2\), \(1/x\), \(\sqrt x\) ou \(\ln x\) — os dois lados são diferentes, e a desigualdade de Jensen diz exatamente <b>qual lado é maior</b>.</p>

        <p>Veja num exemplo do dia a dia: você dirige metade do caminho a 40 km/h e a outra metade a 80 km/h. A média simples dessas duas velocidades é 60 km/h. Mas o tempo gasto por quilômetro não é \(1/60\) h — é <b>maior</b>! Isso é Jensen em ação.</p>

        <div class="ideia"><p><b>Ideia central:</b> quando a função \(g\) é <b>convexa</b> (formato de "tigela" ou "sorriso", curva para cima), qualquer linha reta (corda) ligando dois pontos da curva passa <b>por cima</b> do gráfico. Como a média das saídas \(E[g(X)]\) fica sobre a corda e a saída da média \(g(E[X])\) fica na curva, a média das saídas sempre ganha!</p></div>

        <div class="formula">\[ g\ \text{convexa}:\quad g\bigl(E[X]\bigr)\le E\bigl[g(X)\bigr]\qquad\qquad g\ \text{côncava}:\quad g\bigl(E[X]\bigr)\ge E\bigl[g(X)\bigr] \]</div>
        <p><b>Lendo em português:</b></p>
        <ul>
          <li>Se \(g\) é <b>convexa</b> (tigela, segunda derivada \(g''(x)\ge 0\)): primeiro aplicar a função e depois tirar a média dá <b>mais</b> (ou igual) do que tirar a média primeiro e aplicar a função depois. Exemplos: \(x^2\), \(e^x\), \(|x|\), e \(1/x\) (para \(x\gt 0\)).</li>
          <li>Se \(g\) é <b>côncava</b> (morro, segunda derivada \(g''(x)\le 0\)): o sinal inverte — tirar a média primeiro e aplicar a função depois dá <b>mais</b> (ou igual). Exemplos: \(\ln x\) e \(\sqrt x\).</li>
        </ul>

        <figure class="diagrama">
          <svg viewBox="0 0 400 290" role="img" aria-label="Parábola com corda entre x igual a 1 e x igual a 3 mostrando que a média das imagens fica acima da imagem da média" style="max-width:100%;height:auto">
            <line x1="40" y1="260" x2="370" y2="260" stroke="var(--muted)"/>
            <line x1="40" y1="260" x2="40" y2="15" stroke="var(--muted)"/>
            <polyline points="40,260 80,256.25 120,245 160,226.25 200,200 240,166.25 280,125 320,76.25 360,20" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
            <line x1="120" y1="245" x2="280" y2="125" stroke="var(--c2)" stroke-width="2"/>
            <line x1="200" y1="260" x2="200" y2="185" stroke="var(--muted)" stroke-dasharray="4 3"/>
            <circle cx="120" cy="245" r="4.5" fill="var(--c2)"/><circle cx="280" cy="125" r="4.5" fill="var(--c2)"/>
            <circle cx="200" cy="200" r="5.5" fill="var(--c1)"/><circle cx="200" cy="185" r="5.5" fill="var(--c2)"/>
            <g font-size="12" fill="currentColor">
              <text x="116" y="276">1</text><text x="196" y="276">2</text><text x="276" y="276">3</text>
              <text x="208" y="214" fill="var(--c1)">g(E[X]) = 4</text>
              <text x="208" y="180" fill="var(--c2)">E[g(X)] = 5</text>
              <text x="56" y="250">g(1) = 1</text>
              <text x="236" y="118">g(3) = 9</text>
              <text x="48" y="32">g(x) = x²</text>
            </g>
          </svg>
          <figcaption>\(X\) vale 1 ou 3 com probabilidade 1/2 cada, \(E[X]=2\). A corda fica acima da curva: \(E[g(X)]=5\ge g(2)=4\).</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo 1: a viagem a 40 e 80 km/h</h4>
          <p>Seja \(V\) a velocidade num trecho sorteado: \(40\) ou \(80\) km/h, cada uma com probabilidade \(1/2\). A função que converte velocidade em tempo por quilômetro é \(g(v)=1/v\), que é <b>convexa</b> para \(v\gt 0\) (pois \(g'(v)=-1/v^2\) e \(g''(v)=2/v^3\gt 0\)).</p>
          <p><b>Aplicando a função à média:</b> \(E[V]=\dfrac{40+80}{2}=60\) km/h, então \(g(E[V])=\dfrac{1}{60}\approx 0{,}01667\) h/km (1 minuto por km).</p>
          <p><b>Tirando a média das funções:</b> a 40 km/h você leva \(1/40=0{,}025\) h/km; a 80 km/h você leva \(1/80=0{,}0125\) h/km. A média é:</p>
          <p>\[ E[1/V] = \tfrac12(0{,}025 + 0{,}0125) = 0{,}01875\text{ h/km} \quad (\text{1 min e 7,5 s por km}) \]</p>
          <p>Como previsto por Jensen, \(0{,}01875 \ge 0{,}01667\): você perde mais tempo andando devagar do que consegue recuperar andando rápido!</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: raiz quadrada (função côncava)</h4>
          <p>Seja \(X\) igual a \(1\) ou \(9\), cada um com probabilidade \(1/2\). A média é \(E[X]=\dfrac{1+9}{2}=5\).</p>
          <p>Agora aplique \(g(x)=\sqrt x\) (que é côncava, pois sua curva dobra para baixo):</p>
          <p>\(E[\sqrt X] = \dfrac{\sqrt 1 + \sqrt 9}{2} = \dfrac{1+3}{2} = 2\), enquanto \(\sqrt{E[X]} = \sqrt 5 \approx 2{,}236\).</p>
          <p>De fato, \(E[\sqrt X] = 2 \le 2{,}236 = \sqrt{E[X]}\): como \(\sqrt x\) é côncava, o sinal virou!</p>
        </div>

        <h3>Desigualdades famosas que saem direto de Jensen</h3>
        <ul>
          <li>\((E[X])^2\le E[X^2]\) (usando \(g(x)=x^2\)), que é outra maneira de provar \(\mathrm{Var}(X)\ge 0\).</li>
          <li>\(e^{E[X]}\le E[e^X]\) (usando \(g(x)=e^x\)): a MGF avaliada em \(s=1\) nunca é menor que \(e^{E[X]}\).</li>
          <li>\(E[\ln X]\le \ln E[X]\) (côncava) e \(E[1/X]\ge 1/E[X]\) (convexa), para \(X\gt 0\).</li>
          <li>\(|E[X]|\le E[|X|]\) (usando \(g(x)=|x|\), que forma um "V" convexo).</li>
          <li>Se \(s\ge r\ge 1\): \(\bigl(E|X|^r\bigr)^{1/r}\le\bigl(E|X|^s\bigr)^{1/s}\) (aplicando a função convexa \(u\mapsto u^{s/r}\) a \(|X|^r\)). Esse resultado vai aparecer na convergência em média do capítulo 7.</li>
        </ul>

        <div class="atencao"><p><b>Pegadinha:</b> nunca decore apenas um sinal — sempre confira antes se \(g\) é convexa (\(g''\ge 0\), tigela) ou côncava (\(g''\le 0\), morro). E se \(g\) for uma reta (\(g(x)=ax+b\)), ela é as duas coisas ao mesmo tempo e vale a igualdade exata: \(E[aX+b]=aE[X]+b\).</p></div>

        <div class="quiz" data-correta="2">
          <p>Qual desigualdade é <b>verdadeira</b> para toda variável aleatória \(X\gt 0\) com esperança finita?</p>
          <ol><li>\(E[\sqrt X]\ge\sqrt{E[X]}\)</li><li>\(E[1/X]\ge1/E[X]\)</li><li>\(E[\ln X]\ge\ln E[X]\)</li></ol>
          <div class="explica">\(1/x\) é convexa em \(x\gt 0\), então Jensen dá \(E[1/X]\ge1/E[X]\). \(\sqrt{\ }\) e \(\ln\) são côncavas, e as desigualdades das opções 1 e 3 estão invertidas.</div>
        </div>

        <div class="sintese"><ul>
          <li>Função convexa (\(g''\ge 0\), tigela): \(g(E[X])\le E[g(X)]\).</li>
          <li>Função côncava (\(g''\le 0\), morro): \(g(E[X])\ge E[g(X)]\).</li>
          <li>Função linear: igualdade exata.</li>
          <li>Unifica dezenas de desigualdades clássicas (\(E[X]^2\le E[X^2]\), \(E[1/X]\ge 1/E[X]\), \(E[\ln X]\le\ln E[X]\)).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ Exercícios
    {
      id: '6-ex',
      titulo: 'Exercícios',
      html: String.raw`
        <p>Tente resolver cada um no papel antes de abrir a dica. Os níveis vão de fácil a difícil.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> \(X_1,X_2,X_3\) são i.i.d. Bernoulli(0,3). Calcule \(P(X_1=1,X_2=0,X_3=1)\) e \(P(X_1+X_2+X_3=2)\).</p>
          <details><summary>Dica</summary><p>Na primeira, use independência para multiplicar as probabilidades. Na segunda, lembre que a soma de 3 Bernoullis i.i.d. é uma Binomial(3; 0,3).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Para cada \(X_i\), temos \(P(X_i=1)=0{,}3\) e \(P(X_i=0)=1-0{,}3=0{,}7\).</p>
            <p><b>Primeira parte:</b> como são independentes, multiplicamos as três probabilidades individuais:</p>
            <p>\(P(X_1=1,X_2=0,X_3=1) = P(X_1=1)\,P(X_2=0)\,P(X_3=1) = 0{,}3\cdot 0{,}7\cdot 0{,}3 = 0{,}063\).</p>
            <p><b>Segunda parte:</b> a soma \(S=X_1+X_2+X_3\) conta quantas valeram 1 em 3 tentativas independentes, logo \(S\sim\mathrm{Bin}(3;\,0{,}3)\). Existem \(\binom{3}{2}=3\) ordens possíveis de ter dois 1s e um 0 (110, 101 e 011), cada uma com probabilidade \(0{,}063\):</p>
            <p>\(P(S=2) = \binom{3}{2}(0{,}3)^2(0{,}7)^1 = 3\cdot 0{,}09\cdot 0{,}7 = 0{,}189\).</p>
            <p><b>Resposta:</b> 0,063 e 0,189.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Quatro componentes independentes têm vida \(\mathrm{Exp}(0{,}5)\) por ano. (a) Qual a probabilidade de um sistema <i>em série</i> (precisa de todos) durar mais de 2 anos? (b) E um sistema <i>em paralelo</i> (basta um)?</p>
          <details><summary>Dica</summary><p>Primeiro calcule a chance de um único componente passar de 2 anos: \(P(T\gt 2)=e^{-0{,}5\cdot 2}\). Série = todos vivos. Paralelo = complemento de "todos queimaram".</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Para um único componente com \(\lambda=0{,}5\), a chance de sobreviver a 2 anos é:</p>
            <p>\(P(T\gt 2) = e^{-0{,}5\cdot 2} = e^{-1} \approx 0{,}3679\).</p>
            <p>Logo, a chance de um componente <i>falhar</i> antes de 2 anos é \(P(T\le 2)=1-e^{-1}\approx 0{,}6321\).</p>
            <p><b>(a) Sistema em série:</b> só funciona se todos os 4 sobreviverem. Por independência, multiplicamos quatro vezes:</p>
            <p>\(P(\text{todos}\gt 2) = (e^{-1})^4 = e^{-4} \approx 0{,}0183\) (1,83%).</p>
            <p><b>(b) Sistema em paralelo:</b> funciona se pelo menos um sobreviver. É o complemento de "todos os 4 falharam":</p>
            <p>\(P(\text{pelo menos um}\gt 2) = 1 - P(\text{todos}\le 2) = 1 - (1-e^{-1})^4 \approx 1 - (0{,}6321)^4 \approx 1 - 0{,}1597 = 0{,}8403\) (84,0%).</p>
            <p><b>Resposta:</b> (a) \(\approx 1{,}8\%\); (b) \(\approx 84\%\).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>3.</b> \(\mathrm{Var}(X)=5\), \(\mathrm{Var}(Y)=8\), \(\mathrm{Cov}(X,Y)=-2\), \(E[X]=2\), \(E[Y]=1\). Seja \(W=3X-2Y+1\). Calcule \(E[W]\) e \(\mathrm{Var}(W)\).</p>
          <details><summary>Dica</summary><p>Use linearidade na esperança. Para a variância, lembre que \(\mathrm{Var}(aX+bY+c)=a^2\mathrm{Var}(X)+b^2\mathrm{Var}(Y)+2ab\,\mathrm{Cov}(X,Y)\) — a constante \(c\) não muda a variância.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Esperança</b> (linearidade pura):</p>
            <p>\(E[W] = 3E[X] - 2E[Y] + 1 = 3\cdot 2 - 2\cdot 1 + 1 = 6 - 2 + 1 = 5\).</p>
            <p><b>Variância:</b> somar \(+1\) apenas desloca a variável sem alterar o espalhamento. Aqui \(a=3\) e \(b=-2\) (atenção ao sinal negativo em \(b\) e na covariância!):</p>
            <p>\[ \mathrm{Var}(W) = 3^2\mathrm{Var}(X) + (-2)^2\mathrm{Var}(Y) + 2(3)(-2)\mathrm{Cov}(X,Y) \]</p>
            <p>\[ \mathrm{Var}(W) = 9\cdot 5 + 4\cdot 8 + (-12)\cdot(-2) = 45 + 32 + 24 = 101 \]</p>
            <p><b>Resposta:</b> \(E[W]=5\) e \(\mathrm{Var}(W)=101\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Chamadas de duas operadoras chegam como Poisson independentes, de média 3 e 5 por hora. (a) Qual a probabilidade de o total numa hora ser no máximo 1? (b) Sabendo que o total foi 10, qual a probabilidade de exatamente 4 terem vindo da primeira operadora?</p>
          <details><summary>Dica</summary><p>O total de duas Poissons independentes é Poisson(\(\lambda_1+\lambda_2\)). Quando condicionamos no total \(N=n\), cada chamada independente "escolhe" a operadora 1 com probabilidade \(p=\lambda_1/(\lambda_1+\lambda_2)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Sejam \(X_1\sim\mathrm{Poisson}(3)\) e \(X_2\sim\mathrm{Poisson}(5)\) independentes, e \(N=X_1+X_2\).</p>
            <p><b>(a)</b> Como a família Poisson fecha na soma, \(N\sim\mathrm{Poisson}(3+5)=\mathrm{Poisson}(8)\). "No máximo 1" significa \(N=0\) ou \(N=1\):</p>
            <p>\[ P(N\le 1) = P(N=0) + P(N=1) = e^{-8}\frac{8^0}{0!} + e^{-8}\frac{8^1}{1!} = e^{-8}(1+8) = 9e^{-8} \approx 0{,}00302 \]</p>
            <p><b>(b)</b> Condicionado a \(N=10\), temos \(X_1\mid (N=10) \sim \mathrm{Bin}\!\left(10;\,\dfrac{3}{3+5}\right) = \mathrm{Bin}(10;\,3/8)\). (Afinal, \(P(X_1=4\mid N=10)=\dfrac{P(X_1=4)P(X_2=6)}{P(N=10)}\) simplifica exatamente para a fórmula binomial!)</p>
            <p>Calculando passo a passo: \(\binom{10}{4}=\dfrac{10\cdot 9\cdot 8\cdot 7}{4\cdot 3\cdot 2\cdot 1}=210\), \((3/8)^4 = 0{,}375^4 \approx 0{,}01978\) e \((5/8)^6 = 0{,}625^6 \approx 0{,}05960\):</p>
            <p>\[ P(X_1=4\mid N=10) = 210 \cdot 0{,}01978 \cdot 0{,}05960 \approx 0{,}2475 \]</p>
            <p><b>Resposta:</b> (a) \(\approx 0{,}30\%\); (b) \(\approx 0{,}2475\) (24,75%).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Uma variável tem MGF \(M(s)=0{,}2+0{,}5e^{s}+0{,}3e^{3s}\). Qual é a distribuição? Calcule média e variância a partir da MGF.</p>
          <details><summary>Dica</summary><p>Reescreva o primeiro termo como \(0{,}2\,e^{0\cdot s}\). Lembre que, para variáveis discretas, \(M(s)=\sum p_k\,e^{x_k s}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Identificando a distribuição:</b> escrevendo \(M(s) = 0{,}2\,e^{0\cdot s} + 0{,}5\,e^{1\cdot s} + 0{,}3\,e^{3\cdot s}\) e comparando com a definição \(E[e^{sX}]=\sum P(X=x)\,e^{xs}\), lemos os valores e probabilidades direto da fórmula:</p>
            <ul>
              <li>\(P(X=0)=0{,}2\)</li>
              <li>\(P(X=1)=0{,}5\)</li>
              <li>\(P(X=3)=0{,}3\)</li>
            </ul>
            <p><b>Média e variância pela MGF</b> (derivando termo a termo em \(s\)):</p>
            <p>1ª derivada: \(M'(s) = 0 + 0{,}5\,e^s + 0{,}3\cdot 3\,e^{3s} = 0{,}5\,e^s + 0{,}9\,e^{3s}\). Em \(s=0\): \(E[X]=M'(0)=0{,}5+0{,}9=1{,}4\).</p>
            <p>2ª derivada: \(M''(s) = 0{,}5\,e^s + 0{,}9\cdot 3\,e^{3s} = 0{,}5\,e^s + 2{,}7\,e^{3s}\). Em \(s=0\): \(E[X^2]=M''(0)=0{,}5+2{,}7=3{,}2\).</p>
            <p>Variância: \(\mathrm{Var}(X) = E[X^2] - (E[X])^2 = 3{,}2 - 1{,}4^2 = 3{,}2 - 1{,}96 = 1{,}24\).</p>
            <p><b>Resposta:</b> \(X\in\{0,1,3\}\) com probabilidades \(0{,}2;\,0{,}5;\,0{,}3\); \(E[X]=1{,}4\) e \(\mathrm{Var}(X)=1{,}24\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> \(X\sim\mathrm{Exp}(3)\) e \(Y=2X+1\). Encontre \(M_Y(s)\) e use-a para calcular \(E[Y]\).</p>
          <details><summary>Dica</summary><p>Use a propriedade linear \(M_{aX+b}(s)=e^{bs}M_X(as)\), lembrando da condição de existência \(as \lt \lambda\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 — MGF de \(X\):</b> para \(\mathrm{Exp}(3)\), temos \(M_X(s)=\dfrac{3}{3-s}\), válida para \(s\lt 3\).</p>
            <p><b>Passo 2 — MGF de \(Y=2X+1\):</b> aplicando \(M_{aX+b}(s)=e^{bs}M_X(as)\) com \(a=2\) e \(b=1\):</p>
            <p>\[ M_Y(s) = e^{1\cdot s}\,M_X(2s) = e^{s}\cdot\frac{3}{3-2s} = \frac{3e^s}{3-2s}, \quad\text{para } 2s \lt 3 \text{ (ou seja, } s \lt 1{,}5\text{)} \]</p>
            <p><b>Passo 3 — derivar para achar \(E[Y]\):</b> escrevendo \(M_Y(s) = e^s \cdot 3(3-2s)^{-1}\) e usando a regra do produto (a derivada de \(3(3-2s)^{-1}\) é \(3(-1)(3-2s)^{-2}(-2)=\dfrac{6}{(3-2s)^2}\)):</p>
            <p>\[ M_Y'(s) = e^s\cdot\frac{3}{3-2s} + e^s\cdot\frac{6}{(3-2s)^2} \]</p>
            <p>Avaliando em \(s=0\) (lembre que \(e^0=1\)):</p>
            <p>\[ E[Y] = M_Y'(0) = 1\cdot\frac{3}{3} + 1\cdot\frac{6}{3^2} = 1 + \frac{6}{9} = 1 + \frac{2}{3} = \frac{5}{3} \]</p>
            <p>(Conferindo pela linearidade: \(E[Y]=2E[X]+1=2\cdot\tfrac13+1=\tfrac53\). Bateu certinho!)</p>
            <p><b>Resposta:</b> \(M_Y(s)=\dfrac{3e^s}{3-2s}\) (para \(s\lt 1{,}5\)) e \(E[Y]=5/3\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> Um vetor \((X_1,X_2,X_3)\) tem matriz de covariância \(\mathbf C=\begin{pmatrix}2&1&0\\1&3&-1\\0&-1&4\end{pmatrix}\). Calcule \(\mathrm{Var}(X_1+X_2+X_3)\) e \(\mathrm{Var}(X_1-X_3)\).</p>
          <details><summary>Dica</summary><p>No primeiro item, use o truque "soma de todas as entradas de \(\mathbf C\)". No segundo, leia \(\mathrm{Var}(X_1)\), \(\mathrm{Var}(X_3)\) e \(\mathrm{Cov}(X_1,X_3)\) direto da matriz (ou faça \(\mathbf a^T\mathbf C\mathbf a\) com \(\mathbf a=(1,0,-1)^T\)).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Lendo a matriz \(\mathbf C\): na diagonal estão \(\mathrm{Var}(X_1)=2\), \(\mathrm{Var}(X_2)=3\) e \(\mathrm{Var}(X_3)=4\); fora da diagonal, \(\mathrm{Cov}(X_1,X_2)=1\), \(\mathrm{Cov}(X_1,X_3)=0\) e \(\mathrm{Cov}(X_2,X_3)=-1\).</p>
            <p><b>Primeira parte — \(\mathrm{Var}(X_1+X_2+X_3)\):</b> basta somar todas as 9 entradas de \(\mathbf C\):</p>
            <p>Linha 1: \(2+1+0=3\). Linha 2: \(1+3+(-1)=3\). Linha 3: \(0+(-1)+4=3\). Total: \(3+3+3=9\).</p>
            <p><b>Segunda parte — \(\mathrm{Var}(X_1-X_3)\):</b> usando a fórmula da variância com \(a=1\) e \(b=-1\):</p>
            <p>\(\mathrm{Var}(X_1-X_3) = \mathrm{Var}(X_1) + \mathrm{Var}(X_3) - 2\,\mathrm{Cov}(X_1,X_3) = 2 + 4 - 2\cdot 0 = 6\).</p>
            <p>(Pelo método matricial com \(\mathbf a=(1,0,-1)^T\): \(\mathbf C\mathbf a = (2,2,-4)^T\), e \(\mathbf a^T(\mathbf C\mathbf a)=1\cdot 2 + 0\cdot 2 + (-1)(-4)=6\).)</p>
            <p><b>Resposta:</b> 9 e 6.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> Uma variável tem desvio \(\sigma=10\). Quantas observações i.i.d. garantem, por Chebyshev, que a média amostral fique a menos de 2 unidades da média verdadeira com probabilidade pelo menos 95%?</p>
          <details><summary>Dica</summary><p>A média amostral \(\bar X\) tem média \(\mu\) e variância \(\sigma^2/n\). Aplique Chebyshev a \(P(|\bar X-\mu|\ge 2)\) e imponha que o limite seja \(\le 0{,}05\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Para a média amostral \(\bar X=\dfrac{1}{n}\sum_{i=1}^n X_i\) de observações i.i.d., temos \(E[\bar X]=\mu\) e \(\mathrm{Var}(\bar X)=\dfrac{\sigma^2}{n}=\dfrac{10^2}{n}=\dfrac{100}{n}\).</p>
            <p>Queremos \(P(|\bar X-\mu|\lt 2)\ge 0{,}95\), que é o mesmo que pedir que o erro grande tenha chance pequena: \(P(|\bar X-\mu|\ge 2)\le 0{,}05\).</p>
            <p>Aplicando Chebyshev com \(b=2\) (\(b^2=4\)):</p>
            <p>\[ P(|\bar X-\mu|\ge 2) \le \frac{\mathrm{Var}(\bar X)}{2^2} = \frac{100/n}{4} = \frac{25}{n} \]</p>
            <p>Agora impomos que esse teto seja no máximo \(0{,}05\):</p>
            <p>\[ \frac{25}{n} \le 0{,}05 \ \Rightarrow\ n \ge \frac{25}{0{,}05} = 500 \]</p>
            <p><b>Resposta:</b> \(n\ge 500\) observações.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> \(X\sim\mathrm{Poisson}(4)\). Compare os limites de Markov, Chebyshev e Chernoff para \(P(X\ge10)\) com o valor exato (\(\approx0{,}0081\)).</p>
          <details><summary>Dica</summary><p>Para Poisson(4), \(\mu=\sigma^2=4\) e \(M(s)=e^{4(e^s-1)}\). Em Chernoff, minimize o expoente \(-10s+4(e^s-1)\) derivando em \(s\) e igualando a zero.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Para \(X\sim\mathrm{Poisson}(4)\), temos \(X\ge 0\), média \(\mu=4\), variância \(\sigma^2=4\) e MGF \(M_X(s)=e^{4(e^s-1)}\).</p>
            <p><b>1. Markov:</b> \(P(X\ge 10)\le \dfrac{E[X]}{10} = \dfrac{4}{10} = 0{,}4\) (40%).</p>
            <p><b>2. Chebyshev:</b> como \(X\ge 10\) implica \(X-4\ge 6\) (logo \(|X-4|\ge 6\), ou seja, \(b=6\)):</p>
            <p>\(P(X\ge 10) \le P(|X-4|\ge 6) \le \dfrac{\sigma^2}{6^2} = \dfrac{4}{36} = \dfrac{1}{9} \approx 0{,}111\) (11,1%).</p>
            <p><b>3. Chernoff:</b> \(P(X\ge 10)\le e^{-10s}\,e^{4(e^s-1)} = e^{-10s + 4(e^s-1)}\) para qualquer \(s\gt 0\). Vamos minimizar o expoente \(g(s)=-10s+4(e^s-1)\):</p>
            <p>Derivando em \(s\): \(g'(s) = -10 + 4e^s = 0 \Rightarrow e^s = \dfrac{10}{4} = 2{,}5 \Rightarrow s = \ln(2{,}5) \approx 0{,}9163\).</p>
            <p>Substituindo \(s=0{,}9163\) e \(e^s=2{,}5\) de volta em \(g(s)\):</p>
            <p>\(g(0{,}9163) = -10(0{,}9163) + 4(2{,}5-1) = -9{,}163 + 6 = -3{,}163\).</p>
            <p>Portanto, o limite de Chernoff é \(e^{-3{,}163}\approx 0{,}0423\) (4,23%).</p>
            <p><b>Resposta:</b> Markov 0,400; Chebyshev 0,111; Chernoff 0,0423 — contra o valor exato 0,0081. Chernoff é quase 10 vezes melhor que Markov e quase 3 vezes melhor que Chebyshev.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> Mostre que, para \(X\gt 0\), \(E[X]\cdot E[1/X]\ge1\) de duas maneiras: com Cauchy-Schwarz e com Jensen. Verifique numericamente com \(X\) uniforme em \(\{1,2,4\}\).</p>
          <details><summary>Dica</summary><p>Em Cauchy-Schwarz, escreva o número 1 como o produto \(\sqrt X \cdot \dfrac{1}{\sqrt X}\). Em Jensen, use a função convexa \(g(x)=1/x\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Maneira 1 — Cauchy-Schwarz:</b> defina \(U=\sqrt X\) e \(V=\dfrac{1}{\sqrt X}\) (ambas existem pois \(X\gt 0\)). Note que o produto delas é sempre 1: \(UV = \sqrt X\cdot \dfrac{1}{\sqrt X} = 1\), logo \(E[UV]=E[1]=1\). Além disso, \(U^2=X\) e \(V^2=1/X\). Aplicando \((E[UV])^2 \le E[U^2]\,E[V^2]\):</p>
            <p>\[ 1^2 \le E[X]\cdot E[1/X] \ \Longrightarrow\ E[X]\cdot E[1/X] \ge 1 \]</p>
            <p><b>Maneira 2 — Jensen:</b> para \(x\gt 0\), a função \(g(x)=1/x\) é convexa (pois \(g''(x)=2/x^3\gt 0\)). Por Jensen, \(E[g(X)]\ge g(E[X])\), isto é, \(E[1/X]\ge \dfrac{1}{E[X]}\). Multiplicando os dois lados por \(E[X]\gt 0\), chegamos a \(E[X]\cdot E[1/X]\ge 1\).</p>
            <p><b>Verificação numérica com \(X\) uniforme em \(\{1,2,4\}\):</b> cada valor tem probabilidade \(1/3\).</p>
            <ul>
              <li>\(E[X] = \dfrac{1+2+4}{3} = \dfrac{7}{3} \approx 2{,}3333\).</li>
              <li>\(E[1/X] = \dfrac{1/1 + 1/2 + 1/4}{3} = \dfrac{1{,}75}{3} = \dfrac{7}{12} \approx 0{,}5833\).</li>
              <li>Produto: \(\dfrac{7}{3}\cdot\dfrac{7}{12} = \dfrac{49}{36} \approx 1{,}3611 \ge 1\).</li>
            </ul>
            <p><b>Resposta:</b> demonstrado pelos dois métodos; no exemplo, o produto dá \(49/36 \approx 1{,}361\ge 1\).</p></details>
        </div>
      `,
    },

    // ------------------------------------------------------------------ Resumo
    {
      id: '6-resumo',
      titulo: 'Resumo do capítulo',
      html: String.raw`
        <p>Tabela-cola do capítulo 6 — tudo o que você aprendeu num só lugar para consultar rápido.</p>
        <table>
          <tr><th>Tema</th><th>Fórmula / ideia principal</th></tr>
          <tr><td>Independência mútua</td><td>conjunta = produto das marginais; \(E[\prod X_i]=\prod E[X_i]\) (mais forte que par a par)</td></tr>
          <tr><td>Máximo / mínimo i.i.d.</td><td>\(F_{\max}(t)=F(t)^n\); \(F_{\min}(t)=1-(1-F(t))^n\)</td></tr>
          <tr><td>Média da soma</td><td>\(E[\sum a_iX_i]=\sum a_iE[X_i]\) (vale sempre)</td></tr>
          <tr><td>Variância da soma</td><td>\(\sum\mathrm{Var}(X_i)+2\sum_{i \lt j}\mathrm{Cov}(X_i,X_j)\)</td></tr>
          <tr><td>Distribuição da soma</td><td>convolução de independentes: somar/integrar pares \((x,\,z-x)\)</td></tr>
          <tr><td>Famílias fechadas</td><td>Bin(\(\cdot,p\)), Poisson e Normal; soma de \(n\) Exp(\(\lambda\)) = Gamma(\(n,\lambda\))</td></tr>
          <tr><td>MGF</td><td>\(M_X(s)=E[e^{sX}]\); \(E[X^k]=M_X^{(k)}(0)\); soma de indep. = produto</td></tr>
          <tr><td>Função característica</td><td>\(\varphi_X(t)=E[e^{itX}]\); sempre existe, \(|\varphi_X(t)|\le 1\)</td></tr>
          <tr><td>Vetor aleatório</td><td>\(\boldsymbol\mu\), \(\mathbf C\) (\(C_{ij}=\mathrm{Cov}(X_i,X_j)\)); \(A\mathbf X+\mathbf b\to A\boldsymbol\mu+\mathbf b,\ A\mathbf CA^T\)</td></tr>
          <tr><td>Normal multivariada</td><td>linear preserva normalidade; não correlacionadas = independentes</td></tr>
          <tr><td>Limite da união</td><td>\(P(\cup A_i)\le\sum P(A_i)\) (sem exigir independência)</td></tr>
          <tr><td>Markov</td><td>\(X\ge 0:\ P(X\ge a)\le E[X]/a\) (só precisa da média)</td></tr>
          <tr><td>Chebyshev</td><td>\(P(|X-\mu|\ge b)\le\sigma^2/b^2\) (usa média e variância)</td></tr>
          <tr><td>Chernoff</td><td>\(P(X\ge a)\le\min_{s\gt 0}e^{-sa}M_X(s)\) (usa MGF, decaimento exponencial)</td></tr>
          <tr><td>Cauchy-Schwarz</td><td>\(|E[XY]|\le\sqrt{E[X^2]E[Y^2]}\); garante \(|\rho|\le 1\)</td></tr>
          <tr><td>Jensen</td><td>convexa: \(g(E[X])\le E[g(X)]\); côncava: o inverso</td></tr>
        </table>
        <div class="sintese"><ul>
          <li>Somas de variáveis: média é sempre linear; variância exige atenção às covariâncias; distribuição completa via convolução, MGF ou função característica.</li>
          <li>Limites de probabilidade, do mais simples ao mais apertado: união, Markov (média), Chebyshev (média + variância) e Chernoff (MGF).</li>
          <li>Cauchy-Schwarz limita produtos e correlações; Jensen mostra para qual lado \(E[g(X)]\) e \(g(E[X])\) divergem.</li>
          <li>Próximo passo: o que acontece com somas e médias de muitas variáveis i.i.d. quando \(n\to\infty\) — Lei dos Grandes Números e Teorema Central do Limite (capítulo 7).</li>
        </ul></div>
      `,
    },
  ],
});
