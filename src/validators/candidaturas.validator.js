const { body } = require('express-validator')

const STATUS_VALIDOS = ['PENDENTE', 'APROVADA', 'RECUSADA', 'CANCELADA']

const validarCriarCandidatura = [

    body('id_voluntario')
        .exists({ checkFalsy: true })
        .withMessage('O id_voluntario é obrigatório')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O id_voluntario deve ser um número inteiro positivo'),

    body('id_oportunidade')
        .exists({ checkFalsy: true })
        .withMessage('O id_oportunidade é obrigatório')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O id_oportunidade deve ser um número inteiro positivo')

]

const validarAtualizarCandidatura = [

    body('status')
        .exists({ checkFalsy: true })
        .withMessage('O status é obrigatório')
        .bail()
        .trim()
        .isIn(STATUS_VALIDOS)
        .withMessage(`O status deve ser um de: ${STATUS_VALIDOS.join(', ')}`)

]

module.exports = {
    validarCriarCandidatura,
    validarAtualizarCandidatura
}
