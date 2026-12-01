import * as itensVendaModel from "../models/itensVendaModel.js";

export function listar(requisicao, resposta, proximo) {
    itensVendaModel.listar((erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    itensVendaModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Item da venda não encontrado" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export function criar(requisicao, resposta, proximo) {
    itensVendaModel.criar(requisicao.dados, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(201).json({
            mensagem: "Item da venda cadastrado com sucesso",
            id: resultado.insertId
        });
    });
}

export function atualizar(requisicao, resposta, proximo) {
    itensVendaModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Item da venda não encontrado" });
        }
        itensVendaModel.atualizar(requisicao.id, requisicao.dados, (erro) => {
            if (erro) return proximo(erro);
            return resposta.status(200).json({ mensagem: "Item da venda atualizado com sucesso" });
        });
    });
}

export function excluir(requisicao, resposta, proximo) {
    itensVendaModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Item da venda não encontrado" });
        }
        return resposta.status(200).json({ mensagem: "Item da venda excluído com sucesso" });
    });
}
