registrarCapitulo('biomatematica', {
  n: 1,
  titulo: 'Número real e medidas',
  objetivos: [
    'Classificar os números (naturais, inteiros, racionais, irracionais, reais) e localizá-los na reta',
    'Reconhecer a escala de medida de uma variável (Stevens e Sarle) e saber que operações ela permite',
    'Usar porcentagens, crescimento composto e médias sem cair nas armadilhas clássicas',
    'Trabalhar com unidades do SI, prefixos, análise dimensional e conversões',
    'Tratar números aproximados: algarismos significativos e arredondamento',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '1-1',
      titulo: 'Os números e a reta real',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Você contou 23 ovos num ninho. Pesou a ave adulta: 41,7 g. Calculou a razão entre a largura e o comprimento da asa. Os três resultados são "números", mas não são o mesmo <i>tipo</i> de número. Saber qual é qual evita erros de modelagem e até de programação.</p>

<div class="ideia"><p><b>Ideia central:</b> os números reais (\( \mathbb{R} \)) englobam todos os outros tipos. Cada tipo nasce de uma necessidade: contar, subtrair, repartir e, por fim, medir distâncias que nenhuma fração consegue expressar.</p></div>

<h3>A família dos números</h3>
<table>
<tr><th>Conjunto</th><th>O que é</th><th>Exemplo biológico</th></tr>
<tr><td>Naturais \( \mathbb{N} \)</td><td>\( \{0,1,2,3,\dots\} \) (alguns autores começam no 1; \( \mathbb{N}^{*} \) = sem o zero)</td><td>23 ovos; 4 alelos</td></tr>
<tr><td>Inteiros \( \mathbb{Z} \)</td><td>naturais e seus opostos: \( \{\dots,-2,-1,0,1,2,\dots\} \)</td><td>variação populacional de \( -5 \) indivíduos</td></tr>
<tr><td>Racionais \( \mathbb{Q} \)</td><td>razões \( a/b \) de inteiros, com \( b\neq 0 \). Decimal finito ou periódico</td><td>razão sexual 3/7; 0,35; 0,333…</td></tr>
<tr><td>Irracionais</td><td>não são razão de inteiros; decimal infinito e <i>não</i> periódico</td><td>\( \sqrt{2} \), \( \pi \), \( e \)</td></tr>
<tr><td>Reais \( \mathbb{R} \)</td><td>racionais e irracionais juntos</td><td>qualquer ponto da reta</td></tr>
</table>

<figure class="diagrama">
<svg viewBox="0 0 460 232" width="460" style="max-width:100%">
  <ellipse cx="230" cy="116" rx="215" ry="106" style="fill:var(--c2);fill-opacity:.12;stroke:var(--c2);stroke-width:1.5"/>
  <ellipse cx="230" cy="116" rx="170" ry="85" style="fill:var(--c1);fill-opacity:.14;stroke:var(--c1);stroke-width:1.5"/>
  <ellipse cx="230" cy="116" rx="125" ry="64" style="fill:var(--c3);fill-opacity:.16;stroke:var(--c3);stroke-width:1.5"/>
  <ellipse cx="230" cy="116" rx="80" ry="42" style="fill:var(--c4);fill-opacity:.2;stroke:var(--c4);stroke-width:1.5"/>
  <g style="fill:currentColor;font-size:12px;text-anchor:middle">
    <text x="230" y="22" style="font-weight:700">ℝ  reais</text>
    <text x="230" y="44" style="font-weight:700">ℚ  racionais</text>
    <text x="230" y="66" style="font-weight:700">ℤ  inteiros</text>
    <text x="230" y="112" style="font-weight:700">ℕ  naturais</text>
    <text x="230" y="130" style="font-size:11px">0, 1, 2, 3…</text>
    <text x="37" y="104" style="font-size:11px">√2</text>
    <text x="37" y="120" style="font-size:11px">π</text>
    <text x="37" y="136" style="font-size:11px">e</text>
    <text x="82" y="112" style="font-size:11px">1/3</text>
    <text x="82" y="128" style="font-size:11px">−0,35</text>
    <text x="127" y="120" style="font-size:11px">−3</text>
    <text x="127" y="136" style="font-size:11px">−1</text>
  </g>
  <text x="37" y="86" style="fill:var(--c2);font-size:10px;text-anchor:middle">irracionais</text>
</svg>
<figcaption>Conjuntos aninhados: \( \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R} \). A faixa externa (fora de ℚ) é a dos irracionais.</figcaption>
</figure>

<h3>A reta real</h3>
<p>Escolha uma origem (o 0), uma unidade e um sentido: cada número real ocupa exatamente um ponto da reta, e cada ponto da reta é um número real. Os racionais estão por toda parte, mas há "buracos" entre eles que só os irracionais preenchem.</p>

<figure class="diagrama">
<svg viewBox="0 0 640 110" width="640" style="max-width:100%">
  <line x1="40" y1="60" x2="620" y2="60" style="stroke:currentColor;stroke-width:1.5"/>
  <polygon points="620,60 610,55 610,65" style="fill:currentColor"/>
  <g style="stroke:currentColor"><line x1="60" y1="55" x2="60" y2="65"/><line x1="135" y1="55" x2="135" y2="65"/><line x1="210" y1="55" x2="210" y2="65"/><line x1="285" y1="55" x2="285" y2="65"/><line x1="360" y1="55" x2="360" y2="65"/><line x1="435" y1="55" x2="435" y2="65"/><line x1="510" y1="55" x2="510" y2="65"/><line x1="585" y1="55" x2="585" y2="65"/></g>
  <g style="fill:currentColor;font-size:11px;text-anchor:middle"><text x="60" y="80">−3</text><text x="135" y="80">−2</text><text x="210" y="80">−1</text><text x="285" y="80">0</text><text x="360" y="80">1</text><text x="435" y="80">2</text><text x="510" y="80">3</text><text x="585" y="80">4</text></g>
  <circle cx="247.5" cy="60" r="5" style="fill:var(--c1)"/><text x="247.5" y="98" style="fill:var(--c1);font-size:11px;text-anchor:middle">−1/2</text>
  <circle cx="322.5" cy="60" r="5" style="fill:var(--c1)"/><text x="322.5" y="98" style="fill:var(--c1);font-size:11px;text-anchor:middle">1/2</text>
  <circle cx="391" cy="60" r="5" style="fill:var(--c2)"/><text x="391" y="40" style="fill:var(--c2);font-size:11px;text-anchor:middle">√2 ≈ 1,414</text>
  <circle cx="489" cy="60" r="5" style="fill:var(--c2)"/><text x="489" y="40" style="fill:var(--c2);font-size:11px;text-anchor:middle">e ≈ 2,718</text>
  <circle cx="521" cy="60" r="5" style="fill:var(--c2)"/><text x="548" y="98" style="fill:var(--c2);font-size:11px;text-anchor:middle">π ≈ 3,142</text>
</svg>
<figcaption>Racionais (azul) e irracionais (outra cor) convivem na mesma reta.</figcaption>
</figure>

<div class="atencao"><p><b>Detalhe de rigor:</b> toda medida feita com instrumento é um decimal finito, ou seja, um número racional. Os irracionais (\( \sqrt{2} \), \( \pi \)) vivem nos <i>modelos</i> matemáticos, não nas leituras do instrumento. Isso importa quando falarmos de algarismos significativos (seção 1-12).</p></div>

<h3>Intervalos</h3>
<p>Subconjuntos da reta aparecem o tempo todo ("concentração entre 2 e 8 mg/L"). \( [a,b] \) inclui as pontas; \( (a,b) \) não inclui; \( [a,b) \) inclui só \( a \); \( [a,+\infty) \) vai até o infinito (que não é número: o parêntese ao lado dele é sempre aberto).</p>

<h3>Agora em R</h3>
<p>O computador guarda números em binário, com cerca de 15 a 16 algarismos significativos. Por isso, até alguns decimais "simples" são aproximados.</p>
<pre class="r"># tipos: inteiro (L) e numérico (ponto flutuante)
class(5L)
class(5)
typeof(1:3)            # sequências de inteiros são do tipo integer
is.integer(5)          # 5 sem L é numérico, não inteiro
sqrt(2)^2 == 2         # em tese verdadeiro; no computador, não
isTRUE(all.equal(sqrt(2)^2, 2))   # compara com tolerância
0.1 + 0.2 == 0.3
format(0.1 + 0.2, digits = 17)    # mostra o resíduo escondido</pre>
<p>Observe que <code>sqrt(2)^2 == 2</code> e <code>0.1 + 0.2 == 0.3</code> dão <code>FALSE</code>: o erro de representação é minúsculo (da ordem de \( 10^{-16} \)), mas basta para quebrar um teste de igualdade exata. Use <code>all.equal()</code>.</p>

<div class="quiz" data-correta="3">
  <p>Qual destes números é irracional?</p>
  <ol><li>\( 0{,}333\ldots \)</li><li>\( \sqrt{16} \)</li><li>\( \sqrt{3} \)</li><li>\( 7/2 \)</li></ol>
  <div class="explica">0,333… = 1/3 (racional, decimal periódico), \( \sqrt{16}=4 \) (natural) e 7/2 = 3,5. Já \( \sqrt{3}=1{,}732\ldots \) tem expansão infinita e não periódica: é irracional.</div>
</div>

<div class="sintese"><ul>
<li>\( \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R} \); os irracionais completam a reta.</li>
<li>Medidas de instrumento são sempre racionais; irracionais pertencem ao modelo.</li>
<li>No computador, nunca compare decimais com <code>==</code>: use <code>all.equal()</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-2',
      titulo: 'Álgebra sem armadilhas',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Dois estudantes resolvem \( x^2 = 3x \). O primeiro divide os dois lados por \( x \) e conclui \( x=3 \). O segundo acha \( x=0 \) ou \( x=3 \). Quem está certo? O segundo, e a razão é uma das regras mais importantes da álgebra.</p>

<div class="ideia"><p><b>Ideia central:</b> toda manipulação algébrica pressupõe condições. Dividir por uma expressão só vale se ela for diferente de zero; multiplicar uma desigualdade por um número negativo inverte o sentido.</p></div>

<h3>Regra 1: nunca divida por zero</h3>
<p>Se \( 3/0 \) fosse um número \( c \), então \( 3 = 0\cdot c = 0 \), o que é absurdo. Logo \( 3/0 \) não existe. Também <b>não</b> escreva \( 3/0=\infty \): \( \infty \) não é número, e com o mesmo argumento \( 3/0=-\infty \) também "valeria".</p>

<h3>Regra 2: ao dividir, você pode perder soluções</h3>
<p>Dividir \( x^2=3x \) por \( x \) supõe \( x\neq0 \) e joga fora a solução \( x=0 \). O caminho seguro é fatorar:</p>
\[ x^2=3x \;\Rightarrow\; x^2-3x=0 \;\Rightarrow\; x(x-3)=0 \;\Rightarrow\; x=0 \ \text{ou}\ x=3. \]
<p>Um produto é zero só se algum fator for zero. É esse fato que sustenta quase toda resolução de equação polinomial.</p>

<h3>Regra 3: parênteses mudam tudo</h3>
<p>Em biologia, \( p \) é muitas vezes uma taxa em porcentagem, e o fator de crescimento é \( 1+p/100 \). Compare, para \( p=20 \):</p>
<table>
<tr><th>Expressão</th><th>Valor com \( p=20 \)</th><th>Equivale a \( 1+p/100 \)?</th></tr>
<tr><td>\( 1+\dfrac{p}{100} \)</td><td>1,2</td><td>é ela mesma</td></tr>
<tr><td>\( \dfrac{p}{100}+1 \)</td><td>1,2</td><td>sim (comutativa da soma)</td></tr>
<tr><td>\( \dfrac{1+p}{100} \)</td><td>0,21</td><td>não</td></tr>
<tr><td>\( \dfrac{p}{100+1} \)</td><td>0,198</td><td>não</td></tr>
</table>

<h3>Valor absoluto</h3>
<p>\( |x| \) é a <b>distância</b> de \( x \) até o zero: \( |x|=x \) se \( x\ge0 \) e \( |x|=-x \) se \( x\lt0 \). De modo geral, \( |x-a| \) é a distância entre \( x \) e \( a \). Atenção: \( \sqrt{x^2}=|x| \), e não \( x \).</p>

<div class="exemplo"><h4>Incubadora a 37 ± 0,5 °C</h4>
<p>"A temperatura \( T \) deve ficar a no máximo 0,5 °C de 37 °C" se escreve \( |T-37|\le0{,}5 \), isto é, \( 36{,}5\le T\le37{,}5 \). Na reta, é o segmento abaixo.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 560 90" width="560" style="max-width:100%">
  <line x1="30" y1="50" x2="530" y2="50" style="stroke:currentColor"/>
  <line x1="190" y1="50" x2="370" y2="50" style="stroke:var(--c2);stroke-width:7"/>
  <circle cx="190" cy="50" r="6" style="fill:var(--c2)"/><circle cx="370" cy="50" r="6" style="fill:var(--c2)"/>
  <circle cx="280" cy="50" r="3" style="fill:currentColor"/>
  <g style="fill:currentColor;font-size:11px;text-anchor:middle"><text x="190" y="76">36,5</text><text x="280" y="76">37</text><text x="370" y="76">37,5</text><text x="280" y="30" style="fill:var(--c2)">|T − 37| ≤ 0,5</text></g>
</svg>
<figcaption>Valor absoluto como distância: pontos a no máximo 0,5 de 37.</figcaption>
</figure>

<h3>Desigualdades: as três regras</h3>
<ol>
<li>Somar (ou subtrair) o mesmo número dos dois lados mantém o sentido.</li>
<li>Multiplicar ou dividir por número <b>positivo</b> mantém o sentido.</li>
<li>Multiplicar ou dividir por número <b>negativo</b> <b>inverte</b> o sentido.</li>
</ol>
<div class="exemplo"><h4>Resolvendo duas desigualdades</h4>
<p>(a) \( 3-2x>7 \): subtraímos 3, \( -2x>4 \); dividimos por \( -2 \) e invertemos, \( x\lt-2 \).</p>
<p>(b) \( x^2\lt2 \): equivale a \( |x|\lt\sqrt2 \), isto é, \( -\sqrt2\lt x\lt\sqrt2 \) (e não só \( x\lt\sqrt2 \)).</p></div>

<h3>Agora em R</h3>
<p>Vamos testar a Regra 2: onde estão as raízes de \( x^2=px \) com \( p=2 \)? <code>polyroot()</code> recebe os coeficientes em ordem <i>crescente</i> de potência.</p>
<pre class="r">p &lt;- 2
raizes &lt;- polyroot(c(0, -p, 1))   # 0 - p*x + 1*x^2 = 0
Re(raizes)                        # parte real das raízes
x &lt;- seq(-2, 2, by = 0.5)
x[x^2 &lt; 2]                       # quais x satisfazem x^2 &lt; 2?
abs(x - 0.5) &lt;= 1                # teste lógico para |x - 0,5| &lt;= 1</pre>
<p>As raízes saem 0 e 2 (a raiz 0 teria sumido se dividíssemos por \( x \)). O vetor lógico mostra <code>TRUE</code> exatamente onde a distância até 0,5 é no máximo 1, ou seja, para \( x\in[-0{,}5;\,1{,}5] \).</p>

<div class="quiz" data-correta="2">
  <p>A desigualdade \( -3x\le 12 \) tem solução:</p>
  <ol><li>\( x\le -4 \)</li><li>\( x\ge -4 \)</li><li>\( x\ge 4 \)</li></ol>
  <div class="explica">Dividindo por \( -3 \) (negativo), o sentido inverte: \( x\ge -4 \).</div>
</div>

<div class="sintese"><ul>
<li>Dividir exige "diferente de zero"; para não perder raízes, fatore.</li>
<li>\( |x-a| \) é distância; \( \sqrt{x^2}=|x| \).</li>
<li>Multiplicar desigualdade por número negativo inverte o sentido.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-3',
      titulo: 'Escalas de medida: nominal, ordinal, intervalar e razão',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Um prontuário traz: grupo sanguíneo (A, B, AB, O), estágio do tumor (I a IV), temperatura em °C e massa em kg. Todos viram colunas de uma planilha, mas você pode calcular uma <i>média</i> do grupo sanguíneo? E dizer que 40 °C é "o dobro" de 20 °C? A resposta depende da <b>escala de medida</b> da variável.</p>

<div class="ideia"><p><b>Ideia central:</b> o número que você atribui a um objeto só carrega as propriedades que a escala preserva. As operações matemáticas válidas dependem delas (Stevens, 1946).</p></div>

<h3>Os quatro níveis clássicos</h3>
<figure class="diagrama">
<svg viewBox="0 0 600 220" width="600" style="max-width:100%">
  <g style="font-size:12px">
    <rect x="10" y="150" width="135" height="60" rx="6" style="fill:var(--c1);fill-opacity:.25;stroke:var(--c1)"/>
    <rect x="160" y="110" width="135" height="100" rx="6" style="fill:var(--c2);fill-opacity:.25;stroke:var(--c2)"/>
    <rect x="310" y="70" width="135" height="140" rx="6" style="fill:var(--c3);fill-opacity:.25;stroke:var(--c3)"/>
    <rect x="460" y="30" width="130" height="180" rx="6" style="fill:var(--c4);fill-opacity:.25;stroke:var(--c4)"/>
    <g style="fill:currentColor;text-anchor:middle">
      <text x="77" y="172" style="font-weight:700">nominal</text><text x="77" y="190" style="font-size:11px">= ou ≠</text>
      <text x="227" y="132" style="font-weight:700">ordinal</text><text x="227" y="150" style="font-size:11px">+ ordem (&lt;, &gt;)</text><text x="227" y="168" style="font-size:11px">sem distâncias</text>
      <text x="377" y="92" style="font-weight:700">intervalar</text><text x="377" y="110" style="font-size:11px">+ diferenças têm</text><text x="377" y="126" style="font-size:11px">sentido; zero</text><text x="377" y="142" style="font-size:11px">arbitrário</text>
      <text x="525" y="52" style="font-weight:700">razão</text><text x="525" y="70" style="font-size:11px">+ zero absoluto:</text><text x="525" y="86" style="font-size:11px">razões e</text><text x="525" y="102" style="font-size:11px">porcentagens</text>
    </g>
  </g>
</svg>
<figcaption>Cada degrau acrescenta uma propriedade aos números e herda as anteriores.</figcaption>
</figure>

<table>
<tr><th>Escala</th><th>O que os números dizem</th><th>Exemplos biológicos</th><th>Resumo adequado</th></tr>
<tr><td><b>Nominal</b> (nomen = nome)</td><td>só categoria: iguais ou diferentes</td><td>espécie, grupo sanguíneo, comportamento (ativo, alerta, agressivo)</td><td>contagens, moda</td></tr>
<tr><td><b>Ordinal</b> (ordo = ordem)</td><td>ordem, mas não o tamanho do passo</td><td>estágio tumoral, grau de insuficiência renal (0 a 3), dureza de Mohs</td><td>mediana, quantis</td></tr>
<tr><td><b>Intervalar</b></td><td>diferenças têm significado; zero é convenção</td><td>temperatura em °C, data do calendário, altitude</td><td>média, desvio-padrão</td></tr>
<tr><td><b>Razão</b> (<i>ratio</i>)</td><td>zero real: razões e porcentagens têm sentido</td><td>massa, comprimento, volume, concentração, temperatura em K</td><td>tudo, inclusive média geométrica e coeficiente de variação</td></tr>
</table>

<div class="exemplo"><h4>Por que "0, 1, 2, 3" ordinal não é intervalar</h4>
<p>Um clínico classifica insuficiência renal em 0 (ausente), 1 (leve), 2 (moderada), 3 (grave). A diferença numérica entre categorias vizinhas é sempre 1, mas nada garante que passar de leve a moderada seja "igual" a passar de moderada a grave. Calcular média de escores ordinais exige cuidado: é uma convenção, não uma propriedade da medida.</p></div>

<div class="atencao"><p><b>Pegadinha: temperatura.</b> 20 °C não é "o dobro mais quente" que 10 °C: o zero Celsius é arbitrário (congelamento da água). Em kelvin, 293,15 K / 283,15 K ≈ 1,035, ou seja, só 3,5% maior. A escala Kelvin tem zero absoluto, então é de razão. Da mesma forma, <i>altura</i> de um animal é razão, mas <i>altitude</i> de um local é intervalar (a menos que se fixe o nível do mar como zero natural).</p></div>

<h3>Agora em R</h3>
<p>O R distingue variável nominal (<code>factor</code>) de ordinal (<code>factor</code> com <code>ordered = TRUE</code>). Assim ele só deixa comparar o que faz sentido comparar.</p>
<pre class="r">estagio &lt;- factor(c("I", "III", "II", "I", "IV"),
                  levels = c("I", "II", "III", "IV"), ordered = TRUE)
estagio &lt; "III"              # comparação só faz sentido na ordinal
table(estagio)                # contagens (válidas em qualquer nível)
grupo &lt;- factor(c("A", "O", "O", "B", "A"))   # nominal
levels(grupo)
# temperatura: ratios dependem de onde o zero está
temp_C &lt;- c(10, 20)
temp_K &lt;- temp_C + 273.15
temp_C[2] / temp_C[1]         # 2: "dobro" ilusório
temp_K[2] / temp_K[1]         # 1.035: razão com zero real</pre>
<p>Observe: a mesma pergunta ("quantas vezes maior?") dá 2 em °C e 1,035 em K. Só o resultado em kelvin tem significado físico.</p>

<div class="quiz" data-correta="2">
  <p>"A população de gafanhotos aumentou 40%". Em que escala essa afirmação faz sentido?</p>
  <ol><li>Nominal</li><li>Razão (contagem ou densidade, com zero real)</li><li>Intervalar, como o °C</li></ol>
  <div class="explica">Porcentagem compara quantidade com quantidade e exige zero absoluto: escala de razão (aqui, uma contagem).</div>
</div>

<div class="sintese"><ul>
<li>Nominal → ordinal → intervalar → razão: cada nível acrescenta uma propriedade.</li>
<li>Média pede escala intervalar ou de razão; porcentagem e razão pedem escala de razão.</li>
<li>No R: <code>factor()</code> para nominal, <code>ordered = TRUE</code> para ordinal.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-4',
      titulo: 'Classificação de Sarle e a escala absoluta',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Mudar a unidade de uma medida (°C para °F, kg para libras) muda os números, mas não a informação. Quais mudanças são "permitidas" para cada escala? A resposta organiza as escalas com mais precisão do que os quatro níveis clássicos, e é a classificação de Sarle (1997).</p>

<div class="ideia"><p><b>Ideia central:</b> cada escala é definida pelas <b>transformações permitidas</b>: as que deixam intacta a informação que a escala carrega. Quanto mais estreita a família de transformações, mais informação a escala contém.</p></div>

<table>
<tr><th>Nível</th><th>Os números preservam…</th><th>Transformação permitida</th><th>Exemplos</th></tr>
<tr><td>Nominal</td><td>só a igualdade</td><td>qualquer troca um-para-um (muitos-para-um perde informação)</td><td>numeração de camisas; códigos de espécie</td></tr>
<tr><td>Ordinal</td><td>a ordem</td><td>qualquer função estritamente crescente</td><td>escala de Mohs; notas A, B, C; estágio tumoral</td></tr>
<tr><td>Intervalar</td><td>ordem e razão entre <i>diferenças</i></td><td>afim: \( t(m)=c\,m+d \), \( c\gt0 \)</td><td>°C e °F; data do calendário</td></tr>
<tr><td>Log-intervalar</td><td>ordem e <i>razões</i> entre valores</td><td>potência: \( t(m)=c\,m^{d} \)</td><td>densidade (massa/volume); consumo em mpg</td></tr>
<tr><td>Razão</td><td>diferenças e razões</td><td>proporcional: \( t(m)=c\,m \) (muda a unidade, não o zero)</td><td>comprimento, massa, duração, K</td></tr>
<tr><td>Absoluta</td><td>tudo: não há unidade a escolher</td><td>apenas a identidade, \( t(m)=m \)</td><td>contagens (número de filhotes), probabilidade</td></tr>
</table>

<h3>Por que a escala absoluta é especial</h3>
<p>Massa pode ser dada em g, kg ou libras: a unidade é escolha sua. Já "3 filhotes" é 3 filhotes, em qualquer lugar: não existe unidade alternativa. A contagem é a única medida em que o número já é a quantidade. Variáveis que nascem de contagem (visitas de polinizadores por hora, mortes por mês, mutações por célula) são <b>discretas por natureza</b> e costumam ser modeladas pela distribuição de Poisson.</p>

<h3>Veja a transformação afim em ação</h3>
<p>Converter °C em °F é a transformação \( t(m)=1{,}8\,m+32 \). Mexa em \( c \) e \( d \): a reta nunca inverte a ordem (\( c>0 \)), e a razão entre diferenças fica igual, mas a razão entre valores não.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"c*x+d","params":{"c":[0.2,3,0.1,1.8],"d":[0,60,1,32]},"x":[0,40],"xl":"temperatura em °C","yl":"t(m) em °F","rotulos":["t(m) = c·m + d"],"info":"Com c = 1,8 e d = 32 a conversão é °C → °F."}'></div>

