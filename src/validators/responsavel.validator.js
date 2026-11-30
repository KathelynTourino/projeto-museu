
const { body, param } = require('express-validator')

const validarResponsavel = [
    body('id_usuario')
        .notEmpty().withMessage('O ID do usuário é obrigatório.')
        .bail()
        .isInt({ min: 1 }).withMessage('O ID do usuário deve ser um número inteiro positivo.'),

    body('cargo')
        .notEmpty().withMessage('O cargo é obrigatório.')
        .bail()
        .isString().withMessage('O cargo deve ser um texto.')
        .trim()
        .isLength({ max: 100 }).withMessage('O cargo deve ter no máximo 100 caracteres.')
]

const validarIdResponsavel = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('O ID do responsável deve ser um número inteiro positivo.')
]

module.exports = {
    validarResponsavel,
    validarIdResponsavel
}
