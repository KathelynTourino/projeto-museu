
const { pool } = require('../config/database')

// Verifica se o voluntário existe
async function voluntarioExiste(id) {
    const [linhas] = await pool.query(
        'SELECT id_voluntario FROM VOLUNTARIO WHERE id_voluntario = ?',
        [id]
    )

    return linhas.length > 0
}

// Lista as habilidades de um voluntário
async function listarPorVoluntario(id) {
    const [habilidades] = await pool.query(
        `SELECT h.*
         FROM HABILIDADE h
         INNER JOIN VOLUNTARIO_HABILIDADE vh
            ON h.id_habilidade = vh.id_habilidade
         WHERE vh.id_voluntario = ?
         ORDER BY h.nome`,
        [id]
    )

    return habilidades
}

// Vincula uma habilidade ao voluntário
async function vincular(idVoluntario, idHabilidade) {
    await pool.query(
        `INSERT INTO VOLUNTARIO_HABILIDADE
         (id_voluntario, id_habilidade)
         VALUES (?, ?)`,
        [idVoluntario, idHabilidade]
    )
}

// Desvincula uma habilidade do voluntário
async function desvincular(idVoluntario, idHabilidade) {
    const [resultado] = await pool.query(
        `DELETE FROM VOLUNTARIO_HABILIDADE
         WHERE id_voluntario = ?
         AND id_habilidade = ?`,
        [idVoluntario, idHabilidade]
    )

    return resultado.affectedRows > 0
}

module.exports = {
    voluntarioExiste,
    listarPorVoluntario,
    vincular,
    desvincular
}