<div class="exemplo"><h4>Conferindo numericamente</h4>
<p>Com 10, 20, 30 e 40 °C: a razão entre as diferenças \( (30-20)/(20-10) \) vale 1 em °C. Em °F os valores são 50, 68, 86 e 104, e \( (86-68)/(68-50)=1 \) também: preservada. Já a razão entre valores muda: \( 20/10=2 \), mas \( 68/50=1{,}36 \).</p></div>

<h3>Agora em R</h3>
<p>Para a escala absoluta, vamos simular quantas visitas de polinizadores um canteiro recebe por hora, em 12 horas, quando a taxa média é 6 visitas/h.</p>
<pre class="r">C &lt;- c(10, 20, 30, 40)
Fh &lt;- 1.8 * C + 32                       # transformação afim
(C[3] - C[2]) / (C[2] - C[1])             # razão entre diferenças em °C
(Fh[3] - Fh[2]) / (Fh[2] - Fh[1])         # a mesma em °F
c(C[2] / C[1], Fh[2] / Fh[1])             # razões entre valores: mudam!

set.seed(42)
visitas &lt;- rpois(12, lambda = 6)          # contagens por hora (escala absoluta)
visitas
mean(visitas)
class(visitas)</pre>
<p>As duas razões entre diferenças coincidem (1 e 1); as razões entre valores não (2 e 1,36). As visitas são sempre inteiros não negativos, e a média (não inteira) fica perto de 6, a taxa usada na simulação.</p>

