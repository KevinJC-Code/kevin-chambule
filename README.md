# Portfólio — Kevin Chambule

Portfólio pessoal criado com React, TypeScript e Vite.

Coloca o ficheiro PDF do CV em `public/cv.pdf` para activar as ligações de descarregamento na página.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Estrutura

- `src/components/` contém as secções e os elementos da interface.
- `src/data/` contém os dados de competências, percurso, projectos e certificações.
- `src/App.tsx` compõe a página e gere o tema claro/escuro.
- `src/App.css` contém os estilos dos componentes e os breakpoints responsivos.
- `src/index.css` define os estilos globais e as variáveis de tema.
- `src/assets/` contém os recursos estáticos. `text.html` é o esqueleto de referência.

Para validar a aplicação, executa `npm run build` e `npm run lint`.
