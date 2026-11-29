registrarCapitulo('psicometria', {
  n: 5,
  titulo: 'Análise fatorial exploratória',
  objetivos: [
    'Reconhecer um padrão de correlações entre itens e entender por que ele sugere fatores comuns',
    'Escrever o modelo fatorial e interpretar cargas, comunalidades e unicidades',
    'Checar a adequação dos dados (determinante, índice de condição, KMO, Bartlett)',
    'Decidir o número de fatores (análise paralela, gráfico de declive, critério de Kaiser, teoria)',
    'Escolher método de extração e rotação (ortogonal × oblíqua)',
    'Interpretar a saída do psych::fa e relatar uma EFA',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '5-1',
      titulo: 'O padrão de correlações',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Você aplicou a 300 pessoas um questionário de felicidade com 8 itens. A matriz de correlações tem 28 pares diferentes. Olhando 28 números, você vê alguma ordem? Quase nunca à primeira vista. Mas a análise fatorial nasceu exatamente para <b>enxergar o padrão escondido nessa matriz</b>: Spearman (1904) a usou para estudar a estrutura da inteligência, e depois ela migrou para a personalidade e para a saúde.</p>

<div class="ideia"><p><b>Ideia central:</b> itens que se correlacionam muito entre si, e pouco com os demais, formam um grupo. Cada grupo é explicado por uma variável latente chamada <b>fator comum</b> (não confunda com os "fatores" do tipo <code>factor</code> do R ou da análise de variância).</p></div>

<h3>Os itens do exemplo</h3>
<table>
<tr><th>Item</th><th>Enunciado (Likert de concordância, 1 a 5)</th></tr>
<tr><td>amigos</td><td>Tenho vários amigos próximos</td></tr>
<tr><td>gente</td><td>Gosto de conhecer gente nova</td></tr>
<tr><td>festas</td><td>Aceito convites para festas</td></tr>
<tr><td>parentes</td><td>Procuro parentes e amigos para conversar</td></tr>
<tr><td>energia</td><td>Sinto-me cheio de energia</td></tr>
<tr><td>disposto</td><td>Acordo disposto</td></tr>
<tr><td>projetos</td><td>Tenho projetos que me empolgam</td></tr>
<tr><td>rende</td><td>Sinto que o dia rende</td></tr>
</table>
<p>(Dados simulados com <code>set.seed</code>; a estrutura foi construída com dois fatores, mas fingiremos que não sabemos.)</p>

<h3>Agora em R</h3>
<p>Vamos gerar os dados, olhar a matriz de correlações na ordem original (embaralhada, como chega do questionário) e depois reordená-la por semelhança entre itens.</p>
<pre class="r" data-pacotes="psych,GPArotation,MASS">set.seed(2028)
n &lt;- 300
Phi &lt;- matrix(c(1, 0.45, 0.45, 1), 2)                       # dois fatores correlacionados 0,45
F &lt;- MASS::mvrnorm(n, c(0, 0), Phi)
L &lt;- rbind(cbind(c(.78, .72, .68, .62), 0), cbind(0, c(.80, .74, .70, .60)))   # cargas verdadeiras
erro &lt;- sqrt(1 - diag(L %*% Phi %*% t(L)))
lat &lt;- F %*% t(L) + sapply(erro, function(s) rnorm(n, 0, s))
X &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1.2, -0.4, 0.4, 1.2, Inf)))))
names(X) &lt;- c("amigos", "gente", "festas", "parentes", "energia", "disposto", "projetos", "rende")

emb &lt;- X[, c("energia", "amigos", "rende", "gente", "projetos", "festas", "disposto", "parentes")]
r &lt;- cor(emb)
round(r, 2)                                    # matriz na ordem embaralhada: difícil de ler

ordem &lt;- hclust(as.dist(1 - abs(r)))$order      # agrupa itens parecidos
round(r[ordem, ordem], 2)                      # mesma matriz reordenada: surgem dois blocos</pre>
<p>Na matriz embaralhada, nada salta aos olhos. Depois de reordenada, surgem dois blocos: os itens de sociabilidade (amigos, gente, festas, parentes) se correlacionam entre si com 0,30 a 0,54, e os de vitalidade (energia, disposto, projetos, rende), com 0,42 a 0,57; entre blocos, as correlações ficam em torno de 0,12 a 0,29. Dois blocos sugerem <b>dois fatores comuns</b>. Depois de achados, damos nomes: aqui, "Sociabilidade" e "Vitalidade". Dancey e Reidy (2019) ilustram o mesmo raciocínio com um exemplo de satisfação (social e pessoal).</p>

<div class="atencao"><p><b>Pegadinha:</b> a análise fatorial não diz o que os fatores <i>são</i>; diz quantos grupos de itens existem e como se agrupam. Dar nome ao fator é interpretação do pesquisador, e precisa de teoria.</p></div>

<div class="quiz" data-correta="2">
  <p>Itens A e B se correlacionam 0,60; A e C, 0,05; B e C, 0,04. O que isso sugere?</p>
  <ol><li>Os três itens medem o mesmo fator</li><li>A e B compartilham um fator; C é distinto</li><li>A, B e C são independentes</li></ol>
  <div class="explica">A e B andam juntos (compartilham algo), e C quase não se correlaciona com eles: sugere um grupo (A, B) e outro item separado.</div>
</div>

<div class="sintese"><ul>
<li>A análise fatorial procura grupos de itens muito correlacionados entre si e pouco com os outros.</li>
<li>Cada grupo é explicado por um fator comum (variável latente); a inspeção visual só funciona com poucos itens.</li>
<li>Nomear o fator é interpretação teórica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-2',
      titulo: 'O modelo fatorial: cargas, comunalidade e unicidade',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Por que as correlações formam blocos? O modelo fatorial responde com uma história simples: cada item recebe uma contribuição de um ou mais fatores comuns, e uma parte própria (única).</p>

<div class="ideia"><p><b>Ideia central:</b> cada item é uma combinação linear de fatores comuns mais um termo único. A correlação entre dois itens nasce <i>apenas</i> do que eles compartilham nos fatores.</p></div>

<div class="formula">\[ X_i=\lambda_{i1}F_1+\lambda_{i2}F_2+\dots+\lambda_{im}F_m+\varepsilon_i \]</div>
<p>\( \lambda_{ij} \) é a <b>carga fatorial</b> do item \( i \) no fator \( j \) (com itens e fatores padronizados, é a correlação item-fator numa solução ortogonal, e o coeficiente de regressão padronizado numa solução oblíqua). \( \varepsilon_i \) é o termo único: ruído de medida mais tudo que é específico do item.</p>

<figure class="diagrama">
<svg viewBox="0 0 632 285" width="632" role="img" aria-label="Modelo fatorial com dois fatores correlacionados"><defs><marker id="m-df" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><path d="M168 65 Q316 17 464 65" marker-end="url(#m-df)" marker-start="url(#m-df)" style="fill:none;stroke:var(--c2);stroke-width:1.6;"/><text x="316" y="39" text-anchor="middle" style="fill:var(--c2);font-size:13px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">φ = 0,42</text><line x1="144.3" y1="112.5" x2="72.9" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="93.1" y="144.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,80</text><line x1="57" y1="246" x2="57" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="159.3" y1="114.7" x2="136.3" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="133.3" y="145.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,67</text><line x1="131" y1="246" x2="131" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="176.7" y1="114.7" x2="199.7" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="202.7" y="145.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,60</text><line x1="205" y1="246" x2="205" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="191.7" y1="112.5" x2="263.1" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="242.9" y="144.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,52</text><line x1="279" y1="246" x2="279" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="440.3" y1="112.5" x2="368.9" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="389.1" y="144.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,78</text><line x1="353" y1="246" x2="353" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="455.3" y1="114.7" x2="432.3" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="429.3" y="145.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,68</text><line x1="427" y1="246" x2="427" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="472.7" y1="114.7" x2="495.7" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="498.7" y="145.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,72</text><line x1="501" y1="246" x2="501" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="487.7" y1="112.5" x2="559.1" y2="180" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><text x="538.9" y="144.6" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">0,58</text><line x1="575" y1="246" x2="575" y2="210" marker-end="url(#m-df)" style="stroke:currentColor;stroke-width:1.6;"/><ellipse cx="168" cy="90" rx="54" ry="25" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="168" y="95">Sociabilidade</tspan></text><ellipse cx="464" cy="90" rx="54" ry="25" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="464" y="95">Vitalidade</tspan></text><rect x="28" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="57" y="200">amigos</tspan></text><circle cx="57" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="57" y="265">ε1</tspan></text><rect x="102" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="131" y="200">gente</tspan></text><circle cx="131" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="131" y="265">ε2</tspan></text><rect x="176" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="205" y="200">festas</tspan></text><circle cx="205" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="205" y="265">ε3</tspan></text><rect x="250" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="279" y="200">parentes</tspan></text><circle cx="279" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="279" y="265">ε4</tspan></text><rect x="324" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="353" y="200">energia</tspan></text><circle cx="353" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="353" y="265">ε5</tspan></text><rect x="398" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="427" y="200">disposto</tspan></text><circle cx="427" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="427" y="265">ε6</tspan></text><rect x="472" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="501" y="200">projetos</tspan></text><circle cx="501" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="501" y="265">ε7</tspan></text><rect x="546" y="180" width="58" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="575" y="200">rende</tspan></text><circle cx="575" cy="260" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="575" y="265">ε8</tspan></text></svg>
<figcaption>Modelo de dois fatores correlacionados (oito itens de felicidade simulados). Cada item carrega essencialmente em um fator; o erro ε é a parte única do item. Valores: cargas estimadas (padrão oblimin).</figcaption>
</figure>

