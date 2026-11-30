
const { pool } = require('../config/database')

// LISTAR CANDIDATURAS
async function listar() {
    const [candidaturas] = await pool.query(`
        SELECT
            id_candidatura,
            id_voluntario,
            id_oportunidade,
            status,
            data_candidatura,
            observacao
        FROM CANDIDATURA
        ORDER BY data_candidatura DESC
    `)

    return candidaturas
}

// BUSCAR CANDIDATURA POR ID
async function buscarPorId(id) {
    const [candidaturas] = await pool.query(
        `SELECT
            id_candidatura,
            id_voluntario,
            id_oportunidade,
            status,
            data_candidatura,
            observacao
         FROM CANDIDATURA
         WHERE id_candidatura = ?`,
        [id]
    )

    return candidaturas[0] || null
}

// CRIAR CANDIDATURA
async function criar(dadosCandidatura) {
    const {
        id_voluntario,
        id_oportunidade,
        status,
        observacao
    } = dadosCandidatura

    const [resultado] = await pool.query(
        `INSERT INTO CANDIDATURA
            (id_voluntario, id_oportunidade, status, observacao)
         VALUES (?, ?, ?, ?)`,
        [id_voluntario, id_oportunidade, status, observacao || null]
    )

    return buscarPorId(resultado.insertId)
}

// ATUALIZAR CANDIDATURA
async function atualizar(id, dadosCandidatura) {
    const { status, observacao } = dadosCandidatura

    await pool.query(
        `UPDATE CANDIDATURA
         SET status = ?, observacao = ?
         WHERE id_candidatura = ?`,
        [status, observacao || null, id]
    )

    return buscarPorId(id)
}

// EXCLUIR CANDIDATURA
async function excluir(id) {
    const candidatura = await buscarPorId(id)

    if (!candidatura) return null

    await pool.query(
        'DELETE FROM CANDIDATURA WHERE id_candidatura = ?',
        [id]
    )

    return candidatura
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
