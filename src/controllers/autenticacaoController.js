import * as usuariosModel from "../models/usuariosModel.js";
import { criarHashSenha, senhaJaFoiHasheada, verificarSenha } from "../utils/senhas.js";
import { buscarSessao, criarSessao, definirCookieSessao, removerCookieSessao } from "../utils/sessoes.js";

function usuarioPublico(usuario) {
    return {
        id_usuario: usuario.id_usuario,
        nome: usuario.nome,
        email: usuario.email,
        criado_em: usuario.criado_em
    };
}

function buscarPorEmail(email, retorno) {
    usuariosModel.buscarPorEmail(email, retorno);
}

export async function cadastrar(requisicao, resposta, proximo) {
    try {
        const senhaHash = await criarHashSenha(requisicao.dados.senha);
        usuariosModel.criar({ ...requisicao.dados, senha: senhaHash }, (erro, resultado) => {
            if (erro?.code === "ER_DUP_ENTRY") {
                return resposta.status(409).json({ erro: "Este e-mail já possui uma conta." });
            }
            if (erro) return proximo(erro);

            const usuario = { id_usuario: resultado.insertId, ...requisicao.dados };
            const token = criarSessao(usuario.id_usuario);
            definirCookieSessao(requisicao, resposta, token);
            return resposta.status(201).json({ usuario: usuarioPublico(usuario) });
        });
    } catch (erro) {
        return proximo(erro);
    }
}

export function entrar(requisicao, resposta, proximo) {
    buscarPorEmail(requisicao.dados.email, async (erro, registros) => {
        if (erro) return proximo(erro);
        const usuario = registros[0];
        if (!usuario) return resposta.status(401).json({ erro: "E-mail ou senha inválidos." });

        try {
            if (!(await verificarSenha(requisicao.dados.senha, usuario.senha))) {
                return resposta.status(401).json({ erro: "E-mail ou senha inválidos." });
            }

            const criarSessaoDoUsuario = () => {
                const token = criarSessao(usuario.id_usuario);
                definirCookieSessao(requisicao, resposta, token);
                return resposta.status(200).json({ usuario: usuarioPublico(usuario) });
            };

            if (senhaJaFoiHasheada(usuario.senha)) return criarSessaoDoUsuario();

            const senhaHash = await criarHashSenha(requisicao.dados.senha);
            usuariosModel.atualizarSenha(usuario.id_usuario, senhaHash, (erroAoAtualizar) => {
                if (erroAoAtualizar) return proximo(erroAoAtualizar);
                return criarSessaoDoUsuario();
            });
        } catch (erroAoVerificar) {
            return proximo(erroAoVerificar);
        }
    });
}

export function atual(requisicao, resposta, proximo) {
    const sessao = buscarSessao(requisicao);
    if (!sessao) {
        removerCookieSessao(requisicao, resposta);
        return resposta.status(401).json({ erro: "Faça login para continuar." });
    }

    usuariosModel.buscarPorId(sessao.idUsuario, (erro, registros) => {
        if (erro) return proximo(erro);
        if (registros.length === 0) {
            removerCookieSessao(requisicao, resposta, sessao.token);
            return resposta.status(401).json({ erro: "Faça login para continuar." });
        }
        return resposta.status(200).json({ usuario: usuarioPublico(registros[0]) });
    });
}

export function sair(requisicao, resposta) {
    const sessao = buscarSessao(requisicao);
    removerCookieSessao(requisicao, resposta, sessao?.token);
    return resposta.status(204).end();
}
