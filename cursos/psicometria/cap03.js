registrarCapitulo('psicometria', {
  n: 3,
  titulo: 'Construção de escalas e plano de validação',
  objetivos: [
    'Definir a finalidade de uma escala (nomotética ou idiográfica; traço ou estado; triagem ou diagnóstico)',
    'Escrever definições constitutiva e operacional e organizar dimensões do construto',
    'Delimitar população-alvo e identificar escalas similares',
    'Gerar itens, submetê-los a juízes e calcular o índice de validade de conteúdo',
    'Conduzir piloto, escoragem e redução de itens',
    'Planejar a análise psicométrica e as fontes de evidência de validade (Standards AERA/APA/NCME)',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '3-1',
      titulo: 'Antes do primeiro item: a finalidade da escala',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<p>Duas equipes querem medir depressão. A primeira trabalha numa unidade básica de saúde e precisa passar rapidamente por centenas de pessoas para encontrar quem merece atenção. A segunda atende num ambulatório e precisa confirmar se um paciente tem mesmo o transtorno. Seria absurdo as duas usarem o mesmo instrumento. A <b>finalidade</b> molda tudo o que vem depois: número de itens, ponto de corte, tipo de validação.</p>

<div class="ideia"><p><b>Ideia central:</b> antes de escrever itens, responda três perguntas de finalidade: (1) comparar pessoas ou entender uma pessoa? (2) medir algo estável ou momentâneo? (3) triar ou diagnosticar?</p></div>

<h3>1) Nomotético × idiográfico</h3>
<table>
<tr><th></th><th>Nomotético (psicométrico, epidemiológico)</th><th>Idiográfico (clínico, impressionista)</th></tr>
<tr><td>Objetivo</td><td>Comparar indivíduos; estimar quantidades na população</td><td>Compreender o indivíduo no seu contexto</td></tr>
<tr><td>Uso do escore</td><td>Padronizado e comparável entre pessoas e grupos</td><td>Interpretado caso a caso; acompanhamento intrassujeito</td></tr>
<tr><td>Validação</td><td>Rede de relações empíricas do construto (Cronbach e Meehl, 1955)</td><td>Acurácia diagnóstica de um teste ou de combinações de testes</td></tr>
</table>
<p>Este curso trabalha com o enquadramento <b>nomotético</b> (veja Tavares, 2003, para a discussão dos dois enquadramentos).</p>

<h3>2) Traço × estado</h3>
<p><b>Traço</b> é uma disposição relativamente estável no tempo: a variação <i>dentro</i> da pessoa é pequena frente à variação <i>entre</i> pessoas (ex.: personalidade, ansiedade-traço). <b>Estado</b> é uma condição transitória, dependente de momento ou contexto (ex.: humor de hoje, ansiedade-estado). O exemplo clássico é o Inventário de Ansiedade Traço-Estado (STAI), com uma subescala para cada um (STAI-T: "sou feliz"; STAI-S: "estou preocupado(a)"; versão curta brasileira em Fioravanti-Bastos et al., 2011).</p>
<div class="atencao"><p><b>Pegadinha:</b> a distinção traço-estado não é só conceitual: é um problema de <b>decomposição de variância longitudinal</b>. Sem medidas repetidas no tempo, chamar um escore de "traço" é uma hipótese fraca.</p></div>

<h3>3) Triagem × diagnóstico</h3>
<table>
<tr><th></th><th>Triagem (<i>screening</i>)</th><th>Diagnóstico clínico</th></tr>
<tr><td>Função</td><td>Identificar rapidamente quem provavelmente tem a condição</td><td>Estabelecer ou confirmar o diagnóstico (critérios formais DSM/CID)</td></tr>
<tr><td>Formato</td><td>Curto, rápido, para populações amplas</td><td>Mais detalhado, em geral entrevista estruturada com profissional treinado</td></tr>
<tr><td>Prioridade</td><td><b>Alta sensibilidade</b> (poucos falsos negativos)</td><td><b>Alta especificidade</b> (poucos falsos positivos)</td></tr>
<tr><td>Exemplos</td><td>PHQ-9 (depressão), GAD-7 (ansiedade), AUDIT (álcool)</td><td>SCID, MINI</td></tr>
</table>
<p>A triagem é a primeira etapa: quem sai positivo segue para avaliação diagnóstica. Como a triagem prioriza sensibilidade, gera mais falsos positivos. No visual abaixo, desloque o ponto de corte e veja o <i>trade-off</i>: cortes baixos aumentam a sensibilidade e diminuem a especificidade, e vice-versa.</p>
<div class="viz" data-viz="roc" data-params='{"d":1.5,"corte":0.4,"prevalencia":0.1}'></div>

<div class="quiz" data-correta="2">
  <p>Uma escala de 9 itens aplicada a todos os pacientes de uma unidade básica de saúde, para encaminhar os positivos a uma avaliação completa, deve priorizar:</p>
  <ol><li>Alta especificidade, para não errar o diagnóstico</li><li>Alta sensibilidade, para não deixar de identificar casos prováveis</li><li>Ser idiográfica</li></ol>
  <div class="explica">Na triagem, o erro mais custoso é perder um caso (falso negativo). Os falsos positivos serão corrigidos na etapa diagnóstica seguinte.</div>
</div>

<div class="sintese"><ul>
<li>Finalidade antes de itens: nomotético ou idiográfico; traço ou estado; triagem ou diagnóstico.</li>
<li>Traço exige dados longitudinais para ser sustentado; estado varia no tempo.</li>
<li>Triagem: sensibilidade alta. Diagnóstico: especificidade alta.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-2',
      titulo: 'Definir o construto: constitutiva, operacional e dimensões',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>"Vamos medir covardia." Parece simples, até alguém perguntar: covardia é medo? É falta de coragem? É omissão moral? Sem responder, os itens saem soltos e a escala acaba medindo qualquer coisa. O trabalho de pesquisa começa por <b>dizer, com precisão, o que o construto é e o que ele não é</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> há dois tipos de definição. A <b>constitutiva</b> diz o que o construto <i>é</i> (conceito, apoiado na teoria). A <b>operacional</b> diz <i>o que observar</i> para identificá-lo (comportamentos, atitudes e experiências concretas).</p></div>

<div class="exemplo"><h4>Exemplo: covardia</h4>
<p><b>Constitutiva:</b> evitação ou abandono de uma ação moralmente exigida, motivada por medo desproporcional do risco. Perceba que a definição já delimita: não é qualquer medo, é medo <i>desproporcional</i>, e diante de uma ação <i>exigida</i> pela moral.</p>
<p><b>Operacional:</b> comportamentos e atitudes observáveis, como recuar numa discussão tensa para evitar problemas, deixar de defender alguém quando isso traz custo pessoal, ou desistir antes de tentar por antecipar o fracasso.</p></div>

<h3>Dimensões e facetas</h3>
<p>Construtos complexos têm <b>subconstrutos</b> (dimensões). Recomenda-se justificar pelo menos três, com base na teoria. Para a covardia, uma organização possível é:</p>
<table>
<tr><th>Dimensão</th><th>O que é</th><th>Facetas subordinadas (uma possível organização)</th></tr>
<tr><td><b>Evitação do risco</b> (comportamental)</td><td>Tendência persistente de evitar situações de perigo físico, social ou moral</td><td>Inibição diante de ameaça; evitação de responsabilidade; autoproteção excessiva</td></tr>
<tr><td><b>Medo antecipatório</b> (afetivo-cognitiva)</td><td>Superestimar consequências negativas futuras</td><td>Cenários catastróficos; sensibilidade elevada ao custo social</td></tr>
<tr><td><b>Retirada moral</b> (normativa)</td><td>Omitir-se diante de dever ou injustiça reconhecidos</td><td>Conformismo social; submissão defensiva; racionalização da inação</td></tr>
</table>
<p>Essa tabela é uma proposta didática: o agrupamento das facetas deve ser justificado na literatura e depois <b>testado empiricamente</b> (capítulos 5 e 6).</p>