<div class="atencao"><p><b>Pegadinha:</b> o fato de uma variável ser <i>numérica</i> no R não diz nada sobre a escala. O número 2 pode ser um código (nominal), uma posição (ordinal) ou uma massa (razão). Quem sabe é você, que conhece o fenômeno.</p></div>

<div class="quiz" data-correta="3">
  <p>Qual transformação NÃO altera a informação de uma variável em escala de razão?</p>
  <ol><li>\( t(m)=m+5 \)</li><li>\( t(m)=m^2 \)</li><li>\( t(m)=1000\,m \) (de kg para g)</li></ol>
  <div class="explica">Somente multiplicar por uma constante positiva (mudar a unidade) é permitido. Somar 5 desloca o zero; elevar ao quadrado distorce as razões entre diferenças.</div>
</div>

<div class="sintese"><ul>
<li>Escala = família de transformações que preserva a informação (Sarle, 1997).</li>
<li>Da menos para a mais informativa: nominal, ordinal, intervalar, log-intervalar, razão, absoluta.</li>
<li>Contagens e probabilidades estão na escala absoluta: sem unidade a escolher.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-5',
      titulo: 'Porcentagens: usos corretos e incorretos',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Um potro de 50 kg ganha 20% de massa no primeiro mês e mais 20% no segundo. Quanto cresceu no total? A resposta intuitiva ("40%") está errada, e erros desse tipo aparecem em artigos científicos e em manchetes.</p>

<div class="ideia"><p><b>Ideia central:</b> porcentagem é uma <b>razão</b> em relação a uma base. Só faz sentido para grandezas de escala de razão, e a base muda a cada passo: efeitos percentuais sucessivos se <b>multiplicam</b>, não se somam.</p></div>

<h3>As regras</h3>
<ul>
<li>\( p\% \) de \( x \) é \( \dfrac{p}{100}\,x \).</li>
<li>Aumentar \( p\% \) equivale a multiplicar por \( 1+\dfrac{p}{100} \). Diminuir \( q\% \), por \( 1-\dfrac{q}{100} \).</li>
<li>Duas variações sucessivas: multiplique os fatores.</li>
</ul>

<div class="exemplo"><h4>O potro</h4>
<p>Mês 0: 50 kg. Mês 1: \( 50\times1{,}2=60 \) kg. Mês 2: o novo aumento de 20% incide sobre 60 kg (não sobre 50), isto é, \( 60\times1{,}2=72 \) kg. O ganho total é \( (72-50)/50=0{,}44 \), ou seja, <b>44%</b>, e não 40%. Em uma conta só: \( 1{,}2^2=1{,}44 \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 380 220" width="380" style="max-width:100%">
  <line x1="20" y1="190" x2="360" y2="190" style="stroke:currentColor"/>
  <rect x="40" y="80" width="60" height="110" style="fill:var(--c1);fill-opacity:.6"/>
  <rect x="130" y="58" width="60" height="132" style="fill:var(--c1);fill-opacity:.6"/>
  <rect x="220" y="31.6" width="60" height="158.4" style="fill:var(--c2);fill-opacity:.6"/>
  <line x1="205" y1="36" x2="300" y2="36" style="stroke:var(--erro,#c0392b);stroke-dasharray:4 3"/>
  <g style="fill:currentColor;font-size:12px;text-anchor:middle">
    <text x="70" y="206">mês 0: 50 kg</text><text x="160" y="206">mês 1: 60 kg</text><text x="250" y="206">mês 2: 72 kg</text>
  </g>
  <text x="330" y="40" style="fill:var(--erro,#c0392b);font-size:11px;text-anchor:middle">"40%" errado: 70 kg</text>
</svg>
<figcaption>O segundo aumento de 20% vale 12 kg (não 10), porque a base já é 60 kg.</figcaption>
</figure>

<h3>Um aumento e uma queda iguais não se cancelam</h3>
<p>Uma safra sobe 50% (de 120 para 180 kg) e depois cai 50%. A queda incide sobre 180: fica em 90 kg, não nos 120 de partida. Em fatores: \( 1{,}5\times0{,}5=0{,}75 \), uma perda líquida de 25%.</p>

<h3>Ponto percentual × porcentagem</h3>
<p>Se a letalidade de uma doença cai de 8% para 6%, a queda é de <b>2 pontos percentuais</b> (diferença absoluta) e de <b>25%</b> em termos relativos (\( 2/8 \)). Os dois números são verdadeiros e dizem coisas diferentes. Uma notícia que diz só "redução de 25%" omite que a mudança absoluta foi pequena. A diferença absoluta permite calcular o <b>número necessário para tratar</b> (NNT): \( 1/0{,}02=50 \) pacientes tratados para evitar 1 morte.</p>

<div class="atencao"><p><b>Pegadinha:</b> porcentagem de temperatura em °C. "Subiu de 10 °C para 15 °C, +50%"? Em kelvin, a mesma variação vai de 283,15 K a 288,15 K: +1,8%. Como o zero Celsius é arbitrário, o percentual não tem significado físico (seção 1-3).</p></div>

<h3>Agora em R</h3>
<pre class="r">massa0 &lt;- 50
fator &lt;- 1 + 20/100                 # aumento de 20% = multiplicar por 1,2
massa0 * fator^(0:2)                # massa nos meses 0, 1 e 2
(fator^2 - 1) * 100                 # aumento total percentual

safra &lt;- 120 * 1.5 * 0.5             # sobe 50% e cai 50%
safra

risco0 &lt;- 0.08; risco1 &lt;- 0.06
risco0 - risco1                     # diferença absoluta (pontos percentuais /100)
(risco0 - risco1) / risco0          # redução relativa
1 / (risco0 - risco1)               # NNT</pre>
<p>Confira: 50, 60 e 72 kg; aumento total de 44; safra final de 90; diferença absoluta 0,02, redução relativa 0,25 e NNT 50.</p>

<div class="quiz" data-correta="1">
  <p>Um preço sobe 10% e, em seguida, cai 10%. O preço final é:</p>
  <ol><li>1% menor que o inicial</li><li>igual ao inicial</li><li>10% maior que o inicial</li></ol>
  <div class="explica">\( 1{,}10\times0{,}90=0{,}99 \): 1% menor. A queda incide sobre uma base maior.</div>
</div>

<div class="sintese"><ul>
<li>Porcentagem só para escala de razão; efeitos sucessivos se multiplicam.</li>
<li>Aumento de \( p\% \): fator \( 1+p/100 \); queda de \( q\% \): fator \( 1-q/100 \).</li>
<li>Diferencie ponto percentual (absoluto) de porcentagem (relativo) e calcule o NNT.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-6',
      titulo: 'Crescimento composto e tempo para atingir uma meta',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Uma macroalga invasora cobre 8 ha de uma lagoa de 120 ha e se expande 35% ao ano. Em quanto tempo ela toma a lagoa inteira? Esse tipo de pergunta (quanto tempo até atingir um valor) aparece em ecologia, epidemiologia e farmacologia.</p>

<div class="ideia"><p><b>Ideia central:</b> quando o aumento é uma <b>porcentagem fixa por período</b>, a quantidade após \( n \) períodos é \( f=w\,(1+p)^n \), com \( w \) o valor inicial e \( p \) a taxa (em forma decimal) <i>por período</i>. É o crescimento composto, a base do crescimento exponencial.</p></div>

<div class="formula">\[ f \;=\; w\left(1+\frac{p}{100}\right)^{n}\quad (p\ \text{em \%});\qquad n=\frac{\ln(f/w)}{\ln(1+p/100)} \]</div>

<h3>De onde vem a segunda fórmula</h3>
<p>Para achar \( n \) em \( f=w(1+p)^n \), a incógnita está no expoente. A saída é o <b>logaritmo</b> (estudado no capítulo 3): \( \ln(f/w)=n\ln(1+p) \). Por enquanto, use-o como botão da calculadora, \( \ln \) ou <code>log()</code> no R.</p>

<div class="exemplo"><h4>Lagoa de 120 ha</h4>
<p>\( 8\,(1{,}35)^n=120 \Rightarrow n=\dfrac{\ln 15}{\ln 1{,}35}=\dfrac{2{,}708}{0{,}3001}\approx 9{,}02 \) anos. Com medidas anuais: após 9 anos há \( 8\cdot1{,}35^9\approx119 \) ha (quase tudo) e após 10, \( \approx161 \) ha, ou seja, a lagoa se completa durante o 10º ano. O <b>tempo de duplicação</b> é \( \ln2/\ln1{,}35\approx2{,}31 \) anos, qualquer que seja a área inicial.</p></div>

<h3>Compare: crescimento aditivo × composto</h3>
<p>Mexa na taxa. No modelo aditivo, ganha-se sempre a mesma quantidade absoluta por período (\( p\,w_0 \)); no composto, o ganho cresce junto com a população. Quanto maior o número de períodos, maior a diferença.</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"composto":"composto*(1+p)","aditivo":"aditivo+p*w0"},"params":{"p":[0,0.6,0.01,0.2],"w0":50},"inicial":{"composto":50,"aditivo":50},"t":[0,12],"discreto":true,"xl":"períodos","rotulos":{"composto":"composto: w(1+p)^n","aditivo":"aditivo: w + n·p·w"}}'></div>

