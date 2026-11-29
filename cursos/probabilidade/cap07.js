registrarCapitulo('probabilidade', {
  n: 7,
  titulo: 'Teoremas limite e convergência',
  objetivos: [
    'Enunciar e usar a Lei dos Grandes Números',
    'Aplicar o Teorema Central do Limite a somas e médias',
    'Distinguir convergência em distribuição, em probabilidade, em média e quase certa',
    'Saber quais tipos de convergência implicam quais, e dar contraexemplos',
  ],
  secoes: [
    // ------------------------------------------------------------------ 7-1
    {
      id: '7-1',
      titulo: 'Lei dos Grandes Números',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_1_1_law_of_large_numbers.php',
      html: String.raw`
        <p>Até agora estudamos variáveis individuais e somas com poucos termos. Chegou a hora da pergunta que conecta a teoria da probabilidade ao mundo real e à estatística: <b>o que acontece quando repetimos um experimento muitas e muitas vezes</b> (com \(n\) gigante)?</p>

        <p>Pense num cassino ou numa seguradora. Numa única rodada de roleta, a casa pode perder; num único contrato de seguro, um cliente pode sofrer um sinistro caro. Mesmo assim, no fim do ano, o resultado médio por cliente é quase previsível. Por que o caos individual se transforma em estabilidade coletiva?</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>média amostral</b> de muitas observações independentes se aproxima da média verdadeira \(\mu\). A aleatoriedade de cada observação se dilui: cada dado pesa apenas \(1/n\), e desvios para cima e para baixo tendem a se cancelar.</p></div>

        <p>Antes de avançar, vale enxergar o mapa das duas estrelas deste início de capítulo:</p>
        <ul>
          <li>A <b>Lei dos Grandes Números (LGN)</b>, nesta seção, diz <i>para onde</i> a média vai: ela aponta para o valor esperado \(\mu\).</li>
          <li>O <b>Teorema Central do Limite (TCL)</b>, na seção 7.2, diz <i>qual é o formato do erro</i> ao redor de \(\mu\): um sino normal de largura \(\sigma/\sqrt{n}\).</li>
        </ul>

        <h3>Por que a média amostral fica cada vez mais precisa?</h3>
        <p>Suponha que \(X_1,X_2,\dots,X_n\) sejam variáveis independentes e identicamente distribuídas (i.i.d.), todas com média \(\mu\) e variância \(\sigma^2\). A média amostral é \(\bar X_n = \dfrac{X_1+\cdots+X_n}{n}\).</p>
        <p>Usando a linearidade da esperança e a propriedade da variância (\(\mathrm{Var}(aY)=a^2\mathrm{Var}(Y)\), mais a soma de variâncias independentes), fazemos duas contas diretas:</p>
        <div class="formula">\[ E[\bar X_n]=\frac{E[X_1]+\cdots+E[X_n]}{n}=\frac{n\mu}{n}=\mu \]</div>
        <div class="formula">\[ \mathrm{Var}(\bar X_n)=\frac{1}{n^2}\bigl(\mathrm{Var}(X_1)+\cdots+\mathrm{Var}(X_n)\bigr)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}\ \xrightarrow[n\to\infty]{}\ 0 \]</div>
        <p>Olhe o que essas duas linhas nos contam: o centro de \(\bar X_n\) está sempre cravado em \(\mu\), enquanto o espalhamento (o desvio-padrão \(\sigma/\sqrt n\)) vai encolhendo sem parar conforme \(n\) cresce.</p>

        <h3>Duas versões da Lei dos Grandes Números</h3>
        <p>Existem duas maneiras de formalizar a frase "a média \(\bar X_n\) converge para \(\mu\)":</p>
        <ul>
          <li><b>Lei fraca:</b> para qualquer margem de erro \(\varepsilon>0\) que você escolher, a chance de a média errar por \(\varepsilon\) ou mais vai a zero: \( P\bigl(|\bar X_n-\mu|\ge\varepsilon\bigr)\to 0 \) quando \(n\to\infty\).</li>
          <li><b>Lei forte:</b> \( P\bigl(\lim_{n\to\infty}\bar X_n=\mu\bigr)=1 \). Se você gerar uma sequência infinita de dados e acompanhar a média ao longo do tempo, com probabilidade 1 ela realmente estaciona em \(\mu\).</li>
        </ul>

        <h3>Prova da Lei Fraca passo a passo (via Chebyshev)</h3>
        <p>A beleza da Lei Fraca é que ela sai em um único golpe usando a desigualdade de Chebyshev (do capítulo 6). Vamos montar peça por peça:</p>
        <ol>
          <li><b>Lembre Chebyshev:</b> para qualquer variável aleatória \(Y\) com média \(E[Y]\) e variância \(\mathrm{Var}(Y)\), vale \(P\bigl(|Y - E[Y]| \ge \varepsilon\bigr) \le \dfrac{\mathrm{Var}(Y)}{\varepsilon^2}\).</li>
          <li><b>Escolha \(Y = \bar X_n\):</b> já calculamos logo acima que \(E[\bar X_n]=\mu\) e \(\mathrm{Var}(\bar X_n)=\sigma^2/n\).</li>
          <li><b>Substitua na fórmula:</b></li>
        </ol>
        <div class="formula">\[ P\bigl(|\bar X_n-\mu|\ge\varepsilon\bigr)\le\frac{\mathrm{Var}(\bar X_n)}{\varepsilon^2}=\frac{\sigma^2/n}{\varepsilon^2}=\frac{\sigma^2}{n\varepsilon^2}\ \xrightarrow[n\to\infty]{}\ 0 \]</div>
        <p>Como \(\sigma^2\) e \(\varepsilon^2\) são números fixos e \(n\) cresce no denominador, a fração \(\sigma^2/(n\varepsilon^2)\) cai para 0. Pronto: está provada a Lei Fraca!</p>
        <p>A Lei Forte dá bem mais trabalho matemático para provar, mas pede ainda menos: basta que \(E|X| \lt \infty\) (nem precisa de variância finita). A diferença profunda entre "convergir como na Lei Fraca" e "convergir como na Lei Forte" será o grande assunto das seções 7.4 a 7.8.</p>

        <div class="exemplo"><h4>Exemplo: 10 000 lançamentos de um dado honesto</h4>
          <p>Para um único dado, \(\mu=3{,}5\) e \(\sigma^2=35/12\approx2{,}92\). Suponha que lancemos o dado \(n=10\,000\) vezes e queiramos saber a chance de a média \(\bar X_{10\,000}\) sair da faixa \([3{,}4;\,3{,}6]\) (ou seja, margem \(\varepsilon=0{,}1\)).</p>
          <p>Jogando na cota de Chebyshev: \(P\bigl(|\bar X_n - 3{,}5| \ge 0{,}1\bigr) \le \dfrac{2{,}92}{10\,000 \cdot (0{,}1)^2} = \dfrac{2{,}92}{100} \approx 0{,}029\).</p>
          <p>Ou seja, mesmo usando uma estimativa conservadora, temos pelo menos <b>97% de certeza</b> de que a média ficará entre 3,4 e 3,6.</p>
        </div>

        <div class="exemplo"><h4>Caso especial: frequência relativa vira probabilidade</h4>
          <p>Escolha qualquer evento \(A\) e defina uma variável indicadora para cada repetição do experimento: \(X_i=1\) se \(A\) acontece na rodada \(i\), e \(X_i=0\) se não acontece. Então \(X_i \sim \mathrm{Bernoulli}(p)\) com \(\mu = E[X_i] = P(A)\).</p>
          <p>O que é a média amostral \(\bar X_n = \frac{1}{n}\sum X_i\) nesse caso? É exatamente a <b>frequência relativa</b> (proporção de vezes em que \(A\) ocorreu). A Lei dos Grandes Números garante que essa proporção converge para \(P(A)\) — a ponte matemática que justifica a interpretação frequentista da probabilidade.</p>
        </div>

        <p>Veja na prática a proporção de caras se aproximando de \(p\) (mude \(p\) e repita o experimento várias vezes para notar como cada tentativa segue um caminho diferente, mas todas rumam ao mesmo alvo):</p>
        <div class="viz" data-viz="moeda" data-params='{"p":0.5}'></div>

        <div class="atencao"><p><b>Pegadinha clássica: a falácia do apostador.</b> A LGN fala da <b>média</b> \(\bar X_n\), não da <b>soma</b> (nem da diferença entre caras e coroas). A proporção de caras chega perto de 0,5, mas o <i>excesso</i> de caras sobre \(n/2\) não precisa voltar a zero — na verdade, ele tende a flutuar em uma escala típica de \(\sqrt n\), ficando cada vez mais largo em valor absoluto! Depois de 10 caras seguidas, a próxima moeda continua tendo exatamente 50% de chance de dar coroa: o futuro não "compensa" o passado; ele apenas o <b>dilui</b> ao dividir por um \(n\) cada vez maior. Rode o código abaixo e compare os dois gráficos lado a lado:</p></div>

        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
np.random.seed(1)
n = 10000
lances = np.random.randint(0, 2, n)
soma = np.cumsum(lances)
k = np.arange(1, n + 1)
fig, ax = plt.subplots(1, 2, figsize=(10, 3.5))
ax[0].plot(k, soma / k)
ax[0].axhline(0.5, color='r', ls='--')
ax[0].set_title('proporcao de caras: converge a 0,5')
ax[1].plot(k, soma - k / 2)
ax[1].set_title('excesso de caras: nao converge a 0')
plt.show()</pre>

        <div class="quiz" data-correta="3">
          <p>Depois de 8 coroas seguidas numa moeda justa, a probabilidade de cara no próximo lançamento é:</p>
          <ol><li>Maior que 1/2, para "compensar"</li><li>Menor que 1/2</li><li>Exatamente 1/2</li></ol>
          <div class="explica">Os lançamentos são independentes e a moeda não tem memória. A Lei dos Grandes Números diz que a proporção vai se estabilizar porque o passado é diluído por \(n\) grande, e não porque a moeda "deve" caras ao universo.</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>Dobrando o tamanho da amostra \(n\), a variância de \(\bar X_n\) fica:</p>
          <ol><li>Igual</li><li>Dividida por 2</li><li>Dividida por 4</li></ol>
          <div class="explica">Como \(\mathrm{Var}(\bar X_n)=\sigma^2/n\), dobrar \(n\) divide a variância por 2. (Atenção: para dividir o <i>desvio-padrão</i> \(\sigma/\sqrt n\) por 2, aí sim é preciso quadruplicar \(n\).)</div>
        </div>

        <div class="sintese"><ul>
          <li>Média amostral: \(E[\bar X_n]=\mu\) e \(\mathrm{Var}(\bar X_n)=\sigma^2/n\) (desvio-padrão \(\sigma/\sqrt n\)).</li>
          <li>Lei fraca: \(P(|\bar X_n-\mu|\ge\varepsilon)\le \sigma^2/(n\varepsilon^2)\to 0\) (prova direta por Chebyshev). Lei forte: \(\bar X_n\to\mu\) com probabilidade 1.</li>
          <li>Frequências relativas convergem para probabilidades verdadeiras.</li>
          <li>A média converge; o excesso absoluto em torno da média, não. O acaso dilui o passado, nunca o "compensa".</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-2
    {
      id: '7-2',
      titulo: 'Teorema Central do Limite',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_1_2_central_limit_theorem.php',
      html: String.raw`
        <p>Na seção 7.1, a Lei dos Grandes Números nos contou <i>para onde</i> a média vai: ela converge para \(\mu\). Mas na prática \(n\) é grande, porém finito — então \(\bar X_n\) ainda tem um pequeno erro em torno de \(\mu\). <b>Qual é o formato desse erro?</b></p>

        <p>A resposta é um dos resultados mais impressionantes de toda a matemática: não importa se você está somando dados planos, tempos exponenciais tortos ou moedas de 0 e 1 — quando você soma muitas variáveis independentes e dá um zoom na escala certa, a distribuição do resultado assume o formato de um <b>sino normal</b>.</p>

        <div class="ideia"><p><b>LGN vs. TCL:</b> a <b>LGN</b> diz o <i>destino</i> da média (\(\mu\)); o <b>TCL</b> diz o <i>formato da nuvem de erro</i> ao redor desse destino — uma curva normal de largura (desvio-padrão) \(\sigma/\sqrt n\).</p></div>

        <h3>Traduzindo a fórmula para o português</h3>
        <p>Sejam \(X_1,\dots,X_n\) i.i.d. com média \(\mu\) e variância finita \(\sigma^2 > 0\), e denote a soma por \(S_n = X_1+\cdots+X_n\). Sabemos que:</p>
        <ul>
          <li>A soma \(S_n\) tem média \(n\mu\) e desvio-padrão \(\sigma\sqrt n\).</li>
          <li>A média \(\bar X_n = S_n/n\) tem média \(\mu\) e desvio-padrão \(\sigma/\sqrt n\).</li>
        </ul>
        <p>Agora, o que é a variável padronizada \(Z_n\)? Em bom português: <b>pegue a soma (ou a média), subtraia o valor esperado dela e divida pelo desvio-padrão dela</b>. Pronto — você construiu um z-score que se comporta aproximadamente como uma normal padrão \(N(0,1)\):</p>
        <div class="formula">\[ Z_n=\frac{S_n-n\mu}{\sigma\sqrt n}=\frac{\bar X_n-\mu}{\sigma/\sqrt n}\ \xrightarrow{\ d\ }\ N(0,1) \]</div>
        <p>Repare que as duas frações são algebricamente idênticas (basta dividir o numerador e o denominador da primeira por \(n\)). Na prática, para \(n\) grande, usamos o TCL diretamente como aproximação normal:</p>
        <div class="formula">\[ S_n\approx N(n\mu,\ n\sigma^2)\qquad\qquad \bar X_n\approx N\!\Bigl(\mu,\ \frac{\sigma^2}{n}\Bigr) \]</div>

        <p>Veja isso acontecendo diante dos seus olhos. Comece com a distribuição exponencial, que é super assimétrica (toda jogada para a esquerda), e vá aumentando \(n\) para assistir ao histograma das médias se arredondar num sino perfeito:</p>
        <div class="viz" data-viz="tlc" data-params='{"base":"exponencial","n":30}'></div>
        <p>Agora teste com o dado honesto, que é discreto e completamente plano (retangular). Com \(n\) surpreendentemente pequeno, o sino já aparece:</p>
        <div class="viz" data-viz="tlc" data-params='{"base":"dado","n":10}'></div>

        <div class="exemplo"><h4>Exemplo 1: soma de 100 lançamentos de um dado</h4>
          <p>Cada lançamento tem \(\mu=3{,}5\) e \(\sigma^2=35/12\approx2{,}917\). Seja \(S\) a soma de \(n=100\) lançamentos. Qual é aproximadamente \(P(S > 370)\)?</p>
          <p><b>Passo 1 (parâmetros de \(S\)):</b> média \(E[S] = 100\cdot 3{,}5 = 350\); variância \(\mathrm{Var}(S) = 100\cdot \tfrac{35}{12} \approx 291{,}7\); desvio-padrão \(\sqrt{291{,}7} \approx 17{,}1\).</p>
          <p><b>Passo 2 (padronizar para \(Z\)):</b> subtraímos a média e dividimos pelo desvio-padrão:</p>
          <p>\(P(S>370)\approx P\!\left(Z>\dfrac{370-350}{17{,}1}\right)=P(Z>1{,}17)\approx 0{,}121\) (cerca de 12%).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: uma pesquisa eleitoral</h4>
          <p>Entrevistamos \(n=400\) eleitores independentes e supomos que a verdadeira proporção a favor de um candidato seja \(p=0{,}5\) (empate exato). Qual a chance de a pesquisa marcar 55% ou mais só por acaso?</p>
          <p>Cada eleitor é uma \(X_i \sim \mathrm{Bernoulli}(0{,}5)\), com média \(\mu=0{,}5\) e variância \(\sigma^2 = p(1-p) = 0{,}25\). A proporção amostral \(\hat p = \bar X_{400}\) tem:</p>
          <p>média \(0{,}5\) e desvio-padrão \(\dfrac{\sqrt{0{,}25}}{\sqrt{400}} = \dfrac{0{,}5}{20} = 0{,}025\) (2,5 pontos percentuais).</p>
          <p>Padronizando: \(P(\hat p \ge 0{,}55) \approx P\!\left(Z \ge \dfrac{0{,}55 - 0{,}50}{0{,}025}\right) = P(Z \ge 2) \approx 2{,}3\%\). Ver 55% ou mais numa amostra de 400 pessoas seria bem raro se houvesse empate real.</p>
        </div>

        <h3>Por que o sino aparece sempre? (esboço da prova)</h3>
        <p>Você não precisa decorar a demonstração, mas vale ver em três linhas por que a forma original desaparece. Padronize cada variável individual: \(Y_i=(X_i-\mu)/\sigma\), de modo que \(E[Y_i]=0\) e \(\mathrm{Var}(Y_i)=1\). Perto de \(u=0\), a expansão de Taylor da função característica de \(Y_i\) depende só da média e da variância: \(\varphi_Y(u)\approx 1 - u^2/2\).</p>
        <p>Como \(Z_n=\tfrac{1}{\sqrt n}\sum_{i=1}^n Y_i\) é soma de variáveis independentes, suas funções características se multiplicam (capítulo 6):</p>
        <div class="formula">\[ \varphi_{Z_n}(t)=\Bigl[\varphi_Y\bigl(t/\sqrt n\bigr)\Bigr]^n\approx\Bigl(1-\frac{t^2}{2n}\Bigr)^n\ \xrightarrow[n\to\infty]{}\ e^{-t^2/2} \]</div>
        <p>Aqui entrou o limite clássico do cálculo \((1 + a/n)^n \to e^a\). E quem tem função característica \(e^{-t^2/2}\)? Exatamente a normal padrão \(N(0,1)\)! Como todos os detalhes de ordem superior (assimetria, caudas) vêm divididos por potências maiores de \(\sqrt n\), eles somem no limite. O teorema da continuidade de Lévy (seção 7.5) fecha o argumento.</p>

        <h3>Quando confiar na aproximação (e a correção de continuidade)</h3>
        <ul>
          <li><b>Regra de bolso geral:</b> \(n\ge 30\) costuma funcionar bem. Se a distribuição original for muito assimétrica (como uma exponencial ou Pareto leve), vale pedir um \(n\) maior; se já for simétrica (como um dado), até \(n=10\) fica excelente.</li>
          <li><b>Para proporções / Bernoulli(\(p\)):</b> exija \(np\ge 10\) e \(n(1-p)\ge 10\) (isso garante que a binomial não esteja "esmagada" contra 0 ou contra \(n\)).</li>
          <li><b>Variáveis discretas — correção de continuidade (\(0{,}5\)):</b> quando você aproxima uma soma de <i>inteiros</i> por uma curva contínua, imagine o histograma de barras dos inteiros. A barra do inteiro \(k\) tem largura 1 e fica centrada em \(k\): ela vai de \(k - 0{,}5\) até \(k + 0{,}5\).
            <br>Por isso, se você quer \(P(S \ge k)\), precisa incluir a barra inteira do \(k\) — logo integra a normal a partir da borda esquerda, \(P(S_{\text{norm}} \ge k - 0{,}5)\). Da mesma forma, \(P(S \le k)\) vai até a borda direita da barra: \(P(S_{\text{norm}} \le k + 0{,}5)\).</li>
        </ul>

        <div class="atencao"><p><b>Três pegadinhas clássicas do TCL:</b> (1) O TCL <b>não</b> diz que os dados individuais \(X_i\) viram normais com \(n\) grande — só a <i>soma</i> e a <i>média</i> se aproximam da normal. (2) Ele exige <b>variância finita</b>: se você tirar a média de variáveis de Cauchy (que têm variância infinita), o resultado continua sendo Cauchy, nunca vira normal. (3) Para \(n\) finito, é uma aproximação — ótima no miolo da curva, mas menos precisa nas caudas bem extremas.</p></div>

        <div class="quiz" data-correta="2">
          <p>\(X_i\) i.i.d. com \(\mu=10\) e \(\sigma=4\). Para \(n=64\), o desvio-padrão de \(\bar X_n\) vale:</p>
          <ol><li>4</li><li>0,5</li><li>0,0625</li></ol>
          <div class="explica">O desvio-padrão da média amostral é \(\sigma/\sqrt n = 4/\sqrt{64} = 4/8 = 0{,}5\).</div>
        </div>

        <div class="quiz" data-correta="1">
          <p>O TCL garante que, para \(n\) grande, a distribuição de \(\bar X_n\) é aproximadamente normal:</p>
          <ol><li>Mesmo que os \(X_i\) sejam assimétricos, desde que a variância seja finita</li><li>Somente se os \(X_i\) forem normais</li><li>Somente se \(X_i\) forem simétricos</li></ol>
          <div class="explica">Essa é a verdadeira "magia" do TCL: independentemente de quão assimétrica ou discreta seja a distribuição original, a forma dela é esquecida na soma padronizada (desde que \(\sigma^2 \lt \infty\)).</div>
        </div>

        <div class="sintese"><ul>
          <li>LGN diz para onde a média vai (\(\mu\)); TCL diz o formato normal do erro ao redor de \(\mu\).</li>
          <li>Padronizar \(S_n\) ou \(\bar X_n\) gera \(Z_n = (S_n - n\mu)/(\sigma\sqrt n) = (\bar X_n - \mu)/(\sigma/\sqrt n) \xrightarrow{d} N(0,1)\).</li>
          <li>Na prática: \(S_n\approx N(n\mu,n\sigma^2)\) e \(\bar X_n\approx N(\mu,\sigma^2/n)\).</li>
          <li>Para variáveis inteiras, inclua a barra completa de \(k\) usando a correção de continuidade (\(k \pm 0{,}5\)).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-3
    {
      id: '7-3',
      titulo: 'Sequências de números e de variáveis aleatórias',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_2_1_convergence_of_a_seq_of_nums.php',
      html: String.raw`
        <p>Nos dois teoremas que acabamos de ver, usamos a palavra <i>converge</i> com sabores diferentes: "a média converge para \(\mu\)" (LGN) e "a soma padronizada converge para a normal" (TCL). Mas o que significa, exatamente, uma sequência de <i>variáveis aleatórias</i> convergir?</p>

        <p>Esta é a parte do curso que costuma parecer abstrata à primeira vista por causa de letras como \(\varepsilon\), \(N\) e \(\omega\). Vamos desmontar cada símbolo em português claro — primeiro para números comuns, e depois para variáveis aleatórias.</p>

        <h3>Primeiro: sequências de números e o "jogo do desafio"</h3>
        <p>Dizer que uma sequência numérica \(a_1, a_2, a_3, \dots\) converge para o limite \(a\) (\(a_n\to a\)) se escreve formalmente assim:</p>
        <div class="formula">\[ \forall\varepsilon>0,\ \exists N:\ n\ge N\ \Rightarrow\ |a_n-a| \lt \varepsilon \]</div>
        <p>Não se assuste com os quantificadores! Leia essa fórmula como um <b>jogo do desafio</b> entre duas pessoas:</p>
        <ul>
          <li><b>Você me desafia</b> escolhendo qualquer margem de erro \(\varepsilon > 0\), por mais minúscula que seja (pense numa faixa estreita de largura \(2\varepsilon\) em volta do limite \(a\)).</li>
          <li><b>Eu respondo</b> apontando um instante \(N\) a partir do qual <i>todos</i> os termos da sequência (\(n \ge N\)) ficam presos dentro dessa faixa e nunca mais escapam.</li>
        </ul>
        <p>Se eu consigo vencer esse desafio para <i>qualquer</i> \(\varepsilon\) que você inventar (mesmo \(\varepsilon = 0{,}000001\)), então \(a_n \to a\).</p>

        <figure class="diagrama">
          <svg viewBox="0 0 420 180" role="img" aria-label="Sequência 1 sobre n convergindo para zero e entrando numa faixa de tolerância" style="max-width:100%;height:auto">
            <rect x="30" y="122" width="360" height="36" fill="var(--c1)" opacity="0.15"/>
            <line x1="30" y1="140" x2="390" y2="140" stroke="var(--muted)" stroke-dasharray="4 3"/>
            <circle cx="68" cy="20.0" r="4.5" fill="var(--c2)"/>
            <circle cx="96" cy="80.0" r="4.5" fill="var(--c2)"/>
            <circle cx="124" cy="100.0" r="4.5" fill="var(--c2)"/>
            <circle cx="152" cy="110.0" r="4.5" fill="var(--c2)"/>
            <circle cx="180" cy="116.0" r="4.5" fill="var(--c2)"/>
            <circle cx="208" cy="120.0" r="4.5" fill="var(--c2)"/>
            <circle cx="236" cy="122.9" r="4.5" fill="var(--c1)"/>
            <circle cx="264" cy="125.0" r="4.5" fill="var(--c1)"/>
            <circle cx="292" cy="126.7" r="4.5" fill="var(--c1)"/>
            <circle cx="320" cy="128.0" r="4.5" fill="var(--c1)"/>
            <circle cx="348" cy="129.1" r="4.5" fill="var(--c1)"/>
            <circle cx="376" cy="130.0" r="4.5" fill="var(--c1)"/>
            <g font-size="12" fill="currentColor">
              <text x="34" y="136" fill="var(--muted)">limite 0</text>
              <text x="296" y="118" fill="var(--c1)">faixa de largura 2ε (ε = 0,15)</text>
              <text x="236" y="174" fill="var(--c1)">a partir de n = 7, dentro da faixa</text>
              <text x="74" y="24">a_n = 1/n</text>
            </g>
          </svg>
          <figcaption>Depois de algum \(N\) (aqui \(N=7\)), a sequência nunca mais sai da faixa em torno do limite. Quanto menor o \(\varepsilon\) do desafio, mais à direita fica o \(N\) necessário.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: jogando o desafio com \(a_n=1/n\)</h4>
          <p>Queremos mostrar que \(1/n \to 0\). Se você me desafia com \(\varepsilon=0{,}15\), resolvo \(1/n \lt 0{,}15 \iff n > 6{,}67\) e respondo: "a partir de \(N=7\), nunca mais sai!" (exatamente o que a figura mostra). Se você apertar o desafio para \(\varepsilon=0{,}01\), eu respondo \(N=101\). Sempre existe um \(N\) vencedor.</p>
        </div>

        <h3>Agora o salto: o que é \(\omega\) numa sequência de variáveis aleatórias?</h3>
        <p>Uma <b>sequência de variáveis aleatórias</b> \(X_1, X_2, X_3, \dots\) depende de <b>duas coisas ao mesmo tempo</b>: o instante \(n\) e o resultado do acaso \(\omega\). Por isso escrevemos \(X_n(\omega)\).</p>
        <p>Para desmistificar \(\omega\), pense nele como <b>"um universo paralelo"</b> (ou um sorteio completo do experimento). Dependendo de qual variável você congela, enxerga uma coisa totalmente diferente:</p>
        <ul>
          <li><b>Fixar \(\omega\) e deixar \(n=1,2,3,\dots\) avançar:</b> você acompanha <i>um único universo</i> ao longo do tempo. O que aparece é uma sequência comum de números \(X_1(\omega), X_2(\omega), X_3(\omega), \dots\) — uma <b>trajetória</b> (uma curva no gráfico).</li>
          <li><b>Fixar \(n\) e olhar todos os \(\omega\) ao mesmo tempo:</b> você tira uma <i>foto instantânea</i> de todos os universos paralelos no mesmo instante \(n\). O que aparece é uma única <b>variável aleatória</b> \(X_n\), com sua distribuição e seu histograma.</li>
        </ul>

        <div class="ideia"><p><b>Ideia central:</b> como \(X_n(\omega)\) tem dois eixos — o tempo \(n\) e o universo \(\omega\) — existem várias formas legítimas de dizer que \(X_n\) "se aproxima" de \(X\): olhando os histogramas das fotos, a fração de universos fora da faixa, o erro médio entre universos, ou cada trajetória individual. Daí nascem os quatro tipos de convergência.</p></div>

        <p>No código abaixo, sorteamos 6 universos paralelos (\(\omega\)) e desenhamos a trajetória da média \(\bar X_n\) de exponenciais com média 1. Cada linha colorida é um \(\omega\); um corte vertical num dado \(n\) é a variável aleatória \(X_n\):</p>
        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(7)
n = np.arange(1, 501)
for _ in range(6):
    x = rng.exponential(1.0, 500)
    plt.plot(n, np.cumsum(x) / n, lw=1)
plt.axhline(1.0, color='k', ls='--')
plt.xlabel('n')
plt.ylabel('media dos n primeiros')
plt.title('Cada linha = um resultado omega; cada ponto = uma variavel X_n')
plt.show()</pre>

        <div class="exemplo"><h4>Exemplo: uma sequência dada por fórmula simples</h4>
          <p>Sorteie um número \(S \sim U(0,1)\) (esse número \(S\) é o nosso universo \(\omega\)) e defina \(X_n(S) = S^n\).</p>
          <p>Se o universo sorteado for \(S=0{,}5\), a trajetória é \(0{,}5;\ 0{,}25;\ 0{,}125;\ \dots \to 0\). Se for \(S=0{,}99\), demora mais, mas também vai a \(0\). Para <i>qualquer</i> \(S \lt 1\) a trajetória converge para 0; o único universo rebelde é \(S=1\) (cuja trajetória fica presa em \(1, 1, 1, \dots\)), mas num sorteio contínuo \(P(S=1)=0\). Logo, essa sequência converge para 0 "quase com certeza".</p>
        </div>

        <div class="quiz" data-correta="2">
          <p>Para a sequência numérica \(a_n=3+\tfrac{(-1)^n}{n}\), qual é o limite quando \(n\to\infty\)?</p>
          <ol><li>Não converge, pois alterna sinais</li><li>3</li><li>0</li></ol>
          <div class="explica">A distância até 3 é \(|a_n-3|=1/n\to 0\). Oscilar acima e abaixo do limite não atrapalha o jogo do desafio, desde que a oscilação encolha e fique dentro de qualquer faixa \(\varepsilon\).</div>
        </div>

        <div class="quiz" data-correta="1">
          <p>Em \(X_n(\omega)\), quando fixamos um universo \(\omega\) e deixamos \(n=1,2,3,\dots\) crescer, o que obtemos?</p>
          <ol><li>Uma sequência comum de números (uma trajetória)</li><li>Uma distribuição</li><li>Uma probabilidade</li></ol>
          <div class="explica">Fixar \(\omega\) remove a aleatoriedade e revela a história daquele único universo ao longo do tempo — exatamente o ponto de vista da convergência quase certa.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(a_n\to a\) é o jogo do desafio: para todo \(\varepsilon>0\), existe \(N\) a partir do qual \(|a_n-a| \lt \varepsilon\).</li>
          <li>Em \(X_n(\omega)\), pense em \(\omega\) como um universo paralelo (um sorteio completo).</li>
          <li>Fixar \(\omega\) = uma trajetória numérica ao longo do tempo \(n\). Fixar \(n\) = uma foto (variável aleatória) de todos os universos juntos.</li>
          <li>Esses dois eixos dão origem às quatro noções de convergência das próximas seções.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-4
    {
      id: '7-4',
      titulo: 'Quatro formas de convergir: o mapa',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_2_3_different_types_of_convergence_for_sequences_of_random_variables.php',
      html: String.raw`
        <p>Para nunca confundir os quatro tipos de convergência, vamos usar uma mesma metáfora daqui até o final do capítulo.</p>

        <p>Imagine uma <b>turma gigante de alunos</b> — cada aluno representa um universo paralelo \(\omega\). Toda semana (\(n=1, 2, 3, \dots\)), a turma faz uma prova e medimos o <i>erro</i> \(|X_n(\omega) - X(\omega)|\) de cada aluno em relação à nota-alvo \(X(\omega)\). Quando alguém diz "os erros estão sumindo", pode estar falando de quatro coisas bem diferentes:</p>
        <ul>
          <li><b>Em distribuição:</b> você só olha o <i>histograma geral</i> da turma a cada semana (nem precisa saber o nome dos alunos!).</li>
          <li><b>Em probabilidade:</b> em cada semana isolada, a <i>fração de alunos</i> que erram por mais de \(\varepsilon\) vai caindo para zero.</li>
          <li><b>Em média \(r\):</b> a <i>média dos erros</i> da turma (elevados à potência \(r\)) vai caindo para zero.</li>
          <li><b>Quase certa:</b> acompanhando <i>cada aluno individualmente</i> semana após semana, quase todo aluno acaba acertando e não erra mais.</li>
        </ul>

        <div class="ideia"><p><b>Ideia central:</b> existem quatro noções de convergência, da "mais fraca" (exige menos) até as "mais fortes" (exigem mais). Decorar o mapa de quem implica quem evita quase todas as armadilhas de provas e exercícios.</p></div>

        <table>
          <tr><th>Tipo</th><th>Notação</th><th>Definição</th><th>Na metáfora da turma</th></tr>
          <tr><td>Em distribuição</td><td>\(X_n\xrightarrow{d}X\)</td><td>\(F_{X_n}(x)\to F_X(x)\) onde \(F_X\) é contínua</td><td>O histograma da semana \(n\) imita o histograma-alvo?</td></tr>
          <tr><td>Em probabilidade</td><td>\(X_n\xrightarrow{p}X\)</td><td>\(P(|X_n-X|>\varepsilon)\to0\) para todo \(\varepsilon>0\)</td><td>Na foto da semana \(n\), a fração de alunos fora da faixa vai a 0?</td></tr>
          <tr><td>Em média \(r\)</td><td>\(X_n\xrightarrow{L^r}X\)</td><td>\(E|X_n-X|^r\to0\)</td><td>O erro médio (à potência \(r\)) da turma vai a 0?</td></tr>
          <tr><td>Quase certa</td><td>\(X_n\xrightarrow{q.c.}X\)</td><td>\(P(\lim_{n\to\infty} X_n=X)=1\)</td><td>Quase todo aluno, olhando sua própria trajetória, estabiliza?</td></tr>
        </table>

        <h3>Quem implica quem</h3>
        <figure class="diagrama">
          <svg viewBox="0 0 520 250" role="img" aria-label="Diagrama de implicações: quase certa e convergência em média implicam em probabilidade, que implica em distribuição" style="max-width:100%;height:auto">
            <defs><marker id="seta74" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="currentColor"/></marker></defs>
            <g font-size="13" fill="currentColor" text-anchor="middle">
              <rect x="20" y="20" width="140" height="42" rx="8" fill="var(--c1)" opacity="0.25"/><text x="90" y="46">quase certa</text>
              <rect x="20" y="160" width="140" height="42" rx="8" fill="var(--c3)" opacity="0.25"/><text x="90" y="186">em média s</text>
              <rect x="200" y="160" width="140" height="42" rx="8" fill="var(--c3)" opacity="0.25"/><text x="270" y="186">em média r (r ≤ s)</text>
              <rect x="200" y="90" width="140" height="42" rx="8" fill="var(--c2)" opacity="0.3"/><text x="270" y="116">em probabilidade</text>
              <rect x="380" y="90" width="120" height="42" rx="8" fill="var(--c4)" opacity="0.25"/><text x="440" y="116">em distribuição</text>
            </g>
            <g stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#seta74)">
              <line x1="160" y1="52" x2="218" y2="92"/>
              <line x1="160" y1="181" x2="196" y2="181"/>
              <line x1="270" y1="158" x2="270" y2="136"/>
              <line x1="340" y1="111" x2="376" y2="111"/>
            </g>
            <text x="20" y="232" font-size="12" fill="var(--muted)">Nenhuma seta volta em geral. Exceção: se o limite é uma constante, distribuição implica probabilidade.</text>
          </svg>
          <figcaption>Setas indicam implicação garantida. Repare que convergência em média (qualquer \(r\ge1\)) e convergência quase certa vivem em "ramos separados": nenhuma das duas implica a outra.</figcaption>
        </figure>

        <p>Em resumo simbólico: \(X_n\xrightarrow{q.c.}X \Rightarrow X_n\xrightarrow{p}X \Rightarrow X_n\xrightarrow{d}X\), e no ramo das médias \(X_n\xrightarrow{L^s}X \Rightarrow X_n\xrightarrow{L^r}X \Rightarrow X_n\xrightarrow{p}X\) sempre que \(s\ge r\ge1\).</p>
        <p>E por que existe a exceção lá no rodapé da figura? Se o limite \(X = c\) for uma <b>constante</b> (todo mundo tendo que tirar a mesma nota \(c\)), então dizer que o histograma inteiro está se espremendo em cima de \(c\) já obriga quase todos os alunos a estarem perto de \(c\) — só nesse caso especial, distribuição volta para probabilidade.</p>

        <h3>Quase certa versus em probabilidade, num único desenho</h3>
        <p>Essa costuma ser a distinção mais difícil de enxergar no começo, mas uma imagem resolve tudo. Nas grades abaixo, <b>cada linha é um aluno (um universo \(\omega\))</b> e <b>cada coluna é uma prova semanal (\(n=1,\dots,15\))</b>. Um quadrado <b>vermelho</b> significa "o aluno errou feio nessa semana" (\(|X_n(\omega)-X(\omega)|>\varepsilon\)).</p>

        <figure class="diagrama">
          <svg viewBox="0 0 520 215" role="img" aria-label="Duas grades: na esquerda, os quadrados vermelhos ficam só no começo de cada linha; na direita, a fração vermelha diminui mas o vermelho continua reaparecendo em cada linha" style="max-width:100%;height:auto">
            <g font-size="12" fill="currentColor">
              <text x="30" y="16">Quase certa: cada linha termina toda clara</text>
              <text x="265" y="16">Só em probabilidade: o vermelho "viaja" e volta</text>
              <text x="30" y="188">n = 1, 2, ..., 15</text>
              <text x="265" y="188">n = 1, 2, ..., 15</text>
              <text x="6" y="115">ω</text>
              <text x="30" y="205" fill="var(--muted)">X_n = S^n (limite 0, ε = 0,3)</text>
              <text x="265" y="205" fill="var(--muted)">"máquina de escrever": X_n = 1 num bloco que varre [0,1]</text>
            </g>
            <rect x="30" y="50" width="225" height="120" fill="var(--c1)" opacity="0.12"/>
            <rect x="30" y="80" width="14" height="14" fill="var(--c2)"/>
            <rect x="30" y="95" width="14" height="14" fill="var(--c2)"/>
            <rect x="30" y="110" width="14" height="14" fill="var(--c2)"/><rect x="45" y="110" width="14" height="14" fill="var(--c2)"/>
            <rect x="30" y="125" width="14" height="14" fill="var(--c2)"/><rect x="45" y="125" width="14" height="14" fill="var(--c2)"/><rect x="60" y="125" width="14" height="14" fill="var(--c2)"/>
            <rect x="30" y="140" width="14" height="14" fill="var(--c2)"/><rect x="45" y="140" width="14" height="14" fill="var(--c2)"/><rect x="60" y="140" width="14" height="14" fill="var(--c2)"/><rect x="75" y="140" width="14" height="14" fill="var(--c2)"/><rect x="90" y="140" width="14" height="14" fill="var(--c2)"/>
            <rect x="30" y="155" width="14" height="14" fill="var(--c2)"/><rect x="45" y="155" width="14" height="14" fill="var(--c2)"/><rect x="60" y="155" width="14" height="14" fill="var(--c2)"/><rect x="75" y="155" width="14" height="14" fill="var(--c2)"/><rect x="90" y="155" width="14" height="14" fill="var(--c2)"/><rect x="105" y="155" width="14" height="14" fill="var(--c2)"/><rect x="120" y="155" width="14" height="14" fill="var(--c2)"/><rect x="135" y="155" width="14" height="14" fill="var(--c2)"/><rect x="150" y="155" width="14" height="14" fill="var(--c2)"/><rect x="165" y="155" width="14" height="14" fill="var(--c2)"/><rect x="180" y="155" width="14" height="14" fill="var(--c2)"/><rect x="195" y="155" width="14" height="14" fill="var(--c2)"/><rect x="210" y="155" width="14" height="14" fill="var(--c2)"/><rect x="225" y="155" width="14" height="14" fill="var(--c2)"/><rect x="240" y="155" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="50" width="225" height="120" fill="var(--c1)" opacity="0.12"/>
            <rect x="265" y="50" width="14" height="14" fill="var(--c2)"/><rect x="280" y="50" width="14" height="14" fill="var(--c2)"/><rect x="310" y="50" width="14" height="14" fill="var(--c2)"/><rect x="370" y="50" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="65" width="14" height="14" fill="var(--c2)"/><rect x="280" y="65" width="14" height="14" fill="var(--c2)"/><rect x="310" y="65" width="14" height="14" fill="var(--c2)"/><rect x="385" y="65" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="80" width="14" height="14" fill="var(--c2)"/><rect x="280" y="80" width="14" height="14" fill="var(--c2)"/><rect x="325" y="80" width="14" height="14" fill="var(--c2)"/><rect x="400" y="80" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="95" width="14" height="14" fill="var(--c2)"/><rect x="280" y="95" width="14" height="14" fill="var(--c2)"/><rect x="325" y="95" width="14" height="14" fill="var(--c2)"/><rect x="415" y="95" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="110" width="14" height="14" fill="var(--c2)"/><rect x="295" y="110" width="14" height="14" fill="var(--c2)"/><rect x="340" y="110" width="14" height="14" fill="var(--c2)"/><rect x="430" y="110" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="125" width="14" height="14" fill="var(--c2)"/><rect x="295" y="125" width="14" height="14" fill="var(--c2)"/><rect x="340" y="125" width="14" height="14" fill="var(--c2)"/><rect x="445" y="125" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="140" width="14" height="14" fill="var(--c2)"/><rect x="295" y="140" width="14" height="14" fill="var(--c2)"/><rect x="355" y="140" width="14" height="14" fill="var(--c2)"/><rect x="460" y="140" width="14" height="14" fill="var(--c2)"/>
            <rect x="265" y="155" width="14" height="14" fill="var(--c2)"/><rect x="295" y="155" width="14" height="14" fill="var(--c2)"/><rect x="355" y="155" width="14" height="14" fill="var(--c2)"/><rect x="475" y="155" width="14" height="14" fill="var(--c2)"/>
          </svg>
          <figcaption>À esquerda, quase toda linha (aluno) sossega e fica clara para sempre. À direita, cada coluna (semana) tem cada vez menos quadrados vermelhos, mas o "azar" vai passando de aluno em aluno e volta a visitar todo mundo infinitas vezes — nenhuma linha estabiliza!</figcaption>
        </figure>

        <div class="atencao"><p><b>Pegadinha:</b> olhar <b>coluna por coluna</b> (probabilidade: "a fração de alunos errando nesta semana está caindo") é bem diferente de olhar <b>linha por linha</b> (quase certa: "cada aluno parou de errar para sempre"). Vamos ver cada tipo em detalhes nas próximas quatro seções.</p></div>

        <div class="quiz" data-correta="3">
          <p>Se \(X_n\xrightarrow{q.c.}X\), qual das conclusões é <b>garantida</b>?</p>
          <ol><li>\(X_n\to X\) em média 1</li><li>\(X_n\) e \(X\) têm sempre a mesma distribuição</li><li>\(X_n\to X\) em probabilidade e em distribuição</li></ol>
          <div class="explica">Pelo mapa: q.c. implica probabilidade, que por sua vez implica distribuição. Já convergência em média está em outro ramo — q.c. não implica \(L^1\) (veremos o contraexemplo na seção 7.8).</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>Qual convergência é a <b>mais fraca</b> da lista?</p>
          <ol><li>Quase certa</li><li>Em distribuição</li><li>Em média quadrática</li></ol>
          <div class="explica">Convergência em distribuição só compara os histogramas (CDFs). Todas as outras três noções a implicam.</div>
        </div>

        <div class="sintese"><ul>
          <li>Metáfora da turma: distribuição (histogramas), probabilidade (fração de erros por foto), média \(r\) (erro médio), quase certa (cada trajetória individual).</li>
          <li>Implicações garantidas: q.c. ⇒ probabilidade ⇒ distribuição; \(L^s \Rightarrow L^r\) (\(s\ge r\)) ⇒ probabilidade.</li>
          <li>Nenhuma seta volta em geral (exceção: distribuição ⇒ probabilidade se o limite for uma constante).</li>
          <li>Nas seções 7.5 a 7.8 veremos as definições detalhadas e os contraexemplos famosos de cada seta que não volta.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-5
    {
      id: '7-5',
      titulo: 'Convergência em distribuição',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_2_4_convergence_in_distribution.php',
      html: String.raw`
        <p>Começamos pelo tipo mais leve de convergência. Imagine lançar 100 vezes uma moeda bem viciada, que dá cara em só 3% das vezes. O número de caras é binomial, mas calcular \(\binom{100}{k}\) à mão dá trabalho. Existe outra distribuição, muito mais simples (a Poisson), cujo gráfico de barras fica praticamente indistinguível. Em que sentido uma "vira" a outra?</p>

        <div class="ideia"><p><b>Na metáfora da turma:</b> convergência em distribuição só olha o <b>histograma da turma</b> a cada semana \(n\). Você não acompanha quem é quem — nem precisa comparar o mesmo aluno de uma semana para outra! Aliás, \(X_n\) e \(X\) nem precisam estar definidos no mesmo experimento.</p></div>

        <p>Como a maneira universal de descrever a distribuição (tanto discreta quanto contínua) é a função distribuição acumulada (CDF) \(F_X(x) = P(X\le x)\), a definição formal compara as CDFs:</p>
        <div class="formula">\[ X_n\xrightarrow{d}X\iff \lim_{n\to\infty}F_{X_n}(x)=F_X(x)\ \text{ em todo ponto }x\text{ onde }F_X\text{ é contínua} \]</div>

        <div class="exemplo"><h4>Exemplo 1: pontos discretos virando contínuo</h4>
          <p>Seja \(X_n\) uniforme nos \(n\) pontos \(\{1/n,\ 2/n,\ \dots,\ 1\}\). A CDF é uma escadinha com degraus de altura \(1/n\): \(F_{X_n}(x)=\lfloor nx\rfloor/n\) para \(x\in[0,1]\). A distância entre essa escadinha e a rampa lisa \(F_X(x)=x\) da uniforme \(U(0,1)\) é no máximo \(1/n\to 0\). Logo \(X_n\xrightarrow{d}U(0,1)\): degraus cada vez menores formam uma reta contínua.</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: por que ignoramos os pontos de salto?</h4>
          <p>Considere a sequência totalmente determinística \(X_n = 1/n\), que obviamente deveria convergir para a constante \(X = 0\).</p>
          <p>A CDF de \(X_n\) é um degrau que sobe de 0 para 1 exatamente em \(x = 1/n\). Já a CDF do limite \(X = 0\) sobe de 0 para 1 em \(x = 0\). Compare ponto a ponto:</p>
          <ul>
            <li>Para qualquer \(x \lt 0\): \(F_{X_n}(x) = 0 \to 0 = F_X(x)\). Bate!</li>
            <li>Para qualquer \(x > 0\): assim que \(1/n \le x\), temos \(F_{X_n}(x) = 1 \to 1 = F_X(x)\). Bate!</li>
            <li><b>Exatamente em \(x = 0\):</b> como \(0 \lt 1/n\), vale \(F_{X_n}(0) = 0\) para <i>todo</i> \(n\), enquanto \(F_X(0) = 1\)!</li>
          </ul>
          <p>Entendeu o motivo da cláusula? Bem em cima de um salto, um empurrãozinho minúsculo de \(1/n\) muda o valor da CDF de 0 para 1. Exigir convergência <i>só onde \(F_X\) é contínua</i> ignora esse detalhe técnico no salto e permite dizer, com todo o bom senso, que \(1/n \xrightarrow{d} 0\).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 3: binomial virando Poisson (lei dos eventos raros)</h4>
          <p>Se você faz muitas tentativas (\(n\) grande) de um evento bem raro (\(p = \lambda/n\), mantendo a média \(np = \lambda\) fixa), então \(X_n\sim\mathrm{Bin}(n,\lambda/n)\xrightarrow{d}\mathrm{Poisson}(\lambda)\). Compare visualmente os gráficos de \(\mathrm{Bin}(100;\,0{,}03)\) e \(\mathrm{Poisson}(3)\):</p>
        </div>
        <div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":100,"p":0.03}}'></div>
        <div class="viz" data-viz="discreta" data-params='{"dist":"poisson","valores":{"lambda":3}}'></div>
        <p>Veja no Python como a maior diferença entre as duas CDFs encolhe rapidamente conforme \(n\) cresce (com \(\lambda=3\)):</p>
        <pre class="python">import numpy as np
from scipy import stats
lam = 3.0
k = np.arange(0, 40)
for n in [5, 10, 50, 200, 1000]:
    dist = np.max(np.abs(stats.binom.cdf(k, n, lam / n) - stats.poisson.cdf(k, lam)))
    print(n, round(dist, 4))</pre>

        <h3>O TCL e o Critério de Lévy</h3>
        <p>O Teorema Central do Limite (seção 7.2) é o exemplo mais famoso de convergência em distribuição: \(Z_n\xrightarrow{d}N(0,1)\). Como calcular a CDF exata de uma soma de \(n\) variáveis costuma ser horrível, usamos uma ferramenta muito mais prática para provar \(\xrightarrow{d}\):</p>
        <div class="ideia"><p><b>Critério de Lévy:</b> \(X_n\xrightarrow{d}X\) se e somente se as funções características convergem ponto a ponto: \(\varphi_{X_n}(t)\to\varphi_X(t)\) para todo \(t\in\mathbb R\). É isso que transformou a prova do TCL em duas linhas.</p></div>

        <div class="atencao"><p><b>Pegadinha:</b> \(X_n\xrightarrow{d}X\) <b>não</b> quer dizer que \(X_n\) esteja numericamente perto de \(X\)! Imagine \(X\sim N(0,1)\) e defina \(X_n = -X\) para todo \(n\). Como a normal é simétrica, \(X_n\) e \(X\) têm exatamente o <i>mesmo histograma</i> (mesma CDF), logo \(X_n\xrightarrow{d}X\). Mas na metáfora da turma, sempre que um aluno tira \(+2\), o oposto dele tira \(-2\): a distância entre eles é \(|X_n - X| = 2|X|\), que nunca vai a zero!</p></div>

        <div class="quiz" data-correta="1">
          <p>\(X_n\sim\mathrm{Bin}(n,\lambda/n)\) com \(\lambda>0\) fixo. Quando \(n\to\infty\), \(X_n\) converge em distribuição para:</p>
          <ol><li>Poisson(\(\lambda\))</li><li>Normal(\(\lambda,\lambda\)) para qualquer \(\lambda\)</li><li>Constante 0</li></ol>
          <div class="explica">Com \(\lambda\) fixo e \(p=\lambda/n\to0\), vale a lei dos eventos raros: a binomial se aproxima da \(\mathrm{Poisson}(\lambda)\).</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>Para que \(X_n\xrightarrow{d}X\) seja verdadeira, o que precisa acontecer entre \(X_n\) e \(X\)?</p>
          <ol><li>Estarem definidas no mesmo experimento e serem próximas</li><li>Nada além de as CDFs convergirem nos pontos de continuidade de \(F_X\)</li><li>Serem independentes</li></ol>
          <div class="explica">Convergência em distribuição olha exclusivamente para as CDFs (os histogramas). É por isso que ela é a convergência mais fraca.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(X_n\xrightarrow{d}X\): \(F_{X_n}(x)\to F_X(x)\) nos pontos de continuidade de \(F_X\) (saltos são ignorados).</li>
          <li>Só compara os histogramas; não garante que \(X_n\) esteja perto de \(X\) (exemplo: \(X_n=-X\)).</li>
          <li>Grandes exemplos: TCL, binomial \(\to\) Poisson, escadinha discreta \(\to\) uniforme contínua.</li>
          <li>Critério de Lévy: basta checar se as funções características convergem (\(\varphi_{X_n}(t)\to\varphi_X(t)\)).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-6
    {
      id: '7-6',
      titulo: 'Convergência em probabilidade',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_2_5_convergence_in_probability.php',
      html: String.raw`
        <p>Agora subimos um degrau de exigência. Imagine uma máquina de fábrica cortando barras de 1 m que vai sendo calibrada ao longo dos meses. Você não garante que <i>nenhuma</i> barra saia errada, mas a fração de barras fora da tolerância de 1 mm vai caindo para 0%.</p>

        <div class="ideia"><p><b>Na metáfora da turma:</b> agora comparamos cada aluno \(\omega\) com o seu próprio alvo \(X(\omega)\). Convergência em probabilidade significa que, ao tirar uma <b>foto isolada</b> da turma na semana \(n\), a <b>fração de alunos (universos) fora da faixa de erro \(\varepsilon\)</b> vai a zero conforme \(n\) cresce. É exatamente a linguagem da Lei <i>Fraca</i> dos Grandes Números.</p></div>

        <div class="formula">\[ X_n\xrightarrow{p}X\iff \forall\varepsilon>0:\ \ P\bigl(|X_n-X|\ge\varepsilon\bigr)\xrightarrow[n\to\infty]{}0 \]</div>
        <p>Repare no "jogo do desafio" escondido aqui: você fixa qualquer margem \(\varepsilon > 0\) (digamos, 0,01), e a <i>probabilidade de errar além dessa margem</i> tem que tender a 0.</p>

        <div class="exemplo"><h4>Exemplo 1: exponenciais encolhendo</h4>
          <p>Seja \(X_n\sim\mathrm{Exp}(n)\), cuja média é \(1/n\). Para qualquer tolerância \(\varepsilon > 0\), sabemos a cauda da exponencial: \(P(|X_n - 0| \ge \varepsilon) = P(X_n \ge \varepsilon) = e^{-n\varepsilon}\). Quando \(n\to\infty\), \(e^{-n\varepsilon}\to 0\). Logo, \(X_n\xrightarrow{p}0\).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: um erro raro que vai ficando cada vez mais raro</h4>
          <p>Defina \(X_n=1\) com probabilidade \(1/n\) e \(X_n=0\) com probabilidade \(1 - 1/n\). Escolha qualquer margem \(0 \lt \varepsilon \le 1\). Quando é que \(|X_n - 0| \ge \varepsilon\)? Só quando \(X_n = 1\)! Logo:</p>
          <p>\(P(|X_n| \ge \varepsilon) = P(X_n = 1) = \dfrac{1}{n} \xrightarrow[n\to\infty]{} 0\).</p>
          <p>Mesmo que \(X_n\) ainda dê 1 de vez em quando, a fração de universos onde isso acontece desaparece — portanto \(X_n\xrightarrow{p}0\).</p>
        </div>

        <h3>Como provar convergência em probabilidade passo a passo</h3>
        <p>Muitas vezes não temos uma fórmula fechada para \(P(|X_n-X|\ge\varepsilon)\). A arma mais usada nesses casos é a combinação <b>Markov / Chebyshev</b>:</p>
        <ol>
          <li><b>Reescreva o evento ao quadrado:</b> como \(|X_n-X|\) e \(\varepsilon\) são não-negativos, o evento \(|X_n-X|\ge\varepsilon\) é idêntico a \((X_n-X)^2 \ge \varepsilon^2\).</li>
          <li><b>Aplique Markov (capítulo 6):</b> para qualquer variável não-negativa \(Y\), \(P(Y\ge a)\le E[Y]/a\). Com \(Y=(X_n-X)^2\) e \(a=\varepsilon^2\):</li>
        </ol>
        <div class="formula">\[ P\bigl(|X_n-X|\ge\varepsilon\bigr)=P\bigl((X_n-X)^2\ge\varepsilon^2\bigr)\le\frac{E\bigl[(X_n-X)^2\bigr]}{\varepsilon^2} \]</div>
        <p>Portanto, <b>se o erro quadrático médio \(E[(X_n-X)^2]\to 0\), a convergência em probabilidade está garantida!</b> (Foi exatamente assim que provamos a Lei Fraca na seção 7.1, trocando \(X_n\) por \(\bar X_n\) e \(X\) por \(\mu\).)</p>

        <h3>Outras ferramentas super úteis</h3>
        <ul>
          <li><b>Álgebra de limites:</b> se \(X_n\xrightarrow{p}a\) e \(Y_n\xrightarrow{p}b\), então \(X_n+Y_n\xrightarrow{p}a+b\) e \(X_nY_n\xrightarrow{p}ab\) (e \(X_n/Y_n\xrightarrow{p}a/b\) se \(b\ne 0\)).</li>
          <li><b>Teorema do mapeamento contínuo:</b> se \(X_n\xrightarrow{p}X\) e \(g\) é uma função contínua, então \(g(X_n)\xrightarrow{p}g(X)\). Exemplo prático: se a variância amostral \(S_n^2 \xrightarrow{p} \sigma^2\), basta aplicar a função contínua \(g(u)=\sqrt u\) para concluir que o desvio-padrão amostral \(S_n \xrightarrow{p} \sigma\). Isso será a espinha dorsal da <i>consistência de estimadores</i> no capítulo 8.</li>
        </ul>

        <p>Veja na simulação abaixo com \(X_i\sim U(0,1)\) (\(\mu=0{,}5\), \(\sigma^2=1/12\)) e \(\varepsilon=0{,}05\). A probabilidade real de a média sair da faixa cai rápido para 0, enquanto a cota de Chebyshev (\(\tfrac{1/12}{n\varepsilon^2}\)) funciona como um "teto de segurança" sempre acima da curva real:</p>
        <pre class="python">import numpy as np
rng = np.random.default_rng(0)
eps = 0.05
print('n     P(|media - 0,5| > eps) simulada    cota de Chebyshev')
for n in [10, 50, 100, 500, 1000, 2000]:
    medias = rng.random((2000, n)).mean(axis=1)
    p_sim = np.mean(np.abs(medias - 0.5) > eps)
    cota = min(1.0, (1 / 12) / (n * eps ** 2))
    print(n, round(p_sim, 4), round(cota, 4))</pre>

        <div class="atencao"><p><b>Pegadinha:</b> a convergência em probabilidade só olha uma <b>foto \(n\) isolada de cada vez</b> — ela não liga nem para o <i>tamanho</i> do erro raro (pode ser gigantesco, como veremos na seção 7.7), nem para <i>quem</i> está errando a cada semana (o azar pode ficar rodando de aluno em aluno para sempre, como veremos na seção 7.8).</p></div>

        <div class="quiz" data-correta="2">
          <p>\(X_n=n\) com probabilidade \(1/n\), e \(X_n=0\) caso contrário. \(X_n\) converge em probabilidade para:</p>
          <ol><li>Não converge</li><li>0</li><li>1</li></ol>
          <div class="explica">Para qualquer \(\varepsilon>0\) (com \(n\ge\varepsilon\)), \(P(|X_n-0|\ge\varepsilon) = P(X_n=n) = 1/n \to 0\). Logo \(X_n\xrightarrow{p}0\), mesmo o valor do pico \(n\) explodindo para o infinito!</div>
        </div>

        <div class="quiz" data-correta="3">
          <p>\(X_n\xrightarrow{p}2\) e \(Y_n\xrightarrow{p}5\). Podemos afirmar que \(X_nY_n\) converge em probabilidade para:</p>
          <ol><li>7</li><li>2,5</li><li>10</li></ol>
          <div class="explica">A convergência em probabilidade respeita somas e produtos: \(X_n Y_n \xrightarrow{p} 2 \cdot 5 = 10\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(X_n\xrightarrow{p}X\): na foto do instante \(n\), a fração de universos fora da faixa (\(|X_n-X|\ge\varepsilon\)) tende a 0.</li>
          <li>Via Markov/Chebyshev: basta mostrar que \(E[(X_n-X)^2]\to 0\) para garantir \(X_n\xrightarrow{p}X\).</li>
          <li>Somas, produtos e funções contínuas preservam a convergência em probabilidade.</li>
          <li>É o tipo de convergência da Lei Fraca dos Grandes Números: \(\bar X_n\xrightarrow{p}\mu\).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-7
    {
      id: '7-7',
      titulo: 'Convergência em média',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_2_6_convergence_in_mean.php',
      html: String.raw`
        <p>Imagine um bilhete de loteria que quase sempre paga 0 reais, mas com uma chance minúscula de \(1/n\) paga um prêmio gigantesco de \(n\) reais. A probabilidade de ganhar alguma coisa vai para zero — mas o valor esperado do bilhete continua sendo 1 real para sempre! A convergência em probabilidade fecha os olhos para o <i>tamanho</i> desses eventos raríssimos; a <b>convergência em média</b> existe justamente para controlá-los.</p>

        <div class="ideia"><p><b>Na metáfora da turma:</b> aqui não basta quase nenhum aluno errar; você calcula o <b>tamanho médio do erro da turma inteira</b> (elevado à potência \(r\)). Se um único aluno em mil cometer um erro astronômico, esse desastre isolado pode puxar a média da turma inteira para cima e impedir a convergência.</p></div>

        <div class="formula">\[ X_n\xrightarrow{L^r}X\iff E\bigl[|X_n-X|^r\bigr]\xrightarrow[n\to\infty]{}0\qquad(r\ge1) \]</div>
        <p>Os dois casos mais famosos têm apelido próprio:</p>
        <ul>
          <li><b>\(r=1\) (em média 1, ou \(L^1\)):</b> o erro absoluto médio \(E|X_n - X| \to 0\).</li>
          <li><b>\(r=2\) (em média quadrática, ou \(L^2\)):</b> o erro quadrático médio \(E[(X_n - X)^2] \to 0\). Muito usado em estatística e aprendizado de máquina (MSE).</li>
        </ul>

        <h3>Por que \(L^r\) está acima da probabilidade no mapa?</h3>
        <ul>
          <li><b>\(L^r \Rightarrow\) probabilidade (via Markov):</b> aplicando a desigualdade de Markov a \(Y = |X_n - X|^r\), temos \(P(|X_n-X|\ge\varepsilon) = P(|X_n-X|^r \ge \varepsilon^r) \le \dfrac{E|X_n-X|^r}{\varepsilon^r} \to 0\). Se o erro médio some, a fração de alunos errando também precisa sumir.</li>
          <li><b>\(L^s \Rightarrow L^r\) para \(s \ge r \ge 1\) (via Jensen, capítulo 6):</b> a desigualdade de Jensen mostra que \((E|Y|^r)^{1/r} \le (E|Y|^s)^{1/s}\). Potências maiores punem erros grandes com muito mais força — logo, quem consegue zerar \(E[(X_n-X)^2]\) (\(L^2\)) automaticamente zera \(E|X_n-X|\) (\(L^1\)).</li>
        </ul>

        <div class="exemplo"><h4>Exemplo 1: a média amostral converge em média quadrática</h4>
          <p>Na seção 7.1 vimos que \(E[(\bar X_n-\mu)^2] = \mathrm{Var}(\bar X_n) = \sigma^2/n \to 0\). Portanto, \(\bar X_n\xrightarrow{L^2}\mu\) — e, pelas setas do mapa, isso automaticamente entrega \(L^1\), probabilidade e distribuição. A prova da Lei Fraca por Chebyshev era convergência em \(L^2\) disfarçada!</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: o pico raro que trava a média (probabilidade \(\not\Rightarrow L^1\))</h4>
          <p>Pegue \(X_n = n\) com probabilidade \(1/n\), e \(X_n = 0\) com probabilidade \(1 - 1/n\). Já vimos no quiz da seção 7.6 que \(X_n\xrightarrow{p}0\) (pois a fração de universos com erro é \(1/n \to 0\)). Na seção 7.8 veremos que, com uma escolha adequada de \(\omega\), ela pode até convergir <i>quase certamente</i>!</p>
          <p>Agora calcule o erro médio: \(E|X_n - 0| = n \cdot \dfrac{1}{n} + 0 \cdot \Bigl(1 - \dfrac{1}{n}\Bigr) = 1\) para <b>todo</b> \(n\). O erro fica mais raro (\(1/n\)), mas exatamente na mesma proporção fica mais gigantesco (\(n\)). Os dois efeitos se cancelam, e \(E|X_n|\) nunca sai de 1: <b>não</b> converge em \(L^1\)!</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 420 200" role="img" aria-label="Hastes de probabilidade nas posições 2, 5 e 20 mostrando que posição vezes probabilidade vale sempre 1" style="max-width:100%;height:auto">
            <line x1="30" y1="170" x2="400" y2="170" stroke="var(--muted)"/>
            <line x1="62" y1="170" x2="62" y2="70" stroke="var(--c1)" stroke-width="5"/>
            <line x1="110" y1="170" x2="110" y2="130" stroke="var(--c2)" stroke-width="5"/>
            <line x1="350" y1="170" x2="350" y2="160" stroke="var(--c3)" stroke-width="5"/>
            <g font-size="12" fill="currentColor">
              <text x="40" y="62" fill="var(--c1)">n=2: P=1/2</text>
              <text x="86" y="122" fill="var(--c2)">n=5: P=1/5</text>
              <text x="304" y="152" fill="var(--c3)">n=20: P=1/20</text>
              <text x="58" y="186">2</text><text x="106" y="186">5</text><text x="342" y="186">20</text>
              <text x="30" y="16">Valor n com probabilidade 1/n; o resto da massa (1 - 1/n) está em 0</text>
              <text x="30" y="34" fill="var(--muted)">Altura × posição = (1/n) × n = 1: a esperança não encolhe.</text>
            </g>
          </svg>
          <figcaption>A haste encolhe (a probabilidade de erro vai a 0), mas desliza para a direita na mesma proporção: o produto posição × altura fica congelado em \(E|X_n|=1\).</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo 3: converge em média 1, mas não em média 2 (\(L^1 \not\Rightarrow L^2\))</h4>
          <p>Diminua um pouco o tamanho do pico: \(X_n = \sqrt n\) com probabilidade \(1/n\), e 0 caso contrário.</p>
          <ul>
            <li>Em \(L^1\): \(E|X_n| = \sqrt n \cdot \dfrac{1}{n} = \dfrac{1}{\sqrt n} \to 0\). Converge em média 1!</li>
            <li>Em \(L^2\): ao elevar o erro ao quadrado, o pico \(\sqrt n\) vira \(n\), então \(E[X_n^2] = (\sqrt n)^2 \cdot \dfrac{1}{n} = n \cdot \dfrac{1}{n} = 1 \not\to 0\). Falha em média 2!</li>
          </ul>
          <p>Isso prova que \(L^2\) é estritamente mais exigente que \(L^1\).</p>
        </div>

        <pre class="python">import numpy as np
print('   n   P(X_n != 0)   E|X_n|   E[X_n^2]')
for n in [4, 16, 100, 10000]:
    p = 1 / n
    valor = np.sqrt(n)
    print(n, p, valor * p, valor ** 2 * p)</pre>

        <div class="atencao"><p><b>Pegadinha:</b> as setas só descem (\(L^2 \Rightarrow L^1 \Rightarrow\) probabilidade), nunca sobem. Um evento de probabilidade minúscula não atrapalha a convergência em probabilidade, mas se o valor dele crescer rápido o suficiente para compensar a raridade, ele destrói a convergência em média.</p></div>

        <div class="quiz" data-correta="1">
          <p>\(X_n\to X\) em média quadrática (\(L^2\)). O que podemos concluir com certeza?</p>
          <ol><li>Convergência em média 1 e em probabilidade</li><li>Convergência quase certa</li><li>Nada além da convergência em distribuição</li></ol>
          <div class="explica">Pelo mapa de implicações: \(L^2 \Rightarrow L^1 \Rightarrow\) probabilidade \(\Rightarrow\) distribuição. Mas \(L^2\) não implica convergência quase certa (como veremos na máquina de escrever da seção 7.8).</div>
        </div>

        <div class="quiz" data-correta="2">
          <p>\(X_n=n^2\) com probabilidade \(1/n^2\), e 0 caso contrário. Sobre \(E|X_n|\):</p>
          <ol><li>Vai a 0</li><li>Vale sempre 1</li><li>Vai a infinito</li></ol>
          <div class="explica">\(E|X_n| = n^2 \cdot \tfrac{1}{n^2} = 1\) para todo \(n\). Apesar de \(P(X_n \ne 0) = 1/n^2 \to 0\) (o que dá convergência em probabilidade e até quase certa!), a convergência em média 1 falha.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(X_n\xrightarrow{L^r}X\): o erro médio à potência \(r\) desaparece (\(E|X_n-X|^r\to 0\)).</li>
          <li>Implicações: \(L^s \Rightarrow L^r\) (\(s\ge r\)) e \(L^r \Rightarrow\) probabilidade (via Jensen e Markov).</li>
          <li>Probabilidade não implica média: um pico raro mas gigantesco (como \(n\) com prob. \(1/n\)) mantém \(E|X_n|=1\).</li>
          <li>A média amostral converge em \(L^2\): \(E[(\bar X_n-\mu)^2]=\sigma^2/n\to 0\).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 7-8
    {
      id: '7-8',
      titulo: 'Convergência quase certa',
      fonte: 'https://www.probabilitycourse.com/chapter7/7_2_7_almost_sure_convergence.php',
      html: String.raw`
        <p>Chegamos ao topo das convergências de trajetórias. Em vez de olhar histogramas ou fotos isoladas da turma, você agora senta ao lado de <b>um único aluno</b> (um único universo \(\omega\)) e acompanha a nota dele semana após semana, até o infinito. A trajetória <i>dele</i> acaba sossegando no limite?</p>

        <div class="ideia"><p><b>Na metáfora da turma:</b> \(X_n\xrightarrow{q.c.}X\) significa que, para <b>quase todo aluno individual \(\omega\)</b> (exceto talvez um punhado de probabilidade zero), a sequência numérica \(X_1(\omega), X_2(\omega), X_3(\omega), \dots\) entra na faixa do limite e <b>fica lá para sempre</b>. É a convergência da <b>Lei Forte dos Grandes Números</b>.</p></div>

        <div class="formula">\[ X_n\xrightarrow{q.c.}X\iff P\Bigl(\bigl\{\omega:\ \lim_{n\to\infty}X_n(\omega)=X(\omega)\bigr\}\Bigr)=1 \]</div>
        <p>Por que o nome <i>quase certa</i> (e não "certa")? Porque a teoria permite que existam alguns universos rebeldes onde o limite falha — desde que a probabilidade total de cair num desses universos rebeldes seja exatamente 0.</p>

        <h3>Exemplos e contraexemplos famosos</h3>
        <div class="exemplo"><h4>Exemplo 1: converge quase certamente</h4>
          <p><b>(a)</b> \(X_n=S^n\) com \(S\sim U(0,1)\). Todo universo com \(S \lt 1\) tem trajetória que cai a 0; o único universo rebelde é \(S=1\), mas \(P(S=1)=0\). Logo \(S^n\xrightarrow{q.c.}0\).</p>
          <p><b>(b)</b> A <b>Lei Forte dos Grandes Números</b>: para \(X_i\) i.i.d. com média finita, \(\bar X_n\xrightarrow{q.c.}\mu\). Na prática, se você lançar uma moeda infinitas vezes, com probabilidade 1 a proporção acumulada de caras realmente estaciona em \(1/2\).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 2: a "máquina de escrever" (probabilidade e \(L^r\), mas NÃO q.c.)</h4>
          <p>Este é o contraexemplo mais famoso do capítulo — e fica cristalino quando listamos os primeiros termos à mão. Sorteie um ponto (um aluno) \(s \sim U(0,1)\) e imagine um "carro de máquina de escrever" varrendo o intervalo \([0,1]\) em faixas cada vez mais estreitas:</p>
          <ul>
            <li>\(n=1\): \(I_1 = [0,\ 1]\) (largura \(1\))</li>
            <li>\(n=2\): \(I_2 = [0,\ 1/2]\) (largura \(1/2\))</li>
            <li>\(n=3\): \(I_3 = [1/2,\ 1]\) (largura \(1/2\))</li>
            <li>\(n=4\): \(I_4 = [0,\ 1/3]\) (largura \(1/3\))</li>
            <li>\(n=5\): \(I_5 = [1/3,\ 2/3]\) (largura \(1/3\))</li>
            <li>\(n=6\): \(I_6 = [2/3,\ 1]\) (largura \(1/3\))</li>
          </ul>
          <p>...e depois os 4 quartos (\([0,1/4], \dots\)), os 5 quintos, e assim por diante. Defina \(X_n(s) = 1\) se o ponto \(s\) cair dentro do intervalo \(I_n\), e \(X_n(s) = 0\) caso contrário.</p>
          <p>Agora olhe os dois lados da moeda:</p>
          <ul>
            <li><b>Na foto da semana \(n\) (probabilidade e média):</b> \(P(X_n = 1) = E|X_n|^r = \text{largura de } I_n\), que vai encolhendo (\(1, 1/2, 1/2, 1/3, 1/3, 1/3, 1/4, \dots \to 0\)). Logo \(X_n \xrightarrow{p} 0\) e até \(X_n \xrightarrow{L^r} 0\) para todo \(r\ge 1\)!</li>
            <li><b>Na trajetória de um aluno fixo (quase certa):</b> escolha qualquer ponto — digamos \(s = 0{,}4\). Ele é atingido em \(n=1\) (em \([0,1]\)), em \(n=2\) (em \([0,1/2]\)), em \(n=5\) (em \([1/3,2/3]\)), depois no segundo quarto, depois no segundo quinto... Em <i>cada rodada de divisão</i> de \([0,1]\), o carro passa por cima de \(s = 0{,}4\) de novo! A trajetória \(X_n(s)\) nunca sossega em 0: ela pisca em 1 infinitas vezes. Isso acontece para <b>todo</b> \(s\in[0,1]\), então \(P(\lim X_n = 0) = 0\)!</li>
          </ul>
          <p>É exatamente esse padrão de "vermelho viajando pelas linhas" que vimos na grade à direita da seção 7.4.</p>
        </div>

        <p>No código abaixo, comparamos \(U^n\) com a versão diádica da máquina de escrever (usando metades, quartos, oitavos..., que tem exatamente o mesmo comportamento). Repare que cada uma das 5 trajetórias continua recebendo pontos (acertos em 1) sem parar:</p>
        <pre class="python">import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(3)
us = rng.random(5)
n = np.arange(1, 129)
k = np.floor(np.log2(n))
j = n - 2 ** k
lo = j / 2 ** k
hi = (j + 1) / 2 ** k
fig, ax = plt.subplots(1, 2, figsize=(10, 3.5))
for i, u in enumerate(us):
    ax[0].plot(n, u ** n, lw=1)
    acerta = np.logical_and(u >= lo, u &lt; hi)
    ax[1].scatter(n[acerta], np.full(acerta.sum(), i), s=18)
ax[0].set_title('X_n = U^n: cada trajetoria cai a 0')
ax[1].set_title('maquina de escrever: cada trajetoria volta a 1')
ax[1].set_yticks(range(5))
ax[1].set_xlabel('n')
plt.show()</pre>

        <div class="exemplo"><h4>Exemplo 3: converge quase certamente, mas NÃO em média (q.c. \(\not\Rightarrow L^1\))</h4>
          <p>Volte ao pico gigante da seção 7.7, agora construído sobre um <b>único</b> sorteio \(U\sim U(0,1)\): defina \(X_n = n\) se \(U \lt 1/n\), e \(X_n = 0\) caso contrário (em notação de indicadora, \(X_n = n\cdot\mathbf 1\{U \lt 1/n\}\)).</p>
          <p>Acompanhe um aluno concreto, digamos \(U = 0{,}2\): ele só tem \(U \lt 1/n\) enquanto \(n \lt 5\). A partir de \(n=5\), \(1/n \le 0{,}2\), então \(X_5 = X_6 = X_7 = \dots = 0\) para sempre! O mesmo vale para qualquer \(U > 0\) (basta passar de \(n > 1/U\)). Como \(P(U > 0) = 1\), temos \(X_n \xrightarrow{q.c.} 0\).</p>
          <p>Porém, em cada semana \(n\), ainda existe a fração \(1/n\) de alunos com \(U \lt 1/n\) sofrendo erro \(n\), logo \(E[X_n] = n \cdot \tfrac{1}{n} = 1 \not\to 0\). Portanto, convergência quase certa <b>não</b> implica convergência em média!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha sutil:</b> diferente da distribuição, probabilidade e média, a convergência quase certa depende de <i>como os \(X_n\) estão acoplados no mesmo universo</i>. No Exemplo 3, todos os \(X_n\) compartilham o mesmo \(U\), então cada universo acaba sossegando. Se, em vez disso, sorteássemos cada \(X_n\) de forma <b>independente</b> com \(P(X_n=n)=1/n\), o pico voltaria a acontecer infinitas vezes em quase todo universo (como veremos já já por Borel-Cantelli), e a convergência quase certa desapareceria!</p></div>

        <h3>Como provar q.c. na prática: o critério de Borel-Cantelli</h3>
        <p>Como saber se uma trajetória vai "sossegar" sem precisar checar cada \(\omega\) à mão? A ferramenta padrão é o <b>Lema de Borel-Cantelli</b>, que tem uma intuição deliciosa:</p>
        <ul>
          <li><b>1º Lema (critério suficiente):</b> se, para todo \(\varepsilon > 0\), a soma das probabilidades dos erros for <b>finita</b> — isto é, \(\sum_{n=1}^{\infty} P(|X_n - X| > \varepsilon) \lt \infty\) — então o número esperado de vezes em que o erro acontece é finito. Logo, com probabilidade 1, cada universo só pode errar um <i>número finito de vezes</i>; depois do último erro, a trajetória sossega para sempre e \(X_n \xrightarrow{q.c.} X\)!</li>
          <li><b>2º Lema (quando os erros são independentes):</b> se os eventos de erro forem independentes e a soma \(\sum_{n=1}^{\infty} P(|X_n - X| > \varepsilon) = \infty\) divergir, então o erro volta a acontecer <i>infinitas vezes</i> com probabilidade 1, e a convergência quase certa falha.</li>
        </ul>
        <p><b>Exemplo rápido:</b> tome \(X_n\) independentes com \(P(X_n=1)=1/n^2\) e \(0\) caso contrário. Como a série \(\sum_{n=1}^\infty 1/n^2 = \pi^2/6 \lt \infty\) converge, Borel-Cantelli garante de imediato que \(X_n \xrightarrow{q.c.} 0\). Já com \(P(X_n=1)=1/n\) (independentes), a série harmônica \(\sum 1/n = \infty\) diverge, então \(X_n\) não converge quase certamente.</p>

        <div class="quiz" data-correta="2">
          <p>Qual é o contraexemplo clássico de convergência em probabilidade (e até em média) que <b>não</b> é quase certa?</p>
          <ol><li>\(X_n=S^n\) com \(S\sim U(0,1)\)</li><li>A máquina de escrever, em que um bloco que encolhe varre [0,1] repetidamente</li><li>\(\bar X_n\) de i.i.d. com média finita</li></ol>
          <div class="explica">Na máquina de escrever, a largura do bloco (e portanto \(P(X_n=1)\) e \(E|X_n|^r\)) vai a 0, mas todo ponto \(s\in[0,1]\) é coberto infinitas vezes, então nenhuma trajetória converge. As outras duas convergem q.c.</div>
        </div>

        <div class="quiz" data-correta="1">
          <p>Considere \(X_n=n\cdot\mathbf 1\{U \lt 1/n\}\) com um único \(U\sim U(0,1)\). Qual afirmação é correta?</p>
          <ol><li>Converge q.c. a 0, mas não em média</li><li>Converge em média a 0, mas não q.c.</li><li>Não converge em nenhum sentido</li></ol>
          <div class="explica">Para qualquer \(U>0\), assim que \(n > 1/U\) a variável zera para sempre (convergência q.c.). Mas a esperança \(E[X_n] = n \cdot (1/n) = 1\) nunca diminui (não converge em média).</div>
        </div>

        <div class="sintese"><ul>
          <li>q.c.: \(P(\lim_{n\to\infty} X_n = X)=1\), acompanhando cada aluno (trajetória) individualmente até o fim.</li>
          <li>Implica probabilidade e distribuição, mas não implica convergência em média (contraexemplo: \(n\cdot\mathbf 1\{U \lt 1/n\}\)).</li>
          <li>Probabilidade e média não implicam q.c. (contraexemplo: máquina de escrever).</li>
          <li>Borel-Cantelli: se a soma das probabilidades dos erros é finita (\(\sum P(|X_n-X|>\varepsilon) \lt \infty\)), só ocorrem finitos erros e a trajetória sossega (q.c.).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ Exercícios
    {
      id: '7-ex',
      titulo: 'Exercícios',
      html: String.raw`
        <p>Tente resolver cada exercício no papel antes de abrir a dica ou a solução. Os níveis vão de fácil a difícil.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> \(X_i\) i.i.d. com \(\mu=3\) e \(\sigma^2=4\). (a) Dê um limite de Chebyshev para \(P(|\bar X_{100}-3|\ge0{,}5)\). (b) Qual \(n\) garante que esse limite seja \(\le1\%\)?</p>
          <details><summary>Dica</summary><p>\(\mathrm{Var}(\bar X_n)=\sigma^2/n\). Use \(P(|\bar X_n-\mu|\ge\varepsilon)\le\sigma^2/(n\varepsilon^2)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Sabemos que \(E[\bar X_n]=\mu=3\) e \(\mathrm{Var}(\bar X_n)=\sigma^2/n=4/n\). Pela desigualdade de Chebyshev, para qualquer margem \(\varepsilon>0\):</p>
            <p>\[ P\bigl(|\bar X_n - 3|\ge\varepsilon\bigr) \le \frac{\mathrm{Var}(\bar X_n)}{\varepsilon^2} = \frac{4}{n\varepsilon^2} \]</p>
            <p><b>(a)</b> Substituindo \(n=100\) e \(\varepsilon=0{,}5\) (logo \(\varepsilon^2=0{,}25\)): \(\dfrac{4}{100 \cdot 0{,}25} = \dfrac{4}{25} = 0{,}16\).</p>
            <p><b>(b)</b> Queremos que a cota com \(\varepsilon=0{,}5\) seja no máximo \(1\% = 0{,}01\): \(\dfrac{4}{n \cdot 0{,}25} = \dfrac{16}{n} \le 0{,}01 \implies n \ge \dfrac{16}{0{,}01} = 1600\).</p>
            <p><b>Resposta:</b> (a) no máximo 16%; (b) \(n\ge1600\).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> A soma \(S\) de 50 tempos i.i.d. com média 2 min e desvio 1,5 min. Use o TCL para aproximar \(P(S>110)\).</p>
          <details><summary>Dica</summary><p>\(S\approx N(50\mu,\,50\sigma^2)\). Padronize subtraindo a média e dividindo pelo desvio-padrão.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (parâmetros de \(S\)):</b> com \(n=50\), \(\mu=2\) e \(\sigma=1{,}5\) (logo \(\sigma^2=2{,}25\)):</p>
            <p>\(E[S] = 50 \cdot 2 = 100\text{ min}\); \(\mathrm{Var}(S) = 50 \cdot 2{,}25 = 112{,}5\); desvio-padrão \(\sigma_S = \sqrt{112{,}5} \approx 10{,}61\text{ min}\).</p>
            <p><b>Passo 2 (padronização pelo TCL):</b> subtraímos 100 e dividimos por 10,61:</p>
            <p>\(P(S>110) \approx P\!\left(Z > \dfrac{110-100}{10{,}61}\right) = P(Z > 0{,}943) = 1 - \Phi(0{,}943) \approx 0{,}173\).</p>
            <p><b>Resposta:</b> \(\approx 17{,}3\%\) (cerca de 17%).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>3.</b> \(X\sim N(0,1)\) e \(X_n=X/n\). Mostre que \(X_n\to0\) em todos os sentidos: q.c., probabilidade, média 1 e média 2.</p>
          <details><summary>Dica</summary><p>Para cada \(\omega\), \(X(\omega)/n\) é um número fixo dividido por \(n\). Calcule também \(E|X_n|\) e \(E[X_n^2]\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Quase certa (e portanto probabilidade e distribuição):</b> fixe qualquer universo \(\omega\). Então \(X(\omega)\) é apenas um número real fixo, e dividir um número fixo por \(n\) dá \(\lim_{n\to\infty} X(\omega)/n = 0\). Como isso vale para todo \(\omega\), temos \(P(\lim_{n\to\infty} X_n = 0) = 1\), ou seja, \(X_n \xrightarrow{q.c.} 0\). Pelas implicações da seção 7.4, isso garante automaticamente convergência em probabilidade e em distribuição.</p>
            <p><b>Média 2 (\(L^2\)):</b> \(E[X_n^2] = E\!\left[\dfrac{X^2}{n^2}\right] = \dfrac{E[X^2]}{n^2} = \dfrac{1}{n^2} \xrightarrow[n\to\infty]{} 0\), pois \(X\sim N(0,1)\) tem \(E[X^2]=\mathrm{Var}(X)=1\).</p>
            <p><b>Média 1 (\(L^1\)):</b> já segue de \(L^2 \Rightarrow L^1\), ou calculando diretamente \(E|X_n| = \dfrac{E|X|}{n} = \dfrac{\sqrt{2/\pi}}{n} \to 0\).</p>
            <p><b>Resposta:</b> converge a 0 em todos os quatro modos.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> \(X_n\sim U(0,1/n)\). Mostre que \(X_n\to0\) em probabilidade e em média quadrática. Calcule \(E[X_n^2]\).</p>
          <details><summary>Dica</summary><p>\(X_n\) está sempre entre 0 e \(1/n\). Para \(n>1/\varepsilon\), \(P(X_n\ge\varepsilon)=0\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Em probabilidade:</b> fixe qualquer \(\varepsilon > 0\). Como \(X_n\) só assume valores no intervalo \([0, 1/n]\), assim que \(1/n \lt \varepsilon\) (isto é, \(n > 1/\varepsilon\)), é impossível \(X_n\) atingir \(\varepsilon\): \(P(|X_n - 0|\ge\varepsilon) = P(X_n\ge\varepsilon) = 0\). Uma sequência que vira 0 depois de certo \(n\) converge a 0, logo \(X_n\xrightarrow{p}0\).</p>
            <p><b>Em média quadrática (\(L^2\)):</b> para \(Y\sim U(0,a)\), temos \(E[Y^2] = \int_0^a \frac{x^2}{a}\,dx = \dfrac{a^2}{3}\) (ou usando \(E[Y^2]=\mathrm{Var}(Y)+(E[Y])^2 = \frac{a^2}{12}+\frac{a^2}{4}=\frac{a^2}{3}\)). Com \(a=1/n\):</p>
            <p>\(E[X_n^2] = \dfrac{(1/n)^2}{3} = \dfrac{1}{3n^2} \xrightarrow[n\to\infty]{} 0\).</p>
            <p><b>Bônus (q.c.):</b> como \(0 \le X_n(\omega) \le 1/n\) para todo \(\omega\), pelo teorema do confronto cada trajetória vai a 0, portanto também vale \(X_n\xrightarrow{q.c.}0\).</p>
            <p><b>Resposta:</b> \(E[X_n^2]=1/(3n^2)\); converge em probabilidade, em média quadrática (e também q.c.).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> \(X_n=n\) com probabilidade \(1/n^2\) e 0 caso contrário. Converge em probabilidade? Em média 1? Em média 2? E q.c. se as \(X_n\) são independentes?</p>
          <details><summary>Dica</summary><p>Calcule \(P(X_n\ne0)\), \(E|X_n|\) e \(E[X_n^2]\). Para q.c., aplique o 1º Lema de Borel-Cantelli verificando se \(\sum P(X_n\ne0)\) é finita.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Em probabilidade:</b> para qualquer \(\varepsilon > 0\) (com \(n \ge \varepsilon\)), \(P(|X_n|\ge\varepsilon) = P(X_n = n) = \dfrac{1}{n^2} \to 0\). Logo <b>sim</b>, \(X_n\xrightarrow{p}0\).</p>
            <p><b>Em média 1 (\(L^1\)):</b> \(E|X_n| = n\cdot\dfrac{1}{n^2} + 0\cdot\Bigl(1-\dfrac{1}{n^2}\Bigr) = \dfrac{1}{n} \to 0\). Logo <b>sim</b>, \(X_n\xrightarrow{L^1}0\).</p>
            <p><b>Em média 2 (\(L^2\)):</b> \(E[X_n^2] = n^2\cdot\dfrac{1}{n^2} = 1 \not\to 0\). O quadrado compensa exatamente a raridade \(1/n^2\), então <b>não</b> converge em média 2.</p>
            <p><b>Quase certa:</b> como \(\sum_{n=1}^{\infty} P(|X_n| > \varepsilon) \le \sum_{n=1}^{\infty} \dfrac{1}{n^2} = \dfrac{\pi^2}{6} \lt \infty\), o 1º Lema de Borel-Cantelli garante \(X_n\xrightarrow{q.c.}0\) (na verdade, o 1º Lema nem precisa de independência!).</p>
            <p><b>Resposta:</b> sim (p), sim (\(L^1\)), não (\(L^2\)), sim (q.c.). É um ótimo exemplo de \(L^1\) e q.c. sem \(L^2\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Numa enquete, queremos erro de no máximo 3 pontos percentuais com 95% de confiança. Quantas pessoas são necessárias (caso mais pessimista \(p=0{,}5\)) pelo TCL? E pela garantia de Chebyshev?</p>
          <details><summary>Dica</summary><p>A proporção amostral \(\hat p\) tem variância \(p(1-p)/n\), que é máxima em \(p=0{,}5\) (valendo \(1/(4n)\)). Para o TCL use \(1{,}96\,\sigma/\sqrt n\le0{,}03\); para Chebyshev use \(\frac{1/(4n)}{0{,}03^2}\le0{,}05\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>No pior caso (\(p=0{,}5\)), cada resposta Bernoulli tem variância \(\sigma^2 = 0{,}5\cdot 0{,}5 = 0{,}25\) (desvio \(\sigma=0{,}5\)). Logo \(\mathrm{Var}(\hat p) = \dfrac{0{,}25}{n} = \dfrac{1}{4n}\) e o desvio-padrão de \(\hat p\) é \(\dfrac{0{,}5}{\sqrt n}\).</p>
            <p><b>Pelo TCL:</b> numa normal padrão, 95% da área fica entre \(-1{,}96\) e \(+1{,}96\). Queremos que a margem de erro \(1{,}96 \cdot \dfrac{0{,}5}{\sqrt n}\) seja no máximo \(0{,}03\):</p>
            <p>\(\sqrt n \ge \dfrac{1{,}96 \cdot 0{,}5}{0{,}03} \approx 32{,}67 \implies n \ge (32{,}67)^2 \approx 1067{,}1\). Arredondando para cima, \(n = 1068\) pessoas.</p>
            <p><b>Por Chebyshev:</b> queremos \(P(|\hat p - p| \ge 0{,}03) \le 0{,}05\). Usando \(\dfrac{\mathrm{Var}(\hat p)}{0{,}03^2} \le 0{,}05\):</p>
            <p>\(\dfrac{1}{4n \cdot 0{,}0009} \le 0{,}05 \implies n \ge \dfrac{1}{4 \cdot 0{,}0009 \cdot 0{,}05} = \dfrac{1}{0{,}00018} \approx 5555{,}6 \implies n = 5556\) pessoas.</p>
            <p><b>Resposta:</b> \(1068\) pelo TCL (aproximação muito boa); \(5556\) por Chebyshev (garantia exata, porém cerca de 5 vezes mais conservadora).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> Peças defeituosas ocorrem com probabilidade 0,002. Num lote de 1000, use a aproximação de Poisson para \(P(\text{no máximo 1 defeituosa})\). O exato é 0,4057.</p>
          <details><summary>Dica</summary><p>\(X\sim\mathrm{Bin}(1000;\,0{,}002)\approx\mathrm{Poisson}(\lambda=np)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (identificar \(\lambda\)):</b> temos \(n=1000\) grande e \(p=0{,}002\) pequeno, então pela lei dos eventos raros (seção 7.5), \(X \approx \mathrm{Poisson}(\lambda)\) com \(\lambda = np = 1000 \cdot 0{,}002 = 2\).</p>
            <p><b>Passo 2 (somar \(k=0\) e \(k=1\)):</b> usando \(P(X=k)\approx e^{-\lambda}\dfrac{\lambda^k}{k!}\):</p>
            <p>\(P(X\le 1) = P(X=0) + P(X=1) \approx e^{-2}\dfrac{2^0}{0!} + e^{-2}\dfrac{2^1}{1!} = e^{-2}(1 + 2) = 3e^{-2} \approx 3 \cdot 0{,}13534 \approx 0{,}4060\).</p>
            <p><b>Resposta:</b> \(\approx 0{,}4060\), contra \(0{,}4057\) exato — um erro só na 4ª casa decimal.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> \(X\sim\mathrm{Poisson}(100)\). Aproxime \(P(X\ge120)\) pelo TCL, com e sem correção de continuidade. O valor exato é \(\approx0{,}0282\).</p>
          <details><summary>Dica</summary><p>Uma Poisson(100) tem a mesma distribuição da soma de 100 variáveis Poisson(1) independentes, logo aproxima-se por \(N(100,100)\). Na correção de continuidade, a barra do 120 começa em 119,5.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Uma \(\mathrm{Poisson}(100)\) pode ser vista como a soma de 100 variáveis \(\mathrm{Poisson}(1)\) independentes, cada uma com média 1 e variância 1. Pelo TCL, \(X \approx N(\mu=100,\ \sigma^2=100)\), ou seja, desvio-padrão \(\sigma = \sqrt{100} = 10\).</p>
            <p><b>Sem correção de continuidade:</b> padronizamos direto em 120:</p>
            <p>\(z = \dfrac{120-100}{10} = 2{,}00 \implies P(Z \ge 2{,}00) \approx 0{,}0228\).</p>
            <p><b>Com correção de continuidade:</b> para incluir a barra inteira do inteiro 120 (que vai de 119,5 a 120,5), começamos em \(119{,}5\):</p>
            <p>\(z = \dfrac{119{,}5-100}{10} = 1{,}95 \implies P(Z \ge 1{,}95) \approx 0{,}0256\).</p>
            <p><b>Resposta:</b> \(0{,}0228\) sem correção e \(0{,}0256\) com correção. A correção reduz quase pela metade o erro em relação ao valor exato \(0{,}0282\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> Seja \(X\sim\mathrm{Bernoulli}(1/2)\) e \(X_n=1-X\). Mostre que \(X_n\xrightarrow{d}X\), mas \(X_n\) <b>não</b> converge em probabilidade para \(X\).</p>
          <details><summary>Dica</summary><p>Compare as distribuições (PMFs/CDFs) de \(X_n\) e \(X\). Depois calcule \(|X_n-X|\) nos dois casos possíveis (\(X=0\) e \(X=1\)).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Converge em distribuição:</b> quando \(X=0\) (prob. \(1/2\)), \(X_n=1\); quando \(X=1\) (prob. \(1/2\)), \(X_n=0\). Portanto, \(X_n = 1-X\) também é \(\mathrm{Bernoulli}(1/2)\) e tem <i>exatamente a mesma CDF</i> que \(X\) para todo \(n\). Assim \(F_{X_n}(x) = F_X(x) \to F_X(x)\) trivialmente, logo \(X_n\xrightarrow{d}X\).</p>
            <p><b>Não converge em probabilidade:</b> calcule a distância entre \(X_n\) e \(X\): se \(X=0\), \(|1-0|=1\); se \(X=1\), \(|0-1|=1\). Ou seja, \(|X_n - X| = |1 - 2X| = 1\) <i>sempre</i>! Escolhendo \(\varepsilon = 1/2\), temos \(P(|X_n - X| \ge 1/2) = P(1 \ge 1/2) = 1 \not\to 0\).</p>
            <p><b>Resposta:</b> demonstrado — mesmo histograma (distribuição) não garante proximidade (probabilidade), exceto quando o limite é constante.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> \(X_n\) independentes, com \(P(X_n=1)=1/n\) e \(P(X_n=0)=1-1/n\). Mostre que \(X_n\xrightarrow{p}0\), mas <b>não</b> converge q.c. a 0.</p>
          <details><summary>Dica</summary><p>Para a segunda parte, calcule \(P(X_m=0\ \text{para todo}\ m\in\{n,\dots,N\})\) usando a independência para formar um produto telescópico (onde quase tudo cancela) e faça \(N\to\infty\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Em probabilidade:</b> para qualquer \(\varepsilon > 0\), \(P(|X_n - 0| \ge \varepsilon) \le P(X_n = 1) = \dfrac{1}{n} \xrightarrow[n\to\infty]{} 0\). Logo \(X_n\xrightarrow{p}0\).</p>
            <p><b>Não converge q.c.:</b> para \(X_n(\omega)\) convergir a 0 (sendo valores 0 ou 1), a trajetória teria que virar 0 para sempre a partir de algum instante \(n\). Vamos calcular a chance de ela ficar zerada de \(n\) até \(N\). Pela independência:</p>
            <p>\[ P(X_m=0\ \text{para todo } n\le m\le N) = \prod_{m=n}^{N}\Bigl(1-\frac{1}{m}\Bigr) = \prod_{m=n}^{N}\frac{m-1}{m} = \frac{n-1}{n}\cdot\frac{n}{n+1}\cdot\frac{n+1}{n+2}\cdots\frac{N-1}{N} = \frac{n-1}{N} \]</p>
            <p>Fazendo \(N\to\infty\), \(\dfrac{n-1}{N}\to 0\). Isso mostra que, para qualquer \(n\) fixo, \(P(X_m=0\text{ para todo } m\ge n) = 0\). Ou seja, com probabilidade 1 sempre aparece outro 1 depois de qualquer instante \(n\): a trajetória nunca sossega em 0! (É o 2º Lema de Borel-Cantelli em ação, pois \(\sum 1/n = \infty\).)</p>
            <p><b>Resposta:</b> converge em probabilidade, mas quase certamente não converge, pois o 1 reaparece infinitas vezes.</p></details>
        </div>
      `,
    },

    // ------------------------------------------------------------------ Resumo
    {
      id: '7-resumo',
      titulo: 'Resumo do capítulo',
      html: String.raw`
        <p>Tabela-cola do capítulo 7 para revisão rápida.</p>
        <table>
          <tr><th>Tema</th><th>Fórmula / ideia</th></tr>
          <tr><td>Média amostral</td><td>\(E[\bar X_n]=\mu\); \(\mathrm{Var}(\bar X_n)=\sigma^2/n\) (desvio \(\sigma/\sqrt n\))</td></tr>
          <tr><td>Lei fraca (LGN)</td><td>\(P(|\bar X_n-\mu|\ge\varepsilon)\le\sigma^2/(n\varepsilon^2)\to0\) (via Chebyshev)</td></tr>
          <tr><td>Lei forte (LGN)</td><td>\(\bar X_n\xrightarrow{q.c.}\mu\) (com probabilidade 1, só exige \(E|X| \lt \infty\))</td></tr>
          <tr><td>TCL</td><td>\(Z_n=\dfrac{S_n-n\mu}{\sigma\sqrt n}=\dfrac{\bar X_n-\mu}{\sigma/\sqrt n}\xrightarrow{d}N(0,1)\); \(S_n\approx N(n\mu,n\sigma^2)\)</td></tr>
          <tr><td>Em distribuição</td><td>\(F_{X_n}(x)\to F_X(x)\) onde \(F_X\) é contínua (só histogramas); critério de Lévy</td></tr>
          <tr><td>Em probabilidade</td><td>\(P(|X_n-X|\ge\varepsilon)\to0\) (fração de erros por foto); provada via Markov/Chebyshev</td></tr>
          <tr><td>Em média \(r\)</td><td>\(E|X_n-X|^r\to0\) (tamanho médio do erro; controla picos raros e gigantes)</td></tr>
          <tr><td>Quase certa</td><td>\(P(\lim_{n\to\infty} X_n=X)=1\) (cada trajetória sossega); critério de Borel-Cantelli</td></tr>
          <tr><td>Implicações</td><td>q.c. ⇒ p ⇒ d; \(L^s\Rightarrow L^r\) (\(s\ge r\)) ⇒ p; d ⇒ p se o limite é constante</td></tr>
          <tr><td>Contraexemplos</td><td>p mas não \(L^1\): \(n\) com prob. \(1/n\); p e \(L^r\) mas não q.c.: máquina de escrever; q.c. mas não \(L^1\): \(n\cdot\mathbf1\{U \lt 1/n\}\); d mas não p: \(X_n=-X\)</td></tr>
          <tr><td>Binomial para Poisson</td><td>\(\mathrm{Bin}(n,\lambda/n)\xrightarrow{d}\mathrm{Poisson}(\lambda)\) (lei dos eventos raros)</td></tr>
        </table>
        <div class="sintese"><ul>
          <li>LGN: diz o destino da média (\(\mu\)). TCL: diz o formato do erro em torno de \(\mu\) (sino normal de largura \(\sigma/\sqrt n\)).</li>
          <li>Convergir tem quatro significados: distribuição (histogramas), probabilidade (fração de erros na foto), média \(r\) (erro médio), quase certa (cada trajetória individual).</li>
          <li>Mais fraca: distribuição. Mais forte em trajetórias: quase certa. Convergência em média controla picos raros e enormes.</li>
          <li>Próximo passo: usar \(\bar X_n\) e estes teoremas para estimar parâmetros desconhecidos a partir de dados reais (capítulo 8).</li>
        </ul></div>
      `,
    },
  ],
});
