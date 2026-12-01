import * as itensCarrinhoModel from "../models/itensCarrinhoModel.js";

export function listar(requisicao, resposta, proximo) {
    itensCarrinhoModel.listar((erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    itensCarrinhoModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Item do carrinho não encontrado" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export function criar(requisicao, resposta, proximo) {
    itensCarrinhoModel.criar(requisicao.dados, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(201).json({
            mensagem: "Item do carrinho cadastrado com sucesso",
            id: resultado.insertId
        });
    });
}

export function atualizar(requisicao, resposta, proximo) {
    itensCarrinhoModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Item do carrinho não encontrado" });
        }
        itensCarrinhoModel.atualizar(requisicao.id, requisicao.dados, (erro) => {
            if (erro) return proximo(erro);
            return resposta.status(200).json({ mensagem: "Item do carrinho atualizado com sucesso" });
        });
    });
}

export function excluir(requisicao, resposta, proximo) {
    itensCarrinhoModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Item do carrinho não encontrado" });
        }
        return resposta.status(200).json({ mensagem: "Item do carrinho excluído com sucesso" });
    });
}