<h3>Comunalidade e unicidade</h3>
<p>Para fatores não correlacionados, a variância de um item padronizado se divide em duas partes:</p>
<div class="formula">\[ 1=\underbrace{\sum_{j=1}^{m}\lambda_{ij}^2}_{h_i^2\ (\text{comunalidade})}+\underbrace{u_i^2}_{\text{unicidade}} \]</div>
<ul>
<li><b>Comunalidade</b> \( h_i^2 \): fração da variância do item explicada pelos fatores comuns (é o \( R^2 \) de regredir o item nos fatores).</li>
<li><b>Unicidade</b> \( u_i^2=1-h_i^2 \): o que sobra, variância única (específica + erro).</li>
</ul>
<p>Com fatores correlacionados, a comunalidade inclui também o termo cruzado \( 2\lambda_{i1}\lambda_{i2}\phi_{12} \).</p>

<h3>Do modelo à matriz de correlações</h3>
<p>Em forma matricial, a matriz de correlações dos itens que o modelo "prevê" é:</p>
<div class="formula">\[ \mathbf{R}=\boldsymbol\Lambda\,\boldsymbol\Phi\,\boldsymbol\Lambda^{\top}+\boldsymbol\Psi \]</div>
<p>com \( \boldsymbol\Lambda \) a matriz de cargas, \( \boldsymbol\Phi \) a de correlações entre fatores e \( \boldsymbol\Psi \) a diagonal das unicidades. Com um só fator, simplifica-se a \( r_{ij}=\lambda_i\lambda_j \), a mesma fórmula do capítulo 1.</p>

<div class="exemplo"><h4>Previsão de correlação e comunalidade</h4>
<p>Num fator único, \( \lambda_1=0{,}80 \) e \( \lambda_2=0{,}70 \): correlação prevista \( 0{,}80\times0{,}70=0{,}56 \). Comunalidades: \( 0{,}64 \) e \( 0{,}49 \); unicidades: \( 0{,}36 \) e \( 0{,}51 \).</p></div>

<h3>Graus de liberdade e teste do modelo</h3>
<p>Com \( k \) itens há \( k(k+1)/2 \) dados na matriz de correlações (variâncias e correlações distintas). O modelo com \( m \) fatores estima parâmetros (cargas e unicidades), com \( m(m-1)/2 \) restrições de identificação para a rotação. Os graus de liberdade resultam em:</p>
<div class="formula">\[ gl=\frac{(k-m)^2-(k+m)}{2} \]</div>
<p>Para \( k=4 \) e \( m=1 \): \( (9-5)/2=2 \) (10 dados menos 8 parâmetros). Para \( k=8 \) e \( m=2 \): \( (36-10)/2=13 \). Esse \( gl \) vai ao teste qui-quadrado do ajuste, que testa se o modelo reproduz a matriz de correlações. Como regra prática, razões \( \chi^2/gl \) maiores que 2 sugerem rejeitar o modelo (uma heurística, não um teste formal); veja também RMSEA e TLI na seção 5-8.</p>

<h3>EFA não é análise de componentes principais (PCA)</h3>
<table>
<tr><th></th><th>Análise fatorial (EFA)</th><th>Componentes principais (PCA)</th></tr>
<tr><td>Objetivo</td><td>Modelar a variância <b>comum</b> (causa latente)</td><td>Resumir a variância <b>total</b> em poucas combinações</td></tr>
<tr><td>Termo único</td><td>Sim (\( \varepsilon_i \)), na diagonal usa comunalidades</td><td>Não; diagonal = 1</td></tr>
<tr><td>Modelo de medida</td><td>Reflexivo: o fator causa os itens</td><td>Descritivo: o componente é resultado dos itens</td></tr>
<tr><td>Cargas</td><td>Menores, sem inflar pelo erro</td><td>Maiores (inflam)</td></tr>
</table>

<div class="quiz" data-correta="3">
  <p>Um item tem carga 0,60 em um único fator. Qual a comunalidade e a unicidade?</p>
  <ol><li>0,60 e 0,40</li><li>0,36 e 0,40</li><li>0,36 e 0,64</li></ol>
  <div class="explica">Comunalidade \( =0{,}60^2=0{,}36 \); unicidade \( =1-0{,}36=0{,}64 \).</div>
</div>

<div class="sintese"><ul>
<li>\( X_i=\sum_j\lambda_{ij}F_j+\varepsilon_i \); comunalidade \( h^2=\sum\lambda^2 \) (ortogonal); unicidade \( u^2=1-h^2 \).</li>
<li>\( \mathbf R=\boldsymbol\Lambda\boldsymbol\Phi\boldsymbol\Lambda^\top+\boldsymbol\Psi \); com um fator, \( r_{ij}=\lambda_i\lambda_j \).</li>
<li>\( gl=[(k-m)^2-(k+m)]/2 \); EFA modela a variância comum, PCA a total.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-3',
      titulo: 'Objetivo, aplicações e um exemplo: depressão maior',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Um psicólogo aplica 4 itens sobre sintomas de depressão a 300 pacientes internados. Ele quer saber se os 4 itens medem <b>uma coisa só</b> (um fator "depressão maior") ou mais de uma. Esse é o tipo de pergunta que a EFA responde.</p>

<div class="ideia"><p><b>Ideia central:</b> o objetivo da EFA é transformar um grande número de variáveis observadas em um número pequeno e interpretável de fatores comuns. Ela é <b>descritiva e exploratória</b>: serve para descobrir a estrutura, obter evidência de validade de construto e, depois, escorar os respondentes.</p></div>

<h3>Onde se usa</h3>
<ul>
<li><b>Psicologia e saúde mental:</b> estrutura de escalas de depressão, ansiedade, qualidade de vida (domínios do WHOQOL-BREF).</li>
<li><b>Educação:</b> dimensões de proficiência e de motivação.</li>
<li><b>Pesquisa de mercado e ciências sociais:</b> segmentar atitudes e preferências.</li>
<li><b>Outras áreas:</b> morfometria (tamanho corporal), química, genética: sempre que muitas variáveis medem poucos traços ocultos (Kaplunovsky, 2004).</li>
</ul>

<h3>Requisitos práticos</h3>
<ul>
<li>Dados em formato <i>wide</i>: uma linha por respondente, uma coluna por item; observações independentes.</li>
<li>Itens podem ser dicotômicos, politômicos, ordinais ou intervalares; os fatores são latentes e intervalares.</li>
<li>Em geral, analisa-se a <b>matriz de correlações</b> (que padroniza os itens). A de covariâncias é mais comum na CFA.</li>
<li>Tamanho da amostra: não há número mágico. Uma referência prática é pelo menos 200 casos, ou 5 a 10 por item; mas com comunalidades altas e fatores bem definidos, amostras menores bastam (MacCallum et al., 1999).</li>
</ul>

<h3>Agora em R</h3>
<p>Quatro itens de depressão simulados por um fator (cargas verdadeiras 0,82; 0,78; 0,72; 0,65). A EFA com um fator estima as cargas, comunalidades (<code>h2</code>) e unicidades (<code>u2</code>).</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(14)
dep &lt;- psych::sim.congeneric(loads = c(0.82, 0.78, 0.72, 0.65), N = 300, short = FALSE)$observed
colnames(dep) &lt;- c("humor", "interesse", "energia", "valor")
round(cor(dep), 2)

ajuste &lt;- psych::fa(dep, nfactors = 1)               # um fator, extração minres (padrão)
print(ajuste$loadings, cutoff = 0)                   # cargas
round(cbind(h2 = ajuste$communality, u2 = ajuste$uniquenesses), 2)
round(c(chi2 = ajuste$STATISTIC, gl = ajuste$dof, p = ajuste$PVAL), 3)</pre>
<p>Observe: todas as cargas são altas e positivas; \( h^2 \) é o quadrado da carga e \( u^2 \) seu complemento; o qui-quadrado tem 2 graus de liberdade (\( k=4 \), \( m=1 \)), exatamente a conta da seção anterior; um \( p \) alto significa que o modelo de um fator <i>não é rejeitado</i>. Em depressão maior, a escala se comporta como unidimensional, o que respalda somar os 4 itens.</p>

