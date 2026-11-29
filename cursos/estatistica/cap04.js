registrarCapitulo('estatistica', {
  n: 4,
  titulo: 'Séries temporais',
  objetivos: [
    'Reconhecer uma série temporal e por que a dependência no tempo muda a análise',
    'Separar tendência, sazonalidade e ruído, e entender estacionariedade e autocorrelação',
    'Ler correlogramas (ACF e PACF) e aplicar o método de Box-Jenkins (ARIMA/SARIMA)',
    'Prever com o pacote forecast e avaliar a previsão fora da amostra',
    'Modelar o efeito de uma variável (regressão com erros ARIMA) e de uma intervenção (degrau, pulso, rampa)',
    'Detectar pontos de mudança com changepoint e testar tendência',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '4-1',
      titulo: 'O que é uma série temporal',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Todo dia você mede a pressão arterial de um paciente. Depois de um ano, tem 365 números. Podemos tratá-los como uma amostra comum (média, desvio-padrão, teste t)? Não: o valor de hoje se parece com o de ontem. A <b>ordem</b> dos dados carrega informação.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>série temporal</b> (ou sucessão cronológica) é uma sequência de valores de uma variável medida em instantes <b>equiespaçados</b> no tempo. Cada ponto depende dos vizinhos, e essa <b>dependência serial</b> viola a premissa de observações independentes dos testes clássicos.</p></div>

<h3>Características e objetivos</h3>
<ul>
<li><b>Equiespaçamento</b>: diário, mensal, anual… (séries irregulares precisam de outros métodos).</li>
<li><b>Tamanho</b>: como regra prática, pelo menos cerca de 50 observações para identificar um modelo de Box-Jenkins; séries macroeconômicas, mensais, raramente passam de poucas centenas, e dados de saúde de acompanhamento diário podem passar de mil.</li>
<li>Cada série é uma variável intervalar com <b>medidas repetidas</b>: um delineamento intraparticipante, de sujeito único (seção 4-2).</li>
<li><b>Objetivos</b>: descrever (tendência, ciclos), explicar (efeito de uma variável ou de uma intervenção), <b>prever</b> (extrapolar fora do período observado, com uma combinação de valores passados) e detectar mudanças.</li>
</ul>
<p>Por que isso importa para a saúde? Há cada vez mais dados de saúde em frequência alta e disponibilizados na internet (internações, casos, sinais vitais de dispositivos), e <i>softwares</i> gratuitos como o R tornam a análise acessível.</p>

<div class="atencao"><p><b>Pegadinha:</b> ordenar os dados por data antes de qualquer análise e <b>nunca</b> embaralhar (por exemplo, divisão aleatória treino/teste). A previsão de verdade usa o passado para prever o futuro.</p></div>

<h3>Agora em R</h3>
<p>O R tem uma classe própria, <code>ts</code>. Usaremos <code>AirPassengers</code> (passageiros aéreos internacionais por mês, em milhares, 1949 a 1960), a série clássica de Box, Jenkins e Reinsel.</p>
<pre class="r">ap &lt;- AirPassengers
class(ap); frequency(ap); start(ap); end(ap)       # classe, observacoes por ciclo, inicio, fim
window(ap, start = c(1960, 1), end = c(1960, 12))  # recorta so o ultimo ano
plot(ap, ylab = "passageiros (milhares)", main = "Passageiros aereos por mes, 1949-1960")</pre>
<p>O que observar: <code>frequency = 12</code> diz que o ciclo é anual com 12 observações. No gráfico há três coisas: crescimento (tendência), um padrão que se repete a cada ano (sazonalidade) e oscilações cada vez maiores (variância crescente).</p>

<div class="quiz" data-correta="3">
  <p>Qual a principal razão para não analisar uma série temporal com um teste t comum?</p>
  <ol><li>Séries são sempre pequenas demais</li><li>O teste t só funciona com dados categóricos</li><li>As observações vizinhas são dependentes, o que viola a premissa de independência</li></ol>
  <div class="explica">A autocorrelação faz o erro-padrão ser subestimado e os p-valores, otimistas. Veremos isso numa simulação na seção seguinte.</div>
</div>

<div class="sintese"><ul>
<li>Série temporal = valores equiespaçados no tempo, com dependência serial.</li>
<li>Objetivos: descrever, explicar, prever e detectar mudanças.</li>
<li>No R: objeto <code>ts</code> com <code>frequency</code>; nunca embaralhar a ordem.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-2',
      titulo: 'Sujeito único e delineamento de série temporal',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Um psicólogo acompanha um paciente com ansiedade: 20 semanas antes do tratamento e 20 durante. O paciente é <b>um</b>. Como saber se a mudança foi do tratamento ou da evolução natural?</p>

<div class="ideia"><p><b>Ideia central:</b> no <b>delineamento de série temporal</b> mede-se periodicamente um indivíduo (ou grupo) e introduz-se uma mudança experimental no meio da série. Se houver uma <b>descontinuidade</b> nas medidas após a intervenção, há indício de efeito (Campbell e Stanley, 1969).</p></div>

<h3>Dimensões do delineamento</h3>
<table>
<tr><th>Dimensão</th><th>Opções</th></tr>
<tr><td>Unidade observacional</td><td>individual (um paciente) ou agregada (uma cidade, um país)</td></tr>
<tr><td>Participação do pesquisador</td><td>não intervencional (observa) ou intervencional (aplica a intervenção)</td></tr>
<tr><td>Temporalidade</td><td>longitudinal com medidas equiespaçadas</td></tr>
</table>
<p>Com unidade agregada observada em momentos periódicos (por exemplo, anualmente), o estudo é um subtipo de <b>estudo ecológico</b>, o <b>ecológico temporal</b>: cada instante é uma unidade ecológica completa. Com unidade individual, é a <b>análise de sujeito único</b>, que pensa <i>dentro da pessoa</i> (Hamaker, 2013): o paciente é seu próprio controle e a pergunta é "ele mudou?".</p>

<figure class="diagrama">
<svg viewBox="0 0 440 170" width="440" style="max-width:100%">
  <line x1="40" y1="140" x2="420" y2="140" style="stroke:currentColor"/><line x1="40" y1="20" x2="40" y2="140" style="stroke:currentColor"/>
  <polyline points="50,62 70,70 90,58 110,68 130,60 150,72 170,64 190,66 210,56 230,70" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <polyline points="250,108 270,116 290,104 310,112 330,102 350,114 370,106 390,110 410,104" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <line x1="240" y1="24" x2="240" y2="140" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <text x="240" y="18" text-anchor="middle" style="fill:currentColor;font-size:11px">intervenção</text>
  <line x1="50" y1="64" x2="230" y2="64" style="stroke:var(--c1);stroke-dasharray:2 3"/>
  <line x1="250" y1="108" x2="410" y2="108" style="stroke:var(--c2);stroke-dasharray:2 3"/>
  <text x="140" y="156" text-anchor="middle" style="fill:currentColor;font-size:11px">linha de base (fase A)</text>
  <text x="330" y="156" text-anchor="middle" style="fill:currentColor;font-size:11px">intervenção (fase B)</text>
</svg>
<figcaption>Série interrompida: mudança de nível após a intervenção. O desafio é separar isso da tendência e da autocorrelação.</figcaption>
</figure>

<h3>O risco de ignorar a autocorrelação</h3>
<p>Valores vizinhos parecidos significam que 40 observações valem menos que 40 informações independentes. O t-teste entre as duas fases trata-as como independentes e <b>acha efeito demais</b>. Vamos medir isso: simulamos 400 estudos <i>sem nenhum efeito</i>, mas com erros autocorrelacionados (\( \phi=0{,}7 \)).</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(1)
fase &lt;- rep(c(0, 1), each = 20)       # 20 medidas de linha de base, 20 na intervencao
um_estudo &lt;- function() {
  y &lt;- 10 + arima.sim(list(ar = 0.7), n = 40)     # efeito VERDADEIRO = 0, erros AR(1)
  fit &lt;- arima(y, order = c(1, 0, 0), xreg = fase)  # regressao com erro AR(1)
  c(t_teste = t.test(y ~ fase)$p.value &lt; 0.05,       # ignora a autocorrelacao
    arima   = abs(coef(fit)["fase"]) / sqrt(fit$var.coef["fase", "fase"]) &gt; 1.96)
}
res &lt;- replicate(400, um_estudo())
rowMeans(res)    # proporcao de falsos positivos (o ideal e 0,05)</pre>
<p>O que observar: o teste t "descobre" um efeito inexistente em cerca de 40% dos estudos (oito vezes o nominal de 5%). Modelar o erro AR(1) reduz isso para cerca de 13%: ainda alto, porque 40 pontos são poucos para estimar \( \phi \), mas muito melhor.</p>

<div class="quiz" data-correta="1">
  <p>Com autocorrelação positiva entre as observações, um t-teste comum entre duas fases da série tende a:</p>
  <ol><li>Dar p-valores pequenos demais (excesso de falsos positivos)</li><li>Dar p-valores grandes demais</li><li>Não ser afetado</li></ol>
  <div class="explica">O erro-padrão da diferença é subestimado, pois cada ponto traz menos informação nova que o t-teste supõe.</div>
</div>

<div class="sintese"><ul>
<li>Delineamento de série temporal: medidas periódicas + intervenção no meio; procura-se uma descontinuidade.</li>
<li>Pode ser individual (sujeito único) ou agregado (ecológico temporal).</li>
<li>Ignorar a autocorrelação gera excesso de falsos positivos; modele o erro.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-3',
      titulo: 'Componentes e decomposição',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Olhe o gráfico de passageiros aéreos: há crescimento, picos todo verão e uma "bagunça" residual. Três histórias misturadas numa curva só.</p>

<div class="ideia"><p><b>Ideia central:</b> uma série costuma ser vista como a soma (ou o produto) de três componentes: <b>tendência</b> \( T_t \) (direção de longo prazo), <b>sazonalidade</b> \( S_t \) (padrão que se repete com período fixo) e <b>ruído</b> \( R_t \) (o que sobra). <b>Decompor</b> é separá-las.</p></div>
<div class="formula">\[ \text{aditivo: } Y_t=T_t+S_t+R_t\qquad\text{multiplicativo: } Y_t=T_t\times S_t\times R_t \]</div>

<figure class="diagrama">
<svg viewBox="0 0 590 400" width="590" style="max-width:100%">
<rect x="70" y="8" width="500" height="90" style="fill:none;stroke:var(--muted);stroke-width:.6"/><path d="M70.0,94.5 L75.3,89.5 L80.5,87.6 L85.8,78.0 L91.1,76.9 L96.3,69.2 L101.6,71.9 L106.8,77.0 L112.1,82.6 L117.4,84.0 L122.6,84.2 L127.9,94.8 L133.2,90.5 L138.4,85.7 L143.7,75.6 L148.9,72.7 L154.2,67.7 L159.5,63.2 L164.7,68.0 L170.0,65.2 L175.3,71.2 L180.5,79.4 L185.8,83.7 L191.1,82.3 L196.3,83.2 L201.6,73.2 L206.8,69.0 L212.1,65.6 L217.4,57.8 L222.6,58.9 L227.9,58.2 L233.2,60.1 L238.4,68.7 L243.7,72.8 L248.9,76.1 L254.2,80.6 L259.5,74.6 L264.7,59.9 L270.0,62.1 L275.3,51.3 L280.5,47.8 L285.8,54.3 L291.1,48.4 L296.3,53.6 L301.6,58.2 L306.8,63.7 L312.1,66.4 L317.4,68.8 L322.6,60.0 L327.9,66.8 L333.2,52.0 L338.4,46.7 L343.7,44.4 L348.9,46.4 L354.2,45.3 L359.5,48.8 L364.7,51.2 L370.0,54.4 L375.3,57.8 L380.5,59.4 L385.8,60.9 L391.1,52.7 L396.3,43.9 L401.6,42.9 L406.8,30.1 L412.1,27.7 L417.4,28.3 L422.6,35.5 L427.9,47.5 L433.2,49.2 L438.4,51.5 L443.7,49.2 L448.9,51.5 L454.2,45.0 L459.5,38.7 L464.7,37.0 L470.0,31.1 L475.3,27.0 L480.5,27.3 L485.8,31.2 L491.1,31.3 L496.3,38.5 L501.6,45.2 L506.8,45.7 L512.1,36.6 L517.4,40.1 L522.6,28.7 L527.9,25.4 L533.2,23.6 L538.4,15.9 L543.7,25.3 L548.9,23.7 L554.2,24.9 L559.5,31.3 L564.7,39.2 L570.0,39.2" style="fill:none;stroke:var(--c1);stroke-width:1.6"/><text x="62" y="57" text-anchor="end" style="fill:currentColor;font-size:12px;font-weight:700">série</text>
<rect x="70" y="108" width="500" height="80" style="fill:none;stroke:var(--muted);stroke-width:.6"/><path d="M70.0,178.0 L75.3,177.4 L80.5,176.8 L85.8,176.3 L91.1,175.7 L96.3,175.1 L101.6,174.5 L106.8,173.9 L112.1,173.3 L117.4,172.8 L122.6,172.2 L127.9,171.6 L133.2,171.0 L138.4,170.4 L143.7,169.8 L148.9,169.3 L154.2,168.7 L159.5,168.1 L164.7,167.5 L170.0,166.9 L175.3,166.3 L180.5,165.8 L185.8,165.2 L191.1,164.6 L196.3,164.0 L201.6,163.4 L206.8,162.8 L212.1,162.3 L217.4,161.7 L222.6,161.1 L227.9,160.5 L233.2,159.9 L238.4,159.3 L243.7,158.8 L248.9,158.2 L254.2,157.6 L259.5,157.0 L264.7,156.4 L270.0,155.8 L275.3,155.3 L280.5,154.7 L285.8,154.1 L291.1,153.5 L296.3,152.9 L301.6,152.3 L306.8,151.8 L312.1,151.2 L317.4,150.6 L322.6,150.0 L327.9,149.4 L333.2,148.8 L338.4,148.3 L343.7,147.7 L348.9,147.1 L354.2,146.5 L359.5,145.9 L364.7,145.3 L370.0,144.8 L375.3,144.2 L380.5,143.6 L385.8,143.0 L391.1,142.4 L396.3,141.8 L401.6,141.3 L406.8,140.7 L412.1,140.1 L417.4,139.5 L422.6,138.9 L427.9,138.3 L433.2,137.8 L438.4,137.2 L443.7,136.6 L448.9,136.0 L454.2,135.4 L459.5,134.8 L464.7,134.3 L470.0,133.7 L475.3,133.1 L480.5,132.5 L485.8,131.9 L491.1,131.3 L496.3,130.8 L501.6,130.2 L506.8,129.6 L512.1,129.0 L517.4,128.4 L522.6,127.8 L527.9,127.3 L533.2,126.7 L538.4,126.1 L543.7,125.5 L548.9,124.9 L554.2,124.3 L559.5,123.8 L564.7,123.2 L570.0,122.6" style="fill:none;stroke:var(--c2);stroke-width:1.6"/><text x="62" y="152" text-anchor="end" style="fill:currentColor;font-size:12px;font-weight:700">tendência</text>
<rect x="70" y="198" width="500" height="80" style="fill:none;stroke:var(--muted);stroke-width:.6"/><line x1="70" y1="238.0" x2="570" y2="238.0" style="stroke:var(--muted);stroke-dasharray:3 3"/><path d="M70.0,260.4 L75.3,250.2 L80.5,236.7 L85.8,223.6 L91.1,214.3 L96.3,211.4 L101.6,215.6 L106.8,225.8 L112.1,239.3 L117.4,252.4 L122.6,261.7 L127.9,264.6 L133.2,260.4 L138.4,250.2 L143.7,236.7 L148.9,223.6 L154.2,214.3 L159.5,211.4 L164.7,215.6 L170.0,225.8 L175.3,239.3 L180.5,252.4 L185.8,261.7 L191.1,264.6 L196.3,260.4 L201.6,250.2 L206.8,236.7 L212.1,223.6 L217.4,214.3 L222.6,211.4 L227.9,215.6 L233.2,225.8 L238.4,239.3 L243.7,252.4 L248.9,261.7 L254.2,264.6 L259.5,260.4 L264.7,250.2 L270.0,236.7 L275.3,223.6 L280.5,214.3 L285.8,211.4 L291.1,215.6 L296.3,225.8 L301.6,239.3 L306.8,252.4 L312.1,261.7 L317.4,264.6 L322.6,260.4 L327.9,250.2 L333.2,236.7 L338.4,223.6 L343.7,214.3 L348.9,211.4 L354.2,215.6 L359.5,225.8 L364.7,239.3 L370.0,252.4 L375.3,261.7 L380.5,264.6 L385.8,260.4 L391.1,250.2 L396.3,236.7 L401.6,223.6 L406.8,214.3 L412.1,211.4 L417.4,215.6 L422.6,225.8 L427.9,239.3 L433.2,252.4 L438.4,261.7 L443.7,264.6 L448.9,260.4 L454.2,250.2 L459.5,236.7 L464.7,223.6 L470.0,214.3 L475.3,211.4 L480.5,215.6 L485.8,225.8 L491.1,239.3 L496.3,252.4 L501.6,261.7 L506.8,264.6 L512.1,260.4 L517.4,250.2 L522.6,236.7 L527.9,223.6 L533.2,214.3 L538.4,211.4 L543.7,215.6 L548.9,225.8 L554.2,239.3 L559.5,252.4 L564.7,261.7 L570.0,264.6" style="fill:none;stroke:var(--c3);stroke-width:1.6"/><text x="62" y="242" text-anchor="end" style="fill:currentColor;font-size:12px;font-weight:700">sazonal</text>
<rect x="70" y="288" width="500" height="80" style="fill:none;stroke:var(--muted);stroke-width:.6"/><line x1="70" y1="328.0" x2="570" y2="328.0" style="stroke:var(--muted);stroke-dasharray:3 3"/><path d="M70.0,320.7 L75.3,320.4 L80.5,339.7 L85.8,324.9 L91.1,339.7 L96.3,315.3 L101.6,321.8 L106.8,328.1 L112.1,330.2 L117.4,315.4 L122.6,302.3 L127.9,345.4 L133.2,337.2 L138.4,338.0 L143.7,321.8 L148.9,335.9 L154.2,334.0 L159.5,323.2 L164.7,338.6 L170.0,311.1 L175.3,315.6 L180.5,329.3 L185.8,333.8 L191.1,325.7 L196.3,339.7 L201.6,318.3 L206.8,327.4 L212.1,339.4 L217.4,325.5 L222.6,338.3 L227.9,330.4 L233.2,323.2 L238.4,338.2 L243.7,334.8 L248.9,335.2 L254.2,351.6 L259.5,336.5 L264.7,294.8 L270.0,331.5 L275.3,311.8 L280.5,316.3 L285.8,352.1 L291.1,322.3 L296.3,329.1 L301.6,327.0 L306.8,329.8 L312.1,327.3 L317.4,334.9 L322.6,308.1 L327.9,358.1 L333.2,321.8 L338.4,326.0 L343.7,335.6 L348.9,352.3 L354.2,342.6 L359.5,342.2 L364.7,330.8 L370.0,323.8 L375.3,324.4 L380.5,328.5 L385.8,345.4 L391.1,331.5 L396.3,321.1 L401.6,343.4 L406.8,308.2 L412.1,306.2 L417.4,303.8 L422.6,318.8 L427.9,348.6 L433.2,335.0 L438.4,330.7 L443.7,318.8 L448.9,339.0 L454.2,332.3 L459.5,332.4 L464.7,351.7 L470.0,345.9 L475.3,336.7 L480.5,333.0 L485.8,334.1 L491.1,313.3 L496.3,322.8 L501.6,337.6 L506.8,337.5 L512.1,308.7 L517.4,344.9 L522.6,323.6 L527.9,335.7 L533.2,347.6 L538.4,322.7 L543.7,358.1 L548.9,335.9 L554.2,319.4 L559.5,325.7 L564.7,345.7 L570.0,343.2" style="fill:none;stroke:var(--c4);stroke-width:1.6"/><text x="62" y="332" text-anchor="end" style="fill:currentColor;font-size:12px;font-weight:700">ruído</text>
<text x="320" y="392" text-anchor="middle" style="fill:var(--muted);font-size:11px">tempo (96 meses = 8 anos)</text>
</svg>
<figcaption>Série simulada (topo) = tendência (cresce em linha reta) + sazonalidade (ciclo de 12 meses) + ruído (o que sobra, sem padrão). Decompor é separar essas camadas.</figcaption>
</figure>

<table>
<tr><th>Modelo</th><th>Quando</th><th>Truque</th></tr>
<tr><td>Aditivo</td><td>amplitude da sazonalidade constante</td><td>—</td></tr>
<tr><td>Multiplicativo</td><td>amplitude cresce com o nível (como em AirPassengers)</td><td>aplicar <code>log</code> transforma em aditivo: \( \ln Y=\ln T+\ln S+\ln R \)</td></tr>
</table>
<p>Há ainda os <b>ciclos</b> de duração variável (como ondas de epidemia), que não têm período fixo e por isso não são sazonalidade. Se os dados já vierem <b>dessazonalizados</b>, é prudente buscar a série original: a dessazonalização pode distorcer a autocorrelação.</p>

<h3>Métodos</h3>
<ul>
<li><b>Clássica</b> (<code>decompose</code>): médias móveis; simples, mas a sazonalidade é fixa e o início e o fim ficam sem tendência.</li>
<li><b>STL</b> (<code>stl</code>): usa regressão local (loess); a sazonalidade pode mudar lentamente; robusta a pontos atípicos.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r">ap &lt;- AirPassengers
dm &lt;- decompose(ap, type = "multiplicative")   # classica, multiplicativa
round(dm$figure, 3)                             # indices sazonais (12 meses; 1 = media)
plot(dm)
s &lt;- stl(log(ap), s.window = "periodic")        # STL no log: componentes aditivos
plot(s)
round(head(s$time.series, 4), 3)                # colunas: sazonal, tendencia, resto</pre>
<p>O que observar: os índices mostram que julho e agosto ficam cerca de 22% acima da média anual (1,227 e 1,220) e novembro cerca de 20% abaixo (0,801). No STL, a tendência é suave e o resto (<code>remainder</code>) tem amplitude pequena, quase sem padrão.</p>

<div class="quiz" data-correta="2">
  <p>Numa série em que as oscilações sazonais crescem junto com o nível da série, o mais indicado é:</p>
  <ol><li>Decomposição aditiva diretamente</li><li>Modelo multiplicativo, ou aplicar o logaritmo e usar o modelo aditivo</li><li>Ignorar a sazonalidade</li></ol>
  <div class="explica">Amplitude proporcional ao nível é o caso multiplicativo; o logaritmo torna a amplitude constante.</div>
</div>

<div class="sintese"><ul>
<li>Série = tendência + sazonalidade + ruído (aditivo) ou o produto (multiplicativo).</li>
<li>Log transforma multiplicativo em aditivo.</li>
<li><code>decompose</code> (clássica) e <code>stl</code> (loess, mais flexível).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-4',
      titulo: 'Ruído branco, passeio aleatório e estacionariedade',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Qual série é mais "previsível": uma sequência de lançamentos de moeda ou o saldo acumulado de um apostador? A primeira não tem memória, a segunda lembra de tudo que aconteceu. A diferença é a <b>estacionariedade</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma série é (fracamente) <b>estacionária</b> se a média e a variância são constantes e a covariância entre dois instantes só depende da <b>distância</b> entre eles (defasagem), e não do instante. Os modelos ARMA exigem estacionariedade; tendências e sazonalidade a violam e precisam ser removidas.</p></div>

<h3>Os dois processos de referência</h3>
<table>
<tr><th></th><th>Ruído branco</th><th>Passeio aleatório</th></tr>
<tr><td>Definição</td><td>\( \varepsilon_t \) independentes, média 0, variância \( \sigma^2 \)</td><td>\( Y_t=Y_{t-1}+\varepsilon_t \) (soma acumulada)</td></tr>
<tr><td>Estacionário?</td><td><b>Sim</b></td><td><b>Não</b>: a variância cresce com t</td></tr>
<tr><td>Previsão</td><td>a melhor é a média</td><td>a melhor é o último valor</td></tr>
<tr><td>Como tratar</td><td>é o "resto" ideal de um bom modelo</td><td>diferenciar: \( \Delta Y_t=Y_t-Y_{t-1}=\varepsilon_t \)</td></tr>
</table>
<p>O <b>ruído branco</b> é o padrão que os resíduos de um bom modelo devem ter: se sobrar estrutura neles, o modelo deixou informação na mesa. Clique em "sortear de novo" e veja as realizações: sem padrão, e a autocorrelação em zero fora da defasagem 0.</p>
<div class="viz" data-viz="processo" data-params='{"tipo":"ruido-branco"}'></div>

<p>A <b>diferenciação</b> é a ferramenta básica para tornar estacionária uma série com tendência estocástica: se \( Y_t \) tem raiz unitária, \( \Delta Y_t \) é estacionária (o "I" de ARIMA, de <i>integrado</i>). Para sazonalidade, diferencia-se na defasagem do ciclo: \( Y_t-Y_{t-12} \) em dados mensais. A transformação logarítmica estabiliza variância que cresce com o nível. Diferenciar demais é problema: introduz autocorrelação artificial.</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(3)
n &lt;- 200
rb &lt;- rnorm(n)                  # ruido branco
pa &lt;- cumsum(rnorm(n))          # passeio aleatorio = soma acumulada de ruido
op &lt;- par(mfrow = c(3, 1), mar = c(3, 4, 2, 1))
plot.ts(rb, main = "ruido branco (estacionario)")
plot.ts(pa, main = "passeio aleatorio (nao estacionario)")
plot.ts(diff(pa), main = "primeira diferenca do passeio = ruido branco")
par(op)
# media e variancia em cada metade da serie
f &lt;- function(x) round(c(media_1a = mean(x[1:100]), media_2a = mean(x[101:200]),
                         var_1a = var(x[1:100]), var_2a = var(x[101:200])), 2)
rbind(ruido = f(rb), passeio = f(pa))</pre>
<p>O que observar: no ruído branco, as duas metades têm média e variância parecidas (variâncias 0,73 e 1,21: oscilação amostral). No passeio, a média passa de 3,7 para 12,2: a série "anda". A série diferenciada volta a parecer ruído.</p>

<div class="quiz" data-correta="3">
  <p>Uma série tem tendência de crescimento claro. Para ajustar um modelo ARMA, o que fazer?</p>
  <ol><li>Nada, ARMA aceita qualquer série</li><li>Retirar os outliers</li><li>Remover a tendência, por exemplo, diferenciando a série</li></ol>
  <div class="explica">Média que muda no tempo viola a estacionariedade. A diferenciação (d ≥ 1 no ARIMA) resolve tendência estocástica.</div>
</div>

<div class="sintese"><ul>
<li>Estacionária: média e variância constantes; covariância depende só da defasagem.</li>
<li>Ruído branco: estacionário e sem memória (resíduo ideal). Passeio aleatório: não estacionário; diferenciar resolve.</li>
<li>Log estabiliza variância; diferença sazonal remove sazonalidade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-5',
      titulo: 'Autocorrelação e correlograma (ACF e PACF)',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Se a pressão de hoje é alta, a de amanhã tende a ser alta também. Quanto de "memória" a série tem, e por quantos dias ela dura? É o que o correlograma mede.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>autocorrelação</b> de defasagem \( k \) é a correlação da série com ela mesma deslocada de \( k \) instantes. O <b>correlograma</b> (ACF) mostra \( \rho_k \) para vários \( k \). A <b>autocorrelação parcial</b> (PACF) mostra a correlação de defasagem \( k \) <i>depois de remover o efeito das defasagens intermediárias</i>.</p></div>
<div class="formula">\[ \rho_k=\frac{\operatorname{Cov}(Y_t,Y_{t-k})}{\operatorname{Var}(Y_t)}\qquad\text{para o AR(1): }Y_t=\phi\,Y_{t-1}+\varepsilon_t\ \Rightarrow\ \rho_k=\phi^{k} \]</div>

<p>Para o AR(1), a ACF decai geometricamente (rápido se \( \phi \) é pequeno, lento se está perto de 1). Mude o valor de \( a=\phi \) no visual e veja a ACF teórica (barras) e as trajetórias:</p>
<div class="viz" data-viz="processo" data-params='{"tipo":"ar1"}'></div>

<h3>Como ler o correlograma</h3>
<ul>
<li>As <b>linhas tracejadas</b> azuis delimitam \( \pm1{,}96/\sqrt n \): barras dentro são compatíveis com autocorrelação zero.</li>
<li><b>Decaimento lento</b> da ACF indica não estacionariedade (tendência): diferenciar.</li>
<li>Picos em múltiplos de 12 (dados mensais) indicam sazonalidade.</li>
<li>O <b>teste de Ljung-Box</b> (ou Box-Pierce) testa conjuntamente se as primeiras \( m \) autocorrelações são nulas: \( H_0 \) = ruído branco. É o teste padrão para os resíduos.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r">set.seed(5)
x &lt;- arima.sim(list(ar = 0.7), n = 300)                 # AR(1) com phi = 0,7
round(acf(x, plot = FALSE, lag.max = 5)$acf[-1], 2)      # ACF amostral, defasagens 1 a 5
round(0.7^(1:5), 2)                                      # ACF teorica: phi^k
op &lt;- par(mfrow = c(1, 2)); acf(x, main = "ACF"); pacf(x, main = "PACF"); par(op)
Box.test(x, lag = 10, type = "Ljung-Box")                # H0: ruido branco
Box.test(rnorm(300), lag = 10, type = "Ljung-Box")       # um verdadeiro ruido branco
acf(AirPassengers, main = "ACF de AirPassengers")        # decaimento lento + ondas anuais</pre>
<p>O que observar: a ACF amostral (0,69; 0,44; 0,29…) acompanha a teórica (0,70; 0,49; 0,34…). O Ljung-Box rejeita ruído branco para o AR(1) (p &lt; 0,0001) e não rejeita para o ruído verdadeiro (p = 0,94). A ACF de AirPassengers decai muito devagar (tendência) com ondas a cada 12 meses (sazonalidade).</p>

<div class="quiz" data-correta="2">
  <p>A ACF de uma série mensal decai muito lentamente e tem picos nas defasagens 12, 24, 36. O que isso sugere?</p>
  <ol><li>A série é ruído branco</li><li>Tendência (não estacionariedade) e sazonalidade anual</li><li>Que o modelo MA(1) é adequado</li></ol>
  <div class="explica">Decaimento lento = tendência a remover; picos a cada 12 meses = sazonalidade. Dá para diferenciar com d = 1 e D = 1.</div>
</div>

<div class="sintese"><ul>
<li>ACF: correlação com a própria série defasada; AR(1): \( \rho_k=\phi^k \).</li>
<li>PACF: correlação de defasagem k removendo as intermediárias.</li>
<li>Ljung-Box testa se os resíduos são ruído branco.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-6',
      titulo: 'Testes de tendência',
      fonte: 'https://rpubs.com/josiqueira/1442068',
      html: String.raw`
<p>A pressão arterial média (PAM) de um paciente parece cair ao longo dos meses. É uma tendência real ou só uma flutuação? Para decidir, usamos testes de tendência, e os mais usados dispensam premissa de normalidade.</p>

<div class="ideia"><p><b>Ideia central:</b> três testes simples avaliam tendência monotônica: <b>Mann-Kendall</b> (correlação de Kendall entre a série e o tempo), <b>Cox-Stuart</b> (compara a primeira metade com a segunda) e a <b>inclinação de Sen</b> (mediana das inclinações entre todos os pares de pontos). Os dois primeiros testam \( H_0 \): sem tendência; o terceiro estima <i>quanto</i> a série muda por unidade de tempo.</p></div>

<table>
<tr><th>Método</th><th>Ideia</th><th>Resultado</th></tr>
<tr><td>Mann-Kendall</td><td>\( \tau \) de Kendall entre \( Y_t \) e \( t \)</td><td>\( \tau \) (de −1 a 1) e p</td></tr>
<tr><td>Cox-Stuart</td><td>compara \( Y_t \) com \( Y_{t+n/2} \) e usa o teste do sinal</td><td>p</td></tr>
<tr><td>Inclinação de Sen</td><td>\( \operatorname{mediana}\{(Y_j-Y_i)/(j-i)\} \)</td><td>inclinação robusta a outliers</td></tr>
</table>

<div class="atencao"><p><b>Cautela com a autocorrelação:</b> os testes acima supõem observações independentes; com autocorrelação positiva eles acham tendência demais, de modo parecido com o que vimos no t-teste. Ao reportar, combine com o gráfico, com a inclinação e com modelos que tratem o erro. E "tendência" tem dois sentidos: uma tendência determinística (reta mais ruído) ou um passeio aleatório com deriva; só os testes de raiz unitária e o correlograma ajudam a distingui-los.</p></div>

<p>Voltaremos a uma série de pressão arterial simulada (nenhum dado real de paciente) na seção 4-14. Aqui, um exemplo: 300 dias, queda verdadeira de 0,02 mmHg por dia, com ruído AR(1).</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(8)
n &lt;- 300
y &lt;- 95 - 0.02 * (1:n) + as.numeric(arima.sim(list(ar = 0.5), n = n, sd = 3))   # PAM simulada
plot(y, type = "l", xlab = "dia", ylab = "PAM (mmHg)")
mk &lt;- cor.test(y, seq_along(y), method = "kendall")      # Mann-Kendall = tau de Kendall com o tempo
c(tau = unname(mk$estimate), p = mk$p.value)
m &lt;- n / 2                                                # Cox-Stuart: 1a metade x 2a metade
sinal &lt;- sign(y[(m + 1):n] - y[1:m])
binom.test(sum(sinal &lt; 0), sum(sinal != 0))$p.value
ij &lt;- combn(n, 2)                                         # inclinacao de Sen: todos os pares
sen &lt;- median((y[ij[2, ]] - y[ij[1, ]]) / (ij[2, ] - ij[1, ]))
c(Sen = sen, MQO = unname(coef(lm(y ~ seq_along(y)))[2]), verdadeira = -0.02)</pre>
<p>O que observar: \( \tau\approx-0{,}39 \) com p da ordem de \( 10^{-23} \) e Cox-Stuart com p da ordem de \( 10^{-9} \): tendência de queda. A inclinação de Sen (−0,024) e a de mínimos quadrados (−0,023) ficam perto do valor verdadeiro (−0,02) mmHg por dia.</p>

<div class="quiz" data-correta="1">
  <p>A inclinação de Sen, em comparação com a de mínimos quadrados, é mais:</p>
  <ol><li>Robusta a valores atípicos</li><li>Sensível a valores atípicos</li><li>Rápida de calcular em séries muito longas</li></ol>
  <div class="explica">Por usar a mediana de todas as inclinações entre pares, poucos pontos extremos pouco a afetam. O custo é computar \( n(n-1)/2 \) pares.</div>
</div>

<div class="sintese"><ul>
<li>Mann-Kendall (τ com o tempo), Cox-Stuart (metades) testam tendência; Sen estima a inclinação.</li>
<li>Autocorrelação positiva infla a significância: combine com gráfico e modelos.</li>
<li>Tendência determinística ≠ passeio aleatório com deriva.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-7',
      titulo: 'Modelos AR, MA, ARMA, ARIMA e SARIMA',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Agora que sabemos descrever a memória de uma série, precisamos de modelos que a reproduzam e permitam prever. Há duas formas de dependência.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>AR(p)</b> explica o valor atual com os \( p \) valores passados; o <b>MA(q)</b>, com os \( q \) choques (erros) passados. Combinados, formam o <b>ARMA(p, q)</b>. Com \( d \) diferenciações, o <b>ARIMA(p, d, q)</b>; com sazonalidade, o <b>SARIMA</b> \( (p,d,q)(P,D,Q)_s \).</p></div>
<div class="formula">\[ \text{AR(p): }Y_t=\phi_1Y_{t-1}+\dots+\phi_pY_{t-p}+\varepsilon_t\qquad\text{MA(q): }Y_t=\varepsilon_t+\theta_1\varepsilon_{t-1}+\dots+\theta_q\varepsilon_{t-q} \]</div>

<h3>Assinaturas no correlograma</h3>
<table>
<tr><th>Modelo</th><th>ACF</th><th>PACF</th></tr>
<tr><td>AR(p)</td><td>decai (geométrica ou oscilando)</td><td><b>corta</b> após a defasagem p</td></tr>
<tr><td>MA(q)</td><td><b>corta</b> após a defasagem q</td><td>decai</td></tr>
<tr><td>ARMA(p, q)</td><td>decai</td><td>decai</td></tr>
</table>
<p>É essa tabela que orienta a <b>identificação</b> do modelo. Na prática, séries reais raramente seguem os correlogramas teóricos, e duas pessoas competentes podem escolher modelos diferentes. Por isso se compara por critérios de informação.</p>

<h3>Notação SARIMA</h3>
<p>\( \text{ARIMA}(p,d,q)(P,D,Q)_s \): \( p,q \) são as ordens AR e MA; \( d \), o número de diferenças simples; \( s \) é o período sazonal (12 para mensais); \( P,D,Q \) são as ordens sazonais. O modelo <b>"airline"</b> \( (0,1,1)(0,1,1)_{12} \) é o clássico para séries mensais com tendência e sazonalidade: duas diferenças (perde-se \( 1+12=13 \) observações) e dois parâmetros MA.</p>

<h3>Parcimônia</h3>
<p>O princípio guia de Box-Jenkins: modelos parcimoniosos (poucos parâmetros bem ajustados) preveem melhor que modelos superparametrizados. Compare por <b>AIC</b> ou <b>BIC</b> (quanto menor, melhor; o BIC penaliza mais os parâmetros, favorecendo modelos simples).</p>

<h3>Agora em R</h3>
<pre class="r">set.seed(2)
n &lt;- 300
ar1 &lt;- arima.sim(list(ar = 0.7), n = n)
ar2 &lt;- arima.sim(list(ar = c(0.6, 0.25)), n = n)
ma1 &lt;- arima.sim(list(ma = 0.8), n = n)
op &lt;- par(mfrow = c(3, 2), mar = c(4, 4, 2, 1))
for (nm in c("ar1", "ar2", "ma1")) {
  x &lt;- get(nm)
  acf(x, lag.max = 15, main = paste("ACF:", toupper(nm)))
  pacf(x, lag.max = 15, main = paste("PACF:", toupper(nm)))
}
par(op)</pre>
<p>O que observar: para o AR(1), a ACF decai e a PACF tem uma única barra relevante (defasagem 1); para o AR(2), a PACF corta após a defasagem 2; para o MA(1), é a ACF que corta após a defasagem 1 e a PACF decai.</p>

<div class="quiz" data-correta="3">
  <p>Uma série tem ACF com decaimento gradual e PACF com apenas as duas primeiras barras significativas. O modelo sugerido é:</p>
  <ol><li>MA(2)</li><li>ARMA(2, 2)</li><li>AR(2)</li></ol>
  <div class="explica">PACF que corta após a defasagem 2 com ACF decaindo é a assinatura do AR(2). No MA(2), seria a ACF a cortar.</div>
</div>

<div class="sintese"><ul>
<li>AR usa valores passados; MA usa erros passados; ARIMA acrescenta d diferenças; SARIMA, a parte sazonal.</li>
<li>AR: PACF corta e ACF decai. MA: ACF corta e PACF decai.</li>
<li>Parcimônia: escolha por AIC/BIC; o modelo "airline" (0,1,1)(0,1,1)₁₂ é a referência mensal.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-8',
      titulo: 'O método de Box-Jenkins na prática',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Temos as peças. Falta o roteiro: como ir dos dados brutos a um modelo confiável? É o método de Box e Jenkins, um ciclo de quatro etapas.</p>

<div class="ideia"><p><b>Ideia central:</b> <b>identificar → estimar → diagnosticar → prever</b>, repetindo o ciclo se o diagnóstico falhar. O julgamento do analista conta: Enders (2015) diz que a análise de séries temporais é mais uma arte do que uma ciência, e o método se aprende com a experiência.</p></div>

<table>
<tr><th>Etapa</th><th>O que fazer</th></tr>
<tr><td>1. Identificação</td><td>gráfico da série (outliers, quebras, valores faltantes); log se a variância cresce; diferenciar até a série ser estacionária; olhar ACF/PACF para escolher p e q</td></tr>
<tr><td>2. Estimação</td><td>ajustar candidatos (máxima verossimilhança); comparar AIC/BIC</td></tr>
<tr><td>3. Diagnóstico</td><td>resíduos devem ser ruído branco (ACF dos resíduos, Ljung-Box com <code>fitdf</code> = nº de parâmetros); normalidade aproximada; parâmetros significativos</td></tr>
<tr><td>4. Previsão</td><td>prever com intervalos; validar fora da amostra</td></tr>
</table>
<p>Há atalhos automáticos (<code>auto.arima</code> do pacote <code>forecast</code>, ou o "Modelador de Séries Temporais" de softwares comerciais, que testa modelos candidatos por critérios de informação), mas eles não substituem o diagnóstico: ajuste sempre à mão ao menos um modelo e compare.</p>

<h3>Agora em R</h3>
<p>Exemplo clássico: AirPassengers.</p>
<pre class="r" data-pacotes="forecast">library(forecast)
lap &lt;- log(AirPassengers)                       # log: estabiliza a variancia crescente
d1  &lt;- diff(lap)                                # diferenca simples: remove a tendencia
d12 &lt;- diff(d1, lag = 12)                       # diferenca sazonal: remove o ciclo anual
op &lt;- par(mfrow = c(2, 2)); plot(lap); plot(d1); plot(d12); acf(d12, lag.max = 36); par(op)
fit &lt;- Arima(lap, order = c(0, 1, 1), seasonal = c(0, 1, 1))   # modelo "airline"
fit
Box.test(residuals(fit), lag = 24, type = "Ljung-Box", fitdf = 2)   # H0: residuos = ruido branco
checkresiduals(fit)                                              # grafico + Ljung-Box
auto &lt;- auto.arima(lap)                                          # busca automatica
c(AIC_airline = fit$aic, BIC_airline = fit$bic, AIC_auto = auto$aic, BIC_auto = auto$bic)
auto</pre>
<p>O que observar: os coeficientes são \( \hat\theta=-0{,}40 \) (MA) e \( \hat\Theta=-0{,}56 \) (MA sazonal), ambos bem maiores que seus erros-padrão (0,09 e 0,07). Ljung-Box dos resíduos: Q = 26,4 (gl = 22), p = 0,23: não há evidência de autocorrelação restante. O <code>auto.arima</code> chega ao mesmo modelo (AIC −483,4; BIC −474,8).</p>

<div class="quiz" data-correta="2">
  <p>Depois de ajustar um SARIMA, o Ljung-Box dos resíduos dá p = 0,001. O que fazer?</p>
  <ol><li>Aceitar o modelo, pois p é pequeno</li><li>Voltar à identificação: há autocorrelação residual, e o modelo deixou informação de fora</li><li>Aumentar α</li></ol>
  <div class="explica">Aqui \( H_0 \) é "resíduos são ruído branco", então p pequeno é <i>ruim</i>: sobra estrutura. Teste outros p, q, P, Q ou transformações.</div>
</div>

<div class="sintese"><ul>
<li>Box-Jenkins: identificar, estimar, diagnosticar, prever (ciclo).</li>
<li>Diagnóstico: resíduos = ruído branco (Ljung-Box com p alto é bom).</li>
<li>AirPassengers: log + diferenças (1 e 12) + MA(1)·MA sazonal(1); <code>auto.arima</code> confirma.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-9',
      titulo: 'Previsão com o pacote forecast',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Qual o número esperado de passageiros em janeiro de 1961? E quão incerta é essa previsão? A previsão é o objetivo final de muitas análises, e quanto mais longe no futuro, maior a incerteza.</p>

<div class="ideia"><p><b>Ideia central:</b> uma previsão tem duas partes: o <b>ponto</b> (valor esperado) e o <b>intervalo de previsão</b> (por exemplo, 80% e 95%), que <b>alarga com o horizonte</b>. Para escolher entre métodos, não confie só no ajuste: compare a previsão <b>fora da amostra</b>, com dados que o modelo não viu.</p></div>

<h3>Métodos de referência</h3>
<table>
<tr><th>Método</th><th>Ideia</th><th>Função</th></tr>
<tr><td>Ingênuo sazonal</td><td>o valor previsto é o do mesmo mês no ano anterior</td><td><code>snaive</code></td></tr>
<tr><td>Média móvel</td><td>média dos últimos k valores (para séries sem tendência)</td><td><code>smooth::sma</code></td></tr>
<tr><td>Suavização exponencial (ETS)</td><td>média ponderada com pesos decrescentes</td><td><code>ets</code></td></tr>
<tr><td>ARIMA/SARIMA</td><td>modelo de Box-Jenkins</td><td><code>Arima</code>, <code>auto.arima</code></td></tr>
</table>
<p>O ingênuo sazonal serve de <b>régua</b>: qualquer método sofisticado precisa vencê-lo. Medidas de erro fora da amostra: <b>RMSE</b> (raiz do erro quadrático médio; penaliza erros grandes) e <b>MAPE</b> (erro percentual absoluto médio; fácil de comunicar, mas ruim perto de zero).</p>

<h3>Agora em R</h3>
<p>Separamos 1949 a 1958 para treinar e 1959 a 1960 (24 meses) para testar.</p>
<pre class="r" data-pacotes="forecast">library(forecast)
lap &lt;- log(AirPassengers)
treino &lt;- window(lap, end = c(1958, 12))
teste  &lt;- window(lap, start = c(1959, 1))
m_sn &lt;- snaive(treino, h = 24)
m_ar &lt;- forecast(Arima(treino, order = c(0, 1, 1), seasonal = c(0, 1, 1)), h = 24)
m_et &lt;- forecast(ets(treino), h = 24)
# erros na escala original (passageiros), nao na escala log
erro &lt;- function(f) { p &lt;- exp(f$mean); o &lt;- exp(teste)
  c(RMSE = sqrt(mean((o - p)^2)), MAPE = 100 * mean(abs((o - p) / o))) }
round(rbind(sazonal_ingenuo = erro(m_sn), ETS = erro(m_et), SARIMA = erro(m_ar)), 2)
plot(m_ar, main = "Previsao SARIMA (escala log) com IC 80% e 95%")
lines(teste, col = "red")                       # o que realmente aconteceu
# previsao final, com a serie completa, 12 meses a frente
prev &lt;- forecast(Arima(lap, order = c(0, 1, 1), seasonal = c(0, 1, 1)), h = 12)
round(exp(head(cbind(prev$mean, prev$lower[, 2], prev$upper[, 2]), 3)))</pre>
<p>O que observar: o ingênuo sazonal erra bastante (RMSE 77; MAPE 15,5%), pois ignora a tendência. O ETS (RMSE 19; MAPE 3,6%) e o SARIMA (RMSE 43; MAPE 8,5%) são bem melhores. Aqui, o ETS venceu o SARIMA: nenhum método ganha sempre, e a comparação fora da amostra é que decide. A previsão para jan/1961 é de cerca de 450 mil passageiros, com IC 95% de 419 a 484 mil, e o intervalo cresce nos meses seguintes. (Resultados de uma única divisão treino/teste; avalie com cuidado.)</p>

<div class="quiz" data-correta="1">
  <p>Por que os intervalos de previsão ficam mais largos quanto maior o horizonte?</p>
  <ol><li>Porque erros de previsão se acumulam: cada passo à frente depende de previsões anteriores, e a incerteza se soma</li><li>Porque o modelo piora com o tempo</li><li>Porque o α diminui</li></ol>
  <div class="explica">Num modelo como o passeio aleatório, a variância do erro de previsão cresce com o número de passos. O intervalo reflete isso.</div>
</div>

<div class="sintese"><ul>
<li>Previsão = ponto + intervalo (que alarga com o horizonte).</li>
<li>Compare métodos fora da amostra, com RMSE e MAPE; use o ingênuo sazonal como régua.</li>
<li><code>forecast</code>: <code>snaive</code>, <code>ets</code>, <code>Arima</code>, <code>auto.arima</code>.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-10',
      titulo: 'Regressão com erros ARIMA e função de transferência',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>As vendas de uma empresa de catálogos dependem do investimento em propaganda? As internações por asma dependem da poluição? Queremos ligar duas séries, e a autocorrelação de ambas é uma armadilha.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>regressão com erros ARIMA</b> (também chamada ARIMAX) ajusta \( Y_t=\beta_0+\beta_1X_t+\eta_t \) com o erro \( \eta_t \) seguindo um ARIMA, em vez de ruído branco. A <b>função de transferência</b> generaliza: o efeito de \( X \) pode vir com <b>defasagem</b> e se diluir ao longo do tempo. Na intervenção (próxima seção), \( X \) é uma variável 0/1.</p></div>

<p>Se usarmos mínimos quadrados ignorando a dependência do erro, os coeficientes podem ficar enviesados e os erros-padrão, errados (o p-valor "mente"). E, correlacionando duas séries com tendência, aparecem <b>correlações espúrias</b> sem sentido causal.</p>

<h3>Passos</h3>
<ol>
<li><b>Pré-branqueamento:</b> ajusta-se um modelo ARIMA à série explicativa \( X \) e aplica-se o mesmo filtro a \( Y \). A correlação cruzada (CCF) entre as séries filtradas mostra <b>em que defasagem</b> \( X \) afeta \( Y \) (sem a dependência própria de \( X \) contaminar).</li>
<li>Montar a variável defasada e ajustar a regressão com erros ARIMA.</li>
<li>Diagnosticar os resíduos (Ljung-Box).</li>
</ol>
<p>A análise de função de transferência é útil para previsão e teste de hipótese entre duas séries <b>se não houver retroalimentação</b> (se \( Y \) também afetasse \( X \), a causalidade ficaria ambígua). Precedência temporal não equivale a causa.</p>

<h3>Agora em R</h3>
<p>Simulamos propaganda (\( x \)) e vendas (\( y \)): as vendas respondem à propaganda com <b>atraso de 2 períodos</b> (coeficiente verdadeiro 0,8) e têm erro AR(1).</p>
<pre class="r" data-pacotes="forecast">library(forecast)
set.seed(21)
n &lt;- 150
x &lt;- as.numeric(arima.sim(list(ar = 0.6), n = n))        # propaganda
ruido &lt;- as.numeric(arima.sim(list(ar = 0.7), n = n))
y &lt;- 50 + 0.8 * c(0, 0, x[1:(n - 2)]) + ruido            # vendas: efeito de x com atraso de 2
# pre-branqueamento: remove de x e de y a dependencia propria de x
phi &lt;- ar(x, order.max = 1, aic = FALSE)$ar
xb &lt;- as.numeric(stats::filter(x, c(1, -phi), sides = 1))[-1]
yb &lt;- as.numeric(stats::filter(y, c(1, -phi), sides = 1))[-1]
cc &lt;- ccf(xb, yb, lag.max = 6, plot = FALSE)
round(cbind(lag = cc$lag[, 1, 1], ccf = cc$acf[, 1, 1])[cc$lag[, 1, 1] &lt;= 0, ], 2)   # x "lidera" y: lags negativos
xl &lt;- c(0, 0, x[1:(n - 2)])                               # x defasado em 2
fit_lm &lt;- lm(y ~ xl)
fit_ar &lt;- Arima(y, order = c(1, 0, 0), xreg = cbind(xl = xl))
round(rbind(MQO = c(coef(fit_lm)["xl"], ep = summary(fit_lm)$coef["xl", 2]),
            ARIMA = c(coef(fit_ar)["xl"], ep = sqrt(fit_ar$var.coef["xl", "xl"]))), 3)
Box.test(residuals(fit_lm), lag = 10, type = "Ljung-Box")$p.value
Box.test(residuals(fit_ar), lag = 10, type = "Ljung-Box", fitdf = 1)$p.value</pre>
<p>O que observar: a CCF pré-branqueada tem um pico claro na defasagem −2 (0,60); as demais ficam perto de zero. A regressão com erros AR(1) recupera o efeito (0,79; verdadeiro 0,8), enquanto o MQO erra mais (0,61). O Ljung-Box dos resíduos do MQO rejeita ruído branco (p ≈ 0), e o do modelo ARIMA, não (p = 0,76).</p>

<div class="quiz" data-correta="2">
  <p>Duas séries com tendência de crescimento aparecem altamente correlacionadas. O cuidado necessário é:</p>
  <ol><li>Nenhum: correlação alta indica relação causal</li><li>Suspeitar de correlação espúria causada pelas tendências; remover tendência/pré-branquear antes de correlacionar</li><li>Aplicar um teste t às duas séries</li></ol>
  <div class="explica">Séries com tendência compartilham a direção por acaso e correlacionam mesmo sem relação. O pré-branqueamento ou a diferenciação isolam a relação "real".</div>
</div>

<div class="sintese"><ul>
<li>Regressão com erros ARIMA: efeito de X com erro autocorrelacionado; ignorar a dependência dá erros-padrão errados.</li>
<li>CCF após pré-branqueamento revela a defasagem do efeito.</li>
<li>Precedência temporal não é causa; cuidado com retroalimentação e correlação espúria.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-11',
      titulo: 'Análise de intervenção: degrau, pulso e rampa',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Em 31 de janeiro de 1983, o uso do cinto de segurança tornou-se obrigatório na Grã-Bretanha. As mortes de motoristas diminuíram por causa da lei? A série de mortes mensais é sazonal e autocorrelacionada; uma simples comparação antes/depois enganaria.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>análise de intervenção</b> é uma regressão com erros ARIMA em que a variável explicativa descreve o evento. O <b>formato</b> do efeito escolhido é uma hipótese sobre como o evento age.</p></div>

<table>
<tr><th>Formato</th><th>Variável \( X_t \) (evento em \( t_0 \))</th><th>Significado</th></tr>
<tr><td><b>Degrau</b> (<i>step</i>)</td><td>0 antes de \( t_0 \); 1 de \( t_0 \) em diante</td><td>mudança de nível <b>permanente</b> (uma lei, um novo protocolo)</td></tr>
<tr><td><b>Pulso</b> (<i>pulse</i>)</td><td>1 só em \( t_0 \); 0 no resto</td><td>efeito <b>pontual</b> (uma greve, um acidente)</td></tr>
<tr><td><b>Rampa</b> (<i>ramp</i>)</td><td>0 antes; \( 1,2,3,\dots \) depois</td><td>efeito que <b>cresce</b> gradualmente com o tempo (adoção lenta, vacinação em andamento)</td></tr>
</table>
<p>O coeficiente do degrau, se a série está em log, mede uma variação percentual: \( 100\,(e^{\beta}-1)\% \). Também se usam várias variáveis ao mesmo tempo (por exemplo, uma rampa de crescimento da epidemia e outra de queda com a vacina). Ligada a esse tema está a <b>quebra estrutural</b> (seção 4-12), na qual o momento da mudança não é conhecido de antemão. Em economia, usam-se ainda a função resposta ao impulso, o CAPM e o GARCH para eventos em séries financeiras; ficam fora deste capítulo.</p>

<h3>Séries de contagem</h3>
<p>Quando os valores são contagens pequenas (por exemplo, mortes mensais de motoristas de vans, de 2 a 17), os métodos para dados contínuos aproximam mal; usam-se modelos lineares generalizados para séries temporais de contagem, como o <code>tsglm</code> (pacote <code>tscount</code>, distribuições de Poisson ou binomial negativa). O pacote traz também o teste de intervenção <code>interv_test</code>.</p>

<h3>Agora em R</h3>
<p>O conjunto <code>Seatbelts</code> (embutido) traz mortes mensais na Grã-Bretanha e a variável <code>law</code> (0 antes da lei, 1 depois).</p>
<pre class="r" data-pacotes="forecast">library(forecast)
mortes &lt;- log(Seatbelts[, "DriversKilled"])
lei &lt;- Seatbelts[, "law"]                               # degrau permanente
fit0 &lt;- auto.arima(mortes)
fit1 &lt;- auto.arima(mortes, xreg = cbind(lei = as.numeric(lei)))
fit1
b &lt;- coef(fit1)["lei"]
c(efeito_log = unname(b), variacao_percentual = unname(100 * (exp(b) - 1)))
c(AICc_sem_lei = fit0$aicc, AICc_com_lei = fit1$aicc)
# outros formatos (n = tamanho da serie; t0 = instante do evento)
n &lt;- length(mortes); t0 &lt;- 170
degrau &lt;- as.numeric(seq_len(n) &gt;= t0)     # permanente
pulso  &lt;- as.numeric(seq_len(n) == t0)     # so em t0
rampa  &lt;- pmax(0, seq_len(n) - t0 + 1)     # cresce depois de t0
rbind(degrau = degrau[168:172], pulso = pulso[168:172], rampa = rampa[168:172])</pre>
<p>O que observar: o coeficiente da lei é −0,18 (erro-padrão 0,07), isto é, uma queda de cerca de 17% nas mortes de motoristas, e o AICc melhora quando se inclui a lei (de −197,8 para −201,4). As três variáveis de baixo mostram o formato de cada intervenção ao redor de \( t_0 \). (Análise exploratória: a série foi usada sem outros controles.)</p>
<p>Para contagem, com os dados de vans até dez/1981 (antes da lei):</p>
<pre class="r" data-pacotes="tscount">library(tscount)
van &lt;- Seatbelts[, "VanKilled"]
treino &lt;- window(van, end = c(1981, 12))
fit &lt;- tsglm(as.numeric(treino), model = list(past_obs = 1), link = "log", distr = "poisson")
summary(fit)</pre>
<p>O que observar: o modelo tem a média condicional ligada ao valor anterior (<code>beta_1</code> ≈ 0,23, com IC que exclui 0): mesmo contagens têm dependência serial. A função <code>interv_test</code> avaliaria então o efeito da lei sobre este modelo.</p>

<div class="quiz" data-correta="3">
  <p>Uma campanha de vacinação cuja cobertura aumenta devagar ao longo de meses sugere qual formato de intervenção?</p>
  <ol><li>Pulso</li><li>Degrau</li><li>Rampa</li></ol>
  <div class="explica">O efeito cresce gradualmente com o tempo: rampa. O degrau supõe mudança imediata e permanente, e o pulso, um efeito de um só instante.</div>
</div>

<div class="sintese"><ul>
<li>Intervenção = regressão com erros ARIMA com X descrevendo o evento: degrau (permanente), pulso (pontual), rampa (gradual).</li>
<li>Em log, o coeficiente do degrau vira variação percentual \( 100(e^\beta-1) \).</li>
<li>Para contagens pequenas, use modelos de contagem (<code>tscount::tsglm</code>).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-12',
      titulo: 'Detecção de pontos de mudança (changepoint)',
      fonte: 'https://rpubs.com/josiqueira/1442068',
      html: String.raw`
<p>Na intervenção da seção anterior, sabíamos <i>quando</i> o evento ocorreu. E se não soubermos? O nível da pressão do paciente mudou em algum momento? Quando?</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>ponto de mudança</b> é um instante em que as propriedades da série (média, variância, ou ambas) mudam. O pacote <code>changepoint</code> procura esses instantes minimizando um custo com uma <b>penalidade</b> pelo número de pontos (MBIC, por padrão), e o algoritmo <b>PELT</b> faz isso de modo rápido e exato.</p></div>

<table>
<tr><th>Função</th><th>Detecta mudança em</th></tr>
<tr><td><code>cpt.mean</code></td><td>média (o nível)</td></tr>
<tr><td><code>cpt.var</code></td><td>variância</td></tr>
<tr><td><code>cpt.meanvar</code></td><td>média e variância</td></tr>
</table>
<p>Alternativa: <code>strucchange::breakpoints</code>, que ajusta uma regressão por partes com número de pontos escolhido pelo BIC.</p>

<div class="atencao"><p><b>Três armadilhas.</b> (1) <code>cpt.mean</code> supõe variância <b>igual a 1</b>: se a série não estiver na escala certa, ele acha centenas de pontos de mudança falsos. <b>Padronize</b> com um desvio-padrão robusto antes. (2) O método supõe média constante por trechos: uma série com <b>tendência</b> ou <b>sazonalidade</b> (como AirPassengers) vira uma "escada" de dezenas de pontos. Remova tendência e sazonalidade antes. (3) <b>Autocorrelação</b> positiva forte também gera mudanças espúrias. Como no capítulo inteiro: olhe o gráfico e desconfie de resultados com dezenas de pontos.</p></div>

<h3>Agora em R</h3>
<p>PAM simulada (fictícia): 80 dias em torno de 100 mmHg, 70 dias em torno de 90 e 50 dias em torno de 90 com variabilidade muito maior.</p>
<pre class="r" data-pacotes="changepoint,strucchange">library(changepoint)
set.seed(4)
y &lt;- c(rnorm(80, 100, 4), rnorm(70, 90, 4), rnorm(50, 90, 10))
# 1) sem padronizar: cpt.mean supoe variancia 1
length(cpts(cpt.mean(y, method = "PELT", penalty = "MBIC")))
# 2) padronizando com desvio-padrao robusto do ruido (via diferencas)
dp &lt;- mad(diff(y)) / sqrt(2)
cpts(cpt.mean(y / dp, method = "PELT", penalty = "MBIC"))
cpts(cpt.var(y, method = "PELT", penalty = "MBIC"))        # mudanca de variancia
mv &lt;- cpt.meanvar(y, method = "PELT", penalty = "MBIC")    # media e variancia juntas
cpts(mv)
plot(mv, ylab = "PAM (mmHg)")
# 3) tendencia + sazonalidade: AirPassengers vira "escada"
ap &lt;- as.numeric(AirPassengers)
length(cpts(cpt.mean(ap / (mad(diff(ap)) / sqrt(2)))))
strucchange::breakpoints(y ~ 1)$breakpoints                 # alternativa por BIC</pre>
<p>O que observar: sem padronizar, o método acha 79 "mudanças". Padronizado, encontra a queda de média no dia 81 (verdadeira: 81). <code>cpt.var</code> localiza o aumento de variabilidade (dia 156; verdadeira: 151), e <code>cpt.meanvar</code> acha os dois pontos reais (80 e 150). Em AirPassengers, mesmo padronizado, o <code>cpt.mean</code> aponta 15 pontos, pura consequência da tendência e da sazonalidade.</p>

<div class="quiz" data-correta="1">
  <p>O <code>cpt.mean</code>, aplicado a uma série de pressão arterial não padronizada, devolve centenas de pontos de mudança. A causa mais provável é:</p>
  <ol><li>Ele supõe variância 1: com outra escala, qualquer flutuação "parece" uma mudança de média</li><li>A série tem poucas observações</li><li>O MBIC é pouco penalizador</li></ol>
  <div class="explica">Padronize os dados com um desvio-padrão robusto (por exemplo, MAD das diferenças). Também verifique tendência, sazonalidade e autocorrelação.</div>
</div>

<div class="sintese"><ul>
<li>Pontos de mudança: média, variância ou ambos; PELT com penalidade MBIC.</li>
<li>cpt.mean supõe variância 1: padronize; remova tendência e sazonalidade antes.</li>
<li>Muitos pontos detectados é sinal de violação de premissa, não de descoberta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-13',
      titulo: 'Monitorização ambulatorial: uma série curta de alta frequência',
      fonte: 'https://rpubs.com/josiqueira/1442068',
      html: String.raw`
<p>A pressão arterial varia ao longo do dia: sobe ao acordar, é alta à tarde e cai durante o sono. A <b>monitorização ambulatorial da pressão arterial</b> (MAPA) mede de 15 em 15 minutos durante 24 horas, gerando 96 pontos de uma série de <b>alta frequência e curta duração</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> numa série intradiária, o "ciclo sazonal" é o <b>ritmo circadiano</b> (período de 24 h). A informação clínica está nessa forma: o <b>descenso noturno</b> (diferença entre a pressão da vigília e a do sono, em porcentagem) é um marcador de saúde cardiovascular.</p></div>

<p>Para a pressão arterial média usa-se, a partir de sistólica (PAS ou SYS) e diastólica (PAD ou DIA), a aproximação \( PAM\approx PAD+(PAS-PAD)/3 \). É uma média ponderada pelo tempo em cada fase do ciclo cardíaco (a diástole dura mais), uma simplificação válida em frequências cardíacas normais. Em geral, descenso de 10% a 20% é considerado normal ("dipper"); menos de 10%, atenuado.</p>
<p>Detalhes da leitura: a série é curta (96 pontos), tem autocorrelação forte entre medidas vizinhas e uma forma suave, então um modelo harmônico (seno e cosseno de período 24 h) com erros AR é uma escolha natural, e não um ARIMA genérico. Tendências, testes de mudança e previsão entram quando se acumulam muitos dias.</p>

<h3>Agora em R</h3>
<p>Simulação (dados fictícios): máximo por volta das 15 h, mínimo de madrugada, erro AR(1).</p>
<pre class="r">set.seed(12)
h &lt;- seq(0, 24 - 0.25, by = 0.25)                      # 96 medidas, de 15 em 15 min
ruido &lt;- as.numeric(arima.sim(list(ar = 0.8), n = length(h), sd = 2.5))
pam &lt;- 90 + 11 * cos(2 * pi * (h - 15) / 24) + ruido   # ciclo circadiano + ruido
plot(h, pam, type = "l", xlab = "hora do dia", ylab = "PAM (mmHg)")
vigilia &lt;- mean(pam[h &gt;= 8 &amp; h &lt; 22]); sono &lt;- mean(pam[h &lt; 6])
c(vigilia = vigilia, sono = sono, descenso_pct = 100 * (vigilia - sono) / vigilia)
acf(pam, lag.max = 24, main = "ACF da PAM de 15 em 15 min")</pre>
<p>O que observar: PAM média de cerca de 97 mmHg na vigília e 79 no sono, descenso de 18% (padrão "dipper"). A ACF é alta e decai devagar (ciclo + AR(1)).</p>

<div class="quiz" data-correta="2">
  <p>Na MAPA, qual é o equivalente da "sazonalidade" de uma série mensal?</p>
  <ol><li>A tendência</li><li>O ritmo circadiano de 24 h</li><li>O ruído branco</li></ol>
  <div class="explica">É um padrão que se repete com período fixo: 12 meses numa série mensal, 24 horas numa série de pressão ao longo do dia.</div>
</div>

<div class="sintese"><ul>
<li>MAPA: 96 medidas em 24 h; ciclo circadiano e autocorrelação forte.</li>
<li>Descenso noturno = (vigília − sono)/vigília; 10 a 20% é normal.</li>
<li>PAM ≈ PAD + (PAS − PAD)/3.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-14',
      titulo: 'Estudo de caso: pressão arterial e massa corporal (simulados)',
      fonte: 'https://rpubs.com/josiqueira/1442068',
      html: String.raw`
<p>Um paciente fictício mede, todo dia, a pressão arterial e o peso. Em algum momento começa a emagrecer. A pressão responde? Esta seção junta o capítulo inteiro, com dados <b>simulados</b> (nenhum dado de paciente real).</p>

<div class="ideia"><p><b>Ideia central:</b> três indicadores fisiológicos se influenciam: frequência cardíaca (FC), pressão arterial média (PAM) e massa corporal total (MCT). Mais massa costuma elevar a PAM (maior débito cardíaco, ativação simpática); perder massa a reduz. Uma boa análise segue um roteiro: <b>olhar, testar tendência, buscar mudanças, modelar a relação</b>.</p></div>

<h3>Roteiro</h3>
<ol>
<li>Gráficos e correlações (cuidado: correlação entre séries com tendência é suspeita).</li>
<li>Tendência (Mann-Kendall) para PAM e MCT.</li>
<li>Pontos de mudança na MCT (série padronizada).</li>
<li>Regressão com erros ARIMA: PAM em função da MCT.</li>
</ol>

<h3>Agora em R</h3>
<p>Simulação: MCT estável em 88 kg, perde 5 kg entre os dias 200 e 300 e estabiliza; a diastólica acompanha o peso (0,6 mmHg por kg), com erro AR(1); a pressão de pulso (sistólica menos diastólica) varia pouco.</p>
<pre class="r" data-pacotes="forecast,changepoint">library(forecast)
library(changepoint)
set.seed(2026)
n &lt;- 400
dia &lt;- 1:n
MCT &lt;- 88 - 5 * pmin(pmax((dia - 200) / 100, 0), 1) + rnorm(n, 0, 0.4)
DIA &lt;- 78 + 0.6 * (MCT - 85) + as.numeric(arima.sim(list(ar = 0.5), n, sd = 2))
PP  &lt;- 45 + rnorm(n, 0, 3)
SYS &lt;- DIA + PP
PAM &lt;- DIA + (SYS - DIA) / 3          # formula usual da PAM
op &lt;- par(mfrow = c(2, 1), mar = c(3, 4, 1, 1)); plot.ts(MCT, ylab = "MCT (kg)"); plot.ts(PAM, ylab = "PAM (mmHg)"); par(op)
round(cor(cbind(SYS, DIA, MCT, PAM)), 2)
sapply(list(PAM = PAM, MCT = MCT), function(v) cor(v, dia, method = "kendall"))   # tau de Mann-Kendall
dpm &lt;- mad(diff(MCT)) / sqrt(2)                                                   # dp robusto
cpts(cpt.mean(MCT / dpm, method = "PELT", penalty = "MBIC"))                      # mudancas na MCT
fit &lt;- auto.arima(PAM, xreg = cbind(MCT = MCT), seasonal = FALSE)                 # PAM ~ MCT com erros ARIMA
fit
round(coef(fit)["MCT"] / sqrt(diag(fit$var.coef))["MCT"], 1)                      # estatistica z
coef(lm(PAM ~ MCT))["MCT"]                                                        # MQO, para comparar</pre>
<p>O que observar: a correlação PAM e MCT é de 0,52. Os tau de Kendall são −0,36 (PAM) e −0,64 (MCT): ambos caem. O <code>changepoint</code> acha uma série de mudanças de nível entre os dias 203 e 296, exatamente o trecho de perda de peso (descida em degraus porque a queda é gradual, não instantânea). O modelo com erros AR(1) estima 0,71 mmHg por kg (z = 8,5; o efeito verdadeiro simulado é 0,6), e o MQO dá 0,69. Em dados reais, a causalidade exige mais (ajuste por outras variáveis, desenho).</p>

<div class="atencao"><p><b>Em dados reais:</b> séries de sinais vitais têm falhas, medidas em horários diferentes e outliers. Trate os valores faltantes e confira a regularidade do tempo antes de qualquer método deste capítulo.</p></div>

<div class="quiz" data-correta="3">
  <p>Na simulação, o <code>cpt.mean</code> aponta vários pontos de mudança na MCT entre os dias 203 e 296. Por quê?</p>
  <ol><li>É um erro do método</li><li>A MCT é ruído branco</li><li>A perda de peso é gradual; o método aproxima uma rampa por uma escada de mudanças de nível</li></ol>
  <div class="explica">O <code>changepoint</code> supõe média constante por trechos. Uma queda linear vira vários degraus. Uma regressão por partes (rampa) seria mais fiel.</div>
</div>

<div class="sintese"><ul>
<li>Roteiro: gráfico, tendência, mudanças, modelagem com erros ARIMA.</li>
<li>PAM ≈ PAD + (PAS − PAD)/3; PAM e MCT se relacionam positivamente.</li>
<li>A regressão com erros ARIMA recupera o efeito e dá erros-padrão confiáveis.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-15',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Tente cada um antes de abrir a dica. Os primeiros são conceituais e de cálculo; os últimos usam o R.</p>

<div class="exercicio" data-nivel="facil">
<p>Classifique como estacionária ou não: (a) resíduos de um bom ajuste; (b) número mensal de casos de gripe ao longo de 10 anos, com picos todo inverno; (c) saldo acumulado de uma aposta justa.</p>
<details class="solucao"><summary>Solução</summary>
<p>(a) Estacionária (ruído branco). (b) Não: a média varia sazonalmente (a sazonalidade precisa ser removida ou modelada). (c) Não: é um passeio aleatório, com variância crescente.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Um AR(1) tem \( \phi=0{,}6 \). Quais as autocorrelações teóricas nas defasagens 1, 2 e 3? Qual o aspecto da PACF?</p>
<details class="solucao"><summary>Solução</summary>
<p>\( \rho_k=0{,}6^k \): 0,6; 0,36; 0,216. A PACF tem uma única barra (0,6) na defasagem 1, e zero nas demais.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Interprete o modelo \( \text{ARIMA}(1,1,0)(0,1,1)_{12} \) e diga quantas observações se perdem com as diferenciações em uma série mensal.</p>
<details class="solucao"><summary>Solução</summary>
<p>AR(1) sobre a série diferenciada uma vez (d = 1), com diferença sazonal (D = 1, período 12) e um termo MA sazonal. Perdem-se 1 + 12 = 13 observações.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Num modelo de intervenção para log(mortes), o coeficiente do degrau é −0,25. Qual a variação percentual? E se o coeficiente fosse +0,25?</p>
<details class="solucao"><summary>Solução</summary>
<p>\( 100(e^{-0{,}25}-1)=100(0{,}7788-1)=-22{,}1\% \). Com +0,25: \( 100(e^{0{,}25}-1)=+28{,}4\% \). A assimetria vem da exponencial.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Um pesquisador compara a média de uma série de 60 pontos antes e depois de uma intervenção com um t-teste e encontra p = 0,001. Explique por que isso pode ser enganoso e o que ele deveria fazer.</p>
<details class="solucao"><summary>Solução</summary>
<p>Com autocorrelação positiva o erro-padrão é subestimado, e o p, pequeno demais (simulamos acima: 40% de falsos positivos). Deveria modelar o erro (regressão com erros ARIMA e variável de degrau), checar tendência prévia e testar os resíduos com Ljung-Box.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Por que um valor p pequeno no Ljung-Box dos resíduos é "má notícia", ao contrário do que ocorre em testes de efeito?</p>
<details class="solucao"><summary>Solução</summary>
<p>A hipótese nula do teste é "resíduos são ruído branco" (o que desejamos). Rejeitá-la significa que sobrou autocorrelação: o modelo está incompleto.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>(R)</b> Simule um AR(1) com \( \phi=0{,}6 \) e 500 pontos. Estime \( \phi \) com <code>arima</code>, verifique se o IC 95% contém 0,6 e rode o Ljung-Box dos resíduos.</p>
<details class="solucao"><summary>Solução</summary>
<p>Ajusta-se <code>arima(x, order = c(1,0,0))</code> e usa-se \( \hat\phi\pm1{,}96\,EP \). O Ljung-Box dos resíduos deve dar p alto (modelo correto, resíduos brancos), com <code>fitdf = 1</code>.</p>
<pre class="r">set.seed(7)
x &lt;- arima.sim(list(ar = 0.6), n = 500)
fit &lt;- arima(x, order = c(1, 0, 0))
phi &lt;- coef(fit)["ar1"]; ep &lt;- sqrt(fit$var.coef["ar1", "ar1"])
c(phi = unname(phi), inferior = unname(phi - 1.96 * ep), superior = unname(phi + 1.96 * ep))
Box.test(residuals(fit), lag = 10, type = "Ljung-Box", fitdf = 1)$p.value</pre>
<p><b>Resposta:</b> \( \hat\phi \) perto de 0,6, IC que contém 0,6 e p do Ljung-Box alto (resíduos brancos). Veja a saída para os valores exatos.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Com <code>ldeaths</code> (mortes mensais por doenças pulmonares no Reino Unido, 1974 a 1979), separe os últimos 12 meses para teste e compare o ingênuo sazonal, o ETS e o <code>auto.arima</code> pelo RMSE.</p>
<details class="solucao"><summary>Solução</summary>
<p>Treina-se com 1974 a 1978 (60 meses), prevê-se 1979 e compara-se com o observado. A série é curta; o resultado é instável, e por isso reportar uma única divisão é frágil.</p>
<pre class="r" data-pacotes="forecast">library(forecast)
treino &lt;- window(ldeaths, end = c(1978, 12))
teste  &lt;- window(ldeaths, start = c(1979, 1))
rmse &lt;- function(f) sqrt(mean((teste - f$mean)^2))
round(c(sazonal_ingenuo = rmse(snaive(treino, h = 12)),
        ETS = rmse(forecast(ets(treino), h = 12)),
        auto_arima = rmse(forecast(auto.arima(treino), h = 12))), 0)</pre>
<p><b>Resposta:</b> três RMSEs; use-os para decidir, e lembre-se de que a amostra de teste é de apenas 12 pontos.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Simule uma série com média 50 por 100 pontos e depois 58 por 100 pontos (desvio 5). Aplique <code>cpt.mean</code> sem e com padronização pelo desvio-padrão robusto. Quantos pontos de mudança cada versão encontra?</p>
<details class="solucao"><summary>Solução</summary>
<p>Sem padronizar, <code>cpt.mean</code> trata o desvio como 1 e encontra muitíssimos pontos; padronizando, encontra apenas um perto de 100.</p>
<pre class="r" data-pacotes="changepoint">library(changepoint)
set.seed(11)
y &lt;- c(rnorm(100, 50, 5), rnorm(100, 58, 5))
length(cpts(cpt.mean(y, method = "PELT", penalty = "MBIC")))
dp &lt;- mad(diff(y)) / sqrt(2)
cpts(cpt.mean(y / dp, method = "PELT", penalty = "MBIC"))</pre>
<p><b>Resposta:</b> dezenas de pontos sem padronizar e um ponto perto de 100 com a padronização.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Com <code>AirPassengers</code>, compare o modelo "airline" nos dados originais e no log. O que acontece com os resíduos e a variância?</p>
<details class="solucao"><summary>Solução</summary>
<p>Nos dados originais a variância dos resíduos cresce com o nível, e as previsões são pouco confiáveis. No log, ela se estabiliza. Compare os gráficos dos resíduos e o Ljung-Box.</p>
<pre class="r" data-pacotes="forecast">library(forecast)
f_orig &lt;- Arima(AirPassengers, order = c(0, 1, 1), seasonal = c(0, 1, 1))
f_log  &lt;- Arima(log(AirPassengers), order = c(0, 1, 1), seasonal = c(0, 1, 1))
op &lt;- par(mfrow = c(2, 1), mar = c(3, 4, 2, 1))
plot(residuals(f_orig), main = "residuos: dados originais", ylab = "")
plot(residuals(f_log),  main = "residuos: log", ylab = "")
par(op)
Box.test(residuals(f_orig), lag = 24, type = "Ljung-Box", fitdf = 2)$p.value
Box.test(residuals(f_log),  lag = 24, type = "Ljung-Box", fitdf = 2)$p.value</pre>
<p><b>Resposta:</b> nos dados originais, os resíduos oscilam mais nos anos finais e o Ljung-Box rejeita ruído branco (p ≈ 0,003); no log, a amplitude é uniforme e o teste não rejeita (p ≈ 0,23).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '4-16',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206903',
      html: String.raw`
<p>Tudo do capítulo 4 numa página.</p>
<table>
<tr><th>Conceito</th><th>Ideia / fórmula</th><th>R</th></tr>
<tr><td>Série temporal</td><td>valores equiespaçados com dependência serial; ≥ ~50 pontos</td><td><code>ts</code>, <code>frequency</code>, <code>window</code></td></tr>
<tr><td>Decomposição</td><td>\( T+S+R \) (aditivo) ou \( T\times S\times R \) (log → aditivo)</td><td><code>decompose</code>, <code>stl</code></td></tr>
<tr><td>Estacionariedade</td><td>média e variância constantes; ruído branco sim, passeio aleatório não</td><td><code>diff</code>, <code>log</code></td></tr>
<tr><td>ACF / PACF</td><td>AR(1): \( \rho_k=\phi^k \); AR: PACF corta; MA: ACF corta</td><td><code>acf</code>, <code>pacf</code></td></tr>
<tr><td>Ljung-Box</td><td>H₀: ruído branco; nos resíduos, p alto é bom</td><td><code>Box.test(type="Ljung-Box", fitdf=)</code></td></tr>
<tr><td>Tendência</td><td>Mann-Kendall (τ), Cox-Stuart, inclinação de Sen</td><td><code>cor.test(method="kendall")</code></td></tr>
<tr><td>ARIMA / SARIMA</td><td>\( (p,d,q)(P,D,Q)_s \); "airline" (0,1,1)(0,1,1)₁₂</td><td><code>Arima</code>, <code>auto.arima</code></td></tr>
<tr><td>Box-Jenkins</td><td>identificar → estimar → diagnosticar → prever; parcimônia (AIC/BIC)</td><td><code>checkresiduals</code></td></tr>
<tr><td>Previsão</td><td>ponto + IC que alarga; validar fora da amostra (RMSE, MAPE)</td><td><code>forecast</code>, <code>snaive</code>, <code>ets</code></td></tr>
<tr><td>Regressão com erros ARIMA</td><td>\( Y_t=\beta X_t+\eta_t \), \( \eta_t \) ARIMA; CCF após pré-branqueamento</td><td><code>Arima(xreg=)</code>, <code>ccf</code></td></tr>
<tr><td>Intervenção</td><td>degrau (permanente), pulso (pontual), rampa (gradual); \( 100(e^\beta-1) \) em log</td><td><code>auto.arima(xreg=)</code>, <code>tscount::tsglm</code></td></tr>
<tr><td>Pontos de mudança</td><td>PELT + MBIC; padronizar; sem tendência nem sazonalidade</td><td><code>cpt.mean</code>, <code>cpt.var</code>, <code>cpt.meanvar</code>, <code>strucchange::breakpoints</code></td></tr>
<tr><td>MAPA / PAM</td><td>PAM ≈ PAD + (PAS − PAD)/3; descenso noturno</td><td>—</td></tr>
</table>

<div class="ideia"><p><b>As 3 perguntas diante de uma série temporal:</b></p>
<ol><li>Há <b>tendência, sazonalidade ou variância crescente</b> a tratar (log, diferenças)?</li>
<li>Os <b>resíduos</b> do modelo são ruído branco (ACF, Ljung-Box)?</li>
<li>A conclusão considera a <b>autocorrelação</b> (erros-padrão e p-valores confiáveis) e foi validada <b>fora da amostra</b>?</li></ol></div>
`,
    },
  ],
});
