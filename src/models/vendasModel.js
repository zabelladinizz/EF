import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT * FROM venda ORDER BY id_venda";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT * FROM venda WHERE id_venda = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO venda (id_usuario, status_venda, valor_total) VALUES (?, ?, ?)";
    conexao.query(sql, [dados.id_usuario, dados.status_venda, dados.valor_total], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE venda SET id_usuario = ?, status_venda = ?, valor_total = ? WHERE id_venda = ?";
    conexao.query(sql, [dados.id_usuario, dados.status_venda, dados.valor_total, id], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM venda WHERE id_venda = ?";
    conexao.query(sql, [id], retorno);
}
