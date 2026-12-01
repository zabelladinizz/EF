import * as categoriasModel from "../models/categoriasModel.js";

export function listar(requisicao, resposta, proximo) {
    categoriasModel.listar((erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    categoriasModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Categoria não encontrada" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export function criar(requisicao, resposta, proximo) {
    categoriasModel.criar(requisicao.dados, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(201).json({
            mensagem: "Categoria cadastrada com sucesso",
            id: resultado.insertId
        });
    });
}

export function atualizar(requisicao, resposta, proximo) {
    categoriasModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Categoria não encontrada" });
        }
        categoriasModel.atualizar(requisicao.id, requisicao.dados, (erro) => {
            if (erro) return proximo(erro);
            return resposta.status(200).json({ mensagem: "Categoria atualizada com sucesso" });
        });
    });
}

export function excluir(requisicao, resposta, proximo) {
    categoriasModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Categoria não encontrada" });
        }
        return resposta.status(200).json({ mensagem: "Categoria excluída com sucesso" });
    });
}