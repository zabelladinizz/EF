import { inteiroPositivo } from "../utils/validacoes.js";

export function validarCarrinho(requisicao, resposta, proximo) {
    const { id_usuario } = requisicao.body ?? {};

    if (!inteiroPositivo(id_usuario)) {
        return resposta.status(400).json({
            erro: "Informe id_usuario como inteiro positivo"
        });
    }

    requisicao.dados = { id_usuario };
    proximo();
}
