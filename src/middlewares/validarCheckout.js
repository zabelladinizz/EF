import { inteiroPositivo } from "../utils/validacoes.js";

export function validarCheckout(requisicao, resposta, proximo) {
    const { itens } = requisicao.body ?? {};

    if (
        !Array.isArray(itens)
        || itens.length === 0
        || itens.length > 50
        || itens.some(item =>
            !item
            || !inteiroPositivo(item.id_produto)
            || !inteiroPositivo(item.quantidade)
        )
        || new Set(itens.map(item => item.id_produto)).size !== itens.length
    ) {
        return resposta.status(400).json({
            erro: "Informe de 1 a 50 itens únicos, cada um com id_produto e quantidade como inteiros positivos"
        });
    }

    requisicao.dados = itens.map(({ id_produto, quantidade }) => ({ id_produto, quantidade }));
    proximo();
}