<div class="quiz" data-correta="1">
  <p>Por que, na EFA, se costuma usar a matriz de correlações em vez da de covariâncias?</p>
  <ol><li>Porque ela padroniza os itens, tornando-os comparáveis</li><li>Porque ela tem mais informação</li><li>Porque a covariância não existe para itens ordinais</li></ol>
  <div class="explica">A matriz de correlações equivale a padronizar os itens (variância 1), o que ajuda quando as unidades ou escalas diferem. Na CFA, a matriz de covariâncias é a mais usada.</div>
</div>

<div class="sintese"><ul>
<li>EFA: reduzir muitas variáveis a poucos fatores interpretáveis; descritiva e exploratória.</li>
<li>Dados <i>wide</i>, observações independentes, matriz de correlações; amostra de pelo menos ~200 como referência.</li>
<li>Saída: cargas, \( h^2 \), \( u^2 \), variância explicada e teste do modelo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-4',
      titulo: 'Os dados servem? Condição, KMO e Bartlett',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Antes de rodar a EFA, pergunte: a matriz de correlações tem estrutura suficiente para ser fatorada? Se os itens forem quase independentes, não há o que agrupar. Se forem quase idênticos, a matriz fica instável. Três verificações rápidas respondem a isso.</p>

<div class="ideia"><p><b>Ideia central:</b> a EFA precisa de uma matriz de correlações <b>nem tão vazia</b> (itens independentes) <b>nem tão redundante</b> (itens quase colineares).</p></div>

<h3>1) Índice de condição</h3>
<p>A matriz de correlações pode ser decomposta em valores singulares. Se o maior valor for muito maior que o menor, a matriz fica quase singular (determinante perto de zero) e as contas, que usam a sua inversa, ficam numericamente instáveis. O <b>índice de condição</b> mede isso:</p>
<div class="formula">\[ \mathrm{CI}=\sqrt{\frac{\max(\mathrm{sv})}{\min(\mathrm{sv})}} \]</div>
<p>Valores acima de cerca de 30 anunciam instabilidade e põem a análise em risco. Um determinante próximo de zero também sinaliza colinearidade (itens quase repetidos); um determinante igual a 1 indicaria itens totalmente independentes.</p>

<h3>2) Teste de esfericidade de Bartlett</h3>
<p>Testa a hipótese nula \( H_0:\ \mathbf R=\mathbf I \) (matriz de correlações é a identidade: itens não correlacionados). Estatística, com \( n \) casos e \( k \) itens:</p>
<div class="formula">\[ \chi^2=-\left[(n-1)-\frac{2k+5}{6}\right]\ln|\mathbf R|,\qquad gl=\frac{k(k-1)}{2} \]</div>
<p>Queremos <b>rejeitar</b> \( H_0 \) (há correlações para fatorar). Mas com amostras grandes qualquer matriz leva a \( p<0{,}05 \): é um teste necessário, longe de suficiente.</p>

<h3>3) KMO e MSA</h3>
<p>O índice de Kaiser-Meyer-Olkin compara as correlações simples entre itens com as correlações <b>parciais</b> (o que resta depois de controlar os outros itens):</p>
<div class="formula">\[ \mathrm{KMO}=\frac{\sum_{i\ne j}r_{ij}^2}{\sum_{i\ne j}r_{ij}^2+\sum_{i\ne j}p_{ij}^2} \]</div>
<p>Se os itens compartilham fatores comuns, as correlações parciais são pequenas e o KMO se aproxima de 1. O <b>MSA</b> (<i>measure of sampling adequacy</i>) é o mesmo cálculo para cada item, indicando se ele "pertence" ao grupo. Valores de referência de Kaiser (1970, 1974):</p>
<table>
<tr><th>KMO / MSA</th><th>Leitura tradicional</th></tr>
<tr><td>≥ 0,90</td><td>Excelente ("maravilhoso")</td></tr>
<tr><td>0,80 a 0,89</td><td>Meritório</td></tr>
<tr><td>0,70 a 0,79</td><td>Mediano</td></tr>
<tr><td>0,60 a 0,69</td><td>Medíocre</td></tr>
<tr><td>0,50 a 0,59</td><td>Ruim</td></tr>
<tr><td>&lt; 0,50</td><td>Inaceitável</td></tr>
</table>
<p>O limite mínimo, tanto para o KMO global quanto para cada MSA, é geralmente 0,50. Um item com MSA muito baixo é candidato a sair.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="psych,GPArotation,MASS">set.seed(2028)
n &lt;- 300
Phi &lt;- matrix(c(1, 0.45, 0.45, 1), 2)
F &lt;- MASS::mvrnorm(n, c(0, 0), Phi)
L &lt;- rbind(cbind(c(.78, .72, .68, .62), 0), cbind(0, c(.80, .74, .70, .60)))
erro &lt;- sqrt(1 - diag(L %*% Phi %*% t(L)))
lat &lt;- F %*% t(L) + sapply(erro, function(s) rnorm(n, 0, s))
X &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1.2, -0.4, 0.4, 1.2, Inf)))))
names(X) &lt;- c("amigos", "gente", "festas", "parentes", "energia", "disposto", "projetos", "rende")

R &lt;- cor(X)
round(det(R), 3)                                   # determinante (longe de zero)
sv &lt;- svd(R)$d
round(sqrt(max(sv) / min(sv)), 2)                  # índice de condição (alerta se &gt; 30)

k &lt;- psych::KMO(R)
round(k$MSA, 2)                                    # KMO global
round(k$MSAi, 2)                                   # MSA de cada item

b &lt;- psych::cortest.bartlett(R, n = n)
round(c(chi2 = b$chisq, gl = b$df), 1); b$p.value
-((n - 1) - (2 * 8 + 5) / 6) * log(det(R))         # mesma estatística, calculada à mão</pre>
<p>Observe: determinante de 0,096 (longe de zero), índice de condição 2,8 (muito abaixo de 30), KMO global de 0,82 ("meritório") com MSA entre 0,77 e 0,85 em todos os itens, e Bartlett com \( \chi^2=691{,}9 \) e 28 graus de liberdade (\( p \) praticamente zero). A conta manual reproduz o valor do psych. Os dados estão em boa forma para a EFA.</p>

<div class="atencao"><p><b>Pegadinha:</b> Bartlett significativo e KMO alto dizem que a matriz é <i>fatorável</i>, não que a estrutura seja a que você espera. Eles não indicam quantos fatores existem (próxima seção).</p></div>

<div class="quiz" data-correta="2">
  <p>Uma matriz de correlações com determinante igual a 0,0000001 e índice de condição 250 indica:</p>
  <ol><li>Itens perfeitamente independentes, ideais para EFA</li><li>Alta colinearidade: risco de instabilidade numérica</li><li>Matriz identidade</li></ol>
  <div class="explica">Determinante perto de zero e índice de condição muito acima de 30 sugerem itens quase redundantes e matriz quase singular.</div>
</div>

<div class="sintese"><ul>
<li>Índice de condição \( \sqrt{\max(sv)/\min(sv)} \): alerta acima de ~30; determinante perto de 0 sugere colinearidade.</li>
<li>Bartlett testa \( \mathbf R=\mathbf I \); KMO/MSA: correlação simples vs parcial (≥ 0,80 bom; mínimo ~0,50).</li>
<li>Estes testes dizem se é possível fatorar, não quantos fatores existem.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-5',
      titulo: 'Quantos fatores? Análise paralela, declive e Kaiser',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Esta é a decisão mais importante da EFA, e a mais difícil: quantos fatores reter? Poucos demais misturam dimensões; demais cria fatores sem sentido.</p>

<div class="ideia"><p><b>Ideia central:</b> nenhum critério é infalível. Use vários (análise paralela, declive, e outros) e decida junto com a <b>teoria</b> e a <b>interpretabilidade</b> da solução.</p></div>

<table>
<tr><th>Critério</th><th>Regra</th><th>Avaliação</th></tr>
<tr><td><b>Kaiser-Guttman</b></td><td>Reter fatores com autovalor da matriz de correlações &gt; 1</td><td>Simples, mas tende a reter fatores demais ou de menos; não recomendado sozinho</td></tr>
<tr><td><b>Gráfico de declive</b> (<i>scree</i>, Cattell, 1966)</td><td>Reter fatores antes do "cotovelo" da curva dos autovalores</td><td>Subjetivo</td></tr>
<tr><td><b>Análise paralela</b> (Horn, 1965)</td><td>Reter fatores cujo autovalor supera o de dados aleatórios com a mesma dimensão</td><td>Um dos critérios mais recomendados</td></tr>
<tr><td><b>MAP (Velicer) e VSS</b></td><td>Mínimo da média das correlações parciais ao quadrado; estrutura muito simples</td><td>Complementares (<code>psych::VSS</code>)</td></tr>
<tr><td><b>Ajuste e interpretabilidade</b></td><td>Qui-quadrado, RMSEA, TLI; fatores com sentido e ≥ 3 itens fortes</td><td>Essenciais</td></tr>
</table>

