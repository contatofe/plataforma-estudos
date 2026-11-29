registrarCapitulo('evolucao-social', {
  n: 1,
  titulo: 'Para que servem modelos em biologia',
  objetivos: [
    'Dizer o que é um modelo, para que ele serve e por que ele precisa omitir coisas',
    'Distinguir solução analítica, simulação numérica e simulação por agentes, e saber quando usar cada uma',
    'Entender por que regras simples podem gerar resultados complexos e por que seleção cumulativa não é acaso',
    'Ver uma seleção natural mínima funcionando em simulação e apresentar o jogo Falcão e Pomba',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '1-1',
      titulo: 'O que é um modelo e para que ele serve',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Você abre o mapa do metrô de uma cidade grande. Ele não tem as curvas reais dos trilhos, nem a distância certa entre as estações, nem o desenho das ruas. Mesmo assim, é exatamente o que você precisa para saber onde fazer a baldeação. O mapa funciona <i>porque</i> omite quase tudo.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>modelo</b> é uma descrição abstrata e simplificada de uma parte do mundo, feita para responder a uma pergunta. Ele não é uma cópia da realidade. É uma representação conveniente das coisas que importam para aquela pergunta.</p></div>

<h3>Para que serve</h3>
<p>Em biologia, como em qualquer ciência, queremos entender como a natureza funciona. Os caminhos clássicos são observar, experimentar, formular hipóteses e construir teorias formais. Os modelos matemáticos entram na parte da <b>teoria formal</b>, e fazem três coisas que a intuição sozinha faz mal:</p>
<ul>
<li><b>Explicitar premissas.</b> Para escrever uma equação, você precisa dizer o que está supondo.</li>
<li><b>Deduzir consequências.</b> Dadas as premissas, a matemática diz o que obrigatoriamente decorre delas, mesmo quando o resultado surpreende.</li>
<li><b>Gerar previsões testáveis.</b> Se a previsão falha, aprendemos que alguma premissa estava errada.</li>
</ul>

<h3>O "mundo real" já é um modelo</h3>
<p>Mesmo sem equações, nunca acessamos a realidade diretamente: percebemos através dos sentidos e dos instrumentos, e interpretamos por meio de esquemas mentais. Nesse sentido, a realidade que conhecemos é sempre "virtual", construída. A física nasceu como estudo da filosofia natural, descrevendo o universo em termos de relações matemáticas entre quantidades observáveis (leis, partículas fundamentais). Tudo pode, em princípio, ser descrito pela matemática, e tudo depende de modelos, porque só conhecemos o mundo físico por meio deles. Modelos também descrevem <i>ideias</i>, não só coisas: são idealizações que mantêm somente o relevante.</p>

<h3>Por que precisamos deles: os limites da nossa cabeça</h3>
<p>O cérebro humano é ótimo em muitas coisas, mas é limitado para raciocinar sobre sistemas com muitas partes que interagem. De modo aproximado, só percebemos de imediato quantidades até umas 4 ou 5 unidades, só visualizamos algumas variáveis ao mesmo tempo e só consideramos uns 7 ou 8 fatos para decidir. (Esses números são ordens de grandeza da psicologia cognitiva, não valores exatos.) Uma população evoluindo tem milhares de indivíduos, gerações sucessivas e interações cruzadas. Sem uma ferramenta formal, o raciocínio falha em silêncio.</p>

<figure class="diagrama">
<svg viewBox="0 0 560 190" width="560" style="max-width:100%">
  <rect x="10" y="20" width="110" height="50" rx="8" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <text x="65" y="42" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Mundo real</text>
  <text x="65" y="58" text-anchor="middle" style="fill:var(--muted);font-size:11px">fenômeno complexo</text>
  <rect x="165" y="20" width="110" height="50" rx="8" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <text x="220" y="42" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Premissas</text>
  <text x="220" y="58" text-anchor="middle" style="fill:var(--muted);font-size:11px">o que mantenho e o que omito</text>
  <rect x="320" y="20" width="110" height="50" rx="8" style="fill:none;stroke:var(--c3);stroke-width:2"/>
  <text x="375" y="42" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Modelo</text>
  <text x="375" y="58" text-anchor="middle" style="fill:var(--muted);font-size:11px">equações ou regras</text>
  <rect x="320" y="120" width="110" height="50" rx="8" style="fill:none;stroke:var(--c4);stroke-width:2"/>
  <text x="375" y="142" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Previsões</text>
  <text x="375" y="158" text-anchor="middle" style="fill:var(--muted);font-size:11px">dedução ou simulação</text>
  <rect x="10" y="120" width="110" height="50" rx="8" style="fill:none;stroke:var(--c5);stroke-width:2"/>
  <text x="65" y="142" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Observação</text>
  <text x="65" y="158" text-anchor="middle" style="fill:var(--muted);font-size:11px">dados e experimentos</text>
  <path d="M122 45 H163 M277 45 H318 M375 72 V118 M322 145 H122 M65 118 V72" style="fill:none;stroke:currentColor;stroke-width:1.6"/>
  <path d="M158 40 L164 45 L158 50 M313 40 L319 45 L313 50 M370 112 L375 118 L380 112 M128 140 L122 145 L128 150 M60 78 L65 72 L70 78" style="fill:none;stroke:currentColor;stroke-width:1.6"/>
  <text x="220" y="145" text-anchor="middle" style="fill:var(--muted);font-size:11px">compara; se não bate,</text>
  <text x="220" y="160" text-anchor="middle" style="fill:var(--muted);font-size:11px">revê as premissas</text>
</svg>
<figcaption>O ciclo da modelagem. A comparação com a observação fecha o laço e é o que mantém o modelo honesto.</figcaption>
</figure>

<div class="exemplo"><h4>Três modelos, três perguntas</h4>
<p><b>Mapa do metrô:</b> "como vou de A a B?". Omite geometria, mantém conexões.<br>
<b>Lei da queda livre:</b> "quanto tempo um objeto leva para cair?". Omite o ar e a forma do objeto.<br>
<b>Modelo de contágio:</b> "como uma doença se espalha?". Omite quem são as pessoas, mantém só quantas estão infectadas.<br>
Repare: cada modelo só vale para a pergunta para a qual foi construído.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> "o modelo é irreal, logo é inútil" é um erro de raciocínio. Todo modelo é irreal, no sentido de que simplifica. A pergunta certa é: <i>o que ele omitiu importa para a minha pergunta?</i></p></div>

<div class="quiz" data-correta="2">
  <p>Qual descrição está mais de acordo com a ideia de modelo desta seção?</p>
  <ol><li>Uma réplica detalhada do sistema real, que inclui todas as variáveis conhecidas</li><li>Uma representação simplificada, que mantém o que é relevante para uma pergunta e omite o resto</li><li>Uma equação que se ajusta aos dados, qualquer que seja ela</li></ol>
  <div class="explica">Modelos são úteis justamente por omitirem detalhes irrelevantes. Uma réplica completa seria tão difícil de entender quanto o próprio sistema, e ajustar uma equação a dados sem premissas não é modelar, é só descrever.</div>
</div>

<div class="sintese"><ul>
<li>Modelo: descrição abstrata e simplificada, feita para uma pergunta específica.</li>
<li>Serve para explicitar premissas, deduzir consequências e gerar previsões testáveis.</li>
<li>Omitir detalhes é uma qualidade do modelo, não um defeito; o que importa é omitir o que não interessa.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-2',
      titulo: 'Resolvendo modelos: analítica, numérica e por agentes',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Você tem um modelo escrito. E agora? "Resolver" um modelo quer dizer descobrir o que ele prevê. Há três caminhos, e eles respondem a perguntas diferentes.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>solução analítica</b> entrega uma fórmula; a <b>simulação numérica</b> calcula os números passo a passo; a <b>simulação por agentes</b> imita indivíduos, um a um. Não há "a melhor": cada uma enxerga algo que as outras escondem.</p></div>

<h3>Um exemplo: uma epidemia simples</h3>
<p>Seja \( y(t) \) a fração de uma população infectada no tempo \( t \), e \( 1-y \) a fração suscetível. Suponha que cada contato entre um infectado e um suscetível infecta o suscetível a uma taxa \( \beta \), e que as pessoas se misturam por igual (premissa chamada de <b>mistura homogênea</b>). Então a velocidade de crescimento é proporcional ao número de encontros possíveis:</p>
<div class="formula">\[ \frac{dy}{dt}=\beta\,y\,(1-y),\qquad y(0)=y_0 \]</div>

<h3>Caminho 1: solução analítica</h3>
<p>Aqui dá para resolver com papel e lápis (separação de variáveis e frações parciais). O resultado é uma <b>fórmula fechada</b>, a curva logística:</p>
<div class="formula">\[ y(t)=\frac{1}{1+\dfrac{1-y_0}{y_0}\,e^{-\beta t}} \]</div>
<p>A fórmula mostra de uma vez o que acontece para <i>qualquer</i> \( \beta \) e \( y_0 \): a doença sempre toma a população toda, e quanto menor \( y_0 \), mais tempo ela fica "invisível" no começo. Mexa nos parâmetros:</p>

<div class="viz" data-viz="funcao" data-params='{"expr":"1/(1+((1-y0)/y0)*exp(-b*x))","params":{"b":[0.1,2,0.05,0.8],"y0":[0.001,0.5,0.001,0.01]},"x":[0,30],"y":[0,1],"xl":"tempo t","yl":"fração infectada y(t)","rotulos":["solução analítica"],"titulo":"Solução analítica do contágio logístico"}'></div>

<h3>Caminho 2: simulação numérica</h3>
<p>Quando a equação não tem solução fechada (a maioria dos casos reais), o computador avança no tempo em passos pequenos \( \Delta t \). O método mais simples é o de <b>Euler</b>: se sei \( y \) agora e sei a velocidade \( dy/dt \), o valor um passo depois é aproximadamente</p>
<div class="formula">\[ y(t+\Delta t)\approx y(t)+\Delta t\cdot \beta\,y(t)\,\bigl(1-y(t)\bigr) \]</div>
<p>O resultado é uma tabela de números, não uma fórmula. Para entender o efeito de outro \( \beta \), você precisa rodar de novo. Em troca, funciona para qualquer equação. O visual a seguir resolve a mesma equação por um método numérico mais refinado (Runge-Kutta de quarta ordem) e deve coincidir com a curva acima:</p>

<div class="viz" data-viz="edo" data-params='{"eqs":{"y":"b*y*(1-y)"},"params":{"b":[0.1,2,0.05,0.8]},"inicial":{"y":[0.001,0.5,0.001,0.01]},"t":[0,30],"y":[0,1],"titulo":"Mesma equação, resolvida numericamente"}'></div>

<h3>Caminho 3: simulação por agentes</h3>
<p>Na <b>simulação por agentes</b> (<i>agent-based</i>), o computador cria indivíduos de verdade, com posição, regras de comportamento e acaso, e deixa-os interagir. O resultado de cada execução é uma história única, que varia a cada rodada. Aparecem detalhes que as equações ignoram: população finita, acaso, vizinhança. O custo é que é mais lento e mais difícil de interpretar (você precisa de muitas repetições para ver o padrão).</p>

<table>
<tr><th></th><th>Analítica</th><th>Numérica</th><th>Por agentes</th></tr>
<tr><td>Resposta</td><td>fórmula</td><td>tabela de números</td><td>histórias individuais</td></tr>
<tr><td>População</td><td>infinita (proporções)</td><td>infinita (proporções)</td><td>finita, com indivíduos</td></tr>
<tr><td>Mostra a trajetória?</td><td>sim, se há fórmula para ela</td><td>sim</td><td>sim, com variação</td></tr>
<tr><td>Funciona sempre?</td><td>só em modelos simples</td><td>quase sempre</td><td>sempre, mas custa caro</td></tr>
<tr><td>Dá a "razão" do resultado?</td><td>sim, está nos símbolos</td><td>não diretamente</td><td>não diretamente</td></tr>
</table>

<h3>Agora em R: Euler contra a fórmula</h3>
<p>O código resolve o contágio por Euler com dois tamanhos de passo e compara com a solução analítica. Observe como o passo grande erra bastante e o passo pequeno quase não se distingue da curva exata. Isso é o preço da aproximação numérica.</p>

<pre class="r"># parâmetros do modelo
beta <- 0.8; y0 <- 0.01
# solução analítica: uma fórmula que podemos avaliar em qualquer t
analitica <- function(t) 1/(1 + ((1 - y0)/y0) * exp(-beta * t))
# Euler: avança dt por vez usando a velocidade no ponto atual
euler <- function(dt, tmax = 15) {
  t <- seq(0, tmax, by = dt)
  y <- numeric(length(t)); y[1] <- y0
  for (i in 2:length(t)) y[i] <- y[i-1] + dt * beta * y[i-1] * (1 - y[i-1])
  data.frame(t = t, y = y)
}
grosso <- euler(1)       # passo grande
fino   <- euler(0.05)    # passo pequeno
curve(analitica(x), 0, 15, lwd = 3, xlab = "tempo", ylab = "proporção de infectados")
lines(grosso, col = "red", type = "b", pch = 16)    # pontos vermelhos: Euler com dt = 1
lines(fino, col = "blue", lwd = 2, lty = 2)         # tracejado azul: Euler com dt = 0,05
# erro máximo de cada versão em relação à fórmula exata
max(abs(grosso$y - analitica(grosso$t)))
max(abs(fino$y - analitica(fino$t)))</pre>
<p>O erro máximo do passo grande é de cerca de 0,28 (quase 30% da escala do gráfico), contra cerca de 0,016 do passo fino.</p>

<div class="quiz" data-correta="3">
  <p>Você tem um modelo com 12 equações acopladas e sem solução fechada. Qual caminho é o mais direto para ver como a população evolui no tempo?</p>
  <ol><li>Solução analítica</li><li>Esperar que alguém encontre uma fórmula</li><li>Simulação numérica (ou por agentes)</li></ol>
  <div class="explica">Sem fórmula fechada, o computador integra a trajetória passo a passo. A solução analítica é a mais informativa quando existe, mas só existe em modelos relativamente simples.</div>
</div>

<div class="sintese"><ul>
<li>Resolver um modelo é descobrir o que ele prevê. Há três caminhos: analítico, numérico e por agentes.</li>
<li>A fórmula analítica mostra o porquê para qualquer valor dos parâmetros, mas só existe em modelos simples.</li>
<li>Simulações funcionam quase sempre, mas dão um caso de cada vez e carregam erro de aproximação (numérica) ou acaso (agentes).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-3',
      titulo: 'Modelos complexos ou simples? A virtude da parcimônia',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Quanto mais detalhes um modelo tiver, melhor ele será? Intuitivamente parece que sim. Na prática, quase sempre é o contrário: modelos enormes são difíceis de entender, de testar e, o mais traiçoeiro, ajustam o passado melhor do que preveem o futuro.</p>

<div class="ideia"><p><b>Ideia central:</b> <b>parcimônia</b> é preferir o modelo mais simples que ainda explica o que interessa. Cada parâmetro e cada detalhe extra tem que se justificar. Um modelo simples pode ser surpreendentemente poderoso.</p></div>

<h3>Um modelo simples que surpreende: o salto dos animais</h3>
<p>Uma pulga salta uns 20 cm. Um humano, uns 50 cm. Um gafanhoto, uns 30 cm (valores aproximados da literatura clássica). Um animal um milhão de vezes mais pesado salta aproximadamente a mesma altura, na mesma ordem de grandeza. Por quê? Um modelo de poucas linhas já responde.</p>
<p>Simplificação consciente: o animal converte a energia dos músculos em altura de salto. A energia disponível é proporcional à massa muscular, e a massa muscular é proporcional à massa corporal \( m \). Então \( E = e\,m \), onde \( e \) é a energia por unidade de massa muscular (aproximadamente igual entre espécies). Ao saltar, a energia vira energia potencial: \( m\,g\,h = e\,m \). A massa se cancela:</p>
<div class="formula">\[ h=\frac{e}{g} \]</div>
<p>A previsão é que a altura do salto <b>não depende do tamanho do animal</b>. O modelo é grosseiro (ignora resistência do ar, estrutura óssea, tempo de contração), mas explica por que os saltos de animais tão diferentes ficam todos na mesma faixa. Esse é o tipo de resultado que um modelo simples entrega e que uma simulação gigantesca teria escondido sob milhares de detalhes.</p>

<div class="atencao"><p><b>Simplificação:</b> assumimos energia muscular proporcional à massa e a mesma energia por unidade de massa em todas as espécies. As escalas reais variam, e o modelo prevê só a ordem de grandeza.</p></div>

<h3>O custo da complexidade: ajustar bem, prever mal</h3>
<p>Quando adicionamos parâmetros a um modelo, o ajuste aos dados já medidos só melhora (no pior caso, fica igual). Mas o ajuste a dados <i>novos</i> melhora até um ponto e depois piora: o modelo passou a decorar o acaso da amostra, em vez de aprender o padrão. Isso se chama <b>sobreajuste</b> (<i>overfitting</i>). O gráfico abaixo é um esquema (não são dados reais):</p>

<div class="viz" data-viz="funcao" data-params='{"expr":["3*exp(-0.5*x)+0.5","3*exp(-0.5*x)+0.5+0.06*x*x"],"x":[0,12],"y":[0,5],"xl":"complexidade do modelo (nº de parâmetros)","yl":"erro","rotulos":["erro nos dados usados no ajuste","erro em dados novos"],"titulo":"Esquema: complexidade, ajuste e previsão"}'></div>

<p>O melhor modelo para prever fica no ponto mais baixo da segunda curva (erro em dados novos), e raramente é o mais complexo.</p>

<h3>A figura ambígua: o modelo é um ponto de vista</h3>
<p>Existe um desenho clássico em que uns veem uma moça elegante e outros veem uma senhora idosa. Os traços na página são os mesmos. O que muda é o modelo mental que usamos para interpretá-los. Com os modelos científicos acontece algo parecido: a mesma realidade pode ser representada de maneiras diferentes, e cada uma destaca certas coisas. Escolher um modelo é escolher o que olhar.</p>

<h3>Agora em R: ajuste, previsão e complexidade</h3>
<p>Geramos dados cuja "verdade" é uma reta com ruído e ajustamos polinômios de grau 1 a 8. O erro nos dados de treino cai sempre; o erro nos dados novos primeiro cai e depois explode. Observe a tabela impressa: o grau 8 tem o menor erro de treino e o pior erro de teste.</p>

<pre class="r">set.seed(7)                                 # para repetir o mesmo sorteio
f <- function(x) 2 + 1.5 * x                # a "verdade": uma reta
# 15 pontos para ajustar e 200 pontos novos para testar
treino <- data.frame(x = runif(15, 0, 4)); treino$y <- f(treino$x) + rnorm(15, sd = 1)
teste  <- data.frame(x = runif(200, 0, 4)); teste$y  <- f(teste$x)  + rnorm(200, sd = 1)
grau <- 1:8
erro <- t(sapply(grau, function(g) {
  m <- lm(y ~ poly(x, g), data = treino)                       # polinômio de grau g
  c(treino = mean(residuals(m)^2),                             # erro nos dados usados
    teste  = mean((teste$y - predict(m, teste))^2))            # erro nos dados novos
}))
matplot(grau, erro, type = "b", pch = 16, lty = 1, col = c("blue", "red"),
        xlab = "grau do polinômio (complexidade)", ylab = "erro quadrático médio")
legend("topleft", c("dados de treino", "dados novos"), col = c("blue", "red"), pch = 16, lty = 1)
round(erro, 2)</pre>
<p>Com 15 pontos, o polinômio de grau 8 quase passa por todos eles e erra feio nos dados novos. A reta (grau 1), que é a verdade, tem o menor erro de teste de todos.</p>

<div class="quiz" data-correta="1">
  <p>Dois modelos explicam igualmente bem os dados medidos. Um tem 3 parâmetros e outro tem 12. Pelo princípio de parcimônia, qual preferir?</p>
  <ol><li>O de 3 parâmetros, até que haja evidência de que o outro prevê melhor dados novos</li><li>O de 12, porque tem mais detalhes</li><li>Tanto faz</li></ol>
  <div class="explica">Parcimônia não é dogma, é uma regra de prudência: sem ganho preditivo, o parâmetro extra é só espaço para decorar o acaso da amostra.</div>
</div>

<div class="sintese"><ul>
<li>Parcimônia: preferir o modelo mais simples que explica o que interessa.</li>
<li>O modelo do salto mostra que poucas premissas podem explicar um padrão surpreendente (altura quase independente da massa).</li>
<li>Mais parâmetros sempre melhoram o ajuste aos dados já medidos, mas passam a piorar a previsão de dados novos (sobreajuste).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-4',
      titulo: 'Regras simples, resultados complexos',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Agora o lado oposto. Se modelos simples explicam muito, será que regras muito simples também <i>geram</i> muita complexidade? Sim, e é por isso que a simulação é uma ferramenta tão poderosa: ela mostra consequências que não adivinhamos sem rodar.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>autômato celular</b> é um sistema em que células, numa grade, mudam de estado segundo regras locais simples. Mudar uma única regra pode transformar uma figura monótona em um fractal.</p></div>

<h3>As regras do nosso autômato</h3>
<p>Imagine uma linha de casas, cada uma vazia ou ocupada. Começamos a geração 1 com uma só casa ocupada, no centro. Para formar cada geração seguinte:</p>
<ol>
<li><b>Regra 1 (reprodução):</b> cada casa ocupada gera uma casa ocupada em cada diagonal, isto é, uma à esquerda e uma à direita, na linha seguinte.</li>
<li><b>Regra 2 (conflito):</b> se duas casas ocupadas tentam gerar na mesma posição, os dois filhos se anulam e a casa fica vazia.</li>
<li><b>Regra 3 (falha, opcional):</b> cada filho que deveria nascer falha com probabilidade \( f \).</li>
</ol>

<p>Sem a regra 2, a figura é um triângulo pouco interessante, que vai se enchendo. Com a regra 2, aparece uma estrutura que você dificilmente adivinharia:</p>

<figure class="diagrama">
<svg viewBox="0 0 372 224" width="440"><rect x="175" y="8" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="186" y="21" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="164" y="21" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="197" y="34" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="153" y="34" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="186" y="47" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="208" y="47" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="142" y="47" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="164" y="47" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="219" y="60" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="131" y="60" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="208" y="73" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="230" y="73" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="120" y="73" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="142" y="73" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="197" y="86" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="241" y="86" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="109" y="86" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="153" y="86" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="186" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="208" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="230" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="252" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="98" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="120" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="142" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="164" y="99" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="263" y="112" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="87" y="112" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="252" y="125" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="274" y="125" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="76" y="125" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="98" y="125" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="241" y="138" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="285" y="138" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="65" y="138" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="109" y="138" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="230" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="252" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="274" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="296" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="54" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="76" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="98" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="120" y="151" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="219" y="164" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="307" y="164" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="43" y="164" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="131" y="164" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="208" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="230" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="296" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="318" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="32" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="54" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="120" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="142" y="177" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="197" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="241" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="285" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="329" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="21" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="65" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="109" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="153" y="190" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="186" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="208" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="230" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="252" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="274" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="296" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="318" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="340" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="10" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="32" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="54" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="76" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="98" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="120" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="142" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/><rect x="164" y="203" width="9.5" height="11" rx="1.5" style="fill:var(--c1)"/></svg>
<figcaption>As 16 primeiras gerações com as regras 1 e 2. O padrão é o triângulo de Sierpinski: um fractal, ou seja, uma figura que se repete em escalas cada vez menores.</figcaption>
</figure>

<h3>Por que isso aparece</h3>
<p>Com a regra 2, uma casa só fica ocupada se <b>exatamente um</b> dos seus dois "pais" (vizinhos da linha de cima) estiver ocupado. Em linguagem lógica, é a operação "ou exclusivo" (XOR). Essa regra produz a contagem de Pascal módulo 2, e o número de casas ocupadas em cada geração fica restrito a potências de 2: 1, 2, 2, 4, 2, 4, 4, 8, 2, 4, 4, 8, 4, 8, 8, 16... Um padrão tão ordenado saindo de uma regra tão boba é o ponto da seção.</p>

<h3>O que acontece com o acaso</h3>
<p>Se adicionamos a regra 3 (falhas), o determinismo some: cada execução é única. Uma falha no começo apaga um pedaço grande da figura, porque tudo que dependia daquele ponto não nasce. Uma falha perto do fim quase não faz diferença. Esse é um aviso importante para modelos biológicos: o mesmo acaso pode ser inofensivo ou decisivo, dependendo de <i>quando</i> e <i>onde</i> ocorre.</p>

<h3>Agora em R</h3>
<p>A função gera o autômato com ou sem conflito e com a probabilidade de falha que você escolher. Observe os três painéis: sem conflito, com conflito e com conflito mais 5% de falha. A última linha confirma a contagem em potências de 2.</p>

<pre class="r">automato <- function(geracoes = 32, conflito = TRUE, falha = 0) {
  larg <- 2 * geracoes + 1                       # largura suficiente para o triângulo
  m <- matrix(0L, geracoes, larg)                # linhas = gerações, colunas = posições
  m[1, geracoes + 1] <- 1L                       # um único ponto no centro
  for (g in 2:geracoes) {
    pais <- which(m[g - 1, ] == 1L)              # posições ocupadas na geração anterior
    filhos <- c(pais - 1, pais + 1)              # regra 1: um filho em cada diagonal
    filhos <- filhos[filhos >= 1 & filhos <= larg]
    filhos <- filhos[runif(length(filhos)) >= falha]   # regra 3: alguns filhos falham
    n <- tabulate(filhos, nbins = larg)          # quantos filhos tentaram nascer em cada posição
    m[g, ] <- if (conflito) as.integer(n == 1)   # regra 2: conflito (n = 2) anula
              else as.integer(n >= 1)            # sem conflito: basta um filho
  }
  m
}
set.seed(2)
par(mfrow = c(1, 3), mar = c(1, 1, 2, 1))        # três painéis lado a lado
for (cfg in list(list(FALSE, 0, "sem conflito"),
                 list(TRUE, 0, "com conflito"),
                 list(TRUE, 0.05, "conflito + 5% de falha"))) {
  m <- automato(40, cfg[[1]], cfg[[2]])
  image(t(m[nrow(m):1, ]), col = c("white", "black"), axes = FALSE, main = cfg[[3]])
}
rowSums(automato(32, TRUE, 0))[1:16]            # pontos vivos por geração (sem falhas)</pre>
<p>A saída final deve ser 1, 2, 2, 4, 2, 4, 4, 8, 2, 4, 4, 8, 4, 8, 8, 16, exatamente a sequência de potências de 2 descrita acima.</p>

<h3>Um segundo autômato: quatro direções e conflito com os antigos</h3>
<p>Agora estendemos para um plano. Cada ponto da geração mais recente gera filhos nas <b>quatro direções</b> (acima, abaixo, esquerda, direita), e a figura acumula todos os pontos já criados. Surge uma regra nova de conflito. A <b>regra 2a</b> é a de antes: filhos que caem na mesma casa se anulam. A <b>regra 2b</b>: um filho que cai sobre uma casa que já estava ocupada por uma geração anterior elimina o antigo ocupante (os dois somem). Sem conflito algum, é fácil imaginar a figura (um losango cheio). Com conflitos, o padrão é difícil de prever. Ligar só a 2a, só a 2b ou as duas dá quatro figuras bem diferentes. E, como no primeiro autômato, uma probabilidade de falha de 20% ainda deixa o padrão reconhecível, porque cada ponto gera quatro outros e a estrutura é redundante.</p>

<pre class="r">automato2d <- function(geracoes = 30, conflito_novos = TRUE, conflito_antigos = FALSE) {
  L <- 2 * geracoes + 3                         # lado da grade
  N <- matrix(0L, L, L); N[geracoes + 2, geracoes + 2] <- 1L   # geração atual: um ponto no centro
  S <- N                                        # todos os pontos vivos até agora
  desloca <- function(M, dx, dy) {              # empurra a matriz uma casa em uma direção
    R <- matrix(0L, L, L)
    i <- 1:L; j <- 1:L
    ii <- i + dx; jj <- j + dy
    oki <- ii >= 1 & ii <= L; okj <- jj >= 1 & jj <= L
    R[ii[oki], jj[okj]] <- M[i[oki], j[okj]]
    R
  }
  for (g in 1:geracoes) {
    n <- desloca(N, 1, 0) + desloca(N, -1, 0) + desloca(N, 0, 1) + desloca(N, 0, -1)  # filhos por casa
    novos <- if (conflito_novos) (n == 1) * 1L else (n >= 1) * 1L    # regra 2a
    if (conflito_antigos) {                     # regra 2b
      colide <- novos == 1 & S == 1             # novo ponto sobre um antigo: os dois somem
      S[novos == 1] <- 1L
      S[colide] <- 0L
    } else S[novos == 1] <- 1L
    N <- novos
  }
  S
}
par(mfrow = c(2, 2), mar = c(1, 1, 2, 1))
configs <- list(list(FALSE, FALSE, "sem conflito"), list(TRUE, FALSE, "só 2a (entre novos)"),
                list(FALSE, TRUE, "só 2b (com antigos)"), list(TRUE, TRUE, "2a e 2b"))
pontos <- sapply(configs, function(cfg) {
  S <- automato2d(30, cfg[[1]], cfg[[2]])
  image(S, col = c("white", "black"), axes = FALSE, main = cfg[[3]], asp = 1)
  sum(S)                                        # pontos vivos no final
})
pontos</pre>
<p>Os números de pontos vivos ao final são 1861 (sem conflito), 1041 (só 2a), 992 (só 2b) e 685 (2a e 2b): as regras de conflito mudam não só o desenho, mas o tamanho da figura.</p>

<div class="quiz" data-correta="2">
  <p>Qual a lição principal do autômato com "conflito"?</p>
  <ol><li>Que fractais só aparecem com regras muito complicadas</li><li>Que regras locais muito simples podem gerar padrões globais ricos e difíceis de prever sem simular</li><li>Que simulações são sempre determinísticas</li></ol>
  <div class="explica">Duas regras locais, aplicadas repetidamente, produzem um fractal. A complexidade do resultado não exige complexidade das regras, e é por isso que simulações revelam coisas que a intuição não prevê.</div>
</div>

<div class="sintese"><ul>
<li>Autômato celular: células numa grade mudando de estado por regras locais.</li>
<li>Duas regras simples (reprodução e conflito) geram o triângulo de Sierpinski, um fractal.</li>
<li>Com acaso, cada execução é única, e o efeito de uma falha depende de quando ela ocorre.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-5',
      titulo: 'O macaco datilógrafo e a seleção cumulativa',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Um macaco bate teclas ao acaso. Quanto tempo ele levaria para escrever, por pura sorte, a frase "SELECAO NATURAL"? Esse velho experimento mental é uma pergunta sobre evolução disfarçada: a vida complexa pode surgir "por acaso"?</p>

<div class="ideia"><p><b>Ideia central:</b> a probabilidade de acertar tudo de uma vez cai de forma <b>exponencial</b> com o tamanho do alvo. Mas a evolução não funciona de uma vez: ela guarda os acertos parciais. Essa <b>seleção cumulativa</b> torna o impossível rápido, e ela não é acaso: é acaso <i>mais</i> um filtro que não é aleatório.</p></div>

<h3>A conta do acaso puro</h3>
<p>Seja um teclado com \( K \) teclas (digamos \( K=27 \): 26 letras mais o espaço). A chance de acertar uma letra é \( 1/K \). Como cada tecla é independente, a chance de acertar uma palavra de \( n \) letras de uma vez é</p>
<div class="formula">\[ P=\left(\frac{1}{K}\right)^{n}=K^{-n}, \qquad \text{número médio de tentativas}\approx K^{n} \]</div>
<p>(O número médio de tentativas até o primeiro acerto é \( 1/P \); aqui tratamos como ordem de grandeza.) O crescimento é exponencial em \( n \): cada letra a mais multiplica o trabalho por \( K \).</p>

<div class="exemplo"><h4>Quanto tempo?</h4>
<p>Com \( K=27 \) e \( n=15 \) ("SELECAO NATURAL"): \( 27^{15}\approx 2{,}95\times10^{21} \) tentativas. A mil tentativas por segundo, são \( 2{,}95\times10^{18} \) s, ou cerca de \( 9{,}4\times10^{10} \) anos, quase 7 vezes a idade do universo (13,8 bilhões de anos). Para uma palavra de 7 letras num teclado de 68 teclas, a conta dá \( 68^{7}\approx 6{,}7\times10^{12} \) tentativas, ou uns 213 mil anos a uma tentativa por segundo.</p></div>

<p>O gráfico mostra a explosão. A primeira curva (acaso puro) cresce como \( K^n \); a segunda (seleção cumulativa) cresce só como \( K\cdot n \), porque cada letra é "resolvida" separadamente e o acerto fica guardado. Está em escala logarítmica no eixo vertical, então uma reta significa crescimento exponencial.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":["pow(K,x)","K*x"],"params":{"K":[2,68,1,27]},"x":[1,20],"escala":"semilog","escalas":false,"xl":"letras no alvo (n)","yl":"tentativas médias (ordem de grandeza)","rotulos":["acaso puro: K^n","seleção cumulativa: cerca de K·n"],"titulo":"Acaso puro versus seleção cumulativa"}'></div>

<h3>O truque: acaso mais filtro</h3>
<p>Imagine a seguinte regra, que é a lógica da seleção natural em miniatura:</p>
<ol>
<li>Parta de uma sequência aleatória de 15 símbolos.</li>
<li>A cada geração, faça várias cópias da sequência atual. Em cada cópia, cada letra tem uma pequena probabilidade de <b>mutar</b> para um símbolo qualquer.</li>
<li><b>Seleção:</b> entre as cópias, só a que tiver mais letras certas se reproduz na geração seguinte.</li>
</ol>
<p>As mutações são aleatórias. A <i>retenção</i> não é. O que as cópias herdam são os acertos acumulados. Por isso o processo avança de forma contínua em direção ao alvo, e não saltando de sorteio em sorteio.</p>

<div class="atencao"><p><b>Pegadinha:</b> este exemplo é uma metáfora, não um retrato da natureza. Na natureza não existe um alvo escrito de antemão: o "alvo" é o que o ambiente favorece a cada momento. O que o modelo ilustra é só a diferença entre sorte pura e acumulação com filtro.</p></div>

<h3>Existe uma taxa de mutação ótima</h3>
<p>Se a mutação for pequena demais, quase nada muda e o avanço é lento. Se for grande demais, as mutações destroem os acertos já acumulados mais rápido do que a seleção os recupera. No meio há uma taxa que minimiza o tempo para chegar ao alvo.</p>

<h3>Agora em R</h3>
<p>A função faz exatamente o que descrevemos: cada geração gera 50 filhos mutantes e mantém o melhor. Primeiro vemos uma execução (letras certas por geração), depois varremos taxas de mutação. Observe duas coisas: a frase fica pronta em em torno de cem gerações (82 nesta execução), não em \( 10^{21} \) tentativas, e o tempo médio tem um mínimo em taxas intermediárias (por volta de 5% a 10% por letra); em taxas muito altas o processo não converge dentro do limite de 1000 gerações e aparece como <code>NaN</code>.</p>

<pre class="r">set.seed(1)
alfabeto <- c(LETTERS, " ")                       # 27 símbolos
alvo <- strsplit("SELECAO NATURAL", "")[[1]]      # 15 posições
evoluir <- function(mut = 0.05, filhos = 50, max_ger = 1000, trilha = FALSE) {
  atual <- sample(alfabeto, length(alvo), replace = TRUE)   # ponto de partida: lixo
  historico <- sum(atual == alvo)
  for (g in 1:max_ger) {
    if (all(atual == alvo)) break
    prole <- matrix(atual, length(alvo), filhos)            # cada coluna = uma cópia
    muta <- matrix(runif(length(prole)) < mut, length(alvo), filhos)
    prole[muta] <- sample(alfabeto, sum(muta), replace = TRUE)   # mutações ao acaso
    acertos <- colSums(prole == alvo)                       # letras certas de cada filho
    atual <- prole[, which.max(acertos)]                    # seleção: só o melhor continua
    historico <- c(historico, max(acertos))
  }
  if (!all(atual == alvo)) return(if (trilha) historico else NA)
  if (trilha) historico else g - 1
}
tr <- evoluir(0.05, trilha = TRUE)                  # uma execução, guardando a trilha
plot(0:(length(tr) - 1), tr, type = "s", xlab = "geração", ylab = "letras certas (de 15)")
length(tr) - 1                                      # gerações até acertar
# varredura: gerações médias (10 réplicas) para cada taxa de mutação
taxas <- c(0.005, 0.01, 0.03, 0.06, 0.1, 0.2, 0.4)
ger <- sapply(taxas, function(u) mean(replicate(10, evoluir(u)), na.rm = TRUE))
round(ger)
plot(taxas, ger, type = "b", log = "x", pch = 16,
     xlab = "taxa de mutação por letra", ylab = "gerações até acertar")</pre>

<div class="quiz" data-correta="2">
  <p>Por que a seleção cumulativa acerta a frase em dezenas de gerações enquanto o acaso puro levaria bilhões de anos?</p>
  <ol><li>Porque as mutações deixam de ser aleatórias</li><li>Porque os acertos parciais são preservados pela seleção e viram ponto de partida da geração seguinte</li><li>Porque a seleção conhece o alvo desde o início e muda as letras de propósito</li></ol>
  <div class="explica">A mutação continua cega. O que muda é que a seleção guarda o que deu certo, de modo que o progresso se acumula. No acaso puro, cada tentativa recomeça do zero.</div>
</div>

<div class="sintese"><ul>
<li>Acaso puro: chance \( K^{-n} \), impraticável para \( n \) grande.</li>
<li>Seleção cumulativa (variação aleatória mais retenção não aleatória) cresce de forma aproximadamente linear em \( n \).</li>
<li>Seleção natural não é "acaso": é acaso filtrado, e há uma taxa de mutação que equilibra exploração e preservação.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-6',
      titulo: 'Seleção por simulação: variação mais favorecimento',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Na seção anterior havia um alvo fixo escrito de antemão. Na natureza, quem "escreve" o alvo é o ambiente. Vamos construir uma seleção natural mínima em que o ambiente muda de cor e a população tem que acompanhá-lo.</p>

<div class="ideia"><p><b>Ideia central:</b> para haver seleção natural bastam dois ingredientes: <b>(1) reprodução com variação</b> (por exemplo, mutação) e <b>(2) um mecanismo que favoreça algumas variantes</b> (por exemplo, sobrevivência diferencial). Com isso, e nada mais, a população se adapta.</p></div>

<h3>O modelo minimalista, por agentes</h3>
<ul>
<li>Uma população de \( N=200 \) indivíduos, cada um com uma de 6 cores (dispostas num círculo, como as matizes de uma roda de cores).</li>
<li>O ambiente tem uma cor de fundo. A probabilidade de morrer num ciclo é <b>mínima</b> se a cor do indivíduo for igual à do fundo e <b>cresce</b> com a distância entre as cores (camuflagem: quanto mais destoa, mais fácil de ser pego).</li>
<li>O tamanho da população é <b>constante</b>: cada morto é substituído por um clone de um sobrevivente sorteado ao acaso.</li>
<li>Cada clone tem uma pequena probabilidade de <b>mutar</b> para uma cor qualquer.</li>
<li>De tempos em tempos, a cor de fundo muda.</li>
</ul>

<figure class="diagrama">
<svg viewBox="0 0 520 180" width="520" style="max-width:100%">
  <rect x="10" y="60" width="120" height="50" rx="8" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <text x="70" y="82" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">População</text>
  <text x="70" y="98" text-anchor="middle" style="fill:var(--muted);font-size:11px">cores variadas</text>
  <rect x="195" y="10" width="130" height="50" rx="8" style="fill:none;stroke:var(--c4);stroke-width:2"/>
  <text x="260" y="32" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Seleção</text>
  <text x="260" y="48" text-anchor="middle" style="fill:var(--muted);font-size:11px">quem destoa morre mais</text>
  <rect x="195" y="120" width="130" height="50" rx="8" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <text x="260" y="142" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Reprodução</text>
  <text x="260" y="158" text-anchor="middle" style="fill:var(--muted);font-size:11px">clones dos sobreviventes</text>
  <rect x="390" y="60" width="120" height="50" rx="8" style="fill:none;stroke:var(--c3);stroke-width:2"/>
  <text x="450" y="82" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Mutação</text>
  <text x="450" y="98" text-anchor="middle" style="fill:var(--muted);font-size:11px">cor nova, rara</text>
  <path d="M130 75 L193 38 M325 38 L388 75 M388 95 L327 142 M195 145 L132 98" style="fill:none;stroke:currentColor;stroke-width:1.6"/>
</svg>
<figcaption>Um ciclo da simulação. Variação e favorecimento diferencial, repetidos, produzem adaptação.</figcaption>
</figure>

<p>Note o que o modelo <b>não</b> tem: nenhum indivíduo "quer" se adaptar, nada é projetado, nenhuma cor é "melhor" em si. A cor é boa ou ruim <i>em relação ao fundo atual</i>. Quando o fundo muda, a população inteira passa a estar desadaptada e precisa esperar que surja uma variante nova.</p>

<h3>Agora em R</h3>
<p>Rodamos 4000 ciclos, com o fundo mudando a cada 1000. O gráfico mostra a fração da população com a cor do fundo. Observe o padrão de "dente de serra": quando o fundo muda, a fração despenca a zero e logo se recupera, porque as mutações que acertam a nova cor são favorecidas e se espalham. As linhas tracejadas marcam as trocas de fundo.</p>

<pre class="r">set.seed(3)
N <- 200; ciclos <- 4000; troca <- 1000        # população, duração, período de troca do fundo
cor <- sample(1:6, N, replace = TRUE)          # cores de 1 a 6, num círculo
fundo <- 1
# distância circular entre cores: vai de 0 (iguais) a 3 (opostas)
dist_cor <- function(a, b) { d <- abs(a - b); pmin(d, 6 - d) }
pm_min <- 0.01; pm_max <- 0.10; pmut <- 0.02   # mortalidade mínima/máxima e taxa de mutação
frac <- numeric(ciclos)                        # fração da população com a cor do fundo
for (t in 1:ciclos) {
  if (t %% troca == 0) fundo <- sample(setdiff(1:6, fundo), 1)   # o fundo muda
  pmorte <- pm_min + (pm_max - pm_min) * dist_cor(cor, fundo) / 3
  vivos <- runif(N) > pmorte                   # quem sobrevive neste ciclo
  k <- N - sum(vivos)                          # quantos precisam ser repostos
  if (k > 0) {
    pais <- cor[vivos][sample.int(sum(vivos), k, replace = TRUE)]   # clones de sobreviventes
    mut <- runif(k) < pmut                     # alguns clones mutam
    pais[mut] <- sample(1:6, sum(mut), replace = TRUE)
    cor <- c(cor[vivos], pais)
  }
  frac[t] <- mean(cor == fundo)
}
plot(frac, type = "l", ylim = c(0, 1), xlab = "ciclo", ylab = "fração com a cor do fundo")
abline(v = seq(troca, ciclos, by = troca), lty = 3)</pre>

<div class="quiz" data-correta="1">
  <p>No modelo das cores, o que acontece com a adaptação logo após o fundo mudar?</p>
  <ol><li>Cai, porque a população passa a ficar mal ajustada, e depois se recupera quando mutantes da nova cor se espalham</li><li>Continua máxima, porque a seleção já "sabe" a nova cor</li><li>Fica igual, porque a mutação é muito rara para ter efeito</li></ol>
  <div class="explica">A seleção só favorece o que já existe. Logo após a troca, ninguém (ou quase ninguém) tem a cor nova. A adaptação volta quando mutações ao acaso criam a cor certa e a seleção a amplifica.</div>
</div>

<div class="sintese"><ul>
<li>Seleção natural exige só variação hereditária e reprodução/sobrevivência diferencial.</li>
<li>A adaptação é sempre relativa ao ambiente atual; se o ambiente muda, a população desadapta e depois se reajusta.</li>
<li>Nenhuma "intenção" ou "projeto" é necessária no modelo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-7',
      titulo: 'Falcão e Pomba: agentes e simulação numérica',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Agora o primeiro modelo de <b>evolução social</b> do curso, e talvez o mais famoso: o jogo Falcão e Pomba. Ele responde a uma pergunta que Darwin parecia deixar em aberto: se a seleção favorece os mais aptos, por que os animais não lutam até a morte quando disputam um recurso? Aqui vamos só montá-lo e ver funcionando. A derivação completa fica para os capítulos seguintes.</p>

<div class="ideia"><p><b>Ideia central:</b> os "falcões" e as "pombas" não são duas espécies. São <b>dois comportamentos</b> possíveis dentro da mesma população. O ganho de cada comportamento <b>depende de quem o vizinho é</b>, e isso muda tudo.</p></div>

<h3>As duas estratégias</h3>
<ul>
<li><b>Falcão (H, de <i>Hawk</i>):</b> agressivo. Luta pelo recurso sempre que encontra outro indivíduo.</li>
<li><b>Pomba (D, de <i>Dove</i>):</b> pacífica. Divide o recurso com outra pomba, ou o abandona sem lutar se encontrar um falcão.</li>
</ul>
<p>O recurso vale \( v \) (por exemplo, comida, território). Perder uma luta custa \( c \) (ferimentos). Os três tipos de encontro, vistos do ponto de vista do indivíduo da <b>linha</b> (o "focal"):</p>

<table>
<tr><th>Focal \ Oponente</th><th>Falcão</th><th>Pomba</th></tr>
<tr><td><b>Falcão</b></td><td>\( \dfrac{v-c}{2} \)</td><td>\( v \)</td></tr>
<tr><td><b>Pomba</b></td><td>\( 0 \)</td><td>\( \dfrac{v}{2} \)</td></tr>
</table>
<p>Como ler: falcão contra falcão sempre luta; em metade das vezes vence e ganha \( v \), na outra metade perde e paga \( c \), então o ganho esperado é \( \tfrac{1}{2}v-\tfrac{1}{2}c \). Falcão contra pomba leva o recurso inteiro. Pomba contra falcão sai de mãos vazias, sem custo. Pomba contra pomba divide: \( v/2 \).</p>

<div class="exemplo"><h4>Os números v = 2 e c = 3</h4>
<p>A matriz fica: falcão contra falcão \( -\tfrac12 \), falcão contra pomba \( 2 \), pomba contra falcão \( 0 \), pomba contra pomba \( 1 \). Num primeiro olhar, o falcão ganha em média \( (-\tfrac12+2)/2=0{,}75 \) e a pomba \( (0+1)/2=0{,}5 \), o que sugere que falcões vencem. <b>Mas isso só vale se houver metade de cada.</b> Se a população tiver falcões demais, quase todo encontro será falcão contra falcão, com ganho negativo. Se tiver poucos, o falcão come as pombas. O que decide é a <i>proporção</i>, e ela muda a cada geração.</p></div>

<h3>Como se constrói a versão por agentes (cuidados de projeto)</h3>
<p>Uma simulação por agentes imita o sistema de modo simplificado, e várias decisões de projeto importam para que ela seja comparável à teoria:</p>
<ul>
<li>Os valores \( v \) e \( c \) são fixados no início e ficam constantes. A arena é um plano; as bordas são "periódicas" (quem sai por um lado volta pelo outro) para minimizar efeitos de borda.</li>
<li>Cada indivíduo tem um só fenótipo (H ou D); a reprodução é assexuada (clone) e a mutação, quando ocorre, troca H por D ou D por H com a mesma probabilidade.</li>
<li>A cada ciclo, alimento é espalhado; os indivíduos se movem ao acaso (o deslocamento precisa ser grande o bastante para que H e D se misturem), formam díades quando estão perto do recurso (a distância de encontro deve ser pequena em relação à arena), cada um participa de uma só díade por ciclo e a ordem de formação das díades é sorteada.</li>
<li>Alimento que ninguém disputou também pode ser consumido por quem está só. Sem isso, uma população só de falcões morreria de fome, pois cada falcão só comeria na presença de outro. O modelo quer capturar o ganho <i>diferencial</i> das disputas, não a ideia de que um animal só come se houver rival.</li>
<li>Como o alimento adquirido é passado aos descendentes sem perda, a população cresceria sem limite. É preciso uma saída: um gasto metabólico por ciclo, ou uma mortalidade extrínseca que remova o indivíduo (com seu alimento acumulado). Ambas funcionam.</li>
<li>Indivíduos que chegam a zero de reserva morrem de fome; a probabilidade de gerar um descendente cresce com a reserva.</li>
</ul>
<p>Nada disso aparece na tabela de ganhos: são escolhas de implementação, e é por isso que simulações por agentes precisam ser checadas contra a versão numérica.</p>

<h3>Dois jeitos de ver o mesmo modelo</h3>
<p><b>Simulação por agentes.</b> Criamos 400 indivíduos de verdade. A cada geração eles são pareados ao acaso, disputam, recebem ganhos (ou custos) reais e se reproduzem em proporção ao que obtiveram. Cada execução é uma história diferente.</p>
<p><b>Simulação numérica.</b> Em vez de indivíduos, acompanhamos só a <b>proporção</b> \( p \) de falcões, atualizada por uma equação de recorrência. É uma população infinita, sem acaso: uma única trajetória, sempre a mesma. (A equação vem do capítulo 2; por ora, aceite-a.) No visual, mexa em \( v \) e \( c \):</p>

<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"p*(w0+p*(v-c)/2+(1-p)*v)/(w0+(v-c*p*p)/2)"},"params":{"v":[0.5,5,0.1,2],"c":[0.5,5,0.1,3],"w0":[3,10,0.5,5]},"inicial":{"p":[0.01,0.99,0.01,0.1]},"discreto":true,"t":[0,100],"y":[0,1],"rotulos":{"p":"proporção de falcões"},"titulo":"Falcão e Pomba: proporção de falcões ao longo das gerações"}'></div>

<p>Com \( v\lt c \) a proporção estabiliza num valor intermediário (tente \( v=2,c=3 \)); com \( v>c \) os falcões tomam tudo. Veja o valor onde estabiliza: ele é \( v/c \). Isso será demonstrado no capítulo 3.</p>

<h3>Agora em R: agentes contra recorrência</h3>
<p>Implementamos os dois e sobrepomos. Os ganhos dos agentes usam as regras da tabela, mas de forma realizada: em falcão contra falcão, um vence (recebe \( v \)) e o outro perde (paga \( c \)). A reprodução é proporcional à aptidão \( w_0 + \) ganho, onde \( w_0 \) é uma aptidão basal que mantém tudo positivo. Observe que as linhas cinzas (três execuções por agentes) oscilam ao acaso mas orbitam a linha preta (a recorrência), e todas ficam perto da linha tracejada em \( v/c = 2/3 \).</p>

<pre class="r">set.seed(10)
v <- 2; custo <- 3; w0 <- 5                     # valor do recurso, custo da luta, aptidão basal
N <- 400; geracoes <- 150; p0 <- 0.1            # população, tempo, proporção inicial de falcões
simular_agentes <- function() {
  H <- rep(c(TRUE, FALSE), c(N * p0, N * (1 - p0)))   # TRUE = falcão
  freq <- numeric(geracoes)
  for (g in 1:geracoes) {
    freq[g] <- mean(H)
    ordem <- sample(N); a <- ordem[1:(N/2)]; b <- ordem[(N/2 + 1):N]   # pares ao acaso
    w <- rep(w0, N)                              # aptidão de partida de cada indivíduo
    ha <- H[a]; hb <- H[b]
    venc <- runif(N/2) < 0.5                     # em H contra H, quem vence é sorteado
    hh <- ha & hb
    w[a[ha & !hb]] <- w[a[ha & !hb]] + v         # H contra D: o falcão leva v
    w[b[!ha & hb]] <- w[b[!ha & hb]] + v
    w[a[!ha & !hb]] <- w[a[!ha & !hb]] + v/2     # D contra D: dividem
    w[b[!ha & !hb]] <- w[b[!ha & !hb]] + v/2
    w[a[hh & venc]] <- w[a[hh & venc]] + v;  w[b[hh & venc]] <- w[b[hh & venc]] - custo
    w[b[hh & !venc]] <- w[b[hh & !venc]] + v; w[a[hh & !venc]] <- w[a[hh & !venc]] - custo
    H <- H[sample(N, N, replace = TRUE, prob = w)]   # reprodução proporcional à aptidão
  }
  freq
}
# versão numérica: só a proporção p, sem acaso e sem indivíduos
numerico <- numeric(geracoes); p <- p0
for (g in 1:geracoes) {
  numerico[g] <- p
  WH <- w0 + p * (v - custo)/2 + (1 - p) * v     # aptidão média de um falcão
  WD <- w0 + (1 - p) * v/2                       # aptidão média de uma pomba
  p <- p * WH / (p * WH + (1 - p) * WD)          # fração de falcões na geração seguinte
}
plot(numerico, type = "l", lwd = 3, ylim = c(0, 1), xlab = "geração", ylab = "proporção de falcões")
for (i in 1:3) lines(simular_agentes(), col = "gray50")   # três histórias por agentes
abline(h = v/custo, lty = 2)
round(c(numerico[geracoes], v/custo), 3)         # a recorrência termina em v/c</pre>

<div class="atencao"><p><b>Diferença sutil:</b> a escala de tempo da recorrência é uma abstração (uma "geração" idealizada), e a população dos agentes é finita, então flutua ao acaso em torno do valor previsto. Qualitativamente as duas contam a mesma história: o equilíbrio é intermediário.</p></div>

<div class="quiz" data-correta="3">
  <p>Em Falcão e Pomba com v &lt; c, por que uma população só de falcões não é o fim da história?</p>
  <ol><li>Porque falcões não conseguem se reproduzir</li><li>Porque pombas são geneticamente superiores</li><li>Porque, com muitos falcões, quase todo encontro é luta, com ganho esperado negativo; um falcão raro prosperaria, mas uma pomba rara, entre falcões, passa a ganhar mais do que eles</li></ol>
  <div class="explica">A aptidão de cada comportamento depende da frequência do outro. Quando os falcões são comuns, o custo das lutas os penaliza e as pombas voltam a ser favorecidas, até que o sistema se estabilize numa mistura.</div>
</div>

<div class="sintese"><ul>
<li>Falcão e Pomba descreve dois comportamentos em disputa por um recurso de valor \( v \), com custo de luta \( c \).</li>
<li>O ganho de cada estratégia depende da proporção da outra, por isso o resultado só aparece com o modelo de população inteira.</li>
<li>Simulação por agentes e recorrência numérica contam a mesma história qualitativa; com \( v\lt c \) a mistura se estabiliza em \( p=v/c \) (será demonstrado no capítulo 3).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-8',
      titulo: 'Outras aplicações da modelagem',
      fonte: 'https://rpubs.com/josiqueira/1206896',
      html: String.raw`
<p>Falcão e Pomba é só um exemplo. As mesmas ideias (premissas explícitas, solução analítica quando possível, simulação quando não) aparecem em quase todos os ramos da biologia e da saúde. Esta seção mostra a variedade.</p>

<div class="ideia"><p><b>Ideia central:</b> o que muda de um problema a outro é a <b>pergunta</b> e as <b>premissas</b>, não a filosofia de trabalho. Uma caixa de ferramentas pequena atende a muitos fenômenos.</p></div>

<h3>Uma amostra de problemas e modelos</h3>
<table>
<tr><th>Fenômeno</th><th>Pergunta</th><th>Tipo de modelo</th></tr>
<tr><td>Evolução de formas (morfologia artificial)</td><td>Como estruturas complexas surgem de mutação e seleção?</td><td>Simulação por agentes em "vida artificial"; ver Silveira &amp; Massad (1998)</td></tr>
<tr><td>Músculo liso das vias aéreas</td><td>Por que o músculo se adapta ao comprimento em que é mantido?</td><td>Modelo estocástico do citoesqueleto; ver Silveira, Butler &amp; Fredberg (2005)</td></tr>
<tr><td>Redes de filamentos celulares</td><td>Quando uma rede com ligações de longo alcance conecta de ponta a ponta (percolação)?</td><td>Teoria de redes e percolação; ver Silveira et al. (2009)</td></tr>
<tr><td>Epidemias</td><td>Como uma doença se espalha numa população?</td><td>Equações diferenciais (compartimentos) ou agentes</td></tr>
<tr><td>Forrageamento de formigas</td><td>Como um grupo se organiza para obter alimento sem comando central?</td><td>Agentes com regras locais simples</td></tr>
<tr><td>Evolução social</td><td>Quando a cooperação ou o conflito são favorecidos?</td><td>Teoria dos jogos evolutiva e dinâmica de populações (este curso)</td></tr>
</table>

<h3>Mais detalhes dos exemplos</h3>
<ul>
<li><b>Músculo liso (adaptação ao comprimento):</b> o modelo estocástico do citoesqueleto explica como o músculo mantém a capacidade de gerar <b>força</b> quando mantido em comprimentos diferentes. As simulações reproduzem três observações fisiológicas: a força se adapta ao comprimento, e a <b>velocidade de encurtamento</b> e a <b>complacência</b> (quanto o músculo se deixa esticar) crescem de forma aproximadamente linear com o comprimento. Os resultados do modelo foram comparados com medidas em células vivas.</li>
<li><b>Percolação:</b> numa rede de filamentos com ligações de longo alcance, existe um limiar de conectividade a partir do qual o sistema de repente conecta de ponta a ponta. Isso tem implicações para a estrutura e a função do citoesqueleto.</li>
<li><b>Epidemicro:</b> um programa de simulação de epidemias, desenvolvido a pedido de um pesquisador e instalado no museu do Butantã, para que o público experimente a propagação de uma doença.</li>
<li><b>Formigas:</b> simulação por agentes do comportamento de forrageamento (a aula mostra um exemplo em vídeo): cada formiga segue regras locais simples, sem comando central.</li>
</ul>

<h3>O mesmo kit em ação: um modelo de epidemia</h3>
<p>O modelo SIR (suscetíveis, infectados, recuperados) é um dos mais usados em saúde. As equações são:</p>
<div class="formula">\[ \frac{dS}{dt}=-\beta S I,\qquad \frac{dI}{dt}=\beta S I-\gamma I,\qquad \frac{dR}{dt}=\gamma I \]</div>
<p>com \( S+I+R=1 \) (proporções). \( \beta \) é a taxa de contágio e \( \gamma \) a taxa de recuperação. O quociente \( \beta/\gamma \) é o chamado <b>número básico de reprodução</b> \( R_0 \) (numa população toda suscetível): se \( R_0>1 \) a epidemia cresce; se \( R_0\le 1 \) ela se extingue. Experimente baixar \( \beta \) abaixo de \( \gamma \):</p>

<div class="viz" data-viz="edo" data-params='{"eqs":{"S":"-b*S*I","I":"b*S*I-g*I","R":"g*I"},"params":{"b":[0.05,1.5,0.01,0.5],"g":[0.05,1,0.01,0.2]},"inicial":{"S":0.99,"I":[0.001,0.1,0.001,0.01],"R":0},"t":[0,100],"y":[0,1],"titulo":"Modelo SIR: S, I e R ao longo do tempo","info":"R0 = beta/gamma"}'></div>

<div class="atencao"><p><b>Cuidado com as premissas:</b> o SIR supõe mistura homogênea e população grande. Para uma doença numa cidade com bairros isolados, ou numa colônia pequena, você precisaria de outro modelo. Toda aplicação começa por perguntar: <i>essas premissas valem aqui?</i></p></div>

<div class="quiz" data-correta="2">
  <p>No modelo SIR, o que ocorre se \( \beta/\gamma<1 \)?</p>
  <ol><li>A epidemia cresce, mas devagar</li><li>A epidemia não decola e o número de infectados cai</li><li>Todos ficam infectados</li></ol>
  <div class="explica">\( R_0=\beta/\gamma<1 \) significa que cada infectado gera, em média, menos de um novo caso antes de se recuperar. Os casos diminuem a cada "geração".</div>
</div>

<div class="sintese"><ul>
<li>Modelos matemáticos e simulações aparecem em morfologia, fisiologia celular, epidemiologia, comportamento animal e muito mais.</li>
<li>O fluxo é sempre o mesmo: pergunta, premissas, modelo, solução (analítica ou simulada), comparação com os dados.</li>
<li>Antes de aplicar qualquer modelo, verifique se as suas premissas valem para o seu problema.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-9',
      titulo: 'Exercícios',
      html: String.raw`
<p>Os primeiros são conceituais e de cálculo. Os últimos usam R. Tente resolver antes de abrir a dica; só depois abra a solução.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1. O macaco e a palavra de 5 letras.</b> Um teclado tem 27 teclas (26 letras e o espaço). Quantas tentativas, em média, um macaco levaria para escrever "GENES" por acaso? Se ele digitar 100 tentativas por segundo, quanto tempo isso levaria?</p>
  <details><summary>Dica</summary><p>A chance de acertar as 5 letras de uma vez é \( (1/27)^5 \). O número médio de tentativas é o inverso.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( P=(1/27)^5=27^{-5} \).</p>
    <p>2. Tentativas médias: \( 27^5=14\,348\,907 \).</p>
    <p>3. A 100 por segundo: \( 14\,348\,907/100\approx 143\,489 \) s \( \approx 39{,}9 \) horas, cerca de 1,7 dia.</p>
    <p><b>Resposta:</b> cerca de 14,3 milhões de tentativas, algo como 1,7 dia. Cada letra a mais multiplicaria isso por 27.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2. Contando pontos no autômato.</b> Com as regras 1 e 2 (reprodução nas duas diagonais, conflito anula), a sequência de pontos vivos é 1, 2, 2, 4, 2, 4, 4, 8, 2, 4, 4, 8, 4, 8, 8, 16 nas gerações 1 a 16. Sem simular, e sabendo que o número de pontos vivos é \( 2^{k} \), onde \( k \) é a quantidade de algarismos 1 na representação binária de \( g-1 \), quantos pontos vivos haverá na geração 32? E na geração 33?</p>
  <details><summary>Dica</summary><p>Escreva \( g-1 \) em binário. Para \( g=32 \), \( g-1=31 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Geração 32: \( g-1=31=11111_2 \), com 5 algarismos 1, então \( 2^5=32 \) pontos.</p>
    <p>2. Geração 33: \( g-1=32=100000_2 \), com um único 1, então \( 2^1=2 \) pontos.</p>
    <p><b>Resposta:</b> 32 pontos na geração 32 e 2 pontos na geração 33. O triângulo de Sierpinski "reabre" um vazio grande no início de cada potência de 2.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3. Um passo de Euler à mão.</b> Para \( dy/dt=-0{,}5\,y \) com \( y(0)=1 \), a solução exata é \( y(t)=e^{-0{,}5t} \). Calcule \( y(1) \) pelo método de Euler com \( \Delta t=1 \) (um passo) e com \( \Delta t=0{,}5 \) (dois passos), e compare com o valor exato. O que acontece com o erro quando o passo cai pela metade?</p>
  <details><summary>Dica</summary><p>Euler: \( y_{\text{novo}}=y+\Delta t\cdot(-0{,}5\,y) \). Valor exato: \( e^{-0{,}5}\approx 0{,}6065 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( \Delta t=1 \): \( y(1)\approx 1+1\cdot(-0{,}5\cdot 1)=0{,}5 \). Erro: \( |0{,}6065-0{,}5|=0{,}1065 \).</p>
    <p>2. \( \Delta t=0{,}5 \): primeiro passo, \( y(0{,}5)\approx 1+0{,}5(-0{,}5)=0{,}75 \). Segundo passo, \( y(1)\approx 0{,}75+0{,}5(-0{,}5\cdot 0{,}75)=0{,}5625 \). Erro: \( 0{,}0440 \).</p>
    <p>3. O erro caiu de 0,1065 para 0,0440, menos da metade. Para o método de Euler, o erro é aproximadamente proporcional a \( \Delta t \).</p>
    <p><b>Resposta:</b> 0,5 e 0,5625 contra 0,6065 exato; passo menor, erro menor, ao custo de mais contas.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4. A matriz de Falcão e Pomba.</b> Escreva a matriz de ganhos para (a) \( v=6,\ c=4 \) e (b) \( v=2,\ c=4 \). Em cada caso, diga em palavras se o falcão parece vantajoso quando é raro e se parece vantajoso quando é comum (compare o ganho do falcão com o da pomba <i>contra falcões</i> e <i>contra pombas</i>).</p>
  <details><summary>Dica</summary><p>Preencha \( \tfrac{v-c}{2} \), \( v \), \( 0 \) e \( \tfrac{v}{2} \). Quando o falcão é raro, quase todos os oponentes são pombas.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( v=6,c=4 \): falcão×falcão \( =1 \); falcão×pomba \( =6 \); pomba×falcão \( =0 \); pomba×pomba \( =3 \). Contra pombas: falcão 6, pomba 3. Contra falcões: falcão 1, pomba 0. O falcão ganha mais nos dois cenários: é vantajoso raro e comum.</p>
    <p>(b) \( v=2,c=4 \): falcão×falcão \( =-1 \); falcão×pomba \( =2 \); pomba×falcão \( =0 \); pomba×pomba \( =1 \). Contra pombas: falcão 2, pomba 1 (falcão melhor). Contra falcões: falcão \( -1 \), pomba 0 (pomba melhor). O falcão é vantajoso quando raro e desvantajoso quando comum.</p>
    <p><b>Resposta:</b> em (a) o falcão vence sempre; em (b) há um ponto intermediário de equilíbrio (no capítulo 3 você verá \( p^*=v/c=0{,}5 \)).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5. Escala e salto.</b> Suponha que a força muscular máxima seja proporcional à seção do músculo (\( F\propto L^2 \)), a massa seja proporcional ao volume (\( m\propto L^3 \)) e a distância de impulsão seja proporcional ao comprimento (\( d\propto L \)). Usando \( h=\dfrac{F\,d}{m\,g} \), como \( h \) varia com o tamanho \( L \) do animal? Isso concorda com o modelo de energia da seção 1-3? Cite uma coisa que esse modelo ignora.</p>
  <details><summary>Dica</summary><p>Substitua as proporcionalidades e conte os expoentes de \( L \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( h\propto \dfrac{L^2\cdot L}{L^3}=L^0 \): a altura do salto não depende de \( L \).</p>
    <p>2. Concorda com o modelo de energia (\( h=e/g \), independente de \( m \)). Dois modelos com premissas diferentes levam à mesma previsão, o que reforça a conclusão.</p>
    <p>3. O modelo ignora, por exemplo, a resistência do ar (que importa para animais minúsculos, como pulgas), a diferença na velocidade de contração dos músculos e mecanismos de mola elástica (como nas pulgas e gafanhotos).</p>
    <p><b>Resposta:</b> \( h \) é constante com \( L \) (expoente 0). Um bom modelo simples diz também <i>onde falha</i>.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6. Escolhendo o tipo de solução.</b> Para cada situação, diga se você começaria por solução analítica, simulação numérica ou simulação por agentes e justifique em uma frase: (a) uma equação de uma variável com solução conhecida; (b) um sistema de 20 equações não lineares acopladas; (c) 300 animais que se movem num terreno acidentado, cada um com sua história.</p>
  <details><summary>Dica</summary><p>Pergunte-se: existe fórmula? as proporções bastam ou os indivíduos importam?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) Analítica: se a fórmula existe, ela mostra o efeito de todos os parâmetros de uma vez.</p>
    <p>(b) Numérica: sem solução fechada, integra-se passo a passo.</p>
    <p>(c) Por agentes: espaço, acidentes do terreno e história individual não cabem bem em proporções.</p>
    <p><b>Resposta:</b> (a) analítica; (b) numérica; (c) agentes. Na prática, as abordagens se complementam: a analítica serve de teste para as simulações.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7. (R) Verificando a regra das potências de 2.</b> Use a função <code>automato</code> da seção 1-4 (copie o código) para contar os pontos vivos nas gerações 1 a 64 e confira, usando a representação binária de \( g-1 \), que o número de pontos é \( 2^k \). Qual geração entre 1 e 64 tem o maior número de pontos e quantos?</p>
  <details><summary>Dica</summary><p>Número de uns de um inteiro: <code>sum(as.integer(intToBits(n)))</code>. Compare <code>rowSums(m)</code> com <code>2^uns</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Geramos o autômato sem falha e sem alterar a regra. 2. Para cada geração, contamos os pontos e calculamos \( 2^k \). 3. Comparamos e procuramos o máximo.</p>
    <pre class="r">automato <- function(geracoes = 32, conflito = TRUE, falha = 0) {
  larg <- 2 * geracoes + 1
  m <- matrix(0L, geracoes, larg)
  m[1, geracoes + 1] <- 1L
  for (g in 2:geracoes) {
    pais <- which(m[g - 1, ] == 1L)
    filhos <- c(pais - 1, pais + 1)
    filhos <- filhos[filhos >= 1 & filhos <= larg]
    filhos <- filhos[runif(length(filhos)) >= falha]
    n <- tabulate(filhos, nbins = larg)
    m[g, ] <- if (conflito) as.integer(n == 1) else as.integer(n >= 1)
  }
  m
}
m <- automato(64)
vivos <- rowSums(m)                              # pontos por geração
uns <- sapply(0:63, function(n) sum(as.integer(intToBits(n))))   # algarismos 1 de g-1
all(vivos == 2^uns)                              # a regra confere?
which.max(vivos); max(vivos)                     # geração com mais pontos</pre>
    <p>O teste dá <code>TRUE</code>. O máximo é na geração 64 (\( g-1=63=111111_2 \), seis uns), com \( 2^6=64 \) pontos.</p>
    <p><b>Resposta:</b> a regra confere em todas as 64 gerações; o maior número de pontos é 64, na geração 64.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R) O custo de um alvo maior.</b> Adapte a função <code>evoluir</code> da seção 1-5 para receber o alvo como argumento. Estime o número médio de gerações para alvos de 5, 10 e 15 letras (use 10 réplicas, mutação 0,05, 50 filhos). O tempo cresce de forma exponencial ou aproximadamente linear com o tamanho do alvo? Compare com o crescimento \( 27^n \) do acaso puro.</p>
  <details><summary>Dica</summary><p>Basta trocar <code>alvo</code> por um argumento da função. Compare a razão entre os tempos de 15 e de 5 letras.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Tornamos <code>alvo</code> um argumento (as outras linhas continuam iguais). 2. Para cada tamanho, tomamos uma frase do tamanho certo e repetimos 10 vezes. 3. Comparamos as médias.</p>
    <pre class="r">set.seed(5)
alfabeto <- c(LETTERS, " ")
evoluir <- function(alvo, mut = 0.05, filhos = 50, max_ger = 2000) {
  atual <- sample(alfabeto, length(alvo), replace = TRUE)
  for (g in 1:max_ger) {
    if (all(atual == alvo)) return(g - 1)
    prole <- matrix(atual, length(alvo), filhos)
    muta <- matrix(runif(length(prole)) < mut, length(alvo), filhos)
    prole[muta] <- sample(alfabeto, sum(muta), replace = TRUE)
    atual <- prole[, which.max(colSums(prole == alvo))]
  }
  NA
}
frase <- strsplit("SELECAO NATURAL", "")[[1]]
tamanhos <- c(5, 10, 15)
ger <- sapply(tamanhos, function(n) mean(replicate(10, evoluir(frase[1:n]))))
round(ger, 1)
round(ger[3] / ger[1], 1)       # razão entre 15 e 5 letras
27^15 / 27^5                    # razão que o acaso puro exigiria</pre>
    <p>Na saída, a razão entre 15 e 5 letras é de poucas vezes (da ordem de 2 a 4), contra \( 27^{10}\approx 2\times10^{14} \) do acaso puro.</p>
    <p><b>Resposta:</b> sob seleção cumulativa o tempo cresce devagar (aproximadamente com o logaritmo ou linearmente em \( n \)), enquanto o acaso puro cresce exponencialmente.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9. (R) Onde estabiliza Falcão e Pomba?</b> Usando a recorrência numérica (\( w_0=5 \), \( p_0=0{,}1 \), 2000 gerações), obtenha o valor final de \( p \) para \( (v,c)=(2,3),\ (2,4),\ (3,3) \) e \( (4,2) \). Compare com \( v/c \). O que acontece quando \( v\ge c \)?</p>
  <details><summary>Dica</summary><p>Faça um laço que repete a atualização \( p\leftarrow pW_H/(pW_H+(1-p)W_D) \), com \( W_H=w_0+p\tfrac{v-c}{2}+(1-p)v \) e \( W_D=w_0+(1-p)\tfrac{v}{2} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Escrevemos uma função que itera a recorrência. 2. Aplicamos aos quatro pares. 3. Comparamos o resultado com \( \min(v/c,1) \).</p>
    <pre class="r">final <- function(v, custo, w0 = 5, p0 = 0.1, geracoes = 2000) {
  p <- p0
  for (g in 1:geracoes) {
    WH <- w0 + p * (v - custo)/2 + (1 - p) * v
    WD <- w0 + (1 - p) * v/2
    p <- p * WH / (p * WH + (1 - p) * WD)
  }
  p
}
jogos <- list(c(2, 3), c(2, 4), c(3, 3), c(4, 2))
res <- sapply(jogos, function(j) final(j[1], j[2]))
data.frame(v = sapply(jogos, function(j) j[1]), c = sapply(jogos, function(j) j[2]),
           p_final = round(res, 3), v_sobre_c = round(sapply(jogos, function(j) min(j[1]/j[2], 1)), 3))</pre>
    <p>Os resultados são 0,667; 0,500; 0,998 e 1,000. Para \( v\lt c \) o valor final é \( v/c \). Para \( v\ge c \) os falcões dominam (em \( v=c \) a aproximação de 1 é muito lenta, porque a força da seleção vai a zero perto de \( p=1 \)).</p>
    <p><b>Resposta:</b> \( p\to v/c \) quando \( v\lt c \); \( p\to 1 \) quando \( v\ge c \).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. Pensando o modelo.</b> A simulação por agentes de Falcão e Pomba que usamos tem população finita e a recorrência numérica não. Cite duas situações em que você esperaria que o resultado dos agentes <b>diferisse</b> qualitativamente da recorrência, e diga qual das duas abordagens o ajudaria a perceber essas diferenças.</p>
  <details><summary>Dica</summary><p>Pense em populações muito pequenas e em encontros que dependem de vizinhança espacial.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. <b>População muito pequena:</b> o acaso (deriva) pode levar uma das estratégias à extinção por pura sorte, mesmo que o equilíbrio previsto seja uma mistura. A recorrência, por ser determinística e infinita, nunca prevê isso.</p>
    <p>2. <b>Estrutura espacial:</b> se os indivíduos só encontram vizinhos próximos, falcões podem se agrupar e brigar quase só entre si, o que muda os ganhos médios. A recorrência supõe mistura homogênea (todos encontram todos na proporção da população).</p>
    <p><b>Resposta:</b> a simulação por agentes revela esses efeitos; a recorrência dá a referência de "população infinita bem misturada" contra a qual se mede o desvio.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-10',
      titulo: 'Resumo do capítulo',
      html: String.raw`
<table>
<tr><th>Ideia</th><th>O essencial</th></tr>
<tr><td>Modelo</td><td>Descrição simplificada para responder a uma pergunta; explicita premissas, deduz consequências, gera previsões testáveis</td></tr>
<tr><td>Três soluções</td><td>Analítica (fórmula), numérica (tabela de números), por agentes (indivíduos e acaso)</td></tr>
<tr><td>Parcimônia</td><td>Preferir o modelo mais simples que explica o que interessa; mais parâmetros pioram a previsão de dados novos</td></tr>
<tr><td>Regras simples, resultados complexos</td><td>Autômato com reprodução e conflito gera o triângulo de Sierpinski; com acaso, cada execução é única</td></tr>
<tr><td>Acaso puro</td><td>Chance \( K^{-n} \) para um alvo de \( n \) letras num teclado de \( K \) teclas (exponencial)</td></tr>
<tr><td>Seleção cumulativa</td><td>Variação aleatória mais retenção não aleatória: crescimento aproximadamente linear em \( n \)</td></tr>
<tr><td>Dois ingredientes da seleção</td><td>Reprodução com variação e algum mecanismo que favoreça variantes</td></tr>
<tr><td>Falcão e Pomba</td><td>Matriz: HH \( =\tfrac{v-c}{2} \), HD \( =v \), DH \( =0 \), DD \( =\tfrac{v}{2} \); com \( v\lt c \) a proporção estabiliza em \( v/c \) (capítulo 3)</td></tr>
<tr><td>SIR</td><td>\( R_0=\beta/\gamma \); epidemia cresce se \( R_0>1 \)</td></tr>
</table>

<table>
<tr><th>Tarefa em R</th><th>Função</th></tr>
<tr><td>Aproximar uma EDO passo a passo</td><td>laço com <code>y[i] &lt;- y[i-1] + dt * f(y[i-1])</code> (método de Euler)</td></tr>
<tr><td>Ajustar polinômio</td><td><code>lm(y ~ poly(x, g))</code>, <code>predict()</code></td></tr>
<tr><td>Desenhar uma matriz como imagem</td><td><code>image()</code></td></tr>
<tr><td>Sorteios com ou sem reposição</td><td><code>sample()</code>, <code>runif()</code>, <code>sample.int()</code></td></tr>
<tr><td>Repetir uma simulação</td><td><code>replicate()</code>, <code>sapply()</code></td></tr>
</table>
`,
    },
  ],
});
