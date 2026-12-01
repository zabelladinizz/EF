import * as notasFiscaisModel from "../models/notasFiscaisModel.js";

export function listar(requisicao, resposta, proximo) {
    notasFiscaisModel.listar((erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    notasFiscaisModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Nota fiscal não encontrada" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export function criar(requisicao, resposta, proximo) {
    notasFiscaisModel.criar(requisicao.dados, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(201).json({
            mensagem: "Nota fiscal cadastrada com sucesso",
            id: resultado.insertId
        });
    });
}

export function atualizar(requisicao, resposta, proximo) {
    notasFiscaisModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Nota fiscal não encontrada" });
        }
        notasFiscaisModel.atualizar(requisicao.id, requisicao.dados, (erro) => {
            if (erro) return proximo(erro);
            return resposta.status(200).json({ mensagem: "Nota fiscal atualizada com sucesso" });
        });
    });
}

export function excluir(requisicao, resposta, proximo) {
    notasFiscaisModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Nota fiscal não encontrada" });
        }
        return resposta.status(200).json({ mensagem: "Nota fiscal excluída com sucesso" });
    });
}