<p>Agora o mesmo crescimento composto como função contínua em \( n \), com a escala vertical em log. Na escala semi-log (\( y \) em log), a curva exponencial vira <b>reta</b>: essa é a ideia do capítulo 4. Escolha "semi-log" no seletor.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"w*pow(1+p,x)","params":{"w":[5,100,1,8],"p":[0,0.8,0.01,0.35]},"x":[0,12],"escalas":true,"xl":"anos n","yl":"área (ha)","rotulos":["área = w(1+p)^n"],"derivada":true,"info":"A elasticidade mostrada é x·f′/f; veremos que, para exponenciais, ela cresce linearmente com x (capítulo 2 e 3)."}'></div>

<div class="atencao"><p><b>Pegadinha:</b> a taxa \( p \) vale <i>por período</i>. Uma taxa de 12% ao ano <b>não</b> é 1% ao mês: \( 1{,}01^{12}=1{,}1268 \), isto é, 12,68% ao ano. Troque o período e a taxa muda. O expoente \( n \) conta quantos períodos se passaram.</p></div>

<h3>Agora em R</h3>
<pre class="r">w &lt;- 8; p &lt;- 0.35; alvo &lt;- 120
n &lt;- log(alvo / w) / log(1 + p)      # tempo contínuo até a meta
n
w * (1 + p)^(0:10)                   # área ao final de cada ano
which(w * (1 + p)^(0:20) &gt;= alvo)[1] - 1   # primeiro ano inteiro com área &gt;= alvo
log(2) / log(1 + p)                  # tempo de duplicação
1.01^12                              # 1% ao mês acumula 12,68% ao ano</pre>
<p>Observe que <code>n</code> dá 9,02, mas só no 10º ano inteiro a área passa de 120 ha. O resultado contínuo e o resultado "em passos anuais" respondem a perguntas ligeiramente diferentes.</p>

<div class="quiz" data-correta="2">
  <p>Uma cultura de bactérias cresce 100% por hora (dobra a cada hora). Após 5 horas, o fator multiplicativo sobre a população inicial é:</p>
  <ol><li>\( 1+5\times1=6 \)</li><li>\( 2^5=32 \)</li><li>\( 5^2=25 \)</li></ol>
  <div class="explica">Crescimento de 100% por período: fator \( 1+1=2 \) a cada período; após 5 períodos, \( 2^5=32 \).</div>
</div>

<div class="sintese"><ul>
<li>\( f=w(1+p)^n \): taxa por período, fator \( 1+p \), potência \( n \).</li>
<li>Tempo até a meta: \( n=\ln(f/w)/\ln(1+p) \); duplicação: \( \ln2/\ln(1+p) \).</li>
<li>Em escala semi-log, o crescimento composto é uma reta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-7',
      titulo: 'Médias aritmética, geométrica e harmônica; somatório',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Uma planta de 40 cm cresce 20% ao mês. Após dois meses tem 57,6 cm. Qual era a altura "no meio do caminho", após um mês? Se você tirar a média aritmética de 40 e 57,6, obtém 48,8 cm. Mas a altura real foi \( 40\times1{,}2=48 \) cm. A média correta aqui é outra.</p>

<div class="ideia"><p><b>Ideia central:</b> "média" não é uma conta só. A média adequada depende de como a grandeza se acumula: soma (aritmética), produto (geométrica) ou inverso (harmônica). Escolher errado dá número que parece razoável e é falso.</p></div>

<h3>As três médias de dois números positivos</h3>
<table>
<tr><th>Média</th><th>Fórmula</th><th>Quando usar</th></tr>
<tr><td>Aritmética</td><td>\( \bar x=\dfrac{a+b}{2} \)</td><td>efeitos que se <b>somam</b> (comprimentos médios, concentrações médias de amostras iguais)</td></tr>
<tr><td>Geométrica</td><td>\( x_g=\sqrt{ab}=\exp\!\Big(\dfrac{\ln a+\ln b}{2}\Big) \)</td><td>fatores que se <b>multiplicam</b>: crescimento percentual constante. Exige escala de razão</td></tr>
<tr><td>Harmônica</td><td>\( x_h=\dfrac{2}{\frac1a+\frac1b}=\dfrac{2ab}{a+b} \)</td><td>razões em que o <b>denominador</b> é o que se repete: velocidade média quando a <i>distância</i> é igual nos trechos</td></tr>
</table>

<div class="exemplo"><h4>A planta e a ave</h4>
<p><b>Geométrica:</b> \( \sqrt{40\times57{,}6}=\sqrt{2304}=48 \) cm, o valor real.</p>
<p><b>Harmônica:</b> uma ave migra 600 km a 50 km/h e volta pelo mesmo caminho a 30 km/h. Tempo total: \( 600/50+600/30=12+20=32 \) h para 1200 km: velocidade média \( 1200/32=37{,}5 \) km/h. Isso é a média harmônica, \( 2/(1/50+1/30)=37{,}5 \). A aritmética (40 km/h) superestima, porque a ave passa mais tempo na velocidade baixa. Se, em vez de igual <i>distância</i>, ela voasse igual <i>tempo</i> em cada velocidade, a média aritmética (40 km/h) seria a correta.</p></div>

<h3>A ordem entre elas</h3>
<p>Para positivos, \( x_h\le x_g\le\bar x \), com igualdade só se \( a=b \). A prova da segunda desigualdade cabe em uma linha: como um quadrado nunca é negativo,</p>
\[ (\sqrt a-\sqrt b)^2\ge0 \;\Rightarrow\; a+b\ge2\sqrt{ab} \;\Rightarrow\; \frac{a+b}{2}\ge\sqrt{ab}. \]
<p>(A primeira sai aplicando o mesmo resultado aos inversos \( 1/a \) e \( 1/b \).) Na ave: \( 37{,}5\le38{,}73\le40 \). Mexa em \( a \) e veja as três curvas sempre nessa ordem:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["(a+x)/2","sqrt(a*x)","2*a*x/(a+x)"],"rotulos":["aritmética","geométrica","harmônica"],"params":{"a":[10,80,1,30]},"x":[10,100],"xl":"b","yl":"média de a e b","info":"As três coincidem quando b = a."}'></div>

<h3>Somatório: a notação que vamos usar o tempo todo</h3>
<p>\( \sum_{i=1}^{n}x_i=x_1+x_2+\cdots+x_n \). A média aritmética de \( n \) valores é \( \bar x=\frac1n\sum x_i \). Três fatos úteis:</p>
<ul>
<li>os desvios em torno da média somam zero: \( \sum(x_i-\bar x)=0 \);</li>
<li>a média dos quadrados dos desvios, \( \frac1n\sum(x_i-\bar x)^2 \), é a variância "populacional";</li>
<li>constantes saem do somatório: \( \sum c\,x_i=c\sum x_i \).</li>
</ul>
<div class="exemplo"><h4>Comprimentos de 5 folhas (cm): 12, 15, 11, 14, 13</h4>
<p>\( \bar x=65/5=13 \). Desvios: \( -1,\,2,\,-2,\,1,\,0 \) (soma 0). Quadrados: 1, 4, 4, 1, 0 (soma 10). Variância populacional: \( 10/5=2 \). Variância amostral (divisor \( n-1 \)): \( 10/4=2{,}5 \).</p></div>

<h3>Agora em R</h3>
<pre class="r">v &lt;- c(50, 30)                      # velocidades na ida e na volta (km/h)
aritm &lt;- mean(v)
geom &lt;- exp(mean(log(v)))
harm &lt;- 1 / mean(1 / v)
c(harmonica = harm, geometrica = geom, aritmetica = aritm)

x &lt;- c(12, 15, 11, 14, 13)           # folhas
sum(x - mean(x))                    # desvios somam 0
sum((x - mean(x))^2) / length(x)    # variância populacional
var(x)                              # o R usa n - 1 (amostral)</pre>
<p>Observe a ordem 37,5 &lt; 38,73 &lt; 40, e que <code>var()</code> devolve 2,5 (divisor \( n-1 \)), não 2. Quando o texto disser "variância populacional", divida você mesmo por \( n \).</p>

<div class="quiz" data-correta="3">
  <p>Uma população triplica em um ano e depois fica 12 vezes maior no ano seguinte. O fator de crescimento médio por ano é:</p>
  <ol><li>7,5 (aritmética)</li><li>4,8 (harmônica)</li><li>6 (geométrica: \( \sqrt{3\times12}=6 \))</li></ol>
  <div class="explica">Fatores que se multiplicam pedem média geométrica: \( 6\times6=36=3\times12 \). Com 7,5 o produto seria 56,25.</div>
</div>

