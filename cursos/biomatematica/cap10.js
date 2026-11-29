registrarCapitulo('biomatematica', {
  n: 10,
  titulo: 'Matrizes, vetores e números complexos',
  objetivos: [
    'Ler e operar matrizes (soma, produto, transposta, inversa, determinante)',
    'Classificar sistemas lineares e interpretá-los geometricamente; resolver por mínimos quadrados quando há mais equações que incógnitas',
    'Balancear reações químicas como sistema homogêneo',
    'Usar vetores (soma, produto escalar, norma, ângulo) e entender autovalores e autovetores',
    'Projetar uma população estruturada por idade com a matriz de Leslie',
    'Operar com números complexos (formas algébrica e polar, Euler) e ver por que surgem em oscilações',
    'Representar redes por matrizes de adjacência e cadeias de Markov por matrizes de transição',
    'Conhecer o essencial de insumo-produto, decomposições de matrizes e inversa generalizada',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '10-1',
      titulo: 'O que é uma matriz',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Você contou três espécies de besouros em quatro parcelas de floresta. São 12 números. Escrevê-los numa lista solta perde a estrutura: "qual espécie?" e "qual parcela?". Uma tabela retangular guarda as duas informações, e a matemática dessas tabelas é a <b>teoria de matrizes</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>matriz</b> \( A \) com \( m \) linhas e \( n \) colunas (dizemos "\( m\times n \)") é uma tabela retangular de números. O elemento da linha \( i \) e coluna \( j \) é \( a_{ij} \).</p></div>

<div class="formula">\[ A=\begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n}\\ a_{21} & a_{22} & \cdots & a_{2n}\\ \vdots & \vdots & \ddots & \vdots\\ a_{m1} & a_{m2} & \cdots & a_{mn}\end{pmatrix}\in\mathbb{R}^{m\times n}. \]</div>
<p>O índice da <b>linha vem primeiro</b>: \( a_{23} \) é a linha 2, coluna 3.</p>

<div class="exemplo"><h4>Besouros em parcelas</h4>
\[ A=\begin{pmatrix} 12 & 8 & 0 & 5\\ 3 & 7 & 9 & 2\\ 0 & 1 & 4 & 6\end{pmatrix}\quad(\text{linhas: espécies 1, 2, 3; colunas: parcelas P1 a P4}). \]
<p>É uma matriz \( 3\times4 \). O elemento \( a_{23}=9 \) diz que a espécie 2 teve 9 indivíduos na parcela 3. A linha 1 é o perfil da espécie 1 nas quatro parcelas; a coluna 2 é a composição da parcela P2.</p></div>

<h3>Tipos de matriz que aparecem o tempo todo</h3>
<table>
<tr><th>Tipo</th><th>O que é</th><th>Exemplo</th></tr>
<tr><td><b>Quadrada</b></td><td>\( m=n \)</td><td>\( \begin{pmatrix}2&1\\0&3\end{pmatrix} \)</td></tr>
<tr><td><b>Vetor coluna / linha</b></td><td>\( n=1 \) / \( m=1 \)</td><td>\( \begin{pmatrix}4\\1\end{pmatrix} \), \( (4\ \ 1) \)</td></tr>
<tr><td><b>Diagonal</b></td><td>só a diagonal é não nula</td><td>\( \begin{pmatrix}5&0\\0&2\end{pmatrix} \)</td></tr>
<tr><td><b>Identidade</b> \( I \)</td><td>diagonal de 1, resto 0</td><td>\( \begin{pmatrix}1&0\\0&1\end{pmatrix} \)</td></tr>
<tr><td><b>Simétrica</b></td><td>\( a_{ij}=a_{ji} \)</td><td>\( \begin{pmatrix}2&1\\1&2\end{pmatrix} \)</td></tr>
</table>

<h3>Onde elas aparecem em biologia</h3>
<ul>
<li><b>Dados</b>: indivíduos × variáveis (base da estatística multivariada).</li>
<li><b>Transições</b>: probabilidades de passar de um estado a outro (genótipos, habitats, estágios de vida).</li>
<li><b>Redes</b>: quem interage com quem (cadeias alimentares, contatos).</li>
<li><b>Sistemas de equações</b>: quantidades que precisam fechar (balanço de nutrientes, reações).</li>
</ul>

<h3>Agora em R</h3>
<p>Em R, <code>matrix</code> monta a tabela (por padrão preenche por <i>coluna</i>; <code>byrow = TRUE</code> preenche por linha). Os colchetes <code>[linha, coluna]</code> acessam elementos.</p>
<pre class="r"># 3 espécies (linhas) em 4 parcelas (colunas)
dados &lt;- matrix(c(12, 8, 0, 5,
                   3, 7, 9, 2,
                   0, 1, 4, 6),
                nrow = 3, byrow = TRUE,
                dimnames = list(especie = c("sp1", "sp2", "sp3"),
                                parcela = paste0("P", 1:4)))
dados
dim(dados)          # linhas e colunas
dados[2, 3]         # elemento a_23
dados[, "P2"]       # coluna P2 (um vetor)
dados[1, ]          # linha da espécie 1
rowSums(dados)      # total por espécie
colSums(dados)      # total por parcela
diag(3)             # matriz identidade 3x3</pre>
<p>O que observar: <code>dados[2,3]</code> devolve 9; as somas por linha dão 25, 21 e 11 (total de cada espécie) e as por coluna 15, 16, 13 e 13.</p>

<div class="quiz" data-correta="2">
  <p>Na matriz \( 3\times4 \) dos besouros, o elemento \( a_{32} \) é…</p>
  <ol><li>9</li><li>1</li><li>8</li></ol>
  <div class="explica">Linha 3, coluna 2: o valor é 1. A linha vem primeiro no índice. O valor 9 é \( a_{23} \) e 8 é \( a_{12} \).</div>
</div>

<div class="sintese"><ul>
<li>Matriz \( m\times n \): \( m \) linhas, \( n \) colunas; \( a_{ij} \) = linha \( i \), coluna \( j \).</li>
<li>Vetores são matrizes de uma coluna (ou linha); \( I \) é a identidade.</li>
<li>R: <code>matrix(..., byrow = TRUE)</code>, <code>dim</code>, <code>A[i, j]</code>, <code>A[, j]</code>, <code>A[i, ]</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-2',
      titulo: 'Aritmética de matrizes',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Uma criadora de aves prepara duas dietas com três ingredientes. Cada ingrediente fornece proteína e energia. Qual o total de proteína e energia de cada dieta? Essa conta é um <b>produto de matrizes</b>. Antes dela, as operações mais simples.</p>

<h3>Soma, escalar e transposta</h3>
<ul>
<li><b>Soma</b> \( A+B \): elemento a elemento; só para matrizes do <i>mesmo</i> tamanho.</li>
<li><b>Escalar</b> \( cA \): multiplica cada elemento por \( c \).</li>
<li><b>Transposta</b> \( A^{T} \): troca linhas por colunas, \( (A^T)_{ij}=a_{ji} \). Uma matriz \( 2\times3 \) vira \( 3\times2 \).</li>
</ul>

<h3>O produto: linha vezes coluna</h3>
<div class="ideia"><p><b>Ideia central:</b> o elemento \( (i,j) \) de \( AB \) é o "produto escalar" da <b>linha \( i \) de \( A \)</b> com a <b>coluna \( j \) de \( B \)</b>: multiplicam-se os pares e somam-se.</p></div>
<div class="formula">\[ (AB)_{ij}=\sum_{k=1}^{n}a_{ik}\,b_{kj}\qquad(A:m\times n,\ B:n\times p\ \Rightarrow\ AB:m\times p). \]</div>
<p>Condição: o número de colunas de \( A \) deve igualar o número de linhas de \( B \). O resultado tem as linhas de \( A \) e as colunas de \( B \).</p>

<div class="exemplo"><h4>Dietas e nutrientes</h4>
<p>As linhas de \( D \) são as dietas (gramas por dia de milho, soja e farelo). As linhas de \( N \) são os ingredientes e as colunas, os nutrientes (g de proteína e kcal por grama):</p>
\[ D=\begin{pmatrix}200&100&50\\150&50&150\end{pmatrix},\qquad N=\begin{pmatrix}0{,}09&3{,}6\\0{,}40&4{,}0\\0{,}15&3{,}2\end{pmatrix}. \]
<p>\( D \) é \( 2\times3 \) e \( N \) é \( 3\times2 \), então \( DN \) é \( 2\times2 \). Para a dieta 1 e a proteína: \( 200\cdot0{,}09+100\cdot0{,}40+50\cdot0{,}15=18+40+7{,}5=65{,}5 \) g. Para a energia: \( 720+400+160=1280 \) kcal. Para a dieta 2: \( 56 \) g e \( 1220 \) kcal.</p></div>

<div class="atencao"><p><b>Pegadinha 1:</b> o produto <b>não é comutativo</b>: em geral \( AB\ne BA \) (às vezes nem existe um dos dois). Exemplo:</p>
\[ \begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix},\qquad \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}. \]
<p>Multiplicar à direita troca as <i>colunas</i>; à esquerda, as <i>linhas</i>.</p>
<p><b>Pegadinha 2:</b> em R, <code>A * B</code> multiplica elemento a elemento (não é o produto matricial). O produto de matrizes é <code>A %*% B</code>.</p></div>

<h3>Propriedades úteis</h3>
<table>
<tr><th>Propriedade</th><th>Fórmula</th></tr>
<tr><td>Identidade (elemento neutro)</td><td>\( AI=IA=A \)</td></tr>
<tr><td>Associativa e distributiva</td><td>\( (AB)C=A(BC) \); \( A(B+C)=AB+AC \)</td></tr>
<tr><td>Transposta do produto (ordem inverte)</td><td>\( (AB)^T=B^TA^T \)</td></tr>
</table>

<h3>Agora em R</h3>
<pre class="r"># dietas (g/dia) e nutrientes por grama
D &lt;- matrix(c(200, 100, 50,
              150,  50, 150), nrow = 2, byrow = TRUE,
            dimnames = list(c("dieta1", "dieta2"), c("milho", "soja", "farelo")))
N &lt;- matrix(c(0.09, 3.6,
              0.40, 4.0,
              0.15, 3.2), nrow = 3, byrow = TRUE,
            dimnames = list(c("milho", "soja", "farelo"), c("proteina", "energia")))
D %*% N              # produto matricial: dietas x nutrientes

# não-comutatividade
A &lt;- matrix(c(1, 2, 3, 4), nrow = 2, byrow = TRUE)
B &lt;- matrix(c(0, 1, 1, 0), nrow = 2, byrow = TRUE)
A %*% B
B %*% A
A * B                # elemento a elemento: outra coisa!
t(A)                 # transposta
A %*% diag(2)        # multiplicar pela identidade não muda nada</pre>
<p>O que observar: <code>D %*% N</code> traz as linhas (65,5 e 1280) e (56 e 1220) calculadas à mão; <code>A %*% B</code> e <code>B %*% A</code> diferem.</p>

<div class="quiz" data-correta="3">
  <p>\( A \) é \( 2\times3 \) e \( B \) é \( 3\times4 \). Qual afirmação é correta?</p>
  <ol><li>\( AB \) não existe</li><li>\( BA \) existe e é \( 4\times 2 \)</li><li>\( AB \) existe e é \( 2\times4 \)</li></ol>
  <div class="explica">\( A \) tem 3 colunas e \( B \) tem 3 linhas, então \( AB \) existe, com as linhas de \( A \) (2) e as colunas de \( B \) (4). Já \( BA \) pediria 4 colunas de \( B \) iguais a 2 linhas de \( A \): não existe.</div>
</div>

<div class="sintese"><ul>
<li>Soma e escalar: elemento a elemento. Transposta: troca linhas por colunas.</li>
<li>Produto \( AB \): linha de \( A \) × coluna de \( B \); precisa de colunas(\( A \)) = linhas(\( B \)).</li>
<li>\( AB\ne BA \) em geral; em R, <code>%*%</code> é o produto matricial e <code>*</code> é elemento a elemento.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-3',
      titulo: 'Determinante e inversa',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Na aritmética comum, se \( 3x=12 \), dividimos por 3: \( x=12\cdot3^{-1} \). Existe algo parecido para matrizes? Existe, mas só para algumas, e o <b>determinante</b> diz quais.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>inversa</b> de uma matriz quadrada \( A \) é a matriz \( A^{-1} \) tal que \( AA^{-1}=A^{-1}A=I \). Ela existe se e somente se \( \det(A)\ne0 \).</p></div>

<h3>Determinante e inversa de uma matriz 2×2</h3>
<div class="formula">\[ A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad \det(A)=ad-bc,\qquad A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}. \]</div>
<p>(Troca-se a diagonal principal, inverte-se o sinal da outra e divide-se pelo determinante.)</p>

<div class="exemplo"><h4>Uma matriz invertível e uma singular</h4>
<p>\( A=\begin{pmatrix}3&1\\2&4\end{pmatrix} \): \( \det A=12-2=10 \), então \( A^{-1}=\tfrac1{10}\begin{pmatrix}4&-1\\-2&3\end{pmatrix} \). Conferindo: o elemento (1,1) de \( AA^{-1} \) é \( \tfrac1{10}(3\cdot4+1\cdot(-2))=1 \).</p>
<p>\( S=\begin{pmatrix}2&4\\1&2\end{pmatrix} \): \( \det S=4-4=0 \). A segunda coluna é o dobro da primeira. Matriz com \( \det=0 \) é <b>singular</b>: não tem inversa.</p></div>

<h3>O que o determinante mede</h3>
<p>As colunas de \( A \) são dois vetores do plano. O valor absoluto de \( \det A \) é a <b>área do paralelogramo</b> que eles formam. Se um vetor é múltiplo do outro, o paralelogramo "achata" numa reta e a área é zero.</p>

<figure class="diagrama">
<svg viewBox="0 0 200 180" width="220" role="img" aria-label="Paralelogramo formado pelos vetores (3,2) e (1,4), área 10">
  <defs><marker id="m10a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <polygon points="30,160 105,110 130,10 55,60" style="fill:var(--c1);fill-opacity:.25;stroke:var(--c1)"/>
  <line x1="30" y1="160" x2="103" y2="111.3" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#m10a)"/>
  <line x1="30" y1="160" x2="54" y2="62" style="stroke:var(--c3);stroke-width:2.5" marker-end="url(#m10a)"/>
  <text x="85" y="140" style="fill:var(--c2);font-size:12px">(3, 2)</text>
  <text x="22" y="105" style="fill:var(--c3);font-size:12px">(1, 4)</text>
  <text x="80" y="80" style="fill:currentColor;font-size:12px">área = 10</text>
</svg>
<figcaption>Colunas de A como vetores: a área do paralelogramo é |det A| = |3·4 − 1·2| = 10.</figcaption>
</figure>

<h3>Propriedades</h3>
<table>
<tr><th>Propriedade</th><th>Fórmula</th></tr>
<tr><td>Determinante do produto</td><td>\( \det(AB)=\det A\,\det B \)</td></tr>
<tr><td>Inversa do produto (ordem inverte)</td><td>\( (AB)^{-1}=B^{-1}A^{-1} \)</td></tr>
<tr><td>Transposta</td><td>\( \det(A^T)=\det A \)</td></tr>
<tr><td>Invertível \( \iff \) colunas independentes</td><td>\( \det A\ne0 \)</td></tr>
</table>

<div class="atencao"><p><b>Pegadinha:</b> no computador, um determinante "quase zero" (como \( 10^{-15} \)) pode significar uma matriz singular com erro de arredondamento, e a inversa fica instável. Verificar \( \det\ne0 \) exatamente é perigoso em números decimais.</p></div>

<h3>Agora em R</h3>
<p><code>det</code> calcula o determinante; <code>solve</code> inverte. Para a matriz singular, <code>solve</code> dá erro, que capturamos com <code>tryCatch</code> para mostrar a mensagem.</p>
<pre class="r">A &lt;- matrix(c(3, 1,
              2, 4), nrow = 2, byrow = TRUE)
