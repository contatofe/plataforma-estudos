registrarCapitulo('psicometria', {
  n: 1,
  titulo: 'O que é psicometria',
  objetivos: [
    'Definir psicometria e situá-la na história da medida em psicologia e saúde',
    'Distinguir construto, variável latente e variável manifesta (item)',
    'Diferenciar modelo de medida reflexivo e formativo',
    'Escrever a teoria clássica dos testes (X = T + E) e interpretar a confiabilidade como razão de variâncias',
    'Reconhecer as grandes famílias de modelos (análise fatorial, SEM, TRI) e os pacotes de R que as implementam',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '1-1',
      titulo: 'O que é psicometria?',
      fonte: 'https://rpubs.com/josiqueira/1441520',
      html: String.raw`
<p>Quanto você mede? Basta uma fita métrica. E quanto de <b>ansiedade</b> você tem hoje? Não existe fita métrica para isso. Mesmo assim, médicos, psicólogos e professores tomam decisões todos os dias com base em números de ansiedade, depressão, qualidade de vida ou proficiência em matemática. De onde vêm esses números, e por que devemos (ou não) confiar neles?</p>
<p>A resposta é a <b>psicometria</b>: o conjunto de teorias e técnicas estatísticas para construir instrumentos de medida de atributos que não observamos diretamente e para <i>avaliar a qualidade</i> desses instrumentos.</p>

<div class="ideia"><p><b>Ideia central:</b> psicometria não é só "aplicar questionários". É o trabalho de transformar respostas observáveis (marcar um número de 1 a 5, acertar ou errar uma questão) em medidas de algo que não se vê, e de <b>provar</b> que essa transformação é confiável e válida.</p></div>

<h3>Etimologia e uma pegadinha de vocabulário</h3>
<p>A palavra vem do grego <i>psyché</i> (alma, mente) e <i>métron</i> (medida). Atenção: existe um segundo sentido, sem nenhuma relação com ciência. Em parapsicologia, "psicometria" (termo atribuído ao médico americano J. R. Buchanan, 1849) é a suposta faculdade de "ler" a história de um objeto ao tocá-lo. Neste curso, tratamos apenas do primeiro sentido, o da medida quantitativa.</p>

<h3>Um pouco de história</h3>
<p>Medir pessoas é antigo: a tradição de exames para selecionar funcionários imperiais na China é citada na literatura com mais de dois mil anos (Pasquali, 2003). A psicometria moderna, porém, nasce no final do século XIX e se constrói em ondas, cada uma trazendo uma ferramenta que você usará neste curso.</p>
<figure class="diagrama">
<svg viewBox="0 0 780 230" width="780" role="img" aria-label="Linha do tempo da psicometria"><line x1="20" y1="115" x2="760" y2="115" style="stroke:currentColor;stroke-width:2"/><line x1="62" y1="115" x2="62" y2="88" style="stroke:var(--muted)"/><circle cx="62" cy="115" r="6" style="fill:var(--c1)"/><text x="62" y="28" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">séc. II a.C.</text><text x="62" y="46" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Exames imperiais</text><text x="62" y="61" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">na China (Han)</text><line x1="156" y1="115" x2="156" y2="142" style="stroke:var(--muted)"/><circle cx="156" cy="115" r="6" style="fill:var(--c1)"/><text x="156" y="163" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">~1880</text><text x="156" y="181" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Galton: medir</text><text x="156" y="196" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">diferenças individuais</text><line x1="250" y1="115" x2="250" y2="88" style="stroke:var(--muted)"/><circle cx="250" cy="115" r="6" style="fill:var(--c1)"/><text x="250" y="28" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">1904</text><text x="250" y="46" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Spearman: fator</text><text x="250" y="61" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">geral e análise fatorial</text><line x1="344" y1="115" x2="344" y2="142" style="stroke:var(--muted)"/><circle cx="344" cy="115" r="6" style="fill:var(--c1)"/><text x="344" y="163" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">1905</text><text x="344" y="181" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Binet e Simon:</text><text x="344" y="196" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">1ª escala de inteligência</text><line x1="438" y1="115" x2="438" y2="88" style="stroke:var(--muted)"/><circle cx="438" cy="115" r="6" style="fill:var(--c1)"/><text x="438" y="28" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">1951</text><text x="438" y="46" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Cronbach:</text><text x="438" y="61" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">coeficiente alfa</text><line x1="532" y1="115" x2="532" y2="142" style="stroke:var(--muted)"/><circle cx="532" cy="115" r="6" style="fill:var(--c1)"/><text x="532" y="163" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">1960 a 1968</text><text x="532" y="181" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Rasch; Lord e Novick:</text><text x="532" y="196" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">TRI e TCT formal</text><line x1="626" y1="115" x2="626" y2="88" style="stroke:var(--muted)"/><circle cx="626" cy="115" r="6" style="fill:var(--c1)"/><text x="626" y="28" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">1969</text><text x="626" y="46" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Jöreskog:</text><text x="626" y="61" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">CFA e SEM</text><line x1="720" y1="115" x2="720" y2="142" style="stroke:var(--muted)"/><circle cx="720" cy="115" r="6" style="fill:var(--c1)"/><text x="720" y="163" text-anchor="middle" style="fill:var(--c1);font-size:13px;font-weight:700;">2012</text><text x="720" y="181" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">pacote lavaan:</text><text x="720" y="196" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">SEM aberto no R</text></svg>
<figcaption>Alguns marcos (datas aproximadas para os períodos mais longos). Fontes: Pasquali (2003); Lord e Novick (1968); Jöreskog (1969); Rosseel (2012).</figcaption>
</figure>

<table>
<tr><th>Onda</th><th>O que trouxe</th><th>Onde aparece no curso</th></tr>
<tr><td>Diferenças individuais e testes de inteligência (1880 a 1910)</td><td>Ideia de medir e comparar pessoas; correlação; primeiras escalas</td><td>Cap. 1 e 2</td></tr>
<tr><td>Análise fatorial (1904 em diante)</td><td>Resumir muitas variáveis em poucos fatores comuns</td><td>Cap. 5</td></tr>
<tr><td>Teoria clássica dos testes (1910 a 1950)</td><td>Confiabilidade, erro de medida, alfa de Cronbach</td><td>Cap. 1 e 4</td></tr>
<tr><td>Validade de construto (1955 em diante)</td><td>Validar é testar uma teoria sobre o que o escore significa</td><td>Cap. 3</td></tr>
<tr><td>Teoria de resposta ao item (1950 a 1970)</td><td>Modelar cada item, não só a soma</td><td>Cap. 8</td></tr>
<tr><td>Equações estruturais (1970 em diante)</td><td>Testar modelos de medida com variáveis latentes</td><td>Cap. 6 e 7</td></tr>
</table>

<p>Um detalhe curioso: o <i>boom</i> dos modelos mais complexos (TRI, equações estruturais, modelos mistos) acompanha o aumento da capacidade computacional. Isso não significa que o computador "causou" os modelos, e sim que modelos cuja estimação exige cálculo intenso só se tornaram práticos quando os computadores permitiram. Hoje, tudo isso roda em pacotes gratuitos do R.</p>

<div class="quiz" data-correta="2">
  <p>Qual das alternativas descreve melhor o objeto da psicometria?</p>
  <ol><li>Medir a inteligência de uma pessoa com um único teste definitivo</li><li>Construir e avaliar instrumentos que medem atributos não diretamente observáveis</li><li>Detectar a "energia" de objetos por meio do toque</li></ol>
  <div class="explica">A opção 3 é o sentido parapsicológico do termo. A opção 1 é irreal: nenhum teste é "definitivo", e avaliar a qualidade do instrumento faz parte do trabalho.</div>
</div>

<div class="sintese"><ul>
<li>Psicometria = teoria e técnicas para medir o que não se observa e provar que a medida é boa.</li>
<li>Não confundir com a "psicometria" paranormal.</li>
<li>Suas ferramentas vieram em ondas: fatorial, teoria clássica, validade, TRI, equações estruturais.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-2',
      titulo: 'Construto e variável latente',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Você aplica um questionário de 10 perguntas sobre felicidade a 200 pessoas e obtém uma planilha de 200 linhas × 10 colunas. Cada número ali é real e observado. Mas "felicidade" não está em nenhuma coluna. Onde ela está?</p>

<div class="ideia"><p><b>Ideia central:</b> felicidade é um <b>construto</b>: um conceito teórico que os pesquisadores criam para explicar por que certos comportamentos andam juntos. No modelo estatístico, o construto é representado por uma <b>variável latente</b>: uma variável que existe na teoria, mas não aparece na planilha.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 560 270" width="560" role="img" aria-label="O que se observa fica acima da linha; o construto fica abaixo"><defs><marker id="ice" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--c1)"/></marker></defs><rect x="0" y="118" width="560" height="152" rx="8" style="fill:var(--c1);opacity:.10"/><line x1="0" y1="118" x2="560" y2="118" style="stroke:var(--c1);stroke-width:2;stroke-dasharray:6 4"/><text x="12" y="20" text-anchor="start" style="fill:var(--muted);font-size:12.5px;font-weight:700;">O que podemos observar</text><text x="12" y="258" text-anchor="start" style="fill:var(--c1);font-size:12.5px;font-weight:700;">O que queremos medir (não observável)</text><rect x="35" y="45" width="120" height="44" rx="6" style="fill:var(--card);stroke:currentColor;stroke-width:1.5"/><text x="95" y="64" text-anchor="middle" style="fill:currentColor;font-size:13px;">Resposta ao</text><text x="95" y="79" text-anchor="middle" style="fill:currentColor;font-size:13px;">item 7 (1 a 5)</text><line x1="215" y1="172" x2="95" y2="91" style="stroke:var(--c1);stroke-width:1.5;stroke-dasharray:5 4" marker-end="url(#ice)"/><rect x="220" y="45" width="120" height="44" rx="6" style="fill:var(--card);stroke:currentColor;stroke-width:1.5"/><text x="280" y="64" text-anchor="middle" style="fill:currentColor;font-size:13px;">Tempo de</text><text x="280" y="79" text-anchor="middle" style="fill:currentColor;font-size:13px;">reação (ms)</text><line x1="280" y1="165" x2="280" y2="91" style="stroke:var(--c1);stroke-width:1.5;stroke-dasharray:5 4" marker-end="url(#ice)"/><rect x="405" y="45" width="120" height="44" rx="6" style="fill:var(--card);stroke:currentColor;stroke-width:1.5"/><text x="465" y="64" text-anchor="middle" style="fill:currentColor;font-size:13px;">Batimentos</text><text x="465" y="79" text-anchor="middle" style="fill:currentColor;font-size:13px;">em repouso</text><line x1="345" y1="172" x2="465" y2="91" style="stroke:var(--c1);stroke-width:1.5;stroke-dasharray:5 4" marker-end="url(#ice)"/><ellipse cx="280" cy="205" rx="120" ry="40" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text x="280" y="203" text-anchor="middle" style="fill:currentColor;font-size:16px;font-weight:700;">Ansiedade (θ)</text><text x="280" y="222" text-anchor="middle" style="fill:var(--muted);font-size:12.5px;">o construto</text></svg>
<figcaption>Só vemos manifestações. O construto é inferido a partir delas, com a ajuda de um modelo.</figcaption>
</figure>

<h3>Vocabulário (e seus sinônimos)</h3>
<p>A literatura usa muitos nomes para a mesma coisa. Vale a pena reconhecer todos, porque você vai encontrá-los em artigos, manuais e saídas de programas.</p>
<table>
<tr><th>Variável manifesta (observada)</th><th>Variável latente (não observada)</th></tr>
<tr><td>Medida diretamente, está na planilha</td><td>Medida indiretamente, inferida do padrão das manifestas</td></tr>
<tr><td>Indicador, item, sintoma, sinal</td><td>Construto, traço latente, fator (comum), dimensão, domínio, habilidade, aptidão</td></tr>
<tr><td>Notação usual: \( X_1, X_2, \dots, X_k \)</td><td>Notação usual: \( \theta \) (ou \( \eta \), \( \xi \), \( F \))</td></tr>
</table>
<p>Neste curso, escrevemos \( X_i \) para o item \( i \) e \( \theta \) para o traço latente. Na maioria dos modelos que veremos, o traço latente é tratado como uma variável <b>contínua</b> (de nível intervalar), com média 0 e variância 1 por convenção (isso fixa a "régua" da variável, já que ela não tem unidade natural).</p>

<h3>Exemplos de construtos</h3>
<table>
<tr><th>Construto</th><th>Como aparece na planilha (indicadores)</th></tr>
<tr><td>Depressão</td><td>Respostas a itens sobre humor, sono, interesse, energia</td></tr>
<tr><td>Qualidade de vida</td><td>Itens sobre dor, energia, relações, ambiente (ex.: WHOQOL-BREF)</td></tr>
<tr><td>Proficiência em matemática</td><td>Acertos e erros em questões de uma prova</td></tr>
<tr><td>Burnout (esgotamento)</td><td>Itens sobre exaustão, cinismo, eficácia</td></tr>
<tr><td>Tamanho corporal de uma ave</td><td>Comprimento da asa, do tarso, do bico, massa</td></tr>
</table>
<p>O último exemplo mostra que latência não é exclusividade da psicologia: o "tamanho geral" de um pássaro também não é medido diretamente. Medimos várias partes e inferimos um tamanho comum a todas.</p>

<div class="atencao"><p><b>Pegadinha:</b> o construto não é "descoberto" como um planeta. Ele é <b>proposto</b> por uma teoria e precisa de definição cuidadosa (veja a <a href="#/psicometria/3/3-2">definição constitutiva e operacional</a>, no capítulo 3). Dois grupos podem medir "ansiedade" com instrumentos diferentes porque definiram o construto de modos diferentes.</p></div>

<div class="quiz" data-correta="3">
  <p>Numa pesquisa sobre estresse, os participantes marcam de 1 a 5 o quanto concordam com "Sinto-me sobrecarregado". Qual é a variável latente?</p>
  <ol><li>A resposta marcada (1 a 5)</li><li>O escore total, soma das respostas</li><li>O estresse, que supomos causar o padrão de respostas</li></ol>
  <div class="explica">A resposta e o escore total estão na planilha, portanto são observáveis. O estresse é o construto que a teoria diz estar por trás das respostas.</div>
</div>

<div class="sintese"><ul>
<li>Construto: conceito teórico. Variável latente: sua representação estatística, não observada.</li>
<li>Variáveis manifestas (itens, indicadores) são o que realmente medimos.</li>
<li>O traço latente é contínuo e sem unidade natural: fixamos média 0 e variância 1.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-3',
      titulo: 'Saúde e doença: construtos do dia a dia',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Você está saudável? Ninguém carrega um "saudômetro". Mesmo assim, saúde e doença são decisões cotidianas na clínica e na pesquisa. Este exemplo, tão próximo de quem trabalha na área da saúde, mostra que <b>até conceitos médicos são construtos</b>: dependem de definição.</p>

<h3>Saúde: três maneiras de defini-la</h3>
<ul>
<li><b>OMS (Constituição, 1946):</b> "um estado de completo bem-estar físico, mental e social, e não apenas a ausência de doença". Foi avançada para a época, mas é criticada como irreal e unilateral: ninguém teria "completo" bem-estar (Segre e Ferraz, 1997).</li>
<li><b>Saúde como homeostase:</b> condição de relativa estabilidade do meio interno (temperatura, pH, glicose, íons...) que o organismo regula por mecanismos de equilíbrio dinâmico. As práticas médicas visam manter ou restabelecer essa estabilidade.</li>
<li><b>Qualidade de vida:</b> percepção subjetiva, multidimensional, com aspectos positivos (mobilidade, autoestima) e negativos (dor, fadiga), como no WHOQOL (veja a <a href="#/psicometria/2/2-7">seção sobre o WHOQOL-BREF</a>).</li>
</ul>

<h3>Doença e agravo</h3>
<p><b>Doença</b> (do latim <i>dolentia</i>, padecimento) pode ser vista como disfunção do processo homeostático, com sintomas e sinais observáveis ou não, que causa dor, incapacidade, sofrimento ou morte. Não há uma definição única de doença da OMS, mas há uma classificação operacional extensa, a CID-11. <b>Agravo</b> é um termo mais amplo: qualquer dano à integridade física, mental ou social, incluindo acidentes, intoxicações e lesões auto ou heteroinfligidas (Portaria MS/GM nº 104/2011).</p>

<table>
<tr><th>Conceito</th><th>É observável diretamente?</th><th>Como se torna mensurável</th></tr>
<tr><td>Hipertensão</td><td>Em parte (pressão medida), mas o limite é convencional</td><td>Ponto de corte em mmHg</td></tr>
<tr><td>Depressão maior</td><td>Não</td><td>Critérios diagnósticos (CID, DSM), escalas de sintomas</td></tr>
<tr><td>Qualidade de vida</td><td>Não</td><td>Instrumentos multi-item (WHOQOL-BREF)</td></tr>
<tr><td>Saúde geral</td><td>Não</td><td>Depende de qual definição se adota</td></tr>
</table>

<div class="ideia"><p><b>Ideia central:</b> a medida só é tão boa quanto a definição do construto. Duas definições de "saúde" levam a instrumentos diferentes, e escores não comparáveis. Por isso a psicometria começa na definição (veja o <a href="#/psicometria/3/3-2">capítulo 3</a>).</p></div>

<div class="quiz" data-correta="2">
  <p>Por que a definição de saúde da OMS (1946) foi criticada?</p>
  <ol><li>Porque ignora o bem-estar físico</li><li>Porque exige "completo" bem-estar, o que a torna irreal como critério operacional</li><li>Porque define saúde apenas como ausência de doença</li></ol>
  <div class="explica">A definição vai além da ausência de doença (o que foi um avanço), mas "completo bem-estar" dificilmente seria observado em alguém, o que a torna difícil de operacionalizar.</div>
</div>

<div class="sintese"><ul>
<li>Saúde, doença e qualidade de vida são construtos: dependem de definição.</li>
<li>Definições diferentes geram instrumentos e escores diferentes.</li>
<li>Operacionalizar = escolher critérios, pontos de corte ou escalas explícitas.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-4',
      titulo: 'Modelo de medida: reflexivo × formativo',
      fonte: 'https://rpubs.com/josiqueira/1361506',
      html: String.raw`
<p>Uma pessoa com <b>febre</b> terá termômetro alto, pele quente e calafrios: a febre <i>causa</i> esses sinais. Já o <b>nível socioeconômico</b> de uma família não causa a renda, a escolaridade e a ocupação: ele é <i>resultado</i> delas. Nos dois casos há uma variável latente e vários indicadores, mas a flecha causal aponta em sentidos opostos.</p>

<div class="ideia"><p><b>Ideia central:</b> antes de qualquer análise, decida a direção da causa. <b>Reflexivo:</b> o construto causa os itens. <b>Formativo:</b> os indicadores formam (compõem) o construto. Quase toda a psicometria deste curso assume o modelo reflexivo.</p></div>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:10px;justify-items:center">
<figure class="diagrama" style="margin:8px 0"><svg viewBox="0 0 300 230" width="300" role="img" aria-label="Modelo reflexivo: o construto causa os itens, cada item tem um erro"><defs><marker id="m-refl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="124.5" y1="63.1" x2="61.6" y2="120" marker-end="url(#m-refl)" style="stroke:currentColor;stroke-width:1.6;"/><text x="81" y="88.5" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">λ1</text><line x1="45" y1="191" x2="45" y2="150" marker-end="url(#m-refl)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="150" y1="65" x2="150" y2="120" marker-end="url(#m-refl)" style="stroke:currentColor;stroke-width:1.6;"/><text x="162" y="89.5" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">λ2</text><line x1="150" y1="191" x2="150" y2="150" marker-end="url(#m-refl)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="175.5" y1="63.1" x2="238.4" y2="120" marker-end="url(#m-refl)" style="stroke:currentColor;stroke-width:1.6;"/><text x="219" y="88.5" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">λ3</text><line x1="255" y1="191" x2="255" y2="150" marker-end="url(#m-refl)" style="stroke:currentColor;stroke-width:1.6;"/><ellipse cx="150" cy="40" rx="66" ry="25" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="150" y="45">θ (depressão)</tspan></text><rect x="19" y="120" width="52" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="45" y="140">X1</tspan></text><circle cx="45" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="45" y="210">ε1</tspan></text><rect x="124" y="120" width="52" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="150" y="140">X2</tspan></text><circle cx="150" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="150" y="210">ε2</tspan></text><rect x="229" y="120" width="52" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="255" y="140">X3</tspan></text><circle cx="255" cy="205" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="255" y="210">ε3</tspan></text></svg><figcaption><b>Reflexivo:</b> θ causa os itens. X<sub>i</sub> = λ<sub>i</sub>θ + ε<sub>i</sub></figcaption></figure>
<figure class="diagrama" style="margin:8px 0"><svg viewBox="0 0 300 230" width="300" role="img" aria-label="Modelo formativo: os indicadores formam o construto"><defs><marker id="m-form" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="56.3" y1="65" x2="131.9" y2="165.9" marker-end="url(#m-form)" style="stroke:currentColor;stroke-width:1.6;"/><text x="82.1" y="112.4" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">γ1</text><line x1="150" y1="65" x2="150" y2="165" marker-end="url(#m-form)" style="stroke:currentColor;stroke-width:1.6;"/><text x="162" y="112" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">γ2</text><line x1="243.8" y1="65" x2="168.1" y2="165.9" marker-end="url(#m-form)" style="stroke:currentColor;stroke-width:1.6;"/><text x="217.9" y="112.4" text-anchor="middle" style="fill:currentColor;font-size:12.5px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">γ3</text><line x1="248" y1="190" x2="220" y2="190" marker-end="url(#m-form)" style="stroke:currentColor;stroke-width:1.6;"/><ellipse cx="150" cy="190" rx="70" ry="25" style="fill:var(--card);stroke:var(--c3);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="150" y="195">η (status socioec.)</tspan></text><rect x="10" y="35" width="70" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="45" y="55">renda</tspan></text><rect x="115" y="35" width="70" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="150" y="55">escolar.</tspan></text><rect x="220" y="35" width="70" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="255" y="55">ocupação</tspan></text><circle cx="262" cy="190" r="14" style="fill:var(--card);stroke:var(--muted);stroke-width:1.4"/><text text-anchor="middle" style="fill:currentColor;font-size:13px;"><tspan x="262" y="195">ζ</tspan></text></svg><figcaption><b>Formativo:</b> os indicadores compõem η. η = Σγ<sub>i</sub>X<sub>i</sub> + ζ</figcaption></figure>
</div>

<h3>A matemática dos dois modelos</h3>
<p><b>Reflexivo.</b> Cada item é uma parte explicada pelo traço mais um erro:</p>
<div class="formula">\[ X_i = \lambda_i\,\theta + \varepsilon_i \qquad (i = 1,\dots,k) \]</div>
<p>\( \lambda_i \) é a <b>carga fatorial</b> (quanto o item "reflete" o traço) e \( \varepsilon_i \) é o <b>erro</b> (tudo no item que não vem do traço). Se os itens estão padronizados e os erros são independentes entre si, dois itens só se correlacionam <i>através</i> do traço:</p>
<div class="formula">\[ \mathrm{cor}(X_i, X_j) = \lambda_i\,\lambda_j \]</div>
<p><b>Formativo.</b> O construto é uma combinação dos indicadores, mais um resíduo:</p>
<div class="formula">\[ \eta = \gamma_1 X_1 + \gamma_2 X_2 + \dots + \gamma_k X_k + \zeta \]</div>

<table>
<tr><th></th><th>Reflexivo</th><th>Formativo</th></tr>
<tr><td>Direção causal</td><td>construto → itens</td><td>indicadores → construto</td></tr>
<tr><td>Itens devem se correlacionar?</td><td>Sim (compartilham a causa)</td><td>Não necessariamente</td></tr>
<tr><td>Itens são intercambiáveis?</td><td>Em boa parte, sim</td><td>Não: cada um traz algo único</td></tr>
<tr><td>Remover um item muda o construto?</td><td>Em geral não</td><td>Sim, muda o significado</td></tr>
<tr><td>Onde está o erro?</td><td>Em cada item (\( \varepsilon_i \))</td><td>No construto (\( \zeta \))</td></tr>
<tr><td>Exemplo</td><td>Depressão, ansiedade, inteligência</td><td>Nível socioeconômico, índice de risco cardiovascular</td></tr>
</table>

<div class="atencao"><p><b>Pegadinha:</b> alfa de Cronbach e análise fatorial pressupõem o modelo reflexivo. Calcular alfa para um índice formativo (renda + escolaridade + ocupação) não faz sentido: os indicadores podem ser independentes e o alfa será baixo sem que isso seja um defeito. Confira a Bollen e Lennox (1991) e Jarvis et al. (2003) para critérios de decisão.</p></div>

<p>Existe ainda uma terceira visão, a de <i>redes</i>, em que sintomas (por exemplo, de depressão) se influenciam diretamente e não há um "fator" causal comum (Borsboom e Cramer, 2013). É um debate vivo, mas o modelo reflexivo segue sendo o padrão em escalas de saúde e educação, e é o que usaremos.</p>

<h3>Agora em R</h3>
<p>Vamos simular os dois cenários e observar a correlação entre os indicadores. O reflexivo gera três itens a partir de um traço; o formativo gera três indicadores independentes e os soma.</p>
<pre class="r"># semente fixa: resultados reproduzíveis
set.seed(13)
n &lt;- 1000

# REFLEXIVO: o traço theta causa três itens (cargas 0.8, 0.7, 0.6)
theta &lt;- rnorm(n)
refl &lt;- sapply(c(0.8, 0.7, 0.6), function(l) l * theta + sqrt(1 - l^2) * rnorm(n))

# FORMATIVO: três indicadores independentes compõem o construto (a soma)
form &lt;- matrix(rnorm(n * 3), n, 3)
status &lt;- rowSums(form)

round(cor(refl), 2)           # itens reflexivos: correlacionados
round(cor(form), 2)           # indicadores formativos: quase zero
round(cor(form, status), 2)   # mas cada um correlaciona com o construto</pre>
<p>Observe que os itens reflexivos se correlacionam entre si (valores próximos de \( \lambda_i\lambda_j \), isto é, 0,56; 0,48 e 0,42, contra 0,54; 0,50 e 0,43 na amostra), enquanto os indicadores formativos são praticamente não correlacionados, apesar de todos "alimentarem" o construto (cada um correlaciona cerca de 0,58 com a soma).</p>

<div class="quiz" data-correta="2">
  <p>Uma pesquisadora mede "risco cardiovascular" com idade, pressão arterial e colesterol. Retirar o colesterol do índice:</p>
  <ol><li>Não altera o significado, pois os indicadores são intercambiáveis</li><li>Altera o significado, pois cada indicador contribui com algo próprio ao construto</li><li>Aumenta necessariamente o alfa de Cronbach</li></ol>
  <div class="explica">Em modelo formativo os indicadores não são intercambiáveis: o construto é definido por eles. E alfa nem é a ferramenta adequada neste caso.</div>
</div>

<div class="sintese"><ul>
<li>Reflexivo: \( X_i = \lambda_i\theta + \varepsilon_i \); itens correlacionados pela causa comum, \( \mathrm{cor}(X_i,X_j)=\lambda_i\lambda_j \).</li>
<li>Formativo: \( \eta = \sum \gamma_i X_i + \zeta \); indicadores não precisam se correlacionar.</li>
<li>Alfa, análise fatorial e TRI pressupõem modelo reflexivo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-5',
      titulo: 'Teoria clássica dos testes: X = T + E',
      fonte: 'https://rpubs.com/josiqueira/1447691',
      html: String.raw`
<p>Você sobe na balança três vezes seguidas e lê 70,2 kg, 69,8 kg e 70,4 kg. Nenhuma leitura "está errada", mas nenhuma é exatamente o seu peso. A ideia de que cada leitura é o valor "real" mais uma flutuação aleatória é a base da <b>teoria clássica dos testes (TCT)</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> todo escore observado \( X \) é a soma de duas partes: o <b>escore verdadeiro</b> \( T \) (o que é estável na pessoa) e o <b>erro de medida</b> \( E \) (o que muda ao acaso de uma medição para outra).</p></div>

<div class="formula">\[ X = T + E \]</div>

<h3>O que "verdadeiro" significa aqui</h3>
<p>\( T \) não é uma verdade metafísica sobre a pessoa. Formalmente, é a <b>média que obteríamos se pudéssemos aplicar o mesmo teste infinitas vezes à mesma pessoa</b>, sem efeito de memória: \( T = \mathbb{E}(X) \) (Lord e Novick, 1968). O erro \( E = X - T \) é o desvio de cada aplicação em relação a essa média.</p>

<h3>Premissas</h3>
<ol>
<li>O erro tem média zero: \( \mathbb{E}(E)=0 \) (por construção, dada a definição de T).</li>
<li>Erro e escore verdadeiro não se correlacionam: \( \mathrm{cov}(T,E)=0 \).</li>
<li>Erros de testes ou ocasiões diferentes não se correlacionam entre si.</li>
</ol>

<h3>Consequências</h3>
<p>Da premissa 2, a variância se divide sem termo cruzado:</p>
<div class="formula">\[ \sigma^2_X = \sigma^2_T + \sigma^2_E \]</div>
<p>A <b>confiabilidade</b> (veja mais no <a href="#/psicometria/4/4-1">capítulo 4</a>) é a fração da variância observada que é "verdadeira":</p>
<div class="formula">\[ \rho_{XX'} = \frac{\sigma^2_T}{\sigma^2_X} = 1 - \frac{\sigma^2_E}{\sigma^2_X} \]</div>
<p>Ela varia de 0 (só ruído) a 1 (sem erro). E a correlação entre o escore observado e o verdadeiro é \( \mathrm{cor}(X,T)=\sqrt{\rho_{XX'}} \), chamada <b>índice de confiabilidade</b>.</p>

<div class="exemplo"><h4>Exemplo com números</h4>
<p>Suponha \( \sigma^2_T = 64 \) e \( \sigma^2_E = 16 \). Então \( \sigma^2_X = 80 \) e \( \rho_{XX'} = 64/80 = 0{,}80 \): 80% da variabilidade dos escores reflete diferenças reais entre as pessoas e 20% é ruído. A correlação entre \( X \) e \( T \) é \( \sqrt{0{,}80}\approx 0{,}894 \).</p></div>

<p>No visual abaixo, pense que o eixo X é o escore observado e o eixo Y o verdadeiro. Mova ρ até 0,89 (nossa correlação \( \mathrm{cor}(X,T) \)) e veja como o ruído "embaça" a relação.</p>
<div class="viz" data-viz="dispersao" data-params='{"rho":0.89}'></div>

<div class="atencao"><p><b>Pegadinha:</b> confiabilidade é uma propriedade dos <i>escores numa população</i>, não do teste "em si". Se a amostra for muito homogênea, \( \sigma^2_T \) diminui e a confiabilidade cai, mesmo com o mesmo instrumento e o mesmo \( \sigma^2_E \). Por isso se relata a confiabilidade <b>na sua amostra</b>.</p></div>

<h3>Limites da TCT</h3>
<p>A TCT é simples e útil, mas tem limitações: a dificuldade de um item (a proporção de acertos) e o escore da pessoa dependem da amostra e do teste, respectivamente, e o erro é assumido igual para todos os níveis do traço. A TRI (capítulo 8) corrige essas limitações modelando o item diretamente.</p>

<h3>Agora em R</h3>
<p>Vamos simular 5000 pessoas com \( \sigma_T = 8 \) e \( \sigma_E = 4 \) (variâncias teóricas 64 e 16) e conferir as fórmulas.</p>
<pre class="r">set.seed(101)
n &lt;- 5000
T_ver &lt;- rnorm(n, mean = 50, sd = 8)   # escore verdadeiro
E &lt;- rnorm(n, mean = 0, sd = 4)        # erro, independente de T_ver
X &lt;- T_ver + E                         # escore observado

round(c(var_T = var(T_ver), var_E = var(E), var_X = var(X)), 1)
round(var(T_ver) / var(X), 3)    # confiabilidade = var(T)/var(X)
round(cor(T_ver, E), 3)          # premissa: correlação ~ 0
round(cor(X, T_ver)^2, 3)        # cor(X,T) ao quadrado = confiabilidade</pre>
<p>Observe: \( \mathrm{var}(X) \) é praticamente a soma das duas variâncias (~64 + ~16), a confiabilidade fica perto de 0,80, a correlação entre T e E é quase zero, e \( \mathrm{cor}(X,T)^2 \) reproduz a confiabilidade. Os pequenos desvios de 64 e 16 são variação amostral.</p>

<div class="quiz" data-correta="1">
  <p>Se \( \sigma^2_X = 100 \) e a confiabilidade é 0,90, quanto vale a variância do erro?</p>
  <ol><li>10</li><li>90</li><li>0,10</li></ol>
  <div class="explica">\( \sigma^2_E = (1-\rho)\,\sigma^2_X = 0{,}10\times 100 = 10 \). A variância verdadeira é 90.</div>
</div>

<div class="sintese"><ul>
<li>\( X = T + E \), com \( \mathrm{cov}(T,E)=0 \), implica \( \sigma^2_X=\sigma^2_T+\sigma^2_E \).</li>
<li>Confiabilidade \( \rho_{XX'}=\sigma^2_T/\sigma^2_X \); \( \mathrm{cor}(X,T)=\sqrt{\rho_{XX'}} \).</li>
<li>Confiabilidade depende da população em que o teste é aplicado.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-6',
      titulo: 'As grandes famílias: análise fatorial, SEM e TRI',
      fonte: 'https://rpubs.com/josiqueira/1441520',
      html: String.raw`
<p>Dois pesquisadores têm os mesmos dados: 200 pessoas respondendo 10 itens. O primeiro soma os itens e trabalha com o total. O segundo escreve um modelo em que cada item é "alimentado" por um traço latente. O terceiro modela a probabilidade de cada resposta em função do traço. Os três estão fazendo psicometria, mas com <b>famílias de modelos</b> diferentes.</p>

<div class="ideia"><p><b>Ideia central:</b> a diferença entre as famílias está em <i>como o item se relaciona com o traço</i> e em <i>qual pergunta o modelo responde</i>.</p></div>

<table>
<tr><th>Família</th><th>Pergunta típica</th><th>Relação item–traço</th><th>Cap.</th></tr>
<tr><td><b>TCT</b> (clássica)</td><td>Quão confiável é o escore total? Quais itens funcionam mal?</td><td>\( X = T + E \) no escore total</td><td>4</td></tr>
<tr><td><b>Análise fatorial exploratória (EFA)</b></td><td>Quantos fatores existem? Quais itens se agrupam?</td><td>\( X_i = \sum_j \lambda_{ij}\theta_j + \varepsilon_i \), estrutura <i>descoberta</i></td><td>5</td></tr>
<tr><td><b>Análise fatorial confirmatória (CFA) e SEM</b></td><td>A estrutura que a teoria propõe se ajusta aos dados? Os fatores se relacionam entre si ou com outras variáveis?</td><td>Mesmo modelo linear, mas com estrutura <i>especificada</i> a priori; SEM acrescenta regressões entre latentes</td><td>6, 7</td></tr>
<tr><td><b>Teoria de Resposta ao Item (TRI)</b></td><td>Qual a dificuldade e a discriminação de cada item? Qual o nível do traço de cada pessoa?</td><td>Probabilidade de resposta é função <i>logística</i> de \( \theta \)</td><td>8</td></tr>
</table>

<h3>Linear (fatorial) × logística (TRI)</h3>
<p>Na análise fatorial, a ligação é uma <b>reta</b>: se o traço sobe uma unidade, o item sobe \( \lambda \) unidades. Isso é razoável para itens aproximadamente contínuos, mas estranho para um item de acerto ou erro, em que a probabilidade não pode passar de 0 nem de 1. A TRI resolve isso com uma curva em S. No modelo logístico de dois parâmetros (2PL):</p>
<div class="formula">\[ P(X_i = 1 \mid \theta) = \frac{1}{1 + e^{-a_i(\theta - b_i)}} \]</div>
<p>\( b_i \) é a <b>dificuldade</b> (o nível do traço em que a chance é 50%) e \( a_i \) é a <b>discriminação</b> (o quão inclinada é a curva). Experimente os controles:</p>
<div class="viz" data-viz="tri" data-params='{"modelo":"2PL","a":1.2,"b":0}'></div>
<p>O modelo 3PL acrescenta um piso \( c \) (acerto ao acaso). Existe ainda o modelo de quatro parâmetros (4PL), que acrescenta um teto abaixo de 1 para representar lapsos e descuidos de quem tem alta proficiência (Loken e Rulison, 2010).</p>

<div class="atencao"><p><b>Simplificação:</b> as famílias não são rivais isoladas. Para itens dicotômicos ou ordinais, uma análise fatorial confirmatória com os itens tratados como ordinais é, do ponto de vista matemático, praticamente o mesmo modelo que uma TRI de dois parâmetros na parametrização normal (Takane e de Leeuw, 1987; Kamata e Bauer, 2008). Mudam o jargão, os parâmetros e as saídas, mas não a ideia.</p></div>

<div class="quiz" data-correta="3">
  <p>Qual família é mais adequada para decidir se uma estrutura de três fatores, proposta pela teoria, se ajusta aos dados?</p>
  <ol><li>TCT, calculando o alfa de cada dimensão</li><li>EFA, deixando os fatores aparecerem sem hipótese</li><li>CFA, pois a estrutura é especificada a priori e testada</li></ol>
  <div class="explica">A EFA é exploratória (indutiva); a CFA é confirmatória (dedutiva): ela testa uma estrutura definida antes de olhar os dados.</div>
</div>

<div class="sintese"><ul>
<li>TCT: escore total e confiabilidade. EFA: descobre a estrutura. CFA/SEM: testa a estrutura e relações entre latentes. TRI: modela cada item com curva logística.</li>
<li>Fatorial é linear; TRI é logística (curva em S) e dá dificuldade, discriminação e acerto ao acaso.</li>
<li>Para itens ordinais, CFA ordinal e TRI são, em essência, o mesmo modelo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-7',
      titulo: 'O ecossistema R: psych, lavaan, semPlot e semTools',
      fonte: 'https://rpubs.com/josiqueira/1447691',
      html: String.raw`
<p>Você já sabe R. Agora precisa saber <i>quais pacotes</i> fazem psicometria. A boa notícia: quatro pacotes gratuitos cobrem quase tudo o que veremos.</p>

<table>
<tr><th>Pacote</th><th>Para que serve</th><th>Funções que você verá</th><th>Cap.</th></tr>
<tr><td><b>psych</b> (Revelle)</td><td>Psicometria clássica: descritivas de itens, confiabilidade, EFA, correlações policóricas e tetracóricas</td><td>describe, alpha, omega, fa, fa.parallel, KMO, polychoric</td><td>2 a 5</td></tr>
<tr><td><b>GPArotation</b></td><td>Rotações de fatores (usado pelo psych)</td><td>(chamado por fa e omega)</td><td>4, 5</td></tr>
<tr><td><b>lavaan</b> (Rosseel, 2012)</td><td>CFA e modelos de equações estruturais, multigrupo, invariância</td><td>cfa, sem, lavaan, fitMeasures</td><td>6, 7</td></tr>
<tr><td><b>semPlot</b> (Epskamp)</td><td>Diagramas de caminhos a partir de modelos ajustados</td><td>semPaths</td><td>6</td></tr>
<tr><td><b>semTools</b></td><td>Extras para o lavaan: confiabilidade a partir do modelo, invariância, poder</td><td>compRelSEM, measEq.syntax</td><td>6, 7</td></tr>
<tr><td><b>semptools</b></td><td>Retoques gráficos nos diagramas do semPaths (curvas, resíduos, rótulos)</td><td>set_sem_layout, mark_sig</td><td>6</td></tr>
</table>

<p>Para TRI existem pacotes como mirt e ltm; nem todos funcionam no navegador desta plataforma, então o capítulo 8 prioriza os visuais e as contas explicadas. Livros e materiais de referência com R: Brown (2015, <i>Confirmatory Factor Analysis for Applied Research</i>), Beaujean (2014), Mair (2018) e o material online de Revelle sobre o pacote psych.</p>

<div class="ideia"><p><b>Ideia central:</b> o fluxo de trabalho típico é: <b>psych</b> para conhecer os itens, medir confiabilidade e explorar a estrutura; <b>lavaan</b> para confirmar a estrutura e testar hipóteses; <b>semPlot</b> para desenhar o modelo.</p></div>

<h3>Um primeiro passeio</h3>
<p>Para sentir o conjunto, vamos usar um conjunto de dados clássico incluído no lavaan (HolzingerSwineford1939: testes de habilidade cognitiva de estudantes). Não se preocupe em entender a sintaxe agora, ela é o tema do capítulo 6. O objetivo é ver o ciclo completo: carregar pacotes, ajustar um modelo de três fatores e desenhá-lo.</p>
<pre class="r" data-pacotes="psych,lavaan,semTools,semPlot">library(psych)
library(lavaan)
library(semTools)
library(semPlot)

# versões dos pacotes (confira se bate com o que você tem no seu computador)
sapply(c("psych", "lavaan", "semPlot", "semTools"), function(p) as.character(packageVersion(p)))

dados &lt;- lavaan::HolzingerSwineford1939   # 301 alunos, itens x1 a x9

# modelo: cada fator (esquerda) é medido por três itens (direita)
modelo &lt;- '
  visual  =~ x1 + x2 + x3
  textual =~ x4 + x5 + x6
  veloc   =~ x7 + x8 + x9
'
ajuste &lt;- lavaan::cfa(modelo, data = dados)

# cargas padronizadas: quanto cada item "reflete" seu fator
sol &lt;- lavaan::standardizedSolution(ajuste)
cargas &lt;- sol[sol$op == "=~", ]
data.frame(item = cargas$rhs, fator = cargas$lhs, carga = round(cargas$est.std, 2))

# diagrama de caminhos
semPlot::semPaths(ajuste, what = "std", layout = "tree", edge.label.cex = 0.9)</pre>
<p>Observe que x4, x5 e x6 (fator textual) têm cargas altas (cerca de 0,85) e que x2 tem a menor carga (0,42), isto é, é o item mais "ruidoso" do fator visual. O diagrama mostra o mesmo: flechas dos fatores para os itens, cada uma com sua carga.</p>

<div class="quiz" data-correta="2">
  <p>Você quer calcular o alfa de Cronbach e fazer uma análise fatorial exploratória. Qual pacote usará primeiro?</p>
  <ol><li>lavaan</li><li>psych</li><li>semPlot</li></ol>
  <div class="explica">alpha e fa são funções do psych. O lavaan é para modelos confirmatórios e SEM, e o semPlot só desenha.</div>
</div>

<div class="sintese"><ul>
<li>psych: itens, confiabilidade, EFA. lavaan: CFA e SEM. semPlot e semptools: gráficos. semTools: extras do lavaan.</li>
<li>Fluxo típico: explorar (psych) → confirmar (lavaan) → desenhar (semPlot).</li>
<li>Toda a análise deste curso roda no navegador, com dados embutidos ou simulados.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-8',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1441520',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo, depois os de R. Tente resolver antes de abrir a dica.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Em cada caso, diga qual é o construto, quais são os indicadores observáveis e se o modelo é reflexivo ou formativo: (a) uma escala de ansiedade com itens como "sinto o coração disparar" e "preocupo-me demais"; (b) o índice de privação de um bairro, calculado com percentual de domicílios sem esgoto, desemprego e analfabetismo.</p>
  <details><summary>Dica</summary><p>Pergunte: o construto causa os itens, ou os itens compõem o construto? Retirar um indicador mudaria o significado?</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) Construto: ansiedade. Indicadores: as respostas aos itens. Reflexivo: a ansiedade faz o coração disparar e a pessoa se preocupar; os itens são manifestações intercambiáveis.</p>
  <p>(b) Construto: privação do bairro. Indicadores: esgoto, desemprego, analfabetismo. Formativo: o índice é <i>composto</i> por esses elementos, que não precisam se correlacionar, e remover um deles muda o que o índice significa.</p>
  <p><b>Resposta:</b> (a) reflexivo; (b) formativo.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Para cada termo, diga se se refere a algo observável (manifesto) ou latente: escore total em uma escala; autoestima; resposta ao item 5; fator comum; tempo de reação medido por cronômetro; proficiência em leitura.</p>
  <details><summary>Dica</summary><p>Observável é o que aparece como coluna na planilha.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Manifestos: escore total, resposta ao item 5, tempo de reação. Latentes: autoestima, fator comum, proficiência em leitura. (O escore total é calculado a partir dos itens, mas é observável: está na planilha.)</p>
  <p><b>Resposta:</b> manifestos = escore total, item 5, tempo de reação; latentes = autoestima, fator comum, proficiência.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Em um teste, \( \sigma^2_X = 100 \) e a confiabilidade é 0,85. Calcule \( \sigma^2_T \), \( \sigma^2_E \) e a correlação entre escore observado e verdadeiro.</p>
  <details><summary>Dica</summary><p>\( \rho = \sigma^2_T/\sigma^2_X \) e \( \sigma^2_X = \sigma^2_T + \sigma^2_E \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( \sigma^2_T = \rho\,\sigma^2_X = 0{,}85\times 100 = 85 \).</p>
  <p>\( \sigma^2_E = 100 - 85 = 15 \).</p>
  <p>\( \mathrm{cor}(X,T)=\sqrt{0{,}85}\approx 0{,}922 \).</p>
  <p><b>Resposta:</b> 85; 15; 0,92.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Em um modelo reflexivo com itens padronizados, as cargas são \( \lambda_1 = 0{,}80 \), \( \lambda_2 = 0{,}60 \) e \( \lambda_3 = 0{,}50 \). Qual a correlação esperada entre cada par de itens? E qual a variância do erro de cada item?</p>
  <details><summary>Dica</summary><p>\( \mathrm{cor}(X_i,X_j)=\lambda_i\lambda_j \). Como o item é padronizado, \( 1 = \lambda_i^2 + \mathrm{var}(\varepsilon_i) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Correlações: \( r_{12}=0{,}80\times0{,}60=0{,}48 \); \( r_{13}=0{,}80\times0{,}50=0{,}40 \); \( r_{23}=0{,}60\times0{,}50=0{,}30 \).</p>
  <p>Variâncias do erro: \( 1-0{,}64=0{,}36 \); \( 1-0{,}36=0{,}64 \); \( 1-0{,}25=0{,}75 \). O item 3 é o mais "ruidoso".</p>
  <p><b>Resposta:</b> 0,48; 0,40; 0,30 e erros 0,36; 0,64; 0,75.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Uma escala tem \( \sigma^2_T = 64 \) e \( \sigma^2_E = 16 \) na população geral. Se aplicada só a um grupo muito homogêneo, em que \( \sigma^2_T \) cai para 16 (e \( \sigma^2_E \) permanece 16), qual passa a ser a confiabilidade? O que isso diz sobre "a confiabilidade do teste"?</p>
  <details><summary>Dica</summary><p>Recalcule \( \rho=\sigma^2_T/(\sigma^2_T+\sigma^2_E) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Na população geral, \( \rho = 64/80 = 0{,}80 \). No grupo homogêneo, \( \rho = 16/(16+16) = 0{,}50 \).</p>
  <p>O mesmo instrumento, com o mesmo erro, tem confiabilidade bem menor porque as pessoas diferem menos entre si. Confiabilidade pertence aos escores <i>em uma população</i>, não ao teste isoladamente.</p>
  <p><b>Resposta:</b> 0,50.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Associe cada pergunta à família de modelos mais direta (TCT, EFA, CFA/SEM, TRI): (a) "o item 4 é mais difícil que o item 7?"; (b) "quantos fatores existem nestes 25 itens?"; (c) "o modelo de dois fatores da teoria se ajusta a uma nova amostra?"; (d) "qual o erro padrão de medida do escore total?"</p>
  <details><summary>Dica</summary><p>Pense no que cada família modela: o total, a estrutura descoberta, a estrutura testada ou a curva de cada item.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) TRI (parâmetro de dificuldade \( b \) de cada item; na TCT também se poderia comparar a proporção de acertos). (b) EFA. (c) CFA/SEM. (d) TCT (erro padrão de medida do escore total).</p>
  <p><b>Resposta:</b> (a) TRI; (b) EFA; (c) CFA/SEM; (d) TCT.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>7.</b> Verdadeiro ou falso: "Se um índice formativo tem alfa de Cronbach baixo, a escala é ruim." Justifique.</p>
  <details><summary>Dica</summary><p>Em modelo formativo, os indicadores precisam se correlacionar?</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Falso. O alfa mede consistência interna, que só faz sentido se os itens refletem uma causa comum (modelo reflexivo). Em índice formativo, indicadores independentes são esperados e compatíveis com alfa baixo.</p>
  <p><b>Resposta:</b> falso; alfa pressupõe modelo reflexivo.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R)</b> Simule \( n=4000 \) pessoas com \( T\sim N(100,15^2) \) e erro \( E\sim N(0,\sigma_E^2) \), com \( \sigma_E \) igual a 3, 6, 10 e 15. Para cada valor, calcule a confiabilidade empírica \( \mathrm{var}(T)/\mathrm{var}(X) \) e compare com a teórica \( 225/(225+\sigma_E^2) \).</p>
  <details><summary>Dica</summary><p>Use <code>sapply</code> sobre o vetor de desvios-padrão do erro e uma semente fixa.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Para cada \( \sigma_E \), geramos T e E independentes, formamos \( X=T+E \) e dividimos as variâncias. A teórica vem direto da fórmula. As duas colunas devem ser próximas, e a confiabilidade deve cair conforme o erro cresce.</p>
<pre class="r">set.seed(8)
n &lt;- 4000
sd_erro &lt;- c(3, 6, 10, 15)
emp &lt;- sapply(sd_erro, function(s) {
  T_ver &lt;- rnorm(n, 100, 15)
  X &lt;- T_ver + rnorm(n, 0, s)
  var(T_ver) / var(X)
})
teo &lt;- 225 / (225 + sd_erro^2)
round(data.frame(sd_erro, empirica = emp, teorica = teo), 3)</pre>
  <p><b>Resposta:</b> teóricas 0,962; 0,862; 0,692; 0,500, com a empírica muito próxima de cada uma.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Gere duas formas paralelas do mesmo teste, \( X_1 = T + E_1 \) e \( X_2 = T + E_2 \), com \( \sigma_T=8 \) e \( \sigma_E=4 \). Mostre que a correlação entre \( X_1 \) e \( X_2 \) estima a confiabilidade (0,80).</p>
  <details><summary>Dica</summary><p>Os dois erros são independentes e têm a mesma variância. O que as duas formas compartilham?</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>As duas formas compartilham apenas T. A covariância entre elas é \( \sigma^2_T \) e cada variância é \( \sigma^2_T+\sigma^2_E \); logo a correlação é \( \sigma^2_T/(\sigma^2_T+\sigma^2_E)=\rho_{XX'} \).</p>
<pre class="r">set.seed(15)
n &lt;- 5000
T_ver &lt;- rnorm(n, 50, 8)
X1 &lt;- T_ver + rnorm(n, 0, 4)
X2 &lt;- T_ver + rnorm(n, 0, 4)
round(cor(X1, X2), 3)</pre>
  <p><b>Resposta:</b> a correlação fica em torno de 0,80, a confiabilidade teórica.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Gere 2000 pessoas e cinco itens reflexivos padronizados com cargas 0,8; 0,7; 0,6; 0,5; 0,4. (a) Calcule a correlação média entre os itens e compare com a média teórica dos produtos \( \lambda_i\lambda_j \). (b) Ajuste um modelo de um fator com lavaan e confira se as cargas estimadas se aproximam das verdadeiras.</p>
  <details><summary>Dica</summary><p>Para a média teórica, use <code>combn(cargas, 2, prod)</code>. No lavaan, o modelo é <code>fator =~ i1 + i2 + i3 + i4 + i5</code> e as cargas padronizadas vêm de <code>standardizedSolution</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) Os 10 pares de itens têm correlações teóricas \( \lambda_i\lambda_j \); a média desses produtos é o valor esperado para a média das correlações. (b) Num modelo reflexivo correto e com amostra grande, o CFA recupera as cargas, com pequenas oscilações amostrais.</p>
<pre class="r" data-pacotes="lavaan">set.seed(2000)
n &lt;- 2000
cargas &lt;- c(0.8, 0.7, 0.6, 0.5, 0.4)
theta &lt;- rnorm(n)
itens &lt;- sapply(cargas, function(l) l * theta + sqrt(1 - l^2) * rnorm(n))
colnames(itens) &lt;- paste0("i", 1:5)

r &lt;- cor(itens)
round(mean(r[lower.tri(r)]), 3)          # média empírica
round(mean(combn(cargas, 2, prod)), 3)   # média teórica

fit &lt;- lavaan::cfa("fator =~ i1 + i2 + i3 + i4 + i5", data = as.data.frame(itens))
sol &lt;- lavaan::standardizedSolution(fit)
round(sol[sol$op == "=~", "est.std"], 2)</pre>
  <p><b>Resposta:</b> a média empírica fica muito perto da teórica (0,355) e as cargas estimadas aproximam 0,8; 0,7; 0,6; 0,5; 0,4.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '1-9',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1441520',
      html: String.raw`
<p>Tabela-cola do capítulo. Volte aqui antes das provas.</p>

<table>
<tr><th>Conceito</th><th>Ideia ou fórmula</th></tr>
<tr><td>Psicometria</td><td>Teoria e técnicas para medir o que não se observa e avaliar a qualidade da medida</td></tr>
<tr><td>Construto / variável latente</td><td>Conceito teórico / sua representação estatística não observada (\( \theta \))</td></tr>
<tr><td>Variável manifesta</td><td>Item ou indicador observado (\( X_i \))</td></tr>
<tr><td>Modelo reflexivo</td><td>\( X_i=\lambda_i\theta+\varepsilon_i \); \( \mathrm{cor}(X_i,X_j)=\lambda_i\lambda_j \)</td></tr>
<tr><td>Modelo formativo</td><td>\( \eta=\sum\gamma_iX_i+\zeta \); indicadores não precisam se correlacionar</td></tr>
<tr><td>Teoria clássica</td><td>\( X=T+E \); \( \sigma^2_X=\sigma^2_T+\sigma^2_E \)</td></tr>
<tr><td>Confiabilidade</td><td>\( \rho_{XX'}=\sigma^2_T/\sigma^2_X \); índice \( \sqrt{\rho_{XX'}}=\mathrm{cor}(X,T) \)</td></tr>
<tr><td>TRI 2PL</td><td>\( P(X_i=1\mid\theta)=1/(1+e^{-a_i(\theta-b_i)}) \)</td></tr>
<tr><td>EFA / CFA / SEM</td><td>Estrutura descoberta / estrutura testada / com relações entre latentes</td></tr>
</table>

<table>
<tr><th>Pacote</th><th>Funções-chave</th></tr>
<tr><td>psych</td><td>describe, alpha, omega, fa, fa.parallel, KMO, polychoric</td></tr>
<tr><td>lavaan</td><td>cfa, sem, standardizedSolution, fitMeasures</td></tr>
<tr><td>semPlot</td><td>semPaths</td></tr>
<tr><td>semTools</td><td>compRelSEM e outras utilidades para o lavaan</td></tr>
</table>

<div class="sintese"><ul>
<li>Antes de analisar: construto bem definido e direção causal escolhida (reflexivo ou formativo).</li>
<li>Toda medida tem erro; a confiabilidade diz que fração da variância é sinal.</li>
<li>Próximo passo: <a href="#/psicometria/2/2-1">tipos de item e correlações</a>.</li>
</ul></div>

<p><b>Referências do capítulo:</b> Pasquali (2003) <i>Psicometria: teoria dos testes na psicologia e na educação</i> (Vozes); Lord e Novick (1968) <i>Statistical Theories of Mental Test Scores</i>; Bollen e Lennox (1991) <i>Psychological Bulletin</i>, 110(2); Jarvis, MacKenzie e Podsakoff (2003) <i>Journal of Consumer Research</i>, 30(2); Borsboom e Cramer (2013) <i>Annual Review of Clinical Psychology</i>, 9; Takane e de Leeuw (1987) <i>Psychometrika</i>, 52; Kamata e Bauer (2008) <i>Structural Equation Modeling</i>, 15; Loken e Rulison (2010) <i>British Journal of Mathematical and Statistical Psychology</i>, 63(3); Rosseel (2012) <i>Journal of Statistical Software</i>, 48(2); Brown (2015) <i>Confirmatory Factor Analysis for Applied Research</i>, 2ª ed.</p>
`,
    },
  ],
});
