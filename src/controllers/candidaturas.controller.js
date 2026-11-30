
const candidaturasRepository = require('../repositories/candidaturas.repository')

// Validar ID
function idValido(id) {
    return Number.isInteger(id) && id > 0
}

// Tratar erros
function tratarErro(erro, res, next) {
    if (erro.status) {
        return res.status(erro.status).json({ erro: erro.message })
    }

    return next(erro)
}

// LISTAR CANDIDATURAS
async function listar(req, res, next) {
    try {
        const candidaturas = await candidaturasRepository.listar(req.query)

        return res.status(200).json(candidaturas)
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

// BUSCAR CANDIDATURA POR ID
async function buscarPorId(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!idValido(id)) {
            return res.status(400).json({ erro: 'ID inválido' })
        }

        const candidatura = await candidaturasRepository.buscarPorId(id)

        if (!candidatura) {
            return res.status(404).json({
                erro: 'Candidatura não encontrada.'
            })
        }

        return res.status(200).json(candidatura)
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

// CRIAR CANDIDATURA
async function criar(req, res, next) {
    try {
        const candidatura = await candidaturasRepository.criar(req.body || {})

        return res.status(201).json({
            mensagem: 'Candidatura cadastrada com sucesso!',
            candidatura
        })
    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Este voluntário já se candidatou a esta oportunidade.'
            })
        }

        if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(404).json({
                erro: 'Voluntário ou oportunidade não encontrado.'
            })
        }

        return tratarErro(erro, res, next)
    }
}

// ATUALIZAR CANDIDATURA
async function atualizar(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!idValido(id)) {
            return res.status(400).json({ erro: 'ID inválido' })
        }

        const candidaturaExistente = await candidaturasRepository.buscarPorId(id)

        if (!candidaturaExistente) {
            return res.status(404).json({
                erro: 'Candidatura não encontrada.'
            })
        }

        const candidaturaAtualizada = await candidaturasRepository.atualizar(
            id,
            req.body || {}
        )

        return res.status(200).json({
            mensagem: 'Candidatura atualizada com sucesso!',
            candidatura: candidaturaAtualizada
        })
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

// EXCLUIR CANDIDATURA
async function excluir(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!idValido(id)) {
            return res.status(400).json({ erro: 'ID inválido' })
        }

        const candidaturaExcluida = await candidaturasRepository.excluir(id)

        if (!candidaturaExcluida) {
            return res.status(404).json({
                erro: 'Candidatura não encontrada.'
            })
        }

        return res.status(200).json({
            mensagem: 'Candidatura excluída com sucesso!',
            candidatura: candidaturaExcluida
        })
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
