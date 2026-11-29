const candidaturasRepository = require('../repositories/candidaturas.repository')

function idValido(id) {
    return Number.isInteger(id) && id > 0
}

// Erros lançados pelo repository (400, 404, 409) saem com a mensagem certa
function tratarErro(erro, res, next) {
    if (erro.status) {
        return res.status(erro.status).json({ erro: erro.message })
    }
    return next(erro)
}

async function listar(req, res, next) {
    try {
        const candidaturas = await candidaturasRepository.listar(req.query)

        return res.json({
            total: candidaturas.length,
            dados: candidaturas
        })
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

async function buscarPorId(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!idValido(id)) {
            return res.status(400).json({ erro: 'ID inválido' })
        }

        const candidatura = await candidaturasRepository.buscarPorId(id)

        if (!candidatura) {
            return res.status(404).json({
                erro: 'Candidatura não encontrada'
            })
        }

        return res.json(candidatura)
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

async function criar(req, res, next) {
    try {
        const candidatura = await candidaturasRepository.criar(req.body || {})

        return res.status(201).json({
            mensagem: 'Candidatura cadastrada com sucesso',
            dados: candidatura
        })
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

async function excluir(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!idValido(id)) {
            return res.status(400).json({ erro: 'ID inválido' })
        }

        const candidaturaRemovida = await candidaturasRepository.excluir(id)

        if (!candidaturaRemovida) {
            return res.status(404).json({
                erro: 'Candidatura não encontrada'
            })
        }

        return res.status(204).send()
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

async function atualizar(req, res, next) {
    try {
        const id = Number(req.params.id)

        if (!idValido(id)) {
            return res.status(400).json({ erro: 'ID inválido' })
        }

        const candidatura = await candidaturasRepository.atualizar(
            id,
            req.body || {}
        )

        if (!candidatura) {
            return res.status(404).json({
                erro: 'Candidatura não encontrada para a alteração'
            })
        }

        return res.json({
            mensagem: 'Status da candidatura atualizado com sucesso',
            dados: candidatura
        })
    } catch (erro) {
        return tratarErro(erro, res, next)
    }
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    excluir,
    atualizar
}
