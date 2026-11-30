
const { pool } = require('../config/database')

// ---------- USUARIOS ----------

async function listar() {
    const [usuarios] = await pool.query(`
        SELECT
            u.id_usuario,
            u.nome,
            u.cpf,
            u.email,
            u.telefone,
            u.data_cadastro
        FROM USUARIO u
        ORDER BY u.nome
    `)

    return usuarios
}

async function buscarPorId(id) {
    const [usuarios] = await pool.query(
        `SELECT
            id_usuario,
            nome,
            cpf,
            email,
            telefone,
            data_cadastro
        FROM USUARIO
        WHERE id_usuario = ?`,
        [id]
    )

    return usuarios[0] || null
}

async function buscarPorCpf(cpf) {
    const [usuarios] = await pool.query(
        `SELECT
            id_usuario,
            nome,
            cpf,
            email,
            telefone,
            data_cadastro
        FROM USUARIO
        WHERE cpf = ?`,
        [String(cpf)]
    )

    return usuarios[0] || null
}

async function buscarPorEmail(email) {
    const [usuarios] = await pool.query(
        `SELECT
            id_usuario,
            nome,
            cpf,
            email,
            telefone,
            senha_hash,
            data_cadastro
        FROM USUARIO
        WHERE email = ?`,
        [String(email)]
    )

    return usuarios[0] || null
}

async function criar(dadosUsuario) {
    const [resultado] = await pool.query(
        `INSERT INTO USUARIO
        (nome, cpf, email, senha_hash, telefone)
        VALUES (?, ?, ?, ?, ?)`,
        [
            dadosUsuario.nome,
            dadosUsuario.cpf || null,
            dadosUsuario.email,
            dadosUsuario.senha_hash,
            dadosUsuario.telefone || null
        ]
    )

    return buscarPorId(resultado.insertId)
}

async function atualizar(id, dadosUsuario) {
    const [resultado] = await pool.query(
        `UPDATE USUARIO
        SET nome = ?,
            cpf = ?,
            email = ?,
            telefone = ?
        WHERE id_usuario = ?`,
        [
            dadosUsuario.nome,
            dadosUsuario.cpf || null,
            dadosUsuario.email,
            dadosUsuario.telefone || null,
            id
        ]
    )

    if (resultado.affectedRows === 0) {
        return null
    }

    return buscarPorId(id)
}

async function excluir(id) {
    const usuario = await buscarPorId(id)

    if (!usuario) {
        return null
    }

    await pool.query(
        'DELETE FROM USUARIO WHERE id_usuario = ?',
        [id]
    )

    return usuario
}

// ---------- PERFIS ----------

async function listarPerfis() {
    const [perfis] = await pool.query(
        `SELECT *
         FROM PERFIL_USUARIO
         ORDER BY id_perfil`
    )

    return perfis
}

async function buscarPerfilPorId(idPerfil) {
    const [perfis] = await pool.query(
        `SELECT *
         FROM PERFIL_USUARIO
         WHERE id_perfil = ?`,
        [idPerfil]
    )

    return perfis[0] || null
}

async function listarPerfisDoUsuario(idUsuario) {
    const [perfis] = await pool.query(
        `SELECT p.*
         FROM PERFIL_USUARIO p
         INNER JOIN USUARIO_PERFIL up
            ON p.id_perfil = up.id_perfil
         WHERE up.id_usuario = ?
         ORDER BY p.id_perfil`,
        [idUsuario]
    )

    return perfis
}

async function vincularPerfil(idUsuario, idPerfil) {
    await pool.query(
        `INSERT INTO USUARIO_PERFIL
        (id_usuario, id_perfil)
        VALUES (?, ?)`,
        [idUsuario, idPerfil]
    )

    return true
}

async function desvincularPerfil(idUsuario, idPerfil) {
    const [resultado] = await pool.query(
        `DELETE FROM USUARIO_PERFIL
         WHERE id_usuario = ? AND id_perfil = ?`,
        [idUsuario, idPerfil]
    )

    return resultado.affectedRows > 0
}

module.exports = {
    listar,
    buscarPorId,
    buscarPorCpf,
    buscarPorEmail,
    criar,
    atualizar,
    excluir,
    listarPerfis,
    buscarPerfilPorId,
    listarPerfisDoUsuario,
    vincularPerfil,
    desvincularPerfil
}