<div class="sintese"><ul>
<li>Soma → aritmética; produto/fatores → geométrica; razão com denominador fixo → harmônica.</li>
<li>\( x_h\le x_g\le\bar x \), com igualdade só quando todos os valores são iguais.</li>
<li>\( \sum(x_i-\bar x)=0 \); <code>var()</code> do R divide por \( n-1 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-8',
      titulo: 'Unidades do SI, prefixos e ordem de grandeza',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Uma hemácia mede cerca de 7,5 µm; uma baleia-azul, cerca de 30 m. Quantas vezes uma é maior que a outra? Na biologia lidamos com escalas que vão de moléculas a ecossistemas. Sem unidades e prefixos organizados, os números se perdem.</p>

<div class="ideia"><p><b>Ideia central:</b> toda grandeza medida é <b>número × unidade</b>. O Sistema Internacional de Unidades (SI) fixa sete unidades-base; todas as outras são combinações delas. Prefixos (nano, micro, mili, quilo…) são potências de 10 que evitam números com zeros demais.</p></div>

<h3>As sete unidades-base do SI</h3>
<table>
<tr><th>Grandeza</th><th>Símbolo da dimensão</th><th>Unidade</th></tr>
<tr><td>comprimento</td><td>L</td><td>metro (m)</td></tr>
<tr><td>massa</td><td>M</td><td>quilograma (kg)</td></tr>
<tr><td>tempo</td><td>T</td><td>segundo (s)</td></tr>
<tr><td>corrente elétrica</td><td>I</td><td>ampère (A)</td></tr>
<tr><td>temperatura termodinâmica</td><td>Θ</td><td>kelvin (K)</td></tr>
<tr><td>quantidade de substância</td><td>N</td><td>mol (mol)</td></tr>
<tr><td>intensidade luminosa</td><td>J</td><td>candela (cd)</td></tr>
</table>

<h3>Prefixos</h3>
<table>
<tr><th>Prefixo</th><th>giga (G)</th><th>mega (M)</th><th>quilo (k)</th><th>mili (m)</th><th>micro (µ)</th><th>nano (n)</th><th>pico (p)</th></tr>
<tr><td>Fator</td><td>\( 10^{9} \)</td><td>\( 10^{6} \)</td><td>\( 10^{3} \)</td><td>\( 10^{-3} \)</td><td>\( 10^{-6} \)</td><td>\( 10^{-9} \)</td><td>\( 10^{-12} \)</td></tr>
</table>
<p>Exemplos: µg (micrograma), nm (nanômetro), MHz (\( 10^6 \) ciclos por segundo). Lembre que \( 1\ \text{mL}=1\ \text{cm}^3 \) e \( 1\ \text{L}=1\ \text{dm}^3 \). A notação "partes por milhão" (ppm) é uma razão: 1 mg em 1 kg é 1 ppm.</p>

<h3>Ordem de grandeza</h3>
<p>Dizemos que duas quantidades diferem por "uma ordem de grandeza" quando uma é cerca de 10 vezes a outra; por "duas ordens", cerca de 100 vezes. A ordem de grandeza de \( x \) é, grosso modo, o expoente da potência de 10 mais próxima de \( x \), isto é, \( \log_{10}x \) arredondado. Veja os tamanhos de alguns seres e estruturas numa régua logarítmica, em que cada traço maior é \( 10\times \) o anterior:</p>

<figure class="diagrama">
<svg viewBox="0 0 660 190" width="660" style="max-width:100%">
  <line x1="20" y1="90" x2="640" y2="90" style="stroke:currentColor;stroke-width:1.5"/>
  <g style="stroke:currentColor"><line x1="20" y1="85" x2="20" y2="95"/><line x1="70" y1="85" x2="70" y2="95"/><line x1="120" y1="85" x2="120" y2="95"/><line x1="170" y1="85" x2="170" y2="95"/><line x1="220" y1="85" x2="220" y2="95"/><line x1="270" y1="85" x2="270" y2="95"/><line x1="320" y1="85" x2="320" y2="95"/><line x1="370" y1="85" x2="370" y2="95"/><line x1="420" y1="85" x2="420" y2="95"/><line x1="470" y1="85" x2="470" y2="95"/><line x1="520" y1="85" x2="520" y2="95"/><line x1="570" y1="85" x2="570" y2="95"/><line x1="620" y1="85" x2="620" y2="95"/></g>
  <g style="fill:var(--muted);font-size:10px;text-anchor:middle"><text x="70" y="108">1 nm</text><text x="220" y="108">1 µm</text><text x="370" y="108">1 mm</text><text x="520" y="108">1 m</text></g>
  <g style="stroke:var(--c1)"><line x1="44" y1="90" x2="44" y2="68"/><line x1="105" y1="90" x2="105" y2="120"/><line x1="170" y1="90" x2="170" y2="68"/><line x1="235" y1="90" x2="235" y2="120"/><line x1="264" y1="90" x2="264" y2="40"/><line x1="320" y1="90" x2="320" y2="145"/><line x1="395" y1="90" x2="395" y2="68"/><line x1="532" y1="90" x2="532" y2="120"/><line x1="594" y1="90" x2="594" y2="68"/></g>
  <g style="fill:currentColor;font-size:10px;text-anchor:middle">
    <text x="44" y="56">molécula de</text><text x="44" y="66">água 0,3 nm</text>
    <text x="105" y="132">hemoglobina</text><text x="105" y="142">5 nm</text>
    <text x="170" y="44">vírus</text><text x="170" y="54">100 nm</text>
    <text x="235" y="132">bactéria</text><text x="235" y="142">2 µm</text>
    <text x="264" y="26">hemácia</text><text x="264" y="36">7,5 µm</text>
    <text x="320" y="158">ovócito</text><text x="320" y="168">≈ 0,1 mm</text>
    <text x="395" y="44">formiga</text><text x="395" y="54">3 mm</text>
    <text x="532" y="132">humano</text><text x="532" y="142">1,7 m</text>
    <text x="594" y="44">baleia-azul</text><text x="594" y="54">≈ 30 m</text>
  </g>
</svg>
<figcaption>Dez e poucas ordens de grandeza num único eixo. Valores aproximados, só para dar noção de escala.</figcaption>
</figure>

<h3>Agora em R</h3>
<pre class="r">tamanhos &lt;- c(virus = 1e-7, bacteria = 2e-6, hemacia = 7.5e-6,
              formiga = 3e-3, humano = 1.7)       # em metros
round(log10(tamanhos), 1)                         # expoente: ordem de grandeza
log10(tamanhos["humano"] / tamanhos["bacteria"])  # ordens de grandeza que separam
tamanhos["humano"] / tamanhos["bacteria"]         # a razão em si
format(2e-6, scientific = TRUE)                   # notação científica
250e-6 / 5e-3        # 250 µg (em g) dissolvidos em 5 mL (em L): resultado em g/L</pre>
<p>O humano é cerca de 5,9 ordens de grandeza (quase \( 10^6 \)) maior que a bactéria. A última linha converte µ (\( 10^{-6} \)) e m (\( 10^{-3} \)) para as unidades-base e dá 0,05 g/L, isto é, 50 mg/L = 50 µg/mL. Sempre escreva a unidade junto do número.</p>

<div class="quiz" data-correta="1">
  <p>Quantos µg há em 3,2 mg?</p>
  <ol><li>3200 µg</li><li>0,0032 µg</li><li>32 µg</li></ol>
  <div class="explica">1 mg = \( 10^{-3} \) g e 1 µg = \( 10^{-6} \) g, logo 1 mg = 1000 µg. Assim 3,2 mg = 3200 µg.</div>
</div>

<div class="sintese"><ul>
<li>Grandeza = número × unidade; o SI tem sete unidades-base.</li>
<li>Prefixos são potências de 10: n (\( 10^{-9} \)), µ (\( 10^{-6} \)), m (\( 10^{-3} \)), k (\( 10^{3} \)), M (\( 10^{6} \)), G (\( 10^{9} \)).</li>
<li>Ordem de grandeza ≈ \( \log_{10} \) da quantidade; compare escalas pela diferença de expoentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-9',
      titulo: 'Análise dimensional',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Você deduziu uma fórmula para o tempo que uma molécula leva para se difundir por uma célula e obteve \( t=x/D \), com \( x \) a distância e \( D \) o coeficiente de difusão. Dá para saber, sem ler nenhum livro, que ela está errada. Basta olhar as unidades.</p>

<div class="ideia"><p><b>Ideia central:</b> <b>princípio da homogeneidade dimensional</b>: em toda equação física, os dois lados (e cada parcela de uma soma) têm a mesma dimensão. Somar ou igualar grandezas de dimensões diferentes é erro, como somar kg com metros.</p></div>

<h3>Dimensões</h3>
<p>Indicamos a dimensão de uma grandeza \( X \) por \( [X] \), em termos das dimensões-base: comprimento \( L \), massa \( M \), tempo \( T \) (e \( \Theta \), \( N \)…). Em produtos, os expoentes somam; em quocientes, subtraem.</p>
<table>
<tr><th>Grandeza</th><th>Dimensão</th><th>Unidade SI</th></tr>
<tr><td>velocidade</td><td>\( L\,T^{-1} \)</td><td>m/s</td></tr>
<tr><td>aceleração</td><td>\( L\,T^{-2} \)</td><td>m/s²</td></tr>
<tr><td>força</td><td>\( M\,L\,T^{-2} \)</td><td>N</td></tr>
<tr><td>pressão</td><td>\( M\,L^{-1}T^{-2} \)</td><td>Pa</td></tr>
<tr><td>energia</td><td>\( M\,L^{2}T^{-2} \)</td><td>J</td></tr>
<tr><td>potência (inclui taxa metabólica)</td><td>\( M\,L^{2}T^{-3} \)</td><td>W</td></tr>
<tr><td>viscosidade dinâmica</td><td>\( M\,L^{-1}T^{-1} \)</td><td>Pa·s</td></tr>
<tr><td>coeficiente de difusão</td><td>\( L^{2}T^{-1} \)</td><td>m²/s</td></tr>
<tr><td>concentração molar</td><td>\( N\,L^{-3} \)</td><td>mol/m³ (ou mol/L)</td></tr>
</table>

<h3>Três usos</h3>
<div class="exemplo"><h4>1) Detectar fórmula errada</h4>
<p>\( [D]=L^2T^{-1} \). Teste \( t=x/D \): \( L/(L^2T^{-1})=L^{-1}T \), que <i>não</i> é tempo. Teste \( t=x^2/D \): \( L^2/(L^2T^{-1})=T \). Certo (a fórmula correta tem o fator \( 1/2 \) em uma dimensão: \( t=x^2/2D \), que a análise dimensional não enxerga, pois constantes puras são adimensionais).</p></div>

<div class="exemplo"><h4>2) Deduzir como uma grandeza depende de outras</h4>
<p>O período \( T_p \) de um pêndulo (a perna balançando, por exemplo) deve depender do comprimento \( l \) e de \( g \) (aceleração da gravidade). Suponha \( T_p=k\,l^{a}g^{b} \), com \( k \) um número puro. Igualando dimensões: \( T = L^{a}(LT^{-2})^{b}=L^{a+b}T^{-2b} \). Então \( -2b=1 \Rightarrow b=-\tfrac12 \) e \( a+b=0 \Rightarrow a=\tfrac12 \):</p>
\[ T_p = k\sqrt{\frac{l}{g}}. \]
<p>Sem resolver nenhuma equação de movimento, sabemos que dobrar o comprimento multiplica o período por \( \sqrt2 \). (O valor de \( k \) vem da física: para pequenas oscilações, \( k=2\pi \).) Animais de pernas mais longas tendem a ter passos mais lentos, por razão semelhante.</p></div>

<div class="exemplo"><h4>3) Argumentos de funções devem ser adimensionais</h4>
<p>Em \( e^{-kt} \), o expoente tem que ser número puro; logo \( [k]=T^{-1} \) (uma taxa por unidade de tempo). O mesmo vale para \( \ln \), \( \sin \), \( \cos \): não existe "\( \sin \) de 3 metros". É por isso que escrevemos \( \ln(I/I_0) \) e não \( \ln I \) em leis psicofísicas, e que \( \text{pH}=-\log_{10}[\mathrm{H^+}] \) pressupõe a concentração dividida por 1 mol/L.</p></div>

