# Desenvolvimento

Como rodar o nuCorre no seu computador. Para publicar, veja [DEPLOY.md](DEPLOY.md); para usar o app, o [guia de uso](GUIA-DE-USO.md).

## Requisitos

- Node.js 24+
- PostgreSQL 15+ (testado no 18)

## Como rodar (desenvolvimento)

### 1. Banco de dados

Crie um usuário próprio do app e os bancos de dev e de testes. Rode como superusuário (`postgres`) e troque a senha:

```sql
CREATE ROLE routine LOGIN PASSWORD 'troque-esta-senha' CREATEDB;
CREATE DATABASE routine OWNER routine ENCODING 'UTF8';
CREATE DATABASE routine_test OWNER routine ENCODING 'UTF8';
```

### 2. API

```bash
cd routine-back
cp .env.example .env        # preencha DATABASE_URL, TEST_DATABASE_URL e AUTH_SECRET (veja abaixo)
npm install
npm run db:deploy           # aplica as migrations
npm run user:create         # cria o primeiro usuário (admin), de forma interativa
npm run dev                 # http://localhost:3334
```

**AUTH_SECRET** é o segredo do servidor: entra no hash de cada senha e assina os tokens de sessão e
dos links por e-mail. Gere um seu (um para desenvolvimento, outro para produção) e cole no `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Não troque depois que houver contas: as senhas deixam de funcionar. Em desenvolvimento
(`MAIL_PROVIDER="console"`), os e-mails de confirmação e de nova senha aparecem no terminal do back,
com o link para abrir.

### 3. Interface

```bash
cd routine-front
npm install
npm run dev                 # http://localhost:5174
```

Abra http://localhost:5174 e escolha **Entrar** com o usuário criado ou **Ver demonstração** para explorar uma conta fictícia. As portas são diferentes das do Cacau
(5173/3333), então os dois podem rodar ao mesmo tempo.

## Testes

```bash
cd routine-back
npm run test:unit           # regras de datas, rotina e relatórios
npm run test:integration    # API + banco routine_test (isolamento, auth, CSRF…)

cd routine-front
npm test
```

Os mesmos testes rodam no GitHub Actions a cada push ([.github/workflows/ci.yml](../.github/workflows/ci.yml)), com um PostgreSQL descartável.
