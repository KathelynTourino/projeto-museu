
const disponibilidadeRepository = require('../repositories/disponibilidade.repository')

// LISTAR
async function listar(req, res, next) {
    try {
        const disponibilidades = await disponibilidadeRepository.listar()

        return res.json({
            total: disponibilidades.length,
            disponibilidades
        })
    } catch (erro) {
        next(erro)
    }
}

// BUSCAR POR ID
async function buscarPorId(req, res, next) {
    try {
        const disponibilidade = await disponibilidadeRepository.buscarPorId(req.params.id)

        if (!disponibilidade) {
            return res.status(404).json({
                erro: 'Disponibilidade não encontrada.'
            })
        }

        return res.json(disponibilidade)
    } catch (erro) {
        next(erro)
    }
}

// CRIAR
async function criar(req, res, next) {
    try {
        const disponibilidade = await disponibilidadeRepository.criar(req.body)

        return res.status(201).json({
            mensagem: 'Disponibilidade cadastrada com sucesso!',
            disponibilidade
        })
    } catch (erro) {
        if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(404).json({
                erro: 'Voluntário não encontrado.'
            })
        }

        next(erro)
    }
}

// ATUALIZAR
async function atualizar(req, res, next) {
    try {
        const existente = await disponibilidadeRepository.buscarPorId(req.params.id)

        if (!existente) {
            return res.status(404).json({
                erro: 'Disponibilidade não encontrada.'
            })
        }

        const disponibilidade = await disponibilidadeRepository.atualizar(
            req.params.id,
            req.body
        )

        return res.json({
            mensagem: 'Disponibilidade atualizada com sucesso!',
            disponibilidade
        })
    } catch (erro) {
        if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(404).json({
                erro: 'Voluntário não encontrado.'
            })
        }

        next(erro)
    }
}

// EXCLUIR
async function excluir(req, res, next) {
    try {
        const disponibilidade = await disponibilidadeRepository.excluir(req.params.id)

        if (!disponibilidade) {
            return res.status(404).json({
                erro: 'Disponibilidade não encontrada.'
            })
        }

        return res.json({
            mensagem: 'Disponibilidade excluída com sucesso!',
            disponibilidade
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
