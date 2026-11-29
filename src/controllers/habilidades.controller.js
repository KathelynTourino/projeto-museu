
const habilidadesRepository = require('../repositories/habilidades.repository')

async function listar(req, res, next) {
    try {
        const habilidades = await habilidadesRepository.listar()

        return res.json({
            total: habilidades.length,
            dados: habilidades
        })
    } catch (erro) {
        return next(erro)
    }
}

async function buscarPorId(req, res, next) {
    try {
        const id = Number(req.params.id)

        const habilidade = await habilidadesRepository.buscarPorId(id)

        if (!habilidade) {
            return res.status(404).json({
                erro: 'Habilidade não encontrada'
            })
        }

        return res.json(habilidade)
    } catch (erro) {
        return next(erro)
    }
}

async function criar(req, res, next) {
    try {
        const nome = req.body.nome.trim()

        const existente = await habilidadesRepository.buscarPorNome(nome)

        if (existente) {
            return res.status(409).json({
                erro: 'Essa habilidade já está cadastrada'
            })
        }

        const habilidade = await habilidadesRepository.criar({ nome })

        return res.status(201).json({
            mensagem: 'Habilidade cadastrada com sucesso',
            dados: habilidade
        })
    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Essa habilidade já está cadastrada'
            })
        }

        return next(erro)
    }
}

async function atualizar(req, res, next) {
    try {
        const id = Number(req.params.id)
        const nome = req.body.nome.trim()

        const habilidadeExistente = await habilidadesRepository.buscarPorId(id)

        if (!habilidadeExistente) {
            return res.status(404).json({
                erro: 'Habilidade não encontrada'
            })
        }

        const nomeEmUso = await habilidadesRepository.buscarPorNome(nome)

        if (nomeEmUso && nomeEmUso.id_habilidade !== id) {
            return res.status(409).json({
                erro: 'Já existe outra habilidade com esse nome'
            })
        }

        const habilidade = await habilidadesRepository.atualizar(id, { nome })

        return res.json({
            mensagem: 'Habilidade atualizada com sucesso',
            dados: habilidade
        })
    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Já existe uma habilidade com esse nome'
            })
        }

        return next(erro)
    }
}

async function excluir(req, res, next) {
    try {
        const id = Number(req.params.id)

        const excluida = await habilidadesRepository.excluir(id)

        if (!excluida) {
            return res.status(404).json({
                erro: 'Habilidade não encontrada'
            })
        }

        return res.json({
            mensagem: 'Habilidade excluída com sucesso'
        })
    } catch (erro) {
        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                erro: 'Não é possível excluir uma habilidade vinculada a voluntários'
            })
        }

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
