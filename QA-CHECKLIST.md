# Verificação de qualidade — ENJE

## Antes de cada publicação

- [ ] Abrir a página em Chrome, Firefox, Edge e Safari.
- [ ] Testar menu, pesquisa, filtro por ano, linha do tempo e galerias.
- [ ] Navegar sem rato, usando apenas teclado.
- [ ] Verificar foco visível, leitura por leitor de ecrã e zoom a 200%.
- [ ] Testar em telemóvel, tablet e desktop.
- [ ] Confirmar imagens, documentos, links e endereços de e-mail.
- [ ] Validar HTML e CSS.
- [ ] Executar teste de desempenho e Core Web Vitals.
- [ ] Verificar ausência de erros na consola e pedidos de rede falhados.
- [ ] Confirmar HTTPS, cabeçalhos de segurança e permissões do servidor.
- [ ] Atualizar sitemap quando houver domínio e novas páginas públicas.
- [ ] Confirmar que os dados históricos continuam fiéis às fontes.

## Testes locais

```bash
node --check script.js
php -l gallery.php
```

O site utiliza conteúdo histórico em JavaScript para construir a linha do tempo e os cartões. Para maximizar a indexação de cada edição como página independente, recomenda-se numa próxima etapa criar páginas HTML estáticas por edição ou pré-renderizar esse conteúdo.
