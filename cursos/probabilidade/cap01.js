registrarCapitulo('probabilidade', {
  n: 1,
  titulo: 'Conceitos básicos',
  objetivos: [
    'Entender o que a probabilidade mede e de onde vêm os números',
    'Usar conjuntos (união, interseção, complemento) para descrever eventos',
    'Aplicar os axiomas e a inclusão-exclusão para calcular probabilidades',
    'Raciocinar com probabilidade condicional, independência, probabilidade total e Bayes',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '1-1',
      titulo: 'O que é probabilidade?',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_1_0_what_is_probability.php',
      html: String.raw`
<p>Você vai sair e a previsão diz "70% de chance de chuva". O que esse número quer dizer? Ninguém sabe se vai chover. Mesmo assim, o número ajuda a decidir se você leva o guarda-chuva.</p>
<p><b>Probabilidade é a linguagem para medir incerteza.</b> Ela não diz o que <i>vai</i> acontecer. Ela diz o quão plausível cada coisa é.</p>

<div class="ideia"><p><b>Ideia central:</b> uma probabilidade é um número entre 0 (impossível) e 1 (certo). Há duas formas de enxergá-la, e as duas obedecem às mesmas regras.</p></div>

<h3>Duas leituras do mesmo número</h3>
<table>
<tr><th>Frequência relativa</th><th>Grau de crença</th></tr>
<tr><td>Se eu repetir o experimento muitas vezes, em que fração delas o evento acontece?</td><td>Quão confiante estou de que o evento acontece, dado o que sei?</td></tr>
<tr><td>Ex.: lançar uma moeda 10 000 vezes → cerca de 50% de caras.</td><td>Ex.: "acho que há 30% de chance de meu time ganhar o campeonato".</td></tr>
<tr><td>Funciona bem para coisas repetíveis.</td><td>Funciona também para eventos únicos.</td></tr>
</table>

<div class="exemplo"><h4>Frequência na prática</h4>
<p>Uma moeda honesta tem P(cara) = 0,5. Se você lançá-la 10 vezes, pode sair 7 caras (70%). Com 1000 lançamentos, a proporção fica bem mais perto de 50%. O visual abaixo mostra isso acontecendo.</p></div>

<div class="viz" data-viz="moeda" data-params='{"p":0.5}'></div>

<p>Esse fenômeno, a proporção se estabilizar perto de p, é a <b>lei dos grandes números</b>, que você vai estudar a fundo no capítulo 7. Por enquanto, guarde a intuição: <b>probabilidade é a frequência "de longo prazo"</b>.</p>

<div class="atencao"><p><b>Pegadinha:</b> depois de 5 caras seguidas, a moeda <i>não</i> fica "devendo" coroas. Ela não tem memória. A proporção converge porque os próximos milhares de lançamentos diluem o desvio, não porque ele é compensado.</p></div>

<div class="quiz" data-correta="3">
  <p>Uma moeda honesta deu 6 caras seguidas. Qual a probabilidade de dar cara no 7º lançamento?</p>
  <ol><li>Menor que 0,5, porque está na hora de sair coroa</li><li>Maior que 0,5, porque a moeda está "quente"</li><li>Exatamente 0,5</li></ol>
  <div class="explica">Os lançamentos são independentes: o passado não muda a chance do próximo. Acreditar no contrário tem nome, é a "falácia do apostador".</div>
</div>

<div class="sintese"><ul>
<li>Probabilidade mede incerteza com um número em [0, 1].</li>
<li>Pode ser lida como frequência de longo prazo ou como grau de crença.</li>
<li>Em muitas repetições, a frequência observada se aproxima da probabilidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-2',
      titulo: 'Conjuntos e diagramas de Venn',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_2_0_review_set_theory.php',
      html: String.raw`
<p>Para falar de "o dado deu par" ou "a peça tem defeito", precisamos de uma linguagem precisa para coleções de resultados. Essa linguagem é a dos <b>conjuntos</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> um conjunto é uma coleção de elementos distintos. Em probabilidade, cada <b>evento</b> é um conjunto de resultados possíveis.</p></div>

<h3>Vocabulário mínimo</h3>
<table>
<tr><th>Símbolo</th><th>Lê-se</th><th>Exemplo com o dado</th></tr>
<tr><td>\( S \)</td><td>conjunto universo (tudo que pode acontecer)</td><td>\( S=\{1,2,3,4,5,6\} \)</td></tr>
<tr><td>\( a \in A \)</td><td>a pertence a A</td><td>\( 2 \in \{2,4,6\} \)</td></tr>
<tr><td>\( A \subset B \)</td><td>A está contido em B</td><td>\( \{2\} \subset \{2,4,6\} \)</td></tr>
<tr><td>\( \varnothing \)</td><td>conjunto vazio</td><td>"sair 7 num dado comum"</td></tr>
<tr><td>\( A = B \)</td><td>mesmos elementos</td><td>\( \{\text{pares}\} = \{2,4,6\} \)</td></tr>
</table>

<h3>Conjuntos que você vai encontrar</h3>
<ul>
<li><b>Naturais</b> \( \mathbb{N}=\{1,2,3,\dots\} \), <b>inteiros</b> \( \mathbb{Z} \), <b>racionais</b> \( \mathbb{Q} \), <b>reais</b> \( \mathbb{R} \).</li>
<li><b>Intervalos</b>: \( [0,1] \) inclui as pontas; \( (0,1) \) não inclui; \( [0,1) \) inclui só o 0.</li>
</ul>

<h3>Diagramas de Venn</h3>
<p>Desenhamos o universo \( S \) como um retângulo e cada conjunto como um círculo. A posição dos círculos mostra o que eles têm em comum. Clique nas operações e veja que região cada uma pinta:</p>

<div class="viz" data-viz="venn" data-params='{"conjuntos":2,"ops":["A∪B","A∩B","Aᶜ","A−B","A△B","(A∪B)ᶜ"]}'></div>

<div class="exemplo"><h4>Identificando subconjuntos</h4>
<p>Seja \( A=\{1,2,3\} \), \( B=\{1,2,3,4,5\} \). Todo elemento de A está em B, então \( A\subset B \). No Venn, o círculo A fica <i>dentro</i> do círculo B. Já \( B \not\subset A \), porque 4 está em B mas não em A.</p></div>

<div class="quiz" data-correta="2">
  <p>Qual destes intervalos contém o número 1?</p>
  <ol><li>\( (0,1) \)</li><li>\( (0,1] \)</li><li>\( [2,3] \)</li></ol>
  <div class="explica">O colchete "]" inclui a ponta direita, então 1 pertence a \( (0,1] \). Em \( (0,1) \) o 1 fica de fora.</div>
</div>

<div class="sintese"><ul>
<li>Evento = conjunto de resultados; S = todos os resultados possíveis.</li>
<li>\( \in \) liga elemento a conjunto; \( \subset \) liga conjunto a conjunto.</li>
<li>Diagramas de Venn tornam as relações entre eventos visíveis.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-3',
      titulo: 'Operações com conjuntos',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_2_2_set_operations.php',
      html: String.raw`
<p>"Choveu <b>ou</b> fez frio", "choveu <b>e</b> fez frio", "<b>não</b> choveu". Em conjuntos, cada conectivo vira uma operação.</p>

<table>
<tr><th>Operação</th><th>Símbolo</th><th>Em palavras</th><th>Dado: A = pares, B = {1, 2, 3}</th></tr>
<tr><td>União</td><td>\( A\cup B \)</td><td>A <b>ou</b> B</td><td>\( \{1,2,3,4,6\} \)</td></tr>
<tr><td>Interseção</td><td>\( A\cap B \)</td><td>A <b>e</b> B</td><td>\( \{2\} \)</td></tr>
<tr><td>Complemento</td><td>\( A^c \)</td><td><b>não</b> A</td><td>\( \{1,3,5\} \)</td></tr>
<tr><td>Diferença</td><td>\( A-B \)</td><td>A, mas não B</td><td>\( \{4,6\} \)</td></tr>
</table>

<p>Dois conjuntos são <b>disjuntos</b> (mutuamente exclusivos) quando \( A\cap B=\varnothing \): não têm nada em comum. Uma <b>partição</b> de S é uma coleção de conjuntos disjuntos que, juntos, cobrem S inteiro, como fatias de uma pizza.</p>

<figure class="diagrama">
<svg viewBox="0 0 360 150" width="360">
  <rect x="10" y="10" width="340" height="130" rx="8" style="fill:none;stroke:currentColor"/>
  <line x1="120" y1="10" x2="100" y2="140" style="stroke:currentColor"/>
  <line x1="230" y1="10" x2="250" y2="140" style="stroke:currentColor"/>
  <line x1="240" y1="75" x2="350" y2="75" style="stroke:currentColor"/>
  <text x="55" y="80" style="fill:var(--c1);font-weight:700">A₁</text>
  <text x="165" y="80" style="fill:var(--c2);font-weight:700">A₂</text>
  <text x="290" y="48" style="fill:var(--c3);font-weight:700">A₃</text>
  <text x="290" y="112" style="fill:var(--c5);font-weight:700">A₄</text>
  <text x="18" y="26" style="fill:currentColor;font-size:12px">S</text>
</svg>
<figcaption>Partição: A₁, …, A₄ não se sobrepõem e juntos formam S.</figcaption>
</figure>

<h3>As leis de De Morgan</h3>
<p>São as regras mais úteis do capítulo. Elas dizem como o "não" passa para dentro de um "ou" e de um "e":</p>
<div class="formula">\[ (A\cup B)^c = A^c\cap B^c \qquad\qquad (A\cap B)^c = A^c\cup B^c \]</div>
<p>Em palavras: "não (chover ou fazer frio)" é o mesmo que "não chover <b>e</b> não fazer frio". Confira no visual: clique em (A∪B)ᶜ e depois em Aᶜ∩Bᶜ. As regiões são idênticas.</p>

<div class="viz" data-viz="venn" data-params='{"conjuntos":2,"ops":["(A∪B)ᶜ","Aᶜ∩Bᶜ","(A∩B)ᶜ","Aᶜ∪Bᶜ"]}'></div>

<h3>Distributividade (com três conjuntos)</h3>
<div class="formula">\[ A\cap(B\cup C)=(A\cap B)\cup(A\cap C) \qquad A\cup(B\cap C)=(A\cup B)\cap(A\cup C) \]</div>
<div class="viz" data-viz="venn" data-params='{"conjuntos":3}'></div>

<div class="exemplo"><h4>Usando De Morgan</h4>
<p>Numa turma, A = "fez a prova 1" e B = "fez a prova 2". O conjunto "não fez nenhuma prova" é \( A^c\cap B^c \), que por De Morgan é \( (A\cup B)^c \): o complemento de "fez pelo menos uma". Essa troca transforma muitos problemas difíceis em fáceis.</p></div>

<div class="quiz" data-correta="1">
  <p>Qual expressão equivale a "não é verdade que A e B ocorrem juntos"?</p>
  <ol><li>\( A^c\cup B^c \)</li><li>\( A^c\cap B^c \)</li><li>\( A\cup B \)</li></ol>
  <div class="explica">\( (A\cap B)^c=A^c\cup B^c \): basta um dos dois falhar. A opção 2 exigiria que os dois falhassem.</div>
</div>

<div class="sintese"><ul>
<li>União = "ou", interseção = "e", complemento = "não".</li>
<li>Disjuntos não se sobrepõem; uma partição fatia S em pedaços disjuntos.</li>
<li>De Morgan: o complemento troca ∪ por ∩ e vice-versa.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-4',
      titulo: 'Cardinalidade e funções',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php',
      html: String.raw`
<p>Quantos resultados um experimento tem? Às vezes 6 (um dado), às vezes infinitos (o tempo até um ônibus chegar). Mas há dois "tamanhos" de infinito, e a diferença importa.</p>

<div class="ideia"><p><b>Ideia central:</b> conjuntos podem ser <b>finitos</b>, <b>infinitos contáveis</b> (dá para listar: 1º, 2º, 3º…) ou <b>incontáveis</b> (não dá para listar, como um intervalo de reais). Isso separa a probabilidade <i>discreta</i> da <i>contínua</i>.</p></div>

<table>
<tr><th>Tipo</th><th>Exemplos</th><th>Em probabilidade</th></tr>
<tr><td>Finito</td><td>\( \{1,\dots,6\} \), cartas de um baralho</td><td>somamos probabilidades</td></tr>
<tr><td>Infinito contável</td><td>\( \mathbb{N} \), \( \mathbb{Z} \), \( \mathbb{Q} \)</td><td>somamos séries</td></tr>
<tr><td>Incontável</td><td>\( [0,1] \), \( \mathbb{R} \)</td><td>integramos (capítulo 4)</td></tr>
</table>

<p>A <b>cardinalidade</b> \( |A| \) é o número de elementos de um conjunto finito. Uma regra que volta o tempo todo:</p>
<div class="formula">\[ |A\cup B| = |A| + |B| - |A\cap B| \]</div>
<p>Subtraímos a interseção porque ela foi contada duas vezes. Essa é a semente da <b>inclusão-exclusão</b>.</p>

<div class="exemplo"><h4>Contando alunos</h4>
<p>30 alunos fazem inglês, 20 fazem espanhol e 8 fazem os dois. Quantos fazem pelo menos uma língua? \( 30+20-8=42 \).</p></div>

<h3>Funções</h3>
<p>Uma <b>função</b> \( f:A\to B \) associa a <i>cada</i> elemento de A <i>exatamente um</i> elemento de B. A é o domínio; B é o contradomínio; o conjunto de valores realmente atingidos é a imagem. Isso será crucial no capítulo 3: uma <b>variável aleatória</b> é justamente uma função que leva cada resultado do experimento a um número.</p>

<figure class="diagrama">
<svg viewBox="0 0 340 150" width="340">
  <ellipse cx="70" cy="75" rx="50" ry="62" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <ellipse cx="270" cy="75" rx="50" ry="62" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <text x="58" y="45" style="fill:currentColor">cara</text><text x="50" y="110" style="fill:currentColor">coroa</text>
  <text x="265" y="45" style="fill:currentColor">1</text><text x="265" y="110" style="fill:currentColor">0</text><text x="265" y="78" style="fill:var(--muted)">7</text>
  <line x1="95" y1="41" x2="255" y2="41" style="stroke:currentColor" marker-end="url(#ar1)"/>
  <line x1="95" y1="106" x2="255" y2="106" style="stroke:currentColor" marker-end="url(#ar1)"/>
  <defs><marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <text x="50" y="148" style="fill:var(--c1);font-size:12px">domínio</text><text x="235" y="148" style="fill:var(--c2);font-size:12px">contradomínio</text>
</svg>
<figcaption>f(cara) = 1, f(coroa) = 0. O 7 está no contradomínio, mas não na imagem.</figcaption>
</figure>

<div class="quiz" data-correta="2">
  <p>O conjunto dos números racionais entre 0 e 1 é…</p>
  <ol><li>finito</li><li>infinito contável</li><li>incontável</li></ol>
  <div class="explica">Dá para listar os racionais (por exemplo, ordenando por denominador), então eles são contáveis, apesar de serem "densos". Já o intervalo real [0, 1] é incontável.</div>
</div>

<div class="sintese"><ul>
<li>Finito / contável / incontável: o tipo de S decide se somamos ou integramos.</li>
<li>\( |A\cup B|=|A|+|B|-|A\cap B| \).</li>
<li>Função: cada entrada tem exatamente uma saída. Variáveis aleatórias são funções.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-5',
      titulo: 'Experimentos aleatórios e eventos',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_3_1_random_experiments.php',
      html: String.raw`
<p>Lançar um dado, medir a altura de uma pessoa sorteada, contar quantos e-mails chegam numa hora. Em todos, sabemos o que <i>pode</i> acontecer, mas não o que <i>vai</i> acontecer.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>experimento aleatório</b> tem resultados incertos. O conjunto de todos os resultados possíveis é o <b>espaço amostral</b> S. Um <b>evento</b> é qualquer subconjunto de S.</p></div>

<table>
<tr><th>Experimento</th><th>Espaço amostral S</th><th>Um evento</th></tr>
<tr><td>Lançar uma moeda</td><td>\( \{H, T\} \)</td><td>"cara" = \( \{H\} \)</td></tr>
<tr><td>Lançar um dado</td><td>\( \{1,\dots,6\} \)</td><td>"par" = \( \{2,4,6\} \)</td></tr>
<tr><td>Lançar duas moedas</td><td>\( \{HH, HT, TH, TT\} \)</td><td>"pelo menos uma cara" = \( \{HH,HT,TH\} \)</td></tr>
<tr><td>Tempo de espera do ônibus (min)</td><td>\( [0,\infty) \)</td><td>"esperar mais de 10 min" = \( (10,\infty) \)</td></tr>
</table>

<p>Dizemos que o evento A <b>ocorreu</b> se o resultado observado pertence a A. Se o dado deu 4, os eventos "par", "maior que 3" e S ocorreram; "ímpar" não.</p>

<div class="atencao"><p><b>Pegadinha:</b> o espaço amostral depende do que você registra. Em "duas moedas", se você anota só o <i>número</i> de caras, S = {0, 1, 2}. Mas esses três resultados <b>não</b> são igualmente prováveis: 1 cara acontece de dois jeitos (HT e TH). Escolher S com resultados equiprováveis facilita muito as contas.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 380 140" width="380">
  <text x="10" y="70" style="fill:currentColor">início</text>
  <line x1="50" y1="66" x2="120" y2="36" style="stroke:currentColor"/><line x1="50" y1="66" x2="120" y2="100" style="stroke:currentColor"/>
  <text x="125" y="40" style="fill:var(--c1);font-weight:700">H</text><text x="125" y="104" style="fill:var(--c2);font-weight:700">T</text>
  <line x1="140" y1="36" x2="220" y2="18" style="stroke:currentColor"/><line x1="140" y1="36" x2="220" y2="54" style="stroke:currentColor"/>
  <line x1="140" y1="100" x2="220" y2="86" style="stroke:currentColor"/><line x1="140" y1="100" x2="220" y2="122" style="stroke:currentColor"/>
  <text x="226" y="22" style="fill:currentColor">HH</text><text x="226" y="58" style="fill:currentColor">HT</text>
  <text x="226" y="90" style="fill:currentColor">TH</text><text x="226" y="126" style="fill:currentColor">TT</text>
  <text x="272" y="22" style="fill:var(--muted);font-size:12px">2 caras</text><text x="272" y="58" style="fill:var(--muted);font-size:12px">1 cara</text>
  <text x="272" y="90" style="fill:var(--muted);font-size:12px">1 cara</text><text x="272" y="126" style="fill:var(--muted);font-size:12px">0 caras</text>
</svg>
<figcaption>Árvore de duas moedas: 4 resultados equiprováveis. "1 cara" aparece duas vezes.</figcaption>
</figure>

<div class="quiz" data-correta="3">
  <p>Lançamos um dado. Qual destes eventos ocorre se sair 5?</p>
  <ol><li>"par"</li><li>"menor que 5"</li><li>"ímpar ou maior que 4"</li></ol>
  <div class="explica">5 é ímpar (e também maior que 4), então pertence a "ímpar ou maior que 4".</div>
</div>

<div class="sintese"><ul>
<li>Experimento aleatório → espaço amostral S → eventos (subconjuntos de S).</li>
<li>Um evento ocorre se o resultado cai dentro dele.</li>
<li>Prefira espaços amostrais com resultados igualmente prováveis.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-6',
      titulo: 'Os axiomas da probabilidade',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_3_2_probability.php',
      html: String.raw`
<p>Toda a teoria da probabilidade sai de apenas <b>três regras</b>. Qualquer forma de atribuir números a eventos que respeite essas regras é uma probabilidade válida.</p>

<div class="formula">
\[ \textbf{1.}\ \ P(A)\ge 0 \qquad \textbf{2.}\ \ P(S)=1 \]
\[ \textbf{3.}\ \ \text{se } A_1, A_2, \dots \text{ são disjuntos: } P(A_1\cup A_2\cup\cdots)=P(A_1)+P(A_2)+\cdots \]
</div>

<div class="ideia"><p><b>Ideia central:</b> pense em probabilidade como uma quantidade de "massa" (ou areia) espalhada sobre S. A massa total é 1, nunca é negativa, e a massa de pedaços que não se sobrepõem se soma.</p></div>

<h3>Consequências imediatas (decore estas)</h3>
<table>
<tr><th>Regra</th><th>Por quê</th></tr>
<tr><td>\( P(A^c)=1-P(A) \)</td><td>A e Aᶜ são disjuntos e juntos formam S.</td></tr>
<tr><td>\( P(\varnothing)=0 \)</td><td>É o complemento de S.</td></tr>
<tr><td>\( P(A)\le 1 \)</td><td>Porque \( P(A^c)\ge 0 \).</td></tr>
<tr><td>Se \( A\subset B \), então \( P(A)\le P(B) \)</td><td>B = A ∪ (B − A), pedaços disjuntos.</td></tr>
<tr><td>\( P(A-B)=P(A)-P(A\cap B) \)</td><td>A = (A − B) ∪ (A ∩ B), disjuntos.</td></tr>
</table>

<div class="exemplo"><h4>O truque do complemento</h4>
<p>Lançamos 3 moedas. P(pelo menos uma cara)? Em vez de somar os casos com 1, 2 ou 3 caras, olhe o oposto: "nenhuma cara" = TTT, que tem probabilidade \( 1/8 \). Logo P(pelo menos uma cara) = \( 1-1/8=7/8 \).</p></div>

<div class="atencao"><p><b>Pegadinha:</b> o axioma 3 só vale para eventos <b>disjuntos</b>. Somar P(A) + P(B) quando A e B se sobrepõem conta a interseção duas vezes. Na próxima seção você vê como corrigir isso.</p></div>

<div class="quiz" data-correta="2">
  <p>Se P(A) = 0,3, quanto vale P(Aᶜ)?</p>
  <ol><li>0,3</li><li>0,7</li><li>não dá para saber</li></ol>
  <div class="explica">P(Aᶜ) = 1 − P(A) = 0,7, sempre.</div>
</div>

<div class="sintese"><ul>
<li>Três axiomas: não negatividade, P(S) = 1 e aditividade para disjuntos.</li>
<li>Complemento: \( P(A^c)=1-P(A) \). Use quando "pelo menos um" aparecer.</li>
<li>Evento maior → probabilidade maior ou igual.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-7',
      titulo: 'Calculando probabilidades: inclusão-exclusão',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_3_3_finding_probabilities.php',
      html: String.raw`
<p>40% dos clientes compram café, 30% compram pão e 15% compram os dois. Que fração compra pelo menos um? Somar 40 + 30 conta duas vezes quem comprou ambos.</p>

<div class="formula">\[ P(A\cup B)=P(A)+P(B)-P(A\cap B) \]</div>
<p>No exemplo: \( 0{,}40+0{,}30-0{,}15=0{,}55 \). Logo 55% compram pelo menos um item, e 45% não compram nenhum dos dois (complemento!).</p>

<h3>Com três eventos</h3>
<div class="formula">\[ P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C) \]</div>
<div class="ideia"><p><b>Ideia central:</b> some os individuais, subtraia as interseções duplas, some de volta a tripla. Os sinais alternam. Cada região do Venn termina contada exatamente uma vez.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 300 220" width="300">
  <circle cx="115" cy="85" r="65" style="fill:var(--c1);opacity:.25;stroke:var(--c1)"/>
  <circle cx="185" cy="85" r="65" style="fill:var(--c2);opacity:.25;stroke:var(--c2)"/>
  <circle cx="150" cy="145" r="65" style="fill:var(--c3);opacity:.25;stroke:var(--c3)"/>
  <text x="80" y="70" style="fill:currentColor;font-size:13px">1</text><text x="212" y="70" style="fill:currentColor;font-size:13px">1</text><text x="145" y="190" style="fill:currentColor;font-size:13px">1</text>
  <text x="140" y="62" style="fill:currentColor;font-size:13px">2−1</text><text x="96" y="140" style="fill:currentColor;font-size:13px">2−1</text><text x="176" y="140" style="fill:currentColor;font-size:13px">2−1</text>
  <text x="128" y="110" style="fill:currentColor;font-size:12px;font-weight:700">3−3+1</text>
  <text x="70" y="20" style="fill:var(--c1);font-weight:700">A</text><text x="220" y="20" style="fill:var(--c2);font-weight:700">B</text><text x="230" y="205" style="fill:var(--c3);font-weight:700">C</text>
</svg>
<figcaption>Cada região acaba contada 1 vez. No centro: somado 3 vezes, subtraído 3 vezes, somado 1 vez.</figcaption>
</figure>

<div class="exemplo"><h4>Três assinaturas</h4>
<p>Numa cidade, 50% assinam streaming A, 40% B, 30% C; 20% assinam A e B, 15% A e C, 10% B e C, e 5% os três. P(pelo menos uma) = 0,50 + 0,40 + 0,30 − 0,20 − 0,15 − 0,10 + 0,05 = <b>0,80</b>.</p></div>

<div class="quiz" data-correta="1">
  <p>P(A) = 0,6, P(B) = 0,5 e P(A ∪ B) = 0,8. Quanto vale P(A ∩ B)?</p>
  <ol><li>0,3</li><li>1,1</li><li>0,1</li></ol>
  <div class="explica">Rearranjando: P(A∩B) = P(A) + P(B) − P(A∪B) = 0,6 + 0,5 − 0,8 = 0,3.</div>
</div>

<div class="sintese"><ul>
<li>"Ou" com sobreposição: some e subtraia a interseção.</li>
<li>Para n eventos, os sinais alternam: +individuais, −pares, +triplas, …</li>
<li>Junto com o complemento, isso resolve a maioria dos problemas de "pelo menos um".</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-8',
      titulo: 'Modelos discretos: resultados igualmente prováveis',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_3_4_discrete_models.php',
      html: String.raw`
<p>Quando S é finito (ou contável), basta dar a probabilidade de cada resultado. A de um evento é a soma dos resultados que ele contém.</p>
<div class="formula">\[ P(A)=\sum_{s\in A} P(\{s\}) \]</div>

<p>O caso mais comum é quando todos os N resultados são <b>igualmente prováveis</b>. Aí a probabilidade vira contagem:</p>
<div class="formula">\[ P(A)=\frac{|A|}{|S|}=\frac{\text{casos favoráveis}}{\text{casos possíveis}} \]</div>

<div class="exemplo"><h4>Soma de dois dados</h4>
<p>Com dois dados há 36 pares \( (i,j) \) igualmente prováveis. Soma 7 acontece em (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 casos. Logo \( P(\text{soma}=7)=6/36=1/6 \). Já a soma 2 só acontece em (1,1): \( 1/36 \).</p></div>

<table>
<tr><th>Soma</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
<tr><th>Casos</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr>
</table>

<p>Contar casos pode ficar difícil rapidamente. Um exemplo clássico e surpreendente é o problema do aniversário: numa sala com n pessoas, qual a chance de duas fazerem aniversário no mesmo dia? O truque é calcular o complemento ("todos diferentes"):</p>
<div class="formula">\[ P(\text{todos diferentes})=\frac{365}{365}\cdot\frac{364}{365}\cdots\frac{365-n+1}{365} \]</div>

<div class="viz" data-viz="aniversario"></div>

<div class="atencao"><p><b>Pegadinha:</b> "casos favoráveis ÷ casos possíveis" só funciona se os casos forem <b>igualmente prováveis</b>. "Ganhar ou não ganhar na loteria" são dois casos, mas a chance não é 1/2!</p></div>

<p>O capítulo 2 inteiro é dedicado a técnicas de contagem para esses problemas.</p>

<div class="quiz" data-correta="2">
  <p>Dois dados honestos. Qual a probabilidade de a soma ser 10?</p>
  <ol><li>1/11</li><li>3/36</li><li>2/36</li></ol>
  <div class="explica">(4,6), (5,5), (6,4): 3 casos de 36, ou seja, 3/36 = 1/12. O 1/11 seria tratar as 11 somas como equiprováveis, o que é falso. E 2/36 esquece que (4,6) e (6,4) são resultados diferentes.</div>
</div>

<div class="sintese"><ul>
<li>Discreto: some as probabilidades dos resultados do evento.</li>
<li>Equiprováveis: P(A) = |A| / |S|.</li>
<li>Para "pelo menos dois iguais", calcule "todos diferentes" e use o complemento.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-9',
      titulo: 'Modelos contínuos',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_3_5_continuous_models.php',
      html: String.raw`
<p>Escolha um número "ao acaso" entre 0 e 1. Qual a chance de sair exatamente 0,5? Existem infinitos (incontáveis) números no intervalo, então a chance de um ponto específico só pode ser <b>zero</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> em espaços contínuos, a probabilidade fica nos <b>intervalos</b> (comprimentos, áreas), não nos pontos. Um evento com probabilidade 0 ainda pode acontecer.</p></div>

<p>No modelo "uniforme em [0, 1]", a probabilidade de um intervalo é o seu comprimento:</p>
<div class="formula">\[ P([a,b]) = b-a \qquad (0\le a\le b\le 1) \]</div>

<div class="exemplo"><h4>Encontro no café</h4>
<p>Você chega num horário uniforme entre 12h00 e 13h00. P(chegar entre 12h15 e 12h30) = 15/60 = 0,25. P(chegar exatamente às 12h20min00s) = 0. Por isso, num modelo contínuo, tanto faz \( [a,b] \) ou \( (a,b) \): os pontos das pontas não pesam nada.</p></div>

<p>Em duas dimensões, a mesma ideia usa <b>áreas</b>. Se um ponto cai uniformemente num quadrado de lado 1, a chance de cair numa região é a área dela.</p>

<figure class="diagrama">
<svg viewBox="0 0 220 220" width="220">
  <rect x="20" y="20" width="180" height="180" style="fill:none;stroke:currentColor"/>
  <path d="M20,200 A180,180 0 0 1 200,20 L20,20 Z" style="fill:none"/>
  <path d="M20,20 L20,200 A180,180 0 0 0 200,20 Z" style="fill:none"/>
  <path d="M20,200 L20,20 A180,180 0 0 1 200,200 Z" style="fill:var(--c1);opacity:.3;stroke:var(--c1)"/>
  <text x="70" y="140" style="fill:currentColor;font-size:13px">área = π/4</text>
  <text x="10" y="215" style="fill:var(--muted);font-size:11px">0</text><text x="195" y="215" style="fill:var(--muted);font-size:11px">1</text>
</svg>
<figcaption>Ponto uniforme no quadrado [0,1]²: P(cair no quarto de círculo) = π/4 ≈ 0,785. (Isso permite estimar π por simulação, veja o capítulo 14.)</figcaption>
</figure>

<p>Para distribuições não uniformes, o comprimento vira uma <b>integral de uma densidade</b>. Você verá isso com calma no capítulo 4. O visual abaixo dá uma prévia: a área sombreada é a probabilidade.</p>

<div class="viz" data-viz="continua" data-params='{"dist":"uniforme","valores":{"a":0,"b":1},"de":0.25,"ate":0.5}'></div>

<div class="quiz" data-correta="1">
  <p>X é uniforme em [0, 10]. Quanto vale P(2 ≤ X ≤ 5)?</p>
  <ol><li>0,3</li><li>3</li><li>0,5</li></ol>
  <div class="explica">Comprimento do intervalo dividido pelo comprimento total: (5 − 2)/10 = 0,3.</div>
</div>

<div class="sintese"><ul>
<li>Contínuo: probabilidade de um ponto é 0; a probabilidade mora em intervalos e áreas.</li>
<li>Uniforme: P = comprimento (ou área) do evento ÷ comprimento (ou área) total.</li>
<li>Generalização: integrar uma densidade (capítulo 4).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-10',
      titulo: 'Probabilidade condicional',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_4_0_conditional_probability.php',
      html: String.raw`
<p>Um dado foi lançado e alguém conta: "saiu um número par". Agora, qual a chance de ter saído 6? Antes era 1/6. Com a informação, o mundo encolheu para {2, 4, 6}, e a chance vira 1/3.</p>

<div class="ideia"><p><b>Ideia central:</b> condicionar em B significa <b>passar a viver dentro de B</b>. O novo universo é B, e reescalamos as probabilidades para que B tenha probabilidade 1.</p></div>

<div class="formula">\[ P(A\mid B)=\frac{P(A\cap B)}{P(B)}, \qquad P(B)>0 \]</div>

<figure class="diagrama">
<svg viewBox="0 0 420 150" width="420">
  <rect x="5" y="5" width="190" height="140" rx="8" style="fill:none;stroke:currentColor"/>
  <circle cx="75" cy="75" r="50" style="fill:var(--c1);opacity:.2;stroke:var(--c1)"/>
  <circle cx="125" cy="75" r="50" style="fill:var(--c2);opacity:.2;stroke:var(--c2)"/>
  <text x="45" y="80" style="fill:var(--c1);font-weight:700">A</text><text x="145" y="80" style="fill:var(--c2);font-weight:700">B</text>
  <text x="12" y="22" style="fill:currentColor;font-size:12px">S</text>
  <text x="205" y="80" style="fill:currentColor;font-size:22px">→</text>
  <circle cx="320" cy="75" r="62" style="fill:var(--c2);opacity:.15;stroke:var(--c2);stroke-width:2"/>
  <path d="M300,25 A62,62 0 0 0 300,125 A50,50 0 0 0 300,25 Z" style="fill:var(--c1);opacity:.35"/>
  <text x="275" y="80" style="fill:currentColor;font-size:12px">A∩B</text>
  <text x="340" y="22" style="fill:var(--c2);font-size:12px">novo universo: B</text>
</svg>
<figcaption>P(A | B): que fração de B também está em A.</figcaption>
</figure>

<p>Rearranjando, vem a <b>regra do produto</b>, muito usada em árvores:</p>
<div class="formula">\[ P(A\cap B)=P(B)\,P(A\mid B)=P(A)\,P(B\mid A) \]</div>

<div class="exemplo"><h4>Duas cartas sem reposição</h4>
<p>Tiramos duas cartas de um baralho de 52. P(as duas serem ases)? A primeira é ás com prob. 4/52. Dado isso, restam 3 ases em 51 cartas: \( P=\frac{4}{52}\cdot\frac{3}{51}=\frac{1}{221}\approx 0{,}0045 \).</p></div>

<div class="atencao"><p><b>Pegadinha:</b> \( P(A\mid B)\ne P(B\mid A) \) em geral. A chance de alguém ter febre dado que tem gripe é alta. A chance de ter gripe dado que tem febre é bem menor (febre tem muitas causas).</p></div>

<h3>Um clássico: Monty Hall</h3>
<p>Num programa, há 3 portas: atrás de uma está um carro, atrás das outras, bodes. Você escolhe uma porta. O apresentador, que sabe onde está o carro, abre outra porta com um bode e oferece a troca. Vale trocar? Jogue algumas vezes e depois simule:</p>
<div class="viz" data-viz="monty-hall"></div>
<p>Trocar ganha em 2/3 das vezes. Por quê? Sua primeira escolha acerta com prob. 1/3. Nos outros 2/3 dos casos, o carro está numa das outras portas, e o apresentador acabou de eliminar a errada para você. A informação dele <b>não é neutra</b>: ele nunca abre a porta do carro.</p>

<div class="quiz" data-correta="2">
  <p>Uma família tem 2 filhos e sabemos que pelo menos um é menino. Qual a probabilidade de os dois serem meninos? (Suponha MM, MF, FM, FF equiprováveis.)</p>
  <ol><li>1/2</li><li>1/3</li><li>1/4</li></ol>
  <div class="explica">"Pelo menos um menino" deixa {MM, MF, FM}, e só MM serve: 1/3. A intuição de 1/2 vem de confundir com "o mais velho é menino".</div>
</div>

<div class="sintese"><ul>
<li>\( P(A\mid B)=P(A\cap B)/P(B) \): reescalar dentro de B.</li>
<li>Regra do produto: \( P(A\cap B)=P(B)P(A\mid B) \). Multiplique ao longo dos galhos da árvore.</li>
<li>Cuidado para não inverter a condicional.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-11',
      titulo: 'Independência',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_4_1_independence.php',
      html: String.raw`
<p>Saber que choveu em Tóquio muda sua chance de tirar cara numa moeda? Não. Quando uma informação não altera a chance de outro evento, dizemos que eles são <b>independentes</b>.</p>

<div class="formula">\[ A \text{ e } B \text{ independentes} \iff P(A\cap B)=P(A)\,P(B) \iff P(A\mid B)=P(A) \]</div>

<div class="ideia"><p><b>Ideia central:</b> independente = "um não dá pista sobre o outro". Aí as probabilidades da interseção simplesmente se multiplicam.</p></div>

<div class="exemplo"><h4>Três lâmpadas em série</h4>
<p>Um circuito tem 3 componentes em série; cada um funciona com prob. 0,9, independentemente. O circuito funciona se todos funcionarem: \( 0{,}9^3=0{,}729 \). Se estivessem em <b>paralelo</b> (basta um funcionar): \( 1-0{,}1^3=0{,}999 \). O complemento mais a independência resolvem tudo!</p></div>

<figure class="diagrama">
<svg viewBox="0 0 440 130" width="440">
  <text x="5" y="20" style="fill:currentColor;font-size:12px">série</text>
  <line x1="5" y1="40" x2="200" y2="40" style="stroke:currentColor"/>
  <rect x="25" y="28" width="34" height="24" rx="4" style="fill:var(--c1);opacity:.85"/><rect x="85" y="28" width="34" height="24" rx="4" style="fill:var(--c1);opacity:.85"/><rect x="145" y="28" width="34" height="24" rx="4" style="fill:var(--c1);opacity:.85"/>
  <text x="240" y="20" style="fill:currentColor;font-size:12px">paralelo</text>
  <line x1="240" y1="70" x2="270" y2="70" style="stroke:currentColor"/><line x1="400" y1="70" x2="430" y2="70" style="stroke:currentColor"/>
  <line x1="270" y1="35" x2="270" y2="105" style="stroke:currentColor"/><line x1="400" y1="35" x2="400" y2="105" style="stroke:currentColor"/>
  <line x1="270" y1="35" x2="400" y2="35" style="stroke:currentColor"/><line x1="270" y1="70" x2="400" y2="70" style="stroke:currentColor"/><line x1="270" y1="105" x2="400" y2="105" style="stroke:currentColor"/>
  <rect x="318" y="23" width="34" height="24" rx="4" style="fill:var(--c3);opacity:.85"/><rect x="318" y="58" width="34" height="24" rx="4" style="fill:var(--c3);opacity:.85"/><rect x="318" y="93" width="34" height="24" rx="4" style="fill:var(--c3);opacity:.85"/>
</svg>
<figcaption>Série: todos precisam funcionar. Paralelo: basta um.</figcaption>
</figure>

<h3>Mais de dois eventos</h3>
<p>A, B, C são (mutuamente) independentes se a regra do produto vale para <b>todo</b> subconjunto: os pares e também a tripla \( P(A\cap B\cap C)=P(A)P(B)P(C) \). Independência dois a dois não basta!</p>

<div class="atencao"><p><b>Pegadinha nº 1:</b> disjunto ≠ independente. Se A e B são disjuntos e têm probabilidade positiva, saber que A ocorreu garante que B <i>não</i> ocorreu. Isso é dependência máxima.</p>
<p><b>Pegadinha nº 2:</b> se A e B são independentes, então A e Bᶜ, Aᶜ e B, Aᶜ e Bᶜ também são.</p></div>

<div class="quiz" data-correta="3">
  <p>P(A) = 0,4, P(B) = 0,5 e A, B são disjuntos. Eles são independentes?</p>
  <ol><li>Sim, porque não se sobrepõem</li><li>Sim, porque P(A) + P(B) &lt; 1</li><li>Não, porque P(A∩B) = 0 ≠ 0,4 · 0,5</li></ol>
  <div class="explica">Independência exige P(A∩B) = P(A)P(B) = 0,2. Disjuntos têm P(A∩B) = 0. Logo são dependentes.</div>
</div>

<div class="sintese"><ul>
<li>Independentes: \( P(A\cap B)=P(A)P(B) \); a informação de um não muda o outro.</li>
<li>Série: multiplique as chances de funcionar. Paralelo: 1 − produto das chances de falhar.</li>
<li>Disjunto e independente são coisas diferentes (quase opostas).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-12',
      titulo: 'Lei da probabilidade total',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_4_2_total_probability.php',
      html: String.raw`
<p>Uma fábrica tem 3 máquinas. A máquina 1 faz 50% das peças (2% com defeito), a 2 faz 30% (3% com defeito) e a 3 faz 20% (5% com defeito). Que fração de todas as peças é defeituosa?</p>

<div class="ideia"><p><b>Ideia central:</b> quando é difícil calcular P(A) direto, <b>divida o mundo em casos</b> (uma partição \( B_1,\dots,B_n \)), calcule a chance de A em cada caso e faça a média ponderada pelos pesos dos casos.</p></div>

<div class="formula">\[ P(A)=\sum_{i} P(A\mid B_i)\,P(B_i) \]</div>

<figure class="diagrama">
<svg viewBox="0 0 430 190" width="430">
  <circle cx="20" cy="95" r="5" style="fill:currentColor"/>
  <line x1="20" y1="95" x2="140" y2="30" style="stroke:var(--c1);stroke-width:2"/><line x1="20" y1="95" x2="140" y2="95" style="stroke:var(--c2);stroke-width:2"/><line x1="20" y1="95" x2="140" y2="160" style="stroke:var(--c3);stroke-width:2"/>
  <text x="60" y="50" style="fill:var(--c1);font-size:12px">0,5</text><text x="70" y="90" style="fill:var(--c2);font-size:12px">0,3</text><text x="60" y="145" style="fill:var(--c3);font-size:12px">0,2</text>
  <text x="145" y="34" style="fill:currentColor">M1</text><text x="145" y="99" style="fill:currentColor">M2</text><text x="145" y="164" style="fill:currentColor">M3</text>
  <line x1="172" y1="30" x2="270" y2="18" style="stroke:var(--erro)"/><line x1="172" y1="95" x2="270" y2="83" style="stroke:var(--erro)"/><line x1="172" y1="160" x2="270" y2="148" style="stroke:var(--erro)"/>
  <text x="205" y="17" style="fill:var(--erro);font-size:12px">0,02</text><text x="205" y="82" style="fill:var(--erro);font-size:12px">0,03</text><text x="205" y="147" style="fill:var(--erro);font-size:12px">0,05</text>
  <text x="275" y="22" style="fill:currentColor;font-size:13px">defeito: 0,5·0,02 = 0,010</text>
  <text x="275" y="87" style="fill:currentColor;font-size:13px">defeito: 0,3·0,03 = 0,009</text>
  <text x="275" y="152" style="fill:currentColor;font-size:13px">defeito: 0,2·0,05 = 0,010</text>
  <text x="275" y="185" style="fill:var(--erro);font-size:13px;font-weight:700">total = 0,029</text>
</svg>
<figcaption>Multiplique ao longo de cada galho e some os galhos que terminam em "defeito".</figcaption>
</figure>

<div class="exemplo"><h4>Resolvendo</h4>
<p>\( P(D)=0{,}02\cdot 0{,}5+0{,}03\cdot 0{,}3+0{,}05\cdot 0{,}2=0{,}010+0{,}009+0{,}010=0{,}029 \). Cerca de 2,9% das peças têm defeito.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> os casos \( B_i \) precisam formar uma <b>partição</b>: disjuntos e cobrindo tudo. Os pesos \( P(B_i) \) somam 1. Se sobrar ou sobrepor algum caso, a conta erra.</p></div>

<div class="quiz" data-correta="1">
  <p>Metade dos dias é chuvosa. Em dia de chuva você se atrasa com prob. 0,4; sem chuva, com prob. 0,1. P(atrasar)?</p>
  <ol><li>0,25</li><li>0,5</li><li>0,04</li></ol>
  <div class="explica">0,4 · 0,5 + 0,1 · 0,5 = 0,25.</div>
</div>

<div class="sintese"><ul>
<li>Divida em casos que formem uma partição.</li>
<li>P(A) = média de \( P(A\mid B_i) \) ponderada por \( P(B_i) \).</li>
<li>Árvore: multiplique nos galhos, some os galhos favoráveis.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-13',
      titulo: 'Regra de Bayes',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_4_3_bayes_rule.php',
      html: String.raw`
<p>Na fábrica da seção anterior, você pega uma peça e ela está com defeito. De qual máquina ela provavelmente veio? Agora a pergunta é "ao contrário": sabemos o efeito (defeito) e queremos a causa (máquina).</p>

<div class="ideia"><p><b>Ideia central:</b> Bayes <b>inverte a condicional</b>. Ele atualiza uma crença inicial (a priori) com uma evidência e gera uma crença nova (a posteriori).</p></div>

<div class="formula">\[ P(B_j\mid A)=\frac{P(A\mid B_j)\,P(B_j)}{\sum_i P(A\mid B_i)\,P(B_i)}=\frac{P(A\mid B_j)\,P(B_j)}{P(A)} \]</div>
<p>O numerador é <i>um</i> galho da árvore. O denominador é a soma de <i>todos</i> os galhos que levam à evidência, ou seja, a probabilidade total.</p>

<div class="exemplo"><h4>De que máquina veio a peça?</h4>
<p>\( P(M3\mid D)=\frac{0{,}05\cdot 0{,}2}{0{,}029}=\frac{0{,}010}{0{,}029}\approx 0{,}345 \). A M3 faz só 20% das peças, mas responde por 34,5% dos defeitos, porque erra mais.</p></div>

<h3>O exemplo mais importante: testes médicos</h3>
<p>Uma doença atinge 1% da população. O teste acerta 95% dos doentes (<b>sensibilidade</b>) e 90% dos saudáveis (<b>especificidade</b>). Você testou positivo. Qual a chance de estar doente? Muita gente chuta 95%. Brinque com o visual:</p>

<div class="viz" data-viz="bayes" data-params='{"prevalencia":0.01,"sensibilidade":0.95,"especificidade":0.9}'></div>

<p>Só cerca de <b>9%</b>! Em 1000 pessoas, ~10 doentes geram ~9 positivos verdadeiros, mas ~990 saudáveis geram ~99 falsos positivos. Os falsos positivos são a maioria porque a doença é rara. Aumente a prevalência e veja o resultado mudar.</p>

<div class="atencao"><p><b>Pegadinha (falácia da taxa-base):</b> esquecer a priori P(doente). A evidência sozinha não basta, ela precisa ser pesada contra quão comum é a causa.</p></div>

<div class="quiz" data-correta="2">
  <p>Com prevalência 1%, sensibilidade 95% e especificidade 90%, o que mais aumentaria P(doente | +)?</p>
  <ol><li>Sensibilidade de 99%</li><li>Especificidade de 99%</li><li>Os dois têm o mesmo efeito</li></ol>
  <div class="explica">O problema são os falsos positivos entre os muitos saudáveis. Especificidade de 99% derruba os falsos positivos de ~99 para ~10, e a posteriori sobe para ~49%. Teste no visual!</div>
</div>

<div class="sintese"><ul>
<li>Bayes: posteriori ∝ verossimilhança × priori.</li>
<li>Denominador = probabilidade total da evidência.</li>
<li>Eventos raros + testes imperfeitos → muitos falsos positivos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-14',
      titulo: 'Independência condicional',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_4_4_conditional_independence.php',
      html: String.raw`
<p>Você tem duas moedas no bolso: uma honesta e uma viciada (dá cara 90% das vezes). Sorteia uma sem olhar e lança duas vezes. Os dois lançamentos são independentes?</p>

<p><b>Dado que você sabe qual moeda é</b>, sim: cada lançamento não influencia o outro. Mas <b>sem saber</b>, o 1º lançamento dá uma pista sobre qual moeda é, e portanto sobre o 2º. Se saiu cara, fica mais provável que seja a viciada, e isso aumenta a chance de cara de novo.</p>

<div class="formula">\[ A \text{ e } B \text{ condicionalmente independentes dado } C \iff P(A\cap B\mid C)=P(A\mid C)\,P(B\mid C) \]</div>

<div class="ideia"><p><b>Ideia central:</b> independência pode aparecer ou sumir quando você condiciona. Uma "causa comum" escondida (qual moeda) cria dependência entre eventos que, dada a causa, seriam independentes.</p></div>

<div class="exemplo"><h4>Fazendo as contas</h4>
<p>Seja H₁, H₂ = cara no 1º e no 2º lançamento, e V = "moeda viciada" (prob. 1/2).</p>
<p>\( P(H_1)=\tfrac12(0{,}5)+\tfrac12(0{,}9)=0{,}7 \), e igualmente \( P(H_2)=0{,}7 \).</p>
<p>\( P(H_1\cap H_2)=\tfrac12(0{,}5^2)+\tfrac12(0{,}9^2)=0{,}125+0{,}405=0{,}53 \).</p>
<p>Como \( 0{,}53\ne 0{,}7\cdot 0{,}7=0{,}49 \), H₁ e H₂ <b>não</b> são independentes, embora sejam condicionalmente independentes dado V e dado Vᶜ.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> o contrário também acontece. Dois eventos independentes podem virar dependentes quando você condiciona num efeito comum. Ex.: talento e sorte são independentes, mas entre os famosos (que precisam de um ou outro), quem tem pouco talento tende a ter tido muita sorte.</p></div>

<div class="quiz" data-correta="1">
  <p>No exemplo das moedas, saiu cara no 1º lançamento. A chance de cara no 2º fica…</p>
  <ol><li>maior que 0,7</li><li>igual a 0,7</li><li>menor que 0,7</li></ol>
  <div class="explica">\( P(H_2\mid H_1)=0{,}53/0{,}7\approx 0{,}757>0{,}7 \). A cara no 1º lançamento deixa a moeda viciada mais provável.</div>
</div>

<div class="sintese"><ul>
<li>Independência condicional: a regra do produto vale dentro de C.</li>
<li>Condicional ≠ incondicional: uma causa comum escondida cria dependência.</li>
<li>Esse raciocínio é a base dos modelos bayesianos (capítulo 9).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-15',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter1/1_5_0_chapter1_problems.php',
      html: String.raw`
<p>Tente cada um antes de abrir a dica. Marque como resolvido para acompanhar seu progresso.</p>

<div class="exercicio" data-nivel="facil">
<p>Em S = {1, 2, …, 10}, sejam A = {múltiplos de 2} e B = {múltiplos de 3}. Liste \( A\cup B \), \( A\cap B \), \( A-B \) e \( (A\cup B)^c \).</p>
<details><summary>Dica</summary><p>A = {2, 4, 6, 8, 10}; B = {3, 6, 9}.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( A\cup B=\{2,3,4,6,8,9,10\} \); \( A\cap B=\{6\} \); \( A-B=\{2,4,8,10\} \); \( (A\cup B)^c=\{1,5,7\} \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Use as leis de De Morgan para escrever "nem A, nem B, nem C ocorrem" de duas formas.</p>
<details class="solucao"><summary>Solução</summary>
<p>\( A^c\cap B^c\cap C^c=(A\cup B\cup C)^c \). "Nenhum ocorre" é o complemento de "pelo menos um ocorre".</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Um aplicativo tem 60% de usuários no Android, 45% que usam o modo escuro e 25% que fazem as duas coisas. Qual a probabilidade de um usuário sorteado não estar no Android nem usar o modo escuro?</p>
<details><summary>Dica</summary><p>Calcule P(Android ∪ escuro) e use o complemento.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>P(A ∪ E) = 0,60 + 0,45 − 0,25 = 0,80. Logo P(nenhum) = 1 − 0,80 = <b>0,20</b>.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Lançamos dois dados. Qual a probabilidade de os dois mostrarem números diferentes?</p>
<details class="solucao"><summary>Solução</summary>
<p>Iguais: 6 casos de 36. Diferentes: \( 1-6/36=30/36=5/6 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Sorteamos um número real X uniforme em [0, 4]. Qual a probabilidade de \( X^2 - 3X + 2  \lt  0 \)?</p>
<details><summary>Dica</summary><p>Fatore: \( (X-1)(X-2) \). Quando um produto é negativo?</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( (X-1)(X-2) \lt 0 \iff 1 \lt X \lt 2 \). Comprimento 1 em 4: P = <b>1/4</b>.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Uma urna tem 5 bolas vermelhas e 3 azuis. Tiramos duas sem reposição. Qual a probabilidade de serem da mesma cor?</p>
<details><summary>Dica</summary><p>P(VV) + P(AA), usando a regra do produto em cada uma.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>P(VV) = (5/8)(4/7) = 20/56; P(AA) = (3/8)(2/7) = 6/56. Total = 26/56 = <b>13/28 ≈ 0,464</b>.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Três atiradores acertam o alvo com probabilidades 0,5, 0,6 e 0,8, independentemente. Qual a probabilidade de o alvo ser atingido pelo menos uma vez?</p>
<details class="solucao"><summary>Solução</summary>
<p>P(ninguém acerta) = 0,5 · 0,4 · 0,2 = 0,04. Logo P(pelo menos um) = <b>0,96</b>.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Um filtro de spam marca como spam 98% dos spams e 3% dos e-mails legítimos. 20% dos e-mails recebidos são spam. (a) Que fração dos e-mails é marcada? (b) Se um e-mail foi marcado, qual a chance de ser realmente spam?</p>
<details><summary>Dica</summary><p>(a) é probabilidade total; (b) é Bayes.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>(a) P(M) = 0,98 · 0,2 + 0,03 · 0,8 = 0,196 + 0,024 = <b>0,22</b>.</p>
<p>(b) P(spam | M) = 0,196 / 0,22 ≈ <b>0,891</b>.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Mostre que se A e B são independentes, então Aᶜ e Bᶜ também são.</p>
<details><summary>Dica</summary><p>Use De Morgan: \( A^c\cap B^c=(A\cup B)^c \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( P(A^c\cap B^c)=1-P(A\cup B)=1-P(A)-P(B)+P(A)P(B)=(1-P(A))(1-P(B))=P(A^c)P(B^c) \).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p>Num grupo de n pessoas, qual o menor n para que a probabilidade de alguém fazer aniversário no <b>seu</b> dia (o seu, especificamente) passe de 50%? Compare com o problema do aniversário clássico.</p>
<details><summary>Dica</summary><p>P(ninguém nasceu no seu dia) = \( (364/365)^n \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Queremos \( 1-(364/365)^n>0{,}5 \iff n>\ln 0{,}5/\ln(364/365)\approx 252{,}7 \). Logo <b>n = 253</b>. No clássico bastam 23, porque lá qualquer par serve (há muito mais pares possíveis do que pessoas).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p>Duas pessoas combinam de se encontrar entre 12h e 13h. Cada uma chega num horário uniforme e independente nesse intervalo, e espera no máximo 15 minutos pela outra. Qual a probabilidade de se encontrarem?</p>
<details><summary>Dica</summary><p>Represente os horários como um ponto (x, y) no quadrado [0, 60]². O encontro ocorre se |x − y| ≤ 15. Calcule a área do complemento: dois triângulos.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>A região |x − y| &gt; 15 são dois triângulos de catetos 45: área total \( 2\cdot\tfrac12\cdot 45^2=2025 \). Área do quadrado = 3600. P(encontro) = \( 1-2025/3600=1575/3600=\mathbf{7/16}\approx 0{,}4375 \).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p>Uma caixa tem 3 moedas: uma com duas caras, uma honesta e uma que dá cara com prob. 0,25. Sorteamos uma, lançamos e sai cara. Qual a probabilidade de ser a moeda de duas caras? E se lançarmos de novo, qual a chance de cara?</p>
<details><summary>Dica</summary><p>Bayes para a primeira pergunta; probabilidade total com as probabilidades a posteriori para a segunda.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>P(H) = (1/3)(1 + 0,5 + 0,25) = 1,75/3. P(duas caras | H) = (1/3)/(1,75/3) = 1/1,75 = <b>4/7 ≈ 0,571</b>.</p>
<p>Posterioris: 4/7, 2/7 (honesta: 0,5/1,75) e 1/7 (0,25/1,75). P(H₂ | H₁) = (4/7)(1) + (2/7)(0,5) + (1/7)(0,25) = (4 + 1 + 0,25)/7 = <b>0,75</b>.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-16',
      titulo: 'Resumo do capítulo',
      html: String.raw`
<p>Tudo do capítulo 1 numa página. Volte aqui sempre que precisar.</p>
<table>
<tr><th>Conceito</th><th>Fórmula / regra</th><th>Quando usar</th></tr>
<tr><td>De Morgan</td><td>\( (A\cup B)^c=A^c\cap B^c \), \( (A\cap B)^c=A^c\cup B^c \)</td><td>"nenhum", "não ambos"</td></tr>
<tr><td>Axiomas</td><td>\( P(A)\ge0 \), \( P(S)=1 \), aditividade para disjuntos</td><td>base de tudo</td></tr>
<tr><td>Complemento</td><td>\( P(A^c)=1-P(A) \)</td><td>"pelo menos um"</td></tr>
<tr><td>Inclusão-exclusão</td><td>\( P(A\cup B)=P(A)+P(B)-P(A\cap B) \)</td><td>"ou" com sobreposição</td></tr>
<tr><td>Equiprováveis</td><td>\( P(A)=|A|/|S| \)</td><td>dados, cartas, sorteios</td></tr>
<tr><td>Contínuo uniforme</td><td>P = comprimento (área) do evento / total</td><td>ponto "ao acaso" num intervalo</td></tr>
<tr><td>Condicional</td><td>\( P(A\mid B)=P(A\cap B)/P(B) \)</td><td>"sabendo que…"</td></tr>
<tr><td>Regra do produto</td><td>\( P(A\cap B)=P(B)P(A\mid B) \)</td><td>sequências, árvores</td></tr>
<tr><td>Independência</td><td>\( P(A\cap B)=P(A)P(B) \)</td><td>eventos sem influência mútua</td></tr>
<tr><td>Probabilidade total</td><td>\( P(A)=\sum_i P(A\mid B_i)P(B_i) \)</td><td>dividir em casos</td></tr>
<tr><td>Bayes</td><td>\( P(B_j\mid A)=\dfrac{P(A\mid B_j)P(B_j)}{\sum_i P(A\mid B_i)P(B_i)} \)</td><td>inferir a causa a partir do efeito</td></tr>
<tr><td>Indep. condicional</td><td>\( P(A\cap B\mid C)=P(A\mid C)P(B\mid C) \)</td><td>causa comum escondida</td></tr>
</table>

<div class="ideia"><p><b>As 3 perguntas que resolvem quase todo problema do capítulo:</b></p>
<ol><li>Fica mais fácil calcular o <b>complemento</b>?</li><li>Dá para dividir em <b>casos</b> (probabilidade total)?</li><li>Estou com a condicional <b>na direção certa</b> (ou preciso de Bayes)?</li></ol></div>
`,
    },
  ],
});