<h3>Como funciona a análise paralela</h3>
<p>Imagine fatorar uma matriz de dados <i>aleatórios</i> (sem estrutura) com a mesma quantidade de itens e casos. Mesmo sem estrutura, o primeiro autovalor sai acima de zero por acaso. A análise paralela gera muitas dessas matrizes aleatórias, calcula seus autovalores e só mantém os fatores dos dados reais que <b>ultrapassam</b> os do acaso.</p>

<figure class="diagrama">
<svg viewBox="0 0 560 250" width="560" role="img" aria-label="Gráfico de declive e análise paralela"><line x1="55" y1="190" x2="525" y2="190" style="stroke:currentColor"/><line x1="55" y1="40" x2="55" y2="190" style="stroke:currentColor"/><line x1="51" y1="172.35294117647058" x2="55" y2="172.35294117647058" style="stroke:currentColor"/><text x="46" y="176.35294117647058" text-anchor="end" style="fill:currentColor;font-size:11.5px;">0</text><line x1="51" y1="128.23529411764707" x2="55" y2="128.23529411764707" style="stroke:currentColor"/><text x="46" y="132.23529411764707" text-anchor="end" style="fill:currentColor;font-size:11.5px;">1</text><line x1="51" y1="84.11764705882352" x2="55" y2="84.11764705882352" style="stroke:currentColor"/><text x="46" y="88.11764705882352" text-anchor="end" style="fill:currentColor;font-size:11.5px;">2</text><line x1="51" y1="40" x2="55" y2="40" style="stroke:currentColor"/><text x="46" y="44" text-anchor="end" style="fill:currentColor;font-size:11.5px;">3</text><line x1="55" y1="172.35294117647058" x2="525" y2="172.35294117647058" style="stroke:var(--muted);stroke-dasharray:3 4"/><polyline points="70,147.6470588235294 132.85714285714286,164.41176470588235 195.71428571428572,167.5 258.57142857142856,170.14705882352942 321.42857142857144,172.35294117647058 384.2857142857143,175 447.1428571428571,177.20588235294116 510,180.2941176470588" style="fill:none;stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/><polyline points="70,56.76470588235293 132.85714285714286,133.52941176470588 195.71428571428572,171.47058823529412 258.57142857142856,176.3235294117647 321.42857142857144,179.85294117647058 384.2857142857143,180.2941176470588 447.1428571428571,180.73529411764707 510,184.26470588235293" style="fill:none;stroke:var(--c1);stroke-width:2.5"/><circle cx="70" cy="56.76470588235293" r="4.5" style="fill:var(--c1)"/><text x="70" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">1</text><circle cx="132.85714285714286" cy="133.52941176470588" r="4.5" style="fill:var(--c1)"/><text x="132.85714285714286" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">2</text><circle cx="195.71428571428572" cy="171.47058823529412" r="4.5" style="fill:var(--c1)"/><text x="195.71428571428572" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">3</text><circle cx="258.57142857142856" cy="176.3235294117647" r="4.5" style="fill:var(--c1)"/><text x="258.57142857142856" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">4</text><circle cx="321.42857142857144" cy="179.85294117647058" r="4.5" style="fill:var(--c1)"/><text x="321.42857142857144" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">5</text><circle cx="384.2857142857143" cy="180.2941176470588" r="4.5" style="fill:var(--c1)"/><text x="384.2857142857143" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">6</text><circle cx="447.1428571428571" cy="180.73529411764707" r="4.5" style="fill:var(--c1)"/><text x="447.1428571428571" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">7</text><circle cx="510" cy="184.26470588235293" r="4.5" style="fill:var(--c1)"/><text x="510" y="207" text-anchor="middle" style="fill:currentColor;font-size:12px;">8</text><circle cx="70" cy="147.6470588235294" r="3.5" style="fill:var(--c2)"/><circle cx="132.85714285714286" cy="164.41176470588235" r="3.5" style="fill:var(--c2)"/><circle cx="195.71428571428572" cy="167.5" r="3.5" style="fill:var(--c2)"/><circle cx="258.57142857142856" cy="170.14705882352942" r="3.5" style="fill:var(--c2)"/><circle cx="321.42857142857144" cy="172.35294117647058" r="3.5" style="fill:var(--c2)"/><circle cx="384.2857142857143" cy="175" r="3.5" style="fill:var(--c2)"/><circle cx="447.1428571428571" cy="177.20588235294116" r="3.5" style="fill:var(--c2)"/><circle cx="510" cy="180.2941176470588" r="3.5" style="fill:var(--c2)"/><text x="290" y="240" text-anchor="middle" style="fill:var(--muted);font-size:12.5px;">número do fator</text><text transform="translate(14 115) rotate(-90)" text-anchor="middle" style="fill:var(--muted);font-size:12.5px">autovalor</text><line x1="285" y1="40" x2="315" y2="40" style="stroke:var(--c1);stroke-width:2.5"/><text x="322" y="44" text-anchor="start" style="fill:currentColor;font-size:12.5px;">dados reais</text><line x1="285" y1="60" x2="315" y2="60" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/><text x="322" y="64" text-anchor="start" style="fill:currentColor;font-size:12.5px;">dados aleatórios (análise paralela)</text></svg>
<figcaption>Gráfico de declive (<i>scree</i>) com análise paralela. Retêm-se os fatores cujo autovalor real está acima da curva dos dados aleatórios: aqui, os dois primeiros.</figcaption>
</figure>

<h3>Agora em R</h3>
<p>Analisamos os 8 itens de felicidade com <code>psych::fa.parallel</code>, e também o critério de Kaiser. Depois, um caso real mais difícil: os 25 itens do <code>psych::bfi</code> (personalidade, cinco fatores teóricos).</p>
<pre class="r" data-pacotes="psych,GPArotation,MASS">options(mc.cores = 1)        # webR: sem processamento paralelo (no seu R, pode omitir)
set.seed(2028)
n &lt;- 300
Phi &lt;- matrix(c(1, 0.45, 0.45, 1), 2)
F &lt;- MASS::mvrnorm(n, c(0, 0), Phi)
L &lt;- rbind(cbind(c(.78, .72, .68, .62), 0), cbind(0, c(.80, .74, .70, .60)))
erro &lt;- sqrt(1 - diag(L %*% Phi %*% t(L)))
lat &lt;- F %*% t(L) + sapply(erro, function(s) rnorm(n, 0, s))
X &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1.2, -0.4, 0.4, 1.2, Inf)))))
names(X) &lt;- c("amigos", "gente", "festas", "parentes", "energia", "disposto", "projetos", "rende")

round(eigen(cor(X))$values, 2)         # autovalores: Kaiser conta os &gt; 1
pa &lt;- psych::fa.parallel(X, fa = "fa", plot = FALSE)
round(pa$fa.values, 2)                  # autovalores dos dados reais (matriz reduzida)
round(pa$fa.sim, 2)                     # autovalores de dados aleatórios
pa$nfact                                # número de fatores sugerido</pre>
<p>Observe: dois autovalores acima de 1 (3,27 e 1,56), e a análise paralela concorda: só os dois primeiros fatores reais (2,62 e 0,88) superam os aleatórios (0,56 e 0,18). Sugestão: 2 fatores, coerente com os dois blocos de itens.</p>

<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
bfi25 &lt;- psych::bfi[, 1:25]              # 25 itens de personalidade (2800 respondentes, com faltantes)
pa5 &lt;- psych::fa.parallel(bfi25, fa = "fa", plot = FALSE)
round(pa5$fa.values[1:7], 2)
pa5$nfact</pre>
<p>Observe: a teoria prevê cinco fatores (Neuroticismo, Extroversão, Conscienciosidade, Amabilidade e Abertura), mas a análise paralela sugere <b>6</b>, porque com 2800 respondentes ela detecta até fatores pequenos, e o sexto autovalor real (0,26) ainda supera o aleatório. Isso mostra que ela não deve ser usada sozinha: comparam-se as soluções com 5 e 6 fatores e escolhe-se a mais interpretável e coerente com a teoria.</p>

<div class="atencao"><p><b>Pegadinha:</b> a análise paralela fica sensível ao tamanho amostral: com \( n \) muito grande, tende a indicar fatores pequenos e sem relevância prática. Já o critério de Kaiser (autovalor &gt; 1) vale para a matriz com 1 na diagonal, e é o mais criticado.</p></div>

<div class="quiz" data-correta="3">
  <p>A análise paralela sugere 4 fatores, mas o quarto tem só 2 itens com cargas baixas e sem sentido teórico. O que fazer?</p>
  <ol><li>Reter 4, pois o critério estatístico manda</li><li>Reter 10 para garantir</li><li>Comparar a solução de 3 e de 4 fatores e escolher a mais interpretável e consistente com a teoria</li></ol>
  <div class="explica">Nenhum critério é definitivo: a decisão combina evidência estatística, interpretabilidade e teoria.</div>
