import { randomBytes } from "node:crypto";
import conexao from "../../db.js";

function obterConexao() {
    return new Promise((resolver, rejeitar) => {
        conexao.getConnection((erro, conexaoTransacao) => {
            if (erro) return rejeitar(erro);
            return resolver(conexaoTransacao);
        });
    });
}

function executar(conexaoTransacao, sql, valores = []) {
    return new Promise((resolver, rejeitar) => {
        conexaoTransacao.query(sql, valores, (erro, resultado) => {
            if (erro) return rejeitar(erro);
            return resolver(resultado);
        });
    });
}

function iniciarTransacao(conexaoTransacao) {
    return new Promise((resolver, rejeitar) => {
        conexaoTransacao.beginTransaction(erro => erro ? rejeitar(erro) : resolver());
    });
}

function confirmarTransacao(conexaoTransacao) {
    return new Promise((resolver, rejeitar) => {
        conexaoTransacao.commit(erro => erro ? rejeitar(erro) : resolver());
    });
}

function cancelarTransacao(conexaoTransacao) {
    return new Promise((resolver, rejeitar) => {
        conexaoTransacao.rollback(erro => erro ? rejeitar(erro) : resolver());
    });
}

function erroFinalizacaoCompra(mensagem, codigoStatus) {
    const erro = new Error(mensagem);
    erro.codigoStatus = codigoStatus;
    return erro;
}

export async function finalizarCompra(idUsuario, itens) {
    const conexaoTransacao = await obterConexao();
    let transacaoIniciada = false;
    let conexaoDestruida = false;

    try {
        await iniciarTransacao(conexaoTransacao);
        transacaoIniciada = true;

        const idsProduto = itens.map(item => item.id_produto);
        const produtos = await executar(
            conexaoTransacao,
            "SELECT id_produto, nome, preco, estoque FROM produto WHERE id_produto IN (?) ORDER BY id_produto FOR UPDATE",
            [idsProduto]
        );
        if (produtos.length !== itens.length) {
            throw erroFinalizacaoCompra("Um ou mais produtos não existem mais no catálogo.", 409);
        }

        const produtosPorId = new Map(produtos.map(produto => [Number(produto.id_produto), produto]));
        let totalCentavos = 0;
        const itensDaVenda = itens.map(item => {
            const produto = produtosPorId.get(item.id_produto);
            if (Number(produto.estoque) < item.quantidade) {
                throw erroFinalizacaoCompra(`Estoque insuficiente para ${produto.nome}. Atualize a quantidade no carrinho.`, 409);
            }

            const precoCentavos = Math.round(Number(produto.preco) * 100);
            totalCentavos += precoCentavos * item.quantidade;
            return { ...item, produto, precoCentavos };
        });
        if (!Number.isSafeInteger(totalCentavos) || totalCentavos > 9999999999) {
            throw erroFinalizacaoCompra("O valor total da compra excede o limite permitido.", 400);
        }

        const carrinhos = await executar(
            conexaoTransacao,
            "SELECT id_carrinho FROM carrinho WHERE id_usuario = ? ORDER BY id_carrinho DESC LIMIT 1 FOR UPDATE",
            [idUsuario]
        );
        let idCarrinho;
        if (carrinhos.length) {
            idCarrinho = Number(carrinhos[0].id_carrinho);
        } else {
            const carrinho = await executar(
                conexaoTransacao,
                "INSERT INTO carrinho (id_usuario) VALUES (?)",
                [idUsuario]
            );
            idCarrinho = carrinho.insertId;
        }

        await executar(conexaoTransacao, "DELETE FROM item_carrinho WHERE id_carrinho = ?", [idCarrinho]);
        for (const item of itensDaVenda) {
            await executar(
                conexaoTransacao,
                "INSERT INTO item_carrinho (id_carrinho, id_produto, quantidade) VALUES (?, ?, ?)",
                [idCarrinho, item.id_produto, item.quantidade]
            );
        }

        const valorTotal = totalCentavos / 100;
        const venda = await executar(
            conexaoTransacao,
            "INSERT INTO venda (id_usuario, status_venda, valor_total) VALUES (?, ?, ?)",
            [idUsuario, "DEMONSTRATIVA", valorTotal]
        );
        for (const item of itensDaVenda) {
            await executar(
                conexaoTransacao,
                "INSERT INTO item_venda (id_venda, id_produto, quantidade, preco_unitario) VALUES (?, ?, ?, ?)",
                [venda.insertId, item.id_produto, item.quantidade, item.precoCentavos / 100]
            );
            const resultadoEstoque = await executar(
                conexaoTransacao,
                "UPDATE produto SET estoque = estoque - ? WHERE id_produto = ? AND estoque >= ?",
                [item.quantidade, item.id_produto, item.quantidade]
            );
            if (resultadoEstoque.affectedRows !== 1) {
                throw erroFinalizacaoCompra(`Estoque insuficiente para ${item.produto.nome}. Atualize a quantidade no carrinho.`, 409);
            }
        }

        const numeroNota = `DEMO-NF-${venda.insertId}`;
        const chaveDemonstrativa = `DEMO-${randomBytes(20).toString("hex").slice(0, 39)}`;
        await executar(
            conexaoTransacao,
            "INSERT INTO nota_fiscal (id_venda, id_usuario, numero_nota, chave_acesso, valor_total) VALUES (?, ?, ?, ?, ?)",
            [venda.insertId, idUsuario, numeroNota, chaveDemonstrativa, valorTotal]
        );
        await executar(conexaoTransacao, "DELETE FROM item_carrinho WHERE id_carrinho = ?", [idCarrinho]);

        await confirmarTransacao(conexaoTransacao);
        transacaoIniciada = false;
        return {
            id_venda: venda.insertId,
            valor_total: valorTotal,
            status_venda: "DEMONSTRATIVA",
            numero_nota: numeroNota
        };
    } catch (erro) {
        if (transacaoIniciada) {
            try {
                await cancelarTransacao(conexaoTransacao);
            } catch (erroRollback) {
                console.error("Não foi possível desfazer a transação do checkout.", erroRollback);
                conexaoTransacao.destroy();
                conexaoDestruida = true;
            }
        }
        throw erro;
    } finally {
        if (!conexaoDestruida) conexaoTransacao.release();
    }
}
