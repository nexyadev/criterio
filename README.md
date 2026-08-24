# Critério — frontend

Base do frontend acadêmico do projeto Critério, construída com React, TypeScript, Vite, Tailwind CSS e HashRouter.

## Desenvolvimento local

1. Copie `.env.example` para `.env`.
2. Quando o backend estiver disponível, informe em `VITE_API_URL` a URL HTTPS aprovada para o teste de status.
3. Execute:

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

O build estático é gerado em `dist/`.

## GitHub Pages

O workflow define `VITE_BASE_PATH` automaticamente com o nome do repositório. No GitHub, habilite **Settings → Pages → Source → GitHub Actions** e crie a variável de repositório `VITE_API_URL` quando a URL real for aprovada.

Para simular localmente um deploy em repositório de projeto:

```bash
$env:VITE_BASE_PATH="/nome-do-repositorio/"; npm run build
```

Não armazene segredos em variáveis `VITE_*`: elas ficam visíveis no bundle público.
