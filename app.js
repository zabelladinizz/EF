import "dotenv/config";
import express from "express";
import cors from "cors";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import conexao from "./db.js";

import { tratarErro } from "./src/middlewares/tratarErro.js";
import categoriasRoutes from "./src/routes/categoriasRoutes.js";
import produtosRoutes from "./src/routes/produtosRoutes.js";
import usuariosRoutes from "./src/routes/usuariosRoutes.js";
import carrinhosRoutes from "./src/routes/carrinhosRoutes.js";
import itensCarrinhoRoutes from "./src/routes/itensCarrinhoRoutes.js";
import vendasRoutes from "./src/routes/vendasRoutes.js";
import itensVendaRoutes from "./src/routes/itensVendaRoutes.js";
import notasFiscaisRoutes from "./src/routes/notasFiscaisRoutes.js";
import autenticacaoRoutes from "./src/routes/autenticacaoRoutes.js";
import checkoutRoutes from "./src/routes/checkoutRoutes.js";

const aplicacao = express();
const PORTA = Number(process.env.PORTA || 3001);
const diretorioProjeto = dirname(fileURLToPath(import.meta.url));

aplicacao.use(cors());
aplicacao.use(express.json());
aplicacao.get("/", (requisicao, resposta) => {
    resposta.sendFile(join(diretorioProjeto, "Front-End", "index.html"));
});
aplicacao.use(express.static(join(diretorioProjeto, "Front-End")));

aplicacao.get("/api/health", (requisicao, resposta) => {
    resposta.status(200).json({ mensagem: "API EcoFashion funcionando" });
});

aplicacao.use("/auth", autenticacaoRoutes);
aplicacao.use("/checkout", checkoutRoutes);
aplicacao.use("/categorias", categoriasRoutes);
aplicacao.use("/produtos", produtosRoutes);
aplicacao.use("/usuarios", usuariosRoutes);
aplicacao.use("/carrinhos", carrinhosRoutes);
aplicacao.use("/itens-carrinho", itensCarrinhoRoutes);
aplicacao.use("/vendas", vendasRoutes);
aplicacao.use("/itens-venda", itensVendaRoutes);
aplicacao.use("/notas-fiscais", notasFiscaisRoutes);

aplicacao.use((requisicao, resposta) => {
    resposta.status(404).json({ erro: "Rota não encontrada" });
});
aplicacao.use(tratarErro);

conexao.getConnection((erro, conexaoInicial) => {
    if (erro) {
        console.error("Erro ao conectar ao banco:", erro.code, erro.message);
        process.exit(1);
    }
    conexaoInicial.release();
    console.log("Conectado ao banco de dados EcoFashion");
    aplicacao.listen(PORTA, () => {
        console.log(`Servidor iniciado em http://localhost:${PORTA}`);
    });
});