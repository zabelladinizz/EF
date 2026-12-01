import { finalizarCompra } from "../models/checkoutModel.js";

export async function finalizar(requisicao, resposta, proximo) {
    try {
        const compra = await finalizarCompra(requisicao.sessao.idUsuario, requisicao.dados);
        return resposta.status(201).json({
            mensagem: "Compra demonstrativa concluída. Nenhum pagamento foi realizado.",
            aviso_nota: "Documento demonstrativo, sem validade fiscal.",
            ...compra
        });
    } catch (erro) {
        if (erro.codigoStatus) {
            return resposta.status(erro.codigoStatus).json({ erro: erro.message });
        }
        return proximo(erro);
    }
}