det(A)                 # 10
Ainv &lt;- solve(A)       # inversa
Ainv
round(A %*% Ainv, 10)  # deve ser a identidade

S &lt;- matrix(c(2, 4,
              1, 2), nrow = 2, byrow = TRUE)
det(S)                 # 0: singular
tryCatch(solve(S), error = function(e) "singular: sem inversa")

det(A %*% A) ; det(A)^2   # det(AB) = det(A) det(B)</pre>
<p>O que observar: <code>A %*% Ainv</code> devolve a identidade (por isso arredondamos para limpar ruídos de \( 10^{-16} \)); <code>solve(S)</code> falha; as duas últimas contas dão 100.</p>

<div class="quiz" data-correta="1">
  <p>Para quais valores de \( k \) a matriz \( \begin{pmatrix}1&2\\3&k\end{pmatrix} \) <b>não</b> tem inversa?</p>
  <ol><li>\( k=6 \)</li><li>\( k=0 \)</li><li>\( k=3 \)</li></ol>
  <div class="explica">\( \det=k-6 \). Sem inversa quando \( \det=0 \), isto é, \( k=6 \): a segunda linha vira o triplo da primeira.</div>
</div>

<div class="sintese"><ul>
<li>\( A^{-1} \) existe \( \iff \det A\ne0 \); para 2×2, \( \det=ad-bc \).</li>
<li>\( |\det A| \) é a área (2D) ou volume (3D) gerado pelas colunas; zero = achatamento.</li>
<li>R: <code>det(A)</code>, <code>solve(A)</code>; \( (AB)^{-1}=B^{-1}A^{-1} \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-4',
      titulo: 'Sistemas lineares: classificação e geometria',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Um adubo 1 tem 20% de N e 10% de P. O adubo 2 tem 10% de N e 30% de P. Quanto de cada misturar para entregar exatamente 4 kg de N e 5 kg de P? Em vez de tentativa e erro, escrevemos o problema como um <b>sistema linear</b>.</p>

<div class="exemplo"><h4>A mistura de adubos</h4>
<p>Sejam \( x \) e \( y \) as massas (kg) dos adubos 1 e 2:</p>
\[ \begin{cases}0{,}2x+0{,}1y=4\\ 0{,}1x+0{,}3y=5\end{cases}\ \Longleftrightarrow\ \begin{cases}2x+y=40\\ x+3y=50\end{cases}. \]
<p>Da primeira, \( y=40-2x \). Na segunda: \( x+120-6x=50\Rightarrow x=14 \) e \( y=12 \). Confira: \( 28+12=40 \) e \( 14+36=50 \).</p></div>

<div class="ideia"><p><b>Ideia central:</b> todo sistema linear pode ser escrito como \( A\mathbf{x}=\mathbf{b} \), com \( A \) a matriz dos coeficientes, \( \mathbf{x} \) o vetor das incógnitas e \( \mathbf{b} \) o vetor dos termos constantes.</p></div>
<div class="formula">\[ \begin{pmatrix}2&1\\1&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}40\\50\end{pmatrix}\quad\Rightarrow\quad \mathbf{x}=A^{-1}\mathbf{b}\ \text{ se }\det A\ne0. \]</div>

<h3>Três respostas possíveis (e só três)</h3>
<p>Cada equação em 2D é uma <b>reta</b>. Resolver o sistema é achar onde as retas se cruzam:</p>
<figure class="diagrama">
<svg viewBox="0 0 690 200" width="100%" style="max-width:690px" role="img" aria-label="Três casos de duas retas: cruzam, coincidem, paralelas">
  <g>
    <line x1="25" y1="160" x2="215" y2="160" style="stroke:currentColor"/><line x1="25" y1="160" x2="25" y2="10" style="stroke:currentColor"/>
    <line x1="25" y1="64" x2="145" y2="160" style="stroke:var(--c1);stroke-width:2.5"/>
    <line x1="25" y1="120" x2="205" y2="144" style="stroke:var(--c2);stroke-width:2.5"/>
    <circle cx="109" cy="131.2" r="5" style="fill:var(--c3)"/>
    <text x="118" y="124" style="fill:currentColor;font-size:12px">(14, 12)</text>
    <text x="20" y="188" style="fill:currentColor;font-size:12px">uma solução (determinado)</text>
  </g>
  <g transform="translate(230,0)">
    <line x1="25" y1="160" x2="215" y2="160" style="stroke:currentColor"/><line x1="25" y1="160" x2="25" y2="10" style="stroke:currentColor"/>
    <line x1="25" y1="64" x2="145" y2="160" style="stroke:var(--c1);stroke-width:6;stroke-opacity:.45"/>
    <line x1="25" y1="64" x2="145" y2="160" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:5 4"/>
    <text x="20" y="188" style="fill:currentColor;font-size:12px">infinitas soluções (indeterminado)</text>
  </g>
  <g transform="translate(460,0)">
    <line x1="25" y1="160" x2="215" y2="160" style="stroke:currentColor"/><line x1="25" y1="160" x2="25" y2="10" style="stroke:currentColor"/>
    <line x1="25" y1="64" x2="145" y2="160" style="stroke:var(--c1);stroke-width:2.5"/>
    <line x1="25" y1="40" x2="175" y2="160" style="stroke:var(--c2);stroke-width:2.5"/>
    <text x="20" y="188" style="fill:currentColor;font-size:12px">nenhuma solução (inconsistente)</text>
  </g>
</svg>
<figcaption>Esquerda: 2x + y = 40 e x + 3y = 50 se cruzam em (14, 12). Meio: 2x + y = 40 e 4x + 2y = 80 são a mesma reta. Direita: 2x + y = 40 e 4x + 2y = 100 são paralelas.</figcaption>
</figure>

<h3>A classificação, com o posto</h3>
<p>O <b>posto</b> (rank) de uma matriz é o número de linhas (ou colunas) linearmente independentes: quantas informações realmente novas ela traz. Seja \( n \) o número de incógnitas e \( [A\,|\,\mathbf{b}] \) a <b>matriz aumentada</b> (\( \mathbf{b} \) colada como última coluna). Resultado (Rouché-Capelli):</p>
<table>
<tr><th>Condição</th><th>Classificação</th></tr>
<tr><td>posto(\( A \)) \( \lt \) posto(\( [A|\mathbf{b}] \))</td><td><b>inconsistente</b>: sem solução</td></tr>
<tr><td>posto(\( A \)) = posto(\( [A|\mathbf{b}] \)) = \( n \)</td><td><b>consistente determinado</b>: uma única solução</td></tr>
<tr><td>posto(\( A \)) = posto(\( [A|\mathbf{b}] \)) \( \lt n \)</td><td><b>consistente indeterminado</b>: infinitas soluções (\( n-\text{posto} \) parâmetros livres)</td></tr>
</table>
<p>Outra classificação, pela forma da matriz \( A \) (\( m \) equações, \( n \) incógnitas):</p>
<table>
<tr><th>Forma</th><th>Nome</th><th>Tendência</th></tr>
<tr><td>\( m\lt n \)</td><td>subdeterminado</td><td>costuma ter infinitas soluções (se consistente)</td></tr>
<tr><td>\( m=n \)</td><td>quadrado</td><td>solução única se \( \det A\ne0 \)</td></tr>
<tr><td>\( m\gt n \)</td><td>sobredeterminado</td><td>costuma ser inconsistente (próxima seção)</td></tr>
</table>
<p>"Costuma" porque são tendências: um sistema sobredeterminado pode ser consistente (se as equações extras forem redundantes).</p>

<h3>Em 3D: três planos</h3>
<p>Com três incógnitas, cada equação é um <b>plano</b>. Três planos podem se encontrar em um ponto, em uma reta (ou plano inteiro) ou em nenhum ponto comum:</p>
<figure class="diagrama">
<svg viewBox="0 0 690 180" width="100%" style="max-width:690px" role="img" aria-label="Três planos: um ponto, uma reta, nenhum ponto comum">
  <g>
    <polygon points="70,80 130,115 70,150 10,115" style="fill:var(--c1);fill-opacity:.35;stroke:var(--c1)"/>
    <polygon points="70,80 10,115 10,60 70,25" style="fill:var(--c2);fill-opacity:.35;stroke:var(--c2)"/>
    <polygon points="70,80 130,115 130,60 70,25" style="fill:var(--c3);fill-opacity:.35;stroke:var(--c3)"/>
    <circle cx="70" cy="80" r="4" style="fill:var(--erro)"/>
    <text x="20" y="172" style="fill:currentColor;font-size:12px">um ponto (determinado)</text>
  </g>
  <g transform="translate(230,0)">
    <polygon points="70,25 70,135 130,160 130,50" style="fill:var(--c1);fill-opacity:.35;stroke:var(--c1)"/>
    <polygon points="70,25 70,135 10,160 10,50" style="fill:var(--c2);fill-opacity:.35;stroke:var(--c2)"/>
    <polygon points="70,25 70,135 125,120 125,10" style="fill:var(--c3);fill-opacity:.35;stroke:var(--c3)"/>
    <line x1="70" y1="25" x2="70" y2="135" style="stroke:var(--erro);stroke-width:3"/>
    <text x="20" y="172" style="fill:currentColor;font-size:12px">uma reta (indeterminado)</text>
  </g>
  <g transform="translate(460,0)">
    <polygon points="35,140 105,140 140,95 70,95" style="fill:var(--c1);fill-opacity:.35;stroke:var(--c1)"/>
    <polygon points="105,140 70,85 105,40 140,95" style="fill:var(--c3);fill-opacity:.35;stroke:var(--c3)"/>
    <polygon points="70,85 35,140 70,95 105,40" style="fill:var(--c2);fill-opacity:.35;stroke:var(--c2)"/>
    <text x="20" y="172" style="fill:currentColor;font-size:12px">nenhum ponto comum</text>
  </g>
</svg>
<figcaption>Esquerda: três planos se cortam no canto de uma caixa (um ponto). Meio: três "páginas de livro" compartilham uma lombada (uma reta). Direita: um prisma triangular, onde os planos se cortam dois a dois em retas paralelas e nunca os três juntos.</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> "determinado/indeterminado" fala do <i>número de soluções</i>; "sobre/subdeterminado" fala do <i>formato</i> (equações versus incógnitas). São classificações diferentes.</p></div>

<h3>Agora em R</h3>
<p><code>solve(A, b)</code> resolve um sistema quadrado. <code>qr(A)$rank</code> calcula o posto; com ele, uma função pequena classifica qualquer sistema pelo critério de Rouché-Capelli.</p>
<pre class="r">A &lt;- matrix(c(2, 1,
              1, 3), nrow = 2, byrow = TRUE)
b &lt;- c(40, 50)
solve(A, b)                 # x = 14, y = 12

# classifica o sistema Ax = b pelos postos
classifica &lt;- function(A, b) {
  rA  &lt;- qr(A)$rank                 # posto de A
  rAb &lt;- qr(cbind(A, b))$rank       # posto da matriz aumentada [A | b]
  n   &lt;- ncol(A)
  if (rA &lt; rAb) "inconsistente"
  else if (rA == n) "consistente determinado"
  else "consistente indeterminado"
}

A2 &lt;- matrix(c(2, 1,
               4, 2), nrow = 2, byrow = TRUE)
classifica(A, b)
classifica(A2, c(40, 80))     # mesma reta
classifica(A2, c(40, 100))    # retas paralelas</pre>
<p>O que observar: os três casos da figura aparecem, nesta ordem: determinado, indeterminado, inconsistente. Em A2 as duas linhas são proporcionais, por isso o posto é 1.</p>

<div class="quiz" data-correta="2">
  <p>O sistema \( x+2y=3 \), \( 2x+4y=7 \) é…</p>
  <ol><li>consistente determinado</li><li>inconsistente</li><li>consistente indeterminado</li></ol>
  <div class="explica">Dobrando a primeira equação, \( 2x+4y=6 \), que contradiz \( 2x+4y=7 \). As retas são paralelas e distintas: posto(\( A \)) = 1 mas posto da aumentada = 2.</div>
</div>

<div class="sintese"><ul>
<li>\( A\mathbf{x}=\mathbf{b} \); em 2D cada equação é uma reta, em 3D um plano.</li>
<li>Rouché-Capelli: posto(\( A \)) \( \lt \) posto(aumentada) ⇒ sem solução; igual a \( n \) ⇒ única; menor que \( n \) ⇒ infinitas.</li>
<li>Subdeterminado: \( m\lt n \); sobredeterminado: \( m\gt n \). R: <code>solve</code>, <code>qr(A)$rank</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-5',
      titulo: 'Sobredeterminados e mínimos quadrados',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Num laboratório, você mede a absorbância de cinco soluções com concentrações conhecidas para montar uma curva de calibração. A teoria diz que a absorbância é uma reta da concentração. São 5 equações (uma por medida) para 2 incógnitas (intercepto e inclinação). As medidas têm ruído, então nenhuma reta passa por todos os pontos: o sistema é <b>inconsistente</b>. O que fazer?</p>

<div class="ideia"><p><b>Ideia central:</b> quando não existe solução exata, escolhemos o \( \mathbf{x} \) que deixa \( A\mathbf{x} \) <i>o mais perto possível</i> de \( \mathbf{b} \), minimizando a soma dos quadrados dos resíduos \( \lVert\mathbf{b}-A\mathbf{x}\rVert^2 \). É o método dos <b>mínimos quadrados</b>.</p></div>

<h3>As equações normais</h3>
<p>Se \( A \) tem colunas independentes, o mínimo é atingido no único \( \hat{\mathbf{x}} \) que resolve</p>
<div class="formula">\[ A^TA\,\hat{\mathbf{x}}=A^T\mathbf{b}\quad\Longrightarrow\quad \hat{\mathbf{x}}=(A^TA)^{-1}A^T\mathbf{b}. \]</div>
<p>Intuição geométrica: \( A\hat{\mathbf{x}} \) é a <b>projeção</b> de \( \mathbf{b} \) no espaço gerado pelas colunas de \( A \); o resíduo \( \mathbf{b}-A\hat{\mathbf{x}} \) fica perpendicular a esse espaço. Note que \( A^TA \) é uma matriz quadrada pequena (\( n\times n \)) mesmo com muitas equações.</p>

<div class="exemplo"><h4>Calibração com cinco pontos</h4>
<p>Concentrações \( x=1,2,3,4,5 \) µM; absorbâncias \( y=0{,}12;\ 0{,}19;\ 0{,}32;\ 0{,}39;\ 0{,}52 \). Modelo \( y=\beta_0+\beta_1x \): a coluna de 1s e a de \( x \) formam \( A \).</p>
\[ A^TA=\begin{pmatrix}5&15\\15&55\end{pmatrix},\qquad A^T\mathbf{y}=\begin{pmatrix}1{,}54\\5{,}62\end{pmatrix}. \]
<p>O determinante é \( 5\cdot55-15^2=50 \). Resolvendo, \( \hat\beta_0=\tfrac{55\cdot1{,}54-15\cdot5{,}62}{50}=0{,}008 \) e \( \hat\beta_1=\tfrac{-15\cdot1{,}54+5\cdot5{,}62}{50}=0{,}100 \). A reta é \( \hat y=0{,}008+0{,}100\,x \). Os resíduos são \( 0{,}012;\,-0{,}018;\,0{,}012;\,-0{,}018;\,0{,}012 \), com soma de quadrados 0,00108.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 330 195" width="330" role="img" aria-label="Pontos de calibração, reta de mínimos quadrados e resíduos">
  <line x1="40" y1="160" x2="310" y2="160" style="stroke:currentColor"/><line x1="40" y1="160" x2="40" y2="10" style="stroke:currentColor"/>
  <g style="fill:currentColor;font-size:11px">
    <text x="80" y="175">1</text><text x="123" y="175">2</text><text x="167" y="175">3</text><text x="210" y="175">4</text><text x="253" y="175">5</text>
    <text x="14" y="140">0,1</text><text x="14" y="94">0,3</text><text x="14" y="47">0,5</text>
  </g>
  <text x="130" y="192" style="fill:currentColor;font-size:12px">concentração (µM)</text>
  <text x="46" y="14" style="fill:currentColor;font-size:12px">absorbância</text>
  <line x1="48.7" y1="153.5" x2="295.6" y2="20.5" style="stroke:var(--c3);stroke-width:2.5"/>
  <g style="stroke:var(--erro);stroke-width:1.5;stroke-dasharray:3 2">
    <line x1="83.3" y1="132" x2="83.3" y2="134.8"/><line x1="126.7" y1="115.7" x2="126.7" y2="111.5"/><line x1="170" y1="85.3" x2="170" y2="88.1"/><line x1="213.3" y1="69" x2="213.3" y2="64.8"/><line x1="256.6" y1="38.7" x2="256.6" y2="41.5"/>
  </g>
  <g style="fill:var(--c1)">
    <circle cx="83.3" cy="132" r="4"/><circle cx="126.7" cy="115.7" r="4"/><circle cx="170" cy="85.3" r="4"/><circle cx="213.3" cy="69" r="4"/><circle cx="256.6" cy="38.7" r="4"/>
  </g>
