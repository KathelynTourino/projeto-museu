
const responsavelRepository = require('../repositories/responsavel.repository')

// LISTAR
async function listar(req, res, next) {
    try {
        const responsaveis = await responsavelRepository.listar()

        return res.json({
            total: responsaveis.length,
            responsaveis
        })
    } catch (erro) {
        next(erro)
    }
}

// BUSCAR POR ID
async function buscarPorId(req, res, next) {
    try {
        const responsavel = await responsavelRepository.buscarPorId(req.params.id)

        if (!responsavel) {
            return res.status(404).json({
                erro: 'Responsável não encontrado.'
            })
        }

        return res.json(responsavel)
    } catch (erro) {
        next(erro)
    }
}

// CRIAR
async function criar(req, res, next) {
    try {
        const responsavel = await responsavelRepository.criar(req.body)

        return res.status(201).json({
            mensagem: 'Responsável cadastrado com sucesso!',
            responsavel
        })
    } catch (erro) {
        if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(404).json({
                erro: 'Usuário não encontrado.'
            })
        }

        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Este usuário já está cadastrado como responsável.'
            })
        }

        next(erro)
    }
}

// ATUALIZAR
async function atualizar(req, res, next) {
    try {
        const existente = await responsavelRepository.buscarPorId(req.params.id)

        if (!existente) {
            return res.status(404).json({
                erro: 'Responsável não encontrado.'
            })
        }

        const responsavel = await responsavelRepository.atualizar(
            req.params.id,
            req.body
        )

        return res.json({
            mensagem: 'Responsável atualizado com sucesso!',
            responsavel
        })
    } catch (erro) {
        if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(404).json({
                erro: 'Usuário não encontrado.'
            })
        }

        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Este usuário já está cadastrado como responsável.'
            })
        }

        next(erro)
    }
}

// EXCLUIR
async function excluir(req, res, next) {
    try {
        const responsavel = await responsavelRepository.excluir(req.params.id)

        if (!responsavel) {
            return res.status(404).json({
                erro: 'Responsável não encontrado.'
            })
        }

        return res.json({
            mensagem: 'Responsável excluído com sucesso!',
            responsavel
        })
    } catch (erro) {
        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                erro: 'Não é possível excluir: este responsável está vinculado a uma oportunidade.'
            })
        }

        next(erro)
    }
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