<div class="atencao"><p><b>E o juro composto, \( F=P(1+i)^n \)?</b> Se \( i \) fosse "por ano" (dimensão \( T^{-1} \)), \( 1+i \) somaria grandezas incompatíveis. A saída honesta é tratar \( i \) como número puro (a <i>fração</i> de ganho em <i>um período convencional</i>) e \( n \) como o número puro de períodos. É uma convenção consistente, desde que se declare o período (ao ano, ao mês). A fórmula é um atalho algorítmico; ao <i>mudar</i> o período, \( i \) tem de ser recalculado (seção 1-6). Para o modelo contínuo, \( N=N_0e^{rt} \), a análise dimensional funciona sem ressalvas: \( [r]=T^{-1} \).</p></div>

<div class="quiz" data-correta="2">
  <p>Se \( v=a\,t^2 \), com \( v \) velocidade e \( t \) tempo, a dimensão de \( a \) é:</p>
  <ol><li>\( L\,T^{-1} \)</li><li>\( L\,T^{-3} \)</li><li>\( L\,T^{-2} \)</li></ol>
  <div class="explica">\( [a]=[v]/[t^2]=LT^{-1}/T^{2}=LT^{-3} \).</div>
</div>

<div class="sintese"><ul>
<li>Os dois lados de uma equação (e cada parcela de uma soma) têm a mesma dimensão.</li>
<li>Argumentos de \( \exp \), \( \ln \), \( \sin \) são adimensionais.</li>
<li>Análise dimensional detecta fórmulas erradas e deduz leis de escala, mas não as constantes puras.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-10',
      titulo: 'Operações com unidades (pacote units no R)',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Um erro clássico de dose: trocar mg por µg e dar 1000 vezes a dose certa. Em biociências, isso é erro grave. Se o computador <i>soubesse</i> as unidades, ele impediria a conta errada e faria as conversões sozinho.</p>

<div class="ideia"><p><b>Ideia central:</b> o pacote <code>units</code> do R guarda a unidade junto com o número. Ele converte unidades compatíveis, simplifica produtos e quocientes e dá erro quando você tenta somar grandezas de dimensões diferentes.</p></div>

<h3>O que ele faz</h3>
<ul>
<li><b>Atribui unidade</b> a um número: <code>set_units(70, "kg")</code>.</li>
<li><b>Converte</b> unidades compatíveis: <code>set_units(x, "m/s")</code>.</li>
<li><b>Calcula</b> com unidades: <code>kg / m^2</code> aparece sozinho no resultado.</li>
<li><b>Barra</b> operações incoerentes (somar massa com comprimento).</li>
</ul>

<div class="exemplo"><h4>Índice de massa corporal</h4>
<p>\( \text{IMC}=\dfrac{\text{massa}}{\text{altura}^2} \) tem unidade kg/m². Uma pessoa de 62 kg e 1,68 m tem \( 62/1{,}68^2\approx 21{,}97 \) kg/m². Com <code>units</code>, a unidade sai junto, sem esforço.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="units">library(units)
massa  &lt;- set_units(62, "kg")
altura &lt;- set_units(1.68, "m")
imc &lt;- massa / altura^2
imc                                    # a unidade kg/m^2 vem sozinha

set_units(set_units(150, "lb"), "kg")  # converte libras para kg
dose &lt;- set_units(5, "mg/kg") * massa   # dose por kg x massa corporal
dose                                   # mg: kg corta com kg
set_units(set_units(5, "ug/mL"), "mg/L")   # 5 µg/mL = 5 mg/L
set_units(set_units(12, "km/h"), "m/s")    # conversão de velocidade

# somar massa com comprimento deve falhar
tryCatch(massa + altura, error = function(e) conditionMessage(e))

v &lt;- set_units(c(1.2, 3.4, 2.2), "m")
mean(v)                                # a média herda a unidade
drop_units(v)                          # volta a número puro, sem unidade</pre>
<p>O IMC sai em kg/m², a dose em mg (310 mg), 5 µg/mL equivale a 5 mg/L e a soma kg + m dá o erro "cannot convert m into kg". Use <code>drop_units()</code> só quando for realmente passar o número adiante.</p>

<div class="atencao"><p><b>Cuidado:</b> o pacote protege contra erros de <i>dimensão</i>, não contra erros de <i>magnitude</i> dentro da mesma dimensão. Se você digitar <code>set_units(500, "mg")</code> quando queria 500 µg, ele obedece. Releia sempre a unidade ao atribuí-la.</p></div>

<div class="quiz" data-correta="3">
  <p>No R com <code>units</code>, o que acontece com <code>set_units(3, "s") + set_units(2, "min")</code>?</p>
  <ol><li>Dá erro: segundo e minuto são unidades diferentes</li><li>Dá 5, ignorando as unidades</li><li>Converte para a unidade da primeira parcela e soma: 123 s</li></ol>
  <div class="explica">Segundos e minutos têm a mesma dimensão (tempo) e são convertíveis: 2 min = 120 s, logo a soma é 123 s. Erro só ocorreria com dimensões diferentes (por exemplo, s + kg).</div>
</div>

<div class="sintese"><ul>
<li><code>set_units()</code> atribui e converte; produtos e quocientes simplificam as unidades.</li>
<li>Somar dimensões diferentes gera erro; mesma dimensão converte sozinha.</li>
<li>Protege contra erros de dimensão, não de magnitude.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-11',
      titulo: 'Potências fracionárias: o comprimento dos quadrúpedes',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Por que não existe um mamífero quadrúpede com tronco longuíssimo e fino, como um corpo de cobra com quatro patas? Uma resposta tem a ver com potências de expoente fracionário.</p>

<div class="ideia"><p><b>Ideia central:</b> o expoente fracionário \( m/n \) significa "elevar à \( m \) e extrair a raiz \( n \)". Para base positiva, \( x^{m/n}=\sqrt[n]{x^{m}}=(\sqrt[n]{x})^{m} \), e as regras de potência continuam valendo.</p></div>

<h3>Regras</h3>
<ul>
<li>\( x^{1/2}=\sqrt{x} \) (exige \( x\ge0 \)); \( x^{1/3}=\sqrt[3]{x} \); \( x^{2/3}=\sqrt[3]{x^2}=(\sqrt[3]{x})^2 \).</li>
<li>\( x^{-p}=1/x^{p} \); \( x^{a}x^{b}=x^{a+b} \); \( (x^{a})^{b}=x^{ab} \) (para \( x>0 \)).</li>
<li>\( \sqrt{x^2}=|x| \): a raiz quadrada é sempre não negativa.</li>
</ul>

<h3>O tronco do quadrúpede</h3>
<p>Imagine o tronco como uma barra uniforme de comprimento \( l \) (do quadril ao ombro) e espessura média \( h \), apoiada nas pontas. A gravidade a encurva. A mecânica de vigas sugere que a barra só se sustenta se a razão</p>
\[ \frac{l}{h^{2/3}} \]
<p>não passar de um valor limite, que para quadrúpedes reais fica perto de 7 (com \( l \) e \( h \) em cm). A razão cresce com o comprimento e <i>cai</i> com a espessura, mas devagar, por causa do expoente \( 2/3 \). Para o limite \( l=7h^{2/3} \), o visual mostra a curva: a elasticidade vale \( 2/3 \) em todo ponto (veremos o que isso significa no capítulo 2).</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"7*pow(x,2/3)","x":[1,150],"y":[0,150],"xl":"espessura h (cm)","yl":"comprimento máximo l (cm)","rotulos":["l = 7·h^(2/3)"],"derivada":40,"info":"Animais acima da curva teriam o tronco cedendo sob o próprio peso."}'></div>

<div class="atencao"><p><b>Duas ressalvas de rigor.</b> (i) Um tronco real (ossos, músculos, tendões) é bem diferente de uma barra uniforme: a razão é uma <i>indicação aproximada</i>, não uma lei exata. (ii) A razão \( l/h^{2/3} \) <b>não é adimensional</b>: tem unidade cm\( ^{1/3} \). O limite "7" vale quando as medidas estão em cm; em metros o número seria outro.</p></div>

<h3>Agora em R</h3>
<p>Três animais com medidas <b>ilustrativas</b> (inventadas para treinar a conta, não são dados de espécies reais):</p>
<pre class="r">x &lt;- 8
x^(1/3)                  # raiz cúbica: 2
x^(2/3)                  # (raiz cúbica de 8) ao quadrado: 4
sqrt((-3)^2)             # 3, não -3: a raiz de x^2 é |x|
(-8)^(1/3)               # NaN: o R não define base negativa com expoente fracionário

l &lt;- c(gato = 28, cao = 40, alongado = 70)   # cm
h &lt;- c(gato = 14, cao = 18, alongado = 15)   # cm
razao &lt;- l / h^(2/3)
round(razao, 2)
razao &gt; 7                # quem excederia o limite?</pre>
<p>Observe: o gato dá cerca de 4,8, o cão cerca de 5,8 (ambos abaixo de 7) e o animal alongado cerca de 11,5, bem acima do limite, o que indicaria um tronco que cede.</p>

<div class="quiz" data-correta="2">
  <p>Quanto vale \( 27^{2/3} \)?</p>
  <ol><li>18</li><li>9</li><li>3</li></ol>
  <div class="explica">\( 27^{2/3}=(\sqrt[3]{27})^2=3^2=9 \).</div>
</div>

<div class="sintese"><ul>
<li>\( x^{m/n}=\sqrt[n]{x^m} \); \( \sqrt{x^2}=|x| \).</li>
<li>\( l/h^{2/3} \) é um indicador aproximado do limite de comprimento do tronco (unidade cm\( ^{1/3} \)).</li>
<li>No R, base negativa com expoente fracionário devolve NaN.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-12',
      titulo: 'Números aproximados: algarismos significativos e arredondamento',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>A balança mostra 14,07 g. Quantos dos quatro algarismos são confiáveis? E se você multiplicar esse valor por outro, de apenas dois algarismos, quantas casas decimais o resultado merece? O rigor científico exige que o número impresso <i>não prometa mais precisão do que existe</i>.</p>

<div class="ideia"><p><b>Ideia central:</b> toda medida tem incerteza. Um número como 14,07 sugere erro de no máximo meio dígito da última casa: \( \pm0{,}005 \). Os algarismos que o instrumento sustenta são os <b>algarismos significativos</b>. Ao calcular, o resultado não pode ter mais precisão que o dado mais pobre.</p></div>

<h3>Contando algarismos significativos</h3>
<figure class="diagrama">
<svg viewBox="0 0 520 90" width="520" style="max-width:100%">
  <line x1="30" y1="50" x2="490" y2="50" style="stroke:currentColor"/>
  <g style="stroke:currentColor"><line x1="130" y1="44" x2="130" y2="56"/><line x1="260" y1="44" x2="260" y2="56"/><line x1="390" y1="44" x2="390" y2="56"/></g>
  <rect x="195" y="42" width="130" height="16" style="fill:var(--c2);fill-opacity:.35;stroke:var(--c2)"/>
  <g style="fill:currentColor;font-size:11px;text-anchor:middle"><text x="130" y="76">14,065</text><text x="260" y="76">14,07</text><text x="390" y="76">14,075</text><text x="260" y="30" style="fill:var(--c2)">o valor verdadeiro está aqui (±0,005)</text></g>
</svg>
<figcaption>14,07 significa "entre 14,065 e 14,075": quatro algarismos significativos.</figcaption>
</figure>
<ul>
<li>14,07 → 4 significativos. Zeros à esquerda não contam (0,0072 tem 2). Zeros no meio contam.</li>
<li>"380" é ambíguo (2 ou 3 significativos?). Resolva com notação científica: \( 3{,}8\times10^{2} \) (2 significativos, erro \( \pm5 \)) ou \( 3{,}80\times10^{2} \) (3 significativos, erro \( \pm0{,}5 \)).</li>
</ul>

