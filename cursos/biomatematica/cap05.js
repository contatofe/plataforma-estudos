registrarCapitulo('biomatematica', {
  n: 5,
  titulo: 'Séries e limites',
  objetivos: [
    'Distinguir infinito contável e não contável e operar com infinito sem cair em formas indeterminadas',
    'Usar somatórios, sequências e somas parciais para definir uma série',
    'Classificar séries (convergente, divergente, absoluta, condicional) e calcular as geométricas, harmônica e telescópica',
    'Definir e calcular limites de sequências, de séries e de funções, com suas propriedades',
    'Conhecer os limites especiais (incluindo o número e) e seu uso em biologia',
    'Saber quando reordenar ou agrupar termos de uma série muda (ou não) a soma',
  ],
  secoes: [
    // ------------------------------------------------------------------ 5-1
    {
      id: '5-1',
      titulo: 'Infinito: contável, não contável e a álgebra do infinito',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Quantas espécies de besouros existem? Muitas, mas em princípio você poderia listá-las: a primeira, a segunda, a terceira... Agora pense em todas as concentrações possíveis de uma proteína no sangue: entre 2,0 e 2,1 mg/L há 2,05, e entre 2,0 e 2,05 há 2,02, e assim sem fim. Os dois conjuntos são "infinitos", mas são do <b>mesmo tipo</b>?</p>

<div class="ideia"><p><b>Ideia central:</b> há infinitos de tamanhos diferentes. Um conjunto é <b>contável</b> se seus elementos podem ser postos em fila (1º, 2º, 3º...). O infinito dos números reais é <b>maior</b> que o dos naturais. E, o mais importante para o cálculo: \( \infty \) <b>não é um número</b>; é um símbolo para "cresce sem limite".</p></div>

<h3>Dois tamanhos de infinito</h3>
<p>Dois conjuntos têm o mesmo "tamanho" (cardinalidade) quando dá para emparelhar seus elementos um a um. Os naturais \( \mathbb{N}=\{1,2,3,\dots\} \) e os naturais pares têm o mesmo tamanho, apesar de os pares parecerem "metade": emparelhe \( n \) com \( 2n \).</p>
<figure class="diagrama">
<svg viewBox="0 0 470 130" role="img" aria-label="Pareamento um a um entre os naturais e os naturais pares" style="max-width:100%;height:auto"><g font-size="14" fill="currentColor" text-anchor="middle"><text x="12" y="20" text-anchor="start" font-size="12">naturais</text><text x="12" y="112" text-anchor="start" font-size="12">pares</text><text x="80" y="30" style="fill:var(--c1)">1</text><line x1="80" y1="38" x2="80" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="80" y="102" style="fill:var(--c2)">2</text><text x="126" y="30" style="fill:var(--c1)">2</text><line x1="126" y1="38" x2="126" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="126" y="102" style="fill:var(--c2)">4</text><text x="172" y="30" style="fill:var(--c1)">3</text><line x1="172" y1="38" x2="172" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="172" y="102" style="fill:var(--c2)">6</text><text x="218" y="30" style="fill:var(--c1)">4</text><line x1="218" y1="38" x2="218" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="218" y="102" style="fill:var(--c2)">8</text><text x="264" y="30" style="fill:var(--c1)">5</text><line x1="264" y1="38" x2="264" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="264" y="102" style="fill:var(--c2)">10</text><text x="310" y="30" style="fill:var(--c1)">6</text><line x1="310" y1="38" x2="310" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="310" y="102" style="fill:var(--c2)">12</text><text x="356" y="30" style="fill:var(--c1)">7</text><line x1="356" y1="38" x2="356" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="356" y="102" style="fill:var(--c2)">14</text><text x="402" y="30" style="fill:var(--c1)">8</text><line x1="402" y1="38" x2="402" y2="82" stroke="var(--muted)" stroke-width="1.5"/><text x="402" y="102" style="fill:var(--c2)">16</text><text x="452" y="30">...</text><text x="452" y="102">...</text></g></svg>
<figcaption>Cada natural tem um par correspondente e vice-versa: não sobra ninguém de nenhum dos lados.</figcaption>
</figure>
<table>
<tr><th>Conjunto</th><th>Tamanho</th><th>Tipo</th></tr>
<tr><td>\( \mathbb{N} \) (e \( \mathbb{Z} \), e \( \mathbb{Q} \))</td><td>\( \aleph_0 \) ("alef-zero")</td><td>contável</td></tr>
<tr><td>\( \mathbb{R} \) (e qualquer intervalo de reais)</td><td>\( \mathfrak{c}=2^{\aleph_0}\gt\aleph_0 \)</td><td>não contável</td></tr>
</table>
<p>Georg Cantor mostrou em 1874 que é impossível fazer uma lista de todos os reais. Surpreendente: um segmento de reta de 1 cm tem tantos pontos quanto a reta inteira. Daqui em diante, usaremos \( \infty \) de modo informal.</p>

<h3>O que significa "tende ao infinito"</h3>
<p>Para uma sequência \( a_n \), "\( a_n\to\infty \)" quer dizer: para qualquer limite \( C \), por maior que seja, a partir de certo \( n \) o termo \( a_n \) passa de \( C \). Não há "chegar" ao infinito: há ultrapassar qualquer valor dado.</p>

<h3>Álgebra do infinito (para limites)</h3>
<p>Estas regras valem para <b>quantidades que crescem sem limite</b> (e \( a \) é um número real fixo):</p>
<table>
<tr><th>Operação</th><th>Resultado</th><th>Indeterminadas</th></tr>
<tr><td>soma</td><td>\( \infty+a=\infty \); \( \infty+\infty=\infty \)</td><td>\( \infty-\infty \)</td></tr>
<tr><td>produto</td><td>\( \infty\cdot a=\pm\infty \) (\( a\ne0 \)); \( \infty\cdot\infty=\infty \)</td><td>\( 0\cdot\infty \)</td></tr>
<tr><td>divisão</td><td>\( a/\infty=0 \); \( \infty/a=\pm\infty \)</td><td>\( \infty/\infty \), \( 0/0 \)</td></tr>
<tr><td>potência</td><td>\( \infty^a=\infty \) (\( a\gt0 \)), \( 0 \) (\( a\lt0 \)); \( a^\infty=\infty \) (\( a\gt1 \)), \( 0 \) (\( 0\lt a\lt1 \))</td><td>\( 1^\infty \), \( \infty^0 \), \( 0^0 \)</td></tr>
</table>
<div class="exemplo"><h4>Por que \( \infty-\infty \) é "indeterminado"</h4>
<p>Três limites quando \( n\to\infty \), todos do tipo "infinito menos infinito": \( n-n=0 \); \( (n+5)-n=5 \); \( n^2-n\to\infty \). Resultados diferentes para a mesma forma. Por isso, quando aparece uma indeterminação, é preciso <b>simplificar a expressão</b> antes de decidir (veremos como na seção 5-8).</p></div>

<h3>Agora em R</h3>
<p>O R tem <code>Inf</code> e segue uma convenção computacional (IEEE 754): algumas formas matematicamente indeterminadas recebem um valor.</p>
<pre class="r">Inf + 1          # infinito mais número: Inf
Inf - Inf        # indeterminada: NaN ("não é um número")
0 * Inf          # indeterminada: NaN
1 / Inf          # número dividido por infinito: 0
2^Inf            # base maior que 1: Inf
0.5^Inf          # base entre 0 e 1: 0
Inf / Inf        # indeterminada: NaN
Inf^0            # o R devolve 1 por convenção
1^Inf            # o R devolve 1 por convenção</pre>
<p>As três primeiras indeterminações dão <code>NaN</code>. Cuidado com as duas últimas: o R responde 1, mas <b>como limites</b> \( \infty^0 \) e \( 1^\infty \) são indeterminados (veremos \( (1+1/n)^n\to e\ne1 \)). O computador escolhe uma convenção, a matemática exige olhar a expressão.</p>

<div class="quiz" data-correta="3">
  <p>Qual afirmação é <b>correta</b>?</p>
  <ol><li>Os números pares são "metade" dos naturais, então têm cardinalidade menor</li><li>\( \infty-\infty=0 \)</li><li>Os números reais não podem ser colocados numa lista</li></ol>
  <div class="explica">Pares e naturais têm o mesmo tamanho (emparelha-se \( n \) com \( 2n \)); \( \infty-\infty \) é indeterminado; e Cantor provou que os reais não são contáveis.</div>
</div>

<div class="sintese"><ul>
<li>Contável (\( \aleph_0 \)): \( \mathbb{N},\mathbb{Z},\mathbb{Q} \). Não contável: \( \mathbb{R} \).</li>
<li>\( \infty \) não é número; "tende a \( \infty \)" é ultrapassar qualquer limite.</li>
<li>Indeterminadas: \( \infty-\infty,\ 0\cdot\infty,\ \infty/\infty,\ 0/0,\ 1^\infty,\ \infty^0,\ 0^0 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-2
    {
      id: '5-2',
      titulo: 'Sequência, somatório e série',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Uma bactéria se divide e a colônia tem 1, 2, 4, 8... células a cada hora. Um paciente recebe a mesma dose todo dia e a quantidade total no corpo vai sendo somada. Duas ideias aparecem: uma <b>lista de números</b> (sequência) e uma <b>soma acumulada</b> dessa lista (série).</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>sequência</b> \( a=[a_1,a_2,a_3,\dots] \) é uma lista infinita de números. Uma <b>série</b> é a sequência das <b>somas parciais</b> \( s_j=a_1+a_2+\dots+a_j \). A pergunta da série é: para onde vai \( s_j \) quando \( j \) cresce?</p></div>

<h3>Sequência</h3>
<p>Os números \( a_1,a_2,\dots \) são os <b>termos</b>; \( a_j \) é o <b>termo geral</b>. Exemplos: \( a_j=j \) dá \( [1,2,3,4,\dots] \); \( a_j=1/2^j \) dá \( [1/2,1/4,1/8,\dots] \); \( a_j=(-1)^j \) dá \( [-1,1,-1,1,\dots] \).</p>

<h3>Somatório</h3>
<p>A letra grega sigma resume uma soma: \( \sum_{k=1}^{n}a_k=a_1+a_2+\dots+a_n \). Três propriedades (valem para somas finitas) fazem a maior parte do trabalho:</p>
<div class="formula">\[ \sum_{k=1}^{n}(a_k\pm b_k)=\sum_{k=1}^{n}a_k\pm\sum_{k=1}^{n}b_k,\qquad \sum_{k=1}^{n}c\,a_k=c\sum_{k=1}^{n}a_k,\qquad \sum_{k=1}^{n}c=c\,n \]</div>

<div class="exemplo"><h4>A soma de 1 até n (a "soma de Gauss")</h4>
<p>Escreva \( 1+2+\dots+n \) e, embaixo, a mesma soma ao contrário. Cada coluna soma \( n+1 \), e há \( n \) colunas: o dobro da soma é \( n(n+1) \). Logo</p>
<div class="formula">\[ \sum_{k=1}^{n}k=\frac{n(n+1)}{2} \]</div>
<p>Assim, a série da sequência \( a_j=j \) é \( s=[1,3,6,10,15,\dots] \) e cresce como \( n^2/2 \).</p></div>
<figure class="diagrama">
<svg viewBox="0 0 470 190" role="img" aria-label="Pontos mostrando que a soma de 1 a 5 e metade de 5 vezes 6" style="max-width:100%;height:auto"><g><circle cx="120" cy="30" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="148" cy="30" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="176" cy="30" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="204" cy="30" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="232" cy="30" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="260" cy="30" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="120" cy="58" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="148" cy="58" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="176" cy="58" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="204" cy="58" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="232" cy="58" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="260" cy="58" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="120" cy="86" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="148" cy="86" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="176" cy="86" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="204" cy="86" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="232" cy="86" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="260" cy="86" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="120" cy="114" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="148" cy="114" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="176" cy="114" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="204" cy="114" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="232" cy="114" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="260" cy="114" r="9" style="fill:var(--c2)" opacity="0.5"/><circle cx="120" cy="142" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="148" cy="142" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="176" cy="142" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="204" cy="142" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="232" cy="142" r="9" style="fill:var(--c1)" opacity="0.9"/><circle cx="260" cy="142" r="9" style="fill:var(--c2)" opacity="0.5"/></g><g font-size="12" fill="currentColor"><text x="120" y="182">azul: 1 + 2 + 3 + 4 + 5 = 15; laranja: a mesma soma ao contrário</text><text x="300" y="80">retângulo 5 × 6 = 30</text><text x="300" y="100">metade: 15 = 5·6/2</text></g></svg>
<figcaption>Dois triângulos de pontos formam um retângulo \( 5\times6 \); cada triângulo é metade dele.</figcaption>
</figure>

<h3>Série: a sequência de somas parciais</h3>
<p>Os termos da série \( s=[s_1,s_2,s_3,\dots] \) são \( s_j=\sum_{k=1}^{j}a_k \). Há uma verificação rápida e <b>incompleta</b> do que vai acontecer:</p>
<ul>
<li>Se \( a_n \) tende a um número \( m\ne0 \), então a série <b>diverge</b> (você continua somando "quase \( m \)" para sempre).</li>
<li>Se \( a_n\to0 \), a série <b>pode</b> convergir, mas não é garantido. É condição <b>necessária</b>, não suficiente.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r">a &lt;- 1:10                      # sequência a_j = j
b &lt;- (1:10)^2                  # sequência b_j = j^2
# propriedades do somatório (os dois lados têm de coincidir)
c(sum(a + b), sum(a) + sum(b))
c(sum(3 * a), 3 * sum(a))
c(sum(rep(5, 10)), 5 * 10)
# soma de Gauss: fórmula n(n+1)/2
c(sum(a), 10 * 11 / 2)
# a série é a soma acumulada: cumsum() dá s_1, s_2, ..., s_10
cumsum(a)</pre>
<p>Cada par de números é igual, o que confere as propriedades. E <code>cumsum</code> devolve \( 1,3,6,10,15,\dots,55 \): é a série \( s \). Em R, "série" = <code>cumsum</code> da sequência.</p>

<div class="quiz" data-correta="1">
  <p>Os termos de uma sequência tendem a 3 quando \( n\to\infty \). O que se pode afirmar sobre a série formada pelas somas parciais?</p>
  <ol><li>Diverge</li><li>Converge para 3</li><li>Não se pode afirmar nada</li></ol>
  <div class="explica">Se \( a_n\to m\ne0 \), somar infinitos termos próximos de \( m \) leva ao infinito. O "não se pode afirmar" valeria se o limite fosse 0.</div>
</div>

<div class="sintese"><ul>
<li>Sequência: lista infinita. Série: sequência das somas parciais \( s_j=\sum_{k\le j}a_k \).</li>
<li>\( \sum_{k=1}^{n}k=n(n+1)/2 \); linearidade do somatório.</li>
<li>\( a_n\to0 \) é necessário, mas não suficiente, para a série convergir.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-3 (sequências em R)
    {
      id: '5-3',
      titulo: 'Gerando sequências em R',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Para explorar sequências e séries no computador, o primeiro passo é gerá-las. O R tem funções prontas para progressões aritméticas, geométricas e até datas.</p>

<div class="ideia"><p><b>Ideia central:</b> uma sequência em R é um <b>vetor</b>. Progressão aritmética (PA): <code>seq()</code>. Progressão geométrica (PG): potências (<code>q^(0:n)</code>) ou <code>cumprod()</code>. Padrões repetidos: <code>rep()</code>.</p></div>

<table>
<tr><th>Quero</th><th>Código</th><th>Resultado</th></tr>
<tr><td>PA com passo 3</td><td><code>seq(1, 10, by = 3)</code></td><td>1 4 7 10</td></tr>
<tr><td>6 pontos igualmente espaçados</td><td><code>seq(0, 1, length.out = 6)</code></td><td>0 0,2 ... 1</td></tr>
<tr><td>de 1 em 1 (crescente ou decrescente)</td><td><code>1:5</code>, <code>5:1</code></td><td>1 2 3 4 5 / 5 4 3 2 1</td></tr>
<tr><td>PG de razão 2</td><td><code>2^(0:5)</code></td><td>1 2 4 8 16 32</td></tr>
<tr><td>repetir</td><td><code>rep(1:2, times = 3)</code>, <code>rep(1:2, each = 3)</code></td><td>1 2 1 2 1 2 / 1 1 1 2 2 2</td></tr>
<tr><td>datas (série temporal)</td><td><code>seq(as.Date("2020-01-01"), by = "month", length.out = 4)</code></td><td>quatro primeiros dias de mês</td></tr>
</table>

<h3>Como reconhecer o tipo</h3>
<p>Numa PA, a <b>diferença</b> entre termos consecutivos é constante (<code>diff()</code>). Numa PG, a <b>razão</b> é constante (termo seguinte dividido pelo anterior). Essas duas verificações separam séries que divergem (PA) das que podem convergir (PG com \( |q|\lt1 \)).</p>

<h3>Agora em R</h3>
<pre class="r"># PA: diferença constante
pa &lt;- seq(1, 10, by = 3)
pa
diff(pa)
# PG: razão constante (aqui 1,5)
pg &lt;- 1.5^(0:7)
pg[-1] / pg[-length(pg)]
cumprod(rep(2, 5))                      # outra forma de gerar 2, 4, 8, 16, 32
# padrões de repetição e uma série de datas
rep(c("controle", "tratado"), times = 3)
seq(as.Date("2020-01-01"), by = "month", length.out = 4)</pre>
<p><code>diff(pa)</code> devolve 3 3 3 (diferença constante: é uma PA) e a razão da PG é 1,5 em todas as posições. <code>cumprod</code> acumula produtos, em vez de somas como <code>cumsum</code>.</p>

<div class="quiz" data-correta="3">
  <p>O vetor <code>c(5, 10, 20, 40)</code> é uma:</p>
  <ol><li>PA de diferença 5</li><li>PA de diferença 10</li><li>PG de razão 2</li></ol>
  <div class="explica">10/5 = 20/10 = 40/20 = 2: razão constante, e as diferenças (5, 10, 20) não são constantes.</div>
</div>

<div class="sintese"><ul>
<li><code>seq()</code> gera PA; potências ou <code>cumprod()</code> geram PG; <code>rep()</code> repete padrões.</li>
<li>PA: <code>diff()</code> constante. PG: razão constante.</li>
<li><code>cumsum()</code> transforma uma sequência em sua série.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-3
    {
      id: '5-4',
      titulo: 'Classificando séries: convergentes e divergentes',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Somar infinitos termos pode dar um número, infinito ou nada de definido. Num modelo biológico que acumula efeitos ao longo do tempo (doses, danos, contribuições de gerações), saber qual desses casos ocorre é saber se o sistema <b>se estabiliza</b>, <b>explode</b> ou <b>fica indeciso</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma série <b>converge</b> quando suas somas parciais se aproximam de um número \( S \) (\( \lim s_n=S \)). Caso contrário, <b>diverge</b>. Há vários jeitos de convergir e de divergir.</p></div>

<h3>O mapa das séries</h3>
<table>
<tr><th>Tipo</th><th>O que acontece com \( s_n \)</th><th>Exemplo</th></tr>
<tr><td>Convergente, sem oscilar</td><td>aproxima-se de \( S \) de um lado só</td><td>\( \sum_{n\ge1}\frac1{2^n}=1 \)</td></tr>
<tr><td>Convergente, oscilando, <b>absolutamente</b></td><td>vai e volta em torno de \( S \) e \( \sum|a_n| \) também converge</td><td>\( \sum_{n\ge1}(-\tfrac12)^n=-\tfrac13 \)</td></tr>
<tr><td>Convergente, oscilando, <b>condicionalmente</b></td><td>converge, mas \( \sum|a_n| \) diverge</td><td>\( \sum_{n\ge1}\frac{(-1)^{n+1}}{n}=\ln2 \)</td></tr>
<tr><td>Divergente para \( +\infty \) (ou \( -\infty \))</td><td>cresce (ou decresce) sem limite</td><td>\( \sum n=+\infty \)</td></tr>
<tr><td>Divergente, oscilante (indeterminada)</td><td>não se fixa em nenhum número</td><td>\( \sum(-1)^n \): \( s_n \) alterna \( -1,0,-1,0,\dots \)</td></tr>
</table>

<h3>Absoluta × condicional</h3>
<p>Em ambas, os sinais dos termos se alternam. A diferença é o que acontece se você <b>ignorar os sinais</b> (tomar \( |a_n| \)):</p>
<ul>
<li><b>Absolutamente convergente:</b> \( \sum a_n \) e \( \sum|a_n| \) convergem. O total fica finito mesmo sem cancelamento.</li>
<li><b>Condicionalmente convergente:</b> \( \sum a_n \) converge, mas \( \sum|a_n| \) diverge. A convergência <b>depende do cancelamento</b> entre positivos e negativos.</li>
</ul>
<p>Em biologia: efeitos positivos e negativos que se acumulam. Na convergência absoluta o efeito total é limitado mesmo sem compensação; na condicional, o total só é limitado porque os efeitos opostos se compensam, e isso é frágil (seção 5-10).</p>
<p>Um critério útil (resultado conhecido, sem prova aqui): se os termos alternam de sinal, \( |a_n| \) decresce e \( a_n\to0 \), a série <b>converge</b> (teste da série alternada).</p>

<h3>Veja as somas parciais</h3>
<p>Abaixo estão as somas parciais de \( 1+q+q^2+q^3+\dots \). Varie \( q \) e observe cada comportamento: \( |q|\lt1 \) converge; \( q=-1 \) oscila; \( |q|\gt1 \) explode.</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"S":"S+pow(q,t+1)"},"params":{"q":[-1.5,1.5,0.05,0.8]},"inicial":{"S":1},"t":[0,30],"discreto":true,"rotulos":{"S":"soma parcial"},"xl":"número de termos (t)","yl":"s","titulo":"Somas parciais da série geométrica 1 + q + q² + ...","info":"Com |q| < 1 as somas se aproximam de 1/(1−q)"}'></div>

<h3>Agora em R</h3>
<pre class="r">N &lt;- 1e6
k &lt;- 1:N
# soma parcial s_N de quatro séries diferentes
resultados &lt;- c(
  "1/k^2 (abs. conv.)"       = sum(1 / k^2),
  "(-1)^(k+1)/k (cond.)"     = sum((-1)^(k + 1) / k),
  "1/k (harmônica)"          = sum(1 / k),
  "(-1)^k/k^2 (abs. conv.)"  = sum((-1)^k / k^2)
)
resultados
# valores exatos conhecidos dos limites das convergentes
c(pi^2 / 6, log(2), -pi^2 / 12)</pre>
<p>Com um milhão de termos, as somas parciais das três convergentes ficam muito perto de \( \pi^2/6\approx1{,}6449 \), \( \ln2\approx0{,}6931 \) e \( -\pi^2/12\approx-0{,}8225 \). A harmônica dá cerca de 14,39: ela não converge, mas cresce tão devagar que um milhão de termos parece "estabilizar". Isso é um perigo: <b>testar numericamente não substitui provar convergência</b>.</p>

<div class="quiz" data-correta="2">
  <p>A série \( \sum_{n\ge1}(-1)^{n+1}/n \) converge para \( \ln2 \), mas \( \sum 1/n \) diverge. Então a primeira é:</p>
  <ol><li>absolutamente convergente</li><li>condicionalmente convergente</li><li>divergente oscilante</li></ol>
  <div class="explica">Converge com os sinais e deixa de convergir quando se tomam os valores absolutos: é a definição de convergência condicional.</div>
</div>

<div class="sintese"><ul>
<li>Convergente: \( s_n\to S \). Divergente: para \( \pm\infty \) ou oscilando sem se fixar.</li>
<li>Absoluta: \( \sum|a_n| \) converge também. Condicional: só converge graças aos cancelamentos.</li>
<li>Testar números grandes ajuda a intuir, mas não prova convergência.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-4
    {
      id: '5-5',
      titulo: 'Séries aritmética e geométrica; acúmulo de fármaco',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Você toma um medicamento a cada 12 horas. A cada dose, o corpo ainda tem uma parte da dose anterior. A quantidade máxima vai subindo... e depois estabiliza, ou não? Essa pergunta é uma série geométrica.</p>

<div class="ideia"><p><b>Ideia central:</b> numa <b>progressão geométrica</b> cada termo é o anterior vezes uma razão fixa \( q \). Se \( |q|\lt1 \), a série converge para \( \dfrac{a_0}{1-q} \). Se \( |q|\ge1 \), diverge.</p></div>

<h3>Progressão aritmética (PA)</h3>
<p>Cada termo é o anterior mais uma diferença fixa \( d \): \( a_j=a_1+(j-1)d \). A soma dos \( n \) primeiros é \( s_n=\dfrac n2\,(a_1+a_n) \). A série de uma PA com \( d\ne0 \) (ou \( a_1\ne0 \) e \( d=0 \)) <b>sempre diverge</b>: ex. \( 1+2+3+\dots \).</p>

<h3>Progressão geométrica (PG)</h3>
<p>\( a_k=a_0\,q^k \), \( k=0,1,2,\dots \) A soma até \( n \) tem uma dedução curta: multiplique por \( q \) e subtraia.</p>
<div class="formula">\[ s_n=a_0(1+q+\dots+q^n),\quad s_n-q\,s_n=a_0(1-q^{n+1})\ \Rightarrow\ s_n=a_0\frac{1-q^{n+1}}{1-q}\ (q\ne1) \]</div>
<p>Se \( |q|\lt1 \), então \( q^{n+1}\to0 \) e</p>
<div class="formula">\[ \lim_{n\to\infty}s_n=\frac{a_0}{1-q} \]</div>
<p>Se \( q=1 \), \( s_n=(n+1)a_0 \) diverge; se \( q\le-1 \) oscila; se \( |q|\gt1 \) explode. (Volte ao visual da seção anterior e confirme com os valores de \( q \).)</p>

<div class="exemplo"><h4>Quanto é 0,999...?</h4>
<p>\( 0{,}999\ldots=\dfrac9{10}+\dfrac9{100}+\dfrac9{1000}+\cdots \) é uma PG com primeiro termo \( 9/10 \) e razão \( 1/10 \). A soma é \( \dfrac{9/10}{1-1/10}=1 \). Então \( 0{,}999\ldots=1 \) exatamente: o decimal infinito é o <i>limite</i> da série, e não uma soma "que nunca chega".</p></div>

<h3>Fármaco em doses repetidas</h3>
<p>Dose \( D \) tomada de \( \tau \) em \( \tau \) horas. Entre duas doses, uma fração \( f=2^{-\tau/t_{1/2}} \) do que havia ainda permanece no corpo (meia-vida \( t_{1/2} \)). Logo, o <b>pico logo após a \( n \)-ésima dose</b> é</p>
<div class="formula">\[ P_n=D(1+f+f^2+\dots+f^{n-1})=D\,\frac{1-f^{n}}{1-f}\ \xrightarrow[n\to\infty]{}\ \frac{D}{1-f} \]</div>
<p>O pico estabiliza em \( D/(1-f) \) e o vale (antes da dose seguinte) em \( f\,D/(1-f) \). Premissas (simplificações): eliminação de primeira ordem, absorção praticamente instantânea (injeção em bolus), doses e intervalos constantes.</p>
<div class="exemplo"><h4>Meia-vida de 8 h, dose a cada 12 h</h4>
<p>\( f=2^{-12/8}\approx0{,}354 \). O pico estabiliza em \( D/(1-0{,}354)\approx1{,}55\,D \) e o vale em \( \approx0{,}55\,D \). Depois da 3ª dose já se atinge \( 1-f^3\approx95{,}6\% \) do patamar. O mesmo cálculo vale para um poluente radioativo (por exemplo, césio-137, que perde cerca de 2,3% da massa por ano) liberado em quantidade fixa todo ano: com \( f=0{,}977 \), o acúmulo no equilíbrio é \( M/(1-f)\approx43{,}5\,M \). Regra prática: o patamar leva em torno de 4 a 5 meias-vidas para se firmar; aqui cada dose cobre 1,5 meia-vida.</p></div>

<div class="viz" data-viz="edo" data-params='{"eqs":{"P":"f*P+1"},"params":{"f":[0.05,0.99,0.01,0.35]},"inicial":{"P":1},"t":[0,25],"discreto":true,"rotulos":{"P":"pico após a dose"},"xl":"número de doses","yl":"pico (em unidades de D)","titulo":"Acúmulo do pico: P(n+1) = f·P(n) + D, com D = 1","info":"O patamar é 1/(1 − f). Se f → 1 (doses muito frequentes para a meia-vida), o patamar sobe muito."}'></div>

<h3>Agora em R</h3>
<pre class="r">t_meia &lt;- 8; intervalo &lt;- 12
f &lt;- 2^(-intervalo / t_meia)             # fração remanescente entre doses
c(f = f, patamar_pico = 1 / (1 - f), patamar_vale = f / (1 - f))
n &lt;- 1:12
pico &lt;- (1 - f^n) / (1 - f)               # fórmula da PG finita
round(pico, 4)
# simulação dose a dose: o mesmo resultado por recorrência
P &lt;- numeric(12); P[1] &lt;- 1
for (i in 2:12) P[i] &lt;- f * P[i - 1] + 1
all.equal(P, pico)
# quantas doses para atingir 95% do patamar? resolver f^n = 0.05
log(0.05) / log(f)</pre>
<p>O patamar do pico é 1,55 e o do vale, 0,55 (em unidades de \( D \)). O valor da última linha, cerca de 2,88, diz que \( f^n\le0{,}05 \) a partir de \( n=3 \) doses (o inteiro seguinte): confirma os 95,6% do texto. <code>all.equal</code> responde <code>TRUE</code>: fórmula e recorrência coincidem.</p>

<div class="quiz" data-correta="3">
  <p>Uma série geométrica tem primeiro termo 2 e razão 0,9. A soma é:</p>
  <ol><li>18</li><li>2,2</li><li>20</li></ol>
  <div class="explica">\( a_0/(1-q)=2/(1-0{,}9)=2/0{,}1=20 \). Razão perto de 1 dá soma grande: os termos demoram a diminuir.</div>
</div>

<div class="sintese"><ul>
<li>PA: sempre diverge (se não for nula). PG: \( s_n=a_0\frac{1-q^{n+1}}{1-q} \); converge para \( a_0/(1-q) \) se \( |q|\lt1 \).</li>
<li>Doses repetidas: pico \( \to D/(1-f) \) com \( f=2^{-\tau/t_{1/2}} \).</li>
<li>\( 0{,}999\ldots=1 \) é uma soma de PG.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-5
    {
      id: '5-6',
      titulo: 'Séries especiais: harmônica, telescópica e Grandi',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Três séries aparecem em todo curso de cálculo porque ensinam três lições diferentes: uma diverge <i>devagar</i>, outra soma por <i>cancelamento</i>, e a terceira é o famoso exemplo de série que oscila.</p>

<h3>Série harmônica: diverge, mesmo com \( 1/n\to0 \)</h3>
<div class="formula">\[ H_n=1+\frac12+\frac13+\frac14+\cdots+\frac1n \]</div>
<p>A sequência \( 1,\tfrac12,\tfrac13,\dots \) é a <b>progressão harmônica</b>: cada termo é a média harmônica dos dois vizinhos (\( \frac{2}{(n-1)+(n+1)}=\frac1n \) para os inversos). Os termos tendem a zero, mas a soma ultrapassa qualquer número. Por quê? Agrupe: \( \frac13+\frac14\ge\frac14+\frac14=\frac12 \); \( \frac15+\dots+\frac18\ge4\cdot\frac18=\frac12 \); o próximo bloco de 8 termos também soma \( \ge\frac12 \), e assim por diante. Infinitos blocos de pelo menos \( \tfrac12 \) dão soma infinita. O crescimento é <b>logarítmico</b>: \( H_n\approx\ln n+\gamma \), com \( \gamma\approx0{,}5772 \) (constante de Euler–Mascheroni). Para chegar a 10, precisa-se de mais de 12 mil termos; para chegar a 100, de uns \( 10^{43} \).</p>
<p>Generalização (resultado conhecido): \( \sum 1/n^p \) converge se e somente se \( p\gt1 \). Mexa em \( p \):</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"S":"S+pow(t+2,-p)"},"params":{"p":[0.5,3,0.1,1]},"inicial":{"S":1},"t":[0,300],"discreto":true,"rotulos":{"S":"soma parcial"},"xl":"número de termos (t)","yl":"s","titulo":"Somas parciais de Σ 1/n^p","info":"Com p ≤ 1 as somas crescem sem limite (p = 1: devagar, como ln n); com p > 1 elas se estabilizam. Para p = 2 o limite é π²/6 ≈ 1,645."}'></div>

<h3>Série telescópica: soma por cancelamento</h3>
<p>Se o termo geral pode ser escrito como \( a_n=b_n-b_{n+1} \), as somas parciais se desmontam como uma luneta:</p>
<div class="formula">\[ \sum_{n=1}^{N}(b_n-b_{n+1})=(b_1-b_2)+(b_2-b_3)+\dots+(b_N-b_{N+1})=b_1-b_{N+1} \]</div>
<p>Basta ver o que acontece com \( b_{N+1} \). Exemplo clássico: \( \dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1} \), logo \( s_N=1-\dfrac1{N+1}\to1 \).</p>

<h3>Série de Grandi: \( 1-1+1-1+\cdots \)</h3>
<p>As somas parciais são \( 1,0,1,0,\dots \): alternam entre dois valores e <b>não têm limite</b>. No sentido usual, a série de Grandi <b>diverge</b>. Curiosamente, ela também se desmonta por cancelamento (com \( b_n=(-1)^{n+1}/2 \) vale \( a_n=b_n-b_{n+1} \)), mas o termo que sobra, \( b_{N+1} \), alterna entre \( \pm\tfrac12 \) e não tem limite. É isso que faz a série divergir. Nota histórica: existem outras definições de "soma" (por exemplo, a média das somas parciais, de Cesàro) que atribuem o valor \( 1/2 \) a esta série. Isso é outra convenção; na definição usual, não há soma.</p>

<h3>Agora em R</h3>
<pre class="r">n &lt;- 1:20
# telescópica: a_n = 1/n - 1/(n+1); S_n = 1 - 1/(n+1)
a_tel &lt;- 1 / n - 1 / (n + 1)
S_tel &lt;- cumsum(a_tel)
all.equal(S_tel, 1 - 1 / (n + 1))
# Grandi: somas parciais alternam 1, 0, 1, 0...
S_gra &lt;- cumsum((-1)^(n + 1))
head(S_gra, 8)
# média das somas parciais (Cesàro) se aproxima de 1/2, mas isso é outra definição
mean(cumsum((-1)^(1:1000 + 1)))
# harmônica: H_n e a aproximação ln(n) + gamma (gamma = 0,5772157)
N &lt;- c(10, 100, 1000, 10000, 1e6)
H &lt;- sapply(N, function(m) sum(1 / (1:m)))
rbind(H = H, aprox = log(N) + 0.5772157)</pre>
<p>A primeira conferência dá <code>TRUE</code>: a soma parcial telescópica é exatamente \( 1-1/(n+1) \). Os primeiros valores de Grandi são \( 1,0,1,0,\dots \) e a média de Cesàro dá 0,5. Na tabela da harmônica, \( H_n \) e \( \ln n+\gamma \) concordam cada vez melhor (para \( n=10^6 \): 14,3927 nos dois). O crescimento é lento, mas não para.</p>

<div class="quiz" data-correta="1">
  <p>Qual das séries a seguir <b>converge</b>?</p>
  <ol><li>\( \sum_{n\ge1}1/n^{2} \)</li><li>\( \sum_{n\ge1}1/n \)</li><li>\( \sum_{n\ge1}(-1)^{n+1} \)</li></ol>
  <div class="explica">\( \sum1/n^2 \) é a série de potência com \( p=2\gt1 \) e converge (para \( \pi^2/6 \)). A harmônica diverge, e a de Grandi oscila (somas parciais 1, 0, 1, 0...).</div>
</div>

<div class="sintese"><ul>
<li>Harmônica: diverge, crescendo como \( \ln n+\gamma \). \( \sum1/n^p \) converge se e só se \( p\gt1 \).</li>
<li>Telescópica: \( a_n=b_n-b_{n+1}\Rightarrow s_N=b_1-b_{N+1} \).</li>
<li>Grandi: somas parciais \( 1,0,1,0,\dots \) não têm limite, então diverge.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-7 (recorrências e pontos fixos)
    {
      id: '5-7',
      titulo: 'Sequências por recorrência e pontos fixos',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Muitas sequências não vêm com fórmula pronta: cada termo é calculado a partir dos anteriores. A população da próxima geração depende da desta. A concentração antes da próxima dose depende da atual. Isso é uma <b>recorrência</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>recorrência</b> define \( a_{n+1} \) em função de \( a_n \) (e, às vezes, de termos anteriores). Se a sequência converge para \( L \) e a regra é contínua, \( L \) é um <b>ponto fixo</b>: um valor que a regra deixa inalterado (\( L=g(L) \)).</p></div>

<h3>Recorrência linear: Fibonacci</h3>
<p>\( a_{n+1}=a_n+a_{n-1} \), com \( a_1=a_2=1 \), dá \( 1,1,2,3,5,8,13,\dots \) (a sequência de Fibonacci; com \( a_2=3 \) obtém-se a de Lucas). A idealização original era uma criação de coelhos que se reproduzem em ritmo fixo (uma simplificação, claro); os números aparecem também na disposição de folhas e sementes em muitas plantas. A <b>razão</b> entre termos vizinhos converge para o número de ouro:</p>
<div class="formula">\[ \frac{a_{n+1}}{a_n}\ \longrightarrow\ \varphi=\frac{1+\sqrt5}{2}\approx1{,}618 \]</div>
<p>Por quê? Se a razão \( x \) converge, então \( x=1+1/x \), isto é, \( x^2-x-1=0 \).</p>

<h3>Recorrência quadrática: raízes aninhadas</h3>
<p>\( x_{n+1}=\sqrt{1+x_n} \) gera \( \sqrt1,\ \sqrt{1+\sqrt1},\ \sqrt{1+\sqrt{1+\sqrt1}},\dots \) Se converge a \( L \), então \( L=\sqrt{1+L} \), logo \( L^2-L-1=0 \) e \( L=\varphi \) (de novo!). Analogamente, \( x_{n+1}=\sqrt{2+x_n} \) converge ao ponto fixo \( L=2 \).</p>
<p>Pontos fixos também aparecem onde não há fórmula fechada: iterar o cosseno, \( x_{n+1}=\cos x_n \) (em radianos), leva ao único número que cumpre \( \cos x=x \): \( x\approx0{,}7391 \).</p>

<div class="viz" data-viz="edo" data-params='{"eqs":{"x":"sqrt(1+x)"},"inicial":{"x":[0.1,6,0.1,1]},"t":[0,15],"discreto":true,"rotulos":{"x":"x_n"},"xl":"n","yl":"x_n","titulo":"Iteração x(n+1) = √(1 + x(n)): converge a φ de qualquer ponto inicial","info":"Mude x(0): a sequência converge sempre para o ponto fixo φ ≈ 1,618."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> achar o ponto fixo \( L=g(L) \) não garante que a sequência chegue lá. Só vale <b>se</b> ela converge. Há recorrências que oscilam ou explodem mesmo tendo pontos fixos (cap. 7 trata disso para modelos populacionais).</p></div>

<h3>Agora em R</h3>
<pre class="r"># Fibonacci por recorrência e razão entre termos vizinhos
fib &lt;- numeric(15); fib[1:2] &lt;- 1
for (i in 3:15) fib[i] &lt;- fib[i - 1] + fib[i - 2]
fib
round(fib[-1] / fib[-15], 4)
(1 + sqrt(5)) / 2
# iteração de ponto fixo: aplicar g() n vezes
iterar &lt;- function(g, x, n) { for (i in 1:n) x &lt;- g(x); x }
c(cos = iterar(cos, 1, 100),
  raiz_1 = iterar(function(x) sqrt(1 + x), 1, 30),
  raiz_2 = iterar(function(x) sqrt(2 + x), 0.5, 30))
# conferir o ponto fixo de cos pela raiz de cos(x) - x
uniroot(function(x) cos(x) - x, c(0, 1))$root</pre>
<p>As razões de Fibonacci oscilam em torno de 1,618 e se aproximam dele (1,6180 no 14º termo). As iterações dão 0,7391 (cosseno), 1,6180 e 2. E <code>uniroot</code> confirma o ponto fixo do cosseno (0,7391).</p>

<div class="quiz" data-correta="2">
  <p>A recorrência \( x_{n+1}=\sqrt{2+x_n} \) converge. O limite \( L \) satisfaz:</p>
  <ol><li>\( L=\sqrt2 \)</li><li>\( L=\sqrt{2+L} \), logo \( L=2 \)</li><li>\( L=0 \)</li></ol>
  <div class="explica">No limite, \( x_{n+1} \) e \( x_n \) ambos tendem a \( L \): \( L^2=2+L\Rightarrow L^2-L-2=0\Rightarrow L=2 \) (a outra raiz, \( -1 \), é negativa e não serve).</div>
</div>

<div class="sintese"><ul>
<li>Recorrência: cada termo depende dos anteriores; o limite (se existe) é ponto fixo \( L=g(L) \).</li>
<li>Fibonacci: razão \( \to\varphi=(1+\sqrt5)/2 \). \( \sqrt{1+\sqrt{1+\cdots}}=\varphi \); \( \sqrt{2+\sqrt{2+\cdots}}=2 \).</li>
<li>Em R: laço <code>for</code> e <code>uniroot()</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-6
    {
      id: '5-8',
      titulo: 'Limite de sequência',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Uma população se aproxima da capacidade de suporte do ambiente; a concentração de um fármaco se aproxima de zero; o pico no tratamento se aproxima do patamar. Em todos os casos dizemos que "a sequência converge". O que significa isso com precisão?</p>

<div class="ideia"><p><b>Ideia central:</b> \( a_n\to L \) quando, <b>não importa quão pequena seja a margem de erro \( \varepsilon \)</b> que você exigir, existe um ponto \( N \) a partir do qual <b>todos</b> os termos ficam a menos de \( \varepsilon \) de \( L \).</p></div>

<h3>Definição (\( \varepsilon \)–\( N \))</h3>
<div class="formula">\[ \lim_{n\to\infty}a_n=L\iff\forall\,\varepsilon\gt0\ \exists\,N:\ n\ge N\Rightarrow |a_n-L|\lt\varepsilon \]</div>
<p>Leitura: \( \varepsilon \) é um número positivo pequeno (a tolerância); \( N \) é o índice a partir do qual a tolerância é respeitada. <b>Quanto menor \( \varepsilon \), maior \( N \)</b>. "Tender" é aproximar-se cada vez mais, e não ser igual: \( 1/2^n \) nunca vale 0, mas seu limite é 0. Se o limite existe, é único.</p>

<div class="exemplo"><h4>Mostrar que \( 1/2^n\to0 \)</h4>
<p>Dado \( \varepsilon\gt0 \), queremos \( |1/2^n-0|\lt\varepsilon \), isto é, \( 2^n\gt1/\varepsilon \), ou seja, \( n\gt\log_2(1/\varepsilon) \). Então basta \( N=\lfloor\log_2(1/\varepsilon)\rfloor+1 \).<br>Para \( \varepsilon=10^{-3} \): \( \log_2 1000\approx9{,}97 \), logo \( N=10 \) (de fato \( 1/2^{10}=0{,}00098\lt0{,}001 \)). Para \( \varepsilon=10^{-4} \): \( \log_2 10^4\approx13{,}29 \), logo \( N=14 \).</p></div>

<h3>Quando não há limite finito</h3>
<ul>
<li>\( a_n=n \): tende a \( +\infty \) (limite infinito; a sequência não converge).</li>
<li>\( a_n=(-1)^n \): alterna entre \( -1 \) e \( 1 \): <b>não tem limite</b>.</li>
<li>\( a_n=r^n \): converge a 0 se \( |r|\lt1 \); vale sempre 1 se \( r=1 \); oscila se \( r=-1 \); diverge se \( |r|\gt1 \).</li>
</ul>
<div class="viz" data-viz="edo" data-params='{"eqs":{"a":"r*a"},"params":{"r":[-1.3,1.3,0.05,0.5]},"inicial":{"a":1},"t":[0,25],"discreto":true,"rotulos":{"a":"a_n = r^n"},"xl":"n","yl":"a_n","titulo":"A sequência a_n = r^n: quando tem limite?","info":"Com |r| < 1 os termos se aproximam de 0. Em r = −1 oscilam entre ±1 (sem limite). Com |r| > 1 explodem."}'></div>

<h3>Agora em R</h3>
<pre class="r"># para cada tolerância epsilon, o primeiro N com 1/2^N &lt; epsilon
eps &lt;- 10^-(1:6)
direto &lt;- sapply(eps, function(e) {   # procura por força bruta
  n &lt;- 1
  while (2^-n &gt;= e) n &lt;- n + 1
  n
})
formula &lt;- floor(log2(1 / eps)) + 1   # N dado pela fórmula
rbind(eps, direto, formula)</pre>
<p>As duas linhas inferiores coincidem (4, 7, 10, 14, 17, 20): a fórmula da definição encontra o mesmo \( N \) que a busca direta. Note que cada fator 10 a menos em \( \varepsilon \) custa só cerca de 3,3 termos a mais, porque \( 1/2^n \) cai rápido.</p>

<div class="quiz" data-correta="2">
  <p>Para \( a_n=1/n\to0 \), qual \( N \) garante \( |a_n|\lt10^{-3} \) para todo \( n\ge N \)?</p>
  <ol><li>\( N=100 \)</li><li>\( N=1001 \)</li><li>\( N=10 \)</li></ol>
  <div class="explica">\( 1/n\lt0{,}001\iff n\gt1000 \), então o primeiro índice é 1001. Compare com \( 1/2^n \), que precisava de só \( N=10 \): sequências diferentes convergem em velocidades muito diferentes.</div>
</div>

<div class="sintese"><ul>
<li>\( a_n\to L \): para todo \( \varepsilon\gt0 \) existe \( N \) com \( |a_n-L|\lt\varepsilon \) para \( n\ge N \).</li>
<li>Menor \( \varepsilon \) pede maior \( N \); o limite, se existe, é único.</li>
<li>\( r^n \): converge a 0 se \( |r|\lt1 \); sem limite se \( r\le-1 \); explode se \( |r|\gt1 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-7
    {
      id: '5-9',
      titulo: 'Limite de função: no ponto e no infinito (assíntotas)',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Um crescimento populacional logístico sobe e "estaciona" na capacidade de suporte \( K \). Ele nunca vale exatamente \( K \), mas chega tão perto quanto se queira. E uma função como \( (x^2-4)/(x-2) \) não existe em \( x=2 \), mas se comporta de modo muito claro ao redor. Os dois casos são limites de função.</p>

<div class="ideia"><p><b>Ideia central:</b> \( \lim_{x\to a}f(x)=L \) significa que \( f(x) \) fica <b>arbitrariamente perto de \( L \)</b> quando \( x \) fica suficientemente perto de \( a \) (sem precisar ser igual a \( a \)). O que importa é o comportamento <b>ao redor</b> de \( a \), e não o valor em \( a \).</p></div>

<h3>Definição (\( \varepsilon \)–\( \delta \))</h3>
<div class="formula">\[ \lim_{x\to a}f(x)=L\iff\forall\,\varepsilon\gt0\ \exists\,\delta\gt0:\ 0\lt|x-a|\lt\delta\Rightarrow|f(x)-L|\lt\varepsilon \]</div>
<p>\( \varepsilon \) é a margem de erro em torno de \( L \) (eixo vertical) e \( \delta \) é a margem correspondente em torno de \( a \) (eixo horizontal). O limite existe se, para <b>qualquer</b> \( \varepsilon \), conseguimos achar um \( \delta \) que "segure" a curva dentro da faixa.</p>
<figure class="diagrama">
<svg viewBox="0 0 470 215" role="img" aria-label="Gráfico de x ao quadrado perto de 2 com faixas epsilon e delta" style="max-width:100%;height:auto"><rect x="50" y="103.6" width="380" height="28.8" style="fill:var(--c2)" opacity="0.2"/><rect x="203.9" y="28" width="72.2" height="162" style="fill:var(--c1)" opacity="0.2"/><polyline points="50,172 53.8,171.3 57.6,170.5 61.4,169.8 65.2,169 69,168.2 72.8,167.4 76.6,166.6 80.4,165.8 84.2,164.9 88,164.1 91.8,163.2 95.6,162.3 99.4,161.4 103.2,160.5 107,159.6 110.8,158.6 114.6,157.7 118.4,156.7 122.2,155.7 126,154.7 129.8,153.7 133.6,152.7 137.4,151.6 141.2,150.6 145,149.5 148.8,148.4 152.6,147.3 156.4,146.2 160.2,145.1 164,143.9 167.8,142.8 171.6,141.6 175.4,140.4 179.2,139.2 183,138 186.8,136.7 190.6,135.5 194.4,134.2 198.2,133 202,131.7 205.8,130.4 209.6,129.1 213.4,127.7 217.2,126.4 221,125 224.8,123.6 228.6,122.3 232.4,120.9 236.2,119.4 240,118 243.8,116.6 247.6,115.1 251.4,113.6 255.2,112.1 259,110.6 262.8,109.1 266.6,107.6 270.4,106 274.2,104.5 278,102.9 281.8,101.3 285.6,99.7 289.4,98.1 293.2,96.4 297,94.8 300.8,93.1 304.6,91.4 308.4,89.7 312.2,88 316,86.3 319.8,84.6 323.6,82.8 327.4,81.1 331.2,79.3 335,77.5 338.8,75.7 342.6,73.9 346.4,72 350.2,70.2 354,68.3 357.8,66.4 361.6,64.5 365.4,62.6 369.2,60.7 373,58.8 376.8,56.8 380.6,54.9 384.4,52.9 388.2,50.9 392,48.9 395.8,46.9 399.6,44.8 403.4,42.8 407.2,40.7 411,38.6 414.8,36.5 418.6,34.4 422.4,32.3 426.2,30.2 430,28" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="118" x2="240" y2="118" stroke="var(--muted)" stroke-dasharray="4 3"/><line x1="240" y1="118" x2="240" y2="190" stroke="var(--muted)" stroke-dasharray="4 3"/><circle cx="240" cy="118" r="5" style="fill:var(--c4)"/><g font-size="12" fill="currentColor"><text x="8" y="122">L = 4</text><text x="8" y="107.6">L + ε</text><text x="8" y="136.4">L − ε</text><text x="191.9" y="206">a − δ</text><text x="268.1" y="206">a + δ</text><text x="236" y="108" text-anchor="end">(2, 4)</text></g><line x1="50" y1="190" x2="430" y2="190" stroke="currentColor"/><line x1="50" y1="20" x2="50" y2="190" stroke="currentColor"/></svg>
<figcaption>Para \( f(x)=x^2 \) perto de \( a=2 \): a faixa horizontal é o erro tolerado \( \varepsilon \); a faixa vertical é o \( \delta \) que garante que a curva fique dentro dela.</figcaption>
</figure>

<div class="exemplo"><h4>\( \lim_{x\to2}x^2=4 \)</h4>
<p>\( |x^2-4|=|x-2|\,|x+2| \). Se \( |x-2|\lt1 \), então \( 1\lt x\lt3 \) e \( |x+2|\lt5 \). Logo \( |x^2-4|\lt5|x-2| \). Para isso ser \( \lt\varepsilon \), basta \( |x-2|\lt\varepsilon/5 \). Então serve \( \delta=\min\{1,\varepsilon/5\} \). Com \( \varepsilon=0{,}8 \): \( \delta=0{,}16 \).</p></div>

<h3>Limites laterais e quando não existe limite</h3>
<p>O limite existe quando os limites <b>pela esquerda</b> (\( x\to a^- \)) e <b>pela direita</b> (\( x\to a^+ \)) existem e são iguais. Casos em que falha:</p>
<ul>
<li><b>Salto:</b> o número \( N(t) \) de gatos numa casa é uma função "degrau": ao nascer um filhote, dá um pulo de 1. No instante do pulo, os limites laterais diferem.</li>
<li><b>Assíntota vertical:</b> \( 1/x \) em \( 0 \): pela direita vai a \( +\infty \), pela esquerda a \( -\infty \); não há limite.</li>
</ul>
<p>E há o caso gentil: a "função com um buraco". Veja que \( (x^2-4)/(x-2)=x+2 \) para \( x\ne2 \), então o limite em 2 é 4, apesar de a função não existir em 2 (aparece \( 0/0 \)).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"(x*x-4)/(x-2)","x":[0,4],"y":[0,7],"titulo":"f(x) = (x² − 4)/(x − 2): buraco em x = 2","info":"A curva é a reta y = x + 2 sem o ponto (2, 4). O limite em x = 2 existe e vale 4."}'></div>

<h3>Limite no infinito e assíntota horizontal</h3>
<p>Se \( \lim_{x\to\infty}f(x)=L \), a reta \( y=L \) é uma <b>assíntota horizontal</b>. Exemplos: \( 1/x\to0 \), \( e^{-x}\to0 \) e, em biologia, o crescimento logístico \( K/(1+e^{-r(x-m)}) \) tem assíntota em \( K \), a capacidade de suporte.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["K/(1+exp(-r*(x-m)))","K"],"rotulos":["população N(t)","assíntota K"],"params":{"K":[20,100,5,60],"r":[0.2,2,0.1,0.8],"m":[2,10,0.5,6]},"x":[0,16],"titulo":"Crescimento logístico e sua assíntota horizontal","xl":"tempo","yl":"N","info":"Seja qual for r, a curva se aproxima de K sem nunca ultrapassá-la."}'></div>

<h3>Agora em R</h3>
<pre class="r"># buraco em x = 2: valores ao redor, e o valor no próprio ponto
f &lt;- function(x) (x^2 - 4) / (x - 2)
x &lt;- 2 + c(-0.1, -0.01, -0.001, 0.001, 0.01, 0.1)
cbind(x, fx = f(x))
f(2)                                  # 0/0: NaN
# limites laterais de 1/x em zero: caminhos para cima e para baixo
g &lt;- function(x) 1 / x
c(esquerda = g(-1e-6), direita = g(1e-6))
# teste do delta para x^2 perto de 2, com epsilon = 0,8
eps &lt;- 0.8
delta &lt;- min(1, eps / 5)
xs &lt;- seq(2 - delta, 2 + delta, length.out = 1001)
max(abs(xs^2 - 4)) &lt; eps</pre>
<p>Os valores de <code>fx</code> se aproximam de 4 dos dois lados, enquanto <code>f(2)</code> é <code>NaN</code>. Para \( 1/x \), os limites laterais têm sinais opostos e módulo gigante (\( \mp10^6 \)). E a última linha dá <code>TRUE</code>: com \( \delta=0{,}16 \), toda a faixa fica dentro da tolerância.</p>

<div class="quiz" data-correta="3">
  <p>O limite \( \lim_{x\to a}f(x) \) depende de:</p>
  <ol><li>apenas do valor \( f(a) \)</li><li>apenas de \( f \) à direita de \( a \)</li><li>do comportamento de \( f \) ao redor de \( a \), dos dois lados</li></ol>
  <div class="explica">O valor em \( a \) pode nem existir (como no buraco). O limite pede que os dois lados cheguem ao mesmo valor.</div>
</div>

<div class="sintese"><ul>
<li>\( \lim_{x\to a}f=L \): \( f \) fica perto de \( L \) quando \( x \) está perto de \( a \) (\( \varepsilon \)–\( \delta \)), sem usar \( f(a) \).</li>
<li>Existe se os limites laterais existem e coincidem; saltos e assíntotas verticais impedem.</li>
<li>\( \lim_{x\to\infty}f=L \) dá a assíntota horizontal \( y=L \) (ex.: capacidade de suporte \( K \)).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-8
    {
      id: '5-10',
      titulo: 'Propriedades dos limites e como calculá-los',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Você não vai provar \( \varepsilon \)–\( N \) toda vez que precisar de um limite. As <b>propriedades</b> dos limites deixam montar limites complicados a partir de limites simples, como uma calculadora de peças.</p>

<div class="ideia"><p><b>Ideia central:</b> se \( a_n\to A \) e \( b_n\to B \) (ambos finitos), então o limite de uma combinação aritmética é a combinação dos limites. Quando surge uma <b>indeterminação</b>, a saída é <b>reescrever</b> a expressão.</p></div>

<h3>As propriedades</h3>
<table>
<tr><th>Operação</th><th>Resultado (quando \( a_n\to A \), \( b_n\to B \))</th></tr>
<tr><td>constante</td><td>\( \lim c=c \)</td></tr>
<tr><td>deslocamento</td><td>\( \lim a_{n+k}=A \)</td></tr>
<tr><td>múltiplo e soma</td><td>\( \lim c\,a_n=cA \); \( \lim(a_n\pm b_n)=A\pm B \)</td></tr>
<tr><td>produto</td><td>\( \lim a_nb_n=AB \)</td></tr>
<tr><td>quociente</td><td>\( \lim a_n/b_n=A/B \), <b>desde que \( B\ne0 \)</b></td></tr>
<tr><td>potência e raiz</td><td>\( \lim a_n^k=A^k \); \( \lim\sqrt[k]{a_n}=\sqrt[k]{A} \) (\( A\ge0 \) se \( k \) par)</td></tr>
</table>
<div class="atencao"><p><b>Pegadinha:</b> as propriedades <b>só valem se cada limite existir (e for finito)</b>. Não dá para escrever \( \lim(n-n)=\infty-\infty \). A expressão é 0 para todo \( n \), e o limite é 0, mas "\( \infty-\infty \)" sozinho é indeterminado.</p></div>

<h3>Três truques para indeterminações</h3>
<ul>
<li><b>Dividir pela maior potência:</b> \( \dfrac{3n^2+2n}{n^2+1}=\dfrac{3+2/n}{1+1/n^2}\to\dfrac31=3 \). Era \( \infty/\infty \).</li>
<li><b>Racionalizar</b> (multiplicar pelo conjugado): \( \sqrt{n^2+n}-n=\dfrac{n}{\sqrt{n^2+n}+n}=\dfrac1{\sqrt{1+1/n}+1}\to\dfrac12 \). Era \( \infty-\infty \).</li>
<li><b>Sanduíche:</b> se \( b_n\le a_n\le c_n \) e \( b_n,c_n\to L \), então \( a_n\to L \). Ex.: \( |\sin n/n|\le1/n\to0 \), logo \( \sin n/n\to0 \).</li>
</ul>

<h3>Limite de uma série</h3>
<p>O limite de uma <b>série</b> é o limite da sequência de somas parciais: \( \sum a_n=S\iff s_n\to S \). Compare cada termo geral com sua série:</p>
<table>
<tr><th>\( a_n \)</th><th>\( \lim a_n \)</th><th>\( s_n \)</th><th>\( \lim s_n \)</th></tr>
<tr><td>\( n \)</td><td>\( \infty \)</td><td>\( n(n+1)/2 \)</td><td>\( \infty \)</td></tr>
<tr><td>\( 1/2^n \)</td><td>0</td><td>\( 1-1/2^n \)</td><td>1</td></tr>
<tr><td>\( 1/n \)</td><td>0</td><td>\( H_n \)</td><td>\( \infty \) (diverge)</td></tr>
<tr><td>\( (-1)^n \)</td><td>não existe</td><td>alterna \( -1,0 \)</td><td>não existe</td></tr>
<tr><td>\( (-1/2)^n \)</td><td>0</td><td>\( ((-1/2)^n-1)/3 \)</td><td>\( -1/3 \)</td></tr>
<tr><td>\( \dfrac1{n(n+1)} \)</td><td>0</td><td>\( 1-\dfrac1{n+1} \)</td><td>1</td></tr>
</table>
<p>Veja a linha de \( 1/n \): termo geral \( \to0 \), mas a série diverge. É o lembrete de que \( a_n\to0 \) não basta.</p>

<h3>Agora em R</h3>
<pre class="r">n &lt;- 10^(1:6)
# dividir pela maior potência: tende a 3
(3 * n^2 + 2 * n) / (n^2 + 1)
# racionalização: tende a 1/2
sqrt(n^2 + n) - n
# o mesmo, pela forma racionalizada (resultado idêntico)
n / (sqrt(n^2 + n) + n)
# sanduíche: sen(n)/n tende a 0
sin(n) / n</pre>
<p>Cada vetor converge para o valor previsto (3, 1/2, 1/2, 0), com erro que diminui à medida que \( n \) cresce. Aliás, as duas formas de \( \sqrt{n^2+n}-n \) dão o mesmo número: a segunda, sem subtração de valores quase iguais, é a mais segura numericamente quando \( n \) é enorme.</p>

<div class="quiz" data-correta="2">
  <p>\( \displaystyle\lim_{n\to\infty}\frac{n^2+3n}{2n^2} \) vale:</p>
  <ol><li>\( \infty \)</li><li>\( 1/2 \)</li><li>\( 3/2 \)</li></ol>
  <div class="explica">Dividindo numerador e denominador por \( n^2 \): \( (1+3/n)/2\to1/2 \). Quando graus iguais, o limite é a razão dos coeficientes líderes.</div>
</div>

<div class="sintese"><ul>
<li>Soma, produto, quociente (\( B\ne0 \)), potência e raiz de limites finitos passam para o limite.</li>
<li>Indeterminação: dividir pela maior potência, racionalizar ou usar o sanduíche.</li>
<li>Limite de série = limite das somas parciais; \( a_n\to0 \) não garante convergência.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-9
    {
      id: '5-11',
      titulo: 'Limites especiais e o número e',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Um banco paga 100% de juros ao ano. Se pagar tudo no fim do ano, seu dinheiro dobra. Se pagar 50% a cada semestre, com juros sobre juros, rende um pouco mais. E a cada mês? A cada instante? Ele rende cada vez mais, mas existe um teto. Esse teto é um número famoso. A mesma conta vale para uma colônia de células.</p>

<div class="ideia"><p><b>Ideia central:</b> dividir o crescimento em passos cada vez menores faz o resultado se aproximar de uma constante, o <b>número de Euler</b> \( e\approx2{,}71828 \). Ele é a base do crescimento contínuo.</p></div>

<h3>O número \( e \)</h3>
<div class="formula">\[ \lim_{n\to\infty}\Bigl(1+\frac1n\Bigr)^{n}=e\approx2{,}71828,\qquad \lim_{n\to\infty}\Bigl(1+\frac rn\Bigr)^{n}=e^{r} \]</div>
<p>Interpretação: uma quantidade cresce a taxa \( r \) por período. Dividindo o período em \( n \) partes, e aplicando \( r/n \) a cada parte (com o ganho já somado), o fator final é \( (1+r/n)^n \). Quando \( n\to\infty \) o crescimento é <b>contínuo</b>, e o fator é \( e^r \). É a ponte entre os modelos discretos (por geração) e os contínuos (por instante) de crescimento populacional.</p>
<p>Observe como \( (1+r/n)^n \) sobe e é "freado" pela assíntota \( e^r \):</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["pow(1+r/x,x)","exp(r)"],"rotulos":["(1 + r/n)^n","e^r"],"params":{"r":[0.2,3,0.1,1]},"x":[1,60],"titulo":"Crescimento composto em n passos tende a e^r","xl":"n (número de passos)","yl":"fator de crescimento","info":"Para r = 1 o limite é e ≈ 2,718."}'></div>

<h3>Outros limites que valem a pena decorar</h3>
<table>
<tr><th>Limite</th><th>Valor</th><th>Observação</th></tr>
<tr><td>\( \displaystyle\lim_{x\to0}\frac{\sin x}{x} \)</td><td>1</td><td>\( x \) em <b>radianos</b></td></tr>
<tr><td>\( \displaystyle\lim_{x\to0}\frac{\tan x}{x} \)</td><td>1</td><td>por isso \( \tan x\approx x \) para \( x \) pequeno</td></tr>
<tr><td>\( \displaystyle\lim_{x\to0}\frac{e^{x}-1}{x} \)</td><td>1</td><td>base da derivada de \( e^x \)</td></tr>
<tr><td>\( \displaystyle\lim_{x\to\infty}\frac1x \)</td><td>0</td><td>assíntota horizontal</td></tr>
<tr><td>\( \displaystyle\lim_{x\to0}\frac1x \)</td><td>não existe</td><td>laterais \( \pm\infty \)</td></tr>
</table>

<div class="exemplo"><h4>Tamanho aparente (ângulo de visão)</h4>
<p>Um objeto de tamanho \( D \) a distância \( d \) subtende o ângulo \( \theta \) com \( \tan(\theta/2)=D/(2d) \). Como \( \tan u\approx u \) para \( u \) pequeno, \( \theta\approx D/d \) (em radianos). Uma pessoa de 1,8 m vista a 100 m: \( \theta\approx0{,}018 \) rad \( \approx1{,}03^\circ \). A aproximação é boa enquanto \( D/d \) for pequeno (bom em astronomia, em microscopia e no cálculo de campo de visão).</p></div>

<div class="atencao"><p><b>Pegadinha numérica:</b> limite não é "calcular com \( n \) enorme". Em ponto flutuante, \( 1+1/n \) vira exatamente 1 quando \( n\approx10^{16} \), e a conta dá \( 1^n=1 \), longe de \( e \). Antes disso, o erro de arredondamento já atrapalha. O limite é um conceito matemático; o computador só o aproxima.</p></div>

<h3>Agora em R</h3>
<pre class="r"># (1 + 1/n)^n para n crescendo; compare com exp(1)
n &lt;- 10^(1:15)
cbind(n, valor = (1 + 1 / n)^n, erro = (1 + 1 / n)^n - exp(1))[c(1, 3, 6, 9, 12, 15), ]
(1 + 1 / 1e16)^1e16     # o computador perde o 1/n
# crescimento a 70% por dia em n passos: tende a exp(0.7)
r &lt;- 0.7
for (n in c(1, 2, 4, 10, 100, 10000)) cat(n, (1 + r / n)^n, "\n")
exp(r)
# limites com x pequeno
x &lt;- 10^-(1:5)
rbind(seno = sin(x) / x, tangente = tan(x) / x, exp = expm1(x) / x)</pre>
<p>O erro de \( (1+1/n)^n \) cai até \( n\approx10^{8} \) e depois volta a crescer (e até troca de sinal), por causa do arredondamento; em \( n=10^{16} \) o resultado é 1. No crescimento de 70% ao dia, o fator vai de 1,70 (um passo) até 2,0137 (dez mil passos), quase \( e^{0{,}7}\approx2{,}0138 \). E as três razões com \( x \) pequeno ficam em 1.</p>

<div class="quiz" data-correta="1">
  <p>Uma colônia cresce 100% por hora, com ganho aplicado continuamente. Em uma hora, o fator de crescimento é:</p>
  <ol><li>\( e\approx2{,}72 \)</li><li>2</li><li>\( \infty \)</li></ol>
  <div class="explica">É o limite \( (1+1/n)^n\to e \). Dobrar uma vez (um passo) dá 2; dividir em passos menores e menores aproxima 2,718; não chega ao infinito porque o limite é finito.</div>
</div>

<div class="sintese"><ul>
<li>\( (1+r/n)^n\to e^r \): o crescimento contínuo é o limite do composto.</li>
<li>\( \sin x/x\to1 \), \( \tan x/x\to1 \), \( (e^x-1)/x\to1 \) quando \( x\to0 \) (radianos).</li>
<li>Limite não é "calcular com \( n \) enorme": o computador tem precisão finita.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-10
    {
      id: '5-12',
      titulo: 'Convergência e reordenação de séries',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Numa soma finita, a ordem das parcelas não muda o resultado: \( 1+2+3=3+1+2 \). Isso vale também para somas com infinitos termos? Surpresa: <b>nem sempre</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> numa série <b>absolutamente convergente</b>, a ordem não importa. Numa série <b>condicionalmente convergente</b>, embaralhar os termos pode mudar a soma, e até torná-la divergente.</p></div>

<h3>Reordenar (mudar a ordem dos termos)</h3>
<ul>
<li>Séries de termos <b>não negativos</b>: a soma é a mesma em qualquer ordem (mesmo que seja \( +\infty \)).</li>
<li>Séries <b>absolutamente convergentes</b>: qualquer reordenação tem a mesma soma (convergência "incondicional").</li>
<li>Séries <b>condicionalmente convergentes</b>: o teorema de Riemann diz que, por reordenação, é possível obter <b>qualquer</b> soma real (ou divergir). Intuição: os termos positivos somam \( +\infty \) e os negativos, \( -\infty \); o resultado é uma disputa entre dois infinitos, e quem decide é a ordem em que você os mistura.</li>
</ul>
<div class="exemplo"><h4>A série harmônica alternada</h4>
<p>Na ordem natural: \( 1-\tfrac12+\tfrac13-\tfrac14+\cdots=\ln2\approx0{,}6931 \). Se você pegar <b>dois positivos para cada negativo</b>: \( 1+\tfrac13-\tfrac12+\tfrac15+\tfrac17-\tfrac14+\cdots \), usa exatamente os mesmos números, mas a soma passa a ser \( \tfrac32\ln2\approx1{,}0397 \). Mesmos termos, outra soma!</p></div>

<h3>Agrupar (colocar parênteses)</h3>
<ul>
<li>Se a série <b>converge</b>, agrupar termos consecutivos em blocos finitos (sem mudar a ordem) preserva a convergência e a soma.</li>
<li>Tirar parênteses só é seguro se a série resultante convergir.</li>
<li>Se a série diverge, o agrupamento pode enganar. Grandi: \( (1-1)+(1-1)+\cdots=0 \), mas \( 1+(-1+1)+(-1+1)+\cdots=1 \). Os dois números aparecem só porque a série original não converge.</li>
</ul>

<h3>Combinar duas séries</h3>
<ul>
<li>Soma termo a termo: se \( \sum a_n=A \) e \( \sum b_n=B \) convergem, então \( \sum(a_n+b_n)=A+B \).</li>
<li>Produto de Cauchy \( c_n=\sum_{k=0}^{n}a_kb_{n-k} \) (uma convolução discreta): se ambas convergem e pelo menos uma converge absolutamente, \( \sum c_n=AB \) (teorema de Mertens).</li>
</ul>
<p>Em modelos biológicos que somam efeitos de muitos eventos (doses, gerações, contribuições de vizinhos), é bom saber que a ordem de soma não pode alterar o total; a convergência absoluta é o que garante isso.</p>

<h3>Agora em R</h3>
<pre class="r"># (1) ordem natural da série harmônica alternada
n &lt;- 1:1000000
natural &lt;- sum((-1)^(n + 1) / n)
# (2) mesmos termos reordenados: dois positivos, depois um negativo
k &lt;- 1:250000
reordenada &lt;- sum(1 / (4 * k - 3) + 1 / (4 * k - 1) - 1 / (2 * k))
c(natural = natural, reordenada = reordenada, ln2 = log(2), tres_meios_ln2 = 1.5 * log(2))
# (3) agrupar de 2 em 2 uma série CONVERGENTE (razão -0,8): mesma soma
q &lt;- -0.8
a &lt;- q^(1:120)
c(termo_a_termo = sum(a), agrupada = sum(a[seq(1, 119, 2)] + a[seq(2, 120, 2)]), exata = q / (1 - q))</pre>
<p>Os dois primeiros números mostram o paradoxo: <code>natural</code> \( \approx0{,}6931 \) e <code>reordenada</code> \( \approx1{,}0397 \), com exatamente os mesmos termos. Na terceira linha, a série geométrica convergente dá \( -0{,}4444 \) termo a termo ou agrupada, como a fórmula \( q/(1-q) \).</p>

<div class="quiz" data-correta="3">
  <p>Uma série converge, mas \( \sum|a_n| \) diverge. Reordenando os termos:</p>
  <ol><li>a soma nunca muda</li><li>a soma só pode aumentar</li><li>a soma pode mudar (e até divergir)</li></ol>
  <div class="explica">É a convergência condicional: o teorema de Riemann garante que a soma depende da ordem. Só a convergência absoluta protege a soma de reordenações.</div>
</div>

<div class="sintese"><ul>
<li>Absolutamente convergente: ordem irrelevante. Condicionalmente convergente: a ordem decide a soma.</li>
<li>Agrupar termos de uma série convergente é seguro; numa divergente (Grandi) pode enganar.</li>
<li>Soma termo a termo de convergentes converge para \( A+B \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------ 5-11
    {
      id: '5-13',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<p>Os primeiros são conceituais e de cálculo; os três últimos usam R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Calcule, usando a álgebra do infinito, ou diga "indeterminado": (a) \( \infty+5 \); (b) \( \infty-\infty \); (c) \( 3/\infty \); (d) \( 0{,}9^{\infty} \); (e) \( 1{,}1^{\infty} \).</p>
  <details><summary>Dica</summary><p>Para \( a^\infty \), compare a base com 1.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( \infty \). (b) indeterminado. (c) 0. (d) base entre 0 e 1: 0. (e) base maior que 1: \( \infty \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Calcule \( \sum_{k=1}^{20}(3k+2) \).</p>
  <details><summary>Dica</summary><p>Separe em \( 3\sum k+\sum2 \) e use \( \sum k=n(n+1)/2 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( 3\cdot\frac{20\cdot21}{2}+2\cdot20=3\cdot210+40=670 \).</p><p><b>Resposta:</b> 670.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Some a série \( 0{,}4+0{,}16+0{,}064+\cdots \) e escreva \( 0{,}333\ldots \) como série para mostrar que vale \( 1/3 \).</p>
  <details><summary>Dica</summary><p>\( a_0/(1-q) \), com \( a_0 \) o primeiro termo desta soma (não o de índice 0).</p></details>
  <details class="solucao"><summary>Solução</summary><p>Primeiro termo 0,4, razão 0,4: \( 0{,}4/(1-0{,}4)=2/3 \). Para \( 0{,}333\ldots=0{,}3+0{,}03+\cdots \): primeiro termo 0,3, razão 0,1: \( 0{,}3/0{,}9=1/3 \).</p><p><b>Resposta:</b> \( 2/3 \); \( 1/3 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Classifique (converge absoluta, converge condicional, diverge): (a) \( \sum(-0{,}9)^n \); (b) \( \sum1/n^{1{,}5} \); (c) \( \sum(-1)^{n+1}/\sqrt n \); (d) \( \sum2^n \); (e) \( \sum(-1)^n \).</p>
  <details><summary>Dica</summary><p>Use: PG com \( |q|\lt1 \), \( \sum1/n^p \) com \( p\gt1 \), teste da série alternada.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) PG com \( |q|=0{,}9\lt1 \): converge, e \( \sum|{-0{,}9}|^n \) também: absoluta. (b) \( p=1{,}5\gt1 \): converge (positiva, logo absoluta). (c) alterna, \( 1/\sqrt n \) decresce a 0: converge; mas \( \sum1/\sqrt n \) diverge (\( p=\tfrac12\le1 \)): condicional. (d) \( q=2 \): diverge para \( +\infty \). (e) somas parciais \( -1,0,-1,0,\dots \): diverge, oscilante.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Um fármaco tem meia-vida de 24 h e é dado em bolus de 100 mg a cada 24 h. Calcule o pico após \( n \) doses, o pico de patamar e o vale de patamar. Quantas doses são necessárias para atingir 99% do patamar?</p>
  <details><summary>Dica</summary><p>\( f=2^{-24/24}=1/2 \). \( P_n=D(1-f^n)/(1-f) \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( P_n=100(1-0{,}5^n)/0{,}5=200(1-0{,}5^n) \). Patamar do pico: 200 mg; vale: \( f\cdot200=100 \) mg. Para 99%: \( 0{,}5^n\le0{,}01\Rightarrow n\ge\log(0{,}01)/\log(0{,}5)\approx6{,}64 \), logo 7 doses (com 6 doses chega a 98,4%).</p><p><b>Resposta:</b> pico 200 mg, vale 100 mg, 7 doses.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Mostre que \( \sum_{n=1}^{\infty}\dfrac1{n(n+2)}=\dfrac34 \).</p>
  <details><summary>Dica</summary><p>\( \dfrac1{n(n+2)}=\dfrac12\Bigl(\dfrac1n-\dfrac1{n+2}\Bigr) \). Veja quem sobra.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Na soma de \( n=1 \) a \( N \) cancelam-se quase todos os termos, e sobram os dois primeiros positivos e os dois últimos negativos: \( s_N=\tfrac12\bigl(1+\tfrac12-\tfrac1{N+1}-\tfrac1{N+2}\bigr) \). Com \( N\to\infty \): \( \tfrac12\cdot\tfrac32=\tfrac34 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Para \( a_n=\dfrac{3n}{n+2}\to3 \), encontre um \( N \) que garanta \( |a_n-3|\lt0{,}01 \) para todo \( n\ge N \).</p>
  <details><summary>Dica</summary><p>\( \dfrac{3n}{n+2}-3=-\dfrac6{n+2} \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( |a_n-3|=6/(n+2)\lt0{,}01\iff n+2\gt600\iff n\gt598 \). Logo \( N=599 \).</p><p><b>Resposta:</b> \( N=599 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Calcule: (a) \( \lim\dfrac{5n^2-3}{2n^2+n} \); (b) \( \lim(\sqrt{n^2+n}-n) \); (c) \( \lim(1+2/n)^n \).</p>
  <details><summary>Dica</summary><p>(a) divida pela maior potência; (b) racionalize; (c) use \( (1+r/n)^n\to e^r \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) \( (5-3/n^2)/(2+1/n)\to5/2 \). (b) \( \dfrac{n}{\sqrt{n^2+n}+n}=\dfrac1{\sqrt{1+1/n}+1}\to\dfrac12 \). (c) \( r=2 \): \( e^2\approx7{,}389 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Verifique numericamente que \( \sqrt{n^2+n}-n\to\tfrac12 \) para \( n=10^2,10^4,10^8 \) e compare com a forma racionalizada.</p>
  <details><summary>Dica</summary><p>Use um vetor <code>n &lt;- c(1e2, 1e4, 1e8)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>As duas expressões são algebricamente iguais; a racionalizada evita subtrair números quase iguais. A saída mostra \( 0{,}49876,\ 0{,}49999,\ 0{,}5 \) nas duas formas. A diferença entre elas só apareceria com \( n \) bem maior, e é o motivo de preferir a forma racionalizada em contas numéricas delicadas.</p>
<pre class="r">n &lt;- c(1e2, 1e4, 1e8)
rbind(direta = sqrt(n^2 + n) - n, racionalizada = n / (sqrt(n^2 + n) + n))</pre>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Reordene a série harmônica alternada tomando <b>um positivo e dois negativos</b>: \( 1-\tfrac12-\tfrac14+\tfrac13-\tfrac16-\tfrac18+\cdots \). Mostre que a soma é \( \tfrac12\ln2 \).</p>
  <details><summary>Dica</summary><p>O \( k \)-ésimo bloco é \( \frac1{2k-1}-\frac1{4k-2}-\frac1{4k} \). Simplifique.</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \frac1{2k-1}-\frac1{4k-2}=\frac1{2(2k-1)} \). O bloco vira \( \tfrac12\bigl(\frac1{2k-1}-\frac1{2k}\bigr) \), e a soma dos blocos é \( \tfrac12(1-\tfrac12+\tfrac13-\cdots)=\tfrac12\ln2\approx0{,}3466 \): outro valor, mesmos termos.</p>
<pre class="r">k &lt;- 1:250000
c(reordenada = sum(1 / (2 * k - 1) - 1 / (4 * k - 2) - 1 / (4 * k)), metade_ln2 = 0.5 * log(2))</pre>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R)</b> O número \( e \) também é a soma \( \sum_{k\ge0}1/k! \) (resultado conhecido). Compare a velocidade de convergência dessa série com a de \( (1+1/n)^n \): quantos termos/passos para chegar perto de \( e \)?</p>
  <details><summary>Dica</summary><p>Use <code>sum(1/factorial(0:m)) - exp(1)</code> para alguns \( m \), e <code>(1+1/n)^n - exp(1)</code> para alguns \( n \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>A série dos fatoriais converge muito rápido: com \( m=10 \) termos o erro é de \( 3\times10^{-8} \), e com \( m=13 \), de \( 10^{-11} \). Já \( (1+1/n)^n \) erra cerca de \( e/(2n) \): com \( n=10^3 \) o erro é \( 1{,}4\times10^{-3} \) e com \( n=10^6 \), \( 1{,}4\times10^{-6} \) (um dígito a mais a cada fator 10). Para \( n=10^9 \) o arredondamento já domina e o sinal do erro inverte. Moral: duas formas de definir o mesmo limite podem ter custos computacionais muito diferentes.</p>
<pre class="r">m &lt;- c(5, 10, 13)
sapply(m, function(j) sum(1 / factorial(0:j)) - exp(1))
n &lt;- c(1e3, 1e6, 1e9)
(1 + 1 / n)^n - exp(1)</pre>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------ 5-12
    {
      id: '5-14',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206609',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>Infinito</td><td>\( \mathbb{N},\mathbb{Q} \): \( \aleph_0 \); \( \mathbb{R} \): \( \mathfrak{c}\gt\aleph_0 \); \( \infty \) não é número; indeterminadas \( \infty-\infty,\ 0\cdot\infty,\ \infty/\infty,\ 1^\infty,\ \infty^0,\ 0^0 \)</td><td><code>Inf</code>, <code>NaN</code></td></tr>
<tr><td>Sequências em R</td><td>PA: diferença constante; PG: razão constante</td><td><code>seq()</code>, <code>rep()</code>, <code>cumprod()</code></td></tr>
<tr><td>Recorrência</td><td>\( a_{n+1}=g(a_n) \); ponto fixo \( L=g(L) \); Fibonacci \( \to\varphi \)</td><td>laço <code>for</code>, <code>uniroot()</code></td></tr>
<tr><td>Somatório</td><td>linear; \( \sum_{k=1}^{n}k=\frac{n(n+1)}2 \)</td><td><code>sum()</code>, <code>cumsum()</code></td></tr>
<tr><td>Série</td><td>sequência das somas parciais \( s_n \); \( a_n\to0 \) necessário, não suficiente</td><td><code>cumsum(a)</code></td></tr>
<tr><td>Classificação</td><td>converge (absoluta/condicional) ou diverge (\( \pm\infty \) ou oscilante)</td><td>somas parciais em tabela</td></tr>
<tr><td>Geométrica</td><td>\( s_n=a_0\frac{1-q^{n+1}}{1-q} \); \( |q|\lt1\Rightarrow s=\frac{a_0}{1-q} \)</td><td><code>(1 - f^n) / (1 - f)</code></td></tr>
<tr><td>Especiais</td><td>harmônica diverge (\( \ln n+\gamma \)); \( \sum1/n^p \) converge sse \( p\gt1 \); telescópica \( b_1-b_{N+1} \); Grandi oscila</td><td><code>cumsum(1/(1:n))</code></td></tr>
<tr><td>Limite de sequência</td><td>\( \forall\varepsilon\ \exists N:\ n\ge N\Rightarrow|a_n-L|\lt\varepsilon \)</td><td>busca de \( N \) por <code>while</code></td></tr>
<tr><td>Limite de função</td><td>\( \varepsilon \)–\( \delta \); laterais iguais; assíntota horizontal em \( \lim_{x\to\infty} \)</td><td>valores perto de \( a \)</td></tr>
<tr><td>Propriedades</td><td>soma, produto, quociente (\( B\ne0 \)), potência, raiz; sanduíche; racionalizar</td><td>vetor <code>10^(1:6)</code></td></tr>
<tr><td>Especiais</td><td>\( (1+r/n)^n\to e^r \); \( \sin x/x,\ \tan x/x,\ (e^x-1)/x\to1 \)</td><td><code>exp()</code>, <code>expm1()</code></td></tr>
<tr><td>Reordenação</td><td>absoluta: ordem irrelevante; condicional: ordem decide (Riemann); agrupar convergente é seguro</td><td>comparar somas reordenadas</td></tr>
</table>

<div class="sintese"><ul>
<li>Série = limite de somas parciais. Convergir exige mais que o termo geral ir a zero.</li>
<li>Geométrica com \( |q|\lt1 \) soma \( a_0/(1-q) \): é a ferramenta para doses repetidas e decimais periódicos.</li>
<li>Limites bem definidos (\( \varepsilon \)–\( N \), \( \varepsilon \)–\( \delta \)) são a base da derivada e da integral do próximo capítulo.</li>
</ul></div>
`,
    },
  ],
});
