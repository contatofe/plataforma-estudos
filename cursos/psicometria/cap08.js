registrarCapitulo('psicometria', {
  n: 8,
  titulo: 'Teoria de Resposta ao Item',
  objetivos: [
    'Apontar as limitações da teoria clássica dos testes e o que a TRI resolve',
    'Interpretar a curva característica do item e os parâmetros a, b e c dos modelos 1PL, 2PL e 3PL',
    'Calcular e interpretar a informação do item e do teste e o erro-padrão de θ',
    'Estimar modelos de TRI (verossimilhança, EAP, conversão a partir do lavaan) e avaliar o ajuste',
    'Reconhecer o modelo de resposta graduada para itens politômicos',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '8-1',
      titulo: 'Limitações da teoria clássica e a ideia da TRI',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Duas turmas fazem a mesma prova. Na turma forte, 83% acertam a questão 2; na fraca, 66%. A questão ficou "mais fácil" na turma forte? A prova é a mesma. O que muda é <i>quem</i> respondeu.</p>

<div class="ideia"><p><b>Ideia central:</b> na teoria clássica (TCT), as características do item (proporção de acertos, correlação item-total) e a nota da pessoa (escore total) <b>dependem uma da outra e da amostra</b>. A TRI modela a probabilidade de resposta como função do traço latente \( \theta \) e de parâmetros do item, separando pessoa e item.</p></div>

<table>
<tr><th>Aspecto</th><th>Teoria clássica (TCT)</th><th>TRI</th></tr>
<tr><td>Foco</td><td>o escore total do teste</td><td>cada item e o traço latente \( \theta \)</td></tr>
<tr><td>Dificuldade do item</td><td>proporção de acertos \( p \): depende da amostra</td><td>parâmetro \( b \): propriedade do item (invariante, a menos da escala)</td></tr>
<tr><td>Habilidade da pessoa</td><td>escore bruto: depende dos itens</td><td>\( \theta \): comparável entre testes diferentes (se ligados)</td></tr>
<tr><td>Precisão</td><td>um erro-padrão de medida para todos</td><td>erro-padrão que varia com \( \theta \) (informação)</td></tr>
<tr><td>Itens com mesma nota</td><td>todos os acertos valem igual</td><td>acertar um item difícil e discriminante vale mais</td></tr>
</table>

<h3>Agora em R</h3>
<p>Dois grupos (médias de θ iguais a 0 e 1) respondem aos mesmos seis itens, cujos parâmetros são fixos. Veja as proporções de acerto e as dificuldades estimadas pelo 2PL (função <code>fit_irt</code> definida na seção 8-6; aqui está inline, resumida).</p>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
fit_irt &lt;- function(U, nq = 31) {                      # 2PL por máxima verossimilhança marginal
  U &lt;- as.matrix(U); k &lt;- ncol(U); Q &lt;- seq(-4, 4, length.out = nq); W &lt;- dnorm(Q); W &lt;- W / sum(W)
  tb &lt;- table(apply(U, 1, paste, collapse = ""))
  Up &lt;- matrix(as.integer(do.call(rbind, strsplit(names(tb), ""))), nrow = length(tb)); nj &lt;- as.integer(tb)
  nll &lt;- function(par) {
    a &lt;- exp(par[1:k]); b &lt;- par[(k + 1):(2 * k)]
    P &lt;- sapply(1:k, function(j) 1 / (1 + exp(-a[j] * (Q - b[j]))))
    -sum(nj * log(exp(Up %*% t(log(P)) + (1 - Up) %*% t(log(1 - P))) %*% W))
  }
  o &lt;- optim(rep(0, 2 * k), nll, method = "BFGS")
  list(a = exp(o$par[1:k]), b = o$par[(k + 1):(2 * k)])
}
set.seed(1)
k &lt;- 6; a &lt;- c(1, 1.2, .9, 1.5, 1.1, 1.3); b &lt;- c(-1.5, -.7, 0, .5, 1, 1.6)
sim &lt;- function(n, mu) { th &lt;- rnorm(n, mu, 1); sapply(1:k, function(j) rbinom(n, 1, p3(th, a[j], b[j]))) }
G1 &lt;- sim(2000, 0); G2 &lt;- sim(2000, 1)
round(rbind(grupo_media0 = colMeans(G1), grupo_media1 = colMeans(G2)), 2)   # TCT: p muda
m1 &lt;- fit_irt(G1); m2 &lt;- fit_irt(G2)
round(rbind(b_verdade = b, b_grupo0 = m1$b, b_grupo1 = m2$b), 2)             # TRI: b quase igual
</pre>
<p>Observe: a proporção de acertos de cada item sobe bastante no grupo 1 (de 0,76 para 0,91 no primeiro item), mas as dificuldades estimadas no grupo 0 coincidem com as verdadeiras. No grupo 1, o b sai deslocado em cerca de −1 porque a escala é definida com média 0 <i>dentro de cada amostra</i>: somando 1, as dificuldades voltam aos valores verdadeiros. Por isso, para comparar grupos é preciso <b>equalizar</b> (ligar) as escalas, por exemplo com itens comuns.</p>

<div class="atencao"><p><b>Pegadinha:</b> "invariância" da TRI vale se o modelo está correto e a escala é a mesma. A origem e a unidade de \( \theta \) são arbitrárias (aqui, média 0 e desvio 1 na amostra de calibração).</p></div>

<div class="quiz" data-correta="2">
  <p>Qual das alternativas descreve uma limitação da TCT que a TRI procura resolver?</p>
  <ol><li>Não permite calcular média de notas</li><li>A dificuldade do item (p) e o escore da pessoa dependem do grupo e do conjunto de itens usados</li><li>Só funciona com itens dicotômicos</li></ol>
  <div class="explica">Em TRI, os parâmetros dos itens são propriedades do item (invariantes sob o modelo), e θ é independente do conjunto de itens aplicados.</div>
</div>

<div class="sintese"><ul>
<li>TCT: p, correlação item-total e escore dependem da amostra e do teste.</li>
<li>TRI: modela P(resposta | θ) com parâmetros do item; precisão varia com θ.</li>
<li>A escala de θ é arbitrária; comparar amostras exige ligar escalas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-2',
      titulo: 'A curva característica do item e a escala θ',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Quem tem mais habilidade acerta mais, mas "mais" quanto? Se você agrupar pessoas por escore e calcular a proporção que acerta um item em cada grupo, vai desenhar uma curva em S. Essa curva é a base da TRI.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>curva característica do item (CCI)</b> é a função \( P_i(\theta)=P(U_i=1\mid\theta) \). No eixo horizontal está o <b>traço latente \( \theta \)</b> (por convenção, escala z: média 0, desvio-padrão 1; valores de −3 a +3 cobrem quase todos); no vertical, a <b>probabilidade de acerto</b> (de 0 a 1) de uma pessoa com aquele θ. A curva é crescente (monotonicidade): mais traço, mais chance.</p></div>

<p>Mexa nos parâmetros e veja a curva se deslocar (b) e se inclinar (a). O ponto vermelho marca o θ escolhido:</p>
<div class="viz" data-viz="tri" data-params='{"modelo":"2PL","a":1.2,"b":0}'></div>

<h3>A CCI empírica de um item de múltipla escolha</h3>
<p>Na prática, forma-se a curva observada agrupando as pessoas pelo escore no <i>resto</i> do teste e calculando a proporção de acertos em cada grupo. Num item bem comportado:</p>
<ul>
<li>a proporção que marca a <b>alternativa correta</b> cresce com o grupo, e a das <b>alternativas erradas</b> (distratores) decresce, de modo que as proporções somam 1 em cada grupo;</li>
<li>na ponta inferior, a curva não vai a zero (acerto casual: com 4 alternativas, cerca de 0,25 se chutam ao acaso);</li>
<li>o eixo horizontal mostra grupos de escore (ou θ estimado) em ordem crescente, não há "ordem" nas alternativas;</li>
<li>com 200 respondentes e 5 grupos, cada grupo tem ~40 pessoas e o erro-padrão de uma proporção é de até 0,08: a curva observada é ruidosa.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
set.seed(7)
n &lt;- 1000; th &lt;- rnorm(n)
# o item de interesse: a = 1,4; b = 0,3; c = 0,2
x &lt;- rbinom(n, 1, p3(th, 1.4, 0.3, 0.2))
# 20 outros itens formam o "escore do resto"
resto &lt;- rowSums(sapply(1:20, function(j) rbinom(n, 1, p3(th, runif(1, .8, 1.6), rnorm(1), .2))))
g &lt;- cut(resto, quantile(resto, 0:5 / 5), include.lowest = TRUE, labels = FALSE)  # 5 grupos
th_g &lt;- tapply(th, g, mean)                      # θ médio de cada grupo
round(rbind(theta_medio = th_g, observado = tapply(x, g, mean),
            curva_verdadeira = p3(th_g, 1.4, 0.3, 0.2)), 2)</pre>
<p>Observe: a proporção observada de acertos vai de 0,35 (grupo mais baixo, acima do acerto casual c = 0,2) a 0,82 (grupo mais alto), acompanhando razoavelmente a curva verdadeira (0,30 a 0,85); a oscilação restante é ruído amostral.</p>

<div class="quiz" data-correta="3">
  <p>No eixo horizontal da CCI está:</p>
  <ol><li>O número de acertos na prova</li><li>A dificuldade do item</li><li>O traço latente θ (escala z), a habilidade da pessoa</li></ol>
  <div class="explica">O eixo vertical é a probabilidade de acerto; a dificuldade b é um ponto da curva (o θ onde P = 0,5, no 2PL).</div>
</div>

<div class="sintese"><ul>
<li>CCI: P(acerto | θ) crescente em θ; θ é uma escala z arbitrária.</li>
<li>CCI empírica: proporção de acerto por grupo de escore; distratores devem decrescer.</li>
<li>Amostras pequenas produzem curvas ruidosas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-3',
      titulo: 'Os modelos logísticos 1PL, 2PL e 3PL',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Três perguntas sobre um item: <i>qual é a dificuldade?</i> <i>Quão bem ele separa quem tem mais de quem tem menos traço?</i> <i>Dá para acertar no chute?</i> Cada pergunta é um parâmetro.</p>

<div class="formula">\[ P_i(\theta)=c_i+(1-c_i)\,\frac{1}{1+e^{-a_i(\theta-b_i)}} \]</div>

<table>
<tr><th>Modelo</th><th>Parâmetros livres</th><th>O que fixa</th></tr>
<tr><td><b>1PL</b> (Rasch, se a = 1)</td><td>b</td><td>a igual em todos os itens; c = 0</td></tr>
<tr><td><b>2PL</b></td><td>a, b</td><td>c = 0</td></tr>
<tr><td><b>3PL</b></td><td>a, b, c</td><td>—</td></tr>
</table>
<ul>
<li><b>b (dificuldade/localização):</b> no 2PL, é o θ em que \( P=0{,}5 \). No 3PL, a probabilidade em θ = b é \( (1+c)/2 \). Quanto maior b, mais traço é preciso para acertar.</li>
<li><b>a (discriminação):</b> a inclinação da curva em θ = b é \( a(1-c)/4 \). Itens de a alto separam bem pessoas próximas de b; itens de a baixo quase não distinguem ninguém.</li>
<li><b>c (acerto ao acaso, pseudochute):</b> a assíntota inferior: a probabilidade de acertar mesmo com θ muito baixo. Típico de múltipla escolha.</li>
<li>Um quarto parâmetro \( d \) (assíntota superior menor que 1, "erro por descuido") dá o 4PL; o professor supõe \( d=1 \).</li>
</ul>
<p>A forma com \( D=1{,}702 \) multiplicando \( a \) aproxima a ogiva normal. Aqui, e no visual abaixo, usamos \( D=1 \) (as discriminações logísticas), a forma mais comum nos manuais modernos.</p>

<div class="exemplo"><h4>Contas rápidas</h4>
<p>Item 3PL com \( a=1{,}5 \), \( b=0{,}5 \) e \( c=0{,}2 \). Em \( \theta=b \): \( P=0{,}2+0{,}8\times0{,}5=0{,}60 \). Em \( \theta=-3 \): \( P=0{,}2+0{,}8/(1+e^{5{,}25})=0{,}204 \) (perto do chute). Em \( \theta=3 \): \( P\approx 0{,}98 \).</p></div>

<h3>Os três modelos lado a lado</h3>
<div class="viz" data-viz="tri" data-params='{"modelo":"1PL","b":0}'></div>
<div class="viz" data-viz="tri" data-params='{"modelo":"3PL","a":1.5,"b":0.5,"c":0.2}'></div>

<h3>Agora em R</h3>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
th &lt;- seq(-4, 4, by = .1)
plot(th, p3(th, 1, 0), type = "l", lwd = 2, ylim = c(0, 1), xlab = "theta", ylab = "P(acerto)",
     main = "Mesmo b = 0: efeito de a e de c")
lines(th, p3(th, 2.5, 0), lwd = 2, col = 2)             # a maior: curva mais inclinada
lines(th, p3(th, 1.5, 0, .25), lwd = 2, col = 4)         # c = 0,25: assíntota inferior
abline(h = c(.5, .625), lty = 3)
legend("topleft", c("a=1", "a=2,5", "a=1,5 e c=0,25"), col = c(1, 2, 4), lwd = 2, bty = "n")
round(c(P_em_b_2PL = p3(0, 1, 0), P_em_b_3PL = p3(0, 1.5, 0, .25)), 3)</pre>
<p>Observe: em θ = b = 0, o 2PL dá 0,5 e o 3PL com c = 0,25 dá (1 + 0,25)/2 = 0,625.</p>

<div class="quiz" data-correta="2">
  <p>Em um 3PL com c = 0,2, qual é a probabilidade de acerto quando θ = b?</p>
  <ol><li>0,50</li><li>0,60</li><li>0,80</li></ol>
  <div class="explica">P(b) = c + (1 − c)/2 = (1 + c)/2 = 0,6.</div>
</div>

<div class="sintese"><ul>
<li>P(θ) = c + (1 − c)/(1 + e<sup>−a(θ−b)</sup>). 1PL: só b; 2PL: a e b; 3PL: a, b e c.</li>
<li>b localiza (dificuldade), a inclina (discriminação), c é o piso (acerto casual).</li>
<li>No 3PL, P(b) = (1 + c)/2 e a inclinação em b vale a(1 − c)/4.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-4',
      titulo: 'Comparando itens: dificuldade, discriminação e acerto casual',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Você tem cinco itens e uma tabela de parâmetros. Qual é o mais fácil? Qual separa melhor? Qual é o menos útil? Ler tabelas de TRI é uma habilidade, e começa por não confundir dificuldade com discriminação.</p>

<table>
<tr><th>Item</th><th>a</th><th>b</th><th>c</th></tr>
<tr><td>A (fácil, discrimina bem)</td><td>1,8</td><td>−1,5</td><td>0,10</td></tr>
<tr><td>B (médio, discrimina pouco)</td><td>0,6</td><td>0,0</td><td>0,15</td></tr>
<tr><td>C (difícil, discrimina bem)</td><td>1,6</td><td>1,5</td><td>0,10</td></tr>
<tr><td>D (médio, discrimina muito)</td><td>2,2</td><td>0,2</td><td>0,20</td></tr>
<tr><td>E (médio, muito chute)</td><td>1,2</td><td>0,0</td><td>0,30</td></tr>
</table>
<p>No visual, a curva em vermelho é editável; as demais são fixas. Reproduza os itens da tabela movendo a curva e observe o gráfico de informação embaixo:</p>
<div class="viz" data-viz="tri" data-params='{"modelo":"3PL","a":1.6,"b":1.5,"c":0.1,"itens":[{"a":1.8,"b":-1.5,"c":0.1,"nome":"A"},{"a":0.6,"b":0,"c":0.15,"nome":"B"},{"a":2.2,"b":0.2,"c":0.2,"nome":"D"}]}'></div>

<h3>Como ordenar</h3>
<ul>
<li><b>Dificuldade:</b> ordene por \( b \) (do mais fácil ao mais difícil): A (−1,5) &lt; B = E (0,0) &lt; D (0,2) &lt; C (1,5). O 3PL: o \( c \) mexe na posição prática: com \( c \) alto, o item parece mais fácil nos θ baixos.</li>
<li><b>Discriminação:</b> ordene por \( a \): D (2,2) &gt; A (1,8) &gt; C (1,6) &gt; E (1,2) &gt; B (0,6).</li>
<li><b>Mais e menos importantes para medir o traço:</b> aqueles com maior informação (seção seguinte) na faixa de θ de interesse. Aqui, D é o mais informativo perto de θ = 0; B é o menos informativo em toda a escala; A e C são os melhores nas caudas.</li>
</ul>

<div class="atencao"><p><b>Pegadinha:</b> o item "mais importante" depende de <i>para quem</i> se quer medir. Um item difícil é inútil para distinguir pessoas de baixo traço. Selecionar itens por "a alto" sem olhar b cobre só uma parte da escala.</p></div>

<h3>Agora em R</h3>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
itens &lt;- data.frame(item = LETTERS[1:5], a = c(1.8, .6, 1.6, 2.2, 1.2),
                    b = c(-1.5, 0, 1.5, .2, 0), c = c(.10, .15, .10, .20, .30))
itens$P_em_theta0 &lt;- round(p3(0, itens$a, itens$b, itens$c), 2)      # chance de quem tem θ = 0
itens$P_em_b &lt;- round((1 + itens$c) / 2, 2)                           # P quando θ = b
itens$inclinacao_em_b &lt;- round(itens$a * (1 - itens$c) / 4, 2)        # quão íngreme é a curva em b
itens[order(itens$b), ]       # ordenado por dificuldade
itens[order(-itens$a), c("item", "a")]   # ordenado por discriminação</pre>
<p>Observe: o item D tem a maior inclinação em b (0,44); o item B, a menor (0,13). Para quem tem θ = 0, a chance é 0,94 no item A e 0,17 no item C. A informação em θ = 0 é 0,70 no item D e só 0,05 no B; em θ = −1,5, o item A informa 0,66; em θ = 1,5, o item C informa 0,52.</p>

<div class="quiz" data-correta="1">
  <p>Item X: a = 0,5, b = 0; Item Y: a = 2,0, b = 0. Qual separa melhor pessoas de θ = −0,2 e θ = +0,2?</p>
  <ol><li>Y: a curva é muito mais íngreme perto de b</li><li>X: porque a é menor</li><li>Os dois igualmente: têm o mesmo b</li></ol>
  <div class="explica">Com o mesmo b, quem tem a maior discriminação produz diferenças maiores de probabilidade entre pessoas próximas.</div>
</div>

<div class="sintese"><ul>
<li>Dificuldade = b; discriminação = a; acerto casual = c: três coisas diferentes.</li>
<li>Ordene dificuldade por b e discriminação por a, separadamente.</li>
<li>Importância de um item = informação que ele dá onde se quer medir.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-5',
      titulo: 'Informação do item, informação do teste e erro-padrão de θ',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Uma balança que só marca de 5 em 5 kg é ótima para distinguir 60 de 70 kg e péssima para 60 de 61. A TRI chama isso de <b>informação</b>: quão precisamente o item (ou o teste) mede em cada ponto de θ.</p>

<div class="ideia"><p><b>Ideia central:</b> a informação do item \( I_i(\theta) \) é grande onde a curva é íngreme (perto de \( b \)). A do teste é a soma, e o erro-padrão de estimação de θ é o inverso da raiz da informação:
\[ I(\theta)=\sum_i I_i(\theta),\qquad EP(\hat\theta)=\frac{1}{\sqrt{I(\theta)}}. \]</p></div>

<h3>Fórmulas (com D = 1)</h3>
<div class="formula">\[ I_i(\theta)=a_i^{2}\,\frac{(P_i-c_i)^{2}}{(1-c_i)^{2}}\,\frac{Q_i}{P_i},\qquad Q_i=1-P_i \]</div>
<ul>
<li><b>2PL (c = 0):</b> \( I=a^2P\,Q \). Máximo em \( \theta=b \), de valor \( a^2/4 \).</li>
<li><b>3PL:</b> o máximo ocorre em \( \theta=b+\dfrac{1}{a}\ln\dfrac{1+\sqrt{1+8c}}{2} \), um pouco <i>acima</i> de b, e vale \( I_{\max}=\dfrac{a^2}{8(1-c)^2}\left[1-20c-8c^2+(1+8c)^{3/2}\right] \).</li>
<li>O eixo horizontal do gráfico de informação é θ (escala do traço); o vertical é a informação, que não é limitada a 1. É a <b>precisão</b> (inverso da variância do θ estimado).</li>
</ul>

<div class="exemplo"><h4>Um item 3PL</h4>
<p>\( a=1{,}5 \), \( b=0{,}5 \), \( c=0{,}2 \). O pico fica em \( 0{,}5+\tfrac{1}{1{,}5}\ln\frac{1+\sqrt{2{,}6}}{2}=0{,}678 \). O valor é \( I_{\max}=\frac{2{,}25}{8\cdot0{,}64}\,(1-4-0{,}32+4{,}192)=0{,}383 \). Um 2PL com o mesmo \( a \) teria máximo \( 1{,}5^2/4=0{,}5625 \) em \( \theta=b \): o acerto casual <i>reduz</i> a informação.</p></div>

<h3>Informação do teste</h3>
<p>Como as informações somam, a informação do teste mostra onde ele mede bem. Uma prova para seleção (cortar em θ = 1) quer pico de informação ali; um diagnóstico amplo quer informação razoável em toda a faixa. A curva em preto do visual abaixo é a informação total dos itens apresentados:</p>
<div class="viz" data-viz="tri" data-params='{"modelo":"3PL","a":1.5,"b":0.5,"c":0.2,"itens":[{"a":0.8,"b":-2,"c":0.2,"nome":"item 1"},{"a":1.2,"b":-1,"c":0.15,"nome":"item 2"},{"a":1.6,"b":0,"c":0.2,"nome":"item 3"},{"a":2,"b":1,"c":0.2,"nome":"item 4"}]}'></div>

<h3>Agora em R</h3>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
info3 &lt;- function(th, a, b, c = 0) { P &lt;- p3(th, a, b, c); a^2 * ((P - c) / (1 - c))^2 * (1 - P) / P }
a &lt;- 1.5; b &lt;- .5; c &lt;- .2
th_max &lt;- b + log((1 + sqrt(1 + 8 * c)) / 2) / a                           # θ do pico (fórmula)
I_max  &lt;- a^2 / (8 * (1 - c)^2) * (1 - 20 * c - 8 * c^2 + (1 + 8 * c)^1.5)  # pico (fórmula)
o &lt;- optimize(function(t) info3(t, a, b, c), c(-4, 4), maximum = TRUE)     # conferência numérica
round(c(th_formula = th_max, I_formula = I_max, th_num = o$maximum, I_num = o$objective), 4)
# teste com 6 itens
it &lt;- data.frame(a = c(.8, 1.2, 1.6, 1, 2, 1.4), b = c(-2, -1, 0, .5, 1, 2), c = c(.2, .15, .2, .1, .2, .2))
tt &lt;- seq(-3, 3, by = .5)
It &lt;- sapply(tt, function(t) sum(info3(t, it$a, it$b, it$c)))             # informação do teste
round(rbind(theta = tt, informacao = It, EP = 1 / sqrt(It)), 2)</pre>
<p>Observe: a fórmula e a otimização numérica coincidem (θ = 0,678; I = 0,383). A informação do teste é máxima por volta de θ = 1 (≈ 1,41) e o erro-padrão mínimo é ≈ 0,84; nas caudas (θ = −3) o erro-padrão sobe para 2,9. O teste mede bem as pessoas de traço médio e alto, mal as de traço muito baixo.</p>

<div class="quiz" data-correta="3">
  <p>Um teste tem informação 16 em θ = 1. Qual o erro-padrão de θ nesse ponto?</p>
  <ol><li>16</li><li>4</li><li>0,25</li></ol>
  <div class="explica">EP = 1/√16 = 0,25.</div>
</div>

<div class="sintese"><ul>
<li>I(θ) do item: a²PQ (2PL); máximo a²/4 em b; no 3PL o pico fica acima de b e é menor.</li>
<li>I do teste = soma das I dos itens; EP(θ̂) = 1/√I(θ).</li>
<li>O teste ideal tem informação concentrada onde se quer medir.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-6',
      titulo: 'Estimação: a ideia da máxima verossimilhança',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Duas coisas são desconhecidas: os parâmetros dos itens e o θ de cada pessoa. Como estimar tudo de uma vez? Alternando: se os itens são conhecidos, estimamos θ; se os θ fossem conhecidos, estimaríamos os itens. Programas fazem isso de forma integrada.</p>

<h3>Verossimilhança de uma pessoa</h3>
<p>Suponha itens conhecidos e a resposta \( u_i\in\{0,1\} \) em cada um. Assumindo <b>independência local</b> (dado θ, as respostas são independentes), a verossimilhança de θ é
\[ L(\theta)=\prod_i P_i(\theta)^{u_i}\,\big[1-P_i(\theta)\big]^{1-u_i}. \]
O <b>estimador de máxima verossimilhança (EMV)</b> de θ é o valor que maximiza \( L \). Seu erro-padrão é \( 1/\sqrt{I(\theta)} \) (seção anterior).</p>
<div class="atencao"><p><b>Problema:</b> quem acerta tudo (ou erra tudo) tem verossimilhança sempre crescente (ou decrescente) em θ: o EMV vai a ±∞. Estimadores bayesianos resolvem: o <b>EAP</b> (média da posteriori, com priori N(0,1)) e o <b>MAP</b> (moda). Eles sempre existem, mas "encolhem" os θ em direção à média.</p></div>

<h3>Estimando os itens: verossimilhança marginal</h3>
<p>Como θ não é observado, integra-se sobre ele (priori \( N(0,1) \)):
\[ L_{marg}=\prod_{\text{pessoas}}\int \prod_i P_i(\theta)^{u_i}[1-P_i(\theta)]^{1-u_i}\,\phi(\theta)\,d\theta, \]
com a integral aproximada numericamente (quadratura em pontos de −4 a 4). Maximiza-se \( \log L_{marg} \) nos parâmetros dos itens (algoritmo EM no mirt; aqui, <code>optim</code>). Fixar θ ~ N(0,1) resolve a indeterminação de origem e unidade.</p>

<h3>Agora em R</h3>
<p>Primeiro, θ de uma pessoa com itens conhecidos:</p>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
info3 &lt;- function(th, a, b, c = 0) { P &lt;- p3(th, a, b, c); a^2 * ((P - c) / (1 - c))^2 * (1 - P) / P }
a &lt;- c(1.2, 1.0, 1.5, .9, 1.3, 1.1); b &lt;- c(-1.5, -.8, -.2, .4, 1, 1.6)
logv &lt;- function(th, u) sum(u * log(p3(th, a, b)) + (1 - u) * log(1 - p3(th, a, b)))
u &lt;- c(1, 1, 1, 0, 1, 0)                                           # padrão de respostas
o &lt;- optimize(function(t) logv(t, u), c(-4, 4), maximum = TRUE)   # EMV
Q &lt;- seq(-4, 4, length.out = 81)
post &lt;- sapply(Q, function(t) exp(logv(t, u))) * dnorm(Q); post &lt;- post / sum(post)
eap &lt;- sum(Q * post); dp &lt;- sqrt(sum((Q - eap)^2 * post))
round(c(EMV = o$maximum, EP_EMV = 1 / sqrt(sum(info3(o$maximum, a, b))), EAP = eap, DP_posteriori = dp), 3)
# quem acerta tudo
u2 &lt;- rep(1, 6)
o2 &lt;- optimize(function(t) logv(t, u2), c(-4, 4), maximum = TRUE)
post2 &lt;- sapply(Q, function(t) exp(logv(t, u2))) * dnorm(Q); post2 &lt;- post2 / sum(post2)
round(c(EMV_tudo_certo = o2$maximum, EAP_tudo_certo = sum(Q * post2)), 2)</pre>
<p>Observe: o EMV é 1,09 (EP 0,88); o EAP, 0,66, bem mais perto de 0 (efeito da priori). Para quem acerta tudo, o EMV bate no limite do intervalo (4: na verdade tende a infinito) e o EAP dá um valor finito, 1,56.</p>
<p>Agora, os parâmetros dos itens (2PL e 1PL por verossimilhança marginal com <code>optim</code>), com log-verossimilhança, AIC e BIC:</p>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
fit_irt &lt;- function(U, a_comum = FALSE, nq = 31) {
  U &lt;- as.matrix(U); k &lt;- ncol(U)
  Q &lt;- seq(-4, 4, length.out = nq); W &lt;- dnorm(Q); W &lt;- W / sum(W)      # nós e pesos
  tb &lt;- table(apply(U, 1, paste, collapse = ""))                         # agrupa padrões iguais
  Up &lt;- matrix(as.integer(do.call(rbind, strsplit(names(tb), ""))), nrow = length(tb))
  nj &lt;- as.integer(tb)
  desemp &lt;- function(par) if (a_comum) list(a = rep(exp(par[1]), k), b = par[2:(k + 1)])
                          else list(a = exp(par[1:k]), b = par[(k + 1):(2 * k)])
  nll &lt;- function(par) {
    p &lt;- desemp(par)
    P &lt;- sapply(1:k, function(j) 1 / (1 + exp(-p$a[j] * (Q - p$b[j]))))  # P em cada nó
    logL &lt;- Up %*% t(log(P)) + (1 - Up) %*% t(log(1 - P))                 # padrões x nós
    -sum(nj * log(exp(logL) %*% W))                                       # - log L marginal
  }
  o &lt;- optim(rep(0, ifelse(a_comum, k + 1, 2 * k)), nll, method = "BFGS")
  p &lt;- desemp(o$par)
  list(a = p$a, b = p$b, logLik = -o$value, npar = length(o$par))
}
set.seed(42)
k &lt;- 8; a &lt;- c(.8, 1.0, 1.2, 1.5, 1.0, 1.8, .9, 1.3); b &lt;- seq(-1.5, 1.5, length.out = k)
n &lt;- 1000; th &lt;- rnorm(n)
U &lt;- sapply(1:k, function(j) rbinom(n, 1, p3(th, a[j], b[j])))
m2 &lt;- fit_irt(U); m1 &lt;- fit_irt(U, a_comum = TRUE)
round(cbind(a_verdade = a, a_est = m2$a, b_verdade = b, b_est = m2$b), 2)
ic &lt;- function(m) c(logLik = m$logLik, AIC = -2 * m$logLik + 2 * m$npar, BIC = -2 * m$logLik + log(n) * m$npar)
round(rbind(PL2 = ic(m2), PL1 = ic(m1)), 1)</pre>
<p>Observe: as dificuldades são recuperadas com erro pequeno (por exemplo, −1,70 contra −1,50 no primeiro item) e as discriminações, com mais ruído (0,67 contra 0,80; 1,78 contra 1,50). O 2PL (16 parâmetros) tem AIC 9144 e BIC 9222; o 1PL (9 parâmetros), AIC 9197 e BIC 9241: como os itens verdadeiros têm discriminações diferentes, o 2PL vence nos dois critérios.</p>

<div class="quiz" data-correta="2">
  <p>Por que o EAP existe para quem acerta todos os itens e o EMV não?</p>
  <ol><li>Porque o EAP ignora as respostas</li><li>Porque o EAP combina a verossimilhança com uma priori que "segura" o θ em valores finitos</li><li>Porque o EAP usa mais itens</li></ol>
  <div class="explica">A verossimilhança cresce sem limite, mas multiplicada pela priori N(0,1) a posteriori tem massa finita.</div>
</div>

<div class="sintese"><ul>
<li>Verossimilhança de θ: produto de P<sup>u</sup>Q<sup>1−u</sup>; EMV maximiza; EP = 1/√I.</li>
<li>Padrões todos certos/errados: use EAP ou MAP.</li>
<li>Itens: verossimilhança marginal (integra θ ~ N(0,1)); compare modelos por AIC/BIC.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-7',
      titulo: 'Estimando TRI sem o mirt: lavaan e psych',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>O pacote <code>mirt</code> é o padrão para TRI no R, mas não roda aqui no navegador. Felizmente, vimos (capítulo 7) que a AFC categórica de um fator é um 2PL de ogiva normal: podemos estimar no lavaan ou no psych e <b>converter</b>.</p>

<div class="formula">\[ a=D\,\frac{\lambda}{\sqrt{1-\lambda^{2}}},\qquad b=\frac{\tau}{\lambda},\qquad D=1{,}702 \]</div>
<ul>
<li><b>lavaan</b> (<code>ordered=</code>, WLSMV/DWLS): usa as cargas padronizadas \( \lambda \) e os limiares \( \tau \).</li>
<li><b>psych::irt.fa()</b>: faz a AFE sobre a matriz tetracórica e devolve a discriminação \( \lambda/\sqrt{1-\lambda^2} \) (escala de ogiva normal) e uma "dificuldade" \( \delta=\tau/\sqrt{1-\lambda^{2}} \); o b usual é \( b=\delta/a_{normal} \). Em alguns ambientes (inclusive o webR) a <code>irt.fa</code> falha por usar processamento paralelo; por isso, abaixo, fazemos à mão o que ela faz: tetracórica + AFE de um fator.</li>
<li>Tem ainda o <code>optim</code> que vimos: a verossimilhança marginal "à mão" (didática).</li>
</ul>
<div class="atencao"><p><b>Limites:</b> os dois caminhos acima ajustam o 2PL (ogiva normal). Não estimam o parâmetro c do 3PL. Dados com muito acerto casual pedem <code>mirt</code> no seu computador.</p></div>

<h3>Agora em R</h3>
<p>Dados simulados de um 2PL, estimados de duas formas (lavaan convertido e tetracórica + AFE) e comparados com os valores verdadeiros.</p>
<pre class="r" data-pacotes="lavaan,psych">library(lavaan)
set.seed(8)
k &lt;- 6; a_ver &lt;- c(1.2, 1, 1.5, .9, 1.3, 1.1); b_ver &lt;- seq(-1.2, 1.2, length.out = k); n &lt;- 1500
th &lt;- rnorm(n)
U &lt;- as.data.frame(sapply(1:k, function(j) rbinom(n, 1, plogis(a_ver[j] * (th - b_ver[j])))))
names(U) &lt;- paste0("i", 1:k)
# (1) lavaan: AFC de um fator com itens ordinais
fit &lt;- cfa(paste0("f =~ ", paste(names(U), collapse = " + ")), data = U, ordered = names(U))
l  &lt;- lavInspect(fit, "std")$lambda[, 1]
tau &lt;- subset(parameterEstimates(fit), op == "|")$est
a_lav &lt;- 1.702 * l / sqrt(1 - l^2); b_lav &lt;- tau / l
# (2) o que o psych::irt.fa faz por dentro: matriz tetracórica + AFE de um fator
Rt  &lt;- lavCor(U, ordered = names(U))                      # matriz tetracórica
fa1 &lt;- factanal(covmat = Rt, factors = 1, n.obs = n)      # AFE de um fator
lam &lt;- as.numeric(fa1$loadings)
a_psy &lt;- 1.702 * lam / sqrt(1 - lam^2)                    # discriminação (escala logística)
b_psy &lt;- tau / lam                                        # b = tau / carga (limiares do passo 1)
round(data.frame(a_ver = a_ver, a_lavaan = a_lav, a_psych = a_psy,
                 b_ver = b_ver, b_lavaan = b_lav, b_psych = b_psy), 2)</pre>
<p>Observe: as duas colunas estimadas coincidem entre si (os dois métodos usam a mesma matriz tetracórica) e ficam perto dos valores verdadeiros, por exemplo item 3: a = 1,53 (verdade 1,5), b = −0,20 (verdade −0,24). Como o b depende só do limiar e da carga, ele é recuperado melhor que o a.</p>

<h3>Para rodar no seu computador (mirt)</h3>
<p>No R instalado localmente, o fluxo típico (não executável aqui) é:</p>
<pre>library(mirt)
mod1 &lt;- mirt(itens, 1, itemtype = "2PL")            # unidimensional
coef(mod1, IRTpars = TRUE, simplify = TRUE)         # a, b (c = 0)
M2(mod1, type = "C2")                               # ajuste global (M2/C2, RMSEA, SRMR, CFI)
itemfit(mod1, fit_stats = "S_X2")                   # ajuste item a item
residuals(mod1, type = "Q3")                        # dependência local
plot(mod1, type = "trace"); plot(mod1, type = "info"); plot(mod1, type = "score")
# cinco fatores correlacionados, 2PL, por domínio (itens 1-10, 11-20, ...)
mod5 &lt;- mirt(itens, mirt.model("E = 1-10\nN = 11-20\nA = 21-30\nC = 31-40\nO = 41-50\nCOV = E*N*A*C*O"), itemtype = "2PL")
anova(mod1, mod5)                                   # logLik, AIC, BIC (veja a seção 8-8)</pre>

<div class="quiz" data-correta="1">
  <p>Um item tem λ = 0,8 e τ = −0,4 num ajuste categórico. Qual a dificuldade b?</p>
  <ol><li>−0,5</li><li>−0,32</li><li>0,5</li></ol>
  <div class="explica">b = τ/λ = −0,4/0,8 = −0,5. A discriminação normal é 0,8/0,6 = 1,33.</div>
</div>

<div class="sintese"><ul>
<li>AFC categórica de um fator ⇒ 2PL de ogiva normal: a = D·λ/√(1 − λ²), b = τ/λ.</li>
<li>psych::irt.fa devolve δ e a normal; b = δ/a.</li>
<li>O 3PL e os ajustes M2/S-X2 exigem mirt (instalação local).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-8',
      titulo: 'Pressupostos, ajuste e comparação de modelos',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Ajustar é fácil; saber se o modelo é aceitável é a parte difícil. Os modelos de TRI fazem apostas que podem ser conferidas.</p>

<table>
<tr><th>Pressuposto</th><th>Pergunta</th><th>Como verificar</th></tr>
<tr><td><b>Unidimensionalidade</b></td><td>um só traço explica as respostas?</td><td>AFE/AFC (autovalores, análise paralela, índice S do capítulo 9), ajuste do modelo de um fator</td></tr>
<tr><td><b>Independência local</b></td><td>dado θ, os itens são independentes?</td><td>Q3 de Yen (correlação entre resíduos), estatística LD</td></tr>
<tr><td><b>Monotonicidade</b></td><td>a curva cresce com θ?</td><td>CCI empírica</td></tr>
<tr><td><b>Ajuste do item</b></td><td>a curva observada acompanha a do modelo?</td><td>S-X², infit/outfit (Rasch), gráficos</td></tr>
</table>
<p>Para o ajuste <b>global</b>, o mirt traz \( M_2 \) (e \( C_2 \)) com RMSEA e IC 90%, teste de ajuste próximo (\( H_0:\text{RMSEA}\le0{,}05 \)) e não próximo, SRMR e CFI. Quando há muitos itens, o χ² do "tabelão" de padrões de resposta não tem distribuição χ² (tabela esparsa), e por isso se prefere o \( M_2 \), baseado em momentos de segunda ordem.</p>

<h3>Comparando modelos</h3>
<ul>
<li>Use <b>log-verossimilhança, AIC e BIC</b>. 1PL ⊂ 2PL ⊂ 3PL são aninhados em princípio.</li>
<li>Um <b>teste de razão de verossimilhanças</b> entre o modelo unidimensional e o de cinco fatores correlacionados <i>não deve ser aplicado diretamente</i>: (1) o unidimensional é o caso em que as correlações entre fatores valem 1, <b>no limite do espaço de parâmetros</b>, o que invalida a distribuição χ² da razão; (2) com muitos itens, a verossimilhança é calculada em padrões muito esparsos, e as aproximações assintóticas falham. AIC e BIC não dependem desses testes.</li>
<li>Dicotomizar itens de 5 pontos (1-2 → 0; 3-5 → 1) <b>joga informação fora</b>: parâmetros menos precisos, informação menor e traço medido apenas perto do ponto de corte.</li>
</ul>

<h3>Agora em R: Q3 de Yen</h3>
<p>Simulamos 8 itens, dois dos quais (3 e 4) compartilham um fator específico: dependência local.</p>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
fit_irt &lt;- function(U, nq = 31) {
  U &lt;- as.matrix(U); k &lt;- ncol(U); Q &lt;- seq(-4, 4, length.out = nq); W &lt;- dnorm(Q); W &lt;- W / sum(W)
  tb &lt;- table(apply(U, 1, paste, collapse = ""))
  Up &lt;- matrix(as.integer(do.call(rbind, strsplit(names(tb), ""))), nrow = length(tb)); nj &lt;- as.integer(tb)
  nll &lt;- function(par) {
    a &lt;- exp(par[1:k]); b &lt;- par[(k + 1):(2 * k)]
    P &lt;- sapply(1:k, function(j) 1 / (1 + exp(-a[j] * (Q - b[j]))))
    -sum(nj * log(exp(Up %*% t(log(P)) + (1 - Up) %*% t(log(1 - P))) %*% W))
  }
  o &lt;- optim(rep(0, 2 * k), nll, method = "BFGS")
  list(a = exp(o$par[1:k]), b = o$par[(k + 1):(2 * k)])
}
set.seed(11)
n &lt;- 1500; k &lt;- 8
a &lt;- rep(1.2, k); b &lt;- seq(-1, 1, length.out = k); th &lt;- rnorm(n); e &lt;- rnorm(n)
P &lt;- sapply(1:k, function(j) { eta &lt;- a[j] * (th - b[j]); if (j %in% c(3, 4)) eta &lt;- eta + 2 * e; plogis(eta) })
U &lt;- matrix(rbinom(n * k, 1, P), n)
m &lt;- fit_irt(U)
Q &lt;- seq(-4, 4, length.out = 41); W &lt;- dnorm(Q); W &lt;- W / sum(W)
Pq &lt;- sapply(1:k, function(j) plogis(m$a[j] * (Q - m$b[j])))
eap &lt;- apply(U, 1, function(u) { lg &lt;- as.vector(log(Pq) %*% u + log(1 - Pq) %*% (1 - u))
                                  p &lt;- exp(lg - max(lg)) * W; sum(Q * p) / sum(p) })     # θ por EAP
Ph &lt;- sapply(1:k, function(j) plogis(m$a[j] * (eap - m$b[j])))
Q3 &lt;- cor(U - Ph); diag(Q3) &lt;- NA                                   # correlação entre resíduos
round(Q3, 2)
round(c(media = mean(Q3, na.rm = TRUE), maximo = max(Q3, na.rm = TRUE)), 3)
which(Q3 == max(Q3, na.rm = TRUE), arr.ind = TRUE)[1, ]</pre>
<p>Observe: a maioria dos pares tem Q3 negativo (média −0,10: efeito de estimar θ com os mesmos itens), mas o par (3, 4) se destaca com 0,28, quase 0,4 acima da média. Um critério usual é flagrar pares em que Q3 passe da média em 0,2 (Chen e Thissen, 1997, usam estatística LD; Yen, 1984, definiu o Q3).</p>

<div class="quiz" data-correta="3">
  <p>Por que o teste de razão de verossimilhanças entre o 2PL unidimensional e o 2PL de cinco fatores correlacionados não deve ser aplicado diretamente?</p>
  <ol><li>Porque os modelos têm o mesmo número de parâmetros</li><li>Porque a verossimilhança não existe em TRI</li><li>Porque o caso unidimensional está na fronteira do espaço de parâmetros (correlação 1) e as tabelas são esparsas, de modo que a distribuição χ² não vale</li></ol>
  <div class="explica">Use AIC, BIC e medidas de ajuste global (M2, RMSEA, SRMR).</div>
</div>

<div class="sintese"><ul>
<li>Verifique unidimensionalidade, independência local, monotonicidade e ajuste dos itens.</li>
<li>Ajuste global: M2/C2, RMSEA, SRMR; modelos: logLik, AIC, BIC.</li>
<li>Q3 alto sinaliza dependência local; dicotomizar perde informação.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-9',
      titulo: 'Itens politômicos: o modelo de resposta graduada',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Um item Likert de cinco pontos tem cinco respostas, e não só "certo" ou "errado". Como generalizar a CCI? O modelo de <b>resposta graduada</b> (GRM, Samejima, 1969) faz isso empilhando 2PL.</p>

<div class="ideia"><p><b>Ideia central:</b> para um item com categorias \( 1,\dots,K \), cada limiar \( k \) tem uma curva 2PL: a probabilidade de responder <i>k ou mais</i>,
\[ P^{*}_k(\theta)=\frac{1}{1+e^{-a(\theta-b_k)}},\quad b_1\lt b_2\lt\dots\lt b_{K-1}. \]
A probabilidade da categoria \( k \) é a diferença: \( P_k(\theta)=P^{*}_{k-1}(\theta)-P^{*}_{k}(\theta) \), com \( P^{*}_0=1 \) e \( P^{*}_K=0 \).</p></div>

<ul>
<li>Um parâmetro \( a \) por item (discriminação) e \( K-1 \) <b>dificuldades de limiar</b> \( b_k \) (o θ em que há 50% de chance de ir além da categoria \( k \)).</li>
<li>É a versão em TRI do modelo categórico do capítulo 7: \( b_k=\tau_k/\lambda \) e \( a=D\lambda/\sqrt{1-\lambda^2} \).</li>
<li>Outros modelos: crédito parcial generalizado (GPCM), escala de avaliação, resposta nominal.</li>
<li>A informação do item politômico é soma das informações das categorias; cobre uma faixa de θ maior que a de um item dicotômico.</li>
</ul>

<div class="exemplo"><h4>Um item de cinco categorias</h4>
<p>\( a=1{,}5 \) e limiares \( b=(-1{,}5;\,-0{,}3;\,0{,}9;\,2) \). Em θ = −2, a categoria 1 tem probabilidade 0,68; em θ = 0, a mais provável é a 3 (0,41); em θ = 2, a categoria 5 tem 0,50. As curvas das categorias intermediárias têm forma de sino; as extremas, de S.</p></div>

<h3>Agora em R</h3>
<pre class="r">Pstar &lt;- function(th, a, b) 1 / (1 + exp(-a * (th - b)))      # P de ir além de um limiar
a &lt;- 1.5; bk &lt;- c(-1.5, -.3, .9, 2)                               # 4 limiares = 5 categorias
th &lt;- seq(-4, 4, by = .05)
Pk &lt;- cbind(1, sapply(bk, function(x) Pstar(th, a, x)), 0)         # P*0 = 1, P*1..4, P*5 = 0
pc &lt;- Pk[, -ncol(Pk)] - Pk[, -1]                                   # probabilidade de cada categoria
matplot(th, pc, type = "l", lty = 1, lwd = 2, col = 1:5, xlab = "theta",
        ylab = "P(categoria | theta)", main = "Resposta graduada: 5 categorias")
legend("right", paste("categoria", 1:5), col = 1:5, lty = 1, lwd = 2, bty = "n")
th0 &lt;- c(-2, 0, 2)
P0 &lt;- cbind(1, sapply(bk, function(x) Pstar(th0, a, x)), 0)
round(P0[, -ncol(P0)] - P0[, -1], 3)                               # linhas: θ = -2, 0, 2
round(rowSums(pc)[1:3], 3)                                         # soma 1 em cada θ</pre>
<p>Observe: no gráfico, a categoria 1 domina à esquerda e a 5 à direita. A tabela dá as probabilidades citadas no exemplo (0,679 e 0,405 e 0,500). As probabilidades somam 1 em todo θ.</p>

<div class="quiz" data-correta="2">
  <p>No GRM, um item com 5 categorias tem quantos parâmetros?</p>
  <ol><li>5</li><li>5 (uma discriminação e quatro limiares)</li><li>10</li></ol>
  <div class="explica">Um a e K − 1 = 4 limiares b<sub>k</sub>.</div>
</div>

<div class="sintese"><ul>
<li>GRM: P*<sub>k</sub> em formato 2PL; P<sub>k</sub> = P*<sub>k−1</sub> − P*<sub>k</sub>.</li>
<li>Parâmetros: a e K − 1 limiares crescentes.</li>
<li>É a TRI do modelo fatorial categórico: b<sub>k</sub> = τ<sub>k</sub>/λ.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-10',
      titulo: 'Lendo criticamente explicações populares da TRI',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<p>Guias de provas de larga escala (como o do ENEM) explicam a TRI ao público. Quando um material "explica" a nota e desenha curvas, vale a pena checar se bate com o que você aprendeu. Aqui vai uma lista de verificação (não analiso figuras específicas: use-a nas que o professor indicar).</p>

<table>
<tr><th>Afirmação ou figura</th><th>O que verificar</th></tr>
<tr><td>Curva do item com ordenadas acima de 1 ou abaixo de 0</td><td>probabilidades ficam em [0, 1]</td></tr>
<tr><td>Curva que não cresce com θ, ou em escada reta</td><td>a CCI logística é uma ogiva suave e monotônica</td></tr>
<tr><td>"A dificuldade é o percentual de acertos"</td><td>b é um ponto do eixo θ, onde P = 0,5 (2PL) ou (1 + c)/2 (3PL)</td></tr>
<tr><td>"Quem acerta mais itens tem sempre a maior nota"</td><td>com 2PL/3PL e estimação por padrão de resposta, os itens pesam diferente; com Rasch, o escore bruto é suficiente</td></tr>
<tr><td>"Acertar um item difícil sempre vale mais"</td><td>depende de a e do conjunto de respostas: uma discriminação baixa dá pouca informação</td></tr>
<tr><td>"Chutar não tem efeito"</td><td>no 3PL, c existe e reduz a informação; padrões incoerentes (acertar difíceis e errar fáceis) são lidos como chute</td></tr>
<tr><td>"A escala vai de 0 a 1000" ou "a média é 500"</td><td>θ é uma escala arbitrária (z); a nota é uma transformação linear, por exemplo 500 + 100θ; a escala é definida pela amostra de referência</td></tr>
<tr><td>Dois alunos com a mesma nota têm o mesmo número de acertos</td><td>não necessariamente: o mesmo θ̂ pode vir de padrões diferentes</td></tr>
<tr><td>Mesma proporção de acerto = mesma dificuldade em provas diferentes</td><td>só se as amostras e os testes forem ligados (equalizados)</td></tr>
<tr><td>Precisão igual em toda a escala</td><td>o EP muda com θ; é maior nas caudas</td></tr>
</table>

<h3>Agora em R</h3>
<p>Um exemplo concreto de "mesmo escore, notas diferentes": dois padrões com 3 acertos em 6 itens, com 3PL.</p>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
a &lt;- c(1.8, 1.5, 1.2, 1, 0.8, 0.6); b &lt;- c(-1.5, -0.8, -0.2, 0.4, 1, 1.6); c &lt;- rep(.2, 6)
logv &lt;- function(th, u) sum(u * log(p3(th, a, b, c)) + (1 - u) * log(1 - p3(th, a, b, c)))
eap &lt;- function(u) { Q &lt;- seq(-4, 4, length.out = 161); post &lt;- sapply(Q, function(t) exp(logv(t, u))) * dnorm(Q)
                    sum(Q * post) / sum(post) }
coerente   &lt;- c(1, 1, 1, 0, 0, 0)     # acertou os três mais fáceis
incoerente &lt;- c(0, 0, 0, 1, 1, 1)     # acertou os três mais difíceis (e errou os fáceis)
round(c(coerente = eap(coerente), incoerente = eap(incoerente)), 2)</pre>
<p>Observe: com 3 acertos nos dois casos, o θ̂ (EAP) é −0,04 para quem acertou os itens fáceis e −1,21 para quem acertou os difíceis e errou os fáceis. Os itens fáceis têm discriminação alta, então errá-los pesa muito: o padrão "incoerente" é fortemente penalizado. Já o valor de cada acerto depende de a, b e c: não existe regra universal do tipo "acertar difíceis vale mais".</p>

<div class="quiz" data-correta="1">
  <p>Qual afirmação sobre a TRI é <b>incorreta</b>?</p>
  <ol><li>"A dificuldade do item é a porcentagem de pessoas que o acertam, em qualquer amostra"</li><li>"A nota é uma transformação linear de θ̂"</li><li>"A precisão da nota varia ao longo da escala"</li></ol>
  <div class="explica">A porcentagem de acertos (p) é um parâmetro da TCT e depende da amostra; b é um ponto da escala θ.</div>
</div>

<div class="sintese"><ul>
<li>Confira se curvas e textos respeitam: P em [0, 1], b na escala θ, c existe no 3PL.</li>
<li>A nota é uma transformação linear arbitrária de θ̂.</li>
<li>Mesmo escore bruto pode gerar notas diferentes, conforme os parâmetros dos itens acertados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-11',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Item 2PL com a = 1,2 e b = −0,5. Qual a probabilidade de acerto de quem tem θ = 0?</p>
  <details><summary>Dica</summary><p>P = 1/(1 + e<sup>−a(θ−b)</sup>).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>a(θ − b) = 1,2 × 0,5 = 0,6. P = 1/(1 + e<sup>−0,6</sup>) = 1/(1 + 0,549) = 0,646.</p>
    <p><b>Resposta:</b> P ≈ 0,65.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Um item 3PL tem a = 1,0, b = 0 e c = 0,25. Quanto vale P(θ = b)? E o limite quando θ → −∞?</p>
  <details><summary>Dica</summary><p>Em θ = b, a parte logística vale 1/2.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>P(b) = c + (1 − c)/2 = 0,25 + 0,375 = 0,625. Quando θ → −∞, a parte logística → 0 e P → c.</p>
    <p><b>Resposta:</b> 0,625 e 0,25.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>3.</b> Em três itens 2PL com b = 0 e a = 1, 1,5 e 2, calcule a informação do teste e o erro-padrão em θ = 0.</p>
  <details><summary>Dica</summary><p>Em θ = b, I = a²/4 para cada item.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>I = (1 + 2,25 + 4)/4 = 1,8125. EP = 1/√1,8125 = 0,743.</p>
    <p><b>Resposta:</b> I = 1,81 e EP = 0,74.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Ordene os itens por dificuldade e por discriminação: X (a = 0,7; b = 1,2), Y (a = 1,9; b = −0,4), Z (a = 1,1; b = 0,3), W (a = 1,4; b = −1,6). Qual é o mais informativo em θ = −1?</p>
  <details><summary>Dica</summary><p>Dificuldade pelo b; discriminação pelo a; informação (2PL): a²PQ.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Dificuldade (do mais fácil): W (−1,6) &lt; Y (−0,4) &lt; Z (0,3) &lt; X (1,2). Discriminação (do maior): Y &gt; W &gt; Z &gt; X.</p>
    <p>Em θ = −1: Y: a(θ − b) = 1,9 × (−0,6) = −1,14; P = 1/(1 + e<sup>1,14</sup>) = 0,243; I = 3,61 × 0,243 × 0,757 = 0,664. W: a(θ−b) = 1,4 × 0,6 = 0,84; P = 0,698; I = 1,96 × 0,698 × 0,302 = 0,413. Z: a(θ−b) = 1,1 × (−1,3) = −1,43; P = 0,193; I = 1,21 × 0,193 × 0,807 = 0,188. X: I ≈ 0,07.</p>
    <p><b>Resposta:</b> o mais informativo em θ = −1 é Y (I ≈ 0,66), mesmo não sendo o mais fácil, graças à alta discriminação.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Um diagrama de item de "boa qualidade" (30 itens de 4 alternativas, 200 respondentes) mostra, no grupo de escore mais baixo, 5% de acertos na alternativa correta, e a soma das proporções das quatro alternativas é 1,10 nesse grupo. O que está errado?</p>
  <details><summary>Dica</summary><p>As proporções das alternativas devem somar 1. E o piso da curva?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(1) A soma 1,10 é impossível: as proporções de alternativas num grupo somam 1 (se houver omissões, a soma com a categoria "branco" deve dar 1). (2) Um piso de 5% com 4 alternativas fica abaixo do chute (0,25); pode acontecer se um distrator for atraente para quem sabe pouco, mas então a curva do item não é uma boa CCI crescente a partir do piso e merece revisão do item. (3) Com 200 pessoas em, por exemplo, 5 grupos (~40 cada), uma diferença assim pode ser ruído (EP ≈ 0,07).</p>
    <p><b>Resposta:</b> o diagrama tem erro de soma e um piso suspeito para um item "bom".</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Para um item 3PL com a = 1, b = 0 e c = 0,25, calcule o θ de máxima informação e a informação máxima.</p>
  <details><summary>Dica</summary><p>θ<sub>max</sub> = b + (1/a) ln[(1 + √(1 + 8c))/2]; I<sub>max</sub> = a²/(8(1 − c)²) · [1 − 20c − 8c² + (1 + 8c)<sup>3/2</sup>].</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1 + 8c = 3; √3 = 1,732; θ<sub>max</sub> = ln(1,366) = 0,312. 1 − 5 − 0,5 + 3<sup>1,5</sup> = −4,5 + 5,196 = 0,696; a²/(8 × 0,5625) = 0,2222; I<sub>max</sub> = 0,2222 × 0,696 = 0,155.</p>
    <p><b>Resposta:</b> θ<sub>max</sub> ≈ 0,31 (acima de b) e I<sub>max</sub> ≈ 0,155 (um 2PL equivalente daria 0,25).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Um aluno acertou todos os itens de uma prova de 10 itens. Por que o EMV de θ é problemático e o que se faz?</p>
  <details><summary>Dica</summary><p>A verossimilhança é crescente em θ.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Com todas as respostas certas, \( L(\theta)=\prod P_i(\theta) \) cresce e se aproxima de 1 quando θ → ∞: não há máximo finito.</p>
    <p><b>Resposta:</b> usa-se EAP ou MAP (priori N(0,1)), que dão valores finitos, ou se limita θ a um intervalo (por exemplo ±4).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>8.</b> No GRM de um item com a = 1,2 e limiares b = (−1; 0,5; 1,5), calcule em θ = 1 as probabilidades das quatro categorias e o escore esperado (categorias 1 a 4).</p>
  <details><summary>Dica</summary><p>P*<sub>k</sub> = 1/(1 + exp(−a(θ − b<sub>k</sub>))); P<sub>k</sub> = P*<sub>k−1</sub> − P*<sub>k</sub>.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r">Pstar &lt;- function(th, a, b) 1 / (1 + exp(-a * (th - b)))
a &lt;- 1.2; bk &lt;- c(-1, .5, 1.5); th &lt;- 1
Ps &lt;- c(1, Pstar(th, a, bk), 0)             # P*0 = 1, P*1, P*2, P*3, P*4 = 0
pk &lt;- Ps[-length(Ps)] - Ps[-1]              # probabilidade de cada categoria
round(pk, 3)
sum(pk)                                     # confere: soma 1
sum(pk * 1:4)                               # escore esperado</pre>
    <p><b>Resposta:</b> P = (0,083; 0,271; 0,291; 0,354); a categoria mais provável é a 4 e o escore esperado é 2,92.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Compare a TCT e a TRI: simule 1500 pessoas e 10 itens 2PL com a e b variados; calcule a proporção de acertos p e a correlação ponto-bisserial item-resto, e correlacione com b e a estimados.</p>
  <details><summary>Dica</summary><p>Use a função fit_irt da seção 8-6 (copie-a) e cor().</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Esperamos: p muito negativamente correlacionado com b (dificuldade), e r item-resto positivamente correlacionado com a (discriminação), mas com uma relação imperfeita porque a TCT mistura dificuldade e discriminação.</p>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
fit_irt &lt;- function(U, nq = 31) {
  U &lt;- as.matrix(U); k &lt;- ncol(U); Q &lt;- seq(-4, 4, length.out = nq); W &lt;- dnorm(Q); W &lt;- W / sum(W)
  tb &lt;- table(apply(U, 1, paste, collapse = ""))
  Up &lt;- matrix(as.integer(do.call(rbind, strsplit(names(tb), ""))), nrow = length(tb)); nj &lt;- as.integer(tb)
  nll &lt;- function(par) {
    a &lt;- exp(par[1:k]); b &lt;- par[(k + 1):(2 * k)]
    P &lt;- sapply(1:k, function(j) 1 / (1 + exp(-a[j] * (Q - b[j]))))
    -sum(nj * log(exp(Up %*% t(log(P)) + (1 - Up) %*% t(log(1 - P))) %*% W))
  }
  o &lt;- optim(rep(0, 2 * k), nll, method = "BFGS")
  list(a = exp(o$par[1:k]), b = o$par[(k + 1):(2 * k)])
}
set.seed(2025)
k &lt;- 10; n &lt;- 1500
a &lt;- runif(k, .6, 2); b &lt;- seq(-1.8, 1.8, length.out = k); th &lt;- rnorm(n)
U &lt;- sapply(1:k, function(j) rbinom(n, 1, p3(th, a[j], b[j])))
m &lt;- fit_irt(U)
p &lt;- colMeans(U)                                          # TCT: dificuldade
rit &lt;- sapply(1:k, function(j) cor(U[, j], rowSums(U[, -j])))   # TCT: correlação item-resto
round(c(cor_p_b = cor(p, m$b), cor_rit_a = cor(rit, m$a), cor_p_rit = cor(p, rit)), 2)
round(cbind(p, b_est = m$b, rit, a_est = m$a), 2)</pre>
    <p><b>Resposta:</b> cor(p, b) = −1,00 (a dificuldade clássica é praticamente uma transformação monótona de b); cor(r item-resto, a) = 0,58 e cor(p, r item-resto) = −0,13. O r item-resto acompanha a só em parte, porque também depende da dificuldade (itens muito fáceis ou difíceis têm r menor). A TRI separa a e b.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Para um teste de 20 itens 3PL (c = 0,2), em que faixa de θ o erro-padrão é menor que 0,5 (informação &gt; 4)?</p>
  <details><summary>Dica</summary><p>Calcule I(θ) em uma grade fina e filtre.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r">p3 &lt;- function(th, a, b, c = 0) c + (1 - c) / (1 + exp(-a * (th - b)))
info3 &lt;- function(th, a, b, c = 0) { P &lt;- p3(th, a, b, c); a^2 * ((P - c) / (1 - c))^2 * (1 - P) / P }
set.seed(10)
k &lt;- 20; a &lt;- runif(k, .8, 2); b &lt;- rnorm(k, 0, 1); c &lt;- rep(.2, k)
tt &lt;- seq(-4, 4, by = .05)
It &lt;- sapply(tt, function(t) sum(info3(t, a, b, c)))
EP &lt;- 1 / sqrt(It)
range(tt[EP &lt; .5])                  # faixa em que EP &lt; 0,5
round(c(max_info = max(It), theta_do_pico = tt[which.max(It)]), 2)</pre>
    <p><b>Resposta:</b> EP &lt; 0,5 só entre θ ≈ −0,05 e 0,35; o pico de informação é 4,05 em θ = 0,15. Com c = 0,2 e discriminações moderadas, 20 itens dão precisão alta apenas numa faixa estreita: para medir bem uma faixa ampla, são necessários mais itens ou itens espalhados.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '8-12',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1457157',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>TCT × TRI</td><td>p e escore dependem da amostra; TRI modela P(resposta | θ)</td><td>—</td></tr>
<tr><td>CCI</td><td>\( P(\theta)=c+(1-c)/(1+e^{-a(\theta-b)}) \)</td><td><code>p3()</code></td></tr>
<tr><td>Parâmetros</td><td>b dificuldade; a discriminação; c acerto ao acaso; P(b) = (1 + c)/2</td><td>—</td></tr>
<tr><td>Informação</td><td>\( I=a^2\frac{(P-c)^2}{(1-c)^2}\frac{Q}{P} \); 2PL: máx a²/4 em b</td><td><code>info3()</code></td></tr>
<tr><td>Teste e EP</td><td>I teste = soma; EP = 1/√I</td><td><code>1/sqrt(sum(info3(...)))</code></td></tr>
<tr><td>Estimação</td><td>EMV/EAP de θ; verossimilhança marginal dos itens</td><td><code>optim</code>, <code>optimize</code></td></tr>
<tr><td>Sem mirt</td><td>a = D·λ/√(1 − λ²); b = τ/λ</td><td><code>cfa(ordered=)</code>, <code>psych::irt.fa</code></td></tr>
<tr><td>Ajuste</td><td>unidimensionalidade, independência local (Q3), M2, AIC/BIC</td><td><code>cor(U - P)</code></td></tr>
<tr><td>GRM</td><td>P<sub>k</sub> = P*<sub>k−1</sub> − P*<sub>k</sub>; a e K − 1 limiares</td><td><code>matplot</code></td></tr>
</table>
<p>Referências: Embretson e Reise (2000), <i>Item Response Theory for Psychologists</i>; Samejima (1969), <i>Psychometrika Monograph</i> 17; Pasquali (2018), <i>TRI: Teoria de Resposta ao Item</i>; Yen (1984), <i>Applied Psychological Measurement</i> 8(2).</p>
`,
    },
  ],
});