<h3>Regra para multiplicar e dividir</h3>
<p>O resultado tem aproximadamente tantos significativos quanto o fator com <b>menos</b> significativos. Exemplo: \( 12{,}6\times3{,}1/4{,}25=9{,}19\ldots \). O fator 3,1 tem 2 significativos, então escrevemos <b>9,2</b>.</p>

<div class="exemplo"><h4>A média pode ter mais dígitos que as medidas</h4>
<p>Dez folhas medidas em cm, cada uma com 2 significativos: 7,4; 7,1; 7,6; 7,3; 7,5; 7,2; 7,4; 7,6; 7,3; 7,4. A média é 7,38 cm. Com 10 ou mais medidas pouco dispersas, a média é mais precisa que cada medida individual e pode ser escrita com um dígito a mais.</p></div>

<h3>Arredondar, truncar, piso e teto</h3>
<table>
<tr><th>Operação</th><th>O que faz</th><th>\( 2{,}7 \)</th><th>\( -2{,}7 \)</th></tr>
<tr><td>piso (<code>floor</code>)</td><td>maior inteiro \( \le x \)</td><td>2</td><td>−3</td></tr>
<tr><td>teto (<code>ceiling</code>)</td><td>menor inteiro \( \ge x \)</td><td>3</td><td>−2</td></tr>
<tr><td>truncar (<code>trunc</code>)</td><td>corta as casas decimais</td><td>2</td><td>−2</td></tr>
<tr><td>arredondar (<code>round</code>)</td><td>inteiro mais próximo</td><td>3</td><td>−3</td></tr>
</table>
<p>E o empate (…,5 exato)? A convenção científica recomendada é arredondar para o <b>par</b> (0,5 → 0; 1,5 → 2; 2,5 → 2; 3,5 → 4), para que erros de arredondamento não se acumulem sempre num sentido. É o que o R faz.</p>

<h3>Agora em R</h3>
<pre class="r">x &lt;- c(2.7, -2.7)
rbind(piso = floor(x), teto = ceiling(x), trunca = trunc(x), arredonda = round(x))

round(c(0.5, 1.5, 2.5, 3.5))      # empate vai para o par
signif(14.0729, 4)                 # 4 algarismos significativos
signif(0.000123456, 3)
format(380, scientific = TRUE)     # notação científica
12.6 * 3.1 / 4.25                  # resultado "cru"
signif(12.6 * 3.1 / 4.25, 2)       # com 2 significativos (o menor dos fatores)
folhas &lt;- c(7.4, 7.1, 7.6, 7.3, 7.5, 7.2, 7.4, 7.6, 7.3, 7.4)
mean(folhas)</pre>
<p>Observe o empate: <code>round(2.5)</code> dá 2 e <code>round(3.5)</code> dá 4. E que <code>signif()</code> trabalha com algarismos <i>significativos</i>, enquanto <code>round(x, d)</code> trabalha com <i>casas decimais</i>.</p>

<div class="atencao"><p><b>Pegadinha:</b> arredonde só no final. Arredondar resultados intermediários e depois continuar a conta acumula erro. Guarde todos os dígitos durante os cálculos e arredonde ao reportar.</p></div>

<div class="quiz" data-correta="2">
  <p>Quantos algarismos significativos tem 0,00450?</p>
  <ol><li>5</li><li>3</li><li>2</li></ol>
  <div class="explica">Os zeros à esquerda não contam; contam 4, 5 e o zero final (que indica precisão). São 3 significativos: \( 4{,}50\times10^{-3} \).</div>
</div>

<div class="sintese"><ul>
<li>14,07 significa erro de até meio dígito da última casa; escreva \( 3{,}80\times10^2 \) quando o zero final importa.</li>
<li>Multiplicação/divisão: tantos significativos quanto o fator mais pobre; arredonde só no final.</li>
<li>R arredonda empates para o par; <code>signif()</code> conta significativos, <code>round()</code> conta casas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-13',
      titulo: 'Números no R: tipos, vetores, reciclagem e formatação',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>O R é a calculadora deste curso, e ele tem manias que podem arruinar um resultado em silêncio: tratar inteiro e decimal de formas diferentes, "reciclar" vetores de tamanhos diferentes, mostrar menos dígitos do que guarda. Vale conhecê-las antes de continuar.</p>

<div class="ideia"><p><b>Ideia central:</b> no R, números vêm em <b>vetores</b> e as operações são <b>elemento a elemento</b>. Se os vetores têm tamanhos diferentes, o menor é <i>reciclado</i>, e isso só gera um aviso (não um erro) quando o tamanho maior não é múltiplo do menor.</p></div>

<h3>Tipos numéricos</h3>
<table>
<tr><th>Tipo</th><th>Exemplo</th><th>Observação</th></tr>
<tr><td>inteiro</td><td><code>5L</code>, <code>1:3</code></td><td>sem parte decimal</td></tr>
<tr><td>numérico (<i>double</i>)</td><td><code>5</code>, <code>pi</code></td><td>o padrão, ponto flutuante (~15-16 dígitos)</td></tr>
<tr><td>complexo</td><td><code>1+3i</code></td><td>parte real <code>Re</code>, imaginária <code>Im</code>, módulo <code>Mod</code>, argumento <code>Arg</code> (capítulo 10)</td></tr>
<tr><td>texto</td><td><code>"3.14"</code></td><td>precisa de <code>as.numeric()</code> para virar número</td></tr>
</table>

<h3>Vetores e reciclagem</h3>
<p>\( x+y \) soma elemento a elemento. Com \( x \) de tamanho 4 e \( y \) de tamanho 3, o R completa \( y \) reutilizando o primeiro elemento: o resultado "funciona", mas não é o que você queria. Já \( \sum x+\sum y \) não depende do tamanho de cada um. Proteja-se conferindo <code>length()</code>.</p>

<h3>Formatação</h3>
<p>O número guardado é um; o impresso é outro. <code>format()</code>, <code>sprintf()</code> e <code>formatC()</code> controlam a aparência (casas, notação científica, vírgula decimal) sem mudar o valor. Lembre da seção 1-12: arredonde ao <i>reportar</i>, não durante o cálculo. Simplificação algébrica simbólica (por exemplo, reduzir \( \ln(e^{a+b}) \) a \( a+b \)) não é o forte do R básico: use <code>D()</code> para derivadas, e programas como WolframAlpha ou SymPy para simplificar expressões.</p>

<h3>Agora em R</h3>
<pre class="r">z &lt;- 1 + 3i
c(Re = Re(z), Im = Im(z), Mod = Mod(z), Arg = Arg(z))
Conj(z)                                  # conjugado: 1 - 3i

x &lt;- c(10, 0, 2, 4); y &lt;- c(5, 6, 7, 8)
x + y                                    # elemento a elemento
sum(x) + sum(y) == sum(x + y)            # TRUE: mesmo tamanho
y3 &lt;- c(5, 6, 7)
tryCatch(x + y3, warning = function(w) conditionMessage(w))   # reciclagem: aviso
sum(x == 0); which(x == 0)               # contar e localizar zeros

pi; format(pi, digits = 3); sprintf("%.3f", pi); sprintf("%e", pi)
format(c(6, 13.1), nsmall = 1)           # casas decimais comuns
format(2.1, decimal.mark = ",")          # vírgula decimal
as.numeric("3.141593") + 1               # texto vira número</pre>
<p>Observe: o módulo de \( 1+3i \) é \( \sqrt{10}=3{,}162 \); a soma de tamanhos diferentes devolve a mensagem de aviso em vez de um erro; e <code>format</code>/<code>sprintf</code> mudam só a aparência de \( \pi \).</p>

<div class="quiz" data-correta="2">
  <p>Em <code>c(1, 2, 3, 4) + c(10, 20)</code>, o resultado é:</p>
  <ol><li>erro</li><li>11 22 13 24 (o vetor curto é reciclado)</li><li>11 22</li></ol>
  <div class="explica">4 é múltiplo de 2, então o R recicla <code>c(10, 20)</code> sem nem avisar. É útil, mas perigoso quando a reciclagem é acidental.</div>
</div>

