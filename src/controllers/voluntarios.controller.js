const voluntariosRepository = require('../repositories/voluntarios.repository')

async function listar(req, res, next) {
    try {
        const voluntarios = await voluntariosRepository.listar()

        return res.json({
            total: voluntarios.length,
            dados: voluntarios
        })
    } catch (erro) {
        return next(erro)
    }
}

async function buscarPorId(req, res, next) {
    try {
        const id = Number(req.params.id)

        const voluntario = await voluntariosRepository.buscarPorId(id)

        if (!voluntario) {
            return res.status(404).json({
                erro: 'Voluntário não encontrado'
            })
        }

        return res.json(voluntario)
    } catch (erro) {
        return next(erro)
    }
}

async function criar(req, res, next) {
    try {
        const voluntario = await voluntariosRepository.criar(req.body)

        return res.status(201).json({
            mensagem: 'Voluntário cadastrado com sucesso',
            dados: voluntario
        })
    } catch (erro) {
        return next(erro)
    }
}

async function atualizar(req, res, next) {
    try {
        const id = Number(req.params.id)

        const voluntario = await voluntariosRepository.atualizar(id, req.body)

        if (!voluntario) {
            return res.status(404).json({
                erro: 'Voluntário não encontrado'
            })
        }

        return res.json({
            mensagem: 'Voluntário atualizado com sucesso',
            dados: voluntario
        })
    } catch (erro) {
        return next(erro)
    }
}

async function excluir(req, res, next) {
    try {
        const id = Number(req.params.id)

        const excluido = await voluntariosRepository.excluir(id)

        if (!excluido) {
            return res.status(404).json({
                erro: 'Voluntário não encontrado'
            })
        }

        return res.json({
            mensagem: 'Voluntário excluído com sucesso'
        })
    } catch (erro) {
        return next(erro)
    }
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
