registrarCapitulo('probabilidade', {
  n: 8,
  titulo: 'Inferência estatística I: métodos clássicos',
  objetivos: [
    'Entender amostra aleatória, estatística e distribuição amostral',
    'Construir e avaliar estimadores pontuais (viés, EQM, consistência)',
    'Obter estimadores de máxima verossimilhança e conhecer suas propriedades',
    'Montar e interpretar intervalos de confiança (z, t e qui-quadrado)',
    'Conduzir testes de hipóteses, calcular p-valores e usar a razão de verossimilhança',
    'Ajustar e interpretar uma regressão linear simples por mínimos quadrados',
  ],
  secoes: [
    // ------------------------------------------------------------------ 8-1
    {
      id: '8-1',
      titulo: 'Amostragem aleatória: da amostra à população',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_1_1_random_sampling.php',
      html: String.raw`
        <p>Bem-vindo a uma grande virada do curso! Aqui acontece um <b>giro de 180 graus</b>.</p>
        <p>Nos capítulos 1 a 7, sabíamos a moeda e prevíamos os lançamentos: dizíamos "suponha uma moeda com \(p=0{,}6\); qual a chance de sair 7 caras em 10 lançamentos?". Isso é <b>Probabilidade</b>. Agora invertemos o jogo: <b>vemos os lançamentos e queremos descobrir a moeda</b>. Uma pesquisa ouve 1.000 eleitores e fala em nome de 150 milhões. Como isso funciona? Essa é a missão da <b>inferência estatística</b>: usar uma parte (a amostra) para aprender sobre o todo (a população).</p>

        <div class="ideia"><p><b>Ideia central:</b> a população tem um número fixo e desconhecido, o <b>parâmetro</b> \(\theta\) (como a média real \(\mu\) ou a proporção real \(p\)). Como não conseguimos medir todo mundo, sorteamos uma <b>amostra aleatória</b> \(X_1,\dots,X_n\) — variáveis independentes e com a mesma distribuição da população (<b>i.i.d.</b>). Com os dados em mãos, calculamos uma <b>estatística</b> \(T=g(X_1,\dots,X_n)\) para tentar descobrir \(\theta\).</p></div>

        <p>Antes de avançar, vale fixar três nomes que vão aparecer o tempo todo:</p>
        <ul>
          <li><b>Parâmetro (\(\theta\)):</b> uma característica <i>fixa</i> da população inteira. Na vida real, quase nunca o conhecemos — é exatamente o segredo que queremos desvendar.</li>
          <li><b>Amostra aleatória (\(X_1,\dots,X_n\)):</b> o conjunto de observações sorteadas da população. Dizemos que são <b>i.i.d.</b> porque cada sorteio não influencia o outro (<i>independentes</i>) e todos vêm da mesma população (<i>identicamente distribuídas</i>).</li>
          <li><b>Estatística (\(T\)):</b> qualquer conta feita <i>somente</i> com os dados da amostra (como a média \(\bar X\), o máximo ou a mediana). Como a amostra muda se fizermos outro sorteio, toda estatística é uma <b>variável aleatória</b>.</li>
        </ul>

        <figure class="diagrama">
          <svg viewBox="0 0 620 130" width="100%" role="img" aria-label="Fluxo da inferência: população, amostra, estatística">
            <rect x="10" y="30" width="150" height="60" rx="10" fill="none" stroke="var(--c1)" stroke-width="2"/>
            <text x="85" y="55" text-anchor="middle" font-size="14" fill="currentColor">População</text>
            <text x="85" y="76" text-anchor="middle" font-size="12" fill="var(--muted)">parâmetro θ (fixo)</text>
            <rect x="235" y="30" width="150" height="60" rx="10" fill="none" stroke="var(--c2)" stroke-width="2"/>
            <text x="310" y="55" text-anchor="middle" font-size="14" fill="currentColor">Amostra</text>
            <text x="310" y="76" text-anchor="middle" font-size="12" fill="var(--muted)">X1, X2, ..., Xn</text>
            <rect x="460" y="30" width="150" height="60" rx="10" fill="none" stroke="var(--c3)" stroke-width="2"/>
            <text x="535" y="55" text-anchor="middle" font-size="14" fill="currentColor">Estatística</text>
            <text x="535" y="76" text-anchor="middle" font-size="12" fill="var(--muted)">T = g(X1,...,Xn)</text>
            <line x1="160" y1="60" x2="233" y2="60" stroke="currentColor" stroke-width="2"/>
            <polygon points="235,60 225,55 225,65" fill="currentColor"/>
            <line x1="385" y1="60" x2="458" y2="60" stroke="currentColor" stroke-width="2"/>
            <polygon points="460,60 450,55 450,65" fill="currentColor"/>
            <text x="197" y="50" text-anchor="middle" font-size="11" fill="var(--muted)">sorteio</text>
            <text x="422" y="50" text-anchor="middle" font-size="11" fill="var(--muted)">fórmula</text>
            <path d="M535 92 Q535 122 310 122 Q85 122 85 94" fill="none" stroke="var(--c4)" stroke-width="2" stroke-dasharray="6 4"/>
            <polygon points="85,92 80,102 90,102" fill="var(--c4)"/>
            <text x="310" y="116" text-anchor="middle" font-size="11" fill="var(--c4)">inferência: voltar da estatística ao parâmetro</text>
          </svg>
          <figcaption>A probabilidade vai da população para a amostra; a inferência faz o caminho de volta.</figcaption>
        </figure>

        <p>Como cada sorteio gera uma amostra diferente, nossa estatística \(T\) também muda de amostra para amostra. O histograma de todos os valores que \(T\) pode assumir ao repetirmos o experimento muitas vezes é chamado de <b>distribuição amostral</b> de \(T\). É ela que nos diz quão perto do parâmetro verdadeiro nossa estatística costuma cair.</p>

        <div class="exemplo"><h4>Exemplo: vida de lâmpadas</h4>
        <p>Suponha que a vida útil de uma lâmpada siga uma distribuição exponencial com média verdadeira \(\theta=1000\) horas (na fábrica, esse número seria desconhecido). Sorteamos \(n=25\) lâmpadas e calculamos a média amostral \(\bar X\).</p>
        <p>Pelo que vimos no capítulo 6, para uma exponencial de média \(\theta\), a variância de uma única lâmpada é \(\theta^2\). Portanto, para a média de \(n=25\) lâmpadas:</p>
        <ul>
          <li>\(E[\bar X]=\theta=1000\) h (em média, \(\bar X\) acerta o alvo);</li>
          <li>\(\mathrm{Var}(\bar X)=\dfrac{\theta^2}{n}=\dfrac{1000^2}{25}\), logo o desvio-padrão de \(\bar X\) é \(\dfrac{1000}{\sqrt{25}}=\dfrac{1000}{5}=200\) h.</li>
        </ul>
        <p>Em português claro: cada lote de 25 lâmpadas dá uma média diferente — normalmente por volta de 1000 h, oscilando tipicamente uns 200 h para mais ou para menos. Esse comportamento da média de lote para lote é a <b>distribuição amostral</b> de \(\bar X\).</p></div>

        <p>Veja a distribuição amostral da média nascer abaixo: mesmo quando cada observação individual é bem assimétrica (exponencial), a distribuição das médias de 25 observações já começa a ficar parecida com um sino:</p>
        <div class="viz" data-viz="tlc" data-params='{"base":"exponencial","n":25}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> uma <i>estatística</i> só pode usar os dados da amostra — não pode conter letras desconhecidas da população. Por isso \(\bar X\) é estatística, mas \((\bar X-\mu)/\sigma\) <i>não</i> é quando \(\mu\) e \(\sigma\) são desconhecidos (você nem conseguiria calcular um número para ela!). Mais adiante usaremos expressões assim como ferramentas intermediárias (os <i>pivôs</i>), mas elas não são estatísticas.</p></div>

        <div class="quiz" data-correta="3">
          <p>Se \(\mu\) é desconhecido, qual destes NÃO é uma estatística?</p>
          <ol><li>\(\bar X\)</li><li>\(\max(X_1,\dots,X_n)\)</li><li>\(\bar X-\mu\)</li><li>\(X_1+X_2\)</li></ol>
          <div class="explica">\(\bar X-\mu\) depende do parâmetro \(\mu\), que não conhecemos. Todas as outras usam apenas os dados sorteados.</div>
        </div>

        <div class="sintese"><ul>
          <li>Probabilidade vai da população para a amostra; inferência inverte o jogo e vai da amostra para a população.</li>
          <li>Parâmetro: número fixo e desconhecido da população. Estatística: fórmula calculada só dos dados (portanto, aleatória).</li>
          <li>Amostra aleatória = variáveis i.i.d.; a distribuição dos valores possíveis de uma estatística é sua distribuição amostral.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-2
    {
      id: '8-2',
      titulo: 'Estimação pontual: o que é um estimador',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_2_0_point_estimation.php',
      html: String.raw`
        <p>A forma mais direta de fazer inferência é dar <i>um único número</i> como palpite para o parâmetro desconhecido \(\theta\): a porcentagem de votos de uma candidata, o tempo médio na fila do banco ou o limite máximo de produção de uma máquina. Isso se chama <b>estimação pontual</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> um <b>estimador</b> \(\hat\theta=g(X_1,\dots,X_n)\) é a <i>regra</i> (fórmula) usada para dar o palpite — como depende da amostra sorteada, ele é uma variável aleatória. Já a <b>estimativa</b> é o <i>número concreto</i> que sai da conta depois que coletamos os dados.</p></div>

        <p>Para nunca mais confundir esses nomes, guarde a <b>analogia do bolo da vovó</b>:</p>
        <ul>
          <li><b>Parâmetro (\(\theta\)):</b> é a <i>receita secreta original da vovó</i> — existe uma só, fixa, mas ninguém sabe exatamente qual é.</li>
          <li><b>Estimador (\(\hat\theta\)):</b> é a <i>nossa receita de bolo</i> tentando recriar a da vovó. É o procedimento geral (a fórmula). Cada vez que você faz o bolo com novos ingredientes (nova amostra), o resultado varia um pouquinho.</li>
          <li><b>Estimativa:</b> é o <i>bolo específico que saiu do forno hoje</i> — um objeto concreto, um único número calculado com os dados que você coletou agora.</li>
        </ul>

        <table>
          <tr><th>Conceito</th><th>Na analogia do bolo</th><th>Na estatística</th><th>Notação</th></tr>
          <tr><td><b>Parâmetro</b></td><td>Receita secreta original da vovó</td><td>Número fixo e desconhecido da população</td><td>\(\theta\)</td></tr>
          <tr><td><b>Estimador</b></td><td>Nossa receita (regra de preparo)</td><td>Fórmula aplicada à amostra (variável aleatória)</td><td>\(\hat\theta(X_1,\dots,X_n)\)</td></tr>
          <tr><td><b>Estimativa</b></td><td>O bolo que saiu do forno hoje</td><td>Número obtido para os dados observados</td><td>\(\hat\theta(x_1,\dots,x_n)\)</td></tr>
        </table>

        <div class="exemplo"><h4>Exemplo: descobrindo o limite de uma máquina</h4>
        <p>Uma máquina gera números sorteados uniformemente entre \(0\) e \(\theta\), mas o limite máximo \(\theta\) está apagado no visor. Como podemos estimá-lo a partir de \(n\) valores gerados? Duas ideias bem razoáveis vêm à cabeça:</p>
        <ul>
          <li><b>Estimador 1:</b> \(\hat\theta_1=2\bar X\). Por quê? Porque numa uniforme em \([0,\theta]\), a média teórica fica bem no meio do intervalo, em \(\theta/2\). Logo, dobrar a média da amostra é um palpite natural para \(\theta\).</li>
          <li><b>Estimador 2:</b> \(\hat\theta_2=\max(X_1,\dots,X_n)\). Por quê? Porque nenhum valor pode passar de \(\theta\); então o maior número observado deve estar bem perto do teto.</li>
        </ul>
        <p>Suponha que a máquina imprimiu 5 números: 2,1; 7,4; 5,3; 8,8; 3,6. A soma é 27,2, então a média observada é \(\bar x=27{,}2/5=5{,}44\). Aplicando nossas duas receitas a essa amostra, obtemos duas estimativas diferentes:</p>
        <ul>
          <li>\(\hat\theta_1 = 2 \times 5{,}44 = 10{,}88\);</li>
          <li>\(\hat\theta_2 = \max(2{,}1;\, 7{,}4;\, 5{,}3;\, 8{,}8;\, 3{,}6) = 8{,}8\).</li>
        </ul>
        <p>Qual delas chegou mais perto do \(\theta\) verdadeiro? Com uma amostra só, é impossível saber! O que podemos avaliar não é um bolo isolado, e sim a <i>receita</i>: como cada estimador se comporta se repetirmos o sorteio 5.000 vezes?</p></div>

        <pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
theta, n = 10, 5
X = rng.uniform(0, theta, size=(5000, n))
a = 2 * X.mean(axis=1)      # estimador 1
b = X.max(axis=1)           # estimador 2

fig, ax = plt.subplots(1, 2, figsize=(8, 3), sharey=True)
ax[0].hist(a, bins=40, color="C0"); ax[0].set_title("2 x média")
ax[1].hist(b, bins=40, color="C1"); ax[1].set_title("máximo")
for x in ax:
    x.axvline(theta, color="k", ls="--")
plt.show()
print(a.mean(), b.mean())</pre>

        <p>Olhando o resultado da simulação (com \(\theta=10\)), aparece um dilema interessante: o primeiro estimador (\(2\bar X\)) fica centrado em 10, mas espalha bastante — às vezes chuta 6, às vezes chuta 15! O segundo (\(\max\)) nunca passa de 10 e fica bem concentrado perto dele, mas quase sempre chuta um pouquinho abaixo. Qual receita é "melhor"? Para responder com objetividade, precisamos de réguas para medir a qualidade de um estimador — e é isso que faremos na próxima seção.</p>

        <div class="quiz" data-correta="2">
          <p>Qual afirmação está certa?</p>
          <ol><li>Uma estimativa é uma variável aleatória.</li><li>Um estimador é uma variável aleatória e uma estimativa é um valor numérico dele.</li><li>Estimador e estimativa são a mesma coisa.</li></ol>
          <div class="explica">O estimador é a fórmula aplicada aos dados ainda aleatórios, logo é uma variável aleatória. A estimativa é o número obtido ao substituir os dados já observados nessa fórmula.</div>
        </div>

        <div class="sintese"><ul>
          <li>Parâmetro = valor fixo desconhecido; estimador = regra/fórmula (aleatória); estimativa = número calculado com a amostra real.</li>
          <li>Para o mesmo \(\theta\), quase sempre existem vários estimadores razoáveis.</li>
          <li>Avaliamos um estimador pelo seu desempenho médio em muitas amostras, não por um único palpite.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-3
    {
      id: '8-3',
      titulo: 'Como avaliar um estimador: viés, EQM e consistência',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_2_1_evaluating_estimators.php',
      html: String.raw`
        <p>Imagine um arqueiro atirando várias flechas num alvo cujo centro é o parâmetro verdadeiro \(\theta\). Há duas maneiras de errar: ele pode puxar sistematicamente para o mesmo lado (<b>viés</b>) ou pode espalhar as flechas para todo lado (<b>variância</b>). Um estimador dos sonhos acerta perto do centro <i>e</i> com os tiros bem agrupados.</p>

        <figure class="diagrama">
          <svg viewBox="0 0 560 170" width="100%" role="img" aria-label="Quatro alvos: viés e variância">
            <g fill="none" stroke="currentColor" stroke-opacity="0.35">
              <circle cx="70" cy="65" r="55"/><circle cx="70" cy="65" r="35"/><circle cx="70" cy="65" r="15"/>
              <circle cx="210" cy="65" r="55"/><circle cx="210" cy="65" r="35"/><circle cx="210" cy="65" r="15"/>
              <circle cx="350" cy="65" r="55"/><circle cx="350" cy="65" r="35"/><circle cx="350" cy="65" r="15"/>
              <circle cx="490" cy="65" r="55"/><circle cx="490" cy="65" r="35"/><circle cx="490" cy="65" r="15"/>
            </g>
            <g fill="var(--c1)">
              <circle cx="66" cy="63" r="4"/><circle cx="75" cy="68" r="4"/><circle cx="70" cy="58" r="4"/><circle cx="63" cy="72" r="4"/><circle cx="77" cy="62" r="4"/>
            </g>
            <g fill="var(--c2)">
              <circle cx="182" cy="42" r="4"/><circle cx="238" cy="90" r="4"/><circle cx="212" cy="25" r="4"/><circle cx="186" cy="98" r="4"/><circle cx="240" cy="58" r="4"/><circle cx="204" cy="68" r="4"/>
            </g>
            <g fill="var(--c3)">
              <circle cx="372" cy="40" r="4"/><circle cx="379" cy="47" r="4"/><circle cx="374" cy="52" r="4"/><circle cx="367" cy="45" r="4"/><circle cx="381" cy="40" r="4"/>
            </g>
            <g fill="var(--c4)">
              <circle cx="478" cy="22" r="4"/><circle cx="522" cy="30" r="4"/><circle cx="512" cy="58" r="4"/><circle cx="492" cy="44" r="4"/><circle cx="530" cy="62" r="4"/><circle cx="502" cy="28" r="4"/>
            </g>
            <g font-size="11" text-anchor="middle" fill="currentColor">
              <text x="70" y="140">viés baixo</text><text x="70" y="154">variância baixa</text>
              <text x="210" y="140">viés baixo</text><text x="210" y="154">variância alta</text>
              <text x="350" y="140">viés alto</text><text x="350" y="154">variância baixa</text>
              <text x="490" y="140">viés alto</text><text x="490" y="154">variância alta</text>
            </g>
          </svg>
          <figcaption>O centro do alvo é o parâmetro \(\theta\). Cada ponto é uma estimativa de uma amostra diferente.</figcaption>
        </figure>

        <div class="formula">\[ B(\hat\theta)=E[\hat\theta]-\theta \qquad\qquad \mathrm{EQM}(\hat\theta)=E\big[(\hat\theta-\theta)^2\big]=\mathrm{Var}(\hat\theta)+B(\hat\theta)^2 \]</div>

        <p>Traduzindo essa fórmula famosa para o português direto:</p>
        <p style="text-align:center;"><b>erro total² = espalhamento dos tiros + (distância média do centro)²</b></p>
        <p>Elevamos o erro \((\hat\theta-\theta)\) ao quadrado para que erros para cima e para baixo não se cancelem e para penalizar mais os erros grandões. Essa nota geral é o <b>erro quadrático médio</b> (EQM, ou MSE em inglês). Quanto menor o EQM, melhor o estimador.</p>

        <div class="ideia"><p><b>Ideia central:</b> dizemos que \(\hat\theta\) é <b>não viesado</b> quando \(B(\hat\theta)=0\), isto é, \(E[\hat\theta]=\theta\) (na média de muitas amostras, acerta o centro). O <b>EQM</b> junta viés e variância numa única nota. E um estimador é <b>consistente</b> se, conforme coletamos mais dados (\(n\to\infty\)), ele se aproxima cada vez mais de \(\theta\) em probabilidade — o que acontece garantidamente se tanto o viés quanto a variância forem para zero.</p></div>

        <div class="exemplo"><h4>Exemplo: voltando à máquina uniforme \([0,\theta]\) — contas passo a passo</h4>
        <p>Agora podemos resolver o duelo da seção anterior entre \(\hat\theta_1=2\bar X\) e \(\hat\theta_2=\max(X_1,\dots,X_n)\) sem pular nenhuma passagem!</p>

        <p><b>Estimador 1 (\(\hat\theta_1=2\bar X\)):</b></p>
        <p>Lembrando da distribuição Uniforme em \([0,\theta]\) (capítulo 4): cada observação tem média \(E[X_i]=\theta/2\) e variância \(\mathrm{Var}(X_i)=\theta^2/12\). Como a amostra é i.i.d.:</p>
        <ul>
          <li><b>Esperança e viés:</b> \(E[2\bar X]=2\,E[\bar X]=2\cdot\dfrac{\theta}{2}=\theta\). Logo o viés é \(B_1=\theta-\theta=0\) (é não viesado!).</li>
          <li><b>Variância:</b> lembre que multiplicar por 2 multiplica a variância por \(2^2=4\):
          \[ \mathrm{Var}(2\bar X)=4\,\mathrm{Var}(\bar X)=4\cdot\frac{\theta^2/12}{n}=\frac{\theta^2}{3n}. \]</li>
          <li><b>EQM:</b> como o viés é zero, \(\mathrm{EQM}_1=\dfrac{\theta^2}{3n}+0^2=\dfrac{\theta^2}{3n}\).</li>
        </ul>

        <p><b>Estimador 2 (\(M=\max(X_1,\dots,X_n)\)):</b></p>
        <p>Primeiro achamos a distribuição de \(M\). Para o máximo ser menor ou igual a \(x\), <i>todas</i> as \(n\) observações independentes precisam ser \(\le x\):</p>
        \[ F_M(x)=P(M\le x)=P(X_1\le x)\cdots P(X_n\le x)=\left(\frac{x}{\theta}\right)^n \qquad (0\le x\le\theta). \]
        <p>Derivando \(F_M(x)\) em relação a \(x\), obtemos a densidade \(f_M(x)=\dfrac{n x^{n-1}}{\theta^n}\). Agora calculamos média, variância e EQM:</p>
        <ul>
          <li><b>Esperança:</b>
          \[ E[M]=\int_0^\theta x\cdot\frac{n x^{n-1}}{\theta^n}\,dx=\frac{n}{\theta^n}\int_0^\theta x^n\,dx=\frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1}=\frac{n}{n+1}\theta. \]</li>
          <li><b>Viés:</b> \(B_2=E[M]-\theta=\dfrac{n}{n+1}\theta-\theta=-\dfrac{\theta}{n+1}\). É negativo porque o máximo sempre fica um pouquinho abaixo de \(\theta\).</li>
          <li><b>Variância:</b> primeiro calculamos \(E[M^2]=\int_0^\theta x^2\cdot\frac{n x^{n-1}}{\theta^n}\,dx=\frac{n}{n+2}\theta^2\). Daí:
          \[ \mathrm{Var}(M)=E[M^2]-(E[M])^2=\left(\frac{n}{n+2}-\frac{n^2}{(n+1)^2}\right)\theta^2=\frac{n(n+1)^2-n^2(n+2)}{(n+1)^2(n+2)}\theta^2=\frac{n\,\theta^2}{(n+1)^2(n+2)}. \]</li>
          <li><b>EQM:</b> somando variância e viés ao quadrado (colocando no mesmo denominador \((n+1)^2(n+2)\)):
          \[ \mathrm{EQM}_2=\frac{n\,\theta^2}{(n+1)^2(n+2)}+\frac{\theta^2}{(n+1)^2}=\frac{n+(n+2)}{(n+1)^2(n+2)}\theta^2=\frac{2(n+1)}{(n+1)^2(n+2)}\theta^2=\frac{2\theta^2}{(n+1)(n+2)}. \]</li>
        </ul>
        <p>Agora compare os números na tabela:</p>
        <table>
          <tr><th>n</th><th>EQM de \(2\bar X\)</th><th>EQM do máximo</th></tr>
          <tr><td>5</td><td>\(0{,}0667\,\theta^2\)</td><td>\(0{,}0476\,\theta^2\)</td></tr>
          <tr><td>50</td><td>\(0{,}00667\,\theta^2\)</td><td>\(0{,}00075\,\theta^2\)</td></tr>
        </table>
        <p>Olha que surpresa! O estimador <i>viesado</i> (o máximo) vence — e de goleada quando \(n\) cresce! Os dois são consistentes (o EQM dos dois vai a zero), mas o máximo encolhe o erro muito mais rápido: na ordem de \(1/n^2\), contra \(1/n\) do \(2\bar X\).</p></div>

        <div class="atencao"><p><b>Pegadinha:</b> "não viesado" não significa automaticamente "melhor". Muitas vezes, aceitar um pouquinho de viés compra uma redução enorme na variância — o famoso <b>trade-off viés–variância</b>.</p></div>

        <div class="quiz" data-correta="1">
          <p>Um estimador tem variância 4 e viés \(-1\). Qual é o EQM?</p>
          <ol><li>5</li><li>3</li><li>4</li><li>17</li></ol>
          <div class="explica">EQM = Var + viés² = 4 + (−1)² = 4 + 1 = 5. O sinal do viés some ao elevar ao quadrado.</div>
        </div>

        <div class="sintese"><ul>
          <li>Viés: distância média até o alvo. Variância: espalhamento dos palpites.</li>
          <li>\(\mathrm{EQM}=\mathrm{Var}+\text{viés}^2\): erro total² = espalhamento dos tiros + (distância do centro)².</li>
          <li>Consistência: com mais dados, o estimador converge para o parâmetro verdadeiro.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-4
    {
      id: '8-4',
      titulo: 'Média e variância amostrais',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_2_2_point_estimators_for_mean_and_var.php',
      html: String.raw`
        <p>Dois estimadores aparecem em praticamente toda análise de dados: um para o centro da população (a média \(\mu\)) e outro para a dispersão (a variância \(\sigma^2\)). E aqui mora uma das perguntas mais clássicas de quem estuda Estatística pela primeira vez: <b>por que a variância amostral \(S^2\) divide por \(n-1\) e não por \(n\)?</b></p>

        <div class="formula">\[ \bar X=\frac1n\sum_{i=1}^n X_i \qquad\qquad S^2=\frac1{n-1}\sum_{i=1}^n\big(X_i-\bar X\big)^2 \]</div>

        <div class="ideia"><p><b>Ideia central:</b> \(\bar X\) é não viesado para \(\mu\) (\(E[\bar X]=\mu\)) e tem variância \(\mathrm{Var}(\bar X)=\sigma^2/n\). Já \(S^2\) é não viesado para \(\sigma^2\) (\(E[S^2]=\sigma^2\)), e é justamente o divisor \(n-1\) que garante isso. O desvio-padrão da média \(\bar X\) se chama <b>erro padrão</b>: vale \(\sigma/\sqrt n\) e é estimado por \(S/\sqrt n\).</p></div>

        <p><b>A intuição do \(n-1\) antes das contas:</b> se você conhecesse a média verdadeira \(\mu\) da população, mediria a dispersão pelos desvios \((X_i-\mu)^2\) e dividiria por \(n\) sem problema algum. Mas você <i>não</i> conhece \(\mu\) — então usa \(\bar X\) no lugar dele. Só que \(\bar X\) foi calculado usando os próprios dados! Ele fica sempre "puxado" para o meio da amostra, artificialmente mais perto dos pontos do que o verdadeiro \(\mu\). Por isso, medir desvios até \(\bar X\) sempre dá uma soma menor do que medir até \(\mu\). Dividir por \(n-1\) (um número um pouco menor que \(n\)) dá exatamente o empurrãozinho para cima que corrige essa subestimação!</p>

        <p><b>A prova limpa em 3 passos:</b> vamos conferir que \(E\big[\sum_{i=1}^n (X_i-\bar X)^2\big]=(n-1)\sigma^2\).</p>
        <ol>
          <li><b>Abrir o quadrado e somar:</b>
          \[ \sum_{i=1}^n (X_i-\bar X)^2 = \sum_{i=1}^n \big(X_i^2 - 2X_i\bar X + \bar X^2\big) = \sum_{i=1}^n X_i^2 - 2\bar X\underbrace{\sum_{i=1}^n X_i}_{n\bar X} + n\bar X^2 = \sum_{i=1}^n X_i^2 - n\bar X^2. \]</li>
          <li><b>Usar o truque \(E[Y^2]=\mathrm{Var}(Y)+(E[Y])^2\) em cada pedaço:</b>
          <ul>
            <li>Para cada observação individual: \(E[X_i^2]=\sigma^2+\mu^2\).</li>
            <li>Para a média amostral: \(E[\bar X^2]=\mathrm{Var}(\bar X)+(E[\bar X])^2=\dfrac{\sigma^2}{n}+\mu^2\).</li>
          </ul></li>
          <li><b>Tirar a esperança e cancelar o que sobra:</b>
          \[ E\left[\sum_{i=1}^n (X_i-\bar X)^2\right] = n(\sigma^2+\mu^2) - n\left(\frac{\sigma^2}{n}+\mu^2\right) = n\sigma^2 + n\mu^2 - \sigma^2 - n\mu^2 = (n-1)\sigma^2. \]</li>
        </ol>
        <p>Pronto! Como a soma dos quadrados dos desvios tem esperança \((n-1)\sigma^2\), ao dividir por \(n-1\) obtemos exatamente \(E[S^2]=\sigma^2\). Existe também um jeito rápido de lembrar: os \(n\) desvios \((X_i-\bar X)\) sempre somam zero, então só \(n-1\) deles podem variar livremente — dizemos que há <b>\(n-1\) graus de liberdade</b>.</p>

        <div class="exemplo"><h4>Exemplo: cinco medições</h4>
        <p>Dados: 4, 7, 5, 8, 6 (\(n=5\)).</p>
        <ul>
          <li><b>Média:</b> \(\bar x=(4+7+5+8+6)/5=30/5=6\).</li>
          <li><b>Desvios \((x_i-\bar x)\):</b> \(-2,\, 1,\, -1,\, 2,\, 0\) (note que somam zero!).</li>
          <li><b>Quadrados dos desvios:</b> \(4,\, 1,\, 1,\, 4,\, 0\), soma igual a \(10\).</li>
          <li><b>Variância e desvio-padrão amostrais:</b> \(s^2=10/(5-1)=10/4=2{,}5\) e \(s=\sqrt{2{,}5}\approx1{,}58\).</li>
          <li><b>Erro padrão da média:</b> \(s/\sqrt5\approx1{,}58/2{,}24\approx0{,}71\).</li>
        </ul>
        <p>Repare na diferença: \(s\approx1{,}58\) mede o quanto os <i>dados individuais</i> variam entre si; já o erro padrão \(0{,}71\) mede o quanto a <i>média</i> \(\bar x\) oscilaria se repetíssemos o experimento com outras 5 medições. Se tivéssemos dividido por \(n=5\), teríamos \(10/5=2\), um valor sistematicamente baixo.</p></div>

        <p>Simule abaixo e compare os dois divisores lado a lado: note como o viés de dividir por \(n\) fica bem visível quando \(n\) é pequeno:</p>
        <div class="viz" data-viz="estimador" data-params='{"n":5}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> \(S^2\) é não viesado para \(\sigma^2\), mas ao tirar a raiz quadrada, \(S\) <i>não</i> é exatamente não viesado para \(\sigma\) (a raiz quadrada é côncava, o que faz \(E[S]\lt\sigma\)). Ainda assim, o viés é pequeno e desaparece quando \(n\) cresce.</p></div>

        <div class="quiz" data-correta="2">
          <p>Para \(n=1\), a variância amostral \(S^2\) (divisor \(n-1\)) ...</p>
          <ol><li>vale sempre zero e está correta</li><li>não está definida: com um só dado não há como estimar dispersão</li><li>vale \(X_1^2\)</li></ol>
          <div class="explica">Com \(n=1\) temos \(0/0\). Faz todo sentido: com uma única observação é impossível saber o quanto a população varia — há \(1-1=0\) graus de liberdade.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\bar X\) é não viesado para \(\mu\), com variância \(\sigma^2/n\) e erro padrão \(\sigma/\sqrt n\) (estimado por \(S/\sqrt n\)).</li>
          <li>\(S^2\) divide por \(n-1\) porque \(\bar X\) fica artificialmente perto dos dados; dividir por \(n\) subestimaria \(\sigma^2\).</li>
          <li>Desvio-padrão \(S\) mede a dispersão dos dados; erro padrão \(S/\sqrt n\) mede a incerteza da média.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-5
    {
      id: '8-5',
      titulo: 'Máxima verossimilhança: a ideia',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_2_3_max_likelihood_estimation.php',
      html: String.raw`
        <p>Você lança uma moeda 10 vezes e vê 7 caras. Alguém pergunta: "qual é a probabilidade \(p\) de cara dessa moeda?". Você provavelmente responderia \(0{,}7\) na hora. Mas <i>por que</i> \(0{,}7\) parece melhor que \(0{,}5\) ou \(0{,}2\)? Porque, se a moeda tivesse \(p=0{,}7\), observar 7 caras em 10 lançamentos seria <b>o mais provável possível</b>! Foi transformando esse bom senso em matemática que Ronald Fisher criou o método mais famoso da estatística: a <b>Estimação por Máxima Verossimilhança (EMV)</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> os dados \(x_1,\dots,x_n\) já foram observados e estão fixos na mesa. Agora testamos todos os valores candidatos de \(\theta\) e escolhemos aquele que dá a maior probabilidade (no caso discreto) ou a maior densidade conjunta (no caso contínuo) para a amostra que realmente apareceu. Essa função de \(\theta\) é a <b>verossimilhança</b> \(L(\theta)\).</p></div>

        <p><b>Por que \(L(\theta)\) multiplica as probabilidades ou densidades?</b> Porque nossa amostra é i.i.d. (observações independentes). A probabilidade conjunta de observar \(x_1\) <i>e</i> \(x_2\) <i>e</i> ... <i>e</i> \(x_n\) ao mesmo tempo é simplesmente o produto das probabilidades individuais:</p>

        <div class="formula">\[ L(\theta)=\prod_{i=1}^n f(x_i;\theta) \qquad\qquad \hat\theta_{EMV}=\arg\max_\theta L(\theta)=\arg\max_\theta \ln L(\theta) \]</div>

        <p>Não se assuste com a notação \(\arg\max_\theta L(\theta)\)! Traduzindo para o português: ela significa apenas <b>"o valor de \(\theta\) que faz a curva \(L(\theta)\) atingir o pico mais alto"</b>. E por que podemos maximizar \(\ell(\theta)=\ln L(\theta)\) em vez de \(L(\theta)\)? Porque o logaritmo é uma função sempre crescente: o pico continua exatamente no mesmo lugar, mas o logaritmo transforma aquele produto chato numa <b>soma</b> facílima de derivar!</p>

        <p><b>Receita em 4 passos:</b> (1) monte o produto \(L(\theta)\); (2) aplique \(\ln\) para obter \(\ell(\theta)=\ln L(\theta)\); (3) derive \(\ell(\theta)\) em relação a \(\theta\) e iguale a zero; (4) confira que o ponto encontrado é mesmo um máximo.</p>

        <div class="exemplo"><h4>Exemplo 1: Bernoulli (a moeda) — passo a passo</h4>
        <p>Lançamos uma moeda \(n\) vezes e observamos \(k\) caras (\(1\)) e \(n-k\) coroas (\(0\)). Cada cara contribui com \(p\) e cada coroa com \((1-p)\):</p>
        <ol>
          <li><b>Verossimilhança:</b> \(L(p)=p^k(1-p)^{n-k}\).</li>
          <li><b>Log-verossimilhança:</b> aplicando \(\ln(a^b)=b\ln a\) e \(\ln(AB)=\ln A+\ln B\):
          \[ \ell(p)=\ln L(p)=k\ln p+(n-k)\ln(1-p). \]</li>
          <li><b>Derivar em \(p\) e igualar a zero:</b> lembrando que \(\frac{d}{dp}\ln p=\frac{1}{p}\) e, pela regra da cadeia, \(\frac{d}{dp}\ln(1-p)=\frac{-1}{1-p}\):
          \[ \ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}=0 \;\Rightarrow\; \frac{k}{p}=\frac{n-k}{1-p}. \]
          Multiplicando em cruz: \(k(1-p)=p(n-k) \Rightarrow k-kp=np-kp \Rightarrow k=np \Rightarrow \hat p=\dfrac{k}{n}\).</li>
          <li><b>Conferir máximo:</b> \(\ell''(p)=-\frac{k}{p^2}-\frac{n-k}{(1-p)^2}\lt 0\), então é realmente um pico!</li>
        </ol>
        <p>Com 7 caras em 10 lançamentos: \(\hat p=7/10=0{,}7\). Veja nos números: \(L(0{,}7)=0{,}7^7\cdot 0{,}3^3\approx 0{,}00222\), mais que o dobro de \(L(0{,}5)=0{,}5^{10}\approx 0{,}00098\).</p></div>
        <div class="viz" data-viz="verossimilhanca" data-params='{"modelo":"bernoulli"}'></div>

        <div class="exemplo"><h4>Exemplo 2: Exponencial — passo a passo</h4>
        <p>Tempos de atendimento (em minutos): 1,2; 0,8; 2,5; 0,5 (\(n=4\)), modelados por \(f(x;\lambda)=\lambda e^{-\lambda x}\).</p>
        <ol>
          <li><b>Verossimilhança:</b> multiplicando as \(n\) densidades, os \(\lambda\) viram \(\lambda^n\) e os expoentes se somam:
          \[ L(\lambda)=\prod_{i=1}^n \lambda e^{-\lambda x_i}=\lambda^n e^{-\lambda\sum_{i=1}^n x_i}. \]</li>
          <li><b>Log-verossimilhança:</b> como \(\ln(e^u)=u\):
          \[ \ell(\lambda)=n\ln\lambda - \lambda\sum_{i=1}^n x_i. \]</li>
          <li><b>Derivar em \(\lambda\) e igualar a zero:</b> note que \(\sum x_i\) é apenas um número constante em relação a \(\lambda\):
          \[ \ell'(\lambda)=\frac{n}{\lambda}-\sum_{i=1}^n x_i=0 \;\Rightarrow\; \frac{n}{\lambda}=\sum_{i=1}^n x_i \;\Rightarrow\; \hat\lambda=\frac{n}{\sum_{i=1}^n x_i}=\frac{1}{\bar x}. \]</li>
          <li><b>Conferir máximo:</b> \(\ell''(\lambda)=-\frac{n}{\lambda^2}\lt 0\), confirmado!</li>
        </ol>
        <p>Para nossos dados: \(\sum x_i=1{,}2+0{,}8+2{,}5+0{,}5=5\) e \(n=4\), logo \(\bar x=1{,}25\) min e \(\hat\lambda=4/5=0{,}8\) atendimentos por minuto.</p></div>
        <div class="viz" data-viz="verossimilhanca" data-params='{"modelo":"exponencial"}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> \(L(\theta)\) <i>não</i> é uma distribuição de probabilidade de \(\theta\) — ela não soma nem integra \(1\) quando variamos \(\theta\). Pense nela como uma <i>pontuação de compatibilidade</i> que serve para comparar candidatos a \(\theta\) entre si.</p></div>

        <div class="quiz" data-correta="3">
          <p>Por que se maximiza \(\ln L\) em vez de \(L\)?</p>
          <ol><li>Porque \(L\) não tem máximo</li><li>Porque o ln muda a posição do máximo, melhorando o resultado</li><li>Porque o ln é crescente (mesmo ponto de máximo) e transforma o produto numa soma, mais fácil de derivar</li></ol>
          <div class="explica">Como o logaritmo é estritamente crescente, \(L\) e \(\ln L\) atingem o pico no mesmo valor de \(\theta\), mas derivar uma soma é muito mais simples do que derivar um produto de \(n\) termos.</div>
        </div>

        <div class="sintese"><ul>
          <li>EMV = valor de \(\theta\) que faz a verossimilhança \(L(\theta)\) atingir o pico mais alto para os dados observados.</li>
          <li>\(L(\theta)\) é um produto porque a amostra é i.i.d.; aplicar \(\ln\) transforma o produto em soma.</li>
          <li>Bernoulli: \(\hat p=\bar x\). Exponencial: \(\hat\lambda=1/\bar x\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-6
    {
      id: '8-6',
      titulo: 'Máxima verossimilhança: mais exemplos',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_2_3_max_likelihood_estimation.php',
      html: String.raw`
        <p>Vamos praticar a receita do EMV em mais dois modelos super famosos — Poisson e Normal — e depois conhecer um caso especial em que derivar não resolve o problema e precisamos usar o olhar gráfico.</p>

        <div class="exemplo"><h4>Exemplo 1: Poisson — passo a passo</h4>
        <p>Na Poisson de taxa \(\lambda\), cada contagem tem probabilidade \(P(X=x_i)=\dfrac{e^{-\lambda}\lambda^{x_i}}{x_i!}\).</p>
        <ol>
          <li><b>Verossimilhança:</b> multiplicando para \(i=1,\dots,n\):
          \[ L(\lambda)=\prod_{i=1}^n \frac{e^{-\lambda}\lambda^{x_i}}{x_i!}=\frac{e^{-n\lambda}\,\lambda^{\sum x_i}}{\prod_{i=1}^n x_i!}. \]</li>
          <li><b>Log-verossimilhança:</b>
          \[ \ell(\lambda)=-n\lambda+\left(\sum_{i=1}^n x_i\right)\ln\lambda-\sum_{i=1}^n\ln(x_i!). \]
          Repare que o último termo, \(-\sum\ln(x_i!)\), não tem \(\lambda\) em lugar nenhum — na derivada ele vira zero!</li>
          <li><b>Derivar em \(\lambda\) e igualar a zero:</b>
          \[ \ell'(\lambda)=-n+\frac{\sum_{i=1}^n x_i}{\lambda}=0 \;\Rightarrow\; \frac{\sum_{i=1}^n x_i}{\lambda}=n \;\Rightarrow\; \hat\lambda=\frac{\sum_{i=1}^n x_i}{n}=\bar x. \]</li>
        </ol>
        <p>Ou seja, a melhor estimativa para a taxa média de eventos é simplesmente a média amostral \(\bar x\).</p></div>

        <div class="exemplo"><h4>Exemplo 2: Normal (dois parâmetros: \(\mu\) e \(\sigma^2\)) — passo a passo</h4>
        <p>Agora há dois parâmetros desconhecidos ao mesmo tempo! O truque para não se enrolar com raízes e quadrados é chamar a variância de \(v=\sigma^2\). A densidade é \(f(x_i;\mu,v)=\dfrac{1}{\sqrt{2\pi v}}\exp\!\left(-\dfrac{(x_i-\mu)^2}{2v}\right)\).</p>
        <ol>
          <li><b>Log-verossimilhança:</b> multiplicando as \(n\) densidades e aplicando \(\ln\) (lembrando que \(\ln\frac{1}{\sqrt{2\pi v}}=-\frac{1}{2}\ln(2\pi)-\frac{1}{2}\ln v\)):
          \[ \ell(\mu,v)=-\frac{n}{2}\ln(2\pi)-\frac{n}{2}\ln v-\frac{1}{2v}\sum_{i=1}^n(x_i-\mu)^2. \]</li>
          <li><b>Derivada parcial em \(\mu\):</b> os dois primeiros termos não dependem de \(\mu\); no último, derivamos \((x_i-\mu)^2\) pela regra da cadeia obtendo \(2(x_i-\mu)(-1)\):
          \[ \frac{\partial\ell}{\partial\mu}=-\frac{1}{2v}\sum_{i=1}^n 2(x_i-\mu)(-1)=\frac{1}{v}\sum_{i=1}^n(x_i-\mu)=0 \;\Rightarrow\; \sum_{i=1}^n x_i - n\mu=0 \;\Rightarrow\; \hat\mu=\bar x. \]</li>
          <li><b>Derivada parcial em \(v=\sigma^2\):</b> lembrando que \(\frac{d}{dv}(\ln v)=\frac{1}{v}\) e \(\frac{d}{dv}\left(\frac{1}{v}\right)=-\frac{1}{v^2}\), e substituindo \(\mu=\bar x\):
          \[ \frac{\partial\ell}{\partial v}=-\frac{n}{2v}+\frac{1}{2v^2}\sum_{i=1}^n(x_i-\bar x)^2=0 \;\Rightarrow\; \frac{n}{2v}=\frac{1}{2v^2}\sum_{i=1}^n(x_i-\bar x)^2. \]
          Multiplicando os dois lados por \(2v^2\) e dividindo por \(n\):
          \[ \hat\sigma^2=\frac{1}{n}\sum_{i=1}^n(x_i-\bar x)^2. \]</li>
        </ol>
        <p><b>Olho vivo:</b> o EMV da variância divide por \(n\), e não por \(n-1\)! Portanto, ele é <b>viesado</b>: \(E[\hat\sigma^2]=\frac{n-1}{n}\sigma^2\). Nos dados 4, 7, 5, 8, 6 da seção 8-4, o EMV dá \(\hat\sigma^2=10/5=2\), contra \(s^2=2{,}5\).</p></div>

        <div class="exemplo"><h4>Exemplo 3: Uniforme em \([0,\theta]\) — o caso sem derivada</h4>
        <p>A densidade é \(1/\theta\) quando \(0\le x\le\theta\), e zero fora desse intervalo. Agora pense com calma: se um dos dados observados foi \(8{,}8\), o limite \(\theta\) <i>pode</i> ser \(7\)? De jeito nenhum! Com \(\theta=7\), observar \(8{,}8\) teria probabilidade zero. Para que a amostra inteira caiba em \([0,\theta]\), precisamos de \(\theta\ge\max x_i\). Logo:</p>
        \[ L(\theta)=\begin{cases}\theta^{-n}, & \theta\ge\max x_i\\[2pt] 0, & \theta\lt\max x_i\end{cases} \]
        <p>Se você tentar derivar \(\theta^{-n}\), obtém \(-n\theta^{-n-1}\), que nunca dá zero! Por quê? Porque \(\theta^{-n}\) só desce conforme \(\theta\) aumenta. Então o ponto mais alto do gráfico está exatamente na <i>fronteira</i> onde a curva começa: \(\hat\theta=\max x_i\). Para a amostra da seção 8-2 (máximo 8,8), \(\hat\theta=8{,}8\).</p></div>

        <figure class="diagrama">
          <svg viewBox="0 0 520 200" width="100%" role="img" aria-label="Verossimilhança da uniforme">
            <line x1="40" y1="170" x2="500" y2="170" stroke="currentColor"/>
            <line x1="60" y1="20" x2="60" y2="170" stroke="currentColor"/>
            <line x1="60" y1="170" x2="200" y2="170" stroke="var(--c3)" stroke-width="3"/>
            <line x1="200" y1="170" x2="200" y2="40" stroke="var(--c3)" stroke-width="1.5" stroke-dasharray="4 3"/>
            <polyline points="200,40 220,65.9 240,85.9 260,101.4 280,113.6 300,123.3 320,131.1 340,137.3 360,142.4 380,146.6 400,150 420,152.9 440,155.3 460,157.2" fill="none" stroke="var(--c1)" stroke-width="3"/>
            <circle cx="200" cy="40" r="5" fill="var(--c1)"/>
            <text x="200" y="188" text-anchor="middle" font-size="12" fill="currentColor">máx = 8,8</text>
            <text x="500" y="188" text-anchor="end" font-size="12" fill="currentColor">θ</text>
            <text x="70" y="30" font-size="12" fill="currentColor">L(θ)</text>
            <text x="118" y="158" text-anchor="middle" font-size="11" fill="var(--muted)">L = 0</text>
            <text x="330" y="105" font-size="12" fill="var(--c1)">L cai como θ^(-n)</text>
          </svg>
          <figcaption>O pico é no menor θ possível que ainda "explica" a amostra: o máximo observado.</figcaption>
        </figure>

        <div class="atencao"><p><b>Pegadinha:</b> o EMV <i>não</i> promete ser não viesado para amostras pequenas — tanto na uniforme (\(E[\max]=\frac{n}{n+1}\theta\)) quanto na variância normal ele subestima um pouco. Mesmo assim, com amostras grandes esse viés desaparece, como veremos já na próxima seção.</p></div>

        <div class="quiz" data-correta="2">
          <p>Amostra de uma uniforme em \([0,\theta]\): 3, 9, 6, 4. O EMV de \(\theta\) é:</p>
          <ol><li>5,5 (a média)</li><li>9 (o máximo)</li><li>11 (o dobro da média)</li></ol>
          <div class="explica">Como 9 foi observado, \(\theta\) não pode ser menor que 9 (senão \(L(\theta)=0\)). Entre os valores \(\ge 9\), \(\theta^{-n}\) atinge seu maior valor logo no menor deles: 9.</div>
        </div>

        <div class="sintese"><ul>
          <li>Poisson: \(\hat\lambda=\bar x\). Normal: \(\hat\mu=\bar x\) e \(\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2\).</li>
          <li>Quando o intervalo de valores possíveis depende de \(\theta\) (como na uniforme), a derivada não zera — olhe o gráfico e procure o pico na fronteira.</li>
          <li>EMVs podem ter um pequeno viés em amostras pequenas, mas brilham quando \(n\) cresce.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-7
    {
      id: '8-7',
      titulo: 'Propriedades assintóticas do EMV',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_2_4_asymptotic_probs_of_MLE.php',
      html: String.raw`
        <p>Você acabou de ver que o EMV pode ter um pequeno viés em amostras pequenas. Então por que estatísticos e cientistas de dados usam o EMV para quase tudo? Porque, quando o tamanho da amostra \(n\) cresce (no regime <i>assintótico</i>), o EMV ganha quatro "superpoderes" ao mesmo tempo.</p>

        <div class="ideia"><p><b>Ideia central:</b> sob condições suaves de regularidade, quando \(n\) é grande o EMV é:</p>
        <ol>
          <li><b>Consistente:</b> converge para o valor verdadeiro \(\theta\) (qualquer viés some!).</li>
          <li><b>Assintoticamente normal:</b> sua distribuição amostral fica parecida com uma curva normal centrada em \(\theta\).</li>
          <li><b>Assintoticamente eficiente:</b> entre todos os estimadores razoáveis, atinge a menor variância possível no limite.</li>
          <li><b>Invariante:</b> se \(\hat\theta\) é o EMV de \(\theta\), então o EMV de qualquer função \(g(\theta)\) é simplesmente \(g(\hat\theta)\) — e isso vale até para \(n\) pequeno!</li>
        </ol></div>

        <div class="formula">\[ \hat\theta_{EMV}\;\approx\;N\!\Big(\theta,\;\frac1{n\,I(\theta)}\Big),\qquad I(\theta)=-E\!\left[\frac{\partial^2}{\partial\theta^2}\ln f(X;\theta)\right] \]</div>

        <p>O termo \(I(\theta)\) se chama <b>informação de Fisher</b>. O que essa segunda derivada assustadora mede, na prática? A <b>curvatura</b> do topo da montanha de \(\ln L(\theta)\)!</p>
        <p>Pense assim: se o pico de \(\ln L(\theta)\) é bem pontudo (alta curvatura), dar um passinho para o lado já faz a verossimilhança despencar — sinal de que os dados apontam com firmeza onde está \(\theta\), deixando a variância \(1/(nI(\theta))\) bem pequena. Se o topo é largo e achatado (baixa curvatura), vários valores de \(\theta\) parecem quase igualmente plausíveis — logo a incerteza é maior. Como no máximo a curva abre para baixo, a segunda derivada é negativa; o sinal de menos na frente serve só para deixar \(I(\theta)\) positivo.</p>

        <figure class="diagrama">
          <svg viewBox="0 0 480 230" width="100%" role="img" aria-label="Curvatura do log da verossimilhança para n pequeno e n grande">
            <line x1="30" y1="200" x2="450" y2="200" stroke="currentColor"/>
            <polyline points="97.1,48.6 108.6,47.5 120,46.4 131.4,45.5 142.9,44.6 154.3,43.8 165.7,43.1 177.1,42.4 188.6,41.9 200,41.4 211.4,41 222.9,40.6 234.3,40.3 245.7,40.2 257.1,40 268.6,40 280,40 291.4,40.2 302.9,40.3 314.3,40.6 325.7,41 337.1,41.4 348.6,41.9 360,42.4 371.4,43.1 382.9,43.8 394.3,44.6 405.7,45.5 417.1,46.4 428.6,47.5" fill="none" stroke="var(--c2)" stroke-width="3"/>
            <polyline points="97.1,125.7 108.6,114.7 120,104.4 131.4,94.9 142.9,86.1 154.3,78.1 165.7,70.9 177.1,64.4 188.6,58.7 200,53.7 211.4,49.5 222.9,46.1 234.3,43.4 245.7,41.5 257.1,40.4 268.6,40 280,40.4 291.4,41.5 302.9,43.4 314.3,46.1 325.7,49.5 337.1,53.7 348.6,58.7 360,64.4 371.4,70.9 382.9,78.1 394.3,86.1 405.7,94.9 417.1,104.4 428.6,114.7" fill="none" stroke="var(--c1)" stroke-width="3"/>
            <line x1="268.6" y1="30" x2="268.6" y2="200" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity="0.6"/>
            <text x="268.6" y="218" text-anchor="middle" font-size="12" fill="currentColor">estimativa (p chapéu = 0,7)</text>
            <text x="105" y="170" font-size="12" fill="var(--c1)" text-anchor="middle">n = 100: pico fino</text>
            <text x="360" y="32" font-size="12" fill="var(--c2)" text-anchor="middle">n = 10: pico achatado</text>
            <text x="40" y="20" font-size="12" fill="currentColor">ln L(p) relativo ao máximo</text>
          </svg>
          <figcaption>Com mais dados a curva fica mais fechada: poucos valores de p ainda explicam bem a amostra.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: precisão do EMV na moeda</h4>
        <p>Para uma única jogada Bernoulli, a informação de Fisher vale \(I(p)=\dfrac{1}{p(1-p)}\). Jogando na fórmula assintótica, vem \(\mathrm{Var}(\hat p)\approx\dfrac{1}{nI(p)}=\dfrac{p(1-p)}{n}\) — exatamente o que já sabíamos para a média amostral \(\bar X\)!</p>
        <p>Com 70 caras em \(n=100\), temos \(\hat p=0{,}7\) e erro padrão estimado \(\sqrt{0{,}7\cdot 0{,}3/100}\approx 0{,}046\). Pela normalidade assintótica, \(\hat p\pm 1{,}96\cdot 0{,}046\) produz uma faixa aproximada de \([0{,}61;\,0{,}79]\) (na seção 8-9 daremos o nome oficial disso: intervalo de confiança).</p>
        <p><b>Invariância na prática:</b> quer estimar a variância \(p(1-p)\) dessa moeda? Não precisa derivar nada de novo! Basta substituir \(p\) por \(\hat p\): o EMV é \(\hat p(1-\hat p)=0{,}7\cdot 0{,}3=0{,}21\).</p></div>

        <p>Vamos testar a teoria simulando 5.000 amostras de tamanho \(n=50\) de uma exponencial com \(\lambda=2\), e comparar o histograma de \(\hat\lambda=1/\bar X\) com a curva normal prevista pela teoria (desvio-padrão \(\lambda/\sqrt n\)):</p>
        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

rng = np.random.default_rng(2)
lam, n = 2.0, 50
est = 1 / rng.exponential(1 / lam, size=(5000, n)).mean(axis=1)

xs = np.linspace(est.min(), est.max(), 200)
plt.hist(est, bins=40, density=True, alpha=0.6)
plt.plot(xs, norm.pdf(xs, lam, lam / np.sqrt(n)), "k")
plt.title("EMV de lambda (n=50) e a normal assintótica")
plt.show()
print(est.mean(), est.std(), lam / np.sqrt(n))</pre>
        <p>A média das estimativas fica só um tiquinho acima de 2 (um viés minúsculo de cerca de \(2/(n-1)\)), e o desvio-padrão fica pertinho de \(2/\sqrt{50}\approx 0{,}28\). Conforme \(n\) cresce, o viés some e a curva normal encaixa como uma luva.</p>

        <div class="quiz" data-correta="1">
          <p>Se o EMV de \(\theta\) vale 3, qual é o EMV de \(\theta^2\)?</p>
          <ol><li>9, pela invariância</li><li>É preciso recalcular a verossimilhança em \(\theta^2\)</li><li>\(\sqrt3\)</li></ol>
          <div class="explica">Pela propriedade da invariância, o EMV de \(g(\theta)\) é \(g(\hat\theta)\). Aqui \(g(\theta)=\theta^2\), então \(g(3)=3^2=9\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Para \(n\) grande, o EMV é consistente, assintoticamente normal e eficiente (menor variância possível).</li>
          <li>Informação de Fisher \(I(\theta)\) mede a curvatura do log da verossimilhança: pico fino = maior precisão.</li>
          <li>Invariância: se \(\hat\theta\) é o EMV de \(\theta\), então \(g(\hat\theta)\) é o EMV de \(g(\theta)\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-8
    {
      id: '8-8',
      titulo: 'Intervalos de confiança: a ideia',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_3_1_gen_framework_of_int_estimation.php',
      html: String.raw`
        <p>Dizer apenas "a média é 5,4" esconde uma informação vital: será que 5,4 veio de 5 medições ou de 5.000? Se outra amostra fosse sorteada, o número mudaria. Muito mais honesto é dar uma <b>faixa de valores plausíveis</b>: "entre 5,0 e 5,8, com 95% de confiança". Assim você entrega o palpite e, junto com ele, o tamanho da incerteza.</p>

        <div class="ideia"><p><b>Ideia central:</b> um <b>intervalo de confiança</b> (IC) de nível \(1-\alpha\) é um par de estatísticas \([L,U]\) — calculadas a partir dos dados e, portanto, <b>aleatórias</b> — construído de modo que</p></div>
        <div class="formula">\[ P\big(L\le\theta\le U\big)\ge 1-\alpha \]</div>
        <p>Aqui \(1-\alpha\) é o <b>nível de confiança</b> (em geral 90%, 95% ou 99%, correspondendo a \(\alpha=0{,}10\), \(0{,}05\) ou \(0{,}01\)).</p>

        <p><b>Desmistificando o "95% de confiança":</b> essa é, disparado, a maior fonte de confusão em Estatística! Guarde esta imagem: imagine jogar uma argola tentando acertar um pino cravado no chão. O pino é o parâmetro \(\theta\) — ele está <b>fixo</b>, não se mexe! Quem varia de jogada para jogada é a argola (o intervalo \([L,U]\)). Dizer "95% de confiança" significa que <b>se repetirmos o experimento 100 vezes, cerca de 95 dos 100 intervalos gerados vão capturar o \(\theta\) verdadeiro</b> (e uns 5 vão passar ao lado).</p>

        <p>Veja essa ideia acontecendo ao vivo na simulação: cada barra horizontal é o IC gerado por uma amostra diferente; a linha vertical marca o verdadeiro parâmetro fixo:</p>
        <div class="viz" data-viz="ic" data-params='{"n":30,"confianca":0.95}'></div>

        <div class="atencao"><p><b>Pegadinha clássica:</b> depois que você coletou os dados e calculou um intervalo concreto — digamos, \([5{,}0;\,5{,}8]\) — não há mais nada de aleatório nele: ou o número fixo \(\theta\) está lá dentro, ou não está! Por isso, dizer "há 95% de probabilidade de \(\theta\) estar entre 5,0 e 5,8" está tecnicamente errado na visão clássica. O correto é: <i>"o método usado para produzir este intervalo acerta o alvo em 95% das amostras"</i>.</p></div>

        <div class="exemplo"><h4>O que deixa o intervalo mais largo ou mais estreito?</h4>
        <ul>
          <li><b>Maior confiança</b> (trocar 95% por 99%): o intervalo fica <b>mais largo</b>. Se você quer errar o pino menos vezes, precisa de uma argola maior — mais segurança custa precisão.</li>
          <li><b>Amostra maior (\(n\) maior):</b> o intervalo fica <b>mais estreito</b>, pois a largura encolhe proporcionalmente a \(1/\sqrt n\). Atenção à raiz quadrada: para cortar a margem de erro pela metade, é preciso <b>quadruplicar</b> o tamanho da amostra!</li>
          <li><b>Dados mais espalhados (\(\sigma\) maior):</b> mais barulho na população obriga o intervalo a ficar <b>mais largo</b>.</li>
        </ul></div>
        <p>Experimente no visual acima: mude a confiança para 0,99 ou aumente o \(n\), e observe o efeito imediato na largura das barras e na taxa de acerto.</p>

        <div class="quiz" data-correta="2">
          <p>Em 1.000 amostras, calculamos um IC de 90% para \(\mu\) em cada uma. Aproximadamente quantos conterão \(\mu\)?</p>
          <ol><li>10</li><li>900</li><li>500</li><li>1.000</li></ol>
          <div class="explica">O nível de confiança é a taxa de sucesso do método a longo prazo: cerca de 90% dos 1.000 intervalos, ou seja, aproximadamente 900.</div>
        </div>

        <div class="quiz" data-correta="3">
          <p>Para que a margem de erro de um IC seja metade da atual, o tamanho da amostra deve ...</p>
          <ol><li>dobrar</li><li>ficar 1,4 vezes maior</li><li>quadruplicar</li></ol>
          <div class="explica">A margem de erro é proporcional a \(1/\sqrt n\). Para dividi-la por 2, precisamos dobrar \(\sqrt n\), o que significa multiplicar \(n\) por \(2^2=4\).</div>
        </div>

        <div class="sintese"><ul>
          <li>IC: intervalo aleatório \([L,U]\) com \(P(L\le\theta\le U)\ge 1-\alpha\).</li>
          <li>\(\theta\) é fixo e o intervalo é aleatório: 95% de confiança significa que o método captura \(\theta\) em cerca de 95 a cada 100 repetições.</li>
          <li>Largura cresce com a confiança e com \(\sigma\), e diminui como \(1/\sqrt n\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-9
    {
      id: '8-9',
      titulo: 'Construindo intervalos: pivôs e o TLC',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_3_2_finding_interval_estimators.php',
      html: String.raw`
        <p>Beleza, entendemos o que é um intervalo de confiança — mas como fabricar a fórmula dele? O truque genial se chama <b>pivô</b>: uma expressão que mistura os dados e o parâmetro desconhecido \(\theta\), mas cuja distribuição de probabilidade é totalmente conhecida e <i>não</i> depende de \(\theta\).</p>

        <div class="ideia"><p><b>Ideia central:</b> pegue um pivô \(Q(X_1,\dots,X_n;\theta)\) de distribuição conhecida. Encontre dois números \(a\) e \(b\) que encerram área \(1-\alpha\) no meio dessa distribuição: \(P(a\le Q\le b)=1-\alpha\). Depois, use álgebra simples para isolar \(\theta\) no meio da desigualdade!</p></div>

        <p><b>Caso clássico — média com \(\sigma\) conhecido (teste/IC z):</b> quando a população é normal com desvio-padrão \(\sigma\) conhecido, a média padronizada \(Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\) segue sempre \(N(0,1)\), não importa qual seja \(\mu\). Logo \(Z\) é um pivô! Veja o isolamento em 3 linhas:</p>
        \[ P\!\left(-z_{\alpha/2}\le \frac{\bar X-\mu}{\sigma/\sqrt n}\le z_{\alpha/2}\right)=1-\alpha \]
        <p>Multiplicando tudo por \(\sigma/\sqrt n\), depois subtraindo \(\bar X\) e trocando o sinal para deixar \(\mu\) positivo no centro, chegamos à fórmula famosa:</p>
        <div class="formula">\[ \bar X\;\pm\; z_{\alpha/2}\,\frac{\sigma}{\sqrt n} \]</div>

        <p>Os valores críticos \(z_{\alpha/2}\) (que deixam área \(\alpha/2\) em cada ponta da normal padrão) mais usados são estes:</p>
        <table>
          <tr><th>Confiança (\(1-\alpha\))</th><th>90%</th><th>95%</th><th>99%</th></tr>
          <tr><td>\(z_{\alpha/2}\)</td><td>1,645</td><td>1,960</td><td>2,576</td></tr>
        </table>
        <div class="viz" data-viz="continua" data-params='{"dist":"normal","valores":{"mu":0,"sigma":1},"area":true}'></div>

        <p><b>Quando usar a fórmula \(z\)?</b> Em duas situações: (1) quando \(\sigma\) é <b>conhecido</b> (se os dados forem normais, o IC é exato; se não forem, vale aproximadamente para \(n\) grande pelo Teorema Limite Central do capítulo 7); e (2) quando \(\sigma\) é desconhecido, mas a amostra é <b>grande</b> (por exemplo, \(n\ge 30\) ou \(50\)): aí trocamos \(\sigma\) por \(S\) e o TLC garante uma boa aproximação.</p>

        <div class="exemplo"><h4>Exemplo 1: média com \(\sigma\) conhecido</h4>
        <p>Temos \(n=36\), \(\bar x=52\) e \(\sigma=9\), e queremos um IC de 95% (\(z_{0{,}025}=1{,}96\)).</p>
        <ul>
          <li><b>Erro padrão:</b> \(\dfrac{\sigma}{\sqrt n}=\dfrac{9}{\sqrt{36}}=\dfrac{9}{6}=1{,}5\).</li>
          <li><b>Margem de erro:</b> \(1{,}96\times 1{,}5=2{,}94\).</li>
          <li><b>Intervalo de 95%:</b> \(52\pm 2{,}94=[49{,}06;\;54{,}94]\).</li>
        </ul></div>

        <div class="exemplo"><h4>Exemplo 2: proporção (pesquisa eleitoral)</h4>
        <p>Numa pesquisa, 520 de 1.000 entrevistados preferem o candidato A, dando \(\hat p=520/1000=0{,}52\). Como uma proporção é a média de zeros e uns (Bernoulli) com variância \(p(1-p)\), para \(n\) grande o TLC nos dá:</p>
        \[ \hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}} \]
        <p>Calculando passo a passo:</p>
        <ul>
          <li><b>Erro padrão estimado:</b> \(\sqrt{\dfrac{0{,}52\cdot 0{,}48}{1000}}=\sqrt{0{,}0002496}\approx 0{,}0158\).</li>
          <li><b>Margem de erro (95%):</b> \(1{,}96\times 0{,}0158\approx 0{,}031\) (cerca de 3,1 pontos percentuais!).</li>
          <li><b>IC de 95%:</b> \(0{,}52\pm 0{,}031=[0{,}489;\;0{,}551]\).</li>
        </ul>
        <p>Repare que \(0{,}50\) está dentro do intervalo: logo, apesar de 52% parecer maioria, os dados ainda são compatíveis com empate ou até uma leve desvantagem de A.</p></div>

        <div class="exemplo"><h4>Exemplo 3: quantos dados preciso coletar?</h4>
        <p>Antes de gastar dinheiro numa pesquisa, você pode escolher a margem de erro máxima \(E\) que aceita. Queremos \(z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\le E\); isolando \(n\), obtemos \(n\ge\left(\dfrac{z_{\alpha/2}\,\sigma}{E}\right)^2\).</p>
        <ul>
          <li><b>Para uma média:</b> com \(\sigma=9\), 95% de confiança e margem \(E=2\), precisamos de \(n\ge(1{,}96\cdot 9/2)^2=(8{,}82)^2=77{,}8\), ou seja, \(n=78\) observações.</li>
          <li><b>Para uma proporção sem palpite prévio:</b> qual é o pior cenário possível para \(p(1-p)\)? Ele atinge o máximo quando \(p=0{,}5\), valendo \(0{,}5\cdot 0{,}5=1/4\). Substituindo, vem \(n\ge\left(\dfrac{z_{\alpha/2}}{2E}\right)^2\). Para margem de 3 pontos percentuais (\(E=0{,}03\)) e 95% de confiança: \(n\ge(1{,}96/0{,}06)^2=1067{,}1\), logo \(n=1068\). Agora você sabe por que quase toda pesquisa eleitoral de "3 pontos para mais ou para menos" entrevista por volta de 1.000 pessoas!</li>
        </ul></div>

        <div class="atencao"><p><b>Pegadinha:</b> no cálculo de tamanho de amostra, arredonde \(n\) sempre <i>para cima</i> (mesmo se der \(77{,}1\), use \(78\)). Arredondar para baixo deixa a margem de erro um pouco maior do que o limite pedido.</p></div>

        <div class="quiz" data-correta="1">
          <p>Um IC de 95% para \(\mu\) é \([48;\,56]\). Qual é a margem de erro e o valor de \(\bar x\)?</p>
          <ol><li>Margem 4 e \(\bar x=52\)</li><li>Margem 8 e \(\bar x=52\)</li><li>Margem 4 e \(\bar x=56\)</li></ol>
          <div class="explica">O IC da média é simétrico em torno de \(\bar x\): o ponto médio entre 48 e 56 é 52. A largura total é \(56-48=8\), logo a margem de erro (metade da largura) é 4.</div>
        </div>

        <div class="sintese"><ul>
          <li>Pivô: expressão com distribuição conhecida que não depende de \(\theta\); isole \(\theta\) para nascer o IC.</li>
          <li>Use \(z\) quando \(\sigma\) é conhecido (ou para amostras grandes pelo TLC): \(\bar x\pm z_{\alpha/2}\sigma/\sqrt n\) e \(\hat p\pm z_{\alpha/2}\sqrt{\hat p(1-\hat p)/n}\).</li>
          <li>Planejamento de amostra: \(n\ge(z\sigma/E)^2\); para proporção no pior caso, \(n\ge(z/(2E))^2\), sempre arredondando para cima.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-10
    {
      id: '8-10',
      titulo: 'Intervalos para amostras normais: t e qui-quadrado',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_3_3_confidence_intervals_for_norm_samples.php',
      html: String.raw`
        <p>Na vida real, quase nunca sabemos o desvio-padrão \(\sigma\) da população — e muitas vezes nossa amostra é pequena (digamos, 8 ou 12 medições de laboratório). Se simplesmente trocarmos \(\sigma\) por \(S\) na fórmula do \(z\), surge uma <b>segunda fonte de incerteza</b>: além de \(\bar X\) variar, \(S\) também varia de amostra para amostra! Para lidar com isso (e também para construir um IC para a própria variância \(\sigma^2\)), entram em cena duas distribuições famosas: a <b>\(t\) de Student</b> e a <b>qui-quadrado (\(\chi^2\))</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> quando a amostra vem de uma população normal \(X_i\sim N(\mu,\sigma^2)\) i.i.d., temos dois pivôs exatos com \(n-1\) graus de liberdade:</p>
        \[ \frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}\qquad\text{e}\qquad \frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}. \]</div>

        <p><b>Por que cada uma tem o formato que tem?</b></p>
        <ul>
          <li><b>Distribuição \(t_{n-1}\):</b> parece uma curva normal, mas com <b>caudas mais pesadas (mais "gordinhas")</b>. Essas caudas mais altas são o "preço" que pagamos por não conhecer \(\sigma\) e precisar estimá-lo com \(S\) — isso deixa o intervalo um pouco mais largo para manter a confiança prometida. Quando \(n\) cresce, \(S\) fica muito próximo de \(\sigma\) e a curva \(t\) praticamente se funde com a normal \(N(0,1)\).</li>
          <li><b>Distribuição \(\chi^2_{n-1}\) (qui-quadrado):</b> lembre que, se somarmos os quadrados de \(k\) variáveis normais padrão independentes, \(Z_1^2+\dots+Z_k^2\), o resultado segue uma distribuição qui-quadrado com \(k\) graus de liberdade. Na nossa amostra normal, \(\dfrac{(n-1)S^2}{\sigma^2}=\sum_{i=1}^n\left(\dfrac{X_i-\bar X}{\sigma}\right)^2\) é justamente uma soma de quadrados de desvios padronizados — perdendo 1 grau de liberdade porque usamos \(\bar X\) no lugar de \(\mu\). Como quadrados nunca são negativos, a \(\chi^2\) só vive para valores positivos e é <b>assimétrica</b> (cauda longa para a direita).</li>
        </ul>

        <div class="viz" data-viz="continua" data-params='{"dist":"t","valores":{"nu":8,"k":8},"area":true}'></div>

        <p>Isolando \(\mu\) no primeiro pivô e \(\sigma^2\) no segundo, obtemos os dois intervalos de confiança:</p>
        <div class="formula">\[ \bar X\pm t_{\alpha/2,\,n-1}\,\frac{S}{\sqrt n}\qquad\qquad \left[\frac{(n-1)S^2}{\chi^2_{\alpha/2,\,n-1}},\;\frac{(n-1)S^2}{\chi^2_{1-\alpha/2,\,n-1}}\right] \]</div>
        <p>Aqui \(t_{\alpha/2,m}\) e \(\chi^2_{\alpha/2,m}\) são os valores que deixam área \(\alpha/2\) à <i>direita</i>. Repare no truque do IC da variância: partimos de \(\chi^2_{1-\alpha/2}\le\dfrac{(n-1)S^2}{\sigma^2}\le\chi^2_{\alpha/2}\). Como \(\sigma^2\) está no <i>denominador</i>, ao inverter as frações os sinais viram de lado — por isso o <b>maior</b> quantil (\(\chi^2_{\alpha/2}\)) vai para o limite <i>inferior</i> e o menor (\(\chi^2_{1-\alpha/2}\)) vai para o limite <i>superior</i>!</p>

        <p><b>Guia rápido — qual distribuição usar?</b></p>
        <table>
          <tr><th>O que quero estimar</th><th>Situação</th><th>Distribuição</th></tr>
          <tr><td>Média \(\mu\)</td><td>\(\sigma\) conhecido (ou amostra grande, \(n\ge 30\), usando \(S\))</td><td>Normal (\(z\))</td></tr>
          <tr><td>Média \(\mu\)</td><td>\(\sigma\) desconhecido, amostra pequena e dados aproximadamente normais</td><td>\(t_{n-1}\)</td></tr>
          <tr><td>Variância \(\sigma^2\) (ou \(\sigma\))</td><td>Dados normais</td><td>\(\chi^2_{n-1}\)</td></tr>
        </table>

        <p>Veja como o valor crítico \(t_{0{,}025}\) (para 95% de confiança) vai encolhendo até encostar no \(1{,}960\) da normal conforme os graus de liberdade aumentam:</p>
        <table>
          <tr><th>Graus de liberdade (\(n-1\))</th><th>4</th><th>8</th><th>15</th><th>24</th><th>99</th><th>\(\infty\) (normal)</th></tr>
          <tr><td>\(t_{0{,}025}\) (95%)</td><td>2,776</td><td>2,306</td><td>2,131</td><td>2,064</td><td>1,984</td><td>1,960</td></tr>
        </table>

        <div class="exemplo"><h4>Exemplo 1: média com amostra pequena (IC \(t\))</h4>
        <p>Medimos \(n=9\) peças e achamos \(\bar x=10{,}2\) e \(s=1{,}5\). Como \(\sigma\) é desconhecido e \(n=9\) é pequeno, usamos \(t\) com \(9-1=8\) graus de liberdade:</p>
        <ul>
          <li><b>Erro padrão estimado:</b> \(s/\sqrt9=1{,}5/3=0{,}5\).</li>
          <li><b>Valor crítico (95%):</b> \(t_{0{,}025,\,8}=2{,}306\).</li>
          <li><b>Margem de erro:</b> \(2{,}306\times 0{,}5=1{,}153\).</li>
          <li><b>IC de 95%:</b> \(10{,}2\pm 1{,}153=[9{,}05;\;11{,}35]\).</li>
        </ul>
        <p>Se tivéssemos usado \(z=1{,}96\) por engano, a margem seria \(0{,}98\) e o intervalo ficaria otimista demais (confiança real abaixo de 95%).</p></div>

        <div class="exemplo"><h4>Exemplo 2: variância e desvio-padrão (IC \(\chi^2\))</h4>
        <p>Numa amostra normal com \(n=10\) e \(s^2=4\), temos \(n-1=9\) graus de liberdade e \((n-1)s^2=9\cdot 4=36\). Na tabela da \(\chi^2_9\) para 95% (\(\alpha/2=0{,}025\)), lemos o quantil superior \(\chi^2_{0{,}025,\,9}=19{,}02\) e o inferior \(\chi^2_{0{,}975,\,9}=2{,}70\):</p>
        \[ \left[\frac{36}{19{,}02},\;\frac{36}{2{,}70}\right]=[1{,}89;\;13{,}33]. \]
        <p>Quer o IC para o desvio-padrão \(\sigma\)? Basta tirar a raiz quadrada das duas pontas: \([\sqrt{1{,}89};\,\sqrt{13{,}33}]=[1{,}38;\;3{,}65]\). Note como \([1{,}89;\,13{,}33]\) não é simétrico em volta de \(s^2=4\): o lado direito é bem mais comprido, espelhando a assimetria da qui-quadrado.</p></div>
        <div class="viz" data-viz="continua" data-params='{"dist":"qui2","valores":{"k":9,"nu":9},"area":true}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> os intervalos \(t\) e \(\chi^2\) supõem dados vindos de uma população <i>normal</i>. O IC \(t\) é bastante robusto (funciona bem mesmo com desvios moderados da normalidade, se não houver outliers extremos); já o IC \(\chi^2\) para a variância é bem mais sensível a populações não normais.</p></div>

        <div class="quiz" data-correta="3">
          <p>Para o mesmo \(\bar x\), \(s\) e 95% de confiança, o IC com \(t\) (n=10) comparado ao IC com \(z=1{,}96\) é ...</p>
          <ol><li>igual</li><li>mais estreito</li><li>mais largo</li></ol>
          <div class="explica">\(t_{0{,}025,9}=2{,}262>1{,}96\). A distribuição \(t\) tem caudas mais pesadas justamente para compensar a incerteza extra de estimar \(\sigma\) por \(S\), deixando o intervalo mais largo.</div>
        </div>

        <div class="sintese"><ul>
          <li>Amostra normal pequena com \(\sigma\) desconhecido: use \(t_{n-1}\), que compensa a incerteza de estimar \(\sigma\).</li>
          <li>Variância \(\sigma^2\): use \(\chi^2_{n-1}\) (soma de quadrados padronizados); o intervalo é assimétrico e inverte os quantis no denominador.</li>
          <li>Quando \(n\) fica grande, \(t_{n-1}\) converge para a normal \(z\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-11
    {
      id: '8-11',
      titulo: 'Testes de hipóteses: o vocabulário',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_4_2_general_setting_definitions.php',
      html: String.raw`
        <p>Pense num <b>tribunal</b>. O réu entra na sala presumido <i>inocente até prova em contrário</i>. O juiz só condena se a acusação trouxer evidências realmente fortes. E se as provas forem fracas? O tribunal declara "não culpado" — isso <i>não</i> prova que o réu é inocente, apenas que não houve evidência suficiente para condenar. Um <b>teste de hipóteses</b> funciona exatamente com a mesma lógica!</p>

        <div class="ideia"><p><b>Ideia central:</b> colocamos duas afirmações sobre \(\theta\) em julgamento:</p>
        <ul>
          <li><b>Hipótese nula (\(H_0\)):</b> é o "réu inocente", o status quo ("o remédio não faz efeito", "a moeda é justa, \(p=0{,}5\)"). Começamos assumindo que \(H_0\) é verdadeira.</li>
          <li><b>Hipótese alternativa (\(H_1\)):</b> é a "acusação", a suspeita que queremos investigar ("o remédio funciona", "a moeda é viciada, \(p\ne 0{,}5\)").</li>
        </ul>
        <p>Escolhemos uma <b>estatística de teste</b> e uma <b>região crítica</b> (o conjunto de resultados tão extremos que derrubam \(H_0\)). Se os dados caírem na região crítica, <b>rejeitamos \(H_0\)</b>; caso contrário, <b>não rejeitamos \(H_0\)</b>.</p></div>

        <p>Como decidimos com base numa amostra aleatória, existem duas maneiras de errar — e a tabela abaixo traduz os nomes técnicos para o dia a dia:</p>
        <table>
          <tr><th>Decisão do teste</th><th>\(H_0\) é verdadeira na realidade (réu inocente)</th><th>\(H_0\) é falsa na realidade (réu culpado)</th></tr>
          <tr><td><b>Rejeita \(H_0\)</b> (condena)</td><td><b>Erro tipo I</b> (prob. \(\alpha\)): <i>falso alarme</i> — condenar um inocente</td><td><b>Acerto!</b> (prob. \(1-\beta\), o <b>poder</b> do teste)</td></tr>
          <tr><td><b>Não rejeita \(H_0\)</b> (absolve)</td><td><b>Acerto!</b> (prob. \(1-\alpha\))</td><td><b>Erro tipo II</b> (prob. \(\beta\)): <i>deixar passar um efeito real</i> — absolver um culpado</td></tr>
        </table>
        <p>O risco máximo de falso alarme que toleramos, \(\alpha\), é o <b>nível de significância</b> (em geral fixado em 5% ou 1% antes de olhar os dados). Já o <b>poder</b> \(1-\beta\) mede o faro do teste: se realmente existir um efeito, qual a chance de o teste conseguir flagrá-lo?</p>

        <div class="exemplo"><h4>Exemplo: julgando uma moeda suspeita</h4>
        <p>Queremos testar \(H_0: p=0{,}5\) (moeda justa) contra \(H_1: p\ne 0{,}5\) (moeda viciada). Lançamos a moeda \(n=10\) vezes e combinamos a regra: rejeitamos \(H_0\) se o número de caras \(X\) for muito extremo (\(X\ge 9\) ou \(X\le 1\)).</p>
        <ul>
          <li><b>Erro tipo I (\(\alpha\), falso alarme):</b> supondo que a moeda é justa (\(p=0{,}5\)), qual a chance de cair na região crítica por puro azar? Temos \(P(X=10)=\frac{1}{1024}\) e \(P(X=9)=\frac{10}{1024}\); somando os dois lados simétricos (\(X\ge 9\) e \(X\le 1\)):
          \[ \alpha=P(X\ge 9\text{ ou }X\le 1\mid p=0{,}5)=2\cdot\frac{10+1}{1024}=\frac{22}{1024}\approx 0{,}0215\; (2{,}15\%). \]</li>
          <li><b>Poder (\(1-\beta\)) se a moeda na verdade tiver \(p=0{,}8\):</b> qual a chance de flagrarmos essa moeda viciada? Calculamos a probabilidade de cair na região crítica quando \(p=0{,}8\):
          \[ P(X\ge 9\mid p=0{,}8)=\binom{10}{9}(0{,}8)^9(0{,}2)+(0{,}8)^{10}\approx 0{,}268+0{,}107=0{,}376\; (37{,}6\%) \]
          (a chance de \(X\le 1\) quando \(p=0{,}8\) é praticamente zero). Ou seja, nosso teste só flagra uma moeda bem viciada em 37,6% das vezes — e deixa passar (erro tipo II) em \(\beta\approx 62{,}4\%\) das vezes! Por quê? Porque 10 lançamentos são pouca evidência.</li>
        </ul></div>

        <figure class="diagrama">
          <svg viewBox="0 0 560 230" width="100%" role="img" aria-label="Erros tipo I e II">
            <line x1="30" y1="190" x2="545" y2="190" stroke="currentColor"/>
            <path d="M279,190 L279,153.8 287,162.9 295,170.2 303,176 311,180.3 319,183.5 327,185.8 335,187.3 343,188.3 351,189 359,189.4 367,189.7 375,189.8 383,189.9 391,189.9 399,190 407,190 415,190 420,190 L420,190 Z" fill="var(--c3)" fill-opacity="0.55"/>
            <path d="M200,190 L200,189.5 208,189.1 216,188.4 224,187.5 232,186 240,183.8 248,180.8 256,176.6 264,171.1 272,163.9 279,156.3 L279,190 Z" fill="var(--c4)" fill-opacity="0.55"/>
            <polyline points="40,189.5 48,189.1 56,188.4 64,187.5 72,186 80,183.8 88,180.8 96,176.6 104,171.1 112,163.9 120,155.1 128,144.5 136,132.4 144,119.1 152,105.1 160,91.1 168,77.9 176,66.5 184,57.6 192,51.9 200,50 208,51.9 216,57.6 224,66.5 232,77.9 240,91.1 248,105.1 256,119.1 264,132.4 272,144.5 280,155.1 288,163.9 296,171.1 304,176.6 312,180.8 320,183.8 328,186 336,187.5 344,188.4 352,189.1 360,189.5 368,189.7 376,189.8 384,189.9 392,190 400,190 408,190 416,190 420,190" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
            <polyline points="200,189.5 208,189.1 216,188.4 224,187.5 232,186 240,183.8 248,180.8 256,176.6 264,171.1 272,163.9 280,155.1 288,144.5 296,132.4 304,119.1 312,105.1 320,91.1 328,77.9 336,66.5 344,57.6 352,51.9 360,50 368,51.9 376,57.6 384,66.5 392,77.9 400,91.1 408,105.1 416,119.1 424,132.4 432,144.5 440,155.1 448,163.9 456,171.1 464,176.6 472,180.8 480,183.8 488,186 496,187.5 504,188.4 512,189.1 520,189.5 520,189.5" fill="none" stroke="var(--c2)" stroke-width="2.5"/>
            <line x1="279" y1="30" x2="279" y2="190" stroke="currentColor" stroke-dasharray="5 3"/>
            <text x="279" y="24" text-anchor="middle" font-size="12" fill="currentColor">valor crítico c</text>
            <text x="200" y="215" text-anchor="middle" font-size="12" fill="var(--c1)">distribuição sob H0</text>
            <text x="400" y="215" text-anchor="middle" font-size="12" fill="var(--c2)">distribuição sob H1</text>
            <text x="338" y="180" text-anchor="middle" font-size="13" fill="currentColor">α</text>
            <text x="248" y="180" text-anchor="middle" font-size="13" fill="currentColor">β</text>
            <text x="470" y="100" text-anchor="middle" font-size="12" fill="currentColor">rejeita H0 →</text>
          </svg>
          <figcaption>A área sob H0 à direita de c é o erro tipo I (α). A área sob H1 à esquerda de c é o erro tipo II (β). O poder (1 − β) é a área sob H1 à direita de c.</figcaption>
        </figure>
        <p>Olhe o desenho: se você empurrar a linha \(c\) para a direita para ficar mais exigente, o falso alarme \(\alpha\) diminui, mas a área \(\beta\) aumenta. Com \(n\) fixo é um cobertor curto: não dá para reduzir os dois erros ao mesmo tempo. A única forma de melhorar os dois juntos é <b>aumentar o tamanho da amostra \(n\)</b> (as duas curvas ficam mais fininhas e se separam).</p>

        <div class="atencao"><p><b>Pegadinha:</b> "não rejeitar \(H_0\)" <i>nunca</i> prova que \(H_0\) é verdadeira! Significa apenas que os dados não trouxeram evidência forte o bastante contra ela — exatamente como um veredito de "absolvido por falta de provas" num tribunal.</p></div>

        <div class="quiz" data-correta="2">
          <p>Com \(n\) fixo, ao diminuir \(\alpha\) de 5% para 1%, o que acontece com o erro tipo II?</p>
          <ol><li>Diminui</li><li>Aumenta</li><li>Não muda</li></ol>
          <div class="explica">Ficar mais exigente para rejeitar \(H_0\) encolhe a região crítica: damos menos falsos alarmes (\(\alpha\) cai), mas deixamos passar mais efeitos reais (\(\beta\) sobe e o poder cai).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(H_0\) = inocente até prova em contrário; só rejeitamos com evidência forte, e nunca "provamos" \(H_0\).</li>
          <li>Erro tipo I (\(\alpha\)) = falso alarme; Erro tipo II (\(\beta\)) = deixar passar um efeito real; Poder = \(1-\beta\).</li>
          <li>Com \(n\) fixo, baixar \(\alpha\) aumenta \(\beta\); aumentar \(n\) melhora os dois.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-12
    {
      id: '8-12',
      titulo: 'Testes para a média',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_4_3_hypothesis_testing_for_mean.php',
      html: String.raw`
        <p>Vamos colocar o tribunal para funcionar no caso mais comum da prática: testar se a média de uma população é mesmo igual a um valor prometido \(\mu_0\). Por exemplo: um pacote de café promete 500 g — será que a fábrica está entregando menos (ou diferente disso)?</p>

        <div class="ideia"><p><b>Ideia central:</b> calculamos a distância entre a média observada \(\bar x\) e o valor \(\mu_0\) defendido por \(H_0\), medindo essa distância <b>em unidades de erro padrão</b>. Se \(\bar x\) estiver a poucos décimos de erro padrão de \(\mu_0\), é compatível com o acaso. Se estiver muito longe (digamos, 2 ou 3 erros padrão), fica difícil acreditar em \(H_0\) e rejeitamos!</p></div>

        <div class="formula">\[ Z=\frac{\bar X-\mu_0}{\sigma/\sqrt n}\;(\sigma\text{ conhecido}) \qquad\qquad T=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t_{n-1}\;(\sigma\text{ desconhecido, dados normais}) \]</div>

        <p>Dependendo da suspeita formulada em \(H_1\) (<b>antes</b> de olhar os dados!), a região crítica fica nas duas pontas (teste <b>bilateral</b>) ou em uma ponta só (teste <b>unilateral</b>):</p>
        <table>
          <tr><th>Hipótese alternativa (\(H_1\))</th><th>O que queremos detectar</th><th>Rejeita \(H_0\) se (nível \(\alpha\))</th></tr>
          <tr><td>\(H_1:\mu\ne\mu_0\) (bilateral)</td><td>Qualquer diferença (para mais ou para menos)</td><td>\(|Z|\ge z_{\alpha/2}\) (para 5%: 1,96)</td></tr>
          <tr><td>\(H_1:\mu>\mu_0\) (unilateral à direita)</td><td>Só se a média for maior que \(\mu_0\)</td><td>\(Z\ge z_{\alpha}\) (para 5%: 1,645)</td></tr>
          <tr><td>\(H_1:\mu\lt\mu_0\) (unilateral à esquerda)</td><td>Só se a média for menor que \(\mu_0\)</td><td>\(Z\le -z_{\alpha}\) (para 5%: \(-1{,}645\))</td></tr>
        </table>
        <p>Quando \(\sigma\) é desconhecido (teste \(t\)), a lógica é idêntica: basta trocar \(z\) pelo valor crítico da tabela \(t\) com \(n-1\) graus de liberdade.</p>

        <div class="exemplo"><h4>Exemplo 1: o pacote de café (teste \(z\))</h4>
        <p>Queremos testar \(H_0:\mu=500\) g contra \(H_1:\mu\ne 500\) g, com \(\alpha=5\%\). Sabemos pelo histórico da máquina que \(\sigma=10\) g. Pesamos \(n=25\) pacotes e achamos \(\bar x=495{,}5\) g.</p>
        <ol>
          <li><b>Erro padrão:</b> \(\sigma/\sqrt n=10/\sqrt{25}=10/5=2\) g.</li>
          <li><b>Estatística de teste:</b>
          \[ z=\frac{495{,}5-500}{2}=\frac{-4{,}5}{2}=-2{,}25. \]
          Ou seja, nossa média ficou \(2{,}25\) erros padrão abaixo do prometido!</li>
          <li><b>Decisão:</b> no teste bilateral a 5%, o corte é \(1{,}96\). Como \(|-2{,}25|=2{,}25>1{,}96\), <b>rejeitamos \(H_0\)</b>. Há evidência estatística de que a média não é 500 g.</li>
        </ol></div>

        <div class="exemplo"><h4>Exemplo 2: teste \(t\) e o perigo de escolher o lado depois</h4>
        <p>Testamos \(H_0:\mu=50\) com uma amostra normal de \(n=16\), \(\bar x=52{,}4\) e \(s=4{,}8\) (\(\sigma\) desconhecido, logo usamos \(t_{15}\)).</p>
        <p>Erro padrão \(=4{,}8/\sqrt{16}=4{,}8/4=1{,}2\), então \(t=\dfrac{52{,}4-50}{1{,}2}=2{,}0\).</p>
        <ul>
          <li><b>Se o teste foi planejado bilateral (\(\alpha=5\%\)):</b> valor crítico \(t_{0{,}025,\,15}=2{,}131\). Como \(2{,}0\lt 2{,}131\), <b>não rejeitamos \(H_0\)</b>.</li>
          <li><b>Se o teste foi planejado unilateral à direita (\(\alpha=5\%\)):</b> todo o 5% vai para a cauda direita, baixando a barra para \(t_{0{,}05,\,15}=1{,}753\). Como \(2{,}0>1{,}753\), <b>rejeitamos \(H_0\)</b>.</li>
        </ul>
        <p>Atenção: o tipo de teste (bilateral ou unilateral) <i>precisa</i> ser escolhido antes de olhar os dados! Espiar que \(\bar x\) ficou acima de 50 e só então trocar para unilateral à direita é trapaça estatística (dobra sem avisar o risco real de falso alarme).</p></div>

        <p><b>A ponte bonita com o Intervalo de Confiança:</b> o teste bilateral de nível \(\alpha\) rejeita \(H_0:\mu=\mu_0\) <b>exatamente quando \(\mu_0\) cai fora do IC de confiança \(1-\alpha\)</b>! Confira no Exemplo 2: o IC de 95% é \(52{,}4\pm 2{,}131\cdot 1{,}2=[49{,}84;\,54{,}96]\). O valor \(50\) está lá dentro, então o teste bilateral não rejeita. Os dois métodos são duas caras da mesma moeda.</p>

        <div class="viz" data-viz="teste" data-params='{"alfa":0.05,"lado":"bilateral"}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> "estatisticamente significativo" <i>não</i> é sinônimo de "importante na prática"! Se você testar 1 milhão de pacotes de café, uma diferença ridícula de 0,1 grama vai dar um \(z\) gigante e rejeitar \(H_0\) — mesmo que ninguém ligue para 0,1 grama a menos no pacote. Sempre olhe também o tamanho do efeito (ou o IC).</p></div>

        <div class="quiz" data-correta="1">
          <p>\(H_0:\mu=10\), \(\sigma=2\) conhecido, \(n=16\), \(\bar x=11\). Qual é o valor de \(z\)?</p>
          <ol><li>2</li><li>0,5</li><li>4</li></ol>
          <div class="explica">Erro padrão \(=2/\sqrt{16}=2/4=0{,}5\); logo \(z=(11-10)/0{,}5=2\). Como \(2>1{,}96\), rejeita-se \(H_0\) no teste bilateral a 5%.</div>
        </div>

        <div class="sintese"><ul>
          <li>Estatística de teste: quantos erros padrão \(\bar x\) está longe de \(\mu_0\) (\(Z\) se \(\sigma\) conhecido; \(T\sim t_{n-1}\) se \(\sigma\) desconhecido).</li>
          <li>Bilateral usa duas caudas (\(|Z|\ge z_{\alpha/2}\)); unilateral usa uma só e deve ser decidido antes de ver os dados.</li>
          <li>Teste bilateral rejeita \(\mu_0\) \(\iff\) \(\mu_0\) está fora do IC de \(1-\alpha\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-13
    {
      id: '8-13',
      titulo: 'O p-valor',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_4_4_p_vals.php',
      html: String.raw`
        <p>Responder só "rejeito" ou "não rejeito" esconde uma parte importante da história: passamos raspando da linha de corte ou passamos com folga gigante? O <b>p-valor</b> resolve isso dando uma medida contínua da surpresa dos dados — e permite que qualquer pessoa compare o resultado com o nível \(\alpha\) que preferir.</p>

        <div class="ideia"><p><b>Ideia central:</b> o <b>p-valor</b> responde a uma pergunta muito precisa: <i>"se \(H_0\) fosse verdade, qual seria a chance de observar dados tão extremos ou mais extremos que os nossos?"</i>. Se essa chance for minúscula (tipo 0,001), \(H_0\) fica muito difícil de engolir e a rejeitamos!</p></div>

        <div class="formula">\[ \text{rejeite } H_0 \iff p\text{-valor}\le\alpha \]</div>

        <p>Como calcular na prática (usando a distribuição sob \(H_0\), seja \(Z\) ou \(T\)):</p>
        <ul>
          <li><b>Bilateral (\(H_1:\mu\ne\mu_0\)):</b> some as duas caudas: \(p=2\,P(Z\ge |z_{\text{obs}}|)\).</li>
          <li><b>Unilateral à direita (\(H_1:\mu>\mu_0\)):</b> só a cauda direita: \(p=P(Z\ge z_{\text{obs}})\).</li>
          <li><b>Unilateral à esquerda (\(H_1:\mu\lt\mu_0\)):</b> só a cauda esquerda: \(p=P(Z\le z_{\text{obs}})\).</li>
        </ul>

        <div class="exemplo"><h4>Exemplo 1: o pacote de café</h4>
        <p>Na seção anterior achamos \(z_{\text{obs}}=-2{,}25\) num teste bilateral. Qual a chance, sob \(H_0\), de cair pelo menos a \(2{,}25\) erros padrão de distância (para baixo ou para cima)?</p>
        <p>Na tabela da normal, \(P(Z\le -2{,}25)\approx 0{,}0122\). Multiplicando por 2 (pois o teste é bilateral): \(p\text{-valor}=2\cdot 0{,}0122\approx 0{,}0244\) (2,4%).</p>
        <p><b>Leitura em português:</b> se a média real fosse mesmo 500 g, veríamos uma média tão distante quanto 495,5 g em apenas 2,4% das vezes por puro acaso. Como \(0{,}024\le 0{,}05\), rejeitamos a 5%; mas como \(0{,}024>0{,}01\), não rejeitaríamos no critério mais rígido de 1%.</p></div>

        <div class="exemplo"><h4>Exemplo 2: voltando ao teste \(t\)</h4>
        <p>Com \(t_{\text{obs}}=2{,}0\) e \(15\) graus de liberdade:</p>
        <ul>
          <li><b>Unilateral à direita:</b> \(p=P(T_{15}\ge 2{,}0)\approx 0{,}032\). Como \(0{,}032\lt 0{,}05\), rejeita a 5%.</li>
          <li><b>Bilateral:</b> dobramos a área: \(p=2\cdot 0{,}032\approx 0{,}064\). Como \(0{,}064>0{,}05\), não rejeita a 5%.</li>
        </ul>
        <p>Repare que as decisões batem 100% com o método do valor crítico da seção anterior — o p-valor apenas nos mostra <i>quão perto</i> ficamos da fronteira de 5%.</p></div>

        <p>Arraste a estatística observada no gráfico abaixo e veja o p-valor aparecer exatamente como a área da cauda além do ponto observado:</p>
        <div class="viz" data-viz="teste" data-params='{"alfa":0.05,"lado":"direita"}'></div>

        <p><b>Um fato curioso e esclarecedor:</b> quando \(H_0\) é realmente verdadeira, o p-valor sorteado de amostra para amostra segue uma distribuição <b>Uniforme em \([0,1]\)</b>! Qualquer número entre 0 e 1 tem a mesma chance de aparecer. Por isso, exatamente 5% das vezes o p-valor cai abaixo de 0,05 por puro azar — e é daí que nasce a taxa de erro tipo I de 5%.</p>
        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

rng = np.random.default_rng(3)
x = rng.normal(0, 1, size=(5000, 16))     # H0 verdadeira: media = 0
t, p = stats.ttest_1samp(x, 0.0, axis=1)
plt.hist(p, bins=20, range=(0, 1), edgecolor="w")
plt.title("p-valores quando H0 é verdadeira")
plt.show()
print((p &lt; 0.05).mean())</pre>

        <div class="atencao"><p><b>Três pegadinhas clássicas sobre o p-valor:</b></p>
        <ul>
          <li>O p-valor <b>não</b> é a probabilidade de \(H_0\) ser verdadeira! Ele é \(P(\text{dados extremos}\mid H_0)\), não \(P(H_0\mid\text{dados})\) — inverter a condicional é um erro gravíssimo (lembra do capítulo 2?).</li>
          <li>Um p-valor minúsculo <b>não</b> mede o tamanho do efeito: pode vir de um efeito grande ou de um efeito minúsculo com uma amostra gigantesca.</li>
          <li>Um p-valor grande (\(p>\alpha\)) <b>não</b> prova que \(H_0\) está certa — apenas que os dados não bastaram para derrubá-la.</li>
        </ul></div>

        <div class="quiz" data-correta="2">
          <p>Um teste dá \(p=0{,}03\). Qual conclusão está certa?</p>
          <ol><li>A probabilidade de \(H_0\) ser verdadeira é 3%.</li><li>Rejeita-se \(H_0\) a 5%, mas não a 1%.</li><li>Rejeita-se \(H_0\) a 1% e a 5%.</li></ol>
          <div class="explica">A regra é rejeitar quando \(p\le\alpha\): como \(0{,}03\le 0{,}05\), rejeitamos a 5%; mas \(0{,}03>0{,}01\), então não rejeitamos a 1%. A opção 1 cai na pegadinha de confundir p-valor com \(P(H_0)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>p-valor = probabilidade, supondo \(H_0\) verdadeira, de ver dados tão ou mais extremos que os observados.</li>
          <li>Rejeitamos \(H_0\) quando \(p\le\alpha\); quanto menor o p-valor, mais difícil fica defender \(H_0\).</li>
          <li>Sob \(H_0\), o p-valor é uniforme em \([0,1]\); nunca o confunda com a probabilidade de \(H_0\) ser verdadeira.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-14
    {
      id: '8-14',
      titulo: 'Teste da razão de verossimilhança',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_4_5_likelihood_ratio_tests.php',
      html: String.raw`
        <p>Nos testes da média, já tínhamos uma fórmula pronta (\(Z\) ou \(T\)). Mas e se você aparecer com um modelo novo — uma exponencial, uma Poisson ou algo bem diferente? Existe uma máquina geral capaz de fabricar bons testes para quase qualquer modelo? Sim! Basta reaproveitar a <b>verossimilhança</b> da seção 8-5 e colocar \(H_0\) e \(H_1\) frente a frente.</p>

        <div class="ideia"><p><b>Ideia central:</b> a verossimilhança mede o quanto cada hipótese explica os dados observados. No <b>teste da razão de verossimilhança</b>, dividimos o placar de \(H_0\) pelo placar da alternativa. Se essa razão ficar muito pequena (perto de zero), significa que \(H_0\) explica os dados muito pior do que a alternativa — então rejeitamos \(H_0\)!</p></div>

        <p><b>Caso 1 — Hipóteses simples</b> (\(H_0:\theta=\theta_0\) contra \(H_1:\theta=\theta_1\), dois valores específicos). Rejeitamos \(H_0\) quando</p>
        <div class="formula">\[ \Lambda(x)=\frac{L(\theta_0;x)}{L(\theta_1;x)}\le c \]</div>
        <p>Um resultado célebre, o <b>lema de Neyman–Pearson</b>, prova que esse não é apenas um bom teste: entre todos os testes possíveis com o mesmo nível \(\alpha\), ele é o <i>mais poderoso</i> (o melhor possível em detectar \(H_1\)).</p>

        <div class="exemplo"><h4>Exemplo 1: a moeda, de novo</h4>
        <p>Queremos decidir entre \(H_0:p=0{,}5\) e \(H_1:p=0{,}8\) após observar \(k=8\) caras em 10 lançamentos. Como o coeficiente binomial \(\binom{10}{8}\) aparece em cima e embaixo, ele cancela:</p>
        \[ \Lambda=\frac{0{,}5^{8}\,0{,}5^{2}}{0{,}8^{8}\,0{,}2^{2}}=\frac{0{,}000977}{0{,}00671}\approx 0{,}146. \]
        <p>Em palavras: \(H_1\) explica os dados quase 7 vezes melhor que \(H_0\) (\(1/0{,}146\approx 6{,}9\)). Para um \(k\) qualquer, \(\Lambda=\left(\frac{0{,}5}{0{,}8}\right)^k\left(\frac{0{,}5}{0{,}2}\right)^{10-k}=0{,}625^k\cdot 2{,}5^{10-k}\), que só diminui quando \(k\) cresce. Logo, "\(\Lambda\) pequeno" é exatamente o mesmo que "\(k\) grande": a máquina automática redescobriu a regra intuitiva de rejeitar \(H_0\) quando saem muitas caras!</p></div>

        <p><b>Caso 2 — Hipóteses compostas</b> (o caso real mais comum, como \(H_0:p=0{,}5\) contra \(H_1:p\ne 0{,}5\)). Comparamos o melhor que \(H_0\) consegue fazer com o melhor resultado geral (o EMV sem restrições):</p>
        <div class="formula">\[ \lambda(x)=\frac{\max_{\theta\in\Theta_0}L(\theta;x)}{\max_{\theta}L(\theta;x)},\qquad -2\ln\lambda\;\approx\;\chi^2_r\ \text{(Teorema de Wilks, }n\text{ grande)} \]</div>
        <p>Por que aparece esse \(-2\ln\lambda\)? Como o denominador permite qualquer \(\theta\), ele é sempre maior ou igual ao numerador, logo \(0\lt\lambda\le 1\). Tirando o logaritmo, \(\ln\lambda\le 0\); multiplicando por \(-2\), obtemos um número positivo que fica <b>grande</b> exatamente quando \(\lambda\) é pequeno (isto é, quando \(H_0\) vai mal). O <b>Teorema de Wilks</b> garante que, para \(n\) grande sob \(H_0\), essa estatística segue aproximadamente uma \(\chi^2_r\), em que \(r\) é o número de parâmetros que \(H_0\) amarrou. Rejeitamos \(H_0\) se \(-2\ln\lambda\) passar do valor crítico da \(\chi^2_r\).</p>

        <div class="exemplo"><h4>Exemplo 2: 62 caras em 100 lançamentos</h4>
        <p>Testamos \(H_0:p=0{,}5\) contra \(H_1:p\ne 0{,}5\) (\(r=1\) parâmetro fixado por \(H_0\)). O EMV irrestrito é \(\hat p=62/100=0{,}62\). Então:</p>
        \[ \lambda=\frac{0{,}5^{62}\,0{,}5^{38}}{0{,}62^{62}\,0{,}38^{38}} \;\Rightarrow\; -2\ln\lambda=2\left[62\ln\frac{0{,}62}{0{,}5}+38\ln\frac{0{,}38}{0{,}5}\right]\approx 5{,}82. \]
        <p>Na tabela da \(\chi^2_1\), o corte de 5% é \(3{,}84\). Como \(5{,}82>3{,}84\), <b>rejeitamos \(H_0\)</b> (\(p\approx 0{,}016\)).</p>
        <p>Olha que coincidência linda: pelo teste \(z\) clássico, \(z=\frac{0{,}62-0{,}5}{0{,}05}=2{,}4\) e \(z^2=5{,}76\) — praticamente o mesmo número! A razão de verossimilhança unifica vários testes clássicos num único princípio.</p></div>
        <div class="viz" data-viz="continua" data-params='{"dist":"qui2","valores":{"k":1,"nu":1},"area":true}'></div>

        <div class="quiz" data-correta="1">
          <p>No teste da razão de verossimilhança, um valor \(\Lambda\) muito pequeno indica que ...</p>
          <ol><li>os dados são muito mais prováveis sob \(H_1\) do que sob \(H_0\); rejeita-se \(H_0\)</li><li>\(H_0\) é muito provável</li><li>não há informação nos dados</li></ol>
          <div class="explica">\(\Lambda=L(\theta_0)/L(\theta_1)\): numerador pequeno diante do denominador quer dizer que \(H_0\) explica mal os dados comparada a \(H_1\), levando à rejeição de \(H_0\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Razão de verossimilhança compara o quanto \(H_0\) e \(H_1\) explicam a amostra; rejeitamos \(H_0\) quando a razão é pequena.</li>
          <li>Hipóteses simples: lema de Neyman–Pearson garante o teste mais poderoso.</li>
          <li>Hipóteses compostas: \(-2\ln\lambda\approx\chi^2_r\) para \(n\) grande (Teorema de Wilks).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-15
    {
      id: '8-15',
      titulo: 'Regressão linear simples: o modelo',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_5_1_simple_linear_regression_model.php',
      html: String.raw`
        <p>Até agora olhamos para uma variável de cada vez (a vida de lâmpadas, o peso do café, as caras da moeda). Mas muitas perguntas interessantes ligam <b>duas variáveis</b>: quantos pontos a mais na prova costumam render 1 hora extra de estudo? Como o preço de um apartamento cresce com a área? Sempre que queremos <i>prever</i> ou entender uma variável resposta \(Y\) a partir de uma explicativa \(x\), entra em cena a <b>regressão linear</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> no modelo de <b>regressão linear simples</b>, supomos que a <i>média</i> de \(Y\) segue uma linha reta em função de \(x\), e que cada observação individual oscila em torno dessa reta por causa de um ruído aleatório \(\varepsilon_i\).</p></div>
        <div class="formula">\[ Y_i=\beta_0+\beta_1 x_i+\varepsilon_i,\qquad \varepsilon_i\ \text{i.i.d. com média }0\text{ e variância }\sigma^2 \]</div>

        <p>Entenda o papel de cada peça do modelo sem mistério:</p>
        <ul>
          <li><b>\(\beta_1\) (inclinação):</b> diz <b>quanto \(Y\) muda, em média, quando \(x\) sobe 1 unidade</b>. É quase sempre o número mais interessante da regressão!</li>
          <li><b>\(\beta_0\) (intercepto):</b> é o valor médio de \(Y\) quando \(x=0\) (onde a reta corta o eixo vertical). Mesmo quando \(x=0\) não faz sentido físico (por exemplo, um imóvel de \(0\text{ m}^2\)), \(\beta_0\) continua necessário para posicionar a reta na altura certa.</li>
          <li><b>\(\varepsilon_i\) (erro aleatório):</b> representa tudo o que não está em \(x\) e faz pessoas com o mesmo \(x\) terem resultados diferentes. Como \(E[\varepsilon_i]=0\), a reta \(E[Y\mid x]=\beta_0+\beta_1 x\) descreve exatamente o comportamento <i>médio</i>.</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: horas de estudo e nota na prova</h4>
        <p>Suponha que o modelo real seja \(E[\text{nota}\mid x]=40+5x\), com \(x\) em horas estudadas:</p>
        <ul>
          <li>\(\beta_0=40\): quem estuda 0 hora tira, em média, nota 40.</li>
          <li>\(\beta_1=5\): cada 1 hora adicional de estudo soma, em média, 5 pontos na nota.</li>
          <li>Quem estuda 6 horas tem nota média prevista de \(40+5\cdot 6=70\). Claro que dois alunos que estudam 6 horas não tiram exatamente 70 — um pode tirar 76 e outro 65, por causa do ruído \(\varepsilon_i\) (sono, base prévia, nervosismo).</li>
        </ul></div>

        <p><b>Ponte com o capítulo 5:</b> lembra da normal bivariada? Quando \((X,Y)\) segue uma normal bivariada, a esperança condicional \(E[Y\mid X=x]=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)\) é automaticamente uma reta, com</p>
        <div class="formula">\[ \beta_1=\rho\,\frac{\sigma_Y}{\sigma_X}=\frac{\mathrm{Cov}(X,Y)}{\mathrm{Var}(X)},\qquad \beta_0=\mu_Y-\beta_1\mu_X. \]</div>
        <p>Brinque com a correlação \(\rho\) abaixo e observe como a inclinação da nuvem acompanha o sinal e a força de \(\rho\):</p>
        <div class="viz" data-viz="dispersao" data-params='{"rho":0.7}'></div>
        <p>Na prática não conhecemos \(\beta_0\) nem \(\beta_1\): só vemos uma nuvem de pontos \((x_i,y_i)\) e precisamos estimar a "melhor reta". Experimente aumentar ou diminuir o ruído no gráfico abaixo:</p>
        <div class="viz" data-viz="regressao" data-params='{"ruido":1}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> uma reta bonita mostra <i>associação</i> entre \(x\) e \(y\), mas <b>não prova causa e efeito</b>. Além disso, o modelo só merece confiança dentro da faixa de \(x\) que realmente observamos; chutar muito além dela é arriscado.</p></div>

        <div class="quiz" data-correta="2">
          <p>Em \(\hat y=12+3x\), com \(x\) em anos de experiência e \(y\) em salário (milhares), o "3" significa ...</p>
          <ol><li>quem tem 0 ano ganha 3</li><li>cada ano extra de experiência se associa, em média, a 3 mil a mais</li><li>a correlação é 3</li></ol>
          <div class="explica">A inclinação (\(\hat\beta_1=3\)) é a variação média de \(y\) quando \(x\) sobe 1 unidade. O intercepto (12) é o valor médio em \(x=0\). Já a correlação sempre fica entre \(-1\) e \(1\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Modelo: \(Y_i=\beta_0+\beta_1 x_i+\varepsilon_i\), onde a reta descreve a média condicional \(E[Y\mid x]\).</li>
          <li>\(\beta_1\) = quanto \(Y\) muda em média ao subir \(x\) em 1 unidade; \(\beta_0\) = altura média em \(x=0\).</li>
          <li>Na normal bivariada, \(\beta_1=\mathrm{Cov}(X,Y)/\mathrm{Var}(X)=\rho\,\sigma_Y/\sigma_X\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-16
    {
      id: '8-16',
      titulo: 'Mínimos quadrados',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_5_3_the_method_of_least_squares.php',
      html: String.raw`
        <p>Você tem uma nuvem de pontos no plano e quer traçar <i>uma única reta</i> que passe o mais perto possível de todos eles. Mas o que significa "mais perto"? O método clássico, criado por Legendre e Gauss, chama-se <b>mínimos quadrados</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> para cada ponto \((x_i,y_i)\), o erro vertical entre o valor real \(y_i\) e o previsto pela reta \(\hat y_i=\hat\beta_0+\hat\beta_1 x_i\) é o <b>resíduo</b> \(e_i=y_i-\hat y_i\). O método de <b>mínimos quadrados</b> escolhe a reta que <b>minimiza a soma das distâncias verticais ao quadrado entre os pontos e a reta</b>:
        \[ \mathrm{SQE}=\sum_{i=1}^n\big(y_i-\beta_0-\beta_1 x_i\big)^2. \]</p></div>

        <p>Por que distâncias <i>verticais</i>? Porque queremos prever \(y\) a partir de \(x\), então o erro da previsão está na direção de \(y\). E por que <i>ao quadrado</i>? Para que erros positivos e negativos não se cancelem, para penalizar mais os erros grandões e para deixar a função suave e fácil de minimizar com derivadas!</p>

        <p>Derivando \(\mathrm{SQE}\) em relação a \(\beta_0\) e \(\beta_1\) e igualando a zero, saem duas fórmulas super elegantes:</p>
        <div class="formula">\[ \hat\beta_1=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2}=\frac{S_{xy}}{S_{xx}},\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x \]</div>
        <p>Olha que familiar: \(S_{xy}\) mede o quanto \(x\) e \(y\) variam juntos (numerador da covariância) e \(S_{xx}\) mede o quanto \(x\) varia (numerador da variância). É exatamente o \(\mathrm{Cov}/\mathrm{Var}\) da seção anterior em versão amostral! E bônus: se os erros \(\varepsilon_i\) forem normais, os estimadores de mínimos quadrados coincidem exatamente com o <b>EMV</b>.</p>

        <p><b>Três propriedades que ajudam a conferir suas contas:</b></p>
        <ul>
          <li>A fórmula \(\hat\beta_0=\bar y-\hat\beta_1\bar x\) garante que a reta ajustada sempre passa pelo "centro de gravidade" dos dados, o ponto \((\bar x,\bar y)\).</li>
          <li>Os resíduos \(e_i=y_i-\hat y_i\) sempre somam exatamente zero (os desvios acima e abaixo da reta se equilibram).</li>
          <li>A variância do ruído \(\sigma^2\) é estimada por \(\hat\sigma^2=\dfrac{\mathrm{SQE}}{n-2}\). Por que \(n-2\)? Mesma lógica do \(n-1\) da seção 8-4: agora gastamos <i>dois</i> graus de liberdade estimando \(\hat\beta_0\) e \(\hat\beta_1\)!</li>
        </ul>

        <div class="exemplo"><h4>Exemplo: ajustando a reta para cinco pontos</h4>
        <p>Dados: \(x=1,2,3,4,5\) e \(y=2,4,5,4,5\). Primeiro achamos as médias: \(\bar x=3\) e \(\bar y=4\). Agora montamos uma tabelinha com os desvios:</p>
        <table>
          <tr><th>\(x_i\)</th><th>\(y_i\)</th><th>\(x_i-\bar x\)</th><th>\(y_i-\bar y\)</th><th>\((x_i-\bar x)(y_i-\bar y)\)</th><th>\((x_i-\bar x)^2\)</th></tr>
          <tr><td>1</td><td>2</td><td>\(-2\)</td><td>\(-2\)</td><td>4</td><td>4</td></tr>
          <tr><td>2</td><td>4</td><td>\(-1\)</td><td>0</td><td>0</td><td>1</td></tr>
          <tr><td>3</td><td>5</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
          <tr><td>4</td><td>4</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
          <tr><td>5</td><td>5</td><td>2</td><td>1</td><td>2</td><td>4</td></tr>
          <tr><td colspan="4"><b>Somas</b></td><td><b>\(S_{xy}=6\)</b></td><td><b>\(S_{xx}=10\)</b></td></tr>
        </table>
        <ul>
          <li><b>Inclinação:</b> \(\hat\beta_1=\dfrac{S_{xy}}{S_{xx}}=\dfrac{6}{10}=0{,}6\) (em média, cada \(+1\) em \(x\) acrescenta \(0{,}6\) em \(y\)).</li>
          <li><b>Intercepto:</b> \(\hat\beta_0=\bar y-\hat\beta_1\bar x=4-0{,}6\cdot 3=2{,}2\).</li>
          <li><b>Reta ajustada:</b> \(\hat y=2{,}2+0{,}6x\).</li>
          <li><b>Previsões e resíduos:</b> para \(x=1,2,3,4,5\), a reta prevê \(\hat y=2{,}8;\,3{,}4;\,4{,}0;\,4{,}6;\,5{,}2\). Subtraindo \(y_i-\hat y_i\), os resíduos são \(-0{,}8;\,0{,}6;\,1{,}0;\,-0{,}6;\,-0{,}2\) (confira: a soma dá zero!).</li>
          <li><b>Variância do erro:</b> \(\mathrm{SQE}=(-0{,}8)^2+0{,}6^2+1^2+(-0{,}6)^2+(-0{,}2)^2=0{,}64+0{,}36+1+0{,}36+0{,}04=2{,}4\). Com \(n-2=3\) graus de liberdade, \(\hat\sigma^2=2{,}4/3=0{,}8\).</li>
        </ul></div>

        <figure class="diagrama">
          <svg viewBox="0 0 560 240" width="100%" role="img" aria-label="Pontos, reta de mínimos quadrados e resíduos">
            <line x1="60" y1="210" x2="530" y2="210" stroke="currentColor"/>
            <line x1="60" y1="20" x2="60" y2="210" stroke="currentColor"/>
            <g font-size="11" fill="currentColor" text-anchor="middle">
              <text x="140" y="226">1</text><text x="220" y="226">2</text><text x="300" y="226">3</text><text x="380" y="226">4</text><text x="460" y="226">5</text>
              <text x="520" y="226">x</text>
            </g>
            <g font-size="11" fill="currentColor" text-anchor="end">
              <text x="52" y="146">2</text><text x="52" y="114">3</text><text x="52" y="82">4</text><text x="52" y="50">5</text>
              <text x="52" y="30">y</text>
            </g>
            <line x1="100" y1="130" x2="500" y2="34" stroke="var(--c2)" stroke-width="2.5"/>
            <line x1="140" y1="146" x2="140" y2="120.4" stroke="var(--c3)" stroke-width="2.5"/>
            <line x1="220" y1="82" x2="220" y2="101.2" stroke="var(--c3)" stroke-width="2.5"/>
            <line x1="300" y1="50" x2="300" y2="82" stroke="var(--c3)" stroke-width="2.5"/>
            <line x1="380" y1="82" x2="380" y2="62.8" stroke="var(--c3)" stroke-width="2.5"/>
            <line x1="460" y1="50" x2="460" y2="43.6" stroke="var(--c3)" stroke-width="2.5"/>
            <circle cx="140" cy="146" r="5" fill="var(--c1)"/>
            <circle cx="220" cy="82" r="5" fill="var(--c1)"/>
            <circle cx="300" cy="50" r="5" fill="var(--c1)"/>
            <circle cx="380" cy="82" r="5" fill="var(--c1)"/>
            <circle cx="460" cy="50" r="5" fill="var(--c1)"/>
            <circle cx="300" cy="82" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
            <text x="312" y="100" font-size="11" fill="currentColor">(x barra, y barra)</text>
            <text x="440" y="26" font-size="12" fill="var(--c2)">y chapéu = 2,2 + 0,6 x</text>
            <text x="150" y="170" font-size="11" fill="var(--c3)">resíduos</text>
          </svg>
          <figcaption>Pontos, reta ajustada e resíduos (segmentos verticais). A reta minimiza a soma dos quadrados desses segmentos e passa pela média.</figcaption>
        </figure>

        <div class="quiz" data-correta="3">
          <p>Com a reta \(\hat y=2{,}2+0{,}6x\), qual é a previsão em \(x=6\) e por que é arriscado?</p>
          <ol><li>5,2; está dentro da faixa de dados</li><li>3,6; é só o declive</li><li>5,8; é extrapolação, fora de \(x\in[1,5]\)</li></ol>
          <div class="explica">Substituindo \(x=6\): \(2{,}2+0{,}6\cdot 6=5{,}8\). Como 6 está fora da faixa observada \([1,5]\), estamos extrapolando sem saber se a relação continua reta lá fora.</div>
        </div>

        <div class="sintese"><ul>
          <li>Mínimos quadrados escolhe a reta que minimiza a soma dos quadrados dos erros verticais (\(\mathrm{SQE}\)).</li>
          <li>\(\hat\beta_1=S_{xy}/S_{xx}\) e \(\hat\beta_0=\bar y-\hat\beta_1\bar x\); a reta passa sempre por \((\bar x,\bar y)\).</li>
          <li>Resíduos somam zero e a variância do erro é estimada por \(\hat\sigma^2=\mathrm{SQE}/(n-2)\).</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-17
    {
      id: '8-17',
      titulo: 'Extensões e armadilhas da regressão',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_5_4_extensions_and_issues.php',
      html: String.raw`
        <p>Você ajustou uma reta aos dados — mas qualquer conjunto de pontos gera <i>alguma</i> reta! Como saber se essa reta realmente explica bem os dados? E o que fazer se a relação for curva ou depender de várias variáveis ao mesmo tempo?</p>

        <div class="ideia"><p><b>Ideia central:</b> o <b>coeficiente de determinação \(R^2\)</b> mede a <b>fração da variação de \(y\) explicada pela reta</b>. Já o <b>gráfico dos resíduos</b> funciona como um raio-X que revela se o modelo linear faz sentido ou está escondendo uma curva.</p></div>

        <p><b>Entendendo o \(R^2\) sem decorar:</b> imagine o modelo mais preguiçoso possível — ignorar \(x\) completamente e chutar sempre a média \(\bar y\) para todo mundo. O erro quadrático total desse chute ingênuo é \(\mathrm{SQT}=\sum(y_i-\bar y)^2\). Quando usamos a reta, o erro cai para \(\mathrm{SQE}=\sum(y_i-\hat y_i)^2\). Assim, \(\mathrm{SQE}/\mathrm{SQT}\) é a fração do erro que ainda <i>sobrou</i>, e o que conseguimos explicar é o complemento:</p>
        <div class="formula">\[ R^2=1-\frac{\mathrm{SQE}}{\mathrm{SQT}},\qquad \mathrm{SQT}=\sum_i(y_i-\bar y)^2 \qquad(\text{na reta simples, }R^2=r^2) \]</div>
        <p>\(R^2\) fica sempre entre \(0\) e \(1\): perto de \(1\) quer dizer que os pontos grudam na reta; perto de \(0\) quer dizer que a reta quase não ajuda além de chutar a média \(\bar y\).</p>

        <div class="exemplo"><h4>Exemplo: avaliando a reta dos cinco pontos</h4>
        <p>Nos cinco pontos da seção anterior (\(y=2,4,5,4,5\), com \(\bar y=4\)):</p>
        <ul>
          <li><b>Variação total (\(\mathrm{SQT}\)):</b> \((2-4)^2+(4-4)^2+(5-4)^2+(4-4)^2+(5-4)^2=4+0+1+0+1=6\).</li>
          <li><b>Erro da reta (\(\mathrm{SQE}\)):</b> já calculamos \(2{,}4\).</li>
          <li><b>\(R^2\):</b> \(1-\dfrac{2{,}4}{6}=1-0{,}4=0{,}60\). A reta explica <b>60% da variação de \(y\)</b>. Conferindo pela correlação: \(r=\dfrac{S_{xy}}{\sqrt{S_{xx}\cdot\mathrm{SQT}}}=\dfrac{6}{\sqrt{10\cdot 6}}\approx 0{,}775\), e \(r^2=0{,}60\)!</li>
          <li><b>Teste da inclinação (\(H_0:\beta_1=0\)):</b> será que \(x\) realmente ajuda a prever \(y\), ou aquela inclinação \(\hat\beta_1=0{,}6\) apareceu por sorte? O erro padrão de \(\hat\beta_1\) é \(\widehat{\mathrm{ep}}(\hat\beta_1)=\sqrt{\hat\sigma^2/S_{xx}}=\sqrt{0{,}8/10}\approx 0{,}283\). Daí \(t=\dfrac{0{,}6-0}{0{,}283}\approx 2{,}12\), com \(n-2=3\) graus de liberdade. Como o valor crítico bilateral a 5% é \(3{,}18\), ainda não temos evidência estatística suficiente para rejeitar \(\beta_1=0\): cinco pontos são pouco!</li>
        </ul></div>

        <p><b>Diagnóstico pelos resíduos:</b> nunca confie só no \(R^2\)! Sempre faça o gráfico dos resíduos \(e_i\) contra \(x_i\). Se a reta for um bom modelo, os resíduos parecem uma nuvem sem padrão em volta do zero. Se desenharem um "U" ou uma curva, é sinal claro de que a relação real é curva e a reta está errando sistematicamente:</p>
        <figure class="diagrama">
          <svg viewBox="0 0 560 200" width="100%" role="img" aria-label="Resíduos sem padrão e com padrão em U">
            <line x1="30" y1="100" x2="260" y2="100" stroke="currentColor" stroke-dasharray="4 3"/>
            <line x1="300" y1="100" x2="530" y2="100" stroke="currentColor" stroke-dasharray="4 3"/>
            <g fill="var(--c1)"><circle cx="40" cy="88" r="4"/><circle cx="61" cy="120" r="4"/><circle cx="82" cy="75" r="4"/><circle cx="103" cy="108" r="4"/><circle cx="124" cy="130" r="4"/><circle cx="145" cy="82" r="4"/><circle cx="166" cy="105" r="4"/><circle cx="187" cy="70" r="4"/><circle cx="208" cy="114" r="4"/><circle cx="229" cy="92" r="4"/><circle cx="250" cy="124" r="4"/></g>
            <g fill="var(--c4)"><circle cx="310" cy="53.6" r="4"/><circle cx="331" cy="89.8" r="4"/><circle cx="352" cy="109.6" r="4"/><circle cx="373" cy="131.6" r="4"/><circle cx="394" cy="145" r="4"/><circle cx="415" cy="142.8" r="4"/><circle cx="436" cy="142" r="4"/><circle cx="457" cy="127" r="4"/><circle cx="478" cy="114.3" r="4"/><circle cx="499" cy="86.4" r="4"/><circle cx="520" cy="57.9" r="4"/></g>
            <text x="145" y="185" text-anchor="middle" font-size="12" fill="currentColor">bom: sem padrão</text>
            <text x="415" y="185" text-anchor="middle" font-size="12" fill="currentColor">ruim: padrão em U</text>
            <text x="30" y="16" font-size="11" fill="var(--muted)">resíduos × x</text>
          </svg>
          <figcaption>Se os resíduos formam uma curva, o modelo está mal especificado. Tente um termo quadrático.</figcaption>
        </figure>

        <p><b>Extensões muito usadas na prática:</b></p>
        <ul>
          <li><b>Regressão múltipla:</b> prevê \(Y\) usando várias variáveis de uma vez: \(Y=\beta_0+\beta_1 x_1+\dots+\beta_k x_k+\varepsilon\). Em notação matricial, os mínimos quadrados se escrevem numa linha só: \(\hat{\boldsymbol\beta}=(X^\top X)^{-1}X^\top\mathbf y\).</li>
          <li><b>Regressão polinomial:</b> basta adicionar \(x^2,x^3,\dots\) como novas colunas explicativas. Mesmo desenhando uma curva, o modelo continua "linear" nos coeficientes \(\beta\) e usa a mesma matemática!</li>
          <li><b>Transformações:</b> quando a relação é exponencial ou de potência, aplicar \(\ln y\) ou \(\ln x\) muitas vezes transforma a curva numa reta comportada.</li>
        </ul>

        <pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(4)
x = np.linspace(0, 10, 40)
y = 2 + 3 * x - 0.25 * x**2 + rng.normal(0, 1, 40)

def r2(y, yh):
    return 1 - ((y - yh) ** 2).sum() / ((y - y.mean()) ** 2).sum()

c1 = np.polyfit(x, y, 1); c2 = np.polyfit(x, y, 2)
plt.scatter(x, y, s=12)
plt.plot(x, np.polyval(c1, x), label="reta")
plt.plot(x, np.polyval(c2, x), label="parábola")
plt.legend(); plt.show()
print(r2(y, np.polyval(c1, x)), r2(y, np.polyval(c2, x)))</pre>

        <div class="atencao"><p><b>Quatro armadilhas clássicas da regressão:</b></p>
        <ul>
          <li><b>Extrapolar:</b> usar a reta muito fora da faixa de \(x\) observada — a tendência pode mudar completamente lá fora.</li>
          <li><b>Outliers (pontos fora da curva):</b> um único ponto extremo (especialmente com \(x\) bem distante dos demais) pode puxar a reta inteira como um ímã.</li>
          <li><b>Correlação não é causalidade:</b> vendas de sorvete e afogamentos sobem juntos no verão, mas sorvete não causa afogamento!</li>
          <li><b>Ilusão do \(R^2\):</b> acrescentar qualquer variável nova — mesmo números aleatórios inúteis — <i>sempre</i> aumenta \(R^2\) na amostra. Em regressão múltipla, cuidado com superajuste (overfitting).</li>
        </ul></div>

        <div class="quiz" data-correta="2">
          <p>Um modelo tem \(R^2=0{,}85\). Isso significa que ...</p>
          <ol><li>85% das previsões estão certas</li><li>85% da variação de \(y\) é explicada pelo modelo</li><li>a inclinação é 0,85</li></ol>
          <div class="explica">\(R^2=1-\mathrm{SQE}/\mathrm{SQT}\) mede a fração da variabilidade total de \(y\) em torno da média que a reta conseguiu explicar.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(R^2=1-\mathrm{SQE}/\mathrm{SQT}\) mede a fração da variação de \(y\) explicada pela reta (na regressão simples, \(R^2=r^2\)).</li>
          <li>Sempre inspecione os resíduos: padrões em curva ou outliers denunciam problemas no modelo.</li>
          <li>O mesmo método se estende para regressão múltipla e polinomial; fuja de extrapolação e não confunda correlação com causa.</li>
        </ul></div>
      `,
    },
    // ------------------------------------------------------------------ 8-18
    {
      id: '8-18',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_6_0_ch_probs.php',
      html: String.raw`
        <p>Tente resolver cada exercício no papel antes de abrir a dica ou a solução. Os valores críticos aproximados vêm de tabelas estatísticas ou calculadora.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> Uma amostra tem os valores 3, 7, 8, 2. Calcule a média, a variância amostral \(s^2\), o desvio-padrão e o erro padrão da média.</p>
          <details><summary>Dica</summary><p>Primeiro ache \(\bar x\); depois some os desvios \((x_i-\bar x)^2\) e divida por \(n-1=3\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Temos \(n=4\) observações:</p>
            <ul>
              <li><b>Média:</b> \(\bar x=\dfrac{3+7+8+2}{4}=\dfrac{20}{4}=5\).</li>
              <li><b>Desvios \((x_i-5)\):</b> \(-2,\, 2,\, 3,\, -3\) (repare que somam zero!).</li>
              <li><b>Quadrados dos desvios:</b> \(4,\, 4,\, 9,\, 9\), cuja soma é \(4+4+9+9=26\).</li>
              <li><b>Variância amostral:</b> dividindo por \(n-1=3\): \(s^2=\dfrac{26}{3}\approx 8{,}67\).</li>
              <li><b>Desvio-padrão amostral:</b> \(s=\sqrt{8{,}67}\approx 2{,}94\).</li>
              <li><b>Erro padrão da média:</b> \(\dfrac{s}{\sqrt n}=\dfrac{2{,}94}{\sqrt 4}=\dfrac{2{,}94}{2}\approx 1{,}47\).</li>
            </ul>
            <p><b>Resposta:</b> \(\bar x=5\), \(s^2\approx 8{,}67\), \(s\approx 2{,}94\), erro padrão \(\approx 1{,}47\).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Para estimar \(\mu\) comparamos \(T_1=X_1\) (só a primeira observação) e \(T_2=\bar X\) com \(n=25\). Ambos são não viesados? Qual tem menor EQM e quantas vezes?</p>
          <details><summary>Dica</summary><p>Quando o viés é zero, \(\mathrm{EQM}=\mathrm{Var}+0^2=\mathrm{Var}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Viés:</b> \(E[T_1]=E[X_1]=\mu\) e \(E[T_2]=E[\bar X]=\mu\). Como os dois acertam \(\mu\) na média, ambos têm viés zero (são não viesados).</p>
            <p><b>EQM:</b> sem viés, o EQM é igual à variância:</p>
            <ul>
              <li>\(\mathrm{EQM}(T_1)=\mathrm{Var}(X_1)=\sigma^2\);</li>
              <li>\(\mathrm{EQM}(T_2)=\mathrm{Var}(\bar X)=\dfrac{\sigma^2}{n}=\dfrac{\sigma^2}{25}\).</li>
            </ul>
            <p>Dividindo um pelo outro, \(\mathrm{EQM}(T_1)/\mathrm{EQM}(T_2)=25\).</p>
            <p><b>Resposta:</b> sim, ambos são não viesados; \(T_2=\bar X\) tem EQM 25 vezes menor. Usar todos os dados reduz drasticamente o espalhamento.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>3.</b> Em 5 intervalos de 1 minuto contaram-se 2, 0, 3, 1 e 4 chamadas (Poisson de taxa \(\lambda\)). Ache o EMV de \(\lambda\) deduzindo-o.</p>
          <details><summary>Dica</summary><p>Escreva \(L(\lambda)=\prod \frac{e^{-\lambda}\lambda^{x_i}}{x_i!}\), aplique \(\ln\) e derive em \(\lambda\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>1. <b>Verossimilhança:</b> \(L(\lambda)=\prod_{i=1}^n \dfrac{e^{-\lambda}\lambda^{x_i}}{x_i!}=\dfrac{e^{-n\lambda}\lambda^{\sum x_i}}{\prod x_i!}\).</p>
            <p>2. <b>Log-verossimilhança:</b> \(\ell(\lambda)=-n\lambda+\left(\sum_{i=1}^n x_i\right)\ln\lambda-\sum_{i=1}^n\ln(x_i!)\).</p>
            <p>3. <b>Derivar e igualar a zero:</b> \(\ell'(\lambda)=-n+\dfrac{\sum x_i}{\lambda}=0 \Rightarrow \hat\lambda=\dfrac{\sum x_i}{n}=\bar x\) (e \(\ell''(\lambda)=-\frac{\sum x_i}{\lambda^2}\lt 0\), confirmando máximo).</p>
            <p>4. <b>Substituir os dados:</b> \(\sum x_i=2+0+3+1+4=10\) e \(n=5\), logo \(\hat\lambda=10/5=2\).</p>
            <p><b>Resposta:</b> \(\hat\lambda=2\) chamadas por minuto.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Uma amostra normal tem \(n=10\) e \(\sigma^2=4\). O EMV \(\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2\) tem qual viés? Que estimador corrige?</p>
          <details><summary>Dica</summary><p>Use o resultado da seção 8-4: \(E\big[\sum(X_i-\bar X)^2\big]=(n-1)\sigma^2\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Tirando a esperança do EMV:</p>
            \[ E[\hat\sigma^2]=\frac{1}{n}\,E\!\left[\sum_{i=1}^n (X_i-\bar X)^2\right]=\frac{n-1}{n}\sigma^2. \]
            <p>Substituindo \(n=10\) e \(\sigma^2=4\): \(E[\hat\sigma^2]=\dfrac{9}{10}\cdot 4=3{,}6\).</p>
            <p>O viés é \(B=E[\hat\sigma^2]-\sigma^2=3{,}6-4=-0{,}4\) (o EMV subestima a variância verdadeira em 0,4).</p>
            <p>Para corrigir, multiplicamos por \(\dfrac{n}{n-1}\), cancelando o fator \(\dfrac{n-1}{n}\): isso produz exatamente a variância amostral \(S^2=\dfrac{1}{n-1}\sum(X_i-\bar X)^2\).</p>
            <p><b>Resposta:</b> viés \(-0{,}4\); o estimador corrigido é \(S^2=\frac{n}{n-1}\hat\sigma^2\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Tempos de atendimento (min): 2,0; 0,5; 1,5; 1,0; 3,0, modelados como exponenciais. Ache o EMV de \(\lambda\) e, pela invariância, o EMV de \(P(T>2)\).</p>
          <details><summary>Dica</summary><p>Na exponencial, \(\hat\lambda=n/\sum x_i\) e a probabilidade de cauda é \(P(T>t)=e^{-\lambda t}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>1. <b>EMV de \(\lambda\):</b> somando os \(n=5\) tempos, \(\sum x_i=2{,}0+0{,}5+1{,}5+1{,}0+3{,}0=8{,}0\) min (média \(\bar x=1{,}6\) min). Logo:</p>
            \[ \hat\lambda=\frac{n}{\sum x_i}=\frac{5}{8}=0{,}625\text{ atendimentos/min}. \]
            <p>2. <b>EMV de \(P(T>2)\) pela invariância:</b> sabemos que \(g(\lambda)=P(T>2)=e^{-2\lambda}\). Pela invariância do EMV, basta trocar \(\lambda\) por \(\hat\lambda\):</p>
            \[ \widehat{P(T>2)}=e^{-2\hat\lambda}=e^{-2\cdot 0{,}625}=e^{-1{,}25}\approx 0{,}287. \]
            <p><b>Resposta:</b> \(\hat\lambda=0{,}625\); \(\widehat{P(T>2)}\approx 0{,}287\) (cerca de 28,7%).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Com \(\sigma=15\) conhecido, \(n=100\) e \(\bar x=120\), construa o IC de 90% para \(\mu\).</p>
          <details><summary>Dica</summary><p>Como \(\sigma\) é conhecido, use a normal \(z\) com \(z_{0{,}05}=1{,}645\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Como \(\sigma=15\) é conhecido, usamos o IC \(z\): \(\bar x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\).</p>
            <ul>
              <li>Para 90% de confiança, \(\alpha=0{,}10\), logo \(\alpha/2=0{,}05\) e \(z_{0{,}05}=1{,}645\).</li>
              <li><b>Erro padrão:</b> \(\dfrac{\sigma}{\sqrt n}=\dfrac{15}{\sqrt{100}}=\dfrac{15}{10}=1{,}5\).</li>
              <li><b>Margem de erro:</b> \(1{,}645\times 1{,}5=2{,}4675\approx 2{,}47\).</li>
              <li><b>Limites:</b> \(120-2{,}47=117{,}53\) e \(120+2{,}47=122{,}47\).</li>
            </ul>
            <p><b>Resposta:</b> \([117{,}53;\;122{,}47]\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> Quantos entrevistados são necessários para estimar uma proporção com margem de 2 pontos percentuais e 95% de confiança, (a) sabendo que \(p\approx0{,}3\) e (b) sem nenhum palpite?</p>
          <details><summary>Dica</summary><p>Use \(n\ge(z/E)^2\,p(1-p)\) com \(z=1{,}96\) e \(E=0{,}02\); sem palpite, use o pior caso \(p(1-p)=1/4\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Com 95% de confiança temos \(z_{0{,}025}=1{,}96\), e a margem desejada é \(E=0{,}02\). Calculando primeiro o fator comum:</p>
            \[ \left(\frac{1{,}96}{0{,}02}\right)^2=98^2=9604. \]
            <ul>
              <li><b>(a) Com \(p\approx 0{,}3\):</b> \(p(1-p)=0{,}3\cdot 0{,}7=0{,}21\), logo \(n\ge 9604\cdot 0{,}21=2016{,}84\). Arredondando sempre para cima: \(n=2017\).</li>
              <li><b>(b) Sem palpite (pior caso, \(p=0{,}5\)):</b> \(p(1-p)=0{,}25\), logo \(n\ge 9604\cdot 0{,}25=2401\).</li>
            </ul>
            <p><b>Resposta:</b> (a) 2017; (b) 2401. Ter uma estimativa prévia de \(p\) economiza quase 400 entrevistas.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> Amostra normal: \(n=16\), \(\bar x=75\), \(s=8\). Construa o IC de 90% para \(\mu\).</p>
          <details><summary>Dica</summary><p>Como \(\sigma\) é desconhecido e a amostra é normal, use \(t\) com \(n-1=15\) graus de liberdade (\(t_{0{,}05,\,15}=1{,}753\)).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ul>
              <li><b>Graus de liberdade:</b> \(n-1=16-1=15\). Para 90% de confiança (\(\alpha/2=0{,}05\)), \(t_{0{,}05,\,15}=1{,}753\).</li>
              <li><b>Erro padrão estimado:</b> \(\dfrac{s}{\sqrt n}=\dfrac{8}{\sqrt{16}}=\dfrac{8}{4}=2\).</li>
              <li><b>Margem de erro:</b> \(1{,}753\times 2=3{,}506\approx 3{,}51\).</li>
              <li><b>Intervalo:</b> \(75\pm 3{,}51=[71{,}49;\;78{,}51]\).</li>
            </ul>
            <p><b>Resposta:</b> \([71{,}49;\;78{,}51]\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>9.</b> Amostra normal com \(n=10\) e \(s^2=4\). Dê o IC de 95% para \(\sigma^2\) e para \(\sigma\). (Use \(\chi^2_{0{,}025,9}=19{,}02\), \(\chi^2_{0{,}975,9}=2{,}70\).)</p>
          <details><summary>Dica</summary><p>Lembre da inversão: o maior quantil (\(\chi^2_{0{,}025}\)) divide no limite inferior, e o menor (\(\chi^2_{0{,}975}\)) divide no limite superior.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Com \(n=10\), temos \(n-1=9\) graus de liberdade e \((n-1)s^2=9\cdot 4=36\).</p>
            <ul>
              <li><b>Limite inferior para \(\sigma^2\):</b> \(\dfrac{36}{19{,}02}\approx 1{,}89\).</li>
              <li><b>Limite superior para \(\sigma^2\):</b> \(\dfrac{36}{2{,}70}\approx 13{,}33\).</li>
              <li><b>Para o desvio-padrão \(\sigma\):</b> tiramos a raiz quadrada das duas pontas: \(\sqrt{1{,}89}\approx 1{,}38\) e \(\sqrt{13{,}33}\approx 3{,}65\).</li>
            </ul>
            <p><b>Resposta:</b> \(\sigma^2\in[1{,}89;\,13{,}33]\) e \(\sigma\in[1{,}38;\,3{,}65]\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>10.</b> Num teste de \(H_0:\mu=\mu_0\), obteve-se \(z=1{,}8\). Calcule o p-valor para \(H_1:\mu>\mu_0\) e para \(H_1:\mu\ne\mu_0\). Qual a decisão a 5% em cada caso?</p>
          <details><summary>Dica</summary><p>Na tabela normal, \(P(Z\ge 1{,}8)=0{,}0359\). No teste bilateral, somamos as duas caudas (multiplicamos por 2).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <ul>
              <li><b>Unilateral à direita (\(H_1:\mu>\mu_0\)):</b> só a cauda direita interessa, logo \(p=P(Z\ge 1{,}8)=0{,}0359\). Como \(0{,}0359\lt 0{,}05\), <b>rejeitamos \(H_0\)</b> a 5%.</li>
              <li><b>Bilateral (\(H_1:\mu\ne\mu_0\)):</b> somamos as duas pontas (\(Z\ge 1{,}8\) e \(Z\le -1{,}8\)), logo \(p=2\cdot 0{,}0359=0{,}0718\approx 0{,}072\). Como \(0{,}072>0{,}05\), <b>não rejeitamos \(H_0\)</b> a 5%.</li>
            </ul>
            <p><b>Resposta:</b> unilateral \(p=0{,}0359\) (rejeita a 5%); bilateral \(p=0{,}0719\) (não rejeita a 5%). Isso mostra por que escolher o lado depois de ver os dados distorce a conclusão.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>11.</b> \(X_i\sim N(\mu,1)\), \(n=4\). Teste \(H_0:\mu=0\) contra \(H_1:\mu>0\) a 5%, rejeitando para \(\bar X\) grande. (a) Ache o valor crítico de \(\bar X\) e o poder quando \(\mu=1\). (b) Qual o menor \(n\) para poder de pelo menos 90% quando \(\mu=1\)?</p>
          <details><summary>Dica</summary><p>Sob \(H_0\), \(\bar X\sim N(0,1/n)\); sob \(\mu=1\), \(\bar X\sim N(1,1/n)\). O poder é \(P(\bar X>c\mid\mu=1)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>(a) Valor crítico e poder para \(n=4\):</b></p>
            <ul>
              <li>O erro padrão é \(\sigma/\sqrt n=1/\sqrt 4=0{,}5\).</li>
              <li>Sob \(H_0\) (\(\mu=0\)), queremos \(P(\bar X>c)=0{,}05\), o que dá \(c=0+z_{0{,}05}\cdot 0{,}5=1{,}645\cdot 0{,}5=0{,}8225\).</li>
              <li>Agora supomos que na verdade \(\mu=1\). Padronizando \(c=0{,}8225\) com média \(1\) e desvio \(0{,}5\):
              \[ \text{Poder}=P(\bar X>0{,}8225\mid\mu=1)=P\!\left(Z>\frac{0{,}8225-1}{0{,}5}\right)=P(Z>-0{,}355)=\Phi(0{,}355)\approx 0{,}639. \]</li>
            </ul>
            <p><b>(b) Menor \(n\) para poder \(\ge 90\%\) quando \(\mu=1\):</b></p>
            <p>Para um \(n\) genérico, o valor crítico é \(c=\dfrac{1{,}645}{\sqrt n}\). Queremos que, sob \(\mu=1\), a probabilidade de passar de \(c\) seja pelo menos \(0{,}90\), o que exige que o ponto padronizado esteja abaixo de \(-z_{0{,}10}=-1{,}282\):</p>
            \[ \frac{c-1}{1/\sqrt n}\le -1{,}282 \;\Rightarrow\; 1{,}645-\sqrt n\le -1{,}282 \;\Rightarrow\; \sqrt n\ge 1{,}645+1{,}282=2{,}927. \]
            <p>Elevando ao quadrado: \(n\ge 2{,}927^2\approx 8{,}57\). Arredondando para cima, \(n=9\) (confira: \(n=8\) dá poder \(\approx 0{,}88\); \(n=9\) dá \(\approx 0{,}91\)).</p>
            <p><b>Resposta:</b> (a) \(c=0{,}8225\), poder \(\approx 0{,}64\); (b) \(n=9\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>12.</b> Dados \((x,y)\): (1,3), (2,5), (3,4), (4,8). Ajuste a reta de mínimos quadrados, preveja \(y\) para \(x=5\), e calcule \(R^2\) e \(\hat\sigma^2\).</p>
          <details><summary>Dica</summary><p>Primeiro ache \(\bar x=2{,}5\) e \(\bar y=5\). Depois calcule \(S_{xy}\), \(S_{xx}\), os resíduos, \(\mathrm{SQE}\) e \(\mathrm{SQT}\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>1. <b>Médias:</b> \(\bar x=(1+2+3+4)/4=2{,}5\) e \(\bar y=(3+5+4+8)/4=5\).</p>
            <p>2. <b>Desvios e somas:</b> \(x_i-\bar x=-1{,}5;\,-0{,}5;\,0{,}5;\,1{,}5\) e \(y_i-\bar y=-2;\,0;\,-1;\,3\).</p>
            <ul>
              <li>\(S_{xy}=(-1{,}5)(-2)+(-0{,}5)(0)+(0{,}5)(-1)+(1{,}5)(3)=3+0-0{,}5+4{,}5=7\);</li>
              <li>\(S_{xx}=(-1{,}5)^2+(-0{,}5)^2+0{,}5^2+1{,}5^2=2{,}25+0{,}25+0{,}25+2{,}25=5\);</li>
              <li>\(\mathrm{SQT}=(-2)^2+0^2+(-1)^2+3^2=4+0+1+9=14\).</li>
            </ul>
            <p>3. <b>Coeficientes e previsão:</b> \(\hat\beta_1=7/5=1{,}4\) e \(\hat\beta_0=5-1{,}4\cdot 2{,}5=1{,}5\). Reta: \(\hat y=1{,}5+1{,}4x\). Em \(x=5\): \(\hat y=1{,}5+1{,}4\cdot 5=8{,}5\) (cuidado: é extrapolação fora de \([1,4]\)!).</p>
            <p>4. <b>Resíduos, \(R^2\) e \(\hat\sigma^2\):</b> valores ajustados \(\hat y_i=2{,}9;\,4{,}3;\,5{,}7;\,7{,}1\), gerando resíduos \(e_i=0{,}1;\,0{,}7;\,-1{,}7;\,0{,}9\) (somam 0!). Logo \(\mathrm{SQE}=0{,}01+0{,}49+2{,}89+0{,}81=4{,}2\).</p>
            <p>Portanto, \(R^2=1-\dfrac{4{,}2}{14}=1-0{,}30=0{,}70\) e \(\hat\sigma^2=\dfrac{\mathrm{SQE}}{n-2}=\dfrac{4{,}2}{4-2}=2{,}1\).</p>
            <p><b>Resposta:</b> \(\hat y=1{,}5+1{,}4x\); previsão \(8{,}5\); \(R^2=0{,}70\); \(\hat\sigma^2=2{,}1\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>13.</b> \(X_1,\dots,X_n\) uniformes em \([0,\theta]\). (a) Mostre que \(E[\max]=\frac n{n+1}\theta\). (b) Proponha um estimador não viesado baseado no máximo e aplique-o a \(n=4\) com máximo observado 7,5.</p>
          <details><summary>Dica</summary><p>Como as variáveis são independentes, \(P(\max\le x)=(x/\theta)^n\); derive em \(x\) para achar a densidade e integre \(x f(x)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>(a)</b> Seja \(M=\max(X_1,\dots,X_n)\). Para \(0\le x\le\theta\), temos \(F_M(x)=P(M\le x)=P(X_1\le x,\dots,X_n\le x)=(x/\theta)^n\). Derivando em \(x\), a densidade é \(f_M(x)=\dfrac{n x^{n-1}}{\theta^n}\). Integrando para achar a média:</p>
            \[ E[M]=\int_0^\theta x\cdot\frac{n x^{n-1}}{\theta^n}\,dx=\frac{n}{\theta^n}\int_0^\theta x^n\,dx=\frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1}=\frac{n}{n+1}\theta. \]
            <p><b>(b)</b> Para cancelar o fator \(\dfrac{n}{n+1}\) e tornar a esperança igual a \(\theta\), multiplicamos \(M\) pelo inverso desse fator: \(\tilde\theta=\dfrac{n+1}{n}M\), pois \(E[\tilde\theta]=\dfrac{n+1}{n}\cdot\dfrac{n}{n+1}\theta=\theta\). Aplicando a \(n=4\) e \(M=7{,}5\): \(\tilde\theta=\dfrac{5}{4}\cdot 7{,}5=9{,}375\).</p>
            <p><b>Resposta:</b> \(\tilde\theta=\frac{n+1}{n}\max\); estimativa \(9{,}375\) (faz sentido ficar acima de \(7{,}5\), já que o máximo observado sempre subestima o teto real \(\theta\)).</p></details>
        </div>

        <p><small>Aviso: valores de tabelas \(t\), \(\chi^2\) e normal foram aproximados; confira com software antes de usar em decisões reais.</small></p>
      `,
    },
    // ------------------------------------------------------------------ 8-19
    {
      id: '8-19',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter8/8_1_0_intro.php',
      html: String.raw`
        <p>Tabela-cola para revisar rapidamente as fórmulas e a intuição de cada ferramenta do capítulo.</p>

        <table>
          <tr><th>Tema</th><th>Fórmula / regra</th><th>Ideia em português</th></tr>
          <tr><td>Inferência</td><td>Amostra \(\to\) População</td><td>Giro de 180°: vemos os dados e queremos descobrir \(\theta\)</td></tr>
          <tr><td>Estimador vs Estimativa</td><td>\(\hat\theta=g(X_1,\dots,X_n)\)</td><td>Receita de bolo (aleatória) vs bolo de hoje (número)</td></tr>
          <tr><td>Viés e EQM</td><td>\(B=E[\hat\theta]-\theta\); \(\mathrm{EQM}=\mathrm{Var}+B^2\)</td><td>Erro total² = espalhamento + (distância do centro)²</td></tr>
          <tr><td>Consistência</td><td>\(\hat\theta_n\to\theta\) em probabilidade</td><td>Com mais dados, o estimador gruda no alvo</td></tr>
          <tr><td>Média amostral</td><td>\(\bar X\): \(E=\mu\), \(\mathrm{Var}=\sigma^2/n\)</td><td>Erro padrão \(\sigma/\sqrt n\) (incerteza da média)</td></tr>
          <tr><td>Variância amostral</td><td>\(S^2=\frac1{n-1}\sum(X_i-\bar X)^2\)</td><td>Dividir por \(n-1\) compensa \(\bar X\) estar perto dos dados</td></tr>
          <tr><td>Máxima verossimilhança</td><td>\(\hat\theta=\arg\max\ln L(\theta)\)</td><td>Valor de \(\theta\) no pico mais alto da curva de \(L\)</td></tr>
          <tr><td>EMVs comuns</td><td>Bernoulli \(\bar x\); Poisson \(\bar x\); Exp \(1/\bar x\); Unif \(\max\)</td><td>Normal: \(\hat\sigma^2\) divide por \(n\) (viesado em \(n\) pequeno)</td></tr>
          <tr><td>EMV assintótico</td><td>\(\hat\theta\approx N\big(\theta,\frac1{nI(\theta)}\big)\)</td><td>Consistente, eficiente, normal no limite e invariante</td></tr>
          <tr><td>IC (definição)</td><td>\(P(L\le\theta\le U)\ge 1-\alpha\)</td><td>\(\theta\) é fixo; 95% dos intervalos do método capturam \(\theta\)</td></tr>
          <tr><td>IC para média (z)</td><td>\(\bar x\pm z_{\alpha/2}\sigma/\sqrt n\)</td><td>\(\sigma\) conhecido ou \(n\) grande (1,645 / 1,96 / 2,576)</td></tr>
          <tr><td>IC para proporção</td><td>\(\hat p\pm z\sqrt{\hat p(1-\hat p)/n}\)</td><td>\(n\ge(z/2E)^2\) no pior caso (\(p=0{,}5\))</td></tr>
          <tr><td>IC t (normal)</td><td>\(\bar x\pm t_{\alpha/2,n-1}s/\sqrt n\)</td><td>\(\sigma\) desconhecido e amostra pequena/normal</td></tr>
          <tr><td>IC variância</td><td>\(\big[\frac{(n-1)s^2}{\chi^2_{\alpha/2}},\frac{(n-1)s^2}{\chi^2_{1-\alpha/2}}\big]\)</td><td>Assimétrico, \(n-1\) graus de liberdade</td></tr>
          <tr><td>Teste de hipóteses</td><td>Erro I: \(\alpha\); Erro II: \(\beta\); Poder: \(1-\beta\)</td><td>Tribunal: \(H_0\) inocente; \(\alpha\) = falso alarme; \(\beta\) = deixar passar</td></tr>
          <tr><td>Teste da média</td><td>\(Z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}\) ou \(T=\frac{\bar x-\mu_0}{s/\sqrt n}\)</td><td>Bilateral rejeita \(\mu_0\) \(\iff\) \(\mu_0\) fora do IC</td></tr>
          <tr><td>p-valor</td><td>\(P(\text{tão extremo}\mid H_0)\); rejeita se \(p\le\alpha\)</td><td>Chance de ver dados assim se \(H_0\) fosse verdade (não é \(P(H_0)\))</td></tr>
          <tr><td>Razão de verossimilhança</td><td>\(\Lambda=\frac{L(\theta_0)}{L(\theta_1)}\); \(-2\ln\lambda\approx\chi^2_r\)</td><td>Neyman–Pearson (mais poderoso) e Wilks</td></tr>
          <tr><td>Regressão linear</td><td>\(Y=\beta_0+\beta_1 x+\varepsilon\)</td><td>\(\beta_1\) = mudança média de \(y\) por \(+1\) em \(x\); \(\beta_0\) = em \(x=0\)</td></tr>
          <tr><td>Mínimos quadrados</td><td>\(\hat\beta_1=\frac{S_{xy}}{S_{xx}}\); \(\hat\beta_0=\bar y-\hat\beta_1\bar x\)</td><td>Minimiza soma dos erros verticais²; passa por \((\bar x,\bar y)\)</td></tr>
          <tr><td>Qualidade do ajuste</td><td>\(R^2=1-\frac{\mathrm{SQE}}{\mathrm{SQT}}\); \(\hat\sigma^2=\frac{\mathrm{SQE}}{n-2}\)</td><td>\(R^2\) = fração da variação de \(y\) explicada; olhe resíduos</td></tr>
        </table>

        <div class="sintese"><ul>
          <li>Inferência usa a amostra para aprender sobre o parâmetro desconhecido por meio de estimativas pontuais, intervalos de confiança ou testes de hipóteses.</li>
          <li>Como toda estatística varia de amostra para amostra, nunca entregue um palpite isolado: acompanhe-o de uma medida de incerteza (erro padrão, IC ou p-valor).</li>
          <li>A máxima verossimilhança dá uma receita geral para estimar e testar; \(z\), \(t\) e \(\chi^2\) são as ferramentas clássicas para médias e variâncias.</li>
          <li>Na regressão, mínimos quadrados acha a melhor reta, \(R^2\) e os resíduos avaliam o ajuste — e lembre sempre que associação não prova causa.</li>
        </ul></div>
      `,
    },
  ],
});
