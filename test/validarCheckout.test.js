import assert from "node:assert/strict";
import test from "node:test";
import { validarCheckout } from "../src/middlewares/validarCheckout.js";

function validar(corpo) {
    let codigoResposta;
    let dadosEnvio;
    let continuou = false;
    const requisicao = { body: corpo };
    const resposta = {
        status(codigo) {
            codigoResposta = codigo;
            return this;
        },
        json(dados) {
            dadosEnvio = dados;
            return this;
        }
    };

    validarCheckout(requisicao, resposta, () => {
        continuou = true;
    });

    return { requisicao, codigoResposta, dadosEnvio, continuou };
}

test("aceita itens únicos com identificador e quantidade positivos", () => {
    const resultado = validar({ itens: [{ id_produto: 4, quantidade: 2 }] });

    assert.equal(resultado.continuou, true);
    assert.deepEqual(resultado.requisicao.dados, [{ id_produto: 4, quantidade: 2 }]);
});

test("rejeita carrinho vazio", () => {
    const resultado = validar({ itens: [] });

    assert.equal(resultado.codigoResposta, 400);
    assert.equal(resultado.continuou, false);
});

test("rejeita produto duplicado no mesmo checkout", () => {
    const resultado = validar({
        itens: [
            { id_produto: 4, quantidade: 1 },
            { id_produto: 4, quantidade: 2 }
        ]
    });

    assert.equal(resultado.codigoResposta, 400);
    assert.equal(resultado.continuou, false);
});

test("rejeita quantidades que não são inteiros positivos", () => {
    const resultado = validar({ itens: [{ id_produto: 4, quantidade: 0 }] });

    assert.equal(resultado.codigoResposta, 400);
    assert.equal(resultado.continuou, false);
});