</svg>
<figcaption>A reta de mínimos quadrados minimiza a soma dos quadrados dos segmentos tracejados (os resíduos, ampliados visualmente aqui porque são pequenos).</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> mínimos quadrados trata erros em \( y \) como o único ruído e penaliza desvios grandes mais que proporcionalmente (por causa do quadrado). Um ponto muito discrepante puxa a reta. A mesma ideia, com várias colunas em \( A \), gera a regressão linear múltipla. Veja também <a href="#/probabilidade/8/8-16">regressão e mínimos quadrados</a> no curso de Probabilidade, onde o mesmo cálculo aparece como estimador.</p></div>

<h3>Sobredeterminado, mas consistente</h3>
<p>Se as equações extras forem redundantes, o sistema tem solução exata e os mínimos quadrados a encontram, com resíduo zero. Exemplo: \( x+y=3 \), \( x-y=1 \), \( 2x+y=5 \) tem a solução \( (2,1) \).</p>

<h3>Agora em R</h3>
<p>Calculamos as equações normais à mão e comparamos com <code>lm</code>, que faz o mesmo internamente (de forma numericamente mais estável).</p>
<pre class="r">x &lt;- 1:5
y &lt;- c(0.12, 0.19, 0.32, 0.39, 0.52)
A &lt;- cbind(1, x)                       # matriz de delineamento: coluna de 1s e x

beta &lt;- solve(t(A) %*% A, t(A) %*% y)  # equações normais
beta
coef(lm(y ~ x))                        # mesmo resultado com lm

res &lt;- y - A %*% beta                  # resíduos
round(res, 3)
sum(res^2)                             # soma de quadrados dos resíduos
crossprod(A, res)                      # A^T (resíduo) = 0: resíduo perpendicular às colunas

# sobredeterminado consistente: 3 equações, 2 incógnitas
A3 &lt;- matrix(c(1, 1,
               1, -1,
               2, 1), nrow = 3, byrow = TRUE)
b3 &lt;- c(3, 1, 5)
qr.solve(A3, b3)                       # solução por mínimos quadrados: (2, 1)</pre>
<p>O que observar: <code>beta</code> e <code>coef(lm)</code> coincidem (0,008 e 0,100); <code>crossprod</code> devolve valores da ordem de \( 10^{-16} \) (zero numérico); no último caso, a solução exata aparece porque o sistema é consistente.</p>

<div class="quiz" data-correta="3">
  <p>Em mínimos quadrados, o vetor de resíduos \( \mathbf{b}-A\hat{\mathbf{x}} \) é…</p>
  <ol><li>sempre zero</li><li>paralelo a \( \mathbf{b} \)</li><li>perpendicular às colunas de \( A \)</li></ol>
  <div class="explica">É a condição das equações normais: \( A^T(\mathbf{b}-A\hat{\mathbf{x}})=\mathbf{0} \). O resíduo só é zero se o sistema for consistente.</div>
</div>

<div class="sintese"><ul>
<li>Mais equações que incógnitas e ruído: sem solução exata; minimizamos \( \lVert\mathbf{b}-A\mathbf{x}\rVert^2 \).</li>
<li>Equações normais: \( A^TA\hat{\mathbf{x}}=A^T\mathbf{b} \); resíduo perpendicular às colunas de \( A \).</li>
<li>R: <code>solve(t(A) %*% A, t(A) %*% y)</code>, <code>lm</code>, <code>qr.solve</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-6',
      titulo: 'Sistemas homogêneos e balanceamento de reações',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>A respiração celular queima glicose com oxigênio e produz gás carbônico e água. Para escrever a reação com os números certos de moléculas, cada elemento precisa "fechar" dos dois lados. Isso é um sistema de equações em que o lado direito é sempre zero: um <b>sistema homogêneo</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> um sistema homogêneo \( A\mathbf{x}=\mathbf{0} \) <b>sempre tem a solução trivial</b> \( \mathbf{x}=\mathbf{0} \). Existem soluções não triviais se, e somente se, posto(\( A \)) \( \lt n \) (número de incógnitas). O conjunto de todas as soluções é o <b>espaço nulo</b> de \( A \).</p></div>

<h3>Montando o sistema da respiração</h3>
<p>Reação: \( a\,\mathrm{C_6H_{12}O_6}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O} \). Uma equação por elemento (reagentes menos produtos igual a zero):</p>
<div class="formula">\[ \begin{cases}\text{C: } 6a-c=0\\ \text{H: } 12a-2d=0\\ \text{O: } 6a+2b-2c-d=0\end{cases} \quad\Longleftrightarrow\quad \begin{pmatrix}6&0&-1&0\\12&0&0&-2\\6&2&-2&-1\end{pmatrix}\begin{pmatrix}a\\b\\c\\d\end{pmatrix}=\mathbf{0}. \]</div>
<p>São 3 equações e 4 incógnitas. Se o posto é 3, sobra uma "direção livre": as soluções formam uma reta que passa pela origem, e qualquer múltiplo serve (dobrar tudo é a mesma reação). Escolhemos o menor múltiplo com inteiros fazendo \( a=1 \):</p>
\[ c=6\ (\text{do C}),\quad d=6\ (\text{do H}),\quad 6+2b=12+6\Rightarrow b=6\ (\text{do O}). \]
<p>Logo: \( \mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}\to6\,\mathrm{CO_2}+6\,\mathrm{H_2O} \).</p>

<div class="exemplo"><h4>Fermentação alcoólica (leveduras)</h4>
<p>\( \mathrm{C_6H_{12}O_6}\to x\,\mathrm{C_2H_5OH}+y\,\mathrm{CO_2} \). Com glicose = 1: C: \( 6=2x+y \); H: \( 12=6x \); O: \( 6=x+2y \). Da segunda, \( x=2 \); da primeira, \( y=2 \); a terceira confere (\( 2+4=6 \)). Reação: glicose → 2 etanol + 2 CO₂. Aqui há 3 equações para 2 incógnitas (sobredeterminado), mas é consistente.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> balancear só dá a <i>proporção</i> entre as moléculas. O sistema não escolhe a escala: precisamos fixar uma incógnita (ou pedir inteiros mínimos). E se o posto fosse igual ao número de incógnitas, só haveria a solução trivial, o que indicaria uma reação mal escrita (substâncias que não conservam os átomos).</p></div>

<h3>Agora em R</h3>
<p>Duas formas: (1) fixar \( a=1 \) e resolver o sistema restante; (2) calcular o espaço nulo com <code>MASS::Null</code> (que devolve uma base do espaço nulo; usamos <code>t(A)</code> porque a função calcula o espaço nulo à esquerda).</p>
<pre class="r" data-pacotes="MASS">A &lt;- matrix(c( 6, 0, -1,  0,     # carbono
              12, 0,  0, -2,     # hidrogênio
               6, 2, -2, -1),    # oxigênio
            nrow = 3, byrow = TRUE,
            dimnames = list(c("C", "H", "O"),
                            c("glicose", "O2", "CO2", "H2O")))
qr(A)$rank                        # 3 &lt; 4 incógnitas: solução não trivial

# forma 1: fixa glicose = 1; A[, -1] x = -A[, 1]
solve(A[, -1], -A[, 1])           # O2, CO2, H2O

# forma 2: espaço nulo, normalizado pela glicose
v &lt;- as.numeric(MASS::Null(t(A)))
v / v[1]

# fermentação: glicose, etanol, CO2
F2 &lt;- matrix(c( 6, -2, -1,
               12, -6,  0,
                6, -1, -2), nrow = 3, byrow = TRUE)
qr.solve(F2[, -1], -F2[, 1])      # etanol e CO2 por glicose</pre>
<p>O que observar: as duas formas dão a proporção 1 : 6 : 6 : 6; na fermentação, 2 de etanol e 2 de CO₂ para cada glicose.</p>

<div class="quiz" data-correta="1">
  <p>Um sistema homogêneo \( A\mathbf{x}=\mathbf{0} \) tem 4 equações e 4 incógnitas, e posto(\( A \)) = 4. Quantas soluções ele tem?</p>
  <ol><li>apenas a trivial, \( \mathbf{x}=\mathbf{0} \)</li><li>infinitas</li><li>nenhuma</li></ol>
  <div class="explica">Posto igual ao número de incógnitas ⇒ só a solução trivial. Um sistema homogêneo nunca é inconsistente (zero sempre serve). Para balancear uma reação precisamos de posto menor que o número de substâncias.</div>
</div>

<div class="sintese"><ul>
<li>\( A\mathbf{x}=\mathbf{0} \) sempre é consistente; soluções não triviais exigem posto(\( A \)) \( \lt n \).</li>
<li>Balancear reação = montar uma equação de conservação por elemento e achar o espaço nulo.</li>
<li>A escala é livre: fixe uma incógnita. R: <code>qr(A)$rank</code>, <code>solve</code>, <code>MASS::Null(t(A))</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-7',
      titulo: 'Vetores: soma, produto escalar, norma e ângulo',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Duas comunidades de aves foram contadas em três tipos de habitat. Quão parecidas são? Podemos tratar cada contagem como uma seta num espaço de 3 dimensões e perguntar: <b>qual o ângulo entre as setas?</b> Ângulo pequeno, composições parecidas.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>vetor</b> é uma lista ordenada de números, \( \mathbf{u}=(u_1,\dots,u_n) \). Geometricamente é uma seta (comprimento e direção). Biologicamente, é qualquer medida multivariada (uma força, uma composição, um perfil).</p></div>

<h3>Operações</h3>
<table>
<tr><th>Operação</th><th>Definição</th><th>Significado</th></tr>
<tr><td>Soma</td><td>\( \mathbf{u}+\mathbf{v}=(u_1+v_1,\dots,u_n+v_n) \)</td><td>regra do paralelogramo</td></tr>
<tr><td>Escalar</td><td>\( c\mathbf{u}=(cu_1,\dots,cu_n) \)</td><td>estica (\( |c|\gt1 \)), encolhe, inverte (\( c\lt0 \))</td></tr>
<tr><td><b>Produto escalar</b></td><td>\( \mathbf{u}\cdot\mathbf{v}=\sum_i u_iv_i \)</td><td>um número; mede o alinhamento</td></tr>
<tr><td><b>Norma</b> (comprimento)</td><td>\( \lVert\mathbf{u}\rVert=\sqrt{\mathbf{u}\cdot\mathbf{u}} \)</td><td>Pitágoras em \( n \) dimensões</td></tr>
</table>

<h3>O ângulo entre dois vetores</h3>
<div class="formula">\[ \mathbf{u}\cdot\mathbf{v}=\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert\cos\theta\quad\Longrightarrow\quad \cos\theta=\frac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}. \]</div>
<p>Se \( \mathbf{u}\cdot\mathbf{v}=0 \) (com ambos não nulos), \( \cos\theta=0 \) e os vetores são <b>perpendiculares (ortogonais)</b>. Se \( \cos\theta \) está perto de 1, apontam quase na mesma direção.</p>

