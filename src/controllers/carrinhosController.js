import * as carrinhosModel from "../models/carrinhosModel.js";

export function listar(requisicao, resposta, proximo) {
    carrinhosModel.listar((erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    carrinhosModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Carrinho não encontrado" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export function criar(requisicao, resposta, proximo) {
    carrinhosModel.criar(requisicao.dados, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(201).json({
            mensagem: "Carrinho cadastrado com sucesso",
            id: resultado.insertId
        });
    });
}

export function atualizar(requisicao, resposta, proximo) {
    carrinhosModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Carrinho não encontrado" });
        }
        carrinhosModel.atualizar(requisicao.id, requisicao.dados, (erro) => {
            if (erro) return proximo(erro);
            return resposta.status(200).json({ mensagem: "Carrinho atualizado com sucesso" });
        });
    });
}

export function excluir(requisicao, resposta, proximo) {
    carrinhosModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Carrinho não encontrado" });
        }
        return resposta.status(200).json({ mensagem: "Carrinho excluído com sucesso" });
    });
}
