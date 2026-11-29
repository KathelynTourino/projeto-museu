
const { body, param } = require('express-validator')

const validarHabilidade = [
    body('nome')
        .exists({ checkFalsy: true })
        .withMessage('O nome da habilidade é obrigatório')
        .bail()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('O nome deve ter entre 2 e 100 caracteres')
]

const validarId = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('O ID deve ser um número inteiro positivo')
]

const validarVinculo = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('O ID do voluntário deve ser um número inteiro positivo'),

    body('id_habilidade')
        .exists({ checkFalsy: true })
        .withMessage('O ID da habilidade é obrigatório')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O ID da habilidade deve ser um número inteiro positivo')
]

const validarIdsVinculo = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('O ID do voluntário deve ser um número inteiro positivo'),

    param('idHabilidade')
        .isInt({ min: 1 })
        .withMessage('O ID da habilidade deve ser um número inteiro positivo')
]

module.exports = {
    validarHabilidade,
    validarId,
    validarVinculo,
    validarIdsVinculo
}