<div class="exemplo"><h4>Dois vetores no plano</h4>
<p>\( \mathbf{u}=(4,1) \) e \( \mathbf{v}=(2,3) \). Soma: \( \mathbf{u}+\mathbf{v}=(6,4) \). Produto escalar: \( 4\cdot2+1\cdot3=11 \). Normas: \( \lVert\mathbf{u}\rVert=\sqrt{17}\approx4{,}12 \), \( \lVert\mathbf{v}\rVert=\sqrt{13}\approx3{,}61 \). Então \( \cos\theta=11/(4{,}12\cdot3{,}61)\approx0{,}740 \) e \( \theta\approx42{,}3^\circ \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 300 200" width="320" role="img" aria-label="Vetores u, v, soma u+v e o ângulo entre u e v">
  <defs><marker id="m10v" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="40" y1="170" x2="290" y2="170" style="stroke:var(--muted)"/><line x1="40" y1="170" x2="40" y2="10" style="stroke:var(--muted)"/>
  <line x1="180" y1="135" x2="250" y2="30" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="110" y1="65" x2="250" y2="30" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="40" y1="170" x2="178" y2="135.6" style="stroke:var(--c1);stroke-width:2.5" marker-end="url(#m10v)"/>
  <line x1="40" y1="170" x2="109" y2="66.5" style="stroke:var(--c2);stroke-width:2.5" marker-end="url(#m10v)"/>
  <line x1="40" y1="170" x2="248" y2="31" style="stroke:var(--c3);stroke-width:2.5" marker-end="url(#m10v)"/>
  <path d="M 73 161.8 A 34 34 0 0 0 58.9 141.7" style="fill:none;stroke:currentColor"/>
  <g style="font-size:12px">
    <text x="150" y="160" style="fill:var(--c1)">u = (4, 1)</text>
    <text x="62" y="62" style="fill:var(--c2)">v = (2, 3)</text>
    <text x="212" y="82" style="fill:var(--c3)">u + v = (6, 4)</text>
    <text x="84" y="143" style="fill:currentColor">θ ≈ 42°</text>
  </g>
</svg>
<figcaption>A soma é a diagonal do paralelogramo. O ângulo θ sai do produto escalar.</figcaption>
</figure>

<div class="exemplo"><h4>Composição de comunidades</h4>
<p>Abundâncias em três habitats: \( \mathbf{u}=(8,3,1) \) e \( \mathbf{v}=(6,5,0) \). \( \mathbf{u}\cdot\mathbf{v}=48+15+0=63 \); \( \lVert\mathbf{u}\rVert=\sqrt{74} \), \( \lVert\mathbf{v}\rVert=\sqrt{61} \). \( \cos\theta=63/\sqrt{74\cdot61}\approx0{,}938 \), ou \( \theta\approx20{,}3^\circ \): perfis bem parecidos. Esse \( \cos\theta \) é conhecido como <b>similaridade do cosseno</b> e depende só da <i>forma</i> do perfil, não do tamanho total das contagens.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> \( \mathbf{u}\cdot\mathbf{v} \) é um <i>número</i>, não um vetor. E a norma de uma soma não é a soma das normas: \( \lVert\mathbf{u}+\mathbf{v}\rVert\le\lVert\mathbf{u}\rVert+\lVert\mathbf{v}\rVert \) (desigualdade triangular), com igualdade só quando apontam para o mesmo lado.</p></div>

<h3>Agora em R</h3>
<p>Em R, vetores são sequências <code>c(...)</code>; soma e escalar são diretos, e <code>sum(u*v)</code> dá o produto escalar.</p>
<pre class="r">u &lt;- c(8, 3, 1)
v &lt;- c(6, 5, 0)
u + v                          # soma, componente a componente
2 * u                          # escalar
sum(u * v)                     # produto escalar
sqrt(sum(u^2))                 # norma de u
cosang &lt;- sum(u * v) / (sqrt(sum(u^2)) * sqrt(sum(v^2)))
cosang                         # cosseno do ângulo
acos(cosang) * 180 / pi        # ângulo em graus

# ortogonalidade: produto escalar zero
sum(c(1, 2) * c(-2, 1))</pre>
<p>O que observar: o produto escalar é 63, o cosseno é 0,938 e o ângulo cerca de 20,3 graus; o último resultado é 0 (vetores perpendiculares).</p>

<div class="quiz" data-correta="2">
  <p>\( \mathbf{u}=(1,2) \) e \( \mathbf{v}=(-2,1) \). O ângulo entre eles é…</p>
  <ol><li>0°</li><li>90°</li><li>180°</li></ol>
  <div class="explica">\( \mathbf{u}\cdot\mathbf{v}=-2+2=0 \), então \( \cos\theta=0 \) e \( \theta=90^\circ \): são ortogonais.</div>
</div>

<div class="sintese"><ul>
<li>Soma = paralelogramo; produto escalar \( \sum u_iv_i \) é um número; norma = \( \sqrt{\mathbf{u}\cdot\mathbf{u}} \).</li>
<li>\( \cos\theta=\mathbf{u}\cdot\mathbf{v}/(\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert) \); produto zero = ortogonais.</li>
<li>R: <code>sum(u*v)</code>, <code>sqrt(sum(u^2))</code>, <code>acos(...)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-8',
      titulo: 'Autovalores e autovetores',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Uma matriz \( A \) transforma vetores: pega \( \mathbf{v} \) e devolve \( A\mathbf{v} \), em geral com outro comprimento <b>e</b> outra direção. Mas existem direções especiais em que \( A \) apenas estica ou encolhe. Essas direções são a "assinatura" da matriz.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>autovetor</b> de \( A \) (quadrada) é um vetor não nulo \( \mathbf{v} \) tal que \( A\mathbf{v}=\lambda\mathbf{v} \). O número \( \lambda \) é o <b>autovalor</b> correspondente: o fator de esticamento ao longo dessa direção.</p></div>

<h3>Como achar</h3>
<p>\( A\mathbf{v}=\lambda\mathbf{v}\iff(A-\lambda I)\mathbf{v}=\mathbf{0} \). Queremos uma solução <i>não trivial</i>, e isso só ocorre quando \( A-\lambda I \) é singular:</p>
<div class="formula">\[ \det(A-\lambda I)=0\qquad(\text{equação característica}). \]</div>
<p>Para cada raiz \( \lambda \), resolvemos o sistema homogêneo \( (A-\lambda I)\mathbf{v}=\mathbf{0} \) (a técnica da seção 10-6).</p>

<div class="exemplo"><h4>A = [[2, 1], [1, 2]]</h4>
<p>\( \det(A-\lambda I)=(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-3)(\lambda-1) \). Autovalores: \( \lambda_1=3 \) e \( \lambda_2=1 \).</p>
<p>\( \lambda=3 \): \( \begin{pmatrix}-1&1\\1&-1\end{pmatrix}\mathbf{v}=\mathbf{0} \) dá \( \mathbf{v}=(1,1) \). \( \lambda=1 \): \( \begin{pmatrix}1&1\\1&1\end{pmatrix}\mathbf{v}=\mathbf{0} \) dá \( \mathbf{v}=(1,-1) \).</p>
<p>Conferências rápidas: soma dos autovalores = traço (\( 3+1=4=2+2 \)); produto = determinante (\( 3\cdot1=3=4-1 \)).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 260 220" width="300" role="img" aria-label="Círculo unitário transformado em elipse; autovetores só esticam">
  <defs><marker id="m10e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="10" y1="110" x2="250" y2="110" style="stroke:var(--muted)"/><line x1="130" y1="10" x2="130" y2="210" style="stroke:var(--muted)"/>
  <circle cx="130" cy="110" r="30" style="fill:none;stroke:var(--muted);stroke-dasharray:4 3"/>
  <ellipse cx="130" cy="110" rx="90" ry="30" transform="rotate(-45 130 110)" style="fill:var(--c1);fill-opacity:.12;stroke:var(--c1);stroke-width:1.5"/>
  <line x1="130" y1="110" x2="150" y2="90" style="stroke:var(--c3);stroke-width:3" marker-end="url(#m10e)"/>
  <line x1="150" y1="90" x2="192" y2="48" style="stroke:var(--c3);stroke-width:2;stroke-dasharray:4 3" marker-end="url(#m10e)"/>
  <line x1="130" y1="110" x2="150" y2="130" style="stroke:var(--c5);stroke-width:3" marker-end="url(#m10e)"/>
  <line x1="130" y1="110" x2="158" y2="110" style="stroke:var(--c4);stroke-width:3" marker-end="url(#m10e)"/>
  <line x1="130" y1="110" x2="188" y2="80" style="stroke:var(--c4);stroke-width:2;stroke-dasharray:4 3" marker-end="url(#m10e)"/>
  <g style="font-size:11px">
    <text x="168" y="40" style="fill:var(--c3)">λ = 3: v = (1, 1)</text>
    <text x="156" y="146" style="fill:var(--c5)">λ = 1: v = (1, −1)</text>
    <text x="190" y="98" style="fill:var(--c4)">w</text>
    <text x="192" y="78" style="fill:var(--c4)">Aw</text>
  </g>
</svg>
<figcaption>A = [[2,1],[1,2]] transforma o círculo tracejado na elipse. Um vetor comum w = (1, 0) muda de direção (vira Aw = (2, 1)). Os autovetores só mudam de comprimento: o verde triplica, o roxo fica igual.</figcaption>
</figure>

<h3>Para que serve: o longo prazo</h3>
<p>Como \( A^k\mathbf{v}=\lambda^k\mathbf{v} \) para um autovetor, as potências da matriz ficam fáceis. Quando repetimos a mesma transformação muitas vezes (uma população a cada ano, indivíduos migrando a cada semana), o comportamento de longo prazo é governado pelo <b>autovalor dominante</b> (o de maior módulo).</p>

<div class="exemplo"><h4>Migração entre dois habitats</h4>
<p>A cada semana, uma fração \( m_1 \) dos indivíduos do habitat 1 vai para o 2, e uma fração \( m_2 \) do 2 vai para o 1. Com \( m_1=0{,}2 \) e \( m_2=0{,}3 \):</p>
\[ \begin{pmatrix}x_1\\x_2\end{pmatrix}_{t+1}=\begin{pmatrix}0{,}8&0{,}3\\0{,}2&0{,}7\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}_t. \]
<p>Equação característica: \( \lambda^2-1{,}5\lambda+0{,}5=0 \), com raízes \( \lambda=1 \) e \( \lambda=0{,}5 \). O autovalor 1 tem autovetor \( (3,2) \): a distribuição estável é 60% no habitat 1 e 40% no 2 (em geral, \( x_1^*=m_2/(m_1+m_2) \)). A outra componente decai como \( 0{,}5^t \). Não importa onde comece, a população converge para 60/40. Experimente:</p></div>

<div class="viz" data-viz="edo" data-params='{"discreto":true,"titulo":"Migração entre dois habitats (um passo = uma semana)","eqs":{"x1":"(1-m1)*x1+m2*x2","x2":"m1*x1+(1-m2)*x2"},"params":{"m1":[0.05,0.6,0.05,0.2],"m2":[0.05,0.6,0.05,0.3]},"inicial":{"x1":[0,100,5,100],"x2":[0,100,5,0]},"t":[0,25],"rotulos":{"x1":"habitat 1","x2":"habitat 2"},"info":"o total (100) se conserva"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> um autovetor só é definido a menos de um fator: \( (1,1) \), \( (2,2) \) e \( (-1,-1) \) são todos autovetores de \( \lambda=3 \). Por isso o R pode devolver o vetor com o sinal trocado. Para uma distribuição estável, normalize para somar 1.</p></div>

<h3>Agora em R</h3>
<p><code>eigen</code> devolve os autovalores (<code>$values</code>) e os autovetores como colunas (<code>$vectors</code>, normalizados para comprimento 1).</p>
<pre class="r">A &lt;- matrix(c(2, 1,
              1, 2), nrow = 2, byrow = TRUE)
e &lt;- eigen(A)
e$values                 # 3 e 1
e$vectors                # colunas = autovetores (podem vir com sinal trocado)

# A v - lambda v deve ser zero
A %*% e$vectors[, 1] - e$values[1] * e$vectors[, 1]
det(A - 3 * diag(2))     # lambda = 3 é raiz da equação característica

# migração: distribuição estável e iteração
M &lt;- matrix(c(0.8, 0.3,
              0.2, 0.7), nrow = 2, byrow = TRUE)
e2 &lt;- eigen(M)
e2$values                # 1 e 0.5
v &lt;- e2$vectors[, 1]
v / sum(v)               # distribuição estável: 0.6 e 0.4

x &lt;- c(100, 0)           # todos começam no habitat 1
for (semana in 1:30) x &lt;- M %*% x
t(x)                     # perto de (60, 40)</pre>
<p>O que observar: o resíduo \( A\mathbf{v}-\lambda\mathbf{v} \) é zero (a menos de erro numérico); a distribuição estável normalizada é (0,6; 0,4); e a simulação de 30 semanas chega perto de (60, 40).</p>

<div class="quiz" data-correta="1">
  <p>Uma matriz 2×2 tem autovalores 1 e 0,5. Depois de muitas aplicações, o que domina?</p>
  <ol><li>a direção do autovetor de autovalor 1</li><li>a direção do autovetor de autovalor 0,5</li><li>nenhuma, tudo vai a zero</li></ol>
  <div class="explica">A componente do autovalor 0,5 é multiplicada por 0,5 a cada passo e some; a do autovalor 1 permanece. O autovalor de maior módulo manda no longo prazo.</div>
</div>

<div class="sintese"><ul>
<li>\( A\mathbf{v}=\lambda\mathbf{v} \): autovetores são as direções que a matriz só estica; \( \lambda \) é o fator.</li>
<li>Achar: \( \det(A-\lambda I)=0 \), depois \( (A-\lambda I)\mathbf{v}=\mathbf{0} \). Soma = traço; produto = determinante.</li>
<li>Em iterações repetidas, o autovalor dominante e seu autovetor definem o longo prazo. R: <code>eigen</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-9',
      titulo: 'Matriz de Leslie: população estruturada por idade',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Uma população de peixes cresce, mas filhotes não se reproduzem e adultos sim; filhotes morrem mais que adultos. Contar apenas "quantos indivíduos" esconde tudo isso. Em 1945, P. H. Leslie propôs seguir <b>cada classe de idade</b> separadamente, com uma matriz.</p>

<div class="ideia"><p><b>Ideia central:</b> o vetor \( \mathbf{n}_t \) guarda quantas fêmeas há em cada classe de idade no tempo \( t \). Um passo de tempo é uma multiplicação por uma matriz fixa \( L \): \( \mathbf{n}_{t+1}=L\,\mathbf{n}_t \). O autovalor dominante de \( L \) é a taxa de crescimento a longo prazo.</p></div>

<h3>Montando a matriz (3 classes)</h3>
<p>Classes: juvenis (J), subadultos (S) e adultos (A). Em cada passo (digamos, 1 ano):</p>
<ul>
<li>\( f_2 \) e \( f_3 \): filhas por fêmea de S e A (que sobrevivem até o próximo censo, onde entram como J). Juvenis não se reproduzem.</li>
<li>\( s_1 \): fração de J que sobrevive e passa a S. \( s_2 \): fração de S que sobrevive e passa a A.</li>
</ul>
<div class="formula">\[ \begin{pmatrix}J\\S\\A\end{pmatrix}_{t+1}=\underbrace{\begin{pmatrix}0&f_2&f_3\\ s_1&0&0\\ 0&s_2&0\end{pmatrix}}_{L}\begin{pmatrix}J\\S\\A\end{pmatrix}_t,\quad\text{isto é}\quad \begin{cases}J_{t+1}=f_2S_t+f_3A_t\\ S_{t+1}=s_1J_t\\ A_{t+1}=s_2S_t\end{cases} \]</div>
<p>A primeira linha é a reprodução; a subdiagonal é a sobrevivência (cada classe só pode "crescer" para a seguinte).</p>

<div class="exemplo"><h4>Um passo na mão</h4>
<p>Com \( f_2=1 \), \( f_3=2 \), \( s_1=0{,}5 \), \( s_2=0{,}8 \) e \( \mathbf{n}_0=(100,50,20) \):</p>
\[ J_1=1\cdot50+2\cdot20=90,\quad S_1=0{,}5\cdot100=50,\quad A_1=0{,}8\cdot50=40. \]
<p>O total passou de 170 para 180. A distribuição por idade mudou (menos juvenis, mais adultos): a população não cresce "em bloco".</p></div>

<h3>O que o autovalor diz</h3>
<p>A equação característica de \( L \) (3×3) é \( \lambda^3-f_2s_1\lambda-f_3s_1s_2=0 \). Com os números acima, \( \lambda^3-0{,}5\lambda-0{,}8=0 \), cuja raiz positiva é \( \lambda\approx1{,}106 \): após o período de "acomodação", a população cresce cerca de 10,6% por ano. O autovetor associado, normalizado, dá a <b>distribuição estável de idades</b> (aproximadamente 56% J, 25% S, 18% A).</p>
<p>Há um atalho: a <b>taxa líquida de reprodução</b> \( R_0=f_2s_1+f_3s_1s_2 \) (filhas esperadas por fêmea ao longo da vida) aqui vale \( 0{,}5+0{,}8=1{,}3 \). Em \( \lambda=1 \) a equação característica dá exatamente \( R_0=1 \): \( \lambda\gt1\iff R_0\gt1 \).</p>

<div class="viz" data-viz="edo" data-params='{"discreto":true,"titulo":"Matriz de Leslie com 3 classes de idade (um passo = um ano)","eqs":{"J":"f2*S+f3*A","S":"s1*J","A":"s2*S"},"params":{"f2":[0,3,0.1,1],"f3":[0,4,0.1,2],"s1":[0.1,1,0.05,0.5],"s2":[0.1,1,0.05,0.8]},"inicial":{"J":[0,300,10,100],"S":[0,300,10,50],"A":[0,300,10,20]},"t":[0,30],"rotulos":{"J":"juvenis","S":"subadultos","A":"adultos"}}'></div>
<p>Mexa em \( s_1 \) (sobrevivência dos juvenis): ao reduzi-la até cerca de 0,38, a população deixa de crescer e fica estável; abaixo disso, declina. Mude as condições iniciais: as proporções das classes convergem para os mesmos valores, mas o total depende de onde você começou.</p>

<div class="atencao"><p><b>Simplificações do modelo:</b> (1) só fêmeas; (2) taxas constantes no tempo e independentes da densidade (população sem competição, então ela cresce indefinidamente se \( \lambda\gt1 \)); (3) passos de tempo iguais à largura das classes de idade; (4) nada aleatório (modelo determinístico). Ainda assim, é um dos modelos mais usados em demografia e conservação.</p></div>

<h3>Agora em R</h3>
<p>Iteramos \( \mathbf{n}_{t+1}=L\mathbf{n}_t \) com um laço e comparamos com o autovalor e o autovetor dominantes de <code>eigen</code>.</p>
<pre class="r">L &lt;- matrix(c(0,   1,   2,       # reprodução: f2 = 1, f3 = 2
              0.5, 0,   0,       # s1 = 0.5
              0,   0.8, 0),      # s2 = 0.8
            nrow = 3, byrow = TRUE,
            dimnames = list(c("J", "S", "A"), c("J", "S", "A")))

n0 &lt;- c(J = 100, S = 50, A = 20)
passos &lt;- 25
N &lt;- matrix(NA, nrow = 3, ncol = passos + 1, dimnames = list(c("J", "S", "A"), NULL))
N[, 1] &lt;- n0
for (t in 1:passos) N[, t + 1] &lt;- L %*% N[, t]    # n_{t+1} = L n_t

tot &lt;- colSums(N)
round(tot[(passos - 1):(passos + 1)] / tot[(passos - 2):passos], 4)  # razões finais

e &lt;- eigen(L)
lambda &lt;- Re(e$values[1])                          # autovalor dominante (real)
lambda
vet &lt;- Re(e$vectors[, 1])
round(vet / sum(vet), 3)                           # distribuição estável (autovetor)
round(N[, passos + 1] / sum(N[, passos + 1]), 3)   # distribuição simulada

