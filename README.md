# ModernBlog

Blog de design e desenvolvimento com artigos, categorias e alternância de tema.

## Como explorar

Navegue pela grade, abra a listagem de artigos e confira as categorias. Compare a leitura dos cartões nos temas claro e escuro.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/BlogGrid.tsx`](src/components/BlogGrid.tsx)
- [Dependências e comandos](package.json)

Acompanhe mudanças na grade pelas páginas Artigos e Categorias. Restrinja o acesso ao painel antes de conectar um CMS de produção.

## Validação e publicação

Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
