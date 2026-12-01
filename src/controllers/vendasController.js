import * as vendasModel from "../models/vendasModel.js";

export function listar(requisicao, resposta, proximo) {
    vendasModel.listar((erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    vendasModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Venda não encontrada" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export function criar(requisicao, resposta, proximo) {
    vendasModel.criar(requisicao.dados, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(201).json({
            mensagem: "Venda cadastrada com sucesso",
            id: resultado.insertId
        });
    });
}

export function atualizar(requisicao, resposta, proximo) {
    vendasModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Venda não encontrada" });
        }
        vendasModel.atualizar(requisicao.id, requisicao.dados, (erro) => {
            if (erro) return proximo(erro);
            return resposta.status(200).json({ mensagem: "Venda atualizada com sucesso" });
        });
    });
}

export function excluir(requisicao, resposta, proximo) {
    vendasModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Venda não encontrada" });
        }
        return resposta.status(200).json({ mensagem: "Venda excluída com sucesso" });
    });
}
