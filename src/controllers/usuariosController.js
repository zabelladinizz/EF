import * as usuariosModel from "../models/usuariosModel.js";
import { criarHashSenha } from "../utils/senhas.js";

export function listar(requisicao, resposta, proximo) {
    usuariosModel.buscarPorId(requisicao.sessao.idUsuario, (erro, resultado) => {
        if (erro) return proximo(erro);
        return resposta.status(200).json(resultado);
    });
}

export function buscarPorId(requisicao, resposta, proximo) {
    usuariosModel.buscarPorId(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.length === 0) {
            return resposta.status(404).json({ erro: "Usuário não encontrado" });
        }
        return resposta.status(200).json(resultado[0]);
    });
}

export async function criar(requisicao, resposta, proximo) {
    try {
        const senha = await criarHashSenha(requisicao.dados.senha);
        usuariosModel.criar({ ...requisicao.dados, senha }, (erro, resultado) => {
            if (erro) return proximo(erro);
            return resposta.status(201).json({
                mensagem: "Usuário cadastrado com sucesso",
                id: resultado.insertId
            });
        });
    } catch (erro) {
        return proximo(erro);
    }
}

export async function atualizar(requisicao, resposta, proximo) {
    usuariosModel.buscarPorId(requisicao.id, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            return resposta.status(404).json({ erro: "Usuário não encontrado" });
        }
        criarHashSenha(requisicao.dados.senha).then((senha) => {
            usuariosModel.atualizar(requisicao.id, { ...requisicao.dados, senha }, (erroAoAtualizar) => {
                if (erroAoAtualizar) return proximo(erroAoAtualizar);
                return resposta.status(200).json({ mensagem: "Usuário atualizado com sucesso" });
            });
        }).catch(proximo);
    });
}

export function excluir(requisicao, resposta, proximo) {
    usuariosModel.excluir(requisicao.id, (erro, resultado) => {
        if (erro) return proximo(erro);
        if (resultado.affectedRows === 0) {
            return resposta.status(404).json({ erro: "Usuário não encontrado" });
        }
        return resposta.status(200).json({ mensagem: "Usuário excluído com sucesso" });
    });
}