export function tratarErro(erro, requisicao, resposta, proximo){
    console.error(erro);
    if (erro.type === "entity.parse.failed"){
        return resposta.status(400).json({erro: "JSON inválido"});
    }
    if (erro.code === "ER_DUP_ENTRY"){
        return resposta.status(400).json({erro: "Já existe um registro com esse valor"});
    }
    if (erro.code === "ER_NO_REFERENCED_ROW_2") {
        return resposta.status(400).json({ erro: "Registro relacionado não existe (ex.: categoria inexistente)" });
    }
    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
        return resposta.status(409).json({ erro: "Não é possível excluir: existem registros vinculados a ele" });
    }
    return resposta.status(500).json({ erro: "Erro interno do servidor" });
}