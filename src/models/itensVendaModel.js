import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT * FROM item_venda ORDER BY id_item_venda";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT * FROM item_venda WHERE id_item_venda = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO item_venda (id_venda, id_produto, quantidade, preco_unitario) VALUES (?, ?, ?, ?)";
    conexao.query(sql, [dados.id_venda, dados.id_produto, dados.quantidade, dados.preco_unitario], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE item_venda SET id_venda = ?, id_produto = ?, quantidade = ?, preco_unitario = ? WHERE id_item_venda = ?";
    conexao.query(sql, [dados.id_venda, dados.id_produto, dados.quantidade, dados.preco_unitario, id], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM item_venda WHERE id_item_venda = ?";
    conexao.query(sql, [id], retorno);
}
