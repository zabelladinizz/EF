# Guia do código EcoFashion

Este documento explica como as partes do projeto se organizam e conversam. Ele foi escrito para ajudar a localizar cada responsabilidade sem precisar ler todos os arquivos de uma vez.

## 1. Visão geral

O projeto tem três partes principais:

1. **Front-end**: páginas HTML, estilos CSS e JavaScript executados no navegador.
2. **API**: servidor Node.js com Express. Ele entrega os arquivos do site, recebe solicitações do navegador e aplica as regras da loja.
3. **Banco de dados**: MySQL/MariaDB, que guarda categorias, produtos, contas, carrinhos e compras demonstrativas.

O caminho comum de uma solicitação é:

```text
Navegador → rota Express → validação e autenticação → controller → model → MySQL
Navegador ← resposta JSON ou página ← Express
```

Uma **rota** reconhece o endereço e o método HTTP; um **middleware** verifica a solicitação antes de continuar; um **controller** define a resposta; um **model** consulta ou altera o banco.

### Convenção de identificadores

Variáveis JavaScript, parâmetros, funções, aliases de imports, propriedades personalizadas de CSS e identificadores próprios do HTML (classes, IDs e atributos `data-*`) usam nomes em português quando há um equivalente claro. Nomes que fazem parte de contratos permanecem como estão: campos e chaves JSON, colunas SQL, rotas, atributos padronizados como `aria-*`, configurações de ambiente como `DB_HOST` e os nomes de pacotes e APIs do Node.js e do navegador.

## 2. Como iniciar e configurar

Na pasta do projeto:

```bash
npm install
npm start
```

Durante o desenvolvimento, `npm run dev` inicia o servidor com Nodemon, que o reinicia ao detectar alterações nos arquivos. O endereço padrão é `http://localhost:3001`. As páginas inicial, de login e de cadastro são servidas pelo mesmo Express e usam a mesma porta da API. Se essa porta estiver ocupada, defina `PORTA` no ambiente antes de iniciar.

O arquivo `.env.example` mostra os nomes das configurações necessárias. A cópia local `.env` contém valores privados e **não deve ser compartilhada nem incluída em documentação**:

- `PORTA`: porta HTTP do servidor.
- `DB_HOST`, `DB_USER`, `DB_PASSWORD` e `DB_NAME`: conexão com MySQL/MariaDB.

O servidor só começa a atender solicitações depois de conseguir uma conexão com o banco.

## 3. Estrutura dos arquivos

### Arquivos da raiz

| Arquivo | Responsabilidade |
|---|---|
| `app.js` | Cria o Express, configura JSON e arquivos estáticos, registra as rotas, trata endereços não encontrados e inicia o servidor após conectar ao banco. `GET /` abre a página inicial e `GET /api/health` verifica se a API está disponível. |
| `db.js` | Cria e exporta o pool de conexões MySQL usando as variáveis do ambiente. O pool reutiliza conexões em vez de abrir uma nova para cada consulta. |
| `package.json` | Identifica o projeto, declara dependências e define os comandos `start`, `dev` e `test`. |
| `package-lock.json` | Registra as versões exatas instaladas das dependências para tornar instalações reproduzíveis. |
| `.env.example` | Modelo dos nomes das configurações locais; não contém as credenciais de produção. |
| `.env` | Configuração privada desta instalação. Não publique seu conteúdo. |
| `README.md` | Instruções resumidas para configurar e executar a aplicação e informações sobre a API. |
| `GUIA_DO_CODIGO.md` | Este documento, com uma explicação mais detalhada das partes do sistema. |

### Front-end: pasta `Front-End/`

| Arquivo ou pasta | Responsabilidade |
|---|---|
| `index.html` | Estrutura da loja: cabeçalho, painel principal, carrossel, catálogo, conteúdo institucional, newsletter, rodapé e janelas de produto e sacola. |
| `style.css` | Aparência e layout da loja: cores, tipografia, cartões, painel, carrossel, diálogos e ajustes para diferentes larguras de tela. |
| `store.js` | Comportamentos da loja: carrossel, catálogo, pesquisa, filtro, detalhes do produto, sacola local, checkout e estado da conta. |
| `login.html` | Formulário de entrada na conta; envia os dados para `/auth/login`. |
| `cadastro.html` | Formulário de criação de conta; envia os dados para `/auth/cadastro`. |
| `auth.css` | Estilos compartilhados pelas páginas de entrada e cadastro. |
| `auth.js` | Envia os formulários de conta, apresenta mensagens, verifica a sessão atual e permite sair. |
| `image.png` | Ícone da aba do navegador. |
| `images/hero-model.png` | Recorte transparente da modelo mostrado no painel inicial. |
| `images/carousel/` | Imagens usadas nas campanhas do carrossel. |

#### Seções da página inicial

`index.html` organiza o conteúdo na ordem em que aparece:

