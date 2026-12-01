import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT * FROM nota_fiscal ORDER BY id_nota_fiscal";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT * FROM nota_fiscal WHERE id_nota_fiscal = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO nota_fiscal (id_venda, id_usuario, numero_nota, chave_acesso, valor_total) VALUES (?, ?, ?, ?, ?)";
    conexao.query(sql, [
        dados.id_venda,
        dados.id_usuario,
        dados.numero_nota,
        dados.chave_acesso,
        dados.valor_total
    ], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE nota_fiscal SET id_venda = ?, id_usuario = ?, numero_nota = ?, chave_acesso = ?, valor_total = ? WHERE id_nota_fiscal = ?";
    conexao.query(sql, [
        dados.id_venda,
        dados.id_usuario,
        dados.numero_nota,
        dados.chave_acesso,
        dados.valor_total,
        id
    ], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM nota_fiscal WHERE id_nota_fiscal = ?";
    conexao.query(sql, [id], retorno);
}