</div>

<div class="sintese"><ul>
<li>Critérios: Kaiser (frágil), declive (subjetivo), análise paralela (recomendada), MAP/VSS, ajuste e interpretabilidade.</li>
<li>Análise paralela: retém fatores acima dos de dados aleatórios.</li>
<li>Sempre combine com a teoria; no bfi, ela sugere 6 enquanto a teoria prevê 5.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-6',
      titulo: 'Extração: como estimar as cargas',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Decidido o número de fatores, falta estimar as cargas. Existem vários algoritmos, chamados <b>métodos de extração</b>. Eles respondem à mesma pergunta ("quais cargas reproduzem melhor a matriz de correlações?"), mas com critérios de "melhor" diferentes.</p>

<table>
<tr><th>Método (<code>fm</code> no psych)</th><th>Critério</th><th>Quando usar</th></tr>
<tr><td><b>minres</b> (mínimos resíduos; padrão)</td><td>Minimiza a soma dos quadrados dos resíduos entre a matriz observada e a reproduzida</td><td>Robusto, sem exigir normalidade; boa escolha geral</td></tr>
<tr><td><b>pa</b> (eixos principais)</td><td>Iteração: usa comunalidades estimadas e refaz até convergir</td><td>Clássico; resultados parecidos com minres</td></tr>
<tr><td><b>ml</b> (máxima verossimilhança)</td><td>Maximiza a verossimilhança sob normalidade multivariada</td><td>Dá testes e intervalos formais; sensível à violação de normalidade</td></tr>
<tr><td><b>PCA</b> (<code>principal</code>)</td><td>Componentes da variância <b>total</b></td><td>Não é análise fatorial: resumo de dados</td></tr>
</table>

<div class="ideia"><p><b>Ideia central:</b> com dados bem comportados, minres, eixos principais e máxima verossimilhança dão soluções praticamente iguais; as diferenças aparecem com amostras pequenas, comunalidades baixas ou violações de normalidade. A PCA, ao contrário, dá cargas <b>sistematicamente maiores</b>, porque trata a variância única como se fosse comum.</p></div>

<p>Para itens ordinais com poucas categorias, a correlação de partida deve ser a policórica (capítulo 2): <code>fa(X, cor = "poly")</code>; o capítulo 7 trata da análise fatorial de itens ordinais com mais cuidado.</p>

<h3>Agora em R</h3>
<p>Extraímos dois fatores dos 8 itens por três métodos e pela PCA, e comparamos, para cada item, a sua maior carga.</p>
<pre class="r" data-pacotes="psych,GPArotation,MASS">options(mc.cores = 1)
set.seed(2028)
n &lt;- 300
Phi &lt;- matrix(c(1, 0.45, 0.45, 1), 2)
F &lt;- MASS::mvrnorm(n, c(0, 0), Phi)
L &lt;- rbind(cbind(c(.78, .72, .68, .62), 0), cbind(0, c(.80, .74, .70, .60)))
erro &lt;- sqrt(1 - diag(L %*% Phi %*% t(L)))
lat &lt;- F %*% t(L) + sapply(erro, function(s) rnorm(n, 0, s))
X &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1.2, -0.4, 0.4, 1.2, Inf)))))
names(X) &lt;- c("amigos", "gente", "festas", "parentes", "energia", "disposto", "projetos", "rende")

maior &lt;- function(m) apply(abs(unclass(m$loadings)), 1, max)     # maior carga de cada item
res &lt;- cbind(
  minres = maior(psych::fa(X, 2, rotate = "oblimin", fm = "minres")),
  pa     = maior(psych::fa(X, 2, rotate = "oblimin", fm = "pa")),
  ml     = maior(psych::fa(X, 2, rotate = "oblimin", fm = "ml")),
  pca    = maior(psych::principal(X, 2, rotate = "oblimin"))
)
round(res, 2)</pre>
<p>Observe que as três primeiras colunas são quase iguais, enquanto a PCA infla todas as cargas (por exemplo, 0,85 contra 0,81 em <code>energia</code> e 0,73 contra 0,59 em <code>rende</code>, o item mais "ruidoso").</p>

<div class="atencao"><p><b>Pegadinha:</b> usar PCA e chamá-la de análise fatorial é um erro frequente (inclusive porque alguns programas a oferecem como padrão). Se o seu modelo é "o fator causa os itens" (reflexivo), a PCA não é o método.</p></div>

<div class="quiz" data-correta="1">
  <p>Qual método de extração dá, em geral, cargas maiores por incluir a variância única?</p>
  <ol><li>PCA</li><li>Máxima verossimilhança</li><li>Mínimos resíduos</li></ol>
  <div class="explica">A PCA usa 1 na diagonal da matriz de correlações, o que equivale a assumir que toda variância do item é comum.</div>
</div>

<div class="sintese"><ul>
<li>Extração: minres (padrão), eixos principais e ML dão resultados semelhantes com dados bem-comportados.</li>
<li>ML permite testes formais; minres é robusto.</li>
<li>PCA não é análise fatorial: infla as cargas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-7',
      titulo: 'Rotação: ortogonal × oblíqua',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Depois da extração, as cargas costumam ficar "borradas": vários itens carregam em vários fatores ao mesmo tempo, difícil de interpretar. Uma curiosidade matemática vem em socorro: as mesmas correlações podem ser reproduzidas por infinitos conjuntos de cargas, obtidos <b>girando</b> os eixos dos fatores. Escolhemos o giro que torna a solução mais interpretável.</p>

<div class="ideia"><p><b>Ideia central:</b> a rotação não muda o ajuste do modelo nem as comunalidades; ela só reposiciona os eixos para obter uma <b>estrutura simples</b> (Thurstone): cada item carrega forte em <i>um</i> fator e perto de zero nos demais.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 440 380" width="440" role="img" aria-label="Rotação oblíqua: eixos passando pelos grupos de itens"><defs><marker id="rt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--c1)"/></marker></defs><circle cx="220" cy="190" r="150" style="fill:none;stroke:var(--muted);stroke-dasharray:3 4"/><line x1="58" y1="190" x2="382" y2="190" style="stroke:var(--muted);stroke-width:1.5"/><line x1="220" y1="28" x2="220" y2="352" style="stroke:var(--muted);stroke-width:1.5"/><text x="62" y="206" text-anchor="start" style="fill:var(--muted);font-size:11.5px;">F₁ (sem rotação)</text><text x="226" y="24" text-anchor="start" style="fill:var(--muted);font-size:11.5px;">F₂ (sem rotação)</text><line x1="220" y1="190" x2="352.38580660592936" y2="86.5688721452894" marker-end="url(#rt)" style="stroke:var(--c1);stroke-width:2.2"/><text x="360.38580660592936" y="82.5688721452894" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">Fator A</text><line x1="220" y1="190" x2="369.6890960636458" y2="266.27040395624385" marker-end="url(#rt)" style="stroke:var(--c1);stroke-width:2.2"/><text x="373.6890960636458" y="282.27040395624385" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">Fator B</text><circle cx="319.48450870660497" cy="122.89685158351037" r="6" style="fill:var(--c2)"/><circle cx="300.4346665274927" cy="122.50730098291338" r="6" style="fill:var(--c2)"/><circle cx="302.00473723860625" cy="110.80894576767432" r="6" style="fill:var(--c2)"/><circle cx="294.27310243439825" cy="134.03120284685951" r="6" style="fill:var(--c2)"/><circle cx="326.8848185441843" cy="237.5881872398686" r="6" style="fill:var(--c3)"/><circle cx="308.33459118601274" cy="241" r="6" style="fill:var(--c3)"/><circle cx="321.4868030448781" cy="226.93817547917223" r="6" style="fill:var(--c3)"/><circle cx="295.4803511150882" cy="239.01751315135243" r="6" style="fill:var(--c3)"/><text x="120" y="90" text-anchor="middle" style="fill:var(--c2);font-size:12px;font-weight:700;">itens do grupo A</text><text x="120" y="290" text-anchor="middle" style="fill:var(--c3);font-size:12px;font-weight:700;">itens do grupo B</text><path d="M275 156 A60 60 0 0 1 275 217" style="fill:none;stroke:var(--c4);stroke-width:1.5"/><text x="318" y="193" text-anchor="middle" style="fill:var(--c4);font-size:12px;font-weight:700;">65°</text></svg>
<figcaption>Cada ponto é um item posicionado por suas cargas nos eixos F₁ e F₂ (cinza). Uma rotação <b>oblíqua</b> gira os eixos (azul) até passarem pelos aglomerados de itens; o ângulo entre eles (65°) corresponde a uma correlação entre fatores de cos 65° ≈ 0,42. A <b>ortogonal</b> manteria os eixos a 90°.</figcaption>
</figure>

<table>
<tr><th></th><th>Ortogonal (ex.: <b>varimax</b>)</th><th>Oblíqua (ex.: <b>oblimin</b>, <b>promax</b>)</th></tr>
<tr><td>Eixos</td><td>Mantidos a 90°</td><td>Livres para formar outro ângulo</td></tr>
<tr><td>Fatores</td><td>Forçados a ser <b>não correlacionados</b></td><td>Podem se correlacionar (matriz \( \boldsymbol\Phi \))</td></tr>
<tr><td>Saída</td><td>Uma matriz de cargas</td><td>Matriz de <b>padrão</b> (regressão), de <b>estrutura</b> (correlações item-fator) e \( \boldsymbol\Phi \)</td></tr>
<tr><td>Quando</td><td>Se há razão teórica para fatores independentes</td><td>Quando os construtos têm relação (quase sempre em psicologia e saúde)</td></tr>
</table>
<p>Na prática, <b>comece pela oblíqua</b>: se a correlação entre fatores sair perto de zero, o resultado se aproxima do varimax; se for substancial (por exemplo, acima de 0,30), forçar ortogonalidade distorce as cargas. Interprete a <i>matriz de padrão</i> (é a que o psych imprime em <code>$loadings</code>).</p>

<h3>Agora em R</h3>
<p>Rodamos dois fatores com varimax e com oblimin e comparamos. As cargas pequenas (abaixo de 0,20) ficam em branco.</p>
<pre class="r" data-pacotes="psych,GPArotation,MASS">options(mc.cores = 1)
set.seed(2028)
n &lt;- 300
Phi &lt;- matrix(c(1, 0.45, 0.45, 1), 2)
F &lt;- MASS::mvrnorm(n, c(0, 0), Phi)
L &lt;- rbind(cbind(c(.78, .72, .68, .62), 0), cbind(0, c(.80, .74, .70, .60)))
erro &lt;- sqrt(1 - diag(L %*% Phi %*% t(L)))
lat &lt;- F %*% t(L) + sapply(erro, function(s) rnorm(n, 0, s))
X &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1.2, -0.4, 0.4, 1.2, Inf)))))
names(X) &lt;- c("amigos", "gente", "festas", "parentes", "energia", "disposto", "projetos", "rende")

