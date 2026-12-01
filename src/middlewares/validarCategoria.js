import { textoValido } from "../utils/validacoes.js";

export function validarCategoria(requisicao, resposta, proximo) {
    const { nome, descricao } = requisicao.body ?? {};
    const descricaoInformada = descricao !== undefined && descricao !== null;

    if (!textoValido(nome, 50) || (descricaoInformada && !textoValido(descricao, 1000))) {
        return resposta.status(400).json({
            erro: "Informe nome (até 50 caracteres) e descricao (até 1000 caracteres)"
        });
    }

    requisicao.dados = {
        nome: nome.trim(),
        descricao: descricaoInformada ? descricao.trim() : null
    };
    proximo();
}