<h3>O que o construto <i>não</i> é</h3>
<p>Uma boa definição delimita fronteiras. A escala de covardia precisa distinguir-se de <b>ansiedade geral</b>, <b>prudência</b> (cautela racional diante de risco real) e <b>aversão simples ao risco</b>. Essa delimitação alimenta depois a validade discriminante (veja a <a href="#/psicometria/3/3-8">seção sobre fontes de evidência</a>).</p>

<h3>Modelo de medida assumido</h3>
<p>Também já nesta etapa se declara o modelo: o construto é unidimensional ou multidimensional? Se multidimensional, as dimensões são correlacionadas, hierárquicas ou independentes? O modelo é reflexivo (capítulo 1)? Na covardia, assume-se um modelo reflexivo e multidimensional, cujas versões concorrentes são comparadas na seção 3-7.</p>

<div class="quiz" data-correta="1">
  <p>"Evitar situações em que posso ser criticado publicamente" é um exemplo de:</p>
  <ol><li>Elemento da definição operacional (comportamento observável)</li><li>Definição constitutiva</li><li>Critério de exclusão da amostra</li></ol>
  <div class="explica">A definição constitutiva é conceitual ("o que é"). Descrever comportamentos ou atitudes observáveis é a definição operacional, e é a partir dela que se escrevem os itens.</div>
</div>

<div class="sintese"><ul>
<li>Constitutiva: o que o construto é (teoria). Operacional: o que observar (comportamentos).</li>
<li>Justifique ao menos três dimensões e organize as facetas subordinadas.</li>
<li>Delimite o que o construto não é; declare o modelo de medida desde o início.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-3',
      titulo: 'População-alvo e escalas similares',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<p>Uma escala de covardia pensada para adultos trabalhadores funcionará para adolescentes? Os itens "evito assumir responsabilidades que podem gerar críticas" fazem sentido para quem ainda não trabalha? Antes de escrever, é preciso saber <b>para quem</b> a escala se destina e <b>o que já existe</b>.</p>

<h3>População-alvo</h3>
<p>A população-alvo é definida pelos <b>critérios de inclusão</b>: as condições necessárias para alguém ser uma unidade do estudo (por exemplo, idade entre 18 e 65 anos, diagnóstico confirmado, função estável). Os <b>critérios de exclusão</b> removem participantes que, apesar de elegíveis, introduziriam viés, risco ou confusão (por exemplo, uso de outras drogas hepatotóxicas, gestantes). Eles <i>refinam</i> a amostra, mas não definem a população-alvo.</p>
<p>Também se descreve o contexto de aplicação (clínica, escola, comunidade), a forma de administração (autoaplicada ou por entrevista) e a adequação da linguagem à população (escolaridade, cultura).</p>

<div class="exemplo"><h4>Unidade experimental × unidade observacional</h4>
<p>Se a droga é dada ao paciente, a unidade experimental é o <b>paciente</b>, e a população-alvo são todos os que cumprem os critérios de inclusão e exclusão. A generalização vale para essa população, <i>não</i> para as unidades observacionais (células, biópsias, imagens). Em psicometria, a unidade é a pessoa que responde.</p></div>

<div class="atencao"><p><b>Erros comuns:</b> (1) tratar os critérios de exclusão como se definissem a população; (2) usar critérios subjetivos ("pacientes cooperativos") sem operacionalização; (3) excluir com base numa variável que será desfecho, o que introduz viés. E o termo de consentimento? Assinar o TCLE não é critério técnico de inclusão nem de exclusão: é <b>exigência ética e legal prévia</b> a qualquer pesquisa com seres humanos.</p></div>

<h3>Escalas similares</h3>
<p>Identifique instrumentos que medem construtos semelhantes ou relacionados. Isso serve para: (a) situar a escala nova no campo empírico existente; (b) delimitar as fronteiras do construto; (c) escolher medidas para a validade convergente e discriminante; (d) justificar se a escala nova é <i>alternativa</i>, <i>adaptação</i> ou <i>complemento</i> de uma existente.</p>
<p>No caso da covardia, não existe (que se saiba) uma escala que a meça diretamente, mas há medidas de construtos correlatos: escalas de evitação comportamental, de inibição comportamental (relacionadas ao sistema de inibição comportamental, BIS), de evitação experiencial (por exemplo, o AAQ-II) e de sensibilidade à punição. O termo latino clássico mais próximo é <i>ignavia</i> (fraqueza de ânimo diante do dever ou do perigo).</p>
<p>Onde procurar: bancos de instrumentos psicológicos, o <i>Open-Source Psychometrics Project</i> (instrumentos abertos com dados normativos) e a base de revisões sistemáticas do COSMIN (propriedades psicométricas de instrumentos).</p>

<div class="quiz" data-correta="3">
  <p>Qual afirmação sobre critérios de exclusão está correta?</p>
  <ol><li>Eles definem a população-alvo</li><li>Assinar o TCLE é um critério de exclusão típico</li><li>Eles refinam a amostra por razões metodológicas ou éticas, mas não definem a população-alvo</li></ol>
  <div class="explica">Quem define a população-alvo são os critérios de inclusão. A assinatura do TCLE é requisito ético prévio, não um critério metodológico.</div>
</div>

<div class="sintese"><ul>
<li>População-alvo = critérios de inclusão; exclusão apenas refina a amostra.</li>
<li>Descreva contexto, forma de administração e adequação da linguagem.</li>
<li>Mapeie escalas similares para situar o construto e planejar a validade convergente e discriminante.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-4',
      titulo: 'Gerar itens, juízes e análise semântica',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<p>Você tem a definição operacional. Agora precisa transformá-la em frases que as pessoas respondam. Itens ruins não são salvos por estatística: "lixo entra, lixo sai".</p>