vm &lt;- psych::fa(X, nfactors = 2, rotate = "varimax", fm = "minres")
ob &lt;- psych::fa(X, nfactors = 2, rotate = "oblimin", fm = "minres")
print(vm$loadings, cutoff = 0.2)       # ortogonal
print(ob$loadings, cutoff = 0.2)       # oblíqua (matriz de padrão)
round(ob$Phi, 2)                       # correlação entre os fatores
round(rbind(varimax = vm$communality, oblimin = ob$communality), 2)   # comunalidades iguais</pre>
<p>Observe: a estrutura é a mesma nas duas, mas na oblimin a correlação estimada entre os fatores é cerca de 0,42 e as cargas cruzadas diminuem; as comunalidades são idênticas, confirmando que a rotação não altera o ajuste. Se o varimax tivesse forçado fatores independentes, parte da correlação real (0,42) apareceria como cargas cruzadas pequenas.</p>

<div class="atencao"><p><b>Pegadinha:</b> "rotação" não é um truque para "fazer dar certo". Ela altera a interpretação, não o ajuste. Escolha o tipo de rotação por critério teórico antes de olhar os dados, e relate-o.</p></div>

<div class="quiz" data-correta="2">
  <p>Dois construtos (por exemplo, ansiedade e depressão) são esperados como correlacionados. Que rotação é mais coerente?</p>
  <ol><li>Varimax</li><li>Oblimin ou promax</li><li>Nenhuma rotação</li></ol>
  <div class="explica">Rotações oblíquas permitem correlação entre fatores. Varimax forçaria independência, o que contraria a teoria.</div>
</div>

<div class="sintese"><ul>
<li>Rotação reposiciona os eixos para estrutura simples; não muda ajuste nem comunalidade.</li>
<li>Ortogonal (varimax): fatores independentes; oblíqua (oblimin, promax): fatores correlacionados.</li>
<li>Prefira oblíqua; interprete a matriz de padrão e relate \( \boldsymbol\Phi \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-8',
      titulo: 'Interpretar cargas e comunalidades e relatar',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Você tem a saída. O que ler primeiro? Quais cargas "contam"? Como escrever o resultado num artigo?</p>

<h3>Como ler a saída do <code>psych::fa</code></h3>
<table>
<tr><th>Elemento</th><th>Significado</th></tr>
<tr><td>Cargas (<code>MR1</code>, <code>MR2</code>...)</td><td>Cargas padronizadas da matriz de padrão: força da associação item-fator</td></tr>
<tr><td><code>h2</code></td><td>Comunalidade: fração da variância do item explicada pelos fatores</td></tr>
<tr><td><code>u2</code></td><td>Unicidade \( =1-h^2 \)</td></tr>
<tr><td><code>com</code></td><td>Complexidade: nº "efetivo" de fatores em que o item carrega (1 = limpo)</td></tr>
<tr><td><code>SS loadings</code> e <code>Proportion Var</code></td><td>Soma das cargas ao quadrado do fator e parcela da variância total que ele explica</td></tr>
<tr><td>Qui-quadrado, RMSEA, TLI, RMSR</td><td>Indicadores de ajuste do modelo à matriz de correlações</td></tr>
</table>

<h3>Regras práticas para as cargas</h3>
<ul>
<li>Cargas a partir de ~0,30 a 0,40 costumam ser consideradas relevantes (convenção, que depende de \( n \)); acima de 0,60, fortes.</li>
<li><b>Carga cruzada:</b> item com cargas relevantes em mais de um fator (por exemplo, 0,40 e 0,35) é problemático; considere revisar o item.</li>
<li><b>Comunalidade baixa</b> (abaixo de ~0,30) indica que os fatores explicam pouco do item.</li>
<li>Fatores com menos de 3 itens fortes são instáveis.</li>
<li>Dê nome aos fatores com base no <b>conteúdo</b> dos itens que mais carregam.</li>
</ul>

<h3>Os 8 itens de felicidade: resultado</h3>
<table>
<tr><th>Item</th><th>Sociabilidade</th><th>Vitalidade</th><th>Comunalidade h²</th><th>Unicidade u²</th></tr>
<tr><td>amigos</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,83</td><td style="color:var(--muted)">−0,04</td><td>0,66</td><td>0,34</td></tr>
<tr><td>gente</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,67</td><td style="color:var(--muted)">0,05</td><td>0,47</td><td>0,53</td></tr>
<tr><td>festas</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,60</td><td style="color:var(--muted)">0,06</td><td>0,40</td><td>0,60</td></tr>
<tr><td>parentes</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,53</td><td style="color:var(--muted)">−0,01</td><td>0,28</td><td>0,72</td></tr>
<tr><td>energia</td><td style="color:var(--muted)">−0,04</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,81</td><td>0,63</td><td>0,37</td></tr>
<tr><td>disposto</td><td style="color:var(--muted)">0,09</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,67</td><td>0,51</td><td>0,49</td></tr>
<tr><td>projetos</td><td style="color:var(--muted)">−0,01</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,74</td><td>0,53</td><td>0,47</td></tr>
<tr><td>rende</td><td style="color:var(--muted)">0,03</td><td style="background:rgba(47,91,211,.22);font-weight:700">0,59</td><td>0,36</td><td>0,64</td></tr>
<tr><td><b>Variância explicada</b></td><td>22,3%</td><td>25,0%</td><td colspan="2">Total: 47,3%</td></tr>
</table>
<p>Matriz de padrão (minres, oblimin); em destaque, cargas ≥ 0,30. Correlação entre os fatores: 0,42.</p>
<p>Todos os itens carregam de modo claro (0,53 a 0,83) no fator esperado e perto de zero no outro (nenhuma carga cruzada acima de 0,10): uma <b>estrutura simples</b>. Os itens <code>parentes</code> (\( h^2=0{,}28 \)) e <code>rende</code> (0,36) são os mais fracos, mas ainda aceitáveis. Os fatores se correlacionam 0,42. O modelo de dois fatores tem ajuste excelente: \( \chi^2(13)=11{,}8 \) (\( p=0{,}54 \)), RMSEA \( \approx 0 \), TLI \( \approx 1{,}00 \) e RMSR = 0,02, enquanto o modelo de um fator seria claramente rejeitado (\( \chi^2(20)=215{,}8 \), RMSEA = 0,18, TLI = 0,59).</p>

<h3>Agora em R: o resultado dos 8 itens</h3>
<pre class="r" data-pacotes="psych,GPArotation,MASS">options(mc.cores = 1)
set.seed(2028)
n &lt;- 300
Phi &lt;- matrix(c(1, 0.45, 0.45, 1), 2)
F &lt;- MASS::mvrnorm(n, c(0, 0), Phi)
L &lt;- rbind(cbind(c(.78, .72, .68, .62), 0), cbind(0, c(.80, .74, .70, .60)))
erro &lt;- sqrt(1 - diag(L %*% Phi %*% t(L)))
lat &lt;- F %*% t(L) + sapply(erro, function(s) rnorm(n, 0, s))
X &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1.2, -0.4, 0.4, 1.2, Inf)))))
names(X) &lt;- c("amigos", "gente", "festas", "parentes", "energia", "disposto", "projetos", "rende")

