CREATE TABLE IF NOT EXISTS categoria (
    id_categoria INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    descricao VARCHAR(1000) NULL,
    PRIMARY KEY (id_categoria),
    UNIQUE KEY uq_categoria_nome (nome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS usuario (
    id_usuario INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    senha VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    endereco VARCHAR(200) NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario),
    UNIQUE KEY uq_usuario_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS produto (
    id_produto INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    estoque INT UNSIGNED NOT NULL DEFAULT 0,
    tamanho VARCHAR(5) NOT NULL,
    material_sustentavel VARCHAR(100) NOT NULL,
    imagem_url VARCHAR(255) NULL,
    tecnica_upcycling INT UNSIGNED NOT NULL DEFAULT 0,
    id_categoria INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_produto),
    KEY idx_produto_categoria (id_categoria),
    CONSTRAINT fk_produto_categoria
        FOREIGN KEY (id_categoria) REFERENCES categoria (id_categoria)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS carrinho (
    id_carrinho INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_usuario INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_carrinho),
    KEY idx_carrinho_usuario (id_usuario),
    CONSTRAINT fk_carrinho_usuario
        FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS item_carrinho (
    id_item_carrinho INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_carrinho INT UNSIGNED NOT NULL,
    id_produto INT UNSIGNED NOT NULL,
    quantidade INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_item_carrinho),
    UNIQUE KEY uq_item_carrinho_produto (id_carrinho, id_produto),
    KEY idx_item_carrinho_produto (id_produto),
    CONSTRAINT fk_item_carrinho_carrinho
        FOREIGN KEY (id_carrinho) REFERENCES carrinho (id_carrinho)
        ON DELETE CASCADE,
    CONSTRAINT fk_item_carrinho_produto
        FOREIGN KEY (id_produto) REFERENCES produto (id_produto)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS venda (
    id_venda INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_usuario INT UNSIGNED NOT NULL,
    status_venda VARCHAR(30) NOT NULL DEFAULT 'PENDENTE',
    valor_total DECIMAL(10,2) NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_venda),
    KEY idx_venda_usuario (id_usuario),
    CONSTRAINT fk_venda_usuario
        FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS item_venda (
    id_item_venda INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_venda INT UNSIGNED NOT NULL,
    id_produto INT UNSIGNED NOT NULL,
    quantidade INT UNSIGNED NOT NULL,
    preco_unitario DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id_item_venda),
    KEY idx_item_venda_venda (id_venda),
    KEY idx_item_venda_produto (id_produto),
    CONSTRAINT fk_item_venda_venda
        FOREIGN KEY (id_venda) REFERENCES venda (id_venda)
        ON DELETE CASCADE,
    CONSTRAINT fk_item_venda_produto
        FOREIGN KEY (id_produto) REFERENCES produto (id_produto)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS nota_fiscal (
    id_nota_fiscal INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_venda INT UNSIGNED NOT NULL,
    id_usuario INT UNSIGNED NOT NULL,
    numero_nota VARCHAR(50) NOT NULL,
    chave_acesso CHAR(44) NOT NULL,
    valor_total DECIMAL(10,2) NOT NULL,
    emitida_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_nota_fiscal),
    UNIQUE KEY uq_nota_fiscal_venda (id_venda),
    UNIQUE KEY uq_nota_fiscal_numero (numero_nota),
    UNIQUE KEY uq_nota_fiscal_chave (chave_acesso),
    KEY idx_nota_fiscal_usuario (id_usuario),
    CONSTRAINT fk_nota_fiscal_venda
        FOREIGN KEY (id_venda) REFERENCES venda (id_venda),
    CONSTRAINT fk_nota_fiscal_usuario
        FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
