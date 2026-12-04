# nuCorre · controle de rotina

[![CI](https://github.com/bycauazin/routine-app/actions/workflows/ci.yml/badge.svg)](https://github.com/bycauazin/routine-app/actions/workflows/ci.yml)

[![nuCorre: controle de rotina](https://nucorre.bycauazin.com.br/og-image.png)](https://nucorre.bycauazin.com.br)

**[Abrir o app](https://nucorre.bycauazin.com.br)** (tem conta de demonstração, sem cadastro)

Minha semana vivia numa planilha. Planejar era fácil; o difícil era saber, no meio do dia, o que vinha agora. O
nuCorre resolve isso: cada dia vira uma lista em ordem de horário, com um check para cada coisa, hábitos com
sequência, água, metas e relatórios. Dá para instalar no celular e mandar "fiz o treino" pelo Telegram.

## Decisões técnicas

- **O dia nasce das regras da semana.** Na primeira vez que alguém abre um dia, ele é montado a partir da rotina
  fixa (dias, horários, presencial ou home); abrir de novo não duplica nada, e mudar uma regra vale a partir da data
  escolhida, sem reescrever o passado.
- **Isolamento no banco.** As chaves estrangeiras são compostas `(id, user_id)`, então um registro nunca aponta para
  dado de outra pessoa, e um id de outra pessoa responde 404.
- **PWA sem vazar dados.** Instala no celular, mas nada da API vai para o cache do aparelho.
- **Bot do Telegram com IA sob controle.** As mensagens são lidas por regras; a IA só entra no que as regras não
  entendem, com limite por pessoa, e o bot manda um resumo da manhã.
- **Segurança de conta.** Verificação em duas etapas, aparelhos conectados, limite de requisições, proteção CSRF,
  exportar e excluir a conta.

## Stack e testes

React 19, Vite e Tailwind no front; Node.js 24, Express 5, Prisma e PostgreSQL na API. Publicado na Vercel, com o
banco no Neon.

Cerca de 130 testes na API (Vitest + Supertest, unitários e de integração com banco real) e 34 no front. Rodam a
cada push no GitHub Actions.

## Estrutura

```
routine-app/
├── routine-back/    API (Node.js, Express, Prisma, PostgreSQL)
├── routine-front/   Interface (React, Vite, Tailwind)
├── api/             a API como função da Vercel
└── docs/            arquitetura, como rodar, como publicar e guia de uso
```

O app se chamava Routine: pastas, banco e código ainda usam esse nome.

- [Arquitetura e regras de negócio](docs/ARCHITECTURE.md)
- [Como rodar no computador e os testes](docs/DESENVOLVIMENTO.md)
- [Como publicar (Vercel + Neon)](docs/DEPLOY.md)
- [Guia de uso](docs/GUIA-DE-USO.md)

## Como foi feito

Mesma base do [Cacau](https://github.com/bycauazin/finance-app), feito com a ajuda de agentes de IA (Claude Code e
Codex): eu decido o que construir, as regras e a arquitetura, reviso e testo o que eles escrevem. As pastas
`.agents/`, `AGENTS.md` e `CLAUDE.md` são a memória que os dois compartilham.
