# Guia de uso

## Como cadastrar sua rotina

1. Abra **Configurações → Rotina fixa → Novo item fixo**. Escolha o tipo, os dias da semana e a data de início. Acrescente horário (exato, um período como "manhã" ou nenhum) e categoria se quiser.
   - Um **Bloco da rotina** pode ter **afazeres**: é assim que se monta a rotina diária (ler, flashcards, Duolingo…) e a rotina de dormir.
   - **Vale em** "só nos dias presenciais" serve para a condução: em dia de home ela some sozinha.
2. Ainda em **Rotina fixa**, no cartão **Presencial e treinos**, marque os dias presenciais e os tipos de treino.
3. Abra **Hoje**. A aba **Dia** é o resumo (lista com checks, afazeres, "A fazer", "Hoje é home"); a aba **Semana** é a agenda com as horas à esquerda e os dias em cima.
   - Na **Semana**, clique em um bloco para configurar seus **Afazeres** ou escolher as **Listas dentro deste bloco**. Use **Criar lista** para cadastrar uma rotina nomeada, como Rotina de dormir, já vinculada ao bloco.
   - No **Dia**, as rotinas sem horário aparecem acima da linha do tempo. A seta ao lado de uma lista dentro de um bloco abre e fecha seus afazeres.
4. Use **Ações → Editar…** na Rotina fixa para escolher a data a partir da qual a mudança vale. Use **Tirar da rotina…** para encerrar o item a partir de hoje.
5. Em **Configurações → Categorias**, cadastre ou edite nome, cor e ícone. Arquive categorias em uso para escondê-las das novas escolhas.
6. No **Dia**, registre o que acontece só naquele dia: tarefa avulsa (num dia, num período ou sem data) e compromisso avulso. Toque em **?** nas telas para abrir as explicações.

Para carregar a rotina modelo em uma conta existente, rode dentro de `routine-back`:

```bash
npm run routine:mine -- voce@example.com
npm run routine:mine -- voce@example.com --from=2026-12-01
```

Use uma das duas formas. Sem data, a rotina começa hoje. O comando recusa contas que já têm itens fixos.

## Metas e relatórios

Abra **Relatórios**, escolha **Hoje**, **7 dias**, **1 mês** ou um intervalo em **Datas livres**. Use **Nova meta** para acompanhar água, treinos, a rotina inteira, uma categoria, um item ou um afazer. Para corrigir o histórico, abra **Revisar dias pendentes**, selecione os itens do dia e salve o resultado.

A demonstração inclui três semanas de histórico fictício, água, treinos, remarcações e metas preenchidas. As regras dos indicadores estão em [Arquitetura](ARCHITECTURE.md#metas-e-relatórios-etapa-6).

