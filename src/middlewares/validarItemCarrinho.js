import {
    inteiroPositivo,
    inteiroNaoNegativo
} from "../utils/validacoes.js";

export function validarItemCarrinho(requisicao, resposta, proximo) {
    const { id_carrinho, id_produto, quantidade } = requisicao.body ?? {};

    if (
        !inteiroPositivo(id_carrinho)
        || !inteiroPositivo(id_produto)
        || !inteiroNaoNegativo(quantidade)
        || quantidade === 0
    ) {
        return resposta.status(400).json({
            erro: "Informe id_carrinho e id_produto como inteiros positivos e quantidade como inteiro positivo"
        });
    }

    requisicao.dados = { id_carrinho, id_produto, quantidade };
    proximo();
}
