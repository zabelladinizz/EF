import {
    inteiroPositivo,
    precoValido
} from "../utils/validacoes.js";

export function validarItemVenda(requisicao, resposta, proximo) {
    const { id_venda, id_produto, quantidade, preco_unitario } = requisicao.body ?? {};

    if (
        !inteiroPositivo(id_venda)
        || !inteiroPositivo(id_produto)
        || !inteiroPositivo(quantidade)
        || !precoValido(preco_unitario)
    ) {
        return resposta.status(400).json({
            erro: "Informe id_venda, id_produto e quantidade como inteiros positivos e preco_unitario entre 0 e 99999999.99 com até 2 casas decimais"
        });
    }

    requisicao.dados = { id_venda, id_produto, quantidade, preco_unitario };
    proximo();
}
