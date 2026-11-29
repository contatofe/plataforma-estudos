registrarCapitulo('probabilidade', {
  n: 11,
  titulo: "Processos aleatórios importantes",
  objetivos: [
    "Descrever o processo de Poisson pelas contagens, pelos tempos entre chegadas e pelas operações de fusão e divisão",
    "Trabalhar com chegadas cuja taxa varia no tempo (Poisson não homogêneo)",
    "Escrever e usar a matriz e o diagrama de transição de uma cadeia de Markov, e calcular distribuições em n passos",
    "Classificar estados (transitório, recorrente, absorvente, período) e resolver problemas de absorção por recursão",
    "Encontrar a distribuição estacionária e saber quando ela é também o limite",
    "Entender cadeias de Markov em tempo contínuo e a matriz geradora",
    "Ver o movimento browniano como limite do passeio aleatório e usar suas propriedades"
  ],
  secoes: [
    {
      id: "11-1",
      titulo: "Processos de contagem: contando eventos no tempo",
      fonte: "https://www.probabilitycourse.com/chapter11/11_1_1_counting_processes.php",
      html: String.raw`
<p>No Capítulo 10 aprendemos a linguagem geral dos processos aleatórios: uma família de variáveis aleatórias indexadas no tempo. Agora vamos conhecer de perto os <b>três modelos mais úteis na prática</b>: chegadas no tempo (<b>Poisson</b>), saltos entre estados (<b>Markov</b>) e trajetórias contínuas tremidas (<b>Movimento Browniano</b>).</p>

<p>Começamos pelo tipo mais simples de acompanhar: quantos clientes entraram na loja desde que ela abriu? Quantas mensagens chegaram ao seu celular hoje? Em todos esses casos você está <b>contando eventos que se acumulam ao longo do tempo</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> um <b>processo de contagem</b> (<i>counting process</i>) \(N(t)\) diz quantos eventos ocorreram no intervalo \([0,t]\). O gráfico de \(N(t)\) é uma escada: começa em 0, nunca desce, e cada chegada faz a escada subir um degrau de altura 1.</p></div>

<p>Para merecer esse nome, \(N(t)\) segue duas regras básicas, e muitos modelos acrescentam mais duas propriedades bem convenientes:</p>
<ul>
  <li><b>Escada acumulada:</b> \(N(0)=0\) e \(N(t)\) é sempre um número inteiro que <b>nunca diminui</b> (se \(s&lt;t\), então \(N(s)\le N(t)\)).</li>
  <li><b>Incrementos:</b> para \(s&lt;t\), a diferença \(N(t)-N(s)\) mede exatamente quantos eventos aconteceram na janela \((s,t]\). Chamamos essa diferença de <b>incremento</b>.</li>
  <li><b>Incrementos independentes:</b> contagens em janelas de tempo que não se sobrepõem não se influenciam. Saber que chegaram muitos clientes entre 8h e 9h não muda as chances de quantos chegarão entre 9h e 10h.</li>
  <li><b>Incrementos estacionários:</b> a distribuição de \(N(s+t)-N(s)\) depende <b>apenas da duração \(t\)</b> da janela, não do instante \(s\) em que ela começa. Uma janela de 10 minutos às 9h tem a mesma distribuição que uma janela de 10 minutos às 15h.</li>
</ul>

<div class="exemplo"><h4>Exemplo: lendo a escada</h4>
<p>Imagine que ocorreram quatro chegadas, nos instantes \(1{,}2\); \(2{,}5\); \(2{,}9\) e \(5{,}0\) (em minutos).</p>
<p>Até o minuto 2 só houve a chegada em \(1{,}2\), então \(N(2)=1\). Até o minuto 3 já aconteceram três chegadas (\(1{,}2\); \(2{,}5\) e \(2{,}9\)), logo \(N(3)=3\). E até o minuto 5 temos \(N(5)=4\).</p>
<p>Quantas chegadas ocorreram na janela \((2,5]\)? Basta subtrair: \(N(5)-N(2)=4-1=3\) — exatamente as chegadas em \(2{,}5\); \(2{,}9\) e \(5{,}0\).</p></div>

<figure class="diagrama"><svg viewBox="0 0 640 230" role="img" aria-label="Trajetória de um processo de contagem" style="width:100%;max-width:640px;height:auto">
<g stroke="currentColor" stroke-width="1" opacity="0.55"><line x1="50" y1="180" x2="620" y2="180"/><line x1="50" y1="40" x2="50" y2="180"/></g>
<g stroke="var(--c1)" stroke-width="3" fill="none"><line x1="50" y1="180" x2="158" y2="180"/><line x1="158" y1="150" x2="275" y2="150"/><line x1="275" y1="120" x2="311" y2="120"/><line x1="311" y1="90" x2="500" y2="90"/><line x1="500" y1="60" x2="590" y2="60"/></g>
<g stroke="var(--c2)" stroke-width="1.2" stroke-dasharray="3 3"><line x1="158" y1="180" x2="158" y2="150"/><line x1="275" y1="150" x2="275" y2="120"/><line x1="311" y1="120" x2="311" y2="90"/><line x1="500" y1="90" x2="500" y2="60"/></g>
<g fill="var(--c1)"><circle cx="158" cy="150" r="4.5"/><circle cx="275" cy="120" r="4.5"/><circle cx="311" cy="90" r="4.5"/><circle cx="500" cy="60" r="4.5"/></g>
<g font-size="12" fill="currentColor" text-anchor="end"><text x="42" y="184">0</text><text x="42" y="154">1</text><text x="42" y="124">2</text><text x="42" y="94">3</text><text x="42" y="64">4</text></g>
<g font-size="12" fill="currentColor" text-anchor="middle"><text x="50" y="198">0</text><text x="140" y="198">1</text><text x="230" y="198">2</text><text x="320" y="198">3</text><text x="410" y="198">4</text><text x="500" y="198">5</text><text x="590" y="198">6</text></g>
<g font-size="12" fill="var(--c2)" text-anchor="middle"><text x="158" y="216">1,2</text><text x="275" y="216">2,5</text><text x="311" y="216">2,9</text><text x="500" y="216">5,0</text></g>
<text x="626" y="184" font-size="13" fill="currentColor">t</text><text x="58" y="36" font-size="13" fill="currentColor">N(t)</text>
</svg><figcaption>Cada chegada (tracejado) sobe a escada um degrau. Os números em cor são os instantes das chegadas.</figcaption></figure>

<div class="quiz" data-correta="3">
  <p>Com as chegadas do exemplo (1,2; 2,5; 2,9; 5,0), quanto vale \(N(4)-N(1)\)?</p>
  <ol><li>1</li><li>2</li><li>3</li><li>4</li></ol>
  <div class="explica">Em \((1,4]\) caem as chegadas 1,2; 2,5 e 2,9. São 3 chegadas (a chegada em 5,0 fica de fora).</div>
</div>

<div class="quiz" data-correta="2">
  <p>Qual destas quantidades <b>não</b> é um processo de contagem?</p>
  <ol><li>Gols marcados até o minuto \(t\) de uma partida</li><li>Pessoas presentes na sala no instante \(t\) (entram e saem)</li><li>E-mails recebidos desde as 8h</li></ol>
  <div class="explica">O número de pessoas na sala pode diminuir quando alguém sai. Um processo de contagem só acumula e nunca desce.</div>
</div>

<p><b>Mapa do capítulo.</b> Vamos percorrer três grandes famílias de processos:</p>
<ol>
  <li><b>Processo de Poisson (seções 11-2 a 11-4):</b> chegadas "totalmente ao acaso" no tempo, com taxa constante ou variável.</li>
  <li><b>Cadeias de Markov (seções 11-5 a 11-11):</b> sistemas que saltam entre estados — primeiro em passos discretos, depois em tempo contínuo.</li>
  <li><b>Movimento Browniano (seções 11-12 e 11-13):</b> o limite contínuo do passeio aleatório, com trajetórias contínuas e irregulares.</li>
</ol>

<div class="sintese"><ul>
  <li>\(N(t)\) conta eventos acumulados em \([0,t]\): começa em 0, nunca diminui e sobe de 1 em 1.</li>
  <li>Incremento \(N(t)-N(s)\) = número de eventos na janela \((s,t]\).</li>
  <li>Incrementos independentes: janelas disjuntas não se influenciam. Estacionários: só importa a duração da janela.</li>
</ul></div>
`,
    },
    {
      id: "11-2",
      titulo: "Processo de Poisson: chegadas ao acaso",
      fonte: "https://www.probabilitycourse.com/chapter11/11_1_2_basic_concepts_of_the_poisson_process.php",
      html: String.raw`
<p>Uma central recebe em média 2 ligações por minuto, sem horário marcado nem padrão previsível. Qual a chance de passar 30 segundos sem nenhuma ligação? E quanto tempo se espera, em média, até a 5ª ligação tocar?</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>processo de Poisson</b> de taxa \(\lambda\) (eventos por unidade de tempo) é o modelo clássico de "chegadas totalmente ao acaso". Ele tem <b>duas caras da mesma moeda</b>: se você <b>conta</b> chegadas numa janela de duração \(t\), obtém uma distribuição \(\text{Poisson}(\lambda t)\); se você <b>espera</b> entre uma chegada e a próxima, o tempo segue uma distribuição \(\text{Exp}(\lambda)\).</p></div>

<p><b>Lado 1 — Contar na janela.</b> Dizemos que \(N(t)\) é um processo de Poisson de taxa \(\lambda&gt;0\) se \(N(0)=0\), os incrementos em intervalos disjuntos são independentes e, para qualquer janela de duração \(t\), a contagem segue \(\text{Poisson}(\lambda t)\):</p>

<div class="formula">\[ N(s+t)-N(s)\sim\text{Poisson}(\lambda t),\qquad P(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},\qquad E[N(t)]=\operatorname{Var}(N(t))=\lambda t \]</div>

<p><b>Lado 2 — Esperar entre chegadas.</b> Por que contar com Poisson força as esperas a serem exponenciais? Veja como as duas visões se encaixam perfeitamente: dizer que "a primeira chegada \(X_1\) demora mais que \(t\)" é exatamente o mesmo evento que "não houve nenhuma chegada até o instante \(t\)":</p>

<div class="formula">\[ P(X_1&gt;t)=P(N(t)=0)=e^{-\lambda t} \quad\Longrightarrow\quad X_1\sim\text{Exp}(\lambda) \]</div>

<p>Por causa dos incrementos independentes e estacionários, esse raciocínio vale para <b>todos</b> os intervalos entre chegadas consecutivas \(X_1,X_2,X_3,\dots\): eles são independentes e todos seguem \(\text{Exp}(\lambda)\), cada um com espera média \(E[X_i]=1/\lambda\).</p>

<p>E o instante da \(n\)-ésima chegada? Ele é simplesmente a soma das \(n\) primeiras esperas: \(T_n=X_1+X_2+\dots+X_n\). Como vimos nas distribuições contínuas, a soma de \(n\) exponenciais independentes de taxa \(\lambda\) segue uma <b>Gama</b> (\(\text{Gamma}(n,\lambda)\)), com média \(E[T_n]=n\cdot(1/\lambda)=n/\lambda\).</p>

<div class="atencao"><p><b>Pegadinha das unidades:</b> a taxa \(\lambda\) e a duração \(t\) <b>precisam estar na mesma unidade de tempo</b>! Se \(\lambda=2\) ligações por <i>minuto</i>, então 30 segundos viram \(t=0{,}5\) minuto, e o número médio de chegadas na janela é \(\lambda t = 2 \cdot 0{,}5 = 1\) (e nunca \(2 \cdot 30 = 60\)).</p></div>

<div class="exemplo"><h4>Exemplo: a central de ligações</h4>
<p>Uma central recebe ligações segundo um processo de Poisson com taxa \(\lambda=2\) por minuto.</p>
<p><b>(a) Chance de nenhuma ligação em 30 segundos:</b> primeiro igualamos as unidades: \(t=30\text{ s}=0{,}5\text{ min}\). Logo \(\lambda t=2\cdot 0{,}5=1\). A contagem em 30 s é \(\text{Poisson}(1)\), então:</p>
<p>\[ P(N(0{,}5)=0)=e^{-1}\frac{1^0}{0!}=e^{-1}\approx 0{,}368. \]</p>
<p>Repare que pelo lado da espera dá exatamente o mesmo número: \(P(X_1&gt;0{,}5)=e^{-2\cdot 0{,}5}=e^{-1}\approx 0{,}368\).</p>
<p><b>(b) Chance de exatamente 3 ligações em 2 minutos:</b> agora \(t=2\), logo \(\lambda t=2\cdot 2=4\):</p>
<p>\[ P(N(2)=3)=e^{-4}\frac{4^3}{3!}=e^{-4}\frac{64}{6}\approx 0{,}195. \]</p>
<p><b>(c) Espera média até a 5ª ligação:</b> cada ligação demora em média \(1/\lambda=0{,}5\) minuto depois da anterior. Para cinco ligações, \(E[T_5]=5/\lambda=5/2=2{,}5\) minutos.</p></div>

<p><b>Falta de memória:</b> como os tempos entre chegadas são exponenciais, o processo de Poisson não "acumula atraso". Se você já esperou 10 minutos sem nenhuma ligação, o tempo que ainda falta até a próxima continua seguindo \(\text{Exp}(\lambda)\), com a mesma média \(1/\lambda\). O relógio recomeça do zero a cada instante.</p>

<div class="viz" data-viz="poisson" data-params='{"lambda": 2}'></div>

<pre class="python">import numpy as np
rng = np.random.default_rng(1)
lam, t = 2.0, 3.0
contagens = []
for _ in range(20000):
    soma, n = 0.0, 0
    while True:
        soma += rng.exponential(1 / lam)   # tempo ate a proxima chegada
        if soma &gt; t:
            break
        n += 1
    contagens.append(n)
c = np.array(contagens)
print("media", c.mean(), "variancia", c.var(), "esperado lambda*t =", lam * t)</pre>

<div class="quiz" data-correta="2">
  <p>Chegadas de taxa \(\lambda=4\) por hora. Qual o tempo médio entre duas chegadas?</p>
  <ol><li>4 minutos</li><li>15 minutos</li><li>15 horas</li><li>4 horas</li></ol>
  <div class="explica">O tempo médio entre chegadas é \(1/\lambda=1/4\) de hora, que equivale a 15 minutos.</div>
</div>

<div class="quiz" data-correta="2">
  <p>Taxa de 1 chegada por minuto. Já se passaram 10 minutos sem chegada. Qual o tempo médio que ainda falta?</p>
  <ol><li>0 minuto</li><li>1 minuto</li><li>10 minutos</li><li>11 minutos</li></ol>
  <div class="explica">Pela falta de memória da exponencial, o tempo restante continua sendo \(\text{Exp}(1)\), com média 1 minuto.</div>
</div>

<div class="sintese"><ul>
  <li><b>Contar na janela:</b> \(N(t)\sim\text{Poisson}(\lambda t)\), com média e variância iguais a \(\lambda t\).</li>
  <li><b>Esperar entre chegadas:</b> \(X_i\sim\text{Exp}(\lambda)\) independentes e sem memória, com média \(1/\lambda\).</li>
  <li><b>\(n\)-ésima chegada:</b> \(T_n=X_1+\dots+X_n\sim\text{Gamma}(n,\lambda)\), com média \(n/\lambda\).</li>
  <li>Sempre coloque \(\lambda\) e \(t\) na <b>mesma unidade de tempo</b>.</li>
</ul></div>
`,
    },
    {
      id: "11-3",
      titulo: "Fusão e divisão de processos de Poisson",
      fonte: "https://www.probabilitycourse.com/chapter11/11_1_3_merging_and_splitting_poisson_processes.php",
      html: String.raw`
<p>Imagine que você administra duas caixas de entrada separadas (clientes e fornecedores) e decide juntar tudo numa caixa só. Ou o caminho inverso: todos os chamados caem numa única fila e cada um é classificado como "urgente" ou "comum". O resultado continua sendo um processo de Poisson? E qual fica sendo a nova taxa?</p>

<div class="ideia"><p><b>Ideia central:</b> o processo de Poisson é "fechado" sob duas operações super úteis. <b>Juntar (fundir)</b> processos independentes simplesmente soma as taxas. <b>Separar (dividir)</b> cada chegada por um sorteio independente gera dois processos de Poisson — e, surpreendentemente, eles são <b>independentes</b> entre si!</p></div>

<div class="formula">\[ \textbf{Fusão: } N_1\sim PP(\lambda_1),\ N_2\sim PP(\lambda_2)\ \text{indep.}\ \Longrightarrow\ N_1+N_2\sim PP(\lambda_1+\lambda_2) \]</div>
<div class="formula">\[ \textbf{Divisão: } \text{cada chegada vira tipo 1 com prob. } p \ \Longrightarrow\ N_1\sim PP(p\lambda),\ N_2\sim PP((1-p)\lambda),\ \text{independentes} \]</div>

<p>(Aqui \(PP(\lambda)\) é uma abreviação prática para "processo de Poisson de taxa \(\lambda\)".)</p>

<p><b>A corrida de duas exponenciais.</b> Na fusão de dois processos independentes com taxas \(\lambda_1\) e \(\lambda_2\), surge uma pergunta clássica: <i>qual dos dois tipos vai chegar primeiro?</i> O tempo até a próxima chegada do tipo 1 é \(X_1\sim\text{Exp}(\lambda_1)\), e o do tipo 2 é \(X_2\sim\text{Exp}(\lambda_2)\). A probabilidade de o tipo 1 vencer essa corrida é:</p>

<div class="formula">\[ P(X_1&lt;X_2)=\frac{\lambda_1}{\lambda_1+\lambda_2} \]</div>

<p>A intuição aqui é deliciosa: <b>quem chega mais rápido em média ganha proporcionalmente à sua velocidade (taxa)!</b> Se o processo 1 tem taxa \(\lambda_1=6\) e o processo 2 tem taxa \(\lambda_2=2\), o primeiro é 3 vezes mais rápido — então ele ganha a corrida 3 vezes mais frequentemente: chance de \(6/(6+2)=3/4\), contra \(2/(6+2)=1/4\) do segundo. E, graças à falta de memória, cada nova chegada na fila fundida repete exatamente a mesma corrida, de forma independente das anteriores.</p>

<figure class="diagrama"><svg viewBox="0 0 640 220" role="img" aria-label="Fusão e divisão de processos de Poisson" style="width:100%;max-width:640px;height:auto">
<defs><marker id="seta-fd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#seta-fd)">
<path d="M20 55 L125 96" stroke="var(--c1)"/><path d="M20 155 L125 114" stroke="var(--c2)"/><path d="M174 105 L290 105" stroke="var(--c3)"/>
<path d="M340 105 L446 105" stroke="var(--c3)"/><path d="M493 95 L610 50" stroke="var(--c1)"/><path d="M493 115 L610 160" stroke="var(--c2)"/></g>
<g fill="var(--c4)" fill-opacity="0.14" stroke="var(--c4)" stroke-width="2"><circle cx="150" cy="105" r="24"/><circle cx="470" cy="105" r="24"/></g>
<g font-size="14" fill="currentColor" text-anchor="middle" dominant-baseline="central">
<text x="150" y="105">+</text><text x="470" y="105">p</text>
<text x="52" y="50">λ₁</text><text x="52" y="164">λ₂</text><text x="232" y="88">λ₁ + λ₂</text>
<text x="393" y="88">λ</text><text x="568" y="60">pλ</text><text x="570" y="150">(1−p)λ</text></g>
<g font-size="13" fill="var(--muted)" text-anchor="middle"><text x="150" y="205">fusão: soma as taxas</text><text x="480" y="205">divisão: sorteia o tipo de cada chegada</text></g>
</svg><figcaption>Esquerda: dois processos independentes viram um só, com taxa somada. Direita: cada chegada é sorteada para o ramo de cima (prob. p) ou de baixo (prob. 1−p).</figcaption></figure>

<div class="exemplo"><h4>Exemplo: caixa de e-mails e central de atendimento</h4>
<p><b>Fusão:</b> clientes escrevem segundo um \(PP(3)\) por hora e fornecedores segundo um \(PP(5)\) por hora, de forma independente.</p>
<ul>
  <li>A caixa única recebe e-mails com taxa \(\lambda_1+\lambda_2=3+5=8\) por hora. Em 30 minutos (\(t=0{,}5\) h), o número esperado de e-mails é \(8\cdot 0{,}5=4\).</li>
  <li>Qual a chance de o próximo e-mail vir de um cliente? Pela corrida de taxas: \(3/(3+5)=3/8=0{,}375\).</li>
</ul>
<p><b>Divisão:</b> numa central com \(\lambda=10\) chamadas por hora, cada chamada é urgente com probabilidade \(p=0{,}3\) (e comum com \(0{,}7\)), independentemente.</p>
<ul>
  <li>As urgentes formam um \(PP(0{,}3\cdot 10)=PP(3)\) e as comuns formam um \(PP(0{,}7\cdot 10)=PP(7)\).</li>
  <li>Mais importante: os dois processos são <b>independentes</b>! Pode parecer estranho à primeira vista, mas saber que chegaram 5 chamadas urgentes na última hora <b>não altera em nada</b> a distribuição das chamadas comuns naquela mesma hora (elas continuam \(\text{Poisson}(7)\), com média 7). Isso só falha se o número <i>total</i> de chamadas for fixado de antemão.</li>
</ul></div>

<div class="atencao"><p><b>Pegadinha:</b> a divisão exige um <b>sorteio independente</b> a cada chegada (como jogar uma moeda para cada cliente que entra). Uma regra determinística como "toda 4ª chegada vai para a fila B" <b>não</b> produz um processo de Poisson, porque obriga as chegadas de B a ficarem espaçadas demais (o tempo entre elas vira uma soma de 4 exponenciais, ou seja, uma Gama, e não uma Exponencial).</p></div>

<div class="quiz" data-correta="1">
  <p>Chegadas Poisson de taxa 12 por hora; cada uma é selecionada com probabilidade \(1/4\), de forma independente. Qual a taxa das selecionadas?</p>
  <ol><li>3 por hora</li><li>4 por hora</li><li>9 por hora</li><li>48 por hora</li></ol>
  <div class="explica">Na divisão, multiplicamos a taxa pela probabilidade de seleção: \(p\lambda=12\cdot(1/4)=3\) por hora. As não selecionadas ficam com taxa \(9\) por hora.</div>
</div>

<div class="quiz" data-correta="3">
  <p>Dois processos de Poisson independentes têm taxas 2 e 6. Qual a probabilidade de a próxima chegada (no processo somado) ser do primeiro?</p>
  <ol><li>1/2</li><li>1/3</li><li>1/4</li><li>2/6</li></ol>
  <div class="explica">Pela corrida de exponenciais, \(\lambda_1/(\lambda_1+\lambda_2)=2/(2+6)=2/8=1/4\).</div>
</div>

<div class="sintese"><ul>
  <li><b>Fusão:</b> somar processos de Poisson independentes produz um Poisson cuja taxa é \(\lambda_1+\lambda_2\).</li>
  <li><b>Divisão:</b> sortear cada chegada com prob. \(p\) (de forma independente) produz dois Poisson <b>independentes</b>, de taxas \(p\lambda\) e \((1-p)\lambda\).</li>
  <li><b>Corrida de taxas:</b> na mistura, a próxima chegada é do tipo \(i\) com probabilidade \(\lambda_i/\sum_k\lambda_k\).</li>
</ul></div>
`,
    },
    {
      id: "11-4",
      titulo: "Poisson não homogêneo: a taxa muda com o tempo",
      fonte: "https://www.probabilitycourse.com/chapter11/11_1_4_nonhomogeneous_poisson_processes.php",
      html: String.raw`
<p>Na hora do rush, a bilheteria do metrô lota; de madrugada, quase ninguém aparece. Usar uma taxa \(\lambda\) fixa o dia inteiro não faz sentido. Como adaptar o processo de Poisson quando a taxa <b>muda ao longo do tempo</b>?</p>

<div class="ideia"><p><b>Ideia central:</b> no processo de Poisson <b>não homogêneo</b>, trocamos a constante \(\lambda\) por uma <b>função de intensidade</b> \(\lambda(t)\ge 0\) (a "velocidade instantânea" de chegadas no instante \(t\)). Assim como a distância percorrida é a integral da velocidade, o número esperado de chegadas numa janela é a <b>área sob a curva \(\lambda(t)\)</b> naquela janela.</p></div>

<div class="formula">\[ N(s+t)-N(s)\sim\text{Poisson}\!\left(\int_s^{s+t}\lambda(u)\,du\right) \]</div>

<p>Repare o que muda e o que fica igual em relação ao Poisson comum:</p>
<ul>
  <li>Os incrementos continuam <b>independentes</b>: o que acontece entre 8h e 9h continua não afetando o que acontece entre 9h e 10h.</li>
  <li>Mas eles deixam de ser <b>estacionários</b>: uma janela de 1 hora no horário de pico tem área (média) bem maior do que uma janela de 1 hora de madrugada.</li>
  <li>Se \(\lambda(t)=\lambda\) for constante, a integral vira \(\int_s^{s+t}\lambda\,du=\lambda t\), e recuperamos exatamente o caso homogêneo.</li>
</ul>

<p><b>Como simular isso no computador? (Ideia da rarefação / <i>thinning</i>).</b> Parece difícil simular um processo cuja velocidade muda a todo instante, mas há um truque brilhante inspirado na divisão da seção anterior: <b>gere chegadas na velocidade máxima do horário de pico (\(\lambda_{\max}\)) e jogue uma moeda em cada chegada para descartar o excesso nas horas calmas!</b></p>
<p>Mais precisamente: escolha um teto \(\lambda_{\max}\ge \lambda(t)\) para todo \(t\) do intervalo. Simule um Poisson comum (bem fácil!) com taxa constante \(\lambda_{\max}\). Sempre que cair uma chegada no instante \(t\), você a <b>mantém</b> com probabilidade \(\lambda(t)/\lambda_{\max}\) e a <b>descarta</b> caso contrário. Nos horários de pico, quase todas passam; nas horas calmas, a maioria é filtrada — e o resultado exato é um Poisson não homogêneo de taxa \(\lambda(t)\).</p>

<figure class="diagrama"><svg viewBox="0 0 460 220" role="img" aria-label="Intensidade variável no tempo" style="width:100%;max-width:460px;height:auto">
<g fill="var(--c1)" fill-opacity="0.22" stroke="var(--c1)" stroke-width="2"><rect x="40" y="130" width="120" height="40"/><rect x="160" y="50" width="120" height="120"/><rect x="280" y="90" width="120" height="80"/></g>
<g stroke="currentColor" stroke-width="1" opacity="0.55"><line x1="40" y1="170" x2="420" y2="170"/><line x1="40" y1="30" x2="40" y2="170"/></g>
<g font-size="13" fill="currentColor" text-anchor="middle"><text x="100" y="152">10</text><text x="220" y="112">30</text><text x="340" y="132">20</text>
<text x="40" y="188">0</text><text x="160" y="188">1</text><text x="280" y="188">2</text><text x="400" y="188">3</text><text x="428" y="174">t (h)</text><text x="62" y="26">λ(t)</text></g>
<g font-size="12" fill="var(--muted)" text-anchor="middle"><text x="100" y="210">área = 10</text><text x="220" y="210">área = 30</text><text x="340" y="210">área = 20</text></g>
</svg><figcaption>A média de chegadas em um intervalo é a área sob a curva de intensidade: 10 + 30 + 20 = 60 em três horas.</figcaption></figure>

<div class="exemplo"><h4>Exemplo: calculando a área em dois cenários</h4>
<p><b>Cenário 1 — Taxa em degraus (figura acima):</b> na 1ª hora a taxa é 10/h; na 2ª hora sobe para 30/h; na 3ª hora cai para 20/h.</p>
<ul>
  <li>Na janela \([1,3]\), basta somar as áreas dos dois retângulos: \(30\cdot 1 + 20\cdot 1 = 50\) chegadas em média, ou seja, \(N(3)-N(1)\sim\text{Poisson}(50)\).</li>
  <li>As contagens de \([0,1]\) (média 10) e \([1,2]\) (média 30) são independentes, e o total em \([0,2]\) segue \(\text{Poisson}(10+30)=\text{Poisson}(40)\).</li>
</ul>
<p><b>Cenário 2 — Taxa crescente linear \(\lambda(t)=t\):</b></p>
<ul>
  <li>Em \([0,2]\), a média é \(\int_0^2 t\,dt=\left[\frac{t^2}{2}\right]_0^2=\frac{4}{2}-0=2\). Logo \(N(2)\sim\text{Poisson}(2)\) e a chance de não chegar ninguém é \(P(N(2)=0)=e^{-2}\approx 0{,}135\).</li>
  <li>Em \([1,2]\), a média é \(\int_1^2 t\,dt=\frac{2^2}{2}-\frac{1^2}{2}=2-0{,}5=1{,}5\).</li>
</ul></div>

<div class="quiz" data-correta="2">
  <p>Com \(\lambda(t)=t\), qual a média de chegadas em \([1,2]\)?</p>
  <ol><li>1</li><li>1,5</li><li>2</li><li>3</li></ol>
  <div class="explica">Integramos \(\lambda(t)\) no intervalo: \(\int_1^2 t\,dt=(2^2-1^2)/2=3/2=1{,}5\).</div>
</div>

<div class="quiz" data-correta="3">
  <p>Qual propriedade do Poisson homogêneo <b>se perde</b> quando a taxa varia no tempo?</p>
  <ol><li>Incrementos independentes</li><li>Contagem inteira e crescente</li><li>Incrementos estacionários</li></ol>
  <div class="explica">A distribuição de uma janela passa a depender de onde ela está localizada no tempo (não é mais estacionária). A independência entre janelas disjuntas continua valendo.</div>
</div>

<div class="sintese"><ul>
  <li>Intensidade variável \(\lambda(t)\): a contagem em \((s,s+t]\) é Poisson com média igual à área \(\int_s^{s+t}\lambda(u)\,du\).</li>
  <li>Incrementos continuam <b>independentes</b>, mas não são mais <b>estacionários</b>.</li>
  <li>Simulação por <b>rarefação</b> (<i>thinning</i>): gere um Poisson homogêneo na taxa máxima \(\lambda_{\max}\) e aceite cada chegada no instante \(t\) com probabilidade \(\lambda(t)/\lambda_{\max}\).</li>
</ul></div>
`,
    },
    {
      id: "11-5",
      titulo: "Cadeias de Markov: ideia, matriz e diagrama",
      fonte: "https://www.probabilitycourse.com/chapter11/11_2_2_state_transition_matrix_and_diagram.php",
      html: String.raw`
<p>Agora mudamos de cenário: em vez de contar chegadas que só sobem, queremos acompanhar um sistema que <b>pula de um estado para outro</b> a cada passo — por exemplo, o clima de cada dia (Sol ou Chuva), o status de uma máquina ou a casa de um jogador num tabuleiro.</p>

<p>Se hoje está de sol, qual a chance de chover amanhã? Para prever amanhã, basta saber como está <b>hoje</b>, ou precisamos consultar o histórico da semana passada inteira?</p>

<div class="ideia"><p><b>Ideia central:</b> numa <b>cadeia de Markov</b> (<i>Markov chain</i>) de tempo discreto, o futuro depende do passado <b>apenas através do presente</b>. Uma vez que você conhece o estado atual \(X_n\), toda a história anterior (\(X_{n-1},\dots,X_0\)) não traz informação extra sobre o próximo passo \(X_{n+1}\).</p></div>

<div class="formula">\[ P(X_{n+1}=j\mid X_n=i,\,X_{n-1},\dots,X_0)=P(X_{n+1}=j\mid X_n=i)=p_{ij} \]</div>

<p><b>Como ler \(p_{ij}\) e a matriz \(P\) sem nunca errar.</b> Essa é uma das convenções mais importantes de guardar bem:</p>
<ul>
  <li><b>Linha \(i\) = onde estou agora</b> (estado de partida).</li>
  <li><b>Coluna \(j\) = para onde vou no próximo passo</b> (estado de chegada).</li>
  <li>Portanto, \(p_{ij}\) é a probabilidade de sair de \(i\) e ir para \(j\) em um passo.</li>
</ul>

<p>Guardamos todas essas probabilidades na <b>matriz de transição</b> \(P\). Olhe para uma linha fixa \(i\): se você está no estado \(i\), no próximo passo <i>tem</i> que ir para algum estado (inclusive continuar em \(i\)). Por isso, cada linha é uma distribuição de probabilidade válida: \(p_{ij}\ge 0\) e <b>cada linha soma 1</b> (\(\sum_j p_{ij}=1\)). Já as <b>colunas não precisam somar 1</b>!</p>

<p>Também podemos desenhar a matriz como um <b>diagrama de transição</b>: cada estado vira um círculo, e cada \(p_{ij}&gt;0\) vira uma seta saindo de \(i\) e apontando para \(j\) com o valor \(p_{ij}\). Como consequência, a soma das setas que <b>saem</b> de cada círculo é sempre 1.</p>

<div class="exemplo"><h4>Exemplo: clima de duas cores</h4>
<p>Estados: Sol (1) e Chuva (2). Depois de um dia de sol, há 80% de chance de sol de novo e 20% de chuva. Depois de um dia de chuva, há 40% de chance de abrir sol e 60% de continuar chovendo.</p>
<div class="formula">\[ P=\begin{pmatrix} 0{,}8 & 0{,}2\\ 0{,}4 & 0{,}6\end{pmatrix}\quad\begin{array}{l}\leftarrow\text{ saindo de Sol (soma = 1)}\\ \leftarrow\text{ saindo de Chuva (soma = 1)}\end{array} \]</div>
<p>Repare na 1ª coluna: \(0{,}8+0{,}4=1{,}2\ne 1\) — completamente normal! Só as <b>linhas</b> precisam somar 1.</p>
<p><b>Probabilidade de um caminho específico:</b> sabendo que hoje (\(n=0\)) é Sol, qual a chance de amanhã ser Sol e depois de amanhã ser Chuva? Pela regra do produto e pela propriedade de Markov, basta multiplicar as setas ao longo do caminho:</p>
<p>\[ P(X_1=\text{Sol},\,X_2=\text{Chuva}\mid X_0=\text{Sol}) = p_{SS}\cdot p_{SC} = 0{,}8\cdot 0{,}2 = 0{,}16. \]</p></div>

<figure class="diagrama"><svg viewBox="0 0 460 200" role="img" aria-label="Diagrama de transição do clima: cada seta leva um estado a outro com sua probabilidade." style="width:100%;max-width:460px;height:auto"><defs><marker id="seta-clima" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><path d="M125.9 98.5 C88.6 63.7 191.4 63.7 154.1 98.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-clima)"/><text x="140" y="61.5" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,8</text><path d="M305.9 98.5 C268.6 63.7 371.4 63.7 334.1 98.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-clima)"/><text x="320" y="61.5" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,6</text><path d="M167.4 137.2 Q230 161 292.6 137.2" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-clima)"/><text x="230" y="160.1" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,2</text><path d="M292.6 112.8 Q230 89 167.4 112.8" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-clima)"/><text x="230" y="89.9" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,4</text><circle cx="140" cy="125" r="30" fill="var(--c1)" fill-opacity="0.14" stroke="var(--c1)" stroke-width="2"/><text x="140" y="125" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >Sol</text><circle cx="320" cy="125" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="320" y="125" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >Chuva</text></svg><figcaption>Diagrama de transição do clima: cada seta leva um estado a outro com sua probabilidade.</figcaption></figure>

<div class="viz" data-viz="markov" data-params='{"estados": ["Sol","Chuva"], "P": [[0.8,0.2],[0.4,0.6]]}'></div>

<div class="quiz" data-correta="2">
  <p>Qual das matrizes pode ser uma matriz de transição?</p>
  <ol>
    <li>\(\begin{pmatrix}0{,}5&0{,}5\\0{,}3&0{,}3\end{pmatrix}\)</li>
    <li>\(\begin{pmatrix}0{,}7&0{,}3\\0{,}1&0{,}9\end{pmatrix}\)</li>
    <li>\(\begin{pmatrix}0{,}6&0{,}6\\0{,}2&0{,}8\end{pmatrix}\)</li>
  </ol>
  <div class="explica">Todas as entradas precisam ser não negativas e cada linha precisa somar 1. Na primeira, a linha 2 soma 0,6; na terceira, a linha 1 soma 1,2. Só a segunda cumpre.</div>
</div>

<div class="quiz" data-correta="1">
  <p>No clima acima, qual é \(P(X_2=\text{Chuva}\mid X_1=\text{Sol},X_0=\text{Sol})\)?</p>
  <ol><li>0,2</li><li>0,16</li><li>0,4</li></ol>
  <div class="explica">Pela propriedade de Markov, sabendo que o dia 1 foi Sol, o que aconteceu no dia 0 não importa mais. A resposta é simplesmente \(p_{SC}=0{,}2\).</div>
</div>

<div class="sintese"><ul>
  <li><b>Propriedade de Markov:</b> o próximo estado depende só do estado atual, \(p_{ij}=P(X_{n+1}=j\mid X_n=i)\).</li>
  <li><b>Regra de leitura:</b> linha \(i\) = origem (agora); coluna \(j\) = destino (próximo passo).</li>
  <li>A matriz \(P\) tem entradas \(\ge 0\) e <b>linhas somando 1</b> (as colunas não precisam somar 1).</li>
  <li>No diagrama, as setas que saem de cada estado somam 1; para a chance de um caminho fixo, multiplique as setas passo a passo.</li>
</ul></div>
`,
    },
    {
      id: "11-6",
      titulo: "Distribuições em n passos",
      fonte: "https://www.probabilitycourse.com/chapter11/11_2_3_probability_distributions.php",
      html: String.raw`
<p>Uma máquina está operando hoje. Qual a chance de ela estar em manutenção daqui a 3 dias? Para 1 dia é imediato: basta ler a primeira linha de \(P\). Mas em 2 ou 3 dias, ela pode passar por vários caminhos intermediários. Como fazer essa conta de forma organizada?</p>

<div class="ideia"><p><b>Ideia central:</b> guarde as probabilidades no instante \(n\) num <b>vetor linha</b> \(\pi^{(n)}\). Avançar um passo é multiplicar esse vetor pela matriz \(P\): \(\pi^{(n+1)}=\pi^{(n)}P\). E isso não é magia de álgebra linear — é simplesmente a <b>Lei da Probabilidade Total</b> (do Capítulo 1) escrita em forma compacta!</p></div>

<p>Veja por que \(\pi^{(n+1)}=\pi^{(n)}P\) é a Lei da Probabilidade Total. Para estar no estado \(j\) no passo \(n+1\), você precisa ter vindo de algum estado \(i\) no passo \(n\), e depois saltado \(i\to j\):</p>

<div class="formula">\[ \pi^{(n+1)}_j = P(X_{n+1}=j) = \sum_i \underbrace{P(X_n=i)}_{\pi^{(n)}_i}\,\underbrace{P(X_{n+1}=j\mid X_n=i)}_{p_{ij}} \]</div>

<p>Olhe para essa soma: ela multiplica cada entrada do vetor linha \(\pi^{(n)}\) pela entrada correspondente da <b>coluna \(j\) de \(P\)</b> (que lista todos os caminhos que chegam em \(j\)) e soma tudo! Isso é exatamente o produto de vetor linha por matriz: \(\pi^{(n)}P\).</p>

<p>Aplicando a multiplicação \(n\) vezes seguidas, aparecem as <b>potências da matriz \(P\)</b>:</p>

<div class="formula">\[ \pi^{(n+1)}=\pi^{(n)}P,\qquad \pi^{(n)}=\pi^{(0)}P^{\,n},\qquad P(X_n=j\mid X_0=i)=(P^n)_{ij} \]</div>
<div class="formula">\[ \text{Equação de Chapman–Kolmogorov: } P^{\,m+n}=P^{\,m}P^{\,n} \]</div>

<p>Em palavras, Chapman–Kolmogorov diz algo bem natural: para ir de \(i\) até \(j\) em \(m+n\) passos, você viaja \(m\) passos até algum estado intermediário \(k\) e depois completa os \(n\) passos restantes de \(k\) até \(j\), somando sobre todas as "escalas" \(k\) possíveis.</p>

<div class="exemplo"><h4>Exemplo: máquina em três estados (passo a passo)</h4>
<p>Estados: Operando (O), Manutenção (M) e Parada (P), nessa ordem.</p>
<div class="formula">\[ P=\begin{pmatrix} 0{,}7&0{,}2&0{,}1\\ 0{,}5&0{,}3&0{,}2\\ 0{,}2&0{,}6&0{,}2\end{pmatrix} \]</div>
<p>Suponha que hoje a máquina está operando com certeza: \(\pi^{(0)}=(1;\, 0;\, 0)\).</p>
<p><b>Passo 1 (\(\pi^{(1)}=\pi^{(0)}P\)):</b> como começamos 100% em O, o resultado é a própria linha 1 de \(P\):</p>
<p>\[ \pi^{(1)}=(0{,}7;\ 0{,}2;\ 0{,}1). \]</p>
<p><b>Passo 2 (\(\pi^{(2)}=\pi^{(1)}P\)):</b> fazemos o produto escalar de \(\pi^{(1)}=(0{,}7;\, 0{,}2;\, 0{,}1)\) com <b>cada coluna</b> de \(P\):</p>
<ul>
  <li><b>Chegar em O (coluna 1):</b> \(0{,}7\cdot 0{,}7 + 0{,}2\cdot 0{,}5 + 0{,}1\cdot 0{,}2 = 0{,}49 + 0{,}10 + 0{,}02 = 0{,}61\).</li>
  <li><b>Chegar em M (coluna 2):</b> \(0{,}7\cdot 0{,}2 + 0{,}2\cdot 0{,}3 + 0{,}1\cdot 0{,}6 = 0{,}14 + 0{,}06 + 0{,}06 = 0{,}26\).</li>
  <li><b>Chegar em P (coluna 3):</b> \(0{,}7\cdot 0{,}1 + 0{,}2\cdot 0{,}2 + 0{,}1\cdot 0{,}2 = 0{,}07 + 0{,}04 + 0{,}02 = 0{,}13\).</li>
</ul>
<p>Confira a soma: \(0{,}61+0{,}26+0{,}13=1{,}00\) (ótimo teste para ver se não erramos conta!). Logo \(\pi^{(2)}=(0{,}61;\, 0{,}26;\, 0{,}13)\).</p>
<p><b>Passo 3 (\(\pi^{(3)}=\pi^{(2)}P\)):</b> repetindo o mesmo processo, chegamos em \(\pi^{(3)}=(0{,}583;\, 0{,}278;\, 0{,}139)\). Repare como os números já estão mudando menos de um dia para o outro — logo mais vamos descobrir para onde eles estão convergindo!</p></div>

<div class="viz" data-viz="markov" data-params='{"estados": ["Operando","Manutenção","Parada"], "P": [[0.7,0.2,0.1],[0.5,0.3,0.2],[0.2,0.6,0.2]]}'></div>

<pre class="python">import numpy as np
P = np.array([[0.7, 0.2, 0.1], [0.5, 0.3, 0.2], [0.2, 0.6, 0.2]])
pi = np.array([1.0, 0.0, 0.0])
for n in range(1, 6):
    pi = pi @ P
    print(n, pi.round(4))
print("P^50 (todas as linhas ficam iguais):")
print(np.linalg.matrix_power(P, 50).round(4))</pre>

<div class="quiz" data-correta="2">
  <p>Na máquina acima, quanto vale \(P(X_2=O\mid X_0=P)\), isto é, a entrada (P, O) de \(P^2\)?</p>
  <ol><li>0,20</li><li>0,48</li><li>0,70</li><li>0,14</li></ol>
  <div class="explica">Multiplicamos a linha P (saída) pela coluna O (chegada): \(0{,}2\cdot 0{,}7 + 0{,}6\cdot 0{,}5 + 0{,}2\cdot 0{,}2 = 0{,}14 + 0{,}30 + 0{,}04 = 0{,}48\).</div>
</div>

<div class="quiz" data-correta="2">
  <p>Chapman–Kolmogorov diz que \(P^{(5)}\) é igual a:</p>
  <ol><li>\(P^{(2)}+P^{(3)}\)</li><li>\(P^{(2)}\,P^{(3)}\)</li><li>\(P^{(2)}-P^{(3)}\)</li></ol>
  <div class="explica">Passos consecutivos se encadeiam por multiplicação de matrizes: \(P^{2+3}=P^2 P^3\).</div>
</div>

<div class="sintese"><ul>
  <li>\(\pi^{(n+1)}=\pi^{(n)}P\) é a Lei da Probabilidade Total escrita em matriz (multiplique \(\pi^{(n)}\) por cada coluna de \(P\)).</li>
  <li>Em \(n\) passos: \(\pi^{(n)}=\pi^{(0)}P^n\), e a entrada \((P^n)_{ij}\) é \(P(X_n=j\mid X_0=i)\).</li>
  <li>Chapman–Kolmogorov: \(P^{m+n}=P^m P^n\) (soma sobre todos os estados intermediários).</li>
</ul></div>
`,
    },
    {
      id: "11-7",
      titulo: "Classificação de estados",
      fonte: "https://www.probabilitycourse.com/chapter11/11_2_4_classification_of_states.php",
      html: String.raw`
<p>Num jogo de tabuleiro, algumas casas são "sem volta": depois que você passa por certa ponte, nunca mais consegue retornar ao início. Outras são armadilhas onde o jogo termina. Em cadeias de Markov acontece exatamente a mesma coisa, e o diagrama de setas revela toda essa "geografia" num piscar de olhos.</p>

<div class="ideia"><p><b>Ideia central:</b> olhando apenas para quais setas existem (\(p_{ij}&gt;0\)), podemos agrupar os estados em "bairros" chamados <b>classes de comunicação</b>. Dois estados \(i\) e \(j\) <b>se comunicam</b> (\(i\leftrightarrow j\)) se dá para ir de \(i\) até \(j\) <b>e</b> também voltar de \(j\) até \(i\) (em um ou mais passos). A pergunta decisiva sobre cada classe é: <b>existe alguma seta saindo dela sem caminho de volta?</b></p></div>

<p>Com essa intuição geográfica, os quatro nomes mais famosos da teoria ficam muito claros:</p>
<ul>
  <li><b>Transitório:</b> é um estado "de passagem" — saindo dele, existe probabilidade positiva de você ir embora e <b>nunca mais voltar</b>.</li>
  <li><b>Recorrente:</b> saindo dele, você <b>sempre volta</b> com probabilidade 1 (mais cedo ou mais tarde, o processo revisita esse estado infinitas vezes).</li>
  <li><b>Absorvente:</b> é um <b>beco sem saída</b>, com \(p_{ii}=1\). Entrou nele, ficou preso para sempre (é um caso extremo de estado recorrente que forma uma classe sozinho).</li>
  <li><b>Período \(d(i)\):</b> mede se o retorno ao estado \(i\) só pode acontecer num ritmo rígido. Formalmente, \(d(i)=\operatorname{mdc}\{n\ge 1:(P^n)_{ii}&gt;0\}\). Pense numa peça pulando entre casas brancas e pretas de um tabuleiro de xadrez: saindo de uma casa branca, você só consegue voltar a uma casa branca em \(2, 4, 6,\dots\) passos, então o período é \(d=2\). Quando \(d=1\), o estado é <b>aperiódico</b> (não fica preso a nenhum ritmo). <b>Atalho prático:</b> se o estado tem um laço para si mesmo (\(p_{ii}&gt;0\)), dá para voltar em 1 passo, o que já garante \(d=1\)!</li>
</ul>

<div class="formula">\[ \text{Em cadeias finitas:}\quad \text{classe fechada (sem saída)} \Longrightarrow \text{recorrente};\qquad \text{classe com saída} \Longrightarrow \text{transitória} \]</div>

<p>Duas regras que economizam muito trabalho: (1) todos os estados dentro da <b>mesma classe</b> têm o mesmo tipo (ou todos são recorrentes, ou todos são transitórios) e o mesmo período; (2) se a cadeia inteira forma <b>uma única classe</b> (todo estado alcança todo estado), dizemos que ela é <b>irredutível</b>.</p>

<div class="exemplo"><h4>Exemplo: lendo o mapa de cinco estados</h4>
<p>Observe o diagrama abaixo com calma, classe por classe:</p>
<ul>
  <li><b>Classe \(\{A, B\}\):</b> dá para ir de A para B e voltar de B para A, então eles se comunicam. Mas de B saem setas para C (\(0{,}4\)) e para E (\(0{,}3\)), e nenhuma seta volta de lá. Há um "vazamento"! Logo, <b>A e B são transitórios</b>. (E como A tem laço \(p_{AA}=0{,}4&gt;0\), o período da classe é 1.)</li>
  <li><b>Classe \(\{C, D\}\):</b> de C você só vai para D, e de D só volta para C. Não existe saída para fora de \(\{C, D\}\): é uma classe fechada, logo <b>C e D são recorrentes</b>. Como só dá para voltar a C em \(2, 4, 6,\dots\) passos, o <b>período é 2</b>.</li>
  <li><b>Classe \(\{E\}\):</b> só tem um laço \(p_{EE}=1\). Entrou, não sai mais: <b>E é absorvente</b> (recorrente e aperiódico).</li>
</ul>
<p>Como existem três classes distintas, essa cadeia <b>não</b> é irredutível.</p></div>

<figure class="diagrama"><svg viewBox="0 0 620 270" role="img" aria-label="Classes de comunicação: {A, B} transitória (cor 2), {C, D} recorrente de período 2 (cor 1), E absorvente (círculo duplo, cor 3)." style="width:100%;max-width:620px;height:auto"><defs><marker id="seta-classes" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><path d="M55.9 93.5 C18.6 58.7 121.4 58.7 84.1 93.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="70" y="56.5" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,4</text><path d="M97.4 132.2 Q150 156 202.6 132.2" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="150" y="155.1" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,6</text><path d="M202.6 107.8 Q150 84 97.4 107.8" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="150" y="84.9" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,3</text><path d="M258.5 110.5 L411.5 59.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="338.8" y="96.4" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,4</text><path d="M258.5 129.5 L411.5 180.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="331.2" y="166.4" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,3</text><path d="M467.4 62.2 Q505 86 542.6 62.2" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="505" y="85.1" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M542.6 37.8 Q505 14 467.4 37.8" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="505" y="14.9" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M454.1 216.5 C491.4 251.3 388.6 251.3 425.9 216.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-classes)"/><text x="440" y="253.6" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><circle cx="70" cy="120" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="70" y="120" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >A</text><circle cx="230" cy="120" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="230" y="120" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >B</text><circle cx="440" cy="50" r="30" fill="var(--c1)" fill-opacity="0.14" stroke="var(--c1)" stroke-width="2"/><text x="440" y="50" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >C</text><circle cx="570" cy="50" r="30" fill="var(--c1)" fill-opacity="0.14" stroke="var(--c1)" stroke-width="2"/><text x="570" y="50" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >D</text><circle cx="440" cy="190" r="30" fill="var(--c3)" fill-opacity="0.14" stroke="var(--c3)" stroke-width="2"/><circle cx="440" cy="190" r="25" fill="none" stroke="var(--c3)" stroke-width="1.5"/><text x="440" y="190" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >E</text></svg><figcaption>Classes de comunicação: {A, B} transitória (cor 2), {C, D} recorrente de período 2 (cor 1), E absorvente (círculo duplo, cor 3).</figcaption></figure>

<div class="viz" data-viz="markov" data-params='{"estados": ["A","B","C","D","E"], "P": [[0.4,0.6,0,0,0],[0.3,0,0.4,0,0.3],[0,0,0,1,0],[0,0,1,0,0],[0,0,0,0,1]]}'></div>

<div class="atencao"><p><b>Pegadinha:</b> "recorrente" não quer dizer "volta rápido" — só quer dizer que a volta é garantida. E cuidado ao olhar para um estado sem saída direta: se ele está na mesma classe de outro estado que vaza (como A, que vai para B, e B vaza para C e E), <b>a classe inteira é transitória</b>.</p></div>

<div class="quiz" data-correta="3">
  <p>No exemplo, qual estado é absorvente?</p>
  <ol><li>A</li><li>C</li><li>E</li></ol>
  <div class="explica">Só E tem \(p_{EE}=1\): uma vez em E, a cadeia nunca mais sai de lá.</div>
</div>

<div class="quiz" data-correta="2">
  <p>Qual é o período do estado C?</p>
  <ol><li>1</li><li>2</li><li>3</li><li>4</li></ol>
  <div class="explica">C \(\to\) D \(\to\) C leva 2 passos, 4 passos, 6 passos... O máximo divisor comum desses números é 2.</div>
</div>

<div class="sintese"><ul>
  <li><b>Classes de comunicação:</b> grupos de estados onde todos alcançam todos. Uma única classe = cadeia <b>irredutível</b>.</li>
  <li><b>Transitório</b> (pode sair e nunca voltar) × <b>Recorrente</b> (sempre volta); <b>Absorvente</b>: \(p_{ii}=1\).</li>
  <li>Em cadeias finitas: classe fechada é recorrente; classe com saída é transitória.</li>
  <li><b>Período:</b> mdc dos tempos possíveis de retorno. Um laço \(p_{ii}&gt;0\) já garante período 1 (aperiódico).</li>
</ul></div>
`,
    },
    {
      id: "11-8",
      titulo: "Probabilidade total com recursão: absorção",
      fonte: "https://www.probabilitycourse.com/chapter11/11_2_5_using_the_law_of_total_probability_with_recursion.php",
      html: String.raw`
<p>Um apostador começa com 2 fichas e joga rodadas de 1 ficha até acontecer uma de duas coisas: chegar a 0 (quebra) ou chegar a 3 (bate a meta e para). Qual a chance de ele bater a meta antes de quebrar? E quantas rodadas, em média, esse jogo dura?</p>

<p>Tentar somar todos os caminhos possíveis (ganha direto; perde, ganha, ganha; perde, ganha, perde, ganha, ganha...) seria infinito e exaustivo. Existe um jeito muito mais esperto!</p>

<div class="ideia"><p><b>Regra de ouro (análise do primeiro passo):</b> em vez de olhar o jogo inteiro, <b>dê apenas UM passo a partir do estado \(i\)</b> e aplique a Lei da Probabilidade Total. Depois desse primeiro passo, você cai num vizinho \(k\), e dali em diante o jogo recomeça a partir de \(k\) (pela propriedade de Markov!). Isso transforma um problema de caminhos infinitos num sisteminha linear bem pequeno.</p></div>

<p>Chamando de \(a_i\) a probabilidade de atingir a meta começando em \(i\) (alguns livros chamam de \(h_i\)), e de \(t_i\) o número médio de passos até o jogo acabar começando em \(i\), a regra de ouro escreve diretamente:</p>

<div class="formula">\[ a_i=P(\text{atingir a meta}\mid X_0=i)=\sum_k p_{ik}\,a_k,\qquad \text{com } a_{\text{meta}}=1 \text{ e } a_{\text{quebra}}=0 \]</div>
<div class="formula">\[ t_i=E[\text{passos até absorção}\mid X_0=i]=1+\sum_k p_{ik}\,t_k,\qquad \text{com } t_{\text{absorventes}}=0 \]</div>

<p>Entenda cada detalhe dessas duas receitas:</p>
<ul>
  <li><b>Condições de contorno em \(a_i\):</b> se você já começou na meta, ganhou com certeza (\(a_{\text{meta}}=1\)); se já começou quebrado, perdeu com certeza (\(a_{\text{quebra}}=0\)).</li>
  <li><b>O "\(1+\)" em \(t_i\):</b> para sair de um estado transitório \(i\), você <b>gasta 1 passo agora</b> e, dependendo de onde cair (\(k\)), soma a média de passos restantes \(t_k\). Nos estados absorventes o jogo já acabou, então faltam \(0\) passos (\(t=0\)).</li>
</ul>

<figure class="diagrama"><svg viewBox="0 0 560 190" role="img" aria-label="Cadeia da ruína do apostador com estados 0 a 3. Os extremos são absorventes (círculo duplo)." style="width:100%;max-width:560px;height:auto"><defs><marker id="seta-ruina" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><path d="M55.9 93.5 C18.6 58.7 121.4 58.7 84.1 93.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-ruina)"/><text x="70" y="56.5" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M180 120 L100 120" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-ruina)"/><text x="140" y="108" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,4</text><path d="M237.4 132.2 Q280 156 322.6 132.2" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-ruina)"/><text x="280" y="155.1" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,6</text><path d="M322.6 107.8 Q280 84 237.4 107.8" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-ruina)"/><text x="280" y="84.9" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,4</text><path d="M380 120 L460 120" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-ruina)"/><text x="420" y="132" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0,6</text><path d="M475.9 93.5 C438.6 58.7 541.4 58.7 504.1 93.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-ruina)"/><text x="490" y="56.5" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><circle cx="70" cy="120" r="30" fill="var(--c3)" fill-opacity="0.14" stroke="var(--c3)" stroke-width="2"/><circle cx="70" cy="120" r="25" fill="none" stroke="var(--c3)" stroke-width="1.5"/><text x="70" y="120" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >0</text><circle cx="210" cy="120" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="210" y="120" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><circle cx="350" cy="120" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="350" y="120" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >2</text><circle cx="490" cy="120" r="30" fill="var(--c3)" fill-opacity="0.14" stroke="var(--c3)" stroke-width="2"/><circle cx="490" cy="120" r="25" fill="none" stroke="var(--c3)" stroke-width="1.5"/><text x="490" y="120" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >3</text></svg><figcaption>Cadeia da ruína do apostador com estados 0 a 3. Os extremos são absorventes (círculo duplo).</figcaption></figure>

<div class="exemplo"><h4>Exemplo: ruína do apostador passo a passo</h4>
<p>Estados \(0, 1, 2, 3\), com \(0\) e \(3\) absorventes. Em cada rodada, o apostador ganha 1 ficha com probabilidade \(0{,}6\) e perde 1 ficha com probabilidade \(0{,}4\).</p>

<p><b>Parte 1 — Probabilidade de atingir a meta (\(3\)):</b> sabemos os contornos \(a_0=0\) e \(a_3=1\). Agora damos um passo a partir de cada estado transitório:</p>
<ul>
  <li><b>Saindo de 1:</b> vai para 0 com \(0{,}4\) e para 2 com \(0{,}6\). Logo \(a_1 = 0{,}4\,a_0 + 0{,}6\,a_2 = 0{,}4\cdot 0 + 0{,}6\,a_2 = 0{,}6\,a_2\).</li>
  <li><b>Saindo de 2:</b> vai para 1 com \(0{,}4\) e para 3 com \(0{,}6\). Logo \(a_2 = 0{,}4\,a_1 + 0{,}6\,a_3 = 0{,}4\,a_1 + 0{,}6\cdot 1 = 0{,}4\,a_1 + 0{,}6\).</li>
</ul>
<p>Agora é só substituir \(a_1=0{,}6\,a_2\) na segunda equação:</p>
<p>\[ a_2 = 0{,}4(0{,}6\,a_2) + 0{,}6 = 0{,}24\,a_2 + 0{,}6 \;\Longrightarrow\; 0{,}76\,a_2 = 0{,}6 \;\Longrightarrow\; a_2 = \frac{0{,}6}{0{,}76} = \frac{15}{19} \approx 0{,}789. \]</p>
<p>Voltando para \(a_1\): \(a_1 = 0{,}6 \cdot \frac{15}{19} = \frac{9}{19} \approx 0{,}474\). Começando com 2 fichas, a chance de bater a meta é de quase 79%!</p>

<p><b>Parte 2 — Número médio de rodadas até o fim:</b> os contornos são \(t_0=0\) e \(t_3=0\). Dando um passo a partir de 1 e de 2 (sempre somando 1 pelo passo dado):</p>
<ul>
  <li><b>Saindo de 1:</b> \(t_1 = 1 + 0{,}4\,t_0 + 0{,}6\,t_2 = 1 + 0{,}6\,t_2\).</li>
  <li><b>Saindo de 2:</b> \(t_2 = 1 + 0{,}4\,t_1 + 0{,}6\,t_3 = 1 + 0{,}4\,t_1\).</li>
</ul>
<p>Substituindo \(t_2 = 1 + 0{,}4\,t_1\) na primeira equação:</p>
<p>\[ t_1 = 1 + 0{,}6(1 + 0{,}4\,t_1) = 1{,}6 + 0{,}24\,t_1 \;\Longrightarrow\; 0{,}76\,t_1 = 1{,}6 \;\Longrightarrow\; t_1 = \frac{1{,}6}{0{,}76} = \frac{40}{19} \approx 2{,}11. \]</p>
<p>E então \(t_2 = 1 + 0{,}4 \cdot \frac{40}{19} = 1 + \frac{16}{19} = \frac{35}{19} \approx 1{,}84\) rodadas em média.</p></div>

<div class="quiz" data-correta="2">
  <p>Mesma cadeia 0 a 3, mas ganhando e perdendo com probabilidade 1/2. Qual a chance de atingir 3 partindo de 1?</p>
  <ol><li>1/2</li><li>1/3</li><li>2/3</li><li>1/4</li></ol>
  <div class="explica">Temos \(a_1=\tfrac12 a_0 + \tfrac12 a_2 = \tfrac12 a_2\) e \(a_2=\tfrac12 a_1 + \tfrac12 a_3 = \tfrac12 a_1 + \tfrac12\). Substituindo \(a_2\) na primeira: \(a_1=\tfrac14 a_1 + \tfrac14 \Rightarrow \tfrac34 a_1=\tfrac14 \Rightarrow a_1=1/3\).</div>
</div>

<div class="quiz" data-correta="1">
  <p>Qual a condição de contorno do tempo médio \(t_i\) nos estados absorventes?</p>
  <ol><li>\(t=0\)</li><li>\(t=1\)</li><li>\(t=\infty\)</li></ol>
  <div class="explica">Quem já está num estado absorvente já terminou o processo: faltam 0 passos.</div>
</div>

<div class="sintese"><ul>
  <li><b>Regra de ouro:</b> dê um passo a partir de \(i\) e use a probabilidade total.</li>
  <li><b>Probabilidade de absorção:</b> \(a_i=\sum_k p_{ik}a_k\), com \(a=1\) na meta e \(a=0\) nos outros absorventes.</li>
  <li><b>Tempo médio até absorção:</b> \(t_i=1+\sum_k p_{ik}t_k\), com \(t=0\) nos estados absorventes.</li>
</ul></div>
`,
    },
    {
      id: "11-9",
      titulo: "Distribuição estacionária e distribuição limite",
      fonte: "https://www.probabilitycourse.com/chapter11/11_2_6_stationary_and_limiting_distributions.php",
      html: String.raw`
<p>Volte ao exemplo da máquina na seção 11-6: no passo 1, \(\pi^{(1)}=(0{,}7;\,0{,}2;\,0{,}1)\); no passo 2, \((0{,}61;\,0{,}26;\,0{,}13)\); no passo 3, \((0{,}583;\,0{,}278;\,0{,}139)\). Se deixarmos a cadeia rodar por muito tempo, esses números estacionam em algum valor fixo? E esse valor depende de onde a máquina começou?</p>

<div class="ideia"><p><b>Intuição física (equilíbrio dinâmico):</b> imagine pessoas circulando entre salas de acordo com a matriz \(P\). Uma distribuição \(\pi\) é <b>estacionária</b> quando o fluxo de gente entrando em cada sala empata exatamente com o fluxo saindo dela. As pessoas continuam se movendo, mas a porcentagem em cada sala <b>para de mudar</b>! Se, além disso, a cadeia esquece onde começou e sempre converge para \(\pi\), dizemos que \(\pi\) é a <b>distribuição limite</b>.</p></div>

<p>Dizer que a distribuição não muda ao dar mais um passo significa exatamente \(\pi P = \pi\):</p>

<div class="formula">\[ \pi P=\pi,\qquad \sum_j\pi_j=1,\qquad \pi_j\ge 0 \]</div>

<p><b>Lembrete crucial na hora de resolver \(\pi P = \pi\):</b> como cada linha de \(P\) soma 1, se você somar todas as equações de \(\pi P = \pi\) vai obter simplesmente \(0=0\). Ou seja, <b>uma das equações de \(\pi P = \pi\) é sempre redundante!</b> Para achar a solução única, você <b>descarta uma das equações</b> de \(\pi P = \pi\) e coloca no lugar dela a condição de normalização \(\sum_j \pi_j = 1\).</p>

<p><b>Quando estacionária = limite?</b> O grande teorema para cadeias finitas diz: se a cadeia é <b>irredutível</b> (uma única classe) e <b>aperiódica</b> (período 1), então:</p>
<ul>
  <li>existe uma <b>única</b> distribuição estacionária \(\pi\);</li>
  <li>ela é também a <b>distribuição limite</b>: \((P^n)_{ij}\to\pi_j\) para qualquer estado inicial \(i\) (a cadeia esquece o começo);</li>
  <li>no longo prazo, \(\pi_j\) é a <b>fração do tempo</b> que a cadeia passa no estado \(j\), e o tempo médio entre visitas consecutivas a \(j\) é \(1/\pi_j\).</li>
</ul>

<div class="exemplo"><h4>Exemplo 1: duas cores (clima)</h4>
<p>Para qualquer cadeia de 2 estados \(P=\begin{pmatrix}1-a&a\\b&1-b\end{pmatrix}\) (com \(a,b&gt;0\)), o equilíbrio dinâmico diz que o fluxo que sai do estado 1 para o 2 empata com o fluxo que sai do 2 para o 1:</p>
<p>\[ \pi_1 a = \pi_2 b \;\Longrightarrow\; \pi_2 = \frac{a}{b}\,\pi_1. \]</p>
<p>Usando a normalização \(\pi_1 + \pi_2 = 1\): \(\pi_1\!\left(1+\frac{a}{b}\right)=1 \Rightarrow \pi_1\frac{b+a}{b}=1\), donde:</p>
<div class="formula">\[ \pi=\left(\frac{b}{a+b},\ \frac{a}{a+b}\right) \]</div>
<p>No clima da seção 11-5, temos \(a=0{,}2\) e \(b=0{,}4\). Logo \(\pi=\left(\frac{0{,}4}{0{,}6},\,\frac{0{,}2}{0{,}6}\right)=\left(\tfrac23,\,\tfrac13\right)\). No longo prazo, faz sol em 2/3 dos dias e chove em 1/3.</p></div>

<div class="exemplo"><h4>Exemplo 2: a máquina da seção 11-6 (montando o sistema passo a passo)</h4>
<p>Queremos resolver \((\pi_O,\pi_M,\pi_P)\,P = (\pi_O,\pi_M,\pi_P)\) para \(P=\begin{pmatrix} 0{,}7&0{,}2&0{,}1\\ 0{,}5&0{,}3&0{,}2\\ 0{,}2&0{,}6&0{,}2\end{pmatrix}\).</p>
<p><b>Passo 1 — Escreva as equações coluna por coluna:</b></p>
<ul>
  <li><b>Coluna 1 (O):</b> \(0{,}7\pi_O + 0{,}5\pi_M + 0{,}2\pi_P = \pi_O \;\Longrightarrow\; 0{,}3\pi_O = 0{,}5\pi_M + 0{,}2\pi_P\).</li>
  <li><b>Coluna 2 (M):</b> \(0{,}2\pi_O + 0{,}3\pi_M + 0{,}6\pi_P = \pi_M \;\Longrightarrow\; 0{,}7\pi_M = 0{,}2\pi_O + 0{,}6\pi_P\).</li>
  <li><b>Coluna 3 (P):</b> \(0{,}1\pi_O + 0{,}2\pi_M + 0{,}2\pi_P = \pi_P \;\Longrightarrow\; 0{,}8\pi_P = 0{,}1\pi_O + 0{,}2\pi_M\).</li>
</ul>
<p><b>Passo 2 — Troque uma equação (ex.: a 2ª) pela soma 1:</b> da 3ª equação, dividindo por \(0{,}8\), obtemos \(\pi_P = 0{,}125\pi_O + 0{,}25\pi_M\). Substituímos isso na 1ª equação:</p>
<p>\[ 0{,}3\pi_O = 0{,}5\pi_M + 0{,}2(0{,}125\pi_O + 0{,}25\pi_M) = 0{,}025\pi_O + 0{,}55\pi_M \;\Longrightarrow\; 0{,}275\pi_O = 0{,}55\pi_M \;\Longrightarrow\; \pi_M = 0{,}5\pi_O. \]</p>
<p>Voltando em \(\pi_P\): \(\pi_P = 0{,}125\pi_O + 0{,}25(0{,}5\pi_O) = 0{,}25\pi_O\).</p>
<p><b>Passo 3 — Normalize com \(\pi_O+\pi_M+\pi_P=1\):</b></p>
<p>\[ \pi_O + 0{,}5\pi_O + 0{,}25\pi_O = 1{,}75\pi_O = \frac{7}{4}\pi_O = 1 \;\Longrightarrow\; \pi_O = \frac{4}{7}. \]</p>
<div class="formula">\[ \pi=\left(\tfrac47,\ \tfrac27,\ \tfrac17\right)\approx(0{,}571,\ 0{,}286,\ 0{,}143) \]</div>
<p>Compare com \(\pi^{(3)}\approx(0{,}583;\,0{,}278;\,0{,}139)\) da seção 11-6: em apenas 3 dias a máquina já estava quase na distribuição limite! E como a cadeia é irredutível e tem laços (aperiódica), o limite é garantido.</p></div>

<p>Explore outra cadeia de três estados (Casa, Trabalho, Academia). Veja o vetor de probabilidades se acomodar na estacionária \(\pi=(5/12,\,1/3,\,1/4)\) e observe a trajetória simulada passando mais tempo nos estados de \(\pi\) maior.</p>

<div class="viz" data-viz="markov" data-params='{"estados": ["Casa","Trabalho","Academia"], "P": [[0.5,0.3,0.2],[0.4,0.4,0.2],[0.3,0.3,0.4]]}'></div>

<div class="atencao"><p><b>Pegadinha da periodicidade:</b> a cadeia que alterna sempre \(1\to 2\to 1\to\cdots\) tem distribuição estacionária \(\pi=(\tfrac12,\tfrac12)\) (se você começar meio a meio, continua meio a meio). Porém, se você começar no estado 1, a distribuição fica piscando entre \((1,0)\) e \((0,1)\) para sempre, sem nunca convergir! Ou seja: <b>existe estacionária, mas não existe distribuição limite</b>.</p></div>

<div class="viz" data-viz="markov" data-params='{"estados": ["1","2"], "P": [[0,1],[1,0]]}'></div>

<div class="quiz" data-correta="1">
  <p>Cadeia \(\begin{pmatrix}0{,}9&0{,}1\\0{,}3&0{,}7\end{pmatrix}\). Qual a distribuição estacionária?</p>
  <ol><li>(0,75; 0,25)</li><li>(0,5; 0,5)</li><li>(0,25; 0,75)</li></ol>
  <div class="explica">Com \(a=0{,}1\) e \(b=0{,}3\), temos \(\pi=(b/(a+b),\,a/(a+b))=(0{,}3/0{,}4;\,0{,}1/0{,}4)=(0{,}75;\,0{,}25)\).</div>
</div>

<div class="quiz" data-correta="3">
  <p>Para a cadeia que alterna deterministicamente entre dois estados, o que é verdade?</p>
  <ol><li>Não existe estacionária</li><li>Existe limite igual a (1/2, 1/2)</li><li>Existe estacionária (1/2, 1/2), mas não há limite</li></ol>
  <div class="explica">Como ela tem período 2, \(\pi P=\pi\) funciona para \((1/2,1/2)\), mas \(P^n\) fica alternando entre \(I\) e \(P\) e não converge.</div>
</div>

<div class="sintese"><ul>
  <li><b>Estacionária:</b> \(\pi P=\pi\) (equilíbrio dinâmico) com \(\sum\pi_j=1\). Descarte sempre uma equação redundante de \(\pi P=\pi\) e substitua por \(\sum\pi_j=1\).</li>
  <li><b>Teorema do limite:</b> cadeia finita + irredutível + aperiódica \(\Rightarrow\) \(\pi\) é única e \((P^n)_{ij}\to\pi_j\).</li>
  <li>\(\pi_j\) é a fração de longo prazo do tempo em \(j\), e o tempo médio de retorno é \(1/\pi_j\).</li>
  <li>Período \(&gt;1\) pode ter \(\pi\) estacionária sem existir limite.</li>
</ul></div>
`,
    },
    {
      id: "11-10",
      titulo: "Cadeias de Markov em tempo contínuo",
      fonte: "https://www.probabilitycourse.com/chapter11/11_3_1_introduction.php",
      html: String.raw`
<p>Uma máquina funciona até quebrar; quando quebra, entra em reparo até voltar a funcionar. Na vida real, ela não espera "bater meia-noite" para quebrar — a falha pode acontecer em qualquer instante contínuo \(t\ge 0\). Como funciona uma cadeia de Markov quando não existe "passo 1, passo 2"?</p>

<div class="ideia"><p><b>Ideia central:</b> numa <b>cadeia de Markov em tempo contínuo</b> (CTMC, <i>Continuous-Time Markov Chain</i>), o sistema passa um tempo <b>exponencial</b> no estado atual e depois salta para outro estado. Por que exponencial? Porque a exponencial é a <b>única</b> distribuição contínua sem memória — é isso que garante que o futuro continue dependendo apenas do estado atual, sem importar há quanto tempo você já está lá!</p></div>

<p>Há duas formas equivalentes (e super intuitivas!) de imaginar o que acontece enquanto o sistema está no estado \(i\):</p>
<ol>
  <li><b>Corrida de relógios exponenciais:</b> de \(i\) para cada possível destino \(j\ne i\), imagine um despertador independente programado com tempo \(\text{Exp}(q_{ij})\), onde \(q_{ij}\ge 0\) é a <b>taxa de transição</b> de \(i\) para \(j\). Quem tocar primeiro decide simultaneamente <b>quando</b> o salto acontece e <b>para onde</b> o sistema vai!</li>
  <li><b>Espera total + sorteio do destino:</b> pela fusão de Poisson (seção 11-3), o menor de vários tempos exponenciais independentes é exponencial com a <b>soma das taxas</b> \(\nu_i=\sum_{j\ne i}q_{ij}\) (a <b>taxa total de saída</b> de \(i\)). E a chance de o relógio \(j\) vencer a corrida é \(p_{ij}=q_{ij}/\nu_i\). Ou seja: você espera um tempo \(\text{Exp}(\nu_i)\) e então salta para \(j\) com probabilidade \(p_{ij}\) (a chamada <b>cadeia de saltos</b>, que tem \(p_{ii}=0\)).</li>
</ol>

<div class="formula">\[ \text{tempo em } i\sim\text{Exp}(\nu_i),\quad E=\frac{1}{\nu_i},\qquad \nu_i=\sum_{j\ne i}q_{ij},\qquad p_{ij}=\frac{q_{ij}}{\nu_i} \]</div>

<div class="exemplo"><h4>Exemplo: relógios concorrentes e a máquina</h4>
<p><b>Relógios concorrentes:</b> no estado 1, o sistema pode saltar para o estado 2 com taxa \(q_{12}=2\) ou para o estado 3 com taxa \(q_{13}=3\).</p>
<ul>
  <li>A taxa total de saída é \(\nu_1 = 2+3 = 5\). Logo, o sistema permanece no estado 1 por um tempo \(\text{Exp}(5)\), cuja média é \(1/5 = 0{,}2\) unidade de tempo.</li>
  <li>Quando finalmente salta, vai para o estado 3 com probabilidade \(p_{13}=3/5=60\%\) e para o estado 2 com \(p_{12}=2/5=40\%\).</li>
</ul>
<p><b>A máquina de 2 estados:</b> quando ligada, quebra com taxa \(\alpha=0{,}5\) por dia; quando quebrada, é consertada com taxa \(\beta=2\) por dia.</p>
<ul>
  <li>Tempo médio ligada antes de quebrar: \(1/\alpha = 1/0{,}5 = 2\) dias.</li>
  <li>Tempo médio de conserto: \(1/\beta = 1/2 = 0{,}5\) dia.</li>
  <li>Chance de ficar ligada por mais de 3 dias seguidos: como o tempo ligada é \(\text{Exp}(0{,}5)\), vale \(P(T&gt;3)=e^{-0{,}5\cdot 3}=e^{-1{,}5}\approx 0{,}223\).</li>
</ul></div>

<figure class="diagrama"><svg viewBox="0 0 460 190" role="img" aria-label="Máquina em tempo contínuo: as setas trazem taxas (por dia), não probabilidades." style="width:100%;max-width:460px;height:auto"><defs><marker id="seta-maquina" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><path d="M167.4 112.2 Q230 136 292.6 112.2" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-maquina)"/><text x="230" y="135.1" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >α = 0,5</text><path d="M292.6 87.8 Q230 64 167.4 87.8" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-maquina)"/><text x="230" y="64.9" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >β = 2</text><circle cx="140" cy="100" r="30" fill="var(--c1)" fill-opacity="0.14" stroke="var(--c1)" stroke-width="2"/><text x="140" y="100" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >Lig.</text><circle cx="320" cy="100" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="320" y="100" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >Quebr.</text></svg><figcaption>Máquina em tempo contínuo: as setas trazem taxas (por dia), não probabilidades.</figcaption></figure>

<div class="atencao"><p><b>Atenção ao diagrama:</b> em tempo contínuo, os números nas setas são <b>taxas</b> \(q_{ij}\) (eventos por unidade de tempo), e <b>não</b> probabilidades! Por isso eles podem ser maiores que 1 (como \(\beta=2\)) e a soma das setas que saem de um círculo não precisa dar 1 — ela dá a taxa total de saída \(\nu_i\).</p></div>

<p>Aliás, o próprio <b>processo de Poisson</b> da seção 11-2 é um caso especial de CTMC: os estados são \(0, 1, 2, \dots\), e de cada estado \(n\) sai apenas uma seta para \(n+1\) com taxa \(\lambda\).</p>

<div class="quiz" data-correta="2">
  <p>Qual o tempo médio de permanência da máquina no estado "ligada" (taxa de saída 0,5 por dia)?</p>
  <ol><li>0,5 dia</li><li>2 dias</li><li>5 dias</li></ol>
  <div class="explica">O tempo de permanência segue \(\text{Exp}(\nu)\), com média \(1/\nu=1/0{,}5=2\) dias.</div>
</div>

<div class="quiz" data-correta="3">
  <p>Estado com taxas de saída \(q_{12}=1\) e \(q_{13}=3\). Qual a probabilidade de o próximo salto ir para o estado 3?</p>
  <ol><li>1/4</li><li>1/3</li><li>3/4</li></ol>
  <div class="explica">A taxa total de saída é \(\nu_1=1+3=4\). Logo \(p_{13}=q_{13}/\nu_1=3/4\).</div>
</div>

<div class="sintese"><ul>
  <li>CTMC: permanece no estado \(i\) por um tempo \(\text{Exp}(\nu_i)\) (média \(1/\nu_i\)) e depois salta.</li>
  <li>Relógios concorrentes: \(\nu_i=\sum_{j\ne i}q_{ij}\) e probabilidade de salto \(p_{ij}=q_{ij}/\nu_i\).</li>
  <li>No diagrama de uma CTMC, as setas carregam <b>taxas</b> (podem passar de 1), não probabilidades.</li>
</ul></div>
`,
    },
    {
      id: "11-11",
      titulo: "Matriz geradora e distribuição estacionária (tempo contínuo)",
      fonte: "https://www.probabilitycourse.com/chapter11/11_3_2_stationary_and_limiting_distributions.php",
      html: String.raw`
<p>Em tempo discreto, a matriz \(P\) guardava todas as probabilidades de um passo. Em tempo contínuo não existe "um passo", mas podemos reunir todas as taxas \(q_{ij}\) numa única matriz que faz o papel equivalente: a <b>matriz geradora</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>matriz geradora</b> \(G\) (que muitos livros chamam também de \(Q\)) organiza todas as taxas de salto do processo: <b>fora da diagonal</b> ficam as taxas de saída \(g_{ij}=q_{ij}\ge 0\) (como taxas de Poisson competindo); <b>na diagonal</b> colocamos o negativo da taxa total de saída, \(g_{ii}=-\nu_i=-\sum_{j\ne i}q_{ij}\). Por causa disso, <b>cada linha de \(G\) soma 0</b>!</p></div>

<p>Para nunca confundir a matriz \(P\) (tempo discreto) com a geradora \(G\) (ou \(Q\), em tempo contínuo), compare as duas lado a lado:</p>

<table>
  <tr><th>Aspecto</th><th>Tempo discreto: matriz \(P\)</th><th>Tempo contínuo: geradora \(G\) (ou \(Q\))</th></tr>
  <tr><td>Fora da diagonal (\(i\ne j\))</td><td>Probabilidade \(p_{ij}\in[0,1]\)</td><td>Taxa de salto \(g_{ij}=q_{ij}\ge 0\)</td></tr>
  <tr><td>Diagonal (\(i=j\))</td><td>Probabilidade de ficar, \(p_{ii}\ge 0\)</td><td>Negativo da taxa de saída, \(g_{ii}=-\nu_i\le 0\)</td></tr>
  <tr><td>Soma de cada linha</td><td><b>1</b></td><td><b>0</b></td></tr>
  <tr><td>Evolução no tempo</td><td>\(\pi^{(n)}=\pi^{(0)}P^n\)</td><td>\(\frac{d}{dt}\pi(t)=\pi(t)G\), logo \(P(t)=e^{tG}\)</td></tr>
  <tr><td>Equação estacionária</td><td>\(\pi P=\pi\) (com \(\sum\pi_j=1\))</td><td><b>\(\pi G=0\)</b> (com \(\sum\pi_j=1\))</td></tr>
</table>

<div class="formula">\[ \frac{d}{dt}\pi(t)=\pi(t)\,G,\qquad P(t)=e^{tG},\qquad \text{estacionária: }\ \pi G=0,\ \ \sum_j\pi_j=1 \]</div>

<p><b>Por que \(\pi G=0\) faz todo sentido?</b> Primeiro, como \(\frac{d}{dt}\pi(t)=\pi(t)G\), dizer que a distribuição parou de mudar no tempo (derivada zero) significa exatamente \(\pi G = 0\)! Segundo, abra a coluna \(j\) do produto \(\pi G = 0\):</p>

<div class="formula">\[ \pi_j(-\nu_j) + \sum_{i\ne j}\pi_i\,q_{ij} = 0 \quad\Longleftrightarrow\quad \underbrace{\pi_j\,\nu_j}_{\text{taxa total saindo de } j} = \underbrace{\sum_{i\ne j}\pi_i\,q_{ij}}_{\text{taxa total entrando em } j} \]</div>

<p>É o <b>balanço de fluxo</b>: no equilíbrio, a taxa total de probabilidade que sai do estado \(j\) empata com a taxa total que entra em \(j\)! E assim como em tempo discreto, como cada linha de \(G\) soma 0, <b>uma das equações de \(\pi G=0\) é sempre redundante</b> — por isso trocamos uma delas por \(\sum_j\pi_j=1\).</p>

<p><b>Boa notícia do tempo contínuo:</b> não existe problema de periodicidade (os tempos de espera são contínuos e aleatórios, então o processo nunca fica "preso num ritmo fixo"). Para qualquer CTMC <b>finita e irredutível</b>, a estacionária \(\pi\) é única <b>e</b> é garantidamente a distribuição limite!</p>

<div class="exemplo"><h4>Exemplo 1: a máquina de duas posições</h4>
<p>Ligada (1) quebra com taxa \(\alpha\), e Quebrada (2) é reparada com taxa \(\beta\). A geradora é:</p>
<div class="formula">\[ G=\begin{pmatrix}-\alpha&\alpha\\ \beta&-\beta\end{pmatrix} \]</div>
<p>Confira: fora da diagonal estão as taxas \(\alpha\) e \(\beta\); na diagonal estão \(-\alpha\) e \(-\beta\); cada linha soma 0. A 1ª coluna de \(\pi G=0\) dá \(-\alpha\pi_1+\beta\pi_2=0\Rightarrow \alpha\pi_1=\beta\pi_2\) (taxa de quebra = taxa de reparo!). Juntando com \(\pi_1+\pi_2=1\):</p>
<div class="formula">\[ \pi=\left(\frac{\beta}{\alpha+\beta},\ \frac{\alpha}{\alpha+\beta}\right) \]</div>
<p>Com \(\alpha=0{,}5\) e \(\beta=2\): \(\pi=\left(\frac{2}{2{,}5},\,\frac{0{,}5}{2{,}5}\right)=(0{,}8;\,0{,}2)\). No longo prazo, a máquina passa 80% do tempo ligada e 20% em reparo.</p></div>

<div class="exemplo"><h4>Exemplo 2: três estados passo a passo</h4>
<p>Considere a cadeia da figura abaixo, cuja matriz geradora é:</p>
<div class="formula">\[ G=\begin{pmatrix}-3&2&1\\ 1&-2&1\\ 1&1&-2\end{pmatrix} \]</div>
<p><b>Passo 1 — Escreva as equações de \(\pi G=0\) coluna por coluna:</b></p>
<ul>
  <li><b>Coluna 1:</b> \(-3\pi_1 + \pi_2 + \pi_3 = 0\)</li>
  <li><b>Coluna 2:</b> \(2\pi_1 - 2\pi_2 + \pi_3 = 0\)</li>
  <li><b>Coluna 3:</b> \(\pi_1 + \pi_2 - 2\pi_3 = 0\)</li>
</ul>
<p><b>Passo 2 — Escolha duas equações e isole tudo em função de \(\pi_1\):</b> da 3ª equação, \(2\pi_3 = \pi_1+\pi_2 \Rightarrow \pi_3 = \frac{\pi_1+\pi_2}{2}\). Substituindo na 1ª equação:</p>
<p>\[ -3\pi_1 + \pi_2 + \frac{\pi_1+\pi_2}{2} = 0 \;\Longrightarrow\; -\frac{5}{2}\pi_1 + \frac{3}{2}\pi_2 = 0 \;\Longrightarrow\; \pi_2 = \frac{5}{3}\pi_1. \]</p>
<p>Voltando para \(\pi_3\): \(\pi_3 = \frac{\pi_1 + \frac{5}{3}\pi_1}{2} = \frac{\frac{8}{3}\pi_1}{2} = \frac{4}{3}\pi_1\).</p>
<p><b>Passo 3 — Normalize (\(\pi_1+\pi_2+\pi_3=1\)):</b></p>
<p>\[ \pi_1 + \frac{5}{3}\pi_1 + \frac{4}{3}\pi_1 = \pi_1 + 3\pi_1 = 4\pi_1 = 1 \;\Longrightarrow\; \pi_1 = \frac{1}{4}. \]</p>
<div class="formula">\[ \pi=\left(\tfrac14,\ \tfrac5{12},\ \tfrac13\right) \]</div>
<p><b>Teste rápido de balanço no estado 1:</b> taxa saindo = \(\nu_1\pi_1 = 3\cdot\tfrac14 = \tfrac34\). Taxa entrando = \(\pi_2\cdot 1 + \pi_3\cdot 1 = \tfrac{5}{12}+\tfrac{4}{12}=\tfrac{9}{12}=\tfrac34\). Empate exato!</p></div>

<figure class="diagrama"><svg viewBox="0 0 520 290" role="img" aria-label="Cadeia de três estados em tempo contínuo; os números nas setas são as taxas q_ij." style="width:100%;max-width:520px;height:auto"><defs><marker id="seta-gerador" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><path d="M117.4 212.2 Q260 236 402.6 212.2" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-gerador)"/><text x="260" y="235.1" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >2</text><path d="M402.6 187.8 Q260 164 117.4 187.8" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-gerador)"/><text x="260" y="164.9" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M118.5 190.6 Q199.3 149.1 248 72.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-gerador)"/><text x="198.6" y="148.4" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M418 172.5 Q369.3 95.9 288.5 54.4" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-gerador)"/><text x="368.6" y="96.6" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M231.5 54.4 Q150.7 95.9 102 172.5" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-gerador)"/><text x="151.4" y="96.6" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><path d="M272 72.5 Q320.7 149.1 401.5 190.6" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#seta-gerador)"/><text x="321.4" y="148.4" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><circle cx="90" cy="200" r="30" fill="var(--c1)" fill-opacity="0.14" stroke="var(--c1)" stroke-width="2"/><text x="90" y="200" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >1</text><circle cx="430" cy="200" r="30" fill="var(--c2)" fill-opacity="0.14" stroke="var(--c2)" stroke-width="2"/><text x="430" y="200" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >2</text><circle cx="260" cy="45" r="30" fill="var(--c3)" fill-opacity="0.14" stroke="var(--c3)" stroke-width="2"/><text x="260" y="45" font-size="13" text-anchor="middle" dominant-baseline="central" fill="currentColor" >3</text></svg><figcaption>Cadeia de três estados em tempo contínuo; os números nas setas são as taxas q_ij.</figcaption></figure>

<div class="quiz" data-correta="1">
  <p>Qual destas pode ser uma matriz geradora?</p>
  <ol>
    <li>\(\begin{pmatrix}-2&2\\1&-1\end{pmatrix}\)</li>
    <li>\(\begin{pmatrix}-2&1\\1&-1\end{pmatrix}\)</li>
    <li>\(\begin{pmatrix}2&-2\\1&-1\end{pmatrix}\)</li>
  </ol>
  <div class="explica">Numa matriz geradora, as entradas fora da diagonal são \(\ge 0\), a diagonal é \(\le 0\) e todas as linhas somam 0. A segunda tem linha 1 somando \(-1\); a terceira tem diagonal positiva e taxa negativa fora da diagonal. Só a primeira é válida.</div>
</div>

<div class="quiz" data-correta="3">
  <p>Máquina com \(\alpha=1\) (quebra) e \(\beta=3\) (reparo), ambos por dia. Que fração do tempo ela fica ligada no longo prazo?</p>
  <ol><li>1/4</li><li>1/2</li><li>3/4</li></ol>
  <div class="explica">Pelo balanço \(\alpha\pi_{\text{lig}}=\beta\pi_{\text{queb}}\), temos \(\pi_{\text{lig}}=\beta/(\alpha+\beta)=3/(1+3)=3/4\).</div>
</div>

<div class="sintese"><ul>
  <li><b>Matriz geradora \(G\) (ou \(Q\)):</b> fora da diagonal \(g_{ij}=q_{ij}\ge 0\); na diagonal \(g_{ii}=-\nu_i\); <b>linhas somam 0</b>.</li>
  <li><b>Estacionária:</b> \(\pi G=0\) e \(\sum\pi_j=1\) — significa taxa de saída = taxa de entrada em cada estado.</li>
  <li>Em CTMC finita e irredutível, \(\pi\) é única e é sempre o limite (não existe periodicidade).</li>
</ul></div>
`,
    },
    {
      id: "11-12",
      titulo: "Movimento browniano como limite do passeio aleatório",
      fonte: "https://www.probabilitycourse.com/chapter11/11_4_1_brownian_motion_as_the_limit_of_a_symmetric_random_walk.php",
      html: String.raw`
<p>Chegamos ao terceiro grande modelo do capítulo! Olhe no microscópio um grão de pólen suspenso na água, ou acompanhe o gráfico do preço de uma ação segundo a segundo: a trajetória é <b>contínua</b> (não dá saltos bruscos), mas treme sem parar em todas as direções. Como construir matematicamente uma curva assim?</p>

<div class="ideia"><p><b>Ideia central:</b> parta de um jogo bem simples — o <b>passeio aleatório simétrico</b>, que a cada passo joga uma moeda justa e sobe \(+1\) ou desce \(-1\). Se acelerarmos o relógio (dando passos a cada \(\delta\) segundos) e encolhermos o tamanho do passo na <b>proporção exata \(\sqrt{\delta}\)</b>, o passeio vira, no limite \(\delta\to 0\), o <b>movimento browniano</b>.</p></div>

<p>Vamos acompanhar a conta com calma, porque ela explica tudo sobre a fórmula da raiz quadrada!</p>
<p>Comece com o passeio discreto \(S_n = Y_1 + Y_2 + \dots + Y_n\), onde cada passo \(Y_i\) vale \(+1\) ou \(-1\) com probabilidade \(1/2\), independentemente. Para um único passo, \(E[Y_i]=0\) e \(\operatorname{Var}(Y_i)=E[Y_i^2]=1\). Como os passos são independentes, após \(n\) passos temos:</p>
<p>\[ E[S_n]=0,\qquad \operatorname{Var}(S_n)=n\cdot 1 = n. \]</p>

<p>Agora imagine que você dá passos de tamanho \(\Delta x\) a cada intervalo de tempo \(\delta\) (ou seja, \(\Delta t = \delta\)). Até o instante \(t\), cabem \(\lfloor t/\delta\rfloor \approx t/\delta\) passos. A posição reescalada é \(\Delta x \cdot S_{\lfloor t/\delta\rfloor}\), cuja variância vale:</p>
<p>\[ \operatorname{Var}\big(\Delta x\,S_{\lfloor t/\delta\rfloor}\big) = (\Delta x)^2 \cdot \operatorname{Var}\big(S_{\lfloor t/\delta\rfloor}\big) = (\Delta x)^2 \left\lfloor \frac{t}{\delta}\right\rfloor \approx (\Delta x)^2 \frac{t}{\delta}. \]</p>

<p><b>Por que escolher \(\Delta x = \sqrt{\delta}\)?</b> Olhe para \((\Delta x)^2 / \delta\):</p>
<ul>
  <li>Se você encolhesse o passo na mesma proporção do tempo (\(\Delta x = \delta\)), a variância viraria \(\delta^2 \cdot (t/\delta) = \delta t \to 0\): o caminho ficaria completamente achatado numa reta horizontal!</li>
  <li>Se você mantivesse o passo fixo (\(\Delta x = 1\)), a variância viraria \(t/\delta \to \infty\): o caminho explodiria para o infinito instantaneamente!</li>
  <li>A <b>única</b> escolha que equilibra os dois efeitos e mantém a variância finita e igual a \(t\) é \((\Delta x)^2 = \delta\), ou seja, <b>\(\Delta x = \sqrt{\delta}\)</b>!</li>
</ul>

<div class="formula">\[ W_\delta(t)=\sqrt{\delta}\;S_{\lfloor t/\delta\rfloor},\qquad \operatorname{Var}\big(W_\delta(t)\big)=\delta\left\lfloor \frac{t}{\delta}\right\rfloor\longrightarrow t \quad(\text{quando } \delta\to 0) \]</div>

<p>Agora junte o <b>Teorema do Limite Central</b> (Capítulo 7): como \(W_\delta(t)\) é uma soma de muitíssimos passos independentes e pequenos, sua distribuição converge para uma <b>Normal \(N(0, t)\)</b>! E como os passos são independentes, o que o passeio faz em janelas de tempo disjuntas também fica independente. Esse limite é o <b>movimento browniano padrão</b> \(W(t)\).</p>

<table>
  <tr><th>Intervalo \(\delta\)</th><th>Tamanho do passo \(\Delta x=\sqrt\delta\)</th><th>Passos em \([0,1]\)</th><th>Variância em \(t=1\)</th></tr>
  <tr><td>1</td><td>1</td><td>1</td><td>1</td></tr>
  <tr><td>0,01</td><td>0,1</td><td>100</td><td>1</td></tr>
  <tr><td>0,0001</td><td>0,01</td><td>10 000</td><td>1</td></tr>
</table>

<div class="exemplo"><h4>Exemplo: do passeio aleatório ao browniano</h4>
<p>Num passeio aleatório simétrico após \(n=100\) passos, \(S_{100}\) tem média \(0\), variância \(100\) e desvio padrão \(\sqrt{100}=10\). Pelo TLC, \(S_{100}\approx N(0,100)\), logo:</p>
<p>\[ P(S_{100}&gt;10) \approx P\!\left(Z&gt;\frac{10-0}{10}\right) = P(Z&gt;1)\approx 0{,}159. \]</p>
<p>Na linguagem do passeio reescalado, isso corresponde a escolher \(\delta=1/100\) (passo \(\sqrt\delta=1/10\)): no instante \(t=1\), temos \(W_{0{,}01}(1)=S_{100}/10\approx N(0,1)\), e a mesma conta vira \(P(W(1)&gt;1)\approx 0{,}159\).</p></div>

<div class="viz" data-viz="passeio" data-params='{"tipo": "aleatorio", "caminhos": 5}'></div>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(0)
delta, n = 1 / 400, 400
passos = rng.choice([-1, 1], size=(5000, n))
W1 = np.sqrt(delta) * passos.sum(axis=1)   # W_delta(1) em 5000 caminhos
print("media", W1.mean().round(3), "variancia", W1.var().round(3))
plt.hist(W1, bins=40, density=True)
x = np.linspace(-4, 4, 200)
plt.plot(x, np.exp(-x**2 / 2) / np.sqrt(2 * np.pi))
plt.title("W(1) simulado e a normal padrao")
plt.show()</pre>

<div class="quiz" data-correta="2">
  <p>Se o passo de tempo \(\delta\) cai pela metade, o passo de espaço \(\sqrt\delta\):</p>
  <ol><li>cai pela metade</li><li>fica dividido por \(\sqrt2\approx1{,}41\)</li><li>não muda</li><li>dobra</li></ol>
  <div class="explica">\(\sqrt{\delta/2}=\sqrt\delta/\sqrt2\). O dobro de passos, cada um \(\sqrt2\) vezes menor, mantém a variância exatamente em \(t\).</div>
</div>

<div class="quiz" data-correta="3">
  <p>No passeio \(S_n\) com passos \(\pm1\), qual é \(\operatorname{Var}(S_{50})\)?</p>
  <ol><li>1</li><li>\(\sqrt{50}\)</li><li>50</li></ol>
  <div class="explica">Cada passo tem variância 1 e eles são independentes, então as variâncias somam: \(50\cdot 1=50\).</div>
</div>

<div class="sintese"><ul>
  <li>Passeio aleatório simétrico: \(S_n=Y_1+\dots+Y_n\) tem média \(0\) e variância \(n\).</li>
  <li>Reescala correta: tempo \(\delta\) e espaço \(\Delta x=\sqrt\delta\), gerando \(W_\delta(t)=\sqrt\delta\,S_{\lfloor t/\delta\rfloor}\) com variância \(\to t\).</li>
  <li>Pelo TLC, no limite \(\delta\to 0\) nasce o movimento browniano, com \(W(t)\sim N(0,t)\) e incrementos independentes.</li>
</ul></div>
`,
    },
    {
      id: "11-13",
      titulo: "Movimento browniano: definição e propriedades",
      fonte: "https://www.probabilitycourse.com/chapter11/11_4_2_definition_and_some_properties.php",
      html: String.raw`
<p>Agora que vimos como o movimento browniano nasce do passeio aleatório, podemos trabalhar direto com o processo-limite — sem precisar voltar aos passos discretos. Quais são as regras oficiais que definem o movimento browniano padrão?</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>movimento browniano padrão</b> (também chamado de <b>processo de Wiener</b>) \(W(t)\), para \(t\ge 0\), é totalmente caracterizado por <b>quatro propriedades</b>. Qualquer conta de probabilidade ou covariância sai direto delas.</p></div>

<ol>
  <li><b>Começa na origem:</b> \(W(0)=0\).</li>
  <li><b>Incrementos independentes:</b> deslocamentos em intervalos de tempo disjuntos são independentes — \(W(t_2)-W(t_1)\) não influencia \(W(t_4)-W(t_3)\) quando \(t_1&lt;t_2\le t_3&lt;t_4\). (Por isso \(W(t)\) também tem a propriedade de Markov!)</li>
  <li><b>Incrementos estacionários e normais:</b> para quaisquer \(0\le s&lt;t\), o deslocamento na janela \((s,t]\) segue \(W(t)-W(s)\sim N(0,\,t-s)\). Note que a <b>variância</b> cresce linearmente com o tempo decorrido (\(t-s\)), enquanto o <b>desvio padrão</b> cresce como \(\sqrt{t-s}\).</li>
  <li><b>Trajetórias contínuas:</b> o gráfico de \(W(t)\) não tem saltos (dá para desenhar sem tirar o lápis do papel), mas é tão "tremido" em qualquer zoom que <b>não tem derivada em ponto nenhum</b>.</li>
</ol>

<p>Colocando \(s=0\) na propriedade 3 (e usando \(W(0)=0\)), obtemos imediatamente a distribuição marginal em qualquer instante \(t\): \(W(t)\sim N(0,t)\).</p>

<div class="formula">\[ W(t)\sim N(0,t),\qquad \operatorname{Cov}\big(W(s),W(t)\big)=\min(s,t) \]</div>

<p><b>Por que a covariância é \(\min(s,t)\)?</b> Vamos deduzir em três linhas — e esse mesmo truque vai resolver metade dos exercícios de browniano! Suponha \(s\le t\). Reescreva \(W(t)\) separando o "passado até \(s\)" do "incremento novo de \(s\) até \(t\)":</p>

<p>\[ W(t) = W(s) + \big[W(t)-W(s)\big]. \]</p>

<p>Agora aplique a covariância com \(W(s)\):</p>
<p>\[ \operatorname{Cov}\big(W(s),W(t)\big) = \operatorname{Cov}\big(W(s),\,W(s)\big) + \underbrace{\operatorname{Cov}\big(W(s),\,W(t)-W(s)\big)}_{=\,0\text{ (independentes!)}} = \operatorname{Var}\big(W(s)\big) = s. \]</p>
<p>Se \(t&lt;s\), trocamos os papéis e obtemos \(t\). Nos dois casos, \(\operatorname{Cov}(W(s),W(t))=\min(s,t)\) — exatamente a duração do trecho de passado que os dois instantes compartilham!</p>

<div class="atencao"><p><b>Pegadinha clássica:</b> os <i>incrementos</i> em intervalos disjuntos são independentes, mas \(W(s)\) e \(W(t)\) em si <b>não</b> são independentes, porque ambos carregam toda a trajetória até \(\min(s,t)\). Sempre que aparecer uma soma ou condição envolvendo tempos diferentes (como \(W(1)+W(3)\)), <b>quebre tudo em incrementos disjuntos</b> antes de calcular!</p></div>

<div class="exemplo"><h4>Exemplo: três contas típicas com \(W(t)\)</h4>
<p><b>(a) Probabilidade simples:</b> calcule \(P(W(4)&gt;2)\). Como \(W(4)\sim N(0,4)\), a média é \(0\) e o desvio padrão é \(\sqrt{4}=2\). Padronizando para \(Z\sim N(0,1)\):</p>
<p>\[ P(W(4)&gt;2) = P\!\left(Z&gt;\frac{2-0}{2}\right) = P(Z&gt;1) \approx 0{,}159. \]</p>

<p><b>(b) Probabilidade condicional:</b> sabendo que \(W(1)=1\), qual a chance de \(W(3)&gt;2\)? Escreva \(W(3) = W(1) + [W(3)-W(1)]\). Como já sabemos que \(W(1)=1\), o evento \(W(3)&gt;2\) equivale a \(1 + [W(3)-W(1)]&gt;2\), isto é, \(W(3)-W(1)&gt;1\). Pela independência dos incrementos, \(W(3)-W(1)\sim N(0,\,3-1)=N(0,2)\) não se altera por sabermos \(W(1)=1\). Logo (com desvio padrão \(\sqrt{2}\approx 1{,}414\)):</p>
<p>\[ P(W(3)&gt;2\mid W(1)=1) = P\big(W(3)-W(1)&gt;1\big) = P\!\left(Z&gt;\frac{1}{\sqrt{2}}\right) \approx P(Z&gt;0{,}707) \approx 0{,}240. \]</p>

<p><b>(c) Variância de uma combinação:</b> calcule \(\operatorname{Var}(W(1)+W(3))\). Não podemos somar as variâncias direto porque \(W(1)\) e \(W(3)\) são dependentes! Então quebramos em incrementos disjuntos:</p>
<p>\[ W(1)+W(3) = W(1) + \Big(W(1)+[W(3)-W(1)]\Big) = 2W(1) + [W(3)-W(1)]. \]</p>
<p>Agora sim, os dois termos são independentes! Como \(\operatorname{Var}(aX)=a^2\operatorname{Var}(X)\):</p>
<p>\[ \operatorname{Var}(W(1)+W(3)) = 2^2\operatorname{Var}(W(1)) + \operatorname{Var}(W(3)-W(1)) = 4\cdot 1 + 2 = 6. \]</p></div>

<div class="viz" data-viz="passeio" data-params='{"tipo": "browniano", "caminhos": 6}'></div>

<div class="quiz" data-correta="1">
  <p>Quanto vale \(\operatorname{Cov}(W(2),W(5))\)?</p>
  <ol><li>2</li><li>5</li><li>7</li><li>10</li></ol>
  <div class="explica">Pela fórmula da covariância, \(\operatorname{Cov}(W(s),W(t))=\min(s,t)=\min(2,5)=2\).</div>
</div>

<div class="quiz" data-correta="3">
  <p>\(P(W(9)&lt;3)\) é aproximadamente:</p>
  <ol><li>0,50</li><li>0,16</li><li>0,84</li><li>0,98</li></ol>
  <div class="explica">\(W(9)\sim N(0,9)\) tem desvio padrão \(\sqrt{9}=3\). Logo \(P(W(9)&lt;3)=P(Z&lt;3/3)=P(Z&lt;1)\approx 0{,}841\).</div>
</div>

<div class="sintese"><ul>
  <li>Quatro regras de \(W(t)\): \(W(0)=0\), incrementos independentes, \(W(t)-W(s)\sim N(0,t-s)\) e trajetórias contínuas.</li>
  <li>Consequências diretas: \(W(t)\sim N(0,t)\) (desvio padrão \(\sqrt{t}\)) e \(\operatorname{Cov}(W(s),W(t))=\min(s,t)\).</li>
  <li>Truque mestre: para qualquer soma ou condicional com tempos diferentes, decomponha em incrementos disjuntos.</li>
</ul></div>
`,
    },
    {
      id: "11-14",
      titulo: "Exercícios",
      fonte: "https://www.probabilitycourse.com/chapter11/11_5_0_end_of_chapter_problems.php",
      html: String.raw`
<p>Faça com calma, de lápis na mão. Tente montar as equações de cada problema antes de abrir a dica ou a solução. A ordem acompanha o capítulo: primeiro Poisson (1 a 5), depois Markov em tempo discreto (6 a 10), Markov em tempo contínuo (11 e 12) e, por fim, movimento browniano (13 e 14).</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Uma API recebe pedidos como um processo de Poisson de taxa 6 por hora. Qual a probabilidade de chegarem exatamente 2 pedidos em 20 minutos? E de chegar pelo menos 1?</p>
  <details><summary>Dica</summary><p>Converta 20 minutos para horas para ficar na mesma unidade de \(\lambda\), e então calcule \(\lambda t\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Passo 1 (unidades):</b> a taxa é \(\lambda=6\) pedidos por <i>hora</i>, e a janela é \(t=20\text{ min}=\frac{20}{60}=\frac{1}{3}\) de hora. Logo o número médio de pedidos na janela é \(\lambda t = 6\cdot\frac{1}{3}=2\), e a contagem segue \(N\sim\text{Poisson}(2)\).</p>
    <p><b>Passo 2 (exatamente 2 pedidos):</b></p>
    <p>\[ P(N=2)=e^{-2}\frac{2^2}{2!}=e^{-2}\frac{4}{2}=2e^{-2}\approx 0{,}271. \]</p>
    <p><b>Passo 3 (pelo menos 1 pedido):</b> use o complementar ("pelo menos 1" é o oposto de "nenhum"):</p>
    <p>\[ P(N\ge 1)=1-P(N=0)=1-e^{-2}\approx 1-0{,}135=0{,}865. \]</p>
    <p><b>Resposta:</b> \(\approx 0{,}271\) e \(\approx 0{,}865\).</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Num servidor, os acessos formam um processo de Poisson de taxa 0,5 por minuto. Qual a probabilidade de o próximo acesso demorar mais de 4 minutos? Qual o instante médio do 5º acesso?</p>
  <details><summary>Dica</summary><p>Tempos entre chegadas seguem \(\text{Exp}(\lambda)\), com \(P(X&gt;x)=e^{-\lambda x}\) e média \(1/\lambda\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Parte 1:</b> o tempo \(X\) até o próximo acesso segue \(\text{Exp}(0{,}5)\). Como já está tudo em minutos:</p>
    <p>\[ P(X&gt;4)=e^{-0{,}5\cdot 4}=e^{-2}\approx 0{,}135. \]</p>
    <p>(Note que isso também equivale a \(P(N(4)=0)=e^{-0{,}5\cdot 4}=e^{-2}\), pela dualidade contar × esperar!)</p>
    <p><b>Parte 2:</b> o instante do 5º acesso é a soma de 5 esperas independentes \(\text{Exp}(0{,}5)\), ou seja, \(T_5\sim\text{Gamma}(5;\,0{,}5)\). Cada espera tem média \(1/0{,}5=2\) minutos, logo:</p>
    <p>\[ E[T_5]=\frac{5}{0{,}5}=10\text{ minutos}. \]</p>
    <p><b>Resposta:</b> \(\approx 0{,}135\); 10 minutos.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Uma loja recebe clientes como Poisson de taxa 20 por hora. Cada cliente paga com cartão com probabilidade 0,35, de forma independente. Em 15 minutos, qual a probabilidade de (a) nenhum pagamento em cartão; (b) haver pelo menos um pagamento em cartão <b>e</b> pelo menos um em dinheiro?</p>
  <details><summary>Dica</summary><p>Use a divisão de Poisson: cartão e dinheiro formam dois processos de Poisson <b>independentes</b>. Não esqueça que 15 minutos = \(0{,}25\) hora.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Passo 1 (divisão):</b> como cada chegada é sorteada independentemente, os dois tipos viram processos de Poisson independentes:</p>
    <ul>
      <li><b>Cartão:</b> taxa \(\lambda_C = 0{,}35\cdot 20 = 7\) por hora. Em \(t=15/60=0{,}25\) h, média \(= 7\cdot 0{,}25 = 1{,}75\).</li>
      <li><b>Dinheiro:</b> taxa \(\lambda_D = 0{,}65\cdot 20 = 13\) por hora. Em \(t=0{,}25\) h, média \(= 13\cdot 0{,}25 = 3{,}25\).</li>
    </ul>
    <p><b>(a) Nenhum pagamento em cartão:</b> \(P(N_C=0)=e^{-1{,}75}\approx 0{,}174\).</p>
    <p><b>(b) Pelo menos 1 de cada:</b> graças à independência entre \(N_C\) e \(N_D\), multiplicamos as probabilidades dos dois eventos:</p>
    <p>\[ P(N_C\ge 1\text{ e }N_D\ge 1) = P(N_C\ge 1)\cdot P(N_D\ge 1) = (1-e^{-1{,}75})(1-e^{-3{,}25}) \approx 0{,}826\cdot 0{,}961 \approx 0{,}794. \]</p>
    <p><b>Resposta:</b> (a) \(\approx 0{,}174\); (b) \(\approx 0{,}794\).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Chegadas de um processo de Poisson não homogêneo têm intensidade \(\lambda(t)=3-t\) para \(0\le t\le 3\) (por hora). Qual a média de chegadas em \([1,3]\) e a probabilidade de não haver nenhuma nesse intervalo?</p>
  <details><summary>Dica</summary><p>A média é a integral (área sob a curva) da intensidade na janela \([1,3]\), e a contagem nessa janela segue uma Poisson com essa média.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Passo 1 (média = área sob a curva):</b></p>
    <p>\[ \mu = \int_1^3 (3-t)\,dt = \left[3t-\frac{t^2}{2}\right]_1^3 = \left(9-\frac{9}{2}\right)-\left(3-\frac{1}{2}\right) = 4{,}5 - 2{,}5 = 2. \]</p>
    <p>(Dica geométrica: o gráfico de \(\lambda(t)=3-t\) em \([1,3]\) é um triângulo de base \(3-1=2\) e altura \(\lambda(1)=2\), cuja área é \(\frac{2\cdot 2}{2}=2\)!)</p>
    <p><b>Passo 2 (probabilidade de nenhuma chegada):</b> a contagem em \([1,3]\) segue \(\text{Poisson}(2)\), logo:</p>
    <p>\[ P(N(3)-N(1)=0) = e^{-2} \approx 0{,}135. \]</p>
    <p><b>Resposta:</b> média 2; probabilidade \(\approx 0{,}135\).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>5.</b> Dois processos de Poisson independentes: tipo 1 com taxa 2 por minuto e tipo 2 com taxa 3 por minuto. (a) Qual a probabilidade de as três primeiras chegadas (somando os dois processos) serem todas do tipo 1? (b) Qual o tempo médio até a primeira chegada de qualquer tipo?</p>
  <details><summary>Dica</summary><p>Na fusão, as taxas se somam, e cada chegada tem probabilidade \(\lambda_1/(\lambda_1+\lambda_2)\) de ser do tipo 1, independentemente das outras.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Fundindo os dois processos independentes, obtemos um único processo de Poisson com taxa total \(\lambda = \lambda_1 + \lambda_2 = 2 + 3 = 5\) por minuto.</p>
    <p><b>(a) Três primeiras do tipo 1:</b> a cada chegada, pela corrida das duas exponenciais, a chance de ser do tipo 1 é \(p = \frac{\lambda_1}{\lambda_1+\lambda_2} = \frac{2}{5} = 0{,}4\). Pela falta de memória, o tipo de cada chegada é independente das anteriores:</p>
    <p>\[ P(\text{3 primeiras serem do tipo 1}) = \left(\frac{2}{5}\right)^3 = \frac{8}{125} = 0{,}064. \]</p>
    <p><b>(b) Tempo médio até a 1ª chegada de qualquer tipo:</b> como o processo fundido é \(PP(5)\), o tempo até a primeira chegada segue \(\text{Exp}(5)\), cuja média é \(1/5 = 0{,}2\) minuto (12 segundos).</p>
    <p><b>Resposta:</b> (a) 0,064; (b) 0,2 minuto.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>6.</b> Seja \(P=\begin{pmatrix}a&0{,}3&0{,}2\\0{,}1&0{,}1&b\\0{,}5&0{,}25&0{,}25\end{pmatrix}\) uma matriz de transição. Determine \(a\) e \(b\) e calcule \(P(X_1=2,\,X_2=3\mid X_0=1)\).</p>
  <details><summary>Dica</summary><p>Cada linha de uma matriz de transição soma 1. Para a probabilidade da sequência, multiplique as transições passo a passo (\(1\to 2\) e depois \(2\to 3\)).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Passo 1 (linhas somam 1):</b></p>
    <ul>
      <li>Linha 1: \(a + 0{,}3 + 0{,}2 = 1 \;\Longrightarrow\; a = 1 - 0{,}5 = 0{,}5\).</li>
      <li>Linha 2: \(0{,}1 + 0{,}1 + b = 1 \;\Longrightarrow\; b = 1 - 0{,}2 = 0{,}8\).</li>
    </ul>
    <p><b>Passo 2 (probabilidade do caminho \(1\to 2\to 3\)):</b> pela propriedade de Markov, multiplicamos as entradas correspondentes (linha = origem, coluna = destino):</p>
    <p>\[ P(X_1=2,\,X_2=3\mid X_0=1) = p_{12}\cdot p_{23} = 0{,}3\cdot 0{,}8 = 0{,}24. \]</p>
    <p><b>Resposta:</b> \(a=0{,}5\), \(b=0{,}8\), probabilidade 0,24.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Um aluno alterna entre Estudando (E) e Distraído (D), com \(P=\begin{pmatrix}0{,}6&0{,}4\\0{,}3&0{,}7\end{pmatrix}\). Se começa estudando, qual a probabilidade de estar estudando dois dias depois? E no longo prazo?</p>
  <details><summary>Dica</summary><p>Para 2 passos, some os dois caminhos possíveis (\(E\to E\to E\) e \(E\to D\to E\)). Para o longo prazo, use o equilíbrio \(\pi_E\,p_{ED} = \pi_D\,p_{DE}\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Parte 1 (dois dias depois):</b> saindo de E, há duas rotas para terminar em E no dia 2 (passar por E ou passar por D no dia 1). Pela probabilidade total (ou entrada (E, E) de \(P^2\)):</p>
    <p>\[ P(X_2=E\mid X_0=E) = p_{EE}p_{EE} + p_{ED}p_{DE} = 0{,}6\cdot 0{,}6 + 0{,}4\cdot 0{,}3 = 0{,}36 + 0{,}12 = 0{,}48. \]</p>
    <p><b>Parte 2 (longo prazo):</b> a cadeia é irredutível e aperiódica (tem laços), logo converge para a estacionária \(\pi\). Pelo balanço entre os dois estados (com \(a=0{,}4\) e \(b=0{,}3\)):</p>
    <p>\[ 0{,}4\,\pi_E = 0{,}3\,\pi_D \;\Longrightarrow\; \pi_E = \frac{0{,}3}{0{,}4+0{,}3} = \frac{3}{7} \approx 0{,}429. \]</p>
    <p><b>Resposta:</b> 0,48; no longo prazo, 3/7 (\(\approx 42{,}9\%\)).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>8.</b> Encontre a distribuição estacionária de \(P=\begin{pmatrix}0{,}5&0{,}5&0\\0{,}25&0{,}5&0{,}25\\0&0{,}5&0{,}5\end{pmatrix}\) e diga se \(P^n\) converge a ela.</p>
  <details><summary>Dica</summary><p>Monte \(\pi P=\pi\) coluna por coluna: a 1ª e a 3ª colunas são bem simples e dão \(\pi_1\) e \(\pi_3\) em função de \(\pi_2\). Depois use \(\pi_1+\pi_2+\pi_3=1\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Passo 1 (sistema \(\pi P=\pi\)):</b></p>
    <ul>
      <li>1ª coluna: \(0{,}5\pi_1 + 0{,}25\pi_2 = \pi_1 \;\Longrightarrow\; 0{,}25\pi_2 = 0{,}5\pi_1 \;\Longrightarrow\; \pi_2 = 2\pi_1\).</li>
      <li>3ª coluna: \(0{,}25\pi_2 + 0{,}5\pi_3 = \pi_3 \;\Longrightarrow\; 0{,}25\pi_2 = 0{,}5\pi_3 \;\Longrightarrow\; \pi_3 = \frac{1}{2}\pi_2 = \pi_1\).</li>
    </ul>
    <p>(Note que descartamos a 2ª coluna por ser redundante — vamos usá-la só para conferir no final.)</p>
    <p><b>Passo 2 (normalização):</b> \(\pi_1+\pi_2+\pi_3=1 \Rightarrow \pi_1 + 2\pi_1 + \pi_1 = 4\pi_1 = 1 \Rightarrow \pi_1=1/4\). Logo \(\pi_2=1/2\) e \(\pi_3=1/4\).</p>
    <p><b>Conferência na 2ª coluna:</b> \(0{,}5(1/4)+0{,}5(1/2)+0{,}5(1/4)=1/8+1/4+1/8=1/2=\pi_2\). Bate!</p>
    <p><b>Convergência:</b> todos os estados se alcançam (1 \(\leftrightarrow\) 2 \(\leftrightarrow\) 3), logo a cadeia é <b>irredutível</b>; além disso, todos têm laço (\(p_{ii}=0{,}5&gt;0\)), logo é <b>aperiódica</b>. Como é finita, \(P^n\) converge para \(\pi\).</p>
    <p><b>Resposta:</b> \(\pi=(1/4,\,1/2,\,1/4)\); sim, converge.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9.</b> Cadeia com 4 estados e \(P=\begin{pmatrix}0{,}5&0{,}5&0&0\\0{,}5&0{,}5&0&0\\0{,}25&0{,}25&0{,}25&0{,}25\\0&0&0&1\end{pmatrix}\). (a) Classifique os estados e diga se a cadeia é irredutível. (b) Partindo do estado 3, qual a probabilidade de ser absorvida no estado 4?</p>
  <details><summary>Dica</summary><p>Para (a), veja de onde sai seta para onde. Para (b), aplique a regra do primeiro passo a partir do estado 3, sabendo que de 1 e 2 nunca se chega ao 4.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>(a) Classificação:</b></p>
    <ul>
      <li><b>Estados 1 e 2:</b> só têm setas entre si (nenhuma seta sai para 3 ou 4). Formam uma classe fechada e finita: <b>recorrentes</b> (e aperiódicos, pois têm laços de \(0{,}5\)).</li>
      <li><b>Estado 4:</b> tem \(p_{44}=1\). É <b>absorvente</b> (recorrente e aperiódico).</li>
      <li><b>Estado 3:</b> tem setas saindo para 1, 2 e 4, e nenhum deles volta para 3. Portanto, <b>3 é transitório</b>.</li>
    </ul>
    <p>Como existem três classes distintas (\(\{1,2\}\), \(\{3\}\) e \(\{4\}\)), a cadeia <b>não</b> é irredutível.</p>
    <p><b>(b) Chance de absorção no estado 4 partindo de 3:</b> seja \(a_i\) a probabilidade de acabar em 4 começando em \(i\). Pelas condições de contorno, \(a_4=1\) e \(a_1=a_2=0\) (quem entra em \(\{1,2\}\) fica preso lá e nunca alcança 4). Dando um passo a partir de 3:</p>
    <p>\[ a_3 = 0{,}25\,a_1 + 0{,}25\,a_2 + 0{,}25\,a_3 + 0{,}25\,a_4 = 0 + 0 + 0{,}25\,a_3 + 0{,}25\cdot 1. \]</p>
    <p>Passando \(0{,}25\,a_3\) para a esquerda: \(0{,}75\,a_3 = 0{,}25 \;\Longrightarrow\; a_3 = \frac{0{,}25}{0{,}75} = \frac{1}{3}\).</p>
    <p><b>Resposta:</b> 3 transitório, 4 absorvente, {1,2} recorrente (não irredutível); probabilidade 1/3.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>10.</b> Ruína do apostador com estados 0 a 4, passos de \(\pm1\) com probabilidade 1/2, e 0 e 4 absorventes. (a) Qual a probabilidade de atingir 4 antes de 0 partindo de 1? (b) Qual o número médio de passos até a absorção partindo de 2?</p>
  <details><summary>Dica</summary><p>(a) Monte \(a_i=\tfrac12(a_{i-1}+a_{i+1})\) para \(i=1,2,3\) com \(a_0=0, a_4=1\). (b) Monte \(t_i=1+\tfrac12(t_{i-1}+t_{i+1})\) com \(t_0=t_4=0\), e aproveite a simetria \(t_1=t_3\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>(a) Probabilidade de atingir 4 (com \(a_0=0\) e \(a_4=1\)):</b></p>
    <ul>
      <li>\(a_1 = \tfrac12 a_0 + \tfrac12 a_2 = \tfrac12 a_2\)</li>
      <li>\(a_2 = \tfrac12 a_1 + \tfrac12 a_3\)</li>
      <li>\(a_3 = \tfrac12 a_2 + \tfrac12 a_4 = \tfrac12 a_2 + \tfrac12\)</li>
    </ul>
    <p>Substituindo \(a_1\) e \(a_3\) na equação do meio (\(a_2\)):</p>
    <p>\[ a_2 = \frac{1}{2}\left(\frac{1}{2}a_2\right) + \frac{1}{2}\left(\frac{1}{2}a_2 + \frac{1}{2}\right) = \frac{1}{2}a_2 + \frac{1}{4} \;\Longrightarrow\; \frac{1}{2}a_2 = \frac{1}{4} \;\Longrightarrow\; a_2 = \frac{1}{2}. \]</p>
    <p>Voltando para \(a_1\): \(a_1 = \tfrac12 a_2 = \frac{1}{4}\) (e \(a_3 = \frac{3}{4}\) — no jogo justo, a chance de bater a meta \(N\) saindo de \(i\) é sempre \(i/N\)).</p>
    <p><b>(b) Tempo médio até a absorção (com \(t_0=0\) e \(t_4=0\)):</b></p>
    <ul>
      <li>\(t_1 = 1 + \tfrac12 t_0 + \tfrac12 t_2 = 1 + \tfrac12 t_2\)</li>
      <li>\(t_2 = 1 + \tfrac12 t_1 + \tfrac12 t_3\)</li>
      <li>\(t_3 = 1 + \tfrac12 t_2 + \tfrac12 t_4 = 1 + \tfrac12 t_2\)</li>
    </ul>
    <p>Repare que \(t_1 = t_3\) (simetria total entre estar a 1 passo de 0 ou a 1 passo de 4). Assim \(t_2 = 1 + t_1\). Substituindo na equação de \(t_1\):</p>
    <p>\[ t_1 = 1 + \frac{1}{2}(1 + t_1) = \frac{3}{2} + \frac{1}{2}t_1 \;\Longrightarrow\; \frac{1}{2}t_1 = \frac{3}{2} \;\Longrightarrow\; t_1 = 3. \]</p>
    <p>Logo \(t_2 = 1 + 3 = 4\) passos em média.</p>
    <p><b>Resposta:</b> (a) 1/4; (b) 4 passos.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>11.</b> Um servidor falha com taxa 0,1 por hora (quando ligado) e é reparado com taxa 0,9 por hora. (a) Que fração do tempo ele fica no ar no longo prazo? (b) Partindo de recém-reparado, qual a probabilidade de funcionar 5 horas sem falhar? (c) Qual a duração média de um reparo?</p>
  <details><summary>Dica</summary><p>CTMC de dois estados com \(\alpha=0{,}1\) e \(\beta=0{,}9\): \(\pi_{\text{no ar}}=\beta/(\alpha+\beta)\), tempo no ar \(\sim\text{Exp}(\alpha)\) e tempo de reparo \(\sim\text{Exp}(\beta)\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Identificamos as taxas: falha \(\alpha=0{,}1\text{ h}^{-1}\) e reparo \(\beta=0{,}9\text{ h}^{-1}\).</p>
    <p><b>(a) Fração no ar:</b> pelo balanço \(\alpha\pi_{\text{ar}} = \beta\pi_{\text{reparo}}\), temos:</p>
    <p>\[ \pi_{\text{ar}} = \frac{\beta}{\alpha+\beta} = \frac{0{,}9}{0{,}1+0{,}9} = \frac{0{,}9}{1{,}0} = 0{,}9 \text{ (ou } 90\%\text{)}. \]</p>
    <p><b>(b) Funcionar 5 horas sem falhar:</b> o tempo contínuo no ar segue \(\text{Exp}(0{,}1)\), então:</p>
    <p>\[ P(T_{\text{ar}}&gt;5) = e^{-0{,}1\cdot 5} = e^{-0{,}5} \approx 0{,}607. \]</p>
    <p><b>(c) Duração média do reparo:</b> o reparo segue \(\text{Exp}(0{,}9)\), cuja média é \(1/0{,}9 = 10/9 \approx 1{,}11\) hora.</p>
    <p><b>Resposta:</b> (a) 90%; (b) \(\approx 0{,}607\); (c) \(\approx 1{,}11\) h.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>12.</b> Uma CTMC tem \(G=\begin{pmatrix}-2&1&1\\2&-3&1\\0&3&-3\end{pmatrix}\). (a) Ache a distribuição estacionária. (b) Ao deixar o estado 2, com que probabilidade vai ao estado 1? Quanto tempo, em média, permanece no estado 2 a cada visita?</p>
  <details><summary>Dica</summary><p>(a) Resolva \(\pi G=0\) coluna por coluna e substitua uma equação por \(\pi_1+\pi_2+\pi_3=1\). (b) Leia a linha 2 de \(G\): \(\nu_2=-g_{22}\) e \(p_{21}=q_{21}/\nu_2\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>(a) Distribuição estacionária (\(\pi G=0\)):</b> escrevemos as equações das colunas 1 e 3 (as mais curtas):</p>
    <ul>
      <li><b>Coluna 1:</b> \(-2\pi_1 + 2\pi_2 + 0\pi_3 = 0 \;\Longrightarrow\; 2\pi_2 = 2\pi_1 \;\Longrightarrow\; \pi_2 = \pi_1\).</li>
      <li><b>Coluna 3:</b> \(\pi_1 + \pi_2 - 3\pi_3 = 0 \;\Longrightarrow\; \pi_1 + \pi_1 = 3\pi_3 \;\Longrightarrow\; \pi_3 = \frac{2}{3}\pi_1\).</li>
    </ul>
    <p>Usando a normalização \(\pi_1+\pi_2+\pi_3=1\):</p>
    <p>\[ \pi_1 + \pi_1 + \frac{2}{3}\pi_1 = \frac{8}{3}\pi_1 = 1 \;\Longrightarrow\; \pi_1 = \frac{3}{8},\quad \pi_2 = \frac{3}{8},\quad \pi_3 = \frac{2}{3}\cdot\frac{3}{8} = \frac{1}{4}. \]</p>
    <p>Conferência na coluna 2: \(\pi_1 - 3\pi_2 + 3\pi_3 = \frac{3}{8} - \frac{9}{8} + \frac{6}{8} = 0\). Perfeito!</p>
    <p><b>(b) Dinâmica no estado 2 (olhando a linha 2: \(2,\,-3,\,1\)):</b> a taxa total de saída é \(\nu_2 = -g_{22} = 3\) (que é \(q_{21}+q_{23}=2+1\)).</p>
    <ul>
      <li>Probabilidade de saltar para o estado 1: \(p_{21} = q_{21}/\nu_2 = 2/3\).</li>
      <li>Tempo médio de permanência no estado 2: \(1/\nu_2 = 1/3\) de unidade de tempo.</li>
    </ul>
    <p><b>Resposta:</b> (a) \(\pi=(3/8,\,3/8,\,1/4)\); (b) 2/3 e 1/3 de unidade de tempo.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>13.</b> Para o movimento browniano padrão, calcule \(P(W(9)&lt;3)\) e \(P(|W(9)|&lt;6)\).</p>
  <details><summary>Dica</summary><p>\(W(9)\sim N(0,9)\), logo tem média 0 e desvio padrão \(\sqrt{9}=3\). Padronize dividindo por 3.</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p>Como \(W(9)\sim N(0,9)\), temos \(\mu=0\) e \(\sigma=\sqrt{9}=3\). Padronizando com \(Z=W(9)/3\sim N(0,1)\):</p>
    <ul>
      <li>\(P(W(9)&lt;3) = P\!\left(Z&lt;\frac{3}{3}\right) = P(Z&lt;1) \approx 0{,}841\).</li>
      <li>\(P(|W(9)|&lt;6) = P(-6&lt;W(9)&lt;6) = P(-2&lt;Z&lt;2) = P(|Z|&lt;2) \approx 0{,}954\).</li>
    </ul>
    <p><b>Resposta:</b> \(\approx 0{,}841\) e \(\approx 0{,}954\).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>14.</b> Seja \(W\) um movimento browniano padrão e \(X=W(2)+W(5)\). Calcule \(\operatorname{Var}(X)\), \(\operatorname{Cov}(W(2),W(5))\) e a correlação entre \(W(2)\) e \(W(5)\).</p>
  <details><summary>Dica</summary><p>Quebre \(X\) em incrementos disjuntos: \(X=2W(2)+[W(5)-W(2)]\), que são independentes! A covariância é \(\min(s,t)\).</p></details>
  <details class="solucao"><summary>Solução</summary>
    <p><b>Passo 1 (variância de \(X\)):</b> reescrevemos \(W(5)=W(2)+[W(5)-W(2)]\), logo:</p>
    <p>\[ X = W(2)+W(5) = 2W(2) + [W(5)-W(2)]. \]</p>
    <p>Como \(W(2)\) e \(W(5)-W(2)\) são independentes, com variâncias \(2\) e \(5-2=3\), respectivamente:</p>
    <p>\[ \operatorname{Var}(X) = 2^2\operatorname{Var}(W(2)) + \operatorname{Var}(W(5)-W(2)) = 4\cdot 2 + 3 = 11. \]</p>
    <p><b>Passo 2 (covariância):</b> \(\operatorname{Cov}(W(2),W(5)) = \min(2,5) = 2\).</p>
    <p><b>Passo 3 (correlação):</b> dividimos a covariância pelo produto dos desvios padrão (\(\sqrt{2}\) e \(\sqrt{5}\)):</p>
    <p>\[ \rho = \frac{\operatorname{Cov}(W(2),W(5))}{\sqrt{\operatorname{Var}(W(2))\cdot\operatorname{Var}(W(5))}} = \frac{2}{\sqrt{2\cdot 5}} = \frac{2}{\sqrt{10}} = \sqrt{\frac{2}{5}} \approx 0{,}632. \]</p>
    <p><b>Resposta:</b> 11; 2; \(\approx 0{,}632\).</p></details>
</div>
`,
    },
    {
      id: "11-15",
      titulo: "Resumo do capítulo",
      fonte: "https://www.probabilitycourse.com/chapter11/11_0_0_intro.php",
      html: String.raw`
<p>Tabela-cola para revisão rápida antes de exercícios ou provas.</p>

<table>
  <tr><th>Tema</th><th>Ideia principal</th><th>Fórmula-chave</th></tr>
  <tr><td>Processo de contagem</td><td>\(N(t)\) = eventos em \([0,t]\); escada crescente</td><td>incremento \(N(t)-N(s)\)</td></tr>
  <tr><td>Processo de Poisson</td><td>chegadas ao acaso; incrementos independentes</td><td>\(N(t)\sim\text{Poisson}(\lambda t)\)</td></tr>
  <tr><td>Tempos entre chegadas</td><td>independentes e sem memória</td><td>\(X_i\sim\text{Exp}(\lambda)\); \(T_n\sim\text{Gamma}(n,\lambda)\)</td></tr>
  <tr><td>Fusão e divisão</td><td>soma de taxas; sorteio independente de tipos</td><td>\(\lambda_1+\lambda_2\); \(p\lambda\) e \((1-p)\lambda\); corrida \(\lambda_1/(\lambda_1+\lambda_2)\)</td></tr>
  <tr><td>Poisson não homogêneo</td><td>taxa \(\lambda(t)\); sem estacionariedade; rarefação</td><td>média \(=\int\lambda(u)\,du\)</td></tr>
  <tr><td>Cadeia de Markov</td><td>futuro depende só do estado atual; linha = origem, coluna = destino</td><td>\(p_{ij}=P(X_{n+1}=j\mid X_n=i)\); linhas somam 1</td></tr>
  <tr><td>Distribuição em \(n\) passos</td><td>Lei da Probabilidade Total em matriz</td><td>\(\pi^{(n)}=\pi^{(0)}P^n\); \(P^{m+n}=P^mP^n\)</td></tr>
  <tr><td>Classificação de estados</td><td>classes; recorrente, transitório, absorvente; período</td><td>\(d(i)=\operatorname{mdc}\{n:(P^n)_{ii}&gt;0\}\)</td></tr>
  <tr><td>Absorção</td><td>regra do primeiro passo (recursão linear)</td><td>\(a_i=\sum p_{ik}a_k\); \(t_i=1+\sum p_{ik}t_k\)</td></tr>
  <tr><td>Estacionária e limite</td><td>equilíbrio dinâmico; finita + irredutível + aperiódica \(\Rightarrow\) limite</td><td>\(\pi P=\pi\), \(\sum\pi_j=1\)</td></tr>
  <tr><td>CTMC</td><td>permanência exponencial e corrida de relógios</td><td>\(\nu_i=\sum_{j\ne i}q_{ij}\); \(p_{ij}=q_{ij}/\nu_i\)</td></tr>
  <tr><td>Matriz geradora \(G\) (ou \(Q\))</td><td>taxas fora da diagonal, \(-\nu_i\) na diagonal; linhas somam 0</td><td>\(\pi G=0\), \(\sum\pi_j=1\); \(P(t)=e^{tG}\)</td></tr>
  <tr><td>Passeio e browniano</td><td>passo \(\sqrt\delta\) a cada \(\delta\) mantém variância \(=t\) (TLC)</td><td>\(W_\delta(t)=\sqrt\delta\,S_{\lfloor t/\delta\rfloor}\to N(0,t)\)</td></tr>
  <tr><td>Browniano padrão</td><td>incrementos independentes e normais; trajetória contínua</td><td>\(W(t)\sim N(0,t)\); \(\operatorname{Cov}(W(s),W(t))=\min(s,t)\)</td></tr>
</table>

<div class="sintese"><ul>
  <li><b>Contar</b> (Poisson): taxa \(\lambda\), contagens Poisson, esperas exponenciais; fusão soma taxas, divisão sorteia e gera processos independentes.</li>
  <li><b>Saltar entre estados</b> (Markov): matriz \(P\) (linhas somam 1) em tempo discreto, geradora \(G\) (linhas somam 0) em tempo contínuo; equilíbrio dado por \(\pi P=\pi\) ou \(\pi G=0\), sempre com \(\sum\pi_j=1\).</li>
  <li><b>Absorção</b>: dê um único passo, aplique a probabilidade total e resolva o sistema linear com os contornos.</li>
  <li><b>Browniano</b>: limite do passeio aleatório com passo \(\sqrt\delta\); \(W(t)\sim N(0,t)\), \(\operatorname{Cov}(W(s),W(t))=\min(s,t)\) e decomposição em incrementos disjuntos.</li>
  <li><b>Tudo conectado:</b> o Poisson é uma CTMC (pura chegada), e o browniano é o limite contínuo do passeio aleatório, que é uma cadeia de Markov!</li>
</ul></div>
`,
    },
  ],
});
