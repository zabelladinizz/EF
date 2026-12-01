import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT * FROM carrinho ORDER BY id_carrinho";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT * FROM carrinho WHERE id_carrinho = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO carrinho (id_usuario) VALUES (?)";
    conexao.query(sql, [dados.id_usuario], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE carrinho SET id_usuario = ? WHERE id_carrinho = ?";
    conexao.query(sql, [dados.id_usuario, id], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM carrinho WHERE id_carrinho = ?";
    conexao.query(sql, [id], retorno);
}
