
const { pool } = require('../config/database')

// LISTAR
async function listar() {
    const [disponibilidades] = await pool.query(`
        SELECT
            id_disponibilidade,
            id_voluntario,
            dia_semana,
            hora_inicio,
            hora_fim
        FROM DISPONIBILIDADE
        ORDER BY id_disponibilidade
    `)

    return disponibilidades
}

// BUSCAR POR ID
async function buscarPorId(id) {
    const [disponibilidades] = await pool.query(
        `SELECT * FROM DISPONIBILIDADE
         WHERE id_disponibilidade = ?`,
        [id]
    )

    return disponibilidades[0] || null
}

// CRIAR
async function criar(dados) {
    const {
        id_voluntario,
        dia_semana,
        hora_inicio,
        hora_fim
    } = dados

    const [resultado] = await pool.query(
        `INSERT INTO DISPONIBILIDADE
        (id_voluntario, dia_semana, hora_inicio, hora_fim)
        VALUES (?, ?, ?, ?)`,
        [id_voluntario, dia_semana, hora_inicio, hora_fim]
    )

    return buscarPorId(resultado.insertId)
}

// ATUALIZAR
async function atualizar(id, dados) {
    const {
        id_voluntario,
        dia_semana,
        hora_inicio,
        hora_fim
    } = dados

    await pool.query(
        `UPDATE DISPONIBILIDADE
         SET id_voluntario = ?,
             dia_semana = ?,
             hora_inicio = ?,
             hora_fim = ?
         WHERE id_disponibilidade = ?`,
        [id_voluntario, dia_semana, hora_inicio, hora_fim, id]
    )

    return buscarPorId(id)
}

// EXCLUIR
async function excluir(id) {
    const disponibilidade = await buscarPorId(id)

    if (!disponibilidade) return null

    await pool.query(
        `DELETE FROM DISPONIBILIDADE
         WHERE id_disponibilidade = ?`,
        [id]
    )

    return disponibilidade
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
