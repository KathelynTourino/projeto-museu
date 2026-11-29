const { body } = require('express-validator')

const STATUS_VALIDOS = ['PENDENTE', 'APROVADA', 'RECUSADA', 'CANCELADA']

const validarCriarCandidatura = [
    body('id_voluntario')
        .isInt({ min: 1 })
        .withMessage('id_voluntario deve ser um número inteiro positivo'),
    body('id_oportunidade')
        .isInt({ min: 1 })
        .withMessage('id_oportunidade deve ser um número inteiro positivo')
]

const validarAtualizarCandidatura = [
    body('status')
        .isIn(STATUS_VALIDOS)
        .withMessage(`status deve ser um de: ${STATUS_VALIDOS.join(', ')}`)
]

module.exports = {
    validarCriarCandidatura,
    validarAtualizarCandidatura
}
