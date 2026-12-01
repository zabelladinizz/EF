# EcoFashion API

API REST em Node.js, Express e MySQL.

Para uma explicação das pastas, dos arquivos e dos fluxos do sistema, consulte o [Guia do código](./GUIA_DO_CODIGO.md).

## Funcionalidades

A loja oferece um carrossel de campanhas na página inicial, vitrine de produtos carregada pela API, busca e filtro por categoria, detalhes das peças, sacola salva no navegador, cadastro/login e checkout demonstrativo autenticado. O checkout recalcula preços e valida estoque no servidor; não há cobrança nem emissão fiscal válida. Os cupons e descontos escritos nas imagens do carrossel são peças gráficas e não são aplicados pelo checkout.

## Executar localmente

1. No MySQL/MariaDB, crie o banco e um usuário de aplicação. Use uma senha própria e coloque a mesma senha no `.env`:

```sql
CREATE DATABASE ecofashion CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'ecofashion_app'@'localhost' IDENTIFIED BY 'defina-uma-senha';
GRANT SELECT, INSERT, UPDATE, DELETE ON ecofashion.* TO 'ecofashion_app'@'localhost';
```

2. No Prompt de Comando, crie as tabelas e carregue produtos demonstrativos:

```bash
mysql -u root -p ecofashion < database/schema.sql
mysql -u root -p ecofashion < database/seed.sql
```

3. Copie `.env.example` para `.env` e ajuste as credenciais do banco. Não use o usuário `root` na aplicação.
4. Instale e inicie o servidor:

```bash
npm install
npm start
```

Use `npm run dev` durante o desenvolvimento. Abra `http://localhost:3001` para acessar a loja; as páginas `index.html`, `login.html` e `cadastro.html` são servidas pelo Express nessa mesma porta. Não abra os arquivos HTML diretamente com `file://`, pois a vitrine depende da API servida pelo Express. O endpoint `GET /api/health` verifica se a API está no ar.

Se o projeto já tiver catálogo cadastrado, execute somente `schema.sql` quando as tabelas ainda não existirem; `seed.sql` é opcional e adiciona itens demonstrativos.

## Conta EcoFashion

A loja permite criar uma conta e entrar com e-mail e senha. O cadastro exige nome, e-mail, senha, CPF e endereço. As senhas são armazenadas com hash scrypt, e a sessão usa um cookie `HttpOnly` com validade de sete dias. As sessões ficam em memória e são encerradas quando o servidor reinicia.

| Ação | Caminho |
|---|---|
| Criar conta | `POST /auth/cadastro` |
| Entrar | `POST /auth/login` |
| Consultar conta atual | `GET /auth/me` |
| Sair | `POST /auth/logout` |

O carrinho continua salvo localmente neste navegador e permite aumentar ou diminuir a quantidade de cada peça. O checkout exige uma sessão autenticada e, em uma transação, registra os itens em `carrinho`/`item_carrinho`, cria a venda e seus itens, atualiza o estoque, gera um registro demonstrativo em `nota_fiscal` e limpa os itens do carrinho. A compra não cobra, não processa pagamentos e não emite documento fiscal válido. O registro usa identificadores com prefixo `DEMO` para deixar claro que não tem validade fiscal. Pagamentos e inscrições de newsletter ainda não estão disponíveis.

## Endpoints

Todas as coleções abaixo aceitam `GET` para listar e `POST` para criar. Cada recurso também aceita `GET /:id`, `PUT /:id` e `DELETE /:id`.

| Recurso | Caminho |
|---|---|
| Categorias | `/categorias` |
| Produtos | `/produtos` |
| Usuários | `/usuarios` |
| Carrinhos | `/carrinhos` |
| Itens do carrinho | `/itens-carrinho` |
| Vendas | `/vendas` |
| Itens da venda | `/itens-venda` |
| Notas fiscais | `/notas-fiscais` |
| Concluir compra demonstrativa | `POST /checkout` |

Os corpos de criação e atualização usam JSON com os nomes de campos definidos nas tabelas SQL. Campos de chave primária e timestamps automáticos são gerados pelo banco. `imagem_url` e `status_venda` são opcionais. As operações de vendas são CRUDs independentes; não realizam checkout, cálculo automático de total ou baixa de estoque.

O corpo de `POST /checkout` é `{ "itens": [{ "id_produto": 1, "quantidade": 2 }] }`. O usuário deve estar autenticado. O servidor consulta os preços e o estoque atuais, recalcula o total e processa a compra atomicamente; se um produto não existir ou não houver estoque suficiente, nenhuma venda é registrada. As tabelas envolvidas precisam usar um mecanismo transacional, como InnoDB. O documento gerado é apenas demonstrativo, não substitui uma NF-e e não deve ser usado para fins fiscais.

As rotas `/usuarios` exigem uma sessão autenticada e permitem consultar ou alterar apenas os dados da própria conta. Para criar uma conta, use `POST /auth/cadastro`.
