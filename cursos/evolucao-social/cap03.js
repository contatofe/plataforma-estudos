registrarCapitulo('evolucao-social', {
  n: 3,
  titulo: 'Conflito animal: teoria dos jogos evolutiva',
  objetivos: [
    'Explicar por que o conflito animal costuma ser limitado e como a teoria dos jogos evolutiva responde a isso',
    'Montar a matriz de payoff do jogo Falcão e Pomba e calcular a aptidão esperada de cada estratégia em função da frequência',
    'Definir e verificar uma estratégia evolutivamente estável (ESS), incluindo o equilíbrio misto \\( p^*=v/c \\)',
    'Analisar a dinâmica do replicador e a estabilidade dos equilíbrios, em tempo discreto e contínuo',
    'Ler e desenhar um gráfico ternário (simplex) e analisar jogos de três estratégias, como Falcão-Pomba-Retaliador',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '3-1',
      titulo: 'A lógica do conflito animal e a teoria dos jogos',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>Dois cervos disputam uma fêmea. Dois pássaros disputam um território. Se a seleção natural favorece quem deixa mais descendentes, não deveríamos ver os animais usando sempre as armas mais letais, até a morte? Quase nunca vemos. As disputas costumam ser ritualizadas: ameaças, exibições, empurrões, e um dos lados recua. Por quê?</p>

<div class="ideia"><p><b>Ideia central:</b> em conflitos sociais, o sucesso de uma estratégia <b>depende do que os outros fazem</b>. Para estudar isso é preciso a <b>teoria dos jogos evolutiva</b>: ela procura a estratégia que, uma vez comum, <b>não pode ser invadida</b> por variantes raras. Foi assim que Maynard Smith e Price (1973) explicaram a "guerra limitada" sem apelar ao bem do grupo.</p></div>

<h3>O problema</h3>
<p>Recursos são escassos, e a escassez gera disputa: da ameaça à luta física. Dois componentes do comportamento aparecem nesses conflitos:</p>
<ul>
<li><b>Exibição</b> (<i>display</i>): comportamento comunicativo, que permite ao outro modular o que fará em função do sinal recebido.</li>
<li><b>Comportamento agonístico</b> (luta): qualquer comportamento social ligado à disputa de um recurso importante (território, dominância, parceiros, alimento) e que pode custar aptidão ao derrotado.</li>
</ul>
<p>Se vencer significa mais descendentes, esperaríamos a seleção de armas e táticas cada vez mais letais. O que se observa é <b>guerra limitada</b>, com armas pouco eficientes ou rituais que raramente ferem. Há uma falha no raciocínio evolutivo?</p>

<h3>A resposta antiga e a resposta nova</h3>
<p>Até os anos 1970, a explicação comum era a <b>seleção de grupo</b>: uma guerra limitada beneficiaria o grupo, e por isso seria favorecida. O problema é que "para o bem do grupo" não explica por que um indivíduo mais agressivo não prosperaria dentro do grupo. Em 1973, Maynard Smith e Price mostraram que a moderação pode ser favorecida pela seleção <b>no nível do indivíduo</b>: lutar até o fim tem um custo que, em certas composições da população, supera o benefício. Esse é o modelo Falcão e Pomba.</p>

<h3>Teoria dos jogos clássica × evolutiva</h3>
<p>A teoria dos jogos nasceu com von Neumann e Morgenstern (1944), e avançou com Nash, Selten e Harsanyi (premiados com o Nobel de Economia em 1994). Ela estuda <b>situações estratégicas</b>: aquelas em que o resultado para você depende das suas ações e das ações dos outros.</p>
<table>
<tr><th></th><th>Teoria dos jogos clássica</th><th>Teoria dos jogos evolutiva</th></tr>
<tr><td>Jogadores</td><td>racionais, maximizam ganho (utilidade)</td><td>"pré-programados" com uma estratégia herdada, fixa na vida toda</td></tr>
<tr><td>O que muda</td><td>a escolha, por raciocínio</td><td>a frequência das estratégias, por reprodução diferencial</td></tr>
<tr><td>Ganho</td><td>utilidade</td><td>aptidão (descendentes)</td></tr>
<tr><td>Solução</td><td>equilíbrio de Nash</td><td>estratégia evolutivamente estável (ESS)</td></tr>
</table>
<p>O resultado interessante: depois de muitas gerações, a seleção produz um comportamento que, para um observador, <i>parece</i> fruto de jogadores racionais. Em modelos darwinistas de adaptação costuma-se encontrar essa "quase-racionalidade", mesmo sem nenhum raciocínio por parte dos animais.</p>

<div class="atencao"><p><b>Pegadinha:</b> "estratégia" aqui não é um plano pensado. É só uma regra de comportamento herdada (agressivo, pacífico, "reage ao oponente"...). Quem "escolhe" é a seleção natural.</p></div>

<div class="quiz" data-correta="3">
  <p>Qual a principal diferença da teoria dos jogos evolutiva em relação à clássica?</p>
  <ol><li>A evolutiva ignora os ganhos dos jogadores</li><li>A evolutiva exige que os animais raciocinem melhor</li><li>Na evolutiva, as estratégias são herdadas e fixas; o que muda é a frequência delas, via sucesso reprodutivo</li></ol>
  <div class="explica">Na teoria evolutiva, ninguém "decide" a estratégia. As mais bem-sucedidas deixam mais descendentes e se tornam mais frequentes.</div>
</div>

<div class="sintese"><ul>
<li>Conflitos animais costumam ser limitados (exibição, ritual), o que desafiava o raciocínio de que a seleção favoreceria a máxima agressividade.</li>
<li>Maynard Smith e Price (1973) explicaram a moderação por seleção no nível do indivíduo, não do grupo.</li>
<li>Como a aptidão depende do comportamento dos outros, usa-se teoria dos jogos evolutiva e o conceito de ESS.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-2',
      titulo: 'A matriz de payoff e o jogo Falcão e Pomba',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>Vamos construir o jogo com o máximo de cuidado, porque a matriz de payoff é a peça de que todo o resto depende. Cada número da matriz será deduzido, não decorado.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>matriz de payoff</b> diz quanto o indivíduo da linha (o "focal") ganha, em média, ao encontrar o indivíduo da coluna. Usamos a notação \( V(X\mid Y) \): payoff da estratégia focal \( X \) quando enfrenta \( Y \).</p></div>

<h3>Premissas</h3>
<ul>
<li>Organismos da mesma espécie, haploides e de reprodução assexuada (genótipo = fenótipo).</li>
<li>Díades (pares) formadas ao acaso numa população muito grande, disputando um recurso importante.</li>
<li>Só duas estratégias: <b>Falcão</b> (H, <i>Hawk</i>), que sempre luta pelo recurso, e <b>Pomba</b> (D, <i>Dove</i>), que divide o recurso com outra pomba ou o abandona, sem lutar, diante de um falcão.</li>
<li>Se os dois da díade têm a mesma estratégia, cada um vence com probabilidade 1/2. Se têm estratégias diferentes, o falcão fica com o recurso inteiro.</li>
<li>O recurso vale \( v>0 \). Perder uma luta custa \( c>0 \) (ferimentos). Há ainda uma <b>aptidão basal</b> \( w_0 \) (o que o indivíduo tem independentemente da disputa), igual para as duas estratégias, com \( w_0>c \) para que nenhuma luta seja de vida ou morte.</li>
</ul>

<h3>Deduzindo os quatro payoffs</h3>
<table>
<tr><th>Encontro (focal | oponente)</th><th>O que acontece</th><th>Payoff esperado</th></tr>
<tr><td>H | H</td><td>luta; com prob. 1/2 vence (ganha \( v \)), com prob. 1/2 perde (paga \( c \))</td><td>\( \tfrac12 v-\tfrac12 c=\dfrac{v-c}{2} \)</td></tr>
<tr><td>H | D</td><td>a pomba foge; o falcão leva o recurso sem custo</td><td>\( v \)</td></tr>
<tr><td>D | H</td><td>a pomba abandona o recurso, sem custo (nunca luta)</td><td>\( 0 \)</td></tr>
<tr><td>D | D</td><td>dividem o recurso (ou cada uma o abandona com prob. 1/2: o mesmo valor esperado)</td><td>\( \dfrac{v}{2} \)</td></tr>
</table>
<p>Em forma de matriz, com as frequências na parte de cima (\( p \) de falcões, \( 1-p \) de pombas):</p>
<table>
<tr><th>Focal \ oponente</th><th>H (frequência \( p \))</th><th>D (frequência \( 1-p \))</th></tr>
<tr><td><b>H</b></td><td>\( \dfrac{v-c}{2} \)</td><td>\( v \)</td></tr>
<tr><td><b>D</b></td><td>\( 0 \)</td><td>\( \dfrac{v}{2} \)</td></tr>
</table>

<div class="exemplo"><h4>Os números v = 2 e c = 3</h4>
<p>A matriz fica: HH \( =-\tfrac12 \), HD \( =2 \), DH \( =0 \), DD \( =1 \). Se você olhar só a "média simples" (\( \tfrac{-1/2+2}{2}=0{,}75 \) para H e \( \tfrac{0+1}{2}=0{,}5 \) para D), parece que H ganha. Isso só vale com metade de cada. Com muitos falcões, quase todo encontro é HH, de payoff negativo; com poucos, o falcão come as pombas. O resultado depende da proporção.</p></div>

<div class="atencao"><p><b>Duas maneiras de ler "a matriz".</b> Os números são <i>variações</i> da aptidão do focal nesse encontro, somadas a \( w_0 \). E "pomba" e "falcão" são só rótulos alegóricos de dois <i>comportamentos</i>: o modelo não trata de duas espécies.</p></div>

<div class="quiz" data-correta="2">
  <p>Com \( v=6 \) e \( c=10 \), qual o payoff de um falcão que encontra outro falcão?</p>
  <ol><li>\( 6 \)</li><li>\( -2 \)</li><li>\( 8 \)</li></ol>
  <div class="explica">\( (v-c)/2=(6-10)/2=-2 \). Em média, o encontro entre falcões é um prejuízo, porque o custo da luta supera o valor do recurso.</div>
</div>

<div class="sintese"><ul>
<li>Payoffs: \( V(H\mid H)=\tfrac{v-c}{2} \), \( V(H\mid D)=v \), \( V(D\mid H)=0 \), \( V(D\mid D)=\tfrac{v}{2} \).</li>
<li>\( w_0 \) é a aptidão basal; \( v \) o valor do recurso; \( c \) o custo de perder a luta.</li>
<li>Falcão e Pomba descrevem dois comportamentos, não duas espécies.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-3',
      titulo: 'Aptidão esperada em função da frequência',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>A matriz diz o que acontece em cada encontro. Mas um indivíduo não escolhe o oponente: encontra um ao acaso. Qual é, então, a aptidão média de cada estratégia, dada a composição da população?</p>

<div class="ideia"><p><b>Ideia central:</b> a aptidão esperada de uma estratégia é a <b>média dos payoffs ponderada pela frequência de cada oponente</b>. Como a frequência \( p \) muda, a aptidão de H e a de D mudam junto: é seleção <b>dependente da frequência</b>.</p></div>

<h3>Dedução</h3>
<p>Um falcão encontra outro falcão com probabilidade \( p \) e uma pomba com probabilidade \( 1-p \). Assim:</p>
<div class="formula">\[ W(H)=w_0+p\,V(H\mid H)+(1-p)\,V(H\mid D)=w_0+p\,\frac{v-c}{2}+(1-p)\,v \]</div>
<div class="formula">\[ W(D)=w_0+p\,V(D\mid H)+(1-p)\,V(D\mid D)=w_0+(1-p)\,\frac{v}{2} \]</div>
<p>A diferença é o que decide quem avança. Subtraindo (o \( w_0 \) cancela) e agrupando:</p>
<div class="formula">\[ W(H)-W(D)=p\frac{v-c}{2}+(1-p)v-(1-p)\frac v2=\frac{p(v-c)+(1-p)v}{2}=\frac{v-c\,p}{2} \]</div>
<p>(Passo: \( (1-p)v-(1-p)\tfrac v2=(1-p)\tfrac v2 \); somando \( p\tfrac{v-c}2 \) e juntando sobre 2, \( p(v-c)+(1-p)v=v-cp \).) Resultado limpo: <b>H vence D enquanto \( p \lt v/c \)</b> e perde para D quando \( p>v/c \). Se \( v>c \), então \( v/c>1 \) e H vence para qualquer \( p\in[0,1] \).</p>
<p>A aptidão média da população é \( \bar w=pW(H)+(1-p)W(D) \). Substituindo e simplificando (os termos em \( v \) formam \( \tfrac v2[p^2+2p(1-p)+(1-p)^2]=\tfrac v2 \)):</p>
<div class="formula">\[ \bar w=w_0+\frac{v-c\,p^2}{2} \]</div>

<p>Mexa em \( v \), \( c \) e \( w_0 \). Onde as duas retas se cruzam, as aptidões são iguais:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["w0+x*(v-c)/2+(1-x)*v","w0+(1-x)*v/2"],"params":{"v":[0.5,5,0.1,2],"c":[0.5,5,0.1,3],"w0":[3,10,0.5,5]},"x":[0,1],"xl":"p (proporção de falcões)","yl":"aptidão","rotulos":["W(H): falcão","W(D): pomba"],"titulo":"Aptidão de H e de D em função da frequência de falcões"}'></div>

<p>Com \( v \lt c \) as retas se cruzam em \( p=v/c \): à esquerda, H é melhor; à direita, D. Com \( v>c \), a reta do falcão fica sempre acima.</p>

<h3>Agora em R</h3>
<p>Desenhamos as duas aptidões para \( v=2 \), \( c=3 \), \( w_0=5 \) e achamos o cruzamento numericamente com <code>uniroot</code>. Observe que a raiz é 0,6667 e coincide com \( v/c \), e que a aptidão média no equilíbrio é 5,33, abaixo da de uma população só de pombas (6).</p>

<pre class="r">v <- 2; custo <- 3; w0 <- 5
WH <- function(p) w0 + p * (v - custo)/2 + (1 - p) * v    # aptidão do falcão
WD <- function(p) w0 + (1 - p) * v/2                      # aptidão da pomba
curve(WH(x), 0, 1, lwd = 3, col = "red", xlab = "p (proporção de falcões)", ylab = "aptidão")
curve(WD(x), 0, 1, lwd = 3, col = "blue", add = TRUE)
legend("topright", c("W(H)", "W(D)"), col = c("red", "blue"), lwd = 3)
raiz <- uniroot(function(p) WH(p) - WD(p), c(0, 1))$root  # onde as duas se igualam
c(raiz, v / custo)                                       # comparação com v/c
wbar <- function(p) w0 + (v - custo * p^2)/2               # aptidão média da população
c(wbar(raiz), wbar(0), wbar(1))                           # no equilíbrio, só pombas, só falcões</pre>

<div class="quiz" data-correta="1">
  <p>Se \( v=2 \) e \( c=3 \), em que situação a pomba tem aptidão maior que o falcão?</p>
  <ol><li>Quando \( p>2/3 \) (muitos falcões)</li><li>Quando \( p \lt 2/3 \) (poucos falcões)</li><li>Sempre</li></ol>
  <div class="explica">\( W(H)-W(D)=(v-cp)/2=(2-3p)/2 \) é negativo quando \( p>2/3 \). Falcões em excesso brigam demais entre si.</div>
</div>

<div class="sintese"><ul>
<li>\( W(H)=w_0+p\frac{v-c}{2}+(1-p)v \) e \( W(D)=w_0+(1-p)\frac v2 \).</li>
<li>\( W(H)-W(D)=\dfrac{v-cp}{2} \): H vence enquanto \( p \lt v/c \).</li>
<li>\( \bar w=w_0+\dfrac{v-cp^2}{2} \); a aptidão depende da frequência.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-4',
      titulo: 'Estratégia evolutivamente estável (ESS) e o equilíbrio misto',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>Quando é que uma população "para de mudar" de um modo que resiste a invasões? O conceito de <b>estratégia evolutivamente estável</b> (ESS, ou EEE em português) é talvez o mais conhecido da teoria dos jogos evolutiva e também um dos mais mal compreendidos. Vamos defini-lo com cuidado e aplicá-lo a Falcão e Pomba.</p>

<div class="ideia"><p><b>Ideia central:</b> uma estratégia \( I \) é uma <b>ESS</b> se, quando quase toda a população a adota, qualquer mutante raro \( J \) tem aptidão <b>menor</b> e não consegue se espalhar. É uma estabilidade contra invasão, não um "ótimo" para a população.</p></div>

<h3>Definição (Maynard Smith e Price)</h3>
<p>Seja \( E(X\mid Y) \) o payoff de \( X \) contra \( Y \). A estratégia \( I \) é uma ESS se, para todo mutante \( J\neq I \), vale uma das duas condições:</p>
<div class="formula">\[ \text{(1)}\;E(I\mid I)>E(J\mid I)\qquad\text{ou}\qquad \text{(2)}\;E(I\mid I)=E(J\mid I)\;\text{e}\;E(I\mid J)>E(J\mid J) \]</div>
<p>Em palavras: (1) na população dominada por \( I \), o mutante rende menos; ou, se empata, (2) quando o mutante aumenta um pouco, \( I \) ainda rende mais que ele nesse ambiente mais misturado. Mutantes raros encontram quase só \( I \), por isso a condição (1) vem primeiro.</p>

<h3>Estratégias puras em Falcão e Pomba</h3>
<ul>
<li><b>Pomba pura (D) nunca é ESS.</b> \( E(D\mid D)=v/2 \lt v=E(H\mid D) \): um falcão mutante, num mar de pombas, leva o recurso inteiro e invade.</li>
<li><b>Falcão puro (H), caso \( v>c \):</b> \( E(H\mid H)=\tfrac{v-c}{2}>0=E(D\mid H) \). Condição (1) estrita: <b>H é ESS</b>. Intuição: a luta ainda compensa, mesmo sendo cara.</li>
<li><b>Falcão puro, caso \( v=c \):</b> \( E(H\mid H)=0=E(D\mid H) \): empate. Passa-se à condição (2): \( E(H\mid D)=v>v/2=E(D\mid D) \). <b>H é ESS</b> (no sentido fraco).</li>
<li><b>Falcão puro, caso \( v \lt c \):</b> \( E(H\mid H)=\tfrac{v-c}{2} \lt 0=E(D\mid H) \): uma pomba mutante, entre falcões, evita as lutas e rende mais. <b>H não é ESS</b>.</li>
</ul>
<p>Então, para \( v \lt c \), nenhuma estratégia pura é ESS. Mas há uma ESS <b>mista</b>.</p>

<h3>A ESS mista \( p^*=v/c \)</h3>
<p>Uma estratégia mista \( q \) joga H com probabilidade \( q \) e D com \( 1-q \). (Pode ser um indivíduo que sorteia, ou uma população que mistura os dois tipos; no cálculo dá no mesmo, como se vê abaixo.) O payoff de \( q \) contra um oponente que joga H com probabilidade \( r \) é</p>
<div class="formula">\[ E(q\mid r)=q\,r\,\frac{v-c}{2}+q\,(1-r)\,v+(1-q)\,r\cdot0+(1-q)(1-r)\frac v2=q\,A(r)+B(r) \]</div>
<p>com \( A(r)=\dfrac{v-cr}{2} \) e \( B(r)=\dfrac{(1-r)v}{2} \). (O ponto-chave: \( E \) é <b>linear em \( q \)</b>, e \( A(r) \) é exatamente \( W(H)-W(D) \) da seção anterior.) Seja \( p^*=v/c \), onde \( A(p^*)=0 \).</p>
<p><b>Condição (1):</b> \( E(p^*\mid p^*)-E(q\mid p^*)=(p^*-q)\,A(p^*)=0 \) para todo \( q \). Empate: ninguém ganha contra \( p^* \) (é a condição de "mesmo payoff para todas as estratégias usadas").</p>
<p><b>Condição (2):</b> comparamos contra o próprio mutante:</p>
<div class="formula">\[ E(p^*\mid q)-E(q\mid q)=(p^*-q)\,A(q)=(p^*-q)\,\frac{v-cq}{2}=(p^*-q)\,\frac{c}{2}\,(p^*-q)=\frac c2\,(p^*-q)^2>0\quad(q\neq p^*) \]</div>
<p>(Usei \( v-cq=c(p^*-q) \).) Portanto <b>\( p^*=v/c \) é uma ESS mista</b>, para \( v \lt c \). Para \( v\ge c \), \( p^*\ge1 \) não é uma probabilidade e a ESS é o falcão puro.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"(c/2)*pow(v/c-x,2)","params":{"v":[0.5,5,0.1,2],"c":[0.5,5,0.1,3]},"x":[0,1],"xl":"q (estratégia do mutante)","yl":"E(p*|q) - E(q|q)","rotulos":["vantagem de p* sobre o mutante q"],"titulo":"A parábola da condição (2): zero só em q = p*, positiva em todo o resto"}'></div>

<h3>ESS não é o ótimo da população</h3>
<p>No equilíbrio, a aptidão média é \( \bar w(p^*)=w_0+\dfrac v2-\dfrac{v^2}{2c} \), menor que a de uma população só de pombas, \( w_0+\dfrac v2 \). A diferença, \( \dfrac{v^2}{2c} \), é o custo de as lutas existirem. Para \( v=2 \), \( c=3 \) com \( w_0=5 \): 5,33 contra 6. Todos ficariam melhor se fossem pombas, mas uma população de pombas é invadida por falcões. A seleção individual não maximiza o bem do grupo, e foi esse o ponto de Maynard Smith e Price.</p>

<h3>Agora em R</h3>
<p>Verificamos numericamente a identidade das condições (1) e (2): a diferença \( E(p^*\mid q)-E(q\mid q) \) coincide com \( \tfrac c2(p^*-q)^2 \) para vários mutantes \( q \). Observe que as duas colunas são iguais, que a vantagem é zero só em \( q=p^*=0{,}667 \) e que ela é positiva em todos os outros pontos.</p>

<pre class="r">v <- 2; custo <- 3
E <- function(q, r) {                         # payoff de q (prob. de H) contra um oponente r
  q * r * (v - custo)/2 + q * (1 - r) * v + (1 - q) * (1 - r) * v/2
}
pstar <- v / custo
q <- c(0, 0.25, 0.5, pstar, 0.75, 1)          # alguns mutantes (inclui p* e as estratégias puras)
vantagem <- E(pstar, q) - E(q, q)             # E(p*|q) - E(q|q)
formula <- custo/2 * (pstar - q)^2            # (c/2)(p* - q)^2
round(cbind(q, vantagem, formula), 4)
round(E(pstar, pstar) - E(q, pstar), 10)      # condição (1): empate contra p*</pre>

<div class="quiz" data-correta="2">
  <p>Para \( v \lt c \), por que \( p^*=v/c \) é uma ESS, e não uma das estratégias puras?</p>
  <ol><li>Porque é a que maximiza a aptidão média</li><li>Porque nenhuma estratégia pura resiste a invasão, e \( p^* \) iguala os payoffs de H e D e vence qualquer mutante na condição (2)</li><li>Porque mistura sempre é melhor</li></ol>
  <div class="explica">Na condição (2), \( E(p^*\mid q)-E(q\mid q)=\tfrac c2(p^*-q)^2>0 \). Já a aptidão média não é máxima em \( p^* \): é menor que a de todos pombas.</div>
</div>

<div class="sintese"><ul>
<li>ESS: resiste à invasão de qualquer mutante raro. Condição (1) estrita, ou empate e condição (2).</li>
<li>Pomba pura nunca é ESS; falcão puro é ESS se \( v\ge c \); para \( v \lt c \) a ESS é mista, \( p^*=v/c \).</li>
<li>Prova: \( E(p^*\mid q)-E(q\mid q)=\tfrac c2(p^*-q)^2 \). A ESS não maximiza a aptidão média: a perda é \( v^2/(2c) \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-5',
      titulo: 'Estabilidade do equilíbrio na recorrência (com w0)',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>A seção anterior usou a lógica de invasão. Agora usamos a ferramenta do capítulo 2: a recorrência de \( p \) e a derivada no equilíbrio. Os dois métodos devem concordar, e a segunda deixa ver o papel de \( w_0 \).</p>

<div class="ideia"><p><b>Ideia central:</b> o Falcão e Pomba é um modelo de seleção como o do capítulo 2, mas com aptidões que dependem de \( p \). A mesma equação \( \Delta p=p(1-p)\dfrac{W(H)-W(D)}{\bar w} \) vale. Basta substituir as aptidões da seção 3-3.</p></div>

<h3>A equação</h3>
<p>Com \( W(H)-W(D)=\tfrac{v-cp}{2} \) e \( \bar w=w_0+\tfrac{v-cp^2}{2} \):</p>
<div class="formula">\[ \Delta p=p(1-p)\,\frac{(v-cp)/2}{w_0+(v-cp^2)/2}=\frac{p(1-p)(v-cp)}{2w_0+v-cp^2} \]</div>
<p>e a recorrência é \( p'=f(p)=p+\Delta p=\dfrac{p\,W(H)}{\bar w} \).</p>

<h3>Os equilíbrios</h3>
<p>\( \Delta p=0 \) quando o numerador zera (o denominador é positivo porque \( w_0>c \)): \( \hat p=0 \), \( \hat p=1 \) e \( \hat p=v/c \) (este só existe em \( [0,1] \) se \( v\le c \)).</p>

<h3>Derivada em cada equilíbrio: um atalho</h3>
<p>Como \( f(p)=p+\Delta p \), vale \( f'(p)=1+\dfrac{d\Delta p}{dp} \). Em um equilíbrio, o numerador \( N(p)=p(1-p)(v-cp) \) vale zero; então a derivada da fração é só \( N'(\hat p)/D(\hat p) \), com \( D=2w_0+v-cp^2 \). Derivando \( N \) (regra do produto):</p>
<ul>
<li>\( N'(0)=v \) e \( D(0)=2w_0+v \), logo \( f'(0)=1+\dfrac{v}{2w_0+v}>1 \): <b>sempre instável</b>.</li>
<li>\( N'(1)=-(v-c)=c-v \) e \( D(1)=2w_0+v-c \), logo \( f'(1)=1+\dfrac{c-v}{2w_0+v-c}=\dfrac{2w_0}{2w_0+v-c} \). Está em \( (0,1) \) se \( v>c \) (<b>estável</b>) e é maior que 1 se \( v \lt c \) (<b>instável</b>).</li>
<li>\( \hat p=v/c \): \( N'(p^*)=-c\,p^*(1-p^*)=-\dfrac{v(c-v)}{c} \) e \( D(p^*)=\dfrac{2cw_0+v(c-v)}{c} \), logo \( f'(p^*)=1-\dfrac{v(c-v)}{2cw_0+v(c-v)}=\dfrac{2cw_0}{2cw_0+v(c-v)} \). Para \( v \lt c \) está em \( (0,1) \): <b>estável</b>.</li>
</ul>
<p>Isso reproduz o resultado da ESS: com \( v \lt c \), só a mistura \( v/c \) é estável; com \( v>c \), só \( p=1 \) (falcões).</p>

<div class="exemplo"><h4>Números</h4>
<p>Com \( w_0=5 \), \( v=2 \), \( c=3 \): \( f'(0)=1+2/12=1{,}167 \); \( f'(1)=10/9=1{,}111 \); \( f'(2/3)=30/(30+2)=0{,}9375 \). O equilíbrio misto é estável, e a cada geração o desvio encolhe só 6%: é uma convergência <b>lenta</b>.</p></div>

<div class="atencao"><p><b>O papel de \( w_0 \):</b> quanto maior a aptidão basal, mais fraca a seleção (as diferenças \( v \) e \( c \) pesam menos). Com \( w_0\to\infty \), \( f'(p^*)\to1 \): a convergência fica cada vez mais lenta. Isso aparece no visual: aumente \( w_0 \) e veja a curva colar na reta de 45°.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":["x+x*(1-x)*(v-c*x)/(2*w0+v-c*x*x)","x"],"params":{"v":[0.5,5,0.1,2],"c":[0.5,5,0.1,3],"w0":[3.5,50,0.5,5]},"x":[0,1],"y":[0,1],"derivada":0.6667,"xl":"p","yl":"p (próxima geração)","rotulos":["p = f(p)","reta de 45 graus"],"titulo":"Recorrência do Falcão e Pomba (cruzamentos = equilíbrios)","info":"Mova x0 para 0, 2/3 e 1 e compare f prime com as fórmulas"}'></div>

<h3>Agora em R</h3>
<p>Comparamos a derivada numérica com as três fórmulas e fazemos o diagrama de teia (o "caminho recursivo" do método gráfico). Observe as três derivadas 1,1667, 1,1111 e 0,9375 em ambas as linhas da tabela, e a teia avançando em degraus, de forma monotônica e lenta, rumo a \( p^*=2/3 \) a partir de duas condições iniciais (como \( f'>0 \), não há oscilação).</p>

<pre class="r">v <- 2; custo <- 3; w0 <- 5
f <- function(p) {                                         # recorrência p' = p W(H) / wbar
  WH <- w0 + p * (v - custo)/2 + (1 - p) * v
  WD <- w0 + (1 - p) * v/2
  p * WH / (p * WH + (1 - p) * WD)
}
h <- 1e-6; ps <- v / custo
num <- c((f(h) - f(0)) / h, (f(1) - f(1 - h)) / h, (f(ps + h) - f(ps - h)) / (2 * h))   # derivadas numéricas
form <- c(1 + v / (2*w0 + v),                              # f'(0)
          2 * w0 / (2*w0 + v - custo),                     # f'(1)
          2 * custo * w0 / (2*custo*w0 + v * (custo - v))) # f'(p*)
rbind(numerica = round(num, 4), formula = round(form, 4))
curve(f(x), 0, 1, lwd = 3, xlab = "p_t", ylab = "p_(t+1)")
abline(0, 1, lty = 2)                                      # reta de 45 graus
for (p0 in c(0.1, 0.9)) {                                  # diagrama de teia
  p <- p0
  for (i in 1:40) {
    pn <- f(p)
    segments(p, p, p, pn, col = "red"); segments(p, pn, pn, pn, col = "red")
    p <- pn
  }
}</pre>

<div class="quiz" data-correta="3">
  <p>Para \( v>c \), qual equilíbrio da recorrência é estável?</p>
  <ol><li>\( \hat p=0 \)</li><li>\( \hat p=v/c \)</li><li>\( \hat p=1 \)</li></ol>
  <div class="explica">\( f'(1)=2w_0/(2w_0+v-c)\in(0,1) \) quando \( v>c \). O equilíbrio em 0 é sempre instável, e \( v/c>1 \) não é um valor possível para \( p \).</div>
</div>

<div class="sintese"><ul>
<li>\( \Delta p=\dfrac{p(1-p)(v-cp)}{2w_0+v-cp^2} \); equilíbrios \( 0 \), \( 1 \) e \( v/c \) (se \( v\le c \)).</li>
<li>\( f'(0)=1+\frac{v}{2w_0+v}>1 \); \( f'(1)=\frac{2w_0}{2w_0+v-c} \); \( f'(\frac vc)=\frac{2cw_0}{2cw_0+v(c-v)} \).</li>
<li>Com \( v \lt c \): só a mistura é estável; com \( v>c \): só \( p=1 \). \( w_0 \) grande torna a convergência lenta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-6',
      titulo: 'A dinâmica do replicador em tempo contínuo',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>A recorrência tem um incômodo: o \( w_0 \) aparece no denominador e o tempo avança de geração em geração. Muitos textos de teoria dos jogos evolutiva usam uma equação diferencial mais enxuta, a <b>dinâmica do replicador</b>. De onde ela vem e o que ela preserva?</p>

<div class="ideia"><p><b>Ideia central:</b> quando a seleção é fraca (\( w_0 \) grande frente a \( v \) e \( c \)), cada geração muda pouco, e podemos aproximar a recorrência por uma equação diferencial: <b>a taxa de crescimento de cada estratégia é sua aptidão menos a média</b>.</p></div>

<h3>Do discreto ao contínuo</h3>
<p>Se \( w_0\gg v,c \), então \( \bar w\approx w_0 \) e \( \Delta p\approx p(1-p)\,\dfrac{W(H)-W(D)}{w_0} \). Medindo o tempo em unidades de \( w_0 \) gerações (\( \tau=t/w_0 \)), o passo \( \Delta t=1/w_0 \) é pequeno e, no limite:</p>
<div class="formula">\[ \frac{dp}{d\tau}=p(1-p)\,\bigl[W(H)-W(D)\bigr]=p(1-p)\,\frac{v-cp}{2} \]</div>
<p>Esta é a <b>dinâmica do replicador</b>. Forma geral, para qualquer número de estratégias: \( \dfrac{dp_i}{d\tau}=p_i\,(W_i-\bar w) \). Para duas estratégias, ela se reduz à fórmula acima porque \( W(H)-\bar w=(1-p)\,[W(H)-W(D)] \): o falcão está acima da média na exata medida em que é melhor que a pomba, ponderado pela proporção de pombas.</p>
<p>Observe que \( w_0 \) sumiu: ele só mudava a velocidade (escala de tempo), não o destino.</p>

<h3>Equilíbrios e estabilidade, no contínuo</h3>
<p>Seja \( F(p)=\tfrac12\,p(1-p)(v-cp) \). Os equilíbrios são os mesmos: \( 0 \), \( 1 \), \( v/c \). O critério é mais simples: o equilíbrio é <b>estável se \( F'(\hat p) \lt 0 \)</b> (para a esquerda \( F>0 \) empurra para cima, para a direita \( F \lt 0 \) empurra para baixo) e instável se \( F'(\hat p)>0 \).</p>
<p>Derivando (como \( F \) é zero nos equilíbrios, só o termo que deriva o fator que zera sobrevive):</p>
<ul>
<li>\( F'(0)=\dfrac v2>0 \): <b>instável</b>.</li>
<li>\( F'(1)=\dfrac{c-v}{2} \): estável se \( v>c \), instável se \( v \lt c \).</li>
<li>\( F'(p^*)=-\dfrac{c}{2}\,p^*(1-p^*) \lt 0 \): <b>estável</b> (para \( v \lt c \)).</li>
</ul>
<p>O gráfico de \( F \) é uma "reta de fase": onde a curva está acima de zero, \( p \) sobe; abaixo, desce.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"x*(1-x)*(v-c*x)/2","params":{"v":[0.5,5,0.1,2],"c":[0.5,5,0.1,3]},"x":[0,1],"derivada":0.6667,"xl":"p","yl":"dp/dt","rotulos":["F(p) = dp/dt"],"titulo":"Reta de fase do replicador: onde F cruza zero, há equilíbrio","info":"Equilíbrio estável: F cruza zero de cima para baixo (F prime negativo)"}'></div>

<p>E a evolução no tempo, de qualquer condição inicial:</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"p*(1-p)*(v-c*p)/2"},"params":{"v":[0.5,5,0.1,2],"c":[0.5,5,0.1,3]},"inicial":{"p":[0.01,0.99,0.01,0.05]},"t":[0,40],"y":[0,1],"rotulos":{"p":"p(t), proporção de falcões"},"titulo":"Replicador do Falcão e Pomba no tempo"}'></div>

<h3>Agora em R</h3>
<p>Usamos o pacote <code>deSolve</code> para integrar a equação a partir de quatro condições iniciais. Observe que todas as curvas convergem para a linha tracejada em \( v/c=2/3 \), e que o valor final de \( p \) numa corrida de 40 unidades de tempo, partindo de 0,02, é 0,666665.</p>

<pre class="r" data-pacotes="deSolve">library(deSolve)
v <- 2; custo <- 3
replicador <- function(t, y, par) list(y * (1 - y) * (v - custo * y) / 2)   # dp/dt
plot(NA, xlim = c(0, 40), ylim = c(0, 1), xlab = "tempo", ylab = "p")
for (p0 in c(0.02, 0.3, 0.7, 0.98)) {               # quatro condições iniciais
  sol <- ode(y = c(p = p0), times = seq(0, 40, by = 0.1), func = replicador, parms = NULL)
  lines(sol[, "time"], sol[, "p"], lwd = 2)
}
abline(h = v / custo, lty = 2)                        # o equilíbrio v/c
ode(y = c(p = 0.02), times = c(0, 40), func = replicador, parms = NULL)   # valor final</pre>

<div class="quiz" data-correta="1">
  <p>No replicador, \( F'(p^*) \lt 0 \) significa o quê?</p>
  <ol><li>\( p^* \) é estável: se \( p \) passa um pouco do ponto, \( F \) muda de sinal e o empurra de volta</li><li>\( p^* \) é instável</li><li>\( p^* \) não é um equilíbrio</li></ol>
  <div class="explica">Para \( p \lt p^* \), \( F>0 \) (sobe); para \( p>p^* \), \( F \lt 0 \) (desce). O ponto atrai.</div>
</div>

<div class="sintese"><ul>
<li>Com seleção fraca, a recorrência vira \( \dfrac{dp}{d\tau}=p(1-p)\,\dfrac{v-cp}{2} \) (replicador); \( w_0 \) só muda a escala de tempo.</li>
<li>Forma geral: \( dp_i/d\tau=p_i(W_i-\bar w) \).</li>
<li>No contínuo, equilíbrio estável se \( F'(\hat p) \lt 0 \): \( F'(0)=v/2 \) (instável), \( F'(1)=(c-v)/2 \), \( F'(p^*) \lt 0 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-7',
      titulo: 'Jogos simétricos e assimétricos',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>No Falcão e Pomba, os dois jogadores de uma díade são intercambiáveis: ninguém é "dono" do recurso, ninguém é maior. E se houver uma diferença que os distinga? Isso muda o tipo de ESS que esperamos encontrar.</p>

<div class="ideia"><p><b>Ideia central:</b> num jogo <b>simétrico</b>, os dois jogadores têm as mesmas estratégias e os mesmos payoffs; é nele que são prováveis equilíbrios com <b>polimorfismo</b> (como \( p^*=v/c \)). Num jogo <b>assimétrico</b>, os papéis diferem (dono e invasor, grande e pequeno) e a ESS tende a ser uma regra condicional ao papel.</p></div>

<h3>Simétrico: o Falcão e Pomba</h3>
<p>Escrevendo cada casela com o payoff do primeiro e do segundo jogador, a matriz é igual vista por qualquer um dos lados: H contra H dá \( \tfrac{v-c}{2} \) para os dois; H contra D dá \( v \) e \( 0 \); e assim por diante.</p>
<table>
<tr><th></th><th>H</th><th>D</th></tr>
<tr><td><b>H</b></td><td>\( \tfrac{v-c}{2};\ \tfrac{v-c}{2} \)</td><td>\( v;\ 0 \)</td></tr>
<tr><td><b>D</b></td><td>\( 0;\ v \)</td><td>\( \tfrac v2;\ \tfrac v2 \)</td></tr>
</table>

<h3>Assimétrico: um exemplo de Maynard Smith e Parker (1976)</h3>
<p>Se um dos jogadores pode vencer uma escalada com probabilidade \( x \) (por exemplo, por ser maior), o payoff de um dos lados passa a depender disso. Para "escalar" contra "escalar", o primeiro jogador recebe \( vx-c(1-x) \) e o segundo \( v(1-x)-cx \) (valor do recurso quando vence, custo quando perde). Os outros casos seguem como antes:</p>
<table>
<tr><th></th><th>escalar</th><th>exibir</th></tr>
<tr><td><b>escalar</b></td><td>\( vx-c(1-x);\ v(1-x)-cx \)</td><td>\( v;\ 0 \)</td></tr>
<tr><td><b>exibir</b></td><td>\( 0;\ v \)</td><td>\( \tfrac v2;\ \tfrac v2 \)</td></tr>
</table>
<p>Note que o payoff do primeiro jogador em "escalar contra escalar" já não é igual ao do segundo, a menos que \( x=\tfrac12 \).</p>

<div class="exemplo"><h4>Por que a assimetria importa</h4>
<p>Com uma assimetria <i>observável</i> e <i>sem relação com o valor do recurso</i> (por exemplo, "quem chegou primeiro"), uma regra condicional como "se for o dono, lute; se for o invasor, ceda" pode ser ESS, e as lutas quase desaparecem. É a estratégia <b>burguesa</b>, que veremos na seção 3-11. Num jogo simétrico, sem como distinguir os papéis, o equilíbrio é uma mistura que mantém lutas custosas.</p></div>

<div class="quiz" data-correta="2">
  <p>Qual destes é um jogo assimétrico?</p>
  <ol><li>Falcão e Pomba, onde a matriz é a mesma para qualquer jogador</li><li>Uma disputa em que um dos contendores é o "dono" do território e o outro o "invasor"</li><li>Duas pombas dividindo um recurso</li></ol>
  <div class="explica">A assimetria vem de papéis distintos (dono e invasor), que alteram as estratégias disponíveis e os payoffs de cada lado.</div>
</div>

<div class="sintese"><ul>
<li>Jogo simétrico: mesmos payoffs para os dois lados; propício a polimorfismos estáveis.</li>
<li>Jogo assimétrico: papéis diferentes (dono/invasor, grande/pequeno); ESS tende a ser condicional ao papel.</li>
<li>A assimetria observável pode reduzir a luta, pois dá uma regra de decisão sem custo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-8',
      titulo: 'O gráfico ternário (simplex): como ler',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>Com duas estratégias, a população cabe numa reta: \( p \) vai de 0 a 1. Com três, precisamos de dois números (\( p_A \), \( p_B \)), e o terceiro sai de \( 1-p_A-p_B \). Onde desenhar? Num triângulo.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>gráfico ternário</b> (também chamado simplex, diagrama de de Finetti ou triângulo de Gibbs) mostra três proporções que somam 1 como um ponto num triângulo equilátero. Cada <b>vértice</b> é uma população 100% de uma estratégia; cada <b>aresta</b> é uma mistura de duas; o <b>interior</b> é uma mistura das três.</p></div>

<h3>Como ler</h3>
<p>Imagine três eixos, um para cada proporção, de 0 a 1. Gire cada eixo para que sua ponta (valor 1) caia num vértice do triângulo. A proporção de cada estratégia é então 1 no seu vértice e 0 em toda a aresta oposta. Daí vêm as leituras:</p>
<ul>
<li>Perto de um vértice: a população é quase só daquela estratégia.</li>
<li>Sobre uma aresta: a estratégia do vértice oposto está ausente (proporção 0).</li>
<li>No centro: \( \tfrac13,\tfrac13,\tfrac13 \).</li>
<li>As linhas paralelas a uma aresta são os pontos de mesma proporção da estratégia do vértice oposto.</li>
</ul>
<p>Neste capítulo, adotamos o rótulo: <b>Pomba (D) no vértice esquerdo, Falcão (H) no direito e Retaliador (R) no topo</b>.</p>

<figure class="diagrama">
<svg viewBox="0 0 420 330" width="420" style="max-width:100%"><polygon points="50.0 290.0 350.0 290.0 200.0 30.2" style="fill:none;stroke:currentColor;stroke-width:1.8"/><line x1="237.5" y1="95.1" x2="125.0" y2="290.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="87.5" y1="225.0" x2="312.5" y2="225.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="275.0" y1="290.0" x2="162.5" y2="95.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="275.0" y1="160.1" x2="200.0" y2="290.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="125.0" y1="160.1" x2="275.0" y2="160.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="200.0" y1="290.0" x2="125.0" y2="160.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="312.5" y1="225.0" x2="275.0" y2="290.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="162.5" y1="95.1" x2="237.5" y2="95.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="125.0" y1="290.0" x2="87.5" y2="225.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><text x="36" y="308" style="fill:currentColor;font-size:14px;font-weight:700">D</text><text x="354" y="308" style="fill:currentColor;font-size:14px;font-weight:700">H</text><text x="195" y="22.2" style="fill:currentColor;font-size:14px;font-weight:700">R</text><circle cx="200.0" cy="203.4" r="5" style="fill:var(--c1)"/><text x="208" y="195.4" style="fill:currentColor;font-size:11px">centro: (1/3, 1/3, 1/3)</text><circle cx="260.0" cy="238.0" r="5" style="fill:var(--c2)"/><text x="268" y="232" style="fill:currentColor;font-size:11px">(H, R, D) = (0,6; 0,2; 0,2)</text><circle cx="200.0" cy="290.0" r="5" style="fill:var(--c3)"/><text x="140" y="281" style="fill:currentColor;font-size:11px">aresta D-H: (0,5; 0; 0,5)</text><circle cx="185.0" cy="108.1" r="5" style="fill:var(--c5)"/><text x="193" y="108.1" style="fill:currentColor;font-size:11px">(0,1; 0,7; 0,2)</text></svg>
<figcaption>Simplex H (direita), R (topo) e D (esquerda), com linhas de proporção 0,25, 0,5 e 0,75. Os quatro pontos são exemplos; as triplas são (H, R, D).</figcaption>
</figure>

<h3>De proporções a coordenadas</h3>
<p>Colocamos os vértices no plano: \( D=(0,0) \), \( H=(1,0) \) e \( R=(\tfrac12,\tfrac{\sqrt3}{2}) \). Um ponto com proporções \( (p_H,p_R,p_D) \) é a <b>média ponderada</b> dos vértices, com essas proporções como pesos (coordenadas baricêntricas):</p>
<div class="formula">\[ x=p_H\cdot1+p_R\cdot\tfrac12+p_D\cdot0=p_H+\tfrac12\,p_R,\qquad y=p_H\cdot0+p_R\cdot\tfrac{\sqrt3}{2}+p_D\cdot0=\tfrac{\sqrt3}{2}\,p_R \]</div>
<div class="exemplo"><h4>Dois exemplos</h4>
<p>O ponto \( (p_H,p_R,p_D)=(0{,}2;\,0{,}6;\,0{,}2) \) fica em \( x=0{,}2+0{,}3=0{,}5 \), \( y=0{,}866\cdot0{,}6=0{,}52 \): perto do vértice R. O centro \( (\tfrac13,\tfrac13,\tfrac13) \) vai para \( x=\tfrac13+\tfrac16=0{,}5 \), \( y=0{,}866/3=0{,}289 \).</p></div>

<h3>Agora em R</h3>
<p>Escrevemos a função de conversão e uma função que desenha o triângulo vazio, só com <code>plot</code>, <code>polygon</code>, <code>lines</code> e <code>text</code> (não precisamos de nenhum pacote). Ela será reutilizada nas seções seguintes. Observe que os três vértices caem nos cantos, e que o centro cai a um terço da altura.</p>

<pre class="r"># conversão: proporções (H, R, D) -> posição no plano; vértices D=(0,0), H=(1,0), R=(0.5, raiz(3)/2)
tern_xy <- function(pH, pR) cbind(x = pH + 0.5 * pR, y = sqrt(3)/2 * pR)
tern_vazio <- function() {
  plot(NA, xlim = c(-0.1, 1.1), ylim = c(-0.1, 0.97), asp = 1, axes = FALSE, xlab = "", ylab = "")
  polygon(c(0, 1, 0.5), c(0, 0, sqrt(3)/2))                     # o triângulo
  for (k in c(0.2, 0.4, 0.6, 0.8)) {                            # linhas de grade
    lines(tern_xy(c(k, k), c(1 - k, 0)), col = "gray80")          # pH constante
    lines(tern_xy(c(0, 1 - k), c(k, k)), col = "gray80")          # pR constante
    lines(tern_xy(c(1 - k, 0), c(0, 1 - k)), col = "gray80")      # pD constante
  }
  text(c(-0.05, 1.05, 0.5), c(-0.05, -0.05, 0.93), c("D", "H", "R"), font = 2)   # rótulos dos vértices
}
tern_vazio()
pontos <- rbind(vertice_H = c(1, 0), vertice_R = c(0, 1), vertice_D = c(0, 0), centro = c(1/3, 1/3))
xy <- tern_xy(pontos[, 1], pontos[, 2])
points(xy, pch = 16, col = "blue")
round(xy, 3)</pre>

<div class="quiz" data-correta="3">
  <p>Onde fica, no simplex com D à esquerda, H à direita e R no topo, a população com 50% de H e 50% de D (nenhum R)?</p>
  <ol><li>No vértice R</li><li>No centro do triângulo</li><li>No ponto médio da aresta de baixo (entre D e H)</li></ol>
  <div class="explica">Com \( p_R=0 \) o ponto está na aresta D–H. Com \( p_H=p_D=\tfrac12 \), é o ponto médio: \( x=0{,}5 \), \( y=0 \).</div>
</div>

<div class="sintese"><ul>
<li>Três proporções que somam 1 são um ponto num triângulo: vértices são populações puras; arestas, misturas de duas estratégias; interior, as três.</li>
<li>Coordenadas: \( x=p_H+\tfrac12p_R \), \( y=\tfrac{\sqrt3}{2}p_R \) (média ponderada dos vértices).</li>
<li>Em R, bastam <code>plot</code>, <code>polygon</code>, <code>lines</code> e <code>text</code> para desenhar um simplex.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-9',
      titulo: 'Falcão-Pomba-Retaliador: a análise',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>E se existir uma terceira estratégia, mais "esperta" que as duas primeiras? O <b>Retaliador</b> (R) comporta-se como Pomba, a menos que o oponente seja Falcão: então revida como Falcão. Ele é pacífico com os pacíficos e duro com os duros. Isso resolve o dilema?</p>

<div class="ideia"><p><b>Ideia central:</b> o Retaliador <b>nunca perde de um Falcão</b> (revida) e <b>nunca briga com uma Pomba</b> (divide). Isso o torna invencível em quase toda parte, mas não o torna uma ESS estrita, e deixa uma aresta inteira de equilíbrios neutros (Pomba-Retaliador) que um falcão ainda pode invadir.</p></div>

<h3>Matriz de payoff</h3>
<p>Com \( a=\tfrac{v-c}{2} \) (payoff de luta entre iguais), linha = focal, coluna = oponente:</p>
<table>
<tr><th></th><th>H</th><th>R</th><th>D</th></tr>
<tr><td><b>H</b></td><td>\( a \)</td><td>\( a \)</td><td>\( v \)</td></tr>
<tr><td><b>R</b></td><td>\( a \)</td><td>\( \tfrac v2 \)</td><td>\( \tfrac v2 \)</td></tr>
<tr><td><b>D</b></td><td>\( 0 \)</td><td>\( \tfrac v2 \)</td><td>\( \tfrac v2 \)</td></tr>
</table>
<p>Cada casela vem do comportamento: R contra H luta como H (\( a \)); R contra R ou D comporta-se como D (\( \tfrac v2 \)); H contra R luta (\( a \)); D contra R divide (\( \tfrac v2 \)).</p>

<h3>Aptidões</h3>
<p>Sejam \( p \), \( q \) e \( r \) as proporções de H, R e D (\( p+q+r=1 \)). Multiplicando cada linha pelas frequências:</p>
<div class="formula">\[ \begin{aligned} W(H)&=w_0+a(p+q)+v\,r=w_0+v-\tfrac{(p+q)(v+c)}{2}\\ W(R)&=w_0+a\,p+\tfrac v2(q+r)=w_0+a\,p+\tfrac v2(1-p)\\ W(D)&=w_0+\tfrac v2(q+r)=w_0+\tfrac v2(1-p) \end{aligned} \]</div>
<p>(Para a forma de \( W(H) \): \( a(p+q)+v(1-p-q)=v-(p+q)(v-a) \) e \( v-a=\tfrac{v+c}{2} \).)</p>

<h3>O que as diferenças dizem</h3>
<ul>
<li><b>R contra D:</b> \( W(R)-W(D)=a\,p=\dfrac{(v-c)\,p}{2} \). Para \( v \lt c \) é negativo se há falcões (\( p>0 \)) e zero se não há. Ou seja: R só perde para D quando há H por perto, porque é o que paga o custo de revidar.</li>
<li><b>H contra R:</b> \( W(H)-W(R)=\dfrac{v\,r-c\,q}{2} \). H vence R quando há pombas suficientes para explorar.</li>
<li><b>Aresta Pomba-Retaliador (\( p=0 \)):</b> \( W(R)=W(D)=w_0+\tfrac v2 \). São aptidões iguais, então <b>qualquer mistura de D e R é um equilíbrio</b> (neutro entre as duas): é uma linha de equilíbrios.</li>
</ul>

<h3>Um falcão raro invade uma mistura Pomba-Retaliador?</h3>
<p>Sobre a aresta (\( p\to0 \), com \( q \) de R e \( 1-q \) de D), a aptidão de um falcão raro é \( W(H)=w_0+v-q\tfrac{v+c}{2} \). Ele invade se supera \( W(D)=w_0+\tfrac v2 \):</p>
<div class="formula">\[ w_0+v-q\frac{v+c}{2}>w_0+\frac v2\;\Longleftrightarrow\; q \lt \hat q=\frac{v}{v+c} \]</div>
<p>Com \( v=2 \), \( c=3 \): \( \hat q=0{,}4 \). Se há menos que 40% de retaliadores entre D e R, falcões entram e a população se desvia para a mistura H-D; com mais de 40%, falcões não conseguem entrar.</p>

<h3>O mapa</h3>
<figure class="diagrama">
<svg viewBox="0 0 440 340" width="440" style="max-width:100%"><defs><marker id="seta" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" style="fill:currentColor"/></marker></defs><polygon points="50.0 290.0 350.0 290.0 200.0 30.2" style="fill:none;stroke:currentColor;stroke-width:1.8"/><line x1="237.5" y1="95.1" x2="125.0" y2="290.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="87.5" y1="225.0" x2="312.5" y2="225.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="275.0" y1="290.0" x2="162.5" y2="95.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="275.0" y1="160.1" x2="200.0" y2="290.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="125.0" y1="160.1" x2="275.0" y2="160.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="200.0" y1="290.0" x2="125.0" y2="160.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="312.5" y1="225.0" x2="275.0" y2="290.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="162.5" y1="95.1" x2="237.5" y2="95.1" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><line x1="125.0" y1="290.0" x2="87.5" y2="225.0" style="stroke:var(--muted);stroke-width:.6;opacity:.6"/><text x="36" y="308" style="fill:currentColor;font-size:14px;font-weight:700">D</text><text x="354" y="308" style="fill:currentColor;font-size:14px;font-weight:700">H</text><text x="195" y="22.2" style="fill:currentColor;font-size:14px;font-weight:700">R</text><line x1="50.0" y1="290.0" x2="110.0" y2="186.1" style="stroke:var(--c4);stroke-width:3.5;stroke-dasharray:6 4"/><line x1="110.0" y1="186.1" x2="200.0" y2="30.2" style="stroke:var(--c3);stroke-width:3.5"/><line x1="86.0" y1="290.0" x2="200.0" y2="290.0" style="stroke:currentColor;stroke-width:1.6" marker-end="url(#seta)"/><line x1="341.0" y1="290.0" x2="284.0" y2="290.0" style="stroke:currentColor;stroke-width:1.6" marker-end="url(#seta)"/><line x1="335.0" y1="264.0" x2="305.0" y2="212.1" style="stroke:currentColor;stroke-width:1.6" marker-end="url(#seta)"/><line x1="207.5" y1="147.1" x2="179.0" y2="128.9" style="stroke:var(--c1);stroke-width:2.4" marker-end="url(#seta)"/><line x1="143.0" y1="258.8" x2="176.0" y2="279.6" style="stroke:var(--c1);stroke-width:2.4" marker-end="url(#seta)"/><circle cx="250.0" cy="290.0" r="5" style="fill:var(--c1)"/><text x="220" y="312" style="fill:currentColor;font-size:11px">p* = v/c = 2/3</text><circle cx="124" cy="186.1" r="5" style="fill:var(--c2)"/><text x="104" y="176.1" style="fill:currentColor;font-size:11px">q = v/(v+c) = 0,4</text></svg>
<figcaption>Mapa dinâmico do jogo H-D-R para \( v=2 \), \( c=3 \). Aresta H-D: a mistura \( p^*=2/3 \) atrai (setas para dentro). Aresta R-H: R vence H (seta para R). Aresta D-R: linha de equilíbrios neutros; o trecho de baixo (até \( q=0{,}4 \)) é instável a falcões (tracejado) e o de cima (acima de \( q=0{,}4 \)) resiste (contínuo). As setas azuis indicam para onde correm as trajetórias do interior.</figcaption>
</figure>

<p>Conclusões (as simulações da seção seguinte confirmam): para \( v \lt c \), o destino depende do ponto de partida. Ou termina na <b>mistura H-D</b> (\( p=2/3 \), R extinto) ou numa <b>mistura D-R sem falcões</b> com mais de 40% de R. Não há "vencedor único".</p>
<p>Para \( v>c \) (por exemplo \( v=3,c=2 \)), os falcões também desaparecem: R é, contra falcões, igual a H (\( a \)); e contra os outros fica melhor (\( \tfrac v2>a \)). Para \( v=c \), a convergência dos falcões a zero é muito lenta (a seleção contra eles tende a zero perto de \( p=1 \)).</p>

<div class="atencao"><p><b>R não é uma ESS estrita.</b> Um mutante pomba tem a mesma aptidão que R, dentro e fora de populações de R (\( E(D\mid R)=E(R\mid R) \) e \( E(D\mid D)=E(R\mid D) \)). Pode se espalhar por deriva sem ser punido, até que a proporção de R caia abaixo de \( \hat q \) e os falcões possam entrar. Por isso falamos de um <i>conjunto</i> de equilíbrios e não de um ponto.</p></div>

<div class="quiz" data-correta="1">
  <p>Na aresta Pomba-Retaliador, quando falcões raros não conseguem invadir?</p>
  <ol><li>Quando a proporção de R entre D e R é maior que \( v/(v+c) \)</li><li>Quando \( q \) é menor que \( v/(v+c) \)</li><li>Nunca, falcões sempre invadem</li></ol>
  <div class="explica">\( W(H)-W(D)=\tfrac v2-q\tfrac{v+c}{2} \) é negativo para \( q>v/(v+c) \): os retaliadores cobram o custo do ataque do falcão.</div>
</div>

<div class="sintese"><ul>
<li>R se comporta como D contra D e R, e como H contra H. Matriz: linha R = \( (a,\ v/2,\ v/2) \), com \( a=\frac{v-c}{2} \).</li>
<li>\( W(R)-W(D)=a\,p \); \( W(H)-W(R)=\frac{vr-cq}{2} \); a aresta D-R é uma linha de equilíbrios neutros.</li>
<li>H raro invade a aresta D-R se \( q \lt v/(v+c) \). O destino (H-D ou D-R) depende da condição inicial.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-10',
      titulo: 'Simulando o simplex em R: trajetórias e bacias',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>Vamos escrever, em R base, uma simulação que desenha as trajetórias do jogo no simplex. O pacote <code>baryplot</code> usado na aula não está disponível aqui, então construímos tudo do zero com a função da seção 3-8. É um bom exercício: o que o pacote faz, você agora entende por dentro.</p>

<div class="ideia"><p><b>Ideia central:</b> para um jogo de \( k \) estratégias com matriz \( M \) (linha = focal, coluna = oponente), a aptidão de cada estratégia é \( W=w_0+M\,s \), onde \( s \) é o vetor de proporções. A cada geração, \( s_i\leftarrow s_i W_i/\bar w \) com \( \bar w=\sum_i s_iW_i \). Repetindo, obtemos uma trajetória no simplex.</p></div>

<h3>Explorando o espaço</h3>
<p>Como as trajetórias dependem do ponto de partida, é preciso explorar o triângulo de maneira organizada: começando <b>perto dos vértices</b>, <b>nas arestas</b>, <b>perto das arestas por dentro</b> e <b>no interior</b>. Cada grupo é pintado de uma cor. O círculo vazado marca o início; a seta, o sentido; o ponto cheio, o fim.</p>

<h3>Agora em R</h3>
<p>O código define o jogo H-D-R (\( v=2 \), \( c=3 \), \( w_0=5 \)), simula 4000 gerações a partir de 17 pontos e desenha. A tabela impressa mostra o estado final de cada partida. Observe: as trajetórias terminam ou em \( (H,R,D)=(0{,}667;\,0;\,0{,}333) \) (mistura H-D) ou na aresta D-R, com \( H=0 \) e \( R>0{,}4 \), exatamente como previsto na seção anterior. (Os dois pontos de partida que já estão sobre a aresta D-R, com \( H=0 \) exato, ficam onde estão: sem falcões, essa aresta é toda de equilíbrios; e os que começam na aresta R-H terminam em R puro.)</p>

<pre class="r">tern_xy <- function(pH, pR) cbind(x = pH + 0.5 * pR, y = sqrt(3)/2 * pR)
tern_vazio <- function() {
  plot(NA, xlim = c(-0.1, 1.1), ylim = c(-0.1, 0.97), asp = 1, axes = FALSE, xlab = "", ylab = "")
  polygon(c(0, 1, 0.5), c(0, 0, sqrt(3)/2))
  for (k in c(0.2, 0.4, 0.6, 0.8)) {
    lines(tern_xy(c(k, k), c(1 - k, 0)), col = "gray85")
    lines(tern_xy(c(0, 1 - k), c(k, k)), col = "gray85")
    lines(tern_xy(c(1 - k, 0), c(0, 1 - k)), col = "gray85")
  }
  text(c(-0.05, 1.05, 0.5), c(-0.05, -0.05, 0.93), c("D", "H", "R"), font = 2)
}
v <- 2; custo <- 3; w0 <- 5; a <- (v - custo)/2
# matriz de payoff: linhas e colunas na ordem H, R, D
M <- matrix(c(a, a, v,
              a, v/2, v/2,
              0, v/2, v/2), 3, byrow = TRUE, dimnames = list(c("H", "R", "D"), c("H", "R", "D")))
trajetoria <- function(M, s0, w0 = 5, geracoes = 4000) {
  s <- matrix(NA, geracoes + 1, 3, dimnames = list(NULL, rownames(M)))
  s[1, ] <- s0
  for (g in 1:geracoes) {
    w <- w0 + as.vector(M %*% s[g, ])              # aptidão de cada estratégia
    s[g + 1, ] <- s[g, ] * w / sum(s[g, ] * w)     # recorrência do replicador
  }
  s
}
# pontos iniciais (H, R, D), em quatro grupos
grupos <- list(
  vertices = rbind(c(.96, .02, .02), c(.02, .96, .02), c(.02, .02, .96)),
  arestas  = rbind(c(.3, .7, 0), c(.7, .3, 0), c(.3, 0, .7), c(.7, 0, .3), c(0, .3, .7), c(0, .6, .4)),
  bordas   = rbind(c(.45, .5, .05), c(.05, .5, .45), c(.5, .05, .45)),
  interior = rbind(c(.2, .2, .6), c(.3, .4, .3), c(.6, .2, .2), c(.2, .6, .2), c(.34, .33, .33)))
cores <- c(vertices = "red", arestas = "blue", bordas = "darkgreen", interior = "purple")
tern_vazio()
resultado <- NULL
for (nome in names(grupos)) for (i in 1:nrow(grupos[[nome]])) {
  s0 <- grupos[[nome]][i, ]
  tr <- trajetoria(M, s0)
  xy <- tern_xy(tr[, "H"], tr[, "R"])
  lines(xy, col = cores[nome])
  points(xy[1, 1], xy[1, 2], pch = 1, col = cores[nome])           # início
  k <- c(4, 40)                                                    # seta no começo do caminho
  arrows(xy[k[1], 1], xy[k[1], 2], xy[k[2], 1], xy[k[2], 2], length = 0.07, col = cores[nome])
  points(xy[nrow(xy), 1], xy[nrow(xy), 2], pch = 16, col = cores[nome])   # fim
  resultado <- rbind(resultado, c(s0, tr[nrow(tr), ]))
}
legend("topleft", names(cores), col = cores, lty = 1, bty = "n", cex = 0.8)
colnames(resultado) <- c("H0", "R0", "D0", "H_fim", "R_fim", "D_fim")
round(resultado, 3)</pre>

<h3>Como testar a previsão do limiar</h3>
<p>A seção 3-9 previu que falcões raros invadem a aresta D-R se \( q \lt 0{,}4 \). Testamos partindo de \( p=0{,}001 \) e vários \( q \): para \( q=0{,}30 \) e \( 0{,}35 \), o final é a mistura H-D; para \( q=0{,}45 \) e \( 0{,}50 \), os falcões são eliminados e a população permanece na aresta D-R, com \( R\approx q \). O limiar de 40% está confirmado.</p>

<pre class="r">v <- 2; custo <- 3; a <- (v - custo)/2
M <- matrix(c(a, a, v,  a, v/2, v/2,  0, v/2, v/2), 3, byrow = TRUE)   # ordem H, R, D
final <- function(s0, w0 = 5, geracoes = 20000) {
  s <- s0
  for (g in 1:geracoes) { w <- w0 + as.vector(M %*% s); s <- s * w / sum(s * w) }
  s
}
q0 <- c(0.30, 0.35, 0.45, 0.50)                       # fração de R entre D e R
res <- t(sapply(q0, function(q) final(c(0.001, q * 0.999, (1 - q) * 0.999))))   # H raro: 0,1%
data.frame(q0 = q0, H_fim = round(res[, 1], 3), R_fim = round(res[, 2], 3),
           D_fim = round(res[, 3], 3), limiar = v / (v + custo))</pre>

<div class="quiz" data-correta="2">
  <p>No código, o que a linha <code>s[g, ] * w / sum(s[g, ] * w)</code> faz?</p>
  <ol><li>Sorteia indivíduos ao acaso</li><li>Atualiza cada proporção pela sua aptidão relativa à média (recorrência do replicador)</li><li>Normaliza as proporções para ficarem entre 0 e 100</li></ol>
  <div class="explica">Cada estratégia cresce na razão \( W_i/\bar w \); a soma \( \sum s_iW_i=\bar w \) garante que as proporções continuem somando 1.</div>
</div>

<div class="sintese"><ul>
<li>Simulação por replicador em R base: \( W=w_0+Ms \), \( s_i\leftarrow s_iW_i/\bar w \).</li>
<li>Explorar vértices, arestas, bordas e interior mostra as bacias de atração: H-D (\( p=2/3 \)) ou D-R com \( q>0{,}4 \).</li>
<li>O limiar \( q=v/(v+c) \) foi confirmado numericamente.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-11',
      titulo: 'Mais estratégias: Burguês, Avaliador, Pavio-curto e a mista',
      fonte: 'https://rpubs.com/josiqueira/1206168',
      html: String.raw`
<p>A mesma máquina (matriz de payoff mais replicador) serve para qualquer jogo de três estratégias. A parte criativa é montar a matriz a partir de uma <b>regra de comportamento</b>. Vamos fazer isso para quatro estratégias novas e ver o que o replicador diz.</p>

<div class="ideia"><p><b>Ideia central:</b> para criar um jogo, descreva o que a nova estratégia faz em cada situação e calcule o payoff esperado com as probabilidades de cada situação. A matriz é a média, e o resto é rotina.</p></div>

<h3>Burguês (B)</h3>
<p>Respeita a propriedade: quando chega primeiro ao recurso, defende-o como H; quando chega depois, cede como D. Cada um dos dois chega primeiro com probabilidade \( \tfrac12 \). Deduzindo (com \( a=\tfrac{v-c}{2} \)):</p>
<ul>
<li>\( V(B\mid H)=\tfrac12 a+\tfrac12\cdot0=\tfrac{v-c}{4} \); \( V(H\mid B)=\tfrac12a+\tfrac12v=\tfrac{3v-c}{4} \).</li>
<li>\( V(B\mid D)=\tfrac12v+\tfrac12\tfrac v2=\tfrac{3v}{4} \); \( V(D\mid B)=\tfrac12\cdot0+\tfrac12\tfrac v2=\tfrac v4 \).</li>
<li>\( V(B\mid B)=\tfrac v2 \): o primeiro a chegar leva tudo, o outro cede, e a média é \( v/2 \).</li>
</ul>

<h3>Avaliador (A)</h3>
<p>Compara seu tamanho com o do oponente: age como H se for maior e como D se for menor; entre dois avaliadores, o maior age como H. Cada um é o maior com probabilidade \( \tfrac12 \), e o maior vence uma luta contra um falcão com probabilidade \( x>\tfrac12 \) (assimetria). Os payoffs:</p>
<ul>
<li>\( V(A\mid H)=\tfrac12\bigl[x v-(1-x)c\bigr] \) (se é o maior, luta e vence com prob. \( x \); se menor, cede), \( V(H\mid A)=\tfrac12\bigl[(1-x)v-xc\bigr]+\tfrac12 v \).</li>
<li>\( V(A\mid D)=\tfrac{3v}{4} \), \( V(D\mid A)=\tfrac v4 \), \( V(A\mid A)=\tfrac v2 \).</li>
</ul>

<h3>Pavio-curto (S, <i>short-tempered</i>)</h3>
<p>Reage à provocação: age como H quando é <b>menor</b> (e então vence com prob. \( x \lt \tfrac12 \)); entre dois S, ou S com D, não há agressão (\( \tfrac v2 \)). Os payoffs contra H são os mesmos do avaliador; \( V(S\mid D)=V(D\mid S)=V(S\mid S)=\tfrac v2 \).</p>

<h3>Estratégia mista (M<sub>h</sub>)</h3>
<p>Joga H com probabilidade \( h \) e D com \( 1-h \). Pela linearidade dos payoffs na própria estratégia (seção 3-4), \( W(M_h)=h\,W(H)+(1-h)\,W(D) \): a mista tem exatamente a aptidão média de H e D. Os payoffs contra as outras são combinações das matrizes de H e D.</p>

<h3>O que dizem as simulações</h3>
<p>Com a função de simulação genérica abaixo (ordem H, estratégia nova, D), os resultados de seis pontos de partida são:</p>
<table>
<tr><th>Jogo (\( v=2,c=3 \))</th><th>Destino</th></tr>
<tr><td>H-B-D (burguês)</td><td>B toma toda a população (B é ESS); perto da aresta H-D a convergência é muito lenta, porque no equilíbrio misto B tem a mesma aptidão de H e D e só termos de segunda ordem decidem</td></tr>
<tr><td>H-A-D, \( x=0{,}6 \) (avaliador)</td><td>A toma toda a população; a assimetria de tamanho, usada de modo informativo, permite regra condicional</td></tr>
<tr><td>H-S-D, \( x=0{,}4 \) (pavio-curto)</td><td>S desaparece; sobra a mistura H-D com \( p=2/3 \)</td></tr>
<tr><td>H-M-D, \( h=0{,}5 \)</td><td>M não some, e H, M e D ficam em proporções que dependem do início, mas a <b>frequência total de comportamento de falcão</b> \( p_H+h\,q_M \) sempre vai a \( v/c=2/3 \)</td></tr>
</table>
<p>O último resultado é a observação mais importante da seção: <b>uma população polimórfica (H e D) e uma população monomórfica mista (todos sorteiam H com prob. \( v/c \)) são a mesma coisa do ponto de vista da evolução</b>. Só o mix de comportamentos importa.</p>

<h3>Agora em R</h3>
<p>Uma só função, <code>final()</code>, simula qualquer jogo a partir da matriz. Observe que o código imprime, para cada jogo, os estados finais de seis partidas (colunas H, X, D, onde X é a estratégia nova), e que no jogo com a mista a última coluna extra mostra \( p_H+h\,q_M\approx0{,}667 \) em todas.</p>

<pre class="r">v <- 2; custo <- 3; a <- (v - custo)/2
# cada jogo é uma matriz 3x3; linhas e colunas na ordem H, X, D (X = estratégia nova)
jogo_b <- matrix(c(a, (3*v - custo)/4, v,
                   (v - custo)/4, v/2, 3*v/4,
                   0, v/4, v/2), 3, byrow = TRUE)
jogo_a <- function(x) matrix(c(a, v*(1 - x/2) - custo*x/2, v,
                               v*x/2 + custo*(x/2 - 1/2), v/2, 3*v/4,
                               0, v/4, v/2), 3, byrow = TRUE)
jogo_s <- function(x) matrix(c(a, v*(1 - x/2) - custo*x/2, v,
                               v*x/2 + custo*(x/2 - 1/2), v/2, v/2,
                               0, v/2, v/2), 3, byrow = TRUE)
jogo_m <- function(h) matrix(c(a, h*a + (1 - h)*v, v,
                               h*a, h*h*a + h*(1 - h)*v + (1 - h)^2*v/2, h*v + (1 - h)*v/2,
                               0, (1 - h)*v/2, v/2), 3, byrow = TRUE)
final <- function(M, s0, w0 = 5, geracoes = 6000) {
  s <- s0
  for (g in 1:geracoes) { w <- w0 + as.vector(M %*% s); s <- s * w / sum(s * w) }
  s
}
inicios <- rbind(c(.1, .1, .8), c(.45, .45, .1), c(.1, .8, .1), c(.8, .1, .1), c(.34, .33, .33), c(.05, .9, .05))
tabela <- function(M) round(t(apply(inicios, 1, function(s0) final(M, s0))), 3)
colnames_ <- c("H0", "X0", "D0", "H", "X", "D")
for (nome in c("burgues", "avaliador x=0,6", "pavio-curto x=0,4")) {
  M <- switch(nome, "burgues" = jogo_b, "avaliador x=0,6" = jogo_a(0.6), "pavio-curto x=0,4" = jogo_s(0.4))
  res <- cbind(inicios, tabela(M)); colnames(res) <- colnames_
  cat(nome, "\n"); print(res)
}
res <- tabela(jogo_m(0.5))                               # mista com h = 0,5
cbind(res, p_efetivo = round(res[, 1] + 0.5 * res[, 2], 3))   # frequência total de "falcão"</pre>

<div class="quiz" data-correta="3">
  <p>Por que \( V(D\mid B)=v/4 \) no jogo com Burguês?</p>
  <ol><li>Porque a pomba sempre perde para o burguês</li><li>Porque a pomba divide o recurso com o burguês</li><li>Porque em metade dos encontros o burguês chegou primeiro e age como falcão (a pomba recebe 0), e na outra metade a pomba chegou primeiro e o burguês cede como pomba (\( v/2 \)); a média é \( \tfrac12\cdot0+\tfrac12\cdot\tfrac v2 \)</li></ol>
  <div class="explica">É a média ponderada pelas probabilidades de quem chega primeiro. Esse é o método geral: probabilidade de cada situação vezes o payoff da situação.</div>
</div>

<div class="sintese"><ul>
<li>Para criar um jogo, descreva a estratégia, calcule o payoff esperado com as probabilidades das situações e monte a matriz.</li>
<li>Burguês e Avaliador (regras condicionais a papel ou tamanho) podem tomar a população; Pavio-curto desaparece; uma estratégia mista é neutra frente à mistura H-D equivalente.</li>
<li>Só importa o mix total de comportamentos: polimorfismo e mistura individual são equivalentes na dinâmica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-12',
      titulo: 'Exercícios',
      html: String.raw`
<p>Os primeiros são conceituais e de cálculo; os últimos usam R. Tente antes de abrir a dica.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1. Aptidões à mão.</b> \( v=4 \), \( c=6 \), \( w_0=10 \), \( p=0{,}5 \). Calcule \( W(H) \), \( W(D) \) e verifique \( W(H)-W(D)=(v-cp)/2 \). Qual é \( p^* \)?</p>
  <details><summary>Dica</summary><p>\( W(H)=w_0+p\frac{v-c}{2}+(1-p)v \), \( W(D)=w_0+(1-p)\frac v2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( \frac{v-c}{2}=-1 \). \( W(H)=10+0{,}5(-1)+0{,}5\cdot4=11{,}5 \).</p>
    <p>2. \( W(D)=10+0{,}5\cdot2=11 \).</p>
    <p>3. Diferença: 0,5. Pela fórmula: \( (4-6\cdot0{,}5)/2=0{,}5 \). \( p^*=v/c=2/3 \).</p>
    <p><b>Resposta:</b> \( W(H)=11{,}5 \), \( W(D)=11 \), \( p^*=2/3 \).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2. Para onde vai \( p \)?</b> Com \( v=3 \), \( c=5 \), ache \( p^* \). Se \( p=0{,}8 \), quem tem maior aptidão e \( p \) sobe ou desce?</p>
  <details><summary>Dica</summary><p>O sinal de \( v-cp \) diz quem ganha.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( p^*=3/5=0{,}6 \).</p>
    <p>2. Em \( p=0{,}8 \): \( W(H)-W(D)=(3-5\cdot0{,}8)/2=-0{,}5 \lt 0 \): a pomba é melhor.</p>
    <p>3. Como D é melhor, \( p \) diminui, rumo a 0,6.</p>
    <p><b>Resposta:</b> \( p^*=0{,}6 \); D vence; \( p \) desce.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3. O caso \( v=c \).</b> Para \( v=c=2 \), mostre que o falcão puro é uma ESS (fraca) e que a pomba pura não é.</p>
  <details><summary>Dica</summary><p>Calcule \( E(H\mid H) \) e \( E(D\mid H) \). Se empatar, passe à condição (2).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Falcão: \( E(H\mid H)=(v-c)/2=0 \) e \( E(D\mid H)=0 \): empate, vai para (2).</p>
    <p>2. \( E(H\mid D)=v=2>E(D\mid D)=v/2=1 \): condição (2) satisfeita, então H é ESS (fraca).</p>
    <p>3. Pomba: \( E(D\mid D)=1 \lt E(H\mid D)=2 \): H invade, D não é ESS.</p>
    <p><b>Resposta:</b> H é ESS (no sentido fraco); D não.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4. O custo da ESS.</b> Para \( v=2 \), \( c=4 \), \( w_0=5 \): calcule \( \bar w \) no equilíbrio \( p^* \) e numa população só de pombas. Quanto custa a existência de falcões?</p>
  <details><summary>Dica</summary><p>\( \bar w=w_0+\frac{v-cp^2}{2} \). A diferença é \( v^2/(2c) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( p^*=0{,}5 \). \( \bar w=5+\frac{2-4\cdot0{,}25}{2}=5+0{,}5=5{,}5 \).</p>
    <p>2. Só pombas (\( p=0 \)): \( \bar w=5+1=6 \).</p>
    <p>3. Custo: \( 0{,}5=v^2/(2c)=4/8 \).</p>
    <p><b>Resposta:</b> 5,5 contra 6: perda de 0,5 por indivíduo, mas a população de pombas não resiste à invasão.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5. Estabilidade no replicador.</b> Para \( v=3 \), \( c=2 \), escreva \( F(p) \), ache os equilíbrios em \( [0,1] \) e classifique cada um pelo sinal de \( F' \).</p>
  <details><summary>Dica</summary><p>\( F=\frac12p(1-p)(v-cp) \). Aqui \( v/c=1{,}5>1 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( F(p)=\tfrac12p(1-p)(3-2p) \). Raízes: 0, 1 e 1,5; só 0 e 1 estão em \( [0,1] \).</p>
    <p>2. \( F'(0)=v/2=1{,}5>0 \): instável.</p>
    <p>3. \( F'(1)=(c-v)/2=-0{,}5 \lt 0 \): estável.</p>
    <p><b>Resposta:</b> 0 é instável, 1 é estável: os falcões tomam a população.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6. Quão lenta é a convergência?</b> Com \( v=2 \), \( c=3 \): calcule \( f'(p^*) \) para \( w_0=5 \) e para \( w_0=50 \). O que isso diz sobre a velocidade?</p>
  <details><summary>Dica</summary><p>\( f'(p^*)=\dfrac{2cw_0}{2cw_0+v(c-v)} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( w_0=5 \): \( 30/(30+2)=0{,}9375 \).</p>
    <p>2. \( w_0=50 \): \( 300/(300+2)=0{,}9934 \).</p>
    <p>3. O desvio é multiplicado por \( f'(p^*) \) a cada geração: com 0,9375 encolhe 6% por geração; com 0,9934, só 0,7%.</p>
    <p><b>Resposta:</b> 0,9375 e 0,9934. Aptidão basal alta enfraquece a seleção e deixa a convergência dezenas de vezes mais lenta.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7. Coordenadas no simplex.</b> (a) Calcule \( (x,y) \) do ponto \( (p_H,p_R,p_D)=(0{,}2;0{,}6;0{,}2) \). (b) Qual composição está em \( (x,y)=(0{,}5;\,0{,}2887) \)?</p>
  <details><summary>Dica</summary><p>\( x=p_H+p_R/2 \), \( y=\frac{\sqrt3}{2}p_R \). Para (b), comece por \( p_R=y/(\sqrt3/2) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( x=0{,}2+0{,}3=0{,}5 \); \( y=0{,}866\cdot0{,}6=0{,}5196 \).</p>
    <p>(b) \( p_R=0{,}2887/0{,}866=0{,}3333 \); \( p_H=x-p_R/2=0{,}5-0{,}1667=0{,}3333 \); \( p_D=1-p_H-p_R=0{,}3333 \).</p>
    <p><b>Resposta:</b> (a) \( (0{,}5;\,0{,}52) \); (b) o centro, \( (\tfrac13,\tfrac13,\tfrac13) \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. Limiar de invasão.</b> No jogo H-D-R com \( v=3 \) e \( c=6 \), qual a proporção \( q \) de R (entre D e R) acima da qual falcões raros não invadem? Para \( q=0{,}5 \), calcule \( W(H)-W(D) \).</p>
  <details><summary>Dica</summary><p>\( \hat q=v/(v+c) \) e \( W(H)-W(D)=\tfrac v2-q\tfrac{v+c}{2} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( \hat q=3/9=1/3 \).</p>
    <p>2. Em \( q=0{,}5 \): \( 1{,}5-0{,}5\cdot4{,}5=-0{,}75 \lt 0 \).</p>
    <p><b>Resposta:</b> \( \hat q=1/3 \); com \( q=0{,}5 \) o falcão raro tem desvantagem de 0,75 e não invade.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9. A estratégia mista é neutra?</b> Mostre que o payoff de \( M_h \) (joga H com prob. \( h \)) contra qualquer oponente é \( h\,E(H\mid\cdot)+(1-h)\,E(D\mid\cdot) \) e conclua que, quando \( W(H)=W(D) \), \( M_h \) tem a mesma aptidão que os dois.</p>
  <details><summary>Dica</summary><p>Use a linearidade: \( E(q\mid r)=q\,A(r)+B(r) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( E(q\mid r)=q\,A(r)+B(r) \), logo \( E(M_h\mid r)=h(A+B)+(1-h)B \).</p>
    <p>2. \( E(H\mid r)=A+B \) (\( q=1 \)) e \( E(D\mid r)=B \) (\( q=0 \)); então \( E(M_h\mid r)=h\,E(H\mid r)+(1-h)\,E(D\mid r) \).</p>
    <p>3. Se \( W(H)=W(D) \), \( W(M_h)=hW(H)+(1-h)W(D)=W(H)=W(D) \).</p>
    <p><b>Resposta:</b> a aptidão da mista é uma média das de H e D; no equilíbrio \( p=v/c \) os três têm aptidão igual, e \( M_h \) fica sem vantagem nem desvantagem.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10. (R) Aptidão basal e velocidade.</b> Para \( v=2,\ c=3,\ p_0=0{,}05 \), conte as gerações até \( |p-p^*| \lt 0{,}01 \) para \( w_0=4,\ 5,\ 20,\ 100 \). Como o tempo escala com \( w_0 \)?</p>
  <details><summary>Dica</summary><p>Um <code>while</code> com a recorrência da seção 3-5, contando passos.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Função que itera até chegar perto de \( p^* \). 2. Aplicada aos quatro valores de \( w_0 \).</p>
    <pre class="r">v <- 2; custo <- 3; pstar <- v / custo
tempo <- function(w0, p0 = 0.05) {
  p <- p0; t <- 0
  while (abs(p - pstar) > 0.01 && t < 1e5) {       # até chegar perto de p*
    WH <- w0 + p * (v - custo)/2 + (1 - p) * v
    WD <- w0 + (1 - p) * v/2
    p <- p * WH / (p * WH + (1 - p) * WD)
    t <- t + 1
  }
  t
}
w0s <- c(4, 5, 20, 100)
data.frame(w0 = w0s, geracoes = sapply(w0s, tempo))</pre>
    <p>Saída: 59, 72, 265 e 1297 gerações. O tempo cresce aproximadamente em proporção a \( w_0 \) (de 20 para 100, o tempo é 4,9 vezes maior), o que concorda com a interpretação do replicador: \( w_0 \) é a escala de tempo.</p>
    <p><b>Resposta:</b> o tempo é quase proporcional a \( w_0 \) (para \( w_0 \) grande).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R) O limiar no simplex.</b> No jogo H-D-R com \( v=2 \), \( c=3 \), comece com 0,1% de falcões e fração de R entre D e R igual a \( q_0=0{,}38;\,0{,}40;\,0{,}42 \) (próximo do limiar 0,4). Itere 30 000 gerações. O que acontece em cada caso? Por que o caso \( q_0=0{,}40 \) é delicado?</p>
  <details><summary>Dica</summary><p>Use a matriz do jogo na ordem H, R, D e a função <code>final</code> da seção 3-10. Em \( \hat q \) exatamente, a vantagem do falcão raro é zero no primeiro passo.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Montamos a matriz e iteramos. 2. Observamos o estado final de H e R.</p>
    <pre class="r">v <- 2; custo <- 3; a <- (v - custo)/2
M <- matrix(c(a, a, v,  a, v/2, v/2,  0, v/2, v/2), 3, byrow = TRUE)   # H, R, D
final <- function(s0, w0 = 5, geracoes = 30000) {
  s <- s0
  for (g in 1:geracoes) { w <- w0 + as.vector(M %*% s); s <- s * w / sum(s * w) }
  s
}
q0 <- c(0.38, 0.40, 0.42)
res <- t(sapply(q0, function(q) final(c(0.001, q * 0.999, (1 - q) * 0.999))))
data.frame(q0 = q0, H_fim = round(res[, 1], 3), R_fim = round(res[, 2], 3), D_fim = round(res[, 3], 3))</pre>
    <p>Em \( q_0=0{,}38 \) e em \( 0{,}40 \) o falcão invade e a população vai à mistura H-D; em \( 0{,}42 \) os falcões somem e a população fica na aresta D-R. O caso \( 0{,}40 \) é delicado porque o limiar \( \hat q \) vale para falcões infinitesimais; como começamos com 0,1% de H, a fração efetiva de R entre D e R é \( 0{,}4\cdot0{,}999=0{,}3996 \), um pouco abaixo de \( \hat q \), e a vantagem do falcão, minúscula mas positiva, basta para invadir (devagar). Exatamente no limiar a vantagem de primeira ordem é nula e o sistema anda muito lentamente.</p>
    <p><b>Resposta:</b> 0,38 e 0,40 terminam na mistura H-D; 0,42 termina na aresta D-R sem falcões. Perto do limiar, pequenas diferenças (como o 0,1% inicial de falcões) decidem o destino.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-13',
      titulo: 'Resumo do capítulo',
      html: String.raw`
<table>
<tr><th>Ideia</th><th>Fórmula ou resultado</th></tr>
<tr><td>Payoffs de Falcão e Pomba</td><td>\( V(H\mid H)=\tfrac{v-c}{2} \), \( V(H\mid D)=v \), \( V(D\mid H)=0 \), \( V(D\mid D)=\tfrac v2 \)</td></tr>
<tr><td>Aptidões esperadas</td><td>\( W(H)=w_0+p\tfrac{v-c}{2}+(1-p)v \); \( W(D)=w_0+(1-p)\tfrac v2 \); \( W(H)-W(D)=\tfrac{v-cp}{2} \); \( \bar w=w_0+\tfrac{v-cp^2}{2} \)</td></tr>
<tr><td>ESS (definição)</td><td>\( E(I\mid I)>E(J\mid I) \), ou empate e \( E(I\mid J)>E(J\mid J) \)</td></tr>
<tr><td>Resultado de Falcão e Pomba</td><td>\( v \lt c \): ESS mista \( p^*=v/c \); \( v\ge c \): falcão puro; pomba pura nunca</td></tr>
<tr><td>Prova da ESS mista</td><td>\( E(p^*\mid q)-E(q\mid q)=\tfrac c2(p^*-q)^2 \)</td></tr>
<tr><td>Custo da ESS</td><td>\( \bar w(p^*)=w_0+\tfrac v2-\tfrac{v^2}{2c} \), abaixo de todas pombas</td></tr>
<tr><td>Recorrência</td><td>\( \Delta p=\dfrac{p(1-p)(v-cp)}{2w_0+v-cp^2} \); \( f'(0)=1+\tfrac{v}{2w_0+v} \); \( f'(1)=\tfrac{2w_0}{2w_0+v-c} \); \( f'(\tfrac vc)=\tfrac{2cw_0}{2cw_0+v(c-v)} \)</td></tr>
<tr><td>Replicador contínuo</td><td>\( \dot p=\tfrac12p(1-p)(v-cp) \); estável se \( F'(\hat p) \lt 0 \); forma geral \( \dot p_i=p_i(W_i-\bar w) \)</td></tr>
<tr><td>Simplex</td><td>\( x=p_H+\tfrac12p_R \), \( y=\tfrac{\sqrt3}{2}p_R \)</td></tr>
<tr><td>H-D-R</td><td>\( W(R)-W(D)=\tfrac{(v-c)p}{2} \); aresta D-R neutra; H raro invade se \( q \lt \tfrac{v}{v+c} \)</td></tr>
<tr><td>Jogos de 3 estratégias</td><td>\( W=w_0+Ms \), \( s_i\leftarrow s_iW_i/\bar w \); só o mix total de comportamentos importa (mista \( \equiv \) polimorfismo)</td></tr>
</table>

<table>
<tr><th>Tarefa em R</th><th>Função</th></tr>
<tr><td>Achar onde duas aptidões se igualam</td><td><code>uniroot(f, c(0, 1))$root</code></td></tr>
<tr><td>Integrar uma EDO</td><td><code>deSolve::ode(y, times, func, parms)</code></td></tr>
<tr><td>Desenhar um triângulo e trajetórias</td><td><code>plot(NA, asp = 1)</code>, <code>polygon()</code>, <code>lines()</code>, <code>arrows()</code>, <code>text()</code></td></tr>
<tr><td>Aptidões de um jogo de matriz</td><td><code>w0 + as.vector(M %*% s)</code></td></tr>
<tr><td>Varrer pontos iniciais</td><td><code>apply()</code>, <code>sapply()</code>, listas de matrizes</td></tr>
</table>
`,
    },
  ],
});
