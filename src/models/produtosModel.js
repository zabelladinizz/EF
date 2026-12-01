import conexao from "../../db.js";

export function listar(retorno) {
    const sql = "SELECT * FROM produto ORDER BY id_produto";
    conexao.query(sql, retorno);
}

export function buscarPorId(id, retorno) {
    const sql = "SELECT * FROM produto WHERE id_produto = ?";
    conexao.query(sql, [id], retorno);
}

export function criar(dados, retorno) {
    const sql = "INSERT INTO produto (nome, descricao, preco, estoque, tamanho, material_sustentavel, imagem_url, tecnica_upcycling, id_categoria) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    conexao.query(sql, [
        dados.nome,
        dados.descricao,
        dados.preco,
        dados.estoque,
        dados.tamanho,
        dados.material_sustentavel,
        dados.imagem_url,
        dados.tecnica_upcycling,
        dados.id_categoria
    ], retorno);
}

export function atualizar(id, dados, retorno) {
    const sql = "UPDATE produto SET nome = ?, descricao = ?, preco = ?, estoque = ?, tamanho = ?, material_sustentavel = ?, imagem_url = ?, tecnica_upcycling = ?, id_categoria = ? WHERE id_produto = ?";
    conexao.query(sql, [
        dados.nome,
        dados.descricao,
        dados.preco,
        dados.estoque,
        dados.tamanho,
        dados.material_sustentavel,
        dados.imagem_url,
        dados.tecnica_upcycling,
        dados.id_categoria,
        id
    ], retorno);
}

export function excluir(id, retorno) {
    const sql = "DELETE FROM produto WHERE id_produto = ?";
    conexao.query(sql, [id], retorno);
}