registrarCapitulo('biomatematica', {
  n: 9,
  titulo: 'Probabilidade para biocientistas',
  objetivos: [
    'Descrever resultados de um experimento biológico como eventos (simples, compostos, excludentes, exaustivos)',
    'Entender probabilidade como frequência relativa idealizada e aplicar os três axiomas',
    'Calcular probabilidades condicionais (genótipos, daltonismo, mortalidade) e usar a regra da multiplicação',
    'Distinguir eventos independentes de eventos mutuamente excludentes',
    'Usar probabilidade total e regra de Bayes em genética e em testes diagnósticos',
    'Contar casos (arranjos, combinações) e usar a binomial e a Poisson em genética e contagens de mutações ou colônias',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '9-1',
      titulo: 'Eventos e espaço amostral',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Duas pessoas heterozigotas para um gene têm um filho. Ninguém sabe o genótipo da criança de antemão, mas sabemos <i>quais</i> genótipos são possíveis. A probabilidade começa exatamente aí: <b>listar o que pode acontecer</b> antes de dizer o quão provável cada coisa é.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>espaço amostral</b> \( \Omega \) é o conjunto de todos os resultados possíveis de uma observação. Um <b>evento</b> é qualquer subconjunto de \( \Omega \). Dizemos que o evento "ocorreu" quando o resultado observado pertence a ele.</p></div>

<h3>Quatro espaços amostrais biológicos</h3>
<table>
<tr><th>Observação</th><th>Espaço amostral \( \Omega \)</th><th>Tipo</th></tr>
<tr><td>Uma moeda</td><td>\( \{H,T\} \) (cara, coroa)</td><td>finito</td></tr>
<tr><td>Genótipo num locus com alelos A e a</td><td>\( \{AA,\,Aa,\,aa\} \)</td><td>finito</td></tr>
<tr><td>Ovos num ninho (máximo 4)</td><td>\( \{0,1,2,3,4\} \)</td><td>finito</td></tr>
<tr><td>Estatura de um adulto</td><td>\( \{h : h \gt 0\} \)</td><td>incontável (contínuo)</td></tr>
</table>

<p>Dois detalhes importam:</p>
<ul>
<li><b>Aa é um só resultado.</b> Não distinguimos se o A veio da mãe ou do pai, então "Aa" e "aA" são o mesmo genótipo.</li>
<li><b>A estatura é uma idealização.</b> Não existe pessoa com 10 metros, mas permitimos qualquer valor positivo para que o conjunto fique bem definido. Entre 150 e 200 cm há infinitos valores possíveis, não dá para listá-los.</li>
</ul>

<h3>Simples, compostos e relações entre eventos</h3>
<p>Um <b>evento simples</b> é um único resultado (por exemplo, \( \{Aa\} \)). Um <b>evento composto</b> reúne vários. O evento "homozigoto" é composto: \( \{AA,aa\}\subset\Omega \). Outro exemplo: "ninhada grande" (3 ou mais ovos) é \( \{3,4\} \).</p>
<table>
<tr><th>Relação</th><th>Significa</th><th>Exemplo em \( \Omega=\{AA,Aa,aa\} \)</th></tr>
<tr><td><b>Mutuamente excludentes</b></td><td>não podem ocorrer juntos: \( A\cap B=\varnothing \)</td><td>"homozigoto" e "heterozigoto"</td></tr>
<tr><td><b>Exaustivos</b></td><td>juntos cobrem tudo: \( A\cup B=\Omega \)</td><td>"tem alelo A" \( \{AA,Aa\} \) e "tem alelo a" \( \{Aa,aa\} \)</td></tr>
<tr><td><b>Complementares</b></td><td>as duas coisas ao mesmo tempo</td><td>"homozigoto" e "heterozigoto"</td></tr>
</table>
<p>Eventos simples diferentes sempre se excluem (o resultado é um só). Já eventos compostos podem se sobrepor: "tem alelo A" e "tem alelo a" ocorrem juntos quando o genótipo é Aa.</p>

<div class="viz" data-viz="venn" data-params='{"conjuntos":2,"ops":["A∩B","A∪B","Aᶜ","(A∪B)ᶜ","A−B"]}'></div>

<p>As operações de conjuntos (união = "ou", interseção = "e", complemento = "não") foram vistas com mais calma no curso de Probabilidade: veja <a href="#/probabilidade/1/1-3">operações com conjuntos</a> e <a href="#/probabilidade/1/1-5">experimentos aleatórios e eventos</a>.</p>

<div class="atencao"><p><b>Pegadinha:</b> "mutuamente excludentes" não é o mesmo que "independentes". Excludentes não podem acontecer juntos, então saber que um ocorreu <i>muda tudo</i> sobre o outro (ele não ocorreu). Voltamos a isso na seção 9-6.</p></div>

<div class="quiz" data-correta="3">
  <p>No espaço \( \{AA,Aa,aa\} \), os eventos "tem pelo menos um alelo A" e "é homozigoto" são…</p>
  <ol><li>excludentes</li><li>complementares</li><li>nem excludentes nem complementares</li></ol>
  <div class="explica">"Pelo menos um A" é \( \{AA,Aa\} \); "homozigoto" é \( \{AA,aa\} \). São exaustivos (a união é \( \Omega \)), mas não excludentes (ambos contêm AA), logo não são complementares.</div>
</div>

<div class="sintese"><ul>
<li>\( \Omega \) lista todos os resultados possíveis; evento = subconjunto de \( \Omega \).</li>
<li>Evento simples = um resultado; composto = vários (ex.: homozigoto = {AA, aa}).</li>
<li>Excludentes: sem interseção. Exaustivos: a união é \( \Omega \). Complementares: as duas coisas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-2',
      titulo: 'Conjuntos e eventos em R',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Como eventos são conjuntos, o R pode conferir nossas contas de lógica. Antes do código, o resumo do que vamos verificar:</p>
<ul>
<li><b>E está contido em F</b>: todo elemento de E está em F.</li>
<li><b>Lei de De Morgan</b>: \( (E\cup F)^c = E^c\cap F^c \). "Não (A ou B)" é "não A e não B".</li>
<li>Um espaço com \( m \) resultados tem \( 2^m \) eventos possíveis (cada resultado entra ou não no subconjunto).</li>
</ul>

<div class="exemplo"><h4>Ninhos com 0 a 4 ovos</h4>
<p>\( \Omega=\{0,1,2,3,4\} \), \( E=\{3,4\} \) (ninhada grande) e \( F=\{0,1\} \) (ninhada pequena). A união é \( \{0,1,3,4\} \); a interseção é vazia (excludentes); a união <i>não</i> é \( \Omega \), porque o 2 ficou de fora, então não são exaustivos. O complemento de E é \( \{0,1,2\} \).</p></div>

<h3>Agora em R</h3>
<p>Vetores comuns fazem o papel de conjuntos. As funções <code>union</code>, <code>intersect</code> e <code>setdiff</code> implementam ∪, ∩ e a diferença; <code>%in%</code> testa pertencimento.</p>
<pre class="r"># espaço amostral e dois eventos
omega &lt;- 0:4
grande  &lt;- c(3, 4)    # ninhada grande (evento E)
pequena &lt;- c(0, 1)    # ninhada pequena (evento F)

union(grande, pequena)        # E ou F
intersect(grande, pequena)    # E e F (vazio = excludentes)
setdiff(omega, grande)        # complemento de E dentro de omega
setequal(union(grande, pequena), omega)   # exaustivos? (TRUE/FALSE)

# De Morgan: complemento da união = interseção dos complementos
setequal(setdiff(omega, union(grande, pequena)),
         intersect(setdiff(omega, grande), setdiff(omega, pequena)))

# E está contido em omega?  E ocorre se o resultado for 4?
all(grande %in% omega)
4 %in% grande

# todos os eventos possíveis do espaço genético (2^3 = 8)
g &lt;- c("AA", "Aa", "aa")
todos &lt;- unlist(lapply(0:3, function(k) combn(g, k, simplify = FALSE)), recursive = FALSE)
length(todos)
sapply(todos, function(e) paste0("{", paste(e, collapse = ","), "}"))</pre>
<p>O que observar: <code>intersect</code> devolve <code>numeric(0)</code> (vazio); <code>setequal</code> dá <code>FALSE</code> para exaustividade e <code>TRUE</code> para De Morgan; a lista final tem 8 eventos, do vazio <code>{}</code> até <code>{AA,Aa,aa}</code>.</p>

<div class="atencao"><p><b>Pegadinha:</b> <code>setdiff(A, B)</code> é "A menos B", não é o complemento de B, a menos que A seja o espaço inteiro. O complemento sempre precisa de um universo: <code>setdiff(omega, B)</code>.</p></div>

<div class="quiz" data-correta="2">
  <p>Quantos eventos (subconjuntos, incluindo o vazio e o próprio espaço) existem num espaço amostral com 4 resultados?</p>
  <ol><li>4</li><li>16</li><li>8</li></ol>
  <div class="explica">Cada um dos 4 resultados entra ou não no subconjunto: \( 2^4=16 \).</div>
</div>

<div class="sintese"><ul>
<li>Vetores em R representam conjuntos: <code>union</code>, <code>intersect</code>, <code>setdiff</code>, <code>%in%</code>, <code>setequal</code>.</li>
<li>Complemento exige universo: <code>setdiff(omega, E)</code>.</li>
<li>Um espaço com \( m \) resultados tem \( 2^m \) eventos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-3',
      titulo: 'O conceito de probabilidade',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Em muitos experimentos biológicos não dá para prever o resultado de uma observação, mas dá para prever o <i>padrão</i> de milhares delas. Contando nascimentos, a proporção de machos fica sempre por perto de 51%. De onde vem esse "por perto"?</p>

<div class="ideia"><p><b>Ideia central:</b> a probabilidade \( P(E) \) é o número para o qual a <b>frequência relativa</b> do evento E se estabiliza quando repetimos o experimento muitas e muitas vezes, sob as mesmas condições.</p></div>

<h3>Frequência relativa</h3>
<p>Se em \( n \) repetições o evento ocorreu \( k \) vezes (<b>frequência absoluta</b>), a <b>frequência relativa</b> é</p>
<div class="formula">\[ h=\frac{k}{n},\qquad 0\le h\le 1 . \]</div>
<p>Com poucas repetições, \( h \) oscila muito (uma família de 3 filhos pode ter só meninas, \( h=0 \)). Com muitas, ela se acalma. A hipótese que fazemos é que existe um número fixo \( p \) do qual \( h \) se aproxima. Esse \( p \) <i>é</i> a probabilidade do evento. Na prática nunca o conhecemos com exatidão; a estatística usa \( h \) para <b>estimar</b> \( p \).</p>

<div class="viz" data-viz="moeda" data-params='{"p":0.512}'></div>

<h3>Quando dá para prever \( p \) sem experimentar</h3>
<p>Em alguns casos temos um argumento de simetria: se não há razão para que um resultado seja favorecido, atribuímos a todos a mesma probabilidade (<b>resultados equiprováveis</b>). Com \( m \) resultados equiprováveis:</p>
<div class="formula">\[ P(E)=\frac{\text{número de resultados em }E}{m}. \]</div>
<table>
<tr><th>Situação</th><th>Probabilidade</th><th>Por quê</th></tr>
<tr><td>Moeda honesta</td><td>\( P(H)=P(T)=\tfrac12 \)</td><td>simetria</td></tr>
<tr><td>Gameta de um heterozigoto Aa</td><td>\( P(A)=P(a)=\tfrac12 \)</td><td>1ª lei de Mendel (segregação)</td></tr>
<tr><td>Sortear um indivíduo de uma população de \( N \)</td><td>\( \tfrac1N \) cada um</td><td>sorteio aleatório</td></tr>
<tr><td>Mutação por raio-X</td><td>não há simetria</td><td>só se estima, pela frequência</td></tr>
</table>

<div class="atencao"><p><b>Pegadinha:</b> equiprovável é uma <i>suposição de modelo</i>, não uma verdade lógica. Tratar "tem uma mutação / não tem" como 50-50 seria um erro: as duas opções existem, mas não há simetria entre elas.</p></div>

<p>Mais sobre o raciocínio de longo prazo e a lei dos grandes números: <a href="#/probabilidade/1/1-1">o que é probabilidade</a> e <a href="#/probabilidade/1/1-8">modelos com resultados igualmente prováveis</a>.</p>

<h3>Agora em R</h3>
<p>Vamos simular nascimentos com \( p = 0{,}512 \) de machos e acompanhar \( h \) crescendo com \( n \). A função <code>sample</code> sorteia com reposição; <code>mean</code> de um teste lógico dá a frequência relativa.</p>
<pre class="r">set.seed(7)                         # semente: torna o sorteio repetível
n &lt;- c(10, 100, 1000, 10000, 100000)  # tamanhos de amostra
nasc &lt;- sample(c("M", "F"), size = max(n), replace = TRUE,
               prob = c(0.512, 0.488))  # 100 mil nascimentos simulados

# frequência relativa de machos nos primeiros k nascimentos
h &lt;- sapply(n, function(k) mean(nasc[1:k] == "M"))
data.frame(n = as.integer(n), k = round(h * n), h = round(h, 4))</pre>
<p>O que observar: com n = 10 a proporção pode estar bem longe de 0,512; com n = 100 000 ela fica na terceira casa decimal. A convergência é irregular, não uma descida suave.</p>

<div class="quiz" data-correta="1">
  <p>Uma moeda tem \( P(H)=0{,}5 \). Depois de 1000 lançamentos, a proporção de caras observada…</p>
  <ol><li>provavelmente está perto de 0,5, mas raramente é exatamente 0,5</li><li>é exatamente 0,5</li><li>precisa compensar qualquer desvio anterior</li></ol>
  <div class="explica">A frequência relativa tende a se estabilizar perto de p, sem igualá-lo nem "compensar" o passado. O que diminui é a flutuação relativa, não há memória na moeda.</div>
</div>

<div class="sintese"><ul>
<li>\( h=k/n \) é a frequência relativa; \( P(E) \) é o valor para o qual ela se estabiliza.</li>
<li>Resultados equiprováveis (simetria, Mendel, sorteio): \( P(E)=|E|/m \).</li>
<li>Sem simetria, \( P \) se estima com \( h \) em muitas repetições.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-4',
      titulo: 'Axiomas, complemento e o quadro de Punnett',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Se a probabilidade é uma frequência relativa idealizada, ela herda as propriedades das frequências. Três delas bastam para construir toda a teoria.</p>

<div class="ideia"><p><b>Os três axiomas (Kolmogorov).</b></p>
<p>1. \( 0\le P(E)\le 1 \) para todo evento E.</p>
<p>2. \( P(\varnothing)=0 \) e \( P(\Omega)=1 \).</p>
<p>3. Se E e F são <b>mutuamente excludentes</b>, \( P(E\cup F)=P(E)+P(F) \).</p></div>

<p>De onde vem o axioma 3: se E ocorreu em \( k_1 \) de \( n \) tentativas, F em \( k_2 \) e nunca juntos, "E ou F" ocorreu em \( k_1+k_2 \), então \( h=h_1+h_2 \). Idealizamos isso como regra.</p>

<h3>O que sai dos axiomas</h3>
<div class="formula">\[ P(E^c)=1-P(E)\qquad\qquad P(E\cup F)=P(E)+P(F)-P(E\cap F) \]</div>
<p>A primeira sai de \( E\cup E^c=\Omega \) (excludentes, soma 1). A segunda corrige a contagem dupla da interseção quando os eventos <i>não</i> são excludentes; mais detalhes em <a href="#/probabilidade/1/1-6">axiomas</a> e <a href="#/probabilidade/1/1-7">inclusão-exclusão</a>.</p>

<div class="exemplo"><h4>Quando a soma simples falha</h4>
<p>Num dado honesto, \( E=\{1,2\} \) e \( F=\{2,3\} \) têm \( P=\tfrac13 \) cada, mas se sobrepõem em 2. Então \( P(E\cup F)=\tfrac13+\tfrac13-\tfrac16=\tfrac12 \) (conferindo: \( \{1,2,3\} \) tem 3 de 6 faces). Somar sem subtrair daria \( \tfrac23 \), um erro.</p></div>

<h3>Genética mendeliana: cruzamento Aa × Aa</h3>
<p>Cada pai heterozigoto produz gameta A ou a, com chance \( \tfrac12 \) cada. Se os gametas se combinam ao acaso, os 4 pares ordenados são equiprováveis. O <b>quadro de Punnett</b> organiza essa conta:</p>
<table>
<tr><th>gameta do pai ↓ / da mãe →</th><th>A (1/2)</th><th>a (1/2)</th></tr>
<tr><th>A (1/2)</th><td>AA (1/4)</td><td>Aa (1/4)</td></tr>
<tr><th>a (1/2)</th><td>aA (1/4)</td><td>aa (1/4)</td></tr>
</table>
<p>Como Aa e aA são o mesmo genótipo e são excludentes entre si, o axioma 3 dá \( P(Aa)=\tfrac14+\tfrac14=\tfrac12 \):</p>
<div class="formula">\[ P(AA)=\tfrac14,\qquad P(Aa)=\tfrac12,\qquad P(aa)=\tfrac14 . \]</div>
<p>Os três somam 1 (axioma 2). E o evento "homozigoto" tem \( P(AA)+P(aa)=\tfrac12 \); seu complemento, "heterozigoto", também \( \tfrac12 \).</p>

<figure class="diagrama">
<svg viewBox="0 0 360 120" width="360" role="img" aria-label="Barras de probabilidade 1/4, 1/2 e 1/4">
  <line x1="20" y1="100" x2="340" y2="100" style="stroke:currentColor"/>
  <rect x="50"  y="50" width="60" height="50"  style="fill:var(--c1)"/>
  <rect x="150" y="0"  width="60" height="100" style="fill:var(--c3)"/>
  <rect x="250" y="50" width="60" height="50"  style="fill:var(--c2)"/>
  <text x="68"  y="115" style="fill:currentColor;font-size:13px">AA</text>
  <text x="170" y="115" style="fill:currentColor;font-size:13px">Aa</text>
  <text x="270" y="115" style="fill:currentColor;font-size:13px">aa</text>
  <text x="66"  y="44" style="fill:currentColor;font-size:12px">0,25</text>
  <text x="170" y="94" style="fill:#fff;font-size:12px">0,50</text>
  <text x="266" y="44" style="fill:currentColor;font-size:12px">0,25</text>
</svg>
<figcaption>Distribuição de genótipos do cruzamento Aa × Aa. A área total soma 1.</figcaption>
</figure>

<div class="viz" data-viz="venn" data-params='{"conjuntos":2,"ops":["A∪B","A∩B","Aᶜ∩Bᶜ"]}'></div>
<p>Dica de leitura do Venn: use A = "tem alelo A" e B = "tem alelo a". A interseção é o heterozigoto, e \( A\cup B=\Omega \).</p>

<h3>Agora em R</h3>
<p>Vamos construir o quadro de Punnett por contagem: cada gameta carrega 0 ou 1 alelo "a", e o filhote soma os dois.</p>
<pre class="r">alelo_a &lt;- c(0, 1)                   # gameta A conta 0; gameta a conta 1
n_a &lt;- outer(alelo_a, alelo_a, "+")  # quadro 2x2: no de alelos a no filhote
n_a

# transforma as contagens em probabilidades de genótipo
p &lt;- table(factor(n_a, levels = 0:2, labels = c("AA", "Aa", "aa"))) / length(n_a)
p
sum(p)                               # axioma 2: soma 1
p["AA"] + p["aa"]                    # homozigoto (axioma 3)

# conferindo por simulação: 10 000 filhotes
set.seed(1)
filhos &lt;- rbinom(10000, size = 2, prob = 0.5)   # no de alelos a (0, 1 ou 2)
table(filhos) / 10000</pre>
<p>O que observar: o quadro dá exatamente 0,25 / 0,50 / 0,25; a simulação dá valores próximos, mas não idênticos, que é a frequência relativa se aproximando de \( p \).</p>

<div class="quiz" data-correta="2">
  <p>No cruzamento Aa × Aa, qual a probabilidade de um filhote <b>não</b> ser aa?</p>
  <ol><li>1/4</li><li>3/4</li><li>1/2</li></ol>
  <div class="explica">Pelo complemento: \( 1-P(aa)=1-\tfrac14=\tfrac34 \). Equivale a \( P(AA)+P(Aa)=\tfrac14+\tfrac12 \).</div>
</div>

<div class="sintese"><ul>
<li>Axiomas: \( 0\le P\le 1 \); \( P(\Omega)=1 \); \( P(E\cup F)=P(E)+P(F) \) se excludentes.</li>
<li>Consequências: \( P(E^c)=1-P(E) \) e \( P(E\cup F)=P(E)+P(F)-P(E\cap F) \).</li>
<li>Aa × Aa: 1/4 AA, 1/2 Aa, 1/4 aa. Aa e aA são o mesmo resultado, somam-se.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-5',
      titulo: 'Probabilidade condicional',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Uma população de plantas tem 490 AA, 420 Aa e 90 aa. Um herbívoro passa e come todas as plantas aa (digamos que o genótipo aa deixa a planta com sabor irresistível). Você sorteia uma planta que <b>sobreviveu</b>. Qual a chance de ser AA? Não é mais 490/1000: a informação "sobreviveu" mudou o universo.</p>

<div class="ideia"><p><b>Ideia central:</b> condicionar é <b>reduzir o espaço amostral</b> ao evento que sabemos ter ocorrido e <b>renormalizar</b> as probabilidades para que somem 1 de novo.</p></div>

<h3>A fórmula</h3>
<div class="formula">\[ P(F\mid E)=\frac{P(E\cap F)}{P(E)},\qquad P(E)\gt 0 . \]</div>
<p>Lê-se "probabilidade de F dado E". Ela divide a probabilidade de os dois ocorrerem pela probabilidade da condição, que é a nova "base 100%". Detalhes em <a href="#/probabilidade/1/1-10">probabilidade condicional</a>.</p>

<div class="exemplo"><h4>Genótipos após a retirada de aa</h4>
<p>Sem condição: \( P(AA)=0{,}49 \), \( P(Aa)=0{,}42 \), \( P(aa)=0{,}09 \). Seja \( E=\{AA,Aa\} \) (sobreviveu), com \( P(E)=0{,}91 \). Então</p>
\[ P(AA\mid E)=\frac{0{,}49}{0{,}91}\approx 0{,}538,\qquad P(Aa\mid E)=\frac{0{,}42}{0{,}91}\approx 0{,}462 . \]
<p>As duas somam 1. A razão 49 : 42 (7 : 6) foi preservada, só mudou a base.</p></div>

<h3>Daltonismo ligado ao X</h3>
<p>O daltonismo vermelho-verde é recessivo e ligado ao cromossomo X. Homens (XY) têm um só X, então basta um alelo ruim. Mulheres (XX) precisam de dois. Se a frequência do alelo é \( q=0{,}08 \), e supondo equilíbrio e acasalamento ao acaso (simplificação), \( P(\text{daltônico}\mid\text{homem})=0{,}08 \) e \( P(\text{daltônico}\mid\text{mulher})=q^2=0{,}0064 \). Numa população de 100 000 pessoas, metade de cada sexo:</p>
<table>
<tr><th></th><th>daltônico (C)</th><th>normal (N)</th><th>total</th></tr>
<tr><th>homem (M)</th><td>4000</td><td>46 000</td><td>50 000</td></tr>
<tr><th>mulher (F)</th><td>320</td><td>49 680</td><td>50 000</td></tr>
<tr><th>total</th><td>4320</td><td>95 680</td><td>100 000</td></tr>
</table>
<p>Probabilidades condicionais saem de <b>escolher a linha ou coluna da condição</b>:</p>
\[ P(C\mid M)=\frac{4000}{50\,000}=0{,}08,\qquad P(C\mid F)=\frac{320}{50\,000}=0{,}0064,\qquad P(M\mid C)=\frac{4000}{4320}\approx 0{,}926 . \]
<p>Atenção à direção: \( P(C\mid M)=8\% \), mas \( P(M\mid C)\approx 93\% \). Entre os daltônicos a maioria é homem, mesmo que a maioria dos homens não seja daltônica.</p>

<div class="atencao"><p><b>Pegadinha:</b> \( P(F\mid E)\ne P(E\mid F) \) em geral. Confundir as duas é um dos erros mais comuns em diagnóstico (voltaremos na regra de Bayes).</p></div>

<h3>Mortalidade: já sobrevivi até aqui</h3>
<p>Suponha uma tabela hipotética (valores ilustrativos, não são dados reais) com a probabilidade de morrer em cada década de vida:</p>
<table>
<tr><th>década</th><th>0-9</th><th>10-19</th><th>20-29</th><th>30-39</th><th>40-49</th><th>50-59</th><th>60-69</th><th>70-79</th><th>80+</th></tr>
<tr><th>P(morrer nela)</th><td>0,010</td><td>0,005</td><td>0,012</td><td>0,015</td><td>0,030</td><td>0,060</td><td>0,120</td><td>0,220</td><td>0,528</td></tr>
</table>
<p>Uma pessoa de 30 anos quer saber: qual a chance de morrer antes dos 50? Não vale pegar direto da tabela. Ela já passou das três primeiras décadas (0-29), então o universo reduzido é "morrer na 4ª década ou depois":</p>
<div class="formula">\[ P(A)=1-(0{,}010+0{,}005+0{,}012)=0{,}973 . \]</div>
<p>O evento de interesse é "morrer na 4ª ou na 5ª década" (30-49), com \( P(A\cap B)=0{,}015+0{,}030=0{,}045 \) (B está contido em A):</p>
<div class="formula">\[ P(B\mid A)=\frac{0{,}045}{0{,}973}\approx 0{,}046 . \]</div>
<p>Cerca de 4,6%, pouco acima dos 4,5% da tabela, porque dividimos por algo menor que 1. Para idades avançadas a diferença é enorme (veja o quiz).</p>

<h3>Agora em R</h3>
<p>Em R, condicionar é dividir pela soma do universo reduzido. <code>prop.table</code> faz isso por linhas (<code>margin = 1</code>) ou colunas (<code>margin = 2</code>).</p>
<pre class="r"># 1) genótipos: remove aa e renormaliza
N &lt;- c(AA = 490, Aa = 420, aa = 90)
P &lt;- N / sum(N)
sobrev &lt;- c("AA", "Aa")
P[sobrev] / sum(P[sobrev])             # P(genótipo | sobreviveu)

# 2) daltonismo: tabela de contagens
tab &lt;- matrix(c(4000, 46000, 320, 49680), nrow = 2, byrow = TRUE,
              dimnames = list(sexo = c("homem", "mulher"),
                              visao = c("daltonico", "normal")))
prop.table(tab, margin = 1)            # P(visão | sexo): cada linha soma 1
prop.table(tab, margin = 2)["homem", "daltonico"]   # P(homem | daltônico)

# 3) mortalidade: 30 anos, morrer antes dos 50
pm &lt;- c(.010, .005, .012, .015, .030, .060, .120, .220, .528)
names(pm) &lt;- c("0-9","10-19","20-29","30-39","40-49","50-59","60-69","70-79","80+")
sum(pm)                                # confere: soma 1
sum(pm[4:5]) / sum(pm[4:9])            # P(morrer na 4a ou 5a | vivo aos 30)</pre>
<p>O que observar: cada linha de <code>prop.table(..., 1)</code> soma 1; o valor 0,926 é a coluna dos daltônicos; e o último resultado (≈ 0,046) é maior que 0,045, porque dividimos por algo menor que 1.</p>

<div class="quiz" data-correta="3">
  <p>Com a tabela de mortalidade acima, qual a chance de uma pessoa que fez 70 anos morrer na década dos 70 (70-79)?</p>
  <ol><li>0,220, direto da tabela</li><li>0,220 / 0,528</li><li>0,220 / (0,220 + 0,528)</li></ol>
  <div class="explica">Quem chegou aos 70 tem como universo "morrer aos 70 ou depois" = 0,220 + 0,528 = 0,748. O resultado é 0,220 / 0,748 ≈ 0,294, bem maior que 0,220. A tabela original vale para o nascimento, não para quem já sobreviveu.</div>
</div>

<div class="sintese"><ul>
<li>\( P(F\mid E)=P(E\cap F)/P(E) \): reduz o universo e renormaliza.</li>
<li>\( P(F\mid E)\ne P(E\mid F) \): cuidado com a direção.</li>
<li>Em tabelas de contagem, condicionar = escolher a linha/coluna e dividir pelo seu total (<code>prop.table</code>).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-6',
      titulo: 'Regra da multiplicação e independência',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Quanto vale a chance de um filhote de Aa × Aa ser aa <b>e</b> o seguinte também? Ou a chance de um cachorro estar acordado <b>e</b> latindo? Precisamos de uma regra para "e".</p>

<div class="ideia"><p><b>Ideia central:</b> a probabilidade de dois eventos acontecerem juntos é a de um deles vezes a do outro <i>dado</i> o primeiro.</p></div>
<div class="formula">\[ P(E\cap F)=P(E)\,P(F\mid E)=P(F)\,P(E\mid F). \]</div>
<p>É só a fórmula da condicional reescrita. Intuição: "primeiro E acontece; depois, dentro desse mundo, F acontece".</p>

<h3>Independência</h3>
<p>Dois eventos são <b>independentes</b> quando saber que um ocorreu <i>não muda</i> a probabilidade do outro:</p>
<div class="formula">\[ P(F\mid E)=P(F)\iff P(E\cap F)=P(E)\,P(F). \]</div>
<p>A relação é simétrica. Se a igualdade falhar, os eventos são <b>dependentes</b>. Veja <a href="#/probabilidade/1/1-11">independência</a>.</p>

<div class="exemplo"><h4>Dois locos em cromossomos diferentes</h4>
<p>Pela 2ª lei de Mendel, genes em cromossomos diferentes (não ligados) segregam de forma independente. No cruzamento AaBb × AaBb, \( P(aa)=\tfrac14 \) e \( P(bb)=\tfrac14 \). Então \( P(aabb)=\tfrac14\cdot\tfrac14=\tfrac1{16} \). Se os genes fossem ligados (próximos no mesmo cromossomo), esse produto estaria errado.</p></div>

<div class="exemplo"><h4>Sexo e daltonismo são dependentes</h4>
<p>Na seção anterior, \( P(C\mid M)=0{,}08 \), mas \( P(C)=4320/100\,000=0{,}0432 \). Como \( 0{,}08\ne 0{,}0432 \), daltonismo e sexo são dependentes. O produto \( P(C)P(M)=0{,}0432\times 0{,}5=0{,}0216 \) não bate com \( P(C\cap M)=0{,}04 \).</p></div>

<h3>Independente não é o mesmo que excludente</h3>
<table>
<tr><th></th><th>Excludentes</th><th>Independentes</th></tr>
<tr><td>Condição</td><td>\( E\cap F=\varnothing \)</td><td>\( P(E\cap F)=P(E)P(F) \)</td></tr>
<tr><td>Regra do "ou"</td><td>\( P(E\cup F)=P(E)+P(F) \)</td><td>\( P(E\cup F)=P(E)+P(F)-P(E)P(F) \)</td></tr>
<tr><td>Saber que E ocorreu</td><td>F deixa de ser possível: \( P(F\mid E)=0 \)</td><td>nada muda: \( P(F\mid E)=P(F) \)</td></tr>
</table>
<p>Se E e F têm probabilidade positiva e são excludentes, eles são <b>dependentes</b> (um elimina o outro). Os dois conceitos só coincidem no caso trivial de probabilidade zero.</p>

<div class="atencao"><p><b>Pegadinha:</b> independência é uma <i>suposição</i> que precisa de justificativa biológica (segregação independente, indivíduos sem interação...). Dois pássaros cantando no mesmo galho não cantam independentemente: se evitam. Multiplicar \( P(B_1)P(B_2) \) superestimaria o tempo de canto simultâneo.</p></div>

<h3>Muitos filhotes independentes: um passo à binomial</h3>
<p>Numa ninhada de 8 filhotes de Aa × Aa, cada um é aa com probabilidade \( \tfrac14 \), independentemente. A chance de <b>nenhum</b> ser aa é \( (\tfrac34)^8\approx 0{,}100 \), e a de <b>pelo menos um</b> ser aa é \( 1-(\tfrac34)^8\approx 0{,}900 \). O número de filhotes aa segue uma distribuição binomial (veja <a href="#/probabilidade/3/3-4">Bernoulli e binomial</a>):</p>
<div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":8,"p":0.25}}'></div>

<h3>Agora em R</h3>
<p>Dois testes: (1) comparar \( P(E\cap F) \) com \( P(E)P(F) \) numa tabela; (2) simular loci independentes e usar <code>dbinom</code>.</p>
<pre class="r"># 1) independência de sexo e daltonismo na tabela de contagens
tab &lt;- matrix(c(4000, 46000, 320, 49680), nrow = 2, byrow = TRUE,
              dimnames = list(sexo = c("homem", "mulher"),
                              visao = c("daltonico", "normal")))
P &lt;- tab / sum(tab)                         # probabilidades conjuntas
esperado &lt;- outer(rowSums(P), colSums(P))   # P(linha) * P(coluna)
round(P, 4)
round(esperado, 4)                          # se fossem independentes
all.equal(P, esperado, check.attributes = FALSE)

# 2) dois locos independentes (cruzamento AaBb x AaBb)
set.seed(3)
aa &lt;- runif(100000) &lt; 1/4      # filhote é aa?
bb &lt;- runif(100000) &lt; 1/4      # filhote é bb?
mean(aa &amp; bb)                  # perto de 1/16 = 0.0625

# ninhada de 8 filhotes: no de aa ~ binomial(8, 1/4)
dbinom(0, size = 8, prob = 0.25)       # nenhum aa
1 - dbinom(0, size = 8, prob = 0.25)   # pelo menos um aa
pbinom(2, size = 8, prob = 0.25)       # no máximo 2 aa</pre>
<p>O que observar: as duas tabelas do passo 1 são claramente diferentes (daltonismo é bem mais comum entre homens do que o produto de marginais prevê); <code>all.equal</code> acusa a diferença. No passo 2, a frequência simulada fica perto de 0,0625.</p>

<div class="quiz" data-correta="2">
  <p>Dois eventos com probabilidades positivas são mutuamente excludentes. Eles são independentes?</p>
  <ol><li>Sim, porque não interferem um no outro</li><li>Não: ocorrer um garante que o outro não ocorre</li><li>Depende do espaço amostral</li></ol>
  <div class="explica">Se são excludentes, \( P(E\cap F)=0 \), mas \( P(E)P(F)\gt 0 \). A igualdade da independência falha: eles são dependentes.</div>
</div>

<div class="sintese"><ul>
<li>\( P(E\cap F)=P(E)P(F\mid E) \). Se independentes: \( P(E\cap F)=P(E)P(F) \).</li>
<li>Independência é suposição a justificar (segregação independente sim; aves que interagem, não).</li>
<li>Excludentes com P positiva são dependentes. São ideias diferentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-7',
      titulo: 'Probabilidade total',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Um pesquisador cruza fêmeas de uma população com machos aa. Ele sabe a distribuição de genótipos das fêmeas (49% AA, 42% Aa, 9% aa). Qual a probabilidade de um filhote sorteado ser aa? Depende do genótipo da mãe, que ele não conhece. Dá para resolver, <b>dividindo em casos</b>.</p>

<div class="ideia"><p><b>Ideia central (lei da probabilidade total):</b> se os eventos \( B_1,\dots,B_k \) formam uma <b>partição</b> de \( \Omega \) (são excludentes e exaustivos), então, para qualquer evento A,</p></div>
<div class="formula">\[ P(A)=\sum_{i=1}^{k}P(A\cap B_i)=\sum_{i=1}^{k}P(B_i)\,P(A\mid B_i). \]</div>
<p>É uma média das probabilidades condicionais, ponderada pela chance de cada "caso". Veja <a href="#/probabilidade/1/1-12">lei da probabilidade total</a> no curso de Probabilidade.</p>

<figure class="diagrama">
<svg viewBox="0 0 360 150" width="360" role="img" aria-label="Partição em três casos com o evento A cortando todos">
  <rect x="10" y="10" width="340" height="130" rx="8" style="fill:none;stroke:currentColor"/>
  <line x1="123" y1="10" x2="123" y2="140" style="stroke:currentColor"/>
  <line x1="237" y1="10" x2="237" y2="140" style="stroke:currentColor"/>
  <ellipse cx="180" cy="80" rx="150" ry="38" style="fill:var(--c2);fill-opacity:.35;stroke:var(--c2);stroke-width:2"/>
  <text x="55"  y="30" style="fill:var(--c1);font-weight:700">B₁ = AA</text>
  <text x="160" y="30" style="fill:var(--c3);font-weight:700">B₂ = Aa</text>
  <text x="265" y="30" style="fill:var(--c5);font-weight:700">B₃ = aa</text>
  <text x="158" y="84" style="fill:currentColor;font-weight:700">A = filhote aa</text>
</svg>
<figcaption>O evento A (elipse) é cortado pela partição. Somamos as três fatias A ∩ Bᵢ.</figcaption>
</figure>

<div class="exemplo"><h4>Filhote aa de pai aa</h4>
<p>Mãe AA: nenhum filhote aa (\( P(aa\mid AA)=0 \)). Mãe Aa × pai aa: metade (\( \tfrac12 \)). Mãe aa × pai aa: todos (\( 1 \)). Então</p>
\[ P(\text{aa})=0{,}49\cdot 0+0{,}42\cdot\tfrac12+0{,}09\cdot 1=0+0{,}21+0{,}09=0{,}30 . \]
<p>Lembre: é uma média ponderada. O resultado fica entre o menor (0) e o maior (1) dos valores condicionais, perto dos casos mais frequentes.</p></div>

<div class="exemplo"><h4>Peixes infectados em dois lagos</h4>
<p>60% dos peixes capturados vêm do lago 1 (prevalência de parasita 10%) e 40% do lago 2 (prevalência 25%). \( P(\text{infectado})=0{,}6\cdot 0{,}10+0{,}4\cdot 0{,}25=0{,}06+0{,}10=0{,}16 \). Mais que 10% e menos que 25%, como esperado de uma média.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> a lei exige uma <b>partição</b>: casos excludentes e que cubram tudo. Se os casos se sobrepõem ou deixam de fora parte do espaço, a soma está errada.</p></div>

<h3>Agora em R</h3>
<p>A probabilidade total é um produto escalar entre dois vetores: as chances dos casos e as condicionais.</p>
<pre class="r">p_mae &lt;- c(AA = 0.49, Aa = 0.42, aa = 0.09)    # P(B_i), soma 1
p_aa_dado_mae &lt;- c(AA = 0, Aa = 0.5, aa = 1)   # P(filhote aa | mãe), pai aa

sum(p_mae)                      # conferindo: é uma partição
conj &lt;- p_mae * p_aa_dado_mae   # P(B_i e A), uma fatia por caso
conj
sum(conj)                       # probabilidade total P(filhote aa)

# lagos: pesos e prevalências
peso &lt;- c(lago1 = 0.6, lago2 = 0.4)
prev &lt;- c(lago1 = 0.10, lago2 = 0.25)
sum(peso * prev)                # P(infectado)</pre>
<p>O que observar: <code>conj</code> mostra quanto cada tipo de mãe contribui (0, 0,21 e 0,09), e a soma é 0,30. Na seção seguinte, essas mesmas fatias vão permitir "voltar" de filhote aa para o genótipo da mãe.</p>

<div class="quiz" data-correta="3">
  <p>Duas máquinas produzem placas de cultura: a máquina X faz 70% do total (2% defeituosas), a Y faz 30% (5% defeituosas). Qual a proporção de placas defeituosas no total?</p>
  <ol><li>3,5% (média simples de 2% e 5%)</li><li>7%</li><li>2,9%</li></ol>
  <div class="explica">Média ponderada: \( 0{,}7\cdot 0{,}02+0{,}3\cdot 0{,}05=0{,}014+0{,}015=0{,}029 \). A média simples ignoraria que X produz muito mais que Y.</div>
</div>

<div class="sintese"><ul>
<li>Partição \( B_1,\dots,B_k \): excludentes e exaustivos.</li>
<li>\( P(A)=\sum_i P(B_i)P(A\mid B_i) \): média das condicionais, ponderada pelos casos.</li>
<li>Em R: <code>sum(peso * condicional)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-8',
      titulo: 'Regra de Bayes: de efeito para causa',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Um exame de triagem dá positivo. A pessoa quer saber: "então tenho a doença?" O fabricante informa a sensibilidade do teste (a chance de dar positivo <i>quem tem</i> a doença). Mas a pergunta da pessoa é a inversa: a chance de ter a doença <i>dado</i> o positivo. Passar de uma para a outra é o trabalho da regra de Bayes.</p>

<div class="ideia"><p><b>Ideia central:</b> como \( P(E\cap F)=P(E)P(F\mid E)=P(F)P(E\mid F) \), igualando as duas formas e dividindo obtemos a regra que "inverte" o condicionamento:</p></div>
<div class="formula">\[ P(E\mid F)=\frac{P(F\mid E)\,P(E)}{P(F)}\qquad\text{com}\qquad P(F)=\sum_i P(F\mid E_i)P(E_i). \]</div>
<p>O denominador é a probabilidade total da seção anterior. Detalhes em <a href="#/probabilidade/1/1-13">regra de Bayes</a>.</p>

<h3>Vocabulário de testes diagnósticos</h3>
<table>
<tr><th>Termo</th><th>Definição</th></tr>
<tr><td><b>Prevalência</b> \( P(D) \)</td><td>fração da população que tem a doença D (a <b>probabilidade a priori</b>)</td></tr>
<tr><td><b>Sensibilidade</b> \( P(+\mid D) \)</td><td>de quem tem a doença, quantos testam positivo</td></tr>
<tr><td><b>Especificidade</b> \( P(-\mid D^c) \)</td><td>de quem não tem, quantos testam negativo</td></tr>
<tr><td><b>Valor preditivo positivo (VPP)</b> \( P(D\mid +) \)</td><td>de quem testou positivo, quantos têm a doença (a <b>posteriori</b>)</td></tr>
</table>

<div class="exemplo"><h4>Doença rara, teste bom</h4>
<p>Prevalência 2%, sensibilidade 90%, especificidade 95%. Num grupo de 1000 pessoas: 20 doentes (18 positivos) e 980 saudáveis (49 falsos positivos, \( 5\% \) de 980). Total de positivos: \( 18+49=67 \). Entre os 67, apenas 18 têm a doença:</p>
\[ P(D\mid +)=\frac{0{,}90\cdot 0{,}02}{0{,}90\cdot 0{,}02+0{,}05\cdot 0{,}98}=\frac{0{,}018}{0{,}067}\approx 0{,}269 . \]
<p>Um teste "de 90%" e positivo e a chance de estar doente é só 27%. O motivo é a prevalência baixa: os falsos positivos (49) são muitos mais que os verdadeiros (18). Mexa nos controles para ver como cada número muda o resultado.</p></div>

<div class="viz" data-viz="bayes" data-params='{"prevalencia":0.02,"sensibilidade":0.9,"especificidade":0.95}'></div>

<div class="atencao"><p><b>Pegadinha:</b> \( P(+\mid D)=90\% \) (sensibilidade) e \( P(D\mid +)=27\% \) (VPP) são probabilidades diferentes. A VPP depende da prevalência; a sensibilidade não. Um teste usado em um grupo de alto risco tem VPP bem maior que o mesmo teste na população geral.</p></div>

<h3>Atualizando com um segundo teste</h3>
<p>Depois do primeiro positivo, a probabilidade a priori de doença passa a ser 0,269. Se fizermos um segundo teste independente (dado o estado real) e ele também for positivo, aplicamos Bayes de novo com a nova priori:</p>
\[ P(D\mid ++)=\frac{0{,}90\cdot 0{,}269}{0{,}90\cdot 0{,}269+0{,}05\cdot 0{,}731}\approx 0{,}869 . \]
<p>Evidências repetidas empurram a probabilidade para cima. Isso supõe que os dois testes erram de forma independente, o que nem sempre é verdade (se o erro vem de algo na amostra, ele se repete).</p>

<h3>Bayes em genética: de filhote para mãe</h3>
<p>Voltando à seção anterior: o filhote saiu aa (probabilidade total 0,30). Qual a probabilidade de a mãe ser Aa? Pela regra:</p>
\[ P(Aa_{\text{mãe}}\mid \text{filhote aa})=\frac{0{,}42\cdot\tfrac12}{0{,}30}=\frac{0{,}21}{0{,}30}=0{,}70,\qquad P(aa_{\text{mãe}}\mid\cdot)=\frac{0{,}09}{0{,}30}=0{,}30 . \]
<p>E a mãe AA tem probabilidade 0: ela não pode gerar filhote aa de pai aa. Veja como Aa passou de 42% (a priori) para 70% (a posteriori).</p>

<h3>Agora em R</h3>
<p>Vamos escrever a regra de Bayes como função e explorar como o VPP depende da prevalência.</p>
<pre class="r"># VPP = P(D | +) pela regra de Bayes + probabilidade total
bayes &lt;- function(prev, sens, esp) {
  p_pos &lt;- sens * prev + (1 - esp) * (1 - prev)  # P(+): prob. total
  sens * prev / p_pos                            # P(D | +)
}

bayes(prev = 0.02, sens = 0.90, esp = 0.95)   # exemplo do texto
bayes(prev = 0.20, sens = 0.90, esp = 0.95)   # grupo de maior risco

post1 &lt;- bayes(0.02, 0.90, 0.95)              # após o 1o positivo
bayes(post1, 0.90, 0.95)                      # após o 2o positivo (independente)

# VPP em várias prevalências
prevs &lt;- c(0.001, 0.01, 0.05, 0.2, 0.5)
round(sapply(prevs, bayes, sens = 0.90, esp = 0.95), 3)

# genética: de filhote aa para o genótipo da mãe
conj &lt;- c(AA = 0.49, Aa = 0.42, aa = 0.09) * c(0, 0.5, 1)
conj / sum(conj)</pre>
<p>O que observar: o VPP sobe de cerca de 0,02 para 0,95 conforme a prevalência vai de 0,1% a 50%, mesmo com sensibilidade e especificidade fixas. É o efeito mais importante da regra de Bayes em saúde.</p>

<div class="quiz" data-correta="2">
  <p>Um teste tem sensibilidade 99% e especificidade 99%. Aplicado numa população em que a doença atinge 1 em 10 000, o VPP será…</p>
  <ol><li>próximo de 99%</li><li>bem baixo (cerca de 1%)</li><li>exatamente 50%</li></ol>
  <div class="explica">Em 1 milhão de pessoas: 100 doentes (99 positivos) e 999 900 saudáveis (1% = cerca de 10 000 falsos positivos). VPP ≈ 99 / 10 099 ≈ 1%. Quanto mais rara a doença, mais os falsos positivos dominam.</div>
</div>

<div class="sintese"><ul>
<li>Bayes inverte o condicionamento: \( P(E\mid F)=P(F\mid E)P(E)/P(F) \), com \( P(F) \) pela probabilidade total.</li>
<li>VPP depende da prevalência; sensibilidade e especificidade, não.</li>
<li>A posteriori de hoje vira a priori de amanhã (atualização com novos testes, se erros independentes).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-9',
      titulo: 'Sobrevivência encadeada e o problema do aniversário',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Quem faz aniversário hoje aos 70: qual a chance de comemorar também os 72? Cada aniversário que chega é um evento que depende de ter chegado ao anterior. É a regra da multiplicação encadeada.</p>

<div class="ideia"><p><b>Ideia central:</b> para a pessoa chegar ao aniversário \( x+2 \) <b>dado</b> que está viva no \( x \), ela precisa "passar" por dois anos seguidos:</p></div>
<div class="formula">\[ P(\text{chegar a }x+2\mid\text{viva em }x)=p_x\cdot p_{x+1}, \]</div>
<p>em que \( p_x=P(\text{chegar a }x+1\mid\text{viva em }x) \) é a <b>probabilidade de sobrevivência anual</b> (já condicional ao ano anterior). Para vários anos, multiplicamos todos os \( p_x \). Isso funciona porque cada \( p_x \) já é uma condicional, então não precisa de independência (a sobrevivência de um ano a outro é claramente dependente do estado de saúde).</p>

<div class="exemplo"><h4>De 65 a 70 anos (valores hipotéticos)</h4>
<p>Suponha \( p_{65}=0{,}982 \), \( p_{66}=0{,}980 \), \( p_{67}=0{,}978 \), \( p_{68}=0{,}976 \), \( p_{69}=0{,}973 \). A chance de uma pessoa de 65 chegar aos 70 é</p>
\[ 0{,}982\times0{,}980\times0{,}978\times0{,}976\times0{,}973\approx 0{,}894 . \]
<p>Numa coorte de 10 000 pessoas de 65 anos, esperam-se cerca de 8938 vivas aos 70. Além disso, uma pessoa de 70 com \( p_{70}=0{,}970 \) e \( p_{71}=0{,}967 \) chega aos 72 com probabilidade \( 0{,}970\times 0{,}967=0{,}938 \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 400 100" width="400" role="img" aria-label="Linha do tempo de 65 a 70 anos com probabilidades acumuladas">
  <line x1="20" y1="45" x2="380" y2="45" style="stroke:currentColor"/>
  <g style="fill:var(--c1)"><circle cx="30" cy="45" r="5"/><circle cx="102" cy="45" r="5"/><circle cx="174" cy="45" r="5"/><circle cx="246" cy="45" r="5"/><circle cx="318" cy="45" r="5"/><circle cx="380" cy="45" r="5"/></g>
  <g style="fill:currentColor;font-size:12px"><text x="22" y="68">65</text><text x="94" y="68">66</text><text x="166" y="68">67</text><text x="238" y="68">68</text><text x="310" y="68">69</text><text x="372" y="68">70</text></g>
  <g style="fill:var(--c3);font-size:11px"><text x="58" y="36">0,982</text><text x="130" y="36">0,980</text><text x="202" y="36">0,978</text><text x="274" y="36">0,976</text><text x="338" y="36">0,973</text></g>
  <g style="fill:var(--muted);font-size:11px"><text x="94" y="88">0,962</text><text x="166" y="88">0,941</text><text x="238" y="88">0,919</text><text x="372" y="88">0,894</text></g>
</svg>
<figcaption>Em verde, cada p anual; em cinza, o produto acumulado a partir dos 65 anos.</figcaption>
</figure>

<h3>O problema do aniversário</h3>
<p>Outra aplicação clássica do "passo a passo": numa sala com \( n \) pessoas, qual a chance de pelo menos duas fazerem aniversário no mesmo dia? Usamos o complemento e a multiplicação. Supondo 365 dias equiprováveis e independência entre pessoas (simplificação: ignora anos bissextos e sazonalidade):</p>
<div class="formula">\[ P(\text{todos distintos})=\frac{365}{365}\cdot\frac{364}{365}\cdot\frac{363}{365}\cdots\frac{365-n+1}{365},\qquad P(\text{coincidência})=1-P(\text{todos distintos}). \]</div>
<p>A segunda pessoa tem 364 dias "livres" entre 365, a terceira 363, e assim por diante. Com \( n=23 \) a probabilidade já passa de 50%. A razão: com 23 pessoas há 253 pares possíveis, e qualquer um deles pode coincidir. Explore a curva em <a href="#/probabilidade/1/1-8">modelos com resultados igualmente prováveis</a> ou aqui:</p>
<div class="viz" data-viz="aniversario"></div>

<h3>Agora em R</h3>
<p>O produto acumulado é <code>cumprod</code>; <code>pbirthday</code> do R confere o problema do aniversário.</p>
<pre class="r"># sobrevivência anual de 65 a 69 anos (valores hipotéticos)
p &lt;- c(.982, .980, .978, .976, .973)
names(p) &lt;- 66:70                  # aniversário alcançado ao fim de cada ano
cumprod(p)                         # P(chegar a 66, 67, ..., 70 | viva aos 65)
10000 * cumprod(p)["70"]           # coorte de 10 000 pessoas de 65 anos

# de 70 a 72 anos
.970 * .967

# aniversário: 1 - P(todos distintos)
n &lt;- 23
1 - prod((365:(365 - n + 1)) / 365)   # à mão
pbirthday(23)                         # função pronta do R
sapply(c(10, 23, 40, 60), pbirthday)  # n e probabilidade de coincidência</pre>
<p>O que observar: <code>cumprod</code> devolve uma sequência que só diminui (cada ano multiplica por menos de 1); as duas contas do aniversário coincidem em 0,507; e com 60 pessoas a coincidência é quase certa (0,994).</p>

<div class="quiz" data-correta="1">
  <p>Uma pessoa viva aos 65 anos tem \( p_{65}=0{,}982 \) e \( p_{66}=0{,}980 \). Qual a probabilidade de chegar aos 67?</p>
  <ol><li>\( 0{,}982\times0{,}980\approx0{,}962 \)</li><li>\( 0{,}982+0{,}980 \)</li><li>\( 0{,}980 \), porque o ano anterior já passou</li></ol>
  <div class="explica">Passar pelo 65 e pelo 66 exige os dois: multiplicamos as condicionais. Somar daria mais que 1; usar só 0,980 esquece de passar pelo primeiro ano.</div>
</div>

<div class="sintese"><ul>
<li>Sobrevivência por vários anos = produto das condicionais anuais (<code>cumprod</code>).</li>
<li>Aniversário: calcule o complemento "todos distintos" e subtraia de 1; passa de 50% com 23 pessoas.</li>
<li>Modelos assumem simplificações (365 dias equiprováveis, independência).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-10',
      titulo: 'Contagem e distribuição binomial na genética',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Dois heterozigotos Aa cruzam e têm 5 filhotes. Qual a chance de <b>exatamente 2</b> serem aa? Cada filhote é aa com probabilidade \( \tfrac14 \), mas há muitas ordens possíveis (os dois aa podem ser o 1º e o 2º, ou o 1º e o 5º...). Para somar todas as ordens sem esquecer nenhuma, precisamos <b>contar</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> quando todos os casos têm a mesma probabilidade, probabilidade vira contagem. As quatro perguntas são: a <b>ordem importa</b>? Pode haver <b>repetição</b>?</p></div>

<h3>Quatro formas de contar</h3>
<table>
<tr><th>Situação</th><th>Fórmula</th><th>Exemplo biológico</th></tr>
<tr><td>Ordem importa, com reposição: \( k \) escolhas entre \( n \)</td><td>\( n^k \)</td><td>Genótipos de 4 locos bialélicos: \( 3^4=81 \)</td></tr>
<tr><td>Ordem importa, sem reposição (arranjo)</td><td>\( \dfrac{n!}{(n-k)!} \)</td><td>8 camundongos em 3 posições numeradas de uma gaiola: \( 8\cdot7\cdot6=336 \)</td></tr>
<tr><td>Permutação (arranjo com \( k=n \))</td><td>\( n! \)</td><td>Ordem de 3 genes distintos no cromossomo: \( 3!=6 \)</td></tr>
<tr><td>Ordem não importa, sem reposição (combinação)</td><td>\( \dbinom{n}{k}=\dfrac{n!}{k!\,(n-k)!} \)</td><td>Escolher 3 de 8 camundongos para o tratamento: \( \binom83=56 \)</td></tr>
</table>
<p>O caso "ordem não importa, com reposição" existe, mas é raro em biologia; veja <a href="#/probabilidade/2/2-5">estrelas e barras</a>. Os demais estão em <a href="#/probabilidade/2/2-2">\( n^k \)</a>, <a href="#/probabilidade/2/2-3">permutações e arranjos</a> e <a href="#/probabilidade/2/2-4">combinações</a>.</p>

<p>O número \( \binom{n}{k} \) ("\( n \) escolhe \( k \)") conta de quantas maneiras se escolhem \( k \) posições entre \( n \), sem se importar com a ordem. Ele é o número de coeficientes do triângulo de Pascal, e \( \binom{n}{k}=\binom{n}{n-k} \).</p>

<h3>A distribuição binomial</h3>
<p>Repita \( n \) vezes um ensaio com dois resultados ("sucesso" com probabilidade \( p \), "fracasso" com \( 1-p \)). Se os ensaios são <b>independentes</b> e \( p \) é <b>constante</b>, o número de sucessos \( X \) tem distribuição binomial, \( X\sim\text{Bin}(n,p) \):</p>
<div class="formula">\[ P(X=k)=\binom{n}{k}\,p^k\,(1-p)^{n-k},\qquad k=0,1,\dots,n. \]</div>
<p>O primeiro fator conta as ordens; o resto é a probabilidade de <i>uma</i> ordem específica (a regra da multiplicação, pela independência).</p>

<div class="exemplo"><h4>5 filhotes de Aa × Aa</h4>
<p>Sucesso = "filhote aa", \( p=\tfrac14 \), \( n=5 \). Para \( k=2 \):</p>
\[ P(X=2)=\binom52\left(\tfrac14\right)^2\left(\tfrac34\right)^3=10\cdot\frac1{16}\cdot\frac{27}{64}=\frac{270}{1024}\approx0{,}264. \]
<p>A chance de nenhum filhote aa é \( (3/4)^5\approx0{,}237 \). O visual mostra a distribuição inteira; mexa em \( n \) e \( p \):</p></div>

<div class="viz" data-viz="discreta" data-params='{"dist":"binomial","valores":{"n":5,"p":0.25}}'></div>

<div class="atencao"><p><b>Pegadinha:</b> as quatro condições (\( n \) fixo, dois resultados, independência, \( p \) constante) precisam valer. Filhotes de uma mesma ninhada costumam ser independentes dado o cruzamento, mas, por exemplo, indivíduos de uma mesma gaiola expostos a uma infecção contagiosa <i>não</i> são. Mais em <a href="#/probabilidade/3/3-4">Bernoulli e binomial</a>.</p></div>

<h3>Agora em R</h3>
<p>Funções prontas: <code>factorial</code>, <code>choose</code> (combinações), <code>dbinom</code> (\( P(X=k) \)), <code>pbinom</code> (\( P(X\le k) \)), <code>rbinom</code> (simulação).</p>
<pre class="r">factorial(3)               # 3! = 6 ordens de 3 genes
3^4                        # 81 genótipos em 4 locos
choose(8, 3)               # 56 maneiras de escolher 3 de 8 camundongos

# 5 filhotes de Aa x Aa: P(exatamente 2 aa), à mão e com dbinom
choose(5, 2) * (1/4)^2 * (3/4)^3
dbinom(2, size = 5, prob = 1/4)

round(dbinom(0:5, size = 5, prob = 1/4), 4)   # distribuição completa
sum(dbinom(0:5, 5, 1/4))                      # soma 1 (axioma 2)
1 - pbinom(1, size = 5, prob = 1/4)           # pelo menos 2 aa

set.seed(5)
x &lt;- rbinom(10000, size = 5, prob = 1/4)      # 10 000 ninhadas simuladas
mean(x == 2)                                  # frequência relativa de k = 2</pre>
<p>O que observar: as duas contas de \( P(X=2) \) dão 0,2637; a distribuição completa soma 1; a frequência simulada fica perto de 0,264.</p>

<div class="quiz" data-correta="2">
  <p>Numa ninhada de 4 filhotes de Aa × Aa, qual a probabilidade de exatamente 1 ser aa?</p>
  <ol><li>\( \tfrac14 \)</li><li>\( 4\cdot\tfrac14\cdot(\tfrac34)^3\approx0{,}422 \)</li><li>\( (\tfrac34)^3 \)</li></ol>
  <div class="explica">Há \( \binom41=4 \) ordens possíveis para o único aa, cada uma com probabilidade \( \tfrac14(\tfrac34)^3 \). Esquecer o fator 4 daria 0,105.</div>
</div>

<div class="sintese"><ul>
<li>Ordem importa e há reposição: \( n^k \); sem reposição: \( n!/(n-k)! \); ordem não importa: \( \binom nk \).</li>
<li>Binomial: \( P(X=k)=\binom nk p^k(1-p)^{n-k} \), com \( n \) ensaios independentes e \( p \) constante.</li>
<li>R: <code>choose</code>, <code>dbinom</code>, <code>pbinom</code>, <code>rbinom</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-11',
      titulo: 'Esperança, variância e distribuição de Poisson',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Em muitas ninhadas de 5 filhotes de Aa × Aa, quantos aa você espera, em média, por ninhada? E se em vez de contar filhotes você contasse colônias de bactérias numa placa, ou mutações numa linhagem? Precisamos de dois resumos de uma distribuição: o <b>centro</b> e a <b>dispersão</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>variável aleatória</b> \( X \) é um número que depende do resultado do experimento (ex.: número de filhotes aa). A <b>esperança</b> é a média de longo prazo de \( X \), e a <b>variância</b> mede o quanto \( X \) se espalha em torno dela.</p></div>

<div class="formula">\[ E[X]=\sum_x x\,P(X=x),\qquad \operatorname{Var}(X)=E\big[(X-E[X])^2\big]=\sum_x(x-E[X])^2P(X=x). \]</div>
<p>O desvio padrão é \( \sqrt{\operatorname{Var}(X)} \), na mesma unidade de \( X \). Detalhes em <a href="#/probabilidade/3/3-8">esperança</a> e <a href="#/probabilidade/3/3-10">variância</a>.</p>

<div class="exemplo"><h4>Esperança da binomial</h4>
<p>Para \( X\sim\text{Bin}(5,\tfrac14) \), usando a distribuição da seção anterior: \( E[X]=0\cdot0{,}237+1\cdot0{,}396+2\cdot0{,}264+3\cdot0{,}088+4\cdot0{,}015+5\cdot0{,}001\approx1{,}25 \). É o atalho \( np=5\cdot\tfrac14 \). A variância é \( np(1-p)=5\cdot\tfrac14\cdot\tfrac34=0{,}9375 \) (desvio padrão \( \approx0{,}97 \)).</p></div>

<h3>Poisson: contando eventos raros</h3>
<p>Colônias numa placa, mutações por geração, chamadas num plantão: contagens de eventos que ocorrem ao acaso, de forma independente, a uma taxa constante média \( \lambda \) por unidade (de área, de tempo, de divisões). O número \( X \) de eventos numa unidade segue a <b>distribuição de Poisson</b>:</p>
<div class="formula">\[ P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!},\qquad k=0,1,2,\dots;\qquad E[X]=\operatorname{Var}(X)=\lambda. \]</div>
<p>A marca registrada da Poisson é <b>média igual à variância</b>. Ela também é o limite da binomial quando \( n \) é grande e \( p \) é pequeno, com \( \lambda=np \). Veja <a href="#/probabilidade/3/3-6">hipergeométrica e Poisson</a>.</p>

<div class="exemplo"><h4>Colônias por placa</h4>
<p>Placas de cultura têm em média 2,5 colônias. \( P(\text{nenhuma})=e^{-2{,}5}\approx0{,}082 \). \( P(X\ge5)=1-P(X\le4)\approx0{,}109 \): cerca de 11% das placas têm 5 ou mais.</p></div>

<div class="exemplo"><h4>Mutações e a aproximação da binomial</h4>
<p>Cada divisão celular tem chance \( p=0{,}0002 \) de gerar uma mutação, em \( n=5000 \) divisões. O número de mutações é \( \text{Bin}(5000,0{,}0002) \), mas como \( n \) é grande e \( p \) pequeno, vale a Poisson com \( \lambda=np=1 \). Então \( P(0)=e^{-1}\approx0{,}368 \) e \( P(X\ge2)=1-2e^{-1}\approx0{,}264 \).</p></div>

<div class="viz" data-viz="discreta" data-params='{"dist":"poisson","valores":{"lambda":2.5}}'></div>

<div class="atencao"><p><b>Pegadinha:</b> se as contagens têm variância bem maior que a média (colônias que se agrupam, mutações em surtos), os eventos não são independentes e a Poisson não serve. Compare sempre \( \bar x \) com \( s^2 \) antes de usá-la.</p></div>

<h3>Agora em R</h3>
<p><code>dpois</code> e <code>ppois</code> funcionam como <code>dbinom</code> e <code>pbinom</code>. A soma ponderada da esperança é uma linha.</p>
<pre class="r"># esperança e variância da binomial(5, 1/4) pela definição
x &lt;- 0:5
px &lt;- dbinom(x, size = 5, prob = 1/4)
sum(x * px)                     # E[X] = 1.25 = n p
sum((x - 1.25)^2 * px)          # Var(X) = 0.9375 = n p (1 - p)

# Poisson: colônias por placa, média 2.5
dpois(0, lambda = 2.5)          # nenhuma colônia
1 - ppois(4, lambda = 2.5)      # 5 ou mais colônias
round(dpois(0:5, 2.5), 4)

# a Poisson aproxima a binomial (n grande, p pequeno)
round(dbinom(0:4, size = 5000, prob = 0.0002), 5)
round(dpois(0:4, lambda = 1), 5)

set.seed(2)
y &lt;- rpois(100000, lambda = 2.5)
c(media = mean(y), variancia = var(y))   # ambas perto de 2.5</pre>
<p>O que observar: <code>sum(x*px)</code> dá 1,25; as duas linhas de probabilidades (binomial e Poisson) são quase idênticas até a quinta casa; na simulação, média e variância ficam ambas perto de 2,5.</p>

<div class="quiz" data-correta="3">
  <p>Uma contagem tem média 4,1 e variância 12,7. A distribuição de Poisson é um bom modelo?</p>
  <ol><li>Sim, qualquer contagem é Poisson</li><li>Sim, porque a média é positiva</li><li>Provavelmente não: na Poisson a variância é igual à média</li></ol>
  <div class="explica">Variância muito acima da média (superdispersão) indica agrupamento ou dependência entre eventos. Seria preciso outro modelo, como a binomial negativa.</div>
</div>

<div class="sintese"><ul>
<li>\( E[X]=\sum xP(X=x) \) é a média de longo prazo; \( \operatorname{Var}(X) \) mede a dispersão. Binomial: \( np \) e \( np(1-p) \).</li>
<li>Poisson (\( \lambda \)): \( P(X=k)=e^{-\lambda}\lambda^k/k! \), com \( E=\operatorname{Var}=\lambda \); aproxima a binomial para \( n \) grande e \( p \) pequeno.</li>
<li>R: <code>dpois</code>, <code>ppois</code>, <code>rpois</code>; teste rápido: <code>mean(x)</code> vs <code>var(x)</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-12',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<p>Os exercícios conceituais e de cálculo vêm primeiro; os de R, no fim.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Uma família tem 3 filhos e anotamos o sexo na ordem de nascimento (M ou F). (a) Liste o espaço amostral. (b) Escreva o evento "exatamente duas meninas" e o seu complemento. (c) Se M e F são equiprováveis e independentes, qual a probabilidade de cada um?</p>
  <details><summary>Dica</summary><p>São 2×2×2 = 8 sequências equiprováveis. Conte as que têm duas F.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( \Omega=\{MMM,MMF,MFM,FMM,MFF,FMF,FFM,FFF\} \) (8 resultados).</p>
    <p>(b) "Exatamente duas meninas" \( =\{MFF,FMF,FFM\} \), com 3 resultados. O complemento tem os 5 restantes.</p>
    <p>(c) Cada sequência tem probabilidade \( \tfrac18 \). Logo \( P=\tfrac38=0{,}375 \) e o complemento tem \( \tfrac58=0{,}625 \).</p>
    <p><b>Resposta:</b> 3/8 e 5/8.</p>
  </details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Sejam \( P(A)=0{,}3 \), \( P(B)=0{,}4 \) e \( P(A\cap B)=0{,}1 \). Calcule \( P(A\cup B) \), \( P(A^c\cap B^c) \) e \( P(A\cap B^c) \).</p>
  <details><summary>Dica</summary><p>Inclusão-exclusão; De Morgan; \( A=(A\cap B)\cup(A\cap B^c) \), excludentes.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( P(A\cup B)=0{,}3+0{,}4-0{,}1=0{,}6 \).</p>
    <p>Por De Morgan, \( A^c\cap B^c=(A\cup B)^c \), então \( P=1-0{,}6=0{,}4 \).</p>
    <p>\( P(A\cap B^c)=P(A)-P(A\cap B)=0{,}3-0{,}1=0{,}2 \).</p>
    <p><b>Resposta:</b> 0,6; 0,4; 0,2.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> No cruzamento Aa × Aa, o alelo A é dominante (AA e Aa têm o mesmo fenótipo dominante). (a) Qual a probabilidade de um filhote ter fenótipo dominante? (b) Sabendo que o filhote tem fenótipo dominante, qual a probabilidade de ser heterozigoto?</p>
  <details><summary>Dica</summary><p>(a) soma de dois genótipos excludentes. (b) condicional: divida pela probabilidade do fenótipo dominante.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( P(\text{dom})=P(AA)+P(Aa)=\tfrac14+\tfrac12=\tfrac34 \).</p>
    <p>(b) \( P(Aa\mid\text{dom})=\dfrac{P(Aa\cap\text{dom})}{P(\text{dom})}=\dfrac{1/2}{3/4}=\tfrac23 \). Note que \( Aa\subset\text{dom} \), então a interseção é só \( P(Aa) \).</p>
    <p><b>Resposta:</b> 3/4 e 2/3.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Uma doença ligada ao X, recessiva, tem alelo com frequência \( q=0{,}06 \) em homens. Supondo equilíbrio e metade da população de cada sexo, calcule: (a) \( P(\text{afetado}\mid\text{mulher}) \); (b) \( P(\text{afetado}) \); (c) \( P(\text{homem}\mid\text{afetado}) \).</p>
  <details><summary>Dica</summary><p>Homem afetado: \( q \). Mulher afetada: \( q^2 \). Use probabilidade total para (b) e Bayes para (c).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( q^2=0{,}06^2=0{,}0036 \).</p>
    <p>(b) \( P=\tfrac12\cdot 0{,}06+\tfrac12\cdot 0{,}0036=0{,}03+0{,}0018=0{,}0318 \).</p>
    <p>(c) \( P(\text{homem}\mid\text{afetado})=\dfrac{0{,}03}{0{,}0318}\approx 0{,}943 \).</p>
    <p><b>Resposta:</b> 0,0036; 0,0318; cerca de 94,3%.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> A sobrevivência anual de um peixe adulto é 0,99 no 1º ano, 0,985 no 2º e 0,98 no 3º (cada valor já condicional ao anterior). (a) Qual a probabilidade de sobreviver aos três anos? (b) Dado que sobreviveu aos dois primeiros, qual a probabilidade de morrer no 3º?</p>
  <details><summary>Dica</summary><p>(a) multiplicação encadeada. (b) a condicional é o complemento de \( p_3 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( 0{,}99\times0{,}985\times0{,}98=0{,}97515\times0{,}98\approx 0{,}9556 \).</p>
    <p>(b) \( 1-0{,}98=0{,}02 \). A condicional não depende da probabilidade de ter chegado até ali.</p>
    <p><b>Resposta:</b> cerca de 95,6% e 2%.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Um parasita infecta 12% dos peixes do rio A (que fornece 70% das capturas) e 30% dos do rio B (30% das capturas). (a) Qual a prevalência total nas capturas? (b) Um peixe infectado foi capturado: qual a probabilidade de vir do rio B?</p>
  <details><summary>Dica</summary><p>(a) probabilidade total. (b) Bayes, usando o resultado de (a) como denominador.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( P(I)=0{,}7\cdot0{,}12+0{,}3\cdot0{,}30=0{,}084+0{,}090=0{,}174 \).</p>
    <p>(b) \( P(B\mid I)=\dfrac{0{,}3\cdot0{,}30}{0{,}174}=\dfrac{0{,}090}{0{,}174}\approx0{,}517 \). O rio B contribui com 30% das capturas mas com 52% dos infectados.</p>
    <p><b>Resposta:</b> 17,4% e cerca de 51,7%.</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>7.</b> Um teste tem sensibilidade 95% e especificidade 90%. A doença tem prevalência 5%. (a) Qual o VPP? (b) Qual a probabilidade de a pessoa estar doente depois de <b>dois</b> testes positivos independentes? (c) E o valor preditivo negativo (probabilidade de estar saudável dado um teste negativo)?</p>
  <details><summary>Dica</summary><p>(b) use a posteriori de (a) como nova priori. (c) \( P(D^c\mid -)=\dfrac{P(-\mid D^c)P(D^c)}{P(-)} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( P(+)=0{,}95\cdot0{,}05+0{,}10\cdot0{,}95=0{,}0475+0{,}095=0{,}1425 \). \( P(D\mid+)=0{,}0475/0{,}1425=\tfrac13\approx0{,}333 \).</p>
    <p>(b) Nova priori \( \tfrac13 \): \( \dfrac{0{,}95\cdot\tfrac13}{0{,}95\cdot\tfrac13+0{,}10\cdot\tfrac23}=\dfrac{0{,}3167}{0{,}3167+0{,}0667}\approx0{,}826 \).</p>
    <p>(c) \( P(-)=0{,}05\cdot0{,}05+0{,}90\cdot0{,}95=0{,}0025+0{,}855=0{,}8575 \). \( P(D^c\mid-)=0{,}855/0{,}8575\approx0{,}997 \).</p>
    <p><b>Resposta:</b> VPP = 33,3%; após dois positivos, 82,6%; VPN ≈ 99,7%.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Explique, com um exemplo biológico, por que dois eventos de probabilidade positiva que são mutuamente excludentes não podem ser independentes.</p>
  <details><summary>Dica</summary><p>Compare \( P(E\cap F) \) com \( P(E)P(F) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Em Aa × Aa, seja E = "o filhote é aa" (\( \tfrac14 \)) e F = "o filhote é AA" (\( \tfrac14 \)). São excludentes: \( P(E\cap F)=0 \). Se fossem independentes, \( P(E\cap F)=\tfrac14\cdot\tfrac14=\tfrac1{16}\ne0 \). Além disso, \( P(F\mid E)=0\ne P(F) \): saber que o filhote é aa garante que ele não é AA. Informação mudou a probabilidade, então são dependentes.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9.</b> Numa ninhada de 6 filhotes de Aa × Aa, seja \( X \) o número de filhotes aa. Calcule \( P(X=2) \), \( E[X] \) e \( \operatorname{Var}(X) \).</p>
  <details><summary>Dica</summary><p>\( X\sim\text{Bin}(6,\tfrac14) \). Conte as ordens com \( \binom62 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>\( \binom62=15 \). \( P(X=2)=15\cdot(\tfrac14)^2(\tfrac34)^4=15\cdot\tfrac1{16}\cdot\tfrac{81}{256}=\tfrac{1215}{4096}\approx0{,}297 \).</p>
    <p>\( E[X]=np=6\cdot\tfrac14=1{,}5 \); \( \operatorname{Var}(X)=np(1-p)=6\cdot\tfrac14\cdot\tfrac34=1{,}125 \).</p>
    <p><b>Resposta:</b> 0,297; 1,5; 1,125.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10.</b> O número de colônias numa placa segue Poisson com média 3. Calcule a probabilidade de uma placa ter (a) nenhuma colônia; (b) pelo menos 2. (c) Em 200 placas, quantas se espera que tenham pelo menos 2?</p>
  <details><summary>Dica</summary><p>(b) use o complemento: \( 1-P(0)-P(1) \). (c) esperança de uma binomial com \( n=200 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( e^{-3}\approx0{,}0498 \).</p>
    <p>(b) \( P(1)=3e^{-3}\approx0{,}1494 \). \( P(X\ge2)=1-0{,}0498-0{,}1494=0{,}8009 \).</p>
    <p>(c) Cada placa "tem ≥2" com probabilidade 0,8009, então \( E=200\cdot0{,}8009\approx160 \).</p>
    <p><b>Resposta:</b> 0,0498; 0,801; cerca de 160 placas.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11. (R)</b> Simule 100 000 filhotes de Aa × Aa e estime: \( P(aa) \), \( P(\text{dominante}) \) e \( P(Aa\mid\text{dominante}) \). Compare com 1/4, 3/4 e 2/3. Em seguida, calcule com <code>dbinom</code>/<code>pbinom</code> a probabilidade de que numa ninhada de 6 filhotes pelo menos 2 sejam aa.</p>
  <details><summary>Dica</summary><p>Cada filhote é a soma de dois gametas: <code>rbinom(n, 2, 0.5)</code> dá o número de alelos a (0, 1 ou 2). "Pelo menos 2" = 1 - <code>pbinom(1, 6, 0.25)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>O número de alelos "a" de um filhote é binomial (2, 1/2): 0 = AA, 1 = Aa, 2 = aa. Estimamos cada probabilidade pela frequência relativa; a condicional é a frequência de Aa dentro dos dominantes (0 ou 1). Para a ninhada, o número de aa é binomial (6, 1/4).</p>
<pre class="r">set.seed(10)
g &lt;- rbinom(100000, size = 2, prob = 0.5)   # 0=AA, 1=Aa, 2=aa
mean(g == 2)                                # P(aa), esperado 0.25
dom &lt;- g &lt; 2                                # fenótipo dominante
mean(dom)                                   # esperado 0.75
mean(g[dom] == 1)                           # P(Aa | dominante), esperado 0.667

# ninhada de 6: pelo menos 2 filhotes aa
1 - pbinom(1, size = 6, prob = 0.25)</pre>
    <p><b>Resposta:</b> simulação perto de 0,25 / 0,75 / 0,667; o último valor exato é cerca de 0,466.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>12. (R)</b> Use a função <code>bayes(prev, sens, esp)</code> para uma doença com sensibilidade 95% e especificidade 90%. (a) Trace o VPP em função da prevalência (de 0,1% a 90%). (b) Encontre numericamente a prevalência para a qual o VPP é 50%.</p>
  <details><summary>Dica</summary><p>Use <code>curve</code> ou <code>sapply</code> + <code>plot</code>. Para (b), <code>uniroot</code> procura onde uma função vale zero: use <code>function(p) bayes(p, .95, .90) - 0.5</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>O VPP cresce com a prevalência. Para achar \( \text{VPP}=0{,}5 \), buscamos a raiz de \( \text{VPP}(p)-0{,}5 \) no intervalo (0,001; 0,9). Algebricamente, \( 0{,}95p=0{,}10(1-p) \Rightarrow p=0{,}10/1{,}05\approx0{,}0952 \).</p>
<pre class="r">bayes &lt;- function(prev, sens, esp) {
  sens * prev / (sens * prev + (1 - esp) * (1 - prev))
}
prev &lt;- seq(0.001, 0.9, length.out = 200)
plot(prev, bayes(prev, 0.95, 0.90), type = "l",
     xlab = "prevalência", ylab = "VPP")
abline(h = 0.5, lty = 2)

f &lt;- function(p) bayes(p, 0.95, 0.90) - 0.5
uniroot(f, interval = c(0.001, 0.9))$root</pre>
    <p><b>Resposta:</b> prevalência de cerca de 9,5%: abaixo disso, mais da metade dos positivos são falsos.</p>
  </details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>13. (R)</b> Com a tabela hipotética de mortalidade por década (seção 9-5), calcule: (a) a distribuição de "década da morte" condicionada a estar vivo aos 60 anos; (b) a probabilidade de morrer antes dos 80 dado que está vivo aos 40.</p>
  <details><summary>Dica</summary><p>Fatie o vetor <code>pm</code> a partir da década atual e divida pela soma da fatia (<code>pm[7:9] / sum(pm[7:9])</code> para 60 anos).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>"Vivo aos 60" significa que a morte ocorre na 7ª década (60-69) ou depois: o universo é \( \{60\text{-}69,\,70\text{-}79,\,80+\} \). Dividimos cada probabilidade pela soma delas. Para (b): vivo aos 40 = morte da 5ª década em diante; "antes dos 80" = décadas 5, 6, 7 e 8.</p>
<pre class="r">pm &lt;- c(.010, .005, .012, .015, .030, .060, .120, .220, .528)
names(pm) &lt;- c("0-9","10-19","20-29","30-39","40-49","50-59","60-69","70-79","80+")

# (a) vivo aos 60: décadas 7, 8, 9
round(pm[7:9] / sum(pm[7:9]), 3)

# (b) vivo aos 40: décadas 5 a 9; interesse: décadas 5 a 8
sum(pm[5:8]) / sum(pm[5:9])</pre>
    <p><b>Resposta:</b> (a) cerca de 0,138 / 0,253 / 0,608 (somam 1); (b) cerca de 0,449. A fatia reduzida muda todos os números.</p>
  </details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>14. (R)</b> Compare a binomial \( \text{Bin}(2000;\,0{,}0015) \) com a Poisson de \( \lambda=3 \): calcule a maior diferença absoluta entre as probabilidades de 0 a 15 e a probabilidade de 5 ou mais em cada modelo.</p>
  <details><summary>Dica</summary><p>\( \lambda=np=3 \). Use <code>dbinom</code>, <code>dpois</code> e <code>max(abs(...))</code>; para "5 ou mais", <code>1 - pbinom(4, ...)</code> e <code>1 - ppois(4, ...)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Com \( n \) grande e \( p \) pequeno, as duas distribuições quase coincidem. O código compara ponto a ponto e nas caudas.</p>
<pre class="r">k &lt;- 0:15
b &lt;- dbinom(k, size = 2000, prob = 0.0015)
p &lt;- dpois(k, lambda = 3)
max(abs(b - p))                         # maior diferença ponto a ponto

1 - pbinom(4, size = 2000, prob = 0.0015)   # P(X &gt;= 5), binomial
1 - ppois(4, lambda = 3)                    # P(X &gt;= 5), Poisson</pre>
    <p><b>Resposta:</b> diferença máxima da ordem de 0,0002; P(X ≥ 5) ≈ 0,1846 (binomial) e 0,1847 (Poisson).</p>
  </details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-13',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206614',
      html: String.raw`
<table>
<tr><th>Conceito</th><th>Fórmula / ideia</th><th>Em R</th></tr>
<tr><td>Espaço amostral, evento</td><td>\( \Omega \); evento \( E\subset\Omega \)</td><td><code>union</code>, <code>intersect</code>, <code>setdiff</code>, <code>%in%</code></td></tr>
<tr><td>Excludentes / exaustivos</td><td>\( E\cap F=\varnothing \) / \( E\cup F=\Omega \)</td><td><code>length(intersect(E,F))==0</code>, <code>setequal</code></td></tr>
<tr><td>Frequência relativa</td><td>\( h=k/n \to P(E) \)</td><td><code>mean(x == "M")</code></td></tr>
<tr><td>Equiprováveis</td><td>\( P(E)=|E|/m \)</td><td><code>length(E)/length(omega)</code></td></tr>
<tr><td>Axiomas</td><td>\( 0\le P\le1 \); \( P(\Omega)=1 \); aditividade p/ excludentes</td><td><code>sum(p)</code> (confere soma 1)</td></tr>
<tr><td>Complemento / união</td><td>\( 1-P(E) \); \( P(E)+P(F)-P(E\cap F) \)</td><td><code>1 - p</code></td></tr>
<tr><td>Aa × Aa</td><td>\( \tfrac14,\ \tfrac12,\ \tfrac14 \)</td><td><code>outer(c(0,1), c(0,1), "+")</code></td></tr>
<tr><td>Condicional</td><td>\( P(F\mid E)=P(E\cap F)/P(E) \)</td><td><code>prop.table(tab, 1)</code></td></tr>
<tr><td>Multiplicação</td><td>\( P(E\cap F)=P(E)P(F\mid E) \)</td><td><code>cumprod(p)</code></td></tr>
<tr><td>Independência</td><td>\( P(E\cap F)=P(E)P(F) \)</td><td><code>outer(rowSums(P), colSums(P))</code></td></tr>
<tr><td>Probabilidade total</td><td>\( P(A)=\sum P(B_i)P(A\mid B_i) \)</td><td><code>sum(peso * cond)</code></td></tr>
<tr><td>Bayes</td><td>\( P(E\mid F)=P(F\mid E)P(E)/P(F) \)</td><td><code>conj / sum(conj)</code></td></tr>
<tr><td>Contagem</td><td>\( n^k \); \( n!/(n-k)! \); \( \binom nk \)</td><td><code>factorial</code>, <code>choose</code></td></tr>
<tr><td>Binomial</td><td>\( P(X=k)=\binom nk p^k(1-p)^{n-k} \); \( E=np \), \( \operatorname{Var}=np(1-p) \)</td><td><code>dbinom</code>, <code>pbinom</code>, <code>rbinom</code></td></tr>
<tr><td>Esperança, variância</td><td>\( E[X]=\sum xP(X=x) \)</td><td><code>sum(x * px)</code></td></tr>
<tr><td>Poisson</td><td>\( e^{-\lambda}\lambda^k/k! \); \( E=\operatorname{Var}=\lambda \)</td><td><code>dpois</code>, <code>ppois</code>, <code>rpois</code></td></tr>
<tr><td>Aniversário</td><td>\( 1-\prod_{i=0}^{n-1}\tfrac{365-i}{365} \)</td><td><code>pbirthday(n)</code></td></tr>
</table>

<div class="ideia"><p><b>Três cuidados:</b> (1) condicionar muda o universo, e \( P(F\mid E)\ne P(E\mid F) \); (2) excludente não é independente; (3) independência e equiprobabilidade são <i>suposições de modelo</i> que precisam de justificativa biológica. Para o desenvolvimento formal, consulte o curso de <a href="#/probabilidade/1/1-16">Probabilidade</a>.</p></div>

<div class="sintese"><ul>
<li>Eventos são subconjuntos de \( \Omega \); probabilidade é frequência relativa idealizada com três axiomas.</li>
<li>Condicional = reduzir o universo; multiplicação encadeia condicionais; total soma por casos; Bayes inverte.</li>
<li>Genética (Punnett, ligação ao X) e epidemiologia (VPP, prevalência) são as aplicações centrais.</li>
</ul></div>
`,
    },
  ],
});
