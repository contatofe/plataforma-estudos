registrarCapitulo('probabilidade', {
  n: 3,
  titulo: 'Variáveis aleatórias discretas',
  objetivos: [
    'Entender uma variável aleatória como uma função que transforma resultados em números',
    'Descrever uma variável discreta pela PMF e pela CDF',
    'Reconhecer e usar as distribuições Bernoulli, binomial, geométrica, Pascal, hipergeométrica, Poisson e uniforme',
    'Calcular esperança e variância, inclusive de funções de variáveis aleatórias',
    'Verificar independência entre variáveis aleatórias',
  ],
  secoes: [
    {
      id: '3-1',
      titulo: 'O que é uma variável aleatória',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_1_random_variables.php',
      html: String.raw`
        <p>Nos capítulos 1 e 2 falamos de eventos descritos em palavras, como "sair cara", "dar par" ou "tirar um ás". Agora vamos dar um passo fundamental: transformar esses resultados em <b>números</b>. Quando você lança dois dados, quase ninguém pergunta "saiu exatamente o par (3, 5)?"; a pergunta natural é "a soma deu 8?". Você acabou de trocar um resultado bruto por um número que realmente interessa.</p>

        <p>Pense numa <b>variável aleatória</b> como uma <b>etiquetadora</b> (ou um tradutor) ligada ao experimento: o sorteio acontece, ela olha o resultado e cola uma etiqueta numérica nele. A regra da etiquetadora é sempre a mesma; o que muda de uma vez para outra é o resultado que sai do sorteio.</p>

        <div class="ideia"><p><b>Ideia central:</b> uma <b>variável aleatória</b> (random variable, RV) é uma regra fixa que associa um número real a cada resultado do experimento. Em notação matemática, escrevemos \( X:S\to\mathbb R \).</p></div>

        <p><b>Lendo em português:</b> \( X:S\to\mathbb R \) significa "a regra \( X \) pega cada resultado que está no espaço amostral \( S \) e devolve um número real (em \( \mathbb R \))". Apesar do nome enganoso, \( X \) não é nem "variável" nem "aleatória" por conta própria — é uma função comum; a aleatoriedade vem apenas de qual resultado do experimento vai acontecer.</p>

        <div class="exemplo"><h4>Exemplo: caras em 3 lançamentos</h4>
          <p>Lançamos uma moeda justa 3 vezes e definimos \( X \) = "número de caras obtidas". O espaço amostral \( S \) tem 8 sequências igualmente prováveis (C = cara, O = coroa). Nossa etiquetadora \( X \) olha cada sequência e cola nela um número de 0 a 3:</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 420 260" width="100%" role="img" aria-label="Cada sequência de 3 lançamentos leva a um valor de X de 0 a 3">
            <g stroke-width="1.6" fill="none">
              <line x1="95" y1="25" x2="270" y2="40" stroke="var(--c1)"/>
              <line x1="95" y1="55" x2="270" y2="95" stroke="var(--c2)"/>
              <line x1="95" y1="85" x2="270" y2="95" stroke="var(--c2)"/>
              <line x1="95" y1="145" x2="270" y2="95" stroke="var(--c2)"/>
              <line x1="95" y1="115" x2="270" y2="150" stroke="var(--c3)"/>
              <line x1="95" y1="175" x2="270" y2="150" stroke="var(--c3)"/>
              <line x1="95" y1="205" x2="270" y2="150" stroke="var(--c3)"/>
              <line x1="95" y1="235" x2="270" y2="205" stroke="var(--c4)"/>
            </g>
            <g fill="currentColor" font-size="14" text-anchor="end">
              <text x="88" y="30">CCC</text><text x="88" y="60">CCO</text><text x="88" y="90">COC</text><text x="88" y="120">COO</text>
              <text x="88" y="150">OCC</text><text x="88" y="180">OCO</text><text x="88" y="210">OOC</text><text x="88" y="240">OOO</text>
            </g>
            <g font-size="14" text-anchor="middle">
              <circle cx="285" cy="40" r="14" fill="var(--c1)"/><circle cx="285" cy="95" r="14" fill="var(--c2)"/>
              <circle cx="285" cy="150" r="14" fill="var(--c3)"/><circle cx="285" cy="205" r="14" fill="var(--c4)"/>
              <text x="285" y="45" fill="#fff">3</text><text x="285" y="100" fill="#fff">2</text>
              <text x="285" y="155" fill="#fff">1</text><text x="285" y="210" fill="#fff">0</text>
            </g>
            <g fill="var(--muted)" font-size="12"><text x="30" y="12">resultados (S)</text><text x="250" y="12">valores de X</text></g>
          </svg>
          <figcaption>A variável \( X \) agrupa resultados: três sequências diferentes levam à etiqueta 2.</figcaption>
        </figure>

        <p>Como cada número de \( X \) corresponde a um grupo de resultados (ou seja, a um <b>evento</b> do capítulo 1), podemos calcular probabilidades direto em cima dos valores de \( X \):</p>
        <div class="formula">\[ P(X=2)=P(\{\text{CCO},\text{COC},\text{OCC}\})=\frac38 \]</div>

        <p>De modo mais geral, para qualquer conjunto de números \( A \), escrevemos:</p>
        <div class="formula">\[ P(X\in A)=P(\{s\in S: X(s)\in A\}) \]</div>
        <p><b>Lendo em português:</b> \( P(X\in A) \) é "a probabilidade de \( X \) cair dentro do conjunto \( A \)". O lado direito diz apenas como calcular isso: junte todos os resultados \( s \) do espaço amostral \( S \) cuja etiqueta \( X(s) \) está em \( A \), e calcule a probabilidade desse evento. Por exemplo, se \( A=\{2,3\} \), somamos as probabilidades das sequências que dão 2 ou 3 caras: \( 3/8 + 1/8 = 4/8 = 1/2 \).</p>

        <div class="exemplo"><h4>Outro exemplo: soma de dois dados</h4>
          <p>Lançamos dois dados justos (36 pares igualmente prováveis) e definimos \( X \) = soma das faces. As etiquetas possíveis vão de 2 a 12:</p>
          <ul>
            <li>\( P(X=2)=1/36 \), pois só o par (1, 1) soma 2.</li>
            <li>\( P(X=7)=6/36=1/6 \), pois seis pares somam 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) e (6, 1).</li>
            <li>\( P(X\ge10) \): somamos os pares de soma 10 (3 pares), 11 (2 pares) e 12 (1 par), dando \( (3+2+1)/36=6/36=1/6 \).</li>
          </ul>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> várias variáveis aleatórias podem conviver no mesmo experimento! Nos 3 lançamentos da moeda, \( X \) = "número total de caras" e \( Y \) = "1 se o primeiro lançamento for cara, 0 se for coroa" são duas etiquetadoras diferentes olhando para os mesmos 8 resultados.</p></div>

        <div class="quiz" data-correta="2">
          <p>Dois dados são lançados e \( X \) é a soma. Qual é \( P(X=3) \)?</p>
          <ol><li>1/36</li><li>2/36</li><li>3/36</li></ol>
          <div class="explica">Só os pares (1, 2) e (2, 1) somam 3, então \( P(X=3)=2/36=1/18 \).</div>
        </div>

        <div class="sintese"><ul>
          <li>Variável aleatória \( X:S\to\mathbb R \): um tradutor fixo que cola um número em cada resultado do experimento.</li>
          <li>\( \{X=x\} \) é um evento; \( P(X=x) \) soma as probabilidades de todos os resultados que recebem a etiqueta \( x \).</li>
          <li>Um mesmo experimento pode ter várias variáveis aleatórias diferentes ao mesmo tempo.</li>
        </ul></div>
      `,
    },
    {
      id: '3-2',
      titulo: 'Variáveis discretas e a PMF',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_3_pmf.php',
      html: String.raw`
        <p>Nem todo número que medimos no mundo se comporta do mesmo jeito. Compare duas perguntas do dia a dia:</p>
        <ul>
          <li><b>Quantos e-mails você recebeu hoje?</b> Pode ser 0, 1, 2, 3... Você <i>conta</i> dando saltos. Não existe "2,7 e-mails". Isso é uma variável <b>discreta</b>.</li>
          <li><b>Quanto tempo exato o ônibus vai demorar?</b> Pode ser 4 minutos, 4,1 min, 4,137 min... Você <i>mede</i> numa régua contínua, e entre quaisquer dois valores sempre cabem infinitos outros. Isso é uma variável <b>contínua</b> (assunto do capítulo 4).</li>
        </ul>

        <p>Neste capítulo ficamos nas variáveis discretas. Para conhecer completamente uma variável discreta, bastam duas perguntas: "quais valores ela pode assumir?" e "qual a probabilidade de cada um deles?".</p>

        <div class="ideia"><p><b>Ideia central:</b> uma variável aleatória é <b>discreta</b> quando seus valores possíveis (o conjunto \( R_X \)) podem ser colocados numa lista — finita (como 1 a 6) ou infinita enumerável (como 0, 1, 2, 3, ...). Sua "carteira de identidade" é a <b>função massa de probabilidade</b> (PMF).</p></div>

        <p>Por que o nome <b>massa</b>? Imagine que você tem 1 quilo de massinha de modelar (a probabilidade total, que vale 1) e distribui essa massinha em bolinhas apoiadas em cima de cada valor possível na reta numérica. Quanto maior a bolinha em \( x \), maior a chance de \( X \) dar \( x \).</p>

        <div class="formula">\[ P_X(x)=P(X=x),\qquad x\in R_X \]</div>
        <p><b>Lendo em português:</b> repare no cuidado com as letras! \( X \) maiúsculo é o nome da variável aleatória; \( x \) minúsculo é um número específico que estamos testando (por exemplo, \( x=2 \)); o \( X \) pequenininho em \( P_X \) só avisa de qual variável é aquela tabela; e \( R_X \) (lê-se "imagem" ou "conjunto de valores de \( X \)") é a lista de todos os valores que \( X \) consegue assumir.</p>

        <p>Duas regras que toda PMF precisa respeitar (como se fossem leis da massinha):</p>
        <ul>
          <li><b>Sem massa negativa:</b> \( P_X(x)\ge0 \) para todo \( x \), e \( P_X(x)=0 \) para qualquer número fora de \( R_X \).</li>
          <li><b>O total fecha em 1:</b> \( \displaystyle\sum_{x\in R_X}P_X(x)=1 \).</li>
        </ul>
        <p><b>Lendo o somatório em português:</b> o símbolo \( \sum \) (letra grega sigma) é apenas um atalho para "some tudo". O que vem embaixo, \( x\in R_X \), diz onde começar e parar: "vá passando por cada valor possível \( x \) da lista \( R_X \) e some todas as probabilidades \( P_X(x) \)". O resultado tem que dar 1 (100%), porque algum valor da lista obrigatoriamente vai acontecer.</p>

        <p>Da mesma forma, para achar a chance de \( X \) cair num conjunto \( A \), basta somar as bolinhas de massa que estão dentro de \( A \):</p>
        <div class="formula">\[ P(X\in A)=\sum_{x\in A\cap R_X}P_X(x) \]</div>

        <div class="exemplo"><h4>Exemplo: PMF das caras em 3 lançamentos</h4>
          <p>Aqui \( R_X=\{0,1,2,3\} \). A tabela da PMF resume tudo:</p>
          <table>
            <tr><th>\( x \)</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
            <tr><td>\( P_X(x) \)</td><td>1/8</td><td>3/8</td><td>3/8</td><td>1/8</td></tr>
          </table>
          <p>Conferindo: todos os valores são \( \ge0 \) e a soma é \( \tfrac18+\tfrac38+\tfrac38+\tfrac18=1 \). Para achar \( P(X\ge2) \), somamos apenas os valores 2 e 3: \( 3/8+1/8=4/8=1/2 \).</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 420 210" width="100%" role="img" aria-label="Gráfico de barras da PMF: 1/8, 3/8, 3/8, 1/8">
            <line x1="30" y1="170" x2="400" y2="170" stroke="currentColor"/>
            <g fill="var(--c1)">
              <rect x="60" y="120" width="50" height="50"/><rect x="140" y="20" width="50" height="150"/>
              <rect x="220" y="20" width="50" height="150"/><rect x="300" y="120" width="50" height="50"/>
            </g>
            <g fill="currentColor" font-size="14" text-anchor="middle">
              <text x="85" y="190">0</text><text x="165" y="190">1</text><text x="245" y="190">2</text><text x="325" y="190">3</text>
              <text x="85" y="112">1/8</text><text x="165" y="12">3/8</text><text x="245" y="12">3/8</text><text x="325" y="112">1/8</text>
            </g>
          </svg>
          <figcaption>A altura de cada barra é a "massa" \( P_X(x) \). A soma das alturas vale 1.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: achar a constante desconhecida</h4>
          <p>Um dado viciado tem PMF proporcional à face: \( P(X=k)=c\,k \) para \( k=1,2,3,4,5,6 \). Como descobrir \( c \)?</p>
          <p>Usamos a regra de ouro de que a soma de toda PMF vale 1:</p>
          <p>\( c(1+2+3+4+5+6)=21c=1 \implies c=\dfrac{1}{21} \).</p>
          <p>Com \( c \) na mão, qualquer pergunta fica fácil: \( P(X\ge5)=P(X=5)+P(X=6)=\dfrac{5}{21}+\dfrac{6}{21}=\dfrac{11}{21} \).</p>
        </div>

        <div class="exemplo"><h4>Exemplo: infinitos valores, mas ainda discreta</h4>
          <p>Seja \( P_X(k)=(1/2)^k \) para \( k=1,2,3,\dots \) (sem parar nunca!). Mesmo com infinitos valores, conseguimos colocá-los em fila (1º, 2º, 3º...) e a soma fecha em 1: \( \tfrac12+\tfrac14+\tfrac18+\cdots=1 \). Portanto é uma variável <b>discreta</b> válida.</p>
        </div>

        <p>Uma primeira PMF clássica e muito simples é a <b>uniforme discreta</b>: todos os inteiros de \( a \) até \( b \) têm exatamente a mesma chance, \( \dfrac{1}{b-a+1} \) (repare no \( +1 \) para contar as duas pontas!). O dado justo é a uniforme discreta com \( a=1 \) e \( b=6 \), onde cada face tem chance \( 1/6 \).</p>
        <div class="viz" data-viz="discreta" data-params='{"dist":"uniforme","valores":{"a":1,"b":6}}'></div>

        <div class="quiz" data-correta="3">
          <p>Qual das tabelas pode ser uma PMF para os valores 1, 2, 3?</p>
          <ol><li>0,5 ; 0,4 ; 0,3</li><li>0,6 ; 0,6 ; −0,2</li><li>0,2 ; 0,5 ; 0,3</li></ol>
          <div class="explica">A 1 soma 1,2 (passa de 1). A 2 tem probabilidade negativa (−0,2). Só a 3 tem todos os valores maiores ou iguais a zero e soma exatamente 1.</div>
        </div>

        <div class="sintese"><ul>
          <li>Discreta = valores contáveis (dão saltos, lista finita ou enumerável); contínua = valores medidos sem saltos.</li>
          <li>PMF \( P_X(x)=P(X=x) \): distribui 1 unidade de "massa" entre os valores de \( R_X \), sempre \( \ge0 \) e somando 1.</li>
          <li>\( P(X\in A) \) é obtida somando a PMF sobre todos os valores possíveis que pertencem a \( A \).</li>
        </ul></div>
      `,
    },
    {
      id: '3-3',
      titulo: 'Variáveis aleatórias independentes',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_4_independent_random_var.php',
      html: String.raw`
        <p>Você lança um dado azul e um dado vermelho. Se eu te contar que o dado azul caiu em 6, isso muda alguma coisa nas chances do dado vermelho? Não! Mas e se eu olhar para o dado azul e para a <b>soma dos dois dados</b>? Agora saber que o azul deu 6 muda tudo: a soma não pode mais ser 2, 3, 4, 5 ou 6!</p>

        <div class="ideia"><p><b>Ideia central:</b> duas variáveis aleatórias são <b>independentes</b> quando saber o valor de uma não traz nenhuma informação nova sobre a outra. Na matemática, isso quer dizer que a probabilidade conjunta "fatora" (vira um produto).</p></div>

        <div class="formula">\[ X\text{ e }Y\text{ independentes}\iff P(X=x,\,Y=y)=P(X=x)\,P(Y=y)\ \ \text{para todos }x,y \]</div>
        <p><b>Lendo em português:</b> a vírgula dentro dos parênteses significa "<b>e</b>". A fórmula diz: "a chance de \( X \) valer \( x \) <b>e</b> \( Y \) valer \( y \) ao mesmo tempo é igual a multiplicar a chance de \( X=x \) pela chance de \( Y=y \) — e essa conta precisa bater para <b>todas</b> as combinações possíveis de \( x \) e \( y \)".</p>

        <p>Quando temos várias variáveis \( X_1,\dots,X_n \), a ideia é a mesma: \( P(X_1=x_1,\dots,X_n=x_n)=\prod_{i=1}^n P(X_i=x_i) \). (Lendo o símbolo \( \prod \): é o "primo" do somatório \( \sum \), só que em vez de somar os termos, ele <b>multiplica</b> todos eles.)</p>

        <div class="exemplo"><h4>Exemplo: independentes (dois dados)</h4>
          <p>\( X \) = face do dado azul, \( Y \) = face do dado vermelho. Para qualquer par \( (x,y) \), a chance conjunta é \( P(X=x,\,Y=y)=1/36 \). Como \( P(X=x)=1/6 \) e \( P(Y=y)=1/6 \), temos \( 1/36 = \tfrac16\cdot\tfrac16 \) em todas as 36 casas da tabela. Logo são independentes.</p>
        </div>

        <div class="exemplo"><h4>Exemplo: dependentes — o que significa "fatorar" na tabela?</h4>
          <p>Lançamos duas moedas justas. Seja \( X=1 \) se a primeira der cara (0 se coroa) e \( Z \) = número total de caras nos dois lançamentos. A tabela abaixo mostra a probabilidade conjunta \( P(X=x,\,Z=z) \) em cada casa e os totais (probabilidades individuais, chamadas <i>marginais</i>) nas bordas:</p>
          <table>
            <tr><th></th><th>\( Z=0 \)</th><th>\( Z=1 \)</th><th>\( Z=2 \)</th><th>total da linha</th></tr>
            <tr><td>\( X=0 \)</td><td>1/4</td><td>1/4</td><td>0</td><td>1/2</td></tr>
            <tr><td>\( X=1 \)</td><td>0</td><td>1/4</td><td>1/4</td><td>1/2</td></tr>
            <tr><td><b>total da coluna</b></td><td><b>1/4</b></td><td><b>1/2</b></td><td><b>1/4</b></td><td><b>1</b></td></tr>
          </table>
          <p><b>Veja o significado visual de "fatorar":</b></p>
          <ol>
            <li>Olhe a linha geral de totais lá embaixo: as chances de \( Z=0, 1, 2 \) são \( 1/4,\ 1/2,\ 1/4 \) (ou seja, proporção <b>25% – 50% – 25%</b>).</li>
            <li>Se \( X \) e \( Z \) fossem independentes, dentro da linha \( X=0 \) as proporções teriam que ser <b>exatamente as mesmas</b> (25% – 50% – 25% da metade, o que daria \( 1/8,\ 2/8,\ 1/8 \)).</li>
            <li>Mas olhe o que realmente está na linha \( X=0 \): \( 1/4,\ 1/4,\ 0 \) (proporção <b>50% – 50% – 0%</b>)! A proporção dentro da linha não bate com a proporção geral.</li>
          </ol>
          <p>Pela fórmula, basta testar uma casa: \( P(X=0,\,Z=0)=1/4 \), mas \( P(X=0)\,P(Z=0)=\tfrac12\cdot\tfrac14=\tfrac18\ne\tfrac14 \). Logo \( X \) e \( Z \) são <b>dependentes</b> — e faz todo sentido: se a primeira moeda deu cara (\( X=1 \)), é impossível o total de caras ser zero (\( Z=0 \))!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> para provar que duas variáveis são <b>independentes</b>, a fatoração precisa bater em <b>todas</b> as casas da tabela. Para provar que são <b>dependentes</b>, basta achar <b>uma única casa</b> que falhe! Dica rápida: procure uma casa que vale 0 cuja linha e coluna têm totais positivos — ela entrega a dependência na hora.</p></div>

        <p>Por que isso importa tanto? Quando repetimos o mesmo experimento sem que uma tentativa atrapalhe a outra (como vários lançamentos de moeda ou peças fabricadas numa linha estável), obtemos variáveis independentes e com a mesma distribuição. Os estatísticos chamam isso de variáveis <b>i.i.d.</b> (<i>independentes e identicamente distribuídas</i>) — é a base das distribuições que vamos aprender agora.</p>

        <div class="quiz" data-correta="2">
          <p>\( X \) e \( Y \) são independentes, com \( P(X=1)=0{,}3 \) e \( P(Y=1)=0{,}5 \). Quanto vale \( P(X=1,\,Y=1) \)?</p>
          <ol><li>0,8</li><li>0,15</li><li>0,2</li></ol>
          <div class="explica">Como são independentes, a probabilidade conjunta é o produto das individuais: \( 0{,}3\cdot0{,}5=0{,}15 \). Somar (0,8) seria para "ou" de eventos disjuntos, que não é o caso.</div>
        </div>

        <div class="sintese"><ul>
          <li>Independência: \( P(X=x,\,Y=y)=P(X=x)\,P(Y=y) \) em todas as casas — a proporção dentro de cada linha é igual à proporção geral.</li>
          <li>Basta um único par falhar para provar dependência.</li>
          <li>Repetições idênticas e isoladas geram variáveis <b>i.i.d.</b></li>
        </ul></div>
      `,
    },
    {
      id: '3-4',
      titulo: 'Bernoulli e binomial',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_5_special_discrete_distr.php',
      html: String.raw`
        <p>Imagine uma prova com 5 questões de múltipla escolha, cada uma com 4 alternativas. Você não estudou nada e resolve chutar todas. Qual a probabilidade de acertar pelo menos 3? Em vez de desenhar uma árvore gigante, vamos reconhecer um padrão que aparece o tempo inteiro.</p>

        <div class="ideia"><p><b>Ideia central:</b> tudo começa com um bloquinho bem simples — uma única tentativa com apenas dois resultados possíveis ("sucesso" ou "fracasso"). Quando repetimos esse bloquinho \( n \) vezes de forma independente e contamos o total de sucessos, nasce a <b>binomial</b>.</p></div>

        <h3>Bernoulli(p): uma única tentativa</h3>
        <p><b>Use quando...</b> existe apenas <b>uma tentativa</b> com dois desfechos possíveis: aconteceu (vale 1) ou não aconteceu (vale 0).</p>
        <p>Definimos \( X=1 \) com probabilidade \( p \) ("sucesso") e \( X=0 \) com probabilidade \( 1-p \) ("fracasso"). Escrevemos \( X\sim\text{Bernoulli}(p) \) — o símbolo \( \sim \) se lê <i>"segue a distribuição"</i>. Ela funciona como um interruptor liga/desliga (também chamada de <b>variável indicadora</b>).</p>

        <h3>Binomial(n, p): contar sucessos em n tentativas</h3>
        <p><b>Use quando...</b> você faz um número <b>fixo</b> \( n \) de tentativas independentes, todas com a mesma chance \( p \) de sucesso, e quer saber <b>quantos sucessos</b> aconteceram no total.</p>

        <p>Antes da fórmula geral, veja um caso pequenininho. Suponha que você chuta apenas <b>3 questões</b> (chance de acerto \( p=1/4 \), erro \( 3/4 \)) e quer a chance de acertar exatamente <b>2</b> (S = sucesso, F = fracasso). Quais sequências servem?</p>
        <ul>
          <li><code>SSF</code> tem probabilidade \( \tfrac14\cdot\tfrac14\cdot\tfrac34 = (\tfrac14)^2(\tfrac34)^1 \).</li>
          <li><code>SFS</code> tem probabilidade \( \tfrac14\cdot\tfrac34\cdot\tfrac14 = (\tfrac14)^2(\tfrac34)^1 \).</li>
          <li><code>FSS</code> tem probabilidade \( \tfrac34\cdot\tfrac14\cdot\tfrac14 = (\tfrac14)^2(\tfrac34)^1 \).</li>
        </ul>
        <p>Repare no padrão: todas as sequências têm a <b>mesma</b> probabilidade \( (\tfrac14)^2(\tfrac34)^1 \), e o número de sequências é \( \binom32=3 \) (os jeitos de escolher em quais 2 das 3 posições caem os acertos). Então basta multiplicar! Generalizando para \( n \) tentativas e \( k \) sucessos:</p>

        <div class="formula">\[ P_X(k)=\binom nk p^k(1-p)^{n-k},\qquad k=0,1,\dots,n \]</div>
        <p><b>Lendo em português, peça por peça:</b></p>
        <ul>
          <li>\( \binom nk \) ("\( n \) escolhe \( k \)", do capítulo 2): de quantas ordens diferentes podem aparecer \( k \) sucessos dentro das \( n \) tentativas.</li>
          <li>\( p^k \): probabilidade de acontecerem os \( k \) sucessos.</li>
          <li>\( (1-p)^{n-k} \): probabilidade de todas as outras \( n-k \) tentativas serem fracassos.</li>
        </ul>

        <div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":10,"p":0.3}}'></div>
        <p>Brinque com \( n \) e \( p \) acima: com \( p=0{,}5 \) o gráfico é perfeitamente simétrico; quando \( p \) é pequeno, as barras se amontoam perto do zero.</p>

        <div class="exemplo"><h4>Exemplo: o teste de 5 questões chutadas</h4>
          <p>Temos \( n=5 \) questões independentes e \( p=1/4 \) de acertar cada uma, logo \( X\sim\text{Binomial}(5,\tfrac14) \). Queremos "pelo menos 3 acertos", isto é, \( P(X\ge3)=P(X=3)+P(X=4)+P(X=5) \):</p>
          <ul>
            <li>\( P(X=3)=\binom53(\tfrac14)^3(\tfrac34)^2 = 10\cdot\dfrac{1}{64}\cdot\dfrac{9}{16} = \dfrac{90}{1024} \).</li>
            <li>\( P(X=4)=\binom54(\tfrac14)^4(\tfrac34)^1 = 5\cdot\dfrac{1}{256}\cdot\dfrac{3}{4} = \dfrac{15}{1024} \).</li>
            <li>\( P(X=5)=\binom55(\tfrac14)^5(\tfrac34)^0 = 1\cdot\dfrac{1}{1024} = \dfrac{1}{1024} \).</li>
          </ul>
          <p><b>Resposta:</b> \( P(X\ge3)=\dfrac{90+15+1}{1024}=\dfrac{106}{1024}\approx0{,}104 \). Chutando tudo, você tem só cerca de 10% de chance de acertar 3 ou mais!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> a binomial exige que as tentativas sejam <b>independentes</b> (mesmo \( p \) sempre). Se você sorteia cartas de um baralho ou peças de uma caixa pequena <b>sem devolver</b>, a chance muda a cada retirada e a binomial não vale — o modelo certo é a <b>hipergeométrica</b> (seção 3-6). Só quando a população é gigantesca é que tirar sem devolver dá quase na mesma.</p></div>

        <pre class="python">import numpy as np
from math import comb
n, p = 5, 0.25
exato = sum(comb(n, k) * p**k * (1-p)**(n-k) for k in range(3, n+1))
sim = np.mean(np.random.binomial(n, p, size=200000) >= 3)
print("exato:", round(exato, 4), " simulação:", round(sim, 4))</pre>

        <div class="quiz" data-correta="2">
          <p>Uma moeda justa é lançada 6 vezes. Qual a probabilidade de exatamente 4 caras?</p>
          <ol><li>4/6</li><li>15/64</li><li>1/16</li></ol>
          <div class="explica">É Binomial(6, 1/2): \( \binom64(\tfrac12)^4(\tfrac12)^2 = 15\cdot\tfrac{1}{64} = 15/64\approx0{,}234 \). A opção 1 confunde a fração de caras com probabilidade.</div>
        </div>

        <div class="sintese"><ul>
          <li>Bernoulli(\( p \)): 1 tentativa sim/não, vale 1 com chance \( p \) e 0 com chance \( 1-p \).</li>
          <li>Binomial(\( n,p \)): conta quantos sucessos saem em \( n \) tentativas independentes.</li>
          <li>\( P(X=k)=\binom nk p^k(1-p)^{n-k} \): "quantas ordens possíveis" × "probabilidade de cada ordem".</li>
        </ul></div>
      `,
    },
    {
      id: '3-5',
      titulo: 'Geométrica e Pascal: esperando o sucesso',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_5_special_discrete_distr.php',
      html: String.raw`
        <p>Você precisa tirar um 6 no dado para começar um jogo de tabuleiro. Quantos lançamentos vai levar? Pode sair logo no 1º, no 2º, ou demorar 15 tentativas. Agora vamos virar a chave em relação à binomial: em vez de fixar quantas vezes jogamos, vamos jogar <b>até conseguir</b> o que queremos.</p>

        <div class="ideia"><p><b>Ideia central:</b> continuamos com tentativas independentes de mesma probabilidade \( p \). Enquanto a binomial fixa o número de tentativas e conta sucessos, aqui fixamos a <b>meta de sucessos</b> e contamos <b>quantas tentativas</b> foram necessárias até alcançá-la.</p></div>

        <h3>Geométrica(p): esperando o 1º sucesso</h3>
        <p><b>Use quando...</b> você repete tentativas independentes até aparecer o <b>primeiro sucesso</b>, e \( X \) conta em qual tentativa ele aconteceu (1, 2, 3, ...).</p>

        <p>Veja num exemplo pequeno antes da fórmula: qual a chance de o primeiro 6 no dado (\( p=1/6 \)) sair exatamente no <b>3º lançamento</b>? Só existe uma história possível: falhou no 1º (\( 5/6 \)), falhou no 2º (\( 5/6 \)) e acertou no 3º (\( 1/6 \)). Multiplicando pela independência: \( (\tfrac56)^2\cdot\tfrac16 \).</p>

        <p>Para acontecer na tentativa \( k \), as primeiras \( k-1 \) precisam falhar e a \( k \)-ésima precisa acertar:</p>
        <div class="formula">\[ P_X(k)=(1-p)^{k-1}\,p,\qquad k=1,2,3,\dots \]</div>
        <p><b>Lendo em português:</b> \( (1-p)^{k-1} \) são os \( k-1 \) fracassos seguidos no começo, e o \( p \) no final é o primeiro sucesso chegando exatamente na tentativa \( k \).</p>

        <p>E um atalho muito útil: qual a chance de precisar de <b>mais</b> de \( k \) tentativas? Isso só acontece se todas as \( k \) primeiras falharem, então \( P(X>k)=(1-p)^k \).</p>

        <div class="viz" data-viz="discreta" data-params='{"dist":"geometrica","valores":{"p":0.3}}'></div>

        <div class="exemplo"><h4>Exemplo: esperando o primeiro 6</h4>
          <p>Com um dado justo, \( p=1/6 \) e \( 1-p=5/6 \):</p>
          <ul>
            <li>Primeiro 6 exatamente no 3º lançamento: \( P(X=3)=(5/6)^2\cdot\tfrac16=\dfrac{25}{216}\approx0{,}116 \).</li>
            <li>Precisar de mais de 3 lançamentos (nenhum 6 nos 3 primeiros): \( P(X>3)=(5/6)^3=\dfrac{125}{216}\approx0{,}579 \).</li>
          </ul>
        </div>

        <div class="atencao"><p><b>O dado não tem memória!</b> A geométrica possui a propriedade da <b>falta de memória</b>: se você já lançou o dado 10 vezes seguidas e não saiu nenhum 6, a chance de ainda precisar esperar mais 3 lançamentos continua sendo exatamente \( (5/6)^3 \) — igualzinha à de quem acabou de pegar o dado na mão. Os fracassos passados não "acumulam sorte" para a próxima jogada.</p></div>

        <h3>Pascal(m, p): esperando o m-ésimo sucesso</h3>
        <p><b>Use quando...</b> você repete tentativas independentes até alcançar o <b>\( m \)-ésimo sucesso</b> (por exemplo, a 3ª cara ou a 2ª venda), e \( X \) conta o total de tentativas até lá. (Também é chamada de <i>binomial negativa</i>; quando \( m=1 \), vira a geométrica.)</p>

        <p>Vamos ver num exemplo pequeno antes de generalizar: queremos que a <b>3ª cara</b> saia exatamente no <b>5º lançamento</b> de uma moeda. O que precisa acontecer?</p>
        <ol>
          <li>O 5º lançamento <b>obrigatoriamente</b> tem que ser cara (é ele que completa a meta!).</li>
          <li>Nos 4 lançamentos anteriores, precisam ter saído exatamente <b>2 caras</b> e 2 coroas, em qualquer ordem. De quantos jeitos podemos escolher onde ficam essas 2 caras? \( \binom42=6 \) jeitos.</li>
          <li>Cada uma dessas 6 sequências tem 3 caras e 2 coroas ao todo, logo probabilidade \( p^3(1-p)^2 \).</li>
        </ol>
        <p>Multiplicando: \( \binom42 p^3(1-p)^2 \). Trocando 5 por \( k \) e 3 por \( m \), chegamos na fórmula geral:</p>

        <div class="formula">\[ P_X(k)=\binom{k-1}{m-1}p^m(1-p)^{k-m},\qquad k=m,m+1,\dots \]</div>
        <p><b>Lendo em português:</b> por que aparece \( k-1 \) e \( m-1 \) no binômio? Porque a última tentativa (a \( k \)-ésima) já está reservada para o \( m \)-ésimo sucesso! Só precisamos escolher em quais posições das \( k-1 \) tentativas anteriores caíram os outros \( m-1 \) sucessos. Depois multiplicamos por \( p^m \) (os \( m \) sucessos) e \( (1-p)^{k-m} \) (os \( k-m \) fracassos).</p>

        <div class="viz" data-viz="discreta" data-params='{"dist":"pascal","valores":{"m":3,"p":0.4}}'></div>

        <div class="exemplo"><h4>Exemplo: a terceira cara na moeda justa</h4>
          <p>Moeda justa (\( p=1/2 \)), queremos a 3ª cara (\( m=3 \)) exatamente no 5º lançamento (\( k=5 \)):</p>
          <p>\( P(X=5)=\binom{5-1}{3-1}(\tfrac12)^3(\tfrac12)^{5-3}=\binom42(\tfrac12)^5=\dfrac{6}{32}=\dfrac{3}{16}=0{,}1875 \).</p>
        </div>

        <div class="quiz" data-correta="3">
          <p>Um jogador acerta cada cobrança com probabilidade 0,8. Qual a probabilidade de errar pela primeira vez só na 3ª cobrança?</p>
          <ol><li>0,8 · 0,2 · 0,2</li><li>0,2 · 0,2 · 0,8</li><li>0,8 · 0,8 · 0,2</li></ol>
          <div class="explica">Aqui o "sucesso" que estamos esperando é errar (\( p=0{,}2 \)). Para o 1º erro acontecer na 3ª cobrança, ele acerta as duas primeiras (0,8 cada) e erra a terceira (0,2): \( 0{,}8\cdot0{,}8\cdot0{,}2=0{,}128 \).</div>
        </div>

        <div class="sintese"><ul>
          <li>Geométrica(\( p \)): tentativas até o 1º sucesso; \( P(k)=(1-p)^{k-1}p \) e \( P(X>k)=(1-p)^k \). Não tem memória!</li>
          <li>Pascal(\( m,p \)): tentativas até o \( m \)-ésimo sucesso; \( \binom{k-1}{m-1}p^m(1-p)^{k-m} \).</li>
          <li>"Sucesso" é apenas o nome do evento que você está esperando — pode ser até um erro ou defeito.</li>
        </ul></div>
      `,
    },
    {
      id: '3-6',
      titulo: 'Hipergeométrica e Poisson',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_5_special_discrete_distr.php',
      html: String.raw`
        <p>Agora dois cenários bem diferentes do dia a dia. Primeiro: uma caixa tem 10 peças, sendo 4 defeituosas; você pega 3 de uma vez <b>sem devolver</b> — quantas defeituosas vêm na sua mão? Segundo: quantas ligações um telefone de emergência recebe por minuto? Para cada um deles existe uma distribuição sob medida.</p>

        <h3>Hipergeométrica(b, r, k): sorteio sem reposição</h3>
        <p><b>Use quando...</b> você retira \( k \) itens <b>sem reposição</b> de uma população pequena que tem dois tipos de itens (por exemplo, bolas azuis e vermelhas, ou peças defeituosas e boas) e conta quantos saíram do primeiro tipo.</p>

        <div class="ideia"><p><b>Ideia central:</b> numa urna com \( b \) bolas azuis e \( r \) vermelhas, cada bola retirada muda a composição da urna para a próxima. Como as retiradas <b>não são independentes</b>, não dá para usar a binomial — usamos contagem direta de grupos (capítulo 2).</p></div>

        <p>Veja num exemplo pequeno antes da fórmula: numa urna com <b>6 azuis</b> e <b>4 vermelhas</b> (10 bolas ao todo), sorteamos <b>3</b> sem devolver. Qual a chance de saírem exatamente <b>2 azuis</b> (e, portanto, 1 vermelha)?</p>
        <ul>
          <li>Total de trios possíveis dentre as 10 bolas: \( \binom{10}{3}=120 \).</li>
          <li>Jeitos de escolher 2 azuis entre as 6 disponíveis: \( \binom62=15 \).</li>
          <li>Jeitos de escolher 1 vermelha entre as 4 disponíveis: \( \binom41=4 \).</li>
          <li>Casos favoráveis: \( 15\cdot4=60 \). Logo, a probabilidade é \( \dfrac{60}{120}=\dfrac12 \).</li>
        </ul>

        <p>Trocando os números pelas letras \( b, r, k \) e \( x \), temos a fórmula geral:</p>
        <div class="formula">\[ P_X(x)=\frac{\binom bx\binom r{k-x}}{\binom{b+r}{k}} \]</div>
        <p><b>Lendo em português:</b> embaixo está o total de grupos de \( k \) itens escolhidos dentre todos os \( b+r \) itens da urna; em cima multiplicamos "de quantos jeitos escolho \( x \) azuis entre as \( b \)" por "de quantos jeitos escolho as \( k-x \) vermelhas restantes entre as \( r \)".</p>

        <div class="viz" data-viz="discreta" data-params='{"dist":"hipergeometrica","valores":{"b":6,"r":4,"k":3}}'></div>

        <div class="exemplo"><h4>Exemplo: revisão rápida da urna</h4>
          <p>Na mesma urna (\( b=6 \) azuis, \( r=4 \) vermelhas, \( k=3 \) retiradas), qual a chance de saírem <b>todas azuis</b> (\( x=3 \))? \( P(X=3)=\dfrac{\binom63\binom40}{\binom{10}3}=\dfrac{20\cdot1}{120}=\dfrac16 \).</p>
        </div>

        <h3>Poisson(λ): contagem de eventos num intervalo</h3>
        <p><b>Use quando...</b> você conta <b>quantas vezes</b> um evento aleatório ocorre num intervalo fixo de tempo ou espaço (ligações por minuto, e-mails por hora, buracos por quilômetro), sabendo apenas a <b>taxa média \( \lambda \)</b> — sem um limite máximo \( n \).</p>

        <div class="ideia"><p><b>Ideia central:</b> se eventos acontecem ao acaso e de forma independente ao longo do tempo (ou espaço) a uma taxa média \( \lambda \) por intervalo, o número \( X \) de ocorrências pode ser 0, 1, 2, 3, ... sem teto superior, seguindo a distribuição de Poisson.</p></div>

        <div class="formula">\[ P_X(k)=\frac{e^{-\lambda}\lambda^k}{k!},\qquad k=0,1,2,\dots \]</div>
        <p><b>Lendo em português:</b> \( \lambda \) (letra grega "lambda") é o número médio de eventos no intervalo que você escolheu; \( k \) é a quantidade exata que você quer testar; \( k! \) é o fatorial de \( k \) (lembrando que \( 0!=1 \)); e \( e\approx2{,}71828 \) é o número de Euler — o fator \( e^{-\lambda} \) está ali justamente para garantir que a soma de todas as probabilidades dê 1.</p>

        <div class="viz" data-viz="discreta" data-params='{"dist":"poisson","valores":{"lambda":3}}'></div>

        <div class="exemplo"><h4>Exemplo: ligações na central</h4>
          <p>Uma central recebe em média \( \lambda=3 \) ligações por minuto.</p>
          <ul>
            <li><b>Nenhuma ligação</b> (\( k=0 \)): \( P(X=0)=\dfrac{e^{-3}\cdot 3^0}{0!}=e^{-3}\approx0{,}0498 \) (cerca de 5%).</li>
            <li><b>Exatamente 2 ligações</b> (\( k=2 \)): \( P(X=2)=\dfrac{e^{-3}\cdot 3^2}{2!}=e^{-3}\cdot\dfrac{9}{2}\approx0{,}224 \).</li>
            <li><b>Pelo menos 1 ligação</b> (\( X\ge1 \)): use o complementar! \( P(X\ge1)=1-P(X=0)=1-e^{-3}\approx0{,}950 \).</li>
          </ul>
        </div>

        <p><b>A ponte mágica com a binomial:</b> imagine uma Binomial(\( n,p \)) com muitas tentativas (\( n \) grande) e chance minúscula em cada uma (\( p \) pequeno), como 100 peças cada uma com 2% de chance de defeito. A média de defeitos é \( \lambda=np=100\cdot0{,}02=2 \). Nesse regime de "muitas chances de algo raro acontecer", a Binomial(\( n,p \)) fica praticamente idêntica à Poisson(\( \lambda=np \))! Veja para \( k=1 \): Binomial dá \( 100\cdot0{,}02\cdot0{,}98^{99}\approx0{,}2707 \); Poisson(2) dá \( 2e^{-2}\approx0{,}2707 \).</p>

        <pre class="python">from math import comb, exp, factorial
n, p = 100, 0.02
lam = n * p
for k in range(5):
    b = comb(n, k) * p**k * (1-p)**(n-k)
    po = exp(-lam) * lam**k / factorial(k)
    print(k, round(b, 4), round(po, 4))</pre>

        <h3>Mapa: qual distribuição usar?</h3>
        <table>
          <tr><th>Situação</th><th>Distribuição</th><th>Pergunta típica / Dica para reconhecer</th></tr>
          <tr><td>Uma tentativa sim/não</td><td>Bernoulli(\( p \))</td><td>"Deu certo nessa única vez?" (só 0 ou 1)</td></tr>
          <tr><td>Sucessos em \( n \) tentativas independentes</td><td>Binomial(\( n,p \))</td><td>"Quantos acertos em \( n \) tentativas?" (\( n \) fixo, chance \( p \) constante)</td></tr>
          <tr><td>Tentativas até o 1º sucesso</td><td>Geométrica(\( p \))</td><td>"Quantas vezes até conseguir pela 1ª vez?" (para no 1º sucesso)</td></tr>
          <tr><td>Tentativas até o \( m \)-ésimo sucesso</td><td>Pascal(\( m,p \))</td><td>"Quantas vezes até conseguir \( m \) sucessos?" (para no \( m \)-ésimo)</td></tr>
          <tr><td>Sucessos em \( k \) retiradas <b>sem reposição</b></td><td>Hipergeométrica(\( b,r,k \))</td><td>"Quantos especiais saíram da urna/baralho?" (população pequena, sem devolver)</td></tr>
          <tr><td>Contagem de eventos num intervalo</td><td>Poisson(\( \lambda \))</td><td>"Quantas vezes ocorreu nessa hora/metro?" (só sabemos a média \( \lambda \), sem teto \( n \))</td></tr>
          <tr><td>Todos os valores igualmente prováveis</td><td>Uniforme discreta(\( a,b \))</td><td>"Qualquer número entre \( a \) e \( b \) tem a mesma chance?" (dado justo, rifa)</td></tr>
        </table>

        <div class="quiz" data-correta="1">
          <p>Em um baralho de 52 cartas, você saca 5 sem repor e conta quantos ases saíram. Que distribuição modela isso?</p>
          <ol><li>Hipergeométrica</li><li>Binomial</li><li>Poisson</li></ol>
          <div class="explica">Sorteio sem reposição de uma população pequena: hipergeométrica (\( b=4 \) ases, \( r=48 \) outras cartas, \( k=5 \)). A binomial só serviria se você devolvesse cada carta e embaralhasse antes da próxima.</div>
        </div>

        <div class="sintese"><ul>
          <li>Hipergeométrica: \( \binom bx\binom r{k-x}\big/\binom{b+r}k \); sorteio sem reposição de urna pequena.</li>
          <li>Poisson: \( e^{-\lambda}\lambda^k/k! \); conta eventos raros num intervalo com média \( \lambda \).</li>
          <li>Quando \( n \) é grande e \( p \) é pequeno, Binomial(\( n,p \)) \( \approx \) Poisson(\( np \)).</li>
        </ul></div>
      `,
    },
    {
      id: '3-7',
      titulo: 'Função de distribuição acumulada (CDF)',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_2_1_cdf.php',
      html: String.raw`
        <p>Em muitos problemas você não quer saber a chance de tirar <i>exatamente</i> 4 no dado, e sim "qual a chance de tirar <b>no máximo</b> 4?". Em vez de ficar somando barrinhas da PMF toda hora, podemos guardar todas essas somas acumuladas numa única função.</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>função de distribuição acumulada</b> (cumulative distribution function, CDF) vai somando a probabilidade da esquerda para a direita. Pense na diferença assim: \( P(X=x) \) é a altura de <b>um único degrau</b>; já \( F_X(x)=P(X\le x) \) é a <b>altura total acumulada da escada</b> até o ponto \( x \).</p></div>

        <div class="formula">\[ F_X(x)=P(X\le x)=\sum_{t\le x}P_X(t) \]</div>
        <p><b>Lendo em português:</b> \( F_X(x) \) responde "qual a probabilidade de \( X \) ser menor <b>ou igual</b> a \( x \)?". Para calculá-la, some todas as massas \( P_X(t) \) dos valores \( t \) que estão à esquerda de \( x \), incluindo o próprio \( x \).</p>

        <p>Para qualquer variável discreta, o gráfico da CDF parece uma <b>escada</b>: anda reto (pois não há probabilidade nova no meio do caminho) e dá um salto vertical exatamente nos valores possíveis de \( X \). O tamanho do salto em \( x \) é exatamente \( P_X(x) \).</p>

        <div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":3,"p":0.5},"cdf":true}'></div>

        <div class="exemplo"><h4>Exemplo: caras em 3 lançamentos (PMF vs CDF)</h4>
          <p>Compare cada degrau (\( P_X \)) com a altura acumulada da escada (\( F_X \)):</p>
          <table>
            <tr><th>\( x \)</th><th>&lt; 0</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
            <tr><td>PMF \( P_X(x) \) (o degrau)</td><td>0</td><td>1/8</td><td>3/8</td><td>3/8</td><td>1/8</td></tr>
            <tr><td>CDF \( F_X(x) \) (altura acumulada)</td><td>0</td><td>1/8</td><td>4/8 = 1/2</td><td>7/8</td><td>8/8 = 1</td></tr>
          </table>
          <p>Entre um inteiro e outro a escada fica parada: por exemplo, \( F_X(1{,}7)=P(X\le1{,}7)=P(X\le1)=1/2 \), porque não existe nenhum valor possível entre 1 e 1,7.</p>
          <p><b>Por que \( P(X\ge2)=1-F_X(1) \) (e NÃO \( 1-F_X(2) \))?</b></p>
          <p>Olhe para os valores possíveis \( \{0, 1, 2, 3\} \). Queremos \( X\ge2 \), ou seja, ficar com \( \{2, 3\} \). O que precisa ser jogado fora? Apenas \( \{0, 1\} \), isto é, \( X\le1 \)! Se subtraíssemos \( F_X(2) \), jogaríamos fora o 2 também e sobraria só o 3. Confira nos números:</p>
          <ul>
            <li>Somando direto pela PMF: \( P(X\ge2)=P(X=2)+P(X=3)=\tfrac38+\tfrac18=\tfrac48=\tfrac12 \).</li>
            <li>Pela CDF (complementar): \( 1-F_X(1)=1-\tfrac12=\tfrac12 \). Bate certinho!</li>
          </ul>
          <p>E para um intervalo como \( P(1 \lt X\le3) \): pegamos tudo até 3 (\( F_X(3)=1 \)) e tiramos tudo até 1 (\( F_X(1)=1/2 \)), restando \( 1-\tfrac12=\tfrac12 \).</p>
        </div>

        <h3>Propriedades da CDF</h3>
        <ul>
          <li><b>Só sobe (nunca desce):</b> começa em 0 (bem à esquerda) e termina em 1 (bem à direita).</li>
          <li><b>Contínua pela direita:</b> exatamente no ponto do salto, o valor da escada é o <b>patamar de cima</b> (porque \( F_X(x)=P(X\le x) \) inclui o próprio \( x \)).</li>
          <li><b>Intervalos:</b> \( P(a \lt X\le b)=F_X(b)-F_X(a) \) ("tudo até \( b \), menos tudo até \( a \)").</li>
          <li><b>Recuperar a PMF a partir da CDF:</b> \( P_X(x)=F_X(x)-F_X(x^-) \).</li>
        </ul>
        <p><b>Lendo \( F_X(x^-) \) em português:</b> o sinalzinho de menos em cima do \( x \) (\( x^- \)) significa "um tiquinho antes de \( x \)", ou seja, a altura da escada imediatamente <i>antes</i> do degrau em \( x \). Então \( F_X(x)-F_X(x^-) \) é apenas "altura depois do salto menos altura antes do salto" — o tamanho exato do degrau!</p>

        <div class="atencao"><p><b>Pegadinha clássica:</b> preste muita atenção na diferença entre \( \le \) e \( \lt \)! Para variáveis discretas, incluir ou não a ponta muda o resultado por \( P(X=x) \). Sempre pergunte mentalmente: "quais inteiros entram nessa conta?" antes de substituir na CDF.</p></div>

        <div class="quiz" data-correta="2">
          <p>Para um dado justo, qual é \( F_X(4{,}5) \)?</p>
          <ol><li>4,5/6</li><li>4/6</li><li>5/6</li></ol>
          <div class="explica">\( F_X(4{,}5)=P(X\le4{,}5) \). Entre as faces possíveis do dado (1, 2, 3, 4, 5, 6), apenas 1, 2, 3 e 4 são menores ou iguais a 4,5. Logo \( F_X(4{,}5)=4/6 \).</div>
        </div>

        <div class="sintese"><ul>
          <li>\( P_X(x) \) = altura de um degrau; \( F_X(x)=P(X\le x) \) = altura acumulada da escada até \( x \).</li>
          <li>Intervalos: \( P(a \lt X\le b)=F_X(b)-F_X(a) \); salto em \( x \): \( P_X(x)=F_X(x)-F_X(x^-) \).</li>
          <li>Com variáveis discretas, \( \le \) e \( \lt \) fazem toda a diferença (ex.: \( P(X\ge2)=1-F_X(1) \)).</li>
        </ul></div>
      `,
    },
    {
      id: '3-8',
      titulo: 'Esperança (valor esperado)',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_2_2_expectation.php',
      html: String.raw`
        <p>Alguém te propõe um jogo: você paga 4 reais para lançar um dado justo e recebe de volta, em reais, o número que sair na face (se sair 6, recebe 6 reais; se sair 1, recebe 1 real). Se você jogar esse jogo mil vezes, vai sair no lucro ou no prejuízo?</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>esperança</b> (também chamada de <b>valor esperado</b> ou <b>média</b>) é o valor médio por jogada se você repetir o experimento muitíssimas vezes. É a média dos valores possíveis <b>ponderada pelas probabilidades</b>.</p></div>

        <div class="formula">\[ E[X]=\sum_{x\in R_X}x\,P_X(x) \]</div>
        <p><b>Lendo em português:</b> percorra todos os valores possíveis \( x \) da lista \( R_X \), multiplique cada valor \( x \) pelo seu peso (a probabilidade \( P_X(x) \)) e some tudo. Valores mais prováveis puxam a média mais forte para o lado deles.</p>

        <p>Visualmente, se você construísse o gráfico de barras da PMF em madeira, a esperança seria o <b>ponto de equilíbrio</b> (centro de massa) onde a barra ficaria equilibrada em cima de um triângulo sem tombar para nenhum lado.</p>

        <figure class="diagrama">
          <svg viewBox="0 0 400 150" width="100%" role="img" aria-label="Barras iguais para os valores 1 a 6 equilibradas em 3,5">
            <line x1="30" y1="102" x2="370" y2="102" stroke="currentColor" stroke-width="2"/>
            <g fill="var(--c1)">
              <rect x="60" y="52" width="30" height="50"/><rect x="110" y="52" width="30" height="50"/><rect x="160" y="52" width="30" height="50"/>
              <rect x="210" y="52" width="30" height="50"/><rect x="260" y="52" width="30" height="50"/><rect x="310" y="52" width="30" height="50"/>
            </g>
            <polygon points="200,105 183,132 217,132" fill="var(--c2)"/>
            <g fill="currentColor" font-size="13" text-anchor="middle">
              <text x="75" y="120">1</text><text x="125" y="120">2</text><text x="175" y="120">3</text>
              <text x="225" y="120">4</text><text x="275" y="120">5</text><text x="325" y="120">6</text>
              <text x="200" y="148">E[X] = 3,5</text>
            </g>
          </svg>
          <figcaption>A esperança do dado justo fica em 3,5 — repare que a esperança nem precisa ser um valor que o dado consiga mostrar!</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: o jogo do dado</h4>
          <p>Cada face de 1 a 6 tem chance \( 1/6 \), então:</p>
          <p>\( E[X]=1\cdot\tfrac16+2\cdot\tfrac16+3\cdot\tfrac16+4\cdot\tfrac16+5\cdot\tfrac16+6\cdot\tfrac16=\dfrac{21}{6}=3{,}5 \).</p>
          <p>Em média você recebe 3,50 reais por jogada. Como paga 4 reais para jogar, seu ganho líquido médio é \( 3{,}5-4=-0{,}5 \) real: a longo prazo, você perde em média 50 centavos por jogada. Melhor recusar!</p>
        </div>

        <h3>Linearidade: o superpoder da esperança</h3>
        <div class="formula">\[ E[aX+b]=aE[X]+b,\qquad E[X+Y]=E[X]+E[Y] \]</div>
        <p><b>Lendo em português:</b> a primeira diz que, se você multiplica todos os resultados por \( a \) e soma um valor fixo \( b \), a média sofre exatamente a mesma conta. A segunda diz que <b>a média da soma é a soma das médias</b> — e aqui vem a mágica: ela vale <b>SEMPRE</b>, mesmo quando \( X \) e \( Y \) são dependentes!</p>

        <p>Isso destrava o truque mais famoso da probabilidade: o <b>método das indicadoras</b>. Uma <b>variável indicadora</b> \( I \) é uma Bernoulli(\( p \)) — um interruptor que vale 1 se o evento acontece e 0 se não acontece. Qual é a esperança dela? \( E[I] = 1\cdot p + 0\cdot(1-p) = p \). Ou seja: <b>a média de uma indicadora é simplesmente a probabilidade do evento!</b></p>

        <div class="exemplo"><h4>Exemplo: a média da binomial sem esforço</h4>
          <p>Um \( X\sim\text{Binomial}(n,p) \) nada mais é do que a soma de \( n \) indicadoras \( X_1+X_2+\cdots+X_n \), onde \( X_i=1 \) se a \( i \)-ésima tentativa deu sucesso (cada uma com média \( p \)). Pela linearidade:</p>
          <p>\( E[X]=E[X_1]+\cdots+E[X_n]=p+p+\cdots+p=np \).</p>
          <p>Nem precisamos tocar em somatório com binômio! Com \( n=10 \) e \( p=0{,}3 \), esperamos em média \( 10\cdot0{,}3=3 \) sucessos.</p>
        </div>

        <div class="exemplo"><h4>Exemplo: o mistério dos chapéus trocados</h4>
          <p>Pessoas deixam seus chapéus na chapelaria e, na saída, o atendente devolve tudo completamente embaralhado ao acaso. Em média, quantas pessoas recebem o próprio chapéu de volta?</p>
          <p><b>Primeiro, vamos testar na mão com \( n=3 \) pessoas</b> (Ana, Bruno e Carla, com chapéus A, B e C). Existem \( 3!=6 \) ordens igualmente prováveis de devolução:</p>
          <table>
            <tr><th>Devolução (para A, B, C)</th><th>Quem acertou o próprio?</th><th>Total de acertos (\( X \))</th></tr>
            <tr><td>A, B, C</td><td>Ana, Bruno e Carla</td><td><b>3</b></td></tr>
            <tr><td>A, C, B</td><td>só Ana</td><td><b>1</b></td></tr>
            <tr><td>C, B, A</td><td>só Bruno</td><td><b>1</b></td></tr>
            <tr><td>B, A, C</td><td>só Carla</td><td><b>1</b></td></tr>
            <tr><td>B, C, A</td><td>ninguém</td><td><b>0</b></td></tr>
            <tr><td>C, A, B</td><td>ninguém</td><td><b>0</b></td></tr>
          </table>
          <p>Calculando a média dos 6 casos igualmente prováveis: \( E[X]=\dfrac{3+1+1+1+0+0}{6}=\dfrac{6}{6}=1 \). Em média, exatamente <b>1 pessoa</b> acerta!</p>
          <p><b>Agora imagine \( n=100 \) pessoas!</b> Listar as \( 100! \) permutações seria impossível. É aqui que a linearidade + indicadoras brilham:</p>
          <ol>
            <li>Para cada pessoa \( i \), crie uma indicadora \( I_i=1 \) se ela recebeu o próprio chapéu e \( 0 \) caso contrário.</li>
            <li>O número total de acertos é \( X = I_1 + I_2 + \cdots + I_n \).</li>
            <li>Qualquer pessoa \( i \) tem chance \( 1/n \) de receber o próprio chapéu, então \( E[I_i]=1/n \).</li>
            <li>As \( I_i \) são dependentes (se 99 pessoas acertaram, a última obrigatoriamente acerta!), mas a linearidade não se importa: \( E[X]=E[I_1]+\cdots+E[I_n]=\underbrace{\tfrac1n+\cdots+\tfrac1n}_{n\text{ vezes}}=n\cdot\dfrac1n=1 \).</li>
          </ol>
          <p>Incrível, não? Sejam 3 pessoas, 100 ou 1 milhão numa festa, o número médio de pessoas que pega o próprio chapéu é <b>sempre 1</b>!</p>
        </div>

        <h3>Esperanças das distribuições do capítulo</h3>
        <table>
          <tr><th>Distribuição</th><th>\( E[X] \)</th></tr>
          <tr><td>Bernoulli(\( p \))</td><td>\( p \)</td></tr>
          <tr><td>Binomial(\( n,p \))</td><td>\( np \)</td></tr>
          <tr><td>Geométrica(\( p \))</td><td>\( 1/p \)</td></tr>
          <tr><td>Pascal(\( m,p \))</td><td>\( m/p \)</td></tr>
          <tr><td>Hipergeométrica(\( b,r,k \))</td><td>\( k\,\dfrac{b}{b+r} \)</td></tr>
          <tr><td>Poisson(\( \lambda \))</td><td>\( \lambda \)</td></tr>
          <tr><td>Uniforme discreta(\( a,b \))</td><td>\( \dfrac{a+b}{2} \)</td></tr>
        </table>
        <p>Confirme no gráfico interativo abaixo: com \( n=20 \) e \( p=0{,}25 \), a média exibida bate exatamente com \( np=5 \).</p>
        <div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":20,"p":0.25}}'></div>

        <div class="quiz" data-correta="3">
          <p>Em média, quantos lançamentos de uma moeda justa são necessários até a primeira cara?</p>
          <ol><li>1</li><li>1,5</li><li>2</li></ol>
          <div class="explica">É uma Geométrica com \( p=1/2 \), então \( E[X]=1/p=1/(1/2)=2 \) lançamentos em média.</div>
        </div>

        <div class="sintese"><ul>
          <li>\( E[X]=\sum x\,P_X(x) \): média ponderada pelas probabilidades; ponto de equilíbrio da PMF.</li>
          <li>Linearidade: \( E[aX+b]=aE[X]+b \) e \( E[X+Y]=E[X]+E[Y] \), sempre (mesmo com dependência!).</li>
          <li>Truque de ouro: escreva contagens difíceis como soma de indicadoras (\( E[I_i]=P(\text{evento }i) \)).</li>
        </ul></div>
      `,
    },
    {
      id: '3-9',
      titulo: 'Funções de variáveis aleatórias',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_2_3_functions_random_var.php',
      html: String.raw`
        <p>Suponha que um jogo sorteia um número \( X \), mas paga como prêmio o <b>quadrado</b> desse número: \( Y=X^2 \). Como descobrimos a distribuição de \( Y \)? E se quisermos só a média de \( Y \), precisamos mesmo montar a tabela inteira de \( Y \)?</p>

        <div class="ideia"><p><b>Ideia central:</b> se você aplica uma função \( g \) numa variável aleatória \( X \), o resultado \( Y=g(X) \) é uma nova variável aleatória. Para achar a PMF de \( Y \), basta juntar (somar) as probabilidades de todos os valores de \( X \) que vão parar no mesmo \( Y \).</p></div>

        <div class="formula">\[ P_Y(y)=\sum_{x:\ g(x)=y}P_X(x) \]</div>
        <p><b>Lendo em português:</b> o trecho \( x:\ g(x)=y \) embaixo do somatório significa "procure todos os valores \( x \) que, quando passam pela função \( g \), viram o número \( y \)" e some as probabilidades deles.</p>

        <div class="exemplo"><h4>Exemplo: Y = X ao quadrado</h4>
          <p>Seja \( X \) uniforme em \( \{-2,-1,0,1,2\} \) (cada um dos 5 números tem probabilidade \( 1/5 \)). Definindo \( Y=X^2 \), veja quais \( x \) "colidem" no mesmo \( y \):</p>
          <ul>
            <li>\( Y=0 \) acontece só quando \( x=0 \): \( P_Y(0)=1/5 \).</li>
            <li>\( Y=1 \) acontece tanto para \( x=-1 \) quanto para \( x=1 \): \( P_Y(1)=\tfrac15+\tfrac15=2/5 \).</li>
            <li>\( Y=4 \) acontece tanto para \( x=-2 \) quanto para \( x=2 \): \( P_Y(4)=\tfrac15+\tfrac15=2/5 \).</li>
          </ul>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 520 160" width="100%" role="img" aria-label="PMF de X uniforme de -2 a 2 e PMF de Y igual a X ao quadrado, com barras agrupadas">
            <line x1="20" y1="120" x2="250" y2="120" stroke="currentColor"/>
            <g>
              <rect x="30" y="80" width="30" height="40" fill="var(--c3)"/>
              <rect x="75" y="80" width="30" height="40" fill="var(--c2)"/>
              <rect x="120" y="80" width="30" height="40" fill="var(--c1)"/>
              <rect x="165" y="80" width="30" height="40" fill="var(--c2)"/>
              <rect x="210" y="80" width="30" height="40" fill="var(--c3)"/>
            </g>
            <g fill="currentColor" font-size="13" text-anchor="middle">
              <text x="45" y="138">-2</text><text x="90" y="138">-1</text><text x="135" y="138">0</text><text x="180" y="138">1</text><text x="225" y="138">2</text>
              <text x="135" y="20">X (cada 1/5)</text>
            </g>
            <g stroke="currentColor" fill="currentColor"><line x1="262" y1="80" x2="298" y2="80"/><polygon points="298,75 308,80 298,85"/></g>
            <text x="260" y="68" fill="currentColor" font-size="13">Y = X²</text>
            <line x1="310" y1="120" x2="500" y2="120" stroke="currentColor"/>
            <g>
              <rect x="330" y="80" width="36" height="40" fill="var(--c1)"/>
              <rect x="390" y="40" width="36" height="80" fill="var(--c2)"/>
              <rect x="450" y="40" width="36" height="80" fill="var(--c3)"/>
            </g>
            <g fill="currentColor" font-size="13" text-anchor="middle">
              <text x="348" y="138">0</text><text x="408" y="138">1</text><text x="468" y="138">4</text>
              <text x="348" y="73">1/5</text><text x="408" y="33">2/5</text><text x="468" y="33">2/5</text>
              <text x="400" y="155">Y (barras de mesma cor foram somadas)</text>
            </g>
          </svg>
          <figcaption>Valores diferentes de \( X \) (−1 e 1; −2 e 2) caem no mesmo valor de \( Y \), somando suas probabilidades.</figcaption>
        </figure>

        <h3>O atalho: esperança de g(X) sem montar a tabela de Y (LOTUS)</h3>
        <p>E se você só quiser calcular \( E[g(X)] \)? Existe um atalho que tem um apelido bem-humorado: <b>Lei do Estatístico Inconsciente</b> (<b>LOTUS</b>, da sigla em inglês <i>Law of the Unconscious Statistician</i>). Ela ganhou esse nome de brincadeira porque quase todo mundo a usa no piloto automático — como se fosse a própria definição de esperança — sem notar que, a rigor, é um teorema que precisa ser provado!</p>

        <div class="formula">\[ E[g(X)]=\sum_{x\in R_X}g(x)\,P_X(x) \]</div>
        <p><b>Lendo em português:</b> não precisa construir a PMF de \( Y \)! Basta pegar a fórmula normal da esperança de \( X \), trocar \( x \) por \( g(x) \) e continuar usando as mesmas probabilidades \( P_X(x) \).</p>

        <div class="exemplo"><h4>Comparando os dois caminhos em Y = X ao quadrado</h4>
          <p>Usando o mesmo \( X \) uniforme em \( \{-2,-1,0,1,2\} \), vamos calcular \( E[Y]=E[X^2] \) dos dois jeitos para ver que dá exatamente o mesmo número:</p>
          <ul>
            <li><b>Caminho 1 (montando \( P_Y \) primeiro):</b> \( E[Y]=0\cdot\tfrac15+1\cdot\tfrac25+4\cdot\tfrac25=\dfrac{0+2+8}{5}=\dfrac{10}{5}=2 \).</li>
            <li><b>Caminho 2 (direto pela LOTUS, usando \( P_X \)):</b> \( E[X^2]=(-2)^2\cdot\tfrac15+(-1)^2\cdot\tfrac15+0^2\cdot\tfrac15+1^2\cdot\tfrac15+2^2\cdot\tfrac15=\dfrac{4+1+0+1+4}{5}=\dfrac{10}{5}=2 \).</li>
          </ul>
          <p>O mesmo resultado \( 2 \), pulando o trabalho de agrupar valores!</p>
        </div>

        <div class="exemplo"><h4>Exemplo: média do quadrado do dado</h4>
          <p>Com um dado justo \( X \), usamos a LOTUS direto: \( E[X^2]=\dfrac{1^2+2^2+3^2+4^2+5^2+6^2}{6}=\dfrac{1+4+9+16+25+36}{6}=\dfrac{91}{6}\approx15{,}17 \).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha importante:</b> em geral, \( E[g(X)]\ne g(E[X]) \)! Não dá para simplesmente "enfiar a média dentro da função". No dado justo, \( E[X^2]\approx15{,}17 \), mas \( (E[X])^2=3{,}5^2=12{,}25 \). Os dois só são garantidamente iguais quando \( g \) é uma função linear (\( g(x)=ax+b \)). Guarde essa diferença: ela é exatamente o que vai aparecer na variância na próxima seção!</p></div>

        <div class="quiz" data-correta="1">
          <p>\( X \) é uniforme em \( \{0,1,2\} \). Qual é \( E[2X+1] \)?</p>
          <ol><li>3</li><li>2</li><li>4</li></ol>
          <div class="explica">Como \( g(x)=2x+1 \) é linear, \( E[2X+1]=2E[X]+1=2\cdot1+1=3 \). (Ou pela LOTUS: \( \tfrac13(1+3+5)=3 \).)</div>
        </div>

        <div class="sintese"><ul>
          <li>Para a PMF de \( Y=g(X) \): \( P_Y(y)=\sum_{g(x)=y}P_X(x) \) (some os \( x \) que caem no mesmo \( y \)).</li>
          <li>LOTUS: \( E[g(X)]=\sum g(x)P_X(x) \) — calcula a média direto usando \( P_X \), sem achar \( P_Y \).</li>
          <li>Cuidado: \( E[g(X)]\ne g(E[X]) \) em geral (só vale igualdade para funções lineares).</li>
        </ul></div>
      `,
    },
    {
      id: '3-10',
      titulo: 'Variância e desvio padrão',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_2_4_variance.php',
      html: String.raw`
        <p>Duas pizzarias prometem entrega em <b>30 minutos, em média</b>. Na primeira, todas as pizzas chegam entre 28 e 32 minutos. Na segunda, às vezes chega em 5 minutos e às vezes demora 55 minutos. A média das duas é idêntica, mas a experiência do cliente é totalmente diferente! Precisamos de um número que meça esse <b>espalhamento</b>.</p>

        <p>Uma primeira ideia seria calcular a média dos desvios em relação à média \( \mu=E[X] \), ou seja, \( E[X-\mu] \). Mas tente fazer isso: desvios positivos (entrega atrasada) e desvios negativos (entrega adiantada) <b>se cancelam perfeitamente</b>, e pela linearidade \( E[X-\mu]=E[X]-\mu=\mu-\mu=0 \) — daria sempre zero! Como resolver?</p>

        <div class="ideia"><p><b>Ideia central:</b> elevamos o desvio ao quadrado! Assim todos os desvios ficam positivos (nada se cancela) e desvios grandes pesam ainda mais. A <b>variância</b> é a média desse desvio ao quadrado em torno de \( \mu=E[X] \).</p></div>

        <div class="formula">\[ \text{Var}(X)=E\big[(X-\mu)^2\big]=E[X^2]-\mu^2,\qquad \sigma_X=\sqrt{\text{Var}(X)} \]</div>
        <p><b>Lendo em português:</b> \( \text{Var}(X) \) mede a média de \( (X-\mu)^2 \), onde \( \mu \) (letra grega "mi") é apenas um apelido curto para \( E[X] \). Como elevar ao quadrado também eleva a unidade ao quadrado (por exemplo, "minutos²"), tiramos a raiz quadrada no final para obter o <b>desvio padrão</b> \( \sigma_X \) ("sigma"), que volta para a unidade original ("minutos").</p>

        <p>Na hora de fazer conta na mão, a segunda forma da fórmula — <b>"média dos quadrados menos o quadrado da média"</b>, \( E[X^2]-(E[X])^2 \) — costuma ser muito mais rápida!</p>

        <div class="exemplo"><h4>Exemplo: variância do dado justo</h4>
          <p>Já calculamos nas seções anteriores que \( \mu=E[X]=7/2=3{,}5 \) e \( E[X^2]=91/6 \). Agora basta subtrair:</p>
          <p>\( \text{Var}(X)=\dfrac{91}{6}-\left(\dfrac72\right)^2=\dfrac{91}{6}-\dfrac{49}{4}=\dfrac{182-147}{12}=\dfrac{35}{12}\approx2{,}92 \).</p>
          <p>Tirando a raiz, o desvio padrão é \( \sigma_X=\sqrt{35/12}\approx1{,}71 \).</p>
        </div>

        <h3>Propriedades fundamentais</h3>
        <ul>
          <li>\( \text{Var}(X)\ge0 \) sempre, e só vale 0 quando \( X \) é constante (não varia nada!).</li>
          <li>\( \text{Var}(aX+b)=a^2\,\text{Var}(X) \). <b>Lendo em português:</b> somar uma constante \( b \) só empurra todos os valores para o lado sem espalhar nem encolher nada, por isso \( b \) desaparece! Já multiplicar \( X \) por \( a \) estica as distâncias por \( |a| \); como a variância está ao quadrado, ela fica multiplicada por \( a^2 \) (e o desvio padrão, por \( |a| \)).</li>
          <li>Se \( X \) e \( Y \) são <b>independentes</b>: \( \text{Var}(X+Y)=\text{Var}(X)+\text{Var}(Y) \).</li>
        </ul>

        <div class="exemplo"><h4>Por que dobrar a aposta é muito mais arriscado do que jogar duas vezes?</h4>
          <p>Compare \( \text{Var}(2X)=4\,\text{Var}(X) \) com \( \text{Var}(X_1+X_2)=2\,\text{Var}(X) \) (para \( X_1, X_2 \) independentes com a mesma distribuição de \( X \)). Por que um dá 4 e o outro só dá 2?</p>
          <ul>
            <li><b>\( 2X \) (dobrar a aposta numa única moeda):</b> você aposta 2 reais num único cara-ou-coroa. É tudo ou nada: ou ganha 2 reais ou ganha 0. O risco dispara — a variância quadruplica (\( 2^2=4 \)).</li>
            <li><b>\( X_1+X_2 \) (apostar 1 real em duas moedas separadas):</b> agora você pode ganhar numa moeda e perder na outra, terminando com 1 real. Os acasos se compensam parcialmente! Por isso a variância apenas dobra (\( 1+1=2 \)).</li>
          </ul>
          <p>É a matemática por trás do velho ditado "não coloque todos os ovos na mesma cesta"!</p>
        </div>

        <div class="atencao"><p><b>Pegadinhas clássicas:</b> (1) \( \text{Var}(-X)=(-1)^2\text{Var}(X)=\text{Var}(X) \) — variância <b>nunca</b> é negativa! (2) A soma de variâncias <b>exige independência</b> (diferente da esperança, que soma sempre).</p></div>

        <div class="exemplo"><h4>Exemplo: variância da binomial</h4>
          <p>Para uma \( \text{Bernoulli}(p) \), como \( 0^2=0 \) e \( 1^2=1 \), temos \( X^2=X \), então \( E[X^2]=E[X]=p \). Logo \( \text{Var}(X)=p-p^2=p(1-p) \).</p>
          <p>Como a \( \text{Binomial}(n,p) \) é a soma de \( n \) Bernoullis <b>independentes</b>, basta somar as \( n \) variâncias: \( \text{Var}=np(1-p) \). Com \( n=10 \) e \( p=0{,}3 \), dá \( 10\cdot0{,}3\cdot0{,}7=2{,}1 \).</p>
        </div>

        <h3>Variâncias das distribuições do capítulo</h3>
        <table>
          <tr><th>Distribuição</th><th>\( \text{Var}(X) \)</th></tr>
          <tr><td>Bernoulli(\( p \))</td><td>\( p(1-p) \)</td></tr>
          <tr><td>Binomial(\( n,p \))</td><td>\( np(1-p) \)</td></tr>
          <tr><td>Geométrica(\( p \))</td><td>\( \dfrac{1-p}{p^2} \)</td></tr>
          <tr><td>Pascal(\( m,p \))</td><td>\( \dfrac{m(1-p)}{p^2} \)</td></tr>
          <tr><td>Hipergeométrica(\( b,r,k \))</td><td>\( k\,\dfrac{b}{N}\,\dfrac{r}{N}\,\dfrac{N-k}{N-1} \), com \( N=b+r \)</td></tr>
          <tr><td>Poisson(\( \lambda \))</td><td>\( \lambda \)</td></tr>
          <tr><td>Uniforme discreta(\( a,b \))</td><td>\( \dfrac{(b-a+1)^2-1}{12} \)</td></tr>
        </table>

        <p>Veja isso acontecendo no gráfico abaixo — mesma média, espalhamentos bem diferentes! Comece com \( n=10 \) e \( p=0{,}5 \) (média 5, variância 2,5); depois mude para \( n=40 \) e \( p=0{,}125 \) (a média continua 5, mas a variância sobe para ≈ 4,4 e o gráfico fica visivelmente mais espalhado).</p>
        <div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":10,"p":0.5}}'></div>

        <div class="quiz" data-correta="2">
          <p>\( \text{Var}(X)=4 \). Quanto vale \( \text{Var}(3X-5) \)?</p>
          <ol><li>7</li><li>36</li><li>12</li></ol>
          <div class="explica">Usamos \( \text{Var}(aX+b)=a^2\text{Var}(X) \): o \( -5 \) não altera o espalhamento, e o 3 sai ao quadrado! Logo \( \text{Var}(3X-5)=3^2\cdot4=9\cdot4=36 \).</div>
        </div>

        <div class="sintese"><ul>
          <li>\( \text{Var}(X)=E[(X-\mu)^2]=E[X^2]-(E[X])^2 \); o desvio padrão \( \sigma=\sqrt{\text{Var}} \) volta à unidade de \( X \).</li>
          <li>\( \text{Var}(aX+b)=a^2\text{Var}(X) \); variâncias só somam quando as variáveis são <b>independentes</b>.</li>
          <li>Média igual não garante distribuições iguais: a variância revela o quanto os dados se espalham.</li>
        </ul></div>
      `,
    },
    {
      id: '3-11',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_3_0_chapter3_problems.php',
      html: String.raw`
        <p><b>Estratégia geral antes de sair fazendo conta:</b> leia o enunciado e pergunte primeiro <i>"qual modelo (distribuição) descreve essa história?"</i> — ou monte a tabela da PMF. Só depois aplique a fórmula.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> Uma variável \( X \) tem PMF \( P_X(k)=c\,k \) para \( k=1,2,3,4 \). Encontre \( c \), \( P(X\le2) \) e \( E[X] \).</p>
          <details><summary>Dica</summary><p>A soma da PMF sobre todos os valores possíveis deve ser 1. Para \( E[X] \), use \( \sum k\,P_X(k) \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (achar \( c \)):</b> toda PMF precisa somar 1. Somando para \( k=1,2,3,4 \): \( c\cdot1 + c\cdot2 + c\cdot3 + c\cdot4 = 10c = 1 \implies c = \dfrac{1}{10} = 0{,}1 \).</p>
            <p>Assim, as probabilidades são: \( P(X=1)=0{,}1 \), \( P(X=2)=0{,}2 \), \( P(X=3)=0{,}3 \) e \( P(X=4)=0{,}4 \).</p>
            <p><b>Passo 2 (achar \( P(X\le2) \)):</b> somamos as massas de \( k=1 \) e \( k=2 \): \( P(X\le2) = 0{,}1 + 0{,}2 = 0{,}3 \).</p>
            <p><b>Passo 3 (achar \( E[X] \)):</b> multiplicamos cada valor pela sua probabilidade e somamos: \( E[X] = 1(0{,}1) + 2(0{,}2) + 3(0{,}3) + 4(0{,}4) = 0{,}1 + 0{,}4 + 0{,}9 + 1{,}6 = 3 \).</p>
            <p><b>Resposta:</b> \( c=0{,}1 \); \( P(X\le2)=0{,}3 \); \( E[X]=3 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Um teste tem 8 questões de verdadeiro ou falso e você chuta todas. Qual a probabilidade de acertar pelo menos 7?</p>
          <details><summary>Dica</summary><p>\( X\sim\text{Binomial}(8,\tfrac12) \). Some \( P(X=7)+P(X=8) \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Por que Binomial?</b> Temos um número fixo de tentativas (\( n=8 \)), independentes, cada uma com chance \( p=1/2 \) de acerto. Logo \( X\sim\text{Binomial}(8,\tfrac12) \).</p>
            <p><b>Passo 1:</b> "pelo menos 7" significa acertar 7 <b>ou</b> 8 questões, então \( P(X\ge7) = P(X=7) + P(X=8) \).</p>
            <p><b>Passo 2:</b> aplicamos \( P(X=k)=\binom8k(\tfrac12)^k(\tfrac12)^{8-k}=\dfrac{\binom8k}{2^8} \), lembrando que \( 2^8=256 \):</p>
            <p>\( P(X=7)=\dfrac{\binom87}{256}=\dfrac{8}{256} \) &nbsp; e &nbsp; \( P(X=8)=\dfrac{\binom88}{256}=\dfrac{1}{256} \).</p>
            <p><b>Passo 3:</b> somamos os dois casos: \( P(X\ge7)=\dfrac{8+1}{256}=\dfrac{9}{256}\approx0{,}035 \).</p>
            <p><b>Resposta:</b> \( 9/256\approx0{,}035 \) (cerca de 3,5%).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>3.</b> Um atacante converte cada pênalti com probabilidade 0,8, de forma independente. Seja \( X \) o número da cobrança em que ele erra pela primeira vez. Encontre \( P(X=3) \), \( P(X>3) \) e \( E[X] \).</p>
          <details><summary>Dica</summary><p>Geométrica em que o "sucesso" (o evento esperado) é errar: \( p=0{,}2 \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Por que Geométrica?</b> Estamos repetindo tentativas independentes e esperando o <b>primeiro erro</b>. Logo o evento que chamamos de "sucesso" no modelo é errar, com probabilidade \( p = 1 - 0{,}8 = 0{,}2 \) (e "não errar" tem probabilidade \( 1-p=0{,}8 \)).</p>
            <p><b>Passo 1 (\( P(X=3) \)):</b> para errar pela primeira vez na 3ª cobrança, precisa converter as 2 primeiras e errar a 3ª: \( P(X=3)=(0{,}8)^2\cdot(0{,}2)=0{,}64\cdot0{,}2=0{,}128 \).</p>
            <p><b>Passo 2 (\( P(X>3) \)):</b> o primeiro erro acontecer depois da 3ª cobrança significa que ele converteu todas as 3 primeiras: \( P(X>3)=(0{,}8)^3=0{,}512 \).</p>
            <p><b>Passo 3 (\( E[X] \)):</b> na Geométrica(\( p \)), a esperança é \( E[X]=\dfrac{1}{p}=\dfrac{1}{0{,}2}=5 \).</p>
            <p><b>Resposta:</b> 0,128; 0,512; 5 cobranças.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Um servidor recebe em média 4 e-mails por hora (Poisson). Qual a probabilidade de receber no máximo 1 e-mail em uma hora? E nenhum em meia hora?</p>
          <details><summary>Dica</summary><p>Em meia hora a taxa média cai pela metade: \( \lambda=2 \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Parte 1 (em uma hora, \( \lambda=4 \)):</b> "no máximo 1" significa 0 <b>ou</b> 1 e-mail. Usamos a fórmula da Poisson \( P(X=k)=\dfrac{e^{-\lambda}\lambda^k}{k!} \):</p>
            <p>\( P(X=0)=\dfrac{e^{-4}\cdot4^0}{0!}=e^{-4} \) &nbsp; e &nbsp; \( P(X=1)=\dfrac{e^{-4}\cdot4^1}{1!}=4e^{-4} \).</p>
            <p>Somando: \( P(X\le1)=e^{-4}+4e^{-4}=5e^{-4}\approx5\cdot0{,}01832\approx0{,}0916 \).</p>
            <p><b>Parte 2 (em meia hora):</b> como o intervalo caiu pela metade, a taxa média também cai pela metade: \( \lambda=4\cdot\tfrac12=2 \). Então \( P(Y=0)=\dfrac{e^{-2}\cdot2^0}{0!}=e^{-2}\approx0{,}1353 \).</p>
            <p><b>Resposta:</b> ≈ 0,092 e ≈ 0,135.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Uma caixa tem 12 peças, 3 delas defeituosas. Retiram-se 4 peças sem reposição. Qual a probabilidade de (a) exatamente 1 defeituosa? (b) nenhuma defeituosa?</p>
          <details><summary>Dica</summary><p>Hipergeométrica com \( b=3 \) (defeituosas), \( r=9 \) (boas), \( k=4 \). Denominador \( \binom{12}{4}=495 \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Por que Hipergeométrica?</b> Retiramos \( k=4 \) peças <b>sem reposição</b> de uma caixa pequena com \( b=3 \) defeituosas e \( r=9 \) boas (total 12).</p>
            <p><b>Denominador (todos os grupos de 4 peças):</b> \( \binom{12}{4}=\dfrac{12\cdot11\cdot10\cdot9}{4\cdot3\cdot2\cdot1}=495 \).</p>
            <p><b>(a) Exatamente 1 defeituosa (e 3 boas):</b> escolhemos 1 entre as 3 defeituosas (\( \binom31=3 \)) e 3 entre as 9 boas (\( \binom93=84 \)):</p>
            <p>\( P(X=1)=\dfrac{\binom31\binom93}{\binom{12}{4}}=\dfrac{3\cdot84}{495}=\dfrac{252}{495}=\dfrac{28}{55}\approx0{,}509 \).</p>
            <p><b>(b) Nenhuma defeituosa (todas as 4 boas):</b> escolhemos 0 defeituosas (\( \binom30=1 \)) e 4 entre as 9 boas (\( \binom94=126 \)):</p>
            <p>\( P(X=0)=\dfrac{\binom30\binom94}{\binom{12}{4}}=\dfrac{1\cdot126}{495}=\dfrac{14}{55}\approx0{,}255 \).</p>
            <p><b>Resposta:</b> (a) \( 28/55 \); (b) \( 14/55 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> A CDF de \( X \) é: \( F(x)=0 \) para \( x \lt 1 \); \( 0{,}3 \) para \( 1\le x \lt 3 \); \( 0{,}7 \) para \( 3\le x \lt 4 \); \( 1 \) para \( x\ge4 \). Encontre a PMF, \( P(2 \lt X\le4) \) e \( E[X] \).</p>
          <details><summary>Dica</summary><p>Os saltos da escada da CDF são exatamente as probabilidades da PMF. Onde a escada muda de altura?</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (achar a PMF pelos saltos):</b> a escada muda de altura apenas em \( x=1, 3, 4 \):</p>
            <ul>
              <li>Em \( x=1 \): salta de 0 para 0,3 \( \implies P_X(1)=0{,}3-0=0{,}3 \).</li>
              <li>Em \( x=3 \): salta de 0,3 para 0,7 \( \implies P_X(3)=0{,}7-0{,}3=0{,}4 \).</li>
              <li>Em \( x=4 \): salta de 0,7 para 1 \( \implies P_X(4)=1-0{,}7=0{,}3 \).</li>
            </ul>
            <p><b>Passo 2 (achar \( P(2 \lt X\le4) \)):</b> pela propriedade dos intervalos da CDF, \( P(2 \lt X\le4)=F(4)-F(2) \). Como 2 está no intervalo \( 1\le x \lt 3 \), temos \( F(2)=0{,}3 \). Logo \( 1-0{,}3=0{,}7 \). (Conferindo pela PMF: entre 2 e 4 só existem os valores 3 e 4, e \( 0{,}4+0{,}3=0{,}7 \).)</p>
            <p><b>Passo 3 (achar \( E[X] \)):</b> \( E[X]=1(0{,}3)+3(0{,}4)+4(0{,}3)=0{,}3+1{,}2+1{,}2=2{,}7 \).</p>
            <p><b>Resposta:</b> PMF (0,3; 0,4; 0,3) em (1, 3, 4); 0,7; 2,7.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> \( X \) é uniforme em \( \{-1,0,1,2\} \). Obtenha a PMF de \( Y=X^2 \), \( E[Y] \) e \( \text{Var}(X) \).</p>
          <details><summary>Dica</summary><p>\( X=-1 \) e \( X=1 \) levam ao mesmo \( Y \). Para \( \text{Var}(X) \) use \( E[X^2]-(E[X])^2 \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Passo 1 (PMF de \( Y=X^2 \)):</b> cada um dos 4 valores de \( X \) tem probabilidade \( 1/4 \). Aplicando \( g(x)=x^2 \) em cada um: \( (-1)^2=1 \), \( 0^2=0 \), \( 1^2=1 \) e \( 2^2=4 \). Agora agrupamos quem colidiu:</p>
            <ul>
              <li>\( P_Y(0)=P(X=0)=1/4 \).</li>
              <li>\( P_Y(1)=P(X=-1)+P(X=1)=\tfrac14+\tfrac14=1/2 \).</li>
              <li>\( P_Y(4)=P(X=2)=1/4 \).</li>
            </ul>
            <p><b>Passo 2 (achar \( E[Y] \)):</b> \( E[Y]=0\cdot\tfrac14+1\cdot\tfrac12+4\cdot\tfrac14=0+0{,}5+1=1{,}5 \). Note que isso já nos deu \( E[X^2]=1{,}5 \) de brinde!</p>
            <p><b>Passo 3 (achar \( \text{Var}(X) \)):</b> primeiro calculamos a média de \( X \): \( E[X]=\dfrac{-1+0+1+2}{4}=\dfrac{2}{4}=0{,}5 \). Agora aplicamos \( \text{Var}(X)=E[X^2]-(E[X])^2=1{,}5-(0{,}5)^2=1{,}5-0{,}25=1{,}25 \).</p>
            <p><b>Resposta:</b> \( P_Y(0,1,4)=(\tfrac14,\tfrac12,\tfrac14) \); \( E[Y]=1{,}5 \); \( \text{Var}(X)=1{,}25 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>8.</b> Sejam \( X \) e \( Y \) independentes, cada uma Bernoulli(\( 1/3 \)), e \( Z=X+Y \). (a) Encontre a PMF de \( Z \). (b) \( X \) e \( Z \) são independentes? (c) Calcule \( \text{Var}(Z) \).</p>
          <details><summary>Dica</summary><p>(a) Soma de duas Bernoullis independentes é binomial. (b) Teste a casa \( P(X=0,Z=2) \). (c) Com independência, variâncias somam.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>(a) PMF de \( Z \):</b> como \( X \) e \( Y \) são duas tentativas Bernoulli(\( 1/3 \)) independentes, a soma \( Z=X+Y \) segue \( \text{Binomial}(2,\tfrac13) \):</p>
            <ul>
              <li>\( P(Z=0)=\binom20(\tfrac13)^0(\tfrac23)^2=\dfrac49 \).</li>
              <li>\( P(Z=1)=\binom21(\tfrac13)^1(\tfrac23)^1=2\cdot\dfrac29=\dfrac49 \).</li>
              <li>\( P(Z=2)=\binom22(\tfrac13)^2(\tfrac23)^0=\dfrac19 \).</li>
            </ul>
            <p><b>(b) \( X \) e \( Z \) são independentes?</b> Para provar dependência basta uma casa falhar. Teste \( (X=0,\,Z=2) \): se \( X=0 \), então \( Z=0+Y=Y \) só pode valer 0 ou 1 — é impossível dar 2! Logo \( P(X=0,\,Z=2)=0 \). Mas o produto das marginais é \( P(X=0)\,P(Z=2)=\tfrac23\cdot\tfrac19=\tfrac{2}{27}\ne0 \). Como \( 0\ne\tfrac{2}{27} \), são <b>dependentes</b>.</p>
            <p><b>(c) Variância de \( Z \):</b> cada Bernoulli(\( 1/3 \)) tem variância \( p(1-p)=\tfrac13\cdot\tfrac23=\tfrac29 \). Como \( X \) e \( Y \) são independentes, suas variâncias somam: \( \text{Var}(Z)=\text{Var}(X)+\text{Var}(Y)=\tfrac29+\tfrac29=\tfrac49 \).</p>
            <p><b>Resposta:</b> (a) \( (4/9,4/9,1/9) \); (b) não (são dependentes); (c) \( 4/9 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> Trinta pessoas têm aniversários independentes, cada dia do ano (365) com a mesma probabilidade. Qual o número esperado de <b>pares</b> de pessoas que fazem aniversário no mesmo dia?</p>
          <details><summary>Dica</summary><p>Use uma indicadora para cada par de pessoas e a linearidade da esperança. Quantos pares existem entre 30 pessoas?</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Por que usar indicadoras?</b> Achar a PMF completa do número de pares seria um pesadelo, porque os pares se sobrepõem e dependem uns dos outros. Mas a linearidade da esperança não liga para dependência!</p>
            <p><b>Passo 1 (quantos pares existem):</b> entre 30 pessoas, o total de pares distintos é \( \binom{30}{2}=\dfrac{30\cdot29}{2}=435 \).</p>
            <p><b>Passo 2 (indicadora de um par):</b> para cada par \( k \), defina \( I_k=1 \) se as duas pessoas fazem aniversário no mesmo dia e \( 0 \) caso contrário. Qual a chance disso acontecer? A primeira pessoa faz aniversário em algum dia do ano; a segunda tem chance \( \dfrac{1}{365} \) de cair exatamente nesse mesmo dia. Logo \( E[I_k]=P(I_k=1)=\dfrac{1}{365} \).</p>
            <p><b>Passo 3 (linearidade):</b> o número total de pares coincidentes é \( X=I_1+I_2+\cdots+I_{435} \). Somando as 435 esperanças:</p>
            <p>\( E[X]=435\cdot\dfrac{1}{365}\approx1{,}19 \).</p>
            <p><b>Resposta:</b> ≈ 1,19 pares (em média, já passa de 1 par coincidente com apenas 30 pessoas!).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> Uma moeda cai cara com probabilidade 0,3. Seja \( X \) o número de lançamentos até a <b>segunda</b> cara. Encontre \( P(X=4) \), \( E[X] \) e \( \text{Var}(X) \).</p>
          <details><summary>Dica</summary><p>Estamos esperando o \( m \)-ésimo sucesso: distribuição de Pascal com \( m=2 \) e \( p=0{,}3 \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Por que Pascal?</b> Repetimos lançamentos independentes com \( p=0{,}3 \) até conseguir a <b>2ª</b> cara (\( m=2 \)), contando o total de lançamentos. Logo \( X\sim\text{Pascal}(2,\ 0{,}3) \).</p>
            <p><b>Passo 1 (\( P(X=4) \)):</b> o 4º lançamento tem que ser a 2ª cara; entre os 3 lançamentos anteriores deve haver exatamente 1 cara e 2 coroas (\( \binom31=3 \) ordens). Usando a fórmula \( \binom{k-1}{m-1}p^m(1-p)^{k-m} \):</p>
            <p>\( P(X=4)=\binom{4-1}{2-1}(0{,}3)^2(0{,}7)^{4-2}=3\cdot0{,}09\cdot0{,}49=0{,}1323 \).</p>
            <p><b>Passo 2 (\( E[X] \)):</b> \( E[X]=\dfrac{m}{p}=\dfrac{2}{0{,}3}\approx6{,}67 \) lançamentos.</p>
            <p><b>Passo 3 (\( \text{Var}(X) \)):</b> \( \text{Var}(X)=\dfrac{m(1-p)}{p^2}=\dfrac{2\cdot0{,}7}{(0{,}3)^2}=\dfrac{1{,}4}{0{,}09}\approx15{,}56 \).</p>
            <p><b>Resposta:</b> 0,1323; ≈ 6,67; ≈ 15,56.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>11.</b> Uma peça é defeituosa com probabilidade 0,01, de forma independente. Em um lote de 200 peças, aproxime pela Poisson a probabilidade de nenhuma defeituosa e compare com o valor exato da binomial.</p>
          <details><summary>Dica</summary><p>Use \( \lambda=np \). O valor exato da binomial para \( X=0 \) é \( (0{,}99)^{200} \).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Por que a aproximação vale?</b> O modelo exato é \( \text{Binomial}(200,\ 0{,}01) \). Como \( n=200 \) é grande e \( p=0{,}01 \) é bem pequeno, podemos aproximar por uma \( \text{Poisson}(\lambda) \) com a mesma média: \( \lambda=np=200\cdot0{,}01=2 \).</p>
            <p><b>Passo 1 (aproximação pela Poisson):</b> \( P(X=0)\approx\dfrac{e^{-2}\cdot2^0}{0!}=e^{-2}\approx0{,}1353 \).</p>
            <p><b>Passo 2 (valor exato pela Binomial):</b> nenhuma defeituosa significa que todas as 200 peças são boas (chance 0,99 cada): \( P(X=0)=\binom{200}{0}(0{,}01)^0(0{,}99)^{200}=0{,}99^{200}\approx0{,}1340 \).</p>
            <p><b>Resposta:</b> 0,1353 (aproximação de Poisson) contra 0,1340 (Binomial exata) — diferença de apenas 0,0013!</p></details>
        </div>

        <div class="sintese"><ul>
          <li>Primeiro identifique o modelo: contar sucessos (binomial), esperar sucesso (geométrica/Pascal), sortear sem reposição (hipergeométrica), eventos raros (Poisson).</li>
          <li>Esperança soma sempre; variância só soma quando há independência.</li>
          <li>Os saltos da CDF devolvem a PMF.</li>
        </ul></div>
      `,
    },
    {
      id: '3-12',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_2_4_variance.php',
      html: String.raw`
        <p>Sua tabela-cola do capítulo 3 para consultar sempre que bater dúvida sobre qual fórmula usar.</p>

        <table>
          <tr><th>Distribuição</th><th>Cenário</th><th>PMF</th><th>Média</th><th>Variância</th></tr>
          <tr><td>Bernoulli(\( p \))</td><td>1 tentativa</td><td>\( p^x(1-p)^{1-x} \), \( x\in\{0,1\} \)</td><td>\( p \)</td><td>\( p(1-p) \)</td></tr>
          <tr><td>Binomial(\( n,p \))</td><td>sucessos em \( n \) tentativas</td><td>\( \binom nk p^k(1-p)^{n-k} \)</td><td>\( np \)</td><td>\( np(1-p) \)</td></tr>
          <tr><td>Geométrica(\( p \))</td><td>tentativas até o 1º sucesso</td><td>\( (1-p)^{k-1}p \)</td><td>\( 1/p \)</td><td>\( (1-p)/p^2 \)</td></tr>
          <tr><td>Pascal(\( m,p \))</td><td>tentativas até o \( m \)-ésimo</td><td>\( \binom{k-1}{m-1}p^m(1-p)^{k-m} \)</td><td>\( m/p \)</td><td>\( m(1-p)/p^2 \)</td></tr>
          <tr><td>Hipergeométrica(\( b,r,k \))</td><td>sem reposição</td><td>\( \binom bx\binom r{k-x}/\binom{b+r}k \)</td><td>\( kb/(b+r) \)</td><td>\( k\frac bN\frac rN\frac{N-k}{N-1} \)</td></tr>
          <tr><td>Poisson(\( \lambda \))</td><td>eventos raros</td><td>\( e^{-\lambda}\lambda^k/k! \)</td><td>\( \lambda \)</td><td>\( \lambda \)</td></tr>
          <tr><td>Uniforme(\( a,b \))</td><td>valores equiprováveis</td><td>\( 1/(b-a+1) \)</td><td>\( (a+b)/2 \)</td><td>\( ((b-a+1)^2-1)/12 \)</td></tr>
        </table>

        <div class="viz" data-viz="discreta" data-params='{"dist":"poisson","valores":{"lambda":2},"cdf":true}'></div>

        <table>
          <tr><th>Ideia</th><th>Fórmula</th></tr>
          <tr><td>PMF</td><td>\( P_X(x)=P(X=x) \); \( \sum_x P_X(x)=1 \)</td></tr>
          <tr><td>CDF</td><td>\( F_X(x)=P(X\le x) \); \( P(a \lt X\le b)=F(b)-F(a) \)</td></tr>
          <tr><td>Independência</td><td>\( P(X=x,Y=y)=P(X=x)P(Y=y) \) para todo par</td></tr>
          <tr><td>Esperança</td><td>\( E[X]=\sum xP_X(x) \); \( E[aX+b]=aE[X]+b \); \( E[X+Y]=E[X]+E[Y] \)</td></tr>
          <tr><td>Função de \( X \)</td><td>\( P_Y(y)=\sum_{g(x)=y}P_X(x) \); \( E[g(X)]=\sum g(x)P_X(x) \)</td></tr>
          <tr><td>Variância</td><td>\( E[X^2]-(E[X])^2 \); \( \text{Var}(aX+b)=a^2\text{Var}(X) \); soma se independentes</td></tr>
        </table>

        <div class="sintese"><ul>
          <li>Variável aleatória = tradutor que transforma resultados em números; PMF (degraus) e CDF (escada acumulada) a descrevem por completo.</li>
          <li>As sete distribuições nascem de poucas ideias: contar sucessos, esperar sucessos, sortear sem reposição e contar eventos raros.</li>
          <li>Esperança (ponto de equilíbrio) e variância (espalhamento) resumem o comportamento da distribuição.</li>
          <li>Truques indispensáveis: soma de indicadoras (esperança), complementar (probabilidades de "pelo menos") e LOTUS (média de \( g(X) \)).</li>
          <li>Próximo capítulo: variáveis contínuas, em que os degraus da PMF dão lugar a curvas suaves (PDF).</li>
        </ul></div>
      `,
    },
  ],
});
