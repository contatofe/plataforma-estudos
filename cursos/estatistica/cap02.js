registrarCapitulo('estatistica', {
  n: 2,
  titulo: 'Testes diagnósticos: sensibilidade, especificidade e ROC',
  objetivos: [
    'Montar e ler a tabela 2×2 de um teste contra o padrão de referência',
    'Calcular sensibilidade, especificidade, razões de verossimilhança, VPP e VPN',
    'Entender o ponto de corte e a curva ROC, e escolher um corte (índice de Youden)',
    'Explicar por que a prevalência muda o valor preditivo e de onde vem a prevalência para um paciente',
    'Atualizar a probabilidade de doença de um paciente com a razão de verossimilhança',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '2-1',
      titulo: 'O problema do diagnóstico e a tabela 2×2',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Um paciente chega com dor de garganta. O médico faz um teste rápido e o resultado sai positivo. Ele tem mesmo a infecção? Quase nenhum sinal, sintoma ou exame traz 100% de certeza: o resultado aparece na doença que se investiga, mas também em outras situações. Precisamos de critérios para dizer <b>com que probabilidade o diagnóstico está certo</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> para avaliar um teste, comparamos o seu resultado com um <b>padrão de referência</b> (<i>padrão-ouro</i>, <i>gold standard</i>): o melhor critério disponível para dizer quem realmente tem a doença (cultura, biópsia, seguimento clínico…). Tudo cabe numa tabela 2×2.</p></div>

<h3>A tabela 2×2</h3>
<p>Nas <b>colunas</b>, o padrão de referência: doente (\( D+ \)) ou não doente (\( D- \)). Nas <b>linhas</b>, o teste: positivo (\( T+ \)) ou negativo (\( T- \)). Convenção deste capítulo:</p>
<table>
<tr><th></th><th>\( D+ \) (doentes)</th><th>\( D- \) (não doentes)</th><th>Total</th></tr>
<tr><th>\( T+ \)</th><td><b>a</b> verdadeiro positivo</td><td><b>b</b> falso positivo</td><td>a + b</td></tr>
<tr><th>\( T- \)</th><td><b>c</b> falso negativo</td><td><b>d</b> verdadeiro negativo</td><td>c + d</td></tr>
<tr><th>Total</th><td>a + c</td><td>b + d</td><td>n</td></tr>
</table>
<p>As células <b>a</b> e <b>d</b> são os acertos; <b>b</b> e <b>c</b> são os erros. Se a tabela reflete a população de interesse, a <b>prevalência</b> (proporção de doentes) é \( (a+c)/n \).</p>

<div class="exemplo"><h4>Teste rápido para estreptococo (dados fictícios)</h4>
<p>Mil pacientes com dor de garganta passam pelo teste rápido e pela cultura (padrão de referência). A cultura é positiva em 200. Destes, o teste é positivo em 170 (\( a=170 \)) e negativo em 30 (\( c=30 \)). Dos 800 com cultura negativa, o teste é positivo em 40 (\( b=40 \)) e negativo em 760 (\( d=760 \)). Prevalência: \( 200/1000=20\% \).</p></div>

<div class="atencao"><p><b>Duas perguntas diferentes.</b> Quem desenvolve o teste pergunta "entre os <i>doentes</i>, quantos testam positivo?" (olha uma <b>coluna</b>). O médico, com o resultado na mão, pergunta "entre os que testaram <i>positivo</i>, quantos são doentes?" (olha uma <b>linha</b>). São probabilidades diferentes. Misturá-las é o erro mais comum em testes diagnósticos.</p></div>

<h3>Agora em R</h3>
<pre class="r"># linhas = teste, colunas = doenca (padrao de referencia)
tab &lt;- matrix(c(170, 40, 30, 760), nrow = 2, byrow = TRUE,
              dimnames = list(Teste = c("T+", "T-"), Doenca = c("D+", "D-")))
tab
addmargins(tab)                # acrescenta os totais de linhas e colunas
n &lt;- sum(tab)
(tab[1, 1] + tab[2, 1]) / n    # prevalencia = (a + c) / n</pre>
<p>O que observar: <code>tab[1, 1]</code> é a célula <b>a</b>, <code>tab[2, 1]</code> é a <b>c</b>. Os totais da coluna são 200 doentes e 800 não doentes, e a prevalência é 0,20.</p>

<div class="quiz" data-correta="2">
  <p>Na tabela do exemplo, quem são os 40 pacientes da célula b?</p>
  <ol><li>Doentes com teste positivo</li><li>Não doentes com teste positivo (falsos positivos)</li><li>Doentes com teste negativo</li></ol>
  <div class="explica">A célula b está na linha T+ e na coluna D−: teste positivo em quem não tem a doença, ou seja, falso positivo.</div>
</div>

<div class="sintese"><ul>
<li>Todo teste é avaliado contra um padrão de referência numa tabela 2×2: a (VP), b (FP), c (FN), d (VN).</li>
<li>Prevalência = (a + c) / n, se a tabela refletir a população.</li>
<li>Colunas dão a qualidade do teste; linhas dão a qualidade do diagnóstico.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-2',
      titulo: 'Probabilidade condicional: a direção importa',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Entre os hipertensos, qual a proporção de diabéticos? E entre os diabéticos, qual a de hipertensos? Os dois números quase nunca são iguais, e confundi-los é a raiz de metade dos erros de interpretação de exames.</p>

<div class="ideia"><p><b>Ideia central:</b> \( P(A\mid B) \) (lê-se "probabilidade de A <i>dado que</i> B") restringe o universo ao mundo em que B ocorreu. Em geral, \( P(A\mid B)\ne P(B\mid A) \).</p></div>
<div class="formula">\[ P(A\mid B)=\frac{P(A\cap B)}{P(B)} \]</div>
<p>Numa tabela, condicionar é olhar só <b>uma linha</b> (ou uma coluna) e dividir pelo total <i>dela</i>.</p>

<div class="exemplo"><h4>Hipertensão e diabetes em 500 adultos (dados fictícios)</h4>
<table>
<tr><th></th><th>diabético</th><th>não diabético</th><th>Total</th></tr>
<tr><th>hipertenso</th><td>60</td><td>140</td><td>200</td></tr>
<tr><th>normotenso</th><td>40</td><td>260</td><td>300</td></tr>
<tr><th>Total</th><td>100</td><td>400</td><td>500</td></tr>
</table>
<p>\( P(\text{diabético}\mid\text{hipertenso})=60/200=0{,}30 \), mas \( P(\text{hipertenso}\mid\text{diabético})=60/100=0{,}60 \). Condicionar na linha dá um número; condicionar na coluna dá outro.</p></div>

<p>A conexão entre as duas direções é a <b>regra de Bayes</b> (<a href="#/probabilidade/1/1-13">revisão no curso de probabilidade</a>):</p>
<div class="formula">\[ P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)} \]</div>
<p>No diagnóstico: \( P(D+\mid T+)=\dfrac{P(T+\mid D+)\,P(D+)}{P(T+)} \). Lê-se: a chance de estar doente dado teste positivo depende da <b>sensibilidade</b> (\( P(T+\mid D+) \)), da <b>prevalência</b> (\( P(D+) \)) e de quão comum é o teste positivo no total (\( P(T+) \)). Quem fornece o primeiro é o laboratório; o segundo, a epidemiologia. É isso que faz o diagnóstico ser possível.</p>

<h3>Agora em R</h3>
<pre class="r">t2 &lt;- matrix(c(60, 140, 40, 260), nrow = 2, byrow = TRUE,
             dimnames = list(Pressao = c("hipertenso", "normotenso"),
                             Diabetes = c("diabetico", "nao diabetico")))
addmargins(t2)
t2["hipertenso", "diabetico"] / sum(t2["hipertenso", ])   # P(D | H): divide pelo total da LINHA
t2["hipertenso", "diabetico"] / sum(t2[, "diabetico"])    # P(H | D): divide pelo total da COLUNA
round(prop.table(t2, margin = 1), 3)    # cada linha soma 1: P(. | linha)
round(prop.table(t2, margin = 2), 3)    # cada coluna soma 1: P(. | coluna)</pre>
<p>O que observar: <code>margin = 1</code> normaliza por linha e <code>margin = 2</code> por coluna. As células de cima, 0,300 e 0,600, são os dois números da discussão.</p>

<div class="quiz" data-correta="3">
  <p>Em um estudo, P(teste positivo | doente) = 0,95. Isso significa que:</p>
  <ol><li>95% dos testes positivos são de doentes</li><li>Quem testa positivo tem 95% de chance de estar doente</li><li>95% dos doentes testam positivo</li></ol>
  <div class="explica">Condiciona-se em "doente": dentre os doentes, 95% têm teste positivo. As opções 1 e 2 descrevem P(doente | teste positivo), outra probabilidade.</div>
</div>

<div class="sintese"><ul>
<li>\( P(A\mid B)=P(A\cap B)/P(B) \): o universo passa a ser B.</li>
<li>\( P(A\mid B)\ne P(B\mid A) \) em geral; Bayes converte uma na outra.</li>
<li>Em tabelas, condicionar = dividir pelo total da linha ou da coluna escolhida.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-3',
      titulo: 'Sensibilidade e especificidade: a qualidade do exame',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Um teste "acerta 95%". Acerta o quê? Se for em quem tem a doença, ele quase não deixa escapar casos. Se for em quem não tem, quase não assusta ninguém à toa. São duas qualidades distintas.</p>

<div class="ideia"><p><b>Ideia central:</b> <b>sensibilidade</b> é a probabilidade de o teste ser positivo <i>nos doentes</i>; <b>especificidade</b> é a probabilidade de ser negativo <i>nos não doentes</i>. Ambas olham <b>colunas</b> da tabela e <b>não dependem da prevalência</b>.</p></div>
<div class="formula">\[ \text{sensibilidade}=P(T+\mid D+)=\frac{a}{a+c}\qquad\text{especificidade}=P(T-\mid D-)=\frac{d}{b+d} \]</div>

<table>
<tr><th></th><th>O que mede</th><th>Erro que reduz</th><th>Quando priorizar</th></tr>
<tr><td><b>Sensibilidade</b></td><td>acerto nos doentes</td><td>falsos negativos (\( 1-\text{sens}=c/(a+c) \))</td><td>rastreamento: não se quer deixar escapar casos</td></tr>
<tr><td><b>Especificidade</b></td><td>acerto nos sadios</td><td>falsos positivos (\( 1-\text{esp}=b/(b+d) \))</td><td>confirmação: não se quer tratar quem não tem</td></tr>
</table>
<p>Memória clássica: teste muito <b>S</b>ensível, quando <b>N</b>egativo, descarta (SnNout); teste muito <b>E</b>specífico, quando <b>P</b>ositivo, confirma (SpPin). Veremos por que isso funciona nas razões de verossimilhança.</p>

<p>Por que não dependem da prevalência? Cada uma é calculada <i>dentro</i> de uma coluna, que já está dividida pelo seu próprio total. Você pode montar um estudo com 50% de doentes e 50% de sadios (para estudar o desempenho do teste) e obterá os mesmos valores que numa população com 1% de doentes.</p>

<div class="exemplo"><h4>Estreptococo</h4>
<p>\( \text{sens}=170/(170+30)=0{,}85 \) e \( \text{esp}=760/(40+760)=0{,}95 \). O teste deixa escapar 15% dos doentes e dá alarme falso em 5% dos sadios.</p></div>

<h3>Agora em R</h3>
<pre class="r">tab &lt;- matrix(c(170, 40, 30, 760), nrow = 2, byrow = TRUE)   # a b / c d
a &lt;- tab[1, 1]; b &lt;- tab[1, 2]; c &lt;- tab[2, 1]; d &lt;- tab[2, 2]
sens &lt;- a / (a + c)     # coluna D+
esp  &lt;- d / (b + d)     # coluna D-
c(sensibilidade = sens, especificidade = esp,
  falso_negativo = 1 - sens, falso_positivo = 1 - esp)</pre>
<p>O que observar: sensibilidade 0,85 e especificidade 0,95; os dois erros são os complementos.</p>

<div class="quiz" data-correta="1">
  <p>Para um exame de rastreamento de uma doença grave e tratável, você quer principalmente evitar deixar escapar casos. Prioriza-se:</p>
  <ol><li>Alta sensibilidade</li><li>Alta especificidade</li><li>Alta prevalência</li></ol>
  <div class="explica">Sensibilidade alta reduz falsos negativos. Os falsos positivos são depois resolvidos por um exame confirmatório mais específico.</div>
</div>

<div class="sintese"><ul>
<li>Sensibilidade = a/(a+c); especificidade = d/(b+d); independem da prevalência.</li>
<li>Sensível: descarta quando negativo. Específico: confirma quando positivo.</li>
<li>Rastreamento pede sensibilidade; confirmação pede especificidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-4',
      titulo: 'Ponto de corte, curva ROC e índice de Youden',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Muitos exames não dão "sim" ou "não", e sim um número: ferritina, glicemia, PSA. Onde fica a linha que separa positivo de negativo? Mover essa linha troca falsos negativos por falsos positivos.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>ponto de corte</b> (<i>cutoff</i>) transforma uma medida contínua em resultado positivo/negativo. Cada corte dá um par (sensibilidade, especificidade). A <b>curva ROC</b> (<i>Receiver Operating Characteristic</i>) desenha todos os pares: sensibilidade no eixo y contra \( 1-\text{especificidade} \) (taxa de falsos positivos) no eixo x.</p></div>

<div class="exemplo"><h4>Ferritina sérica e anemia ferropriva</h4>
<p>A ferritina é baixa na falta de ferro. Num estudo clássico de crianças, considera-se positivo (anemia) o valor abaixo de 15 µg/L. Se o corte for 16, caem os falsos negativos mas sobem os falsos positivos; se for 14, acontece o contrário. Nenhum corte elimina os dois erros, pois as distribuições de doentes e sadios se sobrepõem.</p></div>

<p>Mexa no corte do visual: a sensibilidade sobe quando o corte vai para a direita (mais gente é chamada de positiva), e a especificidade cai. O ponto vermelho percorre a curva ROC. Aumente a separação \( d \) entre os grupos: aí sim as duas qualidades melhoram juntas.</p>
<div class="viz" data-viz="roc" data-params='{"d":2,"corte":1,"prevalencia":0.1}'></div>

<h3>Como ler a curva e escolher o corte</h3>
<ul>
<li>A diagonal é o teste inútil (sorteio). Quanto mais a curva se aproxima do canto superior esquerdo (sens = 100%, esp = 100%), melhor.</li>
<li><b>AUC</b> (área sob a curva) resume o teste: 0,5 = inútil; 1,0 = perfeito. Interpretação: é a probabilidade de que um doente sorteado tenha valor "mais positivo" que um sadio sorteado.</li>
<li><b>Índice de Youden</b>: \( J=\text{sens}+\text{esp}-1 \). O corte que maximiza J é o ponto da curva mais distante da diagonal. Alternativa: o ponto mais próximo do canto (0, 1).</li>
<li>Mas "ótimo" depende do objetivo e dos custos: rastreamento pode aceitar um corte com mais falsos positivos; confirmação, o contrário. Youden trata os dois erros como igualmente graves.</li>
</ul>

<h3>Agora em R</h3>
<p>Simulamos ferritinas parecidas com as do exemplo: 800 crianças anêmicas e 1700 não anêmicas (valores inventados para este estudo, distribuição log-normal).</p>
<pre class="r">set.seed(42)
f_d  &lt;- rlnorm(800,  meanlog = log(9),  sdlog = 0.5)   # com anemia (D+): valores baixos
f_nd &lt;- rlnorm(1700, meanlog = log(30), sdlog = 0.6)   # sem anemia (D-)
# o teste e positivo quando ferritina &lt; corte
por_corte &lt;- function(corte) c(corte = corte, sens = mean(f_d &lt; corte), esp = mean(f_nd &gt;= corte))
round(t(sapply(c(12, 15, 18), por_corte)), 3)
# curva ROC: varrer todos os cortes possiveis
cortes &lt;- sort(c(f_d, f_nd))
sens &lt;- sapply(cortes, function(k) mean(f_d &lt; k))
esp  &lt;- sapply(cortes, function(k) mean(f_nd &gt;= k))
plot(1 - esp, sens, type = "l", lwd = 2, xlab = "1 - especificidade", ylab = "sensibilidade")
abline(0, 1, lty = 2)                       # diagonal: teste inutil
J &lt;- sens + esp - 1                         # indice de Youden em cada corte
points(1 - esp[which.max(J)], sens[which.max(J)], pch = 19, col = "red")
c(corte_Youden = cortes[which.max(J)], Youden = max(J))
mean(outer(f_d, f_nd, "&lt;"))                 # AUC: P(ferritina de doente &lt; ferritina de sadio)</pre>
<p>O que observar: ao subir o corte de 12 para 18, a sensibilidade vai de 0,73 a 0,93 e a especificidade cai de 0,94 para 0,80. O corte de Youden fica em torno de 15 (J ≈ 0,75) e a AUC é cerca de 0,94.</p>

<div class="quiz" data-correta="2">
  <p>Ao <b>aumentar</b> o corte de um exame em que valores abaixo do corte são "positivos", o que acontece?</p>
  <ol><li>Sensibilidade e especificidade sobem</li><li>Sensibilidade sobe e especificidade cai</li><li>Sensibilidade cai e especificidade sobe</li></ol>
  <div class="explica">Mais pessoas passam a ser positivas: pegamos mais doentes (sensibilidade ↑), mas também mais sadios (especificidade ↓). Só melhorar o teste em si melhora as duas.</div>
</div>

<div class="sintese"><ul>
<li>O corte troca falsos negativos por falsos positivos; a ROC mostra todas as trocas possíveis.</li>
<li>AUC: 0,5 inútil, 1,0 perfeito. Youden J = sens + esp − 1 escolhe o corte "mais distante da diagonal".</li>
<li>O melhor corte depende do objetivo (rastrear ou confirmar) e dos custos dos erros.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-5',
      titulo: 'Razões de verossimilhança e a ponte entre probabilidade e odds',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Sensibilidade e especificidade são dois números. Dá para resumir "quanto este resultado muda minha opinião" em um só? Dá: é a <b>razão de verossimilhança</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> a razão de verossimilhança (<i>likelihood ratio</i>, LR) compara a chance de ver aquele resultado nos doentes com a de vê-lo nos sadios. Ela diz <b>por quanto multiplicar a chance (odds) de doença</b> quando o resultado sai.</p></div>
<div class="formula">\[ LR_+=\frac{P(T+\mid D+)}{P(T+\mid D-)}=\frac{\text{sens}}{1-\text{esp}}\qquad LR_-=\frac{P(T-\mid D+)}{P(T-\mid D-)}=\frac{1-\text{sens}}{\text{esp}} \]</div>
<ul>
<li>\( LR_+ \) grande (≫ 1): o resultado positivo é muito mais comum nos doentes, então confirma. Um teste útil tem \( LR_+>1 \).</li>
<li>\( LR_- \) pequeno (≪ 1): o resultado negativo é muito mais raro nos doentes, então descarta. Um teste útil tem \( LR_-<1 \).</li>
<li>\( LR=1 \): o resultado não muda nada (teste inútil).</li>
</ul>
<p>Regra prática: \( LR_+>10 \) ou \( LR_-<0{,}1 \) costumam mudar bastante a decisão; entre 1 e 2 (ou entre 0,5 e 1), quase nada.</p>

<h3>Odds e probabilidade</h3>
<p>As LRs são razões de chances (<i>odds</i>), então é preciso saber converter:</p>
<div class="formula">\[ \text{odds}=\frac{p}{1-p}\qquad p=\frac{\text{odds}}{1+\text{odds}} \]</div>
<p>80% de probabilidade é odds 0,8/0,2 = 4 ("4 vezes mais chance de ocorrer do que não"); odds 2 equivale a 2/3 ≈ 67%; odds 1 é 50%, o máximo de incerteza.</p>

<div class="exemplo"><h4>Ferritina (tabela do estudo: 731, 270, 78, 1500)</h4>
<p>Sensibilidade 0,9036 e especificidade 0,8475. Então \( LR_+=0{,}9036/0{,}1525\approx5{,}92 \) e \( LR_-=0{,}0964/0{,}8475\approx0{,}114 \). Ou seja, um resultado positivo multiplica por quase 6 a chance de anemia, e um negativo divide por quase 9 (1/0,114).</p></div>

<h3>Agora em R</h3>
<pre class="r">tab &lt;- matrix(c(731, 270, 78, 1500), nrow = 2, byrow = TRUE,
              dimnames = list(Ferritina = c("+", "-"), Anemia = c("+", "-")))
sens &lt;- tab[1, 1] / (tab[1, 1] + tab[2, 1])
esp  &lt;- tab[2, 2] / (tab[1, 2] + tab[2, 2])
c(LR_mais = sens / (1 - esp), LR_menos = (1 - sens) / esp)
# conversoes entre probabilidade e odds
odds &lt;- function(p) p / (1 - p)
prob &lt;- function(o) o / (1 + o)
odds(0.8)   # 80% -&gt; odds 4
prob(2)     # odds 2 -&gt; 2/3
prob(1)     # odds 1 -&gt; 50%</pre>
<p>O que observar: LR+ ≈ 5,92 e LR− ≈ 0,114, como no texto. As LRs dependem só de sensibilidade e especificidade, nunca da prevalência.</p>

<div class="quiz" data-correta="2">
  <p>Um teste tem sensibilidade 0,90 e especificidade 0,50. Quanto vale \( LR_+ \), e o que isso significa?</p>
  <ol><li>0,2: o positivo descarta a doença</li><li>1,8: o positivo muda pouco a opinião (valor perto de 1)</li><li>9: o positivo confirma muito bem</li></ol>
  <div class="explica">\( LR_+=0{,}90/(1-0{,}50)=1{,}8 \). É um valor baixo: o resultado positivo é só 1,8 vez mais provável nos doentes que nos sadios. Para confirmar, seria preciso \( LR_+ \) de 10 ou mais.</div>
</div>

<div class="sintese"><ul>
<li>\( LR_+=\text{sens}/(1-\text{esp}) \) e \( LR_-=(1-\text{sens})/\text{esp} \); não dependem da prevalência.</li>
<li>LR multiplica o odds de doença; LR = 1 é teste inútil.</li>
<li>Converta: odds = p/(1−p) e p = odds/(1+odds).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-6',
      titulo: 'Prevalência, VPP e VPN: o que o médico quer saber',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Você testou positivo. A pergunta que importa não é "quanto o teste acerta nos doentes", e sim: <b>"dado meu resultado, qual a chance de eu estar doente?"</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>valor preditivo positivo</b> (VPP) é \( P(D+\mid T+) \) e o <b>valor preditivo negativo</b> (VPN) é \( P(D-\mid T-) \). Diferentemente de sensibilidade e especificidade, eles <b>dependem da prevalência</b>.</p></div>

<h3>A conta, por Bayes</h3>
<p>A probabilidade de teste positivo no total (<i>prevalência aparente</i>) soma os positivos dos doentes e dos sadios: \( P(T+)=p\cdot\text{sens}+(1-p)(1-\text{esp}) \), com \( p \) a prevalência. Substituindo na regra de Bayes:</p>
<div class="formula">\[ VPP=\frac{p\cdot\text{sens}}{p\cdot\text{sens}+(1-p)(1-\text{esp})}\qquad VPN=\frac{(1-p)\cdot\text{esp}}{(1-p)\cdot\text{esp}+p\,(1-\text{sens})} \]</div>
<p>Na tabela, se ela reflete a população: \( VPP=a/(a+b) \) (linha T+) e \( VPN=d/(c+d) \) (linha T−).</p>

<div class="atencao"><p><b>Cuidado com o atalho da tabela:</b> sensibilidade e especificidade saem das colunas e valem em qualquer amostra (inclusive 50% de doentes e 50% de sadios). VPP e VPN saem das linhas e <b>só valem se as colunas estiverem na proporção da prevalência real</b>. Num estudo caso-controle com 50% de doentes, \( a/(a+b) \) não é o VPP da população.</p></div>

<div class="exemplo"><h4>Mesmo teste, outra população</h4>
<p>Sensibilidade 0,90 e especificidade 0,85. Com prevalência de 30%, VPP = 72%. Se a prevalência for 1%, em 10 mil pessoas haverá 100 doentes (90 positivos) e 9900 sadios (1485 falsos positivos): VPP = 90/(90+1485) ≈ 5,7%. O teste é o mesmo; a população é outra. Quando a doença é rara, mesmo um bom teste gera mais falsos positivos do que verdadeiros.</p></div>

<p>No visual, 1000 pessoas são testadas. Diminua a prevalência e veja os falsos positivos (quadrados vermelhos) dominarem.</p>
<div class="viz" data-viz="bayes" data-params='{"prevalencia":0.05,"sensibilidade":0.9,"especificidade":0.85}'></div>

<h3>Agora em R</h3>
<pre class="r">vpp &lt;- function(prev, se, sp) prev * se / (prev * se + (1 - prev) * (1 - sp))
vpn &lt;- function(prev, se, sp) (1 - prev) * sp / ((1 - prev) * sp + prev * (1 - se))
prev &lt;- c(0.001, 0.01, 0.05, 0.10, 0.30, 0.50)
round(data.frame(prev, VPP = vpp(prev, 0.90, 0.85), VPN = vpn(prev, 0.90, 0.85)), 3)
curve(vpp(x, 0.90, 0.85), 0, 1, col = "red", lwd = 2, xlab = "prevalencia", ylab = "valor preditivo")
curve(vpn(x, 0.90, 0.85), 0, 1, col = "blue", lwd = 2, add = TRUE)
legend("bottomright", c("VPP", "VPN"), col = c("red", "blue"), lwd = 2)</pre>
<p>O que observar: o VPP sobe com a prevalência (de 0,6% a 86% na tabela), e o VPN desce. Com prevalência baixa o VPN é quase 1: negativo "descarta" bem; mas o positivo pouco informa.</p>

<div class="quiz" data-correta="2">
  <p>Um teste com sensibilidade e especificidade de 95% é aplicado em duas populações, uma com prevalência de 20% e outra com 0,5%. O VPP:</p>
  <ol><li>É igual nas duas, pois o teste é o mesmo</li><li>É muito maior na população de prevalência 20%</li><li>É maior na população de prevalência 0,5%</li></ol>
  <div class="explica">O VPP cresce com a prevalência. Com 20%, é cerca de 83%; com 0,5%, cerca de 8%. Sensibilidade e especificidade são iguais, mas o VPP não.</div>
</div>

<div class="sintese"><ul>
<li>VPP = P(D+ | T+), VPN = P(D− | T−): respondem à pergunta do paciente.</li>
<li>Dependem da prevalência: doença rara → muitos falsos positivos entre os positivos.</li>
<li>Atalho a/(a+b) só vale se a tabela refletir a prevalência real.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-7',
      titulo: 'Acurácia, odds ratio diagnóstica e outras medidas (epiR)',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Além de sensibilidade, especificidade, LRs e valores preditivos, há medidas-resumo que aparecem nos relatórios de pacotes estatísticos. Cada uma resume um aspecto diferente.</p>

<table>
<tr><th>Medida</th><th>Definição</th><th>Interpretação</th></tr>
<tr><td><b>Prevalência aparente</b></td><td>\( P(T+)=(a+b)/n \)</td><td>proporção de testes positivos (a que se veria sem padrão de referência)</td></tr>
<tr><td><b>Acurácia</b></td><td>\( (a+d)/n=p\cdot\text{sens}+(1-p)\cdot\text{esp} \)</td><td>proporção de acertos; depende da prevalência</td></tr>
<tr><td><b>Odds ratio diagnóstica</b> (DOR)</td><td>\( \dfrac{a\,d}{b\,c}=\dfrac{LR_+}{LR_-} \)</td><td>quanto o odds de teste positivo é maior nos doentes que nos sadios; 1 = inútil</td></tr>
<tr><td><b>Índice de Youden</b></td><td>\( J=\text{sens}+\text{esp}-1 \)</td><td>de −1 a 1; ≤ 0 = teste sem valor; 1 = perfeito</td></tr>
<tr><td><b>Número necessário para diagnosticar</b> (NND)</td><td>\( 1/J \)</td><td>quantos testar para acertar um doente a mais que o acaso</td></tr>
</table>

<div class="exemplo"><h4>Sensibilidade 0,9 e especificidade 0,8, prevalência 5%</h4>
<p>\( J=0{,}9+0{,}8-1=0{,}7 \), então NND = 1/0,7 ≈ 1,43. Acurácia: \( 0{,}05\cdot0{,}9+0{,}95\cdot0{,}8=0{,}805 \). Prevalência aparente: \( 0{,}05\cdot0{,}9+0{,}95\cdot0{,}2=0{,}235 \). Perceba que a acurácia (80,5%) parece boa, mas com prevalência de 5% um "teste" que dissesse sempre "negativo" acertaria 95%: <b>acurácia engana quando a doença é rara</b>.</p></div>

<h3>Medidas redundantes: quando um teste é "teste"?</h3>
<p>Três condições são equivalentes: (i) \( J>0 \), isto é, sens + esp > 1; (ii) \( LR_+>1 \); (iii) VPP &gt; prevalência. A prova de (iii) é curta: \( VPP>p \iff P(T+\mid D+)>P(T+) \iff \text{sens}>p\,\text{sens}+(1-p)(1-\text{esp}) \iff \text{sens}+\text{esp}>1 \). Ou seja: um teste só é informativo se o resultado positivo <b>aumenta</b> a probabilidade de doença em relação à prevalência. Também, a odds ratio diagnóstica &gt; 1 equivale a \( LR_+>LR_- \), o que ocorre se J &gt; 0.</p>

<h3>Agora em R</h3>
<p>O pacote <code>epiR</code> calcula tudo isso, com intervalos de confiança, a partir da tabela 2×2 (teste nas linhas, doença nas colunas, positivo primeiro).</p>
<pre class="r" data-pacotes="epiR">tab &lt;- as.table(matrix(c(731, 270, 78, 1500), nrow = 2, byrow = TRUE))
out &lt;- epiR::epi.tests(tab, conf.level = 0.95)
print(summary(out), digits = 3)</pre>
<p>O que observar: <code>ap</code> prevalência aparente (0,388), <code>tp</code> prevalência (0,314), <code>se</code> e <code>sp</code>, <code>diag.ac</code> acurácia (0,865), <code>diag.or</code> odds ratio diagnóstica (52,1, IC de 39,9 a 68,0), <code>nndx</code> (1,33), <code>youden</code> (0,751), <code>pv.pos</code> e <code>pv.neg</code> (0,730 e 0,951), <code>lr.pos</code> e <code>lr.neg</code> (5,92 e 0,114). Um IC da DOR que não inclui 1 mostra que o teste tem associação com a doença.</p>

<div class="quiz" data-correta="1">
  <p>Prevalência de 2%. Um "teste" que sempre diz negativo tem acurácia de:</p>
  <ol><li>98%</li><li>50%</li><li>2%</li></ol>
  <div class="explica">Acerta todos os 98% de sadios e erra todos os doentes. Alta acurácia, valor diagnóstico nulo (J = 0 + 1 − 1 = 0). Por isso a acurácia sozinha engana.</div>
</div>

<div class="sintese"><ul>
<li>Acurácia mistura sens/esp com a prevalência e engana em doenças raras.</li>
<li>DOR = ad/bc = LR+/LR−; Youden J = sens + esp − 1; NND = 1/J.</li>
<li>J &gt; 0 ⇔ LR+ &gt; 1 ⇔ VPP &gt; prevalência: critérios equivalentes de que o teste informa.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-8',
      titulo: 'Aplicação a um paciente: de onde vem a prevalência',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Até aqui falamos de populações. Mas quem está na sua frente é <b>um</b> paciente. Qual prevalência usar? A do país? A do hospital? A do consultório? Nenhuma, exatamente: a que descreve pacientes <i>como ele</i>.</p>

<div class="ideia"><p><b>Ideia central:</b> para um paciente, a prevalência vira a <b>probabilidade pré-teste</b>, estimada pelo médico a partir do quadro clínico, da epidemiologia e da literatura. O resultado do exame a atualiza para a <b>probabilidade pós-teste</b>, por meio das razões de verossimilhança.</p></div>

<h3>O procedimento (Bayes na forma de odds)</h3>
<ol>
<li>Probabilidade pré-teste \( p_{pré} \) → odds: \( \text{odds}_{pré}=p_{pré}/(1-p_{pré}) \).</li>
<li>Multiplique pela LR do resultado obtido: \( \text{odds}_{pós}=\text{odds}_{pré}\times LR \) (use \( LR_+ \) se positivo, \( LR_- \) se negativo).</li>
<li>Volte para probabilidade: \( p_{pós}=\text{odds}_{pós}/(1+\text{odds}_{pós}) \).</li>
</ol>
<div class="formula">\[ \text{odds}_{pós}=\text{odds}_{pré}\times LR \]</div>
<p>Antes dos computadores, usava-se um <b>nomograma</b>: uma régua ligando a probabilidade pré-teste, na escala da esquerda, à LR, no meio; o ponto da escala da direita dava a probabilidade pós-teste. Com LR = 1 a régua é horizontal (nada muda): exame inútil.</p>

<div class="exemplo"><h4>Criança pálida e cansada (ferritina)</h4>
<p>Pela história e pelo exame físico, o médico acha 40% de chance de anemia ferropriva (odds \( 0{,}4/0{,}6=0{,}667 \)). Usando \( LR_+=5{,}92 \) e \( LR_-=0{,}114 \):</p>
<ul>
<li>Ferritina positiva: odds \( =0{,}667\times5{,}92\approx3{,}95 \), probabilidade \( \approx79{,}8\% \).</li>
<li>Ferritina negativa: odds \( =0{,}667\times0{,}114\approx0{,}076 \), probabilidade \( \approx7{,}0\% \).</li>
</ul>
<p>O teste moveu a dúvida de 40% para 80% ou para 7%: é informativo. Compare: o mesmo teste em outro cenário, de pré-teste 5%, positivo leva a só ~24%.</p></div>

<p>No visual, a "população" é o grupo de pacientes com a mesma probabilidade pré-teste de 40%:</p>
<div class="viz" data-viz="bayes" data-params='{"prevalencia":0.4,"sensibilidade":0.9036,"especificidade":0.8475}'></div>

<div class="atencao"><p><b>Cuidado com os nomes:</b> no <code>epiR</code>, <code>pv.neg</code> é a probabilidade de <i>não</i> estar doente dado teste negativo. A probabilidade de doença dado teste negativo é \( 1-pv.neg \). Com pré-teste 40% e ferritina negativa, \( pv.neg\approx0{,}93 \) e a probabilidade de doença é 7%. Para um único paciente, os ICs do <code>epiR</code> perdem o sentido; só as estimativas pontuais servem.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="epiR">post_teste &lt;- function(pre, lr) { o &lt;- pre / (1 - pre) * lr; o / (1 + o) }   # odds pos = odds pre x LR
lr_mais &lt;- 5.92; lr_menos &lt;- 0.114
post_teste(0.40, lr_mais)     # criança com pre-teste 40%, ferritina positiva
post_teste(0.40, lr_menos)    # ferritina negativa
post_teste(0.05, lr_mais)     # mesmo teste, pre-teste baixo (5%)
# mesma conta pela tabela: 10000 "pacientes" com prevalencia 40% (sens 0,9036; esp 0,8475)
prev &lt;- 0.40; se &lt;- 0.9036; sp &lt;- 0.8475; N &lt;- 10000
tab &lt;- as.table(matrix(N * c(prev * se, (1 - prev) * (1 - sp), prev * (1 - se), (1 - prev) * sp),
                       nrow = 2, byrow = TRUE))
s &lt;- summary(epiR::epi.tests(round(tab)))
s[s$statistic %in% c("pv.pos", "pv.neg"), c("statistic", "est")]</pre>
<p>O que observar: <code>post_teste</code> dá 0,798, 0,070 e 0,238, e a tabela do <code>epiR</code> reproduz VPP = 0,798 e VPN = 0,93 (1 − 0,93 = 0,07). As duas rotas são a mesma regra de Bayes.</p>

<div class="quiz" data-correta="2">
  <p>Pré-teste de 10%, teste com \( LR_+=10 \), resultado positivo. A probabilidade pós-teste é aproximadamente:</p>
  <ol><li>100%</li><li>53%</li><li>10%</li></ol>
  <div class="explica">Odds pré = 0,1/0,9 = 0,111; × 10 = 1,11; probabilidade = 1,11/2,11 ≈ 0,53. Mesmo um teste com LR+ = 10 não "confirma" quando o pré-teste é baixo.</div>
</div>

<div class="sintese"><ul>
<li>Para um paciente, a prevalência é a probabilidade pré-teste: do quadro clínico, da epidemiologia e da literatura.</li>
<li>odds pós = odds pré × LR; depois converta de volta para probabilidade.</li>
<li>O mesmo exame pode confirmar ou quase nada mudar, dependendo do pré-teste.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-9',
      titulo: 'Dois exemplos: HIV e câncer de próstata',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Dois casos clássicos mostram os extremos: um exame excelente que, mal usado, assusta à toa; e um exame que, na faixa estudada, quase não informa.</p>

<h3>Exemplo 1: HIV e o ELISA</h3>
<p>Considere o ELISA com sensibilidade de 99,7% e especificidade de 98,5% (Chou et al., 2005). A prevalência de HIV é de cerca de 0,24% na população geral do Brasil e cerca de 5% entre usuários de cocaína (valores citados na aula; use como ilustração). Qual o VPP e o VPN para um paciente de cada grupo?</p>
<table>
<tr><th>Grupo</th><th>Pré-teste (prevalência)</th><th>VPP</th><th>VPN</th></tr>
<tr><td>População geral</td><td>0,24%</td><td><b>13,8%</b></td><td>≈ 100% (99,999%)</td></tr>
<tr><td>Usuários de cocaína</td><td>5%</td><td><b>77,8%</b></td><td>99,98%</td></tr>
</table>
<p>Surpreendente: mesmo com 99,7% de sensibilidade e 98,5% de especificidade, na população geral um positivo significa só 13,8% de chance de infecção: de cada 100 positivos, 86 são falsos. Daí a importância de não pedir exames "só para descartar", sem hipótese diagnóstica. Já o resultado negativo praticamente exclui a infecção nos dois grupos. No grupo de maior risco, um positivo sobe de 5% para 78%, ainda sem confirmar: por isso o protocolo exige um <b>segundo exame, mais específico</b>.</p>
<div class="viz" data-viz="bayes" data-params='{"prevalencia":0.0024,"sensibilidade":0.997,"especificidade":0.985}'></div>

<h3>Exemplo 2: PSA e câncer de próstata</h3>
<p>Um homem de 68 anos com noctúria e próstata aumentada ao toque recebe do médico uma probabilidade pré-teste de 30% de câncer. Pede o PSA (antígeno prostático específico). Suponha, como no exemplo da aula, sensibilidade de 34,9% e especificidade de 63,1% (valores de um estudo para um corte baixo; ilustram um teste fraco).</p>
<ul>
<li>\( LR_+=0{,}349/(1-0{,}631)\approx0{,}946 \) e \( LR_-=(1-0{,}349)/0{,}631\approx1{,}032 \): ambos ≈ 1.</li>
<li>Youden: \( 0{,}349+0{,}631-1=-0{,}02 \): ≤ 0, teste sem valor.</li>
<li>Pré-teste 30% (odds 0,4286): positivo → odds 0,405 → <b>28,8%</b>; negativo → odds 0,442 → <b>30,7%</b>. O exame não mudou nada.</li>
<li>Na população com prevalência de 5,2%, o VPP é 4,9%, menor que a prevalência: um resultado positivo, curiosamente, torna a doença <i>menos</i> provável.</li>
</ul>
<p>É a lição das condições equivalentes (seção 2-7): J ≤ 0 ⇔ LR+ ≤ 1 ⇔ VPP ≤ prevalência. Num estudo populacional em São Paulo, a prevalência de câncer de próstata em homens assintomáticos subia de 1,3% (50 a 59 anos) para 5,2% (70 anos ou mais). Para os mais idosos, que têm maior prevalência, o VPP continua baixo se o teste for fraco, como mostram os números acima. Na prática, o PSA tem desempenho melhor ou pior conforme o corte, e as recomendações de rastreamento populacional (por exemplo, da USPSTF e da Cochrane) são cautelosas por causa dos danos do sobrediagnóstico. Os números acima são do exemplo didático, não uma avaliação do PSA em geral.</p>

<h3>Agora em R</h3>
<pre class="r">post_teste &lt;- function(pre, lr) { o &lt;- pre / (1 - pre) * lr; o / (1 + o) }
vpp &lt;- function(prev, se, sp) prev * se / (prev * se + (1 - prev) * (1 - sp))
vpn &lt;- function(prev, se, sp) (1 - prev) * sp / ((1 - prev) * sp + prev * (1 - se))
# HIV: ELISA (se = 0,997; sp = 0,985)
prev &lt;- c(geral = 0.0024, cocaina = 0.05)
round(rbind(VPP = vpp(prev, 0.997, 0.985), VPN = vpn(prev, 0.997, 0.985)), 4)
# segundo exame independente (simplificacao: erros nao correlacionados) apos positivo em quem usa cocaina
lr_mais &lt;- 0.997 / (1 - 0.985)
post_teste(vpp(0.05, 0.997, 0.985), lr_mais)
# PSA (se = 0,349; sp = 0,631), pre-teste 30%
se &lt;- 0.349; sp &lt;- 0.631
c(youden = se + sp - 1, LR_mais = se / (1 - sp), LR_menos = (1 - se) / sp)
c(positivo = post_teste(0.30, se / (1 - sp)), negativo = post_teste(0.30, (1 - se) / sp))
c(VPP = vpp(0.052, se, sp), prevalencia = 0.052)</pre>
<p>O que observar: VPP 0,138 e 0,778 para HIV; um segundo ELISA positivo elevaria a probabilidade a 99,6%, <i>se</i> os erros dos dois testes fossem independentes (na prática não são totalmente, por isso se usa um teste confirmatório diferente). Para o PSA, o Youden é −0,02 e as probabilidades pós-teste ficam em torno do pré-teste de 30%.</p>

<div class="quiz" data-correta="1">
  <p>Por que um ELISA com 99,7% de sensibilidade e 98,5% de especificidade tem VPP de apenas 14% na população geral?</p>
  <ol><li>Porque a prevalência é muito baixa: os falsos positivos dos muitos sadios superam os verdadeiros positivos</li><li>Porque a sensibilidade é baixa</li><li>Porque o teste não é válido</li></ol>
  <div class="explica">Em 100 mil pessoas, ~240 têm HIV (239 positivos) e ~99 760 não têm (cerca de 1496 falsos positivos). VPP = 239/(239+1496) ≈ 14%. O teste é ótimo; o cenário é que é de baixo risco.</div>
</div>

<div class="sintese"><ul>
<li>Bom exame + doença rara = VPP baixo; por isso se confirma com um segundo exame mais específico.</li>
<li>Com sens + esp ≈ 1 (J ≈ 0), LR ≈ 1 e o exame não muda a probabilidade (exemplo do PSA).</li>
<li>Pré-teste (risco do grupo do paciente) é tão importante quanto a qualidade do exame.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-10',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Tente cada um antes de abrir a dica. Os primeiros são conceituais e de cálculo; os últimos usam o R.</p>

<div class="exercicio" data-nivel="facil">
<p>Um teste de urina para infecção foi aplicado a 400 pessoas: 90 tinham infecção (padrão de referência) e, dessas, 81 deram positivo. Das 310 sem infecção, 31 deram positivo. Monte a tabela 2×2 e calcule sensibilidade e especificidade.</p>
<details><summary>Dica</summary><p>a = 81, c = 9, b = 31, d = 279.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Sensibilidade = 81/90 = 0,90. Falsos negativos: 90 − 81 = 9. Especificidade = (310 − 31)/310 = 279/310 = 0,90.</p>
<p><b>Resposta:</b> sensibilidade 90%, especificidade 90%.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Com os dados do exercício anterior, calcule \( LR_+ \), \( LR_- \) e a odds ratio diagnóstica.</p>
<details class="solucao"><summary>Solução</summary>
<p>\( LR_+=0{,}90/0{,}10=9 \); \( LR_-=0{,}10/0{,}90=0{,}111 \). DOR = \( LR_+/LR_-=81 \), conferindo com \( ad/bc=81\cdot279/(31\cdot9)=22599/279=81 \).</p>
<p><b>Resposta:</b> LR+ = 9; LR− ≈ 0,11; DOR = 81.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Converta: (a) probabilidade 25% em odds; (b) odds 0,5 em probabilidade; (c) odds 9 em probabilidade.</p>
<details class="solucao"><summary>Solução</summary>
<p>(a) 0,25/0,75 = 1/3 ≈ 0,333. (b) 0,5/1,5 = 1/3 ≈ 33,3%. (c) 9/10 = 90%.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Um exame tem sensibilidade 0,95 e especificidade 0,90. Em uma população com prevalência de 4%, calcule VPP e VPN (use 10 000 pessoas imaginárias).</p>
<details><summary>Dica</summary><p>Doentes: 400. Sadios: 9600. Positivos entre doentes: 0,95 × 400. Falsos positivos: 0,10 × 9600.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Verdadeiros positivos = 380; falsos negativos = 20; falsos positivos = 960; verdadeiros negativos = 8640. VPP = 380/(380+960) = 380/1340 ≈ 0,284. VPN = 8640/(8640+20) ≈ 0,9977.</p>
<p><b>Resposta:</b> VPP ≈ 28%, VPN ≈ 99,8%. Um positivo ainda é mais provavelmente falso do que verdadeiro.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Num estudo caso-controle, selecionaram-se 100 doentes e 100 sadios, e o teste foi positivo em 90 dos doentes e 20 dos sadios. Um colega calcula "VPP = 90/110 = 82%" e o divulga como valor para a população. Qual o erro? Qual o VPP real se a prevalência for 2%?</p>
<details class="solucao"><summary>Solução</summary>
<p>O estudo fixou a proporção 50/50, então não reflete a prevalência: o atalho \( a/(a+b) \) só vale se as colunas estiverem na proporção da população. Sensibilidade = 0,90 e especificidade = 0,80 valem (colunas). Com p = 0,02: VPP = 0,02·0,90/(0,02·0,90 + 0,98·0,20) = 0,018/(0,018+0,196) ≈ 0,084.</p>
<p><b>Resposta:</b> o VPP real é cerca de 8%, não 82%.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Um paciente tem probabilidade pré-teste de 60% de uma doença. O teste tem \( LR_+=8 \) e \( LR_-=0{,}2 \). Calcule a probabilidade pós-teste se o resultado for positivo e se for negativo.</p>
<details class="solucao"><summary>Solução</summary>
<p>Odds pré = 0,6/0,4 = 1,5. Positivo: 1,5 × 8 = 12, probabilidade 12/13 ≈ 0,923. Negativo: 1,5 × 0,2 = 0,3, probabilidade 0,3/1,3 ≈ 0,231.</p>
<p><b>Resposta:</b> 92% se positivo; 23% se negativo (ainda não afasta a doença).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Um teste tem sensibilidade 0,60 e especificidade 0,40. Calcule o índice de Youden e as razões de verossimilhança e explique o que isso diz sobre o valor do teste. E se a sensibilidade fosse 0,50 com a mesma especificidade?</p>
<details class="solucao"><summary>Solução</summary>
<p>J = 0,60 + 0,40 − 1 = 0. LR+ = 0,60/0,60 = 1 e LR− = 0,40/0,40 = 1. O resultado é igualmente provável em doentes e sadios, então não muda a probabilidade de doença: teste inútil. Com sensibilidade 0,50, J = −0,10, LR+ = 0,83 e LR− = 1,25: o teste "inverte" a informação (positivo torna a doença menos provável). Bastaria trocar os rótulos positivo e negativo para obter um teste com J = +0,10.</p>
<p><b>Resposta:</b> J = 0 (teste sem valor); com sens 0,50, J = −0,10 (informação invertida).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>(R)</b> Escreva uma função que receba a tabela 2×2 (a, b, c, d) e devolva sensibilidade, especificidade, VPP, VPN, LR+, LR−, acurácia e Youden. Teste com a tabela do estreptococo (170, 40, 30, 760).</p>
<details class="solucao"><summary>Solução</summary>
<p>Basta traduzir as fórmulas. Os valores esperados: sens 0,85; esp 0,95; VPP 0,81; VPN 0,962; LR+ 17; LR− 0,158; acurácia 0,93; Youden 0,80.</p>
<pre class="r">medidas &lt;- function(a, b, c, d) {
  sens &lt;- a / (a + c); esp &lt;- d / (b + d)
  c(sens = sens, esp = esp, VPP = a / (a + b), VPN = d / (c + d),
    LR_mais = sens / (1 - esp), LR_menos = (1 - sens) / esp,
    acuracia = (a + d) / (a + b + c + d), youden = sens + esp - 1)
}
round(medidas(170, 40, 30, 760), 3)</pre>
<p><b>Resposta:</b> a saída confere com os valores acima.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Para um teste com sensibilidade 0,90 e especificidade 0,95, calcule o VPP para prevalências de 0,1% a 50% e determine a menor prevalência para a qual o VPP passa de 50%.</p>
<details><summary>Dica</summary><p>Use a fórmula do VPP numa sequência de prevalências e <code>which</code> para achar o primeiro valor acima de 0,5. Analiticamente, VPP = 0,5 quando LR+ × odds pré = 1.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>VPP = 0,5 equivale a odds pós = 1, isto é, odds pré = 1/LR+. Com LR+ = 0,90/0,05 = 18, odds pré = 1/18 = 0,0556, isto é, p = 1/19 ≈ 5,26%.</p>
<pre class="r">vpp &lt;- function(prev, se, sp) prev * se / (prev * se + (1 - prev) * (1 - sp))
prev &lt;- seq(0.001, 0.5, by = 0.001)
v &lt;- vpp(prev, 0.90, 0.95)
prev[which(v &gt; 0.5)[1]]    # primeira prevalencia com VPP acima de 50%
1 / (1 + 18)               # resposta analitica: odds pre = 1/LR+
plot(prev, v, type = "l", xlab = "prevalencia", ylab = "VPP"); abline(h = 0.5, lty = 2)</pre>
<p><b>Resposta:</b> cerca de 5,3% de prevalência (valor numérico 0,053 por causa do passo de 0,001).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Simule duas populações (500 doentes, 500 sadios) em que o exame segue normais com médias 0 e 1,5 e desvio 1. Construa a curva ROC varrendo os cortes, ache o corte de Youden e compare a AUC simulada com a teórica \( \Phi(d/\sqrt2) \).</p>
<details class="solucao"><summary>Solução</summary>
<p>Aqui valores altos indicam doença. Para cada corte k: sens = mean(doentes > k), esp = mean(sadios ≤ k). A AUC teórica para duas normais de mesma variância e separação d é \( \Phi(d/\sqrt2) \). Com d = 1,5, é \( \Phi(1{,}06)\approx0{,}856 \). O corte de Youden teórico é d/2 = 0,75.</p>
<pre class="r">set.seed(1)
sad &lt;- rnorm(500, 0, 1); doe &lt;- rnorm(500, 1.5, 1)
cortes &lt;- sort(c(sad, doe))
sens &lt;- sapply(cortes, function(k) mean(doe &gt; k))
esp  &lt;- sapply(cortes, function(k) mean(sad &lt;= k))
plot(1 - esp, sens, type = "l", xlab = "1 - especificidade", ylab = "sensibilidade"); abline(0, 1, lty = 2)
cortes[which.max(sens + esp - 1)]         # corte de Youden (teorico: 0,75)
mean(outer(doe, sad, "&gt;"))                # AUC simulada
pnorm(1.5 / sqrt(2))                      # AUC teorica</pre>
<p><b>Resposta:</b> a AUC simulada fica em cerca de 0,84, próxima da teórica (0,856). O corte de Youden amostral (aqui, cerca de 0,99) pode ficar longe do teórico (0,75), porque a curva é quase plana perto do máximo e a amostra é pequena.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-11',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Tudo do capítulo 2 numa página. Convenção: linhas = teste, colunas = doença; \( T+/D+ \) = a, \( T+/D- \) = b, \( T-/D+ \) = c, \( T-/D- \) = d.</p>
<table>
<tr><th>Medida</th><th>Fórmula</th><th>Depende da prevalência?</th><th>R</th></tr>
<tr><td>Prevalência</td><td>\( (a+c)/n \)</td><td>é ela</td><td>—</td></tr>
<tr><td>Sensibilidade</td><td>\( a/(a+c) \)</td><td>não</td><td><code>epiR::epi.tests</code> (<code>se</code>)</td></tr>
<tr><td>Especificidade</td><td>\( d/(b+d) \)</td><td>não</td><td><code>sp</code></td></tr>
<tr><td>\( LR_+ \), \( LR_- \)</td><td>\( \text{sens}/(1-\text{esp}) \); \( (1-\text{sens})/\text{esp} \)</td><td>não</td><td><code>lr.pos</code>, <code>lr.neg</code></td></tr>
<tr><td>VPP</td><td>\( \dfrac{p\,\text{sens}}{p\,\text{sens}+(1-p)(1-\text{esp})} \)</td><td><b>sim</b></td><td><code>pv.pos</code></td></tr>
<tr><td>VPN</td><td>\( \dfrac{(1-p)\text{esp}}{(1-p)\text{esp}+p(1-\text{sens})} \)</td><td><b>sim</b></td><td><code>pv.neg</code></td></tr>
<tr><td>Acurácia</td><td>\( (a+d)/n \)</td><td>sim</td><td><code>diag.ac</code></td></tr>
<tr><td>Odds ratio diagnóstica</td><td>\( ad/(bc)=LR_+/LR_- \)</td><td>não</td><td><code>diag.or</code></td></tr>
<tr><td>Youden</td><td>\( \text{sens}+\text{esp}-1 \)</td><td>não</td><td><code>youden</code></td></tr>
<tr><td>NND</td><td>\( 1/J \)</td><td>não</td><td><code>nndx</code></td></tr>
<tr><td>ROC / AUC</td><td>sens × (1 − esp) em todos os cortes; 0,5 inútil, 1 perfeito</td><td>não</td><td>varrer cortes; <code>mean(outer(...))</code></td></tr>
<tr><td>Paciente</td><td>odds pós = odds pré × LR</td><td>pré-teste faz o papel da prevalência</td><td><code>post_teste()</code></td></tr>
</table>

<div class="ideia"><p><b>As 3 perguntas diante de um resultado de exame:</b></p>
<ol><li>Qual a <b>probabilidade pré-teste</b> deste paciente (de que grupo ele vem)?</li><li>Qual a <b>LR</b> do resultado obtido (e J &gt; 0?)?</li><li>A <b>probabilidade pós-teste</b> muda a conduta? Se não, o exame era necessário?</li></ol></div>
`,
    },
  ],
});
