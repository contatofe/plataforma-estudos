registrarCapitulo('estatistica', {
  n: 3,
  titulo: 'Medidas de risco: risco relativo e razão de chances',
  objetivos: [
    'Distinguir risco, chance (odds) e prevalência, e montar a tabela 2×2 de exposição × desfecho',
    'Calcular e interpretar diferença de riscos, risco relativo (RR) e razão de chances (OR)',
    'Saber quando o OR aproxima o RR e quando ele exagera',
    'Traduzir efeitos relativos em absolutos: NNT e NNH',
    'Calcular intervalos de confiança na escala logarítmica e usar epiR::epi.2by2',
    'Explicar por que o estudo caso-controle só estima razão de chances',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '3-1',
      titulo: 'Risco, risco absoluto e a tabela de exposição × desfecho',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Fumantes têm mais doença pulmonar do que não fumantes. Mas "mais" quanto? Para responder, precisamos primeiro de um número que diga <b>quão provável é o desfecho</b> em cada grupo.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>risco</b> (ou <b>incidência acumulada</b>) é a probabilidade de uma pessoa, inicialmente livre do desfecho, desenvolvê-lo num período de acompanhamento. O <b>risco absoluto</b> é esse número em si, em cada grupo.</p></div>
<div class="formula">\[ \text{risco}=\frac{\text{casos novos no período}}{\text{pessoas em risco no início}} \]</div>

<h3>A tabela 2×2 da epidemiologia</h3>
<p>Aqui as linhas são a <b>exposição</b> (fator de risco, tratamento…) e as colunas, o <b>desfecho</b> (doença, óbito, cura…). Atenção: é outra tabela que a do capítulo anterior, que cruzava teste × doença. Convenção do capítulo:</p>
<table>
<tr><th></th><th>Desfecho +</th><th>Desfecho −</th><th>Total</th></tr>
<tr><th>Exposto</th><td><b>a</b></td><td><b>b</b></td><td>a + b</td></tr>
<tr><th>Não exposto</th><td><b>c</b></td><td><b>d</b></td><td>c + d</td></tr>
</table>
<p>Risco nos expostos: \( R_1=a/(a+b) \). Risco nos não expostos (<b>risco basal</b>): \( R_0=c/(c+d) \).</p>

<div class="exemplo"><h4>Coorte de tabagismo e doença pulmonar (dados fictícios)</h4>
<p>Acompanham-se por 10 anos 1000 fumantes e 2000 não fumantes. A doença surge em 80 fumantes e em 40 não fumantes.</p>
<table>
<tr><th></th><th>Doença +</th><th>Doença −</th><th>Total</th></tr>
<tr><th>Fumantes</th><td>80</td><td>920</td><td>1000</td></tr>
<tr><th>Não fumantes</th><td>40</td><td>1960</td><td>2000</td></tr>
</table>
<p>\( R_1=80/1000=8\% \) e \( R_0=40/2000=2\% \). Estes são os riscos absolutos em 10 anos.</p></div>

<div class="atencao"><p><b>Não confunda:</b> <b>risco</b>/<b>incidência</b> conta casos <i>novos</i> em quem estava livre da doença (exige acompanhamento no tempo). <b>Prevalência</b> conta casos <i>existentes</i> (novos e antigos) num instante, e se obtém numa fotografia (estudo transversal). E <b>chance</b> (odds) é outra coisa, que veremos adiante.</p></div>

<h3>Agora em R</h3>
<pre class="r">a &lt;- 80; b &lt;- 920; c &lt;- 40; d &lt;- 1960      # fumantes: a, b; nao fumantes: c, d
tab &lt;- matrix(c(a, b, c, d), nrow = 2, byrow = TRUE,
              dimnames = list(Exposicao = c("fumante", "nao fumante"), Desfecho = c("doente", "sadio")))
addmargins(tab)
r_exp  &lt;- a / (a + b)     # risco nos expostos
r_nexp &lt;- c / (c + d)     # risco nos nao expostos (risco basal)
c(risco_expostos = r_exp, risco_nao_expostos = r_nexp)</pre>
<p>O que observar: 0,08 e 0,02, os dois riscos absolutos. Cada linha foi dividida pelo seu <i>próprio</i> total.</p>

<div class="quiz" data-correta="2">
  <p>Em um grupo de 500 pessoas livres de uma doença, 30 adoecem em 5 anos. O risco em 5 anos é:</p>
  <ol><li>30 por 470</li><li>30 por 500, isto é, 6%</li><li>6 por mil pessoas por dia</li></ol>
  <div class="explica">O risco usa como denominador as pessoas em risco no início (500), e não as que continuam sadias no final.</div>
</div>

<div class="sintese"><ul>
<li>Risco = casos novos / pessoas em risco no início; risco absoluto é o risco em cada grupo.</li>
<li>Tabela: linhas = exposição, colunas = desfecho; \( R_1=a/(a+b) \), \( R_0=c/(c+d) \).</li>
<li>Risco (incidência) ≠ prevalência ≠ chance.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-2',
      titulo: 'Diferença de riscos e risco relativo',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Fumantes têm risco de 8%; não fumantes, de 2%. Para resumir a comparação, há duas contas naturais: subtrair ou dividir.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>diferença de riscos</b> (DR, ou risco atribuível) é uma medida <i>absoluta</i>: quantos casos a mais por pessoa expostas. O <b>risco relativo</b> (RR, ou razão de riscos) é uma medida <i>relativa</i>: quantas vezes o risco é maior.</p></div>
<div class="formula">\[ DR=R_1-R_0\qquad\qquad RR=\frac{R_1}{R_0} \]</div>

<figure class="diagrama">
<svg viewBox="0 0 420 170" width="420" style="max-width:100%">
  <line x1="60" y1="140" x2="400" y2="140" style="stroke:currentColor"/>
  <line x1="60" y1="20" x2="60" y2="140" style="stroke:currentColor"/>
  <rect x="110" y="44" width="80" height="96" style="fill:var(--c2)"/>
  <rect x="250" y="116" width="80" height="24" style="fill:var(--c1)"/>
  <text x="150" y="38" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">8%</text>
  <text x="290" y="110" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">2%</text>
  <text x="150" y="158" text-anchor="middle" style="fill:currentColor;font-size:12px">fumantes</text>
  <text x="290" y="158" text-anchor="middle" style="fill:currentColor;font-size:12px">não fumantes</text>
  <line x1="340" y1="44" x2="340" y2="116" style="stroke:var(--muted);stroke-dasharray:4 3"/>
  <text x="350" y="84" style="fill:var(--muted);font-size:11px">DR = 6 pontos</text>
  <text x="350" y="98" style="fill:var(--muted);font-size:11px">RR = 4</text>
  <text x="14" y="82" style="fill:currentColor;font-size:11px" transform="rotate(-90 14 82)">risco em 10 anos</text>
</svg>
<figcaption>Os mesmos dois riscos contam duas histórias: o risco é 4 vezes maior (relativo) e há 6 casos a mais a cada 100 fumantes (absoluto).</figcaption>
</figure>

<h3>Como ler</h3>
<table>
<tr><th>Medida</th><th>Valor nulo</th><th>Leitura</th></tr>
<tr><td>DR</td><td>0</td><td>DR &gt; 0: exposição aumenta o risco; DR &lt; 0: protege. Exemplo: 0,06 = 6 casos extras por 100 expostos.</td></tr>
<tr><td>RR</td><td>1</td><td>RR &gt; 1: risco aumentado; RR &lt; 1: protetor. RR = 4: o risco é 4 vezes o dos não expostos (aumento de 300%). RR = 0,75: redução de 25%.</td></tr>
</table>
<p>O RR é intuitivo e muito usado em coortes e ensaios clínicos, mas <b>esconde o risco basal</b>: RR = 4 pode significar de 0,0001% para 0,0004% (irrelevante) ou de 20% para 80% (dramático). Já a DR carrega a escala. Por isso, <b>reporte as duas</b>.</p>
<p>Outras medidas derivadas: a <b>fração atribuível nos expostos</b> \( (R_1-R_0)/R_1=1-1/RR=75\% \): dos casos entre fumantes, 75% se devem ao fumo (se a associação for causal e não houver confundimento).</p>

<h3>Agora em R</h3>
<pre class="r">a &lt;- 80; b &lt;- 920; c &lt;- 40; d &lt;- 1960
r_exp  &lt;- a / (a + b)
r_nexp &lt;- c / (c + d)
c(diferenca_de_riscos = r_exp - r_nexp, risco_relativo = r_exp / r_nexp)
1 - 1 / (r_exp / r_nexp)      # fracao atribuivel nos expostos</pre>
<p>O que observar: DR = 0,06 (6 pontos percentuais), RR = 4,00 e fração atribuível de 75%.</p>

<div class="quiz" data-correta="3">
  <p>O risco de um evento é 0,5% sem tratamento e 0,25% com tratamento. A afirmação correta é:</p>
  <ol><li>RR = 2</li><li>A redução absoluta é 50 pontos percentuais</li><li>RR = 0,5 e a redução absoluta é de 0,25 ponto percentual</li></ol>
  <div class="explica">RR = 0,25/0,5 = 0,5 (redução relativa de 50%), mas a redução absoluta é só 0,5 − 0,25 = 0,25 ponto percentual. O mesmo efeito soa enorme ou pequeno conforme a medida.</div>
</div>

<div class="sintese"><ul>
<li>DR = R₁ − R₀ (absoluta, nulo 0); RR = R₁/R₀ (relativa, nulo 1).</li>
<li>O RR sozinho esconde o risco basal; reporte RR e DR.</li>
<li>Fração atribuível nos expostos = 1 − 1/RR (sob causalidade).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-3',
      titulo: 'Chance (odds) e razão de chances',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Apostadores falam "3 para 1" (chance), e não "75%" (probabilidade). São a mesma informação em escalas diferentes. Em epidemiologia a escala de chances é a que dá a razão mais conveniente matematicamente.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>chance</b> (<i>odds</i>) é a razão entre a probabilidade de o evento ocorrer e a de não ocorrer. A <b>razão de chances</b> (<i>odds ratio</i>, OR) é a razão entre as chances de dois grupos.</p></div>
<div class="formula">\[ \text{chance}=\frac{p}{1-p},\quad p=\frac{\text{chance}}{1+\text{chance}},\qquad OR=\frac{a/b}{c/d}=\frac{a\,d}{b\,c} \]</div>
<p>No exemplo: chance nos fumantes \( 80/920=0{,}087 \); nos não fumantes \( 40/1960=0{,}0204 \). \( OR=0{,}087/0{,}0204\approx4{,}26 \), igual ao <b>produto cruzado</b> \( ad/(bc)=80\cdot1960/(920\cdot40)=4{,}26 \).</p>

<h3>Propriedades</h3>
<ul>
<li>OR = 1: nenhuma associação; OR &gt; 1: a chance é maior nos expostos; OR &lt; 1: menor.</li>
<li><b>Simetria:</b> o OR da exposição dado o desfecho é <i>o mesmo</i> OR do desfecho dado a exposição: \( \frac{a/c}{b/d}=\frac{ad}{bc} \). O RR não tem essa propriedade. Veremos que ela é o que permite estudos caso-controle.</li>
<li>O OR não é um "risco": "OR = 4,26" <b>não</b> quer dizer "o risco é 4,26 vezes maior" (a menos que o desfecho seja raro; seção seguinte). Na coorte, RR = 4,00 e OR = 4,26: o OR é sempre mais afastado de 1 que o RR.</li>
<li>É o parâmetro natural da regressão logística: \( \ln(OR) \) é o coeficiente (cap. 9 do curso).</li>
</ul>
<p>Conversões úteis: probabilidade 0,5 ↔ chance 1; 0,75 ↔ 3; 0,10 ↔ 0,111; 0,90 ↔ 9.</p>

<h3>Agora em R</h3>
<pre class="r">a &lt;- 80; b &lt;- 920; c &lt;- 40; d &lt;- 1960
odds_exp  &lt;- a / b           # chance nos expostos
odds_nexp &lt;- c / d           # chance nos nao expostos
c(chance_exp = odds_exp, chance_nexp = odds_nexp, razao_de_chances = odds_exp / odds_nexp)
(a * d) / (b * c)            # o mesmo OR pelo produto cruzado
# simetria: o OR "ao contrario" (chance de exposicao entre doentes vs sadios) e o mesmo
(a / c) / (b / d)</pre>
<p>O que observar: OR = 4,26 nas três contas. O RR do mesmo estudo, 4,00, é menor.</p>

<div class="quiz" data-correta="1">
  <p>Qual é a chance (odds) correspondente a uma probabilidade de 20%?</p>
  <ol><li>0,25</li><li>0,20</li><li>0,80</li></ol>
  <div class="explica">chance = 0,2/0,8 = 0,25, ou seja, 1 para 4. Chance e probabilidade só são quase iguais quando a probabilidade é pequena.</div>
</div>

<div class="sintese"><ul>
<li>Chance = p/(1 − p). OR = (a/b)/(c/d) = ad/(bc); valor nulo 1.</li>
<li>O OR é simétrico em exposição e desfecho; o RR não é.</li>
<li>OR ≠ RR: o OR exagera quando o desfecho é comum.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-4',
      titulo: 'Quando o OR aproxima o RR',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Um estudo reporta "OR = 2,0" e a manchete diz "risco dobrado". Está certo? Depende de quão comum é o desfecho.</p>

<div class="ideia"><p><b>Ideia central:</b> quando o desfecho é <b>raro</b> (risco menor que cerca de 10%), \( b\approx a+b \) e \( d\approx c+d \), e portanto \( OR\approx RR \). Quando o desfecho é comum, o OR <b>superestima</b> o RR (se &gt; 1) ou o subestima (se &lt; 1): fica sempre mais longe de 1.</p></div>

<p>Dado um OR e o risco basal \( R_0 \) (risco nos não expostos), o RR correspondente é exatamente:</p>
<div class="formula">\[ RR=\frac{OR}{1-R_0+R_0\cdot OR} \]</div>
<p>Se \( R_0\to0 \), o denominador vai a 1 e \( RR\to OR \). Explore no gráfico: o eixo x é o OR e a curva é o RR correspondente; a diagonal é "RR = OR". Aumente o risco basal e veja a curva se afastar da diagonal.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["x/(1-p+p*x)","x"],"params":{"p":[0.01,0.8,0.01,0.2]},"x":[0.2,8],"y":[0,8],"rotulos":["RR correspondente","RR = OR"],"xl":"OR","yl":"RR","titulo":"RR em função do OR, para um risco basal p"}'></div>

<div class="exemplo"><h4>OR = 2 em diferentes cenários</h4>
<table>
<tr><th>Risco basal \( R_0 \)</th><th>RR correspondente</th><th>Leitura</th></tr>
<tr><td>1%</td><td>1,98</td><td>OR ≈ RR (desfecho raro)</td></tr>
<tr><td>10%</td><td>1,82</td><td>OR já exagera um pouco</td></tr>
<tr><td>20%</td><td>1,67</td><td>OR claramente maior que RR</td></tr>
<tr><td>40%</td><td>1,43</td><td>"risco dobrado" seria um erro grosseiro</td></tr>
</table></div>

<div class="atencao"><p><b>Pegadinha:</b> o OR é mais extremo que o RR e a diferença cresce com a frequência do desfecho. Em estudos transversais ou de coorte com desfecho comum (por exemplo, 40% de cura), reportar OR e interpretá-lo como RR leva a conclusões infladas. Quando o desenho permite estimar o RR diretamente (coorte, ensaio), prefira o RR.</p></div>

<h3>Agora em R</h3>
<pre class="r">rr_de_or &lt;- function(or, p0) or / (1 - p0 + p0 * or)   # RR dado OR e risco basal p0
p0 &lt;- c(0.01, 0.05, 0.10, 0.20, 0.40)
round(data.frame(risco_basal = p0, OR = 2, RR = rr_de_or(2, p0)), 3)
curve(rr_de_or(2, x), 0.001, 0.9, xlab = "risco basal (nao expostos)",
      ylab = "RR correspondente a OR = 2", ylim = c(1, 2))
abline(h = 2, lty = 2)    # a linha tracejada e o OR</pre>
<p>O que observar: com risco basal de 1% o RR é 1,98, praticamente o OR; com 40% cai para 1,43. A curva afasta-se da linha tracejada quando o desfecho deixa de ser raro.</p>

<div class="quiz" data-correta="2">
  <p>Um estudo de coorte com desfecho de frequência de 30% no grupo-controle encontra OR = 3. O RR correspondente é:</p>
  <ol><li>3</li><li>menor que 3 (cerca de 1,9)</li><li>maior que 3</li></ol>
  <div class="explica">RR = 3/(1 − 0,3 + 0,3·3) = 3/1,6 ≈ 1,88. Com desfecho comum, o OR exagera o RR.</div>
</div>

<div class="sintese"><ul>
<li>Desfecho raro (&lt; 10%): OR ≈ RR. Desfecho comum: o OR exagera.</li>
<li>\( RR=OR/(1-R_0+R_0\,OR) \) converte exatamente, se o risco basal for conhecido.</li>
<li>Quando o desenho permite, prefira o RR.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-5',
      titulo: 'Efeito relativo × absoluto: NNT e NNH',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Duas notícias: "o remédio A reduz o risco de infarto em 50%" e "o remédio B reduz em 25%". Qual vale mais a pena? Sem o risco basal, não dá para dizer.</p>

<div class="ideia"><p><b>Ideia central:</b> medidas relativas (RR, RRR) não dizem quantas pessoas se beneficiam. O <b>número necessário para tratar</b> (NNT) converte o efeito absoluto em algo concreto: quantos pacientes é preciso tratar para evitar <i>um</i> desfecho.</p></div>
<div class="formula">\[ RAR=R_0-R_1,\quad RRR=\frac{RAR}{R_0}=1-RR,\quad NNT=\frac{1}{RAR} \]</div>
<p>\( RAR \) é a redução absoluta de risco; \( RRR \), a redução relativa. Quando a exposição <i>aumenta</i> o risco (efeito adverso), usa-se o <b>número necessário para causar dano</b>, \( NNH=1/DR \). Arredonda-se NNT para cima. NNT pequeno = tratamento muito eficaz; NNT grande = pouco impacto por paciente.</p>

<div class="exemplo"><h4>Mesma redução relativa, benefícios bem diferentes</h4>
<table>
<tr><th>População</th><th>Risco controle</th><th>Risco tratado</th><th>RRR</th><th>RAR</th><th>NNT</th></tr>
<tr><td>Alto risco</td><td>20%</td><td>15%</td><td>25%</td><td>5 pontos</td><td>20</td></tr>
<tr><td>Baixo risco</td><td>2%</td><td>1,5%</td><td>25%</td><td>0,5 ponto</td><td>200</td></tr>
</table>
<p>A droga é a mesma e o efeito relativo também (RR = 0,75), mas no grupo de alto risco tratam-se 20 pessoas para evitar 1 evento; no de baixo risco, 200. Com efeitos colaterais, o balanço benefício/dano pode inverter. Na coorte do fumo: DR = 6 pontos, \( NNH=1/0{,}06\approx17 \): a cada 17 pessoas expostas por 10 anos, um caso extra.</p></div>

<div class="atencao"><p><b>Cuidados:</b> o NNT depende do <i>período</i> de acompanhamento e da <i>população</i> (risco basal); não é uma propriedade só do tratamento. Se o IC da redução absoluta inclui 0, o do NNT é incomum (passa por infinito). E não se calcula NNT a partir de OR sem converter para risco.</p></div>

<h3>Agora em R</h3>
<pre class="r">r_c &lt;- 0.20; r_t &lt;- 0.15                  # risco no controle e no tratado
RAR &lt;- r_c - r_t
c(RAR = RAR, RR = r_t / r_c, RRR = RAR / r_c, NNT = 1 / RAR)
r_c2 &lt;- 0.02; r_t2 &lt;- 0.015               # mesma reducao relativa, risco basal baixo
c(RAR = r_c2 - r_t2, RRR = (r_c2 - r_t2) / r_c2, NNT = 1 / (r_c2 - r_t2))
1 / (0.08 - 0.02)                         # NNH da coorte do fumo</pre>
<p>O que observar: RRR é 25% nos dois cenários, mas o NNT salta de 20 para 200. Na última linha, 16,7, arredonda-se para 17.</p>

<div class="quiz" data-correta="3">
  <p>Um tratamento reduz o risco de 4% para 3%. O NNT é:</p>
  <ol><li>4</li><li>25%</li><li>100</li></ol>
  <div class="explica">RAR = 4% − 3% = 1 ponto percentual = 0,01, e NNT = 1/0,01 = 100. A redução relativa (25%) parece grande, mas é preciso tratar 100 pessoas para evitar 1 evento.</div>
</div>

<div class="sintese"><ul>
<li>RAR = R₀ − R₁; RRR = 1 − RR; NNT = 1/RAR (NNH = 1/DR para dano).</li>
<li>Mesmo RR, risco basal diferente: NNT muito diferente.</li>
<li>Sempre acompanhar o efeito relativo do absoluto (e do período).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-6',
      titulo: 'Intervalos de confiança: por que usar o logaritmo',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>RR = 4,00 saiu de uma amostra. Qual o intervalo plausível para o RR verdadeiro? Razões vivem de 0 a infinito e a distribuição amostral é assimétrica. A solução é trabalhar na escala logarítmica.</p>

<div class="ideia"><p><b>Ideia central:</b> \( \ln(RR) \) e \( \ln(OR) \) têm distribuição amostral aproximadamente normal e simétrica. Construímos o intervalo em \( \ln \) e voltamos com \( \exp \). Resultado: o IC é <b>assimétrico</b> na escala original e <b>simétrico</b> na escala log.</p></div>

<p>Erros-padrão (aproximação de Wald; fórmulas de "delta"):</p>
<div class="formula">\[ EP[\ln RR]=\sqrt{\frac1a-\frac1{a+b}+\frac1c-\frac1{c+d}}\qquad EP[\ln OR]=\sqrt{\frac1a+\frac1b+\frac1c+\frac1d} \]</div>
<div class="formula">\[ IC_{95\%}=\exp\!\big(\ln\hat\theta\pm1{,}96\cdot EP\big),\qquad z=\frac{\ln\hat\theta}{EP}\ \text{(teste de }H_0:\theta=1) \]</div>

<div class="exemplo"><h4>Coorte do fumo</h4>
<p>\( EP[\ln RR]=\sqrt{1/80-1/1000+1/40-1/2000}\approx0{,}190 \), então o IC 95% do RR é \( 4\cdot e^{\pm1{,}96\cdot0{,}190}=[2{,}76;\,5{,}80] \). Para o OR: \( EP[\ln OR]=\sqrt{1/80+1/920+1/40+1/1960}\approx0{,}198 \), IC = [2,89; 6,28]. Nenhum contém 1, então a associação é significativa; \( z=\ln4/0{,}190\approx7{,}3 \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 520 130" width="520" style="max-width:100%">
  <line x1="60" y1="100" x2="460" y2="100" style="stroke:currentColor"/>
  <line x1="60" y1="94" x2="60" y2="106" style="stroke:currentColor"/><text x="60" y="120" text-anchor="middle" style="fill:currentColor;font-size:11px">1</text>
  <line x1="193" y1="94" x2="193" y2="106" style="stroke:currentColor"/><text x="193" y="120" text-anchor="middle" style="fill:currentColor;font-size:11px">2</text>
  <line x1="327" y1="94" x2="327" y2="106" style="stroke:currentColor"/><text x="327" y="120" text-anchor="middle" style="fill:currentColor;font-size:11px">4</text>
  <line x1="460" y1="94" x2="460" y2="106" style="stroke:currentColor"/><text x="460" y="120" text-anchor="middle" style="fill:currentColor;font-size:11px">8</text>
  <line x1="60" y1="20" x2="60" y2="100" style="stroke:var(--erro,red);stroke-dasharray:4 3"/>
  <text x="66" y="24" style="fill:var(--muted);font-size:11px">valor nulo</text>
  <line x1="255" y1="45" x2="398" y2="45" style="stroke:var(--c2);stroke-width:3"/><circle cx="327" cy="45" r="5" style="fill:var(--c2)"/>
  <text x="410" y="49" style="fill:currentColor;font-size:11px">RR 4,00 (2,76 a 5,80)</text>
  <line x1="264" y1="72" x2="413" y2="72" style="stroke:var(--c1);stroke-width:3"/><circle cx="339" cy="72" r="5" style="fill:var(--c1)"/>
  <text x="418" y="76" style="fill:currentColor;font-size:11px">OR 4,26</text>
</svg>
<figcaption>Eixo logarítmico: 2, 4 e 8 ficam igualmente espaçados, e o IC do RR fica simétrico em torno de 4. Na escala original, ele seria assimétrico.</figcaption>
</figure>

<div class="atencao"><p><b>Duas leituras importantes:</b> (1) o valor nulo é <b>1</b>, e não 0; um IC que contém 1 indica ausência de evidência de associação. (2) Com contagens pequenas (alguma célula &lt; 5), a aproximação de Wald é ruim; use métodos exatos ou mid-p (o <code>epiR</code> traz opções).</p></div>

<h3>Agora em R</h3>
<pre class="r">a &lt;- 80; b &lt;- 920; c &lt;- 40; d &lt;- 1960
rr &lt;- (a / (a + b)) / (c / (c + d))
ep_ln_rr &lt;- sqrt(1/a - 1/(a + b) + 1/c - 1/(c + d))
or &lt;- (a * d) / (b * c)
ep_ln_or &lt;- sqrt(1/a + 1/b + 1/c + 1/d)
z &lt;- qnorm(0.975)
ic &lt;- function(est, ep) exp(log(est) + c(-1, 1) * z * ep)   # intervalo na escala log, volta com exp
round(rbind(RR = c(est = rr, ic(rr, ep_ln_rr)), OR = c(est = or, ic(or, ep_ln_or))), 3)
2 * pnorm(-abs(log(rr) / ep_ln_rr))     # p bilateral do teste de Wald para RR = 1</pre>
<p>O que observar: RR 4,00 (2,76 a 5,80) e OR 4,26 (2,89 a 6,28). O p é minúsculo (da ordem de \( 10^{-13} \)). Repare que o IC do OR é mais largo e mais afastado de 1.</p>

<div class="quiz" data-correta="1">
  <p>Um IC 95% para um OR é 0,80 a 1,40. O que se conclui?</p>
  <ol><li>Não há evidência de associação (o IC contém 1)</li><li>O OR é significativamente menor que 1</li><li>A exposição aumenta a chance em 40%</li></ol>
  <div class="explica">O valor nulo do OR é 1, e está no intervalo. O estudo é compatível tanto com leve proteção quanto com leve aumento de chance.</div>
</div>

<div class="sintese"><ul>
<li>IC de RR e OR constrói-se em ln e volta-se com exp: simétrico em ln, assimétrico na escala original.</li>
<li>EP[ln OR] = √(1/a + 1/b + 1/c + 1/d); o do ln RR usa os totais das linhas.</li>
<li>Valor nulo = 1; IC contém 1 ⇒ p &gt; 0,05.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-7',
      titulo: 'Desenhos de estudo: coorte, caso-controle e transversal',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Doenças raras e de longa latência (um tipo raro de câncer) exigiriam acompanhar centenas de milhares de pessoas por décadas numa coorte. Existe um atalho: começar pelos <i>doentes</i>. Mas esse atalho tem um preço matemático.</p>

<div class="ideia"><p><b>Ideia central:</b> o que se pode estimar depende de <b>como a amostra foi formada</b>. Se o pesquisador fixa o número de doentes e de sadios (caso-controle), a "proporção de doentes" na amostra é decisão dele, e não uma propriedade da população: risco e RR ficam inestimáveis. O OR, graças à simetria, sobrevive.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 560 190" width="560" style="max-width:100%">
  <text x="140" y="18" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Coorte</text>
  <rect x="20" y="30" width="240" height="26" rx="4" style="fill:none;stroke:currentColor"/><text x="140" y="48" text-anchor="middle" style="fill:currentColor;font-size:11px">parte da exposição (fixa expostos e não expostos)</text>
  <line x1="140" y1="56" x2="140" y2="76" style="stroke:currentColor"/>
  <rect x="20" y="76" width="240" height="26" rx="4" style="fill:none;stroke:currentColor"/><text x="140" y="94" text-anchor="middle" style="fill:currentColor;font-size:11px">acompanha no tempo</text>
  <line x1="140" y1="102" x2="140" y2="122" style="stroke:currentColor"/>
  <rect x="20" y="122" width="240" height="26" rx="4" style="fill:var(--c2);opacity:.35"/><text x="140" y="140" text-anchor="middle" style="fill:currentColor;font-size:11px">mede o desfecho: risco, RR, DR, OR</text>
  <text x="420" y="18" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Caso-controle</text>
  <rect x="300" y="30" width="240" height="26" rx="4" style="fill:none;stroke:currentColor"/><text x="420" y="48" text-anchor="middle" style="fill:currentColor;font-size:11px">parte do desfecho (fixa casos e controles)</text>
  <line x1="420" y1="56" x2="420" y2="76" style="stroke:currentColor"/>
  <rect x="300" y="76" width="240" height="26" rx="4" style="fill:none;stroke:currentColor"/><text x="420" y="94" text-anchor="middle" style="fill:currentColor;font-size:11px">olha para trás: exposição no passado</text>
  <line x1="420" y1="102" x2="420" y2="122" style="stroke:currentColor"/>
  <rect x="300" y="122" width="240" height="26" rx="4" style="fill:var(--c3);opacity:.35"/><text x="420" y="140" text-anchor="middle" style="fill:currentColor;font-size:11px">compara exposição: só o OR</text>
</svg>
<figcaption>A direção da amostragem define a medida estimável.</figcaption>
</figure>

<table>
<tr><th>Desenho</th><th>Amostragem</th><th>Estima</th><th>Pontos fortes e fracos</th></tr>
<tr><td><b>Coorte</b></td><td>por exposição; segue no tempo</td><td>risco, DR, RR, OR (e incidência)</td><td>sequência temporal clara; caro e demorado; difícil para raras</td></tr>
<tr><td><b>Caso-controle</b></td><td>por desfecho: casos e controles</td><td><b>apenas OR</b></td><td>rápido, barato, bom para doenças raras; sujeito a viés de seleção e de memória</td></tr>
<tr><td><b>Transversal</b></td><td>uma fotografia da população</td><td>prevalência, razão de prevalências, OR</td><td>não estabelece sequência temporal (causa × consequência)</td></tr>
<tr><td><b>Ensaio clínico</b></td><td>exposição alocada ao acaso</td><td>risco, RR, DR, NNT</td><td>padrão-ouro de causalidade; limitações éticas e de custo</td></tr>
</table>

<h3>Por que o caso-controle só dá o OR</h3>
<p>Num caso-controle de 200 casos e 200 controles, o pesquisador <i>escolheu</i> que metade da amostra fosse doente. Calcular \( a/(a+b) \) (proporção de doentes entre os expostos) refletiria esse número arbitrário, e não o risco real, que é muito menor. Mas a chance de <i>exposição</i> entre casos e controles pode ser comparada, e pela simetria:</p>
<div class="formula">\[ \underbrace{\frac{a/c}{b/d}}_{\text{chance de exposição: casos × controles}}=\frac{ad}{bc}=\underbrace{\frac{a/b}{c/d}}_{\text{chance de doença: expostos × não expostos}} \]</div>
<p>O mesmo OR responde a duas perguntas. Se a doença é rara, \( OR\approx RR \) (seção 3-4), e o caso-controle acaba informando indiretamente o RR.</p>

<div class="exemplo"><h4>Caso-controle (dados fictícios)</h4>
<table>
<tr><th></th><th>Casos</th><th>Controles</th></tr>
<tr><th>Exposto</th><td>120</td><td>70</td></tr>
<tr><th>Não exposto</th><td>80</td><td>130</td></tr>
<tr><th>Total</th><td>200</td><td>200</td></tr>
</table>
<p>\( OR=\dfrac{120\cdot130}{80\cdot70}=2{,}79 \): a chance de exposição é 2,79 vezes maior nos casos. A conta "120/190 = 63% dos expostos são doentes" não tem sentido, porque 200 e 200 foram escolhidos por quem planejou o estudo.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="epiR"># caso-controle: 200 casos e 200 controles; exposicao em 120 casos e 70 controles
cc &lt;- as.table(matrix(c(120, 70, 80, 130), nrow = 2, byrow = TRUE,
                      dimnames = list(Exposicao = c("Exp+", "Exp-"), Desfecho = c("Caso", "Controle"))))
cc
(120 * 130) / (80 * 70)                  # OR pelo produto cruzado
res &lt;- epiR::epi.2by2(dat = cc, method = "case.control", outcome = "as.columns")
res$massoc.detail$OR.strata.wald         # OR e IC de Wald
120 / (120 + 70)                         # "risco" falso: depende de quantos casos o pesquisador incluiu</pre>
<p>O que observar: OR = 2,79 (IC 1,86 a 4,18). Para <code>method = "case.control"</code>, o <code>epi.2by2</code> só reporta OR (e frações atribuíveis derivadas dele), nunca risco ou RR. O 0,63 na última linha é o falso "risco".</p>

<div class="quiz" data-correta="2">
  <p>Em um estudo caso-controle, qual medida de associação se pode estimar validamente?</p>
  <ol><li>Risco relativo</li><li>Razão de chances</li><li>Incidência em cada grupo</li></ol>
  <div class="explica">A proporção de casos na amostra é fixada pelo pesquisador, então riscos e RR não são estimáveis. O OR é válido pela simetria entre exposição e doença.</div>
</div>

<div class="sintese"><ul>
<li>A amostragem define o que se estima: coorte (por exposição) dá risco/RR; caso-controle (por desfecho) dá só OR.</li>
<li>Simetria: OR(exposição | doença) = OR(doença | exposição).</li>
<li>Doença rara: OR ≈ RR, então o caso-controle informa o RR.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-8',
      titulo: 'Tudo de uma vez com epiR::epi.2by2',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Fizemos RR, OR, DR e ICs na mão para entender. Na prática, um comando faz tudo e ainda acrescenta frações atribuíveis e testes.</p>

<div class="ideia"><p><b>Ideia central:</b> <code>epi.2by2(dat, method = ...)</code> recebe a tabela 2×2 e, conforme o <b>desenho</b> (<code>"cohort.count"</code>, <code>"case.control"</code>, <code>"cross.sectional"</code>…), devolve as medidas que são válidas para ele.</p></div>

<h3>Como organizar a tabela</h3>
<p>Por padrão, o <code>epi.2by2</code> espera: <b>linha 1 = exposto</b>, <b>linha 2 = não exposto</b>, <b>coluna 1 = desfecho presente</b>, <b>coluna 2 = ausente</b>, isto é, <code>matrix(c(a, b, c, d), nrow = 2, byrow = TRUE)</code>. Se a tabela vier com outra ordem (por exemplo, sadios na primeira coluna), os resultados saem <b>invertidos</b>, e é o erro mais comum. Confira sempre se o RR faz sentido.</p>

<h3>O que sai</h3>
<table>
<tr><th>Linha da saída</th><th>Significado</th></tr>
<tr><td>Inc risk ratio</td><td>risco relativo (RR) com IC</td></tr>
<tr><td>Inc odds ratio</td><td>razão de chances (OR) com IC</td></tr>
<tr><td>Attrib risk in the exposed</td><td>diferença de riscos (por 100 expostos)</td></tr>
<tr><td>Attrib fraction in the exposed (%)</td><td>fração atribuível nos expostos \( (RR-1)/RR \)</td></tr>
<tr><td>Attrib risk / fraction in the population</td><td>quanto do risco da população total se deve à exposição (depende da prevalência da exposição)</td></tr>
<tr><td>E-value</td><td>força mínima de um confundidor não medido para anular o resultado</td></tr>
<tr><td>chi2 e Fisher</td><td>testes de \( H_0:OR=1 \)</td></tr>
</table>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="epiR"># coorte: linhas = expostos (+ primeiro), colunas = desfecho (+ primeiro)
dat &lt;- as.table(matrix(c(80, 920, 40, 1960), nrow = 2, byrow = TRUE,
                       dimnames = list(Exposicao = c("Exp+", "Exp-"), Desfecho = c("Doente+", "Doente-"))))
res &lt;- epiR::epi.2by2(dat = dat, method = "cohort.count", conf.level = 0.95, outcome = "as.columns")
print(res)</pre>
<p>O que observar: riscos de 8% e 2%; RR 4,00 (2,76 a 5,80); OR 4,26 (2,89 a 6,28); risco atribuível 6,00 por 100 e fração atribuível nos expostos de 75%. Os números batem com os cálculos manuais das seções anteriores.</p>

<div class="atencao"><p><b>Resumo de uso:</b> coorte e ensaio ⇒ RR, DR, NNT; caso-controle ⇒ OR; transversal ⇒ razão de prevalências. Reporte sempre estimativa com IC, não só o p. Este capítulo trata de medidas brutas; ajustar por confundidores exige estratificação (Mantel-Haenszel) ou regressão (logística, Poisson, Cox), não cobertas aqui.</p></div>

<div class="quiz" data-correta="3">
  <p>Ao rodar o <code>epi.2by2</code>, você pôs os sadios na primeira coluna. O que acontece?</p>
  <ol><li>Nada, o comando reconhece a ordem</li><li>Dá erro</li><li>As medidas saem invertidas (o "desfecho" analisado passa a ser o oposto) sem aviso</li></ol>
  <div class="explica">O comando assume que a coluna 1 é o desfecho presente. Com a ordem trocada, o RR calculado é o do desfecho "estar sadio", que é outra medida.</div>
</div>

<div class="sintese"><ul>
<li>epi.2by2: tabela com exposto na linha 1 e desfecho presente na coluna 1.</li>
<li>method escolhe o desenho; sai RR, OR, DR, frações atribuíveis e testes.</li>
<li>Sempre confira o sentido do RR para detectar tabela invertida.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-9',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Tente cada um antes de abrir a dica. Os primeiros são conceituais e de cálculo; os últimos usam o R.</p>

<div class="exercicio" data-nivel="facil">
<p>Em um ensaio, 30 de 200 pacientes do grupo controle e 18 de 200 do grupo tratado tiveram o desfecho. Calcule os riscos, a diferença de riscos, o RR, a RRR e o NNT.</p>
<details class="solucao"><summary>Solução</summary>
<p>\( R_0=30/200=0{,}15 \); \( R_1=18/200=0{,}09 \). RAR = 0,06; RR = 0,09/0,15 = 0,60; RRR = 40%; NNT = 1/0,06 ≈ 16,7, isto é, 17.</p>
<p><b>Resposta:</b> riscos 15% e 9%; RAR 6 pontos; RR 0,60; RRR 40%; NNT 17.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Converta: (a) probabilidade 0,6 em chance; (b) chance 4 em probabilidade; (c) calcule o OR da tabela (a = 30, b = 70, c = 10, d = 90).</p>
<details class="solucao"><summary>Solução</summary>
<p>(a) 0,6/0,4 = 1,5. (b) 4/5 = 0,8. (c) OR = (30·90)/(70·10) = 2700/700 ≈ 3,86.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
<p>Um estudo diz "o risco de câncer aumentou 200% (RR = 3)". Se o risco basal é 1 em 10 000, qual o risco no grupo exposto? E o aumento absoluto?</p>
<details class="solucao"><summary>Solução</summary>
<p>Risco exposto = 3 × 1/10 000 = 3/10 000. Aumento absoluto = 2 por 10 000 (0,02 ponto percentual). NNH = 5000.</p>
<p><b>Resposta:</b> 3 em 10 000; 2 casos extras por 10 000 expostos. "Aumento de 200%" soa alarmante, mas o efeito absoluto é pequeno.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Uma coorte tem OR = 2,5 e o risco nos não expostos é 30%. Calcule o RR correspondente e o risco nos expostos. Por que dizer "o risco é 2,5 vezes maior" estaria errado?</p>
<details><summary>Dica</summary><p>\( RR=OR/(1-R_0+R_0\,OR) \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>RR = 2,5/(1 − 0,3 + 0,3·2,5) = 2,5/1,45 ≈ 1,72. Risco nos expostos = 0,3 × 1,72 ≈ 0,517 (conferência: chance basal 0,3/0,7 = 0,4286; × 2,5 = 1,071; probabilidade = 1,071/2,071 = 0,517). Dizer 2,5 vezes daria 75%, que é falso.</p>
<p><b>Resposta:</b> RR ≈ 1,72; risco nos expostos ≈ 52%.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Num caso-controle, 60 de 100 casos e 30 de 100 controles estavam expostos. (a) Calcule o OR. (b) Um colega afirma que "60% dos expostos adoeceram". Está certo? (c) O que você precisaria saber para tentar estimar o RR?</p>
<details class="solucao"><summary>Solução</summary>
<p>(a) Tabela: a = 60, b = 30, c = 40, d = 70. OR = (60·70)/(30·40) = 4200/1200 = 3,5. (b) Errado: 60/(60+30) = 67% de "expostos doentes" é artefato dos 100 + 100 escolhidos. (c) A incidência (ou a prevalência) da doença na população: com doença rara, OR ≈ RR ≈ 3,5; com doença comum, é preciso converter com o risco basal.</p>
<p><b>Resposta:</b> OR = 3,5; a afirmação é inválida; para o RR, é preciso o risco basal ou assumir doença rara.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Calcule o IC 95% do RR do ensaio do primeiro exercício (a = 18, n₁ = 200; c = 30, n₀ = 200). O estudo mostra efeito significativo?</p>
<details><summary>Dica</summary><p>\( EP[\ln RR]=\sqrt{1/a-1/n_1+1/c-1/n_0} \).</p></details>
<details class="solucao"><summary>Solução</summary>
<p>RR = 0,60. EP = √(1/18 − 1/200 + 1/30 − 1/200) = √(0,0556 − 0,005 + 0,0333 − 0,005) = √0,0789 ≈ 0,281. IC = 0,60·exp(±1,96·0,281) = 0,60·[0,576; 1,735] = [0,35; 1,04]. O limite superior passa de 1 (por pouco): não significativo a 5%, embora a estimativa pontual seja de redução de 40%. O estudo é pouco preciso.</p>
<p><b>Resposta:</b> IC 95% de 0,35 a 1,04, contendo 1.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p>Dois tratamentos têm RR = 0,50 para o mesmo desfecho. A população A tem risco basal de 40% e a B, de 0,4%. Calcule NNT em cada uma e comente.</p>
<details class="solucao"><summary>Solução</summary>
<p>A: RAR = 0,40 − 0,20 = 0,20; NNT = 5. B: RAR = 0,004 − 0,002 = 0,002; NNT = 500. O efeito relativo é o mesmo, mas na população de baixo risco precisa-se tratar 100 vezes mais gente por evento evitado; efeitos adversos raros podem então pesar mais que o benefício.</p>
<p><b>Resposta:</b> NNT = 5 (A) e 500 (B).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
<p><b>(R)</b> Para a coorte (a = 45, b = 955, c = 15, d = 985), calcule risco, RR, OR e DR "à mão" e depois confira com <code>epiR::epi.2by2</code>.</p>
<details class="solucao"><summary>Solução</summary>
<p>Riscos: 4,5% e 1,5%; RR = 3; DR = 3 pontos; OR = (45·985)/(955·15) ≈ 3,09. O resultado do <code>epi.2by2</code> deve coincidir. A organização da tabela é: expostos na linha 1, desfecho presente na coluna 1.</p>
<pre class="r" data-pacotes="epiR">a &lt;- 45; b &lt;- 955; c &lt;- 15; d &lt;- 985
c(r1 = a / (a + b), r0 = c / (c + d), RR = (a / (a + b)) / (c / (c + d)),
  OR = (a * d) / (b * c), DR = a / (a + b) - c / (c + d))
dat &lt;- as.table(matrix(c(a, b, c, d), nrow = 2, byrow = TRUE))
res &lt;- epiR::epi.2by2(dat, method = "cohort.count", outcome = "as.columns")
res$massoc.summary[1:2, ]    # RR e OR com ICs</pre>
<p><b>Resposta:</b> RR = 3,00; OR ≈ 3,09; DR = 0,03. Os ICs saem do <code>epi.2by2</code>.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Simule uma população com risco basal de 1% e RR verdadeiro de 3. Faça um estudo de coorte (5000 por grupo) e um caso-controle (todos os casos e 1 controle por caso, escolhidos ao acaso entre os sem doença). Compare o RR da coorte com o OR do caso-controle.</p>
<details><summary>Dica</summary><p>Simule a doença com <code>rbinom</code> nos dois grupos. Para o caso-controle, junte os casos e sorteie controles do conjunto de sadios.</p></details>
<details class="solucao"><summary>Solução</summary>
<p>Um único estudo varia bastante (só cerca de 200 casos entram no caso-controle). Por isso repetimos o experimento 300 vezes e olhamos a mediana: com doença rara, os dois estimadores giram em torno de 3.</p>
<pre class="r">set.seed(10)
um_estudo &lt;- function(n = 5000) {
  expo &lt;- rep(c(1, 0), each = n)                    # 1 = exposto
  doe  &lt;- rbinom(2 * n, 1, ifelse(expo == 1, 0.03, 0.01))   # risco basal 1%, RR verdadeiro = 3
  rr   &lt;- mean(doe[expo == 1]) / mean(doe[expo == 0])        # coorte
  casos &lt;- which(doe == 1)
  ctrl  &lt;- sample(which(doe == 0), length(casos))            # 1 controle por caso
  ea &lt;- sum(expo[casos] == 1); ec &lt;- sum(expo[casos] == 0)
  eb &lt;- sum(expo[ctrl] == 1);  ed &lt;- sum(expo[ctrl] == 0)
  c(RR_coorte = rr, OR_caso_controle = (ea * ed) / (eb * ec))
}
sim &lt;- replicate(300, um_estudo())
apply(sim, 1, median)                              # medianas
apply(sim, 1, quantile, c(0.025, 0.975))           # variabilidade entre estudos</pre>
<p><b>Resposta:</b> as medianas ficam perto de 3 nos dois desenhos; o caso-controle varia mais entre estudos, pois usa só os casos.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
<p><b>(R)</b> Verifique numericamente que o OR "exagera" o RR quando o desfecho é comum: para risco basal de 0,05 a 0,60 e RR verdadeiro de 2 (quando possível), calcule o OR e a razão OR/RR. Para qual risco basal o risco nos expostos passa de 100% e o RR de 2 deixa de ser possível?</p>
<details class="solucao"><summary>Solução</summary>
<p>Risco nos expostos = 2·R₀, que só é possível se R₀ ≤ 0,5. OR = [R₁/(1−R₁)]/[R₀/(1−R₀)]. Quanto maior R₀, maior o OR em relação ao RR: com R₀ = 0,05, OR = 2,11; com R₀ = 0,4, OR = 6,0.</p>
<pre class="r">r0 &lt;- seq(0.05, 0.45, by = 0.05)
r1 &lt;- 2 * r0                                      # RR = 2
or &lt;- (r1 / (1 - r1)) / (r0 / (1 - r0))
round(data.frame(r0, r1, RR = 2, OR = or, OR_sobre_RR = or / 2), 2)</pre>
<p><b>Resposta:</b> com R₀ = 0,5 o risco nos expostos seria 100% (impossível acima); o OR cresce rapidamente, de 2,1 (R₀ = 0,05) a 6 (R₀ = 0,40).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-10',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1205724',
      html: String.raw`
<p>Tudo do capítulo 3 numa página. Tabela: linha 1 = exposto, linha 2 = não exposto, coluna 1 = desfecho +, coluna 2 = desfecho −; células a, b, c, d.</p>
<table>
<tr><th>Medida</th><th>Fórmula</th><th>Valor nulo</th><th>Desenho</th><th>R</th></tr>
<tr><td>Risco nos expostos</td><td>\( R_1=a/(a+b) \)</td><td>—</td><td>coorte, ensaio</td><td>manual</td></tr>
<tr><td>Risco basal</td><td>\( R_0=c/(c+d) \)</td><td>—</td><td>coorte, ensaio</td><td>manual</td></tr>
<tr><td>Diferença de riscos</td><td>\( R_1-R_0 \)</td><td>0</td><td>coorte, ensaio</td><td><code>epi.2by2</code></td></tr>
<tr><td>Risco relativo</td><td>\( R_1/R_0 \)</td><td>1</td><td>coorte, ensaio</td><td><code>epi.2by2</code></td></tr>
<tr><td>Chance</td><td>\( p/(1-p) \)</td><td>—</td><td>—</td><td>manual</td></tr>
<tr><td>Razão de chances</td><td>\( ad/(bc) \)</td><td>1</td><td>todos (único no caso-controle)</td><td><code>epi.2by2</code></td></tr>
<tr><td>RR a partir do OR</td><td>\( OR/(1-R_0+R_0\,OR) \)</td><td>1</td><td>—</td><td>manual</td></tr>
<tr><td>RAR / RRR</td><td>\( R_0-R_1 \); \( 1-RR \)</td><td>0</td><td>ensaio</td><td>manual</td></tr>
<tr><td>NNT / NNH</td><td>\( 1/RAR \); \( 1/DR \)</td><td>—</td><td>ensaio / coorte</td><td>manual</td></tr>
<tr><td>Fração atribuível nos expostos</td><td>\( (RR-1)/RR \)</td><td>0</td><td>coorte</td><td><code>epi.2by2</code></td></tr>
<tr><td>IC (RR)</td><td>\( \exp\{\ln RR\pm1{,}96\sqrt{1/a-1/(a+b)+1/c-1/(c+d)}\} \)</td><td>1</td><td>—</td><td><code>epi.2by2</code></td></tr>
<tr><td>IC (OR)</td><td>\( \exp\{\ln OR\pm1{,}96\sqrt{1/a+1/b+1/c+1/d}\} \)</td><td>1</td><td>—</td><td><code>epi.2by2</code></td></tr>
</table>

<div class="ideia"><p><b>As 3 perguntas diante de um estudo:</b></p>
<ol><li><b>Como a amostra foi formada</b> (coorte, caso-controle, transversal)? Isso diz qual medida é válida.</li>
<li>O desfecho é <b>raro</b>? (se não, OR ≠ RR)</li>
<li>Qual o <b>efeito absoluto</b> (DR, NNT) e qual o IC?</li></ol></div>
`,
    },
  ],
});
