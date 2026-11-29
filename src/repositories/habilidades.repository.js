
const { pool } = require('../config/database')

async function listar() {
    const [habilidades] = await pool.query(
        'SELECT * FROM HABILIDADE ORDER BY nome'
    )

    return habilidades
}

async function buscarPorId(id) {
    const [habilidades] = await pool.query(
        'SELECT * FROM HABILIDADE WHERE id_habilidade = ?',
        [id]
    )

    return habilidades[0] || null
}

async function criar(dadosHabilidade) {
    const [resultado] = await pool.query(
        'INSERT INTO HABILIDADE SET ?',
        { nome: dadosHabilidade.nome }
    )

    return buscarPorId(resultado.insertId)
}

async function atualizar(id, dadosHabilidade) {
    const [resultado] = await pool.query(
        'UPDATE HABILIDADE SET nome = ? WHERE id_habilidade = ?',
        [dadosHabilidade.nome, id]
    )

    if (resultado.affectedRows === 0) {
        return null
    }

    return buscarPorId(id)
}


async function buscarPorNome(nome) {
    const [habilidades] = await pool.query(
        'SELECT * FROM HABILIDADE WHERE nome = ?',
        [nome]
    )

    return habilidades[0] || null
}


async function excluir(id) {
    const [resultado] = await pool.query(
        'DELETE FROM HABILIDADE WHERE id_habilidade = ?',
        [id]
    )

    return resultado.affectedRows > 0
}

module.exports = {
    listar,
    buscarPorId,
    buscarPorNome,
    criar,
    atualizar,
    excluir
}
