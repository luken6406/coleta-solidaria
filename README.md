# Coleta Solidária

Frontend do trabalho final de Desenvolvimento de Plataformas Web.
Feito com React, Vite, Tailwind e React Router.

## Como rodar

```bash
npm install
npm run dev
```

Abre em http://localhost:5173.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — gera a versão de produção
- `npm run lint` — checa o código

## Telas

| Rota | Tela |
| --- | --- |
| `/` | Login |
| `/cadastro` | Cadastro |
| `/morador` | Minhas coletas |
| `/morador/nova` | Agendar coleta |
| `/catador` | Coletas disponíveis |
| `/ranking` | Ranking |
| `/guia` | Guia de separação |

## Arquivos

```
src/App.jsx                 rotas
src/components/Layout.jsx   menu do topo
src/pages/                  uma tela por arquivo
src/index.css               importa o Tailwind
```

As telas ainda usam listas vazias, porque o backend ainda não está pronto.
