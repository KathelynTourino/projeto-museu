
const { pool } = require('../config/database')

// LISTAR PERFIS
async function listar() {
    const [perfis] = await pool.query(
        'SELECT id_perfil, nome FROM PERFIL_USUARIO ORDER BY nome'
    )

    return perfis
}

// BUSCAR PERFIL POR ID
async function buscarPorId(id) {
    const [perfis] = await pool.query(
        'SELECT id_perfil, nome FROM PERFIL_USUARIO WHERE id_perfil = ?',
        [id]
    )

    return perfis[0]
}

// VERIFICAR SE NOME JÁ EXISTE
async function nomeEmUso(nome, id = null) {
    const [perfis] = await pool.query(
        `SELECT id_perfil FROM PERFIL_USUARIO
         WHERE nome = ? AND (? IS NULL OR id_perfil <> ?)`,
        [nome, id, id]
    )

    return perfis.length > 0
}

// CRIAR PERFIL
async function criar(nome) {
    const [resultado] = await pool.query(
        'INSERT INTO PERFIL_USUARIO (nome) VALUES (?)',
        [nome]
    )

    return buscarPorId(resultado.insertId)
}

// ATUALIZAR PERFIL
async function atualizar(id, nome) {
    await pool.query(
        'UPDATE PERFIL_USUARIO SET nome = ? WHERE id_perfil = ?',
        [nome, id]
    )

    return buscarPorId(id)
}

// EXCLUIR PERFIL
async function excluir(id) {
    const [usuarios] = await pool.query(
        'SELECT id_usuario FROM USUARIO_PERFIL WHERE id_perfil = ? LIMIT 1',
        [id]
    )

    if (usuarios.length > 0) {
        const erro = new Error('Não é possível excluir um perfil associado a usuários.')
        erro.status = 409
        throw erro
    }

    const [resultado] = await pool.query(
        'DELETE FROM PERFIL_USUARIO WHERE id_perfil = ?',
        [id]
    )

    return resultado.affectedRows > 0
}

module.exports = {
    listar,
    buscarPorId,
    nomeEmUso,
    criar,
    atualizar,
    excluir
}
