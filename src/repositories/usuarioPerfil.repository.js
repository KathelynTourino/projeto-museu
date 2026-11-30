
const { pool } = require('../config/database')

function erro(status, mensagem) {
    const e = new Error(mensagem)
    e.status = status
    return e
}

// LISTAR PERFIS DE UM USUÁRIO
async function listarPorUsuario(idUsuario) {
    const [perfis] = await pool.query(
        `SELECT
            p.id_perfil,
            p.nome
         FROM USUARIO_PERFIL up
         INNER JOIN PERFIL_USUARIO p
            ON up.id_perfil = p.id_perfil
         WHERE up.id_usuario = ?
         ORDER BY p.nome`,
        [idUsuario]
    )

    return perfis
}

// VINCULAR PERFIL AO USUÁRIO
async function vincular(idUsuario, idPerfil) {
    // Verifica se o usuário existe
    const [usuarios] = await pool.query(
        `SELECT id_usuario
         FROM USUARIO
         WHERE id_usuario = ?`,
        [idUsuario]
    )

    if (usuarios.length === 0) {
        throw erro(404, 'Usuário não encontrado')
    }

    // Verifica se o perfil existe
    const [perfis] = await pool.query(
        `SELECT id_perfil
         FROM PERFIL_USUARIO
         WHERE id_perfil = ?`,
        [idPerfil]
    )

    if (perfis.length === 0) {
        throw erro(404, 'Perfil não encontrado')
    }

    // Verifica se a associação já existe
    const [associacoes] = await pool.query(
        `SELECT id_usuario
         FROM USUARIO_PERFIL
         WHERE id_usuario = ?
         AND id_perfil = ?`,
        [idUsuario, idPerfil]
    )

    if (associacoes.length > 0) {
        throw erro(409, 'Este usuário já possui esse perfil')
    }

    await pool.query(
        `INSERT INTO USUARIO_PERFIL
            (id_usuario, id_perfil)
         VALUES (?, ?)`,
        [idUsuario, idPerfil]
    )

    return {
        id_usuario: Number(idUsuario),
        id_perfil: Number(idPerfil)
    }
}

// DESVINCULAR PERFIL DO USUÁRIO
async function desvincular(idUsuario, idPerfil) {
    const [resultado] = await pool.query(
        `DELETE FROM USUARIO_PERFIL
         WHERE id_usuario = ?
         AND id_perfil = ?`,
        [idUsuario, idPerfil]
    )

    if (resultado.affectedRows === 0) {
        return null
    }

    return {
        id_usuario: Number(idUsuario),
        id_perfil: Number(idPerfil)
    }
}

module.exports = {
    listarPorUsuario,
    vincular,
    desvincular
}