1. **Cabeçalho**: navegação, marca, sacola e acesso à conta.
2. **Painel principal**: slogan, botões de compra e a imagem da modelo. A imagem fica atrás do texto e sua entrada lateral é definida no CSS.
3. **Carrossel de campanhas**: imagens, botões anterior/próxima, indicadores e pausa.
4. **Coleção**: campo de busca, filtro de categoria e espaço onde o JavaScript monta os produtos.
5. **A casa, Upcycling e Ateliê**: conteúdo institucional sobre a marca e seu processo.
6. **Newsletter**: formulário visual. Nesta versão, a inscrição apenas informa que o recurso ainda não está disponível.
7. **Rodapé**: marca e links de navegação.
8. **Diálogos**: janelas para detalhes de um produto e conteúdo da sacola.

No painel, `hero-model.png` é uma imagem decorativa: seu texto alternativo é vazio e ela fica fora da ordem de leitura assistiva. O texto do slogan permanece acima da imagem visualmente.

#### O que o `store.js` faz

- **Carrossel**: alterna as campanhas, sincroniza os indicadores e permite pausar. A rotação automática para quando o carrossel está sob o cursor, recebe foco, a aba fica oculta ou o usuário prefere movimento reduzido.
- **Entrada da conta**: consulta `/auth/me` e atualiza os controles do cabeçalho quando há uma sessão.
- **Catálogo**: busca `/produtos` e `/categorias`, monta os cartões e atualiza pesquisa e filtro no navegador.
- **Imagens do catálogo**: carrega a URL de cada produto; se a imagem falhar, mostra um substituto.
- **Detalhes**: preenche e abre a janela de informações do produto selecionado.
- **Sacola**: adiciona, remove e altera quantidades, atualiza o contador e salva os dados no `localStorage` do navegador. A chave usada é `ecofashion-sacola`.
- **Checkout**: envia somente IDs e quantidades para `/checkout`. O servidor consulta novamente preço e estoque; os valores salvos no navegador não são considerados confiáveis para concluir a compra.
- **Newsletter**: impede o envio real e apresenta uma mensagem explicando que a integração ainda não existe.
- **Menu móvel**: abre e fecha os links de navegação em telas estreitas.

### API: pasta `src/`

O código do servidor é separado por função:

| Pasta | Responsabilidade |
|---|---|
| `routes/` | Mapeia caminhos HTTP para middlewares e controllers. |
| `middlewares/` | Valida dados, exige sessão e trata erros antes ou depois dos controllers. |
| `controllers/` | Coordena a operação solicitada e monta a resposta HTTP. |
| `models/` | Executa as consultas e alterações no banco de dados. |
| `utils/` | Reúne funções reaproveitadas, como validação, hash de senha e sessão. |

#### Controllers e models

Os pares de controller e model têm responsabilidades correspondentes:

| Recurso | Controller | Model | O que representa |
|---|---|---|---|
| Categorias | `categoriasController.js` | `categoriasModel.js` | Grupos usados para organizar produtos. |
| Produtos | `produtosController.js` | `produtosModel.js` | Peças, preço, estoque, tamanho, material e categoria. |
| Usuários | `usuariosController.js` | `usuariosModel.js` | Contas e dados de perfil. |
| Carrinhos | `carrinhosController.js` | `carrinhosModel.js` | Carrinhos associados a usuários no banco. |
| Itens do carrinho | `itensCarrinhoController.js` | `itensCarrinhoModel.js` | Produtos e quantidades dentro de um carrinho do banco. |
| Vendas | `vendasController.js` | `vendasModel.js` | Registros e totais de vendas. |
| Itens da venda | `itensVendaController.js` | `itensVendaModel.js` | Produtos, quantidades e preços registrados em uma venda. |
| Notas fiscais | `notasFiscaisController.js` | `notasFiscaisModel.js` | Registro demonstrativo vinculado a uma venda; não é documento fiscal válido. |

Nos recursos CRUD, os controllers normalmente oferecem listagem, busca por ID, criação, atualização e exclusão. Os models fazem as operações SQL correspondentes. O checkout é especial: `checkoutController.js` coordena a resposta, e `checkoutModel.js` executa a compra numa transação.

#### Rotas da API

Com exceção de autenticação e checkout, os recursos abaixo seguem o padrão CRUD:

| Prefixo | Uso |
|---|---|
| `/categorias` | Categorias de produtos. |
| `/produtos` | Catálogo de peças. |
| `/usuarios` | Contas; exige autenticação. |
| `/carrinhos` | Carrinhos armazenados no banco. |
| `/itens-carrinho` | Linhas de produtos e quantidades de um carrinho no banco. |
| `/vendas` | Registros de vendas. |
| `/itens-venda` | Linhas de produtos de uma venda. |
| `/notas-fiscais` | Registros demonstrativos relacionados às vendas. |

O padrão CRUD usa `GET /recurso` para listar, `GET /recurso/:id` para consultar, `POST /recurso` para criar, `PUT /recurso/:id` para atualizar e `DELETE /recurso/:id` para excluir. A validação de cada recurso limita os dados aceitos. As rotas de `/usuarios` exigem uma sessão; operações direcionadas a um ID também verificam que o ID pertence à conta autenticada.

