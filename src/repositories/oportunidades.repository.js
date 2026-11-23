
const { pool } = require('../config/database')

const consultaOportunidade = 'SELECT * FROM OPORTUNIDADE'

function montarOportunidade(linha) {
    return {
        id_oportunidade: linha.id_oportunidade,
        id_responsavel: linha.id_responsavel,
        id_instituicao: linha.id_instituicao,
        id_tipo_oportunidade: linha.id_tipo_oportunidade,
        titulo: linha.titulo,
        descricao: linha.descricao,
        data_inicio: linha.data_inicio,
        data_fim: linha.data_fim,
        hora_inicio: linha.hora_inicio,
        hora_fim: linha.hora_fim,
        local: linha.local,
        quantidade_vagas: linha.quantidade_vagas,
        status: linha.status
    }
}

// Listar oportunidades
async function listar() {
    const [linhas] = await pool.query(consultaOportunidade)

    return linhas.map(montarOportunidade)
}

// Buscar oportunidade por ID
async function buscarPorId(id) {
    const [linhas] = await pool.query(
        `${consultaOportunidade} WHERE id_oportunidade = ?`,
        [id]
    )

    if (linhas.length === 0) {
        return null
    }

    return montarOportunidade(linhas[0])
}

// Criar oportunidade
async function criar(dadosOportunidade) {
    const oportunidade = {
        id_responsavel: dadosOportunidade.id_responsavel,
        id_instituicao: dadosOportunidade.id_instituicao || null,
        id_tipo_oportunidade: dadosOportunidade.id_tipo_oportunidade,
        titulo: dadosOportunidade.titulo,
        descricao: dadosOportunidade.descricao,
        data_inicio: dadosOportunidade.data_inicio,
        data_fim: dadosOportunidade.data_fim || null,
        hora_inicio: dadosOportunidade.hora_inicio || null,
        hora_fim: dadosOportunidade.hora_fim || null,
        local: dadosOportunidade.local,
        quantidade_vagas: dadosOportunidade.quantidade_vagas,
        status: dadosOportunidade.status || 'aberta'
    }

    const sql = 'INSERT INTO OPORTUNIDADE SET ?'

    const [resultado] = await pool.query(sql, [oportunidade])

    return buscarPorId(resultado.insertId)
}

// Atualizar oportunidade
async function atualizar(id, dadosOportunidade) {
    const sql = `UPDATE OPORTUNIDADE SET
        id_responsavel = ?,
        id_instituicao = ?,
        id_tipo_oportunidade = ?,
        titulo = ?,
        descricao = ?,
        data_inicio = ?,
        data_fim = ?,
        hora_inicio = ?,
        hora_fim = ?,
        local = ?,
        quantidade_vagas = ?,
        status = ?
        WHERE id_oportunidade = ?`

    const valores = [
        dadosOportunidade.id_responsavel,
        dadosOportunidade.id_instituicao || null,
        dadosOportunidade.id_tipo_oportunidade,
        dadosOportunidade.titulo,
        dadosOportunidade.descricao,
        dadosOportunidade.data_inicio,
        dadosOportunidade.data_fim || null,
        dadosOportunidade.hora_inicio || null,
        dadosOportunidade.hora_fim || null,
        dadosOportunidade.local,
        dadosOportunidade.quantidade_vagas,
        dadosOportunidade.status,
        id
    ]

    const [resultado] = await pool.query(sql, valores)

    if (resultado.affectedRows === 0) {
        return null
    }

    return buscarPorId(id)
}

// Excluir oportunidade
async function excluir(id) {
    const [resultado] = await pool.query(
        'DELETE FROM OPORTUNIDADE WHERE id_oportunidade = ?',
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
