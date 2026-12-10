# ENJE — Memória, História e Legado

Arquivo digital dedicado à preservação da história dos Encontros Nacionais de Jovens Espíritas em Portugal.

## Estrutura principal

- `index.html` — estrutura semântica, conteúdo institucional e metadados.
- `style.css` — identidade visual, responsividade, estados de foco e preferências de movimento.
- `script.js` — dados históricos, pesquisa, filtros, linha do tempo e janelas de detalhe.
- `gallery.php` — endpoint para listar imagens de uma edição em alojamento com PHP.
- `gallery-manifest.json` — manifesto alternativo para ambientes sem PHP.
- `images/` — identidade visual, fotografias e documentos visuais.
- `agenda-jovem/` — área independente para divulgação e gestão manual de eventos, projetos e encontros da juventude.
- `documents/` — documentação histórica preservada.
- `robots.txt` — regras de rastreamento.

## Executar localmente

Para visualizar a página, abra `index.html` no navegador. A listagem de galerias utiliza o manifesto incorporado como alternativa quando o site é aberto diretamente por `file://`.

Para testar o endpoint PHP, execute na pasta do projeto:

```bash
php -S localhost:8000
```

Depois, abra `http://localhost:8000`.

## Padrões técnicos aplicados

O projeto foi revisto considerando os dez pilares de desenvolvimento:

1. Clean Code e legibilidade.
2. SEO técnico e metadados.
3. Acessibilidade e navegação por teclado.
4. Performance e carregamento otimizado.
5. UX/UI e responsividade.
6. Segurança no endpoint de galerias e links externos.
7. Arquitetura e separação de responsabilidades.
8. Verificações de qualidade e validação.
9. Versionamento e documentação.
10. Compatibilidade com navegadores e ambientes de alojamento.

As melhorias foram implementadas de forma proporcional à arquitetura atual, preservando a identidade visual e os dados históricos existentes.

## Publicação e SEO

Antes da publicação:

1. Defina o domínio oficial do arquivo.
2. Configure a URL canónica e o `sitemap.xml` com URLs absolutas do domínio real.
3. Publique o `robots.txt` na raiz do domínio.
4. Adicione e valide a propriedade no Google Search Console.
5. Envie o sitemap ao Search Console.
6. Teste a página no PageSpeed Insights, Rich Results Test e W3C Validator.
7. Confirme HTTPS e configure cabeçalhos de segurança no servidor.

O domínio público não foi presumido nem inventado. Por isso, o sitemap e a URL canónica ficam pendentes da confirmação do endereço definitivo.

## Segurança e alojamento

- O endpoint PHP aceita apenas identificadores de edição no formato esperado.
- A listagem é limitada a extensões de imagem permitidas.
- Caminhos resolvidos e links simbólicos são verificados antes da leitura.
- Os links externos gerados para documentos usam `rel="noopener noreferrer"`.
- Recomenda-se manter o PHP atualizado e servir o site exclusivamente por HTTPS.
- Configure no servidor cabeçalhos CSP, HSTS, `X-Content-Type-Options` e `Referrer-Policy` de acordo com os recursos efetivamente utilizados.

## Critério histórico

O arquivo distingue informações confirmadas de dados ainda em levantamento. Não preencher lacunas históricas por suposição. Divergências entre fontes devem permanecer identificadas até serem verificadas.

Contacto do projeto: linhaenje@gmail.com
