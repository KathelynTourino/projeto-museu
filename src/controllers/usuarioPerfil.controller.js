
const repository = require('../repositories/usuarioPerfil.repository')

async function listarPorUsuario(req, res, next) {
    try {
        const perfis = await repository.listarPorUsuario(
            req.params.id
        )

        return res.status(200).json(perfis)
    } catch (erro) {
        next(erro)
    }
}

async function vincular(req, res, next) {
    try {
        const { id_perfil } = req.body

        if (
            id_perfil === undefined ||
            !Number.isInteger(Number(id_perfil)) ||
            Number(id_perfil) <= 0
        ) {
            return res.status(400).json({
                erro: 'Informe um id_perfil válido'
            })
        }

        const associacao = await repository.vincular(
            req.params.id,
            id_perfil
        )

        return res.status(201).json({
            mensagem: 'Perfil associado ao usuário com sucesso',
            associacao
        })
    } catch (erro) {
        next(erro)
    }
}

async function desvincular(req, res, next) {
    try {
        const associacao = await repository.desvincular(
            req.params.id,
            req.params.idPerfil
        )

        if (!associacao) {
            return res.status(404).json({
                erro: 'Associação não encontrada'
            })
        }

        return res.status(200).json({
            mensagem: 'Perfil desvinculado do usuário com sucesso',
            associacao
        })
    } catch (erro) {
        next(erro)
    }
}

module.exports = {
    listarPorUsuario,
    vincular,
    desvincular
}
