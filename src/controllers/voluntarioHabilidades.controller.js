
const habilidadesRepository = require('../repositories/habilidades.repository')
const voluntarioHabilidadesRepository = require('../repositories/voluntarioHabilidades.repository')

async function listar(req, res, next) {
    try {
        const id = Number(req.params.id)

        const existe = await voluntarioHabilidadesRepository.voluntarioExiste(id)

        if (!existe) {
            return res.status(404).json({
                erro: 'Voluntário não encontrado'
            })
        }

        const habilidades = await voluntarioHabilidadesRepository.listarPorVoluntario(id)

        return res.json({
            total: habilidades.length,
            dados: habilidades
        })
    } catch (erro) {
        return next(erro)
    }
}

async function vincular(req, res, next) {
    try {
        const idVoluntario = Number(req.params.id)
        const idHabilidade = Number(req.body.id_habilidade)

        const voluntarioExiste = await voluntarioHabilidadesRepository.voluntarioExiste(idVoluntario)

        if (!voluntarioExiste) {
            return res.status(404).json({
                erro: 'Voluntário não encontrado'
            })
        }

        const habilidade = await habilidadesRepository.buscarPorId(idHabilidade)

        if (!habilidade) {
            return res.status(404).json({
                erro: 'Habilidade não encontrada'
            })
        }

        await voluntarioHabilidadesRepository.vincular(
            idVoluntario,
            idHabilidade
        )

        return res.status(201).json({
            mensagem: 'Habilidade vinculada ao voluntário com sucesso'
        })
    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                erro: 'Essa habilidade já está vinculada a esse voluntário'
            })
        }

        return next(erro)
    }
}

async function desvincular(req, res, next) {
    try {
        const idVoluntario = Number(req.params.id)
        const idHabilidade = Number(req.params.idHabilidade)

        const voluntarioExiste = await voluntarioHabilidadesRepository.voluntarioExiste(idVoluntario)

        if (!voluntarioExiste) {
            return res.status(404).json({
                erro: 'Voluntário não encontrado'
            })
        }

        const desvinculada = await voluntarioHabilidadesRepository.desvincular(
            idVoluntario,
            idHabilidade
        )

        if (!desvinculada) {
            return res.status(404).json({
                erro: 'Vínculo de habilidade não encontrado'
            })
        }

        return res.json({
            mensagem: 'Habilidade desvinculada do voluntário com sucesso'
        })
    } catch (erro) {
        return next(erro)
    }
}

module.exports = {
    listar,
    vincular,
    desvincular
}
