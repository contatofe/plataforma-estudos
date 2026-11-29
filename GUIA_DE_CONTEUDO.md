# Guia de conteúdo da plataforma

Como escrever um capítulo. Vale para este curso e para cursos futuros.

## Arquivo do capítulo

Cada capítulo é um arquivo `cursos/<curso>/capNN.js` com **uma** chamada:

```js
registrarCapitulo('probabilidade', {
  n: 3,
  titulo: 'Variáveis aleatórias discretas',
  objetivos: ['Entender o que é uma variável aleatória', 'Calcular PMF, esperança e variância'],
  secoes: [
    {
      id: '3-1',                       // único no capítulo
      titulo: 'O que é uma variável aleatória',
      fonte: 'https://www.probabilitycourse.com/chapter3/3_1_1_random_variables.php', // página original
      html: String.raw`
        <p>...</p>
      `,
    },
    // ... mais seções; a penúltima é "Exercícios", a última é "Resumo do capítulo"
  ],
});
```

### Regras de sintaxe (importantes!)
- O `html` é **sempre** `String.raw\`...\`` (para que `\frac` etc. não sejam quebrados).
- Dentro do conteúdo **nunca** use crase (`` ` ``) nem a sequência `${`.
- Matemática com KaTeX: inline `\( ... \)`, em bloco `\[ ... \]`. **Não use `$`**.
- Valide com `node --check cursos/<curso>/capNN.js`.

## Estilo didático

- Português do Brasil, tom de conversa, frases curtas. **Síntese**: cada seção cabe em 3–6 minutos de leitura.
- Comece cada seção com uma pergunta ou situação concreta (um gancho), e só depois formalize.
- Sempre: intuição → definição/fórmula → exemplo resolvido → visual → mini-quiz.
- Termos técnicos: português primeiro, inglês entre parênteses na primeira menção. Ex.: "função massa de probabilidade (PMF)".
- Textos, exemplos e exercícios **próprios**. Use o curso original só para saber *quais tópicos* cobrir e em que ordem. Não traduza parágrafos nem copie enunciados.

## Componentes (HTML)

### Caixas
```html
<div class="ideia"><p><b>Ideia central:</b> ...</p></div>       <!-- o que você precisa levar -->
<div class="exemplo"><h4>Exemplo: dois dados</h4><p>...</p></div>  <!-- exemplo resolvido -->
<div class="atencao"><p><b>Pegadinha:</b> ...</p></div>          <!-- erro comum -->
<div class="formula">\[ P(A\mid B)=\frac{P(A\cap B)}{P(B)} \]</div>  <!-- fórmula-chave em destaque -->
<div class="sintese"><ul><li>...</li></ul></div>                 <!-- "Em síntese" no fim da seção -->
```

### Mini-quiz (feedback imediato)
```html
<div class="quiz" data-correta="2">
  <p>Pergunta?</p>
  <ol><li>opção 1</li><li>opção 2 (a correta, índice 2 começando em 1)</li><li>opção 3</li></ol>
  <div class="explica">Por que a opção 2 está certa.</div>
</div>
```

### Exercício (com dica e solução recolhíveis)
```html
<div class="exercicio" data-nivel="facil">   <!-- facil | medio | dificil -->
  <p>Enunciado...</p>
  <details><summary>Dica</summary><p>...</p></details>
  <details class="solucao"><summary>Solução</summary><p>... passo a passo ...</p><p><b>Resposta:</b> ...</p></details>
</div>
```

### Código Python executável (roda no navegador via Pyodide; numpy, scipy e matplotlib disponíveis)
```html
<pre class="python">import numpy as np
print(np.random.rand(3))</pre>
```
Escape `<` como `&lt;` e `&` como `&amp;` dentro do bloco. Gráficos: use `plt.show()` normalmente, eles aparecem na página.

### Código R executável (roda no navegador via webR, R 4.6)
```html
<pre class="r"># comentário explicando a linha
x &lt;- c(2, 4, 6)
mean(x)
plot(x)</pre>
```
- **Escape sempre** `<` como `&lt;` (inclusive no `&lt;-`), `>` como `&gt;` e `&` como `&amp;`.
- Sem crases (`` ` ``) e sem `${` no código. Os nomes de coluna precisam ser sintáticos.
- Os pacotes citados em `library(pac)` ou `pac::função` são instalados automaticamente. Para outros, use `data-pacotes="pac1,pac2"`.
- **Funcionam no webR:** pacotes base e recomendados (MASS, stats, etc.), psych, lavaan, semPlot, GPArotation, forecast, changepoint, deSolve, epiR, pwr, MVN, heplots, candisc. **Não funcionam:** mirt, ltm, DescTools, nlsr. Teste qualquer outro antes de usar.
- No webR não há processos paralelos: `psych::fa.parallel`, `polychoric` e `tetrachoric` (com várias colunas) precisam de `options(mc.cores = 1)` antes.
- Para facilitar o teste automático, declare os pacotes também em `data-pacotes`; no navegador eles são detectados sozinhos.
- O navegador não lê arquivos do seu computador. Use conjuntos de dados embutidos (iris, mtcars, ToothGrowth, AirPassengers, lavaan::HolzingerSwineford1939…), dados digitados no próprio código ou dados simulados com `set.seed`.
- Gráficos com `plot()`/`ggplot2` aparecem na página. Os blocos devem rodar em poucos segundos.
- Teste todos os blocos com o executor de webR em Node (veja o caminho no briefing).

### Diagramas
Para uso pontual, SVG inline. Use `currentColor` e as variáveis CSS `var(--c1)` ... `var(--c4)`, `var(--muted)`.
Envolva em `<figure class="diagrama">...<figcaption>legenda</figcaption></figure>`.

### Tabelas
`<table>` normal. Fica estilizada automaticamente.

### Visuais interativos
`<div class="viz" data-viz="NOME" data-params='{"chave": valor}'></div>`. JSON válido, com aspas duplas.

| NOME | Para que serve | params (todos opcionais) |
|---|---|---|
| `venn` | Pintar regiões de operações com conjuntos | `conjuntos`: 2 ou 3; `ops`: lista entre `"A∪B" "A∩B" "Aᶜ" "Bᶜ" "A−B" "B−A" "A△B" "(A∪B)ᶜ" "(A∩B)ᶜ" "Aᶜ∩Bᶜ" "Aᶜ∪Bᶜ" "A∩B∩C" "A∪B∪C" "(A∪B)∩C" "A∩(B∪C)" "A∪(B∩C)"` |
| `contagem` | Comparar as 4 formas de contar (ordem × reposição) e listar casos pequenos | `n`, `k` |
| `discreta` | PMF (e CDF) com controles deslizantes, média e variância | `dist`: `bernoulli` `binomial` `geometrica` `pascal` `hipergeometrica` `poisson` `uniforme`; `valores`: ex. `{"n":10,"p":0.3}` (`n p lambda m b r k a bmax`); `cdf`: true |
| `continua` | PDF/CDF com controles, área P(a&lt;X&lt;b) sombreada | `de`, `ate`: limites iniciais da área; `dist`: `uniforme` `exponencial` `normal` `gamma` `beta` `qui2` `t` `lognormal`; `valores`: ex. `{"mu":0,"sigma":1}` (`a b lambda mu sigma alfa beta k nu`); `area`: true |
| `moeda` | Lei dos grandes números: proporção de caras convergindo | `p` |
| `tlc` | Teorema central do limite: histograma de médias + normal | `base`: `uniforme` `exponencial` `bernoulli` `dado`; `n` |
| `monty-hall` | Jogar e simular o problema de Monty Hall | — |
| `aniversario` | Problema do aniversário: curva e simulação | — |
| `bayes` | Teste diagnóstico em 1000 pessoas (frequências naturais) | `prevalencia`, `sensibilidade`, `especificidade` |
| `passeio` | Passeio aleatório simples / movimento browniano | `tipo`: `aleatorio` `browniano`; `caminhos` |
| `poisson` | Processo de Poisson: chegadas na linha do tempo + contagens | `lambda` |
| `markov` | Cadeia de Markov: distribuição evoluindo + trajetória simulada | `estados`: `["A","B"]`; `P`: matriz de transição |
| `dispersao` | Normal bivariada: nuvem de pontos com correlação ρ | `rho` |
| `ic` | 100 intervalos de confiança simulados e cobertura | `n`, `confianca` |
| `teste` | Teste de hipóteses: região crítica, estatística observada, p-valor | `alfa`, `lado`: `bilateral` `direita` `esquerda` |
| `regressao` | Mínimos quadrados: pontos, reta ajustada, resíduos | `ruido` |
| `estimador` | Viés: variância amostral dividindo por n vs n−1 | `n` |
| `verossimilhanca` | Curva de verossimilhança e o EMV | `modelo`: `bernoulli` `exponencial` |
| `posterior` | Bayes Beta-Binomial: priori → posteriori, MAP e média | `alfa`, `beta`, `n`, `sucessos` |
| `desigualdades` | Markov e Chebyshev vs probabilidade exata | `dist`: `exponencial` `uniforme` `normal` |
| `processo` | Realizações de um processo aleatório + média do conjunto | `tipo`: `cosseno` `ruido-branco` `ar1` `browniano` |
| `funcao` | Gráfico de uma ou mais funções com parâmetros deslizantes; escalas log; tangente/derivada/elasticidade; área (integral) | `expr`: texto ou lista, em x e nos parâmetros (`^` = potência; `exp log ln log10 sqrt sin cos abs pow PI E`); `params`: `{"a":[min,max,passo,valor]}`; `x`: `[xmin,xmax]`; `y`: `[ymin,ymax]` (opcional); `escala`: `linear` `semilog` `loglog`; `escalas`: true (seletor); `derivada`: true ou x₀; `area`: `[a,b]`; `rotulos`, `titulo`, `xl`, `yl`, `info` |
| `edo` | Resolve EDOs (RK4) ou recorrências e plota no tempo; plano de fase opcional | `eqs`: `{"N":"r*N*(1-N/K)"}` (lado direito de dN/dt; com `discreto`: true é o valor no passo seguinte); `params` (igual a `funcao`); `inicial`: `{"N":[min,max,passo,valor]}` ou número; `t`: `[t0,t1]`; `discreto`; `fase`: `["x","y"]`; `mostrar`, `rotulos`, `y`, `titulo`, `info` |
| `roc` | Duas normais (saudáveis × doentes), ponto de corte, sens/esp/VPP/VPN/RV/Youden e curva ROC com AUC | `d` (separação), `corte`, `prevalencia` |
| `poder` | Poder de um teste z: distribuições sob H₀ e H₁, α, β, poder e curva de poder × n | `d`, `n`, `alfa`, `lado`: `bilateral` `direita`; `amostras`: 1 ou 2 |
| `tri` | Curva característica do item e função de informação (1PL/2PL/3PL) | `modelo`: `1PL` `2PL` `3PL`; `a`, `b`, `c`; `itens`: `[{"a":1,"b":-1,"nome":"fácil"}]` (curvas fixas para comparar) |

Use pelo menos um visual (interativo ou SVG) por seção sempre que fizer sentido.

## Cursos com R (biomatemática, evolução, estatística, psicometria)

- **Conteúdo antes do código.** Primeiro a ideia em palavras, a matemática e um visual. Só depois o bloco R ("Agora em R"), com comentários explicando cada linha e uma frase sobre o que observar na saída.
- **Exercícios:** primeiro os conceituais e de cálculo, depois os de R. Toda solução em R explica o raciocínio, não só o código.
- **Rigor:** notação correta, premissas explícitas (independência, normalidade, homocedasticidade…), unidades. Quando simplificar, avise que é uma simplificação. Cite a referência do curso (ex.: Batschelet 1978; McElreath & Boyd 2007; Johnson & Wichern 2007; Dancey & Reidy 2019).
- **Didática:** o leitor é estudante. Explique a intuição de cada termo novo antes de usá-lo, mostre números concretos e diga como interpretar cada resultado.
- Os materiais do professor servem de roteiro de tópicos, não de texto para copiar. Escreva com suas palavras, com exemplos e código próprios. Use o campo `fonte` com o link da aula no RPubs.
