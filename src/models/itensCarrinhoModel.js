import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT * FROM item_carrinho ORDER BY id_item_carrinho";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT * FROM item_carrinho WHERE id_item_carrinho = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO item_carrinho (id_carrinho, id_produto, quantidade) VALUES (?, ?, ?)";
    conexao.query(sql, [dados.id_carrinho, dados.id_produto, dados.quantidade], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE item_carrinho SET id_carrinho = ?, id_produto = ?, quantidade = ? WHERE id_item_carrinho = ?";
    conexao.query(sql, [dados.id_carrinho, dados.id_produto, dados.quantidade, id], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM item_carrinho WHERE id_item_carrinho = ?";
    conexao.query(sql, [id], retorno);
}
