
const repository = require('../repositories/perfilUsuario.repository')
const perfilUsuarioRepository = require('../repositories/perfilUsuario.repository')

async function listar(req, res, next) {
    try {
        const perfis = await repository.listar(req.query)
        return res.status(200).json(perfis)
    } catch (erro) {
        next(erro)
    }
}

async function buscarPorId(req, res, next) {
    try {
        const perfil = await repository.buscarPorId(req.params.id)

        if (!perfil) {
            return res.status(404).json({
                erro: 'Perfil não encontrado'
            })
        }

        return res.status(200).json(perfil)
    } catch (erro) {
        next(erro)
    }
}

async function criar(req, res, next) {
    try {
        const perfil = await repository.criar(req.body)

        return res.status(201).json({
            mensagem: 'Perfil cadastrado com sucesso',
            perfil
        })
    } catch (erro) {
        next(erro)
    }
}

async function atualizar(req, res, next) {
    try {
        const { id } = req.params
        const { nome } = req.body

        if (!nome || typeof nome !== 'string' || !nome.trim()) {
            return res.status(400).json({
                erro: 'O nome do perfil é obrigatório.'
            })
        }

        const perfilExistente = await perfilUsuarioRepository.buscarPorId(id)

        if (!perfilExistente) {
            return res.status(404).json({
                erro: 'Perfil não encontrado.'
            })
        }

        const nomeEmUso = await perfilUsuarioRepository.nomeEmUso(nome.trim(), id)

        if (nomeEmUso) {
            return res.status(409).json({
                erro: 'Já existe um perfil com esse nome.'
            })
        }

        const perfilAtualizado = await perfilUsuarioRepository.atualizar(
            id,
            nome.trim()
        )

        return res.status(200).json(perfilAtualizado)

    } catch (erro) {
        next(erro)
    }
}

async function excluir(req, res, next) {
    try {
        const perfil = await repository.excluir(req.params.id)

        if (!perfil) {
            return res.status(404).json({
                erro: 'Perfil não encontrado'
            })
        }

        return res.status(200).json({
            mensagem: 'Perfil excluído com sucesso',
            perfil
        })
    } catch (erro) {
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