Mod(e$values)              # os outros autovalores são complexos e menores</pre>
<p>O que observar: a razão entre totais de passos consecutivos converge para 1,106 (o autovalor dominante); as distribuições por idade (autovetor e simulação) coincidem em torno de (0,562; 0,254; 0,184); os outros dois autovalores são complexos e têm módulo 0,85, menor que 1,106, por isso desaparecem.</p>

<div class="quiz" data-correta="2">
  <p>Numa população com matriz de Leslie, \( R_0=0{,}9 \) (cada fêmea deixa, em média, 0,9 filha ao longo da vida). O que se espera?</p>
  <ol><li>\( \lambda\gt1 \): crescimento</li><li>\( \lambda\lt1 \): declínio</li><li>\( \lambda=1 \): estabilidade exata</li></ol>
  <div class="explica">\( \lambda\gt1\iff R_0\gt1 \), e \( \lambda\lt1\iff R_0\lt1 \). Com \( R_0=0{,}9 \), cada geração é menor que a anterior e a população declina.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbf{n}_{t+1}=L\mathbf{n}_t \): primeira linha = fertilidades; subdiagonal = sobrevivências.</li>
<li>Autovalor dominante \( \lambda \) = taxa de crescimento a longo prazo; seu autovetor = distribuição estável de idades.</li>
<li>\( \lambda\gt1\iff R_0\gt1 \). Modelo determinístico, só fêmeas, taxas constantes. R: <code>eigen(L)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-10',
      titulo: 'Números complexos',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>A equação \( x^2+1=0 \) não tem solução real, porque nenhum quadrado real é negativo. Em vez de desistir, os matemáticos inventaram um número novo, \( i \), com \( i^2=-1 \). Esse passo abriu um mundo: todo polinômio passou a ter todas as raízes que "deveria" ter, e as oscilações ganharam uma linguagem simples.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>número complexo</b> é \( z=a+bi \), com \( a,b\in\mathbb{R} \) e \( i^2=-1 \). \( a=\operatorname{Re}(z) \) é a parte real e \( b=\operatorname{Im}(z) \) a parte imaginária. Cada \( z \) é um <b>ponto (ou seta) no plano complexo</b>, com a parte real no eixo horizontal e a imaginária no vertical.</p></div>

<h3>Forma algébrica (retangular)</h3>
<ul>
<li><b>Soma:</b> \( (a+bi)+(c+di)=(a+c)+(b+d)i \).</li>
<li><b>Produto:</b> distribuímos e usamos \( i^2=-1 \): \( (a+bi)(c+di)=(ac-bd)+(ad+bc)i \).</li>
<li><b>Conjugado:</b> \( \bar z=a-bi \) (reflexo no eixo real). Vale \( z\bar z=a^2+b^2 \), que é um número real não negativo.</li>
<li><b>Módulo:</b> \( |z|=\sqrt{a^2+b^2} \): a distância da origem.</li>
</ul>

<h3>Forma polar</h3>
<p>Em vez de "quanto à direita e quanto acima", descrevemos o ponto por <b>distância</b> \( r=|z| \) e <b>ângulo</b> \( \theta=\arg z \) com o eixo real (medido no sentido anti-horário):</p>
<div class="formula">\[ z=a+bi=r(\cos\theta+i\sin\theta),\qquad r=\sqrt{a^2+b^2},\quad \tan\theta=\frac{b}{a}\ (\text{atenção ao quadrante}). \]</div>

<figure class="diagrama">
<svg viewBox="0 0 260 200" width="300" role="img" aria-label="Plano complexo com z = 3 + 4i, módulo 5 e ângulo 53 graus">
  <defs><marker id="m10z" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="20" y1="170" x2="250" y2="170" style="stroke:var(--muted)"/><line x1="70" y1="190" x2="70" y2="15" style="stroke:var(--muted)"/>
  <text x="236" y="186" style="fill:var(--muted);font-size:12px">Re</text><text x="76" y="24" style="fill:var(--muted);font-size:12px">Im</text>
  <line x1="154" y1="58" x2="154" y2="170" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="70" y1="58" x2="154" y2="58" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="70" y1="170" x2="152" y2="60" style="stroke:var(--c1);stroke-width:3" marker-end="url(#m10z)"/>
  <path d="M 110 170 A 40 40 0 0 0 94 138" style="fill:none;stroke:currentColor"/>
  <circle cx="154" cy="58" r="4" style="fill:var(--c1)"/>
  <g style="font-size:12px">
    <text x="160" y="54" style="fill:var(--c1)">z = 3 + 4i</text>
    <text x="78" y="112" style="fill:var(--c1)">|z| = 5</text>
    <text x="118" y="156" style="fill:currentColor">θ ≈ 53,1°</text>
    <text x="146" y="186" style="fill:currentColor">Re = 3</text>
    <text x="22" y="62" style="fill:currentColor">Im = 4</text>
  </g>
</svg>
<figcaption>O ponto 3 + 4i: 3 unidades à direita e 4 para cima. O módulo 5 é a hipotenusa do triângulo 3-4-5.</figcaption>
</figure>

<h3>A fórmula de Euler e a forma exponencial</h3>
<p>Uma identidade fundamental liga exponencial e trigonometria:</p>
<div class="formula">\[ e^{i\theta}=\cos\theta+i\sin\theta\qquad\Longrightarrow\qquad z=r\,e^{i\theta}. \]</div>
<p>\( e^{i\theta} \) é o ponto do círculo unitário no ângulo \( \theta \). Casos famosos: \( e^{i\pi/2}=i \), \( e^{i\pi}=-1 \), \( e^{2\pi i}=1 \). Na forma exponencial o produto fica trivial:</p>
<div class="formula">\[ (r_1e^{i\theta_1})(r_2e^{i\theta_2})=r_1r_2\,e^{i(\theta_1+\theta_2)}:\quad\text{multiplicar = multiplicar módulos e somar ângulos.} \]</div>

<figure class="diagrama">
<svg viewBox="0 0 260 200" width="300" role="img" aria-label="Círculo unitário com e elevado a i theta">
  <defs><marker id="m10u" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <line x1="20" y1="100" x2="245" y2="100" style="stroke:var(--muted)"/><line x1="110" y1="190" x2="110" y2="10" style="stroke:var(--muted)"/>
  <circle cx="110" cy="100" r="70" style="fill:none;stroke:var(--c5);stroke-width:1.5"/>
  <line x1="145" y1="39.4" x2="145" y2="100" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="110" y1="39.4" x2="145" y2="39.4" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <line x1="110" y1="100" x2="143" y2="42" style="stroke:var(--c1);stroke-width:3" marker-end="url(#m10u)"/>
  <path d="M 135 100 A 25 25 0 0 0 122.5 78.4" style="fill:none;stroke:currentColor"/>
  <g style="fill:var(--c5)"><circle cx="180" cy="100" r="3.5"/><circle cx="110" cy="30" r="3.5"/><circle cx="40" cy="100" r="3.5"/><circle cx="110" cy="170" r="3.5"/></g>
  <circle cx="145" cy="39.4" r="4" style="fill:var(--c1)"/>
  <g style="font-size:12px">
    <text x="184" y="114" style="fill:currentColor">1</text><text x="116" y="26" style="fill:currentColor">i</text>
    <text x="22" y="116" style="fill:currentColor">−1</text><text x="116" y="184" style="fill:currentColor">−i</text>
    <text x="150" y="36" style="fill:var(--c1)">e^(iθ), θ = 60°</text>
    <text x="138" y="92" style="fill:currentColor">θ</text>
    <text x="147" y="118" style="fill:var(--muted)">cos θ</text>
    <text x="60" y="44" style="fill:var(--muted)">sen θ</text>
  </g>
</svg>
<figcaption>e^(iθ) percorre o círculo de raio 1. A projeção horizontal é cos θ e a vertical é sen θ. Multiplicar por i soma 90° ao ângulo (1 → i → −1 → −i).</figcaption>
</figure>

<div class="exemplo"><h4>Multiplicar como girar</h4>
<p>\( z_1=1+i \) tem \( r_1=\sqrt2 \), \( \theta_1=45^\circ \). \( z_2=\sqrt3+i \) tem \( r_2=2 \), \( \theta_2=30^\circ \). O produto tem módulo \( 2\sqrt2\approx2{,}83 \) e ângulo \( 75^\circ \). Pela forma algébrica: \( (1+i)(\sqrt3+i)=(\sqrt3-1)+(\sqrt3+1)i\approx0{,}73+2{,}73i \), com módulo \( \sqrt{0{,}536+7{,}464}=\sqrt8 \) e ângulo \( \arctan(2{,}73/0{,}73)=75^\circ \). As duas formas concordam.</p></div>

<h3>Teorema fundamental da álgebra</h3>
<p>Todo polinômio de grau \( n \) com coeficientes reais ou complexos tem exatamente \( n \) raízes complexas (contadas com multiplicidade). Para polinômios reais, as raízes não reais aparecem em <b>pares conjugados</b>: \( x^2+2x+5=0 \) tem raízes \( -1\pm2i \).</p>

<div class="atencao"><p><b>Pegadinha:</b> o ângulo não é simplesmente \( \arctan(b/a) \): para \( z=-1+i \), \( \arctan(1/(-1))=-45^\circ \), mas o ponto está no 2º quadrante, e o ângulo correto é \( 135^\circ \). Em R, use <code>Arg(z)</code> (equivale a <code>atan2(b, a)</code>).</p></div>

<h3>Agora em R</h3>
<p>R trabalha com complexos nativamente: <code>1i</code> é a unidade imaginária; <code>Re</code>, <code>Im</code>, <code>Mod</code>, <code>Arg</code> e <code>Conj</code> extraem as grandezas.</p>
<pre class="r">z &lt;- complex(real = 3, imaginary = 4)   # 3 + 4i
z
c(Re(z), Im(z), Mod(z))                 # partes e módulo (5)
Arg(z) * 180 / pi                       # ângulo em graus (53.13)
Conj(z); z * Conj(z)                    # conjugado e |z|^2 (25)

# produto = multiplicar módulos e somar ângulos
z1 &lt;- 1 + 1i
z2 &lt;- sqrt(3) + 1i
w &lt;- z1 * z2
w
c(Mod(w), Mod(z1) * Mod(z2))            # módulos coincidem
c(Arg(w), Arg(z1) + Arg(z2)) * 180 / pi # ângulos (75)

exp(1i * pi)                            # Euler: -1 (erro de arredondamento na parte imaginária)
polyroot(c(5, 2, 1))                    # raízes de x^2 + 2x + 5 (coeficientes em ordem crescente)</pre>
<p>O que observar: <code>Mod(z)</code> é 5 e <code>Arg</code> dá 53,13 graus; os módulos e ângulos do produto coincidem com as somas; <code>exp(1i*pi)</code> é -1 (a parte imaginária da ordem de \( 10^{-16} \) é zero numérico); as raízes de \( x^2+2x+5 \) são \( -1\pm2i \).</p>

<div class="quiz" data-correta="3">
  <p>Qual a forma polar de \( z=-1+i\sqrt3 \)?</p>
  <ol><li>\( 2\,e^{i\,(-60^\circ)} \)</li><li>\( \sqrt2\,e^{i\,120^\circ} \)</li><li>\( 2\,e^{i\,120^\circ} \)</li></ol>
  <div class="explica">\( r=\sqrt{1+3}=2 \). O ponto está no 2º quadrante com \( \tan\theta=\sqrt3/(-1) \), logo \( \theta=120^\circ \). (A opção 1 erraria o quadrante.)</div>
</div>

<div class="sintese"><ul>
<li>\( z=a+bi \), \( i^2=-1 \); \( |z|=\sqrt{a^2+b^2} \); conjugado \( \bar z=a-bi \).</li>
<li>Polar: \( z=r(\cos\theta+i\sin\theta)=re^{i\theta} \) (Euler). Produto: módulos se multiplicam, ângulos se somam.</li>
<li>Polinômio de grau \( n \) tem \( n \) raízes complexas. R: <code>complex</code>, <code>Mod</code>, <code>Arg</code>, <code>Conj</code>, <code>polyroot</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-11',
      titulo: 'Por que complexos aparecem em oscilações',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Uma presa e seu predador sobem e descem em ciclos. Um pêndulo com atrito balança cada vez menos. Uma população estruturada por idade oscila antes de se acomodar. Nenhum desses fenômenos é "imaginário", mas todos são descritos com números complexos. Por quê?</p>

