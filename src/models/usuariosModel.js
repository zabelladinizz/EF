import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT id_usuario, nome, email, cpf, endereco, criado_em FROM usuario ORDER BY id_usuario";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT id_usuario, nome, email, cpf, endereco, criado_em FROM usuario WHERE id_usuario = ?";
    conexao.query(sql, [id], retorno);
}

export function buscarPorEmail(email, retorno) {
    const sql = "SELECT id_usuario, nome, email, senha, criado_em FROM usuario WHERE email = ?";
    conexao.query(sql, [email], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO usuario (nome, email, senha, cpf, endereco) VALUES (?, ?, ?, ?, ?)";
    conexao.query(sql, [
        dados.nome,
        dados.email,
        dados.senha,
        dados.cpf,
        dados.endereco
    ], retorno);
}

export function atualizarSenha(id, senha, retorno) {
    const sql = "UPDATE usuario SET senha = ? WHERE id_usuario = ?";
    conexao.query(sql, [senha, id], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE usuario SET nome = ?, email = ?, senha = ?, cpf = ?, endereco = ? WHERE id_usuario = ?";
    conexao.query(sql, [
        dados.nome,
        dados.email,
        dados.senha,
        dados.cpf,
        dados.endereco,
        id
    ], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM usuario WHERE id_usuario = ?";
    conexao.query(sql, [id], retorno);
}