const candidaturas = require('../data/candidaturas')
const voluntarios = require('../data/voluntarios')
const oportunidades = require('../data/oportunidades')

const STATUS_VALIDOS = ['PENDENTE', 'APROVADA', 'RECUSADA', 'CANCELADA']

function erro(status, mensagem) {
    const e = new Error(mensagem)
    e.status = status
    return e
}

function detalhar(c) {
    return {
        ...c,
        voluntario: voluntarios.find(v => v.id === c.id_voluntario) || null,
        oportunidade: oportunidades.find(o => o.id === c.id_oportunidade) || null
    }
}

function listar(filtros = {}) {
    let lista = candidaturas
    if (filtros.status) lista = lista.filter(c => c.status === filtros.status)
    if (filtros.id_voluntario) lista = lista.filter(c => c.id_voluntario === Number(filtros.id_voluntario))
    if (filtros.id_oportunidade) lista = lista.filter(c => c.id_oportunidade === Number(filtros.id_oportunidade))
    return lista.map(detalhar)
}

function buscarPorId(id) {
    const c = candidaturas.find(c => c.id === Number(id))
    return c ? detalhar(c) : null
}

function criar({ id_voluntario, id_oportunidade } = {}) {
    id_voluntario = Number(id_voluntario)
    id_oportunidade = Number(id_oportunidade)

    if (!Number.isInteger(id_voluntario) || !Number.isInteger(id_oportunidade)) {
        throw erro(400, 'id_voluntario e id_oportunidade são obrigatórios')
    }

    const voluntario = voluntarios.find(v => v.id === id_voluntario)
    if (!voluntario) {
        throw erro(404, 'Voluntário não encontrado')
    }
    if (!oportunidades.some(o => o.id === id_oportunidade)) {
        throw erro(404, 'Oportunidade não encontrada')
    }
    // equivale ao UNIQUE (id_voluntario, id_oportunidade)
    if (candidaturas.some(c => c.id_voluntario === id_voluntario && c.id_oportunidade === id_oportunidade)) {
        throw erro(409, 'Voluntário já se candidatou a esta oportunidade')
    }

    const nova = {
        id: candidaturas.length ? Math.max(...candidaturas.map(c => c.id)) + 1 : 1,
        id_voluntario,
        id_oportunidade,
        data_candidatura: new Date().toISOString().slice(0, 10),
        status: 'PENDENTE',
        nome: voluntario.nome,
        email: voluntario.email,
        telefone: voluntario.telefone,
        area: voluntario.area,
        disponibilidade: voluntario.disponibilidade,
        ativo: voluntario.ativo ?? true
    }
    candidaturas.push(nova)
    return detalhar(nova)
}

// só o status pode ser alterado
function atualizar(id, { status } = {}) {
    const c = candidaturas.find(c => c.id === Number(id))
    if (!c) return null
    if (!STATUS_VALIDOS.includes(status)) throw erro(400, 'Status inválido')
    c.status = status
    return detalhar(c)
}

function excluir(id) {
    const i = candidaturas.findIndex(c => c.id === Number(id))
    if (i === -1) return null
    return candidaturas.splice(i, 1)[0]
}

module.exports = { listar, buscarPorId, criar, atualizar, excluir }