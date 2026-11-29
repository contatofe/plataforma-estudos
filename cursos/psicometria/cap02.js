registrarCapitulo('psicometria', {
  n: 2,
  titulo: 'Itens, escalas e correlações',
  objetivos: [
    'Classificar variáveis em dicotômicas, politômicas e intervalares',
    'Distinguir item Likert de escala Likert e entender por que o item é ordinal',
    'Inverter itens de valência negativa e saber por que eles existem',
    'Descrever itens (frequências, média, assimetria, efeito piso e teto)',
    'Escolher entre Pearson, tetracórica e policórica e explicar por que a escolha importa',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '2-1',
      titulo: 'Tipos de variável: dicotômica, politômica, intervalar',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Num questionário de saúde você encontra perguntas como "Você fuma?" (sim/não), "Quanto você aproveita a vida?" (nada, muito pouco, mais ou menos, bastante, extremamente) e "Quantos minutos você dorme por noite?". Os três são dados numéricos na planilha, mas <b>não se comportam da mesma forma</b> na estatística. Saber o tipo de cada coluna é o primeiro passo de qualquer análise psicométrica.</p>

<div class="ideia"><p><b>Ideia central:</b> o tipo da variável decide quais contas fazem sentido. Em psicometria, o tipo mais importante de se reconhecer é o <b>item</b>: ele costuma ser dicotômico ou politômico, quase nunca intervalar.</p></div>

<table>
<tr><th>Tipo</th><th>O que é</th><th>Exemplos</th><th>Nível de medida</th></tr>
<tr><td><b>Dicotômica</b></td><td>Exatamente duas categorias</td><td>Acertou/errou; sim/não; doente/saudável</td><td>Nominal (ou ordinal, quando uma categoria "vale mais")</td></tr>
<tr><td><b>Politômica</b></td><td>Três ou mais categorias</td><td>Item Likert de 5 pontos; escolaridade; tipo sanguíneo</td><td>Ordinal (se há ordem) ou nominal (se não há)</td></tr>
<tr><td><b>Intervalar (contínua)</b></td><td>Valores numéricos com distâncias iguais</td><td>Tempo de reação, temperatura, escore somado de uma escala</td><td>Intervalar ou razão</td></tr>
</table>

<p>Os níveis de medida (nominal, ordinal, intervalar e razão) vêm de Stevens (1946). O que separa ordinal de intervalar é a <b>distância</b>: numa variável ordinal sabemos que "bastante" vem depois de "mais ou menos", mas não quanto a mais.</p>

<div class="exemplo"><h4>Classificando as variáveis de um estudo</h4>
<p>Um estudo coleta: <i>fumo</i> (0 = não, 1 = sim), <i>estresse</i> (item de 1 a 5) e <i>tempo</i> fora de casa (minutos). Então: <i>fumo</i> é dicotômica; <i>estresse</i> é politômica ordinal; <i>tempo</i> é intervalar (na verdade, de razão, pois tem zero absoluto).</p></div>

<div class="atencao"><p><b>Pegadinha:</b> o R não sabe o tipo pelo que você "pensa". Uma coluna com os números 1 a 5 é lida como numérica. Se for um item ordinal, convém declarar isso (função <code>ordered</code>), porque alguns pacotes tratam diferente colunas ordenadas e numéricas.</p></div>

<h3>Agora em R</h3>
<p>Vamos fabricar as três variáveis do exemplo a partir de uma mesma característica oculta, e ver como o R as descreve.</p>
<pre class="r">set.seed(2026)
n &lt;- 400
z &lt;- rnorm(n)                                   # característica oculta (contínua)

# função auxiliar: corta um contínuo em categorias ordenadas 1, 2, 3...
cortar &lt;- function(x, cortes) as.integer(cut(x, c(-Inf, cortes, Inf)))

fumo     &lt;- as.integer(z &gt; 0.5)                        # dicotômica
estresse &lt;- cortar(0.8 * z + rnorm(n, sd = 0.6), c(-1, 0, 1, 1.8))  # politômica (5 categorias)
tempo    &lt;- round(60 + 12 * z + rnorm(n, sd = 5), 1)   # intervalar

dados &lt;- data.frame(fumo, estresse, tempo)
str(dados)                         # como o R enxerga cada coluna
table(dados$estresse)              # contagem por categoria
round(prop.table(table(dados$estresse)), 2)

# declarando o item como ordinal (ordered)
est_ord &lt;- factor(dados$estresse, levels = 1:5, ordered = TRUE)
class(est_ord)</pre>
<p>Observe que, na <code>str</code>, as três colunas aparecem como números, mesmo sendo de tipos diferentes; quem muda é a interpretação. Repare também que as categorias extremas do estresse (1 e 5) têm poucos casos: guarde isso, vamos voltar ao tema em "Descrevendo itens".</p>

<div class="quiz" data-correta="2">
  <p>"Você já faltou ao trabalho por motivo de saúde no último mês?" (sim/não) é uma variável:</p>
  <ol><li>Politômica ordinal</li><li>Dicotômica</li><li>Intervalar</li></ol>
  <div class="explica">Há duas categorias apenas, portanto dicotômica. Politômica exigiria três ou mais; intervalar exigiria distâncias iguais entre valores numéricos.</div>
</div>

<div class="sintese"><ul>
<li>Dicotômica: 2 categorias. Politômica: 3 ou mais. Intervalar: valores numéricos com distâncias iguais.</li>
<li>Itens de teste e de escala são, quase sempre, dicotômicos ou politômicos ordinais.</li>
<li>O tipo da variável decide a estatística adequada (inclusive o tipo de correlação).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-2',
      titulo: 'Item Likert × escala Likert',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>"Sinto-me animado para iniciar cada dia." Você marca uma das opções entre <i>discordo totalmente</i> e <i>concordo totalmente</i>. Uma pergunta só. Agora imagine somar suas respostas a dez perguntas parecidas. A pergunta isolada e a soma são objetos estatísticos <b>diferentes</b>, e é aí que nasce uma confusão frequente.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>item Likert</b> é uma afirmação com categorias ordenadas de concordância; ele é uma variável <b>ordinal</b>. A <b>escala Likert</b> (somatória) é a soma (ou média) de vários itens; ela costuma ser tratada como <b>intervalar</b>.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 680 270" width="680" role="img" aria-label="Item Likert: categorias ordenadas, distâncias desconhecidas"><text x="10" y="22" text-anchor="start" style="fill:var(--muted);font-size:13px;font-weight:700;">Como codificamos (1 a 5)</text><line x1="60" y1="60" x2="620" y2="60" style="stroke:currentColor;stroke-width:2"/><circle cx="90" cy="60" r="7" style="fill:var(--c1)"/><text x="90" y="64" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">1</text><text x="90" y="92" text-anchor="middle" style="fill:currentColor;font-size:12px;">Discordo</text><text x="90" y="107" text-anchor="middle" style="fill:currentColor;font-size:12px;">totalmente</text><circle cx="215" cy="60" r="7" style="fill:var(--c1)"/><text x="215" y="64" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">2</text><text x="215" y="92" text-anchor="middle" style="fill:currentColor;font-size:12px;">Discordo</text><circle cx="340" cy="60" r="7" style="fill:var(--c1)"/><text x="340" y="64" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">3</text><text x="340" y="92" text-anchor="middle" style="fill:currentColor;font-size:12px;">Nem concordo</text><text x="340" y="107" text-anchor="middle" style="fill:currentColor;font-size:12px;">nem discordo</text><circle cx="465" cy="60" r="7" style="fill:var(--c1)"/><text x="465" y="64" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">4</text><text x="465" y="92" text-anchor="middle" style="fill:currentColor;font-size:12px;">Concordo</text><circle cx="590" cy="60" r="7" style="fill:var(--c1)"/><text x="590" y="64" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">5</text><text x="590" y="92" text-anchor="middle" style="fill:currentColor;font-size:12px;">Concordo</text><text x="590" y="107" text-anchor="middle" style="fill:currentColor;font-size:12px;">totalmente</text><text x="10" y="160" text-anchor="start" style="fill:var(--muted);font-size:13px;font-weight:700;">Uma possível "régua psicológica" (as distâncias reais são desconhecidas)</text><line x1="60" y1="205" x2="620" y2="205" style="stroke:currentColor;stroke-width:2"/><line x1="90" y1="115" x2="90" y2="198" style="stroke:var(--muted);stroke-dasharray:3 4"/><circle cx="90" cy="205" r="7" style="fill:var(--c2)"/><text x="90" y="209" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">1</text><line x1="215" y1="115" x2="150" y2="198" style="stroke:var(--muted);stroke-dasharray:3 4"/><circle cx="150" cy="205" r="7" style="fill:var(--c2)"/><text x="150" y="209" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">2</text><line x1="340" y1="115" x2="270" y2="198" style="stroke:var(--muted);stroke-dasharray:3 4"/><circle cx="270" cy="205" r="7" style="fill:var(--c2)"/><text x="270" y="209" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">3</text><line x1="465" y1="115" x2="500" y2="198" style="stroke:var(--muted);stroke-dasharray:3 4"/><circle cx="500" cy="205" r="7" style="fill:var(--c2)"/><text x="500" y="209" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">4</text><line x1="590" y1="115" x2="590" y2="198" style="stroke:var(--muted);stroke-dasharray:3 4"/><circle cx="590" cy="205" r="7" style="fill:var(--c2)"/><text x="590" y="209" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:700;">5</text><text x="210" y="240" text-anchor="middle" style="fill:var(--c2);font-size:12px;">distância curta</text><text x="385" y="240" text-anchor="middle" style="fill:var(--c2);font-size:12px;">distância longa</text></svg>
<figcaption>O item Likert fixa a <b>ordem</b> das categorias, não a distância entre elas. Por isso o item, sozinho, é tratado como variável ordinal.</figcaption>
</figure>

<h3>Por que o item é ordinal</h3>
<p>As categorias são ordenadas, mas ninguém garante que a distância entre "discordo totalmente" e "discordo" seja a mesma que entre "discordo" e "nem concordo nem discordo". Os números 1 a 5 são <i>rótulos ordenados</i>, não medidas. É por isso que Jamieson (2004) sustenta que o item Likert deve ser tratado como ordinal.</p>

<h3>Por que a soma é (aproximadamente) intervalar</h3>
<p>Ao somar vários itens, as irregularidades de cada régua se diluem e o escore total assume muitos valores possíveis, com distribuição mais suave. Carifio e Perla (2008) defendem que a <i>escala</i> (conjunto de itens), ao contrário do item isolado, pode ser tratada como intervalar. Isso é uma <b>convenção pragmática</b>, não uma prova: ela funciona bem quando os itens medem a mesma coisa e têm categorias suficientes. A literatura continua discutindo o tema.</p>

<table>
<tr><th></th><th>Item Likert</th><th>Escala Likert (somatória)</th></tr>
<tr><td>O que é</td><td>Uma afirmação + categorias de concordância</td><td>Soma ou média de vários itens</td></tr>
<tr><td>Nível de medida</td><td>Ordinal</td><td>Tratada como intervalar</td></tr>
<tr><td>Valores</td><td>1 a 5 (poucos)</td><td>Ex.: 10 itens → 10 a 50 (muitos)</td></tr>
<tr><td>Resumo adequado</td><td>Frequências, mediana</td><td>Média e desvio-padrão</td></tr>
</table>

<h3>Item Likert não é diferencial semântico</h3>
<p>No <b>item Likert</b> há uma afirmação e o respondente indica o grau de concordância (geralmente 5 pontos). No <b>diferencial semântico</b> há um conceito (por exemplo, "o tratamento") e pares de adjetivos opostos (eficiente ─ ineficiente), em geral com 7 pontos. Os dois geram variáveis ordinais, mas são formatos distintos (veja Friborg et al., 2006, para uma comparação).</p>

<h3>Agora em R</h3>
<p>Vamos gerar cinco itens ordinais assimétricos e somá-los. O total deve ter aparência de sino mesmo que cada item seja torto.</p>
<pre class="r" data-pacotes="psych">set.seed(321)
n &lt;- 600
theta &lt;- rnorm(n)                      # traço latente
gerar &lt;- function(carga, cortes) {
  latente &lt;- carga * theta + sqrt(1 - carga^2) * rnorm(n)
  as.integer(cut(latente, c(-Inf, cortes, Inf)))
}
itens &lt;- data.frame(
  i1 = gerar(0.8, c(-1.2, -0.4, 0.4, 1.2)),
  i2 = gerar(0.7, c(-1.0, -0.2, 0.5, 1.3)),
  i3 = gerar(0.7, c(-1.5, -0.8, -0.2, 0.6)),
  i4 = gerar(0.6, c(-0.8, 0.0, 0.8, 1.6)),
  i5 = gerar(0.6, c(0.2, 0.9, 1.5, 2.1))
)
total &lt;- rowSums(itens)               # escala somatória: valores de 5 a 25
round(c(media = mean(total), dp = sd(total), minimo = min(total), maximo = max(total)), 2)
round(psych::skew(total), 2)          # assimetria do total
hist(total, breaks = 5:25, main = "Escore total", xlab = "soma dos 5 itens")</pre>
<p>Observe: a média do total fica perto de 13,8, a assimetria é pequena (~0,15) e o histograma tem forma de sino, embora i5 sozinho seja muito torto. A soma "alisa" as irregularidades dos itens.</p>

<div class="quiz" data-correta="3">
  <p>Qual afirmação é a mais defensável?</p>
  <ol><li>Um item Likert de 5 pontos é intervalar, porque os números 1 a 5 estão igualmente espaçados</li><li>A escala somatória é ordinal, porque é feita de itens ordinais</li><li>O item é ordinal, mas a soma de muitos itens costuma ser tratada como intervalar por convenção</li></ol>
  <div class="explica">Os números igualmente espaçados são só codificação. A discussão sobre tratar a soma como intervalar é real, mas a convenção (Carifio e Perla, 2008) é amplamente aceita quando os itens medem a mesma coisa.</div>
</div>

<div class="sintese"><ul>
<li>Item Likert: categorias ordenadas, variável ordinal. Escala Likert: soma de itens, tratada como intervalar.</li>
<li>Os números 1 a 5 são rótulos ordenados; as distâncias reais são desconhecidas.</li>
<li>Diferencial semântico (adjetivos opostos, 7 pontos) é outro formato.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-3',
      titulo: 'Itens com valência negativa e inversão',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Numa escala de autoestima você encontra "Sinto-me bem comigo mesmo" e, mais adiante, "Às vezes acho que não presto para nada". Concordar com o primeiro indica autoestima alta; concordar com o segundo indica autoestima <i>baixa</i>. O segundo item tem <b>valência negativa</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> antes de somar, os itens precisam apontar todos no mesmo sentido. Itens de valência negativa são <b>invertidos</b> (recodificados) para que "mais" signifique sempre "mais do construto".</p></div>

<h3>Como inverter</h3>
<p>Para uma resposta \( x \) numa escala que vai de \( x_{\min} \) a \( x_{\max} \):</p>
<div class="formula">\[ x^{*} = (x_{\min} + x_{\max}) - x \]</div>
<p>Numa escala de 1 a 5, \( x^{*} = 6 - x \): 1 vira 5, 2 vira 4, 3 continua 3. A WHO recomenda esse procedimento, por exemplo, nos itens 3, 4 e 26 do WHOQOL-BREF (dor, necessidade de tratamento e sentimentos negativos), que têm valência negativa.</p>

<div class="exemplo"><h4>Conferindo a inversão</h4>
<p>Um respondente marcou 2 no item negativo. Isso equivale a "discordo" de uma afirmação negativa, ou seja, uma resposta de sentido <i>positivo</i>. Após a inversão: \( 6 - 2 = 4 \). Ele agora contribui com um valor alto, coerente com os demais itens positivos.</p></div>

<h3>Por que usar itens negativos, então?</h3>
<p>A razão é controlar a <b>aquiescência</b>: a tendência de algumas pessoas a concordar com tudo, independentemente do conteúdo. Se todos os itens forem positivos, essa tendência infla o escore. Misturar valências em tese a separa do traço.</p>
<p>O preço é alto, porém. Itens negativos tendem a confundir os respondentes (a dupla negação "não discordo" é difícil) e a gerar <b>fatores de método</b>: os itens negativos se agrupam entre si por causa da <i>redação</i>, não do conteúdo. Marsh (1996) mostrou que dois fatores "autoestima positiva" e "autoestima negativa" encontrados em análises exploratórias eram, na verdade, artefatos de redação; o modelo mais plausível era <i>um</i> fator de autoestima mais um efeito de método associado aos itens negativos. A análise fatorial exploratória não consegue modelar esses erros correlacionados, o que facilita a interpretação equivocada (Brown, 2015). Veja também Salazar (2015), Chyung et al. (2018) e Zeng et al. (2020).</p>

<div class="atencao"><p><b>Pegadinhas:</b> (1) esquecer de inverter produz correlações negativas entre itens e alfa artificialmente baixo; (2) inverter duas vezes desfaz o trabalho; (3) inverter um item que já estava em sentido positivo. Sempre confira o sinal das correlações entre itens depois de recodificar.</p></div>

<h3>Agora em R</h3>
<p>Vamos simular quatro itens, dos quais o terceiro é negativo (sua carga é negativa), e ver o efeito da inversão.</p>
<pre class="r" data-pacotes="psych">set.seed(77)
n &lt;- 500
theta &lt;- rnorm(n)
gerar &lt;- function(carga) {
  latente &lt;- carga * theta + sqrt(1 - carga^2) * rnorm(n)
  as.integer(cut(latente, c(-Inf, -1.1, -0.35, 0.35, 1.1, Inf)))
}
itens &lt;- data.frame(a = gerar(0.7), b = gerar(0.7), neg = gerar(-0.7), d = gerar(0.6))

round(cor(itens), 2)                         # note o sinal negativo na coluna neg
round(psych::alpha(itens)$total$raw_alpha, 2)   # alfa antes (o R pode avisar sobre correlações negativas)

itens$neg_inv &lt;- 6 - itens$neg               # inversão: (1 + 5) - x
corretos &lt;- itens[, c("a", "b", "neg_inv", "d")]
round(cor(corretos), 2)                      # agora todas positivas
round(psych::alpha(corretos)$total$raw_alpha, 2)

# alternativa: pedir ao psych que detecte e inverta sozinho
round(psych::alpha(itens[, c("a", "b", "neg", "d")], check.keys = TRUE)$total$raw_alpha, 2)</pre>
<p>Observe: antes da inversão o item <code>neg</code> correlaciona negativamente com os outros e o alfa fica muito baixo; depois de <code>6 - x</code>, as correlações ficam positivas e o alfa sobe bastante. <code>check.keys = TRUE</code> faz a mesma coisa automaticamente (use com cuidado: confira se o item invertido é realmente o negativo).</p>

<div class="quiz" data-correta="1">
  <p>Num item negativo de escala 0 a 4, a resposta 1 passa a valer:</p>
  <ol><li>3</li><li>1</li><li>4</li></ol>
  <div class="explica">\( x^{*}=(0+4)-1=3 \).</div>
</div>

<div class="sintese"><ul>
<li>Inversão: \( x^{*}=(x_{\min}+x_{\max})-x \); numa escala 1 a 5, \( 6-x \).</li>
<li>Itens negativos controlam aquiescência, mas podem criar fatores de método.</li>
<li>Sempre confira se, após a recodificação, as correlações entre itens ficaram positivas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-4',
      titulo: 'Descrevendo os itens',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Antes de qualquer modelo sofisticado, olhe seus itens um a um. Um item em que 58% das pessoas respondem "1" quase não diferencia ninguém: gasta espaço no questionário e pouco informa.</p>

<div class="ideia"><p><b>Ideia central:</b> a descrição de itens é um exame de saúde dos dados. Procure itens com respostas concentradas num extremo (efeito piso ou teto), muita falta de resposta ou distribuição muito torta.</p></div>

<table>
<tr><th>O que olhar</th><th>Por quê</th><th>Sinal de alerta (regra prática)</th></tr>
<tr><td>Frequência por categoria</td><td>Mostra o formato da distribuição</td><td>Categorias com quase nenhum caso</td></tr>
<tr><td>Dados faltantes</td><td>Itens difíceis ou constrangedores</td><td>Alta proporção de omissões</td></tr>
<tr><td>Média e desvio-padrão</td><td>Posição e variabilidade do item</td><td>Desvio-padrão muito baixo</td></tr>
<tr><td>Assimetria (<i>skew</i>) e curtose</td><td>Quão torta e quão pontuda é a distribuição</td><td>Valores absolutos grandes (por exemplo, acima de 1)</td></tr>
<tr><td>Efeito piso e teto</td><td>% de respostas na categoria mínima e máxima</td><td>Mais de ~15% numa categoria extrema (Terwee et al., 2007)</td></tr>
</table>

<figure class="diagrama">
<svg viewBox="0 0 720 230" width="720" role="img" aria-label="Distribuição de respostas de três itens"><text x="120" y="18" text-anchor="middle" style="fill:currentColor;font-size:12.5px;font-weight:700;">i5: efeito piso</text><line x1="20" y1="190" x2="220" y2="190" style="stroke:currentColor"/><rect x="28" y="51.52000000000001" width="28" height="138.48" rx="2" style="fill:var(--c4);opacity:.85"/><text x="42" y="46.52000000000001" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">58%</text><text x="42" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">1</text><rect x="66" y="130.48000000000002" width="28" height="59.519999999999996" rx="2" style="fill:var(--c1);opacity:.85"/><text x="80" y="125.48000000000002" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">25%</text><text x="80" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">2</text><rect x="104" y="165.52" width="28" height="24.479999999999997" rx="2" style="fill:var(--c1);opacity:.85"/><text x="118" y="160.52" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">10%</text><text x="118" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">3</text><rect x="142" y="177.52" width="28" height="12.479999999999999" rx="2" style="fill:var(--c1);opacity:.85"/><text x="156" y="172.52" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">5%</text><text x="156" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">4</text><rect x="180" y="184.72" width="28" height="5.279999999999999" rx="2" style="fill:var(--c1);opacity:.85"/><text x="194" y="179.72" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">2%</text><text x="194" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">5</text><text x="360" y="18" text-anchor="middle" style="fill:currentColor;font-size:12.5px;font-weight:700;">i1: aproximadamente simétrico</text><line x1="260" y1="190" x2="460" y2="190" style="stroke:currentColor"/><rect x="268" y="164.8" width="28" height="25.2" rx="2" style="fill:var(--c1);opacity:.85"/><text x="282" y="159.8" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">11%</text><text x="282" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">1</text><rect x="306" y="140.8" width="28" height="49.199999999999996" rx="2" style="fill:var(--c1);opacity:.85"/><text x="320" y="135.8" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">21%</text><text x="320" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">2</text><rect x="344" y="116.32000000000001" width="28" height="73.67999999999999" rx="2" style="fill:var(--c1);opacity:.85"/><text x="358" y="111.32000000000001" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">31%</text><text x="358" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">3</text><rect x="382" y="125.67999999999999" width="28" height="64.32000000000001" rx="2" style="fill:var(--c1);opacity:.85"/><text x="396" y="120.67999999999999" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">27%</text><text x="396" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">4</text><rect x="420" y="162.4" width="28" height="27.6" rx="2" style="fill:var(--c1);opacity:.85"/><text x="434" y="157.4" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">12%</text><text x="434" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">5</text><text x="600" y="18" text-anchor="middle" style="fill:currentColor;font-size:12.5px;font-weight:700;">i3: efeito teto</text><line x1="500" y1="190" x2="700" y2="190" style="stroke:currentColor"/><rect x="508" y="172.72" width="28" height="17.279999999999998" rx="2" style="fill:var(--c1);opacity:.85"/><text x="522" y="167.72" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">7%</text><text x="522" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">1</text><rect x="546" y="159.28" width="28" height="30.72" rx="2" style="fill:var(--c1);opacity:.85"/><text x="560" y="154.28" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">13%</text><text x="560" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">2</text><rect x="584" y="138.88" width="28" height="51.12" rx="2" style="fill:var(--c1);opacity:.85"/><text x="598" y="133.88" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">21%</text><text x="598" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">3</text><rect x="622" y="118" width="28" height="72" rx="2" style="fill:var(--c1);opacity:.85"/><text x="636" y="113" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">30%</text><text x="636" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">4</text><rect x="660" y="121.12" width="28" height="68.88" rx="2" style="fill:var(--c4);opacity:.85"/><text x="674" y="116.12" text-anchor="middle" style="fill:currentColor;font-size:11.5px;">29%</text><text x="674" y="207" text-anchor="middle" style="fill:var(--muted);font-size:12px;">5</text><text x="360" y="226" text-anchor="middle" style="fill:var(--muted);font-size:12px;">categoria de resposta (1 a 5); em laranja, categorias extremas com mais de 15% das respostas</text></svg>
<figcaption>Três itens simulados (n = 600). O primeiro e o terceiro têm categoria extrema muito concentrada: o item discrimina pouco naquele lado da escala.</figcaption>
</figure>

<h3>Valores de referência e cuidado</h3>
<p>Os limiares acima são <i>regras práticas</i>, não leis. Um item de alto risco ("já pensei em me machucar") pode ter 95% de respostas "nunca" na população geral e ainda assim ser clinicamente imprescindível. A descrição serve para <b>investigar</b>, não para excluir automaticamente.</p>

<h3>Agora em R</h3>
<p>Usamos o mesmo banco de cinco itens simulados da seção anterior. A função <code>psych::describe</code> entrega média, desvio-padrão, assimetria e curtose de uma vez.</p>
<pre class="r" data-pacotes="psych">set.seed(321)
n &lt;- 600
theta &lt;- rnorm(n)
gerar &lt;- function(carga, cortes) {
  latente &lt;- carga * theta + sqrt(1 - carga^2) * rnorm(n)
  as.integer(cut(latente, c(-Inf, cortes, Inf)))
}
itens &lt;- data.frame(
  i1 = gerar(0.8, c(-1.2, -0.4, 0.4, 1.2)),
  i2 = gerar(0.7, c(-1.0, -0.2, 0.5, 1.3)),
  i3 = gerar(0.7, c(-1.5, -0.8, -0.2, 0.6)),
  i4 = gerar(0.6, c(-0.8, 0.0, 0.8, 1.6)),
  i5 = gerar(0.6, c(0.2, 0.9, 1.5, 2.1))
)
# resumo numérico de todos os itens
psych::describe(itens)[, c("n", "mean", "sd", "skew", "kurtosis")]

# distribuição percentual de cada item (linhas = itens, colunas = categorias 1 a 5)
perc &lt;- t(sapply(itens, function(x) prop.table(table(factor(x, levels = 1:5)))))
round(100 * perc)

# efeito piso e teto: % nas categorias extremas
round(100 * cbind(piso = perc[, 1], teto = perc[, 5]))</pre>
<p>Observe que i5 tem média baixa (1,7), assimetria positiva alta (1,49) e 58% de respostas na categoria 1 (efeito piso); i3 tem assimetria negativa e quase 29% na categoria 5 (efeito teto); i1 é o mais equilibrado, com ambos os extremos próximos de 10%.</p>

<div class="quiz" data-correta="2">
  <p>Um item tem 60% das respostas na categoria 1 e assimetria +1,6. A leitura mais adequada é:</p>
  <ol><li>O item é excelente, pois quase todos concordam</li><li>Há efeito piso: o item discrimina pouco e merece revisão (embora possa ser mantido por razão de conteúdo)</li><li>É necessário excluir o item automaticamente</li></ol>
  <div class="explica">Concentração num extremo reduz a variabilidade e a informação do item. Mas a decisão final é conceitual e empírica, não automática.</div>
</div>

<div class="sintese"><ul>
<li>Descreva cada item: frequências, omissões, média, DP, assimetria, curtose, piso e teto.</li>
<li>Mais de ~15% nas categorias extremas sugere efeito piso ou teto.</li>
<li>Os limiares são guias para investigar, não regras de exclusão.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-5',
      titulo: 'Tipos de correlação: Pearson, tetracórica e policórica',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Quase tudo em psicometria parte de uma <b>matriz de correlações</b> entre itens. Mas "correlação" não é uma única conta. Qual usar quando os dois itens são "sim/não"? E quando um é "sim/não" e o outro é um tempo em minutos?</p>

<div class="ideia"><p><b>Ideia central:</b> a correlação de Pearson assume variáveis contínuas. Quando as variáveis são categorias, existem correlações próprias, que respondem a uma pergunta diferente: <b>qual seria a correlação entre as características contínuas "por trás" das categorias?</b></p></div>

<table>
<tr><th>Variável A</th><th>Variável B</th><th>Correlação</th><th>Ideia</th></tr>
<tr><td>Intervalar</td><td>Intervalar</td><td><b>Pearson</b> (r)</td><td>Associação linear entre os valores</td></tr>
<tr><td>Dicotômica (genuína)</td><td>Intervalar</td><td><b>Ponto-bisserial</b></td><td>Pearson com uma variável 0/1</td></tr>
<tr><td>Dicotômica (corte de uma contínua)</td><td>Intervalar</td><td><b>Bisserial</b></td><td>Estima a correlação com a contínua "escondida"</td></tr>
<tr><td>Dicotômica (genuína)</td><td>Dicotômica (genuína)</td><td><b>Phi (φ)</b></td><td>Pearson entre duas variáveis 0/1</td></tr>
<tr><td>Dicotômica (corte)</td><td>Dicotômica (corte)</td><td><b>Tetracórica</b></td><td>Correlação das duas contínuas escondidas</td></tr>
<tr><td>Ordinal (corte)</td><td>Ordinal (corte)</td><td><b>Policórica</b></td><td>Generalização da tetracórica para várias categorias</td></tr>
<tr><td>Ordinal (corte)</td><td>Intervalar</td><td><b>Poliserial</b></td><td>Generalização da bisserial</td></tr>
</table>
<p>"Genuína" quer dizer que a variável é de fato discreta (ter ou não ter cachorro). "Corte" quer dizer que há uma contínua por trás (gostar ou não de música erudita é um corte de um gosto contínuo).</p>

<h3>A ideia dos limiares</h3>
<p>Suponha que cada item é uma "fotografia grosseira" de uma variável contínua \( Z \), normal padrão, que não vemos. O respondente escolhe a categoria \( k \) se \( Z \) cair entre dois <b>limiares</b> (<i>thresholds</i>) \( \tau_{k-1} < Z \le \tau_k \). Com dois itens, as variáveis ocultas \( (Z_1, Z_2) \) seguem uma normal bivariada com correlação \( \rho \): a <b>correlação policórica</b> (tetracórica, se há duas categorias) é esse \( \rho \).</p>

<figure class="diagrama">
<svg viewBox="0 0 420 340" width="420" role="img" aria-label="Duas variáveis latentes normais cortadas por limiares formam uma tabela 2 por 2"><rect x="40" y="15" width="340" height="300" rx="6" style="fill:none;stroke:var(--muted)"/><ellipse cx="210" cy="165" rx="131.55075066300458" ry="65.77537533150229" transform="rotate(-45 210 165)" style="fill:var(--c1);opacity:.14;stroke:var(--c1)"/><ellipse cx="210" cy="165" rx="65.77537533150229" ry="32.887687665751145" transform="rotate(-45 210 165)" style="fill:var(--c1);opacity:.18"/><line x1="186.6" y1="15" x2="186.6" y2="315" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/><line x1="40" y1="136.4" x2="380" y2="136.4" style="stroke:var(--c2);stroke-width:2;stroke-dasharray:6 4"/><text x="186.6" y="30" text-anchor="middle" style="fill:var(--c2);font-size:13px;font-weight:700;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">τ₁</text><text x="368" y="130.4" text-anchor="middle" style="fill:var(--c2);font-size:13px;font-weight:700;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">τ₂</text><text x="95" y="55" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 1 = 0</text><text x="95" y="70" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 2 = 1</text><text x="325" y="55" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 1 = 1</text><text x="325" y="70" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 2 = 1</text><text x="95" y="290" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 1 = 0</text><text x="95" y="305" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 2 = 0</text><text x="325" y="290" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 1 = 1</text><text x="325" y="305" text-anchor="middle" style="fill:currentColor;font-size:12px;">item 2 = 0</text><text x="210" y="335" text-anchor="middle" style="fill:var(--muted);font-size:12.5px;">Z₁: traço contínuo por trás do item 1</text><text transform="translate(18 165) rotate(-90)" text-anchor="middle" style="fill:var(--muted);font-size:12.5px">Z₂: traço contínuo por trás do item 2</text></svg>
<figcaption>Modelo da correlação tetracórica: há uma normal bivariada (elipses) que nunca vemos. Só vemos em qual dos quatro quadrantes cada pessoa caiu. Os limiares τ saem das proporções marginais; a correlação ρ da elipse é a incógnita.</figcaption>
</figure>

<h3>Como se estima</h3>
<ol>
<li><b>Limiares:</b> saem das proporções marginais. Se 70% responderam "0" no item 1, então \( \tau_1 = \Phi^{-1}(0{,}70)\approx 0{,}52 \), onde \( \Phi^{-1} \) é a inversa da distribuição normal padrão.</li>
<li><b>Correlação:</b> escolhe-se o \( \rho \) que torna máxima a probabilidade de observar as contagens da tabela cruzada (máxima verossimilhança).</li>
</ol>
<p>Essa é a variante em duas etapas; o pacote psych faz exatamente isso (<code>tetrachoric</code>, <code>polychoric</code>). O pacote polycor tem <code>hetcor</code>, que escolhe sozinho a correlação apropriada para cada par de colunas e devolve uma matriz heterogênea; você a encontrará em materiais que usam o R para análise fatorial de itens ordinais.</p>

<p>Para ter em mente o que o \( \rho \) significa, veja a nuvem de pontos de uma normal bivariada. Mexa em ρ: a elipse da figura acima é a "silhueta" desta nuvem, que no caso dos itens nunca vemos inteira.</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.6}'></div>

<div class="atencao"><p><b>Pegadinha:</b> tetracórica e policórica <b>assumem</b> que por trás há uma normal bivariada. Se a característica oculta é fortemente assimétrica, ou se é de fato discreta, essa premissa falha. Em amostras pequenas (menos de 100) ou com células quase vazias na tabela cruzada, a estimativa também fica instável.</p></div>

<div class="quiz" data-correta="3">
  <p>Dois itens Likert de 5 pontos: qual correlação estima a relação entre os traços contínuos subjacentes?</p>
  <ol><li>Ponto-bisserial</li><li>Phi</li><li>Policórica</li></ol>
  <div class="explica">Para duas variáveis ordinais (cortes de contínuas) a policórica é a indicada. Ponto-bisserial e phi envolvem variáveis 0/1 genuínas.</div>
</div>

<div class="sintese"><ul>
<li>Pearson: contínuas. Phi e ponto-bisserial: discretas genuínas. Tetracórica, policórica, bisserial e poliserial: estimam a correlação das contínuas ocultas.</li>
<li>Modelo: normal bivariada cortada por limiares; limiares vêm das marginais, ρ por máxima verossimilhança.</li>
<li>Premissa: normalidade subjacente; cuidado com amostras pequenas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-6',
      titulo: 'Por que a escolha da correlação importa',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Duas pessoas analisam os mesmos cinco itens ordinais. Uma usa a correlação de Pearson (o padrão de qualquer programa), a outra usa a policórica. Os resultados serão iguais? Não, e a diferença não é detalhe: ela muda as cargas fatoriais, a confiabilidade e até o número de fatores que aparecem.</p>

<div class="ideia"><p><b>Ideia central:</b> o Pearson aplicado a itens <b>ordinais com poucas categorias</b> tende a <b>subestimar</b> a relação entre os traços latentes (atenuação). Com itens dicotômicos de dificuldades diferentes, o problema fica dramático.</p></div>

<h3>Caso 1: dois itens "sim/não" de dificuldades diferentes</h3>
<p>Imagine um item fácil (a maioria acerta) e um difícil (poucos acertam), ambos medindo o mesmo traço com correlação latente 0,60. Como o fácil quase não discrimina e o difícil também não, os acertos raramente coincidem nas células "certo-errado" e "errado-certo", e o phi fica muito abaixo de 0,60. Esse fenômeno gera os chamados <b>fatores de dificuldade</b>: agrupamentos espúrios de itens só porque têm dificuldades parecidas (McDonald e Ahlawat, 1974).</p>
<pre class="r" data-pacotes="psych">set.seed(55)
n &lt;- 2000
rho &lt;- 0.60
z1 &lt;- rnorm(n)
z2 &lt;- rho * z1 + sqrt(1 - rho^2) * rnorm(n)   # correlação latente = 0,60

facil   &lt;- as.integer(z1 &gt; -1.0)    # quase todos acertam
dificil &lt;- as.integer(z2 &gt;  1.2)    # quase ninguém acerta
table(facil, dificil)

round(cor(z1, z2), 2)                                      # a correlação latente (que não vemos)
round(cor(facil, dificil), 2)                              # phi (Pearson entre 0/1)
round(psych::tetrachoric(cbind(facil, dificil))$rho[1, 2], 2)   # tetracórica</pre>
<p>Observe: a latente é 0,58 na amostra; o phi desaba para 0,14, enquanto a tetracórica recupera 0,58. O Pearson praticamente "perdeu" a relação.</p>

<h3>Caso 2: dois itens ordinais de cinco categorias</h3>
<pre class="r" data-pacotes="psych">set.seed(99)
n &lt;- 2000
rho &lt;- 0.60
z1 &lt;- rnorm(n)
z2 &lt;- rho * z1 + sqrt(1 - rho^2) * rnorm(n)
a &lt;- as.integer(cut(z1, c(-Inf, -0.5, 0.2, 0.9, 1.5, Inf)))   # 5 categorias
b &lt;- as.integer(cut(z2, c(-Inf, 0.4, 1.0, 1.6, 2.2, Inf)))    # 5 categorias, assimétrico
table(a, b)

round(cor(z1, z2), 3)                                    # latente
round(cor(a, b), 3)                                      # Pearson nos códigos 1 a 5
round(psych::polychoric(cbind(a, b))$rho[1, 2], 3)      # policórica</pre>
<p>Observe: com cinco categorias o Pearson é 0,511, a latente 0,603 e a policórica 0,619. A atenuação é menor que no caso dicotômico, mas ainda existe.</p>

<h3>Caso 3: efeito sobre a análise fatorial</h3>
<p>Voltemos aos cinco itens simulados (cargas verdadeiras 0,8; 0,7; 0,7; 0,6; 0,6). Vamos comparar a matriz de correlações de Pearson com a policórica e as cargas de uma análise fatorial de um fator.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)        # webR não tem processamento paralelo; no seu R pode omitir
set.seed(321)
n &lt;- 600
theta &lt;- rnorm(n)
gerar &lt;- function(carga, cortes) {
  latente &lt;- carga * theta + sqrt(1 - carga^2) * rnorm(n)
  as.integer(cut(latente, c(-Inf, cortes, Inf)))
}
itens &lt;- data.frame(
  i1 = gerar(0.8, c(-1.2, -0.4, 0.4, 1.2)),
  i2 = gerar(0.7, c(-1.0, -0.2, 0.5, 1.3)),
  i3 = gerar(0.7, c(-1.5, -0.8, -0.2, 0.6)),
  i4 = gerar(0.6, c(-0.8, 0.0, 0.8, 1.6)),
  i5 = gerar(0.6, c(0.2, 0.9, 1.5, 2.1))
)
r_pearson &lt;- cor(itens)
r_poli    &lt;- psych::polychoric(itens)$rho

media_fora_diag &lt;- function(m) mean(m[lower.tri(m)])
round(c(pearson = media_fora_diag(r_pearson), policorica = media_fora_diag(r_poli),
        verdadeira = mean(combn(c(.8, .7, .7, .6, .6), 2, prod))), 3)

carga_p &lt;- psych::fa(r_pearson, nfactors = 1, n.obs = n)$loadings[, 1]
carga_c &lt;- psych::fa(r_poli,    nfactors = 1, n.obs = n)$loadings[, 1]
round(rbind(verdadeira = c(.8, .7, .7, .6, .6), pearson = carga_p, policorica = carga_c), 2)</pre>
<p>Observe: a média das correlações é 0,39 (Pearson), 0,45 (policórica) e 0,46 (verdadeira). As cargas de Pearson são todas menores que as verdadeiras (por exemplo, i5: 0,54 contra 0,60), e as policóricas ficam bem mais próximas.</p>

<div class="exemplo"><h4>Regra prática</h4>
<p>Itens com <b>até 5 categorias</b>, sobretudo assimétricos: prefira a correlação policórica (ou tetracórica) e métodos de estimação para dados ordinais (veja o <a href="#/psicometria/7/7-1">capítulo 7</a>). Itens com 7 ou mais categorias e distribuição razoavelmente simétrica: o Pearson costuma funcionar bem. Esta é uma simplificação: a diferença também depende do tamanho da amostra e do modelo (Flora e Curran, 2004; Rhemtulla et al., 2012).</p></div>

<div class="quiz" data-correta="1">
  <p>Dois itens dicotômicos, um muito fácil e outro muito difícil, medem o mesmo traço. O phi entre eles tende a ser:</p>
  <ol><li>Bem menor que a correlação latente</li><li>Igual à correlação latente</li><li>Maior que a correlação latente</li></ol>
  <div class="explica">Dificuldades muito diferentes limitam o valor máximo possível do phi, que subestima a relação latente. A tetracórica corrige isso (sob normalidade subjacente).</div>
</div>

<div class="sintese"><ul>
<li>Pearson em itens ordinais curtos subestima a relação latente; com dicotômicos de dificuldades distintas, a distorção é grande.</li>
<li>Efeito colateral: cargas menores e possíveis "fatores de dificuldade".</li>
<li>Para poucas categorias, use policórica/tetracórica; com 7+ categorias simétricas, Pearson costuma servir.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-7',
      titulo: 'Um caso real: o WHOQOL-BREF',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>O <b>WHOQOL-BREF</b> é um dos instrumentos mais usados para medir qualidade de vida. Ele reúne tudo o que vimos neste capítulo: itens Likert de 5 pontos, itens negativos e um escore somado por domínios.</p>

<h3>Como foi construído</h3>
<p>A OMS organizou um projeto colaborativo em 15 centros de diferentes continentes para criar uma medida internacional que tratasse a qualidade de vida como um construto <b>subjetivo e multidimensional</b>, com dimensões positivas (mobilidade, autoestima) e negativas (dor, fadiga). O resultado foi o WHOQOL-100 e sua versão abreviada, com <b>26 itens</b>, o WHOQOL-BREF (usado, por exemplo, em estudos com estudantes e residentes da área da saúde no projeto VERAS, no Brasil).</p>

<h3>Estrutura de domínios e escoragem</h3>
<table>
<tr><th>Domínio</th><th>Itens</th><th>Nº de itens</th></tr>
<tr><td>Físico</td><td>3, 4, 10, 15, 16, 17, 18</td><td>7</td></tr>
<tr><td>Psicológico</td><td>5, 6, 7, 11, 19, 26</td><td>6</td></tr>
<tr><td>Relações sociais</td><td>20, 21, 22</td><td>3</td></tr>
<tr><td>Meio ambiente</td><td>8, 9, 12, 13, 14, 23, 24, 25</td><td>8</td></tr>
<tr><td>Gerais (fora dos domínios)</td><td>1 (qualidade de vida), 2 (satisfação com a saúde)</td><td>2</td></tr>
</table>
<ul>
<li><b>Valência negativa:</b> os itens 3 (dor), 4 (necessidade de tratamento) e 26 (sentimentos negativos) são invertidos (\( 6-x \)) para que valores altos signifiquem melhor qualidade de vida.</li>
<li><b>Escore do domínio:</b> soma (ou média) dos itens do domínio, tratados como intervalares por convenção, embora sejam, no máximo, ordinais. A OMS multiplica a média por 4 para aproximar do WHOQOL-100 (escala 4 a 20) e permite transformar em 0 a 100 para comparar domínios de tamanhos diferentes: \( \text{escore}_{0\text{-}100}=(\text{escore}-4)\times\frac{100}{16} \).</li>
</ul>
<p>Cuidado: análises fatoriais com dados reais nem sempre reproduzem os quatro domínios propostos pela OMS (alguns itens migram de domínio). Isso não é "erro": é evidência empírica a ser discutida (capítulos 5 a 7).</p>

<h3>Agora em R</h3>
<p>Vamos calcular o escore do domínio <b>físico</b> para três respondentes fictícios, com inversão dos itens 3 e 4 e transformação para 0 a 100.</p>
<pre class="r"># respostas (1 a 5) de três pessoas aos itens do domínio físico: 3, 4, 10, 15, 16, 17, 18
resp &lt;- data.frame(
  q3  = c(1, 4, 2), q4 = c(2, 5, 1), q10 = c(4, 2, 5),
  q15 = c(5, 3, 4), q16 = c(4, 2, 5), q17 = c(5, 3, 4), q18 = c(4, 2, 5)
)
resp$q3 &lt;- 6 - resp$q3      # itens negativos invertidos
resp$q4 &lt;- 6 - resp$q4
media &lt;- rowMeans(resp)     # média dos 7 itens (1 a 5)
dominio &lt;- media * 4         # escala 4 a 20
escore100 &lt;- (dominio - 4) * 100 / 16
round(data.frame(media, dominio, escore100), 1)</pre>
<p>Observe que a primeira pessoa, com pouca dor e pouca necessidade de tratamento (já invertidos) e respostas altas nos demais itens, atinge cerca de 86 em 100; a segunda, com muita dor, fica em torno de 29.</p>

<div class="quiz" data-correta="1">
  <p>No WHOQOL-BREF, uma pessoa respondeu 5 ao item 3 ("dor impede de fazer o que precisa"). Após a inversão, o valor usado no escore é:</p>
  <ol><li>1</li><li>5</li><li>3</li></ol>
  <div class="explica">\( 6-5=1 \): muita dor corresponde a baixa qualidade de vida naquele item.</div>
</div>

<div class="sintese"><ul>
<li>WHOQOL-BREF: 26 itens Likert de 5 pontos, 4 domínios (físico, psicológico, relações sociais, meio ambiente) e 2 itens gerais.</li>
<li>Itens 3, 4 e 26 são invertidos; escore do domínio = média × 4 (4 a 20) e, opcionalmente, 0 a 100.</li>
<li>A estrutura teórica de 4 domínios é hipótese a testar, não fato.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-8',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Conceituais e de cálculo primeiro; depois os de R.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Classifique cada variável como dicotômica, politômica (nominal ou ordinal) ou intervalar: (a) acertou a questão (0/1); (b) satisfação com o sono (nada ... muito); (c) cor dos olhos; (d) tempo de reação em ms; (e) escore total de uma escala de 10 itens (10 a 50).</p>
  <details><summary>Dica</summary><p>Conte as categorias e veja se há ordem e distância igual.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) dicotômica; (b) politômica ordinal; (c) politômica nominal; (d) intervalar (razão); (e) intervalar, por convenção (soma de itens).</p>
  <p><b>Resposta:</b> dicotômica; politômica ordinal; politômica nominal; intervalar; intervalar (convenção).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Inverta as respostas 1, 2, 4 e 5 de um item negativo numa escala de 1 a 5, e as respostas 0, 1 e 3 numa escala de 0 a 3.</p>
  <details><summary>Dica</summary><p>\( x^{*}=(x_{\min}+x_{\max})-x \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Escala 1 a 5: \( 6-1=5 \), \( 6-2=4 \), \( 6-4=2 \), \( 6-5=1 \). Escala 0 a 3: \( 3-0=3 \), \( 3-1=2 \), \( 3-3=0 \).</p>
  <p><b>Resposta:</b> 5, 4, 2, 1 e 3, 2, 0.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Uma escala tem 12 itens Likert de 1 a 5, dos quais 3 foram invertidos. Qual o intervalo possível do escore total? Se um respondente marcou 4 em todos os 12 itens (já recodificados), qual o escore médio por item?</p>
  <details><summary>Dica</summary><p>Mínimo é \( 12\times 1 \); máximo é \( 12\times 5 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Mínimo \( 12\times1=12 \); máximo \( 12\times5=60 \). Total do respondente: \( 12\times4=48 \); média por item: \( 48/12=4 \).</p>
  <p><b>Resposta:</b> de 12 a 60; média 4.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Em um item, 70% das pessoas responderam "0" e 30% "1". Qual o limiar \( \tau \) da variável latente normal padrão que reproduz essas proporções? (Use \( \Phi^{-1}(0{,}70)\approx 0{,}524 \).)</p>
  <details><summary>Dica</summary><p>O limiar separa os 70% de baixo dos 30% de cima da normal padrão.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( P(Z\le\tau)=0{,}70 \), logo \( \tau=\Phi^{-1}(0{,}70)\approx0{,}524 \). Quem tem \( Z>0{,}524 \) responde "1".</p>
  <p><b>Resposta:</b> \( \tau\approx0{,}52 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Um item de 5 categorias tem 62% das respostas na categoria 1 e 24% na categoria 2. Que problema isso sugere, e o que você faria antes de decidir excluí-lo?</p>
  <details><summary>Dica</summary><p>Pense em efeito piso e em relevância clínica do conteúdo.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Há efeito piso: 62% na categoria mínima (acima de ~15%), distribuição muito assimétrica e pouca variabilidade. Antes de excluir: verificar o conteúdo (pode ser importante, mas raro na população), examinar se a amostra é adequada (talvez a população-alvo tenha mais variação), verificar a correlação item-total e o desempenho em subgrupos.</p>
  <p><b>Resposta:</b> efeito piso; investigar antes de excluir.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>6.</b> Explique em palavras por que o phi entre dois itens dicotômicos de dificuldades muito diferentes não pode chegar a 1, mesmo que ambos dependam do mesmo traço.</p>
  <details><summary>Dica</summary><p>Se 95% acertam um item e 5% acertam o outro, que combinações de respostas existem?</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Para que phi fosse 1, seria preciso que todas as pessoas que acertam o item difícil também acertassem o fácil, e que os que erram o fácil errassem o difícil, <i>com as mesmas proporções</i>. Mas as proporções marginais são diferentes (95% e 5%): no máximo 5% das pessoas podem acertar os dois, e sempre sobram 90% acertando só o fácil. Isso força células "só um acertou" e impede phi igual a 1. O valor máximo possível de phi depende das marginais.</p>
  <p><b>Resposta:</b> as marginais diferentes limitam o phi máximo.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>7. (R)</b> Crie um vetor de 200 respostas inteiras de 1 a 5 com <code>sample</code> (semente 5) e mostre a tabela de frequências e as proporções.</p>
  <details><summary>Dica</summary><p>Use <code>sample(1:5, 200, replace = TRUE)</code>, <code>table</code> e <code>prop.table</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Sorteamos com reposição, contamos e dividimos pelo total. Como o sorteio é uniforme, cada categoria deve ficar perto de 20%.</p>
<pre class="r">set.seed(5)
resp &lt;- sample(1:5, 200, replace = TRUE)
table(resp)
round(prop.table(table(resp)), 2)</pre>
  <p><b>Resposta:</b> proporções em torno de 0,20 cada.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R)</b> Simule 3 itens de 5 categorias a partir de um traço (cargas 0,7; 0,7; -0,6), com <code>set.seed(8)</code>. Mostre a matriz de correlações, inverta o terceiro item e calcule o alfa de Cronbach antes e depois.</p>
  <details><summary>Dica</summary><p>Carga negativa produz item negativo. Inversão: <code>6 - x</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Geramos a variável latente de cada item com sua carga, cortamos em 5 categorias, invertemos o terceiro e comparamos os alfas. Esperamos alfa baixo (ou até negativo) antes e bem maior depois.</p>
<pre class="r" data-pacotes="psych">set.seed(8)
n &lt;- 500
theta &lt;- rnorm(n)
gerar &lt;- function(carga) {
  latente &lt;- carga * theta + sqrt(1 - carga^2) * rnorm(n)
  as.integer(cut(latente, c(-Inf, -1.1, -0.35, 0.35, 1.1, Inf)))
}
it &lt;- data.frame(x1 = gerar(0.7), x2 = gerar(0.7), x3 = gerar(-0.6))
round(cor(it), 2)
suppressWarnings(round(psych::alpha(it)$total$raw_alpha, 2))   # antes
it$x3 &lt;- 6 - it$x3
round(psych::alpha(it)$total$raw_alpha, 2)                     # depois</pre>
  <p><b>Resposta:</b> alfa baixo antes (correlações negativas) e em torno de 0,7 depois (0,67 na simulação).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Replique o Caso 1 da seção anterior com <code>set.seed(31)</code>, correlação latente 0,7, item fácil com corte -1,5 e difícil com corte 1,5. Compare phi e tetracórica. O que acontece com o phi?</p>
  <details><summary>Dica</summary><p>Use <code>psych::tetrachoric(cbind(x, y))$rho[1, 2]</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Com cortes tão extremos e em lados opostos, quase ninguém erra o fácil <i>e</i> acerta o difícil, e a célula "certo nos dois" é pequena: phi fica muito abaixo da correlação latente (cerca de 0,07). A tetracórica é bem maior (cerca de 0,49); ainda subestima 0,70 porque a célula "fácil errado e difícil certo" quase não tem casos, o que deixa a estimativa instável.</p>
<pre class="r" data-pacotes="psych">set.seed(31)
n &lt;- 3000
rho &lt;- 0.70
z1 &lt;- rnorm(n)
z2 &lt;- rho * z1 + sqrt(1 - rho^2) * rnorm(n)
x &lt;- as.integer(z1 &gt; -1.5)
y &lt;- as.integer(z2 &gt;  1.5)
round(c(latente = cor(z1, z2), phi = cor(x, y),
        tetracorica = psych::tetrachoric(cbind(x, y))$rho[1, 2]), 2)</pre>
  <p><b>Resposta:</b> phi \(\approx 0{,}07\) e tetracórica \(\approx 0{,}49\), ambas abaixo de 0,70, mas a tetracórica é muito menos atenuada.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Para o banco do Caso 3 (mesma simulação, <code>set.seed(321)</code>), reduza o número de categorias a duas (1-3 vs 4-5, depois "dicotomize" todos os itens) e compare a média das correlações de Pearson e policóricas (tetracóricas). A diferença cresce ou diminui quando há menos categorias?</p>
  <details><summary>Dica</summary><p>Dicotomize com <code>as.integer(x &gt;= 4)</code>. Para tetracóricas, use <code>psych::tetrachoric(itens_bin)$rho</code> com <code>options(mc.cores = 1)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Com menos categorias, o Pearson perde mais informação e a atenuação aumenta; a tetracórica continua perto da correlação latente (sob normalidade subjacente). Esperamos que a diferença entre as duas médias cresça.</p>
<pre class="r" data-pacotes="psych,GPArotation">options(mc.cores = 1)
set.seed(321)
n &lt;- 600
theta &lt;- rnorm(n)
gerar &lt;- function(carga, cortes) {
  latente &lt;- carga * theta + sqrt(1 - carga^2) * rnorm(n)
  as.integer(cut(latente, c(-Inf, cortes, Inf)))
}
itens &lt;- data.frame(
  i1 = gerar(0.8, c(-1.2, -0.4, 0.4, 1.2)),
  i2 = gerar(0.7, c(-1.0, -0.2, 0.5, 1.3)),
  i3 = gerar(0.7, c(-1.5, -0.8, -0.2, 0.6)),
  i4 = gerar(0.6, c(-0.8, 0.0, 0.8, 1.6)),
  i5 = gerar(0.6, c(0.2, 0.9, 1.5, 2.1))
)
bin &lt;- as.data.frame(lapply(itens, function(x) as.integer(x &gt;= 4)))
fora &lt;- function(m) mean(m[lower.tri(m)])
round(c(pearson5 = fora(cor(itens)), poli5 = fora(psych::polychoric(itens)$rho),
        pearson2 = fora(cor(bin)),   tetra2 = fora(psych::tetrachoric(bin)$rho)), 3)</pre>
  <p><b>Resposta:</b> a lacuna entre Pearson e tetracórica (2 categorias) é bem maior que entre Pearson e policórica (5 categorias).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-9',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia ou fórmula</th></tr>
<tr><td>Tipos de variável</td><td>Dicotômica (2 categorias), politômica (3+), intervalar (distâncias iguais)</td></tr>
<tr><td>Item Likert × escala Likert</td><td>Item: ordinal. Escala: soma/média de itens, tratada como intervalar (convenção)</td></tr>
<tr><td>Inversão de item negativo</td><td>\( x^{*}=(x_{\min}+x_{\max})-x \); 1 a 5: \( 6-x \)</td></tr>
<tr><td>Descrição de itens</td><td>Frequências, omissões, média, DP, assimetria, curtose; piso/teto &gt; ~15%</td></tr>
<tr><td>Pearson</td><td>Entre variáveis contínuas; ponto-bisserial e phi quando há 0/1 genuíno</td></tr>
<tr><td>Tetracórica / policórica</td><td>Correlação das contínuas ocultas por trás de 2 / várias categorias (normal bivariada cortada por limiares)</td></tr>
<tr><td>Limiar</td><td>\( \tau=\Phi^{-1}(\text{proporção acumulada})\)</td></tr>
<tr><td>Por que importa</td><td>Pearson em itens curtos e assimétricos subestima a relação latente e as cargas</td></tr>
</table>

<table>
<tr><th>Função R</th><th>Uso</th></tr>
<tr><td><code>psych::describe</code></td><td>Média, DP, assimetria, curtose de cada item</td></tr>
<tr><td><code>prop.table(table(x))</code></td><td>Distribuição percentual</td></tr>
<tr><td><code>6 - x</code></td><td>Inverter item de 1 a 5</td></tr>
<tr><td><code>psych::alpha(..., check.keys = TRUE)</code></td><td>Detecta e inverte itens negativos</td></tr>
<tr><td><code>psych::tetrachoric</code>, <code>psych::polychoric</code></td><td>Matriz de correlações de itens dicotômicos e ordinais</td></tr>
<tr><td><code>polycor::hetcor</code></td><td>Matriz com o tipo de correlação adequado a cada par</td></tr>
</table>

<div class="sintese"><ul>
<li>Conheça o tipo e a distribuição de cada item antes de modelar.</li>
<li>Itens negativos: invertê-los, mas desconfiar de fatores de método.</li>
<li>Para itens ordinais curtos, use correlações policóricas. Próximo capítulo: <a href="#/psicometria/3/3-1">construção de escalas</a>.</li>
</ul></div>

<p><b>Referências do capítulo:</b> Stevens (1946) <i>Science</i>, 103; Jamieson (2004) <i>Medical Education</i>, 38; Carifio e Perla (2008) <i>Medical Education</i>, 42; Friborg et al. (2006) <i>Personality and Individual Differences</i>, 40; Marsh (1996) <i>Journal of Personality and Social Psychology</i>, 70; Salazar (2015) <i>Psicothema</i>, 27; Chyung et al. (2018) <i>Performance Improvement</i>, 57; Zeng et al. (2020) <i>Frontiers in Psychology</i>, 11; Terwee et al. (2007) <i>Journal of Clinical Epidemiology</i>, 60; McDonald e Ahlawat (1974) <i>British Journal of Mathematical and Statistical Psychology</i>, 27; Flora e Curran (2004) <i>Psychological Methods</i>, 9; Rhemtulla et al. (2012) <i>Psychological Methods</i>, 17; Brown (2015) <i>CFA for Applied Research</i>; Revelle, pacote psych.</p>
`,
    },
  ],
});