<div class="sintese"><ul>
<li>Tipos: inteiro, numérico, complexo, texto; operações vetorizadas.</li>
<li>Reciclagem: confira <code>length()</code> dos vetores antes de operar.</li>
<li><code>format()</code>, <code>sprintf()</code> mudam a aparência, não o valor.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-14',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; os dois últimos usam o R. Tente sem olhar a dica.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Classifique a escala de cada variável (nominal, ordinal, intervalar, razão ou absoluta): (a) número de cromossomos de uma célula; (b) estágio de Tanner (I a V); (c) temperatura retal em °C; (d) massa corporal; (e) tipo de habitat (floresta, savana, campo).</p>
  <details><summary>Dica</summary><p>Pergunte: há só categorias? há ordem? a diferença entre valores tem sentido? o zero é absoluto? é uma contagem?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) contagem: <b>absoluta</b>. (b) há ordem, mas não passos iguais: <b>ordinal</b>. (c) a diferença tem sentido, o zero é arbitrário: <b>intervalar</b>. (d) zero real, razões fazem sentido: <b>razão</b>. (e) só categorias: <b>nominal</b>.</p>
  </details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Uma colônia aumenta 25% e, no período seguinte, diminui 25%. Qual a variação total?</p>
  <details><summary>Dica</summary><p>Multiplique os fatores \( 1+0{,}25 \) e \( 1-0{,}25 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( 1{,}25\times0{,}75=0{,}9375 \). A colônia termina com 93,75% do tamanho inicial.</p>
    <p><b>Resposta:</b> perda líquida de 6,25%. Aumento e queda iguais, em porcentagem, não se cancelam porque a base muda.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> A incidência de uma doença é 5% sem vacina e 2% com vacina. Calcule a redução absoluta, a redução relativa e o número necessário para vacinar (NNV) para evitar 1 caso.</p>
  <details><summary>Dica</summary><p>Absoluta = diferença; relativa = diferença / valor sem vacina; NNV = 1 / redução absoluta.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Absoluta: \( 5\%-2\%=3 \) pontos percentuais (0,03). Relativa: \( 0{,}03/0{,}05=0{,}6 \), isto é, 60%. NNV: \( 1/0{,}03\approx33{,}3 \), arredondando para cima, 34 vacinados.</p>
    <p><b>Resposta:</b> 3 p.p.; 60%; cerca de 34 pessoas vacinadas por caso evitado.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Uma população cresce 12% ao ano. Em quanto tempo dobra? Em quanto tempo triplica?</p>
  <details><summary>Dica</summary><p>\( n=\ln(\text{fator})/\ln(1+p) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Dobrar: \( n=\ln2/\ln1{,}12=0{,}6931/0{,}1133\approx6{,}12 \) anos. Triplicar: \( n=\ln3/\ln1{,}12=1{,}0986/0{,}1133\approx9{,}69 \) anos.</p>
    <p><b>Resposta:</b> cerca de 6,1 anos para dobrar e 9,7 anos para triplicar.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Uma zebra percorre a primeira metade de um trajeto a 60 km/h e a segunda metade (mesma distância) a 40 km/h. (a) Qual a velocidade média? (b) E se ela corresse metade do <i>tempo</i> a cada velocidade?</p>
  <details><summary>Dica</summary><p>(a) distância total / tempo total, com distâncias iguais: média harmônica. (b) tempos iguais: média aritmética.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) Para um trajeto \( 2d \): tempo \( =d/60+d/40=d(2+3)/120=5d/120 \). Velocidade média \( =2d/(5d/120)=48 \) km/h (= harmônica de 60 e 40). (b) Tempos iguais \( t \): distância \( 60t+40t \) em tempo \( 2t \): 50 km/h (aritmética).</p>
    <p><b>Resposta:</b> (a) 48 km/h; (b) 50 km/h.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> O coeficiente de difusão de uma molécula pequena em água é cerca de \( D=10^{-9} \) m²/s. Verifique a homogeneidade dimensional de \( t=x^2/(2D) \) e calcule o tempo para difundir (a) \( x=10 \) µm (o tamanho de uma célula) e (b) \( x=1 \) cm.</p>
  <details><summary>Dica</summary><p>Converta as distâncias para metros antes de usar \( D \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Dimensão: \( [x^2/D]=L^2/(L^2T^{-1})=T \), correto. (a) \( x=10^{-5} \) m: \( t=10^{-10}/(2\times10^{-9})=0{,}05 \) s. (b) \( x=10^{-2} \) m: \( t=10^{-4}/(2\times10^{-9})=5\times10^{4} \) s \( \approx14 \) h.</p>
    <p><b>Resposta:</b> 0,05 s e cerca de 14 h. O tempo cresce com o <i>quadrado</i> da distância: difusão é eficiente em células e inviável em organismos grandes, que precisam de circulação.</p>
  </details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>7.</b> Dissolvem-se 250 µg de um fármaco em 5 mL. Dê a concentração em µg/mL e em mg/L.</p>
  <details><summary>Dica</summary><p>1 mL = \( 10^{-3} \) L e 1 µg = \( 10^{-3} \) mg.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( 250/5=50 \) µg/mL. Como 1 µg/mL = \( 10^{-3} \) mg / \( 10^{-3} \) L = 1 mg/L, a concentração é 50 mg/L.</p>
    <p><b>Resposta:</b> 50 µg/mL = 50 mg/L.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Calcule \( 15{,}3\times2{,}4/6{,}12 \) e escreva o resultado com o número correto de algarismos significativos.</p>
  <details><summary>Dica</summary><p>Conte os significativos de cada fator; use o menor.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( 15{,}3\times2{,}4=36{,}72 \); \( 36{,}72/6{,}12=6{,}0 \). O fator 2,4 tem 2 significativos, então o resultado tem 2: <b>6,0</b> (não "6" nem "6,000").</p>
    <p><b>Resposta:</b> 6,0.</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9.</b> Para \( a=4 \) e \( b=9 \), calcule as médias aritmética, geométrica e harmônica e verifique a ordem \( x_h\le x_g\le\bar x \). Mostre que a igualdade só ocorre se \( a=b \).</p>
  <details><summary>Dica</summary><p>Para a igualdade, parta de \( (\sqrt a-\sqrt b)^2\ge0 \): quando vale zero?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( \bar x=(4+9)/2=6{,}5 \); \( x_g=\sqrt{36}=6 \); \( x_h=2\cdot36/13\approx5{,}54 \). Ordem: \( 5{,}54\le6\le6{,}5 \).</p>
    <p>Igualdade: \( (\sqrt a-\sqrt b)^2=0 \) só se \( \sqrt a=\sqrt b \), isto é, \( a=b \). Nesse caso as três médias valem \( a \).</p>
    <p><b>Resposta:</b> 6,5; 6; 5,54. A igualdade exige \( a=b \).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10. (R)</b> Uma cultura começa com 200 células e cresce 18% ao dia. Quantos dias inteiros até atingir pelo menos 10 000 células? Compare com o valor contínuo.</p>
  <details><summary>Dica</summary><p>Gere a sequência com <code>200 * 1.18^(0:40)</code> e use <code>which()</code>; o valor contínuo é \( \ln(50)/\ln(1{,}18) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: \( 200\,(1{,}18)^n\ge10000 \iff n\ge\ln(50)/\ln(1{,}18) \). Em R, o contínuo é a fração e o discreto é o primeiro índice cuja contagem passa a meta (lembre que o índice 1 corresponde ao dia 0).</p>
    <pre class="r">n_cont &lt;- log(10000 / 200) / log(1.18)
n_cont
dias &lt;- 0:40
pop &lt;- 200 * 1.18^dias
dias[which(pop &gt;= 10000)[1]]   # primeiro dia inteiro com pelo menos 10 000
pop[dias == 23]; pop[dias == 24]</pre>
    <p><b>Resposta:</b> \( n\approx23{,}6 \) dias; dias inteiros: 24 (no dia 23 há cerca de 9 000 células; no 24, cerca de 10 600).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11. (R)</b> Três pessoas têm massas 58, 72 e 95 kg e alturas 1,62, 1,75 e 1,80 m. Calcule o IMC com o pacote <code>units</code> e expresse-o também em kg/cm².</p>
  <details><summary>Dica</summary><p>Atribua unidades aos vetores com <code>set_units()</code> e converta o resultado com <code>set_units(imc, "kg/cm^2")</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: massa/altura² é um vetor com unidade kg/m². A conversão para kg/cm² divide por \( 10^4 \) (1 m² = 10 000 cm²).</p>
    <pre class="r" data-pacotes="units">library(units)
m &lt;- set_units(c(58, 72, 95), "kg")
a &lt;- set_units(c(1.62, 1.75, 1.80), "m")
imc &lt;- m / a^2
imc
set_units(imc, "kg/cm^2")</pre>
    <p><b>Resposta:</b> IMC ≈ 22,1; 23,5 e 29,3 kg/m², isto é, cerca de 0,0022; 0,0024 e 0,0029 kg/cm².</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R)</b> Sorteie 1000 pares de números positivos e verifique numericamente que \( x_h\le x_g\le\bar x \) em todos. Qual a maior diferença entre a aritmética e a harmônica?</p>
  <details><summary>Dica</summary><p>Use <code>runif()</code> com <code>set.seed()</code> e <code>all()</code> para testar todos os pares de uma vez. Cuidado com comparações de igualdade em ponto flutuante.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: as três médias são vetores; o teste lógico elemento a elemento, combinado com <code>all()</code>, resume os 1000 pares num único TRUE/FALSE. Como a igualdade ocorre quando \( a=b \) (probabilidade nula com sorteios contínuos), as desigualdades serão estritas.</p>
    <pre class="r">set.seed(10)
a &lt;- runif(1000, 1, 100)
b &lt;- runif(1000, 1, 100)
A &lt;- (a + b) / 2
G &lt;- sqrt(a * b)
H &lt;- 2 * a * b / (a + b)
all(H &lt;= G &amp; G &lt;= A)
max(A - H)</pre>
    <p><b>Resposta:</b> <code>TRUE</code>. Com essa semente, a maior diferença aritmética − harmônica é cerca de 43,7; diferenças grandes ocorrem com pares muito desiguais (um valor perto de 1 e outro perto de 100).</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>13. (R)</b> Uma infusão fornece 2,5 mg/mL durante 0,5 h, com 40 mL no total. Calcule a taxa de fármaco em µg/s com o pacote <code>units</code>.</p>
  <details><summary>Dica</summary><p>Massa total = concentração × volume; taxa = massa / tempo. Converta o resultado com <code>set_units(taxa, "ug/s")</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Raciocínio: \( 2{,}5\times40=100 \) mg em 0,5 h, ou 200 mg/h. Em µg/s: \( 200\,000/3600\approx55{,}6 \). O pacote faz essa conversão sem erro de potência de 10.</p>
    <pre class="r" data-pacotes="units">library(units)
conc &lt;- set_units(2.5, "mg/mL")
vol &lt;- set_units(40, "mL")
tempo &lt;- set_units(0.5, "h")
taxa &lt;- conc * vol / tempo
taxa
set_units(taxa, "ug/s")</pre>
    <p><b>Resposta:</b> 200 mg/h, isto é, cerca de 55,6 µg/s.</p>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-15',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206602',
      html: String.raw`
<p>Tabela-cola do capítulo 1. Volte a ela antes de seguir para funções.</p>

<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Cuidado</th><th>R</th></tr>
<tr><td>Conjuntos numéricos</td><td>\( \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R} \); irracionais = \( \mathbb{R}\setminus\mathbb{Q} \)</td><td>medidas de instrumento são racionais</td><td><code>class()</code>, <code>all.equal()</code></td></tr>
<tr><td>Álgebra</td><td>fatorar em vez de dividir; \( \sqrt{x^2}=|x| \)</td><td>nunca dividir por 0; multiplicar por negativo inverte \( \lt \)</td><td><code>polyroot()</code>, <code>abs()</code></td></tr>
<tr><td>Escalas</td><td>nominal, ordinal, intervalar, razão (Stevens)</td><td>% e razão só em escala de razão</td><td><code>factor()</code>, <code>ordered = TRUE</code></td></tr>
<tr><td>Sarle</td><td>transformações permitidas: 1-1, monótona, afim, potência, linear, identidade</td><td>escala absoluta = contagem/probabilidade</td><td><code>rpois()</code></td></tr>
<tr><td>Porcentagem</td><td>aumento \( p\% \): fator \( 1+p/100 \); sucessivos multiplicam</td><td>pontos percentuais × % relativo; NNT = 1/risco absoluto</td><td><code>^</code>, <code>cumprod()</code></td></tr>
<tr><td>Crescimento composto</td><td>\( f=w(1+p)^n \); \( n=\ln(f/w)/\ln(1+p) \)</td><td>taxa é por período; 12%/ano ≠ 1%/mês</td><td><code>log()</code></td></tr>
<tr><td>Médias</td><td>\( x_h\le x_g\le\bar x \)</td><td>fatores → geométrica; razão c/ denominador igual → harmônica</td><td><code>mean()</code>, <code>exp(mean(log(x)))</code></td></tr>
<tr><td>Somatório</td><td>\( \sum(x_i-\bar x)=0 \)</td><td><code>var()</code> usa \( n-1 \)</td><td><code>sum()</code>, <code>var()</code></td></tr>
<tr><td>SI e prefixos</td><td>7 unidades-base; n \( 10^{-9} \), µ \( 10^{-6} \), m \( 10^{-3} \), k \( 10^{3} \)</td><td>1 mL = 1 cm³</td><td><code>log10()</code></td></tr>
<tr><td>Análise dimensional</td><td>\( [A+B]=[A]=[B] \); argumento de \( \exp,\ln,\sin \) é adimensional</td><td>constantes puras escapam; \( l/h^{2/3} \) tem unidade</td><td>—</td></tr>
<tr><td>Unidades no R</td><td>\( \text{IMC}=\text{kg/m}^2 \) com unidade automática</td><td>erro de magnitude passa batido</td><td><code>units::set_units()</code></td></tr>
<tr><td>Números no R</td><td>vetores, tipos, reciclagem</td><td>conferir <code>length()</code>; formatar só ao reportar</td><td><code>format()</code>, <code>sprintf()</code></td></tr>
<tr><td>Números aproximados</td><td>14,07 = ±0,005; \( \times,\div \): menor nº de significativos</td><td>arredonde só no fim; empate vai ao par</td><td><code>round()</code>, <code>signif()</code>, <code>floor()</code></td></tr>
</table>

<div class="ideia"><p><b>O que vem a seguir:</b> no <a href="#/biomatematica/2/2-1">capítulo 2</a> definimos relação e função, e a ferramenta de sensibilidade relativa (a elasticidade), que acompanha todo o curso. A medida em escala de razão que você aprendeu aqui é a que torna a elasticidade possível.</p></div>
`,
    },
  ],
});