<figure class="diagrama">
<svg viewBox="0 0 800 190" width="800" role="img" aria-label="Etapas da construção de uma escala"><defs><marker id="et" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><rect x="6" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text x="56" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">1</text><text x="56" y="51" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Definir o</text><text x="56" y="66" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">construto e a</text><text x="56" y="81" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">finalidade</text><line x1="107" y1="65" x2="118" y2="65" marker-end="url(#et)" style="stroke:currentColor;stroke-width:1.6"/><rect x="119" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text x="169" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">2</text><text x="169" y="58" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Gerar os</text><text x="169" y="73" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">itens</text><line x1="220" y1="65" x2="231" y2="65" marker-end="url(#et)" style="stroke:currentColor;stroke-width:1.6"/><rect x="232" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text x="282" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">3</text><text x="282" y="51" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Juízes:</text><text x="282" y="66" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">validade de</text><text x="282" y="81" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">conteúdo</text><line x1="333" y1="65" x2="344" y2="65" marker-end="url(#et)" style="stroke:currentColor;stroke-width:1.6"/><rect x="345" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text x="395" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">4</text><text x="395" y="51" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Análise</text><text x="395" y="66" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">semântica</text><text x="395" y="81" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">(público-alvo)</text><line x1="446" y1="65" x2="457" y2="65" marker-end="url(#et)" style="stroke:currentColor;stroke-width:1.6"/><rect x="458" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text x="508" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">5</text><text x="508" y="58" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Aplicação</text><text x="508" y="73" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">piloto</text><line x1="559" y1="65" x2="570" y2="65" marker-end="url(#et)" style="stroke:currentColor;stroke-width:1.6"/><rect x="571" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c3);stroke-width:2"/><text x="621" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">6</text><text x="621" y="51" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Análise</text><text x="621" y="66" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">psicométrica</text><text x="621" y="81" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">dos itens</text><line x1="672" y1="65" x2="683" y2="65" marker-end="url(#et)" style="stroke:currentColor;stroke-width:1.6"/><rect x="684" y="30" width="100" height="70" rx="8" style="fill:var(--card);stroke:var(--c3);stroke-width:2"/><text x="734" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px;font-weight:700;">7</text><text x="734" y="51" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">Evidências de</text><text x="734" y="66" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">validade e</text><text x="734" y="81" text-anchor="middle" style="fill:currentColor;font-size:12.5px;">precisão</text><path d="M621 101 Q401.5 170 169 101" marker-end="url(#et)" style="fill:none;stroke:var(--c2);stroke-width:1.6;stroke-dasharray:6 4"/><text x="401.5" y="168" text-anchor="middle" style="fill:var(--c2);font-size:12.5px;font-weight:700;">itens ruins voltam para revisão</text></svg>
<figcaption>O processo é iterativo: a análise do piloto frequentemente devolve itens para reescrita. Azul: desenvolvimento; verde: validação.</figcaption>
</figure>

<h3>Escrevendo bons itens</h3>
<table>
<tr><th>Regra</th><th>Item problemático</th><th>Melhor</th></tr>
<tr><td>Uma ideia por item</td><td>"Evito conflitos e assumo responsabilidades"</td><td>"Evito me envolver quando há conflito entre pessoas"</td></tr>
<tr><td>Comportamento concreto</td><td>"Sou uma pessoa covarde"</td><td>"Em discussões tensas, costumo recuar"</td></tr>
<tr><td>Evitar absolutos</td><td>"Nunca enfrento ninguém"</td><td>"Costumo evitar enfrentar pessoas"</td></tr>
<tr><td>Linguagem acessível</td><td>"Manifesto tendência à pusilanimidade"</td><td>"Desisto antes de tentar quando acho que posso fracassar"</td></tr>
<tr><td>Evitar dupla negação</td><td>"Não é verdade que eu não evite críticas"</td><td>"Evito situações em que posso ser criticado"</td></tr>
</table>
<p><b>Formato de resposta:</b> aqui, itens Likert de concordância em 5 pontos (1 = discordo totalmente a 5 = concordo totalmente), justificado pelo construto e pela população. Gere um conjunto inicial maior que o final (uma regra comum é de 2 a 3 vezes o número desejado, mas aqui trabalhamos com 20 itens para chegar a 10), com <b>cobertura equilibrada das dimensões</b>. Inclua itens de valência positiva e negativa, ciente do custo discutido no <a href="#/psicometria/2/2-3">capítulo 2</a>.</p>

<h3>Juízes: validade de conteúdo</h3>
<p>Um comitê de especialistas (em geral 6 a 10) avalia se cada item é <b>relevante</b> e representa o construto, por exemplo numa escala de 4 pontos (1 = irrelevante; 4 = muito relevante). O <b>índice de validade de conteúdo do item</b> é a proporção de juízes que atribuíram 3 ou 4:</p>
<div class="formula">\[ \text{I-CVI}_i=\frac{\text{nº de juízes com nota 3 ou 4 no item } i}{\text{nº total de juízes}} \]</div>
<p>O <b>S-CVI/Ave</b> é a média dos I-CVI. Uma referência frequente (Lynn, 1986; Polit e Beck, 2006): com 6 ou mais juízes, I-CVI de pelo menos 0,78 e S-CVI/Ave de pelo menos 0,90; com poucos juízes, a concordância tem de ser quase total. Veja também Alexandre e Coluci (2011) para o contexto brasileiro.</p>

<div class="exemplo"><h4>Cálculo manual</h4>
<p>Seis juízes avaliam o item 1: notas 3, 2, 1, 3, 2, 2. Só dois deram 3 ou 4, então I-CVI = 2/6 = 0,33: o item deve ser reescrito ou descartado.</p></div>

<h3>Análise semântica com o público-alvo</h3>
<p>Mesmo itens aprovados pelos especialistas podem ser incompreensíveis para quem vai responder. Na <b>análise semântica</b> (ou entrevista cognitiva), aplica-se o item a alguns respondentes reais (10 a 20, de perfis variados) e pergunta-se com suas palavras o que entenderam. Ajusta-se vocabulário, ambiguidade e formato.</p>

<h3>Agora em R</h3>
<p>Calcule o I-CVI e o S-CVI/Ave de 8 itens avaliados por 6 juízes (notas simuladas) e identifique os itens abaixo de 0,78.</p>
<pre class="r">set.seed(4)
# 8 itens (linhas) x 6 juízes (colunas); notas de 1 a 4, mais prováveis 3 e 4
nota &lt;- matrix(sample(1:4, 8 * 6, replace = TRUE, prob = c(0.05, 0.10, 0.30, 0.55)), nrow = 8,
               dimnames = list(paste0("item", 1:8), paste0("juiz", 1:6)))
nota
icvi &lt;- rowMeans(nota &gt;= 3)       # proporção de juízes com nota 3 ou 4
round(icvi, 2)
round(mean(icvi), 2)               # S-CVI/Ave
names(icvi)[icvi &lt; 0.78]          # itens a revisar</pre>
<p>Observe: os itens 1, 6 e 8 ficam abaixo de 0,78 (0,33; 0,67; 0,67) e o S-CVI/Ave é 0,75, abaixo do 0,90 desejado. Esse conjunto precisaria de revisão e de nova rodada de avaliação.</p>

<div class="quiz" data-correta="2">
  <p>Oito juízes avaliam um item; seis dão nota 3 ou 4. Qual o I-CVI?</p>
  <ol><li>0,60</li><li>0,75</li><li>0,86</li></ol>
  <div class="explica">\( 6/8 = 0{,}75 \). Está abaixo de 0,78: o item deveria ser revisto.</div>
</div>

<div class="sintese"><ul>
<li>Itens bons: uma ideia, comportamento concreto, linguagem simples, sem absolutos nem dupla negação.</li>
<li>Juízes avaliam relevância; I-CVI = proporção com nota 3 ou 4; S-CVI/Ave = média.</li>
<li>Análise semântica com o público-alvo verifica se o item é compreendido.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-5',
      titulo: 'Escoragem: como virar número',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<p>Um respondente completou 18 dos 20 itens. Outro marcou 5 em todos. Um terceiro respondeu os itens negativos sem inverter. Qual é o escore de cada um? Se as regras de escoragem não forem escritas <i>antes</i> da coleta, cada analista calculará de um jeito.</p>

<div class="ideia"><p><b>Ideia central:</b> a escoragem é um conjunto de regras fixas que transforma respostas em escores. Descreva-as por escrito junto com a escala.</p></div>

<table>
<tr><th>Regra</th><th>O que definir</th></tr>
<tr><td>Escores</td><td>Haverá um escore total, escores por subescala, ou ambos?</td></tr>
<tr><td>Soma ou média</td><td>A soma vai de \( k\times1 \) a \( k\times5 \). A <b>média</b> mantém a métrica do item (1 a 5) e facilita comparar subescalas de tamanhos diferentes.</td></tr>
<tr><td>Itens invertidos</td><td>Quais itens, e a fórmula \( (x_{\min}+x_{\max})-x \) antes de somar</td></tr>
<tr><td>Dados faltantes</td><td>Regra explícita, por exemplo: se ao menos 80% dos itens da subescala foram respondidos, usar a média dos respondidos; senão, escore ausente. É uma convenção, não uma regra universal.</td></tr>
<tr><td>Interpretação</td><td>O que significa um escore alto; pontos de corte só depois de validados. Antes disso, interprete em termos relativos (percentis, comparação com amostra de referência)</td></tr>
</table>

<h3>Agora em R</h3>
<p>Três respondentes, uma subescala de 5 itens, com o item 4 negativo e algumas respostas faltantes (<code>NA</code>). Aplicamos: inverter o item 4, usar a média dos itens respondidos e exigir ao menos 80% de respostas.</p>
<pre class="r">resp &lt;- data.frame(
  q1 = c(4, 5, 2),
  q2 = c(5, 5, NA),
  q3 = c(4, 5, 1),
  q4 = c(2, 5, NA),   # item de valência negativa
  q5 = c(5, 5, NA)
)
resp$q4 &lt;- 6 - resp$q4                          # inversão (1 a 5)
n_resp   &lt;- rowSums(!is.na(resp))               # quantos itens cada pessoa respondeu
escore   &lt;- rowMeans(resp, na.rm = TRUE)        # média dos itens respondidos
escore[n_resp / ncol(resp) &lt; 0.80] &lt;- NA       # exige pelo menos 80% de respostas
data.frame(n_resp, escore = round(escore, 2))</pre>
<p>Observe: a pessoa 1 (todos respondidos) tem média 4,4; a pessoa 2, que marcou 5 em todos (inclusive no item negativo, que virou 1), recebe 4,2 e não 5, porque o inverso do 5 é 1; a pessoa 3 respondeu só 2 de 5 itens (40%) e fica sem escore.</p>

<div class="atencao"><p><b>Pegadinha:</b> somar sem inverter itens negativos reduz artificialmente a consistência e distorce o escore. E "preencher faltantes com a média" sem critério esconde um problema de coleta (veja Brown, 2015, para métodos mais adequados, como máxima verossimilhança com informação completa).</p></div>

<div class="quiz" data-correta="3">
  <p>Por que usar a média dos itens (em vez da soma) pode ser vantajoso?</p>
  <ol><li>Porque a média é sempre mais confiável que a soma</li><li>Porque elimina a necessidade de inverter itens</li><li>Porque mantém a métrica do item e permite comparar subescalas com número de itens diferente</li></ol>
  <div class="explica">Soma e média são lineares uma da outra (a média é a soma dividida por k), logo têm a mesma confiabilidade. A vantagem da média é interpretativa.</div>
</div>

<div class="sintese"><ul>
<li>Registre por escrito: escores, soma ou média, itens invertidos, regra de faltantes, interpretação.</li>
<li>Pontos de corte só depois de validados.</li>
<li>Soma e média têm a mesma confiabilidade; a média facilita a leitura.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-6',
      titulo: 'Piloto e redução de itens (20 para 10)',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>Você aplicou 20 itens a uma amostra-piloto. Questionários longos cansam, aumentam a desistência e reduzem a qualidade das respostas. É hora de enxugar para uma versão curta, sem perder o construto.</p>

<div class="ideia"><p><b>Ideia central:</b> reduzir itens não é "tirar os piores itens pela estatística". É um processo em que evidência empírica e coerência conceitual precisam <b>convergir</b>: a versão curta deve manter cobertura de todas as dimensões, eliminar redundâncias e preservar qualidade psicométrica.</p></div>

<h3>Amostra e delineamento</h3>
<p>Na oficina de escalas, o mínimo é aplicar a pelo menos 60 pessoas da população-alvo. Para uma análise fatorial estável, porém, amostras maiores (da ordem de 200 ou mais, e mais ainda com muitos itens ou comunalidades baixas) são desejáveis. Quando possível, um subgrupo responde de novo em 2 a 4 semanas para estimar a estabilidade (reteste, capítulo 4). Registre perdas e padrões de não resposta.</p>

<h3>O roteiro de redução</h3>
<ol>
<li><b>Triagem de qualidade dos itens:</b> descartar ou revisar os que têm muita omissão, efeito piso ou teto, relato de dificuldade de compreensão, ou correlação item-total baixa ou negativa.</li>
<li><b>Redundância semântica:</b> itens quase duplicados ou muito correlacionados: manter o mais claro, específico e com melhor desempenho.</li>
<li><b>Estrutura:</b> explorar e testar a dimensionalidade (EFA, depois CFA).</li>
<li><b>Seleção por contribuição psicométrica:</b> cargas fatoriais altas, boa discriminação, e evitar itens que refletem outro construto (ansiedade, prudência).</li>
<li><b>Invariância e viés:</b> checar se os itens funcionam de modo equivalente por sexo, idade e escolaridade; remover ou reformular os que apresentarem funcionamento diferencial sem justificativa conceitual.</li>
</ol>

<h3>Agora em R</h3>
<p>Vamos simular 20 itens (três dimensões correlacionadas; os itens 5 e 12 de valência negativa), aplicados a 200 pessoas. O roteiro simplificado: inverter, calcular a correlação item-resto (<code>r.drop</code>, com a dimensão do item), e manter os melhores itens de cada dimensão (4, 3 e 3), para uma versão de 10 itens equilibrada.</p>
<pre class="r" data-pacotes="psych,GPArotation,MASS">options(mc.cores = 1)
set.seed(2030)
n &lt;- 200
Phi &lt;- matrix(0.5, 3, 3); diag(Phi) &lt;- 1                   # 3 dimensões, correlação 0,5
F &lt;- MASS::mvrnorm(n, rep(0, 3), Phi)
dimensao &lt;- rep(1:3, times = c(7, 7, 6))                   # 7 + 7 + 6 itens
carga &lt;- c(.80,.75,.70,.65,.60,.55,.40,  .80,.75,.70,.60,.55,.50,.35,  .80,.70,.65,.60,.50,.35)
carga[c(5, 12)] &lt;- -carga[c(5, 12)]                        # itens 5 e 12: valência negativa
lat &lt;- sapply(1:20, function(j) carga[j] * F[, dimensao[j]] + sqrt(1 - carga[j]^2) * rnorm(n))
itens &lt;- as.data.frame(apply(lat, 2, function(x) as.integer(cut(x, c(-Inf, -1, -.3, .3, 1, Inf)))))
names(itens) &lt;- paste0("q", 1:20)

itens[, c(5, 12)] &lt;- 6 - itens[, c(5, 12)]                 # 1) inverter itens negativos
a20 &lt;- psych::alpha(itens)$total$raw_alpha

# 2) correlação item-resto dentro da dimensão de cada item
rdrop &lt;- unlist(lapply(1:3, function(d) {
  x &lt;- itens[, dimensao == d]
  setNames(psych::alpha(x)$item.stats$r.drop, names(x))
}))
round(rdrop, 2)

# 3) manter os 4, 3 e 3 melhores itens das dimensões 1, 2 e 3
manter &lt;- unlist(lapply(1:3, function(d) {
  r &lt;- rdrop[dimensao == d]
  names(sort(r, decreasing = TRUE))[1:c(4, 3, 3)[d]]
}))
manter
a10 &lt;- psych::alpha(itens[, manter])$total$raw_alpha
round(c(alfa20 = a20, alfa10 = a10), 2)
round(cor(rowSums(itens), rowSums(itens[, manter])), 2)   # o escore curto reproduz o longo?</pre>
<p>Observe: os itens fracos (por exemplo, q7, q14 e q20, com <code>r.drop</code> de 0,34; 0,39 e 0,29) saem; a versão de 10 itens tem alfa de 0,82 contra 0,87 dos 20 itens (menos itens, menos consistência: efeito esperado, veja Spearman-Brown no capítulo 4) e o escore curto correlaciona 0,96 com o longo.</p>

<div class="atencao"><p><b>Pegadinha:</b> o código escolheu itens só pela estatística. Na prática, confira se os 10 itens finais ainda cobrem as três dimensões <i>com sentido conceitual</i> e se nenhum conteúdo importante desapareceu. Escolher itens e depois avaliar a escala na mesma amostra superestima o desempenho: ideal é confirmar a versão curta em amostra independente.</p></div>

<div class="quiz" data-correta="2">
  <p>Na redução de 20 para 10 itens, qual critério é o mais importante além das cargas fatoriais?</p>
  <ol><li>Manter todos os itens positivos</li><li>Preservar a cobertura de todas as dimensões do construto</li><li>Manter os itens que mais se correlacionam entre si, mesmo que sejam redundantes</li></ol>
  <div class="explica">Itens muito redundantes inflam a consistência sem ampliar o conteúdo; a cobertura equilibrada das dimensões é parte da validade de conteúdo.</div>
</div>

<div class="sintese"><ul>
<li>Reduzir = triagem de itens, redundância, estrutura, seleção por contribuição e checagem de invariância.</li>
<li>A decisão combina estatística e conceito; confirme a versão curta em amostra nova.</li>
<li>Menos itens significam, em geral, menor alfa; verifique se o escore curto reproduz o longo.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-7',
      titulo: 'O roteiro de análise e as estruturas candidatas',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>Agora que você tem dados do piloto, o que analisar, em que ordem? E como saber qual "forma" o construto tem: um fator geral ou três fatores? A resposta é comparar <b>estruturas candidatas</b>.</p>

<h3>Estruturas candidatas</h3>
<p>Para um construto com três dimensões previstas, testam-se, por exemplo, quatro modelos:</p>
<figure class="diagrama">
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:6px;justify-items:center"><svg viewBox="0 0 330 190" width="330" role="img" aria-label="A. Unifatorial"><defs><marker id="m-eA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="142.9" y1="52.5" x2="55" y2="122.1" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="147.5" y1="53.5" x2="85" y2="119.4" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="152.8" y1="54.3" x2="114.5" y2="115" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="158.7" y1="54.8" x2="139.7" y2="115" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="165" y1="55" x2="165" y2="115" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="171.3" y1="54.8" x2="190.3" y2="115" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="177.2" y1="54.3" x2="215.5" y2="115" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="182.5" y1="53.5" x2="245" y2="119.4" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="187.1" y1="52.5" x2="275" y2="122.1" marker-end="url(#m-eA)" style="stroke:currentColor;stroke-width:1.6;"/><ellipse cx="165" cy="35" rx="46" ry="20" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="165" y="40">Covardia</tspan></text><rect x="35" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="45" y="135"></tspan></text><rect x="65" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="75" y="135"></tspan></text><rect x="95" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="105" y="135"></tspan></text><rect x="125" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="135" y="135"></tspan></text><rect x="155" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="165" y="135"></tspan></text><rect x="185" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="195" y="135"></tspan></text><rect x="215" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="225" y="135"></tspan></text><rect x="245" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="255" y="135"></tspan></text><rect x="275" y="115" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="285" y="135"></tspan></text><text x="165" y="182" text-anchor="middle" style="fill:var(--muted);font-size:13px">A. Unifatorial</text></svg><svg viewBox="0 0 330 190" width="330" role="img" aria-label="B. Três fatores correlacionados"><defs><marker id="m-eB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="59.5" y1="67.8" x2="43.6" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="65" y1="68" x2="65" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="70.5" y1="67.8" x2="86.4" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="159.5" y1="67.8" x2="143.6" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="165" y1="68" x2="165" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="170.5" y1="67.8" x2="186.4" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="259.5" y1="67.8" x2="243.6" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="265" y1="68" x2="265" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="270.5" y1="67.8" x2="286.4" y2="120" marker-end="url(#m-eB)" style="stroke:currentColor;stroke-width:1.6;"/><path d="M65 32 Q115 2 165 32" marker-end="url(#m-eB)" marker-start="url(#m-eB)" style="fill:none;stroke:var(--c2);stroke-width:1.6;"/><path d="M165 32 Q215 2 265 32" marker-end="url(#m-eB)" marker-start="url(#m-eB)" style="fill:none;stroke:var(--c2);stroke-width:1.6;"/><path d="M65 68 Q165 96 265 68" marker-end="url(#m-eB)" marker-start="url(#m-eB)" style="fill:none;stroke:var(--c2);stroke-width:1.6;"/><ellipse cx="65" cy="50" rx="40" ry="18" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="65" y="55">Evitação</tspan></text><rect x="29" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="39" y="140"></tspan></text><rect x="55" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="65" y="140"></tspan></text><rect x="81" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="91" y="140"></tspan></text><ellipse cx="165" cy="50" rx="40" ry="18" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="165" y="55">Medo</tspan></text><rect x="129" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="139" y="140"></tspan></text><rect x="155" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="165" y="140"></tspan></text><rect x="181" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="191" y="140"></tspan></text><ellipse cx="265" cy="50" rx="40" ry="18" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="265" y="55">Retirada</tspan></text><rect x="229" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="239" y="140"></tspan></text><rect x="255" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="265" y="140"></tspan></text><rect x="281" y="120" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="291" y="140"></tspan></text><text x="165" y="182" text-anchor="middle" style="fill:var(--muted);font-size:13px">B. Três fatores correlacionados</text></svg><svg viewBox="0 0 330 190" width="330" role="img" aria-label="C. Segunda ordem"><defs><marker id="m-eC" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="141.6" y1="35.6" x2="87.7" y2="66.8" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="59" y1="95.8" x2="44.7" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="65" y1="96" x2="65" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="71" y1="95.8" x2="85.3" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="165" y1="38" x2="165" y2="64" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="159" y1="95.8" x2="144.7" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="165" y1="96" x2="165" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="171" y1="95.8" x2="185.3" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="188.4" y1="35.6" x2="242.3" y2="66.8" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="259" y1="95.8" x2="244.7" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="265" y1="96" x2="265" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="271" y1="95.8" x2="285.3" y2="133" marker-end="url(#m-eC)" style="stroke:currentColor;stroke-width:1.6;"/><ellipse cx="165" cy="22" rx="44" ry="16" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="165" y="27">Covardia</tspan></text><ellipse cx="65" cy="80" rx="40" ry="16" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="65" y="85">Evitação</tspan></text><rect x="29" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="39" y="153"></tspan></text><rect x="55" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="65" y="153"></tspan></text><rect x="81" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="91" y="153"></tspan></text><ellipse cx="165" cy="80" rx="40" ry="16" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="165" y="85">Medo</tspan></text><rect x="129" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="139" y="153"></tspan></text><rect x="155" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="165" y="153"></tspan></text><rect x="181" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="191" y="153"></tspan></text><ellipse cx="265" cy="80" rx="40" ry="16" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="265" y="85">Retirada</tspan></text><rect x="229" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="239" y="153"></tspan></text><rect x="255" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="265" y="153"></tspan></text><rect x="281" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="291" y="153"></tspan></text><text x="165" y="182" text-anchor="middle" style="fill:var(--muted);font-size:13px">C. Segunda ordem</text></svg><svg viewBox="0 0 330 190" width="330" role="img" aria-label="D. Bifatorial"><defs><marker id="m-eD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:currentColor"/></marker></defs><line x1="59.5" y1="92.8" x2="44.6" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="151.1" y1="34.1" x2="49" y2="137.8" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="65" y1="93" x2="65" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="153.8" y1="34.4" x2="75" y2="135.2" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="70.5" y1="92.8" x2="85.4" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="156.5" y1="34.7" x2="99.7" y2="133" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="159.5" y1="92.8" x2="144.6" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="162" y1="35" x2="142" y2="133" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="165" y1="93" x2="165" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="165" y1="35" x2="165" y2="133" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="170.5" y1="92.8" x2="185.4" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="168" y1="35" x2="188" y2="133" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="259.5" y1="92.8" x2="244.6" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="173.5" y1="34.7" x2="230.3" y2="133" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="265" y1="93" x2="265" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="176.2" y1="34.4" x2="255" y2="135.2" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><line x1="270.5" y1="92.8" x2="285.4" y2="133" marker-end="url(#m-eD)" style="stroke:currentColor;stroke-width:1.6;"/><line x1="178.9" y1="34.1" x2="281" y2="137.8" marker-end="url(#m-eD)" style="stroke:var(--c4);stroke-width:1.6;"/><ellipse cx="165" cy="20" rx="40" ry="15" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="165" y="25">Geral</tspan></text><ellipse cx="65" cy="78" rx="38" ry="15" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="65" y="83">Evitação</tspan></text><rect x="29" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="39" y="153"></tspan></text><rect x="55" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="65" y="153"></tspan></text><rect x="81" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="91" y="153"></tspan></text><ellipse cx="165" cy="78" rx="38" ry="15" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="165" y="83">Medo</tspan></text><rect x="129" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="139" y="153"></tspan></text><rect x="155" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="165" y="153"></tspan></text><rect x="181" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="191" y="153"></tspan></text><ellipse cx="265" cy="78" rx="38" ry="15" style="fill:var(--card);stroke:var(--c1);stroke-width:2"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;font-weight:700"><tspan x="265" y="83">Retirada</tspan></text><rect x="229" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="239" y="153"></tspan></text><rect x="255" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="265" y="153"></tspan></text><rect x="281" y="133" width="20" height="30" rx="4" style="fill:var(--card);stroke:currentColor;stroke-width:1.6"/><text text-anchor="middle" style="fill:currentColor;font-size:14px;"><tspan x="291" y="153"></tspan></text><text x="165" y="182" text-anchor="middle" style="fill:var(--muted);font-size:13px">D. Bifatorial</text></svg></div>
<figcaption>Quatro estruturas candidatas para o construto covardia (cada quadrado é um item). A: um fator geral. B: três fatores correlacionados. C: segunda ordem (o fator geral causa os três fatores). D: bifatorial (fator geral e três específicos, não correlacionados).</figcaption>
</figure>
<ul>
<li><b>A, unifatorial:</b> uma tendência geral explica todos os itens.</li>
<li><b>B, primeira ordem:</b> três fatores específicos correlacionados.</li>
<li><b>C, segunda ordem:</b> um fator geral causa os três fatores, que por sua vez causam os itens.</li>
<li><b>D, bifatorial:</b> cada item recebe carga de um fator geral e de um específico; todos os fatores são não correlacionados.</li>
</ul>
<p>A <b>EFA</b> (indutiva) explora a estrutura; a <b>CFA</b> (dedutiva) testa estruturas definidas a priori, como as acima (capítulo 6; Salamon et al., 2021, comparam estas representações para o engajamento no trabalho).</p>

<h3>Dez critérios para julgar a escala</h3>
<table>
<tr><th>Critério</th><th>O que se busca</th></tr>
<tr><td>Cobertura do construto</td><td>Todas as dimensões representadas de forma equilibrada, sem confundir com prudência ou ansiedade geral</td></tr>
<tr><td>Conteúdo e validade aparente</td><td>Itens comportamentais, claros e específicos, sem moralismo</td></tr>
<tr><td>Confiabilidade</td><td>Consistência interna e estabilidade temporal altas; nenhuma correlação item-total negativa</td></tr>
<tr><td>Estrutura</td><td>Estrutura fatorial estável, replicável e coerente com a teoria</td></tr>
<tr><td>Validade convergente</td><td>Correlações consistentes com medidas relacionadas, sem redundância excessiva</td></tr>
<tr><td>Validade discriminante</td><td>Correlações bem menores com construtos não equivalentes</td></tr>
<tr><td>Sensibilidade clínica</td><td>Diferencia níveis do traço e detecta mudança ao longo do tempo</td></tr>
<tr><td>Funcionamento dos itens</td><td>Boa variabilidade, sem piso ou teto, resistente à desejabilidade social</td></tr>
<tr><td>Invariância e viés</td><td>Funcionamento equivalente por sexo, idade, escolaridade</td></tr>
<tr><td>Utilidade prática</td><td>Tempo curto, clareza, escoragem simples</td></tr>
</table>

<h3>Um roteiro sequencial</h3>
<ol>
<li>Descrever itens (capítulo 2); tratar valências e faltantes.</li>
<li>Escolher o tipo de correlação (Pearson ou policórica).</li>
<li>Checar adequação (KMO, Bartlett) e dimensionalidade (análise paralela, EFA; capítulo 5).</li>
<li>Confirmar estruturas candidatas (CFA; capítulo 6) e comparar modelos.</li>
<li>Estimar confiabilidade (alfa, ômega; capítulo 4).</li>
<li>Reunir evidências de validade (seção seguinte).</li>
<li>Verificar invariância entre grupos (capítulo 7).</li>
<li>Reduzir a escala, se necessário, e confirmar em amostra nova.</li>
</ol>

<div class="quiz" data-correta="3">
  <p>Qual estrutura supõe um fator geral que causa os fatores específicos, que por sua vez causam os itens?</p>
  <ol><li>Bifatorial</li><li>Primeira ordem com fatores correlacionados</li><li>Segunda ordem</li></ol>
  <div class="explica">No bifatorial o fator geral age <i>diretamente</i> sobre os itens, em paralelo aos específicos. Na segunda ordem a influência do geral passa pelos fatores específicos.</div>
</div>

<div class="sintese"><ul>
<li>Compare estruturas candidatas: unifatorial, primeira ordem, segunda ordem, bifatorial.</li>
<li>Dez critérios resumem a qualidade: cobertura, conteúdo, confiabilidade, estrutura, convergente, discriminante, sensibilidade, itens, invariância, utilidade.</li>
<li>Roteiro: descrever, correlacionar, explorar, confirmar, confiabilidade, validade, invariância, reduzir.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-8',
      titulo: 'Fontes de evidência de validade',
      fonte: 'https://rpubs.com/josiqueira/1408975',
      html: String.raw`
<p>"Esta escala é válida?" Essa pergunta está mal formulada. Validade não é uma etiqueta que a escala carrega para sempre: é o grau em que <b>evidências e teoria sustentam a interpretação dos escores para um uso específico</b> (Standards for Educational and Psychological Testing, AERA/APA/NCME, 2014).</p>

<div class="ideia"><p><b>Ideia central:</b> não existem "três tipos de validade". Existe <b>um</b> conceito (validade) sustentado por várias <b>fontes de evidência</b>. Validar é um processo contínuo: a pergunta é se a medida se comporta como a teoria diz que ela deveria se comportar (Cronbach e Meehl, 1955).</p></div>

<table>
<tr><th>Fonte de evidência (Standards)</th><th>Pergunta</th><th>Como obter (exemplos)</th></tr>
<tr><td><b>Conteúdo</b></td><td>Os itens cobrem o construto de forma representativa?</td><td>Definição operacional, juízes (I-CVI), validade aparente</td></tr>
<tr><td><b>Processos de resposta</b></td><td>As pessoas interpretam e respondem como se supõe?</td><td>Análise semântica, entrevistas cognitivas</td></tr>
<tr><td><b>Estrutura interna</b></td><td>Os itens se agrupam como a teoria prevê?</td><td>EFA, CFA, invariância entre grupos, confiabilidade</td></tr>
<tr><td><b>Relação com outras variáveis</b></td><td>Os escores se relacionam como previsto com outras medidas?</td><td>Convergente, discriminante, concorrente e preditiva (critério), grupos conhecidos</td></tr>
<tr><td><b>Consequências do uso</b></td><td>Os usos e decisões baseados no escore são adequados e justos?</td><td>Análise de impacto, equidade entre grupos</td></tr>
</table>

<h3>Os termos que você verá nos artigos</h3>
<ul>
<li><b>Validade aparente (<i>face</i>):</b> o teste "parece" medir o que deve, na percepção dos respondentes. É a mais fraca; não substitui as demais.</li>
<li><b>Validade de conteúdo:</b> grau em que a medida representa todas as facetas do construto. Uma escala de depressão que só avalie o afeto e ignore o comportamento carece dela.</li>
<li><b>Validade concorrente:</b> boa correlação com uma medida já validada, aplicada na mesma época.</li>
<li><b>Validade convergente × discriminante:</b> a escala deve correlacionar-se <i>mais</i> com medidas do mesmo construto ou de construtos próximos, e <i>menos</i> com construtos distintos (Campbell e Fiske, 1959).</li>
<li><b>Validade de construto:</b> a adequação das inferências feitas a partir dos escores, o "guarda-chuva" que reúne todas as evidências acima.</li>
</ul>

<div class="exemplo"><h4>Convergente e discriminante na covardia</h4>
<p>Esperamos correlação alta com ansiedade social (conteúdo próximo), moderada-baixa com prudência (cautela racional não é covardia). Se a covardia correlacionasse 0,90 com ansiedade, a escala seria redundante; se correlacionasse 0,00, o construto seria suspeito.</p></div>

<h3>Agora em R</h3>
<p>Simulamos 250 pessoas com escores de covardia, ansiedade (convergente, relação verdadeira 0,6) e prudência (discriminante, relação verdadeira 0,15), e olhamos as correlações com intervalo de confiança.</p>
<pre class="r">set.seed(12)
n &lt;- 250
covardia  &lt;- rnorm(n)
ansiedade &lt;- 0.60 * covardia + sqrt(1 - 0.60^2) * rnorm(n)
prudencia &lt;- 0.15 * covardia + sqrt(1 - 0.15^2) * rnorm(n)
m &lt;- cbind(covardia, ansiedade, prudencia)
round(cor(m), 2)
round(cor.test(covardia, ansiedade)$conf.int, 2)   # IC 95% da correlação convergente
round(cor.test(covardia, prudencia)$conf.int, 2)   # IC 95% da correlação discriminante</pre>
<p>Observe: com ansiedade a correlação é 0,52 (IC 95%: 0,42 a 0,60), e com prudência 0,22 (IC: 0,10 a 0,34). O padrão é o esperado (convergente maior que discriminante), mas note que a correlação com prudência não é zero: validade discriminante é questão de <i>magnitude relativa e teoria</i>, não de zero absoluto.</p>

<div class="atencao"><p><b>Pegadinha:</b> evidência de validade vale para a <b>interpretação dos escores</b> na população e uso estudados. Uma escala validada em universitários não vem "pré-validada" para idosos ou para uso clínico.</p></div>

<div class="quiz" data-correta="1">
  <p>Qual evidência de validade responde "os itens se agrupam como a teoria prevê"?</p>
  <ol><li>Estrutura interna</li><li>Consequências do uso</li><li>Validade aparente</li></ol>
  <div class="explica">A estrutura interna é investigada com EFA, CFA e invariância. A aparente é impressão superficial, e consequências tratam do impacto do uso do escore.</div>
</div>

<div class="sintese"><ul>
<li>Validade: um conceito, muitas fontes de evidência (conteúdo, processos de resposta, estrutura interna, relações com outras variáveis, consequências).</li>
<li>Convergente: correlação alta com medidas afins. Discriminante: correlação menor com medidas distintas.</li>
<li>Validar é contínuo e vale para uma interpretação e um uso específicos.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-9',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Classifique: (a) escala de 3 itens aplicada em todos os atendimentos de uma unidade básica para encaminhar suspeitos de depressão; (b) entrevista estruturada com critérios do DSM conduzida por psiquiatra. Qual prioriza sensibilidade e qual, especificidade?</p>
  <details><summary>Dica</summary><p>Pense no custo de perder um caso versus o custo de um falso alarme.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) é triagem: prioriza sensibilidade. (b) é diagnóstico: prioriza especificidade.</p><p><b>Resposta:</b> (a) sensibilidade; (b) especificidade.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Escreva uma definição constitutiva e três comportamentos da definição operacional para o construto "procrastinação".</p>
  <details><summary>Dica</summary><p>A constitutiva diz o que é; a operacional diz o que se observa.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Constitutiva (uma possibilidade): adiar voluntariamente, sem justificativa, uma tarefa que se pretende realizar, apesar de prever prejuízo pelo atraso. Operacionais: (1) começar trabalhos apenas perto do prazo; (2) trocar a tarefa importante por atividades secundárias; (3) subestimar o tempo que a tarefa levará e atrasar a entrega.</p><p><b>Resposta:</b> resposta aberta; vale desde que a constitutiva seja conceitual e as operacionais, observáveis.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Diga o que está errado em cada item e reescreva: (a) "Sempre fico ansioso e nunca consigo relaxar"; (b) "Não discordo que evito, às vezes, não participar de reuniões"; (c) "Possuo propensão a manifestações de inquietude psicomotora".</p>
  <details><summary>Dica</summary><p>Uma ideia por item, sem absolutos, sem dupla negação, linguagem simples.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(a) Duas ideias e dois absolutos: "Costumo ficar ansioso" e, em outro item, "Tenho dificuldade de relaxar". (b) Dupla negação e vagueza: "Costumo evitar participar de reuniões". (c) Jargão: "Tenho dificuldade de ficar parado".</p><p><b>Resposta:</b> (a) item duplo com absolutos; (b) dupla negação; (c) linguagem inacessível.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Sete juízes avaliaram 5 itens (nota 1 a 4). Contagem de juízes com nota 3 ou 4: item A = 7, B = 6, C = 5, D = 7, E = 4. Calcule os I-CVI e o S-CVI/Ave, e diga quais itens ficam abaixo de 0,78.</p>
  <details><summary>Dica</summary><p>I-CVI = contagem/7.</p></details>
  <details class="solucao"><summary>Solução</summary><p>I-CVI: A = 1,00; B = 6/7 = 0,86; C = 5/7 = 0,71; D = 1,00; E = 4/7 = 0,57. S-CVI/Ave = (1 + 0,86 + 0,71 + 1 + 0,57)/5 = 4,14/5 = 0,83. Abaixo de 0,78: C e E.</p><p><b>Resposta:</b> S-CVI/Ave = 0,83; revisar C e E.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> Uma subescala de 6 itens (1 a 5) tem o item 3 negativo. Uma pessoa respondeu: 4, 2, 2, 5, 4, 3. Calcule o escore médio da subescala.</p>
  <details><summary>Dica</summary><p>Inverta o item 3 antes de calcular a média.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Item 3 invertido: \( 6-2=4 \). Itens: 4, 2, 4, 5, 4, 3, soma 22, média \( 22/6\approx3{,}67 \).</p><p><b>Resposta:</b> 3,67.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Um grupo propõe validar sua escala "porque três especialistas disseram que os itens parecem bons". Que fontes de evidência faltam? Cite pelo menos três.</p>
  <details><summary>Dica</summary><p>Veja a tabela de fontes de evidência.</p></details>
  <details class="solucao"><summary>Solução</summary><p>O parecer dos especialistas é só validade aparente/de conteúdo (e com número pequeno de juízes). Faltam: estrutura interna (EFA/CFA), confiabilidade, relação com outras variáveis (convergente, discriminante), análise semântica com o público-alvo (processos de resposta) e, se aplicável, consequências do uso.</p><p><b>Resposta:</b> estrutura interna, relações com outras variáveis, processos de resposta e confiabilidade.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>7.</b> Num piloto, a correlação item-total do item 9 é -0,10. Cite duas causas plausíveis e o que você faria em cada caso.</p>
  <details><summary>Dica</summary><p>Pense em codificação e em conteúdo.</p></details>
  <details class="solucao"><summary>Solução</summary><p>(1) O item é negativo e não foi invertido: inverter e recalcular. (2) O item mede outra coisa ou está mal redigido (ambíguo): revisar ou excluir. Antes de tudo, checar erro de digitação ou de codificação.</p><p><b>Resposta:</b> item negativo não invertido, ou item com conteúdo inadequado.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>8. (R)</b> Para uma matriz de notas de 5 juízes (notas 1 a 4) a 4 itens, calcule o I-CVI. Use <code>matrix(c(4,3,4,2, 4,4,3,1, 3,4,4,2, 4,3,2,2, 4,4,4,1), nrow = 4)</code> (linhas = itens).</p>
  <details><summary>Dica</summary><p><code>rowMeans(m &gt;= 3)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>A matriz é preenchida por colunas (cada grupo de 4 números é um juiz). Para cada linha (item) contamos a proporção de notas 3 ou 4.</p>
<pre class="r">m &lt;- matrix(c(4,3,4,2, 4,4,3,1, 3,4,4,2, 4,3,2,2, 4,4,4,1), nrow = 4)
icvi &lt;- rowMeans(m &gt;= 3)
round(icvi, 2)
round(mean(icvi), 2)</pre><p><b>Resposta:</b> I-CVI = 1,00; 1,00; 0,80; 0,00 e S-CVI/Ave = 0,70 (o item 4 não recebeu nota 3 ou 4 de nenhum juiz).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9. (R)</b> Simule 300 pessoas com construto A e duas medidas: B (mesmo construto, relação 0,7) e C (construto diferente, relação 0,1). Mostre as correlações e interprete segundo a lógica convergente/discriminante (<code>set.seed(9)</code>).</p>
  <details><summary>Dica</summary><p>Gere B e C como combinações de A com ruído padronizado.</p></details>
  <details class="solucao"><summary>Solução</summary><p>B = 0,7·A + ruído e C = 0,1·A + ruído (variâncias completadas até 1). A correlação A-B deve ser alta e A-C, próxima de zero, o que é o padrão desejado.</p>
<pre class="r">set.seed(9)
n &lt;- 300
A &lt;- rnorm(n)
B &lt;- 0.7 * A + sqrt(1 - 0.7^2) * rnorm(n)
C &lt;- 0.1 * A + sqrt(1 - 0.1^2) * rnorm(n)
round(cor(cbind(A, B, C)), 2)</pre><p><b>Resposta:</b> A-B perto de 0,7 (convergente) e A-C perto de 0 (discriminante).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R)</b> Escoragem com faltantes: crie um data frame com 4 itens (1 a 5) para 5 pessoas, com alguns <code>NA</code>, onde o item 2 é negativo. Calcule a média da escala invertendo o item 2, exigindo ao menos 75% de itens respondidos. Mostre quantas pessoas ficam sem escore.</p>
  <details><summary>Dica</summary><p>Use <code>rowSums(!is.na(d))</code> e <code>rowMeans(d, na.rm = TRUE)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary><p>Invertemos a coluna 2, contamos itens respondidos por pessoa, calculamos a média dos respondidos e anulamos o escore de quem respondeu menos de 75% (menos de 3 de 4 itens).</p>
<pre class="r">d &lt;- data.frame(a = c(4, 3, NA, 5, 2), b = c(2, NA, NA, 1, 4), c = c(5, 3, 2, NA, 2), e = c(4, 4, NA, 5, 1))
d$b &lt;- 6 - d$b
resp &lt;- rowSums(!is.na(d))
escore &lt;- rowMeans(d, na.rm = TRUE)
escore[resp / ncol(d) &lt; 0.75] &lt;- NA
data.frame(resp, escore = round(escore, 2))
sum(is.na(escore))</pre><p><b>Resposta:</b> uma pessoa (a terceira, com apenas 1 de 4 itens respondidos) fica sem escore; a pessoa 2 tem 3 de 4 (75%) e entra.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '3-10',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1408458',
      html: String.raw`
<table>
<tr><th>Etapa</th><th>Ponto-chave</th></tr>
<tr><td>Finalidade</td><td>Nomotético × idiográfico; traço × estado; triagem (sensibilidade) × diagnóstico (especificidade)</td></tr>
<tr><td>Construto</td><td>Definição constitutiva (conceito) e operacional (observável); ≥ 3 dimensões; o que o construto não é</td></tr>
<tr><td>População</td><td>Inclusão define; exclusão refina; TCLE é requisito ético</td></tr>
<tr><td>Escalas similares</td><td>Situar, delimitar fronteiras, planejar convergente e discriminante</td></tr>
<tr><td>Itens</td><td>Uma ideia, concreto, simples, sem absolutos; Likert 5 pontos; cobertura equilibrada</td></tr>
<tr><td>Juízes</td><td>I-CVI = proporção de notas 3 ou 4; ≥ 0,78 (6+ juízes); S-CVI/Ave ≥ 0,90</td></tr>
<tr><td>Escoragem</td><td>Invertidos, soma ou média, regra de faltantes, interpretação</td></tr>
<tr><td>Redução</td><td>Triagem, redundância, estrutura, seleção por carga, invariância; confirmar em amostra nova</td></tr>
<tr><td>Estruturas</td><td>Unifatorial, primeira ordem, segunda ordem, bifatorial</td></tr>
<tr><td>Validade</td><td>Conteúdo, processos de resposta, estrutura interna, relações com outras variáveis, consequências</td></tr>
</table>

<h3>Checklist do relatório final de uma escala</h3>
<ol>
<li>Definição constitutiva e operacional.</li>
<li>Finalidade da escala e população-alvo.</li>
<li>Escalas similares existentes.</li>
<li>Itens iniciais e formato de resposta.</li>
<li>Modelo conceitual de mensuração.</li>
<li>Proposta de validação e de avaliação da confiabilidade.</li>
<li>Regras de escoragem e de interpretação.</li>
<li>Coleta de dados e análise estatística da escala e dos itens.</li>
</ol>

<table>
<tr><th>Função R</th><th>Uso no capítulo</th></tr>
<tr><td><code>rowMeans(m &gt;= 3)</code></td><td>I-CVI (proporção de juízes com nota 3 ou 4)</td></tr>
<tr><td><code>psych::alpha</code> (<code>r.drop</code>)</td><td>Correlação item-resto, alfa da escala completa e reduzida</td></tr>
<tr><td><code>rowMeans(..., na.rm = TRUE)</code></td><td>Escore com regra de faltantes</td></tr>
<tr><td><code>cor.test</code></td><td>Correlação e IC para validade convergente e discriminante</td></tr>
</table>

<div class="sintese"><ul>
<li>Escala boa nasce de boa definição, bons itens e validação planejada desde o início.</li>
<li>Validade é um processo contínuo, com várias fontes de evidência.</li>
<li>Próximo capítulo: <a href="#/psicometria/4/4-1">confiabilidade</a>.</li>
</ul></div>

<p><b>Referências do capítulo:</b> AERA, APA e NCME (2014) <i>Standards for Educational and Psychological Testing</i>; Cronbach e Meehl (1955) <i>Psychological Bulletin</i>, 52; Campbell e Fiske (1959) <i>Psychological Bulletin</i>, 56; Tavares (2003) <i>Psico-USF</i>, 8(2); Fioravanti-Bastos et al. (2011) <i>Psicologia: Reflexão e Crítica</i>, 24(3); Lynn (1986) <i>Nursing Research</i>, 35; Polit e Beck (2006) <i>Research in Nursing and Health</i>, 29; Alexandre e Coluci (2011) <i>Ciência e Saúde Coletiva</i>, 16; Pasquali (2007) <i>Psicologia: Teoria e Prática</i>, 23; Salamon et al. (2021) <i>Frontiers in Psychology</i>, 12; Siqueira (2003) <i>Introdução à gestão de risco</i>; Franzen (2000) <i>Reliability and Validity in Neuropsychological Assessment</i>.</p>
`,
    },
  ],
});
