import * as usuariosModel from "../models/usuariosModel.js";
import { buscarSessao, removerCookieSessao } from "../utils/sessoes.js";

export function exigirAutenticacao(requisicao, resposta, proximo) {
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

        requisicao.sessao = { ...sessao, usuario: registros[0] };
        return proximo();
    });
}

export function exigirProprioUsuario(requisicao, resposta, proximo) {
    if (Number(requisicao.id) !== Number(requisicao.sessao.idUsuario)) {
        return resposta.status(403).json({ erro: "Você só pode acessar os dados da sua própria conta." });
    }
    return proximo();
}