ob &lt;- psych::fa(X, nfactors = 2, rotate = "oblimin", fm = "minres")
round(ob$communality, 2)                                   # comunalidades
round(ob$complexity, 2)                                    # complexidade (1 = item limpo)
round(c(chi2 = ob$STATISTIC, gl = ob$dof, p = ob$PVAL, rmsea = ob$RMSEA[1], tli = ob$TLI, rmsr = ob$rms), 3)
um &lt;- psych::fa(X, nfactors = 1)                           # modelo concorrente de 1 fator
round(c(chi2 = um$STATISTIC, gl = um$dof, rmsea = um$RMSEA[1], tli = um$TLI), 3)
psych::fa.diagram(ob, cut = 0.2, digits = 2, main = "Felicidade: dois fatores")</pre>
<p>Observe: o modelo de dois fatores (\( \chi^2=11{,}8 \), 13 gl) tem ajuste excelente, ao passo que o de um fator (\( \chi^2=215{,}8 \), 20 gl; RMSEA = 0,18) é claramente rejeitado.</p>

<h3>Como relatar</h3>
<div class="exemplo"><h4>Modelo de texto</h4>
<p>"Para investigar a estrutura da escala de felicidade (8 itens, \( n=300 \)) foi conduzida uma análise fatorial exploratória sobre a matriz de correlações de Pearson, com extração por mínimos resíduos e rotação oblimin. A adequação dos dados foi satisfatória (KMO = 0,82; teste de Bartlett \( \chi^2(28)=691{,}9 \), \( p&lt;0{,}001 \)). A análise paralela e o critério de Kaiser indicaram dois fatores, que explicaram 47% da variância total. As cargas variaram de 0,53 a 0,83, e a correlação entre fatores foi 0,42. O ajuste foi bom (\( \chi^2(13)=11{,}8 \), \( p=0{,}54 \); RMSEA &lt; 0,01; TLI = 1,00)."</p></div>

<p>Checklist do relato: (1) amostra e tipo de correlação; (2) KMO e Bartlett; (3) critério(s) para o número de fatores; (4) método de extração e rotação; (5) tabela de cargas, comunalidades e correlação entre fatores; (6) variância explicada; (7) índices de ajuste; (8) nomes dos fatores e justificativa; (9) o que foi excluído (itens com carga cruzada ou baixa). Lembre que EFA é exploratória: a <b>confirmação</b> da estrutura exige outra amostra e CFA (<a href="#/psicometria/6/6-1">capítulo 6</a>).</p>

<h3>Agora em R: o fluxo completo com um conjunto real</h3>
<p>Aplicamos o roteiro aos 25 itens do <code>bfi</code> com 5 fatores e rotação oblimin, ordenando as cargas por fator.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
bfi25 &lt;- psych::bfi[, 1:25]
round(psych::KMO(bfi25)$MSA, 2)                         # adequação global
f5 &lt;- psych::fa(bfi25, nfactors = 5, rotate = "oblimin", fm = "minres")
print(f5$loadings, cutoff = 0.30, sort = TRUE)           # cargas &gt;= 0,30, itens ordenados por fator
round(f5$Phi, 2)                                          # correlações entre os fatores
round(sort(f5$communality)[1:5], 2)                       # os 5 itens com menor comunalidade</pre>
<p>Observe: cada bloco de itens (N, E, C, A, O) forma um fator, com cargas entre 0,4 e 0,8; os itens de valência negativa (por exemplo, E1, E2, C4) carregam com sinal negativo, como esperado, sem terem sido invertidos. Alguns itens ficam mais confusos (A1, O4, N4, com cargas fracas ou cruzadas). As correlações entre fatores são baixas a moderadas (de 0,01 a 0,33 em módulo).</p>

<div class="quiz" data-correta="3">
  <p>Um item tem cargas de 0,45 no fator 1 e 0,40 no fator 2 (oblimin). Isso é:</p>
  <ol><li>Uma carga limpa, ideal</li><li>Um item que deve ser excluído sem discussão</li><li>Uma carga cruzada, que merece revisão do item ou da estrutura</li></ol>
  <div class="explica">Carga relevante em dois fatores indica que o item não discrimina bem entre eles. A decisão de excluir ou reformular depende do conteúdo.</div>
</div>

