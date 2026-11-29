registrarCapitulo('psicometria', {
  n: 9,
  titulo: 'Índice S e seleção de modelos psicométricos',
  objetivos: [
    'Reconhecer as estruturas concorrentes (unifatorial, multifatorial ortogonal e oblíquo, bifatorial, segunda ordem)',
    'Definir e calcular o índice S a partir de uma matriz de correlações (Pearson ou policórica)',
    'Entender a lógica de um estudo de simulação para avaliar um método de seleção de modelos',
    'Interpretar S e os pontos de corte com seus limites, e combinar S com AFC para decidir',
    'Planejar a validação de construto, incluindo o tamanho de amostra',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '9-1',
      titulo: 'O problema: escolher entre modelos psicométricos concorrentes',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<p>Você construiu uma escala de 12 itens sobre bem-estar. O construto é uma coisa só, duas ou três dimensões, ou uma dimensão geral com facetas? A resposta muda como você soma os itens, como calcula a confiabilidade e como interpreta os escores. Quando a teoria não decide, os dados precisam ajudar.</p>

<div class="ideia"><p><b>Ideia central:</b> temos várias estruturas candidatas, cada uma implica um padrão diferente de correlações entre itens. O desafio é escolher a que gerou os dados, e saber o quanto podemos confiar nessa escolha. O índice S, do professor Siqueira, é uma ferramenta exploratória para esse passo.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 660 360" width="660" style="max-width:100%;height:auto" font-family="inherit" font-size="13"><defs><marker id="m5_0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker><marker id="m5_1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c1)"/></marker><marker id="m5_2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c2)"/></marker><marker id="m5_3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--c3)"/></marker><marker id="m5_4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs><text x="100" y="12" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Unidimensional</text><rect x="13" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="25" y="144.5" text-anchor="middle" style="fill:currentColor">1</text><rect x="43" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="55" y="144.5" text-anchor="middle" style="fill:currentColor">2</text><rect x="73" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="85" y="144.5" text-anchor="middle" style="fill:currentColor">3</text><rect x="103" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="115" y="144.5" text-anchor="middle" style="fill:currentColor">4</text><rect x="133" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="145" y="144.5" text-anchor="middle" style="fill:currentColor">5</text><rect x="163" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="175" y="144.5" text-anchor="middle" style="fill:currentColor">6</text><ellipse cx="100" cy="62" rx="30" ry="17" style="fill:none;stroke:var(--c1);stroke-width:1.8"/><text x="100" y="66.5" text-anchor="middle" style="fill:currentColor;font-weight:700">G</text><line x1="100" y1="79" x2="25" y2="129" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.2"/><line x1="100" y1="79" x2="55" y2="129" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.2"/><line x1="100" y1="79" x2="85" y2="129" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.2"/><line x1="100" y1="79" x2="115" y2="129" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.2"/><line x1="100" y1="79" x2="145" y2="129" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.2"/><line x1="100" y1="79" x2="175" y2="129" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.2"/><text x="320" y="12" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Dois fatores ortogonais</text><rect x="233" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="245" y="144.5" text-anchor="middle" style="fill:currentColor">1</text><rect x="263" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="275" y="144.5" text-anchor="middle" style="fill:currentColor">2</text><rect x="293" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="305" y="144.5" text-anchor="middle" style="fill:currentColor">3</text><rect x="323" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="335" y="144.5" text-anchor="middle" style="fill:currentColor">4</text><rect x="353" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="365" y="144.5" text-anchor="middle" style="fill:currentColor">5</text><rect x="383" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="395" y="144.5" text-anchor="middle" style="fill:currentColor">6</text><ellipse cx="275" cy="62" rx="26" ry="16" style="fill:none;stroke:var(--c2);stroke-width:1.8"/><text x="275" y="66.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F1</text><ellipse cx="365" cy="62" rx="26" ry="16" style="fill:none;stroke:var(--c3);stroke-width:1.8"/><text x="365" y="66.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F2</text><line x1="275" y1="78" x2="245" y2="129" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="275" y1="78" x2="275" y2="129" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="275" y1="78" x2="305" y2="129" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="365" y1="78" x2="335" y2="129" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="365" y1="78" x2="365" y2="129" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="365" y1="78" x2="395" y2="129" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><text x="320" y="66" text-anchor="middle" style="fill:var(--muted);font-size:12px;">φ = 0</text><text x="540" y="12" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Dois fatores oblíquos</text><rect x="453" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="465" y="144.5" text-anchor="middle" style="fill:currentColor">1</text><rect x="483" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="495" y="144.5" text-anchor="middle" style="fill:currentColor">2</text><rect x="513" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="525" y="144.5" text-anchor="middle" style="fill:currentColor">3</text><rect x="543" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="555" y="144.5" text-anchor="middle" style="fill:currentColor">4</text><rect x="573" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="585" y="144.5" text-anchor="middle" style="fill:currentColor">5</text><rect x="603" y="129" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="615" y="144.5" text-anchor="middle" style="fill:currentColor">6</text><ellipse cx="495" cy="62" rx="26" ry="16" style="fill:none;stroke:var(--c2);stroke-width:1.8"/><text x="495" y="66.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F1</text><ellipse cx="585" cy="62" rx="26" ry="16" style="fill:none;stroke:var(--c3);stroke-width:1.8"/><text x="585" y="66.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F2</text><line x1="495" y1="78" x2="465" y2="129" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="495" y1="78" x2="495" y2="129" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="495" y1="78" x2="525" y2="129" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="585" y1="78" x2="555" y2="129" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="585" y1="78" x2="585" y2="129" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="585" y1="78" x2="615" y2="129" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="522" y1="62" x2="558" y2="62" marker-start="url(#m5_4)" marker-end="url(#m5_4)" style="stroke:var(--muted);stroke-width:1.4"/><text x="540" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px;">φ</text><text x="210" y="192" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Bifatorial</text><rect x="123" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="135" y="324.5" text-anchor="middle" style="fill:currentColor">1</text><rect x="153" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="165" y="324.5" text-anchor="middle" style="fill:currentColor">2</text><rect x="183" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="195" y="324.5" text-anchor="middle" style="fill:currentColor">3</text><rect x="213" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="225" y="324.5" text-anchor="middle" style="fill:currentColor">4</text><rect x="243" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="255" y="324.5" text-anchor="middle" style="fill:currentColor">5</text><rect x="273" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="285" y="324.5" text-anchor="middle" style="fill:currentColor">6</text><ellipse cx="210" cy="218" rx="30" ry="15" style="fill:none;stroke:var(--c1);stroke-width:1.8"/><text x="210" y="222.5" text-anchor="middle" style="fill:currentColor;font-weight:700">G</text><ellipse cx="165" cy="260" rx="24" ry="14" style="fill:none;stroke:var(--c2);stroke-width:1.8"/><text x="165" y="264.5" text-anchor="middle" style="fill:currentColor;font-weight:700">S1</text><ellipse cx="255" cy="260" rx="24" ry="14" style="fill:none;stroke:var(--c3);stroke-width:1.8"/><text x="255" y="264.5" text-anchor="middle" style="fill:currentColor;font-weight:700">S2</text><line x1="207" y1="233" x2="135" y2="309" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:0.8"/><line x1="165" y1="274" x2="135" y2="309" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="208.2" y1="233" x2="165" y2="309" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:0.8"/><line x1="165" y1="274" x2="165" y2="309" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="209.4" y1="233" x2="195" y2="309" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:0.8"/><line x1="165" y1="274" x2="195" y2="309" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="210.6" y1="233" x2="225" y2="309" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:0.8"/><line x1="255" y1="274" x2="225" y2="309" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="211.8" y1="233" x2="255" y2="309" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:0.8"/><line x1="255" y1="274" x2="255" y2="309" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="213" y1="233" x2="285" y2="309" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:0.8"/><line x1="255" y1="274" x2="285" y2="309" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><text x="450" y="192" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Segunda ordem</text><rect x="363" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="375" y="324.5" text-anchor="middle" style="fill:currentColor">1</text><rect x="393" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="405" y="324.5" text-anchor="middle" style="fill:currentColor">2</text><rect x="423" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="435" y="324.5" text-anchor="middle" style="fill:currentColor">3</text><rect x="453" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="465" y="324.5" text-anchor="middle" style="fill:currentColor">4</text><rect x="483" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="495" y="324.5" text-anchor="middle" style="fill:currentColor">5</text><rect x="513" y="309" width="24" height="22" rx="3" style="fill:none;stroke:currentColor;stroke-width:1.6"/><text x="525" y="324.5" text-anchor="middle" style="fill:currentColor">6</text><ellipse cx="450" cy="210" rx="30" ry="15" style="fill:none;stroke:var(--c1);stroke-width:1.8"/><text x="450" y="214.5" text-anchor="middle" style="fill:currentColor;font-weight:700">G</text><ellipse cx="405" cy="262" rx="26" ry="15" style="fill:none;stroke:var(--c2);stroke-width:1.8"/><text x="405" y="266.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F1</text><ellipse cx="495" cy="262" rx="26" ry="15" style="fill:none;stroke:var(--c3);stroke-width:1.8"/><text x="495" y="266.5" text-anchor="middle" style="fill:currentColor;font-weight:700">F2</text><line x1="438" y1="224" x2="412" y2="246" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.4"/><line x1="462" y1="224" x2="488" y2="246" marker-end="url(#m5_1)" style="stroke:var(--c1);stroke-width:1.4"/><line x1="405" y1="277" x2="375" y2="309" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="405" y1="277" x2="405" y2="309" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="405" y1="277" x2="435" y2="309" marker-end="url(#m5_2)" style="stroke:var(--c2);stroke-width:1.2"/><line x1="495" y1="277" x2="465" y2="309" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="495" y1="277" x2="495" y2="309" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/><line x1="495" y1="277" x2="525" y2="309" marker-end="url(#m5_3)" style="stroke:var(--c3);stroke-width:1.2"/></svg>
<figcaption>As cinco estruturas: unidimensional; dois fatores ortogonais (φ = 0); dois oblíquos (φ ≠ 0); bifatorial (fator geral + específicos); segunda ordem (fator geral que explica os fatores de primeira ordem).</figcaption>
</figure>

<table>
<tr><th>Estrutura</th><th>Ideia</th><th>Consequência prática</th></tr>
<tr><td><b>Unidimensional</b></td><td>um só traço explica todos os itens</td><td>um escore total faz sentido</td></tr>
<tr><td><b>Primeira ordem ortogonal</b></td><td>fatores independentes (φ = 0)</td><td>subescalas separadas; não há escore geral</td></tr>
<tr><td><b>Primeira ordem oblíqua</b></td><td>fatores correlacionados</td><td>subescalas relacionadas</td></tr>
<tr><td><b>Bifatorial</b></td><td>fator geral e fatores específicos independentes dele</td><td>escore geral e escores de facetas</td></tr>
<tr><td><b>Segunda ordem</b></td><td>os fatores de primeira ordem têm um fator comum</td><td>o fator geral age "através" das subescalas</td></tr>
</table>

<h3>Por que é difícil</h3>
<ul>
<li>As estruturas se <b>imitam</b>: com correlação alta entre fatores de primeira ordem, as correlações entre itens ficam parecidas com as de um fator único.</li>
<li>Algumas são <b>equivalentes</b>: um modelo de segunda ordem com três fatores de primeira ordem tem os mesmos graus de liberdade e o mesmo ajuste que o modelo de três fatores correlacionados (seção 9-5).</li>
<li>O modelo bifatorial é flexível e tende a ajustar bem mesmo quando está errado (<i>fit propensity</i>; Bonifay e Cai, 2017).</li>
</ul>

<div class="atencao"><p><b>Pegadinha:</b> "ajustou bem" não significa "é a estrutura verdadeira". Para avaliar um método de seleção, é preciso conhecer a resposta de antemão: por isso se usam <b>dados simulados</b> de modelos conhecidos (seção 9-3).</p></div>

<div class="quiz" data-correta="2">
  <p>Qual estrutura permite, em tese, um escore geral <i>e</i> escores de facetas independentes do geral?</p>
  <ol><li>Dois fatores ortogonais</li><li>Bifatorial</li><li>Unidimensional</li></ol>
  <div class="explica">No bifatorial, cada item carrega no fator geral e em um fator específico, e os fatores são ortogonais entre si.</div>
</div>

<div class="sintese"><ul>
<li>Cinco estruturas candidatas: uni, ortogonal, oblíqua, bifatorial, segunda ordem.</li>
<li>Elas se imitam e algumas são equivalentes: o ajuste sozinho nem sempre distingue.</li>
<li>Para testar um método de seleção, simulam-se dados de modelos conhecidos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-2',
      titulo: 'O índice S: definição e cálculo',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<p>Se os itens de uma escala compartilham <i>um</i> traço, a matriz de correlações tem um "pico" dominante. Se compartilham dois traços independentes, o pico se divide em dois de tamanho parecido. Dá para resumir isso em um número?</p>

<div class="ideia"><p><b>Definição (do professor):</b> o índice \( S \) é a razão entre o primeiro e o segundo valor singular da matriz de correlações dos itens:
\[ S=\frac{\sigma_1}{\sigma_2}. \]
Como uma matriz de correlações é simétrica e positiva semidefinida, seus valores singulares são iguais aos <b>autovalores</b> (o professor fala em autovalores "robustos"). Um \( S \) grande diz que o primeiro fator domina; \( S \) perto de 1 diz que há pelo menos dois fatores de força parecida.</p></div>

<h3>Por que a matriz de correlações, e não a de covariâncias</h3>
<p>Os valores singulares dependem da escala dos itens. Se um item tem variância muito maior (por exemplo, altura em metros e peso em quilos), ele domina o primeiro valor singular e \( S \) refletiria a variância, não a estrutura latente. Padronizar (usar correlações) corrige isso.</p>

<h3>Pearson ou policórica?</h3>
<ul>
<li><b>Correlação de Pearson:</b> trata itens como intervalares; sempre pode ser usada.</li>
<li><b>Correlação policórica:</b> trata itens como ordinais (capítulo 7). Mais custosa: estima limiares e correlações por máxima verossimilhança. Com itens contínuos, não há sentido (seria estimar \( n-1 \) limiares).</li>
</ul>

<h3>Como \( S \) responde à estrutura (população)</h3>
<p>Com cargas iguais \( \lambda \) e itens padronizados:</p>
<ul>
<li><b>Um fator, \( p \) itens:</b> autovalores \( 1+(p-1)\lambda^2 \) e \( 1-\lambda^2 \), logo \( S=1+\dfrac{p\lambda^2}{1-\lambda^2} \).</li>
<li><b>\( k \) fatores de \( m \) itens, correlação \( \phi \) entre fatores:</b> \( S=\dfrac{1-\lambda^2+m\lambda^2\,[1+(k-1)\phi]}{1-\lambda^2+m\lambda^2\,(1-\phi)} \). Com \( \phi=0 \), \( S=1 \): os autovalores empatam; quando \( \phi\to1 \), \( S\to\infty \): vira unidimensional.</li>
</ul>
<p>Mexa em \( \phi \) e veja \( S \) saindo de 1 (fatores independentes) e crescendo conforme os fatores se aproximam:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"(1 - l^2 + m*l^2*(1+(k-1)*x)) / (1 - l^2 + m*l^2*(1-x))","params":{"l":[0.3,0.9,0.01,0.65],"m":[2,10,1,4],"k":[2,6,1,3]},"x":[0,0.95],"y":[0,12],"xl":"correlação entre fatores φ","yl":"S (população)","titulo":"S em função de φ: k fatores com m itens cada"}'></div>

<div class="atencao"><p><b>Importante:</b> essas fórmulas valem para a matriz <i>populacional</i>, com cargas iguais. Em amostras, o segundo autovalor também recebe "ruído" (quanto menor \( n \) em relação ao número de itens, maior o ruído), e cargas desiguais mudam os valores. Por isso o professor calibra os pontos de corte por simulação (seção 9-3), em vez de usar as fórmulas.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">calcula_S &lt;- function(dados, ordinal = FALSE) {
  # matriz de correlações: Pearson ou policórica (lavaan::lavCor com ordered)
  R &lt;- if (ordinal) lavaan::lavCor(dados, ordered = names(dados)) else cor(dados)
  sv &lt;- svd(R)$d                       # valores singulares (= autovalores, pois R é simétrica)
  c(S = sv[1] / sv[2], sv1 = sv[1], sv2 = sv[2])
}
# conferindo as fórmulas fechadas com matrizes construídas à mão
R1 &lt;- matrix(.65^2, 12, 12); diag(R1) &lt;- 1               # um fator, 12 itens, λ = 0,65
S_uni &lt;- 1 + 12 * .65^2 / (1 - .65^2)
R3 &lt;- diag(12); fa &lt;- rep(1:3, each = 4)                  # três fatores de 4 itens, φ = 0,5
for (i in 1:12) for (j in 1:12) if (i != j) R3[i, j] &lt;- .65^2 * ifelse(fa[i] == fa[j], 1, .5)
S_3 &lt;- (1 - .65^2 + 4 * .65^2 * (1 + 2 * .5)) / (1 - .65^2 + 4 * .65^2 * (1 - .5))
sv &lt;- function(R) svd(R)$d[1:2]
round(c(S_uni_formula = S_uni, S_uni_matriz = sv(R1)[1] / sv(R1)[2],
        S_3fatores_formula = S_3, S_3fatores_matriz = sv(R3)[1] / sv(R3)[2]), 2)</pre>
<p>Observe: as fórmulas e as matrizes coincidem: S = 9,78 para o fator único (12 itens, λ = 0,65) e S = 2,78 para três fatores com φ = 0,5. Com φ = 0, S = 1.</p>

<div class="quiz" data-correta="3">
  <p>Para itens medidos em unidades muito diferentes, por que o índice S deve usar a matriz de correlações?</p>
  <ol><li>Porque a covariância não é simétrica</li><li>Porque a correlação sempre dá S maior</li><li>Porque os valores singulares da covariância refletem a variância dos itens, não a estrutura latente</li></ol>
  <div class="explica">Itens de variância grande dominam o primeiro valor singular. A correlação padroniza os itens.</div>
</div>

<div class="sintese"><ul>
<li>S = 1º valor singular / 2º valor singular da matriz de correlações (= 1º/2º autovalor).</li>
<li>S ≈ 1: pelo menos dois fatores iguais; S alto: um fator dominante.</li>
<li>Calcule com Pearson (sempre) ou policórica (itens ordinais).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-3',
      titulo: 'O estudo de simulação: gerar dados de modelos conhecidos',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<p>Como saber se um índice de seleção funciona? Teste-o onde você sabe a resposta. Gere dados de uma estrutura conhecida, aplique o índice e veja se ele a recupera, centenas de vezes, em condições variadas.</p>

<div class="ideia"><p><b>Lógica do estudo de simulação:</b> (1) escolha uma estrutura populacional (cargas, correlações entre fatores, limiares); (2) gere muitas amostras dela; (3) aplique o método a cada amostra; (4) veja com que frequência ele acerta (o <b>poder</b>, ou taxa de acerto) e como isso depende do tamanho da amostra, do número de itens e do tipo de correlação. Quanto mais réplicas, mais precisos os resultados (o professor usa 10 000 por condição; aqui, 30, só para ver a ideia).</p></div>

<h3>As escolhas do professor</h3>
<ul>
<li>Variâncias dos itens e dos fatores fixadas em 1: assim, as cargas não padronizadas são iguais às padronizadas (as correlações item-fator).</li>
<li>Cargas equidistantes entre 0,5 e 0,8 (a faixa mais comum em dados empíricos).</li>
<li>Para itens ordinais, limiares variados, para reproduzir a assimetria dos dados reais.</li>
<li>O pacote <code>simsem</code> faz isso com várias condições. Aqui usamos <code>lavaan::simulateData</code>, que gera uma amostra de um modelo escrito em sintaxe lavaan.</li>
</ul>

<h3>As regras de classificação do professor</h3>
<table>
<tr><th>Valor de S</th><th>Estrutura sugerida</th></tr>
<tr><td>S ≤ 2</td><td>primeira ordem (pelo menos dois fatores de força parecida)</td></tr>
<tr><td>2 &lt; S ≤ 3</td><td>hierárquica (bifatorial ou segunda ordem)</td></tr>
<tr><td>S &gt; 3</td><td>unidimensional</td></tr>
</table>
<p>São regras empíricas: o professor as descreve como resultado de sua experiência e simulações. Vamos testá-las com 12 itens e n = 250.</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
it  &lt;- paste0("I", 1:12)                       # 12 itens
lam &lt;- seq(.5, .8, length.out = 12)            # cargas entre 0,5 e 0,8
fat &lt;- rep(1:3, each = 4)                      # três blocos de 4 itens
res_ind &lt;- paste0(it, " ~~ ", round(1 - lam^2, 4), "*", it, collapse = "\n")   # variâncias residuais
pop_modelo &lt;- function(tipo) {
  if (tipo == "uni")                           # um fator
    return(paste0("G =~ ", paste0(lam, "*", it, collapse = " + "), "\nG ~~ 1*G\n", res_ind))
  if (tipo %in% c("ort", "obl")) {             # três fatores, phi = 0 ou 0,5
    phi &lt;- ifelse(tipo == "ort", 0, .5)
    med &lt;- sapply(1:3, function(k) paste0("F", k, " =~ ", paste0(lam[fat == k], "*", it[fat == k], collapse = " + ")))
    cov &lt;- paste0("F", 1:3, " ~~ 1*F", 1:3, collapse = "\n")
    return(paste0(paste(med, collapse = "\n"), "\n", cov, "\nF1 ~~ ", phi, "*F2\nF1 ~~ ", phi, "*F3\nF2 ~~ ", phi, "*F3\n", res_ind))
  }
  if (tipo == "bif") {                         # geral (0,50) + específico (0,45), ortogonais
    esp &lt;- paste0("S", 1:3, " =~ ", sapply(1:3, function(k) paste0(".45*", it[fat == k], collapse = " + ")), collapse = "\n")
    zer &lt;- "G ~~ 0*S1\nG ~~ 0*S2\nG ~~ 0*S3\nS1 ~~ 0*S2\nS1 ~~ 0*S3\nS2 ~~ 0*S3"
    return(paste0("G =~ ", paste0(".5*", it, collapse = " + "), "\n", esp, "\nG ~~ 1*G\nS1 ~~ 1*S1\nS2 ~~ 1*S2\nS3 ~~ 1*S3\n", zer,
                  "\n", paste0(it, " ~~ ", 1 - .25 - .2025, "*", it, collapse = "\n")))
  }
  # segunda ordem: três fatores de 1ª ordem (cargas 0,65) ligados a um fator geral (0,7)
  med &lt;- sapply(1:3, function(k) paste0("F", k, " =~ ", paste0(".65*", it[fat == k], collapse = " + ")))
  paste0(paste(med, collapse = "\n"), "\nG =~ .7*F1 + .7*F2 + .7*F3\nG ~~ 1*G\n",
         paste0("F", 1:3, " ~~ ", 1 - .49, "*F", 1:3, collapse = "\n"), "\n",
         paste0(it, " ~~ ", 1 - .65^2, "*", it, collapse = "\n"))
}
calcula_S &lt;- function(d) { sv &lt;- svd(cor(d))$d; sv[1] / sv[2] }
classifica &lt;- function(s) cut(s, c(-Inf, 2, 3, Inf), labels = c("primeira ordem", "hierárquico", "unidimensional"))
set.seed(2026)
tipos &lt;- c(uni = "uni", ort = "ort", obl = "obl", bif = "bif", seg = "seg")
S_sim &lt;- sapply(tipos, function(t) { m &lt;- pop_modelo(t)
  replicate(30, calcula_S(simulateData(m, sample.nobs = 250))) })        # 30 amostras de n = 250
round(apply(S_sim, 2, quantile, c(.025, .5, .975)), 2)
round(sapply(as.data.frame(S_sim), function(s) table(classifica(s))) / 30, 2)
</pre>
<p>Observe: no modelo unidimensional, S fica entre 5,6 e 7,5 (mediana 6,7), sempre classificado como unidimensional. No ortogonal (φ = 0), S fica perto de 1,2 (primeira ordem). No oblíquo (φ = 0,5), a mediana é 2,6: 90% das amostras caem na faixa "hierárquica" e 10% na "unidimensional" (a faixa de primeira ordem não é atingida). No bifatorial, 60% caem em "hierárquico" e 40% em "unidimensional"; na segunda ordem, 90% em "hierárquico", 7% em primeira ordem e 3% em unidimensional. Com apenas 30 réplicas, as porcentagens têm erro de vários pontos. Ou seja, S separa bem <i>unidimensional</i> e <i>ortogonal</i>, mas as estruturas intermediárias se misturam (o professor também observa que, quanto maior a correlação entre fatores, menor o poder do índice para modelos de primeira ordem).</p>

<div class="quiz" data-correta="1">
  <p>Por que o estudo de simulação gera dados a partir de modelos cujas respostas são conhecidas?</p>
  <ol><li>Para poder contar com que frequência o método recupera a estrutura verdadeira</li><li>Para evitar usar dados reais em todos os casos</li><li>Para que o método sempre acerte</li></ol>
  <div class="explica">Em dados reais não se conhece a estrutura verdadeira. Só nas simulações dá para medir erro e poder do método.</div>
</div>

<div class="sintese"><ul>
<li>Simular = gerar amostras de modelos conhecidos e medir a taxa de acerto do método.</li>
<li>Regras do professor: S ≤ 2 primeira ordem; 2 &lt; S ≤ 3 hierárquico; S &gt; 3 unidimensional.</li>
<li>Resultado aqui: S separa uni e ortogonal, mas mistura as estruturas intermediárias.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-4',
      titulo: 'Interpretando S: o que afeta e o que ele não diz',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<p>Você calculou S = 2,6 para a sua escala. E agora? A resposta "hierárquico" é uma pista, não uma sentença. Entender o que move S e o que ele não faz evita conclusões precipitadas.</p>

<h3>O que muda o valor de S (resultados do professor)</h3>
<table>
<tr><th>Fator</th><th>Efeito em S</th><th>Consequência para o poder</th></tr>
<tr><td><b>Mais itens</b></td><td>S aumenta</td><td>reduz o poder para modelos de primeira ordem; aumenta para unidimensional, bifatorial e segunda ordem (bifatorial e segunda ordem só chegam a 90% de poder com 20 itens)</td></tr>
<tr><td><b>Correlação entre fatores maior</b></td><td>S aumenta</td><td>o poder cai para primeira ordem; com φ = 0,75, nunca chega a 90%</td></tr>
<tr><td><b>Policórica no lugar de Pearson</b> (itens ordinais)</td><td>S aumenta um pouco</td><td>mais poder para uni, bifatorial e segunda ordem; para primeira ordem, a de Pearson funciona melhor</td></tr>
<tr><td><b>Menos categorias</b></td><td>S diminui (mais atenuação)</td><td>com itens dicotômicos e poucos itens, S pode ficar abaixo de 3 mesmo na estrutura unidimensional</td></tr>
<tr><td><b>Amostra pequena</b></td><td>S tende a diminuir e fica mais instável (ruído no 2º autovalor)</td><td>intervalos de predição mais largos</td></tr>
</table>

<h3>Limites, ditos pelo próprio professor</h3>
<ul>
<li>S é um <b>índice exploratório</b>: não é um teste de hipóteses (não há valor-p).</li>
<li>Mesmo quando indica dois ou mais fatores, <b>não diz quais itens pertencem a quais fatores</b>.</li>
<li>Os pontos de corte (2 e 3) vêm de simulações em condições específicas (até 20 itens, cargas de 0,5 a 0,8, no máximo dois fatores específicos ou de primeira ordem). Fora delas, não há garantia.</li>
<li>Estruturas intermediárias (primeira ordem com φ alto, bifatorial, segunda ordem) podem ter S na mesma faixa.</li>
</ul>
<p><b>Comentário nosso (a ser confirmado com o professor):</b> a razão entre o primeiro e o segundo autovalor é uma ideia antiga para avaliar unidimensionalidade essencial (por exemplo, Lord, 1980); o que o estudo traz de novo é calibrar pontos de corte por simulação, com limites de predição por condição.</p>

<h3>Agora em R</h3>
<p>Quanto o número de itens e o tamanho da amostra mexem em S num modelo unidimensional? Cargas entre 0,5 e 0,8; correlação de Pearson.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(31)
S_uni &lt;- function(p, n) {
  lam &lt;- seq(.5, .8, length.out = p); it &lt;- paste0("I", 1:p)
  m &lt;- paste0("G =~ ", paste0(lam, "*", it, collapse = " + "), "\nG ~~ 1*G\n",
              paste0(it, " ~~ ", round(1 - lam^2, 4), "*", it, collapse = "\n"))
  mean(replicate(15, { sv &lt;- svd(cor(simulateData(m, sample.nobs = n)))$d; sv[1] / sv[2] }))
}
grade &lt;- expand.grid(itens = c(6, 12, 20), n = c(100, 250, 1000))
grade$S_medio &lt;- round(mapply(S_uni, grade$itens, grade$n), 2)
xtabs(S_medio ~ itens + n, data = grade)       # linhas = nº de itens; colunas = n</pre>
<p>Observe: S cresce com o número de itens (com n = 1000, de 4,1 com 6 itens a 11,0 com 20) e é menor em amostras pequenas (com 20 itens, 8,3 em n = 100 contra 11,0 em n = 1000), porque o ruído amostral engorda o segundo autovalor. Com itens contínuos, até 6 itens passam de 3; com itens dicotômicos, a atenuação derruba S (a mediana com 6 itens dicotômicos fica em 2,5, segundo o professor).</p>

<div class="quiz" data-correta="2">
  <p>Uma escala de 6 itens dicotômicos dá S = 2,5 com Pearson. O que concluir?</p>
  <ol><li>É unidimensional, porque S &gt; 2</li><li>Não dá para concluir: com poucos itens dicotômicos, S pode ser baixo mesmo em estruturas unidimensionais; use policórica, mais itens e AFC</li><li>É primeira ordem, porque S &lt; 3</li></ol>
  <div class="explica">Nas simulações do professor, a mediana de S para 6 itens dicotômicos unidimensionais com Pearson (n = 250) é 2,5.</div>
</div>

<div class="sintese"><ul>
<li>S sobe com mais itens, correlações policóricas e correlação entre fatores; cai com amostra pequena e poucas categorias.</li>
<li>S é exploratório: não é teste e não aloca itens em fatores.</li>
<li>Os cortes 2 e 3 valem em condições parecidas às simuladas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-5',
      titulo: 'Decidindo com AFC: validade fraca e SABIC',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<p>S aponta uma direção. Para decidir, comparamos os modelos candidatos por AFC. O professor propõe um procedimento em duas etapas.</p>

<div class="ideia"><p><b>Etapa 1: descartar modelos inaceitáveis.</b> Rejeita-se o modelo se o limite <i>inferior</i> do IC 90% do RMSEA passa de 0,05 (a <b>validade fraca</b> falha: não dá para sustentar ajuste próximo). A <b>validade forte</b> exigiria o limite <i>superior</i> ≤ 0,05 (mais rígida).</p>
<p><b>Etapa 2: ranquear os sobreviventes.</b> Entre os modelos válidos e convergentes, escolhe-se o de menor <b>SABIC</b> (BIC ajustado pelo tamanho da amostra), que equilibra ajuste e parcimônia.</p></div>

<h3>Um limite estrutural: equivalência</h3>
<p>Com três fatores de primeira ordem, o modelo de <b>segunda ordem</b> tem 3 cargas de segunda ordem para descrever as 3 correlações entre fatores: mesma contagem de parâmetros e mesmo ajuste que o modelo de 3 fatores correlacionados. Nenhum critério de ajuste distingue os dois: nos dados do professor, as escolhas ficaram ~50% para cada um. O que decide é a teoria.</p>

<h3>Resultados do professor (20 itens, 3 fatores)</h3>
<ul>
<li>Dados unidimensionais: o modelo unidimensional é escolhido em 87% das amostras com n = 100, 98% com n = 250 e 100% com n ≥ 400.</li>
<li>Dados bifatoriais: o modelo bifatorial é escolhido em 82% com n = 100 e 100% com n ≥ 250.</li>
<li>Dados de primeira ordem ou segunda ordem: escolha dividida entre os dois (≈ 50% cada), por equivalência. (Numa segunda análise, sem o modelo de segunda ordem entre os candidatos, a primeira ordem foi escolhida em 99% a 100% dos casos a partir de n = 250.)</li>
</ul>

<h3>Agora em R</h3>
<p>Um conjunto de dados de cada população (n = 400), os quatro modelos e as duas etapas:</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
it  &lt;- paste0("I", 1:12)                       # 12 itens
lam &lt;- seq(.5, .8, length.out = 12)            # cargas entre 0,5 e 0,8
fat &lt;- rep(1:3, each = 4)                      # três blocos de 4 itens
res_ind &lt;- paste0(it, " ~~ ", round(1 - lam^2, 4), "*", it, collapse = "\n")   # variâncias residuais
pop_modelo &lt;- function(tipo) {
  if (tipo == "uni")                           # um fator
    return(paste0("G =~ ", paste0(lam, "*", it, collapse = " + "), "\nG ~~ 1*G\n", res_ind))
  if (tipo %in% c("ort", "obl")) {             # três fatores, phi = 0 ou 0,5
    phi &lt;- ifelse(tipo == "ort", 0, .5)
    med &lt;- sapply(1:3, function(k) paste0("F", k, " =~ ", paste0(lam[fat == k], "*", it[fat == k], collapse = " + ")))
    cov &lt;- paste0("F", 1:3, " ~~ 1*F", 1:3, collapse = "\n")
    return(paste0(paste(med, collapse = "\n"), "\n", cov, "\nF1 ~~ ", phi, "*F2\nF1 ~~ ", phi, "*F3\nF2 ~~ ", phi, "*F3\n", res_ind))
  }
  if (tipo == "bif") {                         # geral (0,50) + específico (0,45), ortogonais
    esp &lt;- paste0("S", 1:3, " =~ ", sapply(1:3, function(k) paste0(".45*", it[fat == k], collapse = " + ")), collapse = "\n")
    zer &lt;- "G ~~ 0*S1\nG ~~ 0*S2\nG ~~ 0*S3\nS1 ~~ 0*S2\nS1 ~~ 0*S3\nS2 ~~ 0*S3"
    return(paste0("G =~ ", paste0(".5*", it, collapse = " + "), "\n", esp, "\nG ~~ 1*G\nS1 ~~ 1*S1\nS2 ~~ 1*S2\nS3 ~~ 1*S3\n", zer,
                  "\n", paste0(it, " ~~ ", 1 - .25 - .2025, "*", it, collapse = "\n")))
  }
  # segunda ordem: três fatores de 1ª ordem (cargas 0,65) ligados a um fator geral (0,7)
  med &lt;- sapply(1:3, function(k) paste0("F", k, " =~ ", paste0(".65*", it[fat == k], collapse = " + ")))
  paste0(paste(med, collapse = "\n"), "\nG =~ .7*F1 + .7*F2 + .7*F3\nG ~~ 1*G\n",
         paste0("F", 1:3, " ~~ ", 1 - .49, "*F", 1:3, collapse = "\n"), "\n",
         paste0(it, " ~~ ", 1 - .65^2, "*", it, collapse = "\n"))
}
# quatro modelos candidatos
cand &lt;- list(
  unidimensional = paste0("G =~ ", paste(it, collapse = " + ")),
  primeira_ordem = "F1 =~ I1+I2+I3+I4\nF2 =~ I5+I6+I7+I8\nF3 =~ I9+I10+I11+I12",
  bifatorial     = paste0("G =~ ", paste(it, collapse = " + "),
                          "\nS1 =~ I1+I2+I3+I4\nS2 =~ I5+I6+I7+I8\nS3 =~ I9+I10+I11+I12"),
  segunda_ordem  = "F1 =~ I1+I2+I3+I4\nF2 =~ I5+I6+I7+I8\nF3 =~ I9+I10+I11+I12\nG =~ F1+F2+F3")
seleciona &lt;- function(d) {
  tab &lt;- t(sapply(names(cand), function(nm) {
    f &lt;- suppressWarnings(cfa(cand[[nm]], data = d, orthogonal = (nm == "bifatorial")))
    if (!lavInspect(f, "converged")) return(c(chisq = NA, df = NA, rmsea.ci.lower = NA, sabic = NA))
    fm &lt;- fitMeasures(f, c("chisq", "df", "rmsea.ci.lower", "bic2"))   # bic2 = SABIC
    c(chisq = fm[[1]], df = fm[[2]], rmsea.ci.lower = fm[[3]], sabic = fm[[4]])
  }))
  valido &lt;- !is.na(tab[, "rmsea.ci.lower"]) &amp; tab[, "rmsea.ci.lower"] &lt;= .05   # etapa 1: validade fraca
  escolhido &lt;- if (any(valido)) names(which.min(ifelse(valido, tab[, "sabic"], Inf))) else NA   # etapa 2: menor SABIC
  list(tabela = round(tab, 3), escolhido = escolhido)
}
set.seed(5)
for (t in c("uni", "obl", "bif")) {
  r &lt;- seleciona(simulateData(pop_modelo(t), sample.nobs = 400))
  cat("\nPopulação:", t, " | modelo escolhido:", r$escolhido, "\n")
  print(r$tabela)
}
</pre>
<p>Observe: com dados unidimensionais, o unidimensional tem o menor SABIC (11 874) e o bifatorial não converge (não há fatores específicos para estimar). Com dados oblíquos ou bifatoriais, o unidimensional é descartado (limite inferior do RMSEA de 0,10 e 0,11). A primeira e a segunda ordem têm o mesmo χ² e o mesmo SABIC: o "escolhido" entre elas é arbitrário (diferenças numéricas da ordem de 10<sup>−10</sup>). Nos dados bifatoriais, o modelo de primeira ordem vence o bifatorial pelo SABIC (12 408 contra 12 422): com 12 itens e n = 400, o bifatorial não é recuperado, em linha com o que o professor diz sobre poder.</p>

<div class="quiz" data-correta="3">
  <p>Por que o modelo de segunda ordem com três fatores de primeira ordem e o de três fatores correlacionados não são distinguíveis por ajuste?</p>
  <ol><li>Porque usam dados diferentes</li><li>Porque o SABIC não funciona com três fatores</li><li>Porque têm o mesmo número de parâmetros e geram a mesma matriz implícita (são equivalentes)</li></ol>
  <div class="explica">Só a teoria (e a utilidade do fator geral) pode justificar uma ou outra.</div>
</div>

<div class="sintese"><ul>
<li>Etapa 1: descartar modelos com limite inferior do IC 90% do RMSEA &gt; 0,05 ou sem convergência.</li>
<li>Etapa 2: menor SABIC entre os válidos.</li>
<li>Primeira ordem × segunda ordem (3 fatores) são equivalentes; bifatorial exige n e itens maiores.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-6',
      titulo: 'Planejando a validação de construto',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<p>Validar um construto não é rodar uma análise: é montar um argumento com várias evidências. O índice S e a seleção de modelos são só uma parte dele, a da <b>estrutura interna</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> planeje a validação <i>antes</i> de coletar: quais estruturas concorrentes, que tamanho de amostra dá poder para distingui-las, e que critérios você aceitará. Um estudo de simulação, como o desta aula, serve de ferramenta de planejamento.</p></div>

<h3>Roteiro</h3>
<table>
<tr><th>Etapa</th><th>Pergunta</th><th>Ferramenta (capítulo)</th></tr>
<tr><td>1. Teoria e itens</td><td>que dimensões esperamos? que estruturas rivais?</td><td>construção de escalas (cap. 3)</td></tr>
<tr><td>2. Descrição e dados</td><td>categorias, assimetria, faltantes, n</td><td>tabelas, correlações (cap. 2; cap. 7)</td></tr>
<tr><td>3. Exploração da dimensionalidade</td><td>quantas dimensões?</td><td>índice S, AFE, análise paralela (cap. 5, 9)</td></tr>
<tr><td>4. Modelos concorrentes</td><td>qual estrutura ajusta e é parcimoniosa?</td><td>AFC: validade fraca + SABIC (cap. 6, 9)</td></tr>
<tr><td>5. Qualidade dos itens e fatores</td><td>cargas, AVE, validade discriminante</td><td>AFC (cap. 6)</td></tr>
<tr><td>6. Confiabilidade</td><td>os escores são precisos?</td><td>alfa, ômega (cap. 4)</td></tr>
<tr><td>7. Itens em detalhe</td><td>dificuldade, discriminação, informação</td><td>TRI (cap. 8)</td></tr>
<tr><td>8. Replicação</td><td>vale em outra amostra e em subgrupos?</td><td>amostra independente, invariância</td></tr>
</table>

<h3>Dimensionando a amostra com simulação</h3>
<ul>
<li>Escreva o <b>modelo populacional plausível</b> (número de itens, cargas, correlações entre fatores, categorias).</li>
<li>Gere muitas amostras para vários \( n \); aplique o método; calcule a <b>taxa de recuperação da estrutura</b>.</li>
<li>Escolha o menor \( n \) com taxa ≥ 90% (convenção usada pelo professor). Com 10 000 réplicas por condição as taxas são precisas; use poucas réplicas só para exploração.</li>
<li>Lembre-se: o poder cai quando os fatores são muito correlacionados e com poucos itens, e é menor para bifatorial e segunda ordem.</li>
</ul>

<h3>Agora em R</h3>
<p>Um exemplo de planejamento: com 12 itens (cargas de 0,5 a 0,8) e dois fatores de 6 itens correlacionados (φ = 0,3), qual a taxa com que o primeiro autovalor sozinho "parece" um fator dominante (S &gt; 3)? Quanto menor, mais fácil distinguir dois fatores de um só.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(8)
it &lt;- c(paste0("a", 1:6), paste0("b", 1:6)); lam &lt;- rep(seq(.5, .8, length.out = 6), 2)
S_dois &lt;- function(phi, n, reps = 15) {
  m &lt;- paste0("F1 =~ ", paste0(lam[1:6], "*", it[1:6], collapse = " + "),
              "\nF2 =~ ", paste0(lam[7:12], "*", it[7:12], collapse = " + "),
              "\nF1 ~~ 1*F1\nF2 ~~ 1*F2\nF1 ~~ ", phi, "*F2\n",
              paste0(it, " ~~ ", round(1 - lam^2, 4), "*", it, collapse = "\n"))
  mean(replicate(reps, { sv &lt;- svd(cor(simulateData(m, sample.nobs = n)))$d; sv[1] / sv[2] &gt; 3 }))
}
grade &lt;- expand.grid(phi = c(.3, .6, .8), n = c(100, 400))
grade$prop_S_maior_3 &lt;- mapply(S_dois, grade$phi, grade$n)
xtabs(prop_S_maior_3 ~ phi + n, data = grade)</pre>
<p>Observe: com φ = 0,3, nenhuma amostra passa de S = 3; com φ = 0,6, 40% (n = 100) e 53% (n = 400); com φ = 0,8, 93% e 100%. Quanto maior φ, mais difícil enxergar dois fatores, e aumentar n não ajuda: é uma propriedade da estrutura, não só do ruído (com n maior, o S só se estabiliza em torno do valor populacional).</p>

<div class="quiz" data-correta="1">
  <p>Qual é o papel de uma simulação no planejamento da validação?</p>
  <ol><li>Estimar, antes da coleta, o n e o número de itens necessários para recuperar a estrutura com poder aceitável</li><li>Substituir a coleta de dados</li><li>Garantir que a escala é válida</li></ol>
  <div class="explica">A simulação informa o desempenho do método sob modelos plausíveis; a validade continua dependendo de dados reais e de vários tipos de evidência.</div>
</div>

<div class="sintese"><ul>
<li>Validade de construto = várias evidências; S e AFC cobrem a estrutura interna.</li>
<li>Planeje n e itens por simulação, com meta de 90% de recuperação.</li>
<li>Replique em amostra independente.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-7',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Os dois maiores autovalores de uma matriz de correlações são 4,2 e 1,1. Calcule S e classifique pelas regras do professor.</p>
  <details><summary>Dica</summary><p>S = primeiro / segundo.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>S = 4,2/1,1 = 3,82.</p>
    <p><b>Resposta:</b> S &gt; 3: sugere estrutura unidimensional (ainda a conferir por AFC).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Um fator único, 20 itens com λ = 0,60 (população). Calcule S.</p>
  <details><summary>Dica</summary><p>S = 1 + pλ²/(1 − λ²).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>λ² = 0,36; S = 1 + 20 × 0,36/0,64 = 1 + 11,25 = 12,25.</p>
    <p><b>Resposta:</b> S = 12,25 (muito acima de 3). Em amostras, vem menor por causa do ruído e de cargas desiguais.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Três fatores de 5 itens, λ = 0,70 e correlação 0,40 entre os fatores. Qual S populacional? O que a regra do professor sugeriria?</p>
  <details><summary>Dica</summary><p>\( S=\dfrac{1-\lambda^2+m\lambda^2[1+(k-1)\phi]}{1-\lambda^2+m\lambda^2(1-\phi)} \) com m = 5, k = 3.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>λ² = 0,49. Numerador: 0,51 + 5 × 0,49 × (1 + 2 × 0,4) = 0,51 + 2,45 × 1,8 = 4,92. Denominador: 0,51 + 2,45 × 0,6 = 1,98. S = 2,48.</p>
    <p><b>Resposta:</b> S ≈ 2,5: faixa "hierárquica" (2 &lt; S ≤ 3), embora a estrutura verdadeira seja de primeira ordem. Exemplo de como as estruturas intermediárias se confundem.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Um colega calcula S com a matriz de <i>covariâncias</i> de itens com escalas diferentes (alguns de 1 a 5, outros de 0 a 100). Qual o problema?</p>
  <details><summary>Dica</summary><p>O que domina o primeiro valor singular?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Os itens de 0 a 100 têm variâncias enormes e dominam o primeiro valor singular: S reflete a escala, não a estrutura latente.</p>
    <p><b>Resposta:</b> use a matriz de correlações (itens padronizados).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Em uma AFC, o modelo unidimensional tem RMSEA = 0,09 (IC 90%: 0,07 a 0,11); o de três fatores correlacionados, 0,04 (0,02 a 0,06); o bifatorial não converge; o de segunda ordem, idêntico ao de três fatores. Aplique as duas etapas.</p>
  <details><summary>Dica</summary><p>Limite inferior do IC ≤ 0,05 = validade fraca.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Etapa 1: unidimensional cai (limite inferior 0,07 &gt; 0,05); bifatorial cai (não converge). Sobram três fatores correlacionados e segunda ordem (limite inferior 0,02).</p>
    <p>Etapa 2: os dois têm o mesmo SABIC (modelos equivalentes).</p>
    <p><b>Resposta:</b> a estrutura de três dimensões é sustentada; escolher entre primeira e segunda ordem exige teoria (há um fator geral que faça sentido?).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Por que um S abaixo de 2 em uma escala de 6 itens com n = 80 merece cautela?</p>
  <details><summary>Dica</summary><p>Pense em ruído amostral e no poder do índice.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Com poucos itens e n pequeno, o ruído amostral infla o segundo autovalor e S fica instável (intervalos de predição largos). Além disso, os pontos de corte foram calibrados em amostras maiores (a partir de n = 100) e com mais itens.</p>
    <p><b>Resposta:</b> o S baixo pode refletir ruído, atenuação (se os itens forem categóricos) ou falta de poder, e não, necessariamente, dois fatores.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7. (R)</b> Simule n = 500 de um fator único (10 itens, cargas de 0,5 a 0,8), categorize em 5 níveis e compare S com os dados contínuos, com Pearson nos códigos e com policórica.</p>
  <details><summary>Dica</summary><p>findInterval para categorizar; lavCor(..., ordered = ...) para a policórica.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(12)
lam &lt;- seq(.5, .8, length.out = 10); it &lt;- paste0("I", 1:10)
m &lt;- paste0("G =~ ", paste0(lam, "*", it, collapse = " + "), "\nG ~~ 1*G\n",
            paste0(it, " ~~ ", round(1 - lam^2, 4), "*", it, collapse = "\n"))
d  &lt;- simulateData(m, sample.nobs = 500)
dc &lt;- as.data.frame(lapply(d, function(x) findInterval(x, c(-1.2, -.4, .4, 1.2)) + 1))
S2 &lt;- function(R) { sv &lt;- svd(R)$d; sv[1] / sv[2] }
round(c(continuo = S2(cor(d)), pearson5 = S2(cor(dc)),
        policorica = S2(lavCor(dc, ordered = names(dc)))), 2)</pre>
    <p><b>Resposta:</b> contínuo 5,82; Pearson sobre os 5 níveis 5,35; policórica 5,79. A categorização atenua S na matriz de Pearson, e a policórica o recupera quase por inteiro.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>8. (R)</b> Dois fatores de 5 itens (λ = 0,65, n = 300). Calcule a mediana de S (30 réplicas) para φ = 0, 0,3, 0,6 e 0,9.</p>
  <details><summary>Dica</summary><p>Escreva o modelo com paste0 e use replicate.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(4)
Sphi &lt;- function(phi, n = 300) {
  itens &lt;- c(paste0("a", 1:5), paste0("b", 1:5))
  mod &lt;- paste0("F1 =~ .65*a1+.65*a2+.65*a3+.65*a4+.65*a5\nF2 =~ .65*b1+.65*b2+.65*b3+.65*b4+.65*b5\n",
                "F1 ~~ 1*F1\nF2 ~~ 1*F2\nF1 ~~ ", phi, "*F2\n",
                paste0(itens, " ~~ ", 1 - .65^2, "*", itens, collapse = "\n"))
  median(replicate(30, { sv &lt;- svd(cor(simulateData(mod, sample.nobs = n)))$d; sv[1] / sv[2] }))
}
round(sapply(c(0, .3, .6, .9), Sphi), 2)</pre>
    <p><b>Resposta:</b> 1,11; 1,64; 2,60; 5,46. Com φ = 0,9, o S passa de 3 e a regra sugere "unidimensional": dois fatores quase idênticos são, na prática, um.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9. (R)</b> Para um modelo unidimensional com cargas de 0,5 a 0,8 e itens contínuos, qual a proporção de amostras com S &gt; 3 para 6, 10 e 20 itens (n = 250)?</p>
  <details><summary>Dica</summary><p>Reaproveite o código de simulação e mude o número de itens.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(4)
S_cls &lt;- function(p, n = 250, reps = 40) {
  lam &lt;- seq(.5, .8, length.out = p); it &lt;- paste0("I", 1:p)
  m &lt;- paste0("G =~ ", paste0(lam, "*", it, collapse = " + "), "\nG ~~ 1*G\n",
              paste0(it, " ~~ ", round(1 - lam^2, 4), "*", it, collapse = "\n"))
  mean(replicate(reps, { sv &lt;- svd(cor(simulateData(m, sample.nobs = n)))$d; sv[1] / sv[2] &gt; 3 }))
}
sapply(c(6, 10, 20), S_cls)</pre>
    <p><b>Resposta:</b> 100% nos três casos: com itens contínuos e cargas de 0,5 a 0,8, S passa de 3 mesmo com 6 itens. O problema aparece com itens dicotômicos (a mediana com 6 itens cai a 2,5, na tabela do professor).</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '9-8',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1413910',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>Problema</td><td>escolher entre uni, ortogonal, oblíquo, bifatorial e segunda ordem</td><td>—</td></tr>
<tr><td>Índice S</td><td>\( S=\sigma_1/\sigma_2 \) da matriz de correlações (valores singulares = autovalores)</td><td><code>svd(cor(d))$d</code></td></tr>
<tr><td>Policórica</td><td>itens ordinais: S com correlação policórica</td><td><code>lavCor(d, ordered = names(d))</code></td></tr>
<tr><td>Fórmulas (população)</td><td>1 fator: \( 1+p\lambda^2/(1-\lambda^2) \); k blocos: ver seção 9-2</td><td>—</td></tr>
<tr><td>Regras do professor</td><td>S ≤ 2 primeira ordem; 2 &lt; S ≤ 3 hierárquico; S &gt; 3 unidimensional</td><td><code>cut(S, c(-Inf, 2, 3, Inf))</code></td></tr>
<tr><td>Simulação</td><td>gerar dados de modelos conhecidos; medir a taxa de acerto</td><td><code>simulateData(modelo, sample.nobs = n)</code></td></tr>
<tr><td>Seleção por AFC</td><td>1) validade fraca (RMSEA IC inf. ≤ 0,05); 2) menor SABIC</td><td><code>fitMeasures(f, c("rmsea.ci.lower", "bic2"))</code></td></tr>
<tr><td>Equivalência</td><td>3 fatores correlacionados ≡ segunda ordem com 3 fatores</td><td>mesmo χ² e df</td></tr>
<tr><td>Limites de S</td><td>exploratório; não aloca itens; cortes válidos em condições simuladas</td><td>—</td></tr>
<tr><td>Planejamento</td><td>simular antes de coletar; n para ≥ 90% de recuperação</td><td><code>replicate(...)</code></td></tr>
</table>
<p>Referências: Siqueira, J. O., Moraes, Y. e Silveira, P. (2026), tutorial RPubs sobre o índice S; Brown (2015); Bonifay e Cai (2017), <i>Multivariate Behavioral Research</i> 52(4); Rhemtulla, Brosseau-Liard e Savalei (2012).</p>
`,
    },
  ],
});
