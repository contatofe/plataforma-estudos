registrarCapitulo('probabilidade', {
  n: 14,
  titulo: 'Simulação com Python',
  objetivos: [
    'Estimar probabilidades e esperanças repetindo experimentos no computador (Monte Carlo)',
    'Gerar variáveis aleatórias discretas e contínuas a partir de números uniformes',
    'Usar a transformada inversa e o método da rejeição',
    'Enxergar a LGN, o TCL e o erro de 1/√n funcionando em simulações',
    'Simular processos de Poisson, cadeias de Markov e passeios aleatórios',
  ],
  secoes: [
    // ------------------------------------------------------------------ 14-1
    {
      id: '14-1',
      titulo: 'Por que simular?',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Bem-vindo ao <b>laboratório</b> do curso! Até aqui, calculamos probabilidades com papel, lápis e fórmulas. Neste capítulo, vamos transformar essas ideias em experimentos reais no computador — e conferir na prática tudo o que aprendemos nos Capítulos 1 a 11.</p>

        <p>E fique tranquilo se você não for expert em Python: você não precisa dominar programação avançada para acompanhar. Quase todo exemplo aqui traduz um experimento aleatório diretamente em cerca de <b>cinco linhas de código</b>, e vamos explicar cada truque novo na hora em que ele aparecer.</p>

        <p>Para sentir o poder da simulação, pense numa pergunta clássica: qual é a chance de sair <b>pelo menos um 6</b> em 4 lançamentos de um dado? Essa ainda dá para fazer na mão. Mas e se um jogo tiver dez regras extras, bônus e desempates? A conta exata vira um pesadelo — enquanto o computador "joga" a partida cem mil vezes em uma fração de segundo e conta quantas vezes você ganhou.</p>

        <div class="ideia"><p><b>Ideia central (método de Monte Carlo):</b> para estimar a probabilidade \(P(A)\) de um evento, <b>repita o experimento \(N\) vezes</b> e calcule a fração de vezes em que \(A\) aconteceu. Pela Lei dos Grandes Números (Capítulo 7), quanto maior for \(N\), mais perto essa fração fica do valor exato \(P(A)\).</p></div>

        <figure class="diagrama">
          <svg viewBox="0 0 560 100" role="img" aria-label="Receita Monte Carlo em quatro passos">
            <defs><marker id="seta14" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
            <g font-size="13" text-anchor="middle" fill="currentColor">
              <rect x="6" y="25" width="116" height="50" rx="8" fill="none" stroke="var(--c1)" stroke-width="2"/><text x="64" y="47">1. Modelar</text><text x="64" y="64" font-size="11" fill="var(--muted)">regras do jogo</text>
              <rect x="150" y="25" width="116" height="50" rx="8" fill="none" stroke="var(--c2)" stroke-width="2"/><text x="208" y="47">2. Sortear</text><text x="208" y="64" font-size="11" fill="var(--muted)">N repetições</text>
              <rect x="294" y="25" width="116" height="50" rx="8" fill="none" stroke="var(--c3)" stroke-width="2"/><text x="352" y="47">3. Contar</text><text x="352" y="64" font-size="11" fill="var(--muted)">evento ocorreu?</text>
              <rect x="438" y="25" width="116" height="50" rx="8" fill="none" stroke="var(--c4)" stroke-width="2"/><text x="496" y="47">4. Estimar</text><text x="496" y="64" font-size="11" fill="var(--muted)">média dos 0 e 1</text>
            </g>
            <g stroke="currentColor" stroke-width="2" marker-end="url(#seta14)">
              <line x1="124" y1="50" x2="146" y2="50"/><line x1="268" y1="50" x2="290" y2="50"/><line x1="412" y1="50" x2="434" y2="50"/>
            </g>
          </svg>
          <figcaption>Toda simulação deste capítulo segue estes quatro passos.</figcaption>
        </figure>

        <div class="exemplo">
          <h4>Exemplo: pelo menos um 6 em 4 lançamentos</h4>
          <p>Vamos simular \(N = 100\,000\) partidas de uma só vez usando a biblioteca <b>NumPy</b>, que opera em tabelas inteiras de números rapidamente (sem precisar escrever laços lentos):</p>
          <ul>
            <li><code>rng.integers(1, 7, size=(N, 4))</code> cria uma tabela com \(N\) linhas (um jogo por linha) e 4 colunas (os 4 dados). Em Python o limite de cima fica de fora, então <code>1, 7</code> sorteia inteiros de 1 a 6.</li>
            <li><code>(dados == 6).any(axis=1)</code> usa <code>axis=1</code>, que significa <b>"olhe linha por linha"</b> (um resultado por jogo): devolve <code>True</code> se pelo menos um dos 4 dados daquela linha deu 6.</li>
            <li><code>tem_seis.mean()</code> tira a média: como <code>True</code> vale 1 e <code>False</code> vale 0, a média é exatamente a fração de jogos em que o evento ocorreu!</li>
          </ul>
        </div>

<pre class="python">import numpy as np

rng = np.random.default_rng(1)                  # gerador com semente fixa
N = 100_000                                     # número de jogos simulados

dados = rng.integers(1, 7, size=(N, 4))         # N linhas, 4 dados cada (1 a 6)
tem_seis = (dados == 6).any(axis=1)             # True se algum dado deu 6 naquela linha

print("simulado:", tem_seis.mean())
print("exato   :", 1 - (5/6)**4)                # 1 - P(nenhum 6)</pre>

        <p><b>O que observar:</b> os dois números concordam até a 2ª ou 3ª casa decimal (o valor exato é \(1 - (5/6)^4 \approx 0{,}5177\)). Se você rodar o mesmo código com <code>N = 1000</code>, o resultado vai oscilar bem mais de uma tentativa para outra — sinal de que poucas repetições deixam a estimativa "tremida".</p>

        <div class="quiz" data-correta="3">
          <p>Em uma simulação Monte Carlo, a estimativa de \(P(A)\) é:</p>
          <ol>
            <li>o número de vezes que \(A\) ocorreu</li>
            <li>o número de repetições \(N\)</li>
            <li>a fração de repetições em que \(A\) ocorreu</li>
          </ol>
          <div class="explica">É a frequência relativa: ocorrências de \(A\) divididas por \(N\). Pela Lei dos Grandes Números, essa fração converge para \(P(A)\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Monte Carlo = repetir o experimento, marcar sucesso/fracasso e tirar a média dos 0 e 1.</li>
          <li>No NumPy, <code>axis=1</code> significa "faça a conta linha por linha" (uma por simulação).</li>
          <li>Serve tanto para conferir contas teóricas quanto para resolver problemas difíceis demais para fazer na mão.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-2
    {
      id: '14-2',
      titulo: 'Números pseudoaleatórios e semente',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Talvez você já tenha se perguntado: se o computador é uma máquina que só obedece a instruções exatas, como ele consegue "sortear" um número? A resposta honesta é divertida: <b>ele não sorteia, ele finge muito bem</b>.</p>

        <p>Por trás dos bastidores, o computador usa uma fórmula determinística que pega um número, embaralha bastante e produz o próximo. A sequência resultante passa em todos os testes estatísticos de aleatoriedade — por isso chamamos de números <b>pseudoaleatórios</b>. O ponto de partida dessa receita é a <b>semente</b> (<em>seed</em>).</p>

        <div class="ideia"><p><b>Ideia central:</b> toda simulação começa com números <b>uniformes em \((0,1)\)</b>, isto é, \(U \sim \text{Unif}(0,1)\). A partir deles fabricamos qualquer outra distribuição (seções 14.4 a 14.6). Além disso, <b>mesma semente gera sempre a mesma sequência</b> — o que torna qualquer experimento 100% <b>reprodutível</b>.</p></div>

        <p>Para ver que não há nenhuma mágica, olhe um gerador clássico de brinquedo, o <b>congruencial linear</b>: ele calcula \(x_{k+1} = (a\,x_k) \bmod m\) (o operador <code>%</code> em Python pega o resto da divisão por \(m\)) e divide por \(m\) para obter \(u_k = x_k/m \in (0, 1)\).</p>

<pre class="python">import numpy as np

# gerador congruencial linear (versão didática do "minstd")
m, a = 2**31 - 1, 48271
x = 42                          # a semente inicial
u = []
for _ in range(5):
    x = (a * x) % m             # próximo estado (resto da divisão por m)
    u.append(x / m)             # normaliza para o intervalo (0, 1)
print("brinquedo:", np.round(u, 4))

# o jeito moderno do NumPy (usa um algoritmo muito mais robusto)
rng = np.random.default_rng(42)
print("numpy    :", np.round(rng.random(5), 4))

# mesma semente, exatamente a mesma sequência
print(np.round(np.random.default_rng(7).random(3), 4))
print(np.round(np.random.default_rng(7).random(3), 4))</pre>

        <p><b>O que observar:</b> as duas últimas linhas imprimem números idênticos, dígito por dígito. Troque <code>7</code> por <code>8</code> e tudo muda completamente.</p>

        <p>Mas será que esses números "parecem" mesmo uniformes e independentes? Podemos fazer dois testes visuais rápidos: um <b>histograma</b> (se for uniforme, todas as barras têm altura parecida) e um <b>gráfico de dispersão</b> de \(u_{k+1}\) contra \(u_k\) (se um número "entregasse" o próximo, veríamos linhas ou padrões em vez de uma nuvem homogênea). No código abaixo, <code>u[:-1]</code> pega todos os elementos menos o último, e <code>u[1:]</code> pega todos menos o primeiro — assim cada ponto junta um número com o seu vizinho seguinte.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
u = rng.random(10_000)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.hist(u, bins=20, density=True)
ax1.set_title("histograma: deve ser plano")
ax2.plot(u[:-1], u[1:], ".", markersize=2)
ax2.set_title("u[k+1] contra u[k]: sem padrão")
plt.tight_layout(); plt.show()</pre>

        <div class="atencao"><p><b>Pegadinha clássica:</b> crie o gerador <b>uma única vez</b> no início do seu script (<code>rng = np.random.default_rng(semente)</code>) e reutilize o mesmo objeto <code>rng</code>. Se você criar <code>default_rng(42)</code> de novo dentro de um laço <code>for</code>, ele reinicia a sequência toda vez e você acaba gerando mil cópias do mesmo sorteio!</p></div>

        <div class="quiz" data-correta="2">
          <p>Dois geradores criados com <code>default_rng(5)</code> produzem:</p>
          <ol>
            <li>sequências diferentes, pois são aleatórias</li>
            <li>exatamente a mesma sequência</li>
            <li>sequências com a mesma média, mas valores distintos</li>
          </ol>
          <div class="explica">A sequência é uma função determinística da semente. Mesma semente significa exatamente os mesmos números, na mesma ordem.</div>
        </div>

        <div class="sintese"><ul>
          <li>Números aleatórios de computador são pseudoaleatórios: vêm de fórmulas determinísticas, mas passam por sorteios genuínos.</li>
          <li><code>default_rng(semente)</code> cria o gerador; <code>rng.random()</code> entrega números uniformes em \((0,1)\).</li>
          <li>Fixe a semente para poder reproduzir seus resultados, e crie o gerador uma só vez.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-3
    {
      id: '14-3',
      titulo: 'Estimando probabilidades de eventos',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Agora que já temos o gerador na mão, vamos resolver problemas clássicos de probabilidade (alguns bem contraintuitivos!) usando sempre o mesmo molde de código.</p>

        <div class="formula">\[ \hat{P}(A) = \frac{\text{nº de simulações em que } A \text{ ocorreu}}{N} \quad\Longrightarrow\quad \texttt{evento.mean()} \]</div>

        <p>A receita em Python tem sempre <b>três passos</b>: (1) gere os resultados de \(N\) experimentos de uma vez; (2) escreva o evento \(A\) como uma pergunta lógica (que devolve <code>True</code> ou <code>False</code>); (3) aplique <code>.mean()</code>. Como <code>True</code> vale 1 e <code>False</code> vale 0, a média é a própria fração de sucessos.</p>

        <p>Repare no segundo exemplo abaixo: <code>rng.random((N, 3)) &lt; 0.5</code> gera \(N\) linhas com 3 moedas cada (<code>True</code> = cara) e <code>.sum(axis=1)</code> <b>soma linha por linha</b>, devolvendo quantas caras saíram em cada uma das \(N\) partidas.</p>

<pre class="python">import numpy as np
rng = np.random.default_rng(2)
N = 200_000

# soma de dois dados igual a 7  (exato: 6/36 = 1/6)
soma = rng.integers(1, 7, size=N) + rng.integers(1, 7, size=N)
print("soma = 7        :", (soma == 7).mean(), " exato", 1/6)

# exatamente 2 caras em 3 moedas  (exato: 3/8)
caras = (rng.random((N, 3)) &lt; 0.5).sum(axis=1)   # soma por linha: quantas caras em 3 moedas
print("2 caras em 3    :", (caras == 2).mean(), " exato", 3/8)</pre>

        <h3>Problema do aniversário</h3>
        <p>Numa sala com \(n\) pessoas escolhidas ao acaso, qual é a chance de <b>pelo menos duas</b> fazerem aniversário no mesmo dia? A maioria das pessoas chuta que precisa de mais de 100 pessoas para passar de 50%, mas a simulação mostra a verdade na hora.</p>

        <p>Veja o truque elegante do código abaixo: primeiro sorteamos os dias de cada turma (uma linha por turma) e usamos <code>dias.sort(axis=1)</code> para <b>ordenar as datas dentro de cada linha</b>. Por que ordenar? Porque, depois de ordenado, se houver duas pessoas com a mesma data, elas ficam obrigatoriamente lado a lado! Aí <code>np.diff(dias, axis=1)</code> calcula a <b>diferença entre cada par de vizinhos</b> na mesma linha: se alguma diferença for zero, houve coincidência.</p>

<pre class="python">import numpy as np
rng = np.random.default_rng(3)

def prob_aniversario(n, N=20_000):
    dias = rng.integers(0, 365, size=(N, n))     # N turmas de n pessoas (dias 0 a 364)
    dias.sort(axis=1)                            # ordena as datas dentro de cada turma
    repetiu = (np.diff(dias, axis=1) == 0).any(axis=1)  # algum par de vizinhos igual?
    return repetiu.mean()

for n in (10, 23, 40, 60):
    print(n, "pessoas:", round(prob_aniversario(n), 3))</pre>

        <p><b>O que observar:</b> com apenas <b>23 pessoas</b> a chance já passa de 50% (o valor exato é \(0{,}5073\)), e com 60 pessoas passa de 99%! Teste você mesmo no simulador abaixo.</p>
        <div class="viz" data-viz="aniversario"></div>

        <h3>Problema de Monty Hall</h3>
        <p>Três portas fechadas: atrás de uma há um carro; atrás das outras duas, bodes. Você escolhe uma porta. O apresentador — que <b>sabe</b> onde está o carro — abre outra porta revelando um bode e pergunta: <em>"Quer trocar para a porta que sobrou?"</em></p>

        <p>A intuição costuma gritar "tanto faz, sobraram duas portas, é 50/50!". Antes de acreditar na intuição, jogue algumas rodadas no simulador e depois veja as quatro linhas de código que encerram o debate de vez.</p>
        <div class="viz" data-viz="monty-hall"></div>

        <p>Por que o código abaixo é tão curto? Pense assim: se você <b>não troca</b>, só ganha quando acertou a porta do carro logo de primeira (chance \(1/3\)). Já se você <b>troca</b>, você ganha <b>sempre que errou de primeira</b> (chance \(2/3\)) — porque você escolheu um bode, o apresentador é obrigado a eliminar o outro bode, e a única porta que sobra fechada só pode ter o carro!</p>

<pre class="python">import numpy as np
rng = np.random.default_rng(4)
N = 100_000

carro   = rng.integers(0, 3, size=N)     # porta do carro (0, 1 ou 2)
escolha = rng.integers(0, 3, size=N)     # primeira escolha do jogador

# Quem fica ganha só se acertou de primeira.
# Quem troca ganha sempre que errou de primeira: o apresentador elimina o outro bode,
# sobra só a porta do carro.
print("fica  :", (escolha == carro).mean())    # perto de 1/3 (0,333)
print("troca :", (escolha != carro).mean())    # perto de 2/3 (0,667)</pre>

        <div class="atencao"><p><b>Pegadinha:</b> lembre-se de que o resultado de uma simulação é uma <b>estimativa aleatória</b>, não o número exato. Rodar com outra semente dá um valor ligeiramente diferente. Na seção 14.7 vamos aprender a medir exatamente o tamanho dessa margem de erro.</p></div>

        <div class="quiz" data-correta="1">
          <p>Por que <code>(caras == 2).mean()</code> estima a probabilidade de 2 caras?</p>
          <ol>
            <li>True vale 1 e False vale 0; a média é a fração de sucessos</li>
            <li>porque <code>mean()</code> sempre devolve uma probabilidade</li>
            <li>porque <code>caras == 2</code> conta quantas vezes deu 2</li>
          </ol>
          <div class="explica">A comparação gera um vetor de booleanos (<code>True</code>/<code>False</code>). Somar tudo dá o total de sucessos; tirar a média divide esse total por \(N\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Molde padrão: gere \(N\) repetições, escreva o evento como comparação lógica e aplique <code>.mean()</code>.</li>
          <li><code>sort(axis=1)</code> ordena cada linha; <code>np.diff(..., axis=1)</code> calcula a diferença entre elementos vizinhos da mesma linha.</li>
          <li>Aniversário (23 pessoas &gt; 50%) e Monty Hall (trocar ganha 2/3 das vezes) ficam cristalinos na simulação.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-4
    {
      id: '14-4',
      titulo: 'Gerando variáveis discretas a partir de uniformes',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Se a única matéria-prima que o computador produz direto é um número uniforme \(U \sim \text{Unif}(0,1)\), como fabricamos uma moeda viciada, uma binomial, uma geométrica ou uma Poisson? A resposta é elegante: cada distribuição discreta é uma <b>receita simples</b> construída em cima de \(U\).</p>

        <div class="ideia"><p><b>Ideia central:</b> imagine o intervalo \((0,1)\) como uma régua de comprimento 1. A chance de um ponto aleatório \(U\) cair antes da marca \(p\) é exatamente \(p\), ou seja, \(P(U &lt; p) = p\). Portanto, testar <code>U &lt; p</code> fabrica uma variável \(\text{Bernoulli}(p)\) — e a partir dela nascem as demais distribuições discretas.</p></div>

        <table>
          <tr><th>Distribuição</th><th>Receita com uniformes</th></tr>
          <tr><td>Bernoulli(\(p\))</td><td><code>U &lt; p</code> (vale 1 com chance \(p\), 0 com chance \(1-p\))</td></tr>
          <tr><td>Binomial(\(n, p\))</td><td>somar \(n\) Bernoullis(\(p\)) independentes</td></tr>
          <tr><td>Geométrica(\(p\))</td><td>quantas tentativas até o 1º sucesso (ou fórmula fechada com \(\ln\))</td></tr>
          <tr><td>Poisson(\(\lambda\))</td><td>multiplicar uniformes até o produto cair abaixo de \(e^{-\lambda}\) (método de Knuth)</td></tr>
          <tr><td>PMF qualquer</td><td>fatiar \((0,1)\) pelas probabilidades acumuladas e ver em qual fatia \(U\) caiu</td></tr>
        </table>

        <p>No código abaixo, a Bernoulli usa <code>.astype(int)</code> apenas para trocar <code>True/False</code> por <code>1/0</code>, e a Binomial usa <code>.sum(axis=1)</code> para somar os 10 lançamentos linha por linha. Já para a <b>Geométrica(\(p\))</b>, queremos o menor inteiro \(k \ge 1\) cuja CDF \(1 - (1-p)^k\) ultrapassa \(U\): isolando \(k\) com logaritmo e arredondando para cima com <code>np.ceil</code>, chegamos direto à fórmula sem precisar de laço!</p>

<pre class="python">import numpy as np
rng = np.random.default_rng(5)
N, p = 50_000, 0.3

bern  = (rng.random(N) &lt; p).astype(int)                 # Bernoulli(0,3)
binom = (rng.random((N, 10)) &lt; p).sum(axis=1)           # soma de 10 Bernoullis por linha
# geométrica pela inversa: menor k inteiro tal que 1 - (1-p)^k &gt;= U
geom  = np.ceil(np.log(1 - rng.random(N)) / np.log(1 - p)).astype(int)

print("Bernoulli  média", bern.mean().round(3),  " teórico", p)
print("Binomial   média", binom.mean().round(3), " teórico", 10*p)
print("Geométrica média", geom.mean().round(3),  " teórico", round(1/p, 3))</pre>

        <h3>Poisson pelo método de Knuth</h3>
        <p>À primeira vista, a receita de Donald Knuth para gerar uma \(\text{Poisson}(\lambda)\) parece mágica: <em>multiplique números uniformes \(U_1, U_2, \dots\) até o produto ficar menor ou igual a \(e^{-\lambda}\); conte quantos passos você deu antes disso, e pronto — saiu uma Poisson(\(\lambda\))!</em></p>

        <div class="ideia"><p><b>Por que isso não é mágica (e faz total sentido!):</b> na próxima seção vamos ver que \(E_i = -\ln U_i\) segue uma distribuição \(\text{Exp}(1)\). No Capítulo 11, vimos que em um processo de Poisson de taxa 1, o número de chegadas no intervalo \([0, \lambda]\) é exatamente \(\text{Poisson}(\lambda)\) — ou seja, basta contar quantos tempos exponenciais cabem antes da soma passar de \(\lambda\):
        \[ (-\ln U_1) + (-\ln U_2) + \dots + (-\ln U_k) \le \lambda. \]
        Pela propriedade dos logaritmos, somar \(-\ln U_i\) é o mesmo que \(-\ln(U_1 U_2 \cdots U_k) \le \lambda\). Multiplicando por \(-1\) (o que inverte a desigualdade) e aplicando a exponencial nos dois lados, a condição vira exatamente:
        \[ U_1 \cdot U_2 \cdots U_k \ge e^{-\lambda}. \]
        Ou seja, multiplicar uniformes até cair abaixo de \(e^{-\lambda}\) é <b>exatamente</b> contar chegadas de um processo de Poisson em \([0, \lambda]\) — só economizando a conta de logaritmo a cada passo!</p></div>

        <p>No gráfico abaixo, <code>np.bincount(amostra, minlength=14)</code> simplesmente conta quantas vezes cada inteiro \(0, 1, 2, \dots\) apareceu na amostra simulada.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import poisson

rng = np.random.default_rng(6)

def poisson_knuth(lam, rng):
    limite, k, prod = np.exp(-lam), 0, rng.random()
    while prod &gt; limite:          # enquanto o produto ainda está acima de e^(-lam)
        k += 1
        prod *= rng.random()      # multiplica mais uma uniforme
    return k

lam = 4
amostra = np.array([poisson_knuth(lam, rng) for _ in range(10_000)])
print("média", amostra.mean(), " variância", amostra.var(), " (ambas perto de", lam, ")")

ks = np.arange(0, 14)
freq = np.bincount(amostra, minlength=14)[:14] / len(amostra)  # frequência de cada k
plt.bar(ks, freq, alpha=0.6, label="simulado")
plt.plot(ks, poisson.pmf(ks, lam), "ko-", label="PMF exata")
plt.legend(); plt.xlabel("k"); plt.show()</pre>

        <p><b>O que observar:</b> as barras simuladas acompanham perfeitamente a curva exata, e tanto a média quanto a variância ficam em torno de 4 — a assinatura clássica da distribuição de Poisson.</p>

        <h3>Uma PMF qualquer (o método da roleta fatiada)</h3>
        <p>E se você inventar uma variável discreta própria, com probabilidades \(0{,}1;\; 0{,}2;\; 0{,}3;\; 0{,}4\) para os valores \(1, 2, 3, 4\)? Fatie o intervalo \([0, 1]\) nesses tamanhos usando a <b>soma acumulada</b> (a CDF): \([0;\, 0{,}1],\; (0{,}1;\, 0{,}3],\; (0{,}3;\, 0{,}6],\; (0{,}6;\, 1{,}0]\). Depois sorteie \(U\) e veja em qual fatia ele caiu!</p>
        <ul>
          <li><code>np.cumsum(pmf)</code> calcula a <b>soma acumulada</b> da lista (aqui gera <code>[0.1, 0.3, 0.6, 1.0]</code>).</li>
          <li><code>np.searchsorted(cdf, U)</code> descobre rapidamente <b>em qual fatia da <code>cdf</code></b> cada número de <code>U</code> se encaixa, devolvendo o índice correspondente (0, 1, 2 ou 3).</li>
        </ul>

<pre class="python">import numpy as np
rng = np.random.default_rng(7)

valores = np.array([1, 2, 3, 4])
pmf     = np.array([0.1, 0.2, 0.3, 0.4])
cdf = np.cumsum(pmf); cdf[-1] = 1.0              # soma acumulada (força o último a ser 1.0 exato)

U = rng.random(100_000)
x = valores[np.searchsorted(cdf, U)]             # encontra a fatia de cada U na CDF
for v in valores:
    print(int(v), round(float((x == v).mean()), 3))</pre>

        <div class="viz" data-viz="discreta" data-params='{"dist":"poisson","valores":{"lambda":4}}'></div>

        <div class="quiz" data-correta="2">
          <p>Para gerar uma Binomial(10; 0,3), você pode:</p>
          <ol>
            <li>sortear um único uniforme e compará-lo com 10</li>
            <li>somar 10 Bernoullis(0,3) independentes</li>
            <li>sortear 0,3 dez vezes</li>
          </ol>
          <div class="explica">A binomial é, por definição, o número de sucessos em 10 tentativas independentes. Cada tentativa é um teste <code>U &lt; 0.3</code>.</div>
        </div>

        <div class="sintese"><ul>
          <li>Bernoulli(\(p\)): <code>U &lt; p</code>. Binomial(\(n,p\)): soma de \(n\) Bernoullis com <code>.sum(axis=1)</code>.</li>
          <li>Método de Knuth (Poisson): multiplicar uniformes até cair abaixo de \(e^{-\lambda}\) equivale a somar tempos \(\text{Exp}(1)\) até passar de \(\lambda\).</li>
          <li>Para qualquer PMF discreta, monte a CDF com <code>np.cumsum</code> e localize a fatia com <code>np.searchsorted</code>.</li>
          <li>No dia a dia, o NumPy já traz <code>rng.binomial</code> e <code>rng.poisson</code> prontos; saber a receita por trás ajuda a entender o mecanismo e a criar distribuições personalizadas.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-5
    {
      id: '14-5',
      titulo: 'Transformada inversa: variáveis contínuas',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>E quando a variável é <b>contínua</b> — por exemplo, um tempo de espera exponencial? Não podemos listar todas as fatias porque existem infinitos valores possíveis. Felizmente, a mesma ideia de "usar a CDF" funciona de um jeito ainda mais bonito: basta fazer o <b>caminho de volta</b> pelo gráfico da CDF!</p>

        <p>Normalmente, numa CDF \(F(x)\), você escolhe um valor \(x\) no eixo horizontal e sobe até a curva para ler a probabilidade acumulada no eixo vertical (que vai sempre de 0 a 1). Na <b>transformada inversa</b>, você inverte a viagem: sorteie uma altura aleatória \(U\) entre 0 e 1 no eixo vertical, caminhe até bater na curva \(F(x)\) e rebata para baixo no eixo horizontal para descobrir \(X = F^{-1}(U)\).</p>

        <p><b>Por que isso gera a densidade certa?</b> Olhe o gráfico abaixo: nos trechos onde a curva \(F(x)\) sobe <b>mais íngreme</b>, um pedacinho estreito de \(x\) ocupa uma grande faixa de alturas verticais — logo, <b>muitos</b> números \(U\) caem ali e produzem uma concentração alta de valores \(X\) (densidade grande!). Já onde a curva é quase achatada, quase nenhum \(U\) cai naquela faixa vertical, gerando poucos valores \(X\) (densidade pequena).</p>

        <div class="ideia"><p><b>Teorema da transformada inversa:</b> se \(U \sim \text{Unif}(0,1)\) e \(F\) é uma CDF contínua e estritamente crescente, então \(X = F^{-1}(U)\) tem exatamente CDF \(F\).</p></div>

        <p>A prova cabe em uma única linha! Como \(F\) é crescente, aplicar \(F\) nos dois lados mantém a desigualdade; e como \(U\) é uniforme em \((0,1)\), \(P(U \le t) = t\):</p>
        <div class="formula">\[ P(X \le x) = P\bigl(F^{-1}(U) \le x\bigr) = P\bigl(U \le F(x)\bigr) = F(x). \]</div>

        <figure class="diagrama">
          <svg viewBox="0 0 430 250" role="img" aria-label="Transformada inversa na CDF exponencial">
            <g stroke="currentColor" stroke-width="1.5" fill="none">
              <line x1="50" y1="200" x2="410" y2="200"/><line x1="50" y1="200" x2="50" y2="15"/>
            </g>
            <polyline fill="none" stroke="var(--c1)" stroke-width="3" points="50,200 71,160 92,129 114,105 135,86 177,60 220,44 262,35 305,29 390,23"/>
            <g stroke="var(--c3)" stroke-width="2" stroke-dasharray="5 4" fill="none">
              <line x1="50" y1="56" x2="187" y2="56"/><line x1="187" y1="56" x2="187" y2="200"/>
            </g>
            <circle cx="187" cy="56" r="4" fill="var(--c3)"/>
            <g font-size="12" fill="currentColor">
              <text x="6" y="60">u = 0,8</text>
              <text x="150" y="220">x = F⁻¹(u) ≈ 1,6</text>
              <text x="230" y="75" fill="var(--c1)">F(x) = 1 − e⁻ˣ</text>
              <text x="52" y="12">F(x)</text>
              <text x="395" y="216">x</text>
            </g>
          </svg>
          <figcaption>Sorteie a altura \(u\) no eixo vertical, caminhe até a curva e desça até o eixo \(x\). Onde a curva é íngreme, muitos \(u\) caem pertinho: é onde há mais densidade.</figcaption>
        </figure>

        <div class="exemplo">
          <h4>Exemplo 1: Exponencial de taxa \(\lambda\) (passo a passo)</h4>
          <p>Queremos isolar \(x\) a partir da CDF \(F(x) = 1 - e^{-\lambda x}\) (para \(x \ge 0\)):</p>
          <ol>
            <li>Iguale a CDF a \(u\): \(u = 1 - e^{-\lambda x}\).</li>
            <li>Isole o termo exponencial: \(e^{-\lambda x} = 1 - u\).</li>
            <li>Aplique o logaritmo natural dos dois lados: \(-\lambda x = \ln(1 - u)\).</li>
            <li>Divida por \(-\lambda\): \(x = -\dfrac{\ln(1 - u)}{\lambda}\).</li>
          </ol>
          <p>Detalhe útil: como \(1 - U\) também é \(\text{Unif}(0,1)\), escrever \(-\ln(U)/\lambda\) dá a mesma distribuição — usar <code>1 - U</code> apenas protege contra um raro <code>log(0)</code> se o gerador sortear exatamente <code>0.0</code>. No gráfico abaixo, <code>np.linspace(0, 3, 200)</code> cria 200 pontinhos igualmente espaçados entre 0 e 3 para desenhar a curva teórica suave.</p>
        </div>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(8)
lam = 2.0
U = rng.random(50_000)
X = -np.log(1 - U) / lam                    # transformada inversa da exponencial

print("média ", X.mean().round(3), " teórico", 1/lam)
print("P(X&gt;1)", (X &gt; 1).mean().round(4), " teórico", np.exp(-lam).round(4))

xs = np.linspace(0, 3, 200)                 # grade de pontos para desenhar a curva exata
plt.hist(X, bins=60, range=(0, 3), density=True, alpha=0.6, label="simulado")
plt.plot(xs, lam * np.exp(-lam * xs), "k", label="densidade exata")
plt.legend(); plt.show()</pre>

        <h3>Exemplo 2: densidade triangular \(f(x) = 2x\) em \([0,1]\)</h3>
        <p>Vamos repetir a mesma receita em 3 passos: primeiro integramos \(f\) de \(0\) até \(x\) para achar a CDF, \(F(x) = \int_0^x 2t\,dt = x^2\); depois igualamos \(u = x^2\); por fim isolamos \(x \ge 0\) e obtemos \(F^{-1}(u) = \sqrt{u}\). Uma linha de NumPy basta!</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(9)
X = np.sqrt(rng.random(200_000))            # aplica F^(-1)(U) = raiz(U)
print("E[X]  ", X.mean().round(4), " teórico", 2/3)
print("P(X&lt;0,5)", (X &lt; 0.5).mean().round(4), " teórico", 0.25)</pre>

        <div class="viz" data-viz="continua" data-params='{"dist":"exponencial","valores":{"lambda":2}}'></div>

        <div class="atencao"><p><b>Pegadinha:</b> a transformada inversa exige que você consiga <b>isolar \(x\) em fórmula fechada</b>. Para a distribuição Normal, a CDF \(\Phi(x)\) não tem fórmula elementar — então não dá para escrever \(F^{-1}(u)\) com \(\ln\) ou raízes. Nessas horas, entram métodos alternativos, como o método da rejeição da próxima seção!</p></div>

        <div class="quiz" data-correta="3">
          <p>Para gerar \(X\) com \(F(x)=x^3\) em \([0,1]\), use:</p>
          <ol>
            <li>\(X = U^3\)</li>
            <li>\(X = 3U\)</li>
            <li>\(X = U^{1/3}\)</li>
          </ol>
          <div class="explica">Resolva \(u = x^3\) para \(x\): obtemos \(x = u^{1/3}\). É sempre a inversa \(F^{-1}\) que aplicamos em \(U\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Caminho de volta pela CDF: sorteie \(U \in (0,1)\) na vertical e rebata para \(X = F^{-1}(U)\) na horizontal.</li>
          <li>Receita algébrica: ache \(F(x)\), resolva \(u = F(x)\) para \(x\) e substitua \(u\) por <code>rng.random(N)</code>.</li>
          <li>Exponencial(\(\lambda\)): \(X = -\ln(1-U)/\lambda\). Só funciona direto quando \(F^{-1}\) tem forma fechada.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-6
    {
      id: '14-6',
      titulo: 'Método da rejeição',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>E se você tiver a fórmula da densidade \(f(x)\), mas inverter a CDF \(F(x)\) for difícil ou impossível? Existe uma saída genial — e super visual: <b>jogar dardos num retângulo que envolve a curva</b>!</p>

        <p>Funciona assim: desenhe a densidade \(f(x)\) dentro de um retângulo (o nosso <b>envelope</b>) com teto na altura \(M\), alto o suficiente para cobrir toda a curva sem cortar nenhum pedaço. Agora sorteie pontos \((X, Y)\) uniformemente dentro desse retângulo:</p>
        <ul>
          <li>Se o dardo cair <b>abaixo da curva</b> (\(Y \le f(X)\)), você <b>aceita</b> a coordenada horizontal \(X\).</li>
          <li>Se cair <b>acima da curva</b> (\(Y &gt; f(X)\)), você <b>joga fora</b> (rejeita) e sorteia de novo.</li>
        </ul>

        <p>Por que os valores de \(X\) que sobrevivem têm exatamente a densidade \(f(x)\)? Porque nas regiões onde \(f(x)\) é alta, existe muito mais "alvo válido" abaixo da curva do que onde \(f(x)\) é baixa — então a quantidade de dardos aceitos em cada faixa de \(x\) fica exatamente proporcional à altura \(f(x)\)!</p>

        <div class="ideia"><p><b>Método da rejeição:</b> para gerar de uma densidade \(f(x)\) em \([0,1]\), escolha uma constante \(M\) tal que \(f(x) \le M\) para todo \(x\). Sorteie um candidato \(X \sim \text{Unif}(0,1)\) e uma altura \(Y = M\,U\) (com \(U \sim \text{Unif}(0,1)\)); <b>aceite</b> \(X\) se \(Y \le f(X)\).</p></div>

        <p><b>O papel da constante \(M\) e o desperdício:</b> lembre-se de que a área total sob qualquer densidade \(f(x)\) vale sempre <b>1</b>. Como o nosso retângulo sobre \([0, 1]\) tem largura 1 e altura \(M\), sua área total vale \(M\). Logo, a chance de um dardo cair na região aceita é:</p>
        <div class="formula">\[ P(\text{aceitar}) = \frac{\text{área sob } f}{\text{área do retângulo}} = \frac{1}{M}. \]</div>
        <p>Ou seja: <b>quanto mais justo o envelope</b> (quanto menor o \(M\), colado no pico de \(f\)), menor o desperdício de dardos! (E se o intervalo tiver largura \(b - a\) em vez de 1, a área do retângulo é \((b-a)M\), então a taxa de aceitação vira \(\frac{1}{(b-a)M}\)).</p>

        <div class="exemplo">
          <h4>Exemplo: \(f(x)=6x(1-x)\) em \([0,1]\) (a Beta(2,2))</h4>
          <p>Essa parábola atinge seu ponto mais alto no meio, em \(x = 1/2\), onde vale \(f(1/2) = 6 \cdot \frac{1}{2} \cdot \frac{1}{2} = 1{,}5\). Portanto o menor teto possível é \(M = 1{,}5\), o que dá uma ótima taxa de aceitação: \(1/1{,}5 \approx 67\%\).</p>
          <p>Truque NumPy no código abaixo: <code>X[aceito]</code> filtra apenas os candidatos em que <code>aceito</code> é <code>True</code>; já o til <code>~aceito</code> inverte os booleanos e seleciona os pontos rejeitados para desenhar em cinza.</p>
        </div>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(10)
f = lambda x: 6 * x * (1 - x)
M = 1.5                                # altura mínima do retângulo (pico de f)

N = 3000
X = rng.random(N)                      # candidatos uniformes em [0, 1]
Y = M * rng.random(N)                  # altura do dardo entre 0 e M
aceito = Y &lt;= f(X)                     # caiu abaixo da curva?

print("taxa de aceitação:", aceito.mean().round(3), " teórico", round(1/M, 3))
amostra = X[aceito]                    # fica só com os valores de X aceitos
print("média", amostra.mean().round(3), " variância", amostra.var().round(3), " (teóricas 0,5 e 0,05)")

xs = np.linspace(0, 1, 200)
plt.plot(X[~aceito], Y[~aceito], ".", color="gray", markersize=2, label="rejeitado")
plt.plot(X[aceito],  Y[aceito],  ".", color="tab:blue", markersize=2, label="aceito")
plt.plot(xs, f(xs), "k", lw=2)
plt.legend(); plt.show()</pre>

        <p><b>O que observar:</b> os pontos azuis preenchem exatamente a área sob a parábola, enquanto os cinzas ficam de fora; cerca de 67% dos dardos são aceitos, e a média e a variância da amostra batem com os valores teóricos.</p>

        <div class="atencao"><p><b>Pegadinha:</b> o preço da simplicidade do método da rejeição é o <b>desperdício</b>. Se você escolher um teto folgado demais — digamos \(M = 10\) quando o pico era \(1{,}5\) —, a taxa de aceitação despenca para \(1/10 = 10\%\) e você joga fora 9 em cada 10 sorteios. Por outro lado, se escolher \(M\) <b>menor</b> que o pico da curva, o algoritmo "decapita" a densidade e fica errado. Escolha sempre o menor \(M\) que ainda cubra toda a curva.</p></div>

        <div class="quiz" data-correta="2">
          <p>Se a caixa de rejeição cobre uma área 4 vezes maior que a área sob \(f\) (que vale 1), qual é a taxa de aceitação?</p>
          <ol>
            <li>4</li>
            <li>1/4</li>
            <li>1/2</li>
          </ol>
          <div class="explica">Os dardos caem uniformemente na caixa; a fração que acerta abaixo da curva é (área sob \(f\)) / (área da caixa) = \(1/4\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Rejeição = jogar dardos num retângulo de altura \(M\) que cobre \(f(x)\) e ficar só com os que caem abaixo da curva.</li>
          <li>Funciona mesmo quando \(F^{-1}\) não tem fórmula fechada, bastando conhecer \(f(x)\) e um teto \(M\).</li>
          <li>Taxa de aceitação em \([0,1]\) é \(1/M\): quanto mais justo o envelope, menos desperdício.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-7
    {
      id: '14-7',
      titulo: 'Esperanças e integrais por Monte Carlo',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Dá para descobrir o valor de \(\pi\) apenas jogando pontos aleatórios dentro de um quadrado? E dá para calcular uma integral que ninguém sabe resolver com técnicas de cálculo? Sim! O segredo é enxergar que <b>toda integral definida é uma esperança disfarçada</b>.</p>

        <p>Pense na área sob uma curva \(g(x)\) entre \(a\) e \(b\): ela é igual à <b>largura</b> \((b-a)\) multiplicada pela <b>altura média</b> de \(g\) naquele intervalo. E qual é a altura média de \(g\) num ponto sorteado ao acaso \(U \sim \text{Unif}(a,b)\)? Exatamente a esperança \(E[g(U)]\)!</p>

        <div class="formula">\[ E[g(X)] \approx \frac{1}{N}\sum_{i=1}^{N} g(X_i), \qquad \int_a^b g(x)\,dx = (b-a)\,E[g(U)],\quad U\sim\text{Unif}(a,b) \]</div>

        <p>Mas quão rápido essa média se aproxima da resposta exata? Pelo Teorema Central do Limite (Capítulo 7), o erro típico (erro padrão) de uma estimativa Monte Carlo com \(N\) amostras é \(\sigma/\sqrt{N}\). Essa raiz quadrada no denominador gera uma regra prática que vale ouro:</p>

        <div class="ideia"><p><b>Regra prática do erro \(1/\sqrt{N}\):</b> para ganhar <b>1 casa decimal</b> de precisão (dividir o erro por 10), você precisa de <b>100 vezes mais</b> simulações! (E para cortar o erro pela metade, precisa de 4 vezes mais.) Parece lento — mas o grande trunfo de Monte Carlo é que essa taxa \(1/\sqrt{N}\) <b>não piora</b> mesmo quando você integra em 10 ou 100 dimensões!</p></div>

        <h3>Estimando \(\pi\)</h3>
        <p>Sorteamos pontos \((x, y)\) uniformemente no quadrado \([0,1]^2\) (que tem área 1). Dentro dele cabe um quarto de círculo de raio 1, dado por \(x^2 + y^2 \le 1\), cuja área é \(\pi/4\). Logo, a fração de pontos dentro do arco tende a \(\pi/4\) — multiplicando por 4, estimamos \(\pi\).</p>

        <p>Repare nos dois truques NumPy abaixo: <code>np.cumsum(dentro) / n</code> calcula a <b>média acumulada</b> passo a passo (mostrando como a estimativa evolui de 1 até 1 milhão de pontos), e <code>np.arange(99, N, 1000)</code> escolhe apenas 1 ponto a cada 1000 para o gráfico não ficar pesado.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(11)
N = 1_000_000
x, y = rng.random(N), rng.random(N)
dentro = (x**2 + y**2 &lt;= 1)

n = np.arange(1, N + 1)
pi_n = 4 * np.cumsum(dentro) / n          # estimativa usando os n primeiros pontos
erro = np.abs(pi_n - np.pi)
print("pi estimado:", pi_n[-1], "  erro:", round(erro[-1], 5))

idx = np.arange(99, N, 1000)              # pega 1 a cada 1000 pontos para o gráfico
plt.loglog(n[idx], erro[idx], ".", label="erro observado")
plt.loglog(n[idx], 1.64 / np.sqrt(n[idx]), "k", label="1,64 / raiz(n)")
plt.xlabel("n"); plt.ylabel("erro"); plt.legend(); plt.show()</pre>

        <p><b>O que observar:</b> na escala log-log, o erro desce acompanhando uma reta de inclinação \(-1/2\) — exatamente a lei \(1/\sqrt{n}\).</p>

        <h3>Uma integral sem primitiva elementar</h3>
        <p>A integral \(\int_0^1 e^{-x^2}\,dx \approx 0{,}7468\) (prima irmã da curva Normal!) não tem primitiva em termos de funções elementares. Com Monte Carlo, calculamos em 3 linhas e ainda levamos o <b>intervalo de confiança de 95%</b> de brinde: <code>v.std(ddof=1) / np.sqrt(len(v))</code> calcula o desvio padrão amostral dividido por \(\sqrt{N}\), que é o erro padrão (Capítulo 8).</p>

<pre class="python">import numpy as np
rng = np.random.default_rng(12)

g = lambda x: np.exp(-x**2)
v = g(rng.random(200_000))                       # g(U), com U uniforme em (0, 1)
est = v.mean()
ep  = v.std(ddof=1) / np.sqrt(len(v))            # erro padrão = desvio amostral / raiz(N)
print(f"integral = {est:.4f} ± {1.96*ep:.4f}   (IC de 95%)")

# em outro intervalo [a, b]: transforme U em a + (b - a)*U e multiplique a média por (b - a)
a, b = 0, 2
w = (b - a) * g(a + (b - a) * rng.random(200_000))
print("integral de 0 a 2:", w.mean().round(4), " (exato 0,8821)")</pre>

        <div class="atencao"><p><b>Pegadinha:</b> uma estimativa Monte Carlo nunca é exata; por isso, reporte <b>sempre</b> o erro junto (erro padrão ou intervalo de confiança). Dizer "a integral deu 0,747" sem dizer se a incerteza é \(\pm 0{,}001\) ou \(\pm 0{,}2\) deixa quem lê no escuro.</p></div>

        <div class="quiz" data-correta="3">
          <p>Para reduzir o erro de uma estimativa Monte Carlo à metade, é preciso:</p>
          <ol>
            <li>dobrar \(N\)</li>
            <li>triplicar \(N\)</li>
            <li>quadruplicar \(N\)</li>
          </ol>
          <div class="explica">Como o erro cai como \(1/\sqrt{N}\), trocar \(N\) por \(4N\) transforma o erro em \(1/\sqrt{4N} = \tfrac{1}{2}\cdot 1/\sqrt{N}\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Esperanças e integrais viram médias de amostras: <code>g(X).mean()</code> (e multiplique por \(b-a\) fora de \([0,1]\)).</li>
          <li>Erro padrão = <code>v.std(ddof=1) / np.sqrt(N)</code>; para ganhar 1 casa decimal, multiplique \(N\) por 100.</li>
          <li>Estimar \(\pi\): <code>4 * (x**2 + y**2 &lt;= 1).mean()</code>.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-8
    {
      id: '14-8',
      titulo: 'Verificando a LGN e o TCL',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>No Capítulo 7 conhecemos os dois pilares mais famosos da probabilidade: a <b>Lei dos Grandes Números (LGN)</b> e o <b>Teorema Central do Limite (TCL)</b>. Agora vamos deixar os teoremas saírem do papel e ver os dois acontecendo ao vivo na tela.</p>

        <h3>Lei dos grandes números</h3>
        <p>A LGN diz que a média acumulada das primeiras \(n\) observações independentes se estabiliza em torno da esperança \(E[X]\). Para um dado justo, \(E[X] = 3{,}5\).</p>

        <p>No código abaixo, simulamos 5 histórias independentes de 5000 lançamentos. A linha <code>np.cumsum(dados) / np.arange(1, n + 1)</code> calcula a <b>média passo a passo</b>: soma acumulada até o lançamento \(k\), dividida por \(k\). Colocamos o eixo horizontal em escala logarítmica (<code>xscale("log")</code>) para enxergar tanto a bagunça dos primeiros 10 lançamentos quanto a calma perto de 5000.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(4)
n = 5000
for _ in range(5):                                  # cinco histórias independentes
    dados = rng.integers(1, 7, size=n)
    media = np.cumsum(dados) / np.arange(1, n + 1)  # média acumulada até cada lançamento
    plt.plot(media, lw=1)
plt.axhline(3.5, color="k", ls="--")
plt.xscale("log"); plt.xlabel("n"); plt.ylabel("média até n"); plt.show()</pre>
        <p><b>O que observar:</b> no começo as cinco trajetórias sobem e descem de forma caótica; conforme \(n\) cresce, todas se apertam em torno da linha tracejada em \(3{,}5\).</p>
        <div class="viz" data-viz="moeda" data-params='{"p":0.5}'></div>

        <h3>Teorema central do limite</h3>
        <p>O TCL vai além: ele diz que a <b>distribuição</b> da média \(\bar{X}_n\) ganha o formato de sino da Normal \(N(\mu, \sigma^2/n)\) conforme \(n\) cresce — <b>mesmo quando a variável original é super torta</b>! Vamos testar com a exponencial(1), que é encostada no zero e tem uma cauda comprida para a direita.</p>

        <p>Repare na linha principal do código: <code>rng.exponential(1.0, size=(20_000, n)).mean(axis=1)</code> gera uma tabela com 20 mil amostras independentes de tamanho \(n\) e tira a média <b>linha por linha</b> (<code>axis=1</code>), entregando 20 mil médias amostrais para montarmos o histograma.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import norm

rng = np.random.default_rng(2)
fig, eixos = plt.subplots(1, 3, figsize=(10, 3))
for ax, n in zip(eixos, (1, 5, 50)):
    medias = rng.exponential(1.0, size=(20_000, n)).mean(axis=1)   # 20 mil médias de n valores
    ax.hist(medias, bins=50, density=True, alpha=0.6)
    xs = np.linspace(medias.min(), medias.max(), 200)
    ax.plot(xs, norm.pdf(xs, 1, 1/np.sqrt(n)), "k")                # sino Normal previsto pelo TCL
    ax.set_title(f"n = {n}")
plt.tight_layout(); plt.show()</pre>
        <p><b>O que observar:</b> com \(n=1\) vemos a exponencial pura (nada parecida com uma Normal); com \(n=5\) ela já começa a arredondar; com \(n=50\) o histograma cola perfeitamente na curva preta \(N(1,\, 1/n)\).</p>
        <div class="viz" data-viz="tlc" data-params='{"base":"exponencial","n":10}'></div>

        <div class="quiz" data-correta="1">
          <p>No TCL aplicado a médias de exponenciais(1) com \(n=50\), o desvio padrão da média é aproximadamente:</p>
          <ol>
            <li>\(1/\sqrt{50}\approx 0{,}14\)</li>
            <li>\(1/50 = 0{,}02\)</li>
            <li>1</li>
          </ol>
          <div class="explica">O desvio padrão da média amostral \(\bar X_n\) é \(\sigma/\sqrt{n}\); como a exponencial(1) tem \(\sigma = 1\), fica \(1/\sqrt{50} \approx 0{,}14\).</div>
        </div>

        <div class="sintese"><ul>
          <li>LGN: acompanhando <code>np.cumsum(x) / np.arange(1, n + 1)</code>, vemos a média acumulada se estabilizar em \(E[X]\).</li>
          <li>TCL: gerando muitas médias com <code>.mean(axis=1)</code>, vemos o histograma virar \(N(\mu, \sigma^2/n)\) mesmo partindo de uma distribuição assimétrica.</li>
          <li>Simular os dois teoremas transforma enunciados abstratos em imagens impossíveis de esquecer.</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-9
    {
      id: '14-9',
      titulo: 'Simulando um processo de Poisson',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Agora entramos nos <b>processos estocásticos</b> do Capítulo 11 — sistemas que evoluem ao longo do tempo. Começamos pelo processo de Poisson: imagine clientes chegando a uma loja a uma taxa média de \(\lambda = 2\) por minuto. Como simular um turno inteiro de \(T = 10\) minutos?</p>

        <div class="ideia"><p><b>Ponte com o Capítulo 11:</b> um processo de Poisson de taxa \(\lambda\) tem duas faces equivalentes: (1) o número de chegadas no intervalo \([0,T]\) segue \(\text{Poisson}(\lambda T)\); e (2) os <b>tempos de espera entre uma chegada e a próxima</b> são variáveis \(\text{Exp}(\lambda)\) independentes. Para simular a linha do tempo, a segunda face é perfeita!</p></div>

        <p>O algoritmo acompanha um relógio <code>t</code> que começa em <code>0.0</code>. A cada volta do laço <code>while True</code>, sorteamos quanto tempo falta até o próximo cliente chegar (<code>rng.exponential(1 / lam)</code>) e avançamos o relógio <code>t</code>. Se o relógio ainda não passou do fechamento <code>T</code>, anotamos o instante na lista <code>tempos</code>; se passou, encerramos o expediente e devolvemos a lista!</p>

        <p>Depois, repetimos esse expediente 3000 vezes (guardando <code>len(...)</code>, o total de clientes de cada turno) para conferir se a distribuição das contagens realmente bate com \(\text{Poisson}(\lambda T) = \text{Poisson}(20)\).</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt
from scipy.stats import poisson

rng = np.random.default_rng(6)
lam, T = 2.0, 10.0

def chegadas(lam, T, rng):
    t, tempos = 0.0, []
    while True:
        t += rng.exponential(1 / lam)      # avança o relógio até a próxima chegada
        if t &gt; T:                          # passou do fim do intervalo [0, T]? para!
            return np.array(tempos)
        tempos.append(t)                   # registra o instante dessa chegada

contagens = np.array([len(chegadas(lam, T, rng)) for _ in range(3000)])
print("média", contagens.mean().round(2), " variância", contagens.var().round(2),
      " (teórico: lambda*T =", lam * T, ")")

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 3.2))
ax1.eventplot(chegadas(lam, T, rng), lineoffsets=0.5, linelengths=0.8)
ax1.set_xlim(0, T); ax1.set_yticks([]); ax1.set_title("uma realização (cada traço é uma chegada)")
ks = np.arange(5, 40)
ax2.hist(contagens, bins=np.arange(4.5, 40.5), density=True, alpha=0.6, label="simulado")
ax2.plot(ks, poisson.pmf(ks, lam * T), "k.-", label="Poisson(20)")
ax2.legend(); ax2.set_title("nº de chegadas em [0, 10]")
plt.tight_layout(); plt.show()</pre>

        <p><b>O que observar:</b> à esquerda você vê uma linha do tempo real de chegadas (com alguns "bolinhos" e alguns vazios, bem típico do acaso); à direita, o histograma das 3000 contagens casa com a \(\text{Poisson}(20)\), com média e variância perto de 20.</p>
        <div class="viz" data-viz="poisson" data-params='{"lambda":2}'></div>

        <div class="atencao"><p><b>Pegadinha campeã de erros:</b> \(\lambda\) é a <b>taxa</b> (chegadas por minuto), mas o tempo médio de espera entre chegadas é \(1/\lambda\). No NumPy, <code>rng.exponential(escala)</code> espera receber o <b>tempo médio \(1/\lambda\)</b>, e não \(\lambda\)! Aqui, \(\lambda = 2\) clientes/min significa esperar em média \(1/2 = 0{,}5\) minuto — por isso escrevemos <code>rng.exponential(1 / lam)</code>.</p></div>

        <div class="quiz" data-correta="2">
          <p>Num processo de Poisson com \(\lambda=3\) por hora, o número esperado de chegadas em 2 horas é:</p>
          <ol>
            <li>1,5</li>
            <li>6</li>
            <li>3</li>
          </ol>
          <div class="explica">A contagem em \([0,T]\) segue \(\text{Poisson}(\lambda T)\), cuja média é \(\lambda T = 3 \times 2 = 6\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Para simular chegadas no tempo: comece em \(t=0\) e vá somando esperas \(\text{Exp}(\lambda)\) independentes até ultrapassar \(T\).</li>
          <li>O total de chegadas em \([0,T]\) segue \(\text{Poisson}(\lambda T)\), com média igual à variância.</li>
          <li>Lembre sempre: <code>rng.exponential(1 / lam)</code> recebe a escala (média \(1/\lambda\)), não a taxa \(\lambda\).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-10
    {
      id: '14-10',
      titulo: 'Simulando uma cadeia de Markov',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Pense na previsão do tempo: se hoje faz sol, amanhã provavelmente faz sol de novo; se chove, a chance de continuar chovendo é outra. No Capítulo 11 vimos que uma <b>cadeia de Markov</b> modela exatamente isso — o próximo estado só depende do estado atual, sem guardar memória do passado mais distante.</p>

        <div class="ideia"><p><b>Ponte com o Capítulo 11:</b> a matriz de transição \(P\) guarda todas as regras do jogo. Se hoje você está no estado \(i\), a <b>linha \(i\)</b> de \(P\) é a distribuição (PMF) do estado de amanhã — por isso cada linha soma 1. Simular a cadeia é simplesmente sortear dessa linha usando a receita da seção 14.4 e repetir passo a passo!</p></div>

        <p>Vamos acompanhar o código linha por linha com três estados (0, 1 e 2):</p>
        <ul>
          <li><code>cum = P.cumsum(axis=1)</code> calcula a <b>soma acumulada de cada linha</b> de \(P\), montando uma "roleta fatiada" pronta para cada estado.</li>
          <li><code>U = rng.random(n)</code> já sorteia de uma só vez os 30 mil números uniformes que vamos usar nos 30 mil passos.</li>
          <li>Dentro do laço, <code>x = np.searchsorted(cum[x], u)</code> olha a roleta do estado atual <code>x</code>, descobre em qual fatia <code>u</code> caiu e pula para o novo estado; <code>visitas[x] += 1</code> anota mais um dia passado ali.</li>
        </ul>

        <p>No final, conferimos na prática o grande resultado do Capítulo 11: a <b>fração de tempo</b> passada em cada estado converge para a <b>distribuição estacionária \(\pi\)</b> (que satisfaz \(\pi P = \pi\)), e a matriz \(P^{20}\) já mostra a cadeia "esquecendo" que começou no estado 0.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(13)
P = np.array([[0.7, 0.2, 0.1],
              [0.3, 0.5, 0.2],
              [0.2, 0.3, 0.5]])
cum = P.cumsum(axis=1); cum[:, -1] = 1.0       # soma acumulada de cada linha (uma roleta por estado)

n = 30_000
U = rng.random(n)                              # um uniforme para cada passo do tempo
x, visitas = 0, np.zeros(3)                    # começa no estado 0 e zera o contador de visitas
for u in U:
    x = np.searchsorted(cum[x], u)             # sorteia o próximo estado usando a linha x
    visitas[x] += 1                            # registra que passamos por esse estado
freq = visitas / n

# distribuição estacionária teórica: autovetor à esquerda de P para o autovalor 1
w, v = np.linalg.eig(P.T)
pi = np.real(v[:, np.argmax(np.real(w))]); pi = pi / pi.sum()

print("fração de tempo:", freq.round(3))
print("estacionária   :", pi.round(3))
print("linha 0 de P^20:", np.linalg.matrix_power(P, 20)[0].round(3))

plt.bar(np.arange(3) - 0.2, freq, 0.4, label="simulado")
plt.bar(np.arange(3) + 0.2, pi,   0.4, label="estacionária")
plt.xticks([0, 1, 2]); plt.legend(); plt.show()</pre>

        <p><b>O que observar:</b> as três linhas numéricas quase coincidem! Mesmo partindo sempre do estado 0, no longo prazo a cadeia passa exatamente a fração \(\pi_j\) do tempo em cada estado \(j\).</p>
        <div class="viz" data-viz="markov" data-params='{"estados":["A","B","C"],"P":[[0.7,0.2,0.1],[0.3,0.5,0.2],[0.2,0.3,0.5]]}'></div>

        <div class="quiz" data-correta="3">
          <p>Para sortear o próximo estado quando o estado atual é 2, você usa:</p>
          <ol>
            <li>a coluna 2 de \(P\)</li>
            <li>a matriz \(P\) inteira</li>
            <li>a linha 2 de \(P\), como PMF</li>
          </ol>
          <div class="explica">\(P_{ij}\) é a probabilidade de ir do estado \(i\) para o estado \(j\); por isso a linha \(i\) soma 1 e define a PMF do próximo passo.</div>
        </div>

        <div class="sintese"><ul>
          <li>A cada passo da cadeia de Markov, sorteie o próximo estado a partir da linha do estado atual.</li>
          <li>Pré-calculando <code>P.cumsum(axis=1)</code>, cada transição vira uma linha: <code>x = np.searchsorted(cum[x], u)</code>.</li>
          <li>A fração de visitas em simulações longas converge para a distribuição estacionária \(\pi\).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-11
    {
      id: '14-11',
      titulo: 'Passeio aleatório e movimento browniano',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Imagine um caminhante indeciso parado na origem: a cada segundo ele joga uma moeda justa e dá 1 passo para a direita (\(+1\)) ou para a esquerda (\(-1\)). Depois de \(n\) passos, quão longe do ponto de partida ele costuma estar?</p>

        <p>Como muitos passos para a direita e para a esquerda se cancelam, ele <b>não</b> se afasta proporcionalmente a \(n\)! A posição \(S_n = X_1 + \dots + X_n\) é a soma de \(n\) passos independentes de variância 1, logo \(\text{Var}(S_n) = n\) e o desvio padrão — a distância típica da origem — cresce apenas como \(\sqrt{n}\).</p>

        <div class="ideia"><p><b>Ponte com o Capítulo 11:</b> o <b>passeio aleatório</b> é a soma acumulada de passos \(\pm 1\) independentes. Quando encolhemos os passos e aumentamos muito a frequência deles mantendo o ritmo \(\sqrt{t}\) de espalhamento, o passeio vira o famoso <b>movimento browniano</b> \(W(t)\) — o modelo básico do ruído contínuo na física e nas finanças.</p></div>

        <p>Veja como o NumPy simula 8 caminhantes de uma só vez: <code>rng.choice([-1, 1], size=(k, n))</code> sorteia os \(n\) passos de cada um; <code>np.cumsum(passos, axis=1)</code> faz a <b>soma acumulada linha por linha</b> para rastrear a posição em todos os instantes; e <code>S.T</code> transpõe a matriz (troca linhas por colunas) apenas porque o <code>plt.plot</code> desenha uma curva por coluna.</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(8)
n, k = 400, 8                                      # 400 passos, 8 caminhantes
passos = rng.choice([-1, 1], size=(k, n))
S = np.cumsum(passos, axis=1)                      # posição acumulada passo a passo (por linha)
t = np.arange(1, n + 1)

plt.plot(t, S.T, lw=1)                             # S.T coloca cada caminhante numa coluna
plt.plot(t,  np.sqrt(t), "k--"); plt.plot(t, -np.sqrt(t), "k--")   # envelope ±raiz(n)
plt.xlabel("passo"); plt.ylabel("posição"); plt.show()

# conferindo Var(S_400) = 400 com 4000 caminhos independentes
final = rng.choice([-1, 1], size=(4000, n)).sum(axis=1)
print("variância de S_400:", final.var().round(1), " (teórico 400)")</pre>

        <p><b>O que observar:</b> os caminhos se abrem dentro de uma "trombeta" cuja largura cresce como \(\pm\sqrt{n}\), e a variância da posição final fica colada em 400.</p>
        <div class="viz" data-viz="passeio" data-params='{"tipo":"aleatorio"}'></div>

        <h3>Movimento browniano</h3>
        <p>Pela definição do Capítulo 11, no movimento browniano \(W(t)\) os incrementos em pedaços disjuntos de tamanho \(dt\) são independentes e têm distribuição Normal \(N(0,\, dt)\) — isto é, <b>variância \(dt\)</b> e <b>desvio padrão \(\sqrt{dt}\)</b>. Então, para simular no intervalo \([0,1]\), basta fatiar o tempo em \(m\) pedacinhos de tamanho \(dt = 1/m\), sortear os incrementos <code>dW</code> e acumular tudo com <code>np.cumsum(dW, axis=1)</code>! Em \(t=1\), a soma das \(m\) variâncias vale \(m \cdot (1/m) = 1\), então \(W(1) \sim N(0,1)\).</p>

<pre class="python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(14)
m = 500
dt = 1 / m
tt = np.arange(1, m + 1) * dt                      # grade de tempos no intervalo (0, 1]

dW = rng.normal(0, np.sqrt(dt), size=(5, m))       # incrementos independentes N(0, dt)
W = np.cumsum(dW, axis=1)                          # soma acumulada: 5 trajetórias W(t)
plt.plot(tt, W.T, lw=1); plt.xlabel("t"); plt.show()

W1 = rng.normal(0, np.sqrt(dt), size=(4000, m)).sum(axis=1)
print("W(1): média", W1.mean().round(3), " variância", W1.var().round(3), " (teóricas 0 e 1)")</pre>
        <div class="viz" data-viz="passeio" data-params='{"tipo":"browniano"}'></div>

        <div class="atencao"><p><b>Pegadinha clássica:</b> a <code>rng.normal(media, desvio)</code> pede o <b>desvio padrão</b>, não a variância! Como a variância de um incremento browniano é \(dt\), o desvio padrão é \(\sqrt{dt}\) — <b>nunca</b> passe <code>dt</code> puro ali, senão as trajetórias ficam quase achatadas no zero.</p></div>

        <div class="quiz" data-correta="2">
          <p>Num passeio aleatório simples de 100 passos, a distância típica da origem é cerca de:</p>
          <ol>
            <li>100</li>
            <li>10</li>
            <li>50</li>
          </ol>
          <div class="explica">Como \(\text{Var}(S_n)=n\), o desvio padrão após 100 passos é \(\sqrt{100}=10\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Passeio aleatório: <code>np.cumsum(passos, axis=1)</code>; variância \(n\) e desvio padrão \(\sqrt{n}\).</li>
          <li>Movimento browniano: soma acumulada de <code>rng.normal(0, np.sqrt(dt))</code> — lembre sempre da raiz quadrada!</li>
          <li>Os dois processos compartilham a mesma geometria de espalhamento proporcional a \(\sqrt{t}\).</li>
        </ul></div>
      `,
    },

    // ------------------------------------------------------------------ 14-12
    {
      id: '14-12',
      titulo: 'Exercícios',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>A melhor forma de fixar este capítulo é colocar a mão na massa: tente escrever sua versão do código <b>antes</b> de abrir a solução. Todos os códigos abaixo são executáveis — rode, troque a semente e brinque com o valor de \(N\) para sentir a convergência na prática.</p>

        <div class="exercicio" data-nivel="facil">
          <p><b>1.</b> Estime a probabilidade de a soma de dois dados ser <b>maior ou igual a 10</b>. Compare com o valor exato \(6/36\).</p>
          <details><summary>Dica</summary><p>Gere dois vetores independentes com <code>rng.integers(1, 7, N)</code>, some os dois e tire a média da condição <code>soma &gt;= 10</code>.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> seguimos o molde de 3 passos da seção 14.3. Cada vetor simula um dado lançado \(N\) vezes; somá-los elemento a elemento produz \(N\) somas independentes. A comparação <code>soma &gt;= 10</code> cria um vetor de <code>True/False</code>, e <code>.mean()</code> devolve a fração de sucessos.</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(0)
N = 200_000
soma = rng.integers(1, 7, N) + rng.integers(1, 7, N)
print((soma &gt;= 10).mean(), 6/36)</pre>
            <p><b>Resposta:</b> cerca de \(0{,}167\) (exato: \(1/6 \approx 0{,}1667\)).</p></details>
        </div>

        <div class="exercicio" data-nivel="facil">
          <p><b>2.</b> Em 4 lançamentos de moeda justa, qual a probabilidade de sair <b>pelo menos 2 caras</b>? (Exato: \(11/16\).)</p>
          <details><summary>Dica</summary><p>Monte uma tabela \(N \times 4\) com <code>rng.random((N, 4)) &lt; 0.5</code>, some linha por linha usando <code>axis=1</code> e teste <code>&gt;= 2</code>.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> cada linha da matriz representa um experimento de 4 moedas, onde <code>True</code> indica cara. Usar <code>.sum(axis=1)</code> conta quantas caras saíram em cada experimento, e <code>(caras &gt;= 2).mean()</code> estima a probabilidade pedida.</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(1)
N = 200_000
caras = (rng.random((N, 4)) &lt; 0.5).sum(axis=1)
print((caras &gt;= 2).mean(), 11/16)</pre>
            <p><b>Resposta:</b> cerca de \(0{,}6875\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>3.</b> Dez cartas numeradas de 0 a 9 são embaralhadas. Qual a probabilidade de <b>pelo menos uma</b> ficar na posição do próprio número? (Tende a \(1-1/e\approx 0{,}632\).)</p>
          <details><summary>Dica</summary><p>Um jeito super rápido de gerar \(N\) embaralhamentos de uma vez é sortear uniformes em forma <code>(N, 10)</code> e aplicar <code>.argsort(axis=1)</code>. Depois compare cada linha com <code>np.arange(10)</code>.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> se você sorteia 10 números contínuos aleatórios e olha os índices que os colocam em ordem crescente (<code>argsort(axis=1)</code>), todas as \(10!\) ordens possíveis têm exatamente a mesma chance — é um embaralhamento perfeito! Em seguida, <code>perms == np.arange(n)</code> testa posição por posição se a carta \(k\) caiu no lugar \(k\), e <code>.any(axis=1)</code> verifica se houve pelo menos uma coincidência (um "ponto fixo") naquela linha.</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(2)
N, n = 100_000, 10
perms = rng.random((N, n)).argsort(axis=1)        # N permutações aleatórias de 0..9
tem_ponto_fixo = (perms == np.arange(n)).any(axis=1)
print(tem_ponto_fixo.mean(), 1 - 1/np.e)</pre>
            <p><b>Resposta:</b> cerca de \(0{,}632\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>4.</b> Gere \(X\) com densidade \(f(x)=2/x^3\) para \(x\ge 1\) (Pareto). Verifique \(P(X&gt;3)=1/9\) e que a mediana é \(\sqrt{2}\).</p>
          <details><summary>Dica</summary><p>Integre \(f(t) = 2t^{-3}\) de \(1\) até \(x\) para achar \(F(x) = 1 - x^{-2}\), e depois isole \(x\) na equação \(u = F(x)\).</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> usamos a transformada inversa (seção 14.5). Integrando \(f\), temos \(F(x) = \int_1^x 2t^{-3}\,dt = 1 - x^{-2}\). Resolvendo \(u = 1 - x^{-2}\) passo a passo: \(x^{-2} = 1 - u \implies x^2 = (1 - u)^{-1} \implies x = (1 - u)^{-1/2}\). Basta aplicar essa fórmula a um vetor de uniformes e conferir \(P(X &gt; 3)\) e <code>np.median(X)</code>.</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(3)
X = (1 - rng.random(500_000)) ** (-0.5)           # transformada inversa da Pareto
print("P(X&gt;3):", (X &gt; 3).mean().round(4), " teórico", round(1/9, 4))
print("mediana:", np.median(X).round(4), " teórico", np.sqrt(2).round(4))</pre>
            <p><b>Resposta:</b> cerca de \(0{,}111\) e \(1{,}414\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>5.</b> Use rejeição para gerar de \(f(x)=\tfrac{2}{\pi}\sqrt{1-x^2}\) em \([-1,1]\) (semicírculo). Estime a taxa de aceitação (teórica \(\pi/4\)) e confira \(E[X^2]=1/4\).</p>
          <details><summary>Dica</summary><p>O pico de \(f\) acontece em \(x=0\), onde vale \(M = 2/\pi\). A condição \(M\,U \le f(X)\) cancela o fator \(2/\pi\) dos dois lados e vira simplesmente \(U \le \sqrt{1-X^2}\)!</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> o retângulo que envolve o semicírculo tem base \([-1, 1]\) (largura 2) e altura \(M = f(0) = 2/\pi\), logo sua área é \(2 \cdot (2/\pi) = 4/\pi\) — por isso a taxa de aceitação teórica é \(1 / (4/\pi) = \pi/4\). Na hora de testar se o dardo caiu abaixo da curva, \(M\,U \le f(X)\) fica \(\frac{2}{\pi}U \le \frac{2}{\pi}\sqrt{1-X^2}\): o fator \(\frac{2}{\pi}\) cancela e sobra apenas <code>U &lt;= np.sqrt(1 - X**2)</code>!</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(4)
N = 400_000
X = rng.uniform(-1, 1, N)                         # candidatos uniformes na base [-1, 1]
U = rng.random(N)
aceito = U &lt;= np.sqrt(1 - X**2)                   # equivalente a M*U &lt;= f(X)
amostra = X[aceito]
print("aceitação:", aceito.mean().round(4), " teórico", round(np.pi/4, 4))
print("E[X^2]   :", (amostra**2).mean().round(4), " teórico 0.25")</pre>
            <p><b>Resposta:</b> aceitação perto de \(0{,}785\) e \(E[X^2]\) perto de \(0{,}25\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>6.</b> Estime \(\int_0^\pi \sin x\,dx\) (exato: 2) e dê um intervalo de confiança de 95%.</p>
          <details><summary>Dica</summary><p>Use \((b-a)\,g(U)\) com \(U\) uniforme em \((0, \pi)\). Guardando esse produto já no vetor <code>v</code>, tanto a média quanto o desvio padrão já ficam na escala certa da integral.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> transformamos \(U \sim \text{Unif}(0,1)\) em um ponto uniforme no intervalo \([0, \pi]\) fazendo <code>a + (b - a) * rng.random(N)</code>. Ao multiplicar <code>np.sin(...)</code> pela largura <code>(b - a)</code> antes de calcular a média e o erro padrão, o erro padrão <code>ep</code> já sai automaticamente multiplicado por \((b-a)\), pronto para o IC de 95% (\(\pm 1{,}96 \cdot \text{ep}\)).</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(5)
a, b, N = 0, np.pi, 200_000
v = (b - a) * np.sin(a + (b - a) * rng.random(N))
ep = v.std(ddof=1) / np.sqrt(N)
print(f"{v.mean():.4f} ± {1.96*ep:.4f}")</pre>
            <p><b>Resposta:</b> algo como \(2{,}00 \pm 0{,}01\).</p></details>
        </div>

        <div class="exercicio" data-nivel="medio">
          <p><b>7.</b> Um dado viciado tem \(P(6)=0{,}5\) e \(P(k)=0{,}1\) para \(k=1,\dots,5\). Estime a probabilidade de dois lançamentos somarem 12. (Exato: \(0{,}25\).)</p>
          <details><summary>Dica</summary><p>Monte a CDF com <code>np.cumsum</code> e sorteie duas faces independentes com <code>np.searchsorted</code> — lembrando que os índices começam em 0, então some 1 para obter as faces de 1 a 6.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> aplicamos o método da roleta fatiada (seção 14.4). Como <code>np.searchsorted(cdf, U)</code> devolve índices de <code>0</code> a <code>5</code>, somar <code>+ 1</code> converte direto para as faces de <code>1</code> a <code>6</code>. Repetimos o sorteio para o segundo dado e conferimos em que fração das jogadas <code>d1 + d2 == 12</code> (ou seja, os dois deram 6, cuja chance exata é \(0{,}5 \times 0{,}5 = 0{,}25\)).</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(6)
N = 200_000
pmf = np.array([0.1, 0.1, 0.1, 0.1, 0.1, 0.5])
cdf = np.cumsum(pmf); cdf[-1] = 1.0
d1 = np.searchsorted(cdf, rng.random(N)) + 1      # faces 1 a 6
d2 = np.searchsorted(cdf, rng.random(N)) + 1
print(((d1 + d2) == 12).mean(), 0.25)</pre>
            <p><b>Resposta:</b> cerca de \(0{,}25\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>8.</b> Quantos lançamentos de uma moeda justa, em média, até aparecerem <b>duas caras seguidas</b>? (Valor teórico: 6.)</p>
          <details><summary>Dica</summary><p>Como o número de lançamentos varia de jogo para jogo, escreva uma função com um laço <code>while True</code> que conta os lançamentos e guarda numa variável booleana se o lançamento anterior foi cara.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> aqui o experimento não tem tamanho fixo — ele só termina quando o padrão "cara seguida de cara" acontece. Por isso um laço <code>while</code> é mais natural que uma matriz fixa. A variável <code>anterior_cara</code> funciona como uma memória mínima de 1 passo: se o lançamento atual deu cara <b>e</b> o anterior também, devolvemos a contagem <code>n</code>; caso contrário, atualizamos a memória e continuamos jogando.</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(7)

def lancamentos_ate_CC():
    n, anterior_cara = 0, False
    while True:
        n += 1
        cara = rng.random() &lt; 0.5
        if cara and anterior_cara:                # duas caras seguidas: fim de jogo!
            return n
        anterior_cara = cara                      # guarda o resultado atual para o próximo passo

T = np.array([lancamentos_ate_CC() for _ in range(20_000)])
print("média:", T.mean().round(3), " teórico 6")</pre>
            <p><b>Resposta:</b> cerca de \(6\).</p></details>
        </div>

        <div class="exercicio" data-nivel="dificil">
          <p><b>9.</b> Ruína do jogador: você tem 5 reais e aposta 1 real por rodada numa moeda justa, até chegar a 0 ou a 10. Estime \(P(\text{ruína})\) (teórico \(1/2\)) e a duração média do jogo (teórico 25 rodadas).</p>
          <details><summary>Dica</summary><p>Faça um passeio aleatório que começa em <code>x = 5</code> e continua num laço <code>while 0 &lt; x &lt; 10</code>, somando \(+1\) ou \(-1\) e contando as rodadas. Devolva um par <code>(x == 0, passos)</code>.</p></details>
          <details class="solucao"><summary>Solução</summary>
            <p><b>Raciocínio:</b> a ruína do jogador é um passeio aleatório (seção 14.11) com duas "barreiras absorventes" em 0 e 10. A função <code>jogo()</code> simula uma partida inteira e devolve duas informações juntas: um booleano dizendo se o jogador faliu (<code>x == 0</code>) e o total de rodadas <code>passos</code>. Depois de rodar 5000 partidas, separamos o primeiro item de cada resultado (<code>r[0]</code>) para estimar a chance de ruína e o segundo (<code>r[1]</code>) para a duração média.</p>
<pre class="python">import numpy as np
rng = np.random.default_rng(8)

def jogo():
    x, passos = 5, 0
    while 0 &lt; x &lt; 10:
        x += 1 if rng.random() &lt; 0.5 else -1      # ganha 1 real ou perde 1 real
        passos += 1
    return x == 0, passos                         # (faliu?, quantas rodadas durou)

res = [jogo() for _ in range(5000)]
ruina = np.mean([r[0] for r in res])
duracao = np.mean([r[1] for r in res])
print("P(ruína):", ruina.round(3), " duração média:", duracao.round(1))</pre>
            <p><b>Resposta:</b> perto de \(0{,}5\) e de \(25\) rodadas.</p></details>
        </div>
      `,
    },

    // ------------------------------------------------------------------ 14-13
    {
      id: '14-13',
      titulo: 'Resumo do capítulo',
      fonte: 'https://www.probabilitycourse.com/chapter14/chapter14.php',
      html: String.raw`
        <p>Aqui está a folha-cola definitiva do capítulo: cada linha reúne um padrão de código que você já viu funcionar e pode reaproveitar nos seus próprios experimentos.</p>

        <table>
          <tr><th>Tarefa</th><th>Padrão em Python</th></tr>
          <tr><td>Criar gerador reprodutível</td><td><code>rng = np.random.default_rng(42)</code></td></tr>
          <tr><td>Uniformes em \((0,1)\)</td><td><code>rng.random(N)</code> ou <code>rng.random((N, k))</code></td></tr>
          <tr><td>Inteiros (dado de 1 a 6)</td><td><code>rng.integers(1, 7, size=N)</code></td></tr>
          <tr><td>Estimar \(P(A)\)</td><td><code>(condicao).mean()</code></td></tr>
          <tr><td>Bernoulli(\(p\))</td><td><code>rng.random(N) &lt; p</code></td></tr>
          <tr><td>Binomial(\(n, p\))</td><td><code>(rng.random((N, n)) &lt; p).sum(axis=1)</code></td></tr>
          <tr><td>PMF discreta qualquer</td><td><code>vals[np.searchsorted(np.cumsum(pmf), U)]</code></td></tr>
          <tr><td>Contínua por transformada inversa</td><td><code>X = Finv(rng.random(N))</code>; exponencial: <code>-np.log(1 - U) / lam</code></td></tr>
          <tr><td>Método da rejeição</td><td><code>aceito = M * U2 &lt;= f(X)</code>; <code>X[aceito]</code></td></tr>
          <tr><td>Esperança \(E[g(X)]\)</td><td><code>g(X).mean()</code></td></tr>
          <tr><td>Integral em \([a, b]\)</td><td><code>(b - a) * g(a + (b - a) * U).mean()</code></td></tr>
          <tr><td>Erro padrão</td><td><code>v.std(ddof=1) / np.sqrt(len(v))</code></td></tr>
          <tr><td>LGN (média acumulada)</td><td><code>np.cumsum(x) / np.arange(1, n + 1)</code></td></tr>
          <tr><td>TCL (médias por linha)</td><td><code>rng.dist(size=(reps, n)).mean(axis=1)</code> e histograma</td></tr>
          <tr><td>Processo de Poisson</td><td>somar <code>rng.exponential(1/lam)</code> até passar de \(T\)</td></tr>
          <tr><td>Cadeia de Markov</td><td><code>x = np.searchsorted(cum[x], u)</code> (soma acumulada da linha)</td></tr>
          <tr><td>Passeio aleatório</td><td><code>np.cumsum(rng.choice([-1, 1], size=(k, n)), axis=1)</code></td></tr>
          <tr><td>Movimento browniano</td><td><code>np.cumsum(rng.normal(0, np.sqrt(dt), size=m))</code></td></tr>
        </table>

        <div class="ideia"><p><b>Três regras de ouro para qualquer simulação:</b> (1) fixe a semente e crie o gerador uma única vez; (2) prefira operações vetorizadas no NumPy (<code>axis=1</code>, <code>cumsum</code>, <code>searchsorted</code>) a laços lentos; (3) reporte sempre a margem de erro — e lembre que ganhar <b>1 casa decimal</b> exige <b>100 vezes</b> mais simulações (\(1/\sqrt{N}\)).</p></div>

        <div class="quiz" data-correta="2">
          <p>Uma simulação deu \(\hat p=0{,}31\) com \(N=10^4\). Para ter erro 10 vezes menor, quantas amostras são necessárias, aproximadamente?</p>
          <ol>
            <li>\(10^5\)</li>
            <li>\(10^6\)</li>
            <li>\(10^8\)</li>
          </ol>
          <div class="explica">Como o erro cai como \(1/\sqrt{N}\), dividir o erro por 10 exige multiplicar \(N\) por 100: \(10^4 \times 100 = 10^6\).</div>
        </div>

        <div class="sintese"><ul>
          <li>Monte Carlo: simular, testar a condição e tirar a média; o erro cai com \(1/\sqrt{N}\).</li>
          <li>Tudo nasce de uniformes em \((0,1)\): discretas por comparações ou CDF acumulada; contínuas por transformada inversa ou rejeição.</li>
          <li>LGN, TCL, Poisson, Markov, passeios e browniano: tudo o que a teoria do curso previu pode ser visto e testado em poucas linhas de Python.</li>
        </ul></div>
      `,
    },
  ],
});
