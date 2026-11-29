registrarCapitulo('evolucao-social', {
  n: 2,
  titulo: 'O laboratório do teórico: seleção natural',
  objetivos: [
    'Explicar por que o curso usa tanta álgebra e por que os modelos devem ser parcimoniosos',
    'Montar o modelo de seleção por viabilidade (premissas, variável de estado, recorrência) e derivar \\( \\Delta p \\) passo a passo',
    'Interpretar \\( \\Delta p \\), achar onde a seleção é mais forte e obter a solução explícita (curva logística)',
    'Distinguir viabilidade de fertilidade e analisar equilíbrio e estabilidade de uma recorrência',
    'Ver que a mesma matemática descreve imitação e seleção dependente da frequência (coexistência)',
  ],
  secoes: [
    // ------------------------------------------------------------------
    {
      id: '2-1',
      titulo: 'Por que tanta álgebra, e por que não apenas simular?',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Um curso sobre comportamento animal que passa semanas manipulando fórmulas parece estranho. Será que não bastaria simular no computador e ler o gráfico? Esta seção responde, e também explica o estilo do curso: modelos enxutos e álgebra feita à mão.</p>

<div class="ideia"><p><b>Ideia central:</b> o livro-texto do curso (McElreath &amp; Boyd, 2007) trata os modelos como o <b>laboratório do teórico</b>: um lugar onde se faz experimentos sobre relações de causa e efeito. A fórmula é o que mostra <i>por que</i> o resultado é o que é, e é isso que se leva para problemas novos.</p></div>

<h3>Por que tanta álgebra?</h3>
<p>Quem só decora fórmulas acha que há "matemática demais". Quem entende de onde a fórmula vem consegue resolver problemas que nunca viu: sabe quais premissas ela carrega, quando deixa de valer e como modificá-la. Por isso, neste curso, <b>cada passo da derivação aparece</b>, e você deve refazê-lo com lápis e papel. Muitos modelos têm mais de um século e continuam sendo a base para entender os modelos modernos, do mesmo modo que a álgebra e o cálculo são pré-requisito da física de Newton.</p>
<p>Há um segundo motivo, prático: boa parte da literatura de biologia evolutiva e de comportamento é escrita em linguagem matemática. Mesmo uma pesquisa empírica pode ser mal interpretada por quem não entende a teoria que a sustenta.</p>

<h3>A utilidade de modelos parcimoniosos</h3>
<p>Numa história de Lewis Carroll, um cartógrafo conta que seu país foi ficando mais ambicioso: um mapa em escala 1:1, cobrindo o território inteiro, tão grande que os agricultores reclamaram que ele tapava o sol. Resolveram usar o próprio país como mapa, "e funciona quase tão bem". A graça está na moral: um mapa é útil <b>porque</b> é menor e mais simples que o território. Modelos são caricaturas inteligentes: mostram alguns traços e omitem outros de propósito.</p>

<div class="viz" data-viz="funcao" data-params='{"expr":"x*exp(1-x)","x":[0,6],"y":[0,1.2],"xl":"detalhe do mapa (do esquemático ao 1:1)","yl":"utilidade","titulo":"Esquema: a utilidade de um mapa não cresce sempre com o detalhe"}'></div>

<h3>Por que não apenas simular?</h3>
<p>O livro-texto não usa simulações. Neste curso, porém, vamos integrar simulação e matemática, porque cada uma enxerga uma coisa:</p>
<table>
<tr><th>Matemática (analítica)</th><th>Simulação por agentes</th></tr>
<tr><td>Trabalha com valores médios da população</td><td>Modela indivíduos e mostra a dinâmica, com acaso</td></tr>
<tr><td>Explicita a relação entre variáveis dependentes e independentes</td><td>Não dá a fórmula, mas permite relaxar premissas (população finita, espaço)</td></tr>
<tr><td>Dá provas e previsões que podem contrariar a intuição</td><td>Serve para checar se a conclusão sobrevive a um mundo mais realista</td></tr>
</table>
<p>Há ainda uma terceira ferramenta, os <b>gráficos binários e ternários</b> (capítulo 3), que ajudam a ver pontos de equilíbrio entre duas ou três estratégias; uma vez identificados, voltamos à álgebra para explorá-los.</p>

<div class="atencao"><p><b>Pegadinha:</b> "parcimonioso" não é "simplório". É escolher conscientemente o que entra. Se a sua pergunta é sobre uma proporção de variantes, não precisa modelar a posição de cada indivíduo.</p></div>

<div class="quiz" data-correta="2">
  <p>Qual a principal vantagem da fórmula analítica sobre uma simulação?</p>
  <ol><li>Ela é sempre mais realista</li><li>Ela mostra explicitamente como o resultado depende de cada parâmetro e quais premissas o sustentam</li><li>Ela dispensa a comparação com dados</li></ol>
  <div class="explica">A fórmula deixa a lógica à vista (por exemplo, "quanto maior \( c \), menor \( p^* \)"). Simulações dão casos particulares; para cada novo valor dos parâmetros é preciso rodar de novo.</div>
</div>

<div class="sintese"><ul>
<li>A álgebra mostra de onde vêm as fórmulas e permite aplicá-las a problemas novos; por isso refazemos cada derivação.</li>
<li>Modelos parcimoniosos são como mapas: úteis porque omitem. O de escala 1:1 não serve.</li>
<li>Matemática (médias, relações explícitas) e simulação (indivíduos, dinâmica) se complementam; gráficos binários e ternários ajudam a localizar equilíbrios.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-2',
      titulo: 'A estrutura da teoria evolutiva',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Darwin sabia que as características de plantas e animais variam. Como é que variações minúsculas, de geração em geração, explicariam a diversidade imensa da vida? A resposta tem uma raiz inesperada, que vem da geologia.</p>

<div class="ideia"><p><b>Ideia central:</b> mudanças pequenas, acompanhadas em intervalos curtos, somam-se em efeitos grandes no longo prazo. Todos os modelos do curso estão construídos sobre essa ideia.</p></div>

<h3>O uniformitarismo</h3>
<p>O geólogo Charles Lyell defendia que as transformações da Terra não vêm de catástrofes súbitas, e sim do efeito cumulativo de processos que ainda hoje acontecem, com a mesma intensidade: erosão, sedimentação, vulcões. Darwin aplicou a ideia às populações: se as características de um organismo afetam quais variantes prosperam e quais desaparecem, então basta acompanhar essas pequenas mudanças <i>a cada geração</i> para explicar as grandes.</p>

<h3>Indivíduo ou sociedade?</h3>
<p>Em muitas ciências sociais há uma disputa clássica: o indivíduo é produto da sociedade, ou a sociedade é produto dos indivíduos? Os modelos de dinâmica populacional e de teoria dos jogos evolutiva permitem dizer as duas coisas ao mesmo tempo: o comportamento de cada indivíduo depende da composição da população, e a composição da população muda pelo sucesso dos indivíduos. Você não precisa escolher entre explicações "atomistas" e "de grupo".</p>

<h3>O que um modelo evolutivo precisa ter</h3>
<ol>
<li>Uma <b>descrição da população</b>: o número de indivíduos e a proporção de cada variante.</li>
<li>Ao menos <b>duas variantes hereditárias</b> (podem ser genótipos).</li>
<li>Um <b>ciclo vital</b>: a sequência de eventos que afeta a sobrevivência até a idade reprodutiva e a multiplicação de cada variante.</li>
</ol>
<p>Neste curso, quase tudo será <b>seleção por viabilidade</b>: as mudanças resultam de diferenças na probabilidade de sobreviver até a idade adulta (reprodutiva). O ciclo é:</p>

<figure class="diagrama">
<svg viewBox="0 0 560 150" width="560" style="max-width:100%">
  <rect x="10" y="40" width="120" height="60" rx="8" style="fill:none;stroke:var(--c1);stroke-width:2"/>
  <text x="70" y="62" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Zigotos (t)</text>
  <text x="70" y="80" text-anchor="middle" style="fill:var(--muted);font-size:11px">n zigotos</text>
  <text x="70" y="94" text-anchor="middle" style="fill:var(--muted);font-size:11px">fração p de A</text>
  <rect x="215" y="40" width="130" height="60" rx="8" style="fill:none;stroke:var(--c2);stroke-width:2"/>
  <text x="280" y="62" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Adultos (t)</text>
  <text x="280" y="80" text-anchor="middle" style="fill:var(--muted);font-size:11px">n p V(A) de A</text>
  <text x="280" y="94" text-anchor="middle" style="fill:var(--muted);font-size:11px">n(1-p) V(B) de B</text>
  <rect x="430" y="40" width="120" height="60" rx="8" style="fill:none;stroke:var(--c3);stroke-width:2"/>
  <text x="490" y="62" text-anchor="middle" style="fill:currentColor;font-size:13px;font-weight:700">Zigotos (t+1)</text>
  <text x="490" y="80" text-anchor="middle" style="fill:var(--muted);font-size:11px">fração p&#8242; de A</text>
  <path d="M132 70 H213 M347 70 H428" style="fill:none;stroke:currentColor;stroke-width:1.6"/>
  <path d="M207 65 L213 70 L207 75 M422 65 L428 70 L422 75" style="fill:none;stroke:currentColor;stroke-width:1.6"/>
  <text x="172" y="60" text-anchor="middle" style="fill:var(--c2);font-size:12px;font-weight:700">V(A), V(B)</text>
  <text x="172" y="88" text-anchor="middle" style="fill:var(--muted);font-size:11px">sobrevivência</text>
  <text x="388" y="60" text-anchor="middle" style="fill:var(--c3);font-size:12px;font-weight:700">z</text>
  <text x="388" y="88" text-anchor="middle" style="fill:var(--muted);font-size:11px">reprodução</text>
</svg>
<figcaption>Ciclo vital do modelo de seleção por viabilidade. A seleção acontece na passagem de zigoto a adulto.</figcaption>
</figure>

<div class="quiz" data-correta="3">
  <p>O que significa dizer que o modelo é de "seleção por viabilidade"?</p>
  <ol><li>Que a seleção atua sobre o número de filhotes por adulto</li><li>Que só importa a mutação</li><li>Que variantes diferem na probabilidade de sobreviver até a idade reprodutiva</li></ol>
  <div class="explica">Viabilidade é a probabilidade de um zigoto chegar adulto. Em modelos mais completos (seção 2-9) a fertilidade também varia.</div>
</div>

<div class="sintese"><ul>
<li>Uniformitarismo: pequenas mudanças somadas ao longo do tempo explicam grandes transformações.</li>
<li>Modelos de populações unem os níveis individual e coletivo.</li>
<li>Um modelo evolutivo precisa de uma população descrita, variantes hereditárias e um ciclo vital.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-3',
      titulo: 'O modelo de seleção por viabilidade: premissas e variável de estado',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Vamos construir o primeiro modelo do curso. Antes de qualquer equação, é preciso dizer exatamente o que estamos supondo. Isso não é formalidade: cada premissa é um "botão" que, mais tarde, podemos soltar para ver o que muda.</p>

<h3>Premissas</h3>
<ul>
<li>População <b>grande</b>, de \( n \) organismos <b>haploides</b> (uma cópia de cada gene) e de <b>reprodução assexuada</b>: o genótipo coincide com o fenótipo e os filhos são cópias dos pais.</li>
<li>Há apenas <b>duas variantes</b>, A e B.</li>
<li><b>Gerações discretas e sem sobreposição</b>: todos nascem ao mesmo tempo e se reproduzem ao mesmo tempo.</li>
<li>Cada adulto produz, em média, o mesmo número \( z \) de zigotos, qualquer que seja a variante.</li>
</ul>
<p>Isto é uma simplificação deliberada. Na natureza, quase nada é haploide e assexuado, mas os resultados que obtermos aqui se generalizam com ajustes.</p>

<h3>Símbolos</h3>
<table>
<tr><th>Símbolo</th><th>Significado</th></tr>
<tr><td>\( n \)</td><td>número total de zigotos no início da geração</td></tr>
<tr><td>\( p \)</td><td>proporção de zigotos A no início da geração; logo \( 1-p \) é a de B</td></tr>
<tr><td>\( V(A),\,V(B) \)</td><td><b>viabilidades</b>: probabilidades de um zigoto A (ou B) chegar à idade adulta</td></tr>
<tr><td>\( z \)</td><td><b>fertilidade</b>: número médio de zigotos produzidos por adulto</td></tr>
<tr><td>\( W(A)=V(A)\,z \)</td><td><b>aptidão</b> (<i>fitness</i>) de A: viabilidade × fertilidade</td></tr>
<tr><td>\( \bar{w} \)</td><td>aptidão (ou viabilidade) média da população</td></tr>
</table>
<p>Assumimos \( V(A)>V(B) \): A é a variante mais provável de sobreviver. Isso nos dá um sinal definido para a mudança (ver seção 2-5).</p>

<h3>A variável de estado</h3>
<p>Uma <b>variável de estado</b> é uma quantidade que descreve completamente o estado do sistema, o suficiente para prever seu futuro. Aqui basta \( p \): ela diz a proporção de A e, por subtração, a de B (\( 1-p \)). Em geral, com \( k \) variantes são necessárias \( k-1 \) variáveis de estado. Com três variantes A, B e C, usaríamos \( p_A \) e \( p_B \), e a de C sairia de \( 1-p_A-p_B \). (Voltaremos a isso no capítulo 3, com os gráficos ternários.)</p>

<div class="exemplo"><h4>Uma geração, em números</h4>
<p>Seja \( n=1000 \), \( p=0{,}2 \), \( V(A)=0{,}8 \) e \( V(B)=0{,}5 \). No início há \( np=200 \) zigotos A e \( n(1-p)=800 \) zigotos B. Sobrevivem em média \( 200\times0{,}8=160 \) A e \( 800\times0{,}5=400 \) B. No total, 560 adultos. A proporção de A <i>entre os adultos</i> é \( 160/560\approx 0{,}286 \). A variante A, que era 20% da população, passou a ser 28,6%: foi favorecida pela seleção.</p></div>

<h3>Agora em R</h3>
<p>O código refaz a conta do exemplo. Observe que a proporção calculada pelos números absolutos e pela fórmula (que vamos deduzir na seção 2-4) é a mesma, 0,2857.</p>

<pre class="r">n <- 1000; p <- 0.2                 # zigotos totais e proporção inicial de A
VA <- 0.8; VB <- 0.5                # viabilidades de A e de B
adultos_A <- n * p * VA             # adultos A esperados
adultos_B <- n * (1 - p) * VB       # adultos B esperados
c(adultos_A, adultos_B, adultos_A + adultos_B)
adultos_A / (adultos_A + adultos_B)         # proporção de A entre os adultos
p * VA / (p * VA + (1 - p) * VB)            # a mesma coisa pela fórmula: n se cancela</pre>
<p>Na primeira linha da saída aparecem 160, 400 e 560; as duas últimas dão 0,2857143.</p>

<div class="quiz" data-correta="1">
  <p>Uma população tem 4 variantes (A, B, C e D). Quantas variáveis de estado são necessárias?</p>
  <ol><li>3</li><li>4</li><li>2</li></ol>
  <div class="explica">Basta conhecer as proporções de 3 delas; a quarta é o que falta para somar 1. Em geral, são \( k-1 \) variáveis para \( k \) variantes.</div>
</div>

<div class="sintese"><ul>
<li>Premissas: população grande, haploide, assexuada; duas variantes; gerações discretas; mesma fertilidade \( z \).</li>
<li>Variável de estado: \( p \), a proporção de A; \( k \) variantes exigem \( k-1 \) variáveis.</li>
<li>Viabilidade \( V \) é a probabilidade de sobreviver até adulto; aptidão \( W=V\,z \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-4',
      titulo: 'A equação de recorrência para p',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Na seção anterior calculamos uma geração com números. Agora fazemos o mesmo com letras, para obter uma regra que vale para qualquer valor de \( p \), \( V(A) \) e \( V(B) \), e que podemos aplicar repetidamente.</p>

<div class="ideia"><p><b>Ideia central:</b> a proporção de A entre os adultos é a de A entre os zigotos <i>multiplicada pela sua viabilidade</i> e <i>renormalizada</i> pelo total de adultos. Os zigotos da geração seguinte herdam essa mesma proporção.</p></div>

<h3>Passo 1: contar os adultos</h3>
<div class="formula">\[ \text{adultos A}=n\,p\,V(A),\qquad \text{adultos B}=n\,(1-p)\,V(B) \]</div>

<h3>Passo 2: a proporção de A entre os adultos</h3>
<p>Chamamos de \( p' \) a proporção de A entre os adultos da geração atual:</p>
<div class="formula">\[ p'=\frac{n\,p\,V(A)}{n\,p\,V(A)+n\,(1-p)\,V(B)}=\frac{p\,V(A)}{p\,V(A)+(1-p)\,V(B)} \]</div>
<p>O \( n \) se cancela: só importam as proporções. Note que o denominador é a viabilidade média \( \bar{w}=pV(A)+(1-p)V(B) \), então \( p'=pV(A)/\bar{w} \).</p>

<h3>Passo 3: os filhos herdam a proporção</h3>
<p>Seja \( p'' \) a proporção de zigotos A no começo da geração seguinte. Cada adulto, A ou B, gera \( z \) zigotos. Logo</p>
<div class="formula">\[ p''=\frac{(\text{adultos A})\,z}{(\text{adultos A})\,z+(\text{adultos B})\,z}=\frac{p\,V(A)}{p\,V(A)+(1-p)\,V(B)}=p' \]</div>
<p>O fator \( z \) cancelou porque as duas variantes se reproduzem à mesma taxa. Esta é uma propriedade da <b>dinâmica do replicador</b>: a composição da geração seguinte é a composição dos adultos. (Quando \( z(A)\neq z(B) \), a coisa muda; ver seção 2-9.)</p>

<h3>A recorrência</h3>
<p>Escrevendo \( p_t \) para a proporção de A no início da geração \( t \):</p>
<div class="formula">\[ p_{t+1}=\frac{p_t\,V(A)}{p_t\,V(A)+(1-p_t)\,V(B)} \]</div>
<p>Uma <b>equação de recorrência</b> (ou equação de diferenças finitas) dá o valor de amanhã em função do de hoje. A partir de \( p_0 \), basta aplicá-la \( t \) vezes.</p>

<h3>A mesma coisa pela razão das viabilidades</h3>
<p>Dividindo numerador e denominador por \( p\,V(A) \):</p>
<div class="formula">\[ p'=\frac{1}{1+\dfrac{1-p}{p}\cdot\dfrac{V(B)}{V(A)}} \]</div>
<p>Esta forma mostra que a mudança só depende da <b>razão</b> \( V(B)/V(A) \) e das <i>chances</i> (<i>odds</i>) \( (1-p)/p \). Multiplicar as duas viabilidades pela mesma constante não muda nada. Isso será importante mais adiante.</p>

<p>Mexa nos parâmetros. Veja como \( p_t \) cresce devagar no começo, acelera e satura em 1:</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"p*VA/(p*VA+(1-p)*VB)"},"params":{"VA":[0.1,1,0.01,0.8],"VB":[0.1,1,0.01,0.5]},"inicial":{"p":[0.001,0.99,0.001,0.01]},"discreto":true,"t":[0,40],"y":[0,1],"rotulos":{"p":"p_t (proporção de A)"},"titulo":"Seleção por viabilidade: a recorrência de p"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> se você baixar \( V(A) \) abaixo de \( V(B) \), \( p_t \) cai a zero. A fórmula vale para qualquer valor; a premissa \( V(A)>V(B) \) só diz que estamos olhando o caso em que A vence.</p></div>

<h3>Agora em R</h3>
<p>Implementamos a recorrência num laço. Observe o vetor impresso: com \( p_0=0{,}01 \), \( V(A)=0{,}8 \) e \( V(B)=0{,}5 \), a proporção passa de 1% a 52,6% em 10 gerações e a 92% em 15.</p>

<pre class="r">recorrencia <- function(p0, VA, VB, geracoes) {
  p <- numeric(geracoes + 1)            # guarda p_0, p_1, ..., p_geracoes
  p[1] <- p0
  for (t in 1:geracoes) {
    p[t + 1] <- p[t] * VA / (p[t] * VA + (1 - p[t]) * VB)   # a recorrência
  }
  p
}
p <- recorrencia(p0 = 0.01, VA = 0.8, VB = 0.5, geracoes = 30)
plot(0:30, p, type = "b", pch = 16, xlab = "geração t", ylab = "p_t")
round(p[1:16], 4)                       # p_0 até p_15
which(p >= 0.5)[1] - 1                  # primeira geração com p >= 0,5</pre>

<div class="quiz" data-correta="2">
  <p>Por que o fator \( z \) (zigotos por adulto) desaparece da equação de \( p_{t+1} \)?</p>
  <ol><li>Porque \( z \) é sempre igual a 1</li><li>Porque as duas variantes têm a mesma fertilidade, então \( z \) aparece igual no numerador e no denominador e se cancela</li><li>Porque \( z \) não afeta a evolução em nenhum modelo</li></ol>
  <div class="explica">Só o cancelamento por igualdade justifica a retirada. Se \( z(A)\neq z(B) \), ele passa a importar (seção 2-9).</div>
</div>

<div class="sintese"><ul>
<li>\( p_{t+1}=\dfrac{p_t V(A)}{p_t V(A)+(1-p_t)V(B)} \): proporção de A entre adultos, que vira a proporção de zigotos.</li>
<li>\( n \) e \( z \) se cancelam (com mesma fertilidade); só contam proporções e a razão das viabilidades.</li>
<li>Equação de recorrência: valor de amanhã em função do de hoje, aplicada repetidamente.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-5',
      titulo: 'Derivando Δp passo a passo',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Queremos saber <i>quanto</i> a proporção de A muda em uma geração. Essa mudança, \( \Delta p \), é a medida da <b>força da seleção natural</b>. Vamos deduzi-la devagar, com todos os passos à vista, porque a mesma manipulação será usada em quase todo o curso.</p>

<div class="ideia"><p><b>Ideia central:</b> \( \Delta p \) é a diferença entre a proporção depois e antes da seleção. Fatorando, ela se separa em dois pedaços interpretáveis: <b>variância</b> da variante × <b>vantagem relativa</b> de A.</p></div>

<h3>Ponto de partida</h3>
<div class="formula">\[ \Delta p=p'-p=\frac{p\,V(A)}{\bar{w}}-p,\qquad \bar{w}=p\,V(A)+(1-p)\,V(B) \]</div>

<h3>A derivação</h3>
<p><b>Passo 1.</b> Coloque tudo sobre o mesmo denominador \( \bar{w} \):</p>
<div class="formula">\[ \Delta p=\frac{p\,V(A)-p\,\bar{w}}{\bar{w}} \]</div>
<p><b>Passo 2.</b> Expanda \( p\,\bar{w} \) usando a definição de \( \bar{w} \):</p>
<div class="formula">\[ p\,\bar{w}=p^2V(A)+p(1-p)V(B) \]</div>
<p><b>Passo 3.</b> Substitua no numerador:</p>
<div class="formula">\[ pV(A)-p^2V(A)-p(1-p)V(B) \]</div>
<p><b>Passo 4.</b> Nos dois primeiros termos, coloque \( pV(A) \) em evidência: \( pV(A)-p^2V(A)=pV(A)(1-p) \). O numerador fica</p>
<div class="formula">\[ p(1-p)V(A)-p(1-p)V(B) \]</div>
<p><b>Passo 5.</b> Agora \( p(1-p) \) é fator comum:</p>
<div class="formula">\[ p(1-p)\,\bigl[V(A)-V(B)\bigr] \]</div>
<p><b>Resultado.</b> Juntando com o denominador:</p>
<div class="formula">\[ \boxed{\;\Delta p=p\,(1-p)\;\frac{V(A)-V(B)}{\bar{w}}\;} \]</div>

<div class="exemplo"><h4>Conferindo com números</h4>
<p>Seja \( p=0{,}5 \), \( V(A)=0{,}9 \), \( V(B)=0{,}6 \). Direto: \( \bar{w}=0{,}75 \), \( p'=0{,}45/0{,}75=0{,}6 \), logo \( \Delta p=0{,}1 \). Pela fórmula: \( 0{,}5\cdot0{,}5\cdot0{,}3/0{,}75=0{,}1 \). Os dois caminhos coincidem.</p></div>

<h3>Uma leitura mais curta (para entender, não para calcular)</h3>
<p>Como \( p'=pV(A)/\bar{w} \), vale \( \Delta p=p\,\dfrac{V(A)-\bar{w}}{\bar{w}} \). E a vantagem de A sobre a média é \( V(A)-\bar{w}=(1-p)\bigl[V(A)-V(B)\bigr] \), porque a média mistura \( V(A) \) com peso \( p \) e \( V(B) \) com peso \( 1-p \). É o mesmo resultado, visto de outro ângulo: <i>A cresce na proporção em que é melhor que a média</i>.</p>

<p>O gráfico mostra \( \Delta p \) em função de \( p \). Altere as viabilidades e note que a curva é sempre positiva entre 0 e 1 quando \( V(A)>V(B) \) e se anula nas pontas:</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"x*(1-x)*(VA-VB)/(x*VA+(1-x)*VB)","params":{"VA":[0.1,1,0.01,0.8],"VB":[0.1,1,0.01,0.5]},"x":[0,1],"xl":"p (proporção de A)","yl":"Δp","rotulos":["Δp(p)"],"titulo":"Mudança de p em uma geração"}'></div>

<h3>Agora em R</h3>
<p>Como não temos um programa de álgebra simbólica aqui, conferimos numericamente: calculamos \( \Delta p \) de dois modos (direto e pela fórmula fatorada) numa grade de valores de \( p \) e verificamos que a diferença é do tamanho do erro de arredondamento do computador.</p>

<pre class="r">VA <- 0.8; VB <- 0.5
p <- seq(0, 1, by = 0.01)                          # grade de valores de p
dp_direto <- p * VA / (p * VA + (1 - p) * VB) - p  # p' - p, direto
dp_fatorado <- p * (1 - p) * (VA - VB) / (p * VA + (1 - p) * VB)   # fórmula deduzida
max(abs(dp_direto - dp_fatorado))                  # praticamente zero (arredondamento)
plot(p, dp_fatorado, type = "l", lwd = 2, xlab = "p", ylab = "Delta p")</pre>
<p>A diferença máxima é da ordem de \( 10^{-16} \), ou seja, as duas expressões são a mesma função.</p>

<div class="quiz" data-correta="3">
  <p>Qual dos fatores de \( \Delta p=p(1-p)\dfrac{V(A)-V(B)}{\bar{w}} \) é responsável por fazer \( \Delta p=0 \) quando \( p=0 \) ou \( p=1 \)?</p>
  <ol><li>\( V(A)-V(B) \)</li><li>\( \bar{w} \)</li><li>\( p(1-p) \)</li></ol>
  <div class="explica">Sem variantes diferentes na população (só A ou só B), não há o que selecionar. É \( p(1-p) \) que vale 0 nas pontas.</div>
</div>

<div class="sintese"><ul>
<li>\( \Delta p=p(1-p)\,\dfrac{V(A)-V(B)}{\bar{w}} \), obtido por denominador comum, expansão e fator comum \( p(1-p) \).</li>
<li>Duas partes: \( p(1-p) \) (variância) e \( \dfrac{V(A)-V(B)}{\bar{w}} \) (aptidão diferencial relativa).</li>
<li>Pode (e deve) ser conferida com números, a mão ou no R.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-6',
      titulo: 'O significado de Δp e onde a seleção é mais forte',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Em que momento a seleção natural trabalha mais rápido: quando A é raro, quando A e B estão meio a meio ou quando A já domina? Uma resposta de bolso seria "no meio-a-meio, porque é onde há mais variação". É quase isso, mas não é exato, e entender por quê mostra como funciona a fórmula.</p>

<div class="ideia"><p><b>Ideia central:</b> \( \Delta p \) é o produto de duas forças que puxam em direções opostas à medida que \( p \) cresce: a <b>variância</b> \( p(1-p) \), que é máxima em \( p=0{,}5 \), e a <b>vantagem relativa</b> \( \dfrac{V(A)-V(B)}{\bar{w}} \), que diminui com \( p \) (a média \( \bar{w} \) sobe à medida que A, melhor, se torna comum).</p></div>

<h3>Os dois fatores</h3>
<ul>
<li>\( p(1-p) \) é a <b>variância genotípica</b>: a variância de uma variável de Bernoulli (que vale 1 com probabilidade \( p \) e 0 com \( 1-p \)). É o "estoque" de diferença disponível para a seleção agir. Cai a zero se só há uma variante.</li>
<li>\( \dfrac{V(A)-V(B)}{\bar{w}} \) é a <b>aptidão diferencial relativa</b>: a diferença de viabilidade medida em unidades da viabilidade média. Como \( V(A)>V(B) \), é sempre positiva, então \( \Delta p>0 \): A só pode aumentar.</li>
</ul>
<p><b>Conclusão:</b> quanto maior a variância ou a vantagem relativa, mais forte a seleção.</p>

<h3>Onde está o máximo de Δp</h3>
<p>Escrevemos \( a=V(A) \), \( b=V(B) \) e \( d=a-b>0 \). Como \( \bar{w}=b+d\,p \), a função a maximizar é</p>
<div class="formula">\[ \Delta p(p)=d\cdot g(p),\qquad g(p)=\frac{p(1-p)}{b+d\,p} \]</div>
<p>Derivamos \( g \) com a regra do quociente. O numerador da derivada (o denominador é sempre positivo, então só ele decide o sinal) é</p>
<div class="formula">\[ (1-2p)(b+dp)-p(1-p)\,d=b-2bp-dp^2 \]</div>
<p>(Expandindo: \( b+dp-2bp-2dp^2-dp+dp^2 \); os termos em \( dp \) se cancelam.) Igualar a zero dá uma equação do segundo grau em \( p \):</p>
<div class="formula">\[ d\,p^2+2b\,p-b=0\;\Rightarrow\; p=\frac{-b+\sqrt{b^2+bd}}{d} \]</div>
<p>Como \( b+d=a \), temos \( b^2+bd=b(b+d)=ab \). Racionalizando (multiplicando em cima e embaixo por \( \sqrt a+\sqrt b \), e lembrando \( d=a-b=(\sqrt a-\sqrt b)(\sqrt a+\sqrt b) \)):</p>
<div class="formula">\[ \boxed{\,p_{\max}=\frac{\sqrt{V(B)}}{\sqrt{V(A)}+\sqrt{V(B)}}\,} \]</div>
<p>Como \( V(B)\lt V(A) \), \( p_{\max}<\tfrac12 \). Se \( V(A)\to V(B) \), \( p_{\max}\to\tfrac12 \) (a vantagem relativa vira constante e só a variância conta). Se A é muito melhor que B, \( p_{\max} \) fica próximo de 0: a seleção "corre mais" quando A ainda é raro.</p>

<div class="exemplo"><h4>Um caso com números redondos</h4>
<p>Com \( V(A)=0{,}9 \) e \( V(B)=0{,}4 \): \( \sqrt{0{,}4}/(\sqrt{0{,}9}+\sqrt{0{,}4})=0{,}632/(0{,}949+0{,}632)=0{,}4 \). Nesse ponto, \( \bar{w}=0{,}4\cdot0{,}9+0{,}6\cdot0{,}4=0{,}6 \), e \( \Delta p_{\max}=0{,}24\cdot0{,}5/0{,}6=0{,}2 \): A ganha 20 pontos percentuais numa só geração.</p></div>

<p>Interpretação, como uma disputa entre quantidade e qualidade: com \( p \) alto há muitos A para a seleção aumentar (quantidade), mas o prêmio de ser A é pequeno em relação à média (qualidade diluída). Com \( p \) baixo, o prêmio relativo é grande, mas há poucos A. O melhor compromisso fica abaixo de 0,5, e mais abaixo ainda quanto maior a diferença de qualidade.</p>

<p>Para ver o máximo no gráfico, use o controle \( x_0 \) (tangente): a derivada \( f'(x_0) \) mostrada no texto zera exatamente no pico. Procure o \( x_0 \) em que ela passa de positiva para negativa.</p>
<div class="viz" data-viz="funcao" data-params='{"expr":"x*(1-x)*(VA-VB)/(x*VA+(1-x)*VB)","params":{"VA":[0.1,1,0.01,0.9],"VB":[0.05,1,0.01,0.4]},"x":[0,1],"derivada":0.2,"xl":"p","yl":"Δp","rotulos":["Δp(p)"],"titulo":"Onde a seleção é mais forte (derivada = 0)","info":"Na linha de baixo, procure x0 com f prime = 0"}'></div>

<h3>Agora em R</h3>
<p>Conferimos a fórmula de \( p_{\max} \) contra uma maximização numérica (<code>optimize</code>) para quatro pares de viabilidades. Observe que as colunas <code>p_max_num</code> e <code>p_max_form</code> coincidem em todas as linhas, e que a diferença de qualidade grande (linha 3) desloca o máximo para perto de 0,3.</p>

<pre class="r">pares <- list(c(0.9, 0.4), c(0.9, 0.6), c(0.5, 0.1), c(0.95, 0.9))   # (VA, VB)
resultado <- t(sapply(pares, function(x) {
  VA <- x[1]; VB <- x[2]
  dp <- function(p) p * (1 - p) * (VA - VB) / (p * VA + (1 - p) * VB)   # Delta p
  o <- optimize(dp, c(0, 1), maximum = TRUE)                            # maximização numérica
  c(VA = VA, VB = VB,
    p_max_num  = round(o$maximum, 4),                                   # pelo computador
    p_max_form = round(sqrt(VB) / (sqrt(VA) + sqrt(VB)), 4),            # pela fórmula
    dp_max     = round(o$objective, 4))                                 # valor máximo de Delta p
}))
resultado</pre>

<div class="quiz" data-correta="1">
  <p>Se \( V(A) \) é muito maior que \( V(B) \), onde é o pico da força da seleção?</p>
  <ol><li>Em um \( p \) bem menor que 0,5</li><li>Exatamente em \( p=0{,}5 \)</li><li>Em um \( p \) próximo de 1</li></ol>
  <div class="explica">Pela fórmula \( p_{\max}=\sqrt{V(B)}/(\sqrt{V(A)}+\sqrt{V(B)}) \): quanto maior a diferença de qualidade, mais o pico se desloca para o lado de A raro.</div>
</div>

<div class="sintese"><ul>
<li>\( \Delta p>0 \) quando \( V(A)>V(B) \) e \( 0\lt p<1 \); força = variância × vantagem relativa.</li>
<li>O máximo de \( \Delta p \) não é em \( p=0{,}5 \): \( p_{\max}=\sqrt{V(B)}/(\sqrt{V(A)}+\sqrt{V(B)})<0{,}5 \).</li>
<li>Quanto maior a diferença de qualidade, mais o pico se afasta de 0,5 em direção a A raro.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-7',
      titulo: 'A solução explícita: p_t e a curva logística',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>A recorrência dá \( p_1 \) a partir de \( p_0 \), depois \( p_2 \) a partir de \( p_1 \), e assim por diante. E se você quiser saber \( p_{50} \) sem fazer 50 contas? Para o nosso modelo, existe uma fórmula direta. Chamamos de <b>solução explícita</b> (ou fechada).</p>

<div class="ideia"><p><b>Ideia central:</b> em vez de acompanhar proporções, acompanhe os <b>números</b> de cada variante. Eles crescem geometricamente, e a proporção sai da divisão deles. O resultado é uma curva logística.</p></div>

<h3>Passo 1: o número de zigotos A, geração a geração</h3>
<p>Seja \( n_{A,t} \) o número de zigotos A na geração \( t \). Cada zigoto A sobrevive com probabilidade \( V(A) \) e deixa \( z \) zigotos. Então</p>
<div class="formula">\[ n_{A,t+1}=z\,V(A)\,n_{A,t} \]</div>
<p>Aplicando de novo: \( n_{A,t+2}=zV(A)\cdot zV(A)\,n_{A,t}=(zV(A))^2\,n_{A,t} \). O expoente é o número de gerações decorridas. Generalizando a partir de \( t=0 \):</p>
<div class="formula">\[ n_{A,t}=n_{A,0}\,\bigl(z\,V(A)\bigr)^t,\qquad n_{B,t}=n_{B,0}\,\bigl(z\,V(B)\bigr)^t \]</div>

<h3>Passo 2: a proporção</h3>
<div class="formula">\[ p_t=\frac{n_{A,t}}{n_{A,t}+n_{B,t}}=\frac{n_{A,0}\,V(A)^t}{n_{A,0}\,V(A)^t+n_{B,0}\,V(B)^t} \]</div>
<p>O fator \( z^t \) cancelou. Dividindo tudo por \( n_{A,0}V(A)^t \) e usando \( n_{B,0}/n_{A,0}=(1-p_0)/p_0 \):</p>
<div class="formula">\[ \boxed{\,p_t=\frac{1}{1+\dfrac{1-p_0}{p_0}\left(\dfrac{V(B)}{V(A)}\right)^{t}}\,} \]</div>

<h3>Uma forma que revela tudo: o logaritmo das chances</h3>
<p>Escreva as <b>chances</b> (<i>odds</i>) de A como \( p_t/(1-p_t) \). Da fórmula, \( \dfrac{p_t}{1-p_t}=\dfrac{p_0}{1-p_0}\left(\dfrac{V(A)}{V(B)}\right)^t \). Tomando o logaritmo natural:</p>
<div class="formula">\[ \ln\frac{p_t}{1-p_t}=\ln\frac{p_0}{1-p_0}+t\,\ln\frac{V(A)}{V(B)} \]</div>
<p>Em palavras: <b>a cada geração, o logaritmo das chances de A sobe sempre a mesma quantidade</b>, \( s=\ln\bigl(V(A)/V(B)\bigr) \). A seleção é uma reta no espaço logit. Isso é a essência da curva logística, e explica por que ela tem forma de S: a reta no logit vira S no espaço de proporções.</p>

<h3>A curva logística</h3>
<p>A forma geral da logística é \( f(t)=\dfrac{a}{1+b\,e^{ct}}+d \). Nosso \( p_t \) tem exatamente essa forma:</p>
<table>
<tr><th>Parâmetro</th><th>Valor em \( p_t \)</th><th>Significado</th></tr>
<tr><td>\( a \)</td><td>1</td><td>altura da curva (de 0 a 1)</td></tr>
<tr><td>\( b \)</td><td>\( (1-p_0)/p_0 \)</td><td>quanto "falta" para A começar a decolar</td></tr>
<tr><td>\( c \)</td><td>\( -\ln\bigl(V(A)/V(B)\bigr)=-s \)</td><td>negativo: função crescente</td></tr>
<tr><td>\( d \)</td><td>0</td><td>assíntota inferior</td></tr>
</table>

<h3>O ponto de inflexão</h3>
<p>O ponto de inflexão é onde a curva muda de "acelerando" para "freando". Para a logística, ocorre quando \( p_t=\tfrac12 \), isto é, quando o logaritmo das chances é zero:</p>
<div class="formula">\[ t^*=\frac{\ln\dfrac{1-p_0}{p_0}}{\ln\dfrac{V(A)}{V(B)}} \]</div>
<div class="exemplo"><h4>Quantas gerações até metade?</h4>
<p>Com \( p_0=0{,}01 \), \( V(A)=0{,}8 \), \( V(B)=0{,}5 \): \( t^*=\ln(99)/\ln(1{,}6)=4{,}595/0{,}470\approx 9{,}78 \) gerações. A recorrência da seção 2-4 dá \( p_9=0{,}41 \) e \( p_{10}=0{,}53 \): cruza 0,5 entre as gerações 9 e 10.</p></div>

<div class="viz" data-viz="funcao" data-params='{"expr":"1/(1+((1-p0)/p0)*pow(VB/VA,x))","params":{"VA":[0.1,1,0.01,0.8],"VB":[0.1,1,0.01,0.5],"p0":[0.001,0.5,0.001,0.01]},"x":[0,60],"y":[0,1],"xl":"geração t","yl":"p_t","rotulos":["p_t (solução explícita)"],"titulo":"Solução explícita: a curva logística de p_t"}'></div>

<div class="atencao"><p><b>Um detalhe sutil.</b> O ponto de inflexão da logística (em \( p=\tfrac12 \)) é onde a <i>derivada em relação ao tempo</i> é máxima. Já \( p_{\max}<\tfrac12 \) (seção 2-6) é onde a <i>diferença por geração</i> \( \Delta p \) é máxima. Não é contradição: \( \Delta p \) é o ganho médio ao longo de uma geração inteira (de \( t \) a \( t+1 \)), que "enxerga" um pouco a frente da curva; os dois coincidem se \( V(A)\approx V(B) \), quando a seleção é fraca e a curva é quase contínua. Você pode ver isso na trajetória da seção 2-4: o maior salto da trajetória, de \( p_9=0{,}41 \) para \( p_{10}=0{,}53 \), parte de um \( p \) próximo de \( p_{\max}=0{,}44 \).</p></div>

<h3>Agora em R</h3>
<p>Verificamos que a fórmula explícita reproduz a recorrência, que o logaritmo das chances sobe uma constante por geração e que \( t^* \) bate com o valor visto acima. A diferença máxima entre iteração e fórmula é da ordem de \( 10^{-16} \) (arredondamento).</p>

<pre class="r">VA <- 0.8; VB <- 0.5; p0 <- 0.01
t <- 0:30
# solução explícita
explicita <- 1 / (1 + ((1 - p0)/p0) * (VB/VA)^t)
# a mesma trajetória, iterando a recorrência
iter <- numeric(31); iter[1] <- p0
for (g in 1:30) iter[g + 1] <- iter[g] * VA / (iter[g] * VA + (1 - iter[g]) * VB)
max(abs(explicita - iter))                 # as duas coincidem
diff(qlogis(iter))[1:3]                    # qlogis(p) = log(p/(1-p)): sobe sempre a mesma quantia
log(VA / VB)                               # ... e essa quantia é s = ln(VA/VB)
t_infl <- log((1 - p0)/p0) / log(VA/VB)    # geração em que p_t = 1/2
t_infl
plot(t, explicita, pch = 16, xlab = "geração", ylab = "p_t")
abline(v = t_infl, h = 0.5, lty = 2)       # inflexão: cruzamento das linhas</pre>
<p>As três primeiras diferenças de \( \ln\frac{p}{1-p} \) são todas 0,47, igual a \( \ln(0{,}8/0{,}5)=0{,}47 \), e \( t^*=9{,}777 \).</p>

<div class="quiz" data-correta="2">
  <p>No espaço logit (\( \ln\frac{p}{1-p} \)), como se comporta a seleção por viabilidade?</p>
  <ol><li>Como uma curva em S</li><li>Como uma reta de inclinação \( \ln(V(A)/V(B)) \)</li><li>Como uma constante</li></ol>
  <div class="explica">A cada geração o logit soma \( s=\ln(V(A)/V(B)) \). A forma de S aparece só quando voltamos de logit para proporção.</div>
</div>

<div class="sintese"><ul>
<li>Números crescem geometricamente: \( n_{A,t}=n_{A,0}(zV(A))^t \); a proporção é a razão deles e \( z^t \) cancela.</li>
<li>\( p_t=\dfrac{1}{1+\frac{1-p_0}{p_0}\left(\frac{V(B)}{V(A)}\right)^t} \): uma logística; o logit de \( p_t \) é uma reta com inclinação \( \ln(V(A)/V(B)) \).</li>
<li>Inflexão em \( t^*=\ln\frac{1-p_0}{p_0}/\ln\frac{V(A)}{V(B)} \) (quando \( p_t=\tfrac12 \)).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-8',
      titulo: 'Tempo discreto ou contínuo? (e população finita)',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Nossa fórmula usa \( t=0,1,2,\dots \) (gerações inteiras), mas a curva logística é definida para qualquer \( t \) real. O ponto de inflexão calculado, \( t^*=9{,}78 \), não é um número inteiro de gerações. Isso é um problema?</p>

<div class="ideia"><p><b>Ideia central:</b> para a seleção por viabilidade com aptidões constantes, a recorrência discreta e a equação diferencial contínua \( \dfrac{dp}{dt}=s\,p(1-p) \), com \( s=\ln\dfrac{V(A)}{V(B)} \), dão <b>exatamente os mesmos valores</b> nos instantes inteiros. A escolha entre discreto e contínuo é de conveniência.</p></div>

<h3>Do discreto ao contínuo, com álgebra</h3>
<p>Se o tempo fosse contínuo, cada variante cresceria a uma taxa exponencial: \( n_A(t)=n_A(0)\,e^{r_A t} \) e \( n_B(t)=n_B(0)\,e^{r_B t} \). Comparando com \( n_{A,t}=n_{A,0}(zV(A))^t=n_{A,0}e^{t\ln(zV(A))} \), vemos que \( r_A=\ln\bigl(zV(A)\bigr) \) (a "taxa malthusiana"). Com \( N=n_A+n_B \) e \( p=n_A/N \):</p>
<div class="formula">\[ \frac{dp}{dt}=\frac{n_A'N-n_A(n_A'+n_B')}{N^2}=\frac{r_An_AN-n_A(r_An_A+r_Bn_B)}{N^2} \]</div>
<p>Dividindo por \( N \) em cima e embaixo, \( n_A/N=p \) e \( n_B/N=1-p \):</p>
<div class="formula">\[ \frac{dp}{dt}=p\,r_A-p\bigl(p\,r_A+(1-p)r_B\bigr)=p(1-p)\,(r_A-r_B) \]</div>
<p>(O passo do meio: \( p\,r_A-p^2r_A=p(1-p)r_A \), e o termo restante é \( -p(1-p)r_B \).) Como \( r_A-r_B=\ln\frac{V(A)}{V(B)}=s \) (o \( z \) cancela), obtemos \( \dfrac{dp}{dt}=s\,p(1-p) \). A solução desta equação é a logística da seção anterior com \( t \) real, e coincide com a recorrência em \( t=0,1,2,\dots \).</p>

<p>Compare as duas formas de olhar. O visual abaixo resolve a EDO contínua: a curva é a mesma logística, e o ponto de inflexão pode cair em qualquer valor real de \( t \).</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"s*p*(1-p)"},"params":{"s":[0.01,1.5,0.01,0.47]},"inicial":{"p":[0.001,0.5,0.001,0.01]},"t":[0,60],"y":[0,1],"rotulos":{"p":"p(t), tempo contínuo"},"titulo":"A mesma dinâmica em tempo contínuo","info":"s = ln(VA/VB); 0,47 corresponde a VA = 0,8 e VB = 0,5"}'></div>

<h3>Quando a razão das viabilidades se aproxima de 1</h3>
<p>Se \( V(A)/V(B) \) é muito próximo de 1, \( s \) é pequeno e \( t^* \) é grande. Por exemplo, \( V(A)=0{,}8 \) e \( V(B)=0{,}75 \) dão \( s=0{,}0645 \) e \( t^*=71{,}2 \) gerações. Com tantas gerações, os pontos discretos se juntam e a curva parece contínua. Por isso, na prática, uma solução contínua costuma substituir bem uma discreta quando a seleção é fraca.</p>

<div class="atencao"><p><b>Cuidado:</b> a equivalência exata vale porque usamos \( s=\ln(V(A)/V(B)) \). Se alguém trocar \( s \) por \( V(A)-V(B) \) sem mais, as duas versões só coincidem de modo aproximado, e a aproximação piora quando a diferença de viabilidade é grande.</p></div>

<h3>E se a população for finita?</h3>
<p>Tudo o que fizemos supõe população infinita: nenhum acaso, só médias. Com \( N \) indivíduos, o número de adultos A que dão origem a filhos varia ao acaso. Um modo simples de modelar isso: em cada geração, os \( N \) indivíduos da geração seguinte são sorteados (distribuição binomial) com probabilidade \( p' \) de ser A. É a simulação "com indivíduos", mais fiel à realidade, ainda que bem mais simples que uma simulação espacial por agentes.</p>

<h3>Agora em R</h3>
<p>Partimos de uma variante A rara (2 cópias numa população de 100) com \( V(A)=0{,}8 \), \( V(B)=0{,}5 \). A linha grossa é a previsão determinística (população infinita); as cinzas são 20 de 200 réplicas finitas. Observe o ponto principal: em cerca de 85% das réplicas A se fixa, mas em cerca de 15% ele é perdido por azar, mesmo sendo melhor. A teoria infinita nunca prevê isso.</p>

<pre class="r">set.seed(4)
N <- 100; VA <- 0.8; VB <- 0.5; p0 <- 0.02; T <- 40     # população finita, A começa raro
wf <- function() {                                      # uma réplica com N indivíduos
  x <- numeric(T + 1); x[1] <- p0
  for (t in 1:T) {
    pr <- x[t] * VA / (x[t] * VA + (1 - x[t]) * VB)     # p' da recorrência
    x[t + 1] <- rbinom(1, N, pr) / N                    # sorteio binomial de N filhos
  }
  x
}
det <- numeric(T + 1); det[1] <- p0                     # versão determinística (infinita)
for (t in 1:T) det[t + 1] <- det[t] * VA / (det[t] * VA + (1 - det[t]) * VB)
plot(0:T, det, type = "l", lwd = 3, ylim = c(0, 1), xlab = "geração", ylab = "p")
reps <- replicate(200, wf())                            # 200 réplicas (colunas)
matlines(0:T, reps[, 1:20], col = "gray60", lty = 1)    # desenha 20 delas
mean(reps[T + 1, ] == 1)                                # fração de réplicas em que A se fixa
mean(reps[T + 1, ] == 0)                                # fração em que A é perdido</pre>

<div class="quiz" data-correta="3">
  <p>Por que uma população finita pode perder a variante mais viável?</p>
  <ol><li>Porque a seleção deixa de funcionar</li><li>Porque a viabilidade muda com o tamanho da população</li><li>Porque, com poucos indivíduos, o acaso na amostragem dos filhos pode eliminar uma variante rara antes de a seleção agir</li></ol>
  <div class="explica">A seleção dá uma tendência; o acaso (deriva genética) dá o ruído. Variantes raras são as mais vulneráveis a perder para o ruído.</div>
</div>

<div class="sintese"><ul>
<li>\( \dfrac{dp}{dt}=s\,p(1-p) \) com \( s=\ln\dfrac{V(A)}{V(B)} \) reproduz exatamente \( p_t \) nos tempos inteiros.</li>
<li>Se a razão das viabilidades está perto de 1, a curva discreta é praticamente contínua.</li>
<li>Com população finita, o acaso pode eliminar uma variante rara mesmo vantajosa; as fórmulas de população infinita são a referência, não a regra.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-9',
      titulo: 'Viabilidade e fertilidade: o que é aptidão',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Até agora supomos que todos os adultos geram o mesmo número de filhos. Mas uma variante pode viver mais e ainda assim deixar menos descendentes. Qual delas "vence"? A resposta depende de uma só quantidade: a <b>aptidão</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> o que decide a evolução é a <b>aptidão</b> \( W=V\cdot z \) (viabilidade × fertilidade), não a viabilidade sozinha. Ter \( V(A)>V(B) \) não garante \( W(A)>W(B) \).</p></div>

<h3>O modelo com fertilidades diferentes</h3>
<p>Agora o número médio de zigotos por adulto é \( z(A) \) para A e \( z(B) \) para B. Refazendo a contagem:</p>
<div class="formula">\[ p'=\frac{p\,V(A)\,z(A)}{p\,V(A)\,z(A)+(1-p)\,V(B)\,z(B)}=\frac{p\,W(A)}{\bar{w}},\qquad \bar{w}=p\,W(A)+(1-p)\,W(B) \]</div>
<p>E a derivação da seção 2-5, repetida com \( W \) no lugar de \( V \), dá:</p>
<div class="formula">\[ \Delta p=p\,(1-p)\,\frac{W(A)-W(B)}{\bar{w}} \]</div>
<p>É a <b>mesma fórmula</b>, com viabilidade trocada por aptidão. O sinal de \( \Delta p \) é o sinal de \( W(A)-W(B) \).</p>

<div class="exemplo"><h4>A mais viável, B mais fértil</h4>
<p>\( V(A)=0{,}8 \), \( z(A)=2 \): \( W(A)=1{,}6 \). \( V(B)=0{,}5 \), \( z(B)=5 \): \( W(B)=2{,}5 \). Embora A sobreviva mais, B deixa mais descendentes por zigoto: \( W(B)>W(A) \). Então \( \Delta p<0 \), e B toma a população. Em \( p=0{,}5 \): \( \bar{w}=2{,}05 \), \( \Delta p=0{,}25\cdot(-0{,}9)/2{,}05\approx-0{,}11 \).</p></div>

<h3>Aptidão absoluta × relativa</h3>
<p>O valor <i>absoluto</i> de \( W \) decide se a população cresce: o total de zigotos segue \( n_{t+1}=n_t\,\bar{w} \). Já a evolução de \( p \) só depende da aptidão <i>relativa</i> \( W(A)/W(B) \), porque multiplicar todas as aptidões por uma constante não altera \( p' \). No exemplo acima, \( \bar{w}>1 \) e a população cresce, mesmo com B (a vencedora) vencendo A.</p>

<p>No visual, mude as fertilidades e veja quando a seleção inverte o sentido:</p>
<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"p*VA*zA/(p*VA*zA+(1-p)*VB*zB)"},"params":{"VA":[0.1,1,0.01,0.8],"VB":[0.1,1,0.01,0.5],"zA":[1,6,0.1,2],"zB":[1,6,0.1,5]},"inicial":{"p":[0.01,0.99,0.01,0.5]},"discreto":true,"t":[0,40],"y":[0,1],"rotulos":{"p":"p_t (proporção de A)"},"titulo":"Viabilidade e fertilidade: quem vence?","info":"Aptidão W = V*z; A vence quando W(A) > W(B)"}'></div>

<h3>Agora em R</h3>
<p>Simulamos o exemplo acima, começando com 10 A e 990 B. Guardamos também o tamanho total. Observe: A (mais viável) é varrido da população, enquanto o total de indivíduos explode, porque \( \bar{w}>1 \).</p>

<pre class="r">VA <- 0.8; zA <- 2; VB <- 0.5; zB <- 5
WA <- VA * zA; WB <- VB * zB              # aptidões: viabilidade x fertilidade
c(WA, WB)                                 # 1,6 e 2,5: B tem maior aptidão
nA <- 10; nB <- 990; G <- 40              # números iniciais e horizonte
p <- numeric(G + 1); total <- numeric(G + 1)
for (g in 0:G) {
  p[g + 1] <- nA / (nA + nB); total[g + 1] <- nA + nB
  nA <- nA * WA; nB <- nB * WB            # cada geração multiplica os números por W
}
par(mfrow = c(1, 2))
plot(0:G, p, type = "l", lwd = 2, xlab = "geração", ylab = "proporção de A")
plot(0:G, total, type = "l", lwd = 2, log = "y", xlab = "geração", ylab = "população total (escala log)")
round(p[c(1, 6, 11, 21)], 4)             # p_0, p_5, p_10, p_20
signif(total[c(1, 11, 41)], 3)           # população em t = 0, 10, 40</pre>
<p>A proporção de A cai de 1% para 0,11% em 5 gerações e a população total passa de 1000 a \( 9{,}4\times10^6 \) em 10 gerações.</p>

<div class="quiz" data-correta="1">
  <p>\( V(A)=0{,}9 \), \( z(A)=1{,}5 \); \( V(B)=0{,}6 \), \( z(B)=2{,}5 \). Quem tem maior aptidão?</p>
  <ol><li>B (\( W(B)=1{,}5 \) contra \( W(A)=1{,}35 \))</li><li>A, porque é mais viável</li><li>Empatam</li></ol>
  <div class="explica">\( W(A)=0{,}9\cdot1{,}5=1{,}35 \) e \( W(B)=0{,}6\cdot2{,}5=1{,}50 \). A aptidão combina as duas dimensões.</div>
</div>

<div class="sintese"><ul>
<li>Aptidão \( W=V\cdot z \); \( \Delta p=p(1-p)\dfrac{W(A)-W(B)}{\bar{w}} \), a mesma fórmula com \( W \) no lugar de \( V \).</li>
<li>\( V(A)>V(B) \) não implica \( W(A)>W(B) \), nem o contrário.</li>
<li>Só a aptidão relativa decide a evolução de \( p \); o valor absoluto decide se a população cresce.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-10',
      titulo: 'Análise de equilíbrio e de estabilidade',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Para onde um sistema evolutivo está indo? Quando a proporção para de mudar, e o que acontece se um pequeno acaso a empurrar para fora desse ponto: ela volta ou foge? São as perguntas de equilíbrio e estabilidade, e o capítulo 3 depende delas.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>equilíbrio</b> \( \hat p \) é um valor de \( p \) que não muda (\( \Delta p=0 \)). Ele é <b>estável</b> se pequenos desvios se corrigem e <b>instável</b> se crescem. Em tempo discreto, o teste é a inclinação da recorrência no equilíbrio: estável se \( |f'(\hat p)|<1 \).</p></div>

<h3>Passo 1: achar os equilíbrios</h3>
<p>Igualamos \( \Delta p=0 \):</p>
<div class="formula">\[ \Delta p=\hat p\,(1-\hat p)\,\frac{V(A)-V(B)}{\bar{w}}=0 \]</div>
<p>O produto é zero se algum fator é zero. O último fator é positivo (\( V(A)>V(B) \)), então só sobram \( \hat p=0 \) e \( \hat p=1 \): a população só A ou só B. Em equilíbrio a força da seleção é nula, e isso só acontece quando não há variação para ela agir.</p>

<h3>Passo 2: o teste de estabilidade em tempo discreto</h3>
<p>Escreva a recorrência como \( p_{t+1}=f(p_t) \), com \( f(p)=\dfrac{pV(A)}{pV(A)+(1-p)V(B)} \). Perto do equilíbrio, \( p_t=\hat p+\varepsilon_t \) com \( \varepsilon_t \) pequeno. Expandindo em série de Taylor, \( f(\hat p+\varepsilon)\approx \hat p+f'(\hat p)\,\varepsilon \). Logo o desvio evolui por \( \varepsilon_{t+1}\approx f'(\hat p)\,\varepsilon_t \): ele é multiplicado por \( f'(\hat p) \) a cada geração. Encolhe se \( |f'(\hat p)|<1 \), cresce se \( |f'(\hat p)|>1 \).</p>

<h3>Passo 3: a derivada</h3>
<p>Pela regra do quociente, com \( \bar{w}=pV(A)+(1-p)V(B) \) e \( \bar{w}'=V(A)-V(B) \):</p>
<div class="formula">\[ f'(p)=\frac{V(A)\,\bar{w}-pV(A)\,\bigl(V(A)-V(B)\bigr)}{\bar{w}^2}=\frac{V(A)\,V(B)}{\bigl(p\,V(A)+(1-p)\,V(B)\bigr)^2} \]</div>
<p>(O numerador simplifica porque \( \bar{w}-p(V(A)-V(B))=V(B) \).) Agora avaliamos nos equilíbrios:</p>
<ul>
<li>\( \hat p=0 \): \( f'(0)=\dfrac{V(A)V(B)}{V(B)^2}=\dfrac{V(A)}{V(B)}>1 \). <b>Instável</b>: um pouquinho de A cresce.</li>
<li>\( \hat p=1 \): \( f'(1)=\dfrac{V(A)V(B)}{V(A)^2}=\dfrac{V(B)}{V(A)}\in(0,1) \). <b>Estável</b>: A fixado é restaurado após pequenas invasões de B.</li>
</ul>
<p>Isso confirma a intuição: com \( V(A)>V(B) \), a evolução leva à fixação de A.</p>

<h3>O método gráfico: o diagrama de teia</h3>
<p>Desenhe \( p_{t+1} \) contra \( p_t \), junto com a reta de 45° (onde \( p_{t+1}=p_t \)). Os equilíbrios são os cruzamentos. Para seguir a trajetória: parta de \( p_0 \) no eixo horizontal, suba até a curva (acha \( p_1 \)), vá horizontalmente até a reta de 45° (agora \( p_1 \) está no eixo horizontal), suba de novo, e assim por diante. O desenho que resulta é uma "teia de aranha".</p>
<div class="viz" data-viz="funcao" data-params='{"expr":["x*VA/(x*VA+(1-x)*VB)","x"],"params":{"VA":[0.1,1,0.01,0.8],"VB":[0.1,1,0.01,0.5]},"x":[0,1],"y":[0,1],"derivada":0.5,"xl":"p_t","yl":"p_(t+1)","rotulos":["p_(t+1) = f(p_t)","reta de 45 graus"],"titulo":"Recorrência e equilíbrios (cruzamentos com a reta de 45 graus)","info":"Mova x0 para 0 e para 1 e leia f prime: a inclinação nos equilíbrios"}'></div>

<div class="atencao"><p><b>Em tempo contínuo,</b> o teste muda: o equilíbrio de \( dp/dt=F(p) \) é estável se \( F'(\hat p)<0 \) e instável se \( F'(\hat p)>0 \). (O limite do discreto é \( |f'|<1 \); do contínuo, o sinal da derivada. No capítulo 3 usaremos a versão contínua.)</p></div>

<h3>Agora em R</h3>
<p>O R tem derivação simbólica em <code>D()</code>, que podemos usar no lugar de um programa de álgebra. O código deriva \( f \), avalia nos equilíbrios, compara com as fórmulas e desenha o diagrama de teia. Observe que as derivadas em 0 e em 1 batem com \( V(A)/V(B)=1{,}6 \) e \( V(B)/V(A)=0{,}625 \), e que a teia se afasta de 0 em direção a 1.</p>

<pre class="r">VA <- 0.8; VB <- 0.5
f <- function(p) p * VA / (p * VA + (1 - p) * VB)      # recorrência
curve(f(x), 0, 1, lwd = 3, xlab = "p_t", ylab = "p_(t+1)")
abline(0, 1, lty = 2)                                  # reta de 45 graus
p <- 0.05                                              # ponto de partida
for (i in 1:25) {                                      # diagrama de teia
  pn <- f(p)
  segments(p, p, p, pn, col = "red")                   # sobe até a curva
  segments(p, pn, pn, pn, col = "red")                 # vai até a reta de 45
  p <- pn
}
d <- D(expression(p * VA / (p * VA + (1 - p) * VB)), "p")   # derivada simbólica
dfun <- function(p) eval(d)
c(dfun(0), VA / VB, dfun(1), VB / VA)                  # numérico x fórmulas</pre>

<div class="quiz" data-correta="3">
  <p>Uma recorrência \( p_{t+1}=f(p_t) \) tem equilíbrio em \( \hat p \) com \( f'(\hat p)=-0{,}4 \). O que se conclui?</p>
  <ol><li>Instável, porque a derivada é negativa</li><li>Instável, porque o módulo é diferente de 1</li><li>Estável (\( |{-0{,}4}|<1 \)), com desvios que mudam de sinal a cada geração, mas encolhem</li></ol>
  <div class="explica">O critério é sobre o <i>módulo</i>: \( |f'(\hat p)|<1 \). Com derivada negativa, o desvio oscila de um lado para o outro e converge.</div>
</div>

<div class="sintese"><ul>
<li>Equilíbrio: \( \Delta p=0 \). Aqui, só \( \hat p=0 \) e \( \hat p=1 \).</li>
<li>Estabilidade (discreta): \( |f'(\hat p)|<1 \). \( f'(0)=V(A)/V(B)>1 \) (instável); \( f'(1)=V(B)/V(A)<1 \) (estável).</li>
<li>Diagrama de teia: a trajetória é seguida entre a curva e a reta de 45°. Em tempo contínuo, o critério é \( F'(\hat p)<0 \).</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-11',
      titulo: 'Replicação não genética: aprender por imitação',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Nem todo comportamento se herda pelos genes. Muitos animais com cérebro desenvolvido copiam o que veem os outros fazerem. Será que a mesma matemática da seleção descreve a propagação de um comportamento por imitação? Descreve, com uma diferença importante: agora a mudança acontece <b>em encontros entre dois indivíduos</b> (díades), e não em nascimentos.</p>

<div class="ideia"><p><b>Ideia central:</b> se a chance de copiar o outro cresce com o quanto o comportamento dele rende mais, a proporção do comportamento melhor sobe segundo \( \Delta p=2\beta\,p(1-p)\,[V(A)-V(B)] \): a mesma forma da seleção genética, com \( \beta \) fazendo o papel de "força da seleção".</p></div>

<h3>Genético × cultural</h3>
<p>Na herança genética há um "reinício": o filho começa limpo, sem as cicatrizes e os erros do pai. Na herança cultural não há reinício: o aprendiz recebe tanto o que há de bom quanto o que há de ruim e pode acumular melhorias ao longo das gerações sem refazer o caminho de acertos e erros. Por isso a cultura pede premissas diferentes, ainda que a matemática resultante seja parecida.</p>

<h3>Premissas</h3>
<ul>
<li>População grande, com mistura homogênea. Dois comportamentos, A e B, em proporções \( p \) e \( 1-p \).</li>
<li>Em cada rodada, cada indivíduo (o "focal") encontra outro ao acaso. As probabilidades dos encontros são \( P(A,A)=p^2 \), \( P(A,B)=P(B,A)=p(1-p) \), \( P(B,B)=(1-p)^2 \). (É o mesmo polinômio \( p^2+2p(1-p)+(1-p)^2=1 \) do equilíbrio de Hardy-Weinberg, só que aqui se trata de encontros e não de genótipos diploides.)</li>
<li>Se os dois têm o mesmo comportamento, nada muda. Se diferem, o focal <b>adota o comportamento do outro</b> com probabilidade \( \tfrac12+\beta\,[V(\text{outro})-V(\text{focal})] \), e mantém o seu com a probabilidade complementar.</li>
<li>\( \beta>0 \) regula a intensidade da imitação. Para as probabilidades ficarem entre 0 e 1, exige-se \( \beta\,|V(A)-V(B)|<\tfrac12 \), ou seja, \( \beta<\dfrac{1}{2\,|V(A)-V(B)|} \). O livro-texto sugere manter \( \beta \) pequeno.</li>
</ul>

<h3>Derivação de \( \Delta p \)</h3>
<p>Seja \( d=V(A)-V(B) \). A probabilidade de o focal terminar a rodada com o comportamento A, em cada tipo de encontro:</p>
<table>
<tr><th>Focal</th><th>Outro</th><th>Probabilidade do encontro</th><th>P(focal termina A)</th></tr>
<tr><td>A</td><td>A</td><td>\( p^2 \)</td><td>\( 1 \)</td></tr>
<tr><td>A</td><td>B</td><td>\( p(1-p) \)</td><td>\( \tfrac12+\beta d \) (mantém A)</td></tr>
<tr><td>B</td><td>A</td><td>\( (1-p)p \)</td><td>\( \tfrac12+\beta d \) (adota A)</td></tr>
<tr><td>B</td><td>B</td><td>\( (1-p)^2 \)</td><td>\( 0 \)</td></tr>
</table>
<p>Somando (probabilidade total):</p>
<div class="formula">\[ p'=p^2+2p(1-p)\Bigl(\tfrac12+\beta d\Bigr)=p^2+p(1-p)+2\beta d\,p(1-p)=p+2\beta d\,p(1-p) \]</div>
<p>(Passo: \( p^2+p(1-p)=p^2+p-p^2=p \).) Logo</p>
<div class="formula">\[ \Delta p=2\beta\,p(1-p)\,\bigl[V(A)-V(B)\bigr] \]</div>
<p>Comparando com a seção 2-5, a diferença é que aqui não há \( \bar{w} \) no denominador: com esta regra de imitação a mudança é diretamente proporcional à diferença de payoffs. A conclusão qualitativa é a mesma: equilíbrios em \( \hat p=0 \) e \( \hat p=1 \); e como \( f(p)=p+2\beta d\,p(1-p) \) tem \( f'(p)=1+2\beta d(1-2p) \), vem \( f'(0)=1+2\beta d>1 \) (instável) e \( f'(1)=1-2\beta d \in(0,1) \) (estável, pois \( \beta d<\tfrac12 \)). Premissas diferentes, mesma dinâmica.</p>

<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"p+2*beta*(VA-VB)*p*(1-p)"},"params":{"VA":[0.1,1,0.01,0.8],"VB":[0.1,1,0.01,0.5],"beta":[0.1,1.6,0.05,0.5]},"inicial":{"p":[0.01,0.99,0.01,0.05]},"discreto":true,"t":[0,60],"y":[0,1],"rotulos":{"p":"p_t (proporção do comportamento A)"},"titulo":"Difusão de um comportamento por imitação","info":"Mantenha beta vezes |VA-VB| abaixo de 0,5"}'></div>

<h3>Agora em R</h3>
<p>Comparamos a fórmula com uma simulação de 2000 indivíduos que se encontram ao acaso e imitam com a regra acima (\( \beta=0{,}5 \), \( V(A)-V(B)=0{,}3 \)). Observe que a curva cinza dos agentes acompanha a curva preta da fórmula, e ambas passam por cerca de 0,45 na geração 10 e por cerca de 0,96 na 20.</p>

<pre class="r">set.seed(8)
VA <- 0.8; VB <- 0.5; beta <- 0.5; N <- 2000; G <- 60; p0 <- 0.05
d <- VA - VB
# fórmula: p' = p + 2*beta*(VA - VB)*p*(1 - p)
formula <- numeric(G + 1); formula[1] <- p0
for (t in 1:G) formula[t + 1] <- formula[t] + 2 * beta * d * formula[t] * (1 - formula[t])
# agentes: cada indivíduo encontra outro ao acaso e talvez o imita
estado <- rep(c(TRUE, FALSE), c(N * p0, N * (1 - p0)))      # TRUE = comportamento A
agentes <- numeric(G + 1); agentes[1] <- mean(estado)
for (t in 1:G) {
  outro <- estado[sample(N)]                                # parceiro sorteado
  Vpro <- ifelse(estado, VA, VB); Vout <- ifelse(outro, VA, VB)
  adota <- runif(N) < 0.5 + beta * (Vout - Vpro)            # chance de imitar o outro
  estado <- ifelse(estado != outro & adota, outro, estado)  # só muda se for diferente
  agentes[t + 1] <- mean(estado)
}
plot(0:G, formula, type = "l", lwd = 3, ylim = c(0, 1), xlab = "geração", ylab = "p")
lines(0:G, agentes, col = "gray40")
round(formula[c(1, 11, 21, 31)], 3)
round(agentes[c(1, 11, 21, 31)], 3)</pre>

<div class="quiz" data-correta="2">
  <p>Na imitação, o que acontece com \( \Delta p \) se \( V(A)=V(B) \)?</p>
  <ol><li>A cresce, porque é mais fácil de copiar</li><li>\( \Delta p=0 \): ninguém tem razão para preferir copiar um ou outro (a chance de adotar é 1/2 em ambos os sentidos)</li><li>A população fica indecisa e para de interagir</li></ol>
  <div class="explica">Com \( d=0 \) as duas trocas de comportamento têm a mesma probabilidade (1/2), e se compensam em média: \( \Delta p=2\beta\,p(1-p)\cdot0=0 \).</div>
</div>

<div class="sintese"><ul>
<li>Imitação em díades: encontros com probabilidades \( p^2 \), \( 2p(1-p) \), \( (1-p)^2 \); adota-se o comportamento do outro com chance \( \tfrac12+\beta[V(\text{outro})-V(\text{focal})] \).</li>
<li>\( \Delta p=2\beta\,p(1-p)[V(A)-V(B)] \), com restrição \( \beta|V(A)-V(B)|<\tfrac12 \).</li>
<li>Mesmos equilíbrios (0 e 1) e mesma estabilidade que na seleção genética, apesar de premissas diferentes.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-12',
      titulo: 'Viabilidade que depende da frequência',
      fonte: 'https://rpubs.com/josiqueira/1206149',
      html: String.raw`
<p>Até aqui, \( V(A) \) e \( V(B) \) eram números fixos. Mas "viabilidade" é uma <i>função</i>: pode depender, por exemplo, de quão comum é o próprio tipo. Pense em dois tipos que disputam o mesmo alimento: quanto mais comum você é, mais competição enfrenta. Essa pequena mudança de premissa muda o final da história, e prepara o terreno para o capítulo 3.</p>

<div class="ideia"><p><b>Ideia central:</b> quando a viabilidade de um tipo <b>diminui</b> com a sua própria frequência, a seleção deixa de levar a uma fixação: aparece um equilíbrio <b>interior</b> estável, em que os dois tipos coexistem.</p></div>

<h3>O modelo</h3>
<p>Suponha, como exemplo, decaimentos exponenciais:</p>
<div class="formula">\[ V_A(p)=e^{-a\,p},\qquad V_B(p)=e^{-b\,(1-p)} \]</div>
<p>com \( a,b>0 \). O tipo A perde viabilidade à medida que \( p \) cresce; o tipo B, à medida que \( 1-p \) (sua própria frequência) cresce. Os parâmetros \( a \) e \( b \) dão a "intensidade da competição" interna de cada tipo. A recorrência é a mesma de antes, com viabilidades que dependem de \( p \):</p>
<div class="formula">\[ p'=f(p)=\frac{p\,V_A(p)}{p\,V_A(p)+(1-p)\,V_B(p)} \]</div>

<h3>Equilíbrio interior</h3>
<p>Como \( \Delta p=p(1-p)\dfrac{V_A-V_B}{\bar w} \), os equilíbrios são \( \hat p=0 \), \( \hat p=1 \) e qualquer \( \hat p \) com \( V_A(\hat p)=V_B(\hat p) \). Aqui:</p>
<div class="formula">\[ e^{-a\hat p}=e^{-b(1-\hat p)}\;\Rightarrow\; a\hat p=b(1-\hat p)\;\Rightarrow\;\hat p=\frac{b}{a+b} \]</div>
<p>Com \( a=0{,}5 \) e \( b=0{,}8 \): \( \hat p=0{,}8/1{,}3\approx0{,}615 \). Note que o tipo com <i>menor</i> sensibilidade à própria frequência (A, com \( a\lt b \)) fica mais comum.</p>

<h3>Estabilidade: derivando passo a passo</h3>
<p>Derivamos \( f \) com a regra do quociente e avaliamos nos equilíbrios. Escreva \( \bar w(p)=pV_A+(1-p)V_B \), de modo que \( f=pV_A/\bar w \):</p>
<div class="formula">\[ f'(p)=\frac{V_A+pV_A'}{\bar w}-\frac{pV_A\,\bar w'}{\bar w^2} \]</div>
<ul>
<li><b>Em \( \hat p=0 \):</b> \( f'(0)=V_A(0)/V_B(0)=1/e^{-b}=e^{b} \). Como \( e^{b}>1 \), <b>instável</b>.</li>
<li><b>Em \( \hat p=1 \):</b> o mesmo cálculo dá \( f'(1)=V_B(1)/V_A(1)=1/e^{-a}=e^{a}>1 \) (use \( V_B(1)=e^{0}=1 \) e \( V_A(1)=e^{-a} \)): <b>instável</b>. (Aqui, diferente da seção 2-10, os <i>dois</i> extremos são instáveis.)</li>
<li><b>Em \( \hat p=b/(a+b) \):</b> aí \( V_A=V_B=:V \) e \( \bar w=V \). Calculando \( \bar w'=V_A+pV_A'-V_B+(1-p)V_B' \) com \( V_A'=-aV \) e \( V_B'=+bV \): \( \bar w'=V\bigl[-a\hat p+b(1-\hat p)\bigr]=0 \) (pela própria equação do equilíbrio). Então \( f'(\hat p)=\dfrac{V-a\hat pV}{V}=1-a\hat p \), isto é,</li>
</ul>
<div class="formula">\[ f'(\hat p)=1-\frac{ab}{a+b}=\frac{a(1-b)+b}{a+b} \]</div>
<p>Com \( a=0{,}5 \), \( b=0{,}8 \): \( f'(\hat p)=0{,}692 \), entre \( -1 \) e \( 1 \): <b>equilíbrio estável</b>. A seleção, que antes empurrava para um extremo, agora empurra para o meio: é <b>seleção dependente da frequência (negativa)</b>, e o equilíbrio é um polimorfismo estável.</p>

<div class="atencao"><p><b>Pegadinha:</b> estável não quer dizer que a trajetória seja suave. Se \( ab/(a+b)>2 \) então \( f'(\hat p)<-1 \) e o equilíbrio fica instável: a proporção passa a oscilar entre dois valores, sem nunca assentar. Com \( a=b=5 \) isso acontece (\( f'=-1{,}5 \)). Isso mostra que "o equilíbrio existe" e "o sistema chega a ele" são perguntas diferentes.</p></div>

<div class="viz" data-viz="edo" data-params='{"eqs":{"p":"p*exp(-a*p)/(p*exp(-a*p)+(1-p)*exp(-b*(1-p)))"},"params":{"a":[0.1,6,0.1,0.5],"b":[0.1,6,0.1,0.8]},"inicial":{"p":[0.01,0.99,0.01,0.1]},"discreto":true,"t":[0,40],"y":[0,1],"rotulos":{"p":"p_t (proporção de A)"},"titulo":"Viabilidade dependente da frequência","info":"Equilíbrio: b/(a+b). Tente a = b = 5 para ver oscilação"}'></div>

<h3>Agora em R</h3>
<p>Procuramos o equilíbrio numericamente, conferimos as derivadas e mostramos o ciclo que surge com \( a=b=5 \). Observe que o equilíbrio numérico bate com \( b/(a+b) \), que as derivadas batem com \( 1-ab/(a+b) \), \( e^a \) e \( e^b \), e que no caso \( a=b=5 \) a proporção alterna entre 0,855 e 0,145.</p>

<pre class="r">a <- 0.5; b <- 0.8
f <- function(p) {
  WA <- exp(-a * p); WB <- exp(-b * (1 - p))        # viabilidades dependentes de p
  p * WA / (p * WA + (1 - p) * WB)                  # recorrência
}
pe <- uniroot(function(p) f(p) - p, c(0.2, 0.9))$root   # equilíbrio interior (numérico)
c(pe, b / (a + b))                                  # numérico x fórmula
h <- 1e-6
c((f(pe + h) - f(pe - h)) / (2 * h), 1 - a * b / (a + b))   # derivada em p-chapéu
c((f(1) - f(1 - h)) / h, exp(a))                    # derivada em p = 1 (instável)
c((f(h) - f(0)) / h, exp(b))                        # derivada em p = 0 (instável)
# ciclo de período 2 quando a = b = 5
g <- function(p, a, b) { WA <- exp(-a * p); WB <- exp(-b * (1 - p)); p * WA / (p * WA + (1 - p) * WB) }
p <- 0.3; trilha <- numeric(40)
for (t in 1:40) { p <- g(p, 5, 5); trilha[t] <- p }
round(trilha[31:40], 3)</pre>

<div class="quiz" data-correta="1">
  <p>Por que a viabilidade dependente da frequência (decrescente na própria frequência) produz coexistência?</p>
  <ol><li>Porque cada tipo é favorecido quando raro e prejudicado quando comum, o que empurra a população de volta ao meio</li><li>Porque os dois tipos passam a ter a mesma viabilidade em qualquer \( p \)</li><li>Porque a mutação mantém os dois tipos</li></ol>
  <div class="explica">Quando A é raro, sua viabilidade é alta e ele cresce; quando é comum, sua viabilidade cai e ele encolhe. O ponto onde \( V_A=V_B \) é o equilíbrio estável.</div>
</div>

<div class="sintese"><ul>
<li>Se a viabilidade depende da frequência, a recorrência é a mesma, mas com \( V_A(p) \) e \( V_B(p) \).</li>
<li>Com \( V_A=e^{-ap} \), \( V_B=e^{-b(1-p)} \): equilíbrio interior \( \hat p=b/(a+b) \), estável se \( |1-ab/(a+b)|<1 \); os extremos são instáveis.</li>
<li>Este é o mesmo mecanismo do Falcão e Pomba (capítulo 3): cada estratégia é boa quando rara e ruim quando comum.</li>
</ul></div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-13',
      titulo: 'Exercícios',
      html: String.raw`
<p>Os primeiros são conceituais e de cálculo; os últimos usam R. Tente primeiro; abra a dica se travar; confira com a solução.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1. Uma geração.</b> \( p=0{,}3 \), \( V(A)=0{,}6 \), \( V(B)=0{,}9 \) (aqui B é a mais viável). Calcule \( p' \) e \( \Delta p \). O que o sinal de \( \Delta p \) diz?</p>
  <details><summary>Dica</summary><p>\( p'=pV(A)/\bar{w} \), com \( \bar{w}=pV(A)+(1-p)V(B) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( \bar{w}=0{,}3\cdot0{,}6+0{,}7\cdot0{,}9=0{,}18+0{,}63=0{,}81 \).</p>
    <p>2. \( p'=0{,}18/0{,}81=0{,}2222 \).</p>
    <p>3. \( \Delta p=0{,}2222-0{,}3=-0{,}0778 \).</p>
    <p><b>Resposta:</b> \( p'\approx0{,}222 \) e \( \Delta p\approx-0{,}078 \). Sinal negativo: A diminui, porque \( V(A)\lt V(B) \). A fórmula não exige \( V(A)>V(B) \); a premissa só fixa o sinal.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2. Duas contas, um resultado.</b> Para \( p=0{,}4 \), \( V(A)=0{,}9 \), \( V(B)=0{,}5 \), calcule \( \Delta p \) (a) por \( p'-p \) e (b) por \( p(1-p)\frac{V(A)-V(B)}{\bar{w}} \).</p>
  <details><summary>Dica</summary><p>\( \bar{w}=0{,}4\cdot0{,}9+0{,}6\cdot0{,}5=0{,}66 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( p'=0{,}36/0{,}66=0{,}5455 \); \( \Delta p=0{,}5455-0{,}4=0{,}1455 \).</p>
    <p>(b) \( 0{,}4\cdot0{,}6\cdot0{,}4/0{,}66=0{,}096/0{,}66=0{,}1455 \).</p>
    <p><b>Resposta:</b> \( \Delta p\approx 0{,}1455 \) pelos dois caminhos.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3. O pico da seleção.</b> Para \( V(A)=0{,}9 \) e \( V(B)=0{,}4 \), mostre que \( p_{\max}=0{,}4 \) e calcule \( \Delta p_{\max} \). Se \( V(B) \) subir para 0,8, o pico anda para onde?</p>
  <details><summary>Dica</summary><p>\( p_{\max}=\sqrt{V(B)}/(\sqrt{V(A)}+\sqrt{V(B)}) \). Note que \( \sqrt{0{,}4/0{,}9}=2/3 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( p_{\max}=\dfrac{\sqrt{0{,}4}}{\sqrt{0{,}9}+\sqrt{0{,}4}}=\dfrac{1}{\sqrt{0{,}9/0{,}4}+1}=\dfrac{1}{1{,}5+1}=0{,}4 \).</p>
    <p>2. Em \( p=0{,}4 \): \( \bar{w}=0{,}36+0{,}24=0{,}6 \) e \( \Delta p=0{,}24\cdot0{,}5/0{,}6=0{,}2 \).</p>
    <p>3. Com \( V(B)=0{,}8 \): \( p_{\max}=\dfrac{\sqrt{0{,}8}}{\sqrt{0{,}9}+\sqrt{0{,}8}}=\dfrac{0{,}894}{0{,}949+0{,}894}=0{,}485 \).</p>
    <p><b>Resposta:</b> 0,4 e \( \Delta p_{\max}=0{,}2 \). Com B quase tão boa quanto A, o pico se aproxima de 0,5.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4. Quando A chega a 50%?</b> \( p_0=0{,}001 \), \( V(A)=0{,}9 \), \( V(B)=0{,}6 \). Calcule \( t^* \), a geração de inflexão. Confira \( p_{17} \).</p>
  <details><summary>Dica</summary><p>\( t^*=\ln\frac{1-p_0}{p_0}/\ln\frac{V(A)}{V(B)} \) e \( p_t=\bigl[1+\frac{1-p_0}{p_0}(V(B)/V(A))^t\bigr]^{-1} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( \ln(999)=6{,}907 \) e \( \ln(1{,}5)=0{,}4055 \). \( t^*=6{,}907/0{,}4055=17{,}03 \).</p>
    <p>2. \( p_{17}=1/(1+999\cdot(2/3)^{17}) \). Como \( (2/3)^{17}=0{,}001014 \), \( 999\cdot0{,}001014=1{,}013 \) e \( p_{17}=1/2{,}013=0{,}497 \).</p>
    <p><b>Resposta:</b> \( t^*\approx17{,}0 \) gerações; \( p_{17}\approx0{,}497 \), bem perto de 0,5.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5. Usando o logit.</b> Com \( V(A)/V(B)=1{,}25 \) e \( p_0=0{,}1 \), em quantas gerações \( p_t \) chega a 0,9?</p>
  <details><summary>Dica</summary><p>O logit sobe \( s=\ln(1{,}25) \) por geração. Logit de 0,1 é \( \ln(1/9) \); logit de 0,9 é \( \ln 9 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Precisamos subir de \( \ln(1/9) \) a \( \ln 9 \): uma distância de \( 2\ln 9=\ln 81=4{,}394 \).</p>
    <p>2. \( s=\ln1{,}25=0{,}2231 \).</p>
    <p>3. \( t=4{,}394/0{,}2231=19{,}7 \), logo 20 gerações (arredondando para cima).</p>
    <p><b>Resposta:</b> cerca de 20 gerações.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6. Mais viável, menos apta.</b> \( V(A)=0{,}9 \), \( z(A)=2 \); \( V(B)=0{,}5 \), \( z(B)=4 \). Calcule \( W(A) \), \( W(B) \) e \( \Delta p \) em \( p=0{,}5 \). Quem vence? A população cresce?</p>
  <details><summary>Dica</summary><p>\( W=Vz \). \( \Delta p=p(1-p)\frac{W(A)-W(B)}{\bar{w}} \), \( \bar{w}=pW(A)+(1-p)W(B) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. \( W(A)=1{,}8 \); \( W(B)=2{,}0 \).</p>
    <p>2. \( \bar{w}=0{,}5\cdot1{,}8+0{,}5\cdot2{,}0=1{,}9 \).</p>
    <p>3. \( \Delta p=0{,}25\cdot(-0{,}2)/1{,}9=-0{,}0263 \).</p>
    <p><b>Resposta:</b> \( \Delta p\approx-0{,}026 \): B vence, apesar de A ser mais viável. \( \bar{w}=1{,}9>1 \), então a população total cresce.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>7. Equilíbrios com a variante pior.</b> Suponha \( V(A)=0{,}6 \) e \( V(B)=0{,}9 \). Ache os equilíbrios, calcule \( f'(0) \) e \( f'(1) \) e classifique a estabilidade. O resultado é o oposto do da seção 2-10?</p>
  <details><summary>Dica</summary><p>\( f'(0)=V(A)/V(B) \) e \( f'(1)=V(B)/V(A) \), qualquer que seja a ordem.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Equilíbrios: \( \hat p=0 \) e \( \hat p=1 \) (o fator \( p(1-p) \) continua anulando \( \Delta p \)).</p>
    <p>2. \( f'(0)=0{,}6/0{,}9=0{,}667 \), módulo menor que 1: <b>estável</b>.</p>
    <p>3. \( f'(1)=0{,}9/0{,}6=1{,}5 \), maior que 1: <b>instável</b>.</p>
    <p><b>Resposta:</b> é o oposto. Quando A é pior, só B sobrevive (\( \hat p=0 \) é estável). A análise vale para qualquer ordem das viabilidades; a que tem maior viabilidade vence.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8. (R) Tempo até a vitória.</b> Para razões \( V(A)/V(B)=1{,}05;\ 1{,}1;\ 1{,}5;\ 2 \) e \( p_0=0{,}01 \), conte (iterando a recorrência) em quantas gerações \( p \) chega a 0,99. Compare com \( 2\ln(99)/\ln(\text{razão}) \).</p>
  <details><summary>Dica</summary><p>Use um <code>while</code> que repete a recorrência até <code>p &gt;= 0.99</code>, contando as gerações. Só a razão importa; fixe \( V(B)=1 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Uma função que itera e conta. 2. Comparamos com a fórmula (a distância no logit é \( 2\ln 99 \)). 3. O resultado simulado é o inteiro seguinte ao da fórmula.</p>
    <pre class="r">gens <- function(razao, p0 = 0.01, alvo = 0.99) {
  VA <- razao; VB <- 1                        # só a razão importa
  p <- p0; t <- 0
  while (p < alvo) {
    p <- p * VA / (p * VA + (1 - p) * VB)     # recorrência
    t <- t + 1
  }
  t
}
razoes <- c(1.05, 1.1, 1.5, 2)
simulado <- sapply(razoes, gens)
formula <- 2 * log(99) / log(razoes)          # distância no logit / passo por geração
data.frame(razao = razoes, simulado = simulado, formula = round(formula, 1))</pre>
    <p>Saída: 189, 97, 23 e 14 gerações contra 188,4; 96,4; 22,7 e 13,3 da fórmula.</p>
    <p><b>Resposta:</b> a fórmula prevê o tempo com erro menor que uma geração (a diferença é só o arredondamento para inteiro). Seleção fraca (razão 1,05) leva quase 200 gerações.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>9. (R) Tamanho da população e perda de A.</b> Refaça a simulação com população finita (seção 2-8) para \( N=20,\ 100,\ 1000 \), começando sempre com 2 cópias de A (\( p_0=2/N \)), \( V(A)=0{,}8 \), \( V(B)=0{,}5 \). Estime, com 300 réplicas de até 80 gerações, a fração de réplicas em que A se fixa. O tamanho da população muda muito esse número? Por quê?</p>
  <details><summary>Dica</summary><p>Interrompa a réplica quando <code>x == 0</code> ou <code>x == 1</code>. Pense em quando a variante está mais exposta ao acaso.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Uma função que simula réplicas e devolve a fração em que A chega a 1. 2. Aplicamos a cada \( N \).</p>
    <pre class="r">set.seed(11)
fixa <- function(N, k = 2, VA = 0.8, VB = 0.5, T = 80, reps = 300) {
  res <- replicate(reps, {
    x <- k / N                                    # proporção inicial: k cópias de A
    for (t in 1:T) {
      pr <- x * VA / (x * VA + (1 - x) * VB)
      x <- rbinom(1, N, pr) / N
      if (x == 0 || x == 1) break                 # fixação ou perda: para
    }
    x
  })
  mean(res == 1)
}
sapply(c(20, 100, 1000), fixa)</pre>
    <p>Saída aproximada: 0,84; 0,85; 0,87. A fração é praticamente a mesma nos três tamanhos.</p>
    <p><b>Resposta:</b> o destino da variante é decidido quando ela ainda está <i>rara</i>, com poucas cópias: o acaso desses primeiros passos pesa mais que o tamanho total da população, porque o que importa é o número absoluto de cópias iniciais (2), não a proporção.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10. (R) Máximo e razão.</b> Para \( V(B)=0{,}5 \) fixo, varie \( V(A) \) de 0,55 a 1 e faça um gráfico de \( p_{\max} \) em função de \( V(A) \) usando a fórmula da seção 2-6. Confira dois pontos com <code>optimize</code>. Em que limite \( p_{\max}\to0{,}5 \)?</p>
  <details><summary>Dica</summary><p>Use <code>curve</code> com \( \sqrt{V(B)}/(\sqrt{x}+\sqrt{V(B)}) \) e <code>optimize(..., maximum = TRUE)</code>.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Plotamos a fórmula. 2. Conferimos numericamente dois valores. 3. Lemos o limite pelo gráfico.</p>
    <pre class="r">VB <- 0.5
pmax_f <- function(VA) sqrt(VB) / (sqrt(VA) + sqrt(VB))
curve(pmax_f(x), 0.55, 1, lwd = 2, xlab = "V(A)", ylab = "p que maximiza Delta p")
abline(h = 0.5, lty = 2)
conferir <- function(VA) {
  dp <- function(p) p * (1 - p) * (VA - VB) / (p * VA + (1 - p) * VB)
  optimize(dp, c(0, 1), maximum = TRUE)$maximum
}
c(pmax_f(0.6), conferir(0.6))
c(pmax_f(1), conferir(1))</pre>
    <p>A fórmula e a otimização coincidem (0,4772 para \( V(A)=0{,}6 \); 0,4142 para \( V(A)=1 \)).</p>
    <p><b>Resposta:</b> \( p_{\max}\to0{,}5 \) quando \( V(A)\to V(B) \) (aqui, perto de 0,5). Quanto mais A supera B, mais o pico desce.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11. Imitação e dependência da frequência.</b> (a) Na imitação (seção 2-11), com \( \beta=1 \), \( V(A)=0{,}7 \) e \( V(B)=0{,}4 \): a restrição \( \beta|V(A)-V(B)|<\tfrac12 \) vale? Calcule \( \Delta p \) em \( p=0{,}5 \). (b) Com \( V_A=e^{-a p} \) e \( V_B=e^{-b(1-p)} \), \( a=1 \), \( b=0{,}5 \): ache o equilíbrio interior e classifique sua estabilidade.</p>
  <details><summary>Dica</summary><p>(a) \( \Delta p=2\beta p(1-p)[V(A)-V(B)] \). (b) \( \hat p=b/(a+b) \) e \( f'(\hat p)=1-ab/(a+b) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>(a) \( \beta\,|V(A)-V(B)|=0{,}3<0{,}5 \): vale. \( \Delta p=2\cdot1\cdot0{,}25\cdot0{,}3=0{,}15 \).</p>
    <p>(b) \( \hat p=0{,}5/1{,}5=1/3 \). \( f'(\hat p)=1-\dfrac{1\cdot0{,}5}{1{,}5}=1-\dfrac13=\dfrac23 \), com módulo menor que 1.</p>
    <p><b>Resposta:</b> (a) restrição satisfeita; \( \Delta p=0{,}15 \). (b) \( \hat p=1/3 \), estável (\( f'=2/3 \)); os extremos são instáveis.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12. (R) Quando o equilíbrio deixa de ser alcançado.</b> No modelo da seção 2-12 com \( a=b \), a derivada no equilíbrio é \( 1-a/2 \). Para \( a=2;\,3;\,3{,}9;\,4{,}1;\,5;\,6 \), parta de \( p=0{,}3 \), itere 2000 gerações, e meça a amplitude (máximo menos mínimo) das 20 gerações seguintes. Em que valor de \( a \) começa a oscilação? Isso concorda com a teoria?</p>
  <details><summary>Dica</summary><p>Amplitude 0 significa que \( p \) assentou no equilíbrio. A teoria pede \( f'<-1 \), isto é, \( 1-a/2<-1 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>1. Escrevemos a recorrência \( g \). 2. Para cada \( a \), deixamos o sistema "esquentar" por 2000 passos e medimos a amplitude nos 20 seguintes. 3. Comparamos com a previsão \( a>4 \).</p>
    <pre class="r">g <- function(p, a, b) {
  WA <- exp(-a * p); WB <- exp(-b * (1 - p))
  p * WA / (p * WA + (1 - p) * WB)
}
amplitude <- function(a) {
  p <- 0.3
  for (t in 1:2000) p <- g(p, a, a)          # tempo para o transiente passar
  trilha <- numeric(20)
  for (t in 1:20) { p <- g(p, a, a); trilha[t] <- p }
  diff(range(trilha))                        # 0 = assentou; > 0 = oscila
}
a <- c(2, 3, 3.9, 4.1, 5, 6)
data.frame(a = a, derivada = round(1 - a * a / (a + a), 2), amplitude = round(sapply(a, amplitude), 3))</pre>
    <p>A amplitude é 0 para \( a\le3{,}9 \) e positiva (0,27; 0,71; 0,86) para \( a\ge4{,}1 \). A derivada cruza \( -1 \) exatamente em \( a=4 \).</p>
    <p><b>Resposta:</b> a oscilação começa logo após \( a=4 \), como prevê \( f'(\hat p)<-1 \). Existir um equilíbrio não garante que o sistema chegue a ele.</p></details>
</div>
`,
    },
    // ------------------------------------------------------------------
    {
      id: '2-14',
      titulo: 'Resumo do capítulo',
      html: String.raw`
<table>
<tr><th>Ideia</th><th>Fórmula ou resultado</th></tr>
<tr><td>Premissas</td><td>população grande, haploide, assexuada; duas variantes; gerações discretas; mesma fertilidade \( z \)</td></tr>
<tr><td>Variável de estado</td><td>\( p \) (proporção de A); \( k \) variantes exigem \( k-1 \) variáveis</td></tr>
<tr><td>Aptidão</td><td>\( W=V\cdot z \) (viabilidade × fertilidade)</td></tr>
<tr><td>Recorrência</td><td>\( p_{t+1}=\dfrac{p_tV(A)}{p_tV(A)+(1-p_t)V(B)} \)</td></tr>
<tr><td>Δp</td><td>\( \Delta p=p(1-p)\dfrac{V(A)-V(B)}{\bar{w}} \): variância × vantagem relativa</td></tr>
<tr><td>Máximo de Δp</td><td>\( p_{\max}=\dfrac{\sqrt{V(B)}}{\sqrt{V(A)}+\sqrt{V(B)}}<\tfrac12 \)</td></tr>
<tr><td>Solução explícita</td><td>\( p_t=\dfrac{1}{1+\frac{1-p_0}{p_0}\left(\frac{V(B)}{V(A)}\right)^t} \); logit sobe \( \ln\frac{V(A)}{V(B)} \) por geração</td></tr>
<tr><td>Inflexão</td><td>\( t^*=\ln\frac{1-p_0}{p_0}\big/\ln\frac{V(A)}{V(B)} \) (quando \( p=\tfrac12 \))</td></tr>
<tr><td>Contínuo</td><td>\( \dfrac{dp}{dt}=s\,p(1-p) \), \( s=\ln\frac{V(A)}{V(B)} \) (coincide com o discreto)</td></tr>
<tr><td>Viabilidade × fertilidade</td><td>\( \Delta p=p(1-p)\frac{W(A)-W(B)}{\bar{w}} \); \( V(A)>V(B) \nRightarrow W(A)>W(B) \)</td></tr>
<tr><td>Imitação (não genética)</td><td>\( \Delta p=2\beta\,p(1-p)[V(A)-V(B)] \), com \( \beta|V(A)-V(B)|<\tfrac12 \)</td></tr>
<tr><td>Viabilidade dependente de \( p \)</td><td>\( V_A=e^{-ap},V_B=e^{-b(1-p)} \): \( \hat p=\frac{b}{a+b} \) estável se \( |1-\frac{ab}{a+b}|<1 \); extremos instáveis</td></tr>
<tr><td>Equilíbrio e estabilidade</td><td>\( \hat p=0,1 \); discreto estável se \( |f'(\hat p)|<1 \); \( f'(0)=\frac{V(A)}{V(B)} \), \( f'(1)=\frac{V(B)}{V(A)} \)</td></tr>
</table>

<table>
<tr><th>Tarefa em R</th><th>Função</th></tr>
<tr><td>Iterar uma recorrência</td><td>laço <code>for</code> / <code>while</code> sobre um vetor</td></tr>
<tr><td>Probabilidade e logit</td><td><code>qlogis(p)</code> (logit), <code>plogis(x)</code> (inversa)</td></tr>
<tr><td>Maximizar uma função</td><td><code>optimize(f, intervalo, maximum = TRUE)</code></td></tr>
<tr><td>Derivada simbólica</td><td><code>D(expression(...), "p")</code></td></tr>
<tr><td>Diagrama de teia</td><td><code>curve()</code>, <code>abline(0, 1)</code>, <code>segments()</code></td></tr>
<tr><td>População finita</td><td><code>rbinom()</code>, <code>replicate()</code></td></tr>
</table>
`,
    },
  ],
});
