# Agenda Jovem Espírita

Área independente do site ENJE — Memória, História e Legado.

## Estrutura

- `index.html` — página principal da Agenda Jovem.
- `css/style.css` — identidade visual, responsividade e animação de fundo.
- `js/app.js` — carregamento, pesquisa e filtragem dos eventos.
- `dados/eventos.json` — cadastro manual dos eventos.
- `imagens/` — reservado para materiais visuais futuros, caso sejam necessários.

## Como adicionar ou atualizar eventos

Edite `dados/eventos.json`. Cada objeto representa um evento. Mantenha os campos:

- `id`: identificador único.
- `titulo`: nome do evento ou iniciativa.
- `data`: data no formato `AAAA-MM-DD`, quando conhecida; caso contrário, deixe vazio.
- `dataFim`: data final, quando aplicável.
- `dataTexto`: texto apresentado na página.
- `local`: local ou indicação de que será confirmado.
- `organizador`: entidade responsável, quando conhecida.
- `categoria`: `Encontro`, `Projeto`, `Atividade regular` ou `Convite`.
- `descricao`: breve apresentação.
- `estado`: por exemplo, `Confirmado`, `Anunciado`, `Em preparação` ou `Regular`.
- `url`: endereço externo, se existir; caso contrário, deixe vazio.
- `urlTexto`: texto do link, se existir.

Não preencha datas, locais ou organizadores por suposição. Quando a informação não estiver confirmada, indique isso no campo de texto correspondente.

## Visualização local

Como a página carrega `dados/eventos.json` com `fetch`, abra-a através de um servidor local, e não diretamente por `file://`.

Na pasta `Site ENJE`, execute:

```bash
python -m http.server 8000
```

Depois aceda a `http://localhost:8000/agenda-jovem/`.

## Publicação

A pasta pode ser publicada dentro do mesmo repositório GitHub Pages. O endereço relativo será `/agenda-jovem/`, mantendo a página principal do ENJE independente.


## Categorias da Agenda

A Agenda Jovem possui apenas duas categorias:

- **Encontros**: eventos, projetos, atividades regulares e iniciativas da juventude.
- **Convites**: atividades promovidas por outras casas espíritas e divulgadas na Agenda.

Para cadastrar um item, edite `dados/eventos.json` e use `"categoria": "Encontros"` ou `"categoria": "Convites"`.
