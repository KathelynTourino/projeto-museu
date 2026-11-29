
const { pool } = require('../config/database')

// Consulta os dados do voluntário junto com os dados do usuário
const consultaVoluntario = `
    SELECT
        v.id_voluntario,
        v.id_usuario,
        u.nome,
        u.cpf,
        u.email,
        u.telefone,
        v.experiencia,
        v.formacao
    FROM VOLUNTARIO v
    INNER JOIN USUARIO u
        ON v.id_usuario = u.id_usuario
`

// Monta o objeto do voluntário
function montarVoluntario(linha) {
    return {
        id_voluntario: linha.id_voluntario,
        id_usuario: linha.id_usuario,
        nome: linha.nome,
        cpf: linha.cpf,
        email: linha.email,
        telefone: linha.telefone,
        experiencia: linha.experiencia,
        formacao: linha.formacao
    }
}

// Lista todos os voluntários
async function listar() {
    const [linhas] = await pool.query(consultaVoluntario)

    return linhas.map(montarVoluntario)
}

// Busca um voluntário pelo ID
async function buscarPorId(id) {
    const [linhas] = await pool.query(
        `${consultaVoluntario} WHERE v.id_voluntario = ?`,
        [id]
    )

    if (linhas.length === 0) {
        return null
    }

    return montarVoluntario(linhas[0])
}

// Cadastra um usuário e seu respectivo voluntário
async function criar(dadosVoluntario) {
    const conexao = await pool.getConnection()

    try {
        await conexao.beginTransaction()

        const usuario = {
            nome: dadosVoluntario.nome,
            cpf: dadosVoluntario.cpf || null,
            email: dadosVoluntario.email,
            telefone: dadosVoluntario.telefone || null
        }

        const [resultadoUsuario] = await conexao.query(
            'INSERT INTO USUARIO SET ?',
            [usuario]
        )

        const voluntario = {
            id_usuario: resultadoUsuario.insertId,
            experiencia: dadosVoluntario.experiencia || null,
            formacao: dadosVoluntario.formacao || null
        }

        const [resultadoVoluntario] = await conexao.query(
            'INSERT INTO VOLUNTARIO SET ?',
            [voluntario]
        )

        await conexao.commit()

        return buscarPorId(resultadoVoluntario.insertId)

    } catch (erro) {
        await conexao.rollback()
        throw erro

    } finally {
        conexao.release()
    }
}

// Atualiza os dados do usuário e do voluntário
async function atualizar(id, dadosVoluntario) {
    const voluntarioExistente = await buscarPorId(id)

    if (!voluntarioExistente) {
        return null
    }

    const conexao = await pool.getConnection()

    try {
        await conexao.beginTransaction()

        const usuario = {
            nome: dadosVoluntario.nome,
            cpf: dadosVoluntario.cpf || null,
            email: dadosVoluntario.email,
            telefone: dadosVoluntario.telefone || null
        }

        await conexao.query(
            'UPDATE USUARIO SET ? WHERE id_usuario = ?',
            [usuario, voluntarioExistente.id_usuario]
        )

        const voluntario = {
            experiencia: dadosVoluntario.experiencia || null,
            formacao: dadosVoluntario.formacao || null
        }

        await conexao.query(
            'UPDATE VOLUNTARIO SET ? WHERE id_voluntario = ?',
            [voluntario, id]
        )

        await conexao.commit()

        return buscarPorId(id)

    } catch (erro) {
        await conexao.rollback()
        throw erro

    } finally {
        conexao.release()
    }
}

// Exclui o cadastro de voluntário
async function excluir(id) {
    const [resultado] = await pool.query(
        'DELETE FROM VOLUNTARIO WHERE id_voluntario = ?',
        [id]
    )

    return resultado.affectedRows > 0
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