Rotas adicionais:

| Método e caminho | Finalidade |
|---|---|
| `GET /api/health` | Confirma que a API está respondendo. |
| `POST /auth/cadastro` | Valida e cria uma conta. |
| `POST /auth/login` | Verifica e-mail e senha e inicia uma sessão. |
| `GET /auth/me` | Retorna os dados públicos da sessão atual. |
| `POST /auth/logout` | Encerra a sessão e remove o cookie. |
| `POST /checkout` | Finaliza uma compra demonstrativa; exige sessão e dados válidos. |

### Middlewares e utilitários

- `validarId.js`: verifica se o parâmetro `:id` é um inteiro positivo.
- `validarCategoria.js`, `validarProdutos.js`, `validarUsuarios.js`, `validarCarrinho.js`, `validarItemCarrinho.js`, `validarVenda.js`, `validarItemVenda.js` e `validarNotaFiscal.js`: verificam os campos dos respectivos recursos antes de salvar.
- `validarAutenticacao.js`: valida os dados de cadastro e de entrada.
- `validarCheckout.js`: exige entre 1 e 50 itens únicos, com IDs e quantidades inteiros positivos.
- `exigirAutenticacao.js`: procura uma sessão válida; `exigirProprioUsuario.js` impede acesso ao ID de outro usuário.
- `tratarErro.js`: converte erros conhecidos do Express/MySQL em respostas HTTP compreensíveis, por exemplo JSON inválido, registro duplicado ou relacionamento inexistente.
- `utils/validacoes.js`: funções compartilhadas para textos, inteiros e preços.
- `utils/senhas.js`: cria e verifica hashes de senha com scrypt; senhas não devem ser armazenadas em texto simples.
- `utils/sessoes.js`: cria tokens aleatórios, consulta sessões e define ou remove o cookie HTTP-only.

As sessões são mantidas em memória e expiram após sete dias. Por isso, reiniciar o processo do servidor encerra as sessões ativas.

## 4. Banco de dados

`database/schema.sql` cria as tabelas necessárias. Todas usam InnoDB, que permite transações no checkout.

| Tabela | Dados principais |
|---|---|
| `categoria` | Nome e descrição de cada categoria. |
| `produto` | Descrição da peça, preço, estoque, tamanho, material sustentável, imagem, técnica de upcycling e categoria. |
| `usuario` | Nome, e-mail, senha protegida, CPF, endereço e data de cadastro. |
| `carrinho` | Relação entre um usuário e um carrinho armazenado no banco. |
| `item_carrinho` | Produto e quantidade associados a um carrinho. |
| `venda` | Usuário, situação, valor total e data da venda. |
| `item_venda` | Itens e preços unitários registrados na venda. |
| `nota_fiscal` | Dados demonstrativos associados à venda e ao usuário. Não representa emissão fiscal real. |

As chaves estrangeiras conectam os registros relacionados; restrições únicas impedem, por exemplo, dois usuários com o mesmo e-mail e a repetição do mesmo produto dentro do mesmo carrinho.

`database/seed.sql` insere categorias e alguns produtos de demonstração. Ele pode ser executado novamente sem duplicar os produtos de exemplo.

## 5. Como funciona o checkout

1. A página verifica que há itens na sacola e envia `id_produto` e `quantidade`.
2. `checkoutRoutes.js` exige sessão e chama `validarCheckout.js`.
3. `checkoutController.js` chama `finalizarCompra` no model do checkout.
4. `checkoutModel.js` abre uma transação e bloqueia os registros dos produtos enquanto confere estoque e preço atuais.
5. Calcula o total no servidor, registra a venda e seus itens e diminui o estoque.
6. Cria um registro explicitamente marcado como demonstrativo, limpa os itens do carrinho do banco e confirma a transação.
7. Se alguma etapa falha, tenta desfazer a transação para não deixar venda parcial.
8. O navegador limpa a sacola local apenas quando recebe sucesso.

Este fluxo **não realiza cobrança, não processa pagamentos e não emite nota fiscal válida**. O carrinho persistido pelo navegador (`localStorage`) é diferente das tabelas `carrinho` e `item_carrinho`, que são atualizadas durante o checkout.

## 6. Testes

`test/validarCheckout.test.js` verifica a validação do checkout: aceita itens corretos e rejeita lista vazia, produto duplicado e quantidade inválida.

Para executar todos os testes:

```bash
npm test
```

O script usa o executor de testes embutido no Node.js, sem precisar instalar uma biblioteca de testes adicional.

## 7. Observações sobre recursos ainda não integrados

- A newsletter é apenas visual e informa que a inscrição não está disponível.
- Descontos e cupons impressos nas imagens do carrossel são elementos gráficos; o checkout não os aplica.
- O checkout é demonstrativo e não substitui um fluxo de pagamento ou emissão fiscal de produção.
- O catálogo precisa da API e do banco funcionando; abrir o HTML diretamente por `file://` não inicia esses serviços.
