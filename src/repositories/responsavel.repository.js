
const { pool } = require('../config/database')

// LISTAR
async function listar() {
    const [responsaveis] = await pool.query(`
        SELECT
            r.id_responsavel,
            r.id_usuario,
            r.cargo,
            u.nome,
            u.email
        FROM RESPONSAVEL r
        INNER JOIN USUARIO u
            ON r.id_usuario = u.id_usuario
        ORDER BY r.id_responsavel
    `)

    return responsaveis
}

// BUSCAR POR ID
async function buscarPorId(id) {
    const [responsaveis] = await pool.query(
        `SELECT
            r.id_responsavel,
            r.id_usuario,
            r.cargo,
            u.nome,
            u.email
         FROM RESPONSAVEL r
         INNER JOIN USUARIO u
            ON r.id_usuario = u.id_usuario
         WHERE r.id_responsavel = ?`,
        [id]
    )

    return responsaveis[0] || null
}

// CRIAR
async function criar(dados) {
    const { id_usuario, cargo } = dados

    const [resultado] = await pool.query(
        `INSERT INTO RESPONSAVEL (id_usuario, cargo)
         VALUES (?, ?)`,
        [id_usuario, cargo]
    )

    return buscarPorId(resultado.insertId)
}

// ATUALIZAR
async function atualizar(id, dados) {
    const { id_usuario, cargo } = dados

    await pool.query(
        `UPDATE RESPONSAVEL
         SET id_usuario = ?,
             cargo = ?
         WHERE id_responsavel = ?`,
        [id_usuario, cargo, id]
    )

    return buscarPorId(id)
}

// EXCLUIR
async function excluir(id) {
    const responsavel = await buscarPorId(id)

    if (!responsavel) return null

    await pool.query(
        `DELETE FROM RESPONSAVEL
         WHERE id_responsavel = ?`,
        [id]
    )

    return responsavel
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
