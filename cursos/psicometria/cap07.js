registrarCapitulo('psicometria', {
  n: 7,
  titulo: 'Itens dicotômicos e ordinais na análise fatorial',
  objetivos: [
    'Explicar por que a correlação de Pearson subestima a relação entre itens dicotômicos e ordinais',
    'Entender a variável latente subjacente, os limiares e as correlações tetracórica e policórica',
    'Usar WLSMV/DWLS (ordered= no lavaan) e saber quando tratar itens como contínuos',
    'Converter cargas e limiares em parâmetros a e b de TRI',
    'Conduzir uma AFE/AFC com itens dicotômicos, casos mistos e dados faltantes',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '7-1',
      titulo: 'Por que Pearson falha com itens dicotômicos e ordinais',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>Duas perguntas de "sim/não" medem a mesma coisa, e as pessoas que respondem "sim" a uma tendem a responder "sim" à outra. Mesmo assim, a correlação entre as duas respostas (o coeficiente \( \phi \)) pode sair baixa. A culpa é do formato de resposta, não do construto.</p>

<div class="ideia"><p><b>Ideia central:</b> a correlação de Pearson supõe variáveis contínuas. Com poucas categorias, a variável observada é uma versão "grosseira" da característica que existe de verdade; a correlação entre as versões grosseiras é <b>menor</b> que a correlação entre as características (atenuação). E ela depende de onde o item corta a população.</p></div>

<p>Imagine duas características latentes com correlação real \( \rho=0{,}6 \). Dicotomizamos cada uma em um ponto de corte (limiar). A tabela vem de uma simulação com 100 000 pessoas:</p>
<table>
<tr><th>Cortes (z)</th><th>% de "1" nos itens</th><th>φ (Pearson)</th><th>Correlação tetracórica</th></tr>
<tr><td>0 e 0</td><td>50% e 50%</td><td>0,41</td><td>0,60</td></tr>
<tr><td>1 e 1</td><td>16% e 16%</td><td>0,35</td><td>0,60</td></tr>
<tr><td>−1 e 1</td><td>84% e 16%</td><td>0,18</td><td>0,60</td></tr>
<tr><td>1,5 e 1,5</td><td>7% e 7%</td><td>0,29</td><td>0,60</td></tr>
<tr><td>−1,5 e 1,5</td><td>93% e 7%</td><td>0,07</td><td>0,58</td></tr>
</table>
<p>O φ nunca chega perto de 0,60 e despenca quando os itens têm dificuldades muito diferentes. Isso acontece porque o φ máximo possível entre dois itens binários é limitado pelas proporções marginais: um item fácil e um difícil não conseguem concordar muito.</p>

<div class="atencao"><p><b>Consequência:</b> itens com dificuldades diferentes gerariam, na matriz de Pearson, correlações baixas e dependentes da dificuldade. Na AFE isso produz <b>fatores de dificuldade</b>: um fator extra que agrupa itens fáceis e outro que agrupa itens difíceis, sem sentido psicológico (veja a seção 7-5). O mesmo, mais suave, ocorre com itens ordinais de poucas categorias (≤ 4) ou muito assimétricos.</p></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="psych">library(psych)
set.seed(1)
n &lt;- 100000; rho &lt;- .6
y1 &lt;- rnorm(n); y2 &lt;- rho * y1 + sqrt(1 - rho^2) * rnorm(n)   # latentes com correlação 0,6
cenarios &lt;- list(c(0, 0), c(1, 1), c(-1, 1), c(1.5, 1.5), c(-1.5, 1.5))
r &lt;- t(sapply(cenarios, function(tt) {
  u1 &lt;- as.integer(y1 &gt; tt[1]); u2 &lt;- as.integer(y2 &gt; tt[2])    # dicotomiza em cada corte
  c(p1 = mean(u1), p2 = mean(u2), phi = cor(u1, u2),
    tetra = tetrachoric(cbind(u1, u2))$rho[1, 2])
}))
round(r, 3)</pre>
<p>Observe: a coluna phi oscila entre 0,07 e 0,41 conforme os cortes; a coluna tetra fica em 0,60 (valor verdadeiro) quase sempre.</p>

<div class="quiz" data-correta="3">
  <p>Dois itens dicotômicos medem construtos com correlação real 0,60, mas um é muito fácil e o outro muito difícil. O que esperar de φ?</p>
  <ol><li>Um valor ≈ 0,60</li><li>Um valor maior que 0,60</li><li>Um valor bem abaixo de 0,60</li></ol>
  <div class="explica">Com marginais muito diferentes, o φ máximo é pequeno e a correlação observada é fortemente atenuada.</div>
</div>

<div class="sintese"><ul>
<li>Itens categóricos são versões grosseiras de variáveis contínuas; Pearson subestima a relação.</li>
<li>A atenuação depende dos limiares (dificuldades), criando artefatos na AFE.</li>
<li>A correlação tetracórica/policórica estima a correlação das variáveis subjacentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-2',
      titulo: 'A variável latente subjacente e os limiares',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>Uma escala Likert de cinco pontos pergunta "o quanto você concorda?". A pessoa tem, na cabeça, um grau contínuo de concordância. O item a obriga a escolher uma caixinha.</p>

<div class="ideia"><p><b>Ideia central:</b> a resposta observada \( y \) é uma categorização de uma variável latente contínua \( y^{*} \), normal padrão. Os <b>limiares</b> \( \tau_1\lt\tau_2\lt\dots \) são os pontos de corte:
\[ y=k \iff \tau_{k-1}\lt y^{*}\le\tau_{k}, \qquad \tau_0=-\infty,\ \tau_K=+\infty. \]
Um item com \( K \) categorias tem \( K-1 \) limiares.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 620 250" width="620" style="max-width:100%;height:auto" font-family="inherit" font-size="13"><defs><marker id="m3_0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs><path d="M40,190 L40,189.7 L43.9,189.7 L47.9,189.6 L51.8,189.6 L55.7,189.5 L59.6,189.4 L63.6,189.3 L67.5,189.2 L71.4,189 L75.4,188.9 L79.3,188.7 L83.2,188.5 L87.1,188.2 L91.1,187.9 L95,187.6 L98.9,187.3 L102.9,186.9 L106.8,186.4 L110.7,185.9 L114.6,185.4 L118.6,184.7 L122.5,184 L126.4,183.3 L130.4,182.4 L134.3,181.5 L138.2,180.5 L142.1,179.4 L146.1,178.1 L150,176.8 L153.9,175.4 L157.9,173.8 L161.8,172.1 L165.7,170.3 L169.6,168.4 L173.6,166.3 L177.5,164.1 L181.4,161.8 L185.4,159.3 L189.3,156.7 L193.2,154 L197.1,151.1 L201.1,148.2 L205,145.1 L208.9,141.9 L212.9,138.6 L214.3,137.4 L214.3,190 Z" style="fill:var(--c1);opacity:.35;stroke:none"/><text x="127.2" y="224" text-anchor="middle" style="fill:var(--c1);font-size:12px;font-weight:700">categoria 1</text><text x="127.2" y="240" text-anchor="middle" style="fill:currentColor;font-size:12px;">10%</text><path d="M214.3,190 L214.3,137.4 L218.2,133.9 L222.2,130.5 L226.1,126.9 L230,123.3 L233.9,119.7 L237.9,116.1 L241.8,112.5 L245.7,108.9 L249.7,105.3 L253.6,101.8 L257.5,98.4 L261.4,95.1 L265.4,92 L269.3,88.9 L273.2,86.1 L277.2,83.4 L281.1,81 L284.7,78.9 L284.7,190 Z" style="fill:var(--c2);opacity:.35;stroke:none"/><text x="249.5" y="224" text-anchor="middle" style="fill:var(--c2);font-size:12px;font-weight:700">categoria 2</text><text x="249.5" y="240" text-anchor="middle" style="fill:currentColor;font-size:12px;">25%</text><path d="M284.7,190 L284.7,78.9 L288.7,76.9 L292.6,75.1 L296.5,73.6 L300.4,72.4 L304.4,71.4 L308.3,70.8 L312.2,70.4 L316.2,70.3 L320.1,70.6 L324,71.1 L327.9,71.9 L331.9,73 L335.8,74.4 L339.7,76.1 L343.7,78 L347.6,80.2 L351.5,82.6 L355.4,85.2 L356.2,85.7 L356.2,190 Z" style="fill:var(--c3);opacity:.35;stroke:none"/><text x="320.5" y="224" text-anchor="middle" style="fill:var(--c3);font-size:12px;font-weight:700">categoria 3</text><text x="320.5" y="240" text-anchor="middle" style="fill:currentColor;font-size:12px;">35%</text><path d="M356.2,190 L356.2,85.7 L360.1,88.5 L364.1,91.5 L368,94.7 L371.9,97.9 L375.8,101.3 L379.8,104.8 L383.7,108.3 L387.6,111.9 L391.6,115.6 L395.5,119.2 L399.4,122.8 L403.3,126.4 L407.3,129.9 L411.2,133.4 L415.1,136.9 L415.7,137.4 L415.7,190 Z" style="fill:var(--c4);opacity:.35;stroke:none"/><text x="386" y="224" text-anchor="middle" style="fill:var(--c4);font-size:12px;font-weight:700">categoria 4</text><text x="386" y="240" text-anchor="middle" style="fill:currentColor;font-size:12px;">20%</text><path d="M415.7,190 L415.7,137.4 L419.6,140.7 L423.6,143.9 L427.5,147 L431.4,150.1 L435.3,153 L439.3,155.7 L443.2,158.4 L447.1,160.9 L451.1,163.3 L455,165.5 L458.9,167.6 L462.8,169.6 L466.8,171.5 L470.7,173.2 L474.6,174.8 L478.6,176.3 L482.5,177.7 L486.4,178.9 L490.3,180.1 L494.3,181.1 L498.2,182.1 L502.1,183 L506.1,183.8 L510,184.5 L513.9,185.1 L517.8,185.7 L521.8,186.2 L525.7,186.7 L529.6,187.1 L533.6,187.5 L537.5,187.8 L541.4,188.1 L545.3,188.4 L549.3,188.6 L553.2,188.8 L557.1,189 L561.1,189.1 L565,189.2 L568.9,189.4 L572.8,189.5 L576.8,189.5 L580.7,189.6 L584.6,189.7 L588.6,189.7 L590,189.7 L590,190 Z" style="fill:var(--c5);opacity:.35;stroke:none"/><text x="502.8" y="224" text-anchor="middle" style="fill:var(--c5);font-size:12px;font-weight:700">categoria 5</text><text x="502.8" y="240" text-anchor="middle" style="fill:currentColor;font-size:12px;">10%</text><path d="M40,189.7 L43.9,189.7 L47.9,189.6 L51.8,189.6 L55.7,189.5 L59.6,189.4 L63.6,189.3 L67.5,189.2 L71.4,189 L75.4,188.9 L79.3,188.7 L83.2,188.5 L87.1,188.2 L91.1,187.9 L95,187.6 L98.9,187.3 L102.9,186.9 L106.8,186.4 L110.7,185.9 L114.6,185.4 L118.6,184.7 L122.5,184 L126.4,183.3 L130.4,182.4 L134.3,181.5 L138.2,180.5 L142.1,179.4 L146.1,178.1 L150,176.8 L153.9,175.4 L157.9,173.8 L161.8,172.1 L165.7,170.3 L169.6,168.4 L173.6,166.3 L177.5,164.1 L181.4,161.8 L185.4,159.3 L189.3,156.7 L193.2,154 L197.1,151.1 L201.1,148.2 L205,145.1 L208.9,141.9 L212.9,138.6 L216.8,135.2 L220.7,131.7 L224.6,128.2 L228.6,124.6 L232.5,121 L236.4,117.4 L240.4,113.8 L244.3,110.2 L248.2,106.6 L252.1,103.1 L256.1,99.7 L260,96.3 L263.9,93.1 L267.9,90 L271.8,87.1 L275.7,84.4 L279.6,81.8 L283.6,79.5 L287.5,77.4 L291.4,75.6 L295.4,74 L299.3,72.7 L303.2,71.7 L307.1,70.9 L311.1,70.5 L315,70.3 L318.9,70.5 L322.9,70.9 L326.8,71.7 L330.7,72.7 L334.6,74 L338.6,75.6 L342.5,77.4 L346.4,79.5 L350.4,81.8 L354.3,84.4 L358.2,87.1 L362.1,90 L366.1,93.1 L370,96.3 L373.9,99.7 L377.9,103.1 L381.8,106.6 L385.7,110.2 L389.6,113.8 L393.6,117.4 L397.5,121 L401.4,124.6 L405.4,128.2 L409.3,131.7 L413.2,135.2 L417.1,138.6 L421.1,141.9 L425,145.1 L428.9,148.2 L432.9,151.1 L436.8,154 L440.7,156.7 L444.6,159.3 L448.6,161.8 L452.5,164.1 L456.4,166.3 L460.4,168.4 L464.3,170.3 L468.2,172.1 L472.1,173.8 L476.1,175.4 L480,176.8 L483.9,178.1 L487.9,179.4 L491.8,180.5 L495.7,181.5 L499.6,182.4 L503.6,183.3 L507.5,184 L511.4,184.7 L515.4,185.4 L519.3,185.9 L523.2,186.4 L527.1,186.9 L531.1,187.3 L535,187.6 L538.9,187.9 L542.9,188.2 L546.8,188.5 L550.7,188.7 L554.6,188.9 L558.6,189 L562.5,189.2 L566.4,189.3 L570.4,189.4 L574.3,189.5 L578.2,189.6 L582.1,189.6 L586.1,189.7 L590,189.7" fill="none" style="stroke:currentColor;stroke-width:2"/><line x1="40" y1="190" x2="590" y2="190" style="stroke:currentColor"/><line x1="214.3" y1="190" x2="214.3" y2="54" style="stroke:currentColor;stroke-dasharray:4 3"/><text x="214.3" y="48" text-anchor="middle" style="fill:currentColor;font-size:11px;font-weight:700">τ1 = -1,28</text><line x1="284.7" y1="190" x2="284.7" y2="54" style="stroke:currentColor;stroke-dasharray:4 3"/><text x="284.7" y="48" text-anchor="middle" style="fill:currentColor;font-size:11px;font-weight:700">τ2 = -0,39</text><line x1="356.2" y1="190" x2="356.2" y2="54" style="stroke:currentColor;stroke-dasharray:4 3"/><text x="356.2" y="48" text-anchor="middle" style="fill:currentColor;font-size:11px;font-weight:700">τ3 = 0,52</text><line x1="415.7" y1="190" x2="415.7" y2="54" style="stroke:currentColor;stroke-dasharray:4 3"/><text x="415.7" y="48" text-anchor="middle" style="fill:currentColor;font-size:11px;font-weight:700">τ4 = 1,28</text><text x="310" y="14" text-anchor="middle" style="fill:var(--muted);font-size:12px;">variável latente y* ~ N(0, 1): o que se vê é só a categoria</text><text x="590" y="204" text-anchor="end" style="fill:currentColor;font-size:12px;">y*</text></svg>
<figcaption>Cinco categorias: 10%, 25%, 35%, 20% e 10% das pessoas. Os limiares são os quantis acumulados da normal.</figcaption>
</figure>

<h3>Do percentual ao limiar</h3>
<p>Não se observa \( y^{*} \), mas as proporções por categoria. Se \( P(y\le k)=p_k \) (proporção acumulada), então \( \tau_k=\Phi^{-1}(p_k) \). No exemplo: acumulados 0,10; 0,35; 0,70; 0,90 dão limiares −1,28; −0,39; 0,52; 1,28. Itens "fáceis" ou de concordância alta têm limiares baixos (poucas pessoas abaixo); itens "difíceis" têm limiares altos.</p>
<div class="exemplo"><h4>Um item dicotômico</h4>
<p>Se 84% acertam um item, só 16% ficam abaixo do corte: \( \tau=\Phi^{-1}(0{,}16)=-0{,}99 \). Se só 16% acertam, \( \tau=\Phi^{-1}(0{,}84)=+0{,}99 \). O limiar é a <b>dificuldade</b> do item na escala do traço latente (veja a seção 7-6).</p></div>

<h3>Agora em R</h3>
<pre class="r">p_cat &lt;- c(.10, .25, .35, .20, .10)          # proporção em cada uma das 5 categorias
acum &lt;- cumsum(p_cat)[-5]                    # proporções acumuladas (4 limiares)
round(qnorm(acum), 3)                        # limiares
# o caminho inverso: dados os limiares, de volta às proporções
tau &lt;- qnorm(acum)
round(diff(c(0, pnorm(tau), 1)), 3)
# item dicotômico com 84% de acertos
round(qnorm(1 - .84), 2)</pre>
<p>Observe: os limiares −1,282, −0,385, 0,524 e 1,282, e as proporções de volta (0,10; 0,25; 0,35; 0,20; 0,10). O limiar do item com 84% de acerto é −0,99.</p>

<div class="quiz" data-correta="1">
  <p>Um item com 4 categorias de resposta tem quantos limiares?</p>
  <ol><li>3</li><li>4</li><li>2</li></ol>
  <div class="explica">K categorias exigem K − 1 pontos de corte para separá-las.</div>
</div>

<div class="sintese"><ul>
<li>y é a categorização de y* ~ N(0, 1) por limiares τ.</li>
<li>τ<sub>k</sub> = Φ⁻¹(proporção acumulada até k).</li>
<li>No item dicotômico, o único limiar mede a dificuldade.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-3',
      titulo: 'Correlações tetracórica e policórica',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>Se não observamos as variáveis latentes, como estimar a correlação entre elas? Procurando a correlação \( \rho \) que, junto com os limiares, melhor reproduz a tabela de contagens observada.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>tetracórica</b> (dois itens dicotômicos) e a <b>policórica</b> (itens ordinais) são estimativas de máxima verossimilhança da correlação \( \rho \) de uma normal bivariada latente, dado que as duas variáveis foram cortadas nos limiares. Primeiro estimam-se os limiares pelas marginais; depois \( \rho \) pela tabela cruzada.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 380 300" width="380" style="max-width:100%;height:auto" font-family="inherit" font-size="13"><defs><marker id="m4_0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/></marker></defs><line x1="40" y1="150" x2="340" y2="150" style="stroke:currentColor;stroke-dasharray:4 3"/><line x1="190" y1="15" x2="190" y2="285" style="stroke:currentColor;stroke-dasharray:4 3"/><circle cx="154.2" cy="169.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="156.8" cy="189.2" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="191.5" cy="162.1" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="226.8" cy="158.9" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="196.5" cy="218.1" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="183.1" cy="183.2" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="206.6" cy="165.8" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="176.4" cy="177.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="173.3" cy="171.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="216.3" cy="147.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="140.6" cy="162.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="208.9" cy="167" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="227" cy="108.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="177.1" cy="201.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="123.1" cy="184.7" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="170.3" cy="173.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="146.3" cy="190.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="177.1" cy="157.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="161.9" cy="206.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="212.4" cy="106.1" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="103.3" cy="139.6" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="190.8" cy="128.8" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="142" cy="115.8" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="207.6" cy="125.4" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="184.6" cy="152" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="294.4" cy="86" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="154.5" cy="168.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="192.1" cy="109.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="95.2" cy="101.8" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="228.6" cy="48.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="272.5" cy="118.8" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="202.7" cy="199.9" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="203.6" cy="148.8" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="243.2" cy="54.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="154.7" cy="154" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="204.8" cy="137.4" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="160.5" cy="175.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="171.5" cy="210.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="169" cy="198.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="171.6" cy="185.5" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="158.7" cy="161.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="220.6" cy="127.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="218.4" cy="172.6" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="221.2" cy="115.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="219.4" cy="164.8" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="140.6" cy="195.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="224.4" cy="183.1" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="176.1" cy="153" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="152.1" cy="160.3" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="214.8" cy="142.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="203.2" cy="163.3" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="219.7" cy="73.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="270.3" cy="25.8" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="233.5" cy="82.4" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="152.6" cy="228.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="185.5" cy="147.8" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="135.9" cy="170.7" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="219.7" cy="72" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="228.5" cy="177.6" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="266.3" cy="140.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="140.5" cy="174.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="165.9" cy="47.4" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="241.3" cy="67.3" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="192.9" cy="120.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="194" cy="176.5" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="134.3" cy="223.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="181.4" cy="176.3" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="217.4" cy="113.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="131.1" cy="173.5" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="248" cy="78.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="187.1" cy="149.2" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="196.1" cy="127.8" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="196" cy="154.6" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="141.9" cy="194.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="186.9" cy="179.7" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="214" cy="132" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="199.3" cy="165.9" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="207.6" cy="92.4" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="303.3" cy="37.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="221.6" cy="116.3" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="185.3" cy="103.9" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="234.3" cy="143.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="214.1" cy="147.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="176.7" cy="151.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="186" cy="123.4" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="103.4" cy="252.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="202.9" cy="166.2" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="192" cy="134" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="157" cy="181.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="214" cy="150.6" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="164.4" cy="159.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="220.7" cy="125.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="211.1" cy="69.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="203.1" cy="148.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="201" cy="145.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="271.3" cy="143.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="149.7" cy="166.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="296.5" cy="141.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="210.3" cy="166.3" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="160.4" cy="133" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="222.3" cy="154.6" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="204.5" cy="153.7" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="151" cy="201.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="229.3" cy="55.4" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="152.9" cy="211.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="278.7" cy="34.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="213.4" cy="147.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="242" cy="96.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="191.5" cy="178.9" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="246" cy="117.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="238" cy="131.8" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="172.7" cy="117.1" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="179.4" cy="128.3" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="201.2" cy="118" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="181.3" cy="168.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="202.9" cy="153.7" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="161.3" cy="155.2" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="203.2" cy="79.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="208.3" cy="118.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="199.6" cy="202.2" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="146.7" cy="174.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="150.7" cy="171.2" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="195.2" cy="148.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="146.9" cy="186.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="133.6" cy="206.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="215.7" cy="89.4" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="144.6" cy="187.3" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="153.7" cy="137.2" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="274" cy="132.3" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="123.1" cy="234.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="243.1" cy="138.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="217.5" cy="120.1" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="149.5" cy="167.5" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="226.7" cy="106.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="186.2" cy="167" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="187" cy="148.2" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="155.2" cy="154.2" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="154.6" cy="228.5" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="202.9" cy="151.9" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="235.6" cy="70.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="154" cy="183" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="228.6" cy="98.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="178.6" cy="149.1" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="149.7" cy="128.4" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="175.7" cy="161" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="222.7" cy="158" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="194.2" cy="188.3" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="86.5" cy="196.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="154.8" cy="200.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="172.7" cy="214.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="150.6" cy="212.3" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="147.3" cy="159.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="218.3" cy="137.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="147.1" cy="194" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="256.2" cy="107.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="197.4" cy="109.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="178.1" cy="155.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="250.9" cy="113.3" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="202.7" cy="79.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="181.6" cy="210.6" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="182.8" cy="130.1" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="118.9" cy="168.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="129.9" cy="196" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="214.4" cy="122.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="182" cy="102.9" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="141" cy="204.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="246.7" cy="159.7" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="223.5" cy="104.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="175.9" cy="161.2" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="97.7" cy="162.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="211.3" cy="126.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="119.4" cy="159.4" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="217.6" cy="137" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="179.2" cy="139.5" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="156.8" cy="125.6" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="269.9" cy="187.6" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="206.8" cy="168.7" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="192.2" cy="148.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="216.3" cy="146.2" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="148.3" cy="203.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="226.4" cy="145.7" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="255" cy="87.5" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="265.5" cy="109.9" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="160.7" cy="160" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="138" cy="180.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="159.9" cy="199.9" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="158.4" cy="255" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="207.8" cy="145.3" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="222.3" cy="118.6" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="192.9" cy="164.1" r="2.6" style="fill:var(--c2);opacity:.75"/><circle cx="103.9" cy="225.5" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="164.1" cy="116.6" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="135.7" cy="171.1" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="85.4" cy="234.8" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="258.2" cy="65.3" r="2.6" style="fill:var(--c4);opacity:.75"/><circle cx="152.2" cy="108.4" r="2.6" style="fill:var(--c3);opacity:.75"/><circle cx="168.9" cy="221.5" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="181.9" cy="171" r="2.6" style="fill:var(--c1);opacity:.75"/><circle cx="211.2" cy="117" r="2.6" style="fill:var(--c4);opacity:.75"/><text x="330" y="166" text-anchor="end" style="fill:currentColor;font-size:12px;">y₁*</text><text x="198" y="25" text-anchor="start" style="fill:currentColor;font-size:12px;">y₂*</text><text x="270" y="50" text-anchor="middle" style="fill:var(--c4);font-size:12px;font-weight:700">(1, 1): 35,2%</text><text x="110" y="50" text-anchor="middle" style="fill:var(--c3);font-size:12px;font-weight:700">(0, 1): 14,8%</text><text x="110" y="262" text-anchor="middle" style="fill:var(--c1);font-size:12px;font-weight:700">(0, 0): 35,2%</text><text x="270" y="262" text-anchor="middle" style="fill:var(--c2);font-size:12px;font-weight:700">(1, 0): 14,8%</text></svg>
<figcaption>Normal bivariada latente com ρ = 0,6 cortada em 0 nos dois eixos: as células da tabela 2 × 2 são as proporções por quadrante.</figcaption>
</figure>

<div class="exemplo"><h4>De uma tabela 2 × 2 a ρ</h4>
<p>Com cortes em 0, a proporção de "1" nos dois itens é \( p_{11}=\tfrac14+\tfrac{\arcsin\rho}{2\pi} \). Para \( \rho=0{,}6 \): \( p_{11}=0{,}25+0{,}1024=0{,}352 \) e \( p_{10}=p_{01}=0{,}148 \). O φ dessa tabela é \( (0{,}352^2-0{,}148^2)/0{,}25=0{,}41 \), e o caminho inverso (a tetracórica) recupera \( 0{,}60 \). Para cortes simétricos em 0, \( \phi=\tfrac{2}{\pi}\arcsin\rho \).</p></div>

<h3>Cuidados</h3>
<ul>
<li><b>Premissa:</b> a latente é bivariada normal. Se a distribuição é muito assimétrica, a policórica pode viesar.</li>
<li><b>Células vazias</b> (ninguém respondeu "1" e "1") deixam a estimativa instável; os programas aplicam correções.</li>
<li>A matriz de correlações policóricas pode não ser positiva definida (cada par é estimado separadamente). Funções como <code>psych::cor.smooth</code> ou o <code>lavCor</code> tratam disso.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="psych">library(psych)
tab &lt;- matrix(c(352, 148, 148, 352), 2)         # contagens de uma tabela 2 x 2
round(tetrachoric(tab)$rho, 3)            # correlação latente
# phi da mesma tabela (Pearson entre variáveis 0/1)
p &lt;- tab / sum(tab)
round((p[1,1] * p[2,2] - p[1,2] * p[2,1]) / sqrt(prod(rowSums(p), colSums(p))), 3)
# itens ordinais de 5 categorias a partir de duas latentes com rho = 0,6
set.seed(1)
y1 &lt;- rnorm(1e5); y2 &lt;- .6 * y1 + .8 * rnorm(1e5)
cortes &lt;- c(-1.2, -.4, .5, 1.3)
c1 &lt;- findInterval(y1, cortes) + 1; c2 &lt;- findInterval(y2, cortes) + 1
round(c(pearson = cor(c1, c2), policorica = polychoric(cbind(c1, c2))$rho[1, 2]), 3)
round(polychoric(cbind(c1, c2))$tau, 2)         # limiares estimados (iguais aos cortes)</pre>
<p>Observe: a tetracórica da tabela é 0,60 e o φ é 0,41. Com cinco categorias, Pearson = 0,55 contra policórica = 0,60, e os limiares estimados voltam aos valores usados na simulação.</p>

<div class="quiz" data-correta="2">
  <p>A correlação policórica estima:</p>
  <ol><li>A correlação de Pearson entre os códigos 1 a 5</li><li>A correlação entre as variáveis latentes contínuas que geraram as categorias</li><li>A correlação de Spearman entre postos</li></ol>
  <div class="explica">Ela assume normal bivariada latente e estima ρ por máxima verossimilhança com os limiares fixados.</div>
</div>

<div class="sintese"><ul>
<li>Tetracórica (2 categorias) e policórica (≥ 3) estimam a correlação latente.</li>
<li>Pressupõem normalidade bivariada da latente; podem exigir suavização da matriz.</li>
<li>São a base da análise fatorial para dados categóricos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-4',
      titulo: 'Estimadores para dados categóricos: WLS, DWLS e WLSMV',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>Já sabemos estimar uma matriz de correlações latentes (policórica). Basta rodar o ML em cima dela? Quase: o ML supõe que a matriz foi calculada de dados contínuos, e os erros-padrão e o χ² ficariam errados. Precisamos de estimadores próprios.</p>

<h3>O método em dois passos</h3>
<ol>
<li>Estimam-se limiares e correlações policóricas \( r \) de cada par de itens.</li>
<li>Ajusta-se o modelo fatorial minimizando \( (r-\rho(\theta))^{\top}W\,(r-\rho(\theta)) \), com \( W \) uma matriz de pesos.</li>
</ol>
<table>
<tr><th>Estimador</th><th>Pesos \( W \)</th><th>Comentário</th></tr>
<tr><td><b>WLS</b> (ADF)</td><td>inversa da matriz completa de covariâncias assintóticas das correlações</td><td>correto em teoria, mas exige amostras enormes (milhares) e muita memória</td></tr>
<tr><td><b>DWLS</b></td><td>só a diagonal dessa matriz</td><td>estável em amostras moderadas e rápido</td></tr>
<tr><td><b>WLSMV</b> (ou <code>"WLSMV"</code> no lavaan)</td><td>estima com DWLS; erros-padrão robustos e χ² com <b>correção de média e variância</b></td><td>padrão recomendado para itens ordinais</td></tr>
</table>
<p>No lavaan, basta declarar <code>ordered = c("x1","x2",...)</code> (ou <code>ordered = TRUE</code>) e usar <code>estimator = "WLSMV"</code>. A saída traz o χ² <i>escalado</i> (<code>chisq.scaled</code>) e índices robustos (<code>cfi.scaled</code>, <code>rmsea.scaled</code>), além dos limiares (<code>x1|t1</code>). O padrão é a parametrização <i>delta</i>, em que as variâncias das latentes dos itens são fixadas em 1. Para amostras muito pequenas ou categorias muito esparsas, os resultados são menos confiáveis.</p>

<h3>Agora em R</h3>
<p>Vamos categorizar os nove testes de Holzinger e Swineford em cinco níveis e comparar duas análises: ML (tratando os códigos como contínuos) e WLSMV.</p>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939[, paste0("x", 1:9)]
# cinco categorias por teste (10%, 25%, 35%, 20%, 10% das pessoas)
d &lt;- as.data.frame(lapply(HS, function(x)
  cut(x, quantile(x, c(0, .10, .35, .70, .90, 1)), include.lowest = TRUE, labels = FALSE)))
m3 &lt;- "visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9"
fml &lt;- cfa(m3, data = d)                                           # trata como contínuo
fwl &lt;- cfa(m3, data = d, ordered = names(d), estimator = "WLSMV")  # trata como ordinal
round(fitMeasures(fml, c("chisq", "df", "cfi", "tli", "rmsea", "srmr")), 3)
round(fitMeasures(fwl, c("chisq.scaled", "df.scaled", "cfi.scaled", "tli.scaled",
                         "rmsea.scaled", "srmr")), 3)
round(cbind(ML = standardizedSolution(fml)$est.std[1:9],
            WLSMV = standardizedSolution(fwl)$est.std[1:9]), 3)
subset(parameterEstimates(fwl), op == "|")[1:4, c("lhs", "rhs", "est")]   # limiares de x1 e x2</pre>
<p>Observe: com WLSMV o CFI robusto sobe (0,96 contra 0,93 no ML) e a maioria das cargas padronizadas fica maior (por exemplo, x1: 0,86 contra 0,76; x9: 0,79 contra 0,63), porque a correlação policórica corrige a atenuação. Os quatro limiares por item são o que o ML ignora.</p>

<div class="quiz" data-correta="3">
  <p>Qual estimador é a opção usual para itens ordinais com n moderado (por exemplo 300)?</p>
  <ol><li>WLS com a matriz de pesos completa</li><li>ML com Pearson, sempre</li><li>WLSMV/DWLS com correlações policóricas</li></ol>
  <div class="explica">O WLS completo precisa de amostras muito grandes; o ML com Pearson subestima as cargas com poucas categorias.</div>
</div>

<div class="sintese"><ul>
<li>Dados categóricos: limiares + correlações policóricas, depois mínimos quadrados ponderados.</li>
<li>WLSMV = DWLS com erros-padrão robustos e χ² escalado (<code>ordered=</code>).</li>
<li>Os índices a reportar são os escalados/robustos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-5',
      titulo: 'Fatores de dificuldade e quando tratar como contínuo',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>Dez itens dicotômicos medem um só traço, com dificuldades que vão de muito fáceis a muito difíceis. Quantos fatores uma AFE sobre a matriz de Pearson vai sugerir? Provavelmente dois, e o segundo não tem nada a ver com psicologia.</p>

<div class="ideia"><p><b>Ideia central:</b> com itens binários, itens de dificuldade parecida correlacionam mais entre si (marginais semelhantes) do que com itens de dificuldade distante. A matriz de Pearson ganha uma estrutura extra que a AFE interpreta como um segundo fator, o <b>fator de dificuldade</b>. Com a matriz tetracórica, o fenômeno some.</p></div>

<h3>Quando é aceitável tratar como contínuo?</h3>
<table>
<tr><th>Situação</th><th>Recomendação</th></tr>
<tr><td>2 a 3 categorias</td><td>use tetracórica/policórica + WLSMV</td></tr>
<tr><td>4 categorias, itens assimétricos</td><td>prefira o método categórico</td></tr>
<tr><td>5 ou mais categorias, distribuições razoavelmente simétricas</td><td>ML robusto (MLR) costuma ser adequado; WLSMV também funciona</td></tr>
<tr><td>7 ou mais categorias</td><td>quase contínuo</td></tr>
</table>
<p>(Rhemtulla, Brosseau-Liard e Savalei, 2012, mostram que, com ≥ 5 categorias, os dois métodos se aproximam; com poucas categorias, o ML subestima as cargas.)</p>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(21)
k &lt;- 10; lam &lt;- rep(.8, k); tau &lt;- seq(-1.5, 1.5, length.out = k)   # dificuldades espalhadas
pop &lt;- paste0("f =~ ", paste0(lam, "*i", 1:k, collapse = " + "), "\nf ~~ 1*f\n",
              paste0("i", 1:k, " ~~ ", 1 - lam^2, "*i", 1:k, collapse = "\n"))
y &lt;- simulateData(pop, sample.nobs = 1000)          # latentes: UM fator, carga 0,8
u &lt;- as.data.frame(sapply(1:k, function(j) as.integer(y[[j]] &gt; tau[j])))
names(u) &lt;- paste0("i", 1:k)
round(colMeans(u), 2)                               # proporção de 1 em cada item
Rt &lt;- lavCor(u, ordered = names(u))                 # matriz tetracórica
e1 &lt;- eigen(cor(u))$values; e2 &lt;- eigen(Rt)$values
round(rbind(Pearson = e1[1:3], tetracorica = e2[1:3]), 2)    # três maiores autovalores
f2 &lt;- factanal(u, factors = 2, rotation = "promax")
round(unclass(f2$loadings), 2)                      # AFE de 2 fatores na matriz de Pearson
# AFC de 1 fator: tratar como contínuo x ordinal
mod &lt;- paste0("f =~ ", paste0("i", 1:k, collapse = " + "))
f_ml &lt;- cfa(mod, data = u)
f_w  &lt;- cfa(mod, data = u, ordered = names(u))
round(cbind(verdade = lam, ML = standardizedSolution(f_ml)$est.std[1:k],
            WLSMV = standardizedSolution(f_w)$est.std[1:k]), 2)</pre>
<p>Observe: na matriz de Pearson o segundo autovalor é 1,42 (acima de 1: "dois fatores") e a AFE separa itens fáceis (i1 a i3, fator 2) de difíceis (i7 a i10, fator 1). Na tetracórica, o primeiro autovalor é 6,5 e o segundo, 0,84: um fator só. No CFA, o ML tem cargas de 0,37 a 0,68 (verdade: 0,80); o WLSMV recupera 0,74 a 0,86.</p>

<div class="atencao"><p><b>Pegadinha:</b> o segundo fator na matriz de Pearson não é "erro de código": é um artefato real da forma dos dados. Antes de interpretar fatores extras em itens binários, refaça a análise com a matriz tetracórica.</p></div>

<div class="quiz" data-correta="1">
  <p>Itens dicotômicos de um único traço, com dificuldades bem distintas, analisados por AFE sobre a matriz de Pearson, tendem a produzir:</p>
  <ol><li>Um fator extra "de dificuldade" que agrupa itens fáceis e difíceis separadamente</li><li>Exatamente um fator, como esperado</li><li>Cargas maiores que as verdadeiras</li></ol>
  <div class="explica">O φ depende da dificuldade e cria um padrão espúrio de correlação entre itens de dificuldades próximas.</div>
</div>

<div class="sintese"><ul>
<li>Pearson com itens binários cria fatores de dificuldade espúrios.</li>
<li>Com ≥ 5 categorias, tratar como contínuo costuma ser aceitável; com 2 a 3, não.</li>
<li>Se houver dúvida, compare Pearson e policórica.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-6',
      titulo: 'A ligação com a TRI',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>O que um item binário "faz" no modelo fatorial categórico? Ele diz: a probabilidade de responder "1" aumenta com o fator. Isso é exatamente o que a Teoria de Resposta ao Item descreve.</p>

<div class="ideia"><p><b>Ideia central:</b> a AFC de um fator com itens categóricos é equivalente a um modelo de TRI de <b>ogiva normal</b> (Takane e de Leeuw, 1987). Com um traço \( \theta\sim N(0,1) \), carga padronizada \( \lambda \) e limiar \( \tau \):
\[ P(y=1\mid\theta)=\Phi\!\left(\frac{\lambda\,\theta-\tau}{\sqrt{1-\lambda^{2}}}\right)=\Phi\big(a\,(\theta-b)\big), \]
\[ a=\frac{\lambda}{\sqrt{1-\lambda^{2}}},\qquad b=\frac{\tau}{\lambda}. \]
</p></div>

<p>Em palavras: \( a \) é a <b>discriminação</b> (o quanto a probabilidade sobe com \( \theta \)); \( b \) é a <b>dificuldade</b> (o \( \theta \) em que a chance de resposta "1" é 50%). Para usar a forma logística (a mais comum na TRI), multiplica-se por \( D\approx1{,}702 \): \( a_{\log}=1{,}702\,a \), porque \( \Phi(z)\approx 1/(1+e^{-1{,}702z}) \). <b>Observação:</b> o modelo categórico equivale a um 2PL de ogiva normal; ele não tem o parâmetro de acerto ao acaso do 3PL.</p>

<div class="exemplo"><h4>Conversão</h4>
<p>\( \lambda=0{,}6 \) e \( \tau=-0{,}5 \): \( a=0{,}6/0{,}8=0{,}75 \) (normal), \( a_{\log}=1{,}28 \), \( b=-0{,}5/0{,}6=-0{,}83 \). O item é fácil (b negativo) e de discriminação moderada. Compare três itens na escala logística:</p></div>
<div class="viz" data-viz="tri" data-params='{"modelo":"2PL","a":1.28,"b":-0.83,"itens":[{"a":2.27,"b":-1.5,"nome":"λ = 0,8; τ = −1,2"},{"a":1.05,"b":2.18,"nome":"λ = 0,52; τ = 1,13"}]}'></div>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(8)
k &lt;- 10; lam &lt;- c(.8, .7, .6, .75, .65, .7, .6, .8, .7, .55); tau &lt;- seq(-1.2, 1.2, length.out = k)
pop &lt;- paste0("f =~ ", paste0(lam, "*i", 1:k, collapse = " + "), "\nf ~~ 1*f\n",
              paste0("i", 1:k, " ~~ ", round(1 - lam^2, 4), "*i", 1:k, collapse = "\n"))
y &lt;- simulateData(pop, sample.nobs = 2000)
u &lt;- as.data.frame(sapply(1:k, function(j) as.integer(y[[j]] &gt; tau[j]))); names(u) &lt;- paste0("i", 1:k)
fit &lt;- cfa(paste0("f =~ ", paste0("i", 1:k, collapse = "+")), data = u, ordered = names(u))
l  &lt;- lavInspect(fit, "std")$lambda[, 1]               # cargas padronizadas
th &lt;- subset(parameterEstimates(fit), op == "|")$est   # limiares
a_n &lt;- l / sqrt(1 - l^2); b &lt;- th / l                  # fórmulas da TRI de ogiva normal
data.frame(item = names(u), a_logistica = round(1.702 * a_n, 2), b = round(b, 2),
           a_verdade = round(1.702 * lam / sqrt(1 - lam^2), 2), b_verdade = round(tau / lam, 2))</pre>
<p>Observe: os parâmetros recuperados ficam perto dos verdadeiros (por exemplo, item 4: a = 2,11, b = −0,51 contra 1,93 e −0,53 verdadeiros). Os itens mais discriminantes têm cargas maiores; a dificuldade só depende de τ e λ.</p>

<div class="quiz" data-correta="2">
  <p>Um item tem λ = 0,6 e τ = 0,3. Qual sua dificuldade b?</p>
  <ol><li>0,30</li><li>0,50</li><li>0,18</li></ol>
  <div class="explica">b = τ/λ = 0,3/0,6 = 0,5. A discriminação (normal) é 0,6/0,8 = 0,75.</div>
</div>

<div class="sintese"><ul>
<li>AFC com itens ordinais de um fator ≡ TRI de ogiva normal.</li>
<li>a = λ/√(1 − λ²); b = τ/λ; forma logística: a × 1,702.</li>
<li>Esse modelo não tem parâmetro de acerto ao acaso (3PL).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-7',
      titulo: 'Fluxo de análise: matrizes, caso misto e dados faltantes',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<p>Você tem uma escala de felicidade com 10 itens de 5 pontos (dois fatores: intrínseca e extrínseca) e vai dicotomizá-los (1 e 2 viram 0; 3 a 5 viram 1). O que muda? Vamos percorrer o roteiro inteiro, com dados simulados para esse cenário (n = 600).</p>

<h3>Passo 1 e 2: comparar matrizes e ver se são fatoráveis</h3>
<p>Compare três matrizes: Pearson dos itens de 5 pontos, Pearson dos itens dicotomizados e tetracórica dos dicotomizados. Esperamos: dicotomização reduz Pearson; a tetracórica recupera a escala. "Fatorável" quer dizer que há correlação suficiente para um fator comum: veja o <b>KMO</b> (≥ 0,60 é aceitável; ≥ 0,80 bom) e o teste de esfericidade de <b>Bartlett</b> (\( H_0 \): a matriz é identidade).</p>

<h3>Passo 3: AFC por três caminhos</h3>
<ul>
<li>Itens de 5 pontos como intervalares (ML);</li>
<li>itens dicotomizados como intervalares (ML): perde-se informação;</li>
<li>itens dicotomizados como ordinais (WLSMV).</li>
</ul>
<p>O <b>caso misto</b> também é possível: o lavaan aceita parte dos itens como ordinais (<code>ordered = c("Q2","Q3",...)</code>) e o resto como contínuos.</p>

<h3>Passo 4: dados faltantes</h3>
<ul>
<li>ML com itens contínuos: <code>missing = "fiml"</code> usa todos os dados disponíveis (máxima verossimilhança com informação completa).</li>
<li>Estimador categórico (WLSMV): por padrão, <b>exclui linhas com qualquer NA</b> (<i>listwise</i>); use <code>missing = "pairwise"</code> para usar os pares disponíveis em cada correlação. O FIML não está disponível para <code>ordered</code>; a alternativa mais rigorosa é imputação múltipla.</li>
</ul>

<h3>Agora em R</h3>
<pre class="r" data-pacotes="lavaan,psych">library(lavaan); library(psych)
set.seed(15)
intr &lt;- c(1, 4, 5, 6, 10); extr &lt;- c(2, 3, 7, 8, 9)
txt &lt;- paste0("In =~ ", paste0(".7*Q", intr, collapse = " + "),
              "\nEx =~ ", paste0(".7*Q", extr, collapse = " + "),
              "\nIn ~~ 1*In\nEx ~~ 1*Ex\nIn ~~ .5*Ex\n",
              paste0("Q", 1:10, " ~~ .51*Q", 1:10, collapse = "\n"))
y &lt;- simulateData(txt, sample.nobs = 600)                       # latentes contínuas
L &lt;- as.data.frame(lapply(y, function(x) findInterval(x, c(-1.2, -.4, .4, 1.2)) + 1))  # 5 pontos
D &lt;- as.data.frame(lapply(L, function(x) as.integer(x &gt;= 3)))   # 1-2 -&gt; 0; 3-5 -&gt; 1
Rp &lt;- cor(L); Rd &lt;- cor(D); Rt &lt;- lavCor(D, ordered = names(D))
mm &lt;- function(R) mean(R[lower.tri(R)])
round(c(Pearson_5pontos = mm(Rp), Pearson_dicot = mm(Rd), tetracorica = mm(Rt)), 3)
round(c(KMO_5pontos = KMO(Rp)$MSA, KMO_tetra = KMO(Rt)$MSA), 3)
cortest.bartlett(Rt, n = 600)[c("chisq", "df", "p.value")]
mod &lt;- "Intrinseca =~ Q1 + Q4 + Q5 + Q6 + Q10
Extrinseca =~ Q2 + Q3 + Q7 + Q8 + Q9"
f_int &lt;- cfa(mod, data = L)                                  # 5 pontos, ML
f_dic &lt;- cfa(mod, data = D)                                  # dicotomizados, ML
f_ord &lt;- cfa(mod, data = D, ordered = names(D))              # dicotomizados, WLSMV
ind &lt;- c("chisq", "df", "cfi", "tli", "rmsea", "srmr")
round(rbind(intervalar5 = fitMeasures(f_int, ind), dicot_ML = fitMeasures(f_dic, ind)), 3)
round(fitMeasures(f_ord, c("chisq.scaled", "df.scaled", "cfi.scaled", "tli.scaled",
                           "rmsea.scaled", "srmr")), 3)
round(cbind(Pearson5 = standardizedSolution(f_int)$est.std[1:10],
            dic_ML = standardizedSolution(f_dic)$est.std[1:10],
            dic_WLSMV = standardizedSolution(f_ord)$est.std[1:10]), 2)
# caso misto: Q2, Q3, Q7, Q8, Q9 dicotômicos (ordinais); o resto, 5 pontos intervalares
Mx &lt;- L; Mx[, paste0("Q", extr)] &lt;- D[, paste0("Q", extr)]
f_mix &lt;- cfa(mod, data = Mx, ordered = paste0("Q", extr))
round(fitMeasures(f_mix, c("chisq.scaled", "df.scaled", "cfi.scaled", "rmsea.scaled",
                           "rmsea.ci.lower.scaled", "rmsea.ci.upper.scaled",
                           "rmsea.pvalue.scaled")), 3)
# faltantes: 50 NA por item em dados dicotomizados
Mi &lt;- D; for (j in 1:10) Mi[sample(600, 50), j] &lt;- NA
f_l  &lt;- cfa(mod, data = Mi, ordered = names(Mi))                          # listwise (padrão)
f_p  &lt;- cfa(mod, data = Mi, ordered = names(Mi), missing = "pairwise")    # pares disponíveis
f_fi &lt;- cfa(mod, data = Mi, missing = "fiml")                             # FIML, como contínuo
c(listwise = lavInspect(f_l, "nobs"), pairwise = lavInspect(f_p, "nobs"), fiml = lavInspect(f_fi, "nobs"))</pre>
<p>Observe: a correlação média é 0,335 (5 pontos), 0,233 (dicotomizado, Pearson) e 0,365 (tetracórica). A diferença máxima entre as matrizes de Pearson chega a 0,19. KMO 0,88 e 0,85; o Bartlett rejeita \( H_0 \) (χ² = 2258, 45 gl), então a matriz é fatorável. No CFA, as cargas dicotomizadas por ML (0,50 a 0,66) são menores que as de WLSMV (0,63 a 0,80) e que as dos itens de 5 pontos (0,63 a 0,71). O ajuste global é bom nos três (nos dados simulados, o modelo verdadeiro é de dois fatores). No caso misto, RMSEA robusto = 0,000 [0,000; 0,024], com p do ajuste próximo = 1,0. Com NA, o método <i>listwise</i> aproveita só 254 das 600 pessoas, contra 600 em <i>pairwise</i> e FIML.</p>

<div class="quiz" data-correta="2">
  <p>No lavaan com <code>ordered=</code> e dados com NA, o que acontece por padrão?</p>
  <ol><li>FIML</li><li>As linhas com qualquer NA são removidas (listwise)</li><li>Os NA viram zeros</li></ol>
  <div class="explica">É por isso que, com muitos NA espalhados, sobram poucos casos; considere missing = "pairwise" ou imputação múltipla.</div>
</div>

<div class="sintese"><ul>
<li>Dicotomizar reduz a correlação de Pearson; a tetracórica recupera a escala latente.</li>
<li>KMO e Bartlett avaliam a fatorabilidade; CFA por ML, ML dicotomizado ou WLSMV difere nas cargas.</li>
<li>Faltantes: FIML (contínuos), pairwise ou imputação múltipla (ordinais).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-8',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Um item ordinal tem 4 categorias, com 20%, 30%, 30% e 20% das respostas. Calcule os três limiares.</p>
  <details><summary>Dica</summary><p>Acumule as proporções e aplique a inversa da normal padrão.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Acumulados: 0,20; 0,50; 0,80. Φ⁻¹(0,20) = −0,84; Φ⁻¹(0,50) = 0; Φ⁻¹(0,80) = +0,84.</p>
    <p><b>Resposta:</b> τ = (−0,84; 0; +0,84), simétricos porque a distribuição é simétrica.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Um modelo de AFC com itens ordinais deu λ = 0,70 e τ = 0,35 para um item. Calcule a e b (ogiva normal) e a discriminação na escala logística.</p>
  <details><summary>Dica</summary><p>a = λ/√(1 − λ²); b = τ/λ; a<sub>log</sub> = 1,702·a.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>√(1 − 0,49) = 0,714. a = 0,70/0,714 = 0,98. b = 0,35/0,70 = 0,50. a<sub>log</sub> = 1,702 × 0,98 = 1,67.</p>
    <p><b>Resposta:</b> a ≈ 0,98 (normal) ou 1,67 (logística); b = 0,50 (um item um pouco difícil).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> O coeficiente φ máximo entre dois itens binários com proporções de "1" iguais a p<sub>a</sub> ≤ p<sub>b</sub> é \( \phi_{\max}=\sqrt{\dfrac{p_a(1-p_b)}{p_b(1-p_a)}} \). Calcule para p<sub>a</sub> = 0,16 e p<sub>b</sub> = 0,84. Relacione com a tabela da seção 7-1.</p>
  <details><summary>Dica</summary><p>Substitua e simplifique.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>φ<sub>max</sub> = √[0,16 × 0,16 / (0,84 × 0,84)] = 0,16/0,84 = 0,19.</p>
    <p><b>Resposta:</b> 0,19. Na tabela, o φ observado foi 0,18, quase o máximo possível: itens de dificuldades opostas não conseguem correlacionar mais do que isso, mesmo com ρ = 0,60 nas latentes.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Qual abordagem escolher: (a) 8 itens com 3 categorias, n = 250; (b) 12 itens de 7 categorias quase simétricos, n = 600? Justifique.</p>
  <details><summary>Dica</summary><p>Pense no número de categorias e no estimador.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) Poucas categorias: correlação policórica e WLSMV (<code>ordered=</code>). (b) Sete categorias aproximam o contínuo: ML (ou MLR) é aceitável; WLSMV também funciona e serve de verificação.</p>
    <p><b>Resposta:</b> (a) WLSMV; (b) MLR, com WLSMV como checagem.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Ordene da maior para a menor a correlação média esperada entre os itens: Pearson dos itens de 5 pontos, Pearson dos itens dicotomizados e tetracórica dos itens dicotomizados. Justifique.</p>
  <details><summary>Dica</summary><p>Lembre da atenuação.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>A tetracórica estima a correlação latente (a maior). A de 5 pontos perde pouco por ter mais categorias. A dicotomizada perde mais informação (a menor). Na simulação da seção 7-7: 0,365; 0,335; 0,233.</p>
    <p><b>Resposta:</b> tetracórica &gt; Pearson 5 pontos &gt; Pearson dicotomizado.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Com <code>ordered=</code>, 600 pessoas e 50 NA aleatórios por item (10 itens), só 254 pessoas entraram na análise. Por quê? Que alternativas existem?</p>
  <details><summary>Dica</summary><p>Qual o tratamento padrão de NA no WLSMV?</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>O padrão é <i>listwise</i>: basta um NA para a pessoa sair. Com 8% de NA por item, a fração de pessoas completas é cerca de 0,92¹⁰ ≈ 43% (≈ 254 de 600). Alternativas: <code>missing = "pairwise"</code>, imputação múltipla ou tratar como contínuo com FIML.</p>
    <p><b>Resposta:</b> listwise elimina quem tem qualquer NA; use pairwise ou imputação múltipla.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7. (R)</b> Simule duas latentes com ρ = 0,4. Dicotomize a primeira em 0,5 e a segunda em −0,5. Compare φ, φ máximo e tetracórica.</p>
  <details><summary>Dica</summary><p>Use rnorm, as.integer(y &gt; corte) e psych::tetrachoric.</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r" data-pacotes="psych">library(psych)
set.seed(5)
n &lt;- 200000; rho &lt;- .4
y1 &lt;- rnorm(n); y2 &lt;- rho * y1 + sqrt(1 - rho^2) * rnorm(n)
u1 &lt;- as.integer(y1 &gt; .5); u2 &lt;- as.integer(y2 &gt; -.5)
pa &lt;- mean(u1); pb &lt;- mean(u2)
c(p1 = pa, p2 = pb, phi = cor(u1, u2),
  phi_max = sqrt(min(pa, pb) * (1 - max(pa, pb)) / (max(pa, pb) * (1 - min(pa, pb)))),
  tetra = tetrachoric(cbind(u1, u2))$rho[1, 2])</pre>
    <p><b>Resposta:</b> p = 0,31 e 0,69; φ = 0,22 (máximo possível 0,45); tetracórica = 0,40, o valor verdadeiro. O φ é pouco mais da metade do ρ real.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>8. (R)</b> Divida os nove testes de Holzinger e Swineford em 3 categorias (30%, 45%, 25%) e compare as cargas e o CFI de ML (contínuo) e WLSMV.</p>
  <details><summary>Dica</summary><p>cut() com quantile(); ordered = names(d3).</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r" data-pacotes="lavaan">library(lavaan)
HS &lt;- HolzingerSwineford1939[, paste0("x", 1:9)]
d3 &lt;- as.data.frame(lapply(HS, function(x)
  cut(x, quantile(x, c(0, .30, .75, 1)), include.lowest = TRUE, labels = FALSE)))
m3 &lt;- "visual =~ x1 + x2 + x3
textual =~ x4 + x5 + x6
speed =~ x7 + x8 + x9"
fml &lt;- cfa(m3, data = d3); fwl &lt;- cfa(m3, data = d3, ordered = names(d3))
cargas &lt;- cbind(ML = standardizedSolution(fml)$est.std[1:9],
                WLSMV = standardizedSolution(fwl)$est.std[1:9])
round(colMeans(cargas), 3)
round(c(cfi_ML = fitMeasures(fml, "cfi"), cfi_WLSMV = fitMeasures(fwl, "cfi.scaled")), 3)</pre>
    <p><b>Resposta:</b> carga média 0,62 (ML) contra 0,70 (WLSMV); CFI 0,924 contra 0,948. Com apenas 3 categorias o ML subestima as cargas, como previsto.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9. (R)</b> Simule 8 itens dicotômicos de um fator (cargas de 0,5 a 0,8; limiares de −1 a 1; n = 1000), estime com WLSMV e compare as dificuldades estimadas b = τ/λ com as verdadeiras.</p>
  <details><summary>Dica</summary><p>Use lavInspect(fit, "std")$lambda e os limiares em parameterEstimates (op == "|").</p></details>
  <details class="solucao"><summary>Solução</summary>
<pre class="r" data-pacotes="lavaan">library(lavaan)
set.seed(3)
k &lt;- 8; lam &lt;- seq(.5, .8, length.out = k); tau &lt;- seq(-1, 1, length.out = k)
pop &lt;- paste0("f =~ ", paste0(lam, "*i", 1:k, collapse = " + "), "\nf ~~ 1*f\n",
              paste0("i", 1:k, " ~~ ", round(1 - lam^2, 4), "*i", 1:k, collapse = "\n"))
y &lt;- simulateData(pop, sample.nobs = 1000)
u &lt;- as.data.frame(sapply(1:k, function(j) as.integer(y[[j]] &gt; tau[j]))); names(u) &lt;- paste0("i", 1:k)
fit &lt;- cfa(paste0("f =~ ", paste0("i", 1:k, collapse = "+")), data = u, ordered = names(u))
l &lt;- lavInspect(fit, "std")$lambda[, 1]; th &lt;- subset(parameterEstimates(fit), op == "|")$est
b_est &lt;- th / l; b_ver &lt;- tau / lam
round(cbind(b_ver, b_est), 2)
round(c(correlacao = cor(b_ver, b_est), rmse = sqrt(mean((b_ver - b_est)^2))), 3)</pre>
    <p><b>Resposta:</b> a correlação entre b verdadeiro e estimado é 0,999 e o erro quadrático médio (RMSE) é 0,076: com n = 1000 as dificuldades são bem recuperadas.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '7-9',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1457158',
      html: String.raw`
<table>
<tr><th>Tema</th><th>Ideia / fórmula</th><th>Em R</th></tr>
<tr><td>Atenuação</td><td>φ &lt; ρ; \( \phi_{\max}=\sqrt{p_a(1-p_b)/(p_b(1-p_a))} \)</td><td><code>cor(dicotômicos)</code></td></tr>
<tr><td>Latente e limiares</td><td>y = k se τ<sub>k−1</sub> &lt; y* ≤ τ<sub>k</sub>; τ<sub>k</sub> = Φ⁻¹(acumulada)</td><td><code>qnorm(cumsum(p))</code></td></tr>
<tr><td>Correlações latentes</td><td>tetracórica (2 cat.), policórica (≥ 3)</td><td><code>psych::tetrachoric</code>, <code>polychoric</code>, <code>lavCor(ordered=)</code></td></tr>
<tr><td>Estimador</td><td>WLS (pesado) &gt; DWLS &gt; WLSMV (padrão); χ² escalado</td><td><code>cfa(..., ordered=, estimator="WLSMV")</code></td></tr>
<tr><td>Quando contínuo</td><td>≥ 5 categorias e simetria: MLR ok; 2-3: categórico</td><td><code>estimator = "MLR"</code></td></tr>
<tr><td>Fator de dificuldade</td><td>artefato de Pearson com itens binários</td><td><code>eigen(lavCor(...))</code></td></tr>
<tr><td>TRI</td><td>a = λ/√(1 − λ²); b = τ/λ; a<sub>log</sub> = 1,702·a</td><td><code>lavInspect(fit, "std")$lambda</code></td></tr>
<tr><td>Fatorabilidade</td><td>KMO ≥ 0,6; Bartlett</td><td><code>psych::KMO</code>, <code>cortest.bartlett</code></td></tr>
<tr><td>Faltantes</td><td>FIML (contínuo); pairwise/MI (ordinal)</td><td><code>missing = "fiml"</code>, <code>"pairwise"</code></td></tr>
</table>
<p>Referências: Brown (2015), <i>Confirmatory Factor Analysis for Applied Research</i>; Kline (2016); Rhemtulla, Brosseau-Liard e Savalei (2012), <i>Psychological Methods</i> 17(3); Takane e de Leeuw (1987), <i>Psychometrika</i> 52(3).</p>
`,
    },
  ],
});
