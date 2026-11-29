# Plataforma de Estudos

Plataforma estática e interativa de estudos com cursos de:

- **Probabilidade, Estatística e Processos Aleatórios** (`cursos/probabilidade`)
- **Biomatemática: aspectos quantitativos da vida** (`cursos/biomatematica`)
- **Evolução do comportamento social** (`cursos/evolucao-social`)
- **Estatística aplicada e análise multivariada** (`cursos/estatistica`)
- **Psicometria em R** (`cursos/psicometria`)

## Estrutura

- `index.html` e `app/` — interface, renderização KaTeX, visuais interativos (`viz.js`) e execução de Python/R no navegador.
- `cursos/indice.js` — índice dos cursos e capítulos.
- `cursos/<curso>/capNN.js` — conteúdo de cada capítulo.
- `GUIA_DE_CONTEUDO.md` — guia de autoria, estilo didático e componentes disponíveis.

## Deploy

Projeto conectado à Vercel via GitHub: novos commits enviados para `main` publicam automaticamente uma nova versão em produção.
