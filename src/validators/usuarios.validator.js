
const { body } = require('express-validator')

const validarUsuario = [
    body('nome')
        .trim()
        .notEmpty()
        .withMessage('O nome é obrigatório')
        .bail()
        .isLength({ max: 150 })
        .withMessage('O nome deve ter no máximo 150 caracteres'),

    body('cpf')
        .optional({ values: 'falsy' })
        .matches(/^\d{11}$/)
        .withMessage('O CPF deve conter exatamente 11 números'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('O e-mail é obrigatório')
        .bail()
        .isEmail()
        .withMessage('Informe um e-mail válido')
        .bail()
        .isLength({ max: 150 })
        .withMessage('O e-mail deve ter no máximo 150 caracteres'),

    body('senha')
        .notEmpty()
        .withMessage('A senha é obrigatória')
        .bail()
        .isLength({ min: 6, max: 100 })
        .withMessage('A senha deve ter entre 6 e 100 caracteres'),

    body('telefone')
        .optional({ values: 'falsy' })
        .matches(/^(\d{10,11}|\(\d{2}\) \d{4,5}-\d{4})$/)
        .withMessage('O telefone deve ter 10 ou 11 números, ou estar no formato (XX) XXXXX-XXXX')
]

module.exports = { validarUsuario }
