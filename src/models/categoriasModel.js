import conexao from "../../db.js";

export function listar(retorno){
    const sql = "SELECT * FROM categoria ORDER BY id_categoria";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno){
    const sql = "SELECT * FROM categoria WHERE id_categoria = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno){
    const sql = "INSERT INTO categoria (nome, descricao) VALUES (?, ?)";
    conexao.query(sql, [dados.nome, dados.descricao], retorno);
}

export function atualizar(id, dados, retorno){
    const sql = "UPDATE categoria SET nome = ?, descricao = ? WHERE id_categoria = ?";
    conexao.query(sql, [dados.nome, dados.descricao, id], retorno);
} 

export function excluir(id, retorno){
    const sql = "DELETE FROM categoria WHERE id_categoria = ?";
    conexao.query(sql, [id], retorno);
}

