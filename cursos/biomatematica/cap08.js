registrarCapitulo('biomatematica', {
  n: 8,
  titulo: 'Funções de várias variáveis',
  objetivos: [
    'Representar funções de duas variáveis por superfícies e curvas de nível',
    'Calcular e interpretar derivadas parciais (fatias, ceteris paribus) e o gradiente',
    'Usar o plano tangente, a aproximação de Taylor e a regra da cadeia para estimar variações',
    'Classificar pontos críticos com a Hessiana, ajustar curvas por mínimos quadrados e conhecer as EDPs',
  ],
  secoes: [
    {
      id: '8-1',
      titulo: 'Funções de duas variáveis e o gráfico em 3D',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>A produção de uma enzima depende da concentração do reagente <i>e</i> da temperatura. O crescimento de uma planta depende da luz <i>e</i> da água. Quase nenhum fenômeno biológico depende de uma variável só. Para tratar isso, precisamos de funções de duas (ou mais) variáveis.</p>

<div class="ideia"><p><b>Ideia central:</b> uma <b>função de duas variáveis</b> associa a cada par \( (x,y) \) um único número \( z=f(x,y) \). Seu gráfico não é uma curva, é uma <b>superfície</b> no espaço \( (x,y,z) \). A pergunta-chave que o capítulo responde é: <i>o que acontece com \( z \) quando mudo só uma das variáveis, mantendo a outra fixa?</i> (o princípio <i>ceteris paribus</i>, "tudo o mais constante").</p></div>

<h3>Um exemplo para o capítulo todo: a média geométrica</h3>
<p>A média geométrica de dois números não negativos é \( z=f(x,y)=\sqrt{xy} \). Os dois números podem ser escolhidos independentemente, então \( x \) e \( y \) são as <b>variáveis independentes</b> e \( z \) é a <b>variável dependente</b>.</p>
<ul>
<li><b>Domínio:</b> o conjunto dos pares permitidos, \( D=\{(x,y):x\ge0,\ y\ge0\} \) (o quadrante positivo do plano \( xy \)). Fora dele, a raiz não é real.</li>
<li><b>Imagem:</b> os valores que \( z \) assume, \( \{z:z\ge0\} \).</li>
</ul>
<table>
<tr><th>\( (x,y) \)</th><th>\( (1,4) \)</th><th>\( (4,9) \)</th><th>\( (0,5) \)</th><th>\( (3,3) \)</th></tr>
<tr><td>\( z=\sqrt{xy} \)</td><td>2</td><td>6</td><td>0</td><td>3</td></tr>
</table>
<p>Observe: \( f(3,3)=3 \) (a média geométrica de dois números iguais é o próprio número) e \( f(0,5)=0 \) (basta um zero).</p>

<h3>Do ponto à superfície</h3>
<p>Cada par \( (x,y) \) é um ponto no plano horizontal. Sobre ele, na vertical, marcamos a altura \( z=f(x,y) \). O conjunto de todos esses pontos \( (x,y,z) \) é uma superfície, como um terreno em que \( z \) é a altitude.</p>
<figure class="diagrama">
<svg viewBox="0 0 520 360" role="img" aria-label="Superfície em três dimensões">
<polygon points="260.0,237.8 363.8,281.4 260.0,325.0 156.2,281.4" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<polygon points="260.0,237.8 268.7,241.4 260.0,228.1 251.3,241.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,241.4 260.0,228.1 251.3,224.8 242.7,245.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,241.4 277.3,245.0 268.7,224.8 260.0,228.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,245.0 251.3,224.8 242.7,223.0 234.0,248.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,228.1 268.7,224.8 260.0,218.5 251.3,224.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,245.0 286.0,248.7 277.3,223.0 268.7,224.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,248.7 242.7,223.0 234.0,222.1 225.4,252.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,224.8 260.0,218.5 251.3,214.6 242.7,223.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,224.8 277.3,223.0 268.7,214.6 260.0,218.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,248.7 294.6,252.3 286.0,222.1 277.3,223.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,252.3 234.0,222.1 225.4,221.8 216.7,255.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,223.0 251.3,214.6 242.7,211.8 234.0,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,218.5 268.7,214.6 260.0,208.9 251.3,214.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,223.0 286.0,222.1 277.3,211.8 268.7,214.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,252.3 303.3,255.9 294.6,221.8 286.0,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,255.9 225.4,221.8 216.7,221.8 208.1,259.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,222.1 242.7,211.8 234.0,209.8 225.4,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,214.6 260.0,208.9 251.3,204.7 242.7,211.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,214.6 277.3,211.8 268.7,204.7 260.0,208.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,222.1 294.6,221.8 286.0,209.8 277.3,211.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,255.9 311.9,259.6 303.3,221.8 294.6,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,259.6 216.7,221.8 208.1,222.1 199.4,263.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,221.8 234.0,209.8 225.4,208.3 216.7,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,211.8 251.3,204.7 242.7,201.4 234.0,209.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,208.9 268.7,204.7 260.0,199.3 251.3,204.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,211.8 286.0,209.8 277.3,201.4 268.7,204.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,221.8 303.3,221.8 294.6,208.3 286.0,209.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,259.6 320.6,263.2 311.9,222.1 303.3,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,263.2 208.1,222.1 199.4,222.7 190.8,266.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,221.8 225.4,208.3 216.7,207.3 208.1,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,209.8 242.7,201.4 234.0,198.8 225.4,208.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,204.7 260.0,199.3 251.3,194.9 242.7,201.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,204.7 277.3,201.4 268.7,194.9 260.0,199.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,209.8 294.6,208.3 286.0,198.8 277.3,201.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,221.8 311.9,222.1 303.3,207.3 294.6,208.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,263.2 329.2,266.8 320.6,222.7 311.9,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,266.8 199.4,222.7 190.8,223.4 182.1,270.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,222.1 216.7,207.3 208.1,206.5 199.4,222.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,208.3 234.0,198.8 225.4,196.7 216.7,207.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,201.4 251.3,194.9 242.7,191.3 234.0,198.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,199.3 268.7,194.9 260.0,189.6 251.3,194.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,201.4 286.0,198.8 277.3,191.3 268.7,194.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,208.3 303.3,207.3 294.6,196.7 286.0,198.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,222.1 320.6,222.7 311.9,206.5 303.3,207.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,266.8 337.9,270.5 329.2,223.4 320.6,222.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,270.5 190.8,223.4 182.1,224.3 173.5,274.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,222.7 208.1,206.5 199.4,206.1 190.8,223.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,207.3 225.4,196.7 216.7,195.0 208.1,206.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,198.8 242.7,191.3 234.0,188.3 225.4,196.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,194.9 260.0,189.6 251.3,185.2 242.7,191.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,194.9 277.3,191.3 268.7,185.2 260.0,189.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,198.8 294.6,196.7 286.0,188.3 277.3,191.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,207.3 311.9,206.5 303.3,195.0 294.6,196.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,222.7 329.2,223.4 320.6,206.1 311.9,206.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,270.5 346.5,274.1 337.9,224.3 329.2,223.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="173.5,274.1 182.1,224.3 173.5,225.3 164.8,277.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,223.4 199.4,206.1 190.8,205.8 182.1,224.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,206.5 216.7,195.0 208.1,193.6 199.4,206.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,196.7 234.0,188.3 225.4,185.8 216.7,195.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,191.3 251.3,185.2 242.7,181.4 234.0,188.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,189.6 268.7,185.2 260.0,180.0 251.3,185.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,191.3 286.0,188.3 277.3,181.4 268.7,185.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,196.7 303.3,195.0 294.6,185.8 286.0,188.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,206.5 320.6,206.1 311.9,193.6 303.3,195.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,223.4 337.9,224.3 329.2,205.8 320.6,206.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="346.5,274.1 355.2,277.8 346.5,225.3 337.9,224.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="164.8,277.8 173.5,225.3 164.8,226.5 156.2,281.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,224.3 190.8,205.8 182.1,205.8 173.5,225.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,206.1 208.1,193.6 199.4,192.5 190.8,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,195.0 225.4,185.8 216.7,183.6 208.1,193.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,188.3 242.7,181.4 234.0,178.2 225.4,185.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,185.2 260.0,180.0 251.3,175.5 242.7,181.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,185.2 277.3,181.4 268.7,175.5 260.0,180.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,188.3 294.6,185.8 286.0,178.2 277.3,181.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,195.0 311.9,193.6 303.3,183.6 294.6,185.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,206.1 329.2,205.8 320.6,192.5 311.9,193.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,224.3 346.5,225.3 337.9,205.8 329.2,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="355.2,277.8 363.8,281.4 355.2,226.5 346.5,225.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="173.5,225.3 182.1,205.8 173.5,205.9 164.8,226.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,205.8 199.4,192.5 190.8,191.6 182.1,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,193.6 216.7,183.6 208.1,181.8 199.4,192.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,185.8 234.0,178.2 225.4,175.3 216.7,183.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,181.4 251.3,175.5 242.7,171.6 234.0,178.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,180.0 268.7,175.5 260.0,170.4 251.3,175.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,181.4 286.0,178.2 277.3,171.6 268.7,175.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,185.8 303.3,183.6 294.6,175.3 286.0,178.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,193.6 320.6,192.5 311.9,181.8 303.3,183.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,205.8 337.9,205.8 329.2,191.6 320.6,192.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="346.5,225.3 355.2,226.5 346.5,205.9 337.9,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,205.8 190.8,191.6 182.1,190.9 173.5,205.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,192.5 208.1,181.8 199.4,180.2 190.8,191.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,183.6 225.4,175.3 216.7,172.8 208.1,181.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,178.2 242.7,171.6 234.0,168.1 225.4,175.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,175.5 260.0,170.4 251.3,165.8 242.7,171.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,175.5 277.3,171.6 268.7,165.8 260.0,170.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,178.2 294.6,175.3 286.0,168.1 277.3,171.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,183.6 311.9,181.8 303.3,172.8 294.6,175.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,192.5 329.2,191.6 320.6,180.2 311.9,181.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,205.8 346.5,205.9 337.9,190.9 329.2,191.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,191.6 199.4,180.2 190.8,178.9 182.1,190.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,181.8 216.7,172.8 208.1,170.6 199.4,180.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,175.3 234.0,168.1 225.4,165.0 216.7,172.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,171.6 251.3,165.8 242.7,161.8 234.0,168.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,170.4 268.7,165.8 260.0,160.7 251.3,165.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,171.6 286.0,168.1 277.3,161.8 268.7,165.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,175.3 303.3,172.8 294.6,165.0 286.0,168.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,181.8 320.6,180.2 311.9,170.6 303.3,172.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,191.6 337.9,190.9 329.2,178.9 320.6,180.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,180.2 208.1,170.6 199.4,168.7 190.8,178.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,172.8 225.4,165.0 216.7,162.3 208.1,170.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,168.1 242.7,161.8 234.0,158.2 225.4,165.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,165.8 260.0,160.7 251.3,156.2 242.7,161.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,165.8 277.3,161.8 268.7,156.2 260.0,160.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,168.1 294.6,165.0 286.0,158.2 277.3,161.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,172.8 311.9,170.6 303.3,162.3 294.6,165.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,180.2 329.2,178.9 320.6,168.7 311.9,170.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,170.6 216.7,162.3 208.1,159.8 199.4,168.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,165.0 234.0,158.2 225.4,154.9 216.7,162.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,161.8 251.3,156.2 242.7,152.1 234.0,158.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,160.7 268.7,156.2 260.0,151.1 251.3,156.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,161.8 286.0,158.2 277.3,152.1 268.7,156.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,165.0 303.3,162.3 294.6,154.9 286.0,158.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,170.6 320.6,168.7 311.9,159.8 303.3,162.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,162.3 225.4,154.9 216.7,152.0 208.1,159.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,158.2 242.7,152.1 234.0,148.3 225.4,154.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,156.2 260.0,151.1 251.3,146.5 242.7,152.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,156.2 277.3,152.1 268.7,146.5 260.0,151.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,158.2 294.6,154.9 286.0,148.3 277.3,152.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,162.3 311.9,159.8 303.3,152.0 294.6,154.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,154.9 234.0,148.3 225.4,144.9 216.7,152.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,152.1 251.3,146.5 242.7,142.3 234.0,148.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,151.1 268.7,146.5 260.0,141.5 251.3,146.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,152.1 286.0,148.3 277.3,142.3 268.7,146.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,154.9 303.3,152.0 294.6,144.9 286.0,148.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,148.3 242.7,142.3 234.0,138.5 225.4,144.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,146.5 260.0,141.5 251.3,136.9 242.7,142.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,146.5 277.3,142.3 268.7,136.9 260.0,141.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,148.3 294.6,144.9 286.0,138.5 277.3,142.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,142.3 251.3,136.9 242.7,132.6 234.0,138.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,141.5 268.7,136.9 260.0,131.9 251.3,136.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,142.3 286.0,138.5 277.3,132.6 268.7,136.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,136.9 260.0,131.9 251.3,127.2 242.7,132.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,136.9 277.3,132.6 268.7,127.2 260.0,131.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,131.9 268.7,127.2 260.0,122.2 251.3,127.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<line x1="260.0" y1="237.8" x2="363.8" y2="281.4" stroke="currentColor" stroke-width="1.6"/>
<text x="373.8" y="295.4" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">x</text>
<line x1="260.0" y1="237.8" x2="156.2" y2="281.4" stroke="currentColor" stroke-width="1.6"/>
<text x="144.2" y="295.4" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">y</text>
<line x1="260.0" y1="237.8" x2="260.0" y2="35.0" stroke="currentColor" stroke-width="1.6"/>
<text x="256.0" y="27.0" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">z</text>
</svg>
<figcaption>Superfície z = √(xy) para x e y entre 0 e 4 (visão em perspectiva). Ao longo dos eixos, z = 0; no canto (4, 4), z = 4.</figcaption>
</figure>
<p>Duas dificuldades práticas de desenhar em 3D: a perspectiva esconde partes da superfície e é difícil <i>ler valores</i> no desenho. Por isso, o passo seguinte (curvas de nível) troca a superfície por um mapa plano.</p>

<div class="atencao"><p><b>Pegadinha:</b> "função de duas variáveis" não é "duas funções". É <i>uma</i> regra que recebe <i>dois</i> números. Trocar a ordem importa: em geral \( f(x,y)\ne f(y,x) \) (a média geométrica é um caso simétrico, por coincidência).</p></div>

<h3>Agora em R</h3>
<p>Para desenhar uma superfície no R base, calculamos \( f \) numa grade e usamos <code>persp()</code>. A função <code>outer(x, y, f)</code> avalia \( f \) em todas as combinações de \( x \) e \( y \).</p>
<pre class="r">f &lt;- function(x, y) sqrt(x * y)             # a função de duas variáveis
f(c(1, 4, 0, 3), c(4, 9, 5, 3))              # valores da tabela: 2 6 0 3
x &lt;- seq(0, 4, length.out = 25)
y &lt;- seq(0, 4, length.out = 25)
z &lt;- outer(x, y, f)                          # matriz: z[i, j] = f(x[i], y[j])
dim(z)                                       # 25 x 25 alturas
persp(x, y, z, theta = 35, phi = 25, expand = 0.7, col = "lightblue",
      xlab = "x", ylab = "y", zlab = "z")    # theta, phi: ângulos de visão</pre>
<p>Observe que a matriz tem 25 x 25 valores e que a superfície toca \( z=0 \) sobre os eixos e sobe até 4 no canto. Mude <code>theta</code> e <code>phi</code> para girar a vista.</p>

<div class="quiz" data-correta="2">
  <p>Qual é o domínio natural de \( f(x,y)=\sqrt{xy} \) se exigirmos \( x\ge0 \) e \( y\ge0 \)?</p>
  <ol><li>Todo o plano</li><li>O quadrante \( x\ge0,\ y\ge0 \)</li><li>Só a reta \( x=y \)</li></ol>
  <div class="explica">Com \( x,y\ge0 \) o produto é não negativo e a raiz existe. (Se um fosse negativo e o outro positivo, \( xy<0 \) e a raiz não seria real.)</div>
</div>
<div class="quiz" data-correta="3">
  <p>Qual é \( f(9,4) \) para \( f=\sqrt{xy} \)?</p>
  <ol><li>13</li><li>36</li><li>6</li></ol>
  <div class="explica">\( \sqrt{9\cdot4}=\sqrt{36}=6 \). (36 é \( xy \), e 13 é a soma.)</div>
</div>

<div class="sintese"><ul>
<li>\( z=f(x,y) \): cada par \( (x,y) \) do domínio dá um valor \( z \).</li>
<li>O gráfico é uma superfície no espaço; é difícil ler valores nela.</li>
<li>No R: <code>outer(x, y, f)</code> gera a grade de valores e <code>persp()</code> desenha a superfície.</li>
</ul></div>
`,
    },
    {
      id: '8-2',
      titulo: 'Curvas de nível: o mapa da superfície',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Um mapa topográfico mostra uma montanha em duas dimensões: cada linha liga os pontos de mesma altitude. Onde as linhas ficam apertadas, o terreno é íngreme; onde ficam afastadas, é plano. Podemos fazer o mesmo com qualquer função de duas variáveis.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>curva de nível</b> de \( f \) com valor \( c \) é o conjunto de pontos do plano \( xy \) onde \( f(x,y)=c \). Desenhar várias, para valores \( c \) regularmente espaçados, forma o mapa de contorno da superfície.</p></div>

<h3>Exemplo: média geométrica</h3>
<p>Para \( \sqrt{xy}=c \): elevando ao quadrado, \( xy=c^2 \), ou \( y=c^2/x \). As curvas de nível são <b>hipérboles</b>. Cada uma responde: <i>que combinações de \( x \) e \( y \) dão a mesma média geométrica \( c \)?</i></p>
<figure class="diagrama">
<svg viewBox="0 0 420 380" role="img" aria-label="Curvas de nível da média geométrica, hipérboles xy igual a constante">
<rect x="44" y="16" width="356" height="320" fill="none" stroke="currentColor" stroke-width="1.2"/>
<text x="44.0" y="353" text-anchor="middle" font-size="12" fill="currentColor">0</text><text x="36" y="340.0" text-anchor="end" font-size="12" fill="currentColor">0</text>
<text x="162.66666666666666" y="353" text-anchor="middle" font-size="12" fill="currentColor">2</text><text x="36" y="233.33333333333334" text-anchor="end" font-size="12" fill="currentColor">2</text>
<text x="281.3333333333333" y="353" text-anchor="middle" font-size="12" fill="currentColor">4</text><text x="36" y="126.66666666666669" text-anchor="end" font-size="12" fill="currentColor">4</text>
<text x="400.0" y="353" text-anchor="middle" font-size="12" fill="currentColor">6</text><text x="36" y="20.0" text-anchor="end" font-size="12" fill="currentColor">6</text>
<polyline points="54.6,38.8 55.8,68.5 57.0,92.8 58.2,113.1 59.4,130.2 60.6,144.9 61.7,157.7 62.9,168.8 64.1,178.6 65.3,187.4 66.5,195.2 67.7,202.2 68.8,208.6 70.0,214.4 71.2,219.7 72.4,224.5 73.6,229.0 74.8,233.1 75.9,236.9 77.1,240.5 78.3,243.7 79.5,246.8 80.7,249.7 81.9,252.4 83.0,254.9 84.2,257.3 85.4,259.6 86.6,261.7 87.8,263.7 88.9,265.6 90.1,267.4 91.3,269.1 92.5,270.7 93.7,272.3 94.9,273.8 96.0,275.2 97.2,276.5 98.4,277.8 99.6,279.1 100.8,280.3 102.0,281.4 103.1,282.5 104.3,283.5 105.5,284.5 106.7,285.5 107.9,286.5 109.1,287.4 110.2,288.2 111.4,289.1 112.6,289.9 113.8,290.7 115.0,291.4 116.1,292.1 117.3,292.8 118.5,293.5 119.7,294.2 120.9,294.8 122.1,295.5 123.2,296.1 124.4,296.7 125.6,297.2 126.8,297.8 128.0,298.3 129.2,298.8 130.3,299.3 131.5,299.8 132.7,300.3 133.9,300.8 135.1,301.3 136.3,301.7 137.4,302.1 138.6,302.6 139.8,303.0 141.0,303.4 142.2,303.8 143.4,304.1 144.5,304.5 145.7,304.9 146.9,305.2 148.1,305.6 149.3,305.9 150.4,306.3 151.6,306.6 152.8,306.9 154.0,307.2 155.2,307.5 156.4,307.8 157.5,308.1 158.7,308.4 159.9,308.7 161.1,309.0 162.3,309.2 163.5,309.5 164.6,309.8 165.8,310.0 167.0,310.3 168.2,310.5 169.4,310.8 170.6,311.0 171.7,311.2 172.9,311.5 174.1,311.7 175.3,311.9 176.5,312.1 177.7,312.3 178.8,312.5 180.0,312.7 181.2,312.9 182.4,313.1 183.6,313.3 184.7,313.5 185.9,313.7 187.1,313.9 188.3,314.1 189.5,314.2 190.7,314.4 191.8,314.6 193.0,314.8 194.2,314.9 195.4,315.1 196.6,315.3 197.8,315.4 198.9,315.6 200.1,315.7 201.3,315.9 202.5,316.0 203.7,316.2 204.9,316.3 206.0,316.5 207.2,316.6 208.4,316.8 209.6,316.9 210.8,317.0 211.9,317.2 213.1,317.3 214.3,317.4 215.5,317.5 216.7,317.7 217.9,317.8 219.0,317.9 220.2,318.0 221.4,318.2 222.6,318.3 223.8,318.4 225.0,318.5 226.1,318.6 227.3,318.7 228.5,318.8 229.7,319.0 230.9,319.1 232.1,319.2 233.2,319.3 234.4,319.4 235.6,319.5 236.8,319.6 238.0,319.7 239.2,319.8 240.3,319.9 241.5,320.0 242.7,320.1 243.9,320.2 245.1,320.3 246.2,320.4 247.4,320.4 248.6,320.5 249.8,320.6 251.0,320.7 252.2,320.8 253.3,320.9 254.5,321.0 255.7,321.1 256.9,321.1 258.1,321.2 259.3,321.3 260.4,321.4 261.6,321.5 262.8,321.5 264.0,321.6 265.2,321.7 266.4,321.8 267.5,321.8 268.7,321.9 269.9,322.0 271.1,322.1 272.3,322.1 273.4,322.2 274.6,322.3 275.8,322.3 277.0,322.4 278.2,322.5 279.4,322.6 280.5,322.6 281.7,322.7 282.9,322.8 284.1,322.8 285.3,322.9 286.5,322.9 287.6,323.0 288.8,323.1 290.0,323.1 291.2,323.2 292.4,323.3 293.6,323.3 294.7,323.4 295.9,323.4 297.1,323.5 298.3,323.6 299.5,323.6 300.7,323.7 301.8,323.7 303.0,323.8 304.2,323.8 305.4,323.9 306.6,323.9 307.7,324.0 308.9,324.1 310.1,324.1 311.3,324.2 312.5,324.2 313.7,324.3 314.8,324.3 316.0,324.4 317.2,324.4 318.4,324.5 319.6,324.5 320.8,324.6 321.9,324.6 323.1,324.7 324.3,324.7 325.5,324.8 326.7,324.8 327.9,324.9 329.0,324.9 330.2,324.9 331.4,325.0 332.6,325.0 333.8,325.1 335.0,325.1 336.1,325.2 337.3,325.2 338.5,325.3 339.7,325.3 340.9,325.3 342.0,325.4 343.2,325.4 344.4,325.5 345.6,325.5 346.8,325.5 348.0,325.6 349.1,325.6 350.3,325.7 351.5,325.7 352.7,325.7 353.9,325.8 355.1,325.8 356.2,325.9 357.4,325.9 358.6,325.9 359.8,326.0 361.0,326.0 362.2,326.1 363.3,326.1 364.5,326.1 365.7,326.2 366.9,326.2 368.1,326.2 369.2,326.3 370.4,326.3 371.6,326.3 372.8,326.4 374.0,326.4 375.2,326.4 376.3,326.5 377.5,326.5 378.7,326.5 379.9,326.6 381.1,326.6 382.3,326.6 383.4,326.7 384.6,326.7 385.8,326.7 387.0,326.8 388.2,326.8 389.4,326.8 390.5,326.9 391.7,326.9 392.9,326.9 394.1,327.0 395.3,327.0 396.5,327.0 397.6,327.1 398.8,327.1 400.0,327.1" fill="none" stroke="var(--c1)" stroke-width="2.4"/>
<text x="89.6" y="250.0" font-size="12" fill="var(--c1)" font-weight="600">z = 1</text>
<polyline points="84.2,21.3 85.4,30.2 86.6,38.7 87.8,46.8 88.9,54.4 90.1,61.6 91.3,68.5 92.5,75.0 93.7,81.2 94.9,87.1 96.0,92.8 97.2,98.2 98.4,103.4 99.6,108.3 100.8,113.1 102.0,117.6 103.1,122.0 104.3,126.2 105.5,130.2 106.7,134.1 107.9,137.8 109.1,141.4 110.2,144.9 111.4,148.3 112.6,151.5 113.8,154.6 115.0,157.6 116.1,160.6 117.3,163.4 118.5,166.1 119.7,168.8 120.9,171.4 122.1,173.9 123.2,176.3 124.4,178.6 125.6,180.9 126.8,183.1 128.0,185.3 129.2,187.4 130.3,189.4 131.5,191.4 132.7,193.3 133.9,195.2 135.1,197.0 136.3,198.8 137.4,200.5 138.6,202.2 139.8,203.9 141.0,205.5 142.2,207.1 143.4,208.6 144.5,210.1 145.7,211.6 146.9,213.0 148.1,214.4 149.3,215.8 150.4,217.1 151.6,218.4 152.8,219.7 154.0,220.9 155.2,222.1 156.4,223.3 157.5,224.5 158.7,225.7 159.9,226.8 161.1,227.9 162.3,229.0 163.5,230.0 164.6,231.1 165.8,232.1 167.0,233.1 168.2,234.1 169.4,235.0 170.6,236.0 171.7,236.9 172.9,237.8 174.1,238.7 175.3,239.6 176.5,240.4 177.7,241.3 178.8,242.1 180.0,242.9 181.2,243.7 182.4,244.5 183.6,245.3 184.7,246.1 185.9,246.8 187.1,247.6 188.3,248.3 189.5,249.0 190.7,249.7 191.8,250.4 193.0,251.1 194.2,251.7 195.4,252.4 196.6,253.0 197.8,253.7 198.9,254.3 200.1,254.9 201.3,255.5 202.5,256.1 203.7,256.7 204.9,257.3 206.0,257.9 207.2,258.4 208.4,259.0 209.6,259.6 210.8,260.1 211.9,260.6 213.1,261.2 214.3,261.7 215.5,262.2 216.7,262.7 217.9,263.2 219.0,263.7 220.2,264.2 221.4,264.7 222.6,265.1 223.8,265.6 225.0,266.1 226.1,266.5 227.3,267.0 228.5,267.4 229.7,267.8 230.9,268.3 232.1,268.7 233.2,269.1 234.4,269.5 235.6,269.9 236.8,270.3 238.0,270.7 239.2,271.1 240.3,271.5 241.5,271.9 242.7,272.3 243.9,272.7 245.1,273.0 246.2,273.4 247.4,273.8 248.6,274.1 249.8,274.5 251.0,274.8 252.2,275.2 253.3,275.5 254.5,275.9 255.7,276.2 256.9,276.5 258.1,276.9 259.3,277.2 260.4,277.5 261.6,277.8 262.8,278.2 264.0,278.5 265.2,278.8 266.4,279.1 267.5,279.4 268.7,279.7 269.9,280.0 271.1,280.3 272.3,280.5 273.4,280.8 274.6,281.1 275.8,281.4 277.0,281.7 278.2,281.9 279.4,282.2 280.5,282.5 281.7,282.8 282.9,283.0 284.1,283.3 285.3,283.5 286.5,283.8 287.6,284.0 288.8,284.3 290.0,284.5 291.2,284.8 292.4,285.0 293.6,285.3 294.7,285.5 295.9,285.8 297.1,286.0 298.3,286.2 299.5,286.5 300.7,286.7 301.8,286.9 303.0,287.1 304.2,287.4 305.4,287.6 306.6,287.8 307.7,288.0 308.9,288.2 310.1,288.4 311.3,288.6 312.5,288.9 313.7,289.1 314.8,289.3 316.0,289.5 317.2,289.7 318.4,289.9 319.6,290.1 320.8,290.3 321.9,290.5 323.1,290.7 324.3,290.8 325.5,291.0 326.7,291.2 327.9,291.4 329.0,291.6 330.2,291.8 331.4,292.0 332.6,292.1 333.8,292.3 335.0,292.5 336.1,292.7 337.3,292.8 338.5,293.0 339.7,293.2 340.9,293.4 342.0,293.5 343.2,293.7 344.4,293.9 345.6,294.0 346.8,294.2 348.0,294.4 349.1,294.5 350.3,294.7 351.5,294.8 352.7,295.0 353.9,295.2 355.1,295.3 356.2,295.5 357.4,295.6 358.6,295.8 359.8,295.9 361.0,296.1 362.2,296.2 363.3,296.4 364.5,296.5 365.7,296.7 366.9,296.8 368.1,296.9 369.2,297.1 370.4,297.2 371.6,297.4 372.8,297.5 374.0,297.6 375.2,297.8 376.3,297.9 377.5,298.0 378.7,298.2 379.9,298.3 381.1,298.4 382.3,298.6 383.4,298.7 384.6,298.8 385.8,299.0 387.0,299.1 388.2,299.2 389.4,299.3 390.5,299.5 391.7,299.6 392.9,299.7 394.1,299.8 395.3,300.0 396.5,300.1 397.6,300.2 398.8,300.3 400.0,300.4" fill="none" stroke="var(--c3)" stroke-width="2.4"/>
<text x="119.2" y="147.1" font-size="12" fill="var(--c3)" font-weight="600">z = 2</text>
<polyline points="133.9,19.2 135.1,23.3 136.3,27.3 137.4,31.2 138.6,35.0 139.8,38.7 141.0,42.4 142.2,45.9 143.4,49.3 144.5,52.7 145.7,56.0 146.9,59.2 148.1,62.4 149.3,65.4 150.4,68.5 151.6,71.4 152.8,74.3 154.0,77.1 155.2,79.8 156.4,82.5 157.5,85.2 158.7,87.8 159.9,90.3 161.1,92.8 162.3,95.2 163.5,97.6 164.6,99.9 165.8,102.2 167.0,104.5 168.2,106.7 169.4,108.8 170.6,111.0 171.7,113.0 172.9,115.1 174.1,117.1 175.3,119.1 176.5,121.0 177.7,122.9 178.8,124.8 180.0,126.6 181.2,128.4 182.4,130.2 183.6,131.9 184.7,133.7 185.9,135.3 187.1,137.0 188.3,138.6 189.5,140.2 190.7,141.8 191.8,143.4 193.0,144.9 194.2,146.4 195.4,147.9 196.6,149.3 197.8,150.8 198.9,152.2 200.1,153.6 201.3,154.9 202.5,156.3 203.7,157.6 204.9,158.9 206.0,160.2 207.2,161.5 208.4,162.8 209.6,164.0 210.8,165.2 211.9,166.4 213.1,167.6 214.3,168.8 215.5,169.9 216.7,171.1 217.9,172.2 219.0,173.3 220.2,174.4 221.4,175.5 222.6,176.5 223.8,177.6 225.0,178.6 226.1,179.6 227.3,180.6 228.5,181.6 229.7,182.6 230.9,183.6 232.1,184.6 233.2,185.5 234.4,186.4 235.6,187.4 236.8,188.3 238.0,189.2 239.2,190.1 240.3,190.9 241.5,191.8 242.7,192.7 243.9,193.5 245.1,194.4 246.2,195.2 247.4,196.0 248.6,196.8 249.8,197.6 251.0,198.4 252.2,199.2 253.3,200.0 254.5,200.7 255.7,201.5 256.9,202.2 258.1,203.0 259.3,203.7 260.4,204.4 261.6,205.1 262.8,205.8 264.0,206.5 265.2,207.2 266.4,207.9 267.5,208.6 268.7,209.3 269.9,209.9 271.1,210.6 272.3,211.2 273.4,211.9 274.6,212.5 275.8,213.1 277.0,213.8 278.2,214.4 279.4,215.0 280.5,215.6 281.7,216.2 282.9,216.8 284.1,217.4 285.3,218.0 286.5,218.5 287.6,219.1 288.8,219.7 290.0,220.2 291.2,220.8 292.4,221.3 293.6,221.9 294.7,222.4 295.9,222.9 297.1,223.5 298.3,224.0 299.5,224.5 300.7,225.0 301.8,225.5 303.0,226.0 304.2,226.5 305.4,227.0 306.6,227.5 307.7,228.0 308.9,228.5 310.1,229.0 311.3,229.5 312.5,229.9 313.7,230.4 314.8,230.8 316.0,231.3 317.2,231.8 318.4,232.2 319.6,232.7 320.8,233.1 321.9,233.5 323.1,234.0 324.3,234.4 325.5,234.8 326.7,235.2 327.9,235.7 329.0,236.1 330.2,236.5 331.4,236.9 332.6,237.3 333.8,237.7 335.0,238.1 336.1,238.5 337.3,238.9 338.5,239.3 339.7,239.7 340.9,240.1 342.0,240.4 343.2,240.8 344.4,241.2 345.6,241.6 346.8,241.9 348.0,242.3 349.1,242.7 350.3,243.0 351.5,243.4 352.7,243.7 353.9,244.1 355.1,244.4 356.2,244.8 357.4,245.1 358.6,245.5 359.8,245.8 361.0,246.1 362.2,246.5 363.3,246.8 364.5,247.1 365.7,247.5 366.9,247.8 368.1,248.1 369.2,248.4 370.4,248.8 371.6,249.1 372.8,249.4 374.0,249.7 375.2,250.0 376.3,250.3 377.5,250.6 378.7,250.9 379.9,251.2 381.1,251.5 382.3,251.8 383.4,252.1 384.6,252.4 385.8,252.7 387.0,253.0 388.2,253.3 389.4,253.5 390.5,253.8 391.7,254.1 392.9,254.4 394.1,254.6 395.3,254.9 396.5,255.2 397.6,255.5 398.8,255.7 400.0,256.0" fill="none" stroke="var(--c2)" stroke-width="2.4"/>
<text x="168.7" y="90.0" font-size="12" fill="var(--c2)" font-weight="600">z = 3</text>
<polyline points="202.5,16.5 203.7,18.9 204.9,21.2 206.0,23.5 207.2,25.8 208.4,28.0 209.6,30.2 210.8,32.4 211.9,34.5 213.1,36.6 214.3,38.7 215.5,40.8 216.7,42.8 217.9,44.8 219.0,46.8 220.2,48.7 221.4,50.6 222.6,52.5 223.8,54.4 225.0,56.2 226.1,58.0 227.3,59.8 228.5,61.6 229.7,63.3 230.9,65.1 232.1,66.8 233.2,68.4 234.4,70.1 235.6,71.8 236.8,73.4 238.0,75.0 239.2,76.6 240.3,78.1 241.5,79.7 242.7,81.2 243.9,82.7 245.1,84.2 246.2,85.7 247.4,87.1 248.6,88.6 249.8,90.0 251.0,91.4 252.2,92.8 253.3,94.1 254.5,95.5 255.7,96.8 256.9,98.2 258.1,99.5 259.3,100.8 260.4,102.1 261.6,103.3 262.8,104.6 264.0,105.8 265.2,107.1 266.4,108.3 267.5,109.5 268.7,110.7 269.9,111.9 271.1,113.0 272.3,114.2 273.4,115.3 274.6,116.5 275.8,117.6 277.0,118.7 278.2,119.8 279.4,120.9 280.5,122.0 281.7,123.0 282.9,124.1 284.1,125.1 285.3,126.2 286.5,127.2 287.6,128.2 288.8,129.2 290.0,130.2 291.2,131.2 292.4,132.1 293.6,133.1 294.7,134.1 295.9,135.0 297.1,136.0 298.3,136.9 299.5,137.8 300.7,138.7 301.8,139.6 303.0,140.5 304.2,141.4 305.4,142.3 306.6,143.2 307.7,144.0 308.9,144.9 310.1,145.7 311.3,146.6 312.5,147.4 313.7,148.2 314.8,149.1 316.0,149.9 317.2,150.7 318.4,151.5 319.6,152.3 320.8,153.1 321.9,153.8 323.1,154.6 324.3,155.4 325.5,156.1 326.7,156.9 327.9,157.6 329.0,158.4 330.2,159.1 331.4,159.8 332.6,160.6 333.8,161.3 335.0,162.0 336.1,162.7 337.3,163.4 338.5,164.1 339.7,164.8 340.9,165.4 342.0,166.1 343.2,166.8 344.4,167.5 345.6,168.1 346.8,168.8 348.0,169.4 349.1,170.1 350.3,170.7 351.5,171.4 352.7,172.0 353.9,172.6 355.1,173.2 356.2,173.8 357.4,174.5 358.6,175.1 359.8,175.7 361.0,176.3 362.2,176.9 363.3,177.4 364.5,178.0 365.7,178.6 366.9,179.2 368.1,179.8 369.2,180.3 370.4,180.9 371.6,181.5 372.8,182.0 374.0,182.6 375.2,183.1 376.3,183.7 377.5,184.2 378.7,184.7 379.9,185.3 381.1,185.8 382.3,186.3 383.4,186.8 384.6,187.4 385.8,187.9 387.0,188.4 388.2,188.9 389.4,189.4 390.5,189.9 391.7,190.4 392.9,190.9 394.1,191.4 395.3,191.9 396.5,192.3 397.6,192.8 398.8,193.3 400.0,193.8" fill="none" stroke="var(--c4)" stroke-width="2.4"/>
<text x="237.9" y="60.5" font-size="12" fill="var(--c4)" font-weight="600">z = 4</text>
<polyline points="292.4,17.5 293.6,19.0 294.7,20.5 295.9,22.0 297.1,23.4 298.3,24.9 299.5,26.3 300.7,27.8 301.8,29.2 303.0,30.6 304.2,32.0 305.4,33.3 306.6,34.7 307.7,36.1 308.9,37.4 310.1,38.7 311.3,40.0 312.5,41.3 313.7,42.6 314.8,43.9 316.0,45.2 317.2,46.4 318.4,47.7 319.6,48.9 320.8,50.2 321.9,51.4 323.1,52.6 324.3,53.8 325.5,55.0 326.7,56.1 327.9,57.3 329.0,58.5 330.2,59.6 331.4,60.7 332.6,61.9 333.8,63.0 335.0,64.1 336.1,65.2 337.3,66.3 338.5,67.4 339.7,68.4 340.9,69.5 342.0,70.6 343.2,71.6 344.4,72.7 345.6,73.7 346.8,74.7 348.0,75.7 349.1,76.7 350.3,77.7 351.5,78.7 352.7,79.7 353.9,80.7 355.1,81.7 356.2,82.6 357.4,83.6 358.6,84.5 359.8,85.5 361.0,86.4 362.2,87.3 363.3,88.3 364.5,89.2 365.7,90.1 366.9,91.0 368.1,91.9 369.2,92.8 370.4,93.6 371.6,94.5 372.8,95.4 374.0,96.3 375.2,97.1 376.3,98.0 377.5,98.8 378.7,99.6 379.9,100.5 381.1,101.3 382.3,102.1 383.4,102.9 384.6,103.7 385.8,104.6 387.0,105.3 388.2,106.1 389.4,106.9 390.5,107.7 391.7,108.5 392.9,109.3 394.1,110.0 395.3,110.8 396.5,111.5 397.6,112.3 398.8,113.0 400.0,113.8" fill="none" stroke="var(--c5)" stroke-width="2.4"/>
<text x="326.9" y="44.3" font-size="12" fill="var(--c5)" font-weight="600">z = 5</text>
<text x="222.0" y="376" text-anchor="middle" font-size="13" fill="currentColor">x</text>
<text x="12" y="176.0" font-size="13" fill="currentColor" transform="rotate(-90 12 176.0)" text-anchor="middle">y</text>
</svg>
<figcaption>Curvas de nível de z = √(xy), para z = 1, 2, 3, 4, 5. Mais afastadas do canto inferior esquerdo = z maior.</figcaption>
</figure>
<p>Mova o valor \( c \) no visual e veja a hipérbole \( y=c^2/x \) se afastar da origem:</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Curva de nível √(xy) = c, isto é, y = c²/x","expr":"c*c/x","params":{"c":[0.5,5,0.5,2]},"x":[0.2,8],"y":[0,8],"xl":"x","yl":"y","info":"Todos os pontos da curva têm a mesma média geométrica c. Dobrar c leva a curva para 4 vezes mais alto (y = c²/x)"}'></div>

<h3>Curvas de nível em Ciências da Vida</h3>
<ul>
<li><b>Isoquanta</b> (do grego <i>iso</i>, "igual"): se \( Q(x,y) \) é a quantidade produzida de uma substância, a curva \( Q(x,y)=c \) reúne todas as combinações de entradas \( x,y \) (concentração do reagente e atividade da enzima, por exemplo) que dão a mesma produção.</li>
<li><b>Curva de indiferença</b>: se \( U(x,y) \) mede a resposta (ou adaptação) de um organismo a dois estímulos (temperatura e umidade), a curva \( U=c \) mostra as combinações que produzem a mesma resposta.</li>
<li><b>Mapa de relevo</b>: a altitude \( z \) em função da posição \( (x,y) \).</li>
</ul>

<h3>Como ler um mapa de contorno</h3>
<figure class="diagrama">
<svg viewBox="0 0 420 380" role="img" aria-label="Curvas de nível de uma colina, círculos concêntricos">
<rect x="44" y="16" width="356" height="320" fill="none" stroke="currentColor" stroke-width="1.2"/>
<ellipse cx="222.0" cy="176.0" rx="90.0" ry="80.9" fill="none" stroke="var(--c1)" stroke-width="2.4"/>
<text x="289.7" y="115.8" font-size="11" fill="var(--c1)" font-weight="600">0.1</text>
<ellipse cx="222.0" cy="176.0" rx="65.1" ry="58.5" fill="none" stroke="var(--c3)" stroke-width="2.4"/>
<text x="272.0" y="131.6" font-size="11" fill="var(--c3)" font-weight="600">0.3</text>
<ellipse cx="222.0" cy="176.0" rx="49.4" ry="44.4" fill="none" stroke="var(--c2)" stroke-width="2.4"/>
<text x="260.9" y="141.6" font-size="11" fill="var(--c2)" font-weight="600">0.5</text>
<ellipse cx="222.0" cy="176.0" rx="35.4" ry="31.9" fill="none" stroke="var(--c4)" stroke-width="2.4"/>
<text x="251.1" y="150.5" font-size="11" fill="var(--c4)" font-weight="600">0.7</text>
<ellipse cx="222.0" cy="176.0" rx="19.3" ry="17.3" fill="none" stroke="var(--c5)" stroke-width="2.4"/>
<text x="239.6" y="160.8" font-size="11" fill="var(--c5)" font-weight="600">0.9</text>
<circle cx="222.0" cy="176.0" r="3" fill="currentColor"/>
<text x="103.33333333333333" y="353" text-anchor="middle" font-size="12" fill="currentColor">-2</text><text x="36" y="286.6666666666667" text-anchor="end" font-size="12" fill="currentColor">-2</text>
<text x="222.0" y="353" text-anchor="middle" font-size="12" fill="currentColor">0</text><text x="36" y="180.0" text-anchor="end" font-size="12" fill="currentColor">0</text>
<text x="340.6666666666667" y="353" text-anchor="middle" font-size="12" fill="currentColor">2</text><text x="36" y="73.33333333333331" text-anchor="end" font-size="12" fill="currentColor">2</text>
<text x="222.0" y="376" text-anchor="middle" font-size="13" fill="currentColor">x</text>
<text x="12" y="176.0" font-size="13" fill="currentColor" transform="rotate(-90 12 176.0)" text-anchor="middle">y</text>
</svg>
<figcaption>Mapa de contorno de uma colina z = e^(−x²−y²). Círculos concêntricos: o topo (z = 1) está no centro; o valor desce para fora.</figcaption>
</figure>
<table>
<tr><th>No mapa</th><th>Na superfície</th></tr>
<tr><td>Linhas muito próximas</td><td>inclinação forte (subida íngreme)</td></tr>
<tr><td>Linhas afastadas</td><td>inclinação suave (quase plano)</td></tr>
<tr><td>Círculos fechados e concêntricos</td><td>topo (máximo) ou fundo (mínimo)</td></tr>
<tr><td>Duas curvas de níveis diferentes</td><td>nunca se cruzam: um ponto não tem duas alturas</td></tr>
</table>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(x, y) sqrt(x * y)
x &lt;- seq(0, 6, length.out = 60)
y &lt;- seq(0, 6, length.out = 60)
z &lt;- outer(x, y, f)                                  # alturas na grade
contour(x, y, z, levels = 1:5, xlab = "x", ylab = "y")   # curvas de nível z = 1,...,5
image(x, y, z, col = hcl.colors(20, "YlGnBu", rev = TRUE),
      xlab = "x", ylab = "y")                        # mapa de cores: escuro = z maior
contour(x, y, z, levels = 1:5, add = TRUE)           # sobrepõe as curvas ao mapa
# conferência: o ponto (4, 9) está na curva de nível z = 6
c(f(4, 9), 4 * 9, 6^2)</pre>
<p>Observe que as curvas são hipérboles (como no desenho) e que, no mapa de cores, as bandas escuras estão no canto superior direito, onde \( z \) é maior.</p>

<div class="quiz" data-correta="1">
  <p>Qual é a equação da curva de nível \( z=3 \) de \( f(x,y)=\sqrt{xy} \)?</p>
  <ol><li>\( xy=9 \)</li><li>\( xy=3 \)</li><li>\( x+y=3 \)</li></ol>
  <div class="explica">\( \sqrt{xy}=3\Rightarrow xy=9 \). Por exemplo, \( (1,9) \), \( (3,3) \) e \( (9,1) \) estão nela.</div>
</div>
<div class="quiz" data-correta="2">
  <p>Num mapa de contorno, o que significam curvas de nível muito juntas?</p>
  <ol><li>Terreno plano</li><li>Superfície íngreme</li><li>Que \( f \) é constante na região</li></ol>
  <div class="explica">Juntas = a altura muda muito em pouca distância horizontal = inclinação forte.</div>
</div>

<div class="sintese"><ul>
<li>Curva de nível: \( \{(x,y):f(x,y)=c\} \). Reunidas, formam o mapa de contorno.</li>
<li>Isoquanta e curva de indiferença são curvas de nível de produção e resposta.</li>
<li>Linhas juntas = íngreme; círculos fechados = máximo ou mínimo; curvas de níveis diferentes não se cruzam.</li>
<li>No R: <code>contour()</code> e <code>image()</code> sobre <code>outer()</code>.</li>
</ul></div>
`,
    },
    {
      id: '8-3',
      titulo: 'Derivada parcial: mudar uma variável de cada vez',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Você quer saber o efeito da temperatura sobre a taxa de uma reação, <i>sem</i> deixar a concentração mudar ao mesmo tempo. Se as duas variam juntas, não dá para separar as causas. A <b>derivada parcial</b> é exatamente essa pergunta, em linguagem matemática.</p>

<div class="ideia"><p><b>Ideia central:</b> a derivada parcial de \( f(x,y) \) em relação a \( x \) é a derivada comum de \( f \) tratando \( y \) como se fosse uma constante. Mede a taxa de variação de \( f \) quando <b>só \( x \) muda</b> (ceteris paribus).</p></div>

<h3>Definição e regra prática</h3>
<div class="formula">\[ \frac{\partial f}{\partial x}(x,y)=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}{h},\qquad \frac{\partial f}{\partial y}(x,y)=\lim_{h\to0}\frac{f(x,y+h)-f(x,y)}{h} \]</div>
<p>É a definição de derivada, mexendo em uma variável e congelando a outra. Na prática: <b>derive em relação a \( x \), escrevendo \( y \) como número</b>. O símbolo \( \partial \) (um "d" curvo) avisa que há outras variáveis. O \( d \) comum fica para funções de uma variável só.</p>

<div class="exemplo"><h4>Exemplo: \( f(x,y)=x^2+xy+y^2 \)</h4>
<p>Em relação a \( x \), \( y \) é constante: \( \dfrac{\partial f}{\partial x}=2x+y \) (o termo \( y^2 \) é constante e some). Em relação a \( y \): \( \dfrac{\partial f}{\partial y}=x+2y \). No ponto \( (1,2) \): \( f_x=2+2=4 \) e \( f_y=1+4=5 \): aumentar \( y \) tem efeito um pouco maior que aumentar \( x \) ali.</p></div>

<h3>Notação</h3>
<table>
<tr><th>Escrita</th><th>Significado</th></tr>
<tr><td>\( \dfrac{\partial f}{\partial x}=f_x \)</td><td>derivada parcial em relação a \( x \)</td></tr>
<tr><td>\( \dfrac{\partial f}{\partial y}=f_y \)</td><td>derivada parcial em relação a \( y \)</td></tr>
<tr><td>\( \dfrac{\partial^2f}{\partial x^2}=f_{xx} \), \( \dfrac{\partial^2f}{\partial y^2}=f_{yy} \)</td><td>derivadas de 2ª ordem (concavidade em cada direção)</td></tr>
<tr><td>\( \dfrac{\partial^2f}{\partial x\,\partial y}=f_{xy} \)</td><td>derivada mista: deriva em \( y \) e depois em \( x \)</td></tr>
</table>
<p><b>Teorema de Schwarz (Clairaut):</b> se as derivadas parciais de 2ª ordem são contínuas, \( f_{xy}=f_{yx} \): a ordem não importa. No exemplo, \( f_{xy}=\partial(2x+y)/\partial y=1 \) e \( f_{yx}=\partial(x+2y)/\partial x=1 \).</p>

<h3>Média geométrica</h3>
<p>Para \( f=\sqrt{xy}=x^{1/2}y^{1/2} \): fixando \( y \), \( f \) é proporcional a \( \sqrt x \), logo</p>
<div class="formula">\[ \frac{\partial f}{\partial x}=\frac12\sqrt{\frac yx},\qquad \frac{\partial f}{\partial y}=\frac12\sqrt{\frac xy} \]</div>
<p>No ponto \( (4,9) \): \( f_x=\tfrac12\sqrt{9/4}=0{,}75 \) e \( f_y=\tfrac12\sqrt{4/9}=\tfrac13\approx0{,}333 \). Interpretação: partindo de \( (4,9) \) e aumentando \( x \) em 1 unidade (com \( y=9 \) fixo), \( z \) sobe cerca de 0,75; aumentando \( y \) em 1, sobe cerca de 0,33. As unidades da derivada parcial são (unidade de \( f \)) por (unidade da variável).</p>

<div class="atencao"><p><b>Pegadinha:</b> derivada parcial depende do ponto <i>e</i> da variável escolhida. \( f_x(4,9)\ne f_y(4,9) \). E "derivada parcial zero" não quer dizer que \( f \) não varia: só que não varia <i>naquela direção</i>.</p></div>

<h3>Agora em R</h3>
<p>A função <code>D()</code> do R base deriva expressões simbolicamente. Também conferimos com uma diferença finita (a definição com \( h \) pequeno).</p>
<pre class="r">f &lt;- expression(sqrt(x * y))
fx &lt;- D(f, "x"); fy &lt;- D(f, "y")             # derivadas parciais simbólicas
fx; fy
ponto &lt;- list(x = 4, y = 9)
c(fx = eval(fx, ponto), fy = eval(fy, ponto))  # valores em (4, 9)
g &lt;- function(x, y) sqrt(x * y)
h &lt;- 1e-6
c((g(4 + h, 9) - g(4, 9)) / h,                 # diferença finita em x
  (g(4, 9 + h) - g(4, 9)) / h)                 # diferença finita em y
# derivadas de 2ª ordem de x^2 + x*y + y^2
p &lt;- expression(x^2 + x * y + y^2)
D(D(p, "x"), "y")                              # f_xy
D(D(p, "y"), "x")                              # f_yx: igual (Schwarz)</pre>
<p>Observe que as duas formas dão \( 0{,}75 \) e \( 0{,}3333 \), e que as derivadas mistas coincidem (ambas valem 1).</p>

<div class="quiz" data-correta="3">
  <p>Para \( f(x,y)=3x^2y+y^3 \), \( \dfrac{\partial f}{\partial x} \) é...</p>
  <ol><li>\( 6xy+3y^2 \)</li><li>\( 3x^2+3y^2 \)</li><li>\( 6xy \)</li></ol>
  <div class="explica">Com \( y \) constante: \( \partial(3x^2y)/\partial x=6xy \), e \( y^3 \) é constante (some). (A opção 2 seria \( \partial f/\partial y \).)</div>
</div>
<div class="quiz" data-correta="1">
  <p>Para \( f(x,y)=x^2+xy+y^2 \), quanto vale \( f_y(1,2) \)?</p>
  <ol><li>5</li><li>4</li><li>2</li></ol>
  <div class="explica">\( f_y=x+2y=1+4=5 \).</div>
</div>

<div class="sintese"><ul>
<li>\( f_x \): derive em \( x \) tratando \( y \) como constante (ceteris paribus); idem \( f_y \).</li>
<li>\( \partial \) para várias variáveis; \( d \) para uma só. Derivadas mistas coincidem se contínuas.</li>
<li>\( \sqrt{xy} \): \( f_x=\tfrac12\sqrt{y/x} \), \( f_y=\tfrac12\sqrt{x/y} \).</li>
<li>No R: <code>D(expression, "x")</code>.</li>
</ul></div>
`,
    },
    {
      id: '8-4',
      titulo: 'A geometria da derivada parcial: fatias da superfície',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Imagine cortar um bolo de camadas com uma faca vertical, reta. A borda do corte é uma curva. A inclinação dessa curva, num ponto, é a derivada parcial. Essa é a imagem geométrica que falta.</p>

<div class="ideia"><p><b>Ideia central:</b> fixar \( y=y_0 \) é cortar a superfície \( z=f(x,y) \) pelo plano vertical \( y=y_0 \). A curva do corte é \( z=f(x,y_0) \), uma função de <b>uma</b> variável. A derivada parcial \( f_x(x_0,y_0) \) é a <b>inclinação da reta tangente</b> a essa curva em \( x=x_0 \). Do mesmo modo, \( f_y \) é a inclinação da fatia \( x=x_0 \).</p></div>

<figure class="diagrama">
<svg viewBox="0 0 520 360" role="img" aria-label="Superfície em três dimensões">
<polygon points="260.0,237.8 363.8,281.4 260.0,325.0 156.2,281.4" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<polygon points="260.0,237.8 268.7,241.4 260.0,228.1 251.3,241.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,241.4 260.0,228.1 251.3,224.8 242.7,245.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,241.4 277.3,245.0 268.7,224.8 260.0,228.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,245.0 251.3,224.8 242.7,223.0 234.0,248.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,228.1 268.7,224.8 260.0,218.5 251.3,224.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,245.0 286.0,248.7 277.3,223.0 268.7,224.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,248.7 242.7,223.0 234.0,222.1 225.4,252.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,224.8 260.0,218.5 251.3,214.6 242.7,223.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,224.8 277.3,223.0 268.7,214.6 260.0,218.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,248.7 294.6,252.3 286.0,222.1 277.3,223.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,252.3 234.0,222.1 225.4,221.8 216.7,255.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,223.0 251.3,214.6 242.7,211.8 234.0,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,218.5 268.7,214.6 260.0,208.9 251.3,214.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,223.0 286.0,222.1 277.3,211.8 268.7,214.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,252.3 303.3,255.9 294.6,221.8 286.0,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,255.9 225.4,221.8 216.7,221.8 208.1,259.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,222.1 242.7,211.8 234.0,209.8 225.4,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,214.6 260.0,208.9 251.3,204.7 242.7,211.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,214.6 277.3,211.8 268.7,204.7 260.0,208.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,222.1 294.6,221.8 286.0,209.8 277.3,211.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,255.9 311.9,259.6 303.3,221.8 294.6,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,259.6 216.7,221.8 208.1,222.1 199.4,263.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,221.8 234.0,209.8 225.4,208.3 216.7,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,211.8 251.3,204.7 242.7,201.4 234.0,209.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,208.9 268.7,204.7 260.0,199.3 251.3,204.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,211.8 286.0,209.8 277.3,201.4 268.7,204.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,221.8 303.3,221.8 294.6,208.3 286.0,209.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,259.6 320.6,263.2 311.9,222.1 303.3,221.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,263.2 208.1,222.1 199.4,222.7 190.8,266.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,221.8 225.4,208.3 216.7,207.3 208.1,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,209.8 242.7,201.4 234.0,198.8 225.4,208.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,204.7 260.0,199.3 251.3,194.9 242.7,201.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,204.7 277.3,201.4 268.7,194.9 260.0,199.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,209.8 294.6,208.3 286.0,198.8 277.3,201.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,221.8 311.9,222.1 303.3,207.3 294.6,208.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,263.2 329.2,266.8 320.6,222.7 311.9,222.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,266.8 199.4,222.7 190.8,223.4 182.1,270.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,222.1 216.7,207.3 208.1,206.5 199.4,222.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,208.3 234.0,198.8 225.4,196.7 216.7,207.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,201.4 251.3,194.9 242.7,191.3 234.0,198.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,199.3 268.7,194.9 260.0,189.6 251.3,194.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,201.4 286.0,198.8 277.3,191.3 268.7,194.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,208.3 303.3,207.3 294.6,196.7 286.0,198.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,222.1 320.6,222.7 311.9,206.5 303.3,207.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,266.8 337.9,270.5 329.2,223.4 320.6,222.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,270.5 190.8,223.4 182.1,224.3 173.5,274.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,222.7 208.1,206.5 199.4,206.1 190.8,223.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,207.3 225.4,196.7 216.7,195.0 208.1,206.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,198.8 242.7,191.3 234.0,188.3 225.4,196.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,194.9 260.0,189.6 251.3,185.2 242.7,191.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,194.9 277.3,191.3 268.7,185.2 260.0,189.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,198.8 294.6,196.7 286.0,188.3 277.3,191.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,207.3 311.9,206.5 303.3,195.0 294.6,196.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,222.7 329.2,223.4 320.6,206.1 311.9,206.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,270.5 346.5,274.1 337.9,224.3 329.2,223.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="173.5,274.1 182.1,224.3 173.5,225.3 164.8,277.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,223.4 199.4,206.1 190.8,205.8 182.1,224.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,206.5 216.7,195.0 208.1,193.6 199.4,206.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,196.7 234.0,188.3 225.4,185.8 216.7,195.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,191.3 251.3,185.2 242.7,181.4 234.0,188.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,189.6 268.7,185.2 260.0,180.0 251.3,185.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,191.3 286.0,188.3 277.3,181.4 268.7,185.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,196.7 303.3,195.0 294.6,185.8 286.0,188.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,206.5 320.6,206.1 311.9,193.6 303.3,195.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,223.4 337.9,224.3 329.2,205.8 320.6,206.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="346.5,274.1 355.2,277.8 346.5,225.3 337.9,224.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="164.8,277.8 173.5,225.3 164.8,226.5 156.2,281.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,224.3 190.8,205.8 182.1,205.8 173.5,225.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,206.1 208.1,193.6 199.4,192.5 190.8,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,195.0 225.4,185.8 216.7,183.6 208.1,193.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,188.3 242.7,181.4 234.0,178.2 225.4,185.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,185.2 260.0,180.0 251.3,175.5 242.7,181.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,185.2 277.3,181.4 268.7,175.5 260.0,180.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,188.3 294.6,185.8 286.0,178.2 277.3,181.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,195.0 311.9,193.6 303.3,183.6 294.6,185.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,206.1 329.2,205.8 320.6,192.5 311.9,193.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,224.3 346.5,225.3 337.9,205.8 329.2,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="355.2,277.8 363.8,281.4 355.2,226.5 346.5,225.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="173.5,225.3 182.1,205.8 173.5,205.9 164.8,226.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,205.8 199.4,192.5 190.8,191.6 182.1,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,193.6 216.7,183.6 208.1,181.8 199.4,192.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,185.8 234.0,178.2 225.4,175.3 216.7,183.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,181.4 251.3,175.5 242.7,171.6 234.0,178.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,180.0 268.7,175.5 260.0,170.4 251.3,175.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,181.4 286.0,178.2 277.3,171.6 268.7,175.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,185.8 303.3,183.6 294.6,175.3 286.0,178.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,193.6 320.6,192.5 311.9,181.8 303.3,183.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,205.8 337.9,205.8 329.2,191.6 320.6,192.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="346.5,225.3 355.2,226.5 346.5,205.9 337.9,205.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,205.8 190.8,191.6 182.1,190.9 173.5,205.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,192.5 208.1,181.8 199.4,180.2 190.8,191.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,183.6 225.4,175.3 216.7,172.8 208.1,181.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,178.2 242.7,171.6 234.0,168.1 225.4,175.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,175.5 260.0,170.4 251.3,165.8 242.7,171.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,175.5 277.3,171.6 268.7,165.8 260.0,170.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,178.2 294.6,175.3 286.0,168.1 277.3,171.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,183.6 311.9,181.8 303.3,172.8 294.6,175.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,192.5 329.2,191.6 320.6,180.2 311.9,181.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,205.8 346.5,205.9 337.9,190.9 329.2,191.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,191.6 199.4,180.2 190.8,178.9 182.1,190.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,181.8 216.7,172.8 208.1,170.6 199.4,180.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,175.3 234.0,168.1 225.4,165.0 216.7,172.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,171.6 251.3,165.8 242.7,161.8 234.0,168.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,170.4 268.7,165.8 260.0,160.7 251.3,165.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,171.6 286.0,168.1 277.3,161.8 268.7,165.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,175.3 303.3,172.8 294.6,165.0 286.0,168.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,181.8 320.6,180.2 311.9,170.6 303.3,172.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,191.6 337.9,190.9 329.2,178.9 320.6,180.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,180.2 208.1,170.6 199.4,168.7 190.8,178.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,172.8 225.4,165.0 216.7,162.3 208.1,170.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,168.1 242.7,161.8 234.0,158.2 225.4,165.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,165.8 260.0,160.7 251.3,156.2 242.7,161.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,165.8 277.3,161.8 268.7,156.2 260.0,160.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,168.1 294.6,165.0 286.0,158.2 277.3,161.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,172.8 311.9,170.6 303.3,162.3 294.6,165.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,180.2 329.2,178.9 320.6,168.7 311.9,170.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,170.6 216.7,162.3 208.1,159.8 199.4,168.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,165.0 234.0,158.2 225.4,154.9 216.7,162.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,161.8 251.3,156.2 242.7,152.1 234.0,158.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,160.7 268.7,156.2 260.0,151.1 251.3,156.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,161.8 286.0,158.2 277.3,152.1 268.7,156.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,165.0 303.3,162.3 294.6,154.9 286.0,158.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,170.6 320.6,168.7 311.9,159.8 303.3,162.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,162.3 225.4,154.9 216.7,152.0 208.1,159.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,158.2 242.7,152.1 234.0,148.3 225.4,154.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,156.2 260.0,151.1 251.3,146.5 242.7,152.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,156.2 277.3,152.1 268.7,146.5 260.0,151.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,158.2 294.6,154.9 286.0,148.3 277.3,152.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,162.3 311.9,159.8 303.3,152.0 294.6,154.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,154.9 234.0,148.3 225.4,144.9 216.7,152.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,152.1 251.3,146.5 242.7,142.3 234.0,148.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,151.1 268.7,146.5 260.0,141.5 251.3,146.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,152.1 286.0,148.3 277.3,142.3 268.7,146.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,154.9 303.3,152.0 294.6,144.9 286.0,148.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,148.3 242.7,142.3 234.0,138.5 225.4,144.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,146.5 260.0,141.5 251.3,136.9 242.7,142.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,146.5 277.3,142.3 268.7,136.9 260.0,141.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,148.3 294.6,144.9 286.0,138.5 277.3,142.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,142.3 251.3,136.9 242.7,132.6 234.0,138.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,141.5 268.7,136.9 260.0,131.9 251.3,136.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,142.3 286.0,138.5 277.3,132.6 268.7,136.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,136.9 260.0,131.9 251.3,127.2 242.7,132.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,136.9 277.3,132.6 268.7,127.2 260.0,131.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,131.9 268.7,127.2 260.0,122.2 251.3,127.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polyline points="208.1,259.6 209.8,241.8 211.6,234.9 213.3,229.7 215.0,225.5 216.7,221.8 218.5,218.6 220.2,215.7 221.9,213.0 223.7,210.6 225.4,208.3 227.1,206.2 228.9,204.2 230.6,202.3 232.3,200.5 234.0,198.8 235.8,197.2 237.5,195.6 239.2,194.1 241.0,192.7 242.7,191.3 244.4,190.0 246.2,188.7 247.9,187.5 249.6,186.3 251.3,185.2 253.1,184.1 254.8,183.0 256.5,182.0 258.3,181.0 260.0,180.0 261.7,179.1 263.5,178.1 265.2,177.2 266.9,176.4 268.7,175.5 270.4,174.7 272.1,173.9 273.8,173.1 275.6,172.3 277.3,171.6 279.0,170.9 280.8,170.1 282.5,169.5 284.2,168.8 286.0,168.1 287.7,167.5 289.4,166.8 291.1,166.2 292.9,165.6 294.6,165.0 296.3,164.5 298.1,163.9 299.8,163.3 301.5,162.8 303.3,162.3 305.0,161.8 306.7,161.3 308.4,160.8 310.2,160.3 311.9,159.8" fill="none" stroke="var(--c4)" stroke-width="3.2"/>
<polyline points="337.9,270.5 336.1,248.5 334.4,239.9 332.7,233.4 330.9,228.0 329.2,223.4 327.5,219.3 325.7,215.6 324.0,212.2 322.3,209.0 320.6,206.1 318.8,203.3 317.1,200.7 315.4,198.2 313.6,195.8 311.9,193.6 310.2,191.4 308.4,189.4 306.7,187.4 305.0,185.5 303.3,183.6 301.5,181.9 299.8,180.1 298.1,178.5 296.3,176.9 294.6,175.3 292.9,173.8 291.1,172.3 289.4,170.9 287.7,169.5 286.0,168.1 284.2,166.8 282.5,165.5 280.8,164.2 279.0,163.0 277.3,161.8 275.6,160.6 273.8,159.5 272.1,158.4 270.4,157.3 268.7,156.2 266.9,155.1 265.2,154.1 263.5,153.1 261.7,152.1 260.0,151.1 258.3,150.2 256.5,149.2 254.8,148.3 253.1,147.4 251.3,146.5 249.6,145.7 247.9,144.8 246.2,144.0 244.4,143.1 242.7,142.3 241.0,141.5 239.2,140.8 237.5,140.0 235.8,139.2 234.0,138.5" fill="none" stroke="var(--c3)" stroke-width="3.2"/>
<line x1="260.0" y1="237.8" x2="363.8" y2="281.4" stroke="currentColor" stroke-width="1.6"/>
<text x="373.8" y="295.4" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">x</text>
<line x1="260.0" y1="237.8" x2="156.2" y2="281.4" stroke="currentColor" stroke-width="1.6"/>
<text x="144.2" y="295.4" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">y</text>
<line x1="260.0" y1="237.8" x2="260.0" y2="35.0" stroke="currentColor" stroke-width="1.6"/>
<text x="256.0" y="27.0" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">z</text>
</svg>
<figcaption>A superfície z = √(xy) cortada por dois planos verticais: y = 2 (curva vermelha, a fatia que dá f_x) e x = 3 (curva verde, a fatia que dá f_y).</figcaption>
</figure>

<h3>Fatia na direção de \( x \)</h3>
<p>Com \( f=\sqrt{xy} \) e \( y_0 \) fixo, a fatia é \( z=\sqrt{y_0}\,\sqrt x \), uma raiz de \( x \). Sua derivada é \( \dfrac{\sqrt{y_0}}{2\sqrt x}=\dfrac12\sqrt{y_0/x} \), que é justamente \( f_x \). Mude \( y_0 \) no visual: a fatia sobe ou desce, e a inclinação da tangente muda de acordo.</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Fatia y = y₀ da superfície √(xy): z = √(x·y₀)","expr":"sqrt(x*y0)","params":{"y0":[0.5,16,0.5,4]},"x":[0,12],"derivada":4,"xl":"x","yl":"z","info":"A tangente em x₀ tem inclinação f_x(x₀, y₀) = ½·√(y₀/x₀). Em x₀=4, y₀=9 vale 0,75"}'></div>

<h3>Fatia na direção de \( y \)</h3>
<p>Agora fixe \( x=x_0 \) e deixe \( y \) variar. Com um slider para \( x_0 \), a fatia \( z=\sqrt{x_0 y} \) tem inclinação \( f_y=\tfrac12\sqrt{x_0/y} \). (No visual, a letra \( x \) do eixo horizontal representa a variável \( y \).)</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Fatia x = x₀: z = √(x₀·y) (eixo horizontal é y)","expr":"sqrt(x0*x)","params":{"x0":[0.5,16,0.5,4]},"x":[0,12],"derivada":9,"xl":"y","yl":"z","info":"A tangente em y₀ tem inclinação f_y(x₀, y₀) = ½·√(x₀/y₀). Em x₀=4, y₀=9 vale 1/3"}'></div>

<h3>Um segundo exemplo: \( f=x^2+xy+y^2 \)</h3>
<p>A fatia \( y=y_0 \) é uma parábola \( z=x^2+y_0x+y_0^2 \), cuja inclinação é \( 2x+y_0 \): exatamente \( f_x \). Em \( y_0=1 \) e \( x_0=2 \), a tangente tem inclinação \( 5 \).</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Fatia y = y₀ de f = x² + xy + y²","expr":"x*x+x*y0+y0*y0","params":{"y0":[-4,4,0.5,1]},"x":[-4,4],"derivada":2,"xl":"x","yl":"z","info":"Inclinação da tangente = 2x₀ + y₀. Mudar y₀ desloca e inclina a parábola"}'></div>

<div class="exemplo"><h4>Leitura biológica</h4>
<p>Seja \( z \) a taxa de crescimento de uma planta, \( x \) a luz e \( y \) a água. A fatia \( y=y_0 \) é a "curva de resposta à luz <i>com água fixa</i>". A inclinação dessa curva é a pergunta do agrônomo: quanto cresce a taxa se eu der um pouco mais de luz, mantendo a irrigação? Outra fatia dá a resposta à água, com luz fixa.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> a derivada parcial só enxerga o que acontece <i>ao longo de uma fatia</i>. A superfície pode subir numa direção e descer em outra no mesmo ponto. Para a variação em direções mistas é preciso juntar as duas derivadas parciais, o que é o tema da aproximação linear (próxima seção).</p></div>

<h3>Agora em R</h3>
<p>Para ver a fatia e a tangente, extraímos \( z=f(x,y_0) \) e plotamos junto da reta com inclinação \( f_x \).</p>
<pre class="r">f &lt;- function(x, y) sqrt(x * y)
fx &lt;- function(x, y) 0.5 * sqrt(y / x)              # derivada parcial em x
y0 &lt;- 9; x0 &lt;- 4                                     # fatia y = 9, ponto x0 = 4
curve(f(x, y0), from = 0.2, to = 12, xlab = "x", ylab = "z = f(x, 9)")
abline(a = f(x0, y0) - fx(x0, y0) * x0, b = fx(x0, y0), col = "red")  # reta tangente
points(x0, f(x0, y0), pch = 19)
c(inclinacao = fx(x0, y0))                            # 0.75
# conferência pela definição (diferença finita)
(f(x0 + 1e-6, y0) - f(x0, y0)) / 1e-6</pre>
<p>Observe que a reta vermelha encosta na curva em \( x=4 \) e que a inclinação vale 0,75, a mesma da diferença finita.</p>

<div class="quiz" data-correta="2">
  <p>A derivada parcial \( f_x(x_0,y_0) \) é a inclinação da reta tangente a qual curva?</p>
  <ol><li>A curva de nível que passa por \( (x_0,y_0) \)</li><li>A fatia da superfície pelo plano vertical \( y=y_0 \)</li><li>A fatia da superfície pelo plano \( x=x_0 \)</li></ol>
  <div class="explica">Fixar \( y=y_0 \) e variar \( x \) dá a fatia \( z=f(x,y_0) \); \( f_x \) é a inclinação dela. A fatia \( x=x_0 \) dá \( f_y \).</div>
</div>
<div class="quiz" data-correta="1">
  <p>Em \( f=x^2+xy+y^2 \), a fatia \( y=1 \) em \( x=2 \) tem inclinação...</p>
  <ol><li>5</li><li>4</li><li>3</li></ol>
  <div class="explica">\( f_x=2x+y=4+1=5 \).</div>
</div>

<div class="sintese"><ul>
<li>\( f_x(x_0,y_0) \): inclinação da fatia \( y=y_0 \) em \( x_0 \). \( f_y(x_0,y_0) \): inclinação da fatia \( x=x_0 \) em \( y_0 \).</li>
<li>Cada fatia é uma função de uma variável: valem todas as ideias de derivada do capítulo 6.</li>
<li>Cada derivada parcial vê só uma direção; combiná-las dá a variação geral.</li>
</ul></div>
`,
    },
    {
      id: '8-5',
      titulo: 'Exemplos: lei de Ohm e bens substitutos ou complementares',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Duas situações em que a derivada parcial "responde uma pergunta de verdade": quanto a corrente muda se eu mexer só na tensão (ou só na resistência)? E quanto a procura por um produto muda quando o <i>preço de outro</i> sobe?</p>

<h3>1. Corrente elétrica</h3>
<p>Pela lei de Ohm, a corrente \( I \) que passa por um resistor (a temperatura constante) é \( I=V/R \), função de duas variáveis: tensão \( V \) (volts) e resistência \( R \) (ohms). As derivadas parciais:</p>
<div class="formula">\[ \frac{\partial I}{\partial V}=\frac1R,\qquad \frac{\partial I}{\partial R}=-\frac{V}{R^2} \]</div>
<p>Segundas derivadas: \( I_{VV}=0 \) (a corrente é linear em \( V \)), \( I_{RR}=\dfrac{2V}{R^3} \) e a mista \( I_{VR}=-\dfrac1{R^2} \). Interpretação: aumentar a tensão sempre <b>aumenta</b> a corrente (\( 1/R>0 \)); aumentar a resistência <b>diminui</b> a corrente (\( -V/R^2<0 \)).</p>
<div class="exemplo"><h4>Números</h4>
<p>\( V=12 \) V e \( R=4\ \Omega \): \( I=3 \) A. \( \partial I/\partial V=1/4=0{,}25 \) A/V: cada volt a mais dá 0,25 A. \( \partial I/\partial R=-12/16=-0{,}75 \) A/\( \Omega \): cada ohm a mais tira cerca de 0,75 A (para variações pequenas; \( 4\to5\ \Omega \) dá \( 12/5=2{,}4 \), queda de 0,6, não 0,75, porque a curva é convexa).</p></div>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Corrente em função da resistência, para tensão V fixa: I = V/R","expr":"V/x","params":{"V":[1,24,1,12]},"x":[0.5,12],"y":[0,24],"derivada":4,"xl":"R (Ω)","yl":"I (A)","info":"A tangente tem inclinação −V/R² (negativa). O valor de V desloca a curva toda; V maior = mais corrente para o mesmo R"}'></div>

<h3>2. Bens substitutos e complementares</h3>
<p>Dois produtos podem competir (manteiga e margarina) ou se complementar (café e açúcar). A pergunta é como a <b>demanda</b> \( d^A \) pelo bem A responde ao <b>preço</b> do bem B. Isso é uma derivada parcial <i>cruzada</i>.</p>
<ul>
<li><b>Substitutos:</b> se o preço de B sobe, as pessoas migram para A: \( \partial d^A/\partial p^B>0 \).</li>
<li><b>Complementares:</b> se o preço de B sobe, compra-se menos de B e, junto, menos de A: \( \partial d^A/\partial p^B<0 \).</li>
<li>Para o próprio preço, uma demanda razoável cai quando o preço sobe: \( \partial d^A/\partial p^A<0 \).</li>
</ul>
<p>Para comparar produtos de escalas diferentes, usa-se a <b>elasticidade</b> (variação percentual relativa): elasticidade própria \( E^A_A=p^A\dfrac{\partial d^A/\partial p^A}{d^A} \) e <b>elasticidade cruzada</b> \( E^A_B=p^B\dfrac{\partial d^A/\partial p^B}{d^A} \). O sinal da elasticidade cruzada é o sinal da derivada parcial cruzada. (Convenção usual: substitutos se as duas elasticidades cruzadas são positivas, complementares se ambas são negativas.)</p>

<div class="exemplo"><h4>Manteiga (A) e margarina (B): substitutos</h4>
<p>Demandas semanais (kg) num supermercado, com preços \( p^A,p^B \) (R$/kg):</p>
<p>\( d^A=800-4p^A+6p^B \), \( d^B=1200+3p^A-9p^B \).</p>
<p>Derivadas: \( \partial d^A/\partial p^A=-4<0 \), \( \partial d^B/\partial p^B=-9<0 \) (próprios, plausíveis); cruzadas \( \partial d^A/\partial p^B=6>0 \), \( \partial d^B/\partial p^A=3>0 \): <b>substitutos</b>. Em \( p^A=10 \), \( p^B=8 \): \( d^A=808 \), \( d^B=1158 \) e \( E^A_B=8\cdot6/808\approx0{,}059 \), \( E^B_A=10\cdot3/1158\approx0{,}026 \). Um aumento de 1% no preço da margarina eleva a demanda por manteiga em cerca de 0,06%.</p></div>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Substitutos: demanda de manteiga d^A(p^A) para diferentes preços da margarina","expr":"800-4*x+6*pB","params":{"pB":[2,14,1,8]},"x":[2,30],"derivada":10,"xl":"p^A (R$/kg)","yl":"d^A (kg/semana)","info":"Aumente pB (margarina mais cara): a curva da manteiga sobe, pois ela é substituta. A inclinação (−4) é a mesma"}'></div>

<div class="exemplo"><h4>Café (C) e açúcar (S): complementares</h4>
<p>\( d^C=900-5p^C-4p^S \), \( d^S=600-2p^C-6p^S \). Cruzadas: \( \partial d^C/\partial p^S=-4<0 \) e \( \partial d^S/\partial p^C=-2<0 \): <b>complementares</b>. Em \( p^C=8 \), \( p^S=3 \): \( d^C=848 \), \( d^S=566 \), \( E^C_S=3(-4)/848\approx-0{,}014 \), \( E^S_C=8(-2)/566\approx-0{,}028 \). Café mais caro reduz também a procura por açúcar.</p></div>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Complementares: demanda de café d^C(p^C) para diferentes preços do açúcar","expr":"900-5*x-4*pS","params":{"pS":[1,12,1,3]},"x":[2,30],"xl":"p^C (R$/kg)","yl":"d^C (kg/semana)","info":"Aumente pS (açúcar mais caro): a curva do café desce, pois são complementares"}'></div>

<div class="atencao"><p><b>Pegadinha:</b> as demandas lineares acima são um modelo simples, válido numa faixa de preços (a demanda não pode ficar negativa). E, se as duas derivadas cruzadas tiverem sinais diferentes, os bens não se classificam de forma simples: a relação é assimétrica.</p></div>

<h3>Agora em R</h3>
<pre class="r"># lei de Ohm: derivadas parciais e valores em V = 12, R = 4
I &lt;- expression(V / R)
dV &lt;- D(I, "V"); dR &lt;- D(I, "R")
pt &lt;- list(V = 12, R = 4)
c(I = eval(I, pt), dI_dV = eval(dV, pt), dI_dR = eval(dR, pt))
12 / 5 - 12 / 4                                  # variação real ao passar R de 4 para 5
# manteiga (A) e margarina (B)
dA &lt;- function(pA, pB) 800 - 4 * pA + 6 * pB
dB &lt;- function(pA, pB) 1200 + 3 * pA - 9 * pB
pA &lt;- 10; pB &lt;- 8
EAB &lt;- pB * 6 / dA(pA, pB)                       # elasticidade cruzada de A em relação a pB
EBA &lt;- pA * 3 / dB(pA, pB)
c(dA = dA(pA, pB), dB = dB(pA, pB), E_AB = EAB, E_BA = EBA)
# conferência: aumentar pB em 1% eleva dA em cerca de E_AB %
100 * (dA(pA, pB * 1.01) / dA(pA, pB) - 1)</pre>
<p>Observe que as duas elasticidades cruzadas são positivas (substitutos), que \( \Delta I \) real (−0,6) difere do estimado pela derivada (−0,75) e que o teste do 1% reproduz \( E^A_B \approx 0{,}06 \).</p>

<div class="quiz" data-correta="2">
  <p>Se \( \partial d^A/\partial p^B<0 \), A e B são...</p>
  <ol><li>substitutos</li><li>complementares</li><li>independentes</li></ol>
  <div class="explica">Quando o preço de B sobe e a procura por A <i>cai</i>, os bens se usam juntos (café e açúcar): complementares.</div>
</div>
<div class="quiz" data-correta="3">
  <p>Na lei de Ohm \( I=V/R \), o que diz \( \partial I/\partial R<0 \)?</p>
  <ol><li>A corrente aumenta com a resistência</li><li>A corrente não depende de \( R \)</li><li>Mais resistência, menos corrente, a tensão constante</li></ol>
  <div class="explica">\( \partial I/\partial R=-V/R^2<0 \) para \( V>0 \): a corrente diminui quando a resistência aumenta, mantida a tensão.</div>
</div>

<div class="sintese"><ul>
<li>Lei de Ohm: \( I_V=1/R>0 \), \( I_R=-V/R^2<0 \). O sinal de uma derivada parcial dá o sentido do efeito.</li>
<li>Elasticidade \( E^i_j=p^j\,(\partial d^i/\partial p^j)/d^i \): variação percentual relativa. Cruzada positiva = substitutos; negativa = complementares.</li>
<li>Efeitos "ceteris paribus" são derivadas parciais; efeitos conjuntos precisam da regra da cadeia (seção 8-7).</li>
</ul></div>
`,
    },
    {
      id: '8-6',
      titulo: 'Aproximação de Taylor de 1ª ordem e plano tangente',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Você conhece o valor de uma função num ponto e quer estimar o valor ali ao lado, sem recalcular tudo. Numa variável, usa-se a reta tangente. Em duas variáveis, a "reta" vira um <b>plano</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> perto de um ponto \( (a,b) \), uma superfície suave se parece com o seu <b>plano tangente</b>. A aproximação de Taylor de 1ª ordem é a equação desse plano: ela usa o valor da função e as duas derivadas parciais naquele ponto.</p></div>

<h3>A fórmula</h3>
<div class="formula">\[ f(x,y)\approx f(a,b)+f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b) \]</div>
<p>Leitura: parta do valor conhecido \( f(a,b) \), some o efeito de deslocar \( x \) (inclinação \( f_x \) vezes o deslocamento) e o efeito de deslocar \( y \). Cada deslocamento é avaliado ao longo da sua fatia, e os efeitos somam porque, perto do ponto, a superfície é quase um plano. Reescrevendo com \( \Delta x=x-a \) e \( \Delta y=y-b \):</p>
<div class="formula">\[ \Delta f\approx f_x\,\Delta x+f_y\,\Delta y \]</div>
<p>É a <b>aproximação incremental</b>: a variação de \( f \) é aproximadamente a soma dos efeitos de cada variável. (Quando \( \Delta x,\Delta y\to0 \), o lado direito é a <b>diferencial total</b> \( df=f_x\,dx+f_y\,dy \), usada na próxima seção.) Vale se \( f \) for diferenciável, e é boa se os deslocamentos são pequenos.</p>

<div class="exemplo"><h4>Média geométrica perto de (4, 9)</h4>
<p>\( f(4,9)=6 \), \( f_x=0{,}75 \), \( f_y=1/3 \). O plano tangente é \( z=6+0{,}75(x-4)+\tfrac13(y-9) \). Estimar \( f(4{,}1;\,8{,}8) \): \( \Delta x=0{,}1 \), \( \Delta y=-0{,}2 \), então \( z\approx6+0{,}075-0{,}0667=6{,}0083 \). O valor exato é \( \sqrt{36{,}08}\approx6{,}00666 \). Erro de cerca de 0,0017 (0,03%).</p></div>
<p>No visual, a curva azul é a fatia da superfície em \( y=y_1 \) e a laranja é a fatia do plano tangente (construído em \( (4,9) \)). Com \( y_1=9 \), as duas se tocam em \( x=4 \). Afastando \( y_1 \) de 9 ou \( x \) de 4, a aproximação piora.</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Superfície √(xy) × plano tangente em (4, 9), fatia y = y₁","expr":["sqrt(x*y1)","6+0.75*(x-4)+(y1-9)/3"],"rotulos":["√(x·y₁) (superfície)","plano tangente em (4, 9)"],"params":{"y1":[1,25,0.5,9]},"x":[0.5,14],"xl":"x","yl":"z","info":"Com y₁ = 9 a fatia do plano é tangente à curva em x = 4. Quanto mais longe de (4, 9), maior o erro da aproximação linear"}'></div>

<h3>Uma aplicação: área da superfície do corpo</h3>
<p>Uma fórmula empírica (do tipo de Du Bois) estima a área da superfície corporal humana em m² a partir da massa \( W \) (kg) e da estatura \( H \) (cm): \( S(W,H)=0{,}0072\,W^{0{,}425}H^{0{,}725} \). Ela é usada, por exemplo, para dosar fármacos. Como é uma potência, \( S_W=0{,}425\,S/W \) e \( S_H=0{,}725\,S/H \).</p>
<div class="exemplo"><h4>Adulto de 70 kg e 170 cm</h4>
<p>\( S\approx1{,}81 \) m². \( S_W\approx0{,}0110 \) m²/kg e \( S_H\approx0{,}0077 \) m²/cm. Se a pessoa ganhar 2 kg e 1 cm: \( \Delta S\approx0{,}0110\cdot2+0{,}0077\cdot1\approx0{,}0298 \) m² (cerca de 1,6% a mais). O valor exato de \( S(72,171)-S(70,170) \) é 0,0297: a aproximação acerta quase tudo.</p></div>

<div class="atencao"><p><b>Pegadinha:</b> a aproximação de 1ª ordem ignora a curvatura da superfície. Para deslocamentos grandes (ou funções muito curvas), o erro cresce. A curvatura é capturada pelas derivadas de 2ª ordem (seção 8-9).</p></div>

<h3>Agora em R</h3>
<pre class="r">f &lt;- function(x, y) sqrt(x * y)
a &lt;- 4; b &lt;- 9
fx &lt;- 0.5 * sqrt(b / a); fy &lt;- 0.5 * sqrt(a / b)       # derivadas parciais em (4, 9)
plano &lt;- function(x, y) f(a, b) + fx * (x - a) + fy * (y - b)
c(exato = f(4.1, 8.8), plano = plano(4.1, 8.8))        # perto: ótima aproximação
c(exato = f(8, 4), plano = plano(8, 4))                # longe: erro maior
# área da superfície corporal e variação incremental
S &lt;- function(W, H) 0.0072 * W^0.425 * H^0.725
W &lt;- 70; H &lt;- 170
SW &lt;- 0.425 * S(W, H) / W; SH &lt;- 0.725 * S(W, H) / H    # derivadas parciais
c(S = S(W, H), SW = SW, SH = SH)
c(aproximado = SW * 2 + SH * 1, exato = S(72, 171) - S(70, 170))</pre>
<p>Observe que perto de \( (4,9) \) o plano erra na 3ª casa decimal, mas em \( (8,4) \) erra muito (valor exato 5,66 contra 7,33 do plano); e que a variação da área, 0,0298, quase coincide com a exata, 0,0297.</p>

<div class="quiz" data-correta="1">
  <p>Para \( f(x,y)=x^2+y^2 \) em \( (1,1) \): \( f=2 \), \( f_x=2 \), \( f_y=2 \). O plano tangente é...</p>
  <ol><li>\( z=2x+2y-2 \)</li><li>\( z=2x+2y \)</li><li>\( z=x+y \)</li></ol>
  <div class="explica">\( z=2+2(x-1)+2(y-1)=2x+2y-2 \). Em \( (1,1) \) vale 2, como \( f \).</div>
</div>
<div class="quiz" data-correta="3">
  <p>Se \( f_x=3 \) e \( f_y=-2 \) num ponto, e \( x \) aumenta 0,1 e \( y \) aumenta 0,2, então \( \Delta f\approx \)...</p>
  <ol><li>0,1</li><li>0,7</li><li>\( -0{,}1 \)</li></ol>
  <div class="explica">\( \Delta f\approx3(0{,}1)+(-2)(0{,}2)=0{,}3-0{,}4=-0{,}1 \).</div>
</div>

<div class="sintese"><ul>
<li>Plano tangente: \( f(a,b)+f_x(x-a)+f_y(y-b) \); aproximação de Taylor de 1ª ordem.</li>
<li>Incremento: \( \Delta f\approx f_x\Delta x+f_y\Delta y \) (os efeitos de cada variável se somam).</li>
<li>Boa perto do ponto, ruim longe; a curvatura entra na 2ª ordem.</li>
</ul></div>
`,
    },
    {
      id: '8-7',
      titulo: 'Derivada total e regra da cadeia',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Os preços de dois produtos mudam com o tempo, e a demanda depende dos dois preços. Qual é a taxa de variação da demanda <i>no tempo</i>? Não é uma derivada parcial: tanto \( x \) quanto \( y \) estão se movendo ao mesmo tempo, e cada um contribui.</p>

<div class="ideia"><p><b>Ideia central:</b> se \( f(x,y) \) e as próprias variáveis dependem do tempo, \( x=x(t) \) e \( y=y(t) \), então \( f \) depende de \( t \) por dois "caminhos". A taxa total é a soma das contribuições de cada caminho: <b>(efeito de \( x \) sobre \( f \)) × (velocidade de \( x \)) + (efeito de \( y \) sobre \( f \)) × (velocidade de \( y \))</b>.</p></div>

<h3>A regra da cadeia (derivada total)</h3>
<div class="formula">\[ \frac{df}{dt}=\frac{\partial f}{\partial x}\,\frac{dx}{dt}+\frac{\partial f}{\partial y}\,\frac{dy}{dt} \]</div>
<p>De onde vem? Da aproximação incremental da seção anterior: \( \Delta f\approx f_x\Delta x+f_y\Delta y \). Divida por \( \Delta t \) e faça \( \Delta t\to0 \): \( \Delta x/\Delta t\to x' \) e \( \Delta y/\Delta t\to y' \). Em forma diferencial, \( df=f_x\,dx+f_y\,dy \) (a <b>diferencial total</b>), e \( dx=x'\,dt \), \( dy=y'\,dt \).</p>
<p>Note a diferença de nomes: \( \partial f/\partial x \) é a derivada <i>parcial</i> (só \( x \) muda); \( df/dt \) é a derivada <i>total</i> (tudo que depende de \( t \) muda).</p>

<h3>Exemplo 1: taxa de variação da demanda</h3>
<div class="exemplo"><h4>Água vitaminada</h4>
<p>A demanda mensal (garrafas) da marca A depende do preço \( x \) (R$) de A e do preço \( y \) da concorrente B: \( Q(x,y)=400-25x^2+40y \). Estima-se que, daqui a \( t \) meses, \( x(t)=3+0{,}04t \) e \( y(t)=2{,}5+0{,}2\sqrt t \). Qual a taxa de variação de \( Q \) daqui a 9 meses?</p>
<p><b>Peças:</b> \( Q_x=-50x \), \( Q_y=40 \), \( x'=0{,}04 \), \( y'=\dfrac{0{,}1}{\sqrt t} \). Em \( t=9 \): \( x=3{,}36 \), \( Q_x=-168 \), \( y'=0{,}1/3\approx0{,}0333 \).</p>
<p>\( \dfrac{dQ}{dt}=(-168)(0{,}04)+40(0{,}0333)=-6{,}72+1{,}33\approx-5{,}39 \) garrafas/mês por mês. A demanda por A está <b>diminuindo</b> cerca de 5,4 garrafas por mês a cada mês. O encarecimento da própria marca (efeito negativo, \( -6{,}72 \)) supera o da concorrente (positivo, \( +1{,}33 \)).</p></div>
<p>O visual mostra \( Q(t) \) já composta (variável horizontal = \( t \)); a tangente em \( t_0=9 \) tem a inclinação que acabamos de calcular:</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Demanda ao longo do tempo: Q(t) = Q(x(t), y(t))","expr":"400-25*(3+0.04*x)^2+40*(2.5+0.2*sqrt(x))","x":[0.5,36],"derivada":9,"xl":"t (meses)","yl":"Q (garrafas)","info":"A derivada impressa em t₀ = 9 coincide com o resultado da regra da cadeia: −5,39. Deslize x₀ e veja a taxa mudar"}'></div>

<h3>Exemplo 2: população de coelhos, alimento e predação</h3>
<p>Seja \( P(A,R)=\dfrac{20A}{1+R} \) a população de coelhos (em dezenas), crescente no alimento \( A \) e decrescente na pressão de predação \( R \). Com \( A(t)=10+4\sin(\pi t/6) \) (oscilação sazonal, período de 12 meses) e \( R(t)=2+0{,}1t \) (predação crescendo), então:</p>
<div class="formula">\[ \frac{dP}{dt}=\underbrace{\frac{20}{1+R}}_{P_A}\,A'+\underbrace{\left(-\frac{20A}{(1+R)^2}\right)}_{P_R}\,R',\qquad A'=\frac{4\pi}6\cos\frac{\pi t}6,\quad R'=0{,}1 \]</div>
<p>Em \( t=0 \): \( A=10 \), \( A'=2{,}094 \), \( R=2 \), \( P_A=20/3=6{,}67 \), \( P_R=-200/9=-22{,}2 \). Logo \( dP/dt=6{,}67\cdot2{,}094-22{,}2\cdot0{,}1\approx13{,}96-2{,}22=11{,}7 \): a população cresce porque o alimento está subindo. Em \( t=3 \): \( A'=0 \) (o alimento está no pico) e só resta o efeito da predação: \( dP/dt\approx-2{,}57 \).</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"População de coelhos P(t) com alimento sazonal e predação crescente","expr":"20*(10+4*sin(PI*x/6))/(3+0.1*x)","x":[0,24],"derivada":0,"xl":"t (meses)","yl":"P (dezenas)","info":"Em t₀=0 a derivada vale 11,7; em t₀=3, −2,57. Onde o alimento está no pico, só a predação age"}'></div>

<div class="atencao"><p><b>Pegadinhas.</b> (1) Não esqueça nenhum caminho: se \( f \) depende de \( t \) também <i>diretamente</i> (\( f(x,y,t) \)), soma-se \( \partial f/\partial t \). (2) Os sinais de cada parcela contam histórias diferentes; a taxa total é um saldo. (3) A regra vale com variáveis diferenciáveis; use unidades coerentes entre os fatores.</p></div>

<h3>Agora em R</h3>
<p>Calculamos \( dQ/dt \) pela regra da cadeia e conferimos derivando numericamente a função composta \( Q(x(t),y(t)) \).</p>
<pre class="r">Q &lt;- function(x, y) 400 - 25 * x^2 + 40 * y
x &lt;- function(t) 3 + 0.04 * t
y &lt;- function(t) 2.5 + 0.2 * sqrt(t)
t0 &lt;- 9
Qx &lt;- -50 * x(t0); Qy &lt;- 40                       # derivadas parciais em t0
dx &lt;- 0.04; dy &lt;- 0.1 / sqrt(t0)                   # velocidades x'(t0) e y'(t0)
cadeia &lt;- Qx * dx + Qy * dy                        # regra da cadeia
comp &lt;- function(t) Q(x(t), y(t))                  # função composta Q(t)
h &lt;- 1e-6
numerica &lt;- (comp(t0 + h) - comp(t0 - h)) / (2 * h)
c(cadeia = cadeia, numerica = numerica)
# coelhos: dP/dt em t = 0 e t = 3
P &lt;- function(t) 20 * (10 + 4 * sin(pi * t / 6)) / (3 + 0.1 * t)
dPdt &lt;- function(t) {
  A &lt;- 10 + 4 * sin(pi * t / 6); R &lt;- 2 + 0.1 * t
  Ap &lt;- 4 * pi / 6 * cos(pi * t / 6)
  20 / (1 + R) * Ap - 20 * A / (1 + R)^2 * 0.1
}
c(dPdt(0), dPdt(3))                                # regra da cadeia
c((P(h) - P(0)) / h, (P(3 + h) - P(3 - h)) / (2 * h))   # derivada numérica</pre>
<p>Observe que a regra da cadeia e a derivada numérica concordam (−5,387 para a demanda; 11,74 e −2,57 para os coelhos).</p>

<div class="quiz" data-correta="2">
  <p>Se \( f(x,y)=xy \), \( x=t^2 \) e \( y=t \), então \( df/dt \) é...</p>
  <ol><li>\( 2t \)</li><li>\( 3t^2 \)</li><li>\( t^3 \)</li></ol>
  <div class="explica">\( f_x=y=t \), \( f_y=x=t^2 \), \( x'=2t \), \( y'=1 \): \( df/dt=t\cdot2t+t^2\cdot1=3t^2 \). Confere: \( f=t^3 \), \( f'=3t^2 \).</div>
</div>
<div class="quiz" data-correta="1">
  <p>Na demanda \( Q(x,y) \), \( dQ/dt<0 \) significa que...</p>
  <ol><li>a demanda total está diminuindo no tempo, considerando o efeito conjunto de \( x(t) \) e \( y(t) \)</li><li>\( Q \) diminui com \( x \), mantendo \( y \) fixo</li><li>\( Q \) diminui com \( y \)</li></ol>
  <div class="explica">\( dQ/dt \) é a derivada <i>total</i>, soma dos efeitos dos dois preços. A opção 2 descreve \( Q_x<0 \), e a 3 descreve \( Q_y<0 \).</div>
</div>

<div class="sintese"><ul>
<li>\( \dfrac{df}{dt}=f_x\,x'+f_y\,y' \): efeito de cada variável × sua velocidade, somados.</li>
<li>Vem de \( \Delta f\approx f_x\Delta x+f_y\Delta y \); em diferenciais, \( df=f_x\,dx+f_y\,dy \).</li>
<li>Parcial = uma variável muda; total = tudo que depende de \( t \) muda.</li>
</ul></div>
`,
    },
    {
      id: '8-8',
      titulo: 'O vetor gradiente: a direção de maior crescimento',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Você está numa encosta e quer subir o mais depressa possível. Em que direção dar o passo? As duas derivadas parciais, juntas num vetor, respondem exatamente a isso.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>gradiente</b> de \( f \) é o vetor das derivadas parciais, \( \nabla f=(f_x,\,f_y) \). Ele aponta na direção de <b>maior taxa de crescimento</b> de \( f \), seu comprimento é essa taxa máxima, e ele é <b>perpendicular à curva de nível</b> que passa pelo ponto.</p></div>

<h3>Derivada direcional</h3>
<p>As derivadas parciais medem a variação nas direções dos eixos. Para uma direção qualquer, dada por um vetor unitário \( \mathbf u=(u_1,u_2) \), a taxa de variação (<b>derivada direcional</b>) é, pela regra da cadeia,</p>
<div class="formula">\[ D_{\mathbf u}f=f_x\,u_1+f_y\,u_2=\nabla f\cdot\mathbf u=\|\nabla f\|\cos\theta \]</div>
<p>onde \( \theta \) é o ângulo entre \( \nabla f \) e \( \mathbf u \). O cosseno é máximo (igual a 1) quando \( \theta=0 \): a taxa máxima de subida é \( \|\nabla f\| \), na direção do próprio gradiente. Em \( \theta=90^\circ \) a taxa é zero: andar perpendicularmente ao gradiente é andar ao longo da curva de nível (altura constante).</p>

<div class="exemplo"><h4>Gradiente de \( \sqrt{xy} \) em (4, 9)</h4>
<p>\( \nabla f=(0{,}75;\ 0{,}333) \), \( \|\nabla f\|=\sqrt{0{,}75^2+0{,}333^2}\approx0{,}821 \). A direção de subida mais rápida faz ângulo \( \arctan(0{,}333/0{,}75)\approx24^\circ \) com o eixo \( x \). A curva de nível \( xy=36 \) tem, em \( (4,9) \), inclinação \( -y/x=-9/4 \), e a do gradiente é \( 0{,}333/0{,}75=4/9 \); o produto das inclinações é \( -1 \): <b>perpendiculares</b>, como previsto.</p></div>

<figure class="diagrama">
<svg viewBox="0 0 420 380" role="img" aria-label="Curvas de nível da média geométrica, hipérboles xy igual a constante">
<rect x="44" y="16" width="356" height="320" fill="none" stroke="currentColor" stroke-width="1.2"/>
<text x="44.0" y="353" text-anchor="middle" font-size="12" fill="currentColor">0</text><text x="36" y="340.0" text-anchor="end" font-size="12" fill="currentColor">0</text>
<text x="162.66666666666666" y="353" text-anchor="middle" font-size="12" fill="currentColor">2</text><text x="36" y="233.33333333333334" text-anchor="end" font-size="12" fill="currentColor">2</text>
<text x="281.3333333333333" y="353" text-anchor="middle" font-size="12" fill="currentColor">4</text><text x="36" y="126.66666666666669" text-anchor="end" font-size="12" fill="currentColor">4</text>
<text x="400.0" y="353" text-anchor="middle" font-size="12" fill="currentColor">6</text><text x="36" y="20.0" text-anchor="end" font-size="12" fill="currentColor">6</text>
<polyline points="54.6,38.8 55.8,68.5 57.0,92.8 58.2,113.1 59.4,130.2 60.6,144.9 61.7,157.7 62.9,168.8 64.1,178.6 65.3,187.4 66.5,195.2 67.7,202.2 68.8,208.6 70.0,214.4 71.2,219.7 72.4,224.5 73.6,229.0 74.8,233.1 75.9,236.9 77.1,240.5 78.3,243.7 79.5,246.8 80.7,249.7 81.9,252.4 83.0,254.9 84.2,257.3 85.4,259.6 86.6,261.7 87.8,263.7 88.9,265.6 90.1,267.4 91.3,269.1 92.5,270.7 93.7,272.3 94.9,273.8 96.0,275.2 97.2,276.5 98.4,277.8 99.6,279.1 100.8,280.3 102.0,281.4 103.1,282.5 104.3,283.5 105.5,284.5 106.7,285.5 107.9,286.5 109.1,287.4 110.2,288.2 111.4,289.1 112.6,289.9 113.8,290.7 115.0,291.4 116.1,292.1 117.3,292.8 118.5,293.5 119.7,294.2 120.9,294.8 122.1,295.5 123.2,296.1 124.4,296.7 125.6,297.2 126.8,297.8 128.0,298.3 129.2,298.8 130.3,299.3 131.5,299.8 132.7,300.3 133.9,300.8 135.1,301.3 136.3,301.7 137.4,302.1 138.6,302.6 139.8,303.0 141.0,303.4 142.2,303.8 143.4,304.1 144.5,304.5 145.7,304.9 146.9,305.2 148.1,305.6 149.3,305.9 150.4,306.3 151.6,306.6 152.8,306.9 154.0,307.2 155.2,307.5 156.4,307.8 157.5,308.1 158.7,308.4 159.9,308.7 161.1,309.0 162.3,309.2 163.5,309.5 164.6,309.8 165.8,310.0 167.0,310.3 168.2,310.5 169.4,310.8 170.6,311.0 171.7,311.2 172.9,311.5 174.1,311.7 175.3,311.9 176.5,312.1 177.7,312.3 178.8,312.5 180.0,312.7 181.2,312.9 182.4,313.1 183.6,313.3 184.7,313.5 185.9,313.7 187.1,313.9 188.3,314.1 189.5,314.2 190.7,314.4 191.8,314.6 193.0,314.8 194.2,314.9 195.4,315.1 196.6,315.3 197.8,315.4 198.9,315.6 200.1,315.7 201.3,315.9 202.5,316.0 203.7,316.2 204.9,316.3 206.0,316.5 207.2,316.6 208.4,316.8 209.6,316.9 210.8,317.0 211.9,317.2 213.1,317.3 214.3,317.4 215.5,317.5 216.7,317.7 217.9,317.8 219.0,317.9 220.2,318.0 221.4,318.2 222.6,318.3 223.8,318.4 225.0,318.5 226.1,318.6 227.3,318.7 228.5,318.8 229.7,319.0 230.9,319.1 232.1,319.2 233.2,319.3 234.4,319.4 235.6,319.5 236.8,319.6 238.0,319.7 239.2,319.8 240.3,319.9 241.5,320.0 242.7,320.1 243.9,320.2 245.1,320.3 246.2,320.4 247.4,320.4 248.6,320.5 249.8,320.6 251.0,320.7 252.2,320.8 253.3,320.9 254.5,321.0 255.7,321.1 256.9,321.1 258.1,321.2 259.3,321.3 260.4,321.4 261.6,321.5 262.8,321.5 264.0,321.6 265.2,321.7 266.4,321.8 267.5,321.8 268.7,321.9 269.9,322.0 271.1,322.1 272.3,322.1 273.4,322.2 274.6,322.3 275.8,322.3 277.0,322.4 278.2,322.5 279.4,322.6 280.5,322.6 281.7,322.7 282.9,322.8 284.1,322.8 285.3,322.9 286.5,322.9 287.6,323.0 288.8,323.1 290.0,323.1 291.2,323.2 292.4,323.3 293.6,323.3 294.7,323.4 295.9,323.4 297.1,323.5 298.3,323.6 299.5,323.6 300.7,323.7 301.8,323.7 303.0,323.8 304.2,323.8 305.4,323.9 306.6,323.9 307.7,324.0 308.9,324.1 310.1,324.1 311.3,324.2 312.5,324.2 313.7,324.3 314.8,324.3 316.0,324.4 317.2,324.4 318.4,324.5 319.6,324.5 320.8,324.6 321.9,324.6 323.1,324.7 324.3,324.7 325.5,324.8 326.7,324.8 327.9,324.9 329.0,324.9 330.2,324.9 331.4,325.0 332.6,325.0 333.8,325.1 335.0,325.1 336.1,325.2 337.3,325.2 338.5,325.3 339.7,325.3 340.9,325.3 342.0,325.4 343.2,325.4 344.4,325.5 345.6,325.5 346.8,325.5 348.0,325.6 349.1,325.6 350.3,325.7 351.5,325.7 352.7,325.7 353.9,325.8 355.1,325.8 356.2,325.9 357.4,325.9 358.6,325.9 359.8,326.0 361.0,326.0 362.2,326.1 363.3,326.1 364.5,326.1 365.7,326.2 366.9,326.2 368.1,326.2 369.2,326.3 370.4,326.3 371.6,326.3 372.8,326.4 374.0,326.4 375.2,326.4 376.3,326.5 377.5,326.5 378.7,326.5 379.9,326.6 381.1,326.6 382.3,326.6 383.4,326.7 384.6,326.7 385.8,326.7 387.0,326.8 388.2,326.8 389.4,326.8 390.5,326.9 391.7,326.9 392.9,326.9 394.1,327.0 395.3,327.0 396.5,327.0 397.6,327.1 398.8,327.1 400.0,327.1" fill="none" stroke="var(--c1)" stroke-width="2.4"/>
<text x="89.6" y="250.0" font-size="12" fill="var(--c1)" font-weight="600">z = 1</text>
<polyline points="84.2,21.3 85.4,30.2 86.6,38.7 87.8,46.8 88.9,54.4 90.1,61.6 91.3,68.5 92.5,75.0 93.7,81.2 94.9,87.1 96.0,92.8 97.2,98.2 98.4,103.4 99.6,108.3 100.8,113.1 102.0,117.6 103.1,122.0 104.3,126.2 105.5,130.2 106.7,134.1 107.9,137.8 109.1,141.4 110.2,144.9 111.4,148.3 112.6,151.5 113.8,154.6 115.0,157.6 116.1,160.6 117.3,163.4 118.5,166.1 119.7,168.8 120.9,171.4 122.1,173.9 123.2,176.3 124.4,178.6 125.6,180.9 126.8,183.1 128.0,185.3 129.2,187.4 130.3,189.4 131.5,191.4 132.7,193.3 133.9,195.2 135.1,197.0 136.3,198.8 137.4,200.5 138.6,202.2 139.8,203.9 141.0,205.5 142.2,207.1 143.4,208.6 144.5,210.1 145.7,211.6 146.9,213.0 148.1,214.4 149.3,215.8 150.4,217.1 151.6,218.4 152.8,219.7 154.0,220.9 155.2,222.1 156.4,223.3 157.5,224.5 158.7,225.7 159.9,226.8 161.1,227.9 162.3,229.0 163.5,230.0 164.6,231.1 165.8,232.1 167.0,233.1 168.2,234.1 169.4,235.0 170.6,236.0 171.7,236.9 172.9,237.8 174.1,238.7 175.3,239.6 176.5,240.4 177.7,241.3 178.8,242.1 180.0,242.9 181.2,243.7 182.4,244.5 183.6,245.3 184.7,246.1 185.9,246.8 187.1,247.6 188.3,248.3 189.5,249.0 190.7,249.7 191.8,250.4 193.0,251.1 194.2,251.7 195.4,252.4 196.6,253.0 197.8,253.7 198.9,254.3 200.1,254.9 201.3,255.5 202.5,256.1 203.7,256.7 204.9,257.3 206.0,257.9 207.2,258.4 208.4,259.0 209.6,259.6 210.8,260.1 211.9,260.6 213.1,261.2 214.3,261.7 215.5,262.2 216.7,262.7 217.9,263.2 219.0,263.7 220.2,264.2 221.4,264.7 222.6,265.1 223.8,265.6 225.0,266.1 226.1,266.5 227.3,267.0 228.5,267.4 229.7,267.8 230.9,268.3 232.1,268.7 233.2,269.1 234.4,269.5 235.6,269.9 236.8,270.3 238.0,270.7 239.2,271.1 240.3,271.5 241.5,271.9 242.7,272.3 243.9,272.7 245.1,273.0 246.2,273.4 247.4,273.8 248.6,274.1 249.8,274.5 251.0,274.8 252.2,275.2 253.3,275.5 254.5,275.9 255.7,276.2 256.9,276.5 258.1,276.9 259.3,277.2 260.4,277.5 261.6,277.8 262.8,278.2 264.0,278.5 265.2,278.8 266.4,279.1 267.5,279.4 268.7,279.7 269.9,280.0 271.1,280.3 272.3,280.5 273.4,280.8 274.6,281.1 275.8,281.4 277.0,281.7 278.2,281.9 279.4,282.2 280.5,282.5 281.7,282.8 282.9,283.0 284.1,283.3 285.3,283.5 286.5,283.8 287.6,284.0 288.8,284.3 290.0,284.5 291.2,284.8 292.4,285.0 293.6,285.3 294.7,285.5 295.9,285.8 297.1,286.0 298.3,286.2 299.5,286.5 300.7,286.7 301.8,286.9 303.0,287.1 304.2,287.4 305.4,287.6 306.6,287.8 307.7,288.0 308.9,288.2 310.1,288.4 311.3,288.6 312.5,288.9 313.7,289.1 314.8,289.3 316.0,289.5 317.2,289.7 318.4,289.9 319.6,290.1 320.8,290.3 321.9,290.5 323.1,290.7 324.3,290.8 325.5,291.0 326.7,291.2 327.9,291.4 329.0,291.6 330.2,291.8 331.4,292.0 332.6,292.1 333.8,292.3 335.0,292.5 336.1,292.7 337.3,292.8 338.5,293.0 339.7,293.2 340.9,293.4 342.0,293.5 343.2,293.7 344.4,293.9 345.6,294.0 346.8,294.2 348.0,294.4 349.1,294.5 350.3,294.7 351.5,294.8 352.7,295.0 353.9,295.2 355.1,295.3 356.2,295.5 357.4,295.6 358.6,295.8 359.8,295.9 361.0,296.1 362.2,296.2 363.3,296.4 364.5,296.5 365.7,296.7 366.9,296.8 368.1,296.9 369.2,297.1 370.4,297.2 371.6,297.4 372.8,297.5 374.0,297.6 375.2,297.8 376.3,297.9 377.5,298.0 378.7,298.2 379.9,298.3 381.1,298.4 382.3,298.6 383.4,298.7 384.6,298.8 385.8,299.0 387.0,299.1 388.2,299.2 389.4,299.3 390.5,299.5 391.7,299.6 392.9,299.7 394.1,299.8 395.3,300.0 396.5,300.1 397.6,300.2 398.8,300.3 400.0,300.4" fill="none" stroke="var(--c3)" stroke-width="2.4"/>
<text x="119.2" y="147.1" font-size="12" fill="var(--c3)" font-weight="600">z = 2</text>
<polyline points="133.9,19.2 135.1,23.3 136.3,27.3 137.4,31.2 138.6,35.0 139.8,38.7 141.0,42.4 142.2,45.9 143.4,49.3 144.5,52.7 145.7,56.0 146.9,59.2 148.1,62.4 149.3,65.4 150.4,68.5 151.6,71.4 152.8,74.3 154.0,77.1 155.2,79.8 156.4,82.5 157.5,85.2 158.7,87.8 159.9,90.3 161.1,92.8 162.3,95.2 163.5,97.6 164.6,99.9 165.8,102.2 167.0,104.5 168.2,106.7 169.4,108.8 170.6,111.0 171.7,113.0 172.9,115.1 174.1,117.1 175.3,119.1 176.5,121.0 177.7,122.9 178.8,124.8 180.0,126.6 181.2,128.4 182.4,130.2 183.6,131.9 184.7,133.7 185.9,135.3 187.1,137.0 188.3,138.6 189.5,140.2 190.7,141.8 191.8,143.4 193.0,144.9 194.2,146.4 195.4,147.9 196.6,149.3 197.8,150.8 198.9,152.2 200.1,153.6 201.3,154.9 202.5,156.3 203.7,157.6 204.9,158.9 206.0,160.2 207.2,161.5 208.4,162.8 209.6,164.0 210.8,165.2 211.9,166.4 213.1,167.6 214.3,168.8 215.5,169.9 216.7,171.1 217.9,172.2 219.0,173.3 220.2,174.4 221.4,175.5 222.6,176.5 223.8,177.6 225.0,178.6 226.1,179.6 227.3,180.6 228.5,181.6 229.7,182.6 230.9,183.6 232.1,184.6 233.2,185.5 234.4,186.4 235.6,187.4 236.8,188.3 238.0,189.2 239.2,190.1 240.3,190.9 241.5,191.8 242.7,192.7 243.9,193.5 245.1,194.4 246.2,195.2 247.4,196.0 248.6,196.8 249.8,197.6 251.0,198.4 252.2,199.2 253.3,200.0 254.5,200.7 255.7,201.5 256.9,202.2 258.1,203.0 259.3,203.7 260.4,204.4 261.6,205.1 262.8,205.8 264.0,206.5 265.2,207.2 266.4,207.9 267.5,208.6 268.7,209.3 269.9,209.9 271.1,210.6 272.3,211.2 273.4,211.9 274.6,212.5 275.8,213.1 277.0,213.8 278.2,214.4 279.4,215.0 280.5,215.6 281.7,216.2 282.9,216.8 284.1,217.4 285.3,218.0 286.5,218.5 287.6,219.1 288.8,219.7 290.0,220.2 291.2,220.8 292.4,221.3 293.6,221.9 294.7,222.4 295.9,222.9 297.1,223.5 298.3,224.0 299.5,224.5 300.7,225.0 301.8,225.5 303.0,226.0 304.2,226.5 305.4,227.0 306.6,227.5 307.7,228.0 308.9,228.5 310.1,229.0 311.3,229.5 312.5,229.9 313.7,230.4 314.8,230.8 316.0,231.3 317.2,231.8 318.4,232.2 319.6,232.7 320.8,233.1 321.9,233.5 323.1,234.0 324.3,234.4 325.5,234.8 326.7,235.2 327.9,235.7 329.0,236.1 330.2,236.5 331.4,236.9 332.6,237.3 333.8,237.7 335.0,238.1 336.1,238.5 337.3,238.9 338.5,239.3 339.7,239.7 340.9,240.1 342.0,240.4 343.2,240.8 344.4,241.2 345.6,241.6 346.8,241.9 348.0,242.3 349.1,242.7 350.3,243.0 351.5,243.4 352.7,243.7 353.9,244.1 355.1,244.4 356.2,244.8 357.4,245.1 358.6,245.5 359.8,245.8 361.0,246.1 362.2,246.5 363.3,246.8 364.5,247.1 365.7,247.5 366.9,247.8 368.1,248.1 369.2,248.4 370.4,248.8 371.6,249.1 372.8,249.4 374.0,249.7 375.2,250.0 376.3,250.3 377.5,250.6 378.7,250.9 379.9,251.2 381.1,251.5 382.3,251.8 383.4,252.1 384.6,252.4 385.8,252.7 387.0,253.0 388.2,253.3 389.4,253.5 390.5,253.8 391.7,254.1 392.9,254.4 394.1,254.6 395.3,254.9 396.5,255.2 397.6,255.5 398.8,255.7 400.0,256.0" fill="none" stroke="var(--c2)" stroke-width="2.4"/>
<text x="168.7" y="90.0" font-size="12" fill="var(--c2)" font-weight="600">z = 3</text>
<polyline points="202.5,16.5 203.7,18.9 204.9,21.2 206.0,23.5 207.2,25.8 208.4,28.0 209.6,30.2 210.8,32.4 211.9,34.5 213.1,36.6 214.3,38.7 215.5,40.8 216.7,42.8 217.9,44.8 219.0,46.8 220.2,48.7 221.4,50.6 222.6,52.5 223.8,54.4 225.0,56.2 226.1,58.0 227.3,59.8 228.5,61.6 229.7,63.3 230.9,65.1 232.1,66.8 233.2,68.4 234.4,70.1 235.6,71.8 236.8,73.4 238.0,75.0 239.2,76.6 240.3,78.1 241.5,79.7 242.7,81.2 243.9,82.7 245.1,84.2 246.2,85.7 247.4,87.1 248.6,88.6 249.8,90.0 251.0,91.4 252.2,92.8 253.3,94.1 254.5,95.5 255.7,96.8 256.9,98.2 258.1,99.5 259.3,100.8 260.4,102.1 261.6,103.3 262.8,104.6 264.0,105.8 265.2,107.1 266.4,108.3 267.5,109.5 268.7,110.7 269.9,111.9 271.1,113.0 272.3,114.2 273.4,115.3 274.6,116.5 275.8,117.6 277.0,118.7 278.2,119.8 279.4,120.9 280.5,122.0 281.7,123.0 282.9,124.1 284.1,125.1 285.3,126.2 286.5,127.2 287.6,128.2 288.8,129.2 290.0,130.2 291.2,131.2 292.4,132.1 293.6,133.1 294.7,134.1 295.9,135.0 297.1,136.0 298.3,136.9 299.5,137.8 300.7,138.7 301.8,139.6 303.0,140.5 304.2,141.4 305.4,142.3 306.6,143.2 307.7,144.0 308.9,144.9 310.1,145.7 311.3,146.6 312.5,147.4 313.7,148.2 314.8,149.1 316.0,149.9 317.2,150.7 318.4,151.5 319.6,152.3 320.8,153.1 321.9,153.8 323.1,154.6 324.3,155.4 325.5,156.1 326.7,156.9 327.9,157.6 329.0,158.4 330.2,159.1 331.4,159.8 332.6,160.6 333.8,161.3 335.0,162.0 336.1,162.7 337.3,163.4 338.5,164.1 339.7,164.8 340.9,165.4 342.0,166.1 343.2,166.8 344.4,167.5 345.6,168.1 346.8,168.8 348.0,169.4 349.1,170.1 350.3,170.7 351.5,171.4 352.7,172.0 353.9,172.6 355.1,173.2 356.2,173.8 357.4,174.5 358.6,175.1 359.8,175.7 361.0,176.3 362.2,176.9 363.3,177.4 364.5,178.0 365.7,178.6 366.9,179.2 368.1,179.8 369.2,180.3 370.4,180.9 371.6,181.5 372.8,182.0 374.0,182.6 375.2,183.1 376.3,183.7 377.5,184.2 378.7,184.7 379.9,185.3 381.1,185.8 382.3,186.3 383.4,186.8 384.6,187.4 385.8,187.9 387.0,188.4 388.2,188.9 389.4,189.4 390.5,189.9 391.7,190.4 392.9,190.9 394.1,191.4 395.3,191.9 396.5,192.3 397.6,192.8 398.8,193.3 400.0,193.8" fill="none" stroke="var(--c4)" stroke-width="2.4"/>
<text x="237.9" y="60.5" font-size="12" fill="var(--c4)" font-weight="600">z = 4</text>
<polyline points="292.4,17.5 293.6,19.0 294.7,20.5 295.9,22.0 297.1,23.4 298.3,24.9 299.5,26.3 300.7,27.8 301.8,29.2 303.0,30.6 304.2,32.0 305.4,33.3 306.6,34.7 307.7,36.1 308.9,37.4 310.1,38.7 311.3,40.0 312.5,41.3 313.7,42.6 314.8,43.9 316.0,45.2 317.2,46.4 318.4,47.7 319.6,48.9 320.8,50.2 321.9,51.4 323.1,52.6 324.3,53.8 325.5,55.0 326.7,56.1 327.9,57.3 329.0,58.5 330.2,59.6 331.4,60.7 332.6,61.9 333.8,63.0 335.0,64.1 336.1,65.2 337.3,66.3 338.5,67.4 339.7,68.4 340.9,69.5 342.0,70.6 343.2,71.6 344.4,72.7 345.6,73.7 346.8,74.7 348.0,75.7 349.1,76.7 350.3,77.7 351.5,78.7 352.7,79.7 353.9,80.7 355.1,81.7 356.2,82.6 357.4,83.6 358.6,84.5 359.8,85.5 361.0,86.4 362.2,87.3 363.3,88.3 364.5,89.2 365.7,90.1 366.9,91.0 368.1,91.9 369.2,92.8 370.4,93.6 371.6,94.5 372.8,95.4 374.0,96.3 375.2,97.1 376.3,98.0 377.5,98.8 378.7,99.6 379.9,100.5 381.1,101.3 382.3,102.1 383.4,102.9 384.6,103.7 385.8,104.6 387.0,105.3 388.2,106.1 389.4,106.9 390.5,107.7 391.7,108.5 392.9,109.3 394.1,110.0 395.3,110.8 396.5,111.5 397.6,112.3 398.8,113.0 400.0,113.8" fill="none" stroke="var(--c5)" stroke-width="2.4"/>
<text x="326.9" y="44.3" font-size="12" fill="var(--c5)" font-weight="600">z = 5</text>
<line x1="162.7" y1="96.0" x2="233.9" y2="67.6" stroke="currentColor" stroke-width="2.6"/>
<line x1="233.9" y1="67.6" x2="225.0" y2="66.1" stroke="currentColor" stroke-width="2.6"/>
<line x1="233.9" y1="67.6" x2="228.4" y2="74.7" stroke="currentColor" stroke-width="2.6"/>
<circle cx="162.7" cy="96.0" r="4" fill="currentColor"/>
<line x1="222.0" y1="176.0" x2="269.5" y2="133.3" stroke="currentColor" stroke-width="2.6"/>
<line x1="269.5" y1="133.3" x2="260.6" y2="135.0" stroke="currentColor" stroke-width="2.6"/>
<line x1="269.5" y1="133.3" x2="266.8" y2="141.9" stroke="currentColor" stroke-width="2.6"/>
<circle cx="222.0" cy="176.0" r="4" fill="currentColor"/>
<line x1="311.0" y1="229.3" x2="342.6" y2="165.3" stroke="currentColor" stroke-width="2.6"/>
<line x1="342.6" y1="165.3" x2="335.1" y2="170.2" stroke="currentColor" stroke-width="2.6"/>
<line x1="342.6" y1="165.3" x2="343.4" y2="174.3" stroke="currentColor" stroke-width="2.6"/>
<circle cx="311.0" cy="229.3" r="4" fill="currentColor"/>
<text x="222.0" y="376" text-anchor="middle" font-size="13" fill="currentColor">x</text>
<text x="12" y="176.0" font-size="13" fill="currentColor" transform="rotate(-90 12 176.0)" text-anchor="middle">y</text>
</svg>
<figcaption>Curvas de nível de √(xy) e o gradiente (setas) em três pontos da curva z = 3. As setas são perpendiculares à curva e apontam para valores maiores de z.</figcaption>
</figure>

<div class="atencao"><p><b>Pegadinha:</b> o gradiente é um vetor no plano \( xy \) (aponta uma direção no <i>mapa</i>), e não um vetor da superfície 3D. Onde \( \nabla f=\mathbf 0 \) (topo, fundo ou sela), não há direção de maior subida; esses são os pontos críticos, vistos na seção 8-10. O gradiente também varia de ponto para ponto: é um campo de vetores.</p></div>

<h3>Agora em R</h3>
<p>Conferimos numericamente que, dentre todas as direções, a de maior taxa é a do gradiente, e que a taxa máxima vale \( \|\nabla f\| \).</p>
<pre class="r">grad &lt;- function(x, y) c(0.5 * sqrt(y / x), 0.5 * sqrt(x / y))   # gradiente de sqrt(xy)
g &lt;- grad(4, 9)
sqrt(sum(g^2))                                   # norma do gradiente: 0.821
ang &lt;- seq(0, 2 * pi, length.out = 3601)         # direções testadas (ângulos)
dd &lt;- g[1] * cos(ang) + g[2] * sin(ang)          # derivada direcional em cada direção
c(melhor_angulo = ang[which.max(dd)], angulo_gradiente = atan2(g[2], g[1]))
max(dd)                                          # taxa máxima = norma do gradiente
# direção da curva de nível: perpendicular ao gradiente
t &lt;- c(-g[2], g[1])                              # vetor tangente à curva de nível
sum(t * g)                                       # produto escalar = 0
# diferença finita ao longo de t normalizado: praticamente zero
u &lt;- t / sqrt(sum(t^2)); h &lt;- 1e-6
(sqrt((4 + h * u[1]) * (9 + h * u[2])) - 6) / h</pre>
<p>Observe que o melhor ângulo coincide com o do gradiente (cerca de 0,42 rad, ou 24 graus), que a taxa máxima é 0,821 e que, ao andar ao longo da curva de nível, a taxa é praticamente zero.</p>

<div class="quiz" data-correta="3">
  <p>Para \( f(x,y)=x^2+y^2 \) em \( (3,4) \), qual é a taxa máxima de crescimento?</p>
  <ol><li>7</li><li>25</li><li>10</li></ol>
  <div class="explica">\( \nabla f=(2x,2y)=(6,8) \) e \( \|\nabla f\|=\sqrt{36+64}=10 \).</div>
</div>
<div class="quiz" data-correta="1">
  <p>Andando perpendicularmente ao gradiente, a função...</p>
  <ol><li>não varia (a primeira ordem): você anda ao longo da curva de nível</li><li>cresce o mais depressa possível</li><li>decresce o mais depressa possível</li></ol>
  <div class="explica">\( D_{\mathbf u}f=\|\nabla f\|\cos90^\circ=0 \). É a direção da curva de nível.</div>
</div>

<div class="sintese"><ul>
<li>\( \nabla f=(f_x,f_y) \) aponta para o maior crescimento; \( \|\nabla f\| \) é a taxa máxima.</li>
<li>Derivada direcional: \( D_{\mathbf u}f=\nabla f\cdot\mathbf u \).</li>
<li>\( \nabla f \) é perpendicular à curva de nível; onde é nulo há ponto crítico.</li>
</ul></div>
`,
    },
    {
      id: '8-9',
      titulo: 'Matriz Hessiana e Taylor de 2ª ordem: a curvatura',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>O plano tangente erra quando a superfície se curva. Para saber <i>quanto</i> e <i>para que lado</i> ela se curva, precisamos das derivadas de segunda ordem. Organizadas numa matriz, elas formam a <b>Hessiana</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> a <b>matriz Hessiana</b> \( H=\begin{pmatrix}f_{xx}&f_{xy}\\ f_{xy}&f_{yy}\end{pmatrix} \) guarda a curvatura de \( f \). Ela melhora a aproximação (Taylor de 2ª ordem) e, nos pontos críticos, diz se são máximos, mínimos ou selas.</p></div>

<h3>Taylor de 2ª ordem</h3>
<p>Com \( \Delta=(x-a,\ y-b)^T \), perto de \( (a,b) \):</p>
<div class="formula">\[ f(x,y)\approx f(a,b)+\nabla f(a,b)\cdot\Delta+\tfrac12\,\Delta^T H(a,b)\,\Delta \]</div>
<p>Expandido: o último termo é \( \tfrac12\big[f_{xx}(x-a)^2+2f_{xy}(x-a)(y-b)+f_{yy}(y-b)^2\big] \). A parte linear é o plano tangente; a parte quadrática é a correção de curvatura.</p>
<div class="exemplo"><h4>A colina \( f=e^{-x^2-y^2} \) perto do topo (0, 0)</h4>
<p>No topo, \( \nabla f=(0,0) \): o plano tangente é horizontal, \( z=1 \). Derivadas de 2ª ordem em \( (0,0) \): \( f_{xx}=-2 \), \( f_{yy}=-2 \), \( f_{xy}=0 \). Taylor de 2ª ordem: \( f\approx1-x^2-y^2 \). Em \( (0{,}5;\,0) \): exato \( e^{-0{,}25}=0{,}7788 \); 1ª ordem: 1 (erro 0,22); 2ª ordem: \( 1-0{,}25=0{,}75 \) (erro 0,029). A correção de curvatura reduz o erro cerca de 8 vezes.</p></div>
<p>No visual, a fatia \( y=0 \) da colina e as duas aproximações em \( (0,0) \). A parábola (2ª ordem) cola na curva por uma faixa bem maior que a reta horizontal (1ª ordem).</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Fatia y = 0 de e^(−x²−y²) e aproximações de Taylor em (0, 0)","expr":["exp(-x*x)","1-x*x","1"],"rotulos":["f(x, 0)","Taylor de 2ª ordem: 1 − x²","Taylor de 1ª ordem: 1"],"x":[-2,2],"y":[-0.2,1.2],"xl":"x","yl":"z","info":"A parábola acompanha o topo da colina; a reta horizontal só vale muito perto de x = 0"}'></div>
<figure class="diagrama">
<svg viewBox="0 0 520 360" role="img" aria-label="Superfície em três dimensões">
<polygon points="260.0,237.8 363.8,281.4 260.0,325.0 156.2,281.4" fill="none" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
<polygon points="260.0,237.7 268.7,241.2 260.0,244.3 251.3,241.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,241.2 260.0,244.3 251.3,246.5 242.7,244.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,241.2 277.3,244.4 268.7,246.5 260.0,244.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,244.4 251.3,246.5 242.7,247.7 234.0,247.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,244.3 268.7,246.5 260.0,246.5 251.3,246.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,244.4 286.0,247.3 277.3,247.7 268.7,246.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,247.3 242.7,247.7 234.0,247.9 225.4,249.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,246.5 260.0,246.5 251.3,243.3 242.7,247.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,246.5 277.3,247.7 268.7,243.3 260.0,246.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,247.3 294.6,249.9 286.0,247.9 277.3,247.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,249.9 234.0,247.9 225.4,248.3 216.7,252.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,247.7 251.3,243.3 242.7,237.6 234.0,247.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,246.5 268.7,243.3 260.0,232.1 251.3,243.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,247.7 286.0,247.9 277.3,237.6 268.7,243.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,249.9 303.3,252.6 294.6,248.3 286.0,247.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,252.6 225.4,248.3 216.7,250.6 208.1,255.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,247.9 242.7,237.6 234.0,232.5 225.4,248.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,243.3 260.0,232.1 251.3,215.4 242.7,237.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,243.3 277.3,237.6 268.7,215.4 260.0,232.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,247.9 294.6,248.3 286.0,232.5 277.3,237.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,252.6 311.9,255.9 303.3,250.6 294.6,248.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,255.9 216.7,250.6 208.1,255.6 199.4,259.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,248.3 234.0,232.5 225.4,232.6 216.7,250.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,237.6 251.3,215.4 242.7,200.1 234.0,232.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,232.1 268.7,215.4 260.0,183.5 251.3,215.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,237.6 286.0,232.5 277.3,200.1 268.7,215.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,248.3 303.3,250.6 294.6,232.6 286.0,232.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,255.9 320.6,259.9 311.9,255.6 303.3,250.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,259.9 208.1,255.6 199.4,262.4 190.8,264.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,250.6 225.4,232.6 216.7,239.8 208.1,255.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,232.5 242.7,200.1 234.0,195.9 225.4,232.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,215.4 260.0,183.5 251.3,154.1 242.7,200.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,215.4 277.3,200.1 268.7,154.1 260.0,183.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,232.5 294.6,232.6 286.0,195.9 277.3,200.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,250.6 311.9,255.6 303.3,239.8 294.6,232.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,259.9 329.2,264.5 320.6,262.4 311.9,255.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,264.5 199.4,262.4 190.8,269.5 182.1,269.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,255.6 216.7,239.8 208.1,252.1 199.4,262.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,232.6 234.0,195.9 225.4,207.4 216.7,239.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,200.1 251.3,154.1 242.7,144.1 234.0,195.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,183.5 268.7,154.1 260.0,111.8 251.3,154.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,200.1 286.0,195.9 277.3,144.1 268.7,154.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,232.6 303.3,239.8 294.6,207.4 286.0,195.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,255.6 320.6,262.4 311.9,252.1 303.3,239.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,264.5 337.9,269.1 329.2,269.5 320.6,262.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,269.1 190.8,269.5 182.1,275.6 173.5,273.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,262.4 208.1,252.1 199.4,265.1 190.8,269.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,239.8 225.4,207.4 216.7,229.9 208.1,252.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,195.9 242.7,144.1 234.0,161.4 225.4,207.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,154.1 260.0,111.8 251.3,96.3 242.7,144.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,154.1 277.3,144.1 268.7,96.3 260.0,111.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,195.9 294.6,207.4 286.0,161.4 277.3,144.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,239.8 311.9,252.1 303.3,229.9 294.6,207.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,262.4 329.2,269.5 320.6,265.1 311.9,252.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,269.1 346.5,273.5 337.9,275.6 329.2,269.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="173.5,273.5 182.1,275.6 173.5,280.6 164.8,277.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,269.5 199.4,265.1 190.8,275.6 182.1,275.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,252.1 216.7,229.9 208.1,253.9 199.4,265.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,207.4 234.0,161.4 225.4,198.0 216.7,229.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,144.1 251.3,96.3 242.7,119.0 234.0,161.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,111.8 268.7,96.3 260.0,78.6 251.3,96.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,144.1 286.0,161.4 277.3,119.0 268.7,96.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,207.4 303.3,229.9 294.6,198.0 286.0,161.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,252.1 320.6,265.1 311.9,253.9 303.3,229.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,269.5 337.9,275.6 329.2,275.6 320.6,265.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="346.5,273.5 355.2,277.5 346.5,280.6 337.9,275.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="164.8,277.5 173.5,280.6 164.8,284.8 156.2,281.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,275.6 190.8,275.6 182.1,282.9 173.5,280.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,265.1 208.1,253.9 199.4,272.4 190.8,275.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,229.9 225.4,198.0 216.7,237.2 208.1,253.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,161.4 242.7,119.0 234.0,168.7 225.4,198.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,96.3 260.0,78.6 251.3,103.6 242.7,119.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,96.3 277.3,119.0 268.7,103.6 260.0,78.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,161.4 294.6,198.0 286.0,168.7 277.3,119.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,229.9 311.9,253.9 303.3,237.2 294.6,198.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,265.1 329.2,275.6 320.6,272.4 311.9,253.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,275.6 346.5,280.6 337.9,282.9 329.2,275.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="355.2,277.5 363.8,281.3 355.2,284.8 346.5,280.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="173.5,280.6 182.1,282.9 173.5,288.0 164.8,284.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,275.6 199.4,272.4 190.8,284.0 182.1,282.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,253.9 216.7,237.2 208.1,266.7 199.4,272.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,198.0 234.0,168.7 225.4,221.9 216.7,237.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,119.0 251.3,103.6 242.7,158.6 234.0,168.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,78.6 268.7,103.6 260.0,126.3 251.3,103.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,119.0 286.0,168.7 277.3,158.6 268.7,103.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,198.0 303.3,237.2 294.6,221.9 286.0,168.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,253.9 320.6,272.4 311.9,266.7 303.3,237.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,275.6 337.9,282.9 329.2,284.0 320.6,272.4" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="346.5,280.6 355.2,284.8 346.5,288.0 337.9,282.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="182.1,282.9 190.8,284.0 182.1,290.9 173.5,288.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,272.4 208.1,266.7 199.4,284.2 190.8,284.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,237.2 225.4,221.9 216.7,261.6 208.1,266.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,168.7 242.7,158.6 234.0,217.7 225.4,221.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,103.6 260.0,126.3 251.3,175.9 242.7,158.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,103.6 277.3,158.6 268.7,175.9 260.0,126.3" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,168.7 294.6,221.9 286.0,217.7 277.3,158.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,237.2 311.9,266.7 303.3,261.6 294.6,221.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,272.4 329.2,284.0 320.6,284.2 311.9,266.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="337.9,282.9 346.5,288.0 337.9,290.9 329.2,284.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="190.8,284.0 199.4,284.2 190.8,293.5 182.1,290.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,266.7 216.7,261.6 208.1,284.6 199.4,284.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,221.9 234.0,217.7 225.4,261.7 216.7,261.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,158.6 251.3,175.9 242.7,229.2 234.0,217.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,126.3 268.7,175.9 260.0,212.6 251.3,175.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,158.6 286.0,217.7 277.3,229.2 268.7,175.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,221.9 303.3,261.6 294.6,261.7 286.0,217.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,266.7 320.6,284.2 311.9,284.6 303.3,261.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="329.2,284.0 337.9,290.9 329.2,293.5 320.6,284.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="199.4,284.2 208.1,284.6 199.4,296.2 190.8,293.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,261.6 225.4,261.7 216.7,287.0 208.1,284.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,217.7 242.7,229.2 234.0,268.9 225.4,261.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,175.9 260.0,212.6 251.3,251.7 242.7,229.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,175.9 277.3,229.2 268.7,251.7 260.0,212.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,217.7 294.6,261.7 286.0,268.9 277.3,229.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,261.6 311.9,284.6 303.3,287.0 294.6,261.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="320.6,284.2 329.2,293.5 320.6,296.2 311.9,284.6" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="208.1,284.6 216.7,287.0 208.1,299.5 199.4,296.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,261.7 234.0,268.9 225.4,291.9 216.7,287.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,229.2 251.3,251.7 242.7,281.2 234.0,268.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,212.6 268.7,251.7 260.0,275.8 251.3,251.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,229.2 286.0,268.9 277.3,281.2 268.7,251.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,261.7 303.3,287.0 294.6,291.9 286.0,268.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="311.9,284.6 320.6,296.2 311.9,299.5 303.3,287.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="216.7,287.0 225.4,291.9 216.7,303.5 208.1,299.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,268.9 242.7,281.2 234.0,298.7 225.4,291.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,251.7 260.0,275.8 251.3,294.2 242.7,281.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,251.7 277.3,281.2 268.7,294.2 260.0,275.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,268.9 294.6,291.9 286.0,298.7 277.3,281.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="303.3,287.0 311.9,299.5 303.3,303.5 294.6,291.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="225.4,291.9 234.0,298.7 225.4,308.1 216.7,303.5" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,281.2 251.3,294.2 242.7,305.8 234.0,298.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,275.8 268.7,294.2 260.0,304.7 251.3,294.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,281.2 286.0,298.7 277.3,305.8 268.7,294.2" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="294.6,291.9 303.3,303.5 294.6,308.1 286.0,298.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="234.0,298.7 242.7,305.8 234.0,312.7 225.4,308.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,294.2 260.0,304.7 251.3,312.0 242.7,305.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,294.2 277.3,305.8 268.7,312.0 260.0,304.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="286.0,298.7 294.6,308.1 286.0,312.7 277.3,305.8" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="242.7,305.8 251.3,312.0 242.7,317.1 234.0,312.7" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,304.7 268.7,312.0 260.0,316.9 251.3,312.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="277.3,305.8 286.0,312.7 277.3,317.1 268.7,312.0" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="251.3,312.0 260.0,316.9 251.3,321.1 242.7,317.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="268.7,312.0 277.3,317.1 268.7,321.1 260.0,316.9" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<polygon points="260.0,316.9 268.7,321.1 260.0,324.9 251.3,321.1" fill="var(--card)" fill-opacity=".92" stroke="var(--c1)" stroke-width="0.8" stroke-opacity=".7"/>
<line x1="260.0" y1="237.8" x2="363.8" y2="281.4" stroke="currentColor" stroke-width="1.6"/>
<text x="373.8" y="295.4" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">x</text>
<line x1="260.0" y1="237.8" x2="156.2" y2="281.4" stroke="currentColor" stroke-width="1.6"/>
<text x="144.2" y="295.4" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">y</text>
<line x1="260.0" y1="237.8" x2="260.0" y2="35.0" stroke="currentColor" stroke-width="1.6"/>
<text x="256.0" y="27.0" font-size="15" font-style="italic" fill="currentColor" text-anchor="middle">z</text>
</svg>
<figcaption>A colina z = e^(−x²−y²). No topo, o gradiente é zero e a Hessiana é −2·I (curva para baixo em todas as direções).</figcaption>
</figure>

<h3>Classificando um ponto crítico com a Hessiana</h3>
<p>Um <b>ponto crítico</b> é onde \( \nabla f=\mathbf 0 \) (seção 8-10). Seja \( D=\det H=f_{xx}f_{yy}-f_{xy}^2 \), calculado no ponto crítico:</p>
<table>
<tr><th>Condição</th><th>Tipo</th><th>Curvatura</th></tr>
<tr><td>\( D>0 \) e \( f_{xx}>0 \)</td><td>mínimo local</td><td>para cima em todas as direções (\( H \) definida positiva: autovalores positivos)</td></tr>
<tr><td>\( D>0 \) e \( f_{xx}<0 \)</td><td>máximo local</td><td>para baixo em todas as direções (autovalores negativos)</td></tr>
<tr><td>\( D<0 \)</td><td>ponto de sela</td><td>para cima numa direção e para baixo em outra (autovalores de sinais opostos)</td></tr>
<tr><td>\( D=0 \)</td><td>inconclusivo</td><td>é preciso olhar termos de ordem maior</td></tr>
</table>
<p>Exemplos: \( e^{-x^2-y^2} \) em \( (0,0) \): \( D=(-2)(-2)-0=4>0 \), \( f_{xx}=-2<0 \): <b>máximo</b>. \( -e^{-x^2-y^2} \): \( D=4>0 \), \( f_{xx}=2>0 \): <b>mínimo</b>. \( f=y^2-x^2 \) em \( (0,0) \): \( f_{xx}=-2 \), \( f_{yy}=2 \), \( D=-4<0 \): <b>sela</b> (forma de sela de cavalo).</p>

<div class="atencao"><p><b>Pegadinha:</b> a Hessiana só classifica <i>pontos críticos</i>. Fora deles, o gradiente não é zero, e a Hessiana apenas descreve como a superfície se curva. E \( D>0 \) sozinho não distingue máximo de mínimo: é preciso olhar o sinal de \( f_{xx} \).</p></div>

<h3>Agora em R</h3>
<p>Calculamos a Hessiana simbolicamente com <code>D()</code>, avaliamos no ponto crítico e olhamos \( D \) e os autovalores. Depois comparamos as aproximações.</p>
<pre class="r">f &lt;- expression(exp(-x^2 - y^2))
fx &lt;- D(f, "x"); fy &lt;- D(f, "y")
H &lt;- function(x, y) {
  p &lt;- list(x = x, y = y)
  matrix(c(eval(D(fx, "x"), p), eval(D(fx, "y"), p),
           eval(D(fy, "x"), p), eval(D(fy, "y"), p)), nrow = 2, byrow = TRUE)
}
H0 &lt;- H(0, 0); H0                                # Hessiana no topo: -2 I
c(D = det(H0), fxx = H0[1, 1])                   # D = 4 > 0 e fxx < 0: máximo
eigen(H0)$values                                 # autovalores: -2 e -2
# sela: g = y^2 - x^2 tem Hessiana diag(-2, 2)
Hs &lt;- matrix(c(-2, 0, 0, 2), nrow = 2)
det(Hs)                                          # -4 < 0: sela
# aproximações em (0.5, 0)
c(exato = exp(-0.25), ordem1 = 1, ordem2 = 1 - 0.25)</pre>
<p>Observe que \( D=4 \) com autovalores negativos (máximo), \( D=-4 \) para a sela, e que a 2ª ordem fica bem mais perto do valor exato 0,7788 que a 1ª.</p>

<div class="quiz" data-correta="2">
  <p>Num ponto crítico, \( f_{xx}=3 \), \( f_{yy}=2 \) e \( f_{xy}=1 \). O ponto é...</p>
  <ol><li>máximo local</li><li>mínimo local</li><li>sela</li></ol>
  <div class="explica">\( D=3\cdot2-1=5>0 \) e \( f_{xx}=3>0 \): mínimo local.</div>
</div>
<div class="quiz" data-correta="3">
  <p>Num ponto crítico, \( f_{xx}=1 \), \( f_{yy}=1 \) e \( f_{xy}=2 \). O ponto é...</p>
  <ol><li>mínimo local</li><li>máximo local</li><li>sela</li></ol>
  <div class="explica">\( D=1\cdot1-2^2=-3<0 \): sela, mesmo com \( f_{xx}>0 \).</div>
</div>

<div class="sintese"><ul>
<li>Hessiana: matriz das derivadas de 2ª ordem; Taylor de 2ª ordem soma \( \tfrac12\Delta^TH\Delta \).</li>
<li>No ponto crítico: \( D>0,\,f_{xx}>0 \) mínimo; \( D>0,\,f_{xx}<0 \) máximo; \( D<0 \) sela.</li>
<li>Em termos de autovalores de \( H \): ambos positivos = mínimo; ambos negativos = máximo; sinais opostos = sela.</li>
</ul></div>
`,
    },
    {
      id: '8-10',
      titulo: 'Otimização sem restrições: pontos críticos',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Qual combinação de duas variáveis dá o maior lucro, a menor perda, o melhor ajuste? Muitos problemas de pesquisa são de <b>otimização</b>: encontrar o máximo ou o mínimo de uma função de várias variáveis. As derivadas parciais indicam onde procurar.</p>

<div class="ideia"><p><b>Ideia central:</b> num máximo ou mínimo local no interior do domínio, a superfície é "plana" em todas as direções: \( \nabla f=\mathbf 0 \) (<b>condição necessária</b>). Os pontos assim são os <b>pontos críticos</b>. Para saber o tipo de cada um, usa-se a Hessiana (<b>condição suficiente</b>).</p></div>

<h3>Vocabulário</h3>
<ul>
<li><b>Extremante local</b>: ponto de máximo ou de mínimo local.</li>
<li><b>Ponto crítico</b>: ponto onde \( f_x=0 \) e \( f_y=0 \). Todo extremante local (interior, com derivadas) é ponto crítico, mas <b>nem todo ponto crítico é extremante</b>.</li>
<li><b>Ponto de sela</b>: ponto crítico que não é máximo nem mínimo: sobe numa direção e desce em outra, como uma sela de cavalo (por exemplo, a origem em \( y^2-x^2 \)).</li>
</ul>

<h3>Receita em quatro passos</h3>
<ol>
<li>Calcule \( f_x \) e \( f_y \) e resolva \( f_x=0,\ f_y=0 \) (os pontos críticos).</li>
<li>Calcule \( f_{xx},f_{yy},f_{xy} \) (a Hessiana).</li>
<li>Em cada ponto crítico, calcule \( D=f_{xx}f_{yy}-f_{xy}^2 \).</li>
<li>Classifique: \( D>0,f_{xx}>0 \) mínimo; \( D>0,f_{xx}<0 \) máximo; \( D<0 \) sela.</li>
</ol>
<div class="exemplo"><h4>Dois pontos críticos de natureza diferente</h4>
<p>\( f(x,y)=x^3-3x+y^2-2y \). Então \( f_x=3x^2-3 \) e \( f_y=2y-2 \). \( f_x=0\Rightarrow x=\pm1 \) e \( f_y=0\Rightarrow y=1 \): pontos críticos \( (1,1) \) e \( (-1,1) \). Hessiana: \( f_{xx}=6x \), \( f_{yy}=2 \), \( f_{xy}=0 \), \( D=12x \).</p>
<ul>
<li>\( (1,1) \): \( D=12>0 \) e \( f_{xx}=6>0 \): <b>mínimo local</b>, \( f=-3 \).</li>
<li>\( (-1,1) \): \( D=-12<0 \): <b>sela</b>.</li>
</ul></div>
<p>Pense na média geométrica \( \sqrt{xy} \): \( f_x=\tfrac12\sqrt{y/x}>0 \) e \( f_y>0 \) em todo o quadrante aberto, nunca se anulam: <b>não há ponto crítico</b>. A função cresce sem parar (não tem máximo). Já \( e^{-x^2-y^2} \) tem um único ponto crítico, o topo em \( (0,0) \).</p>

<h3>Um problema aplicado: custo de transporte</h3>
<p>Um laboratório precisa mover \( 200\ \text{m}^3 \) de material de um lado a outro de um rio num contêiner de 1 m de altura e base \( a\times b \) (m). Cada viagem custa R$ 0,50 e leva \( ab \) m³, então são \( 200/(ab) \) viagens. O contêiner é pago por área: duas faces de largura \( a \) (R$ 30/m²), duas de comprimento \( b \) (R$ 15/m²) e o fundo \( ab \) (R$ 15/m²). O custo total é</p>
<div class="formula">\[ C(a,b)=\frac{100}{ab}+60a+30b+15ab \]</div>
<p>Contêiner pequeno: barato, mas muitas viagens. Grande: poucas viagens, mas caro. O ótimo está no meio. Anule as parciais: \( C_a=-\dfrac{100}{a^2b}+60+15b=0 \) e \( C_b=-\dfrac{100}{ab^2}+30+15a=0 \). Multiplicando a 1ª por \( a \) e a 2ª por \( b \), e subtraindo, os termos \( -100/(ab) \) e \( 15ab \) se cancelam e sobra \( 60a=30b \), isto é, \( b=2a \). Substituindo, resta uma equação só: \( 30a^4+60a^3-50=0 \), com solução numérica \( a\approx0{,}837 \) e \( b\approx1{,}675 \) m. Custo mínimo \( C\approx R\$\,192{,}83 \) (com cerca de 143 viagens). A Hessiana ali tem \( D\approx6000>0 \) e \( C_{aa}>0 \): é <b>mínimo</b>.</p>

<div class="atencao"><p><b>Pegadinhas.</b> (1) Ponto crítico não é necessariamente extremo (sela). (2) Máximo ou mínimo <b>local</b> não é necessariamente <b>global</b>: compare os candidatos e olhe o comportamento nas bordas do domínio. (3) Quando as equações \( f_x=f_y=0 \) não têm solução fechada, resolve-se numericamente.</p></div>

<h3>Agora em R</h3>
<p>Primeiro confirmamos a classificação do exemplo; depois encontramos o ótimo do problema do contêiner com <code>optim()</code>, e conferimos o gradiente e a Hessiana no ótimo.</p>
<pre class="r"># classificação dos pontos críticos de f = x^3 - 3x + y^2 - 2y
D_hess &lt;- function(x) 6 * x * 2 - 0                  # D = f_xx * f_yy - f_xy^2 = 12 x
sapply(c(1, -1), D_hess)                            # 12 (mínimo) e -12 (sela)
# problema do contêiner
C &lt;- function(p) 100 / (p[1] * p[2]) + 60 * p[1] + 30 * p[2] + 15 * p[1] * p[2]
o &lt;- optim(c(1, 1), C, method = "L-BFGS-B", lower = c(0.05, 0.05))  # minimiza C
c(a = o$par[1], b = o$par[2], custo = o$value)
o$par[2] / o$par[1]                                 # razão b/a: perto de 2
a &lt;- o$par[1]; b &lt;- o$par[2]
c(Ca = -100 / (a^2 * b) + 60 + 15 * b, Cb = -100 / (a * b^2) + 30 + 15 * a)  # gradiente ~ 0
H &lt;- matrix(c(200 / (a^3 * b), 100 / (a^2 * b^2) + 15,
              100 / (a^2 * b^2) + 15, 200 / (a * b^3)), nrow = 2)
c(D = det(H), Caa = H[1, 1])                        # D > 0 e Caa > 0: mínimo
200 / (a * b)                                       # número de viagens</pre>
<p>Observe que \( D \) vale 12 e −12 nos dois pontos do exemplo, que o ótimo numérico tem \( b\approx2a \) e custo próximo de 192,8, e que o gradiente é praticamente zero ali, com \( D>0 \) e \( C_{aa}>0 \).</p>

<div class="quiz" data-correta="1">
  <p>\( f(x,y)=x^2+y^2-4x+6y \). O ponto crítico é...</p>
  <ol><li>\( (2,-3) \), um mínimo</li><li>\( (-2,3) \), um máximo</li><li>\( (2,-3) \), uma sela</li></ol>
  <div class="explica">\( f_x=2x-4=0\Rightarrow x=2 \); \( f_y=2y+6=0\Rightarrow y=-3 \). \( f_{xx}=f_{yy}=2 \), \( f_{xy}=0 \), \( D=4>0 \) e \( f_{xx}>0 \): mínimo.</div>
</div>
<div class="quiz" data-correta="3">
  <p>Qual afirmação é correta?</p>
  <ol><li>Todo ponto crítico é máximo ou mínimo</li><li>Todo mínimo local é mínimo global</li><li>Todo extremante local interior (diferenciável) é ponto crítico</li></ol>
  <div class="explica">A opção 3 é a condição necessária. A 1 falha na sela; a 2 falha em funções com vários vales.</div>
</div>

<div class="sintese"><ul>
<li>Condição necessária: \( \nabla f=\mathbf 0 \) (ponto crítico). Nem todo ponto crítico é extremante.</li>
<li>Condição suficiente: \( D=f_{xx}f_{yy}-f_{xy}^2 \): \( D>0 \) com \( f_{xx}>0 \) mínimo, com \( f_{xx}<0 \) máximo; \( D<0 \) sela.</li>
<li>Sem solução fechada: <code>optim()</code>; confira o gradiente e a Hessiana no resultado.</li>
</ul></div>
`,
    },
    {
      id: '8-11',
      titulo: 'Otimização aplicada: ajuste de curvas por mínimos quadrados',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Você mediu o volume de um tumor em oito dias e quer uma curva que resuma os dados. Nem sempre há uma teoria que dê a função; muitas vezes ela precisa ser <i>estimada</i> a partir dos dados. Escolher os parâmetros da curva é um problema de otimização em várias variáveis: os parâmetros.</p>

<div class="ideia"><p><b>Ideia central:</b> o <b>método dos mínimos quadrados</b> escolhe os parâmetros que minimizam a <b>soma dos quadrados dos resíduos</b> \( S=\sum_i(y_i-\hat y_i)^2 \). Como \( S \) é uma função dos parâmetros, o mínimo é um ponto crítico: \( \nabla S=\mathbf 0 \).</p></div>

<h3>Ajuste × interpolação</h3>
<table>
<tr><th></th><th>Ajuste de curva</th><th>Interpolação (spline cúbico)</th></tr>
<tr><td>Passa pelos pontos?</td><td>não é exigido</td><td>sim, por todos</td></tr>
<tr><td>Forma</td><td>uma função com poucos parâmetros (reta, parábola, curva de crescimento)</td><td>pedaços de polinômios cúbicos, emendados de forma suave</td></tr>
<tr><td>Para quê</td><td>descrever a tendência, prever, comparar modelos</td><td>preencher valores entre pontos medidos sem ruído</td></tr>
</table>
<p>Com dados que têm ruído, forçar a curva a passar por todos os pontos faz o modelo "decorar" o ruído. O ajuste, com menos parâmetros que pontos, resume a tendência.</p>

<h3>Por que o mínimo é um ponto crítico: uma variável</h3>
<p>Para simplificar, ajuste a reta que passa pela origem, \( \hat y=b\,t \), a oito pontos \( (t_i,y_i) \). A soma dos quadrados é uma <b>parábola em \( b \)</b>:</p>
<div class="formula">\[ S(b)=\sum_i(y_i-b\,t_i)^2,\qquad S'(b)=-2\sum_it_i(y_i-b\,t_i)=0\ \Rightarrow\ \hat b=\frac{\sum t_iy_i}{\sum t_i^2} \]</div>
<p>Como \( S''(b)=2\sum t_i^2>0 \), é mínimo (e global: \( S \) é parábola voltada para cima). No visual, \( S(b) \) para os dados abaixo; deslize \( x_0 \) até a tangente ficar horizontal.</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Soma dos quadrados S(b) para a reta ŷ = b·t (dados t = 1…8)","expr":"(5-1*x)^2+(8-2*x)^2+(13-3*x)^2+(17-4*x)^2+(26-5*x)^2+(31-6*x)^2+(45-7*x)^2+(52-8*x)^2","x":[2,10],"derivada":4,"xl":"inclinação b","yl":"S(b)","info":"Dados: t = 1…8 e y = 5, 8, 13, 17, 26, 31, 45, 52. O mínimo ocorre em b ≈ 5,76, onde a derivada é zero"}'></div>

<h3>Duas ou mais variáveis: equações normais</h3>
<p>Num modelo com parâmetros \( \boldsymbol\beta=(\beta_0,\beta_1,\dots) \), por exemplo a reta \( \beta_0+\beta_1t \) ou a parábola \( \beta_0+\beta_1t+\beta_2t^2 \), \( S(\boldsymbol\beta) \) é uma função de várias variáveis. Igualar o gradiente a zero dá as <b>equações normais</b> \( X^TX\,\boldsymbol\beta=X^T\mathbf y \) (\( X \) é a matriz dos regressores). A Hessiana de \( S \) é \( 2X^TX \), definida positiva (se \( X \) tem colunas independentes): o ponto crítico é <b>mínimo</b> único. É o que o <code>lm()</code> resolve por trás.</p>

<h3>Qual grau escolher?</h3>
<p>Um grau maior sempre diminui a soma dos quadrados, mas pode só ajustar ruído. Penalizamos a complexidade: o \( R^2 \) ajustado e o critério de Akaike (<b>AIC</b>, menor é melhor) fazem isso.</p>
<div class="exemplo"><h4>Linear, quadrático ou cúbico?</h4>
<p>Dados: \( t=1,\dots,8 \) e \( y=5,8,13,17,26,31,45,52 \). Resultados:</p>
<table>
<tr><th>Modelo</th><th>Soma dos quadrados</th><th>\( R^2 \) ajustado</th><th>AIC</th></tr>
<tr><td>linear</td><td>80,15</td><td>0,955</td><td>47,1</td></tr>
<tr><td>quadrático</td><td>14,53</td><td>0,990</td><td>35,5</td></tr>
<tr><td>cúbico</td><td>14,22</td><td>0,988</td><td>37,3</td></tr>
</table>
<p>O quadrático reduz muito a soma dos quadrados em relação ao linear; o cúbico quase não melhora (14,53 para 14,22), e o AIC e o \( R^2 \) ajustado pioram. Escolhe-se o <b>quadrático</b>: \( \hat y=3{,}09+1{,}24\,t+0{,}625\,t^2 \).</p></div>

<div class="atencao"><p><b>Pegadinhas.</b> (1) Com 8 pontos, um polinômio de grau 7 passa por todos (soma dos quadrados ≈ 0) e é inútil para prever: é puro sobreajuste. (2) Extrapolar um polinômio fora do intervalo observado é perigoso. (3) Os métodos de comparação (AIC, \( R^2 \) ajustado) ajudam, mas a escolha deve também fazer sentido biológico: uma curva de crescimento pode ser melhor que um polinômio.</p></div>

<h3>Agora em R</h3>
<pre class="r">t &lt;- 1:8
y &lt;- c(5, 8, 13, 17, 26, 31, 45, 52)
S &lt;- function(b) sum((y - b * t)^2)                 # soma dos quadrados da reta y = b t
bh &lt;- sum(t * y) / sum(t^2)                          # solução da equação S'(b) = 0
c(b_otimo = bh, S_min = S(bh), numerico = optimize(S, c(0, 15))$minimum)
m1 &lt;- lm(y ~ t)                                      # linear
m2 &lt;- lm(y ~ t + I(t^2))                             # quadrático
m3 &lt;- lm(y ~ t + I(t^2) + I(t^3))                    # cúbico
tab &lt;- sapply(list(linear = m1, quadratico = m2, cubico = m3),
              function(m) c(SQ = sum(resid(m)^2), R2aj = summary(m)$adj.r.squared, AIC = AIC(m)))
round(tab, 3)
round(coef(m2), 3)                                   # coeficientes do quadrático
X &lt;- cbind(1, t, t^2)
solve(t(X) %*% X, t(X) %*% y)                        # equações normais: mesmos coeficientes
sum(resid(lm(y ~ poly(t, 7)))^2)                     # grau 7: ajusta tudo (≈ 0), sobreajuste
plot(t, y, pch = 19)
tt &lt;- seq(1, 8, length.out = 100)
lines(tt, predict(m2, data.frame(t = tt)), col = "blue", lwd = 2)   # ajuste quadrático
lines(spline(t, y, n = 200, method = "natural"), col = "red", lty = 2)  # interpolação por spline</pre>
<p>Observe que \( \hat b\approx5{,}76 \) coincide com o mínimo numérico, que o quadrático tem o menor AIC, e que o spline (tracejado vermelho) passa por todos os pontos enquanto o ajuste não.</p>

<div class="quiz" data-correta="2">
  <p>Por que o ponto crítico de \( S \) é um <i>mínimo</i> no ajuste por mínimos quadrados?</p>
  <ol><li>Porque \( S \) é sempre zero</li><li>Porque \( S \) é uma soma de quadrados, convexa: a Hessiana \( 2X^TX \) é definida positiva</li><li>Porque o gradiente é grande</li></ol>
  <div class="explica">\( S \) é uma soma de quadrados de funções lineares dos parâmetros, logo convexa. O ponto onde \( \nabla S=0 \) é o mínimo global.</div>
</div>
<div class="quiz" data-correta="3">
  <p>Um polinômio de grau 7 ajustado a 8 pontos tem soma de quadrados próxima de 0. Isso significa que...</p>
  <ol><li>é o melhor modelo</li><li>os dados não têm ruído</li><li>há sobreajuste: o modelo decorou os pontos e tende a prever mal</li></ol>
  <div class="explica">Com tantos parâmetros quanto pontos, a curva passa por todos, ruído incluído. Em geral isso piora a previsão.</div>
</div>

<div class="sintese"><ul>
<li>Mínimos quadrados: minimizar \( S(\boldsymbol\beta)=\sum(y_i-\hat y_i)^2 \), anulando o gradiente (equações normais).</li>
<li>\( S \) é convexa: o ponto crítico é o mínimo (Hessiana \( 2X^TX \) definida positiva).</li>
<li>Escolha o grau por AIC / \( R^2 \) ajustado, não só pela soma dos quadrados. Ajuste ≠ interpolação.</li>
</ul></div>
`,
    },
    {
      id: '8-12',
      titulo: 'Equações diferenciais parciais: visão geral',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>No capítulo 7, a incógnita dependia só do tempo. Mas moléculas, células e organismos também se espalham <i>no espaço</i>: a concentração de um soluto num tubo depende da posição \( x \) <i>e</i> do instante \( t \). Quando a incógnita é função de várias variáveis, as derivadas são parciais, e a equação é uma <b>equação diferencial parcial (EDP)</b>.</p>

<div class="ideia"><p><b>Ideia central:</b> uma EDP liga uma função \( u(x,t,\dots) \) às suas <i>derivadas parciais</i>. É para as funções de várias variáveis o que a EDO é para as de uma. Resolver uma EDP exige, além da equação, <b>condições iniciais e de contorno</b>. Esta seção é um mapa: o que são, para que servem e como são as principais.</p></div>

<h3>EDP linear</h3>
<p>Uma EDP é <b>linear</b> se \( u \) e suas derivadas aparecem só na 1ª potência e sem produtos entre si (os coeficientes podem depender das variáveis independentes), como \( a(x,y)u_x+b(x,y)u_y+c(x,y)u=g(x,y) \). Na linear, soma de soluções é solução, o que permite montar soluções complicadas a partir de simples (por exemplo, séries de senos e cossenos).</p>

<h3>As equações clássicas</h3>
<table>
<tr><th>Nome</th><th>Equação</th><th>Descreve</th></tr>
<tr><td>Difusão (calor)</td><td>\( u_t=D\,u_{xx} \)</td><td>espalhamento de moléculas, calor, populações em dispersão aleatória</td></tr>
<tr><td>Onda</td><td>\( u_{tt}=c^2u_{xx} \)</td><td>corda vibrante, som; \( c \) é a velocidade de propagação</td></tr>
<tr><td>Laplace</td><td>\( u_{xx}+u_{yy}=0 \)</td><td>equilíbrio: temperatura estacionária, potencial elétrico</td></tr>
<tr><td>Poisson</td><td>\( u_{xx}+u_{yy}=f(x,y) \)</td><td>equilíbrio com fontes (cargas, nutrientes que são produzidos no tecido)</td></tr>
<tr><td>Cabo</td><td>\( V_{xx}-a^2V_{tt}+bV_t+cV=d \)</td><td>propagação de sinal ao longo de um cabo; usada na condução nervosa</td></tr>
<tr><td>Black-Scholes-Merton</td><td>\( V_t+\tfrac12\sigma^2S^2V_{SS}+rSV_S-rV=0 \)</td><td>preço de opções (finanças); base do Nobel de 1997</td></tr>
<tr><td>Schrödinger, Klein-Gordon</td><td>(física quântica e relativística)</td><td>fora do escopo deste curso</td></tr>
</table>
<p>Ocorrências biológicas: a difusão de moléculas, a invasão de uma área por uma espécie, a propagação de uma doença no espaço (Fisher, década de 1930), a dispersão aleatória de populações (Skellam, 1951), a formação de padrões em embriões (Turing, década de 1950) e a transmissão de sinais em axônios (equação do cabo).</p>

<h3>A difusão em detalhe</h3>
<p>Injete um soluto num tubo longo com solvente parado. As moléculas se movem ao acaso; em média, saem das regiões de alta concentração para as de baixa (1ª lei de Fick). Balanço de massa mais lei de Fick dão a <b>equação da difusão</b> \( u_t=D\,u_{xx} \), em que \( D>0 \) é o coeficiente de difusão (unidade: comprimento²/tempo). Para uma massa \( M \) injetada no ponto \( x=0 \) em \( t=0 \), a solução é uma <b>gaussiana que se alarga</b>:</p>
<div class="formula">\[ u(x,t)=\frac{M}{\sqrt{4\pi D\,t}}\;e^{-x^2/(4Dt)},\qquad \text{massa total }=M,\quad \text{variância}=2Dt \]</div>
<p>A largura típica cresce como \( \sqrt{2Dt} \): o <b>tempo para difundir uma distância \( L \)</b> é da ordem de \( L^2/(2D) \), ele cresce com o <i>quadrado</i> da distância. Para um soluto pequeno em água (\( D\approx10^{-9}\,\text{m}^2/\text{s}=1000\,\mu\text{m}^2/\text{s} \)):</p>
<table>
<tr><th>Distância</th><th>Tempo \( L^2/(2D) \)</th></tr>
<tr><td>10 µm (uma célula)</td><td>0,05 s</td></tr>
<tr><td>1 mm</td><td>cerca de 500 s (8 min)</td></tr>
<tr><td>1 cm</td><td>cerca de \( 5\times10^4 \) s (14 h)</td></tr>
</table>
<p>É por isso que a difusão basta dentro de uma célula, mas organismos grandes precisam de circulação sanguínea. No visual (massa \( M=1 \), \( x \) em µm), mexa em \( D \) e \( t \):</p>
<div class="viz" data-viz="funcao" data-params='{"titulo":"Difusão de uma injeção pontual: u(x, t) gaussiana","expr":"1/sqrt(4*PI*D*t)*exp(-x*x/(4*D*t))","params":{"D":[100,2000,100,1000],"t":[0.01,5,0.01,0.2]},"x":[-250,250],"xl":"posição x (µm)","yl":"concentração u","info":"Área total constante (massa). A curva achata e se alarga com o tempo; o desvio-padrão é √(2·D·t). D em µm²/s, t em s"}'></div>

<h3>A onda de d’Alembert</h3>
<p>Para a equação da onda, d’Alembert (1746) mostrou que a solução geral é \( u(x,t)=f(x-ct)+g(x+ct) \): um perfil qualquer \( f \) viajando para a direita com velocidade \( c \) e outro \( g \) para a esquerda, sem mudar de forma. Compare: a difusão <i>alarga</i> e a onda <i>transporta</i>.</p>

<div class="atencao"><p><b>Pegadinha:</b> EDP não é "EDO com mais letras". Muitas não têm solução em fórmula, e as condições de contorno mudam a solução tanto quanto a equação. Para o dia a dia, o conceito (o que cada termo representa) vale mais que a fórmula da solução.</p></div>

<h3>Agora em R</h3>
<p>Não resolvemos EDPs aqui; conferimos numericamente que a gaussiana satisfaz \( u_t=Du_{xx} \), que a massa se conserva, que a variância é \( 2Dt \) e calculamos tempos de difusão.</p>
<pre class="r">D &lt;- 1000                                           # coeficiente de difusão (µm²/s)
u &lt;- function(x, t) 1 / sqrt(4 * pi * D * t) * exp(-x^2 / (4 * D * t))
t0 &lt;- 0.2; x0 &lt;- 15; h &lt;- 1e-4; dx &lt;- 0.01
ut  &lt;- (u(x0, t0 + h) - u(x0, t0 - h)) / (2 * h)    # derivada parcial em t (diferença finita)
uxx &lt;- (u(x0 + dx, t0) - 2 * u(x0, t0) + u(x0 - dx, t0)) / dx^2   # derivada parcial 2a em x
c(u_t = ut, D_vezes_uxx = D * uxx)                   # as duas devem coincidir
x &lt;- seq(-400, 400, by = 0.1)
c(massa = sum(u(x, t0)) * 0.1,                       # integral numérica: 1
  variancia = sum(x^2 * u(x, t0)) * 0.1,
  teorica = 2 * D * t0)                              # 400
L &lt;- c(10, 1000, 10000)                              # distâncias em µm
data.frame(L_um = L, t_s = L^2 / (2 * D), t_h = L^2 / (2 * D) / 3600)
# onda de d'Alembert: u = f(x - c t) + g(x + c t) cumpre u_tt = c^2 u_xx
cc &lt;- 2; w &lt;- function(x, t) exp(-(x - cc * t)^2) + 0.5 * exp(-(x + cc * t + 1)^2)
xx &lt;- 0.7; tt &lt;- 0.3; e &lt;- 1e-3
c((w(xx, tt + e) - 2 * w(xx, tt) + w(xx, tt - e)) / e^2,
  cc^2 * (w(xx + e, tt) - 2 * w(xx, tt) + w(xx - e, tt)) / e^2)</pre>
<p>Observe que \( u_t \) e \( D\,u_{xx} \) coincidem, que a massa vale 1 e a variância 400, que a distância de 1 cm leva cerca de 14 h, e que as duas estimativas da onda coincidem.</p>

<div class="quiz" data-correta="3">
  <p>Se a distância a percorrer por difusão dobra, o tempo típico...</p>
  <ol><li>dobra</li><li>cai pela metade</li><li>quadruplica</li></ol>
  <div class="explica">\( t\sim L^2/(2D) \): dobrar \( L \) multiplica o tempo por 4. Por isso distâncias grandes exigem transporte ativo ou circulação.</div>
</div>
<div class="quiz" data-correta="2">
  <p>Qual a principal diferença entre EDO e EDP?</p>
  <ol><li>A EDO é sempre linear</li><li>A EDP tem derivadas parciais, pois a incógnita depende de duas ou mais variáveis independentes</li><li>A EDP é sempre de 2ª ordem</li></ol>
  <div class="explica">EDO: uma variável independente (derivadas ordinárias). EDP: várias (derivadas parciais).</div>
</div>

<div class="sintese"><ul>
<li>EDP: incógnita de várias variáveis, derivadas parciais, condições iniciais e de contorno.</li>
<li>Difusão \( u_t=Du_{xx} \) (gaussiana que se alarga, \( \sigma^2=2Dt \)); onda \( u_{tt}=c^2u_{xx} \); Laplace e Poisson (equilíbrio); cabo (nervo).</li>
<li>Tempo de difusão \( \sim L^2/(2D) \): rápido em escala celular, lento em escala de organismo.</li>
</ul></div>
`,
    },
    {
      id: '8-13',
      titulo: 'Exercícios',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<p>Primeiro os conceituais e de cálculo; os dois últimos usam R. Tente sozinho antes de abrir a dica e a solução.</p>

<div class="exercicio" data-nivel="facil">
  <p><b>1.</b> Para \( f(x,y)=x^3y+2y^2 \), calcule \( f_x \), \( f_y \), \( f_{xy} \) e os valores de \( f_x \) e \( f_y \) em \( (1,2) \).</p>
  <details><summary>Dica</summary><p>Para \( f_x \), trate \( y \) como constante; para \( f_y \), trate \( x \) como constante.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( f_x=3x^2y \). \( f_y=x^3+4y \). \( f_{xy}=\partial(3x^2y)/\partial y=3x^2 \) (igual a \( \partial(x^3+4y)/\partial x \)). Em \( (1,2) \): \( f_x=3\cdot1\cdot2=6 \) e \( f_y=1+8=9 \).</p><p><b>Resposta:</b> \( f_x=3x^2y \), \( f_y=x^3+4y \), \( f_{xy}=3x^2 \); em \( (1,2) \): 6 e 9.</p></details>
</div>

<div class="exercicio" data-nivel="facil">
  <p><b>2.</b> Num resistor, \( I=V/R \). Em \( V=20 \) V e \( R=5\ \Omega \), calcule \( I \), \( \partial I/\partial V \) e \( \partial I/\partial R \). Estime a variação de \( I \) se \( V \) aumentar 1 V e \( R \) aumentar 0,5 \( \Omega \), e compare com o valor exato.</p>
  <details><summary>Dica</summary><p>\( \Delta I\approx I_V\Delta V+I_R\Delta R \), com \( I_V=1/R \) e \( I_R=-V/R^2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( I=4 \) A; \( I_V=1/5=0{,}2 \) A/V; \( I_R=-20/25=-0{,}8 \) A/\( \Omega \). \( \Delta I\approx0{,}2(1)+(-0{,}8)(0{,}5)=-0{,}2 \) A. Exato: \( 21/5{,}5=3{,}818 \), então \( \Delta I=-0{,}182 \) A. A aproximação erra pouco (a curva é um pouco convexa).</p><p><b>Resposta:</b> \( I=4 \) A, \( I_V=0{,}2 \), \( I_R=-0{,}8 \); \( \Delta I\approx-0{,}2 \) A (exato: −0,182 A).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>3.</b> Encontre o plano tangente a \( f(x,y)=x^2y \) em \( (2,1) \) e use-o para estimar \( f(2{,}1;\,0{,}9) \). Compare com o valor exato.</p>
  <details><summary>Dica</summary><p>\( f_x=2xy \), \( f_y=x^2 \). Aplique \( f(a,b)+f_x(x-a)+f_y(y-b) \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( f(2,1)=4 \), \( f_x=2\cdot2\cdot1=4 \), \( f_y=4 \). Plano: \( z=4+4(x-2)+4(y-1)=4x+4y-8 \). Em \( (2{,}1;\,0{,}9) \): \( z=8{,}4+3{,}6-8=4{,}0 \). Exato: \( 2{,}1^2\cdot0{,}9=3{,}969 \). Erro de 0,031 (0,8%).</p><p><b>Resposta:</b> \( z=4x+4y-8 \); estimativa 4,00 (exato 3,969).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>4.</b> Seja \( f(x,y)=x^2+3xy \) com \( x=t^2 \) e \( y=t^3 \). Calcule \( df/dt \) pela regra da cadeia e confira substituindo antes. Quanto vale em \( t=1 \)?</p>
  <details><summary>Dica</summary><p>\( f_x=2x+3y \), \( f_y=3x \), \( x'=2t \), \( y'=3t^2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Cadeia: \( (2t^2+3t^3)(2t)+(3t^2)(3t^2)=4t^3+6t^4+9t^4=4t^3+15t^4 \). Substituindo antes: \( f=t^4+3t^5 \), \( f'=4t^3+15t^4 \). Iguais. Em \( t=1 \): \( 4+15=19 \).</p><p><b>Resposta:</b> \( df/dt=4t^3+15t^4 \); vale 19 em \( t=1 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>5.</b> As demandas de café (C) e açúcar (S) são \( d^C=700-5p^C-2p^S \) e \( d^S=400-p^C-3p^S \). Em \( p^C=6 \), \( p^S=4 \), calcule as elasticidades cruzadas e classifique os bens.</p>
  <details><summary>Dica</summary><p>\( E^C_S=p^S\,(\partial d^C/\partial p^S)/d^C \) e \( E^S_C=p^C\,(\partial d^S/\partial p^C)/d^S \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( d^C=700-30-8=662 \); \( d^S=400-6-12=382 \). \( E^C_S=4(-2)/662\approx-0{,}0121 \); \( E^S_C=6(-1)/382\approx-0{,}0157 \). Ambas negativas: <b>complementares</b>. (Também as demandas são plausíveis: \( -5<0 \), \( -3<0 \).)</p><p><b>Resposta:</b> \( E^C_S\approx-0{,}012 \), \( E^S_C\approx-0{,}016 \): complementares.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>6.</b> Para \( f(x,y)=x^2+xy+y^2 \) em \( (1,2) \): (a) o gradiente e a taxa máxima de crescimento; (b) a derivada direcional na direção de \( (3,4) \).</p>
  <details><summary>Dica</summary><p>\( \nabla f=(f_x,f_y) \); taxa máxima \( \|\nabla f\| \). Para (b), normalize o vetor: \( \mathbf u=(3,4)/5 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>(a) \( \nabla f=(2x+y,\ x+2y)=(4,5) \); \( \|\nabla f\|=\sqrt{41}\approx6{,}40 \). (b) \( \mathbf u=(0{,}6;\,0{,}8) \): \( D_{\mathbf u}f=4(0{,}6)+5(0{,}8)=6{,}4 \), um pouco abaixo do máximo 6,40 (a direção (3,4) está quase alinhada com o gradiente).</p><p><b>Resposta:</b> \( \nabla f=(4,5) \), taxa máxima \( \sqrt{41}\approx6{,}40 \); \( D_{\mathbf u}f=6{,}4 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>7.</b> Encontre e classifique o ponto crítico de \( f(x,y)=x^2+xy+y^2-3x \).</p>
  <details><summary>Dica</summary><p>Resolva \( f_x=0 \), \( f_y=0 \) (sistema linear). A Hessiana é constante.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( f_x=2x+y-3=0 \), \( f_y=x+2y=0 \Rightarrow x=-2y \Rightarrow -4y+y=3\Rightarrow y=-1,\ x=2 \). \( f_{xx}=2 \), \( f_{yy}=2 \), \( f_{xy}=1 \), \( D=3>0 \) e \( f_{xx}>0 \): <b>mínimo</b>, com \( f(2,-1)=4-2+1-6=-3 \).</p><p><b>Resposta:</b> \( (2,-1) \), mínimo local (global, pois \( f \) é uma parábola 2D voltada para cima), \( f=-3 \).</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>8.</b> Encontre e classifique os pontos críticos de \( f(x,y)=x^3+y^3-3xy \).</p>
  <details><summary>Dica</summary><p>\( f_x=3x^2-3y=0 \) dá \( y=x^2 \); \( f_y=3y^2-3x=0 \) dá \( x=y^2 \). Substitua uma na outra: \( x=x^4 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( x=x^4\Rightarrow x(x^3-1)=0\Rightarrow x=0 \) ou \( x=1 \). Pontos: \( (0,0) \) e \( (1,1) \). Hessiana: \( f_{xx}=6x \), \( f_{yy}=6y \), \( f_{xy}=-3 \), \( D=36xy-9 \). Em \( (0,0) \): \( D=-9<0 \): <b>sela</b>. Em \( (1,1) \): \( D=27>0 \), \( f_{xx}=6>0 \): <b>mínimo local</b>, \( f=1+1-3=-1 \). (Não é mínimo global: \( f \to-\infty \) para \( x,y\to-\infty \).)</p><p><b>Resposta:</b> sela em \( (0,0) \); mínimo local em \( (1,1) \), com \( f=-1 \).</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>9.</b> Um soluto com \( D=2000\ \mu\text{m}^2/\text{s} \) difunde (em 1D). Estime o tempo típico \( t\approx L^2/(2D) \) para percorrer 50 µm e 5 mm. O que isso diz sobre a necessidade de circulação em organismos grandes?</p>
  <details><summary>Dica</summary><p>Converta 5 mm = 5000 µm. O tempo cresce com \( L^2 \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>\( L=50 \): \( 2500/4000=0{,}625 \) s. \( L=5000 \): \( 25\times10^6/4000=6250 \) s \( \approx1{,}7 \) h. A distância é 100 vezes maior e o tempo, \( 100^2=10^4 \) vezes maior. Em escala de célula a difusão é rapidíssima; em escala de centímetros demora horas, por isso organismos grandes dependem de circulação e transporte ativo.</p><p><b>Resposta:</b> 0,6 s e cerca de 1,7 h.</p></details>
</div>

<div class="exercicio" data-nivel="medio">
  <p><b>10. (R)</b> Confira o exercício 4 no R: calcule \( df/dt \) em \( t=1 \) pela regra da cadeia (usando <code>D()</code>) e por derivada numérica da função composta, e compare com \( 4t^3+15t^4 \).</p>
  <details><summary>Dica</summary><p>Use <code>D(expression(...), "x")</code> e <code>eval()</code> com <code>list(x = ..., y = ...)</code>. Para a derivada numérica, diferença central com \( h=10^{-6} \).</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>Calculamos \( f_x \) e \( f_y \) simbolicamente, avaliamos em \( (x,y)=(t_0^2,t_0^3) \), multiplicamos pelas velocidades \( 2t_0 \) e \( 3t_0^2 \) e somamos. Em seguida, derivamos numericamente \( f(t^2,t^3)=t^4+3t^5 \). Esperamos 19 nos três casos.</p>
  <pre class="r">f &lt;- expression(x^2 + 3 * x * y)
fx &lt;- D(f, "x"); fy &lt;- D(f, "y")
t0 &lt;- 1
pt &lt;- list(x = t0^2, y = t0^3)
cadeia &lt;- eval(fx, pt) * 2 * t0 + eval(fy, pt) * 3 * t0^2     # f_x x' + f_y y'
comp &lt;- function(t) t^4 + 3 * t^5                              # f(t^2, t^3) substituído
h &lt;- 1e-6
c(cadeia = cadeia, numerica = (comp(t0 + h) - comp(t0 - h)) / (2 * h),
  formula = 4 * t0^3 + 15 * t0^4)</pre>
  <p><b>Resposta:</b> as três estimativas valem 19.</p></details>
</div>

<div class="exercicio" data-nivel="dificil">
  <p><b>11. (R)</b> Para \( g(x,y)=x^3+y^3-3xy \) (exercício 8), use <code>optim()</code> partindo de \( (0{,}8;\,0{,}8) \) para achar um mínimo local, verifique a Hessiana numérica e desenhe as curvas de nível com os pontos críticos.</p>
  <details><summary>Dica</summary><p><code>optim(par, fn, method = "BFGS", hessian = TRUE)</code> devolve a Hessiana numérica em <code>$hessian</code>. Os autovalores, ambos positivos, indicam mínimo.</p></details>
  <details class="solucao"><summary>Solução</summary>
  <p>O ponto de partida está na bacia do mínimo \( (1,1) \), então esperamos convergir para ele, com \( g=-1 \) e Hessiana com autovalores positivos (\( 6\pm3 \): 9 e 3). A sela em \( (0,0) \) será marcada com um x.</p>
  <pre class="r">g &lt;- function(p) p[1]^3 + p[2]^3 - 3 * p[1] * p[2]
o &lt;- optim(c(0.8, 0.8), g, method = "BFGS", hessian = TRUE)
round(o$par, 3)                                  # ponto encontrado: perto de (1, 1)
round(o$value, 4)                                # valor mínimo: perto de -1
round(eigen(o$hessian)$values, 2)                # autovalores positivos (≈ 9 e 3): mínimo
x &lt;- seq(-1.5, 2, length.out = 80)
z &lt;- outer(x, x, function(x, y) x^3 + y^3 - 3 * x * y)
contour(x, x, z, levels = seq(-1, 6, by = 0.5), xlab = "x", ylab = "y")
points(1, 1, pch = 19)                           # mínimo local
points(0, 0, pch = 4)                            # sela</pre>
  <p><b>Resposta:</b> o ótimo é \( (1,1) \) com valor −1; autovalores positivos ⇒ mínimo local.</p></details>
</div>
`,
    },
    {
      id: '8-14',
      titulo: 'Resumo do capítulo',
      fonte: 'https://rpubs.com/josiqueira/1206612',
      html: String.raw`
<table>
<tr><th>Conceito</th><th>Fórmula / ideia</th></tr>
<tr><td>Função de duas variáveis</td><td>\( z=f(x,y) \); gráfico = superfície; domínio no plano \( xy \)</td></tr>
<tr><td>Curva de nível</td><td>\( f(x,y)=c \); isoquanta, curva de indiferença; linhas juntas = íngreme</td></tr>
<tr><td>Derivada parcial</td><td>\( f_x=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}{h} \); derive em \( x \) com \( y \) constante (ceteris paribus)</td></tr>
<tr><td>Geometria</td><td>\( f_x \): inclinação da fatia \( y=y_0 \); \( f_y \): inclinação da fatia \( x=x_0 \)</td></tr>
<tr><td>2ª ordem</td><td>\( f_{xx},f_{yy},f_{xy}=f_{yx} \) (Schwarz, se contínuas)</td></tr>
<tr><td>Elasticidade cruzada</td><td>\( E^A_B=p^B\,\frac{\partial d^A/\partial p^B}{d^A} \): \( >0 \) substitutos, \( <0 \) complementares</td></tr>
<tr><td>Taylor de 1ª ordem</td><td>\( f\approx f(a,b)+f_x(x-a)+f_y(y-b) \) (plano tangente); \( \Delta f\approx f_x\Delta x+f_y\Delta y \)</td></tr>
<tr><td>Regra da cadeia</td><td>\( \frac{df}{dt}=f_x\,x'+f_y\,y' \); diferencial \( df=f_xdx+f_ydy \)</td></tr>
<tr><td>Gradiente</td><td>\( \nabla f=(f_x,f_y) \): direção de maior crescimento, \( \|\nabla f\| \) = taxa máxima, \( \perp \) curva de nível; \( D_{\mathbf u}f=\nabla f\cdot\mathbf u \)</td></tr>
<tr><td>Hessiana, Taylor de 2ª ordem</td><td>\( H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix} \); \( +\tfrac12\Delta^TH\Delta \)</td></tr>
<tr><td>Pontos críticos</td><td>\( \nabla f=0 \); \( D=f_{xx}f_{yy}-f_{xy}^2 \): \( D>0,f_{xx}>0 \) mín.; \( D>0,f_{xx}<0 \) máx.; \( D<0 \) sela</td></tr>
<tr><td>Mínimos quadrados</td><td>minimizar \( S=\sum(y_i-\hat y_i)^2 \); equações normais \( X^TX\beta=X^Ty \); grau por AIC</td></tr>
<tr><td>EDP</td><td>incógnita de várias variáveis; difusão \( u_t=Du_{xx} \) (\( \sigma^2=2Dt \)), onda, Laplace, cabo</td></tr>
</table>

<h3>Funções R do capítulo</h3>
<table>
<tr><th>Função</th><th>Para quê</th></tr>
<tr><td><code>outer(x, y, f)</code></td><td>grade de valores de \( f(x,y) \)</td></tr>
<tr><td><code>persp()</code>, <code>contour()</code>, <code>image()</code></td><td>superfície 3D, curvas de nível, mapa de cores</td></tr>
<tr><td><code>D(expression, "x")</code>, <code>eval(expr, list(...))</code></td><td>derivadas parciais simbólicas e sua avaliação</td></tr>
<tr><td><code>optim()</code>, <code>optimize()</code></td><td>mínimo numérico (várias variáveis / uma variável); <code>hessian = TRUE</code></td></tr>
<tr><td><code>eigen()</code>, <code>det()</code></td><td>classificar pontos críticos pela Hessiana</td></tr>
<tr><td><code>lm()</code>, <code>spline()</code></td><td>ajuste por mínimos quadrados; interpolação cúbica</td></tr>
</table>

<div class="sintese"><ul>
<li>Uma derivada parcial responde "o que acontece se só esta variável mudar?". A regra da cadeia junta os efeitos quando tudo muda.</li>
<li>Plano tangente = melhor aproximação linear; Hessiana = curvatura; gradiente = direção de subida.</li>
<li>Ótimo = \( \nabla f=0 \) + sinal da Hessiana. Mínimos quadrados é o caso mais usado.</li>
</ul></div>
<p>Referências: Batschelet (1978), <i>Introdução à matemática para biocientistas</i>, cap. 12; Edelstein-Keshet (2005); Jones, Plank e Sleeman (2009). Aulas de J. O. Siqueira (MSP4092) em <a href="https://rpubs.com/josiqueira/1206612">rpubs.com/josiqueira/1206612</a>.</p>
`,
    },
  ],
});
