const { body } = require('express-validator')

const validarVoluntario = [
    body('nome')
        .exists({ checkFalsy: true })
        .withMessage('O nome é obrigatório')
        .bail()
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage('O nome deve ter entre 3 e 100 caracteres'),

    body('email')
        .exists({ checkFalsy: true })
        .withMessage('O e-mail é obrigatório')
        .bail()
        .trim()
        .isEmail()
        .withMessage('O e-mail deve ser válido'),

    body('cpf')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ min: 11, max: 14 })
        .withMessage('O CPF deve ter entre 11 e 14 caracteres'),

    body('telefone')
        .optional({ checkFalsy: true })
        .trim()
        .isLength({ min: 10, max: 15 })
        .withMessage('O telefone deve ter entre 10 e 15 caracteres'),

    body('experiencia')
        .optional({ nullable: true })
        .trim(),

    body('formacao')
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 200 })
        .withMessage('A formação deve ter no máximo 200 caracteres')
]

module.exports = { validarVoluntario }
