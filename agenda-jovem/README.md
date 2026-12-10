# Agenda Jovem Espírita

Área independente do site ENJE — Memória, História e Legado.

## Estrutura

- `index.html` — página principal da Agenda Jovem.
- `css/style.css` — identidade visual, responsividade e animação de fundo.
- `js/encontros.js` — dados exclusivos da categoria Encontros.
- `js/convites.js` — dados exclusivos da categoria Convites.
- `js/app.js` — apresentação, pesquisa, filtragem e navegação.
- `README.md` — instruções de manutenção.

## Categorias editoriais

A Agenda possui duas categorias principais:

- **Encontros**: atividades, eventos e iniciativas acompanhadas pela Agenda Jovem.
- **Convites**: eventos promovidos por outras casas ou entidades e divulgados pela Agenda Jovem.

O Grupo de Estudos da Juventude Espírita Mundial (CEI) permanece em **Encontros**, identificado adicionalmente como **Grupo de estudos**, pois é uma atividade regular de estudo e confraternização, não um convite pontual.

## Registos atuais

### Encontros

1. 39.º Encontro Nacional de Jovens Espíritas — 29 e 30 de maio de 2027.
2. 2.º Encontro Mundial da Juventude Espírita — previsto para 2028; data e local a confirmar.
3. Grupo de Estudos da Juventude Espírita Mundial (CEI) — último domingo de cada mês, em formato virtual.

### Convites

1. Encontro com Vítor Hugo Menino — previsto para 2028; detalhes a confirmar.
2. Juventudes em Movimento — iniciativa em preparação para aproximar jovens de diferentes casas espíritas.

## Como atualizar os conteúdos

Edite apenas o ficheiro correspondente:

- Para adicionar, alterar ou remover um encontro, edite `js/encontros.js`.
- Para adicionar, alterar ou remover um convite, edite `js/convites.js`.

Cada ficheiro define uma lista em `window.AGENDA_DADOS`. Preserve os campos existentes nos objetos:

- `id`: identificador único.
- `titulo`: título apresentado.
- `data` e `dataFim`: datas no formato `AAAA-MM-DD`, quando conhecidas.
- `dataTexto`: texto de data apresentado ao visitante.
- `local`: local ou indicação de que está por confirmar.
- `organizador`: entidade responsável, quando conhecida.
- `categoria`: `Encontros` ou `Convites`.
- `tipo`: classificação complementar opcional, por exemplo `Grupo de estudos`.
- `descricao`: apresentação do evento ou iniciativa.
- `estado`: situação editorial, como `Confirmado`, `Anunciado`, `Em preparação` ou `Regular`.
- `url` e `urlTexto`: ligação principal opcional.
- `links`: lista opcional de ligações adicionais, cada uma com `texto` e `url`.

Não invente datas, locais, organizadores ou estados. Quando uma informação não estiver confirmada, indique isso explicitamente.

## Funcionamento local

Os dados são carregados por ficheiros JavaScript locais, sem `fetch()` de JSON. Assim, a Agenda pode ser aberta diretamente pelo `index.html` e também funciona no GitHub Pages.

Para testar a partir da raiz do projeto, também pode executar:

```bash
python -m http.server 8000
```

Depois aceda a `http://localhost:8000/agenda-jovem/`.

## Princípios técnicos

- Código organizado, legível e com responsabilidades separadas.
- HTML semântico, navegação por teclado e foco visível.
- Layout responsivo e animações compatíveis com `prefers-reduced-motion`.
- Links externos com `rel="noopener noreferrer"`.
- Dados separados da lógica de apresentação.
- Sem dependência de backend ou serviços externos para carregar os conteúdos.
