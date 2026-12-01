INSERT IGNORE INTO categoria (nome, descricao) VALUES
    ('Calças', 'Calças autorais feitas com materiais reaproveitados.'),
    ('Camisas', 'Camisas autorais feitas com tecidos reaproveitados.'),
    ('Vestidos', 'Vestidos únicos produzidos a partir de materiais que ganharam novo ciclo.'),
    ('Bolsas', 'Bolsas confeccionadas com tecidos e materiais reaproveitados.'),
    ('Acessórios', 'Acessórios autorais feitos com reaproveitamento de materiais.'),
    ('Jaquetas', 'Jaquetas autorais feitas com tecidos reaproveitados.'),
    ('Saias', 'Saias autorais feitas com tecidos reaproveitados.'),
    ('Coletes', 'Coletes autorais feitos com materiais reaproveitados.');

INSERT INTO produto (
    nome, descricao, preco, estoque, tamanho, material_sustentavel,
    imagem_url, tecnica_upcycling, id_categoria
)
SELECT 'Calça tie it',
       'Calça autoral feita com denim reciclado e detalhes manuais.',
       229.99, 2, 'U', 'Denim reciclado',
       'https://i.pinimg.com/736x/a9/50/ab/a950abb978fc7f9c9d5da53e27617ffc.jpg',
       1, categoria.id_categoria
FROM categoria
WHERE categoria.nome = 'Calças'
  AND NOT EXISTS (SELECT 1 FROM produto WHERE produto.nome = 'Calça tie it');

INSERT INTO produto (
    nome, descricao, preco, estoque, tamanho, material_sustentavel,
    imagem_url, tecnica_upcycling, id_categoria
)
SELECT 'Jaqueta Midnight city',
       'Jaqueta autoral com denim reaproveitado e detalhes únicos de upcycling.',
       319.90, 3, 'M', 'Denim reaproveitado',
       'https://i.pinimg.com/736x/de/4a/83/de4a835ea46e95f365c3df916edbf801.jpg',
       1, categoria.id_categoria
FROM categoria
WHERE categoria.nome = 'Jaquetas'
  AND NOT EXISTS (SELECT 1 FROM produto WHERE produto.nome = 'Jaqueta Midnight city');

INSERT INTO produto (
    nome, descricao, preco, estoque, tamanho, material_sustentavel,
    imagem_url, tecnica_upcycling, id_categoria
)
SELECT 'Cropped Fashion Star',
       'Colete exclusivo montado com diferentes peças de denim resgatadas.',
       219.90, 2, 'M', 'Denim reaproveitado',
       'https://i.pinimg.com/1200x/d2/bc/a6/d2bca6354d2364a99f438e033f2ee56c.jpg',
       1, categoria.id_categoria
FROM categoria
WHERE categoria.nome = 'Coletes'
  AND NOT EXISTS (SELECT 1 FROM produto WHERE produto.nome = 'Cropped Fashion Star');

INSERT INTO produto (
    nome, descricao, preco, estoque, tamanho, material_sustentavel,
    imagem_url, tecnica_upcycling, id_categoria
)
SELECT 'Vestido Cherry Bomb',
       'Vestido autoral com detalhes feitos de sobras de tecido selecionadas.',
       309.90, 1, 'P', 'Algodão reciclado',
       'https://i.pinimg.com/736x/42/d0/f1/42d0f1cc3622ed7483b3acbc2e44b935.jpg',
       1, categoria.id_categoria
FROM categoria
WHERE categoria.nome = 'Vestidos'
  AND NOT EXISTS (SELECT 1 FROM produto WHERE produto.nome = 'Vestido Cherry Bomb');
