import { finalizarCompra } from "../models/checkoutModel.js";

export async function finalizar(requisicao, resposta, proximo) {
    try {
        const compra = await finalizarCompra(requisicao.sessao.idUsuario, requisicao.dados);
        return resposta.status(201).json({
            mensagem: "Compra concluída!",
            aviso_nota: "Compra demonstrativa, nenhum pagamento foi realizado e nenhum produto será entregue.",
            ...compra
        });
    } catch (erro) {
        if (erro.codigoStatus) {
            return resposta.status(erro.codigoStatus).json({ erro: erro.message });
        }
        return proximo(erro);
    }
}
