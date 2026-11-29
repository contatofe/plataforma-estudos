registrarCapitulo('estatistica', {
  n: 1,
  titulo: 'Questões de significância: valor p, poder e tamanho de efeito',
  objetivos: [
    'Entender a lógica do teste de hipótese nula e dos dois tipos de erro',
    'Planejar um estudo: poder (n para detectar um efeito) e precisão (n para uma margem de erro)',
    'Interpretar corretamente o valor p e o intervalo de confiança, e saber o que eles não dizem',
    'Distinguir significância estatística de significância prática com tamanhos de efeito (d de Cohen, RESI)',
    'Reconhecer por que, com n enorme, tudo fica "significativo", e discutir as questões éticas do tamanho de amostra',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '1-1',
      titulo: 'A lógica da inferência e o teste de hipótese nula',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Um remédio novo parece funcionar em 40 pacientes: 28 melhoraram, contra 22 no grupo-controle. Foi o remédio ou foi o acaso? Nenhuma amostra responde isso com certeza. A <b>inferência estatística</b> é a ciência de tirar conclusões sobre uma população a partir de uma amostra, <b>dizendo quanta incerteza resta</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o teste de hipótese nula funciona como uma prova por absurdo probabilística. Suponho que "não há efeito" e pergunto: se isso fosse verdade, resultados como o meu seriam raros? Se forem raros demais, desconfio da suposição.</p></div>

<h3>Os passos do teste</h3>
<ol>
<li>Formule a <b>hipótese nula</b> \( H_0 \) (nenhum efeito, nenhuma diferença) e a <b>alternativa</b> \( H_1 \) (existe efeito).</li>
<li>Fixe o <b>nível de significância</b> \( \alpha \) (costuma ser 0,05) <i>antes</i> de olhar os dados.</li>
<li>Calcule uma <b>estatística de teste</b> (\( z \), \( t \), \( F \), \( \chi^2 \)…) e o <b>valor p</b>.</li>
<li>Se \( p\le\alpha \), rejeite \( H_0 \); senão, <b>não rejeite</b> (e isso não é provar \( H_0 \)).</li>
</ol>

<h3>Dois erros possíveis</h3>
<table>
<tr><th></th><th>\( H_0 \) é verdadeira</th><th>\( H_0 \) é falsa</th></tr>
<tr><td><b>Rejeito \( H_0 \)</b></td><td>Erro tipo I, probabilidade \( \alpha \)</td><td>Acerto, probabilidade \( 1-\beta \) = <b>poder</b></td></tr>
<tr><td><b>Não rejeito \( H_0 \)</b></td><td>Acerto, probabilidade \( 1-\alpha \)</td><td>Erro tipo II, probabilidade \( \beta \)</td></tr>
</table>
<p>Essa abordagem é a de <b>Neyman-Pearson</b>, chamada de <b>frequentista</b> (ou clássica): as probabilidades \( \alpha \) e \( \beta \) descrevem o que acontece <i>em muitas repetições imaginárias do estudo</i>. Ela tem dois contrapontos famosos. Um é a proposta de Cohen (1990), que pede para olhar além de "existe efeito?" e medir <b>quão grande</b> ele é (veremos adiante). O outro é a inferência bayesiana, que atualiza crenças com os dados e não depende de repetições infinitas.</p>

<p>No visual, mexa em α e na estatística observada. A região vermelha é a de rejeição; o p-valor é a área além da estatística observada, sob \( H_0 \).</p>
<div class="viz" data-viz="teste" data-params='{"alfa":0.05,"lado":"bilateral"}'></div>

<h3>Agora em R</h3>
<p>Vamos ver \( \alpha \) e o poder como <i>frequências de longo prazo</i>: repetimos 5000 estudos fictícios, com \( H_0 \) verdadeira e com um efeito real.</p>
<pre class="r">set.seed(2024)
nsim &lt;- 5000   # numero de estudos simulados
n &lt;- 30        # tamanho de cada estudo
# teste t de uma amostra, H0: media = 0
p_h0 &lt;- replicate(nsim, t.test(rnorm(n, mean = 0,   sd = 1))$p.value)  # H0 verdadeira
p_h1 &lt;- replicate(nsim, t.test(rnorm(n, mean = 0.5, sd = 1))$p.value)  # efeito real d = 0,5
mean(p_h0 &lt; 0.05)   # erro tipo I: deve ficar perto de alfa = 0,05
mean(p_h1 &lt; 0.05)   # poder estimado por simulacao
power.t.test(n = n, delta = 0.5, sd = 1, type = "one.sample")$power   # poder exato
hist(p_h0, breaks = 20, main = "p-valores com H0 verdadeira", xlab = "p")
hist(p_h1, breaks = 20, main = "p-valores com efeito d = 0,5", xlab = "p")</pre>
<p>O que observar: com \( H_0 \) verdadeira, cerca de 4,5% dos estudos rejeitam por puro acaso (perto dos 5% planejados) e o histograma é plano. Com o efeito real, cerca de 76% rejeitam (a fórmula exata dá 75,4%) e os p-valores se empilham perto de zero.</p>

<div class="quiz" data-correta="2">
  <p>Um pesquisador fixa α = 0,05 e roda 100 testes em que \( H_0 \) é verdadeira em todos. Quantas rejeições falsas ele deve esperar?</p>
  <ol><li>Nenhuma, porque \( H_0 \) é verdadeira</li><li>Cerca de 5</li><li>Cerca de 95</li></ol>
  <div class="explica">α é justamente a taxa de rejeição quando \( H_0 \) é verdadeira. Em 100 testes, espera-se por volta de 5 erros tipo I. Por isso testes múltiplos exigem cuidado.</div>
</div>

<div class="sintese"><ul>
<li>Teste de hipótese nula: supor \( H_0 \), medir quão raros seriam os dados e decidir com um α fixado antes.</li>
<li>Erro tipo I (α) é rejeitar \( H_0 \) verdadeira; erro tipo II (β) é não rejeitar \( H_0 \) falsa; poder = 1 − β.</li>
<li>Essas probabilidades são frequências de longo prazo, em repetições hipotéticas do estudo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-2',
      titulo: 'O sistema fechado: n, α, tamanho de efeito e poder',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Antes de gastar dois anos e muito dinheiro num estudo, uma pergunta: com a amostra que consigo recrutar, eu teria alguma chance de enxergar o efeito que me interessa?</p>

<div class="ideia"><p><b>Ideia central:</b> quatro quantidades estão amarradas: o <b>tamanho de amostra</b> \( n \), o <b>nível de significância</b> \( \alpha \), o <b>tamanho de efeito</b> e o <b>poder</b> \( 1-\beta \). Fixadas três, a quarta fica determinada (Borenstein et al., 2008). Planejar um estudo é escolher o melhor equilíbrio entre elas.</p></div>

<h3>O que cada uma faz com o poder</h3>
<table>
<tr><th>Se você…</th><th>o poder…</th><th>Por quê</th></tr>
<tr><td>aumenta \( n \)</td><td>sobe</td><td>o erro-padrão diminui e as distribuições sob \( H_0 \) e \( H_1 \) se afastam</td></tr>
<tr><td>aumenta o tamanho de efeito</td><td>sobe</td><td>efeitos grandes são fáceis de ver</td></tr>
<tr><td>aumenta α</td><td>sobe</td><td>a regra de rejeição fica mais permissiva (mas há mais erro tipo I)</td></tr>
<tr><td>usa teste unilateral</td><td>sobe</td><td>todo o α fica de um lado só (só vale com justificativa prévia)</td></tr>
<tr><td>reduz a variabilidade (medidas repetidas, bom controle)</td><td>sobe</td><td>o ruído diminui</td></tr>
<tr><td>desbalanceia os grupos</td><td>cai</td><td>o "n efetivo" fica mais perto do grupo menor</td></tr>
</table>
<p>Brinque com o visual: a curva roxa é \( H_1 \), a preta é \( H_0 \). O poder é a área roxa à direita da linha crítica.</p>
<div class="viz" data-viz="poder" data-params='{"d":0.5,"n":30,"alfa":0.05,"lado":"bilateral","amostras":2}'></div>

<div class="atencao"><p><b>Pegadinha:</b> o "tamanho de efeito" do planejamento <b>não</b> é o efeito que você espera achar nos dados. É o <b>menor efeito que ainda importaria</b> na prática (a diferença mínima clinicamente relevante). Se o efeito real for maior, o poder real será maior que o planejado; se for menor, será menor.</p></div>

<h3>Agora em R</h3>
<p>O pacote <code>pwr</code> resolve a "quarta quantidade". Basta deixar de fora o que você quer descobrir (para o α, passe <code>sig.level = NULL</code>). Usamos o \( d \) de Cohen, a diferença entre médias medida em desvios-padrão.</p>
<pre class="r" data-pacotes="pwr">library(pwr)
# duas amostras, teste t bilateral: dados tres elementos, descobrimos o quarto
pwr.t.test(d = 0.5, n = 30, sig.level = 0.05)$power                    # poder
pwr.t.test(d = 0.5, power = 0.80, sig.level = 0.05)$n                  # n por grupo
pwr.t.test(n = 30, power = 0.80, sig.level = 0.05)$d                   # menor d detectavel
pwr.t.test(d = 0.5, n = 30, power = 0.80, sig.level = NULL)$sig.level  # alfa necessario
# curvas de poder por n, para tres tamanhos de efeito
n &lt;- 5:200
d_vals &lt;- c(0.2, 0.5, 0.8)
pod &lt;- sapply(d_vals, function(d) pwr.t.test(d = d, n = n, sig.level = 0.05)$power)
matplot(n, pod, type = "l", lty = 1, lwd = 2, col = 1:3, xlab = "n por grupo", ylab = "poder")
abline(h = 0.8, lty = 2)
legend("bottomright", legend = paste("d =", d_vals), col = 1:3, lty = 1, lwd = 2)</pre>
<p>O que observar: com 30 por grupo e \( d=0{,}5 \) o poder é só 48%. Para 80% seriam necessários cerca de 64 por grupo. Com 30 por grupo, só efeitos de \( d\approx0{,}74 \) chegam a 80% de poder. No gráfico, efeitos pequenos (\( d=0{,}2 \)) exigem centenas de participantes.</p>

<div class="quiz" data-correta="3">
  <p>Você tem n fixo (limitado pelo orçamento) e quer 80% de poder. O que deve aceitar?</p>
  <ol><li>Detectar efeitos menores que o planejado</li><li>Reduzir α para 0,001</li><li>Detectar apenas efeitos maiores</li></ol>
  <div class="explica">Com n fixo, o poder de 80% só é atingido para efeitos suficientemente grandes. Reduzir α, ao contrário, diminuiria ainda mais o poder.</div>
</div>

<div class="sintese"><ul>
<li>n, α, tamanho de efeito e poder formam um sistema fechado: três determinam o quarto.</li>
<li>O efeito do planejamento é o menor efeito relevante, não o efeito esperado.</li>
<li>Poder sobe com n, efeito e α maiores, e com menos ruído.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-3',
      titulo: 'Análise de poder na prática: dois tratamentos',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Um tratamento atual cura 60% dos pacientes. Um tratamento novo é mais agressivo e tem efeitos colaterais piores, então só valerá a pena se curar <b>20 pontos percentuais a mais</b> (80%). Quantos pacientes são necessários para o estudo conseguir enxergar essa diferença, se ela existir?</p>

<div class="ideia"><p><b>Ideia central:</b> para comparar duas proporções, transformamos a diferença \( p_1 \) contra \( p_2 \) num tamanho de efeito padronizado, o <b>h de Cohen</b>, e usamos a mesma lógica de poder. O h usa a transformação arco-seno, que estabiliza a variância de proporções.</p></div>

<div class="formula">\[ h = 2\arcsin\sqrt{p_1}-2\arcsin\sqrt{p_2} \]</div>

<div class="exemplo"><h4>Do planejamento ao n</h4>
<p>Aqui \( h=2\arcsin\sqrt{0{,}8}-2\arcsin\sqrt{0{,}6}\approx0{,}442 \). Teste bilateral (porque o tratamento agressivo também poderia ser pior), α = 0,05:</p>
<ul>
<li>poder 80%: \( n\approx80{,}3 \) por grupo, ou seja, <b>81 por grupo</b> (162 no total);</li>
<li>poder 90%: \( n\approx107{,}5 \), ou seja, <b>108 por grupo</b> (216);</li>
<li>teste unilateral à direita, 80%: 64 por grupo (128), porque todo o α fica de um lado.</li>
</ul>
<p>Se a ética sugerir expor menos pacientes ao tratamento novo, pode-se alocar 2 controles para cada tratado: precisa-se de 61 no grupo novo e 122 no controle (183 no total), um pouco mais gente que os 162 do plano balanceado. O desbalanceamento custa poder.</p></div>

<div class="atencao"><p><b>Se a hipótese nula não for rejeitada,</b> o poder a priori é o que permite dizer "provavelmente não há efeito tão grande quanto o planejado". Com poder de 80%, a chance de ter deixado passar um efeito do tamanho planejado é de β = 20%. Sem poder, "não significativo" quer dizer apenas "não sei".</p></div>

<h3>Ferramentas</h3>
<p>Além do R (<code>pwr</code>, <code>pwr2ppl</code>, <code>samplingbook</code>, <code>MBESS</code>, <code>TrialSize</code>, entre outros), o <b>G*Power</b> é gratuito e muito usado; softwares comerciais incluem PASS e SPSS Sample Power. O G*Power organiza o planejamento em cinco estratégias: a priori (calcular n), compromisso (balancear α e β), critério (achar α), poder dado n (post hoc) e sensibilidade (menor efeito detectável). A seção 1-7 explica por que a estratégia "post hoc" merece desconfiança.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="pwr">library(pwr)
h &lt;- ES.h(0.8, 0.6)    # h de Cohen para 80% contra 60%
h
pwr.2p.test(h = h, sig.level = 0.05, power = 0.80)$n                         # bilateral, 80%
pwr.2p.test(h = h, sig.level = 0.05, power = 0.90)$n                         # bilateral, 90%
pwr.2p.test(h = h, sig.level = 0.05, power = 0.80, alternative = "greater")$n  # unilateral
# alocacao 2:1: n1 = 2 * n2. Procuramos o menor n2 com poder &gt;= 80%
poder_21 &lt;- function(n2) pwr.2p2n.test(h = h, n1 = 2 * n2, n2 = n2, sig.level = 0.05)$power
n2 &lt;- 40:120
n2[which(sapply(n2, poder_21) &gt;= 0.80)[1]]
# fechando o sistema de outra forma
pwr.2p.test(h = h, n = 50, sig.level = 0.05)$power    # poder com 50 por grupo
h_min &lt;- pwr.2p.test(n = 50, sig.level = 0.05, power = 0.8)$h
sin((2 * asin(sqrt(0.6)) + h_min) / 2)^2              # p2 detectavel contra 60%</pre>
<p>O que observar: os valores 80,3, 107,5 e 63,3 (arredondados para cima: 81, 108 e 64) batem com o texto. Com 50 por grupo o poder cai para 60%, e o menor efeito detectável com 80% é de cerca de 85% contra 60%.</p>

<div class="quiz" data-correta="1">
  <p>Passar de teste bilateral para unilateral, mantendo tudo o mais, faz o n necessário…</p>
  <ol><li>diminuir, mas só se justifica com hipótese direcional definida antes</li><li>aumentar</li><li>não mudar</li></ol>
  <div class="explica">No unilateral todo o α fica numa cauda, e o valor crítico fica mais próximo da média. Mas escolher o lado depois de ver os dados é trapaça; e se o efeito oposto também importa (como aqui), o bilateral é o correto.</div>
</div>

<div class="sintese"><ul>
<li>Para proporções, o h de Cohen resume a diferença; <code>pwr.2p.test</code> dá o n por grupo.</li>
<li>60% contra 80%, α = 0,05 bilateral: 81 por grupo (80% de poder) ou 108 por grupo (90%).</li>
<li>Unilateral reduz n; desbalancear aumenta o n total.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-4',
      titulo: 'Análise de precisão: n para uma margem de erro',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Uma pesquisa eleitoral anuncia "margem de erro de 3 pontos, com 95% de confiança" e entrevistou cerca de mil pessoas. De onde vem esse número de entrevistados? E por que ninguém entrevista 100 mil?</p>

<div class="ideia"><p><b>Ideia central:</b> há dois objetivos de planejamento. Na <b>análise de poder</b>, quero <i>testar</i> \( H_0 \) com boa chance de acerto. Na <b>análise de precisão</b>, quero <i>estimar</i> o efeito com um intervalo de confiança estreito. Na prática, o tamanho da amostra é o fator dominante da precisão.</p></div>

<h3>A fórmula</h3>
<p>Para uma proporção \( p \), o erro-padrão é \( \sqrt{p(1-p)/n} \) e a margem de erro (metade do intervalo) é \( E=z\sqrt{p(1-p)/n} \), com \( z=1{,}96 \) para 95%. Isolando \( n \):</p>
<div class="formula">\[ n=\frac{z^{2}\,p(1-p)}{E^{2}} \]</div>
<p>O produto \( p(1-p) \) é máximo (0,25) em \( p=0{,}5 \). Sem informação prévia, usa-se \( p=0{,}5 \): é o caso de <b>máxima incerteza</b> e dá o maior n (conservador).</p>

<div class="exemplo"><h4>Eleição: E = 3%</h4>
<p>Com \( p=0{,}5 \): \( n=\dfrac{1{,}96^2\cdot0{,}25}{0{,}03^2}\approx1067{,}1 \), ou seja, <b>1068</b> pessoas. Se os principais candidatos têm cerca de 20%, \( p(1-p)=0{,}16 \) e bastam <b>683</b>.</p></div>

<h3>Retornos decrescentes</h3>
<p>Como \( n \) está sob a raiz, a margem cai com \( 1/\sqrt n \): para <i>dividir a margem por dois</i>, é preciso <i>quadruplicar</i> n. Passar de 1000 para 2000 entrevistas tira só 0,9 ponto de margem, e o custo dobra. Além disso, o erro amostral não é o único: erros de resposta, de cobertura e de entrevistador não diminuem com n (veja a seção 1-12).</p>
<p>No visual, cada intervalo de 95% cobre o valor verdadeiro em cerca de 95% das vezes; aumente n e veja os intervalos estreitarem.</p>
<div class="viz" data-viz="ic" data-params='{"n":30,"confianca":0.95}'></div>

<div class="exemplo"><h4>Precisão na comparação de tratamentos</h4>
<p>No estudo de 60% contra 80% com 108 por grupo, a diferença esperada é 0,20. O erro-padrão (aproximação de Wald) é \( \sqrt{0{,}6\cdot0{,}4/108+0{,}8\cdot0{,}2/108}\approx0{,}061 \), e o IC 95% esperado é cerca de 0,20 ± 0,12, isto é, <b>de 0,08 a 0,32</b>, com amplitude de aproximadamente 0,24. Com os 81 por grupo do plano de 80% de poder, a amplitude sobe para cerca de 0,28: menos poder, também menos precisão.</p></div>

<h3>Agora em R</h3>
<pre class="r">z &lt;- qnorm(0.975)   # 1,96
n_amostra &lt;- function(E, p = 0.5) ceiling(z^2 * p * (1 - p) / E^2)
n_amostra(0.03)             # incerteza maxima (p = 0,5)
n_amostra(0.03, p = 0.2)    # candidato com 20%
# tabela de n por margem de erro (linhas) e proporcao (colunas)
E &lt;- c(0.05, 0.04, 0.03, 0.02, 0.01)
p &lt;- c(0.5, 0.3, 0.2, 0.1)
tab &lt;- outer(E, p, Vectorize(n_amostra))
dimnames(tab) &lt;- list(paste0("E=", E), paste0("p=", p))
tab
# a margem (em pontos percentuais) cai com a raiz de n
me &lt;- function(n, p = 0.5) z * sqrt(p * (1 - p) / n)
round(100 * me(c(250, 500, 1000, 2000, 4000)), 2)
curve(100 * me(x), 100, 3000, xlab = "n", ylab = "margem de erro (%)")
abline(h = 3, lty = 2)
# precisao esperada: 60% contra 80%, 108 por grupo
p1 &lt;- 0.6; p2 &lt;- 0.8; n &lt;- 108
ep &lt;- sqrt(p1 * (1 - p1) / n + p2 * (1 - p2) / n)
c(inferior = (p2 - p1) - z * ep, superior = (p2 - p1) + z * ep, amplitude = 2 * z * ep)</pre>
<p>O que observar: 1068 e 683 batem com o texto. A tabela mostra que margens pequenas ficam caríssimas (1% exige quase 10 mil entrevistas com p = 0,5) e que a margem só cai de 3,10 para 2,19 pontos quando n dobra de 1000 para 2000.</p>

<div class="quiz" data-correta="2">
  <p>Para reduzir a margem de erro de uma pesquisa de 4% para 2%, o n precisa…</p>
  <ol><li>dobrar</li><li>quadruplicar</li><li>ficar igual, só o α muda</li></ol>
  <div class="explica">A margem é proporcional a \( 1/\sqrt n \). Dividir por 2 exige multiplicar n por 4.</div>
</div>

<div class="sintese"><ul>
<li>Precisão é sobre estimar, poder é sobre testar. Para proporções: \( n=z^2p(1-p)/E^2 \).</li>
<li>Sem informação sobre p, use 0,5 (pior caso); margem 3% a 95% pede cerca de 1068.</li>
<li>A margem cai com \( 1/\sqrt n \): retornos decrescentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-5',
      titulo: 'O que o valor p é (e o que não é)',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Um artigo diz "p = 0,03". O que isso garante? Que há 97% de chance de o tratamento funcionar? Que há 3% de chance de o resultado ser acaso? As duas respostas são erradas, e são os erros mais comuns da ciência.</p>

<div class="ideia"><p><b>Ideia central:</b> o valor p é a probabilidade de obter uma estatística <b>tão ou mais extrema que a observada</b> (na direção da alternativa), <b>supondo \( H_0 \) verdadeira</b> (Agresti e Finlay, 2012).</p></div>
<div class="formula">\[ p = P\big(\text{estatística}\ \text{igual ou mais extrema que a observada}\ \mid\ H_0\big) \]</div>
<p>Repare na direção da condicional: é \( P(\text{dados}\mid H_0) \), e <b>não</b> \( P(H_0\mid\text{dados}) \). São probabilidades diferentes, ligadas só pela regra de Bayes (<a href="#/probabilidade/1/1-13">veja aqui</a>), que exigiria uma probabilidade a priori de \( H_0 \).</p>

<h3>Equívocos clássicos</h3>
<table>
<tr><th>Afirmação errada</th><th>Por que está errada</th></tr>
<tr><td>"p é a probabilidade de \( H_0 \) ser verdadeira."</td><td>p supõe \( H_0 \) verdadeira; não a avalia.</td></tr>
<tr><td>"1 − p é a probabilidade de a alternativa ser verdadeira."</td><td>Mesma confusão de direção.</td></tr>
<tr><td>"p pequeno = efeito grande."</td><td>p depende também de n e da variabilidade.</td></tr>
<tr><td>"p &gt; 0,05 prova que não há efeito."</td><td>Pode ser só falta de poder. Ausência de evidência não é evidência de ausência.</td></tr>
<tr><td>"p = 0,049 e p = 0,051 são opostos."</td><td>A diferença entre elas é desprezível; 0,05 é uma convenção.</td></tr>
<tr><td>"p é a chance de o resultado ser fruto do acaso."</td><td>Calcula-se já supondo que só o acaso age.</td></tr>
</table>
<p>Mark et al. (2016) e Goodman (2008) listam 5 e 12 interpretações erradas, respectivamente: vale a leitura.</p>

<h3>O valor p depende de n</h3>
<p>Spanos (2014) chama de "problema do n grande" o fato de que, para qualquer \( H_0 \) pontual, existe um n suficientemente grande que a rejeita. Lin et al. (2013) mostram o mesmo para regressão: se o parâmetro verdadeiro \( \beta \) é diferente de zero, por menor que seja, \( p\to0 \) quando \( n\to\infty \); se \( \beta=0 \) exatamente, p não converge para zero. Veremos isso na seção 1-10.</p>

<h3>Agora em R</h3>
<p>Fixamos o efeito verdadeiro (\( d=0{,}3 \)) e variamos só o n. Como o p mudaria?</p>
<pre class="r">set.seed(3)
efeito &lt;- 0.3   # efeito verdadeiro fixo
for (n in c(20, 80, 320)) {
  p &lt;- replicate(2000, t.test(rnorm(n, mean = efeito))$p.value)   # 2000 estudos de tamanho n
  cat(sprintf("n = %3d | p mediano = %.2g | proporcao com p &lt; 0,05 = %.2f\n", n, median(p), mean(p &lt; 0.05)))
}</pre>
<p>O que observar: o efeito é o mesmo nas três linhas, mas o p mediano despenca com n (de cerca de 0,18 até algo próximo de zero) e a fração de estudos "significativos" vai de 23% a 100%. O valor p mede a <b>evidência contra \( H_0 \)</b> dada a amostra, não a importância do efeito.</p>

<div class="quiz" data-correta="3">
  <p>Um estudo obtém p = 0,02. A afirmação correta é:</p>
  <ol><li>A probabilidade de \( H_0 \) ser verdadeira é de 2%</li><li>O efeito é grande e importante</li><li>Se \( H_0 \) fosse verdadeira, resultados tão extremos quanto o observado ocorreriam em cerca de 2% das repetições</li></ol>
  <div class="explica">Só a terceira é a definição. As duas primeiras confundem \( P(\text{dados}\mid H_0) \) com \( P(H_0\mid\text{dados}) \) ou significância com importância.</div>
</div>

<div class="sintese"><ul>
<li>Valor p = \( P(\text{resultado tão ou mais extremo}\mid H_0) \).</li>
<li>Não é a probabilidade de \( H_0 \), nem mede o tamanho ou a importância do efeito.</li>
<li>Com o mesmo efeito, p cai quando n cresce.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-6',
      titulo: 'Valor p e intervalo de confiança',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Dois artigos testam o mesmo remédio. Ambos têm p = 0,04. Um mostra que a pressão cai 2 mmHg, o outro 25 mmHg. O valor p não distingue os dois. O intervalo de confiança, sim.</p>

<div class="ideia"><p><b>Ideia central:</b> teste de significância e intervalo de confiança são duas faces da mesma conta. Um IC de \( (1-\alpha)\times100\% \) exclui o valor nulo exatamente quando o teste bilateral rejeita \( H_0 \) com nível α. Mas o IC acrescenta o que falta: <b>a magnitude e a precisão</b> do efeito.</p></div>

<h3>A dualidade</h3>
<ul>
<li>p = 0,05 exato ⇒ o IC de 95% <b>encosta</b> no valor nulo (zero para uma diferença; 1 para uma razão).</li>
<li>p = 0,01 exato ⇒ o IC de 99% encosta no valor nulo.</li>
<li>Se o IC de 95% contém o valor nulo, então p &gt; 0,05.</li>
</ul>
<p>Para uma diferença de médias: \( \text{IC}=\text{diferença}\pm t_{\text{crítico}}\times\text{EP} \) e \( t=\text{diferença}/\text{EP} \). O IC contém zero se e somente se \( |t|\lt t_{\text{crítico}} \), isto é, se \( p\gt\alpha \).</p>

<h3>Por que preferir o IC</h3>
<ol>
<li><b>Foca na pergunta certa.</b> Clínicos querem saber "quanto?" (o remédio aumenta a remissão em 20 ou 40 pontos?), e não só "diferente de zero?".</li>
<li><b>Evita erros de leitura.</b> Ninguém lê p = 0,001 como "efeito grande" olhando um IC estreito perto de zero; e p &gt; 0,05 com IC enorme mostra um estudo <i>inconclusivo</i>, não um tratamento ineficaz.</li>
<li><b>Dá limites plausíveis</b> para o efeito verdadeiro. Se um efeito de 1 mmHg é irrelevante e o IC vai de 0,2 a 1,8, a conclusão é clara mesmo com p pequeno.</li>
</ol>

<div class="atencao"><p><b>Pegadinha:</b> "95% de confiança" não é "95% de chance de o parâmetro estar neste intervalo". O parâmetro é fixo; o intervalo é que varia de amostra para amostra. Em 100 estudos, cerca de 95 intervalos cobrem o valor verdadeiro. Esta é a leitura do visual da seção anterior.</p></div>

<div class="viz" data-viz="ic" data-params='{"n":10,"confianca":0.9}'></div>

<h3>Agora em R</h3>
<p>Usamos o conjunto embutido <code>sleep</code> (horas extras de sono com dois medicamentos, em 20 medidas).</p>
<pre class="r">res &lt;- t.test(extra ~ group, data = sleep)   # Welch, bilateral
p &lt;- res$p.value
p
res$conf.int                                                   # IC 95%
t.test(extra ~ group, data = sleep, conf.level = 0.90)$conf.int   # IC 90%
t.test(extra ~ group, data = sleep, conf.level = 1 - p)$conf.int  # IC (1 - p)</pre>
<p>O que observar: p = 0,079 é maior que 0,05, e o IC 95% contém zero (de −3,37 a 0,21). Já o IC de 90% não contém zero, em coerência com p &lt; 0,10. O último IC, de nível \( 1-p \) (92,1%), tem o limite superior em zero (a menos do arredondamento do computador): é a dualidade exata.</p>

<div class="quiz" data-correta="1">
  <p>Um IC de 95% para uma razão de riscos vai de 0,85 a 1,60. O que se conclui sobre o teste de \( H_0 \): RR = 1, com α = 0,05?</p>
  <ol><li>Não se rejeita \( H_0 \) (o IC contém 1)</li><li>Rejeita-se \( H_0 \) (o IC é largo)</li><li>Nada, o IC e o teste são independentes</li></ol>
  <div class="explica">O valor nulo da razão é 1, e ele está dentro do IC; logo p &gt; 0,05. Além disso, o IC largo avisa que o estudo é pouco preciso.</div>
</div>

<div class="sintese"><ul>
<li>IC de (1 − α) exclui o valor nulo ⇔ teste bilateral com nível α rejeita \( H_0 \).</li>
<li>O IC informa tamanho e precisão do efeito; o p informa só a compatibilidade com \( H_0 \).</li>
<li>O nível de confiança descreve o método, não a probabilidade deste intervalo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-7',
      titulo: 'Poder a priori, poder retrospectivo e as duas falácias',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>O estudo terminou, deu p = 0,12 e o revisor pergunta: "qual foi o poder?". O pesquisador calcula o poder com o efeito que ele <i>observou</i> e responde "35%, então estava subdimensionado". Isso parece razoável, mas é um raciocínio circular.</p>

<div class="ideia"><p><b>Ideia central:</b> o poder é uma propriedade do <b>planejamento</b> (o que eu <i>poderia</i> enxergar). O "poder observado", calculado depois com o efeito encontrado, é só o valor p reescrito e não acrescenta informação.</p></div>

<h3>Poder a priori e o que ele diz depois</h3>
<p>Dancey e Reidy (2019) lembram que, se você encontrou um efeito significativo, é óbvio que havia poder suficiente. O poder importa mais quando <b>não se encontra efeito</b>: não dá para saber se o efeito não existe ou se o estudo era fraco demais para vê-lo. Se o poder a priori para um efeito relevante era de 80% ou mais, a decisão de "não rejeitar" fica mais confiável.</p>

<h3>Duas falácias (Spanos, 2014)</h3>
<table>
<tr><th>Falácia</th><th>O erro</th><th>Quando acontece</th></tr>
<tr><td><b>da rejeição</b></td><td>tratar "rejeitei \( H_0 \)" como prova de que a alternativa específica é verdadeira ou importante</td><td>n muito grande, poder altíssimo</td></tr>
<tr><td><b>da aceitação</b></td><td>tratar "não rejeitei \( H_0 \)" como prova de que \( H_0 \) é verdadeira</td><td>n pequeno, poder baixo</td></tr>
</table>
<p>Tentar corrigir uma falácia piora a outra (por exemplo, reduzir α para um n grande aumenta a chance de cair na falácia da aceitação). Mayo (1996) propõe a <b>severidade</b> pós-dados como resposta mais fundamentada.</p>

<h3>Por que o "poder observado" é circular</h3>
<p>Se o efeito observado é usado como se fosse o verdadeiro, o poder calculado é uma função decrescente do p. Num teste z bilateral com α = 0,05, quem obtém exatamente p = 0,05 tem "poder observado" de 50%, por construção. Resultados "não significativos" sempre aparecem como "baixo poder", e resultados significativos como "alto poder", sem que nada tenha sido aprendido.</p>

<h3>Agora em R</h3>
<pre class="r"># poder observado = f(p) em teste z bilateral, alfa = 0,05
p  &lt;- c(0.001, 0.01, 0.03, 0.05, 0.10, 0.30, 0.60)
z  &lt;- qnorm(1 - p / 2)   # z observado que produz cada p
zc &lt;- qnorm(0.975)       # valor critico
poder_obs &lt;- pnorm(z - zc) + pnorm(-z - zc)
round(data.frame(p, z, poder_observado = poder_obs), 3)</pre>
<p>O que observar: a coluna do poder é uma transformação monótona do p. Para p = 0,05 ela dá 0,50; para p = 0,30, apenas 0,18. Nenhuma informação nova sobre o tratamento, só o mesmo p em outra escala. Para avaliar um estudo concluído, olhe o <b>IC</b> do efeito.</p>

<div class="quiz" data-correta="2">
  <p>Estudo com p = 0,30. O poder calculado com o efeito observado é 18%. O que isso mostra?</p>
  <ol><li>Que o estudo foi subdimensionado</li><li>Que o poder observado só repete o p, sem informação nova</li><li>Que o efeito é pequeno e irrelevante</li></ol>
  <div class="explica">Com o efeito observado, o poder é uma função do p. Para avaliar a sensibilidade do estudo, usa-se o poder para um efeito <i>relevante definido a priori</i>, ou o IC.</div>
</div>

<div class="sintese"><ul>
<li>Poder é do planejamento; o "poder observado" é reescrita do p.</li>
<li>Rejeitar não prova a alternativa; não rejeitar não prova \( H_0 \).</li>
<li>Para interpretar estudos concluídos, prefira o IC do efeito.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-8',
      titulo: 'Tamanho de efeito: padronizado e não padronizado',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>O remédio A reduz a pressão em 8 mmHg e o B reduz a colesterolemia em 25 mg/dL. Qual efeito é "maior"? Não dá para comparar mmHg com mg/dL. Para isso existe o <b>tamanho de efeito padronizado</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o tamanho de efeito mede a <b>magnitude de uma diferença</b> ou o grau de relação entre variáveis, <b>independentemente do tamanho da amostra</b>. Ele responde "quão grande?", enquanto o valor p responde "existe evidência de efeito?".</p></div>

<h3>Propriedades que uma medida de tamanho de efeito deve ter</h3>
<ul>
<li>Não depender de n (é um parâmetro da população; só a <i>precisão</i> da estimativa depende de n).</li>
<li>Em tabelas de contingência, não depender das dimensões da tabela.</li>
<li>Ser adimensional e, preferencialmente, limitada (por exemplo, entre 0 e 1).</li>
</ul>

<h3>Não padronizado</h3>
<p>É o efeito na própria unidade. No teste t, é a diferença entre médias: \( |\bar x_A-\bar x_B| \), em mmHg, kg, cm. É o mais fácil de interpretar clinicamente ("5 kg a menos"), e a diferença mínima relevante costuma ser definida assim.</p>

<h3>Padronizado: o d de Cohen</h3>
<p>Divide a diferença pelo desvio-padrão, para ficar sem unidade. Com variâncias iguais (homocedasticidade):</p>
<div class="formula">\[ d=\frac{\bar x_A-\bar x_B}{s_{c}},\qquad s_c=\sqrt{\frac{(n_A-1)s_A^2+(n_B-1)s_B^2}{n_A+n_B-2}} \]</div>
<p>Cohen (1988) propôs, na versão original, dividir pela média dos desvios-padrão; a fórmula acima, com o desvio combinado (<i>pooled</i>), é a usada na prática. Para amostras pequenas, o <b>g de Hedges</b> multiplica o d por um fator de correção \( J\approx1-\frac{3}{4(n_A+n_B-2)-1} \) (há muita confusão de nomes na literatura; veja Lakens, 2013).</p>
<p>Convenções de leitura (Cohen, 1988; Sawilowsky, 2009): \( d\approx0{,}2 \) pequeno, 0,5 médio, 0,8 grande. São <b>referências aproximadas</b>, não regras: cada área tem seus efeitos típicos, e um efeito "pequeno" pode ser importante (uma redução pequena de mortalidade num problema de saúde pública, por exemplo).</p>

<figure class="diagrama">
<svg viewBox="0 0 600 150" width="600" style="max-width:100%">
<g>
  <path d="M10.0,120 L10.0,119.9 L12.5,119.9 L15.0,119.8 L17.5,119.7 L20.0,119.6 L22.5,119.5 L25.0,119.3 L27.5,119.1 L30.0,118.7 L32.5,118.3 L35.0,117.8 L37.5,117.1 L40.0,116.2 L42.5,115.2 L45.0,113.9 L47.5,112.4 L50.0,110.6 L52.5,108.4 L55.0,105.9 L57.5,103.1 L60.0,99.8 L62.5,96.2 L65.0,92.2 L67.5,87.9 L70.0,83.3 L72.5,78.4 L75.0,73.3 L77.5,68.1 L80.0,63.0 L82.5,57.9 L85.0,53.1 L87.5,48.6 L90.0,44.6 L92.5,41.1 L95.0,38.3 L97.5,36.2 L100.0,34.9 L102.5,36.2 L105.0,38.3 L107.5,41.1 L110.0,44.6 L112.5,48.6 L115.0,53.1 L117.5,57.9 L120.0,63.0 L122.5,68.1 L125.0,73.3 L127.5,78.4 L130.0,83.3 L132.5,87.9 L135.0,92.2 L137.5,96.2 L140.0,99.8 L142.5,103.1 L145.0,105.9 L147.5,108.4 L150.0,110.6 L152.5,112.4 L155.0,113.9 L157.5,115.2 L160.0,116.2 L162.5,117.1 L165.0,117.8 L167.5,118.3 L170.0,118.7 L172.5,119.1 L175.0,119.3 L177.5,119.5 L180.0,119.6 L182.5,119.7 L185.0,119.8 L187.5,119.9 L190.0,119.9 L190.0,120 Z" style="fill:var(--c3);opacity:.35"/>
  <path d="M10.0,119.8 L12.5,119.7 L15.0,119.6 L17.5,119.5 L20.0,119.3 L22.5,119.1 L25.0,118.7 L27.5,118.3 L30.0,117.8 L32.5,117.1 L35.0,116.2 L37.5,115.2 L40.0,113.9 L42.5,112.4 L45.0,110.6 L47.5,108.4 L50.0,105.9 L52.5,103.1 L55.0,99.8 L57.5,96.2 L60.0,92.2 L62.5,87.9 L65.0,83.3 L67.5,78.4 L70.0,73.3 L72.5,68.1 L75.0,63.0 L77.5,57.9 L80.0,53.1 L82.5,48.6 L85.0,44.6 L87.5,41.1 L90.0,38.3 L92.5,36.2 L95.0,34.9 L97.5,34.5 L100.0,34.9 L102.5,36.2 L105.0,38.3 L107.5,41.1 L110.0,44.6 L112.5,48.6 L115.0,53.1 L117.5,57.9 L120.0,63.0 L122.5,68.1 L125.0,73.3 L127.5,78.4 L130.0,83.3 L132.5,87.9 L135.0,92.2 L137.5,96.2 L140.0,99.8 L142.5,103.1 L145.0,105.9 L147.5,108.4 L150.0,110.6 L152.5,112.4 L155.0,113.9 L157.5,115.2 L160.0,116.2 L162.5,117.1 L165.0,117.8 L167.5,118.3 L170.0,118.7 L172.5,119.1 L175.0,119.3 L177.5,119.5 L180.0,119.6 L182.5,119.7 L185.0,119.8 L187.5,119.9 L190.0,119.9" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <path d="M10.0,119.9 L12.5,119.9 L15.0,119.8 L17.5,119.7 L20.0,119.6 L22.5,119.5 L25.0,119.3 L27.5,119.1 L30.0,118.7 L32.5,118.3 L35.0,117.8 L37.5,117.1 L40.0,116.2 L42.5,115.2 L45.0,113.9 L47.5,112.4 L50.0,110.6 L52.5,108.4 L55.0,105.9 L57.5,103.1 L60.0,99.8 L62.5,96.2 L65.0,92.2 L67.5,87.9 L70.0,83.3 L72.5,78.4 L75.0,73.3 L77.5,68.1 L80.0,63.0 L82.5,57.9 L85.0,53.1 L87.5,48.6 L90.0,44.6 L92.5,41.1 L95.0,38.3 L97.5,36.2 L100.0,34.9 L102.5,34.5 L105.0,34.9 L107.5,36.2 L110.0,38.3 L112.5,41.1 L115.0,44.6 L117.5,48.6 L120.0,53.1 L122.5,57.9 L125.0,63.0 L127.5,68.1 L130.0,73.3 L132.5,78.4 L135.0,83.3 L137.5,87.9 L140.0,92.2 L142.5,96.2 L145.0,99.8 L147.5,103.1 L150.0,105.9 L152.5,108.4 L155.0,110.6 L157.5,112.4 L160.0,113.9 L162.5,115.2 L165.0,116.2 L167.5,117.1 L170.0,117.8 L172.5,118.3 L175.0,118.7 L177.5,119.1 L180.0,119.3 L182.5,119.5 L185.0,119.6 L187.5,119.7 L190.0,119.8" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <line x1="10" y1="120" x2="190" y2="120" style="stroke:currentColor"/>
  <text x="100" y="15" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">d = 0,2 (pequeno)</text>
  <text x="100" y="140" text-anchor="middle" style="fill:var(--muted);font-size:11px">sobreposição ≈ 92%</text>
  </g>
<g>
  <path d="M210.0,120 L210.0,120.0 L212.4,120.0 L214.8,119.9 L217.2,119.9 L219.6,119.9 L222.0,119.8 L224.4,119.7 L226.8,119.6 L229.2,119.5 L231.6,119.3 L234.0,119.1 L236.4,118.7 L238.8,118.3 L241.2,117.8 L243.6,117.1 L246.0,116.2 L248.4,115.2 L250.8,113.9 L253.2,112.4 L255.6,110.6 L258.0,108.4 L260.4,105.9 L262.8,103.1 L265.2,99.8 L267.6,96.2 L270.0,92.2 L272.4,87.9 L274.8,83.3 L277.2,78.4 L279.6,73.3 L282.0,68.1 L284.4,63.0 L286.8,57.9 L289.2,53.1 L291.6,48.6 L294.0,44.6 L296.4,41.1 L298.8,38.3 L301.2,38.3 L303.6,41.1 L306.0,44.6 L308.4,48.6 L310.8,53.1 L313.2,57.9 L315.6,63.0 L318.0,68.1 L320.4,73.3 L322.8,78.4 L325.2,83.3 L327.6,87.9 L330.0,92.2 L332.4,96.2 L334.8,99.8 L337.2,103.1 L339.6,105.9 L342.0,108.4 L344.4,110.6 L346.8,112.4 L349.2,113.9 L351.6,115.2 L354.0,116.2 L356.4,117.1 L358.8,117.8 L361.2,118.3 L363.6,118.7 L366.0,119.1 L368.4,119.3 L370.8,119.5 L373.2,119.6 L375.6,119.7 L378.0,119.8 L380.4,119.9 L382.8,119.9 L385.2,119.9 L387.6,120.0 L390.0,120.0 L390.0,120 Z" style="fill:var(--c3);opacity:.35"/>
  <path d="M210.0,119.8 L212.4,119.7 L214.8,119.6 L217.2,119.5 L219.6,119.3 L222.0,119.1 L224.4,118.7 L226.8,118.3 L229.2,117.8 L231.6,117.1 L234.0,116.2 L236.4,115.2 L238.8,113.9 L241.2,112.4 L243.6,110.6 L246.0,108.4 L248.4,105.9 L250.8,103.1 L253.2,99.8 L255.6,96.2 L258.0,92.2 L260.4,87.9 L262.8,83.3 L265.2,78.4 L267.6,73.3 L270.0,68.1 L272.4,63.0 L274.8,57.9 L277.2,53.1 L279.6,48.6 L282.0,44.6 L284.4,41.1 L286.8,38.3 L289.2,36.2 L291.6,34.9 L294.0,34.5 L296.4,34.9 L298.8,36.2 L301.2,38.3 L303.6,41.1 L306.0,44.6 L308.4,48.6 L310.8,53.1 L313.2,57.9 L315.6,63.0 L318.0,68.1 L320.4,73.3 L322.8,78.4 L325.2,83.3 L327.6,87.9 L330.0,92.2 L332.4,96.2 L334.8,99.8 L337.2,103.1 L339.6,105.9 L342.0,108.4 L344.4,110.6 L346.8,112.4 L349.2,113.9 L351.6,115.2 L354.0,116.2 L356.4,117.1 L358.8,117.8 L361.2,118.3 L363.6,118.7 L366.0,119.1 L368.4,119.3 L370.8,119.5 L373.2,119.6 L375.6,119.7 L378.0,119.8 L380.4,119.9 L382.8,119.9 L385.2,119.9 L387.6,120.0 L390.0,120.0" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <path d="M210.0,120.0 L212.4,120.0 L214.8,119.9 L217.2,119.9 L219.6,119.9 L222.0,119.8 L224.4,119.7 L226.8,119.6 L229.2,119.5 L231.6,119.3 L234.0,119.1 L236.4,118.7 L238.8,118.3 L241.2,117.8 L243.6,117.1 L246.0,116.2 L248.4,115.2 L250.8,113.9 L253.2,112.4 L255.6,110.6 L258.0,108.4 L260.4,105.9 L262.8,103.1 L265.2,99.8 L267.6,96.2 L270.0,92.2 L272.4,87.9 L274.8,83.3 L277.2,78.4 L279.6,73.3 L282.0,68.1 L284.4,63.0 L286.8,57.9 L289.2,53.1 L291.6,48.6 L294.0,44.6 L296.4,41.1 L298.8,38.3 L301.2,36.2 L303.6,34.9 L306.0,34.5 L308.4,34.9 L310.8,36.2 L313.2,38.3 L315.6,41.1 L318.0,44.6 L320.4,48.6 L322.8,53.1 L325.2,57.9 L327.6,63.0 L330.0,68.1 L332.4,73.3 L334.8,78.4 L337.2,83.3 L339.6,87.9 L342.0,92.2 L344.4,96.2 L346.8,99.8 L349.2,103.1 L351.6,105.9 L354.0,108.4 L356.4,110.6 L358.8,112.4 L361.2,113.9 L363.6,115.2 L366.0,116.2 L368.4,117.1 L370.8,117.8 L373.2,118.3 L375.6,118.7 L378.0,119.1 L380.4,119.3 L382.8,119.5 L385.2,119.6 L387.6,119.7 L390.0,119.8" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <line x1="210" y1="120" x2="390" y2="120" style="stroke:currentColor"/>
  <text x="300" y="15" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">d = 0,5 (médio)</text>
  <text x="300" y="140" text-anchor="middle" style="fill:var(--muted);font-size:11px">sobreposição ≈ 80%</text>
  </g>
<g>
  <path d="M410.0,120 L410.0,120.0 L412.3,120.0 L414.6,120.0 L416.9,120.0 L419.2,120.0 L421.5,119.9 L423.8,119.9 L426.2,119.9 L428.5,119.8 L430.8,119.7 L433.1,119.6 L435.4,119.5 L437.7,119.3 L440.0,119.1 L442.3,118.7 L444.6,118.3 L446.9,117.8 L449.2,117.1 L451.5,116.2 L453.8,115.2 L456.2,113.9 L458.5,112.4 L460.8,110.6 L463.1,108.4 L465.4,105.9 L467.7,103.1 L470.0,99.8 L472.3,96.2 L474.6,92.2 L476.9,87.9 L479.2,83.3 L481.5,78.4 L483.8,73.3 L486.2,68.1 L488.5,63.0 L490.8,57.9 L493.1,53.1 L495.4,48.6 L497.7,44.6 L500.0,41.1 L502.3,44.6 L504.6,48.6 L506.9,53.1 L509.2,57.9 L511.5,63.0 L513.8,68.1 L516.2,73.3 L518.5,78.4 L520.8,83.3 L523.1,87.9 L525.4,92.2 L527.7,96.2 L530.0,99.8 L532.3,103.1 L534.6,105.9 L536.9,108.4 L539.2,110.6 L541.5,112.4 L543.8,113.9 L546.2,115.2 L548.5,116.2 L550.8,117.1 L553.1,117.8 L555.4,118.3 L557.7,118.7 L560.0,119.1 L562.3,119.3 L564.6,119.5 L566.9,119.6 L569.2,119.7 L571.5,119.8 L573.8,119.9 L576.2,119.9 L578.5,119.9 L580.8,120.0 L583.1,120.0 L585.4,120.0 L587.7,120.0 L590.0,120.0 L590.0,120 Z" style="fill:var(--c3);opacity:.35"/>
  <path d="M410.0,119.8 L412.3,119.7 L414.6,119.6 L416.9,119.5 L419.2,119.3 L421.5,119.1 L423.8,118.7 L426.2,118.3 L428.5,117.8 L430.8,117.1 L433.1,116.2 L435.4,115.2 L437.7,113.9 L440.0,112.4 L442.3,110.6 L444.6,108.4 L446.9,105.9 L449.2,103.1 L451.5,99.8 L453.8,96.2 L456.2,92.2 L458.5,87.9 L460.8,83.3 L463.1,78.4 L465.4,73.3 L467.7,68.1 L470.0,63.0 L472.3,57.9 L474.6,53.1 L476.9,48.6 L479.2,44.6 L481.5,41.1 L483.8,38.3 L486.2,36.2 L488.5,34.9 L490.8,34.5 L493.1,34.9 L495.4,36.2 L497.7,38.3 L500.0,41.1 L502.3,44.6 L504.6,48.6 L506.9,53.1 L509.2,57.9 L511.5,63.0 L513.8,68.1 L516.2,73.3 L518.5,78.4 L520.8,83.3 L523.1,87.9 L525.4,92.2 L527.7,96.2 L530.0,99.8 L532.3,103.1 L534.6,105.9 L536.9,108.4 L539.2,110.6 L541.5,112.4 L543.8,113.9 L546.2,115.2 L548.5,116.2 L550.8,117.1 L553.1,117.8 L555.4,118.3 L557.7,118.7 L560.0,119.1 L562.3,119.3 L564.6,119.5 L566.9,119.6 L569.2,119.7 L571.5,119.8 L573.8,119.9 L576.2,119.9 L578.5,119.9 L580.8,120.0 L583.1,120.0 L585.4,120.0 L587.7,120.0 L590.0,120.0" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <path d="M410.0,120.0 L412.3,120.0 L414.6,120.0 L416.9,120.0 L419.2,120.0 L421.5,119.9 L423.8,119.9 L426.2,119.9 L428.5,119.8 L430.8,119.7 L433.1,119.6 L435.4,119.5 L437.7,119.3 L440.0,119.1 L442.3,118.7 L444.6,118.3 L446.9,117.8 L449.2,117.1 L451.5,116.2 L453.8,115.2 L456.2,113.9 L458.5,112.4 L460.8,110.6 L463.1,108.4 L465.4,105.9 L467.7,103.1 L470.0,99.8 L472.3,96.2 L474.6,92.2 L476.9,87.9 L479.2,83.3 L481.5,78.4 L483.8,73.3 L486.2,68.1 L488.5,63.0 L490.8,57.9 L493.1,53.1 L495.4,48.6 L497.7,44.6 L500.0,41.1 L502.3,38.3 L504.6,36.2 L506.9,34.9 L509.2,34.5 L511.5,34.9 L513.8,36.2 L516.2,38.3 L518.5,41.1 L520.8,44.6 L523.1,48.6 L525.4,53.1 L527.7,57.9 L530.0,63.0 L532.3,68.1 L534.6,73.3 L536.9,78.4 L539.2,83.3 L541.5,87.9 L543.8,92.2 L546.2,96.2 L548.5,99.8 L550.8,103.1 L553.1,105.9 L555.4,108.4 L557.7,110.6 L560.0,112.4 L562.3,113.9 L564.6,115.2 L566.9,116.2 L569.2,117.1 L571.5,117.8 L573.8,118.3 L576.2,118.7 L578.5,119.1 L580.8,119.3 L583.1,119.5 L585.4,119.6 L587.7,119.7 L590.0,119.8" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <line x1="410" y1="120" x2="590" y2="120" style="stroke:currentColor"/>
  <text x="500" y="15" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">d = 0,8 (grande)</text>
  <text x="500" y="140" text-anchor="middle" style="fill:var(--muted);font-size:11px">sobreposição ≈ 69%</text>
  </g>
</svg>
<figcaption>Duas populações normais com o mesmo desvio-padrão e médias separadas por d desvios-padrão. A área roxa é a sobreposição: mesmo com d = 0,8 as distribuições ainda se cruzam bastante.</figcaption>
</figure>

<h3>Quando as variâncias são diferentes: d com teste de Welch</h3>
<p>Se os desvios-padrão diferem muito (heterocedasticidade), o desvio combinado é enganoso. Uma opção é padronizar pela raiz da média das <i>variâncias</i>, \( \sqrt{(s_A^2+s_B^2)/2} \), alinhada com o teste t de Welch (Aoki, 2020, propõe correções no pacote <code>es.dif</code>). Com n iguais, as duas definições coincidem; com n diferentes, podem divergir bastante.</p>

<h3>Outras escalas e conversões</h3>
<p>Para testes t e F de um grau de liberdade, o \( \eta^2 \) de Cohen é \( t^2/(t^2+gl) \) (ou \( F/(F+gl) \)) e vai de 0 a 1. O d converte para a correlação ponto-bisserial (grupos de mesmo tamanho): \( r=d/\sqrt{d^2+4} \). Um d de 0,5 corresponde a \( r\approx0{,}24 \).</p>

<div class="atencao"><p><b>Isto NÃO é tamanho de efeito:</b> o intervalo de confiança, a estatística de teste (\( z \), \( t \), \( F \), \( \chi^2 \)), o valor p, o ômega (\( \omega \)) e o \( R^2 \) ajustado. Todos dependem de n (ou foram desenhados para seleção de modelos). Um teste simples: se a medida muda quando você duplica a amostra, não é tamanho de efeito (seção 1-9).</p></div>

<h3>Agora em R</h3>
<p>Estaturas simuladas, com 12 homens (dp grande) e 30 mulheres (dp pequeno), para ver a diferença entre as definições.</p>
<pre class="r">set.seed(11)
h &lt;- rnorm(12, mean = 175, sd = 15)   # 12 homens
m &lt;- rnorm(30, mean = 160, sd = 5)    # 30 mulheres
dif &lt;- mean(h) - mean(m)               # efeito NAO padronizado (cm)
dp_comb  &lt;- sqrt(((12 - 1) * var(h) + (30 - 1) * var(m)) / (12 + 30 - 2))   # dp combinado
dp_medio &lt;- sqrt((var(h) + var(m)) / 2)                                     # raiz da media das variancias
c(dif_cm = dif, d_combinado = dif / dp_comb, d_dp_medio = dif / dp_medio)
# correcao de Hedges (amostra pequena) e conversao para r
J &lt;- 1 - 3 / (4 * (12 + 30 - 2) - 1)
c(g_hedges = J * dif / dp_comb)
d &lt;- dif / dp_comb
d / sqrt(d^2 + 4)    # r aproximado (exato so com grupos iguais)</pre>
<p>O que observar: a diferença é de 12,5 cm. Com variâncias muito desiguais e n desiguais, o d combinado (1,56) e o d com dp médio (1,21) divergem bastante; declare sempre qual fórmula usou.</p>

<div class="quiz" data-correta="3">
  <p>Qual medida é um tamanho de efeito padronizado legítimo?</p>
  <ol><li>O valor p</li><li>A estatística t</li><li>O d de Cohen</li></ol>
  <div class="explica">p e t crescem com n. O d é a diferença em desvios-padrão e estima um parâmetro populacional que não depende do tamanho da amostra.</div>
</div>

<div class="sintese"><ul>
<li>Tamanho de efeito = magnitude, independente de n. Pode ser não padronizado (unidade original) ou padronizado (sem unidade).</li>
<li>d de Cohen = diferença / dp; Hedges corrige o viés em n pequeno; 0,2 / 0,5 / 0,8 são referências aproximadas.</li>
<li>IC, t, F, χ², p, ω e R² ajustado não são tamanhos de efeito.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-9',
      titulo: 'O teste da amostra duplicada',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Como saber se uma estatística é mesmo um tamanho de efeito? Há um teste prático e engraçado: <b>copie a amostra inteira</b> (cada observação aparece duas vezes) e recalcule. Os dados não trazem nada de novo, só ficam com "o dobro de n". O efeito verdadeiro, então, <b>não pode mudar</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma boa medida de tamanho de efeito é invariante à duplicação da amostra. Estatísticas de teste, p, graus de liberdade e largura do IC mudam; o efeito não.</p></div>

<h3>O que muda e o que fica</h3>
<table>
<tr><th>Muda com a duplicação</th><th>Por quê</th></tr>
<tr><td>t, F, \( \chi^2 \) (crescem \( \approx\sqrt2 \) ou 2 vezes)</td><td>dividem a diferença por um erro-padrão que encolhe com \( \sqrt n \)</td></tr>
<tr><td>valor p (cai muito)</td><td>é função da estatística</td></tr>
<tr><td>graus de liberdade</td><td>dependem de n</td></tr>
<tr><td>amplitude do IC (diminui)</td><td>EP menor</td></tr>
</table>
<table>
<tr><th>Fica (aproximadamente) igual</th><th>Comentário</th></tr>
<tr><td>diferença entre médias</td><td>é o efeito não padronizado</td></tr>
<tr><td>\( R^2 \) e inclinação da regressão <i>com 2 grupos de variância igual</i></td><td>mas ignoram a heterocedasticidade e não têm escala padronizada</td></tr>
<tr><td>d de Cohen (combinado)</td><td>quase igual: o dp amostral muda um pouco, porque o denominador usa \( n-1 \)</td></tr>
</table>
<p>Quando há heterocedasticidade, o teste de Welch usa graus de liberdade fracionários (\( \text{gl}_W \)), e quantidades como \( \eta^2=F/(F+\text{gl}) \) com o gl da tabela de Student passam a depender de n. Usar o \( \text{gl}_W \) real corrige isso. O \( \omega^2 \) e o \( R^2 \) ajustado carregam n explicitamente (são para seleção de modelos).</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(11)
h &lt;- rnorm(10, mean = 175, sd = 15)
m &lt;- rnorm(10, mean = 160, sd = 5)
resumo &lt;- function(h, m) {
  w  &lt;- t.test(h, m)                    # Welch (padrao do R)
  sp &lt;- sqrt(((length(h) - 1) * var(h) + (length(m) - 1) * var(m)) / (length(h) + length(m) - 2))
  y  &lt;- c(h, m); g &lt;- rep(0:1, c(length(h), length(m)))
  c(n = length(y), dif = mean(h) - mean(m), t_welch = unname(w$statistic),
    gl_welch = unname(w$parameter), p = w$p.value,
    amplitude_IC = diff(w$conf.int), r2 = cor(y, g)^2, d = (mean(h) - mean(m)) / sp)
}
orig &lt;- resumo(h, m)
dupl &lt;- resumo(rep(h, 2), rep(m, 2))   # a mesma amostra copiada duas vezes
round(cbind(original = orig, duplicada = dupl, razao = dupl / orig), 4)</pre>
<p>O que observar: a coluna <code>razao</code> mostra n, gl e t (≈ \( \sqrt2=1{,}41 \) em estudos simples; aqui 1,45) crescendo, p caindo para cerca de 3% do valor original, e a amplitude do IC encolhendo; já a diferença e o \( R^2 \) ficam em 1,000, e o d muda só 3%.</p>

<div class="quiz" data-correta="1">
  <p>Ao duplicar a amostra (cada caso copiado), qual quantidade <b>não</b> deve mudar se for um bom tamanho de efeito?</p>
  <ol><li>d de Cohen (aproximadamente)</li><li>Valor p</li><li>Estatística t</li></ol>
  <div class="explica">p e t refletem a quantidade de dados; o d, que compara a diferença ao desvio-padrão, quase não muda, porque a diferença entre grupos é a mesma.</div>
</div>

<div class="sintese"><ul>
<li>Teste da duplicação: copie a amostra; um tamanho de efeito verdadeiro não muda.</li>
<li>t, F, p, gl e largura do IC mudam; diferença de médias, R² (2 grupos) e d praticamente não.</li>
<li>Com variâncias desiguais, use o gl de Welch ao converter F em η².</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-10',
      titulo: 'Com n enorme, tudo é "significativo"',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Uma plataforma de comércio eletrônico analisa 300 mil vendas e declara: "o preço influencia a nota do vendedor, p &lt; 0,0001". O coeficiente, porém, é 0,003 ponto numa escala de 1 a 5. Estatisticamente significativo e praticamente inútil.</p>

<div class="ideia"><p><b>Ideia central:</b> se o efeito verdadeiro não é <i>exatamente</i> zero (e quase nunca é), um n suficientemente grande dará p tão pequeno quanto você quiser. Em amostras enormes, o valor p deixa de discriminar: tudo é "significativo". É o <b>problema do n grande</b>.</p></div>

<h3>Por que acontece</h3>
<p>A estatística de teste é, grosso modo, \( \text{efeito}/\text{EP} \) com \( \text{EP}\propto 1/\sqrt n \). Então \( t\propto\text{efeito}\cdot\sqrt n \): o efeito é fixo, e n cresce. Para duas médias com dp \( \sigma \) comum:</p>
<div class="formula">\[ t\approx \frac{\Delta}{\sigma}\sqrt{\frac{n}{2}} = d\,\sqrt{\frac{n}{2}}\quad(\text{n por grupo}) \]</div>
<p>Com \( d=0{,}05 \) (efeito minúsculo), \( n=10\,000 \) por grupo dá \( t\approx3{,}5 \) e p da ordem de \( 10^{-4} \). Isso não tem nada a ver com o efeito ter ficado maior.</p>

<h3>O que fazer (Lin et al., 2013)</h3>
<ul>
<li>Reporte e interprete o <b>tamanho de efeito com IC</b>, e não só o p.</li>
<li>Defina de antemão a <b>diferença mínima relevante</b> e teste contra ela, não contra zero.</li>
<li>Evite basear conclusões em "p pequeno + sinal do coeficiente".</li>
<li>Considere α menor ou métodos bayesianos, sabendo que cada correção tem custo (falácia da aceitação).</li>
</ul>

<h3>Metanálise: combinar significância e tamanho de efeito</h3>
<p>Um só estudo, grande ou pequeno, dificilmente encerra uma questão. A <b>metanálise</b> reúne vários estudos sobre a mesma pergunta, converte cada um num tamanho de efeito com seu IC (d, razão de chances…) e calcula um efeito combinado, dando mais peso aos estudos mais precisos. É a forma de juntar as duas ideias do capítulo: evidência (p) e magnitude (efeito). (O tópico tem aula própria; aqui basta saber que ela depende de tamanhos de efeito e ICs, nunca de p-valores isolados.)</p>

<h3>Agora em R</h3>
<p>Simulamos duas populações de estatura com diferença verdadeira de apenas 0,5 cm (dp de 10 cm, portanto \( d=0{,}05 \)) e vamos aumentando n.</p>
<pre class="r">set.seed(5)
for (n in c(100, 10000, 1000000)) {
  a &lt;- rnorm(n, mean = 170.5, sd = 10)
  b &lt;- rnorm(n, mean = 170,   sd = 10)
  tt &lt;- t.test(a, b)
  d &lt;- (mean(a) - mean(b)) / sqrt((var(a) + var(b)) / 2)
  cat(sprintf("n por grupo = %7d | dif = %.2f cm | d = %.3f | p = %.2g\n", n, mean(a) - mean(b), d, tt$p.value))
}</pre>
<p>O que observar: a diferença (cerca de 0,5 cm) e o d (cerca de 0,05) ficam praticamente iguais; o p vai de 0,64 (n = 100), passa por algo próximo de \( 10^{-5} \) (n = 10 mil) e chega a um valor minúsculo com um milhão. Só o n mudou.</p>

<div class="viz" data-viz="teste" data-params='{"alfa":0.001,"lado":"bilateral"}'></div>

<div class="atencao"><p><b>Note a assimetria:</b> se a diferença verdadeira fosse <i>exatamente</i> zero, p não convergiria para zero (continuaria uniforme). O problema é com efeitos pequenos mas reais, e quase todo efeito real é pequeno em algum grau.</p></div>

<div class="quiz" data-correta="2">
  <p>Um estudo com 500 mil participantes encontra p = 0,0001 e d = 0,02. A melhor conclusão é:</p>
  <ol><li>Há um efeito importante, pois p é muito pequeno</li><li>Há evidência de que o efeito não é zero, mas ele é minúsculo e provavelmente irrelevante na prática</li><li>O estudo é inválido</li></ol>
  <div class="explica">Significância estatística (p) e significância prática (d) são coisas distintas. O estudo é válido, mas o efeito é trivial.</div>
</div>

<div class="sintese"><ul>
<li>Se o efeito verdadeiro é ≠ 0, p → 0 quando n → ∞: com n gigante, tudo é "significativo".</li>
<li>p mede evidência contra \( H_0 \); só o tamanho de efeito (com IC) mede importância.</li>
<li>Em amostras grandes, teste contra uma diferença mínima relevante, não contra zero.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-11',
      titulo: 'Um índice robusto: o RESI',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Existem dezenas de medidas de tamanho de efeito, cada uma ligada a um modelo (d para duas médias, \( \eta^2 \) para ANOVA, r para correlação, razão de chances, razão de risco…). Comparar efeitos entre modelos diferentes, ou incluir covariáveis, vira bagunça.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>RESI</b> (<i>Robust Effect Size Index</i>, Vandekar et al.; Jones et al., 2025) é um índice padronizado único, que serve para vários modelos (<code>lm</code>, <code>glm</code>, <code>coxph</code>, modelos mistos…), aceita covariáveis e tem IC por <i>bootstrap</i>. Ele é "robusto" porque usa uma variância que não presume homocedasticidade.</p></div>

<h3>Os quatro obstáculos que o RESI quer resolver</h3>
<ol>
<li>As medidas clássicas são definidas para um parâmetro específico, o que dificulta comparar modelos.</li>
<li>Muitas não permitem parâmetros de incômodo (<i>nuisance</i>) nem covariáveis.</li>
<li>Muitas não têm IC com boa cobertura.</li>
<li>Os <i>softwares</i> imprimem p automaticamente, mas quase nunca um tamanho de efeito.</li>
</ol>

<h3>Ideia da estatística S</h3>
<p>O RESI é uma estatística \( S \) que compara o parâmetro estimado com a sua variabilidade assintótica <b>robusta</b>. Em linhas gerais (simplificação), \( S\approx\sqrt{\max(0,\,(\chi^2-\text{gl})/N)} \), em que \( \chi^2 \) é a estatística de Wald com variância robusta: a parte esperada sob \( H_0 \) (o gl) é descontada, e dividir por \( N \) retira a dependência do tamanho da amostra. Leitura típica: \( S\approx0{,}1 \) pequeno, 0,25 médio e 0,4 grande (adaptado das convenções de Cohen); é uma escala própria, não igual à do d.</p>
<div class="atencao"><p><b>Cuidado com o software:</b> no exemplo da aula, a função <code>summary()</code> do objeto RESI (via <code>lm</code>) produz S estável com a duplicação da amostra, mas a tabela produzida por <code>car::Anova()</code> sobre o mesmo objeto fornece um S que muda. Teste sempre o índice com a duplicação (seção 1-9), e confira a documentação do pacote para a fórmula exata e as convenções de interpretação.</p></div>

<h3>Agora em R</h3>
<p>Usamos o mesmo conjunto de estaturas da seção anterior (10 homens e 10 mulheres, variâncias bem diferentes) e duplicamos a amostra.</p>
<pre class="r" data-pacotes="RESI">set.seed(11)
h &lt;- rnorm(10, mean = 175, sd = 15)
m &lt;- rnorm(10, mean = 160, sd = 5)
monta &lt;- function(h, m) data.frame(sexo = factor(rep(c("H", "M"), c(length(h), length(m)))), y = c(h, m))
set.seed(1)
r1 &lt;- RESI::resi(lm(y ~ sexo, data = monta(h, m)), alpha = 0.05, nboot = 200)                  # amostra original
r2 &lt;- RESI::resi(lm(y ~ sexo, data = monta(rep(h, 2), rep(m, 2))), alpha = 0.05, nboot = 200)  # duplicada
# linha do coeficiente de sexo: estimativa, erro-padrao, t, p, RESI e IC 95% por bootstrap
round(rbind(original = summary(r1)$coefficients[2, ], duplicada = summary(r2)$coefficients[2, ]), 3)</pre>
<p>O que observar: o t sobe e o p cai com a duplicação, mas o RESI quase não muda (cerca de −0,57 contra −0,61; o sinal só reflete qual grupo é a referência) e seu IC encolhe. Pequenas variações são esperadas, porque o índice é estimado e o <i>bootstrap</i> é aleatório.</p>

<div class="quiz" data-correta="3">
  <p>Qual a principal vantagem do RESI sobre o d de Cohen?</p>
  <ol><li>Ele sempre dá efeitos maiores</li><li>Dispensa o cálculo de IC</li><li>Aplica-se a vários modelos, aceita covariáveis e não presume variâncias iguais</li></ol>
  <div class="explica">O RESI é um índice geral de tamanho de efeito padronizado, construído com variância robusta e com IC por bootstrap.</div>
</div>

<div class="sintese"><ul>
<li>RESI: índice padronizado e robusto, único para muitos modelos, com IC por bootstrap.</li>
<li>Desconta o gl esperado sob \( H_0 \) e divide por N, para não depender do tamanho da amostra.</li>
<li>Valide qualquer índice com o teste da duplicação.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-12',
      titulo: 'Tamanho de amostra e questões éticas',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>"De que tamanho preciso que seja minha amostra?" Quem pergunta espera ouvir "30" ou "10% da população". As duas respostas são mitos: Moraes (2006) lembra que não existe valor mágico, e que o n depende da natureza das variáveis, da técnica, dos erros de decisão, da variabilidade e do efeito mínimo a detectar.</p>

<div class="ideia"><p><b>Ideia central:</b> tamanho de amostra é uma <b>decisão com consequências éticas e logísticas</b>, e não só técnicas. Amostra pequena demais pode desperdiçar o tempo dos participantes; grande demais pode expô-los a riscos sem necessidade.</p></div>

<h3>O argumento clássico (Borenstein et al., 2008)</h3>
<p>Se 100 pacientes dão poder adequado, usar 200 coloca 100 em risco desnecessário. Se o estudo precisa de 200 e usa 100, esses 100 consentiram esperando resultados úteis que não virão. Logo, o cálculo de n deve ser explícito: qual poder (80%, 90%, 99%)? Para qual efeito (10, 20, 30 pontos percentuais)? Qual equilíbrio entre α e β? E considerando também a precisão.</p>

<h3>A crítica (Bacchetti et al., 2005; Bacchetti, 2010)</h3>
<p>Bacchetti argumenta que "poder abaixo de 80% é antiético" é uma convicção sem boa base. O ônus por participante é constante, mas o valor científico do estudo cresce <b>menos que proporcionalmente</b> com n (a margem de erro cai com \( 1/\sqrt n \)). Então o valor por participante diminui à medida que n cresce, e estudos pequenos têm razão benefício/ônus <i>mais</i> favorável. Em suas palavras (resumindo), um poder menor não torna o estudo antiético, e até a questão ética mais legítima é se a amostra é grande demais. Ele também critica a fixação em poder ao custo de estimativas e ICs, que são os resultados mais importantes de um estudo concluído.</p>

<h3>Erro amostral e erro não amostral</h3>
<p>Aumentar n reduz o <i>erro amostral</i>, mas não o <i>erro não amostral</i>: perguntas mal formuladas, respostas incorretas, desempenho dos entrevistadores, cobertura inadequada. Esse tipo de erro é, segundo Assael e Keon (1982, citados por Vicente et al., 2001), a maior parte do erro total em pesquisas por levantamento. Lipstein (1975) aconselha usar o <b>menor n compatível com os objetivos</b>, e não o maior que se consiga pagar, e investir o restante em qualidade (treino, supervisão, taxa de resposta).</p>

<div class="exemplo"><h4>Quanto vale cada participante extra?</h4>
<p>Num estudo com margem de erro de 4,4 pontos (n = 500), dobrar para 1000 reduz a margem para 3,1 (ganho de 1,3 ponto). Dobrar de novo, para 2000, ganha só 0,9 ponto (para 2,2). Cada rodada de recrutamento custa o mesmo ou mais e entrega menos.</p></div>

<h3>Na prática</h3>
<ul>
<li>O n costuma ser limitado pelos recursos. Trabalhe de trás para frente: dado o maior n viável, qual o menor efeito detectável?</li>
<li>Se o estudo tiver pouco poder, declare isso e foque na estimação (efeito com IC), e não em "significativo ou não".</li>
<li>Pilotos ajudam, mas a análise de poder pode basear-se apenas na avaliação do menor efeito relevante: não é obrigatório ter dados prévios (Borenstein et al., 2008).</li>
<li>Para efeitos pequenos e importantes (por exemplo, a aspirina e eventos cardiovasculares), milhares de participantes podem ser justificados.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r"># ganho de precisao por participante extra (margem de erro de uma proporcao, p = 0,5)
z &lt;- qnorm(0.975)
n &lt;- c(250, 500, 1000, 2000, 4000, 8000)
margem &lt;- 100 * z * sqrt(0.25 / n)
ganho  &lt;- c(NA, -diff(margem))   # quanto a margem cai a cada dobra de n
round(data.frame(n, margem_pp = margem, ganho_pp = ganho), 2)</pre>
<p>O que observar: a cada dobra de n, o ganho é cerca de 70% do ganho anterior (1,8; 1,3; 0,9; 0,6; 0,4 pontos), enquanto o custo de recrutar dobra.</p>

<div class="quiz" data-correta="1">
  <p>Qual a visão de Bacchetti sobre estudos com poder abaixo de 80%?</p>
  <ol><li>Não são, por isso só, antiéticos: o valor por participante é até mais alto em estudos pequenos</li><li>São sempre antiéticos</li><li>Só devem ser feitos com participantes saudáveis</li></ol>
  <div class="explica">O valor científico cresce menos que proporcionalmente a n, enquanto o ônus por participante é constante. Daí a razão benefício/ônus piorar com n, e não existir um limiar ético universal de 80%.</div>
</div>

<div class="sintese"><ul>
<li>Não existem regras mágicas (30, 10% da população). O n depende de variáveis, teste, α, β, variabilidade e efeito mínimo.</li>
<li>Há debate legítimo: a ética exige n explícito e justificado, mas "poder &lt; 80%" não é automaticamente antiético.</li>
<li>Aumentar n só reduz o erro amostral, e com retornos decrescentes; erros não amostrais exigem qualidade, não quantidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-13',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Tente cada um antes de abrir a dica. Os primeiros são conceituais e de cálculo; os últimos usam o R.</p>

<div class="exercicio" data-nivel="facil">
<p>Um laboratório testa 40 substâncias, todas sem efeito algum, com α = 0,05. Quantas "descobertas" falsas esperar em média? Qual a probabilidade de pelo menos uma?</p>
<details><summary>Dica</summary><p>Cada teste rejeita com probabilidade 0,05. Para "pelo menos uma", use o complemento (assuma testes independentes).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>O número de rejeições segue uma binomial(40; 0,05): média \( 40\times0{,}05=2 \). A probabilidade de nenhuma é \( 0{,}95^{40}\approx0{,}129 \), então a de pelo menos uma é \( 1-0{,}129\approx0{,}87 \).</p>
<p><b>Resposta:</b> cerca de 2 falsas descobertas; 87% de chance de ao menos uma. É o problema dos testes múltiplos.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Classifique cada afirmação como verdadeira ou falsa: (a) p = 0,01 significa que a probabilidade de \( H_0 \) ser verdadeira é 1%; (b) com poder de 80%, a probabilidade de não detectar um efeito real do tamanho planejado é 20%; (c) um IC de 95% que contém o valor nulo implica p &gt; 0,05.</p>
<details class="solucao"><summary>Solução</summary>
<p>(a) <b>Falsa</b>: p é \( P(\text{dados}\mid H_0) \), não \( P(H_0\mid\text{dados}) \). (b) <b>Verdadeira</b>: \( \beta=1-\text{poder}=20\% \). (c) <b>Verdadeira</b>, pela dualidade entre teste bilateral e IC.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Uma pesquisa de opinião quer margem de erro de 2% com 95% de confiança, supondo p = 0,5. Qual o n aproximado? E se a margem desejada fosse 1%?</p>
<details><summary>Dica</summary><p>\( n=z^2p(1-p)/E^2 \), com \( z=1{,}96 \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>\( n=\dfrac{1{,}96^2\cdot0{,}25}{0{,}02^2}=\dfrac{0{,}9604}{0{,}0004}=2401 \). Para 1%, \( n=\dfrac{0{,}9604}{0{,}0001}=9604 \).</p>
<p><b>Resposta:</b> 2401 e 9604. Metade da margem exige quatro vezes o n.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Dois estudos comparam o mesmo tratamento ao placebo. O estudo A (n = 40 por grupo) obtém diferença de 6 mmHg com p = 0,06. O estudo B (n = 4000 por grupo) obtém diferença de 1 mmHg com p &lt; 0,0001. Qual deles tem o efeito maior? O que cada um prova?</p>
<details><summary>Dica</summary><p>Compare as diferenças, e não os p-valores.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>O efeito maior é o do estudo A (6 mmHg contra 1 mmHg). O p de A não é "significativo" porque a amostra é pequena (o IC provavelmente é largo e inclui valores relevantes e o zero); o p de B é minúsculo porque n é enorme, mas 1 mmHg é clinicamente irrelevante na maioria dos contextos. Nenhum "prova" nada sozinho: o certo é comparar os ICs e a diferença mínima relevante.</p>
<p><b>Resposta:</b> A tem o maior efeito (inconclusivo por falta de precisão); B tem um efeito minúsculo, mas estatisticamente detectado.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Um teste z bilateral com α = 0,05 deu p = 0,05 exatamente. (a) Qual o "poder observado"? (b) O que isso diz sobre o tratamento?</p>
<details><summary>Dica</summary><p>Com o efeito observado como se fosse o verdadeiro, a estatística observada \( z_{obs} \) está exatamente no valor crítico.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>(a) Se \( z_{obs}=z_c=1{,}96 \), o efeito "verdadeiro" assumido faz a estatística cair no valor crítico em metade das réplicas: poder observado \( =\Phi(0)+\Phi(-3{,}92)\approx0{,}50 \). (b) Nada além do que o p já dizia. O poder observado é uma transformação do p.</p>
<p><b>Resposta:</b> 50%; não acrescenta informação, e por isso não se recomenda reportá-lo.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>No estudo 60% contra 80% (n = 108 por grupo), o IC 95% esperado para a diferença é de 0,08 a 0,32. O pesquisador só consideraria o novo tratamento se a melhora fosse de pelo menos 10 pontos percentuais. A precisão planejada é suficiente para decidir? Justifique.</p>
<details class="solucao"><summary>Solução</summary>
<p>O IC esperado vai de 0,08 a 0,32: o limite inferior (8 pontos) está abaixo do limiar de relevância (10 pontos). Mesmo com efeito de 20 pontos, o estudo não excluiria que o benefício verdadeiro seja menor que o mínimo relevante. Se quisesse que o limite inferior ficasse acima de 0,10, a amplitude precisaria ser menor (cerca de ±0,10), exigindo mais pacientes: n ≈ 1,96²(0,24+0,16)/0,10² ≈ 154 por grupo.</p>
<p><b>Resposta:</b> não. Seriam necessários cerca de 154 por grupo para precisão de ±10 pontos.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Explique em palavras por que o p cai e o d de Cohen não cai quando duplicamos uma amostra (copiando cada caso).</p>
<details class="solucao"><summary>Solução</summary>
<p>A diferença entre médias e os desvios-padrão praticamente não mudam, então o d (diferença/dp) fica quase igual. Já o erro-padrão é \( \sigma/\sqrt n \) e encolhe com o dobro de dados; como \( t=\text{diferença}/\text{EP} \), o t cresce (cerca de \( \sqrt2 \) vezes) e o p diminui. O p mede a evidência acumulada, e o d, o tamanho do efeito.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>(R)</b> Use <code>pwr.t.test</code> para achar o n por grupo necessário para 90% de poder com d = 0,3 (bilateral, α = 0,05). Depois descubra o poder desse mesmo estudo se o efeito verdadeiro for só d = 0,2.</p>
<details><summary>Dica</summary><p>Deixe <code>n</code> de fora na primeira chamada. Na segunda, use o n arredondado para cima e d = 0,2.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>A primeira chamada resolve o n; arredondamos para cima. A segunda calcula o poder com esse n, mas com um efeito menor, mostrando como o planejamento fica frágil se o efeito real for menor que o suposto.</p>
<pre class="r" data-pacotes="pwr">library(pwr)
n90 &lt;- ceiling(pwr.t.test(d = 0.3, power = 0.90, sig.level = 0.05)$n)
n90                                                       # n por grupo
pwr.t.test(d = 0.2, n = n90, sig.level = 0.05)$power      # poder se d verdadeiro = 0,2</pre>
<p><b>Resposta:</b> 235 por grupo; com d = 0,2 o poder cai para cerca de 0,58.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Simule 3000 estudos t de duas amostras (n = 25 por grupo) com diferença verdadeira de 0,4 dp. Estime o poder pela simulação, compare com <code>power.t.test</code> e calcule a média do d de Cohen <i>apenas</i> entre os estudos que deram p &lt; 0,05. O que aparece?</p>
<details><summary>Dica</summary><p>Guarde p e d de cada réplica num vetor; depois filtre pelas réplicas "significativas". Pense no que significa filtrar por p &lt; 0,05.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Filtrar por significância seleciona estudos cuja diferença amostral foi grande por sorte. Portanto o d médio entre os significativos <b>superestima</b> o efeito verdadeiro (0,4). É o "efeito vencedor" (<i>winner's curse</i>) e explica por que efeitos publicados costumam ser maiores que os replicados.</p>
<pre class="r">set.seed(99)
nsim &lt;- 3000; n &lt;- 25; delta &lt;- 0.4
sim &lt;- replicate(nsim, {
  a &lt;- rnorm(n, delta); b &lt;- rnorm(n, 0)
  c(p = t.test(a, b)$p.value, d = (mean(a) - mean(b)) / sqrt((var(a) + var(b)) / 2))
})
mean(sim["p", ] &lt; 0.05)                                  # poder simulado
power.t.test(n = n, delta = delta, sd = 1)$power          # poder exato
mean(sim["d", ])                                          # d medio em todos os estudos
mean(sim["d", sim["p", ] &lt; 0.05])                        # d medio so entre os significativos</pre>
<p><b>Resposta:</b> poder simulado de cerca de 0,29 (exato: 0,28); d médio geral próximo de 0,41 e, entre os significativos, claramente maior (cerca de 0,76).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Mostre por simulação que, com n grande, até um efeito "nulo na prática" é detectado, mas o IC revela isso. Simule duas amostras de 200 mil com diferença de 0,02 dp e reporte p, d e o IC 95% da diferença. O IC exclui o zero? Ele exclui a diferença mínima relevante de 0,2 dp?</p>
<details class="solucao"><summary>Solução</summary>
<p>Com 200 mil por grupo, o erro-padrão da diferença é cerca de \( \sqrt{2/200000}=0{,}0032 \) dp, então 0,02 dp é cerca de 6 EPs: significativo. Mas o IC fica em torno de 0,02 ± 0,006: exclui o zero, e também exclui (com folga) 0,2. Ou seja, <b>há efeito, e ele é demonstravelmente menor que o relevante</b>. É a vantagem do IC: transforma o "grande n" numa informação útil.</p>
<pre class="r">set.seed(7)
n &lt;- 200000
a &lt;- rnorm(n, mean = 0.02); b &lt;- rnorm(n, mean = 0)
res &lt;- t.test(a, b)
res$p.value
(mean(a) - mean(b)) / sqrt((var(a) + var(b)) / 2)   # d
res$conf.int                                        # IC 95% da diferenca (em dp)</pre>
<p><b>Resposta:</b> p da ordem de 10^-9, d ≈ 0,02 e IC de aproximadamente 0,013 a 0,026: exclui 0 e exclui 0,2.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Usando <code>samplingbook::sample.size.prop</code> ou a fórmula, construa a curva do n necessário para margem de erro de 3% em função da proporção p (de 0,05 a 0,95). Em que valor de p o n é máximo e por quê? Qual a consequência prática?</p>
<details class="solucao"><summary>Solução</summary>
<p>\( n\propto p(1-p) \), que é uma parábola com máximo em \( p=0{,}5 \). Por isso 0,5 é o valor "conservador" quando não se conhece p. Se há informação prévia (candidato com 20%), pode-se usar um n menor.</p>
<pre class="r">z &lt;- qnorm(0.975)
p &lt;- seq(0.05, 0.95, by = 0.01)
n &lt;- z^2 * p * (1 - p) / 0.03^2
plot(p, n, type = "l", xlab = "proporcao p", ylab = "n para margem de 3%")
p[which.max(n)]
ceiling(max(n))</pre>
<p><b>Resposta:</b> máximo em p = 0,5, com n ≈ 1068; para p = 0,2 ou 0,8, cerca de 683.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-14',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1335297',
      html: String.raw`
<p>Tudo do capítulo 1 numa página.</p>
<table>
<tr><th>Conceito</th><th>Ideia / fórmula</th><th>Função R</th></tr>
<tr><td>Erros</td><td>tipo I = α; tipo II = β; poder = 1 − β</td><td>—</td></tr>
<tr><td>Sistema fechado</td><td>n, α, efeito, poder: três determinam o quarto</td><td><code>pwr.t.test</code>, <code>pwr.2p.test</code>, <code>power.t.test</code></td></tr>
<tr><td>h de Cohen</td><td>\( 2\arcsin\sqrt{p_1}-2\arcsin\sqrt{p_2} \)</td><td><code>ES.h</code></td></tr>
<tr><td>Precisão (proporção)</td><td>\( n=z^2p(1-p)/E^2 \); p = 0,5 é o pior caso</td><td><code>qnorm</code>, <code>outer</code></td></tr>
<tr><td>Valor p</td><td>\( P(\text{extremo}\mid H_0) \); não é \( P(H_0\mid\text{dados}) \)</td><td><code>t.test()$p.value</code></td></tr>
<tr><td>p × IC</td><td>IC de (1 − α) exclui o nulo ⇔ p &lt; α; IC dá magnitude e precisão</td><td><code>t.test(..., conf.level=)</code></td></tr>
<tr><td>Poder observado</td><td>reescrita do p; não use; prefira IC</td><td>—</td></tr>
<tr><td>Falácias</td><td>rejeição (n grande) e aceitação (poder baixo)</td><td>—</td></tr>
<tr><td>d de Cohen</td><td>\( (\bar x_A-\bar x_B)/s_c \); 0,2 / 0,5 / 0,8; Hedges corrige n pequeno</td><td><code>var</code>, <code>sd</code>; <code>effectsize</code>, <code>psych::cohen.d</code></td></tr>
<tr><td>η², r</td><td>\( \eta^2=t^2/(t^2+gl) \); \( r=d/\sqrt{d^2+4} \)</td><td>—</td></tr>
<tr><td>NÃO é efeito</td><td>IC, t, F, χ², p, ω, R² ajustado</td><td>—</td></tr>
<tr><td>Teste da duplicação</td><td>efeito verdadeiro não muda ao copiar a amostra</td><td><code>rep()</code></td></tr>
<tr><td>n grande</td><td>efeito ≠ 0 ⇒ p → 0; tudo é "significativo"</td><td>simulação</td></tr>
<tr><td>RESI</td><td>índice robusto, vários modelos, IC bootstrap</td><td><code>RESI::resi</code></td></tr>
<tr><td>Ética do n</td><td>explicitar poder/efeito/precisão; sem mitos (30, 10%)</td><td>—</td></tr>
</table>

<div class="ideia"><p><b>As 3 perguntas diante de qualquer resultado "significativo":</b></p>
<ol><li><b>Quão grande</b> é o efeito (e qual o IC)?</li><li>Esse tamanho <b>importa</b> na prática (diferença mínima relevante)?</li><li>O estudo tinha <b>n e poder</b> adequados, e qual a precisão da estimativa?</li></ol></div>
`,
    },
  ],
});
