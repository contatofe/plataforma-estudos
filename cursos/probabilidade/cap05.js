registrarCapitulo('probabilidade', {
  n: 5,
  titulo: 'Distribuições conjuntas: duas variáveis',
  objetivos: [
    'Descrever duas variáveis aleatórias ao mesmo tempo: PMF, PDF e CDF conjuntas, marginais',
    'Condicionar e testar independência; calcular esperança condicional',
    'Achar a distribuição de funções de duas variáveis, como a soma',
    'Medir a dependência linear com covariância e correlação; conhecer a normal bivariada',
  ],
  secoes: [
    {
      id: '5-1',
      titulo: 'PMF conjunta e marginais',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php',
      html: String.raw`
        <p>Nos Capítulos 3 e 4, olhamos sempre para uma variável aleatória de cada vez. Na vida real, porém, quase tudo anda em dupla: altura e peso, horas de estudo e nota na prova, número de reclamações e cancelamento de contrato. Este capítulo ensina a olhar o par \((X,Y)\) <b>junto</b>.</p>

        <p>Imagine uma empresa de internet que anota, para cada cliente no mês, duas informações: \(X\) = número de reclamações (0, 1 ou 2) e \(Y\) = 1 se o cliente cancelou o plano, ou 0 se ficou. Se você olhar \(X\) e \(Y\) separadamente, perde a pergunta principal: <i>quem reclama mais também cancela mais?</i> Para responder, precisamos da distribuição <b>conjunta</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>PMF conjunta</b> \(P_{XY}(x,y)=P(X=x,\,Y=y)\) é uma tabela com a chance de cada par acontecer ao mesmo tempo. As distribuições de cada variável sozinha chamam-se <b>marginais</b> por um motivo literal: elas são os totais escritos na <i>margem</i> direita e na <i>margem</i> inferior da tabela.</p></div>

        <div class="formula">\[ P_X(x)=\sum_{y}P_{XY}(x,y), \qquad P_Y(y)=\sum_{x}P_{XY}(x,y), \qquad P\big((X,Y)\in A\big)=\sum_{(x,y)\in A}P_{XY}(x,y) \]</div>

        <p>Como a tabela cobre todos os pares possíveis, todas as células são não negativas e a soma da tabela inteira tem que dar exatamente 1:</p>

        <table>
          <tr><th>X \ Y</th><th>Y = 0 (ficou)</th><th>Y = 1 (cancelou)</th><th>\(P_X\) (margem)</th></tr>
          <tr><td>X = 0</td><td>0,20</td><td>0,10</td><td>0,30</td></tr>
          <tr><td>X = 1</td><td>0,10</td><td>0,25</td><td>0,35</td></tr>
          <tr><td>X = 2</td><td>0,05</td><td>0,30</td><td>0,35</td></tr>
          <tr><td>\(P_Y\) (margem)</td><td>0,35</td><td>0,65</td><td>1</td></tr>
        </table>
        <p>Leia uma célula como frase: \(P_{XY}(2,1)=0{,}30\) quer dizer que 30% dos clientes fizeram 2 reclamações <i>e</i> cancelaram. Já na margem direita, \(P_X(2)=0{,}05+0{,}30=0{,}35\) informa que 35% fizeram 2 reclamações (cancelando ou não). Vamos reaproveitar essa tabela em várias seções.</p>

        <figure class="diagrama">
          <svg viewBox="0 0 440 230" style="max-width:480px;width:100%" role="img" aria-label="Bolhas proporcionais às probabilidades da PMF conjunta">
            <rect x="80" y="30" width="270" height="120" fill="none" stroke="var(--muted)"/>
            <line x1="170" y1="30" x2="170" y2="150" stroke="var(--muted)" stroke-dasharray="3 3"/>
            <line x1="260" y1="30" x2="260" y2="150" stroke="var(--muted)" stroke-dasharray="3 3"/>
            <line x1="80" y1="90" x2="350" y2="90" stroke="var(--muted)" stroke-dasharray="3 3"/>
            <circle cx="125" cy="120" r="22" fill="var(--c1)" opacity="0.6"/>
            <circle cx="125" cy="60" r="16" fill="var(--c1)" opacity="0.6"/>
            <circle cx="215" cy="120" r="16" fill="var(--c1)" opacity="0.6"/>
            <circle cx="215" cy="60" r="25" fill="var(--c1)" opacity="0.6"/>
            <circle cx="305" cy="120" r="11" fill="var(--c1)" opacity="0.6"/>
            <circle cx="305" cy="60" r="27" fill="var(--c1)" opacity="0.6"/>
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <text x="125" y="124">0,20</text><text x="125" y="64">0,10</text>
              <text x="215" y="124">0,10</text><text x="215" y="64">0,25</text>
              <text x="305" y="124">0,05</text><text x="305" y="64">0,30</text>
              <text x="125" y="172">X=0</text><text x="215" y="172">X=1</text><text x="305" y="172">X=2</text>
              <text x="125" y="192" fill="var(--c2)">0,30</text><text x="215" y="192" fill="var(--c2)">0,35</text><text x="305" y="192" fill="var(--c2)">0,35</text>
            </g>
            <g font-size="12" fill="currentColor">
              <text x="40" y="64">Y=1</text><text x="40" y="124">Y=0</text>
              <text x="362" y="64" fill="var(--c2)">0,65</text><text x="362" y="124" fill="var(--c2)">0,35</text>
            </g>
          </svg>
          <figcaption>Área da bolha proporcional à probabilidade. Em laranja (marginais): somas por coluna e por linha.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: um evento envolvendo as duas</h4>
          <p>Qual a chance de \(X+Y\ge2\)? Basta passar o dedo na tabela e marcar todos os pares cuja soma é pelo menos 2:</p>
          <p>Pares que satisfazem: \((1,1)\) dá 2; \((2,0)\) dá 2; \((2,1)\) dá 3. Os demais somam 0 ou 1.</p>
          <p>Agora some as células marcadas: \(P(X+Y\ge2)=0{,}25+0{,}05+0{,}30=0{,}60\).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> conhecer as marginais \(P_X\) e \(P_Y\) <i>não</i> permite reconstruir a tabela inteira. Existem muitas tabelas diferentes com os mesmos totais nas margens — uma pode ter clientes fiéis mesmo reclamando, outra pode ter cancelamento em massa. A conjunta guarda justamente a relação entre \(X\) e \(Y\).</p></div>

        <div class="quiz" data-correta="2">
          <p>Na tabela acima, quanto vale \(P(Y=1)\)?</p>
          <ol>
            <li>0,30</li>
            <li>0,65</li>
            <li>0,25</li>
          </ol>
          <div class="explica">Some a coluna inteira de \(Y=1\): \(0{,}10+0{,}25+0{,}30=0{,}65\).</div>
        </div>

        <div class="sintese"><ul>
          <li>PMF conjunta: tabela de \(P(X=x,Y=y)\); a soma de todas as células é 1.</li>
          <li>Marginais: os totais escritos nas margens da tabela, somando linhas (para \(P_X\)) ou colunas (para \(P_Y\)).</li>
          <li>Probabilidade de um evento: some as células que pertencem a ele. Marginais sozinhas não bastam para reconstruir a conjunta.</li>
        </ul></div>
      `,
    },
    {
      id: '5-2',
      titulo: 'CDF conjunta',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_1_2_joint_cdf.php',
      html: String.raw`
        <p>Com uma variável só, a CDF \(F_X(x)=P(X\le x)\) acumulava tudo o que está à esquerda de \(x\), funcionando tanto para discretas quanto para contínuas. Como fazer o mesmo quando temos duas variáveis?</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>CDF conjunta</b> \(F_{XY}(x,y)\) acumula toda a probabilidade no "quadrante inferior esquerdo" do ponto \((x,y)\) — isto é, todos os pontos com \(X\) no máximo \(x\) <b>e</b> \(Y\) no máximo \(y\).</p></div>

        <div class="formula">\[ F_{XY}(x,y)=P(X\le x,\ Y\le y) \]</div>

        <p>Três propriedades fazem a CDF conjunta ser tão prática:</p>
        <ul>
          <li><b>Extremos:</b> \(F_{XY}(\infty,\infty)=1\) (tudo está abaixo de \(\infty\)) e \(F_{XY}(x,-\infty)=F_{XY}(-\infty,y)=0\) (nada está abaixo de \(-\infty\)).</li>
          <li><b>CDFs marginais:</b> basta "liberar" a outra variável mandando-a para o infinito: \(F_X(x)=F_{XY}(x,\infty)\) e \(F_Y(y)=F_{XY}(\infty,y)\). Afinal, exigir \(Y\le\infty\) não restringe nada!</li>
          <li><b>Probabilidade de um retângulo:</b> dada pela regra de inclusão-exclusão abaixo.</li>
        </ul>
        <div class="formula">\[ P(a&lt;X\le b,\ c&lt;Y\le d)=F_{XY}(b,d)-F_{XY}(a,d)-F_{XY}(b,c)+F_{XY}(a,c) \]</div>

        <p><b>Por que somamos \(+F_{XY}(a,c)\) no final?</b> Pense em folhas de papel sobrepostas cobrindo o plano:</p>
        <ol>
          <li>Comece com uma folha gigante que cobre tudo abaixo e à esquerda de \((b,d)\): isso é \(F(b,d)\).</li>
          <li>Você quer só o retângulo pintado de azul. Então retire a folha à esquerda de \(a\) (subtraia \(F(a,d)\)) e retire a folha abaixo de \(c\) (subtraia \(F(b,c)\)).</li>
          <li>Olhe agora para o cantinho inferior esquerdo \((X\le a,\,Y\le c)\): ele estava coberto pelas <i>duas</i> folhas que você retirou, então acabou sendo <b>subtraído duas vezes</b>! Somar \(+F(a,c)\) devolve esse canto uma vez e zera a conta.</li>
        </ol>

        <figure class="diagrama">
          <svg viewBox="0 0 360 230" style="max-width:400px;width:100%" role="img" aria-label="Retângulo obtido por inclusão e exclusão da CDF conjunta">
            <line x1="40" y1="190" x2="340" y2="190" stroke="currentColor"/>
            <line x1="40" y1="20" x2="40" y2="190" stroke="currentColor"/>
            <rect x="120" y="70" width="130" height="70" fill="var(--c1)" opacity="0.35" stroke="var(--c1)" stroke-width="2"/>
            <g stroke="var(--muted)" stroke-dasharray="3 3">
              <line x1="120" y1="70" x2="120" y2="190"/><line x1="250" y1="70" x2="250" y2="190"/>
              <line x1="40" y1="70" x2="250" y2="70"/><line x1="40" y1="140" x2="250" y2="140"/>
            </g>
            <g font-size="12" fill="currentColor">
              <text x="116" y="206">a</text><text x="246" y="206">b</text>
              <text x="22" y="144">c</text><text x="22" y="74">d</text>
            </g>
            <g font-size="12" fill="var(--c2)">
              <text x="254" y="66">+F(b,d)</text><text x="62" y="64">−F(a,d)</text>
              <text x="254" y="154">−F(b,c)</text><text x="124" y="156">+F(a,c)</text>
            </g>
            <text x="150" y="110" font-size="12" fill="currentColor">P(a&lt;X≤b, c&lt;Y≤d)</text>
          </svg>
          <figcaption>Pegue o grande quadrante até (b,d), tire os dois quadrantes extras e devolva o canto que foi tirado duas vezes.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: a tabela do cliente</h4>
          <p>Usando a tabela da seção 5-1, vamos acumular os pares com \(X\le x\) e \(Y\le y\):</p>
          <p>\(F(1,0)=P(X\le1,Y\le0)=P(0,0)+P(1,0)=0{,}20+0{,}10=0{,}30\).</p>
          <p>\(F(1,1)=P(0,0)+P(0,1)+P(1,0)+P(1,1)=0{,}20+0{,}10+0{,}10+0{,}25=0{,}65\).</p>
          <p>Agora teste a fórmula do retângulo para \(0&lt;X\le2,\ 0&lt;Y\le1\): precisamos de \(F(2,1)=1\), \(F(0,1)=0{,}20+0{,}10=0{,}30\), \(F(2,0)=0{,}20+0{,}10+0{,}05=0{,}35\) e \(F(0,0)=0{,}20\).</p>
          <p>Substituindo: \(F(2,1)-F(0,1)-F(2,0)+F(0,0)=1-0{,}30-0{,}35+0{,}20=0{,}55\).</p>
          <p>Conferindo direto na tabela: \(0&lt;X\le2\) significa \(X\in\{1,2\}\) e \(0&lt;Y\le1\) significa \(Y=1\), logo \(P(1,1)+P(2,1)=0{,}25+0{,}30=0{,}55\). Bateu perfeitamente.</p>
        </div>

        <div class="quiz" data-correta="1">
          <p>Como obter a CDF marginal de \(X\) a partir de \(F_{XY}\)?</p>
          <ol>
            <li>\(F_X(x)=F_{XY}(x,\infty)\)</li>
            <li>\(F_X(x)=F_{XY}(x,0)\)</li>
            <li>\(F_X(x)=F_{XY}(\infty,x)\)</li>
          </ol>
          <div class="explica">\(P(X\le x)=P(X\le x,\ Y\le\infty)\): como \(Y\) pode ser qualquer valor, jogamos \(y\) para o infinito.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(F_{XY}(x,y)=P(X\le x,Y\le y)\), vale para discretas e contínuas.</li>
          <li>Marginais: mande a outra variável para \(\infty\).</li>
          <li>Retângulo: \(F(b,d)-F(a,d)-F(b,c)+F(a,c)\) — o último termo compensa o canto subtraído duas vezes.</li>
        </ul></div>
      `,
    },
    {
      id: '5-3',
      titulo: 'Condicionamento e independência (discretas)',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_1_3_conditioning_independence.php',
      html: String.raw`
        <p>Na empresa de internet, 65% dos clientes cancelam no geral. Mas se você descobre que um cliente específico já fez 2 reclamações, a chance dele cancelar ainda é 65%? Claro que não — ela dispara! E se não mudasse nada, o que isso diria sobre \(X\) e \(Y\)?</p>

        <div class="ideia"><p><b>Ideia central:</b> condicionar em \(X=x\) é <b>dar zoom em uma única linha da tabela</b> e dividir cada célula pelo total dessa linha para que ela volte a somar 1. Se todas as linhas, depois de renormalizadas, ficarem idênticas à marginal \(P_Y\), então \(X\) e \(Y\) são <b>independentes</b>.</p></div>

        <div class="formula">\[ P_{Y\mid X}(y\mid x)=\frac{P_{XY}(x,y)}{P_X(x)}, \qquad \text{independência: } P_{XY}(x,y)=P_X(x)\,P_Y(y)\ \text{ para todo par} \]</div>

        <p>Por que dividimos por \(P_X(x)\)? Olhe a linha \(X=2\) na tabela: as células são \(0{,}05\) (ficou) e \(0{,}30\) (cancelou). Somadas, dão \(0{,}35\), e não 1, porque estamos olhando apenas para os 35% de clientes que reclamaram duas vezes. Ao dividir as duas células por \(0{,}35\), esse grupo passa a ser o nosso "novo 100%": \(\frac{0{,}05}{0{,}35}=\frac17\) e \(\frac{0{,}30}{0{,}35}=\frac67\), que agora somam 1!</p>

        <p>De forma equivalente, \(X\) e \(Y\) são independentes se \(P_{Y\mid X}(y\mid x)=P_Y(y)\) para todo \(x\) com \(P_X(x)&gt;0\). Em português: descobrir o valor de \(X\) não traz informação nenhuma sobre \(Y\). E basta <b>um único par</b> falhar na multiplicação \(P_{XY}(x,y)=P_X(x)P_Y(y)\) para decretar que há dependência.</p>

        <div class="exemplo"><h4>Exemplo: reclamações e cancelamento</h4>
          <p>Vamos dar zoom em cada linha da tabela do cliente e calcular a chance condicional de cancelar (\(Y=1\)):</p>
          <ul>
            <li>Sem reclamações (\(X=0\)): \(P(Y=1\mid X=0)=\dfrac{0{,}10}{0{,}30}=\dfrac13\approx33{,}3\%\).</li>
            <li>Uma reclamação (\(X=1\)): \(P(Y=1\mid X=1)=\dfrac{0{,}25}{0{,}35}=\dfrac57\approx71{,}4\%\).</li>
            <li>Duas reclamações (\(X=2\)): \(P(Y=1\mid X=2)=\dfrac{0{,}30}{0{,}35}=\dfrac67\approx85{,}7\%\).</li>
          </ul>
          <p>O salto de 33% para 86% já entrega a dependência. Conferindo pelo produto no par \((0,0)\): na tabela temos \(P_{XY}(0,0)=0{,}20\), mas o produto das marginais dá \(P_X(0)P_Y(0)=0{,}30\cdot0{,}35=0{,}105\). Como \(0{,}20\ne0{,}105\), \(X\) e \(Y\) são <b>dependentes</b>.</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 360 230" style="max-width:400px;width:100%" role="img" aria-label="Probabilidade de cancelar condicionada ao número de reclamações">
            <line x1="40" y1="190" x2="340" y2="190" stroke="currentColor"/>
            <rect x="70" y="140" width="50" height="50" fill="var(--c1)" opacity="0.7"/>
            <rect x="160" y="83" width="50" height="107" fill="var(--c1)" opacity="0.7"/>
            <rect x="250" y="61" width="50" height="129" fill="var(--c1)" opacity="0.7"/>
            <line x1="40" y1="92" x2="340" y2="92" stroke="var(--c2)" stroke-width="2" stroke-dasharray="6 4"/>
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <text x="95" y="134">1/3</text><text x="185" y="77">5/7</text><text x="275" y="55">6/7</text>
              <text x="95" y="208">X=0</text><text x="185" y="208">X=1</text><text x="275" y="208">X=2</text>
            </g>
            <text x="44" y="86" font-size="12" fill="var(--c2)">P(Y=1) = 0,65 (sem condicionar)</text>
            <text x="40" y="20" font-size="12" fill="currentColor">P(Y=1 | X=x)</text>
          </svg>
          <figcaption>Se fossem independentes, as três barras bateriam com a linha tracejada.</figcaption>
        </figure>

        <div class="exemplo"><h4>Um caso independente</h4>
          <p>Jogue duas moedas justas: \(X\) é o resultado da primeira e \(Y\) da segunda. Cada um dos 4 pares tem probabilidade \(P_{XY}(x,y)=\tfrac14\), que é exatamente \(\tfrac12\cdot\tfrac12=P_X(x)P_Y(y)\) em todas as células. Saber que deu cara na primeira moeda não muda em nada a chance da segunda.</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> para provar <i>dependência</i>, basta encontrar um único par onde \(P_{XY}\ne P_XP_Y\). Já para provar <i>independência</i>, você precisa conferir <b>todas</b> as células — testar só uma célula que bate não prova nada.</p></div>

        <div class="quiz" data-correta="3">
          <p>Para \(P_{XY}(1,1)=0{,}3\), \(P_X(1)=0{,}5\) e \(P_Y(1)=0{,}4\), o que se pode dizer desse par?</p>
          <ol>
            <li>Ele prova a independência.</li>
            <li>Ele não diz nada.</li>
            <li>Ele já mostra dependência, pois \(0{,}3\ne0{,}5\cdot0{,}4=0{,}2\).</li>
          </ol>
          <div class="explica">Um único par com \(P_{XY}\ne P_XP_Y\) basta para concluir que não são independentes.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(P_{Y\mid X}(y\mid x)=P_{XY}(x,y)/P_X(x)\): dê zoom na linha \(x\) e divida pelo total dela para voltar a somar 1.</li>
          <li>Independentes se \(P_{XY}=P_XP_Y\) em todas as células (ou \(P_{Y\mid X}=P_Y\)).</li>
          <li>Um único contraexemplo já prova dependência.</li>
        </ul></div>
      `,
    },
    {
      id: '5-4',
      titulo: 'Funções de duas variáveis (discretas)',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_1_4_functions_two_variables.php',
      html: String.raw`
        <p>Muitas vezes queremos combinar \(X\) e \(Y\) em um único indicador — por exemplo, a soma \(Z=X+Y\) (total de "incidentes" de um cliente: reclamações mais cancelamento) ou o produto \(XY\). Como achar a distribuição e a média desse novo número?</p>

        <div class="ideia"><p><b>Ideia central:</b> para achar a probabilidade de \(Z=g(X,Y)\) valer \(z\), basta recolher todos os pares \((x,y)\) da tabela que produzem \(z\) e somar suas probabilidades. E para calcular a média \(E[g(X,Y)]\), você nem precisa montar a tabela de \(Z\) antes!</p></div>

        <div class="formula">\[ P_Z(z)=\sum_{(x,y):\ g(x,y)=z}P_{XY}(x,y), \qquad E[g(X,Y)]=\sum_x\sum_y g(x,y)\,P_{XY}(x,y) \]</div>
        <div class="formula">\[ E[X+Y]=E[X]+E[Y]\quad(\text{vale sempre, mesmo quando há dependência!}) \]</div>

        <p>A segunda fórmula é a famosa <b>linearidade da esperança</b>: a média da soma é sempre a soma das médias, não importa se \(X\) e \(Y\) são dependentes ou independentes. Essa propriedade economiza páginas de contas.</p>

        <figure class="diagrama">
          <svg viewBox="0 0 400 190" style="max-width:440px;width:100%" role="img" aria-label="Tabela colorida por valor de Z igual a X mais Y">
            <g stroke="var(--muted)">
              <rect x="80" y="30" width="90" height="60" fill="var(--c2)" opacity="0.5"/>
              <rect x="170" y="30" width="90" height="60" fill="var(--c3)" opacity="0.5"/>
              <rect x="260" y="30" width="90" height="60" fill="var(--c4)" opacity="0.5"/>
              <rect x="80" y="90" width="90" height="60" fill="var(--c1)" opacity="0.5"/>
              <rect x="170" y="90" width="90" height="60" fill="var(--c2)" opacity="0.5"/>
              <rect x="260" y="90" width="90" height="60" fill="var(--c3)" opacity="0.5"/>
            </g>
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <text x="125" y="56">z=1</text><text x="125" y="74">p=0,10</text>
              <text x="215" y="56">z=2</text><text x="215" y="74">p=0,25</text>
              <text x="305" y="56">z=3</text><text x="305" y="74">p=0,30</text>
              <text x="125" y="116">z=0</text><text x="125" y="134">p=0,20</text>
              <text x="215" y="116">z=1</text><text x="215" y="134">p=0,10</text>
              <text x="305" y="116">z=2</text><text x="305" y="134">p=0,05</text>
              <text x="125" y="172">X=0</text><text x="215" y="172">X=1</text><text x="305" y="172">X=2</text>
            </g>
            <g font-size="12" fill="currentColor"><text x="40" y="64">Y=1</text><text x="40" y="124">Y=0</text></g>
          </svg>
          <figcaption>Cada cor é um valor de Z = X + Y. Para P(Z=z), some as células da mesma cor.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: a soma \(Z=X+Y\) e o produto \(XY\)</h4>
          <p>Agrupando na figura acima as células com a mesma cor (mesmo valor de \(z=x+y\)):</p>
          <ul>
            <li>\(z=0\): apenas \((0,0)\Rightarrow P_Z(0)=0{,}20\).</li>
            <li>\(z=1\): pares \((0,1)\) e \((1,0)\Rightarrow P_Z(1)=0{,}10+0{,}10=0{,}20\).</li>
            <li>\(z=2\): pares \((1,1)\) e \((2,0)\Rightarrow P_Z(2)=0{,}25+0{,}05=0{,}30\).</li>
            <li>\(z=3\): apenas \((2,1)\Rightarrow P_Z(3)=0{,}30\).</li>
          </ul>
          <p>Conferindo a soma: \(0{,}20+0{,}20+0{,}30+0{,}30=1\). A esperança de \(Z\) é \(E[Z]=0\cdot0{,}20+1\cdot0{,}20+2\cdot0{,}30+3\cdot0{,}30=1{,}70\).</p>
          <p>Agora confira pela linearidade usando só as marginais: \(E[X]=0\cdot0{,}30+1\cdot0{,}35+2\cdot0{,}35=1{,}05\) e \(E[Y]=0\cdot0{,}35+1\cdot0{,}65=0{,}65\). Somando: \(1{,}05+0{,}65=1{,}70\). Muito mais rápido!</p>
          <p>Para o produto \(XY\), só sobrevivem as células onde nem \(x\) nem \(y\) são zero — ou seja, \((1,1)\) e \((2,1)\): \(E[XY]=1\cdot1\cdot0{,}25+2\cdot1\cdot0{,}30=0{,}25+0{,}60=0{,}85\). Guarde esse número: vamos usá-lo na covariância!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> a média da <i>soma</i> sempre se separa (\(E[X+Y]=E[X]+E[Y]\)), mas a média do <i>produto</i> <b>não</b> se separa em geral! Só podemos escrever \(E[XY]=E[X]E[Y]\) quando \(X\) e \(Y\) são independentes (ou não correlacionadas). No nosso exemplo, \(E[XY]=0{,}85\), bem diferente de \(E[X]E[Y]=1{,}05\cdot0{,}65=0{,}6825\).</p></div>

        <div class="quiz" data-correta="1">
          <p>\(X\) e \(Y\) são lançamentos independentes de dois dados. Qual é \(P(X+Y=4)\)?</p>
          <ol>
            <li>3/36, pelos pares (1,3), (2,2) e (3,1)</li>
            <li>1/36</li>
            <li>4/36</li>
          </ol>
          <div class="explica">Três pares somam 4, cada um com probabilidade \(1/36\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(P_Z(z)\): some \(P_{XY}\) sobre todos os pares que produzem \(g(x,y)=z\).</li>
          <li>\(E[g(X,Y)]=\sum\sum g(x,y)\,P_{XY}(x,y)\), sem precisar montar a PMF de \(Z\).</li>
          <li>\(E[X+Y]=E[X]+E[Y]\) vale sempre; já \(E[XY]=E[X]E[Y]\) exige independência.</li>
        </ul></div>
      `,
    },
    {
      id: '5-5',
      titulo: 'Esperança condicional',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_1_5_conditional_expectation.php',
      html: String.raw`
        <p>Este é um dos conceitos mais importantes — e que mais confunde quem está começando — em toda a probabilidade. Vamos separá-lo com calma em duas peças bem distintas.</p>

        <div class="ideia"><p><b>Ideia central — separe os dois objetos:</b></p>
        <ul>
          <li><b>\(E[Y\mid X=x]\) é um número:</b> você já sabe que \(X\) deu o valor fixo \(x\) (deu zoom nessa linha da tabela) e calcula a média de \(Y\) ali dentro.</li>
          <li><b>\(E[Y\mid X]\) é uma variável aleatória:</b> você ainda <i>não</i> sorteou \(X\). Ela é uma regra (ou tabela de consulta) que fica esperando o valor de \(X\) sair para devolver a média correspondente.</li>
        </ul></div>

        <div class="formula">\[ E[Y\mid X=x]=\sum_y y\,P_{Y\mid X}(y\mid x), \qquad E\big[\,E[Y\mid X]\,\big]=E[Y] \]</div>
        <div class="formula">\[ \mathrm{Var}(Y)=E\big[\mathrm{Var}(Y\mid X)\big]+\mathrm{Var}\big(E[Y\mid X]\big) \]</div>

        <p>Como \(E[Y\mid X]\) é uma variável aleatória, faz sentido calcular a média e a variância dela! Isso gera duas leis super intuitivas:</p>
        <ul>
          <li><b>Lei da esperança total:</b> \(E\big[E[Y\mid X]\big]=E[Y]\). Em português: a <b>média global é a média ponderada das médias de cada grupo</b> (pesada pelo tamanho de cada grupo).</li>
          <li><b>Lei da variância total:</b> \(\mathrm{Var}(Y)=E[\mathrm{Var}(Y\mid X)]+\mathrm{Var}(E[Y\mid X])\). Pense nas notas de uma escola dividida em turmas: a variação total das notas vem de <b>duas fontes</b> — os alunos variando <i>dentro</i> da própria turma (\(E[\mathrm{Var}(Y\mid X)]\)) <b>mais</b> as turmas tendo médias diferentes <i>entre si</i> (\(\mathrm{Var}(E[Y\mid X])\)).</li>
        </ul>

        <div class="exemplo"><h4>Exemplo concreto da variância total: duas turmas numa escola</h4>
          <p>Suponha uma escola com duas turmas do mesmo tamanho (50% dos alunos na Turma A, 50% na Turma B):</p>
          <ul>
            <li><b>Turma A:</b> metade tirou 4 e metade tirou 6. Média da turma: \(E[Y\mid A]=5\). Variância <i>dentro</i> da turma: \(\mathrm{Var}(Y\mid A)=\tfrac{(4-5)^2+(6-5)^2}{2}=1\).</li>
            <li><b>Turma B:</b> metade tirou 8 e metade tirou 10. Média da turma: \(E[Y\mid B]=9\). Variância <i>dentro</i> da turma: \(\mathrm{Var}(Y\mid B)=\tfrac{(8-9)^2+(10-9)^2}{2}=1\).</li>
          </ul>
          <p>Agora aplique as duas leis! A variável aleatória \(E[Y\mid X]\) vale 5 (com chance 0,5) ou 9 (com chance 0,5). A média dela é \(0{,}5\cdot5+0{,}5\cdot9=7\), que é a média geral da escola. E a variância dela (variação <i>entre</i> as médias das turmas) é:</p>
          <p>\(\mathrm{Var}(E[Y\mid X])=0{,}5\cdot(5-7)^2+0{,}5\cdot(9-7)^2=0{,}5\cdot4+0{,}5\cdot4=4\).</p>
          <p>Já a média das variâncias <i>dentro</i> de cada turma é \(E[\mathrm{Var}(Y\mid X)]=0{,}5\cdot1+0{,}5\cdot1=1\). Somando as duas fontes: \(\mathrm{Var}(Y)=1+4=5\).</p>
          <p>Conferindo direto com todas as 4 notas equiprováveis (4, 6, 8, 10) em torno da média geral 7: \(\tfrac{(4-7)^2+(6-7)^2+(8-7)^2+(10-7)^2}{4}=\tfrac{9+1+1+9}{4}=5\). Exatamente 1 (dentro) + 4 (entre) = 5!</p>
        </div>

        <div class="exemplo"><h4>Exemplo: dado e moedas</h4>
          <p>Lance um dado (\(X\) = resultado, de 1 a 6) e depois jogue \(X\) moedas justas; \(Y\) = número de caras. Se o dado deu \(X=4\), você joga 4 moedas, então o número \(E[Y\mid X=4]=4/2=2\). Para um \(x\) genérico, \(Y\mid X=x\sim\mathrm{Bin}(x,\tfrac12)\), logo \(E[Y\mid X=x]=x/2\).</p>
          <p>Antes de jogar o dado, a regra aleatória é \(E[Y\mid X]=X/2\). Pela lei da esperança total:</p>
          <p>\(E[Y]=E\big[E[Y\mid X]\big]=E[X/2]=\tfrac12 E[X]=\tfrac{3{,}5}{2}=1{,}75\).</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 400 220" style="max-width:440px;width:100%" role="img" aria-label="Esperança condicional de Y dado X igual a x sobre 2, com a média global">
            <line x1="40" y1="180" x2="380" y2="180" stroke="currentColor"/>
            <line x1="40" y1="20" x2="40" y2="180" stroke="currentColor"/>
            <polyline fill="none" stroke="var(--c1)" stroke-width="1.5" points="90,160 140,140 190,120 240,100 290,80 340,60"/>
            <g fill="var(--c1)">
              <circle cx="90" cy="160" r="5"/><circle cx="140" cy="140" r="5"/><circle cx="190" cy="120" r="5"/>
              <circle cx="240" cy="100" r="5"/><circle cx="290" cy="80" r="5"/><circle cx="340" cy="60" r="5"/>
            </g>
            <line x1="40" y1="110" x2="380" y2="110" stroke="var(--c2)" stroke-width="2" stroke-dasharray="6 4"/>
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <text x="90" y="198">1</text><text x="140" y="198">2</text><text x="190" y="198">3</text>
              <text x="240" y="198">4</text><text x="290" y="198">5</text><text x="340" y="198">6</text>
            </g>
            <text x="46" y="104" font-size="12" fill="var(--c2)">E[Y] = 1,75: média dos pontos, com os pesos de X</text>
            <text x="46" y="30" font-size="12" fill="var(--c1)">E[Y | X = x] = x/2</text>
          </svg>
          <figcaption>Cada ponto é a média de uma "linha". A média ponderada dos pontos é a média global.</figcaption>
        </figure>

        <div class="exemplo"><h4>Conferindo com a tabela do cliente</h4>
          <p>Como \(Y\) só vale 0 ou 1, a média condicional é igual à probabilidade condicional de cancelar que calculamos na seção 5-3: \(E[Y\mid X=0]=\tfrac13\), \(E[Y\mid X=1]=\tfrac57\) e \(E[Y\mid X=2]=\tfrac67\).</p>
          <p>Fazendo a média ponderada pelos pesos \(P_X\) (0,30; 0,35; 0,35):</p>
          <p>\(E\big[E[Y\mid X]\big]=0{,}30\cdot\tfrac13+0{,}35\cdot\tfrac57+0{,}35\cdot\tfrac67=0{,}10+0{,}25+0{,}30=0{,}65=E[Y]\). Bateu na mosca.</p>
        </div>

        <div class="quiz" data-correta="2">
          <p>Os alunos A (60% do total) têm nota média 8 e os alunos B (40%) têm média 6. A média geral é:</p>
          <ol>
            <li>7</li>
            <li>7,2</li>
            <li>6,8</li>
          </ol>
          <div class="explica">Lei da esperança total: \(0{,}6\cdot8+0{,}4\cdot6=4{,}8+2{,}4=7{,}2\).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(E[Y\mid X=x]\) é um <b>número</b> (média na linha \(x\)); já \(E[Y\mid X]\) é uma <b>variável aleatória</b> (depende do \(X\) sorteado).</li>
          <li>Lei da esperança total: \(E[E[Y\mid X]]=E[Y]\) (média ponderada das médias dos grupos).</li>
          <li>Lei da variância total: \(\mathrm{Var}(Y)=E[\mathrm{Var}(Y\mid X)]+\mathrm{Var}(E[Y\mid X])\) (variação dentro + variação entre grupos).</li>
        </ul></div>
      `,
    },
    {
      id: '5-6',
      titulo: 'PDF conjunta e marginais (contínuas)',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_2_1_joint_pdf.php',
      html: String.raw`
        <p>Agora passamos do mundo das tabelas (discreto) para o mundo contínuo. Imagine jogar um dardo num alvo: o ponto onde ele crava é um par \((X,Y)\) de coordenadas contínuas. Não faz sentido perguntar a chance de acertar um ponto exato (é zero!), mas sim a chance de cair dentro de uma <b>região</b> \(A\).</p>

        <div class="ideia"><p><b>Ideia central:</b> no caso 1D, a PDF era uma curva e probabilidade era <i>área</i>. Em 2D, a <b>PDF conjunta</b> \(f_{XY}(x,y)\) é uma superfície (como uma montanha ou tenda sobre o plano) e a probabilidade de cair na região \(A\) é o <b>volume</b> embaixo dessa superfície sobre \(A\). Para achar a marginal de \(X\), "esmagamos" a montanha integrando todo o \(y\).</p></div>

        <div class="formula">\[ P\big((X,Y)\in A\big)=\iint_A f_{XY}(x,y)\,dx\,dy, \qquad f_{XY}(x,y)\ge0, \qquad \iint f_{XY}(x,y)\,dx\,dy=1 \]</div>
        <div class="formula">\[ f_X(x)=\int_{-\infty}^{\infty}f_{XY}(x,y)\,dy, \qquad f_Y(y)=\int_{-\infty}^{\infty}f_{XY}(x,y)\,dx \]</div>

        <p><b>Como montar os limites de uma integral dupla sem se perder:</b> desenhe sempre a região onde \(f_{XY}&gt;0\). Se você for integrar primeiro em \(y\) (de dentro) e depois em \(x\) (de fora), pergunte: <i>"para um \(x\) fixo, trace uma linha vertical — em qual curva \(y\) entra na região e em qual curva \(y\) sai?"</i> A curva de entrada é o limite inferior e a de saída é o limite superior.</p>

        <div class="exemplo"><h4>Exemplo 1: uniforme num triângulo</h4>
          <p>O par \((X,Y)\) é sorteado "totalmente ao acaso" no triângulo \(0\le y\le x\le1\). A base mede 1 e a altura mede 1, então a área do triângulo é \(\tfrac{1\cdot1}{2}=\tfrac12\). Para o volume total dar 1, a altura constante da "tenda" precisa ser \(f_{XY}(x,y)=\tfrac{1}{1/2}=2\) dentro do triângulo (e 0 fora).</p>
          <p><b>Marginal de \(X\):</b> fixe um \(x\) entre 0 e 1 na figura abaixo e suba na vertical. Você entra no triângulo no chão (\(y=0\)) e sai na diagonal (\(y=x\)). Então integramos \(y\) de \(0\) até \(x\):</p>
          <p>\(f_X(x)=\displaystyle\int_0^x 2\,dy=\big[2y\big]_{y=0}^{y=x}=2x-0=2x\), para \(0\le x\le1\).</p>
          <p><b>Marginal de \(Y\):</b> agora fixe um \(y\) entre 0 e 1 e ande na horizontal para a direita. Você entra no triângulo na diagonal (\(x=y\)) e sai na parede direita (\(x=1\)). Então integramos \(x\) de \(y\) até \(1\):</p>
          <p>\(f_Y(y)=\displaystyle\int_y^1 2\,dx=\big[2x\big]_{x=y}^{x=1}=2(1)-2y=2(1-y)\), para \(0\le y\le1\).</p>
          <p><b>Probabilidade de um evento:</b> queremos \(P(X+Y\le1)\). Como a densidade é constante igual a 2, nem precisa integrar — basta multiplicar a altura 2 pela área do triângulo laranja na figura! Ele tem base 1 (de 0 a 1) e topo no encontro de \(y=x\) com \(x+y=1\), que é \((\tfrac12,\tfrac12)\). Logo sua área é \(\tfrac{1\cdot(1/2)}{2}=\tfrac14\), e \(P(X+Y\le1)=2\cdot\tfrac14=\tfrac12\).</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 300 230" style="max-width:340px;width:100%" role="img" aria-label="Triângulo no quadrado unitário com sub-região de X mais Y menor ou igual a 1">
            <rect x="50" y="30" width="160" height="160" fill="none" stroke="var(--muted)"/>
            <polygon points="50,190 210,190 210,30" fill="var(--c1)" opacity="0.25" stroke="var(--c1)" stroke-width="2"/>
            <polygon points="50,190 210,190 130,110" fill="var(--c2)" opacity="0.55" stroke="var(--c2)" stroke-width="2"/>
            <line x1="130" y1="110" x2="210" y2="190" stroke="var(--c2)" stroke-dasharray="4 3"/>
            <g font-size="12" fill="currentColor">
              <text x="46" y="206">0</text><text x="206" y="206">1</text>
              <text x="30" y="194">0</text><text x="36" y="34">1</text>
              <text x="214" y="200">x</text><text x="54" y="26">y</text>
              <text x="150" y="100" fill="var(--c1)">y ≤ x</text>
              <text x="108" y="168" fill="currentColor">x + y ≤ 1</text>
            </g>
          </svg>
          <figcaption>O triângulo azul é o suporte (densidade 2). A parte laranja é o evento X + Y ≤ 1, com metade da massa.</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo 2: \(f_{XY}(x,y)=x+y\) no quadrado \([0,1]^2\) (passo a passo)</h4>
          <p>Aqui a região é o quadrado \(0\le x\le1,\ 0\le y\le1\): para qualquer \(x\) fixo, \(y\) vai de 0 até 1. Vamos conferir se o volume total vale 1:</p>
          <p>1) Integral de dentro (em \(y\), tratando \(x\) como constante): \(\displaystyle\int_0^1(x+y)\,dy=\left[xy+\frac{y^2}{2}\right]_{y=0}^{y=1}=\left(x+\frac12\right)-0=x+\frac12\). Repare que isso já é a marginal \(f_X(x)=x+\tfrac12\)!</p>
          <p>2) Integral de fora (em \(x\)): \(\displaystyle\int_0^1\left(x+\frac12\right)dx=\left[\frac{x^2}{2}+\frac{x}{2}\right]_0^1=\frac12+\frac12=1\). Tudo certo.</p>
          <p>Agora calcule \(P(X\le\tfrac12,\,Y\le\tfrac12)\). No quadradinho \([0,\tfrac12]\times[0,\tfrac12]\):</p>
          <p>1) Dentro: \(\displaystyle\int_0^{1/2}(x+y)\,dy=\left[xy+\frac{y^2}{2}\right]_{y=0}^{y=1/2}=\frac{x}{2}+\frac{1}{8}\).</p>
          <p>2) Fora: \(\displaystyle\int_0^{1/2}\left(\frac{x}{2}+\frac{1}{8}\right)dx=\left[\frac{x^2}{4}+\frac{x}{8}\right]_0^{1/2}=\frac{1/4}{4}+\frac{1/2}{8}=\frac{1}{16}+\frac{1}{16}=\frac{2}{16}=0{,}125\).</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> não coloque os limites de \(0\) a \(1\) no piloto automático! Quando o suporte não é um retângulo (como no triângulo \(0\le y\le x\le1\)), o limite da integral de dentro depende da variável de fora. Desenhe a região antes de escrever qualquer integral.</p></div>

        <div class="quiz" data-correta="2">
          <p>\(f_{XY}\) é constante no quadrado \([0,2]\times[0,2]\) e zero fora. Qual é o valor dessa constante?</p>
          <ol>
            <li>1/2</li>
            <li>1/4</li>
            <li>1/8</li>
          </ol>
          <div class="explica">A área do quadrado é \(2\cdot2=4\); como constante \(\times\) área deve dar 1, a densidade vale \(1/4\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Probabilidade de uma região = volume sob a superfície \(f_{XY}\) (integral dupla).</li>
          <li>Marginal: fixe uma variável e integre a outra entre a curva de entrada e a de saída.</li>
          <li>Uniforme em uma região: densidade = \(1/\text{área}\); probabilidade = área favorável / área total.</li>
        </ul></div>
      `,
    },
    {
      id: '5-7',
      titulo: 'CDF conjunta (contínuas)',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_2_2_joint_cdf.php',
      html: String.raw`
        <p>Na seção anterior você integrou a PDF sobre uma região específica para achar uma probabilidade. E se quiséssemos uma fórmula pronta que devolvesse \(P(X\le x,\,Y\le y)\) para qualquer ponto \((x,y)\) escolhido?</p>

        <div class="ideia"><p><b>Ideia central:</b> no caso contínuo, a CDF conjunta \(F_{XY}(x,y)\) é o volume sob a PDF no quadrante inferior esquerdo até \((x,y)\). E o caminho de volta — ir da CDF para a PDF — é feito pela derivada parcial cruzada.</p></div>

        <div class="formula">\[ F_{XY}(x,y)=\int_{-\infty}^{x}\!\int_{-\infty}^{y}f_{XY}(s,t)\,dt\,ds, \qquad f_{XY}(x,y)=\frac{\partial^2F_{XY}(x,y)}{\partial x\,\partial y} \]</div>

        <p>Não se assuste com o símbolo \(\dfrac{\partial^2 F}{\partial x\,\partial y}\): ele significa simplesmente <b>derivar primeiro em relação a \(x\) tratando \(y\) como uma constante, e depois derivar o resultado em relação a \(y\) tratando \(x\) como constante</b> (ou fazer na ordem inversa — o resultado é o mesmo). Na integral, usamos \(s\) e \(t\) por dentro só para não confundir as variáveis integradas com os limites \(x\) e \(y\).</p>

        <figure class="diagrama">
          <svg viewBox="0 0 300 230" style="max-width:340px;width:100%" role="img" aria-label="Quadrante inferior esquerdo do ponto x y dentro do quadrado unitário">
            <rect x="50" y="30" width="160" height="160" fill="none" stroke="var(--muted)"/>
            <rect x="50" y="110" width="96" height="80" fill="var(--c1)" opacity="0.4" stroke="var(--c1)" stroke-width="2"/>
            <circle cx="146" cy="110" r="4.5" fill="var(--c2)"/>
            <g font-size="12" fill="currentColor">
              <text x="152" y="106" fill="var(--c2)">(x, y)</text>
              <text x="70" y="156" fill="currentColor">F(x,y) = P(X ≤ x, Y ≤ y)</text>
            </g>
          </svg>
          <figcaption>A região sombreada é a massa acumulada até o ponto (x, y).</figcaption>
        </figure>

        <div class="exemplo"><h4>Exemplo: \(f_{XY}(x,y)=x+y\) em \([0,1]^2\) (passo a passo)</h4>
          <p>Para um ponto \((x,y)\) dentro do quadrado (\(0\le x\le1,\ 0\le y\le1\)), a densidade só existe a partir de 0, então \(s\) vai de \(0\) a \(x\) e \(t\) vai de \(0\) a \(y\):</p>
          <p>1) Integral de dentro (em \(t\), tratando \(s\) como constante): \(\displaystyle\int_0^y(s+t)\,dt=\left[st+\frac{t^2}{2}\right]_{t=0}^{t=y}=sy+\frac{y^2}{2}\).</p>
          <p>2) Integral de fora (em \(s\), tratando \(y\) como constante): \(\displaystyle\int_0^x\left(sy+\frac{y^2}{2}\right)ds=\left[\frac{s^2y}{2}+\frac{sy^2}{2}\right]_{s=0}^{s=x}=\frac{x^2y+xy^2}{2}\).</p>
          <p><b>Conferindo de volta com a derivada cruzada:</b> primeiro derive em \(y\) (tratando \(x\) como constante): \(\dfrac{\partial F}{\partial y}=\dfrac{x^2\cdot1+x\cdot2y}{2}=\dfrac{x^2}{2}+xy\). Agora derive isso em \(x\) (tratando \(y\) como constante): \(\dfrac{2x}{2}+1\cdot y=x+y=f_{XY}(x,y)\). Bateu!</p>
          <p><b>Usando a fórmula pronta:</b> \(F(\tfrac12,\tfrac12)=\dfrac{(1/4)(1/2)+(1/2)(1/4)}{2}=\dfrac{1/8+1/8}{2}=0{,}125\) — o mesmo número da seção 5-6, sem precisar integrar de novo.</p>
          <p><b>Marginal:</b> como \(Y\) nunca passa de 1, mandar \(y\to\infty\) é o mesmo que colocar \(y=1\): \(F_X(x)=F(x,1)=\dfrac{x^2+x}{2}\), cuja derivada dá \(x+\tfrac12=f_X(x)\).</p>
        </div>

        <p>Todas as propriedades da seção 5-2 continuam idênticas aqui, incluindo a regra das folhas sobrepostas para retângulos: \(P(a&lt;X\le b,\ c&lt;Y\le d)=F(b,d)-F(a,d)-F(b,c)+F(a,c)\).</p>

        <div class="quiz" data-correta="1">
          <p>Se \(F_{XY}(x,y)=xy\) para \(0\le x,y\le1\), qual é a densidade conjunta nesse quadrado?</p>
          <ol>
            <li>\(f(x,y)=1\)</li>
            <li>\(f(x,y)=x+y\)</li>
            <li>\(f(x,y)=xy\)</li>
          </ol>
          <div class="explica">Derivando \(xy\) em relação a \(x\) (com \(y\) constante) dá \(y\); derivando \(y\) em relação a \(y\) dá \(1\). É a uniforme no quadrado.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(F_{XY}(x,y)=\iint\) da PDF sobre \((-\infty,x]\times(-\infty,y]\).</li>
          <li>\(f_{XY}=\partial^2F/\partial x\partial y\): derive em uma variável de cada vez, tratando a outra como constante.</li>
          <li>Marginal: \(F_X(x)=F_{XY}(x,\infty)\) (ou no maior valor possível de \(Y\)).</li>
        </ul></div>
      `,
    },
    {
      id: '5-8',
      titulo: 'Condicionamento e independência (contínuas)',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_2_3_conditioning_independence.php',
      html: String.raw`
        <p>No caso contínuo, a probabilidade de \(X\) cair exatamente em \(0{,}6\) é zero. Então como falar em "dado que \(X=0{,}6\)" sem dividir por zero? O truque é trocar probabilidades pontuais por <b>densidades</b> — exatamente a mesma ideia geométrica de dar zoom numa fatia.</p>

        <div class="ideia"><p><b>Ideia central:</b> corte a superfície \(f_{XY}(x,y)\) com uma faca vertical em \(X=x\). A curva que aparece nesse corte tem área total igual a \(f_X(x)\). Dividindo a altura da fatia por \(f_X(x)\), a área dela volta a ser 1 — essa curva renormalizada é a <b>PDF condicional</b> \(f_{Y\mid X}(y\mid x)\).</p></div>

        <div class="formula">\[ f_{Y\mid X}(y\mid x)=\frac{f_{XY}(x,y)}{f_X(x)}, \qquad E[Y\mid X=x]=\int_{-\infty}^{\infty} y\,f_{Y\mid X}(y\mid x)\,dy \]</div>
        <div class="formula">\[ \text{Independência: } f_{XY}(x,y)=f_X(x)\,f_Y(y)\ \text{ para todo }(x,y) \]</div>

        <p>Vale exatamente a mesma distinção da seção 5-5: \(E[Y\mid X=x]\) é um <b>número</b> (a média de \(Y\) dentro da fatia em \(x\)), enquanto \(E[Y\mid X]\) é uma <b>variável aleatória</b> antes de sabermos \(X\). E a lei da esperança total continua firme: \(E[Y]=E\big[E[Y\mid X]\big]\).</p>

        <p><b>Atalho visual para independência:</b> olhe para a região onde \(f_{XY}&gt;0\) (o suporte). Se ela <b>não for um retângulo</b> com lados paralelos aos eixos, \(X\) e \(Y\) já são <b>automaticamente dependentes</b>! Por quê? Porque saber \(X\) muda o intervalo onde \(Y\) pode existir.</p>

        <div class="exemplo"><h4>Exemplo: o triângulo, de novo (passo a passo)</h4>
          <p>Retome \(f_{XY}(x,y)=2\) no triângulo \(0\le y\le x\le1\), onde já calculamos \(f_X(x)=2x\) e \(f_Y(y)=2(1-y)\).</p>
          <p><b>Fatia condicional:</b> fixe um \(x\) (digamos \(x=0{,}6\)). Nessa fatia vertical, \(y\) vai de \(0\) até \(x\), e a densidade condicional é:</p>
          <p>\(f_{Y\mid X}(y\mid x)=\dfrac{f_{XY}(x,y)}{f_X(x)}=\dfrac{2}{2x}=\dfrac1x\), para \(0\le y\le x\).</p>
          <p>Olhe para essa fórmula: em \(y\), ela é constante igual a \(1/x\) no intervalo \([0,x]\). Ou seja, dado \(X=x\), \(Y\sim U(0,x)\)!</p>
          <p><b>Esperança condicional e esperança total:</b> o ponto médio de \(U(0,x)\) é \(E[Y\mid X=x]=x/2\) (um número para cada \(x\)), logo \(E[Y\mid X]=X/2\) (variável aleatória). Primeiro ache \(E[X]=\displaystyle\int_0^1 x\cdot 2x\,dx=\left[\frac{2x^3}{3}\right]_0^1=\frac23\). Agora aplique a lei da esperança total:</p>
          <p>\(E[Y]=E\big[E[Y\mid X]\big]=E[X/2]=\frac12\cdot\frac23=\frac13\).</p>
          <p>Conferindo diretamente pela marginal \(f_Y(y)=2(1-y)\): \(\displaystyle\int_0^1 y\cdot2(1-y)\,dy=2\int_0^1(y-y^2)\,dy=2\left[\frac{y^2}{2}-\frac{y^3}{3}\right]_0^1=2\left(\frac12-\frac13\right)=\frac13\). Bateu!</p>
          <p><b>Independência?</b> O suporte é um triângulo (não é retângulo!), então já sabemos que são dependentes. Conferindo: \(f_X(x)f_Y(y)=4x(1-y)\ne2\).</p>
        </div>

        <figure class="diagrama">
          <svg viewBox="0 0 300 230" style="max-width:340px;width:100%" role="img" aria-label="Fatia vertical do triângulo em x igual a 0,6">
            <rect x="50" y="30" width="160" height="160" fill="none" stroke="var(--muted)"/>
            <polygon points="50,190 210,190 210,30" fill="var(--c1)" opacity="0.25" stroke="var(--c1)" stroke-width="2"/>
            <line x1="146" y1="190" x2="146" y2="94" stroke="var(--c2)" stroke-width="5"/>
            <g font-size="12" fill="currentColor">
              <text x="136" y="206">x = 0,6</text>
              <text x="152" y="140" fill="var(--c2)">Y | X=x ~ U(0, x)</text>
              <text x="152" y="90" fill="var(--c1)">y = x</text>
            </g>
          </svg>
          <figcaption>A fatia em X = x vai de 0 até x, com densidade uniforme.</figcaption>
        </figure>

        <div class="exemplo"><h4>Um caso independente (e um contraexemplo no quadrado)</h4>
          <p>Seja \(f_{XY}(x,y)=4xy\) no quadrado \([0,1]^2\). O suporte é retangular, então testamos as marginais: \(f_X(x)=\displaystyle\int_0^1 4xy\,dy=4x\left[\frac{y^2}{2}\right]_0^1=2x\), e por simetria \(f_Y(y)=2y\). Como \(f_X(x)f_Y(y)=(2x)(2y)=4xy=f_{XY}(x,y)\), elas são <b>independentes</b>.</p>
          <p>Atenção: suporte retangular é necessário, mas não suficiente! Em \(f_{XY}(x,y)=x+y\) no mesmo quadrado \([0,1]^2\), temos \(f_X(x)f_Y(y)=(x+\tfrac12)(y+\tfrac12)\ne x+y\), logo são <b>dependentes</b>.</p>
        </div>

        <div class="quiz" data-correta="3">
          <p>\(f_{XY}\) é uniforme no triângulo \(0\le x\le y\le1\). Podem \(X\) e \(Y\) ser independentes?</p>
          <ol>
            <li>Sim, porque a densidade é constante.</li>
            <li>Sim, porque as marginais existem.</li>
            <li>Não, porque o suporte não é um retângulo.</li>
          </ol>
          <div class="explica">Saber que \(X=0{,}9\) força \(Y\ge0{,}9\): a informação sobre \(X\) muda a faixa de \(Y\), então há dependência.</div>
        </div>

        <div class="sintese"><ul>
          <li>\(f_{Y\mid X}(y\mid x)=f_{XY}(x,y)/f_X(x)\): fatia vertical em \(x\) dividida por sua área para voltar a ter área 1.</li>
          <li>Independência: \(f_{XY}=f_Xf_Y\) em todo ponto (e suporte obrigatoriamente retangular).</li>
          <li>\(E[Y]=E[E[Y\mid X]]\) também vale no caso contínuo.</li>
        </ul></div>
      `,
    },
    {
      id: '5-9',
      titulo: 'Funções de duas variáveis contínuas',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_2_4_functions.php',
      html: String.raw`
        <p>Você espera duas etapas seguidas de um atendimento, cada uma com tempo aleatório independente. O tempo total \(Z=X+Y\) continua com a mesma distribuição das partes, ou muda de formato? E se precisarmos de outra combinação, como a razão \(X/(X+Y)\)?</p>

        <div class="ideia"><p><b>Ideia central — três ferramentas no seu cinto:</b> (1) <b>Método da CDF:</b> escreva \(F_Z(z)=P(g(X,Y)\le z)\) como integral dupla e derive depois; (2) <b>Convolução:</b> atalho direto para a soma \(Z=X+Y\) de independentes; (3) <b>Jacobiano:</b> a versão 2D da mudança de variável do Capítulo 4.</p></div>

        <div class="formula">\[ Z=X+Y\ \text{(independentes)}:\quad f_Z(z)=\int_{-\infty}^{\infty}f_X(x)\,f_Y(z-x)\,dx \]</div>
        <div class="formula">\[ (U,V)=g(X,Y)\ \text{invertível}:\quad f_{UV}(u,v)=f_{XY}\big(x(u,v),y(u,v)\big)\,\big|J\big|,\quad J=\det\frac{\partial(x,y)}{\partial(u,v)} \]</div>
        <div class="formula">\[ E[g(X,Y)]=\iint g(x,y)\,f_{XY}(x,y)\,dx\,dy \]</div>

        <p><b>Intuição da convolução:</b> para a soma \(X+Y\) bater em um alvo \(z\), se \(X\) cair em um valor \(x\), então \(Y\) fica <i>obrigado</i> a cair exatamente em \(z-x\). Como são independentes, a densidade desse par é o produto \(f_X(x)\,f_Y(z-x)\). Somando (integrando) sobre todos os valores possíveis de \(x\), temos a densidade total em \(z\).</p>

        <p><b>Intuição do jacobiano:</b> lembra no Capítulo 4 que, ao transformar uma variável contínua \(Y=g(X)\), multiplicávamos a densidade por \(|dx/dy|\) porque esticar a reta dilui a densidade? Em 2D é exatamente a mesma coisa: transformar \((X,Y)\) em \((U,V)\) estica ou encolhe pequenos quadradinhos em paralelogramos, e \(|J|\) é simplesmente o <b>fator de esticamento de área em 2D</b> — o primo bidimensional do \(|dx/dy|\)!</p>

        <div class="exemplo"><h4>Exemplo 1: soma de duas uniformes (convolução passo a passo)</h4>
          <p>Sejam \(X,Y\) independentes \(U(0,1)\) e \(Z=X+Y\). Na convolução \(f_Z(z)=\int f_X(x)f_Y(z-x)\,dx\), o produto vale 1 apenas quando <b>ambos</b> caem em \([0,1]\):</p>
          <p>Precisamos de \(0\le x\le1\) <b>e</b> \(0\le z-x\le1\) (que, isolando \(x\), equivale a \(z-1\le x\le z\)). Agora separe em dois casos:</p>
          <ul>
            <li><b>Quando \(0\le z\le1\):</b> como \(z-1\le0\), o intervalo comum para \(x\) vai de \(0\) até \(z\). Logo \(f_Z(z)=\displaystyle\int_0^z 1\,dx=z\).</li>
            <li><b>Quando \(1\le z\le2\):</b> como \(z\ge1\), o intervalo comum para \(x\) vai de \(z-1\) até \(1\). Logo \(f_Z(z)=\displaystyle\int_{z-1}^1 1\,dx=1-(z-1)=2-z\).</li>
          </ul>
          <div class="formula">\[ f_Z(z)=\begin{cases} z, &amp; 0\le z\le1\\ 2-z, &amp; 1\le z\le2 \end{cases} \]</div>
          <p>O gráfico vira um triângulo com pico em \(z=1\): somas muito perto de 0 ou de 2 são raras porque exigem que as duas variáveis sejam extremas juntas, enquanto somas perto de 1 podem acontecer de muitos jeitos. Veja na simulação (a média de 2 uniformes tem o mesmo formato triangular):</p>
        </div>
        <div class="viz" data-viz="tlc" data-params='{"base":"uniforme","n":2}'></div>

        <div class="exemplo"><h4>Exemplo 2: soma de normais independentes</h4>
          <p>Uma propriedade preciosa: se \(X\sim N(\mu_1,\sigma_1^2)\) e \(Y\sim N(\mu_2,\sigma_2^2)\) são independentes, então a soma continua normal, com médias somadas e variâncias somadas: \(X+Y\sim N(\mu_1+\mu_2,\ \sigma_1^2+\sigma_2^2)\).</p>
          <p>Com \(X\sim N(2,9)\) e \(Y\sim N(1,16)\): \(X+Y\sim N(2+1,\ 9+16)=N(3,25)\) (desvio-padrão \(\sqrt{25}=5\)). Assim, \(P(X+Y&gt;8)=1-\Phi\!\left(\tfrac{8-3}{5}\right)=1-\Phi(1)\approx0{,}159\).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 3: máximo e mínimo (pelo método da CDF)</h4>
          <p>Para \(X,Y\) independentes, dizer que o máximo \(M=\max(X,Y)\) é no máximo \(m\) é o mesmo que dizer que <i>ambos</i> são no máximo \(m\): \(M\le m\iff X\le m\text{ e }Y\le m\). Pela independência, \(F_M(m)=F_X(m)\,F_Y(m)\).</p>
          <p>Para o mínimo \(W=\min(X,Y)\), o caminho limpo é olhar o contrário: \(W&gt;m\iff X&gt;m\text{ e }Y&gt;m\), logo \(P(W&gt;m)=P(X&gt;m)\,P(Y&gt;m)\).</p>
        </div>

        <div class="exemplo"><h4>Exemplo 4: jacobiano com exponenciais (passo a passo)</h4>
          <p>Sejam \(X,Y\) independentes \(\mathrm{Exp}(1)\): \(f_{XY}(x,y)=e^{-x}e^{-y}=e^{-(x+y)}\) para \(x,y&gt;0\). Defina \(U=X+Y\) (tempo total) e \(V=X/(X+Y)\) (fração do tempo gasta na primeira etapa).</p>
          <p>1) <b>Inverta a transformação</b> (escreva \(x\) e \(y\) em função de \(u\) e \(v\)): de \(v=x/u\) temos \(x=uv\), e como \(x+y=u\), vem \(y=u-uv=u(1-v)\). O domínio vira \(u&gt;0\) e \(0&lt;v&lt;1\).</p>
          <p>2) <b>Calcule o determinante do jacobiano:</b> monte a matriz das derivadas parciais \(\begin{pmatrix}\partial x/\partial u &amp; \partial x/\partial v \\ \partial y/\partial u &amp; \partial y/\partial v\end{pmatrix}=\begin{pmatrix}v &amp; u \\ 1-v &amp; -u\end{pmatrix}\).</p>
          <p>O determinante é \(J=v(-u)-u(1-v)=-uv-u+uv=-u\). Como \(u&gt;0\), o fator de esticamento de área é \(|J|=|-u|=u\).</p>
          <p>3) <b>Aplique a fórmula:</b> \(f_{UV}(u,v)=f_{XY}\big(uv,\,u(1-v)\big)\cdot|J|=e^{-u}\cdot u=u\,e^{-u}\), para \(u&gt;0\) e \(0&lt;v&lt;1\).</p>
          <p>Olhe que bonito: o suporte é retangular e a fórmula fatora em \((u\,e^{-u})\cdot 1\). Logo \(U\sim\mathrm{Gama}(2,1)\), \(V\sim U(0,1)\), e eles são <b>independentes</b>!</p>
        </div>

        <div class="atencao"><p><b>Pegadinha:</b> na convolução, a segunda densidade entra como \(f_Y(z-x)\), <i>não</i> \(f_Y(x)\). Além disso, a fórmula da convolução só funciona quando \(X\) e \(Y\) são independentes.</p></div>

        <div class="quiz" data-correta="2">
          <p>\(X\sim N(0,1)\) e \(Y\sim N(0,1)\) independentes. Qual a distribuição de \(X-Y\)?</p>
          <ol>
            <li>\(N(0,0)\)</li>
            <li>\(N(0,2)\)</li>
            <li>\(N(0,4)\)</li>
          </ol>
          <div class="explica">Média \(0-0=0\); variâncias <i>sempre somam</i> (mesmo na subtração, pois \(\mathrm{Var}(-Y)=(-1)^2\mathrm{Var}(Y)=\mathrm{Var}(Y)\)): \(1+1=2\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Método da CDF: \(F_Z(z)=P(g(X,Y)\le z)\) via integral dupla; derive para achar a PDF.</li>
          <li>Soma de independentes: convolução \(f_Z(z)=\int f_X(x)f_Y(z-x)\,dx\). Somas (e diferenças) de normais independentes continuam normais.</li>
          <li>Transformação 2D invertível: \(f_{UV}=f_{XY}\cdot|J|\), onde \(|J|\) é o fator de esticamento de área. Máximo e mínimo saem direto das CDFs.</li>
        </ul></div>
      `,
    },
    {
      id: '5-10',
      titulo: 'Covariância e correlação',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_3_1_covariance_correlation.php',
      html: String.raw`
        <p>Quando \(X\) sobe, \(Y\) costuma subir junto, descer, ou não ligar a mínima? Precisamos de um único número que resuma a força e o sentido dessa tendência linear.</p>

        <div class="ideia"><p><b>Ideia central:</b> a <b>covariância</b> testa se \(X\) e \(Y\) costumam ficar acima ou abaixo das suas médias <i>juntas</i> (positiva) ou em lados opostos (negativa). A <b>correlação \(\rho\)</b> divide a covariância pelos desvios-padrão para remover as unidades de medida e prender o número entre \(-1\) e \(+1\).</p></div>

        <div class="formula">\[ \mathrm{Cov}(X,Y)=E\big[(X-\mu_X)(Y-\mu_Y)\big]=E[XY]-E[X]E[Y], \qquad \rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y} \]</div>
        <div class="formula">\[ \mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)+2\,\mathrm{Cov}(X,Y), \qquad \mathrm{Cov}(aX+b,\,cY+d)=ac\,\mathrm{Cov}(X,Y) \]</div>

        <p><b>Por que o sinal da covariância funciona?</b> Olhe para o produto \((X-\mu_X)(Y-\mu_Y)\):</p>
        <ul>
          <li><b>Sobem juntas:</b> quando \(X\) está acima da média (\(+\)), \(Y\) também tende a estar acima (\(+\)), dando \((+)(+)=+\). Quando \(X\) está abaixo (\(-\)), \(Y\) tende a estar abaixo (\(-\)), dando \((-)(-)=+\). Na média, o produto dá <b>positivo</b>.</li>
          <li><b>Andam em sentidos opostos:</b> um fica acima da média (\(+\)) enquanto o outro fica abaixo (\(-\)), dando \((+)(-)=-\). Na média, o resultado é <b>negativo</b>.</li>
        </ul>

        <p><b>Por que criar a correlação \(\rho\)?</b> Porque a covariância carrega unidades esquisitas (como \(\text{cm}\cdot\text{kg}\)): se você trocar a altura de metros para centímetros, a covariância multiplica por 100, mesmo sem nada mudar na relação entre altura e peso! Ao dividir por \(\sigma_X\sigma_Y\), as unidades se cancelam e \(\rho\) fica sempre preso em \([-1,1]\). Além disso, \(\rho=+1\) ou \(-1\) acontece exatamente quando todos os pontos caem sobre uma reta perfeita \(Y=aX+b\).</p>

        <p>Outros fatos essenciais: \(\mathrm{Cov}(X,X)=\mathrm{Var}(X)\), e se \(X,Y\) são independentes, então \(\mathrm{Cov}(X,Y)=0\) (e \(\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)\)).</p>

        <div class="exemplo"><h4>Exemplo: tabela do cliente (passo a passo)</h4>
          <p>Da seção 5-4 já conhecemos \(E[XY]=0{,}85\), \(E[X]=1{,}05\) e \(E[Y]=0{,}65\):</p>
          <p>1) <b>Covariância:</b> \(\mathrm{Cov}(X,Y)=0{,}85-1{,}05\cdot0{,}65=0{,}85-0{,}6825=0{,}1675\) (positiva: mais reclamações andam junto com mais cancelamentos).</p>
          <p>2) <b>Variâncias:</b> \(E[X^2]=0^2\cdot0{,}30+1^2\cdot0{,}35+2^2\cdot0{,}35=0{,}35+1{,}40=1{,}75\), logo \(\mathrm{Var}(X)=1{,}75-1{,}05^2=1{,}75-1{,}1025=0{,}6475\). Como \(Y\) é Bernoulli\((0{,}65)\), \(\mathrm{Var}(Y)=0{,}65\cdot0{,}35=0{,}2275\).</p>
          <p>3) <b>Correlação:</b> \(\rho=\dfrac{0{,}1675}{\sqrt{0{,}6475\cdot0{,}2275}}=\dfrac{0{,}1675}{\sqrt{0{,}1473}}\approx\dfrac{0{,}1675}{0{,}384}\approx0{,}44\). Uma associação linear positiva moderada.</p>
        </div>

        <p>Brinque com o controle abaixo para ver como \(\rho\) muda a nuvem de pontos (a tabela do cliente fica parecida com \(\rho\approx0{,}44\)):</p>
        <div class="viz" data-viz="dispersao" data-params='{"rho":0.44}'></div>

        <div class="atencao"><p><b>Pegadinha clássica:</b> \(\mathrm{Cov}(X,Y)=0\) <i>não</i> garante independência! Veja: tome \(X\sim U(-1,1)\) e \(Y=X^2\). Aqui \(Y\) é completamente determinado por \(X\) (dependência total!), mas por simetria \(E[X]=0\) e \(E[XY]=E[X^3]=0\), então \(\mathrm{Cov}(X,Y)=0-0=0\). A correlação só enxerga relação em <b>linha reta</b> — ela é cega para curvas em U.</p></div>

        <figure class="diagrama">
          <svg viewBox="0 0 360 200" style="max-width:380px;width:100%" role="img" aria-label="Parábola Y igual a X ao quadrado: correlação zero com dependência total">
            <line x1="30" y1="170" x2="340" y2="170" stroke="currentColor"/>
            <line x1="180" y1="30" x2="180" y2="175" stroke="currentColor"/>
            <polyline fill="none" stroke="var(--c1)" stroke-width="2.5" points="60,40 90,97 120,138 150,162 180,170 210,162 240,138 270,97 300,40"/>
            <g fill="var(--c2)"><circle cx="75" cy="68" r="4"/><circle cx="105" cy="118" r="4"/><circle cx="135" cy="151" r="4"/><circle cx="225" cy="151" r="4"/><circle cx="255" cy="118" r="4"/><circle cx="285" cy="68" r="4"/></g>
            <text x="196" y="50" font-size="12" fill="currentColor">Y = X²: ρ = 0, mas Y depende de X</text>
          </svg>
          <figcaption>Os lados esquerdo e direito da parábola se cancelam na covariância.</figcaption>
        </figure>

        <div class="quiz" data-correta="3">
          <p>\(\mathrm{Var}(X)=4\), \(\mathrm{Var}(Y)=9\) e \(\mathrm{Cov}(X,Y)=3\). Quanto vale \(\mathrm{Var}(X+Y)\)?</p>
          <ol>
            <li>13</li>
            <li>16</li>
            <li>19</li>
          </ol>
          <div class="explica">\(\mathrm{Var}(X+Y)=4+9+2\cdot3=19\). Esquecer o termo \(2\,\mathrm{Cov}\) daria 13 (errado).</div>
        </div>

        <div class="sintese"><ul>
          <li>\(\mathrm{Cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]=E[XY]-E[X]E[Y]\); positiva se sobem juntas, negativa se vão em sentidos opostos.</li>
          <li>\(\rho=\mathrm{Cov}/(\sigma_X\sigma_Y)\in[-1,1]\): sem unidade de medida; \(\pm1\) significa reta perfeita.</li>
          <li>\(\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)+2\,\mathrm{Cov}(X,Y)\).</li>
          <li>Independentes implica \(\mathrm{Cov}=0\), mas \(\mathrm{Cov}=0\) não implica independência.</li>
        </ul></div>
      `,
    },
    {
      id: '5-11',
      titulo: 'Normal bivariada',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_3_2_bivariate_normal_dist.php',
      html: String.raw`
        <p>Altura de pais e filhos, notas em duas provas, ruído em dois sensores: em todos esses casos, cada variável sozinha tem formato de sino e as duas guardam uma tendência linear entre si. O modelo clássico para esse par é a <b>normal bivariada</b>.</p>

        <div class="ideia"><p><b>Ideia central:</b> imagine uma montanha suave em formato de sino 3D sobre o plano \((x,y)\), definida por cinco parâmetros: \(\mu_X,\mu_Y,\sigma_X,\sigma_Y\) e \(\rho\). Se você cortar essa montanha em fatias horizontais (como curvas de nível num mapa), aparecem <b>elipses</b> inclinadas para cima (se \(\rho&gt;0\)) ou para baixo (se \(\rho&lt;0\)). Ela é o sonho de quem calcula: marginais, condicionais e somas continuam todas normais.</p></div>

        <div class="formula">\[ f_{XY}(x,y)=\frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}}\exp\!\left\{-\frac{1}{2(1-\rho^2)}\left[\left(\tfrac{x-\mu_X}{\sigma_X}\right)^2-2\rho\,\tfrac{x-\mu_X}{\sigma_X}\,\tfrac{y-\mu_Y}{\sigma_Y}+\left(\tfrac{y-\mu_Y}{\sigma_Y}\right)^2\right]\right\} \]</div>

        <p>Você quase nunca precisa decorar essa fórmula gigante — o que realmente usamos no dia a dia são quatro propriedades de ouro:</p>
        <ol>
          <li><b>Marginais normais:</b> \(X\sim N(\mu_X,\sigma_X^2)\) e \(Y\sim N(\mu_Y,\sigma_Y^2)\), e o parâmetro \(\rho\) é exatamente a correlação entre elas.</li>
          <li><b>\(\rho=0\) equivale a independência:</b> na fórmula acima, se \(\rho=0\), o termo cruzado some e a exponencial se separa em \(f_X(x)f_Y(y)\). Lembre-se: essa mágica só vale na normal <i>conjunta</i>!</li>
          <li><b>Combinações lineares são normais:</b> qualquer \(aX+bY\) também é normal, com média \(a\mu_X+b\mu_Y\) e variância \(a^2\sigma_X^2+b^2\sigma_Y^2+2ab\rho\sigma_X\sigma_Y\).</li>
          <li><b>Condicional normal (a reta de regressão):</b></li>
        </ol>
        <div class="formula">\[ Y\mid X=x\ \sim\ N\!\left(\mu_Y+\rho\,\frac{\sigma_Y}{\sigma_X}(x-\mu_X),\ \ (1-\rho^2)\,\sigma_Y^2\right) \]</div>

        <p>Olhe com carinho para os dois pedaços da condicional — eles explicam a <b>regressão linear</b> de um jeito cristalino:</p>
        <ul>
          <li><b>Média condicional:</b> \(\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)\) é uma <i>reta</i> em função de \(x\)! Se \(X\) está 2 desvios-padrão acima da média dele, nossa melhor previsão para \(Y\) sobe apenas \(2\rho\) desvios-padrão acima de \(\mu_Y\). Como \(|\rho|&lt;1\), a previsão é puxada de volta para a média — é a famosa <b>regressão à média</b>.</li>
          <li><b>Variância condicional:</b> \((1-\rho^2)\sigma_Y^2\). Antes de saber \(X\), a incerteza sobre \(Y\) era \(\sigma_Y^2\); depois de observar \(X\), uma fração \(\rho^2\) dessa variância é explicada, sobrando apenas \((1-\rho^2)\) da incerteza original!</li>
        </ul>

        <p><b>Receita para gerar um par normal bivariado:</b> comece com \(Z_1,Z_2\sim N(0,1)\) independentes e faça \(X=\mu_X+\sigma_XZ_1\) e \(Y=\mu_Y+\sigma_Y\big(\rho Z_1+\sqrt{1-\rho^2}\,Z_2\big)\). Veja a intuição: \(Y\) mistura uma parte compartilhada com \(X\) (peso \(\rho\)) e uma parte de ruído próprio independente (peso \(\sqrt{1-\rho^2}\)).</p>

        <div class="exemplo"><h4>Exemplo: altura de pai e filho</h4>
          <p>Altura do pai \(X\sim N(170,6^2)\), do filho \(Y\sim N(172,6^2)\), com \(\rho=0{,}5\). Sabemos que o pai mede \(182\text{ cm}\) (12 cm acima da média).</p>
          <p><b>Média condicional:</b> \(172+0{,}5\cdot\tfrac66\cdot(182-170)=172+6=178\text{ cm}\).</p>
          <p><b>Variância condicional:</b> \((1-0{,}5^2)\cdot36=0{,}75\cdot36=27\), desvio-padrão \(\sqrt{27}\approx5{,}2\text{ cm}\).</p>
          <p><b>Probabilidade:</b> \(P(Y&gt;180\mid X=182)=1-\Phi\!\left(\tfrac{180-178}{5{,}2}\right)\approx1-\Phi(0{,}38)\approx0{,}35\).</p>
          <p>Repare nos dois efeitos juntos: o filho de pai muito alto tende a ser alto, mas "regride" em direção à média (esperamos 178 cm, e não 184 cm) e temos menos incerteza sobre ele (variância caiu de 36 para 27).</p>
        </div>

        <div class="viz" data-viz="dispersao" data-params='{"rho":0.5}'></div>

        <pre class="python">import numpy as np
rho = 0.5
z1, z2 = np.random.randn(2, 400000)
x = 170 + 6 * z1
y = 172 + 6 * (rho * z1 + np.sqrt(1 - rho**2) * z2)
print("correlação:", np.corrcoef(x, y)[0, 1])
sel = np.abs(x - 182) &lt; 0.2           # fatia perto de X = 182
print("média condicional:", y[sel].mean(), " desvio:", y[sel].std())</pre>

        <div class="atencao"><p><b>Pegadinha:</b> "\(X\) e \(Y\) normais com \(\mathrm{Cov}=0\) são independentes" só vale se o par for <i>conjuntamente</i> normal (normal bivariada). É possível construir duas variáveis cuja marginal de cada uma é normal, com \(\mathrm{Cov}=0\), mas que ainda assim são dependentes.</p></div>

        <div class="quiz" data-correta="1">
          <p>Num par normal bivariado com \(\rho=0\), podemos afirmar que:</p>
          <ol>
            <li>\(X\) e \(Y\) são independentes.</li>
            <li>\(X\) e \(Y\) são iguais.</li>
            <li>\(X\) e \(Y\) têm a mesma variância.</li>
          </ol>
          <div class="explica">Para a normal bivariada, \(\rho=0\) faz o termo cruzado sumir e \(f_{XY}\) se fatora exatamente em \(f_Xf_Y\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Cinco parâmetros: \(\mu_X,\mu_Y,\sigma_X,\sigma_Y,\rho\); curvas de nível são elipses inclinadas conforme \(\rho\).</li>
          <li>Marginais, condicionais e combinações lineares \(aX+bY\) são todas normais.</li>
          <li>\(Y\mid X=x\) tem média na reta \(\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)\) e variância reduzida \((1-\rho^2)\sigma_Y^2\).</li>
          <li>Na normal conjunta, \(\rho=0\) equivale a independência.</li>
        </ul></div>
      `,
    },
    {
      id: '5-12',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_4_0_chapter_problems.php',
      html: String.raw`
        <p>Tente resolver primeiro, abra a dica quando travar e só depois confira a solução passo a passo.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> A PMF conjunta de \(X,Y\in\{1,2\}\) é \(P(1,1)=0{,}3\), \(P(1,2)=0{,}2\), \(P(2,1)=0{,}1\), \(P(2,2)=0{,}4\). Ache as marginais, \(P(X=Y)\) e diga se são independentes.</p>
          <details><summary>Dica</summary><p>Marginais: some as linhas (para \(P_X\)) e as colunas (para \(P_Y\)). Para independência, teste se \(P(1,1)=P_X(1)P_Y(1)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Marginais de \(X\):</b> some sobre os valores de \(Y\): \(P_X(1)=P(1,1)+P(1,2)=0{,}3+0{,}2=0{,}5\) e \(P_X(2)=P(2,1)+P(2,2)=0{,}1+0{,}4=0{,}5\).</p>
            <p><b>Marginais de \(Y\):</b> some sobre os valores de \(X\): \(P_Y(1)=P(1,1)+P(2,1)=0{,}3+0{,}1=0{,}4\) e \(P_Y(2)=P(1,2)+P(2,2)=0{,}2+0{,}4=0{,}6\).</p>
            <p><b>Evento \(X=Y\):</b> os pares com coordenadas iguais são \((1,1)\) e \((2,2)\), logo \(P(X=Y)=0{,}3+0{,}4=0{,}7\).</p>
            <p><b>Independência:</b> compare \(P(1,1)=0{,}3\) com o produto \(P_X(1)P_Y(1)=0{,}5\cdot0{,}4=0{,}2\). Como são diferentes, já podemos concluir que são <b>dependentes</b>.</p>
            <p><b>Resposta:</b> marginais (0,5; 0,5) e (0,4; 0,6); \(P(X=Y)=0{,}7\); dependentes.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Com a tabela do exercício 1, calcule \(F_{XY}(1,1)\), \(F_{XY}(2,1)\), \(F_{XY}(1,2)\) e \(P(X&gt;1,Y&gt;1)\) por inclusão-exclusão.</p>
          <details><summary>Dica</summary><p>\(P(X&gt;1,Y&gt;1)=P(1&lt;X\le2,\,1&lt;Y\le2)=F(2,2)-F(1,2)-F(2,1)+F(1,1)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Acumule sempre os pares com \(X\le x\) e \(Y\le y\):</p>
            <p>\(F_{XY}(1,1)=P(1,1)=0{,}3\).</p>
            <p>\(F_{XY}(2,1)=P(1,1)+P(2,1)=0{,}3+0{,}1=0{,}4\).</p>
            <p>\(F_{XY}(1,2)=P(1,1)+P(1,2)=0{,}3+0{,}2=0{,}5\).</p>
            <p>Como 2 é o maior valor possível, \(F_{XY}(2,2)=1\). Pela regra do retângulo (folhas sobrepostas): \(P(X&gt;1,Y&gt;1)=1-F(1,2)-F(2,1)+F(1,1)=1-0{,}5-0{,}4+0{,}3=0{,}4\).</p>
            <p>Conferindo direto: o único par com \(X&gt;1\) e \(Y&gt;1\) é \((2,2)\), que de fato tem probabilidade \(0{,}4\).</p>
            <p><b>Resposta:</b> 0,3; 0,4; 0,5 e 0,4.</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>3.</b> \(f_{XY}(x,y)=c\,xy\) em \([0,1]^2\). Ache \(c\), as marginais, diga se são independentes e calcule \(P(X&lt;Y)\).</p>
          <details><summary>Dica</summary><p>Integre primeiro em \(y\) de 0 a 1 (com \(x\) fixo) e depois em \(x\) de 0 a 1. Para \(P(X&lt;Y)\), repare na simetria entre \(x\) e \(y\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) Constante \(c\):</b> o volume no quadrado \([0,1]^2\) deve ser 1:</p>
            <p>\(\displaystyle\int_0^1\!\int_0^1 c\,xy\,dy\,dx=c\int_0^1 x\left[\frac{y^2}{2}\right]_0^1 dx=c\int_0^1 \frac{x}{2}\,dx=c\left[\frac{x^2}{4}\right]_0^1=\frac{c}{4}=1\Rightarrow c=4\).</p>
            <p><b>2) Marginais:</b> para um \(x\in[0,1]\) fixo, \(y\) vai de 0 a 1: \(f_X(x)=\displaystyle\int_0^1 4xy\,dy=4x\left[\frac{y^2}{2}\right]_0^1=2x\). Por simetria, \(f_Y(y)=2y\) para \(y\in[0,1]\).</p>
            <p><b>3) Independência:</b> o suporte é retangular (\([0,1]^2\)) e \(f_X(x)f_Y(y)=(2x)(2y)=4xy=f_{XY}(x,y)\), logo são <b>independentes</b>.</p>
            <p><b>4) \(P(X&lt;Y)\):</b> como a densidade é perfeitamente simétrica ao trocar \(x\) por \(y\) e \(P(X=Y)=0\), temos \(P(X&lt;Y)=P(X&gt;Y)=\tfrac12\). (Conferindo por integral: para \(x\) fixo, \(y\) entra em \(y=x\) e sai em \(y=1\): \(\int_0^1\!\int_x^1 4xy\,dy\,dx=\int_0^1 2x(1-x^2)\,dx=[x^2-\tfrac{x^4}{2}]_0^1=\tfrac12\).)</p>
            <p><b>Resposta:</b> \(c=4\); \(f_X(x)=2x,\ f_Y(y)=2y\); independentes; \(P(X&lt;Y)=1/2\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Uma urna tem 3 bolas vermelhas e 2 azuis. Retiram-se duas, sem reposição. \(X=1\) se a 1ª é vermelha (0 caso contrário); \(Y=1\) se a 2ª é vermelha. Ache a PMF conjunta, \(P(Y=1\mid X=1)\), a independência e \(\mathrm{Cov}(X,Y)\).</p>
          <details><summary>Dica</summary><p>Use a regra do produto em cada ramo: \(P(X=1,Y=1)=\tfrac35\cdot\tfrac24\). Como \(X,Y\in\{0,1\}\), \(E[XY]=P(X=1,Y=1)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) PMF conjunta (sem reposição, restam 4 bolas na 2ª retirada):</b></p>
            <p>\(P(1,1)=\tfrac35\cdot\tfrac24=\tfrac{6}{20}=\tfrac3{10}\); \(P(1,0)=\tfrac35\cdot\tfrac24=\tfrac3{10}\);</p>
            <p>\(P(0,1)=\tfrac25\cdot\tfrac34=\tfrac3{10}\); \(P(0,0)=\tfrac25\cdot\tfrac14=\tfrac1{10}\). (Soma = 1.)</p>
            <p><b>2) Marginais e condicional:</b> \(P_X(1)=\tfrac3{10}+\tfrac3{10}=\tfrac35\) e \(P_Y(1)=\tfrac3{10}+\tfrac3{10}=\tfrac35\). Então \(P(Y=1\mid X=1)=\dfrac{P(1,1)}{P_X(1)}=\dfrac{3/10}{3/5}=\dfrac12\) (faz sentido: sobram 2 vermelhas em 4 bolas).</p>
            <p><b>3) Independência:</b> como \(P(Y=1\mid X=1)=\tfrac12\ne\tfrac35=P(Y=1)\), são <b>dependentes</b>.</p>
            <p><b>4) Covariância:</b> como \(X\) e \(Y\) só valem 0 ou 1, \(E[X]=P_X(1)=\tfrac35\), \(E[Y]=P_Y(1)=\tfrac35\) e \(E[XY]=1\cdot1\cdot P(1,1)=\tfrac3{10}\). Portanto:</p>
            <p>\(\mathrm{Cov}(X,Y)=E[XY]-E[X]E[Y]=\dfrac{3}{10}-\dfrac{3}{5}\cdot\dfrac{3}{5}=\dfrac{3}{10}-\dfrac{9}{25}=\dfrac{15-18}{50}=-\dfrac{3}{50}=-0{,}06\).</p>
            <p><b>Resposta:</b> PMF acima; \(1/2\); dependentes; \(\mathrm{Cov}=-0{,}06\) (negativa: tirar vermelha na 1ª reduz a chance de vermelha na 2ª).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> \((X,Y)\) é uniforme no triângulo \(0\le y\le x\le1\) (densidade 2). Calcule \(P(Y&gt;X/2)\), \(E[X]\), \(E[Y]\), \(\mathrm{Cov}(X,Y)\) e \(\rho\).</p>
          <details><summary>Dica</summary><p>Para \(P(Y&gt;X/2)\) e \(E[XY]\), fixe \(x\in[0,1]\) e veja onde \(y\) entra e sai. Use \(f_X(x)=2x\) e \(f_Y(y)=2(1-y)\) da seção 5-6 para as médias e variâncias.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) \(P(Y&gt;X/2)\):</b> para um \(x\in[0,1]\) fixo, \(y\) entra na reta \(y=x/2\) e sai na diagonal \(y=x\):</p>
            <p>\(P(Y&gt;X/2)=\displaystyle\int_0^1\!\int_{x/2}^x 2\,dy\,dx=\int_0^1 2\left(x-\frac{x}{2}\right)dx=\int_0^1 x\,dx=\left[\frac{x^2}{2}\right]_0^1=\frac12\).</p>
            <p><b>2) Médias pelas marginais \(f_X(x)=2x\) e \(f_Y(y)=2(1-y)\):</b></p>
            <p>\(E[X]=\displaystyle\int_0^1 x\cdot 2x\,dx=\left[\frac{2x^3}{3}\right]_0^1=\frac23\); \(E[Y]=\displaystyle\int_0^1 y\cdot2(1-y)\,dy=2\left[\frac{y^2}{2}-\frac{y^3}{3}\right]_0^1=\frac13\).</p>
            <p><b>3) \(E[XY]\) e covariância:</b> para \(x\in[0,1]\) fixo, \(y\) vai de \(0\) até \(x\):</p>
            <p>\(E[XY]=\displaystyle\int_0^1\!\int_0^x 2xy\,dy\,dx=\int_0^1 2x\left[\frac{y^2}{2}\right]_0^x dx=\int_0^1 x^3\,dx=\left[\frac{x^4}{4}\right]_0^1=\frac14\).</p>
            <p>\(\mathrm{Cov}(X,Y)=\dfrac14-\dfrac23\cdot\dfrac13=\dfrac14-\dfrac29=\dfrac{9-8}{36}=\dfrac{1}{36}\).</p>
            <p><b>4) Variâncias e correlação:</b></p>
            <p>\(E[X^2]=\displaystyle\int_0^1 x^2\cdot 2x\,dx=\left[\frac{2x^4}{4}\right]_0^1=\frac12\Rightarrow\mathrm{Var}(X)=\frac12-\left(\frac23\right)^2=\frac12-\frac49=\frac{1}{18}\).</p>
            <p>\(E[Y^2]=\displaystyle\int_0^1 y^2\cdot2(1-y)\,dy=2\left[\frac{y^3}{3}-\frac{y^4}{4}\right]_0^1=2\cdot\frac{1}{12}=\frac16\Rightarrow\mathrm{Var}(Y)=\frac16-\left(\frac13\right)^2=\frac16-\frac19=\frac{1}{18}\).</p>
            <p>\(\rho=\dfrac{\mathrm{Cov}(X,Y)}{\sqrt{\mathrm{Var}(X)\mathrm{Var}(Y)}}=\dfrac{1/36}{\sqrt{(1/18)(1/18)}}=\dfrac{1/36}{1/18}=\dfrac12\).</p>
            <p><b>Resposta:</b> \(1/2\); \(2/3\); \(1/3\); \(1/36\); \(\rho=1/2\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> \(X\) e \(Y\) são independentes e uniformes em \(\{1,2,3\}\). Ache a PMF de \(Z=X+Y\), \(E[Z]\) e \(P(\max(X,Y)=3)\).</p>
          <details><summary>Dica</summary><p>Há \(3\times3=9\) pares igualmente prováveis (cada um com chance \(1/9\)). Para o máximo, use \(P(\max=3)=P(\max\le3)-P(\max\le2)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) PMF de \(Z=X+Y\):</b> liste os pares que dão cada soma (cada par vale \(1/9\)):</p>
            <p>\(z=2\): \((1,1)\Rightarrow \tfrac19\); \(z=3\): \((1,2),(2,1)\Rightarrow \tfrac29\); \(z=4\): \((1,3),(2,2),(3,1)\Rightarrow \tfrac39\); \(z=5\): \((2,3),(3,2)\Rightarrow \tfrac29\); \(z=6\): \((3,3)\Rightarrow \tfrac19\).</p>
            <p><b>2) Esperança:</b> pela linearidade, \(E[X]=E[Y]=\tfrac{1+2+3}{3}=2\), logo \(E[Z]=E[X]+E[Y]=2+2=4\) (confira pela simetria da PMF em torno de 4).</p>
            <p><b>3) Máximo:</b> \(P(\max\le3)=1\) e \(P(\max\le2)=P(X\le2)P(Y\le2)=\tfrac23\cdot\tfrac23=\tfrac49\). Subtraindo: \(P(\max=3)=1-\tfrac49=\tfrac59\).</p>
            <p><b>Resposta:</b> PMF acima; \(E[Z]=4\); \(5/9\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> \(X\sim N(1,4)\) e \(Y\sim N(3,5)\) são independentes. Calcule \(P(X&gt;Y)\). (Use \(\Phi(0{,}67)\approx0{,}7486\).)</p>
          <details><summary>Dica</summary><p>Reescreva \(X&gt;Y\) como \(X-Y&gt;0\) e ache a distribuição normal de \(X-Y\) (lembre: variâncias somam!).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Seja \(W=X-Y\). Como \(X\) e \(Y\) são normais independentes, \(W\) também é normal:</p>
            <p>Média: \(E[W]=1-3=-2\). Variância: \(\mathrm{Var}(W)=\mathrm{Var}(X)+\mathrm{Var}(Y)=4+5=9\), logo desvio-padrão \(\sigma_W=\sqrt{9}=3\).</p>
            <p>Padronizando \(W\sim N(-2,9)\): \(P(X&gt;Y)=P(W&gt;0)=1-\Phi\!\left(\dfrac{0-(-2)}{3}\right)=1-\Phi(2/3)\approx1-\Phi(0{,}67)=1-0{,}7486=0{,}2514\).</p>
            <p><b>Resposta:</b> cerca de 0,25.</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>8.</b> Qual a densidade conjunta dos tempos de duas máquinas independentes \(X\sim\mathrm{Exp}(2)\) e \(Y\sim\mathrm{Exp}(3)\)? Calcule \(P(X&lt;Y)\) e a distribuição de \(M=\min(X,Y)\).</p>
          <details><summary>Dica</summary><p>Para \(P(X&lt;Y)\), fixe \(x\ge0\) e integre \(y\) de \(x\) até \(\infty\). Para o mínimo, use \(P(M&gt;m)=P(X&gt;m)P(Y&gt;m)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) Densidade conjunta:</b> pela independência, \(f_{XY}(x,y)=f_X(x)f_Y(y)=2e^{-2x}\cdot3e^{-3y}=6e^{-2x-3y}\), para \(x\ge0,\ y\ge0\).</p>
            <p><b>2) \(P(X&lt;Y)\):</b> para cada \(x\ge0\) fixo, a condição \(y&gt;x\) diz que \(y\) entra em \(x\) e vai até \(\infty\):</p>
            <p>Integral de dentro (em \(y\)): \(\displaystyle\int_x^\infty 3e^{-3y}\,dy=\big[-e^{-3y}\big]_x^\infty=0-(-e^{-3x})=e^{-3x}\) (que é justamente \(P(Y&gt;x)\)).</p>
            <p>Integral de fora (em \(x\)): \(\displaystyle\int_0^\infty 2e^{-2x}\cdot e^{-3x}\,dx=\int_0^\infty 2e^{-5x}\,dx=\left[-\frac{2}{5}e^{-5x}\right]_0^\infty=\frac{2}{5}\).</p>
            <p><b>3) Mínimo \(M=\min(X,Y)\):</b> para \(m\ge0\), \(P(M&gt;m)=P(X&gt;m,\,Y&gt;m)=e^{-2m}\cdot e^{-3m}=e^{-5m}\). Essa é exatamente a função de sobrevivência de uma \(\mathrm{Exp}(5)\), com média \(E[M]=1/5=0{,}2\).</p>
            <p><b>Resposta:</b> \(6e^{-2x-3y}\); \(2/5\); \(M\sim\mathrm{Exp}(5)\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> Lança-se um dado (\(X\)) e, dado \(X=x\), sorteia-se \(Y\sim U(0,x)\). Ache \(E[Y]\) e \(\mathrm{Var}(Y)\).</p>
          <details><summary>Dica</summary><p>Para \(U(0,x)\), a média é \(x/2\) e a variância é \(x^2/12\). Use as leis da esperança e da variância totais. Para um dado justo: \(E[X]=3{,}5\), \(E[X^2]=91/6\) e \(\mathrm{Var}(X)=35/12\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p>Dado \(X=x\), temos \(Y\sim U(0,x)\), então \(E[Y\mid X=x]=x/2\) e \(\mathrm{Var}(Y\mid X=x)=\dfrac{(x-0)^2}{12}=\dfrac{x^2}{12}\).</p>
            <p>Como variáveis aleatórias (antes de lançar o dado): \(E[Y\mid X]=X/2\) e \(\mathrm{Var}(Y\mid X)=X^2/12\).</p>
            <p><b>1) Esperança total:</b> \(E[Y]=E\big[E[Y\mid X]\big]=E[X/2]=\dfrac{E[X]}{2}=\dfrac{3{,}5}{2}=1{,}75\).</p>
            <p><b>2) Variância total (dentro + entre):</b></p>
            <p>Parte "dentro" (média das variâncias condicionais): \(E\big[\mathrm{Var}(Y\mid X)\big]=E\left[\dfrac{X^2}{12}\right]=\dfrac{1}{12}\cdot\dfrac{91}{6}=\dfrac{91}{72}\).</p>
            <p>Parte "entre" (variância das médias condicionais): \(\mathrm{Var}\big(E[Y\mid X]\big)=\mathrm{Var}\left(\dfrac{X}{2}\right)=\dfrac{1}{4}\mathrm{Var}(X)=\dfrac{1}{4}\cdot\dfrac{35}{12}=\dfrac{35}{48}\).</p>
            <p>Somando as duas frações (denominador comum 144): \(\mathrm{Var}(Y)=\dfrac{91}{72}+\dfrac{35}{48}=\dfrac{182+105}{144}=\dfrac{287}{144}\approx1{,}99\).</p>
            <p><b>Resposta:</b> \(E[Y]=1{,}75\) e \(\mathrm{Var}(Y)=\tfrac{287}{144}\approx1{,}99\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>10.</b> \(\mathrm{Var}(X)=4\), \(\mathrm{Var}(Y)=9\), \(\rho=-0{,}5\). Calcule \(\mathrm{Var}(X+Y)\) e \(\mathrm{Var}(X-Y)\). Existe \(\rho\) que torne \(\mathrm{Var}(X+Y)=0\)?</p>
          <details><summary>Dica</summary><p>Os desvios-padrão são \(\sigma_X=2\) e \(\sigma_Y=3\), logo \(\mathrm{Cov}=\rho\sigma_X\sigma_Y=6\rho\). Lembre que \(-1\le\rho\le1\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) Covariância:</b> com \(\sigma_X=\sqrt4=2\) e \(\sigma_Y=\sqrt9=3\), temos \(\mathrm{Cov}(X,Y)=\rho\sigma_X\sigma_Y=(-0{,}5)\cdot2\cdot3=-3\).</p>
            <p><b>2) Variâncias da soma e da diferença:</b></p>
            <p>\(\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)+2\,\mathrm{Cov}(X,Y)=4+9+2(-3)=13-6=7\).</p>
            <p>\(\mathrm{Var}(X-Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)-2\,\mathrm{Cov}(X,Y)=4+9-2(-3)=13+6=19\).</p>
            <p><b>3) Dá para zerar \(\mathrm{Var}(X+Y)\)?</b> Em função de \(\rho\), \(\mathrm{Var}(X+Y)=4+9+2(6\rho)=13+12\rho\). Para dar 0, precisaríamos de \(\rho=-13/12\approx-1{,}08&lt;-1\), o que é <b>impossível</b> (pois \(\rho\in[-1,1]\)). O menor valor possível é \(13-12=1\), quando \(\rho=-1\) (como \(\sigma_X\ne\sigma_Y\), os desvios não conseguem se cancelar por completo).</p>
            <p><b>Resposta:</b> 7; 19; não existe.</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>11.</b> \((X,Y)\) é normal bivariada, ambas \(N(0,1)\), com \(\rho=0{,}6\). Calcule \(P(Y&gt;1\mid X=1)\) e \(P(X+Y&gt;2)\). (Use \(\Phi(0{,}5)=0{,}6915\) e \(\Phi(1{,}12)\approx0{,}8686\).)</p>
          <details><summary>Dica</summary><p>Como \(\mu=0\) e \(\sigma=1\), a condicional simplifica para \(Y\mid X=x\sim N(\rho x,\ 1-\rho^2)\). Para a soma, \(X+Y\) é normal com variância \(1+1+2\rho\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>1) Probabilidade condicional:</b> substituindo \(\mu_X=\mu_Y=0\), \(\sigma_X=\sigma_Y=1\), \(\rho=0{,}6\) e \(x=1\):</p>
            <p>Média condicional: \(0+0{,}6\cdot1=0{,}6\). Variância condicional: \((1-0{,}6^2)\cdot1=1-0{,}36=0{,}64\), logo desvio-padrão \(\sqrt{0{,}64}=0{,}8\).</p>
            <p>Padronizando \(Y\mid X=1\sim N(0{,}6;\ 0{,}64)\): \(P(Y&gt;1\mid X=1)=1-\Phi\!\left(\dfrac{1-0{,}6}{0{,}8}\right)=1-\Phi(0{,}5)=1-0{,}6915=0{,}3085\).</p>
            <p><b>2) Probabilidade da soma:</b> pela propriedade da normal bivariada, \(X+Y\) é normal com média \(0+0=0\) e variância \(\mathrm{Var}(X)+\mathrm{Var}(Y)+2\,\mathrm{Cov}(X,Y)=1+1+2(0{,}6)=3{,}2\). O desvio-padrão é \(\sqrt{3{,}2}\approx1{,}79\).</p>
            <p>Padronizando: \(P(X+Y&gt;2)=1-\Phi\!\left(\dfrac{2-0}{1{,}79}\right)\approx1-\Phi(1{,}12)=1-0{,}8686=0{,}1314\).</p>
            <p><b>Resposta:</b> \(\approx0{,}31\) e \(\approx0{,}13\).</p></details>
        </div>
      `,
    },
    {
      id: '5-13',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter5/5_3_2_bivariate_normal_dist.php',
      html: String.raw`
        <div class="ideia"><p><b>Em uma frase:</b> a distribuição conjunta guarda toda a história do par \((X,Y)\); marginais (somas/integrais), condicionais (zoom + renormalização) e independência saem dela, enquanto a covariância e a correlação resumem a tendência linear.</p></div>

        <table>
          <tr><th>Conceito</th><th>Discretas</th><th>Contínuas</th></tr>
          <tr><td>Conjunta</td><td>\(P_{XY}(x,y)=P(X=x,Y=y)\)</td><td>\(f_{XY}\); \(P(A)=\iint_Af_{XY}\)</td></tr>
          <tr><td>Marginal</td><td>\(P_X(x)=\sum_yP_{XY}\) (soma na margem)</td><td>\(f_X(x)=\int f_{XY}\,dy\)</td></tr>
          <tr><td>CDF</td><td colspan="2">\(F_{XY}(x,y)=P(X\le x,Y\le y)\); \(F_X(x)=F_{XY}(x,\infty)\); retângulo: \(F(b,d)-F(a,d)-F(b,c)+F(a,c)\); contínuas: \(f=\partial^2F/\partial x\partial y\)</td></tr>
          <tr><td>Condicional</td><td>\(P_{Y\mid X}=P_{XY}/P_X\)</td><td>\(f_{Y\mid X}=f_{XY}/f_X\)</td></tr>
          <tr><td>Independência</td><td>\(P_{XY}=P_XP_Y\)</td><td>\(f_{XY}=f_Xf_Y\) (exige suporte retangular)</td></tr>
          <tr><td>Esperança de \(g\)</td><td>\(\sum\sum g\,P_{XY}\)</td><td>\(\iint g\,f_{XY}\)</td></tr>
          <tr><td>Esperança condicional</td><td colspan="2">\(E[Y\mid X=x]\) (número) vs. \(E[Y\mid X]\) (V.A.); \(E[E[Y\mid X]]=E[Y]\); \(\mathrm{Var}(Y)=E[\mathrm{Var}(Y\mid X)]+\mathrm{Var}(E[Y\mid X])\)</td></tr>
          <tr><td>Soma</td><td>\(P_Z(z)=\sum_{x+y=z}P_{XY}\)</td><td>Convolução (independentes): \(f_Z=\int f_X(x)f_Y(z-x)\,dx\)</td></tr>
          <tr><td>Transformação \((U,V)\)</td><td>—</td><td>\(f_{UV}=f_{XY}\,|J|\) (fator de área 2D)</td></tr>
        </table>

        <table>
          <tr><th>Dependência linear</th><th>Fórmula</th></tr>
          <tr><td>Covariância</td><td>\(\mathrm{Cov}=E[(X-\mu_X)(Y-\mu_Y)]=E[XY]-E[X]E[Y]\)</td></tr>
          <tr><td>Correlação</td><td>\(\rho=\mathrm{Cov}/(\sigma_X\sigma_Y)\in[-1,1]\); sem unidade; \(\pm1\) = reta perfeita</td></tr>
          <tr><td>Variância da soma</td><td>\(\mathrm{Var}(X+Y)=\mathrm{Var}X+\mathrm{Var}Y+2\mathrm{Cov}\)</td></tr>
          <tr><td>Independentes</td><td>\(\Rightarrow\mathrm{Cov}=0\) (a recíproca é falsa em geral)</td></tr>
          <tr><td>Normal bivariada</td><td>Marginais e combinações lineares normais; \(\rho=0\Leftrightarrow\) independentes; \(Y\mid X=x\sim N\big(\mu_Y+\rho\tfrac{\sigma_Y}{\sigma_X}(x-\mu_X),\ (1-\rho^2)\sigma_Y^2\big)\)</td></tr>
        </table>

        <div class="sintese"><ul>
          <li>Conjunta, marginal, condicional: some/integre para obter a marginal, e divida pela marginal para condicionar.</li>
          <li>\(E[X+Y]=E[X]+E[Y]\) vale sempre; já \(\mathrm{Var}(X+Y)\) precisa do termo \(+2\,\mathrm{Cov}(X,Y)\).</li>
          <li>\(\mathrm{Cov}=0\) não garante independência, exceto na normal conjunta.</li>
          <li>Somas (e diferenças) de normais independentes são normais; máximo e mínimo saem direto das CDFs.</li>
        </ul></div>
      `,
    },
  ],
});