<div class="sintese"><ul>
<li>Leia: cargas (padrão), \( h^2 \), \( u^2 \), complexidade, variância explicada, ajuste, correlação entre fatores.</li>
<li>Cargas ≥ ~0,30 a 0,40 contam; atenção a cargas cruzadas e comunalidades baixas.</li>
<li>Relate amostra, correlação usada, KMO/Bartlett, critérios do nº de fatores, extração, rotação, cargas, ajuste e nomes dos fatores.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-9',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Um item padronizado tem carga 0,70 em um único fator. Calcule comunalidade e unicidade. Se outro item do mesmo fator tem carga 0,50, qual a correlação esperada entre os dois itens?</p>
  <details><summary>Dica</summary><p>\( h^2=\lambda^2 \); \( r_{ij}=\lambda_i\lambda_j \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( h^2=0{,}49 \), \( u^2=0{,}51 \). Correlação esperada: \( 0{,}70\times0{,}50=0{,}35 \).</p><p><b>Resposta:</b> 0,49; 0,51; 0,35.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Calcule os graus de liberdade de uma EFA com \( k=6 \) itens e \( m=2 \) fatores, e com \( k=10 \) e \( m=3 \).</p>
  <details><summary>Dica</summary><p>\( gl=[(k-m)^2-(k+m)]/2 \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( k=6,m=2 \): \( (16-8)/2=4 \). \( k=10,m=3 \): \( (49-13)/2=18 \).</p><p><b>Resposta:</b> 4 e 18.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Os valores singulares da matriz de correlações são: maior = 4,0 e menor = 0,04. Calcule o índice de condição e diga se a EFA corre risco de instabilidade.</p>
  <details><summary>Dica</summary><p>\( \mathrm{CI}=\sqrt{\max/\min} \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( \mathrm{CI}=\sqrt{4{,}0/0{,}04}=\sqrt{100}=10 \), abaixo de 30: sem risco importante de instabilidade.</p><p><b>Resposta:</b> CI = 10, aceitável.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Os dados de uma escala têm KMO = 0,45 e Bartlett com \( p&lt;0{,}001 \). Um colega diz que "está tudo certo porque o Bartlett deu significativo". Você concorda?</p>
  <details><summary>Dica</summary><p>Compare o que cada teste informa e o limite mínimo do KMO.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Não. O Bartlett significativo só diz que a matriz não é identidade (e com amostras grandes quase sempre é). O KMO de 0,45 está abaixo do mínimo de 0,50 ("inaceitável"): as correlações parciais são grandes frente às simples. Convém examinar os MSA dos itens e considerar retirar os piores, rever a coleta ou o tipo de correlação.</p><p><b>Resposta:</b> não; o KMO indica inadequação.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Uma análise paralela sugere 3 fatores. O terceiro é formado por 2 itens, com cargas 0,45 e 0,40, sem sentido teórico. Que decisão você toma e como justifica?</p>
  <details><summary>Dica</summary><p>Combine critério estatístico, interpretabilidade e teoria.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Compare as soluções de 2 e de 3 fatores. O terceiro fator, com apenas 2 itens fracos e sem sentido teórico, é instável e pouco interpretável. A solução de 2 fatores, se coerente com a teoria e com bom ajuste, é preferível; relate a sugestão da análise paralela e a razão de não reter o terceiro.</p><p><b>Resposta:</b> reter 2 fatores, justificando por interpretabilidade e teoria.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Explique por que a rotação não altera as comunalidades.</p>
  <details><summary>Dica</summary><p>Uma rotação é um giro dos eixos: o que ela preserva?</p></details>
  <details class="solucao"><summary>Solução</summary><p>A comunalidade de um item é a variância explicada pelo <i>espaço</i> dos fatores. Girar os eixos muda as coordenadas (cargas) do item, mas não o espaço que eles geram: o comprimento do vetor do item (sua comunalidade) permanece. Por isso o ajuste e as comunalidades são iguais antes e depois.</p><p><b>Resposta:</b> a rotação só reposiciona eixos no mesmo espaço fatorial.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>7.</b> Em uma EFA oblíqua com 2 fatores, o item X tem padrão (0,60; 0,20) e a correlação entre fatores é 0,50. Calcule a correlação aproximada do item com o fator 1 (carga de estrutura) e a comunalidade do item.</p>
  <details><summary>Dica</summary><p>Estrutura \( =\boldsymbol\Lambda\boldsymbol\Phi \): \( s_1=\lambda_1+\lambda_2\phi \). Comunalidade \( =\lambda_1^2+\lambda_2^2+2\lambda_1\lambda_2\phi \).</p></details>
  <details class="solucao"><summary>Solução</summary><p>\( s_1=0{,}60+0{,}20\times0{,}50=0{,}70 \). \( h^2=0{,}36+0{,}04+2\times0{,}60\times0{,}20\times0{,}50=0{,}40+0{,}12=0{,}52 \).</p><p><b>Resposta:</b> 0,70 e 0,52.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R)</b> Simule 6 itens de dois fatores independentes (cargas 0,7 nos fatores correspondentes), <code>n = 400</code>, <code>set.seed(8)</code>. Conte quantos autovalores da matriz de correlações são maiores que 1 e compare com o que sugere <code>psych::fa.parallel</code>.</p>
  <details><summary>Dica</summary><p>Use <code>eigen(cor(X))$values</code> e <code>options(mc.cores = 1)</code> antes da análise paralela.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Geramos F1 e F2 independentes, três itens para cada, e comparamos os dois critérios. Esperamos 2 fatores nos dois.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(8)
n &lt;- 400
f1 &lt;- rnorm(n); f2 &lt;- rnorm(n)
X &lt;- cbind(sapply(1:3, function(i) 0.7 * f1 + sqrt(1 - 0.49) * rnorm(n)),
           sapply(1:3, function(i) 0.7 * f2 + sqrt(1 - 0.49) * rnorm(n)))
colnames(X) &lt;- paste0("x", 1:6)
ev &lt;- eigen(cor(X))$values
round(ev, 2)
sum(ev &gt; 1)                                        # Kaiser
psych::fa.parallel(X, fa = "fa", plot = FALSE)$nfact   # análise paralela</pre><p><b>Resposta:</b> dois autovalores acima de 1 e análise paralela com 2 fatores.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Com os dados do exercício anterior, ajuste 2 fatores com varimax e com oblimin. A correlação entre fatores estimada na oblimin está próxima de 0 (como deveria)?</p>
  <details><summary>Dica</summary><p><code>fa(X, 2, rotate = "oblimin")$Phi</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Como os fatores foram simulados independentes, a oblimin deve estimar uma correlação pequena (próxima de zero), e as duas rotações dão cargas parecidas.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(8)
n &lt;- 400
f1 &lt;- rnorm(n); f2 &lt;- rnorm(n)
X &lt;- cbind(sapply(1:3, function(i) 0.7 * f1 + sqrt(1 - 0.49) * rnorm(n)),
           sapply(1:3, function(i) 0.7 * f2 + sqrt(1 - 0.49) * rnorm(n)))
colnames(X) &lt;- paste0("x", 1:6)
ob &lt;- psych::fa(X, nfactors = 2, rotate = "oblimin")
vm &lt;- psych::fa(X, nfactors = 2, rotate = "varimax")
round(ob$Phi, 2)
print(ob$loadings, cutoff = 0.2)
print(vm$loadings, cutoff = 0.2)</pre><p><b>Resposta:</b> correlação entre fatores próxima de 0 e cargas quase idênticas nas duas rotações.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Com os 5 itens de Neuroticismo do <code>psych::bfi</code> (colunas N1 a N5), faça KMO, ajuste de um fator e interprete cargas e comunalidades. O modelo de um fator é suficiente?</p>
  <details><summary>Dica</summary><p><code>psych::fa(bfi[, paste0("N", 1:5)], nfactors = 1)</code>; veja <code>$loadings</code>, <code>$communality</code> e o RMSEA/TLI.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Ajustamos um fator aos 5 itens e examinamos cargas, comunalidades e indicadores de ajuste.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
N5 &lt;- psych::bfi[, paste0("N", 1:5)]
round(psych::KMO(N5)$MSA, 2)
f1 &lt;- psych::fa(N5, nfactors = 1)
print(f1$loadings, cutoff = 0)
round(f1$communality, 2)
round(c(rmsea = f1$RMSEA[1], tli = f1$TLI, rmsr = f1$rms), 3)</pre><p><b>Resposta:</b> ver a saída: cargas moderadas a altas e positivas; o RMSEA e o TLI indicam se um fator basta; leia-os com a ressalva de que, com amostra grande (n = 2800), o qui-quadrado rejeita até modelos bons.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '5-10',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia ou fórmula</th></tr>
<tr><td>Objetivo da EFA</td><td>Reduzir muitos itens a poucos fatores comuns interpretáveis (exploratória, indutiva)</td></tr>
<tr><td>Modelo</td><td>\( X_i=\sum_j\lambda_{ij}F_j+\varepsilon_i \); \( \mathbf R=\boldsymbol\Lambda\boldsymbol\Phi\boldsymbol\Lambda^\top+\boldsymbol\Psi \)</td></tr>
<tr><td>Comunalidade / unicidade</td><td>\( h^2=\sum\lambda^2 \) (ortogonal); \( u^2=1-h^2 \)</td></tr>
<tr><td>Graus de liberdade</td><td>\( [(k-m)^2-(k+m)]/2 \)</td></tr>
<tr><td>Índice de condição</td><td>\( \sqrt{\max(sv)/\min(sv)} \); &gt; 30 = risco</td></tr>
<tr><td>Bartlett</td><td>\( H_0:\mathbf R=\mathbf I \); \( \chi^2=-[(n-1)-(2k+5)/6]\ln|\mathbf R| \)</td></tr>
<tr><td>KMO / MSA</td><td>≥ 0,80 bom; mínimo ~0,50</td></tr>
<tr><td>Nº de fatores</td><td>Análise paralela (recomendada), declive, Kaiser (frágil), MAP/VSS, teoria e interpretabilidade</td></tr>
<tr><td>Extração</td><td>minres (padrão), pa, ml; PCA <b>não</b> é fatorial</td></tr>
<tr><td>Rotação</td><td>Ortogonal (varimax) × oblíqua (oblimin, promax); preferir oblíqua</td></tr>
<tr><td>Interpretar</td><td>Cargas ≥ 0,30 a 0,40; atenção a cargas cruzadas e \( h^2 \) baixo; nomear pelo conteúdo</td></tr>
<tr><td>Ajuste</td><td>\( \chi^2/gl \) (&gt; 2: suspeita), RMSEA, TLI, RMSR</td></tr>
</table>

<table>
<tr><th>Função R</th><th>Uso</th></tr>
<tr><td><code>psych::KMO</code>, <code>psych::cortest.bartlett</code></td><td>Adequação da matriz</td></tr>
<tr><td><code>psych::fa.parallel</code></td><td>Número de fatores (análise paralela)</td></tr>
<tr><td><code>psych::fa(x, nfactors, rotate, fm)</code></td><td>EFA; <code>print(..., cutoff, sort)</code></td></tr>
<tr><td><code>psych::principal</code></td><td>PCA (para comparar)</td></tr>
<tr><td><code>psych::fa.diagram</code></td><td>Diagrama das cargas</td></tr>
<tr><td><code>psych::polychoric</code>, <code>fa(..., cor = "poly")</code></td><td>EFA com itens ordinais</td></tr>
</table>

<div class="sintese"><ul>
<li>Roteiro: descrever itens e escolher a correlação → checar adequação → decidir nº de fatores (vários critérios + teoria) → extrair e rotacionar → interpretar e relatar.</li>
<li>EFA descobre a estrutura; a confirmação vem da CFA em outra amostra.</li>
<li>Próximo capítulo: <a href="#/psicometria/6/6-1">CFA e SEM</a>.</li>
</ul></div>

<p><b>Referências do capítulo:</b> Spearman (1904) <i>American Journal of Psychology</i>, 15; Kaiser (1970) <i>Psychometrika</i>, 35; Kaiser e Rice (1974) <i>Educational and Psychological Measurement</i>, 34; Horn (1965) <i>Psychometrika</i>, 30; Cattell (1966) <i>Multivariate Behavioral Research</i>, 1; Velicer (1976) <i>Psychometrika</i>, 41; Thurstone (1947) <i>Multiple-Factor Analysis</i>; MacCallum et al. (1999) <i>Psychological Methods</i>, 4; Costello e Osborne (2005) <i>Practical Assessment, Research, and Evaluation</i>, 10; Beaujean (2013) <i>Practical Assessment, Research, and Evaluation</i>, 18; Luo et al. (2019) <i>Structural Equation Modeling</i>; Brown (2015) <i>Confirmatory Factor Analysis for Applied Research</i>, cap. 2; Dancey e Reidy (2019); Revelle, pacote psych (funções fa, fa.parallel, KMO).</p>
`,
    },
  ],
});