<div class="ideia"><p><b>Ideia central:</b> a exponencial \( e^{\lambda t} \) resolve \( x'=\lambda x \) (o crescimento exponencial que você viu no curso de EDO). Se \( \lambda=a+i\omega \) é complexo, a fórmula de Euler transforma essa exponencial em <b>uma oscilação com envelope</b>:</p></div>
<div class="formula">\[ e^{(a+i\omega)t}=e^{at}\,e^{i\omega t}=e^{at}\bigl(\cos\omega t+i\sin\omega t\bigr). \]</div>
<p>O fator \( e^{at} \) controla se a amplitude <b>cresce (\( a\gt0 \)), é constante (\( a=0 \)) ou decai (\( a\lt0 \))</b>. O fator \( e^{i\omega t} \) é um ponto girando no círculo unitário com velocidade angular \( \omega \): sua parte real, \( \cos\omega t \), oscila com <b>período</b> \( T=2\pi/\omega \).</p>

<h3>De matrizes a oscilações</h3>
<p>Para um sistema linear \( \mathbf{x}'=M\mathbf{x} \), as soluções são combinações de \( e^{\lambda t}\mathbf{v} \), sendo \( \lambda \) os autovalores de \( M \). Se \( M \) é real e tem autovalores complexos, eles vêm em pares conjugados \( a\pm i\omega \), e a solução real oscila. Um exemplo mínimo:</p>
<div class="formula">\[ \begin{pmatrix}x\\y\end{pmatrix}'=\begin{pmatrix}a&\omega\\-\omega&a\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}\ \Longrightarrow\ \det(M-\lambda I)=(a-\lambda)^2+\omega^2=0\ \Rightarrow\ \lambda=a\pm i\omega. \]</div>
<p>Com \( x(0)=1 \) e \( y(0)=0 \): \( x(t)=e^{at}\cos\omega t \) e \( y(t)=-e^{at}\sin\omega t \). No plano \( (x,y) \), a trajetória é uma <b>espiral</b> (para dentro se \( a\lt0 \), círculo se \( a=0 \), para fora se \( a\gt0 \)).</p>

<table>
<tr><th>Parte real \( a \)</th><th>Trajetória no plano de fase</th><th>Exemplo biológico</th></tr>
<tr><td>\( a\lt0 \)</td><td>espiral para dentro (oscilação amortecida)</td><td>população voltando ao equilíbrio após um distúrbio</td></tr>
<tr><td>\( a=0 \)</td><td>órbita fechada (oscilação sustentada)</td><td>ciclos predador-presa linearizados (modelo de Lotka-Volterra)</td></tr>
<tr><td>\( a\gt0 \)</td><td>espiral para fora (oscilação crescente)</td><td>equilíbrio instável com oscilações que aumentam</td></tr>
</table>

<div class="viz" data-viz="edo" data-params='{"titulo":"Autovalores a ± iω: oscilação com envelope","eqs":{"x":"a*x+w*y","y":"-w*x+a*y"},"params":{"a":[-0.6,0.3,0.05,-0.2],"w":[0.2,3,0.1,1]},"inicial":{"x":1,"y":0},"t":[0,30],"fase":["x","y"],"rotulos":{"x":"x(t)","y":"y(t)"},"info":"autovalores a ± iω"}'></div>
<p>Experimente: com \( a=0 \) a espiral vira um círculo (amplitude constante); com \( a\lt0 \) ela murcha; \( \omega \) maior aumenta a frequência. O gráfico de baixo é a mesma trajetória no plano \( (x,y) \), em que o tempo fica implícito.</p>

<div class="atencao"><p><b>Pegadinha:</b> uma matriz de rotação (como a que está no exemplo, com \( a=0 \)) não tem autovetor real: ela gira <i>todos</i> os vetores, então nenhuma direção é preservada. Os autovalores complexos são justamente o sinal de rotação. E o mesmo vale para a matriz de Leslie da seção anterior: os autovalores \( -0{,}55\pm0{,}65i \) são complexos, e seu módulo (0,85) é menor que o dominante (1,106). Isso explica as <i>oscilações amortecidas</i> da distribuição de idades antes de ela se estabilizar.</p></div>

<h3>Agora em R</h3>
<p>Vamos calcular os autovalores de uma matriz com \( a=-0{,}2 \) e \( \omega=1 \) e comparar com a solução analítica \( e^{at}\cos\omega t \).</p>
<pre class="r">a &lt;- -0.2; w &lt;- 1
M &lt;- matrix(c(a,  w,
             -w,  a), nrow = 2, byrow = TRUE)
ev &lt;- eigen(M)$values
ev                              # -0.2 + 1i e -0.2 - 1i
Re(ev); Im(ev)                  # decaimento (a) e frequência (omega)
2 * pi / Im(ev[1])              # período T = 2 pi / omega

# solução analítica: x(t) = exp(a t) cos(w t), com envelope +/- exp(a t)
t &lt;- seq(0, 20, by = 0.05)
x &lt;- exp(a * t) * cos(w * t)
plot(t, x, type = "l", xlab = "tempo", ylab = "x(t)")
lines(t,  exp(a * t), lty = 2)   # envelope superior
lines(t, -exp(a * t), lty = 2)   # envelope inferior

# a Leslie da seção anterior também tem autovalores complexos
L &lt;- matrix(c(0, 1, 2, 0.5, 0, 0, 0, 0.8, 0), nrow = 3, byrow = TRUE)
round(eigen(L)$values, 3)
round(Mod(eigen(L)$values), 3)</pre>
<p>O que observar: a parte real é -0,2 (decaimento) e a imaginária é 1 (frequência); o período é cerca de 6,28; a curva toca os envelopes tracejados. Para a Leslie, um autovalor real (1,106) e um par conjugado com módulo 0,85.</p>

<div class="quiz" data-correta="1">
  <p>Uma matriz real tem autovalores \( -0{,}1\pm2i \). O que se espera das soluções de \( \mathbf{x}'=M\mathbf{x} \)?</p>
  <ol><li>oscilações que murcham devagar, com período próximo de \( 2\pi/2\approx3{,}14 \)</li><li>crescimento exponencial sem oscilar</li><li>oscilações sustentadas de amplitude constante</li></ol>
  <div class="explica">A parte imaginária (2) dá a frequência; a parte real negativa (-0,1) amortece. Amplitude constante exigiria parte real zero.</div>
</div>

<div class="sintese"><ul>
<li>\( e^{(a+i\omega)t}=e^{at}(\cos\omega t+i\sin\omega t) \): \( a \) controla crescimento/decaimento, \( \omega \) a frequência (\( T=2\pi/\omega \)).</li>
<li>Autovalores complexos conjugados de uma matriz real ⇒ oscilação (espirais no plano de fase).</li>
<li>Parte real \( \lt0 \): amortece; \( =0 \): sustentada; \( \gt0 \): cresce. R: <code>eigen(M)$values</code>, <code>Re</code>, <code>Im</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-12',
      titulo: 'Redes e grafos: a matriz de adjacência',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Quem come quem num lago? Se Algas são comidas pelo Zooplâncton, que é comido por peixes, que são comidos por aves, o que importa é a <b>rede de relações</b>, não apenas cada espécie sozinha. Uma rede cabe numa matriz.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>grafo</b> é um conjunto de <b>vértices</b> (espécies, proteínas, pessoas) ligados por <b>arestas</b> (interações). Sua <b>matriz de adjacência</b> \( A \) tem \( a_{ij}=1 \) se há aresta de \( i \) para \( j \), e 0 caso contrário. Num grafo não direcionado, \( A \) é simétrica.</p></div>

<h3>Uma teia alimentar com 5 espécies</h3>
<p>As setas indicam o fluxo de energia (da presa para o predador): Algas → Zooplâncton, Algas → Peixe pequeno, Zooplâncton → Peixe pequeno, Zooplâncton → Peixe grande, Peixe pequeno → Peixe grande, Peixe pequeno → Ave, Peixe grande → Ave.</p>

<figure class="diagrama">
<svg viewBox="0 0 360 200" width="360" role="img" aria-label="Teia alimentar com cinco espécies e sete setas">
  <defs><marker id="m10g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:currentColor"/></marker></defs>
  <g style="stroke:currentColor;stroke-width:1.5">
    <line x1="56.2" y1="90.1" x2="112.1" y2="56.0" marker-end="url(#m10g)"/>
    <line x1="56.2" y1="109.9" x2="112.1" y2="144.0" marker-end="url(#m10g)"/>
    <line x1="130.0" y1="64.0" x2="130.0" y2="134.0" marker-end="url(#m10g)"/>
    <line x1="149.0" y1="45.0" x2="204.0" y2="45.0" marker-end="url(#m10g)"/>
    <line x1="142.4" y1="140.6" x2="211.3" y2="60.9" marker-end="url(#m10g)"/>
    <line x1="148.3" y1="149.7" x2="299.8" y2="105.8" marker-end="url(#m10g)"/>
    <line x1="241.4" y1="54.5" x2="301.8" y2="89.5" marker-end="url(#m10g)"/>
  </g>
  <g style="fill-opacity:.25;stroke-width:1.5">
    <circle cx="40" cy="100" r="19" style="fill:var(--c3);stroke:var(--c3)"/>
    <circle cx="130" cy="45" r="19" style="fill:var(--c1);stroke:var(--c1)"/>
    <circle cx="130" cy="155" r="19" style="fill:var(--c2);stroke:var(--c2)"/>
    <circle cx="225" cy="45" r="19" style="fill:var(--c4);stroke:var(--c4)"/>
    <circle cx="320" cy="100" r="19" style="fill:var(--c5);stroke:var(--c5)"/>
  </g>
  <g style="fill:currentColor;font-size:12px;text-anchor:middle">
    <text x="40" y="104">Alg</text><text x="130" y="49">Zoo</text><text x="130" y="159">PP</text><text x="225" y="49">PG</text><text x="320" y="104">Ave</text>
  </g>
  <text x="8" y="192" style="fill:var(--muted);font-size:11px">Alg = algas; Zoo = zooplâncton; PP/PG = peixe pequeno/grande</text>
</svg>
<figcaption>Teia alimentar: cada seta vai da presa ao predador.</figcaption>
</figure>

<p>Ordenando as espécies como (Alg, Zoo, PP, PG, Ave), a matriz de adjacência é</p>
\[ A=\begin{pmatrix}0&1&1&0&0\\0&0&1&1&0\\0&0&0&1&1\\0&0&0&0&1\\0&0&0&0&0\end{pmatrix}. \]

<h3>O que a matriz revela</h3>
<ul>
<li><b>Grau:</b> a soma da linha \( i \) é quantas espécies comem a espécie \( i \) (grau de saída); a soma da coluna \( j \) é quantas presas a espécie \( j \) tem (grau de entrada).</li>
<li><b>Caminhos:</b> o elemento \( (i,j) \) de \( A^k \) é o número de caminhos de comprimento \( k \) de \( i \) até \( j \). Aqui \( (A^2)_{\text{Alg},\text{Ave}}=1 \) (Alg → PP → Ave) e \( (A^3)_{\text{Alg},\text{Ave}}=3 \).</li>
<li><b>Ciclos:</b> como a teia não tem ciclos, os caminhos têm no máximo 4 passos e \( A^5=0 \).</li>
<li><b>Todos os caminhos:</b> \( I+A+A^2+\cdots=(I-A)^{-1} \) (quando a soma converge, como aqui). Seu elemento \( (i,j) \) é o número total de caminhos de \( i \) a \( j \), de qualquer comprimento.</li>
</ul>
<p>Um \( (i,j) \) de \( A^k \) é só o produto linha por coluna da seção 10-2, repetido: cada multiplicação por \( A \) avança um passo na rede.</p>

<div class="atencao"><p><b>Pegadinha:</b> em redes não direcionadas (por exemplo, quem tem contato com quem) \( a_{ij}=a_{ji} \), e a diagonal costuma ser zero. Em redes direcionadas, \( A\ne A^T \): importa a direção. Outras matrizes derivadas (como a Laplaciana \( D-A \), com \( D \) a diagonal dos graus) servem para medir conectividade e identificar comunidades, mas ficam para um curso de redes.</p></div>

<h3>Agora em R</h3>
<p>Preenchemos a matriz por pares de nomes (indexação por uma matriz de duas colunas) e usamos <code>%*%</code> para as potências.</p>
<pre class="r">esp &lt;- c("Alg", "Zoo", "PP", "PG", "Ave")
A &lt;- matrix(0, nrow = 5, ncol = 5, dimnames = list(esp, esp))
arestas &lt;- rbind(c("Alg", "Zoo"), c("Alg", "PP"), c("Zoo", "PP"), c("Zoo", "PG"),
                 c("PP", "PG"), c("PP", "Ave"), c("PG", "Ave"))
A[arestas] &lt;- 1                 # 1 em cada par (presa, predador)

rowSums(A)                      # predadores de cada espécie
colSums(A)                      # presas de cada espécie

A2 &lt;- A %*% A                   # caminhos de comprimento 2
A3 &lt;- A2 %*% A                  # caminhos de comprimento 3
A2["Alg", "Ave"]
A3["Alg", "Ave"]
sum(A3 %*% A %*% A)             # A^5 = 0: não há ciclos

solve(diag(5) - A)["Alg", "Ave"]   # total de caminhos de Alg até Ave</pre>
<p>O que observar: as somas por linha são 2, 2, 2, 1, 0 e por coluna 0, 1, 2, 2, 2; os caminhos de Alg a Ave são 1 (comprimento 2) e 3 (comprimento 3); o total, de qualquer comprimento, é 5 (1 + 3 + 1).</p>

<div class="quiz" data-correta="2">
  <p>Num grafo direcionado, o elemento \( (i,j) \) de \( A^3 \) é igual a 4. O que isso significa?</p>
  <ol><li>há 4 arestas ligando \( i \) a \( j \)</li><li>há 4 caminhos de exatamente 3 passos de \( i\) até \( j \)</li><li>\( i \) e \( j \) têm grau 4</li></ol>
  <div class="explica">Cada multiplicação por \( A \) avança um passo; \( (A^k)_{ij} \) conta os caminhos de comprimento \( k \) de \( i \) a \( j \).</div>
</div>

<div class="sintese"><ul>
<li>Grafo = vértices + arestas; \( a_{ij}=1 \) se há aresta de \( i \) a \( j \). Grau = soma de linha/coluna.</li>
<li>\( (A^k)_{ij} \) = número de caminhos de \( k \) passos; \( (I-A)^{-1}=I+A+A^2+\cdots \) conta todos.</li>
<li>R: <code>A[arestas] &lt;- 1</code>, <code>%*%</code>, <code>rowSums</code>, <code>solve(diag(n) - A)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-13',
      titulo: 'Cadeias de Markov em forma matricial',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Um paciente está Saudável, Doente ou Imune. A cada semana ele pode mudar de estado, com probabilidades que dependem <b>só do estado atual</b>. Qual a fração da população em cada estado daqui a 10 semanas? E a longo prazo? Isso é uma <b>cadeia de Markov</b>, e a matriz faz todo o trabalho.</p>

<div class="ideia"><p><b>Ideia central:</b> numa cadeia de Markov, a probabilidade do próximo estado depende só do estado atual (propriedade de Markov). As probabilidades de transição cabem numa <b>matriz de transição</b> \( P \), em que \( p_{ij}=P(\text{ir para }j\mid\text{estou em }i) \) e <b>cada linha soma 1</b>.</p></div>

<h3>Evoluir a distribuição = multiplicar por \( P \)</h3>
<p>Seja \( \boldsymbol\pi_n \) o vetor <i>linha</i> com a fração da população em cada estado na semana \( n \). Então</p>
<div class="formula">\[ \boldsymbol\pi_{n+1}=\boldsymbol\pi_n\,P\qquad\Longrightarrow\qquad \boldsymbol\pi_n=\boldsymbol\pi_0\,P^n. \]</div>
<p>O elemento \( (i,j) \) de \( P^n \) é a probabilidade de ir de \( i \) a \( j \) em exatamente \( n \) passos.</p>

<div class="atencao"><p><b>Convenção:</b> aqui (e no curso de Probabilidade) as linhas de \( P \) somam 1 e multiplicamos \( \boldsymbol\pi \) pela <i>direita</i>. Na migração da seção 10-8 usamos a convenção transposta (colunas somam 1; \( \mathbf{x}_{t+1}=M\mathbf{x}_t \)). Uma é a transposta da outra: \( M=P^T \).</p></div>

<div class="exemplo"><h4>Saudável, Doente, Imune</h4>
\[ P=\begin{pmatrix}0{,}90&0{,}08&0{,}02\\0{,}30&0{,}50&0{,}20\\0{,}10&0{,}00&0{,}90\end{pmatrix}\quad(\text{linhas e colunas: S, D, M}). \]
<p>Todos começam saudáveis: \( \boldsymbol\pi_0=(1,0,0) \). Depois de 1 semana: \( \boldsymbol\pi_1=(0{,}90;\ 0{,}08;\ 0{,}02) \) (é a primeira linha de \( P \)). Depois de 2: \( \boldsymbol\pi_2=\boldsymbol\pi_1P=(0{,}836;\ 0{,}112;\ 0{,}052) \). Depois de 3: \( (0{,}791;\ 0{,}123;\ 0{,}086) \).</p></div>

<div class="viz" data-viz="markov" data-params='{"estados":["S","D","M"],"P":[[0.9,0.08,0.02],[0.3,0.5,0.2],[0.1,0,0.9]]}'></div>

<h3>O longo prazo: a distribuição estacionária</h3>
<p>Uma distribuição \( \boldsymbol\pi \) é <b>estacionária</b> se não muda ao multiplicar por \( P \): \( \boldsymbol\pi P=\boldsymbol\pi \), com \( \sum\pi_i=1 \). É o <b>autovetor à esquerda</b> de \( P \) de autovalor 1 (um autovetor de \( P^T \)), normalizado para somar 1. Como \( P \) tem linhas somando 1, o autovalor 1 sempre existe. Para uma cadeia em que todos os estados se comunicam e sem ciclos de período fixo, \( \boldsymbol\pi_n \) converge para ela, não importa o começo. No exemplo: \( \boldsymbol\pi=(25,4,13)/42\approx(0{,}595;\ 0{,}095;\ 0{,}310) \). O segundo autovalor (0,846) manda na velocidade da convergência: quanto mais perto de 1, mais lenta.</p>
<p>Mais detalhes e casos especiais (estados absorventes, períodos): <a href="#/probabilidade/11/11-5">cadeias de Markov: matriz e diagrama</a>, <a href="#/probabilidade/11/11-6">distribuições em n passos</a> e <a href="#/probabilidade/11/11-9">distribuição estacionária e limite</a>.</p>

<div class="atencao"><p><b>Pegadinha:</b> "o próximo estado depende só do atual" é uma <i>suposição</i>. Num paciente real, a história (quanto tempo está doente) costuma importar; então modelamos com mais estados ou outros modelos. E a distribuição estacionária descreve a <i>população</i> no longo prazo, não uma pessoa em particular.</p></div>

<h3>Agora em R</h3>
<p>Multiplicamos o vetor linha por \( P \) com <code>%*%</code>, calculamos \( P^n \) com um laço e achamos a estacionária com <code>eigen(t(P))</code>.</p>
<pre class="r">P &lt;- matrix(c(0.90, 0.08, 0.02,
              0.30, 0.50, 0.20,
              0.10, 0.00, 0.90), nrow = 3, byrow = TRUE,
            dimnames = list(de = c("S", "D", "M"), para = c("S", "D", "M")))
rowSums(P)                      # cada linha soma 1

pi0 &lt;- c(S = 1, D = 0, M = 0)   # todos começam saudáveis
pi1 &lt;- pi0 %*% P
pi2 &lt;- pi1 %*% P
round(pi1, 4)
round(pi2, 4)

potencia &lt;- function(P, n) {    # P^n por multiplicações sucessivas
  R &lt;- diag(nrow(P))
  for (i in seq_len(n)) R &lt;- R %*% P
  R
}
round(potencia(P, 50), 4)       # linhas quase iguais: o começo foi esquecido

e &lt;- eigen(t(P))                # autovetores à esquerda de P
v &lt;- Re(e$vectors[, 1])
round(v / sum(v), 4)            # distribuição estacionária
round(Re(e$values), 4)          # autovalores: o maior é 1</pre>
<p>O que observar: as linhas de \( P^{50} \) são praticamente iguais e coincidem com a estacionária (0,595; 0,095; 0,310); o maior autovalor é 1, e o segundo (0,846) explica a convergência lenta.</p>

<div class="quiz" data-correta="1">
  <p>Numa cadeia de Markov com matriz \( P \) (linhas somando 1), a distribuição estacionária \( \boldsymbol\pi \) satisfaz…</p>
  <ol><li>\( \boldsymbol\pi P=\boldsymbol\pi \), com \( \sum\pi_i=1 \)</li><li>\( P\boldsymbol\pi=0 \)</li><li>\( \boldsymbol\pi P=0 \)</li></ol>
  <div class="explica">Estacionária é a que não muda quando aplicamos um passo da cadeia. É o autovetor à esquerda de autovalor 1, normalizado para somar 1.</div>
</div>

<div class="sintese"><ul>
<li>\( P \): linhas somam 1; \( \boldsymbol\pi_{n+1}=\boldsymbol\pi_nP \) e \( \boldsymbol\pi_n=\boldsymbol\pi_0P^n \); \( (P^n)_{ij} \) = probabilidade em \( n \) passos.</li>
<li>Estacionária: \( \boldsymbol\pi P=\boldsymbol\pi \) = autovetor de \( P^T \) de autovalor 1, normalizado.</li>
<li>O segundo autovalor controla a velocidade de convergência. R: <code>%*%</code>, <code>eigen(t(P))</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-14',
      titulo: 'Para ir além: insumo-produto, decomposições e inversa generalizada',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Três ferramentas de matrizes que a aula apresenta e que valem um mapa rápido: o essencial de cada uma e para que serve. O objetivo aqui é você <b>reconhecer</b> quando precisar delas.</p>

<h3>1. Insumo-produto (Leontief)</h3>
<p><b>Problema:</b> para entregar uma demanda final \( \mathbf{d} \), quanto cada produto precisa ser <i>produzido</i>, contando o que é consumido como insumo dentro do próprio sistema? Seja \( M \) a matriz de insumos: \( m_{ij} \) = unidades de \( i \) necessárias para produzir 1 unidade de \( j \). A produção total \( \mathbf{n} \) deve cobrir o consumo interno mais a demanda:</p>
<div class="formula">\[ \mathbf{n}=M\mathbf{n}+\mathbf{d}\quad\Longrightarrow\quad \mathbf{n}=(I-M)^{-1}\mathbf{d}=(I+M+M^2+\cdots)\,\mathbf{d}. \]</div>
<p>É a mesma série de "todos os caminhos" da teia alimentar: cada termo \( M^k\mathbf{d} \) conta o consumo indireto de \( k \)-ésima ordem. Em ecologia, serve para fluxos de energia ou nutrientes entre níveis tróficos; em saúde e economia, para insumos de cadeias de produção.</p>
<div class="exemplo"><h4>Dois níveis de montagem</h4>
<p>1 unidade de A usa 2 de B e 1 de C; 1 de B usa 3 de C; C é matéria-prima. Para entregar \( \mathbf{d}=(10,0,0) \) unidades de A: precisamos de 10 A, \( 2\cdot10=20 \) B e \( 10\cdot1+20\cdot3=70 \) C.</p></div>

<h3>2. Decomposições (fatorações)</h3>
<table>
<tr><th>Decomposição</th><th>Forma</th><th>Para que serve</th></tr>
<tr><td><b>Espectral</b> (matriz simétrica)</td><td>\( A=Q\Lambda Q^T \) (\( \Lambda \): autovalores; \( Q \): autovetores ortonormais)</td><td>potências fáceis: \( A^k=Q\Lambda^kQ^T \); PCA (componentes principais da matriz de covariância)</td></tr>
<tr><td><b>Cholesky</b> (simétrica positiva definida)</td><td>\( A=R^TR \), \( R \) triangular</td><td>resolver sistemas rápido; gerar dados normais multivariados com covariância dada</td></tr>
<tr><td><b>Valores singulares (SVD)</b> (qualquer matriz)</td><td>\( A=U\Sigma V^T \)</td><td>compressão, redução de dimensão, posto numérico, base da inversa generalizada</td></tr>
</table>

<h3>3. Inversa generalizada (Moore-Penrose)</h3>
<p>A inversa comum exige matriz quadrada com \( \det\ne0 \). A <b>inversa generalizada</b> \( A^+ \) existe para <i>qualquer</i> matriz (inclusive retangular ou singular). A solução \( \mathbf{x}=A^+\mathbf{b} \) é a de mínimos quadrados e, se houver infinitas, a de <b>menor norma</b>. Quando \( A \) tem colunas independentes, \( A^+=(A^TA)^{-1}A^T \) (a fórmula da seção 10-5). Ex.: para \( x+y=2 \) (infinitas soluções), \( A^+\mathbf{b}=(1,1) \), a mais perto da origem.</p>

<div class="atencao"><p><b>Pegadinha:</b> "menor norma" é um critério de desempate matemático, não uma resposta biológica: entre infinitas soluções, a escolhida pode não ter sentido (por exemplo, valores negativos para quantidades). A inversa generalizada resolve a álgebra, não a interpretação.</p></div>

<h3>Agora em R</h3>
<p>Resumo de cada uma em poucas linhas (<code>MASS::ginv</code> é a inversa de Moore-Penrose).</p>
<pre class="r" data-pacotes="MASS"># 1) insumo-produto: n = (I - M)^(-1) d
M &lt;- matrix(c(0, 0, 0,
              2, 0, 0,
              1, 3, 0), nrow = 3, byrow = TRUE,
            dimnames = list(c("A", "B", "C"), c("A", "B", "C")))
d &lt;- c(A = 10, B = 0, C = 0)
n &lt;- solve(diag(3) - M, d)
n                                 # produção total: 10, 20, 70
M %*% n + d                       # confere: n = M n + d

# 2) decomposições de uma matriz simétrica
Q &lt;- matrix(c(2, 1, 1, 2), nrow = 2)
e &lt;- eigen(Q)
e$vectors %*% diag(e$values^3) %*% t(e$vectors)   # A^3 pela espectral
Q %*% Q %*% Q                                     # A^3 direto
crossprod(chol(Q))                                # R'R = Q (Cholesky)
svd(Q)$d                                          # valores singulares

# 3) inversa generalizada
MASS::ginv(matrix(c(1, 1), nrow = 1)) %*% 2       # x + y = 2: solução de menor norma
A3 &lt;- matrix(c(1, 1, 1, -1, 2, 1), nrow = 3, byrow = TRUE)
MASS::ginv(A3) %*% c(3, 1, 5)                     # mesmo resultado dos mínimos quadrados: (2, 1)</pre>
<p>O que observar: a produção total é (10, 20, 70) e confere com \( \mathbf{n}=M\mathbf{n}+\mathbf{d} \); \( A^3 \) sai igual pelas duas rotas (14 e 13); o Cholesky devolve \( A \) ao multiplicar \( R^TR \); a inversa generalizada dá (1, 1) e (2, 1).</p>

<div class="quiz" data-correta="3">
  <p>Qual ferramenta é apropriada para achar a solução de mínimos quadrados de \( A\mathbf{x}=\mathbf{b} \) quando \( A \) é retangular ou singular?</p>
  <ol><li>a inversa comum \( A^{-1} \)</li><li>a decomposição de Cholesky</li><li>a inversa generalizada \( A^+ \)</li></ol>
  <div class="explica">\( A^{-1} \) só existe para matriz quadrada invertível, e Cholesky exige matriz simétrica positiva definida. \( A^+ \) existe sempre e dá a solução de mínimos quadrados (de menor norma, se houver várias).</div>
</div>

<div class="sintese"><ul>
<li>Insumo-produto: \( \mathbf{n}=(I-M)^{-1}\mathbf{d} \) soma o consumo direto e indireto (série \( I+M+M^2+\cdots \)).</li>
<li>Decomposições: espectral (potências, PCA), Cholesky (covariâncias, simulação), SVD (compressão, posto).</li>
<li>Inversa generalizada \( A^+ \): mínimos quadrados para qualquer matriz, com desempate por menor norma. R: <code>solve</code>, <code>eigen</code>, <code>chol</code>, <code>svd</code>, <code>MASS::ginv</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-15',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; os de R no fim.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> \( A \) é \( 3\times2 \), \( B \) é \( 2\times4 \) e \( C \) é \( 4\times4 \). Quais produtos existem entre \( AB \), \( BA \), \( BC \), \( CB \), \( ABC \)? Dê o tamanho dos que existem.</p>
  <details><summary>Dica</summary><p>O número de colunas do primeiro tem que ser igual ao de linhas do segundo.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( AB \): \( 2=2 \), existe e é \( 3\times4 \). \( BA \): 4 colunas contra 3 linhas, não existe. \( BC \): \( 4=4 \), existe e é \( 2\times4 \). \( CB \): 4 colunas contra 2 linhas, não existe. \( ABC=(AB)C \): \( (3\times4)(4\times4) \), existe e é \( 3\times4 \).</p>
    <p><b>Resposta:</b> existem \( AB \) (3×4), \( BC \) (2×4) e \( ABC \) (3×4).</p>
  </details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Para \( A=\begin{pmatrix}4&2\\3&2\end{pmatrix} \), calcule \( \det A \) e \( A^{-1} \) e confira que \( AA^{-1}=I \).</p>
  <details><summary>Dica</summary><p>\( \det=ad-bc \); a inversa troca \( a \) e \( d \) de lugar e inverte o sinal de \( b \) e \( c \), dividindo pelo determinante.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( \det A=4\cdot2-2\cdot3=2 \). \( A^{-1}=\tfrac12\begin{pmatrix}2&-2\\-3&4\end{pmatrix}=\begin{pmatrix}1&-1\\-1{,}5&2\end{pmatrix} \).</p>
    <p>Conferindo: \( AA^{-1} \) tem (1,1): \( 4\cdot1+2\cdot(-1{,}5)=1 \); (1,2): \( 4\cdot(-1)+2\cdot2=0 \); (2,1): \( 3\cdot1+2\cdot(-1{,}5)=0 \); (2,2): \( 3\cdot(-1)+2\cdot2=1 \).</p>
    <p><b>Resposta:</b> \( \det=2 \) e \( A^{-1}=\begin{pmatrix}1&-1\\-1{,}5&2\end{pmatrix} \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Classifique cada sistema (consistente determinado, indeterminado ou inconsistente) e descreva a posição das retas: (a) \( x-y=1,\ x+y=5 \); (b) \( 3x+6y=9,\ x+2y=3 \); (c) \( x+2y=3,\ x+2y=5 \).</p>
  <details><summary>Dica</summary><p>Compare os coeficientes: equações proporcionais (com o termo constante também proporcional) dão a mesma reta.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) Somando: \( 2x=6 \Rightarrow x=3,\ y=2 \). Retas com inclinações diferentes: se cruzam em (3, 2). Determinado.</p>
    <p>(b) A primeira é \( 3\times \) a segunda (\( 3\cdot(x+2y)=3\cdot3 \)): mesma reta. Indeterminado, com infinitas soluções \( (3-2y,\,y) \).</p>
    <p>(c) Mesmo lado esquerdo, constantes diferentes: retas paralelas distintas. Inconsistente.</p>
    <p><b>Resposta:</b> (a) determinado; (b) indeterminado; (c) inconsistente.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Ajuste a reta de mínimos quadrados \( y=\beta_0+\beta_1x \) aos pontos \( (0,1) \), \( (1,3) \) e \( (2,4) \), usando as equações normais.</p>
  <details><summary>Dica</summary><p>Monte \( A \) com uma coluna de 1s e outra com os \( x \). Calcule \( A^TA \) e \( A^T\mathbf{y} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( A=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix} \), \( \mathbf{y}=(1,3,4)^T \). \( A^TA=\begin{pmatrix}3&3\\3&5\end{pmatrix} \), \( A^T\mathbf{y}=\begin{pmatrix}8\\11\end{pmatrix} \).</p>
    <p>\( \det(A^TA)=15-9=6 \), \( (A^TA)^{-1}=\tfrac16\begin{pmatrix}5&-3\\-3&3\end{pmatrix} \). Então \( \hat\beta_0=\tfrac{5\cdot8-3\cdot11}{6}=\tfrac76\approx1{,}167 \) e \( \hat\beta_1=\tfrac{-3\cdot8+3\cdot11}{6}=\tfrac96=1{,}5 \).</p>
    <p><b>Resposta:</b> \( \hat y\approx1{,}167+1{,}5\,x \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Balanceie a combustão do metano: \( a\,\mathrm{CH_4}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O} \). Monte o sistema homogêneo e resolva fixando \( a=1 \).</p>
  <details><summary>Dica</summary><p>Uma equação por elemento: C, H, O (reagentes menos produtos).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>C: \( a-c=0 \). H: \( 4a-2d=0 \). O: \( 2b-2c-d=0 \). Com \( a=1 \): \( c=1 \), \( d=2 \) e \( 2b=2+2=4\Rightarrow b=2 \).</p>
    <p><b>Resposta:</b> \( \mathrm{CH_4}+2\,\mathrm{O_2}\to\mathrm{CO_2}+2\,\mathrm{H_2O} \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Dados \( \mathbf{u}=(2,-1,2) \) e \( \mathbf{v}=(1,2,2) \): (a) calcule \( \mathbf{u}\cdot\mathbf{v} \), \( \lVert\mathbf{u}\rVert \), \( \lVert\mathbf{v}\rVert \); (b) o ângulo entre eles; (c) um vetor ortogonal a \( \mathbf{u} \) no plano \( (x,y) \).</p>
  <details><summary>Dica</summary><p>(b) \( \cos\theta=\mathbf{u}\cdot\mathbf{v}/(\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert) \). (c) procure \( (p,q,0) \) com \( 2p-q=0 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( \mathbf{u}\cdot\mathbf{v}=2-2+4=4 \); \( \lVert\mathbf{u}\rVert=\sqrt{4+1+4}=3 \); \( \lVert\mathbf{v}\rVert=\sqrt{1+4+4}=3 \).</p>
    <p>(b) \( \cos\theta=4/9\approx0{,}444 \), logo \( \theta\approx63{,}6^\circ \).</p>
    <p>(c) \( (p,q,0)\cdot(2,-1,2)=2p-q=0\Rightarrow q=2p \), por exemplo \( (1,2,0) \).</p>
    <p><b>Resposta:</b> 4, 3, 3; \( \theta\approx63{,}6^\circ \); \( (1,2,0) \) (qualquer múltiplo).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Encontre os autovalores e autovetores de \( A=\begin{pmatrix}4&1\\2&3\end{pmatrix} \) e confira com o traço e o determinante.</p>
  <details><summary>Dica</summary><p>\( \det(A-\lambda I)=(4-\lambda)(3-\lambda)-2 \). Depois resolva \( (A-\lambda I)\mathbf{v}=\mathbf{0} \) para cada \( \lambda \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( (4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2) \). Autovalores 5 e 2.</p>
    <p>\( \lambda=5 \): \( \begin{pmatrix}-1&1\\2&-2\end{pmatrix}\mathbf{v}=\mathbf{0} \Rightarrow \mathbf{v}=(1,1) \). \( \lambda=2 \): \( \begin{pmatrix}2&1\\2&1\end{pmatrix}\mathbf{v}=\mathbf{0}\Rightarrow\mathbf{v}=(1,-2) \).</p>
    <p>Conferência: soma = 7 = traço (\( 4+3 \)); produto = 10 = determinante (\( 12-2 \)).</p>
    <p><b>Resposta:</b> \( \lambda=5,\ \mathbf{v}=(1,1) \); \( \lambda=2,\ \mathbf{v}=(1,-2) \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>8.</b> Uma espécie tem duas classes (jovens e adultos). Cada adulto produz 2 jovens por ano; metade dos jovens sobrevive e vira adulto; os adultos morrem após reproduzir. A matriz é \( L=\begin{pmatrix}0&2\\0{,}5&0\end{pmatrix} \). (a) Ache os autovalores. (b) Interprete \( R_0 \) e \( \lambda \). (c) Qual a distribuição estável de idades?</p>
  <details><summary>Dica</summary><p>\( \det(L-\lambda I)=\lambda^2-2\cdot0{,}5 \). Para o autovetor de \( \lambda=1 \), resolva \( (L-I)\mathbf{v}=\mathbf{0} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( \det(L-\lambda I)=\lambda^2-1=0 \Rightarrow\lambda=\pm1 \).</p>
    <p>(b) \( R_0=f\cdot s=2\cdot0{,}5=1 \): cada indivíduo se substitui exatamente. \( \lambda=1 \) (dominante, de maior módulo, junto com -1): a população fica estável. O autovalor -1 representa uma oscilação de período 2 anos (alternância, que não decai).</p>
    <p>(c) \( (L-I)\mathbf{v}=\mathbf{0} \): \( -v_1+2v_2=0\Rightarrow\mathbf{v}=(2,1) \). Normalizando: 2/3 jovens e 1/3 adultos.</p>
    <p><b>Resposta:</b> \( \lambda=\pm1 \); \( R_0=1 \) (estável); 67% jovens e 33% adultos. (Como há dois autovalores de mesmo módulo, a convergência para essa distribuição só ocorre se começar exatamente nela; caso contrário a população alterna.)</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9.</b> Para \( z=-1+i\sqrt3 \): (a) ache \( |z| \) e \( \arg z \); (b) escreva \( z \) na forma polar e exponencial; (c) calcule \( z^3 \).</p>
  <details><summary>Dica</summary><p>(c) Elevar a uma potência: eleve o módulo e multiplique o ângulo pelo expoente.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( |z|=\sqrt{1+3}=2 \). Está no 2º quadrante, \( \tan\theta=-\sqrt3 \), então \( \arg z=120^\circ=2\pi/3 \).</p>
    <p>(b) \( z=2(\cos120^\circ+i\sin120^\circ)=2e^{i2\pi/3} \).</p>
    <p>(c) \( z^3=2^3e^{i\,3\cdot2\pi/3}=8e^{i2\pi}=8 \).</p>
    <p><b>Resposta:</b> \( |z|=2 \), \( \arg=120^\circ \); \( z=2e^{i2\pi/3} \); \( z^3=8 \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10.</b> Uma teia alimentar tem 4 espécies: Planta (P), Herbívoro (H), Inseto (I) e Carnívoro (C). Setas (presa → predador): P → H, P → I, H → C, I → C. (a) Escreva a matriz de adjacência (ordem P, H, I, C). (b) Calcule \( A^2 \) e interprete o elemento \( (P,C) \). (c) Quantas presas tem o carnívoro?</p>
  <details><summary>Dica</summary><p>\( (A^2)_{ij} \) conta caminhos de 2 passos de \( i \) a \( j \). Presas de uma espécie = soma da coluna dela.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( A=\begin{pmatrix}0&1&1&0\\0&0&0&1\\0&0&0&1\\0&0&0&0\end{pmatrix} \).</p>
    <p>(b) A única linha não nula de \( A^2 \) é a de P: \( (0,0,0,2) \). O elemento \( (P,C)=2 \): há 2 caminhos de dois passos de Planta a Carnívoro (P → H → C e P → I → C). Esses são os dois "canais" de energia.</p>
    <p>(c) Soma da coluna C: \( 0+1+1+0=2 \) presas (H e I).</p>
    <p><b>Resposta:</b> matriz acima; \( (A^2)_{PC}=2 \); 2 presas.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11.</b> Uma cadeia de Markov tem dois estados com \( P=\begin{pmatrix}0{,}7&0{,}3\\0{,}4&0{,}6\end{pmatrix} \). (a) Se começa no estado 1, qual a distribuição após 2 passos? (b) Ache a distribuição estacionária.</p>
  <details><summary>Dica</summary><p>(a) \( \boldsymbol\pi_2=(1,0)P^2 \). (b) resolva \( \boldsymbol\pi P=\boldsymbol\pi \) com \( \pi_1+\pi_2=1 \): a primeira coordenada dá \( 0{,}3\pi_1=0{,}4\pi_2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( \boldsymbol\pi_1=(0{,}7;\,0{,}3) \). \( \boldsymbol\pi_2=\boldsymbol\pi_1P=(0{,}7\cdot0{,}7+0{,}3\cdot0{,}4;\ 0{,}7\cdot0{,}3+0{,}3\cdot0{,}6)=(0{,}61;\ 0{,}39) \).</p>
    <p>(b) \( \pi_1P_{11}+\pi_2P_{21}=\pi_1 \Rightarrow 0{,}4\pi_2=0{,}3\pi_1\Rightarrow\pi_2=0{,}75\pi_1 \). Com \( \pi_1+\pi_2=1 \): \( 1{,}75\pi_1=1\Rightarrow\pi_1=4/7 \), \( \pi_2=3/7 \).</p>
    <p><b>Resposta:</b> \( (0{,}61;\,0{,}39) \) e \( (4/7,\,3/7)\approx(0{,}571;\,0{,}429) \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R)</b> Na matriz de Leslie das seções anteriores (\( f_2=1,\ f_3=2,\ s_2=0{,}8 \)), ache numericamente o valor de \( s_1 \) para o qual a população fica estável (\( \lambda=1 \)). Confira com a fórmula \( R_0=1 \).</p>
  <details><summary>Dica</summary><p>Escreva uma função <code>lam(s1)</code> que monta a matriz e devolve o autovalor dominante. Use <code>uniroot</code> em <code>lam(s1) - 1</code> no intervalo (0,1; 1).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>A raiz de \( \lambda(s_1)-1 \) é o valor procurado. Pela fórmula, \( R_0=s_1(f_2+f_3s_2)=s_1\cdot2{,}6=1\Rightarrow s_1=1/2{,}6\approx0{,}385 \). Usamos <code>max(Re(...))</code> sobre os autovalores porque o dominante é real e positivo.</p>
<pre class="r">lam &lt;- function(s1) {
  L &lt;- matrix(c(0,  1,   2,
                s1, 0,   0,
                0,  0.8, 0), nrow = 3, byrow = TRUE)
  max(Re(eigen(L)$values))        # autovalor dominante
}
lam(0.5)                           # 1.106: população cresce
raiz &lt;- uniroot(function(s) lam(s) - 1, interval = c(0.1, 1))$root
raiz
1 / (1 + 2 * 0.8)                  # fórmula R0 = 1
lam(raiz)                          # confere: 1</pre>
    <p><b>Resposta:</b> \( s_1\approx0{,}385 \): abaixo disso a população declina.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>13. (R)</b> Ajuste uma reta de calibração aos dados \( x=1,\dots,6 \), \( y=2{,}1;\ 3{,}9;\ 6{,}2;\ 7{,}8;\ 10{,}1;\ 12{,}2 \) pelas equações normais e com <code>lm</code>. Verifique que o vetor de resíduos é perpendicular às colunas de \( A \) e faça o gráfico.</p>
  <details><summary>Dica</summary><p>\( A \) = <code>cbind(1, x)</code>. Resolva <code>solve(t(A) %*% A, t(A) %*% y)</code>. Perpendicularidade: <code>crossprod(A, res)</code> deve dar quase zero.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>As equações normais e o <code>lm</code> dão os mesmos coeficientes (intercepto -0,02 e inclinação 2,02). O produto \( A^T\mathbf{r} \) é zero a menos de erro numérico, confirmando a ortogonalidade.</p>
<pre class="r">x &lt;- 1:6
y &lt;- c(2.1, 3.9, 6.2, 7.8, 10.1, 12.2)
A &lt;- cbind(1, x)
beta &lt;- solve(t(A) %*% A, t(A) %*% y)
beta
coef(lm(y ~ x))                    # igual

res &lt;- y - A %*% beta
round(crossprod(A, res), 10)       # ~ 0: resíduo perpendicular às colunas

plot(x, y, pch = 19, xlab = "concentração", ylab = "resposta")
abline(a = beta[1], b = beta[2], col = "blue")
segments(x, y, x, A %*% beta, lty = 2, col = "red")   # resíduos</pre>
    <p><b>Resposta:</b> reta \( \hat y=-0{,}02+2{,}02\,x \); resíduos ortogonais às colunas de \( A \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>14. (R)</b> Com a matriz de insumos \( M \) da seção 10-14 (1 A usa 2 B e 1 C; 1 B usa 3 C), calcule a produção total para a demanda final \( \mathbf{d}=(5,2,0) \) com \( (I-M)^{-1}\mathbf{d} \). Confira somando a série \( \mathbf{d}+M\mathbf{d}+M^2\mathbf{d} \).</p>
  <details><summary>Dica</summary><p>\( M^3=0 \), então a série termina em \( M^2\mathbf{d} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Os dois cálculos devem coincidir porque, nesta cadeia sem ciclos, a série é finita e \( (I-M)^{-1}=I+M+M^2 \). À mão: A = 5; B = \( 2+2\cdot5=12 \); C = \( 0+1\cdot5+3\cdot12=41 \).</p>
<pre class="r">M &lt;- matrix(c(0, 0, 0,
              2, 0, 0,
              1, 3, 0), nrow = 3, byrow = TRUE)
d &lt;- c(5, 2, 0)
solve(diag(3) - M, d)                       # (I - M)^(-1) d

M2 &lt;- M %*% M
d + M %*% d + M2 %*% d                       # série d + M d + M^2 d
sum(M2 %*% M)                                # M^3 = 0</pre>
    <p><b>Resposta:</b> produção total (5, 12, 41) pelos dois caminhos.</p>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '10-16',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206617',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>Matriz \( m\times n \)</td><td>\( a_{ij} \): linha \( i \), coluna \( j \)</td><td><code>matrix(..., byrow = TRUE)</code>, <code>A[i, j]</code>, <code>dim</code></td></tr>
<tr><td>Soma, escalar, transposta</td><td>elemento a elemento; \( (A^T)_{ij}=a_{ji} \)</td><td><code>A + B</code>, <code>c * A</code>, <code>t(A)</code></td></tr>
<tr><td>Produto</td><td>\( (AB)_{ij}=\sum_k a_{ik}b_{kj} \); \( AB\ne BA \)</td><td><code>A %*% B</code> (<code>*</code> é elemento a elemento)</td></tr>
<tr><td>Identidade, inversa</td><td>\( AI=A \); \( AA^{-1}=I \) se \( \det A\ne0 \)</td><td><code>diag(n)</code>, <code>solve(A)</code></td></tr>
<tr><td>Determinante</td><td>2×2: \( ad-bc \); área do paralelogramo</td><td><code>det(A)</code></td></tr>
<tr><td>Sistema \( A\mathbf{x}=\mathbf{b} \)</td><td>posto(\( A \)) vs posto([A|b]): inconsistente / determinado / indeterminado</td><td><code>solve(A, b)</code>, <code>qr(A)$rank</code></td></tr>
<tr><td>Geometria</td><td>2D: retas (cruzam, coincidem, paralelas); 3D: planos</td><td>(figuras)</td></tr>
<tr><td>Mínimos quadrados</td><td>\( A^TA\hat{\mathbf{x}}=A^T\mathbf{b} \); resíduo perpendicular a \( A \)</td><td><code>solve(t(A) %*% A, t(A) %*% y)</code>, <code>lm</code>, <code>qr.solve</code></td></tr>
<tr><td>Homogêneo \( A\mathbf{x}=\mathbf{0} \)</td><td>não trivial se posto \( \lt n \); balancear reações</td><td><code>MASS::Null(t(A))</code>, <code>solve(A[, -1], -A[, 1])</code></td></tr>
<tr><td>Vetores</td><td>\( \mathbf{u}\cdot\mathbf{v}=\sum u_iv_i \); \( \lVert\mathbf{u}\rVert=\sqrt{\mathbf{u}\cdot\mathbf{u}} \); \( \cos\theta=\frac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert} \)</td><td><code>sum(u*v)</code>, <code>sqrt(sum(u^2))</code>, <code>acos</code></td></tr>
<tr><td>Autovalor / autovetor</td><td>\( A\mathbf{v}=\lambda\mathbf{v} \); \( \det(A-\lambda I)=0 \); soma = traço, produto = det</td><td><code>eigen(A)</code></td></tr>
<tr><td>Matriz de Leslie</td><td>\( \mathbf{n}_{t+1}=L\mathbf{n}_t \); \( \lambda \) dominante = crescimento; \( \lambda\gt1\iff R_0\gt1 \)</td><td><code>eigen(L)</code>, laço com <code>%*%</code></td></tr>
<tr><td>Complexos</td><td>\( z=a+bi=re^{i\theta} \); \( e^{i\theta}=\cos\theta+i\sin\theta \); produto soma ângulos</td><td><code>complex</code>, <code>Mod</code>, <code>Arg</code>, <code>Conj</code>, <code>polyroot</code></td></tr>
<tr><td>Oscilações</td><td>autovalores \( a\pm i\omega \): amplitude \( e^{at} \), período \( 2\pi/\omega \)</td><td><code>eigen(M)$values</code>, <code>Re</code>, <code>Im</code></td></tr>
<tr><td>Redes e grafos</td><td>\( a_{ij}=1 \) se há aresta \( i\to j \); \( (A^k)_{ij} \) = caminhos de \( k \) passos; \( (I-A)^{-1} \) = todos os caminhos</td><td><code>A[arestas] &lt;- 1</code>, <code>%*%</code>, <code>rowSums</code></td></tr>
<tr><td>Cadeia de Markov</td><td>linhas de \( P \) somam 1; \( \boldsymbol\pi_n=\boldsymbol\pi_0P^n \); estacionária \( \boldsymbol\pi P=\boldsymbol\pi \)</td><td><code>pi0 %*% P</code>, <code>eigen(t(P))</code></td></tr>
<tr><td>Insumo-produto</td><td>\( \mathbf{n}=(I-M)^{-1}\mathbf{d} \)</td><td><code>solve(diag(n) - M, d)</code></td></tr>
<tr><td>Decomposições</td><td>espectral \( Q\Lambda Q^T \); Cholesky \( R^TR \); SVD \( U\Sigma V^T \)</td><td><code>eigen</code>, <code>chol</code>, <code>svd</code></td></tr>
<tr><td>Inversa generalizada</td><td>\( A^+ \): mínimos quadrados de menor norma</td><td><code>MASS::ginv(A)</code></td></tr>
</table>

<div class="ideia"><p><b>Fio condutor:</b> uma matriz transforma vetores; sistemas lineares perguntam "qual vetor foi transformado em \( \mathbf{b} \)?"; autovetores são as direções que a matriz só estica; e quando a matriz gira, aparecem autovalores complexos e, com eles, oscilações. Para o papel dessas ideias em estatística, veja a regressão no curso de <a href="#/probabilidade/8/8-16">Probabilidade</a>.</p></div>

<div class="sintese"><ul>
<li>Produto de matrizes não comuta; inversa existe se \( \det\ne0 \); posto classifica sistemas.</li>
<li>Mais equações que incógnitas com ruído: mínimos quadrados via equações normais.</li>
<li>Autovalor dominante governa o longo prazo (Leslie); autovalores complexos produzem oscilações.</li>
</ul></div>
`,
    },
  ],
});
