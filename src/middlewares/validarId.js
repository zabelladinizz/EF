export function validarId(requisicao, resposta, proximo){
    const id = Number(requisicao.params.id);
    if (!Number.isInteger(id) || id <= 0){
        return resposta.status(400).json({erro: "ID inválido"});
    }
    requisicao.id = id;
    proximo();
}