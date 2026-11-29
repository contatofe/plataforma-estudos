registrarCapitulo('probabilidade', {
  n: 2,
  titulo: 'Combinatória: métodos de contagem',
  objetivos: [
    'Usar o princípio da multiplicação para contar possibilidades',
    'Distinguir as quatro formas de amostrar: ordem × reposição',
    'Calcular permutações, arranjos e combinações (coeficiente binomial)',
    'Contar com repetição permitida (estrelas e barras)',
    'Transformar problemas de probabilidade em problemas de contagem',
  ],
  secoes: [
    {
      id: '2-1',
      titulo: 'Contar para calcular: o princípio da multiplicação',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_1_0_counting.php',
      html: String.raw`
        <p>Uma pizzaria oferece 3 tamanhos, 4 sabores e 2 tipos de borda. Quantas pizzas diferentes dá para pedir? E se você escolher uma ao acaso, qual a chance de acertar a sua favorita?</p>

        <div class="ideia"><p><b>Ideia central:</b> quando todos os resultados são equiprováveis, calcular probabilidade vira <b>contar</b>:
        \( P(A)=\dfrac{|A|}{|S|} \). Quase toda contagem nasce de uma regra só: o princípio da multiplicação.</p></div>

        <div class="formula">\[ \text{escolha 1 (}n_1\text{ jeitos)} \times \text{escolha 2 (}n_2\text{ jeitos)} \times \cdots \times \text{escolha }r\text{ (}n_r\text{ jeitos)} = n_1\, n_2 \cdots n_r \]</div>

        <p>Cada escolha acontece <b>em sequência</b>, e o número de opções de uma etapa não depende de qual opção você tomou nas anteriores.</p>

        <figure class="diagrama">
          <svg viewBox="0 0 420 210" width="100%" role="img" aria-label="Árvore de escolhas: 2 camisas e 3 calças dão 6 combinações">
            <g stroke="currentColor" stroke-width="1.5" fill="none">
              <line x1="50" y1="105" x2="170" y2="55"/><line x1="50" y1="105" x2="170" y2="155"/>
              <line x1="190" y1="55" x2="320" y2="22"/><line x1="190" y1="55" x2="320" y2="55"/><line x1="190" y1="55" x2="320" y2="88"/>
              <line x1="190" y1="155" x2="320" y2="122"/><line x1="190" y1="155" x2="320" y2="155"/><line x1="190" y1="155" x2="320" y2="188"/>
            </g>
            <g fill="var(--c1)"><circle cx="45" cy="105" r="7"/></g>
            <g fill="var(--c2)"><circle cx="180" cy="55" r="9"/><circle cx="180" cy="155" r="9"/></g>
            <g fill="var(--c3)"><circle cx="325" cy="22" r="6"/><circle cx="325" cy="55" r="6"/><circle cx="325" cy="88" r="6"/><circle cx="325" cy="122" r="6"/><circle cx="325" cy="155" r="6"/><circle cx="325" cy="188" r="6"/></g>
            <g fill="currentColor" font-size="13" text-anchor="start">
              <text x="10" y="90">início</text>
              <text x="160" y="35">camisa A</text><text x="160" y="185">camisa B</text>
              <text x="338" y="26">A-1</text><text x="338" y="59">A-2</text><text x="338" y="92">A-3</text>
              <text x="338" y="126">B-1</text><text x="338" y="159">B-2</text><text x="338" y="192">B-3</text>
            </g>
          </svg>
          <figcaption>2 camisas × 3 calças: cada ramo da árvore é um resultado. Total: 2 × 3 = 6.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: placa de carro</h4>
          <p>No padrão Mercosul, uma placa tem 3 letras, 1 dígito, 1 letra e 2 dígitos (como ABC1D23). Quantas placas existem?</p>
          <p>Sete escolhas em sequência: \( 26\cdot26\cdot26\cdot10\cdot26\cdot10\cdot10 = 26^4\cdot 10^3 = 456\,976\,000 \).</p>
          <p>Se uma placa é sorteada ao acaso, a chance de sair exatamente a sua é \( 1/456\,976\,000 \).</p>
        </div>

        <div class="exemplo"><h4>Exemplo: quantos subconjuntos?</h4>
          <p>Um conjunto com \( n \) elementos. Para montar um subconjunto, decida para cada elemento: entra ou não entra (2 opções). Total: \( 2\cdot2\cdots2=2^n \).
          Com 5 coberturas de sorvete disponíveis, existem \( 2^5=32 \) combinações de coberturas, incluindo a de nenhuma.</p>
        </div>

        <h3>As quatro formas de amostrar</h3>
        <p>Quando você sorteia \( k \) itens de um conjunto de \( n \), duas perguntas definem tudo:</p>
        <ul>
          <li><b>Com ou sem reposição?</b> O item sorteado volta antes do próximo sorteio (pode repetir) ou não?</li>
          <li><b>Ordenado ou não?</b> A sequência (a,b) é diferente de (b,a), ou só importa quem foi escolhido?</li>
        </ul>
        <table>
          <tr><th></th><th>Com reposição</th><th>Sem reposição</th></tr>
          <tr><td><b>Ordenado</b></td><td>seção 2-2</td><td>seção 2-3</td></tr>
          <tr><td><b>Não ordenado</b></td><td>seção 2-5</td><td>seção 2-4</td></tr>
        </table>
        <p>Nas próximas seções você encontra a fórmula de cada casa. O mais importante é entender de onde ela vem: se você sabe derivar, não precisa decorar.</p>

        <div class="quiz" data-correta="3">
          <p>Um restaurante tem 4 entradas, 6 pratos e 3 sobremesas. Quantas refeições completas (uma de cada) existem?</p>
          <ol><li>13</li><li>24</li><li>72</li></ol>
          <div class="explica">Três escolhas em sequência: \( 4\cdot6\cdot3=72 \). Somar (13) seria o caso de escolher <i>uma</i> opção entre todas, não uma de cada grupo.</div>
        </div>

        <div class="sintese"><ul>
          <li>Resultados equiprováveis: \( P(A)=|A|/|S| \), então probabilidade é contagem.</li>
          <li>Etapas em sequência: multiplique o número de opções de cada etapa.</li>
          <li>Subconjuntos de um conjunto de \( n \) elementos: \( 2^n \).</li>
          <li>Todo problema de amostragem tem duas perguntas: reposição? ordem?</li>
        </ul></div>
      `,
    },
    {
      id: '2-2',
      titulo: 'Ordenado, com reposição: n elevado a k',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_1_1_ordered_with_replacement.php',
      html: String.raw`
        <p>Um cadeado de bicicleta tem 4 rodinhas com dígitos de 0 a 9. Quantas senhas ele aceita?</p>

        <div class="ideia"><p><b>Ideia central:</b> se cada sorteio pode repetir e a ordem importa, cada posição tem as mesmas \( n \) opções. Como a escolha de uma posição não afeta as outras, é só multiplicar.</p></div>

        <div class="formula">\[ \underbrace{n\cdot n\cdots n}_{k\text{ vezes}} = n^k \]</div>

        <p>No cadeado: \( n=10 \) dígitos, \( k=4 \) posições, então \( 10^4=10\,000 \) senhas. Quem chuta uma senha acerta com probabilidade \( 1/10\,000 \).</p>

        <div class="viz" data-viz="contagem" data-params='{"n": 3, "k": 2}'></div>
        <p>No visual acima, olhe o quadro "ordenado com reposição": para \( n=3 \) e \( k=2 \) aparecem \( 3^2=9 \) pares, inclusive (a,a) e os pares com a ordem trocada, (a,b) e (b,a).</p>

        <div class="exemplo"><h4>Exemplo: três lançamentos de dado</h4>
          <p>Lançamos um dado três vezes. Qual a probabilidade de <b>não</b> sair nenhum 6? E de sair <b>pelo menos um</b> 6?</p>
          <p><b>Espaço amostral:</b> ordenado com reposição, \( |S|=6^3=216 \) sequências equiprováveis.</p>
          <p><b>Sem nenhum 6:</b> cada lançamento tem 5 opções, \( |A|=5^3=125 \). Então \( P(A)=125/216\approx 0{,}579 \).</p>
          <p><b>Pelo menos um 6:</b> é o complementar, \( 1-125/216=91/216\approx 0{,}421 \).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> "com reposição" não exige devolver nada fisicamente. Lançar um dado várias vezes é amostragem com reposição, porque o dado "volta" a ter os 6 valores a cada lançamento.</p></div>

        <p>Experimente no Python como o espaço cresce rápido com \( k \):</p>
        <pre class="python">for k in [5, 10, 20, 30]:
    print(k, "moedas ->", 2**k, "sequências possíveis")
print("P(todas caras em 10 lançamentos) =", 1/2**10)</pre>

        <div class="quiz" data-correta="2">
          <p>Uma senha tem 3 letras maiúsculas (A a Z), podendo repetir. Quantas senhas existem?</p>
          <ol><li>26·25·24 = 15 600</li><li>26³ = 17 576</li><li>3²⁶</li></ol>
          <div class="explica">Podendo repetir, cada uma das 3 posições tem 26 opções: \( 26^3=17\,576 \). A opção 1 supõe que não pode repetir. A opção 3 troca a base pelo expoente.</div>
        </div>

        <div class="sintese"><ul>
          <li>Ordenado + com reposição: \( n^k \) resultados.</li>
          <li>Lançamentos repetidos de moeda, dado ou roleta são sempre desse tipo.</li>
          <li>"Pelo menos um": quase sempre vale a pena contar o complementar ("nenhum").</li>
        </ul></div>
      `,
    },
    {
      id: '2-3',
      titulo: 'Ordenado, sem reposição: permutações e arranjos',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_1_2_ordered_without_replacement.php',
      html: String.raw`
        <p>Oito corredores disputam uma prova. De quantos jeitos podem ficar ouro, prata e bronze?</p>

        <div class="ideia"><p><b>Ideia central:</b> sem reposição, cada escolha tira uma opção da mesa. A primeira tem \( n \) opções, a segunda \( n-1 \), a terceira \( n-2 \), e assim por diante.</p></div>

        <p>Pódio: \( 8\cdot7\cdot6=336 \). O ouro tem 8 candidatos; depois que ele é fixado, a prata tem 7; o bronze tem 6.</p>

        <div class="formula">\[ P(n,k)=n(n-1)(n-2)\cdots(n-k+1)=\frac{n!}{(n-k)!} \]</div>

        <p>O símbolo \( n! \) (fatorial) é \( n\cdot(n-1)\cdots2\cdot1 \), e por convenção \( 0!=1 \). Um caso especial importante: ordenar <b>todos</b> os \( n \) itens (\( k=n \)) dá \( n! \) <b>permutações</b>.</p>

        <div class="viz" data-viz="contagem" data-params='{"n": 4, "k": 2}'></div>
        <p>Veja o quadro "ordenado sem reposição": com \( n=4 \) e \( k=2 \) são \( 4\cdot3=12 \) pares, e nenhum repete elemento.</p>

        <table>
          <tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>10</th></tr>
          <tr><td>n!</td><td>1</td><td>2</td><td>6</td><td>24</td><td>120</td><td>720</td><td>5040</td><td>3 628 800</td></tr>
        </table>

        <div class="exemplo"><h4>Exemplo: dois amigos lado a lado</h4>
          <p>Cinco pessoas sentam em fila ao acaso. Qual a probabilidade de duas delas, Ana e Beto, ficarem juntas?</p>
          <p><b>Total:</b> \( 5!=120 \) filas, todas equiprováveis.</p>
          <p><b>Favoráveis:</b> trate "Ana+Beto" como um bloco. São 4 itens (o bloco e as outras 3 pessoas), então \( 4!=24 \) filas. Dentro do bloco, a ordem pode ser AB ou BA (2 jeitos). Total favorável: \( 24\cdot2=48 \).</p>
          <p><b>Probabilidade:</b> \( 48/120=2/5=0{,}4 \).</p>
        </div>

        <div class="exemplo"><h4>Exemplo: anagramas</h4>
          <p>Quantas palavras (mesmo sem sentido) dá para formar com as letras de AMOR? Todas as letras são diferentes, então \( 4!=24 \). Quantas começam com A? Fixe o A e ordene as outras 3: \( 3!=6 \).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> \( P(n,k) \) usa só os \( k \) primeiros fatores, não o fatorial inteiro. No pódio, \( 8!/5!=336 \), e não \( 8! \).</p></div>

        <div class="quiz" data-correta="1">
          <p>Uma diretoria escolhe presidente, vice e tesoureiro entre 10 candidatos (ninguém acumula cargo). Quantas diretorias distintas são possíveis?</p>
          <ol><li>10·9·8 = 720</li><li>10³ = 1000</li><li>10!</li></ol>
          <div class="explica">Os cargos diferem entre si (ordem importa) e ninguém repete (sem reposição): \( 10\cdot9\cdot8=720=10!/7! \).</div>
        </div>

        <div class="sintese"><ul>
          <li>Ordenado sem reposição: \( P(n,k)=\dfrac{n!}{(n-k)!} \).</li>
          <li>Permutar todos os itens: \( n! \).</li>
          <li>Para "ficar junto": junte num bloco, conte as ordens do bloco e as ordens internas.</li>
        </ul></div>
      `,
    },
    {
      id: '2-4',
      titulo: 'Não ordenado, sem reposição: combinações',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_1_3_unordered_without_replacement.php',
      html: String.raw`
        <p>Dez pessoas, e você precisa formar um comitê de 3. Se a ordem de escolha não importa (só quem está no comitê), de quantas maneiras dá?</p>

        <div class="ideia"><p><b>Ideia central:</b> conte como se a ordem importasse e depois <b>desconte</b> as repetições. Cada comitê de \( k \) pessoas foi contado \( k! \) vezes, uma para cada ordem possível.</p></div>

        <p>Contando com ordem: \( 10\cdot9\cdot8=720 \). Cada comitê de 3 aparece \( 3!=6 \) vezes (ABC, ACB, BAC, ...). Logo \( 720/6=120 \) comitês.</p>

        <div class="formula">\[ \binom{n}{k}=\frac{P(n,k)}{k!}=\frac{n!}{k!\,(n-k)!} \]</div>

        <p>Lê-se "\( n \) escolhe \( k \)" e se chama <b>coeficiente binomial</b>. Ele conta os subconjuntos de tamanho \( k \) de um conjunto com \( n \) elementos.</p>

        <div class="viz" data-viz="contagem" data-params='{"n": 5, "k": 2}'></div>
        <p>No quadro "não ordenado sem reposição" (\( n=5,k=2 \)) aparecem \( \binom52=10 \) pares: (a,b) e (b,a) viraram um só.</p>

        <h3>Propriedades que ajudam a calcular</h3>
        <ul>
          <li><b>Simetria:</b> \( \binom nk=\binom n{n-k} \). Escolher quem entra é o mesmo que escolher quem fica de fora. Por isso \( \binom{50}{48}=\binom{50}{2}=1225 \).</li>
          <li><b>Regra de Pascal:</b> \( \binom nk=\binom{n-1}{k-1}+\binom{n-1}{k} \). Dado um item especial: ou ele está na escolha (\( k-1 \) vagas entre os outros \( n-1 \)), ou não está (\( k \) vagas entre os outros).</li>
          <li><b>Soma:</b> \( \sum_{k=0}^n \binom nk=2^n \), o total de subconjuntos da seção 2-1.</li>
          <li><b>Teorema binomial:</b> \( (a+b)^n=\sum_{k=0}^{n}\binom nk a^k b^{n-k} \).</li>
        </ul>

        <figure class="diagrama">
          <svg viewBox="0 0 420 190" width="100%" role="img" aria-label="Triângulo de Pascal até a linha 5">
            <g fill="currentColor" font-size="15" text-anchor="middle">
              <text x="210" y="22">1</text>
              <text x="190" y="52">1</text><text x="230" y="52">1</text>
              <text x="170" y="82">1</text><text x="210" y="82">2</text><text x="250" y="82">1</text>
              <text x="150" y="112">1</text><text x="190" y="112">3</text><text x="230" y="112">3</text><text x="270" y="112">1</text>
              <text x="130" y="142">1</text><text x="170" y="142">4</text><text x="210" y="142">6</text><text x="250" y="142">4</text><text x="290" y="142">1</text>
              <text x="110" y="172">1</text><text x="150" y="172">5</text><text x="190" y="172" fill="var(--c1)" font-weight="bold">10</text><text x="230" y="172" fill="var(--c1)" font-weight="bold">10</text><text x="270" y="172">5</text><text x="310" y="172">1</text>
            </g>
            <g fill="var(--muted)" font-size="11"><text x="330" y="22">linha 0</text><text x="345" y="172">linha 5: C(5,k)</text></g>
          </svg>
          <figcaption>Triângulo de Pascal: cada número é a soma dos dois de cima. A linha \( n \) lista \( \binom nk \) para \( k=0,\dots,n \).</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: Mega-Sena</h4>
          <p>Escolhem-se 6 números de 60, sem ordem e sem repetição. O número de jogos distintos é \( \binom{60}{6}=50\,063\,860 \). Com um jogo simples, a chance de acertar a sena é \( 1/50\,063\,860\approx 2{,}0\times10^{-8} \).</p>
        </div>

        <div class="exemplo"><h4>Exemplo: duas caras em cinco lançamentos</h4>
          <p>Lançamos uma moeda justa 5 vezes. Qual a probabilidade de saírem exatamente 2 caras?</p>
          <p><b>Total:</b> \( 2^5=32 \) sequências. <b>Favoráveis:</b> escolher em quais 2 das 5 posições estão as caras: \( \binom52=10 \).</p>
          <p><b>Probabilidade:</b> \( 10/32=0{,}3125 \). (Essa ideia é o embrião da distribuição binomial, no capítulo 3.)</p>
        </div>

        <div class="exemplo"><h4>Exemplo: palavras com letras repetidas</h4>
          <p>Quantos anagramas tem BANANA (3 A, 2 N, 1 B)? Escolha as posições dos A: \( \binom63=20 \); depois as dos N entre as 3 restantes: \( \binom32=3 \); o B ocupa a última: 1. Total \( 20\cdot3\cdot1=60=\dfrac{6!}{3!\,2!\,1!} \).</p>
        </div>

        <pre class="python">from math import comb, factorial
print("C(60,6) =", comb(60, 6))
print("mãos de poker (5 de 52):", comb(52, 5))
print("anagramas de BANANA:", factorial(6)//(factorial(3)*factorial(2)))</pre>

        <div class="quiz" data-correta="2">
          <p>Em uma sala de 8 pessoas, cada par troca um aperto de mão. Quantos apertos acontecem?</p>
          <ol><li>8·7 = 56</li><li>C(8,2) = 28</li><li>8² = 64</li></ol>
          <div class="explica">Um aperto envolve um <i>par não ordenado</i>: Ana-Beto é o mesmo que Beto-Ana. \( \binom82=28 \). O 56 conta cada aperto duas vezes.</div>
        </div>

        <div class="sintese"><ul>
          <li>Não ordenado sem reposição: \( \binom nk=\dfrac{n!}{k!(n-k)!} \), é o arranjo dividido por \( k! \).</li>
          <li>Simetria: \( \binom nk=\binom n{n-k} \); soma da linha: \( 2^n \).</li>
          <li>Letras repetidas: \( \dfrac{n!}{n_1!\,n_2!\cdots} \).</li>
        </ul></div>
      `,
    },
    {
      id: '2-5',
      titulo: 'Não ordenado, com reposição: estrelas e barras',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_1_4_unordered_with_replacement.php',
      html: String.raw`
        <p>Uma sorveteria tem 3 sabores. Você leva 5 bolas e pode repetir sabor. Quantas "sacolas" diferentes existem? (O que importa é quantas bolas de cada sabor, não a ordem.)</p>

        <div class="ideia"><p><b>Ideia central:</b> descrever uma sacola é dizer quantas bolas vão para cada sabor. Isso equivale a embaralhar 5 estrelas (as bolas) com 2 barras (as divisórias entre os 3 sabores).</p></div>

        <figure class="diagrama">
          <svg viewBox="0 0 420 110" width="100%" role="img" aria-label="Estrelas e barras: 2 bolas do sabor A, 1 do B, 2 do C">
            <g fill="var(--c1)"><circle cx="40" cy="40" r="10"/><circle cx="80" cy="40" r="10"/></g>
            <g fill="currentColor"><rect x="116" y="26" width="6" height="28"/></g>
            <g fill="var(--c2)"><circle cx="160" cy="40" r="10"/></g>
            <g fill="currentColor"><rect x="196" y="26" width="6" height="28"/></g>
            <g fill="var(--c3)"><circle cx="240" cy="40" r="10"/><circle cx="280" cy="40" r="10"/></g>
            <g fill="currentColor" font-size="13" text-anchor="middle">
              <text x="60" y="85">sabor A: 2</text><text x="160" y="85">sabor B: 1</text><text x="260" y="85">sabor C: 2</text>
              <text x="360" y="45">= 7 posições</text>
            </g>
          </svg>
          <figcaption>Sequência de 7 símbolos (5 bolas e 2 barras). Para decidir onde ficam as barras, escolha 2 das 7 posições.</figcaption>
        </figure>

        <p>Cada sacola corresponde a uma forma de escolher onde ficam as 5 bolas entre 7 posições: \( \binom{7}{5}=21 \).</p>

        <div class="formula">\[ \binom{n+k-1}{k}=\binom{n+k-1}{n-1} \quad\text{(escolher } k \text{ de } n \text{ tipos, com repetição, sem ordem)} \]</div>

        <p>Outra forma de enxergar: o número de soluções inteiras não negativas de \( x_1+x_2+\cdots+x_n=k \), onde \( x_i \) é a quantidade do tipo \( i \).</p>

        <div class="viz" data-viz="contagem" data-params='{"n": 3, "k": 3}'></div>

        <div class="exemplo"><h4>Exemplo: dividir balas</h4>
          <p>Quantas soluções tem \( x_1+x_2+x_3=5 \) com \( x_i\ge0 \)? Pela fórmula, \( \binom{5+3-1}{5}=\binom75=21 \).</p>
          <p>E se cada \( x_i\ge1 \)? Dê 1 a cada um primeiro; sobram 2 balas para distribuir livremente: \( \binom{2+3-1}{2}=\binom42=6 \).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha de probabilidade:</b> os resultados "não ordenados com reposição" <b>não são equiprováveis</b>. Sorteie 2 bolas, com reposição, de uma urna com bolas A, B e C. O resultado {A,A} tem probabilidade \( 1/9 \), mas {A,B} tem \( 2/9 \) (pode sair AB ou BA). Para calcular probabilidades, conte as sequências ordenadas (que são equiprováveis) e só use estrelas e barras para contar "quantidades".</p></div>

        <h3>A tabela das quatro formas</h3>
        <table>
          <tr><th></th><th>Com reposição</th><th>Sem reposição</th></tr>
          <tr><td><b>Ordenado</b></td><td>\( n^k \)</td><td>\( \dfrac{n!}{(n-k)!} \)</td></tr>
          <tr><td><b>Não ordenado</b></td><td>\( \dbinom{n+k-1}{k} \)</td><td>\( \dbinom nk \)</td></tr>
        </table>
        <p><b>Roteiro de decisão:</b> (1) A ordem importa? (2) Pode repetir? Cruze as respostas e escolha a casa. Em dúvida, comece pelo caso ordenado e divida pelo que for "repetido".</p>

        <div class="quiz" data-correta="3">
          <p>Em uma padaria há 4 tipos de pão. De quantas formas dá para comprar 6 pães, sem se importar com a ordem em que o caixa os pega?</p>
          <ol><li>4⁶ = 4096</li><li>C(4,6) = 0</li><li>C(9,6) = 84</li></ol>
          <div class="explica">É não ordenado com reposição: \( \binom{n+k-1}{k}=\binom{4+6-1}{6}=\binom96=84 \). O \( 4^6 \) conta sequências ordenadas; \( \binom46 \) exigiria 6 tipos distintos.</div>
        </div>

        <div class="sintese"><ul>
          <li>Não ordenado com reposição: \( \binom{n+k-1}{k} \) (estrelas e barras).</li>
          <li>Soluções de \( x_1+\cdots+x_n=k \), com \( x_i\ge0 \), têm a mesma contagem.</li>
          <li>Esses resultados <b>não</b> são equiprováveis: para probabilidade, prefira contar sequências ordenadas.</li>
        </ul></div>
      `,
    },
    {
      id: '2-6',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_3_0_chapter2_problems.php',
      html: String.raw`
        <p>Antes de calcular, responda: a ordem importa? Pode repetir? Só então escolha a fórmula.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> Um cardápio tem 3 entradas, 5 pratos e 4 sobremesas. (a) Quantas refeições completas existem? (b) Se alguém escolhe uma ao acaso, qual a chance de ser exatamente a combinação favorita dele?</p>
          <details><summary>Dica</summary><p>Três escolhas em sequência, multiplique.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>(a) \( 3\cdot5\cdot4=60 \). (b) Todas equiprováveis, uma é a favorita: \( 1/60 \).</p>
            <p><b>Resposta:</b> 60 refeições; probabilidade \( 1/60\approx1{,}7\% \).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Uma senha tem 6 caracteres, cada um uma letra minúscula (26) ou um dígito (10). (a) Quantas senhas existem se os caracteres podem repetir? (b) E se nenhum pode repetir?</p>
          <details><summary>Dica</summary><p>(a) ordenado com reposição; (b) ordenado sem reposição, com 36 símbolos.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>(a) \( 36^6=2\,176\,782\,336 \).</p>
            <p>(b) \( 36\cdot35\cdot34\cdot33\cdot32\cdot31=1\,402\,410\,240 \).</p>
            <p><b>Resposta:</b> (a) 2 176 782 336; (b) 1 402 410 240.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>3.</b> Seis amigos se posicionam em fila para uma foto, em ordem aleatória. Qual a probabilidade de dois amigos específicos, Lia e Davi, ficarem exatamente nas duas pontas?</p>
          <details><summary>Dica</summary><p>Total \( 6! \). Para os favoráveis: quem fica em cada ponta (2 jeitos) e a fila dos outros 4.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Total: \( 6!=720 \). Favoráveis: Lia na esquerda e Davi na direita ou o contrário (2 jeitos); os 4 do meio permutam em \( 4!=24 \) jeitos. Favoráveis: \( 2\cdot24=48 \).</p>
            <p>\( P=48/720=1/15 \).</p>
            <p><b>Resposta:</b> \( 1/15\approx0{,}067 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Um grupo tem 7 homens e 5 mulheres. Sorteia-se uma comissão de 4 pessoas. Qual a probabilidade de ter (a) exatamente 2 mulheres? (b) pelo menos 1 mulher?</p>
          <details><summary>Dica</summary><p>Comissão não tem ordem nem repetição: use \( \binom nk \). Em (b), use o complementar.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Total: \( \binom{12}{4}=495 \).</p>
            <p>(a) 2 mulheres e 2 homens: \( \binom52\binom72=10\cdot21=210 \). \( P=210/495=14/33\approx0{,}424 \).</p>
            <p>(b) Complementar: nenhuma mulher, ou seja, 4 homens: \( \binom74=35 \). \( P=1-35/495=92/99\approx0{,}929 \).</p>
            <p><b>Resposta:</b> (a) \( 14/33 \); (b) \( 92/99 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Quantos anagramas tem a palavra ESTATISTICA? Quantos deles começam com a letra E?</p>
          <details><summary>Dica</summary><p>Conte as letras repetidas: E (1), S (2), T (3), A (2), I (2), C (1), num total de 11.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Total: \( \dfrac{11!}{1!\,2!\,3!\,2!\,2!\,1!}=\dfrac{39\,916\,800}{48}=831\,600 \).</p>
            <p>Começando com E, restam 10 letras (S2, T3, A2, I2, C1): \( \dfrac{10!}{2!\,3!\,2!\,2!}=\dfrac{3\,628\,800}{48}=75\,600 \).</p>
            <p><b>Resposta:</b> 831 600 anagramas; 75 600 começam com E.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Três dados justos são lançados. Qual a probabilidade de a soma ser 10?</p>
          <details><summary>Dica</summary><p>Total \( 6^3 \) sequências. Liste os trios sem ordem que somam 10 e conte as ordenações de cada um (6 se os três valores são distintos, 3 se dois são iguais).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Trios que somam 10: {1,3,6}, {1,4,5}, {2,3,5} (valores distintos, 6 ordens cada); {2,2,6}, {2,4,4}, {3,3,4} (dois iguais, 3 ordens cada).</p>
            <p>Favoráveis: \( 3\cdot6+3\cdot3=27 \). Total: 216.</p>
            <p><b>Resposta:</b> \( 27/216=1/8=0{,}125 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> De quantas formas 10 balas idênticas podem ser distribuídas entre 4 crianças, se (a) cada uma pode ficar com zero balas? (b) cada uma precisa receber pelo menos 1?</p>
          <details><summary>Dica</summary><p>Estrelas e barras: 10 estrelas e 3 barras. Em (b), distribua 1 bala a cada criança antes.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>(a) Soluções de \( x_1+x_2+x_3+x_4=10 \), \( x_i\ge0 \): \( \binom{10+4-1}{10}=\binom{13}{3}=286 \).</p>
            <p>(b) Dê 1 a cada uma; sobram 6 balas: \( \binom{6+3}{3}=\binom93=84 \).</p>
            <p><b>Resposta:</b> (a) 286; (b) 84.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> Um conjunto tem 8 elementos. Quantos de seus subconjuntos têm tamanho par (incluindo o vazio)?</p>
          <details><summary>Dica</summary><p>Some \( \binom8k \) para \( k \) par, ou pense: fixe o destino de 7 elementos livremente e deixe o oitavo corrigir a paridade.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Escolha livremente se cada um dos 7 primeiros entra (\( 2^7=128 \) jeitos). Então o oitavo entra ou não, de forma única, para tornar o tamanho par. Logo existem 128.</p>
            <p>Conferindo: \( \binom80+\binom82+\binom84+\binom86+\binom88=1+28+70+28+1=128 \).</p>
            <p><b>Resposta:</b> 128 (metade dos \( 2^8=256 \) subconjuntos).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> Em um grupo de 4 pessoas, cada uma nasce em um dia da semana qualquer (7 opções, todas equiprováveis). Qual a probabilidade de pelo menos duas nascerem no mesmo dia da semana?</p>
          <details><summary>Dica</summary><p>Complementar: todas em dias diferentes. É o mesmo raciocínio do problema do aniversário.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Total (ordenado, com reposição): \( 7^4=2401 \).</p>
            <p>Todos dias diferentes (ordenado, sem reposição): \( 7\cdot6\cdot5\cdot4=840 \).</p>
            <p><b>Resposta:</b> \( 1-840/2401=1561/2401\approx0{,}650 \).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> Uma mão de poker tem 5 cartas de um baralho de 52 (13 valores, 4 naipes). Qual a probabilidade de uma mão ser "dois pares" (dois valores com 2 cartas cada e uma quinta carta de um terceiro valor)?</p>
          <details><summary>Dica</summary><p>Escolha os 2 valores dos pares, os naipes de cada par, e depois a quinta carta (de um dos 11 valores restantes, com 4 naipes cada).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Total: \( \binom{52}{5}=2\,598\,960 \).</p>
            <p>Valores dos dois pares: \( \binom{13}{2}=78 \). Naipes de cada par: \( \binom42\binom42=36 \). Quinta carta: \( 11\cdot4=44 \) opções.</p>
            <p>Favoráveis: \( 78\cdot36\cdot44=123\,552 \).</p>
            <p><b>Resposta:</b> \( 123\,552/2\,598\,960\approx0{,}0475 \) (cerca de 4,75%).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>11.</b> Uma formiga vai de (0,0) a (4,3) em uma grade, dando só passos para a direita (D) ou para cima (C). (a) Quantos caminhos existem? (b) Se ela escolhe um caminho uniformemente ao acaso, qual a probabilidade de passar pelo ponto (2,1)?</p>
          <details><summary>Dica</summary><p>Um caminho é uma sequência de 4 D e 3 C: escolha em quais das 7 posições estão os C. Para (b), conte (0,0) até (2,1) e (2,1) até (4,3) separadamente e multiplique.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>(a) \( \binom73=35 \).</p>
            <p>(b) De (0,0) a (2,1): 2 D e 1 C, \( \binom31=3 \) caminhos. De (2,1) a (4,3): 2 D e 2 C, \( \binom42=6 \) caminhos. Passando por (2,1): \( 3\cdot6=18 \).</p>
            <p><b>Resposta:</b> (a) 35; (b) \( 18/35\approx0{,}514 \).</p></details>
        </div>

        <div class="sintese"><ul>
          <li>Antes de qualquer fórmula, defina: ordem? repetição?</li>
          <li>"Pelo menos um" costuma pedir o complementar.</li>
          <li>Problemas com "grupos" e "escolhas independentes" combinam \( \binom nk \) e multiplicação.</li>
        </ul></div>
      `,
    },
    {
      id: '2-7',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter2/2_1_4_unordered_with_replacement.php',
      html: String.raw`
        <p>Tabela-cola do capítulo 2.</p>

        <table>
          <tr><th>Conceito</th><th>Fórmula</th><th>Quando usar</th></tr>
          <tr><td>Equiprováveis</td><td>\( P(A)=\dfrac{|A|}{|S|} \)</td><td>Resultados com a mesma chance</td></tr>
          <tr><td>Multiplicação</td><td>\( n_1n_2\cdots n_r \)</td><td>Etapas em sequência</td></tr>
          <tr><td>Subconjuntos</td><td>\( 2^n \)</td><td>Cada elemento entra ou não</td></tr>
          <tr><td>Ordenado, com reposição</td><td>\( n^k \)</td><td>Lançamentos repetidos, senhas</td></tr>
          <tr><td>Ordenado, sem reposição</td><td>\( \dfrac{n!}{(n-k)!} \)</td><td>Pódios, cargos, filas</td></tr>
          <tr><td>Permutações</td><td>\( n! \)</td><td>Ordenar todos os itens</td></tr>
          <tr><td>Não ordenado, sem reposição</td><td>\( \dbinom nk \)</td><td>Comitês, mãos de cartas</td></tr>
          <tr><td>Não ordenado, com reposição</td><td>\( \dbinom{n+k-1}{k} \)</td><td>Distribuir objetos idênticos</td></tr>
          <tr><td>Letras repetidas</td><td>\( \dfrac{n!}{n_1!\,n_2!\cdots} \)</td><td>Anagramas</td></tr>
        </table>

        <div class="viz" data-viz="contagem" data-params='{"n": 4, "k": 3}'></div>

        <div class="sintese"><ul>
          <li>Probabilidade com resultados equiprováveis é contar favoráveis e totais.</li>
          <li>As quatro formas: ordem × reposição. Derive; não decore.</li>
          <li>Coeficiente binomial: simetria \( \binom nk=\binom n{n-k} \) e soma \( \sum_k\binom nk=2^n \).</li>
          <li>Resultados não ordenados com reposição não são equiprováveis.</li>
          <li>Truques: complementar para "pelo menos um"; bloco para "juntos".</li>
          <li>Próximo capítulo: variáveis aleatórias discretas. A contagem reaparece na binomial e na hipergeométrica.</li>
        </ul></div>
      `,
    },
  ],
});
