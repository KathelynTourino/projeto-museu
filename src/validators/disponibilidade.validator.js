
const { body, param } = require('express-validator')

const validarDisponibilidade = [
    body('id_voluntario')
        .notEmpty().withMessage('O ID do voluntário é obrigatório.')
        .bail()
        .isInt({ min: 1 }).withMessage('O ID do voluntário deve ser um número inteiro positivo.'),

    body('dia_semana')
        .notEmpty().withMessage('O dia da semana é obrigatório.')
        .bail()
        .isString().withMessage('O dia da semana deve ser um texto.')
        .trim()
        .isLength({ max: 20 }).withMessage('O dia da semana deve ter no máximo 20 caracteres.'),

    body('hora_inicio')
        .notEmpty().withMessage('A hora inicial é obrigatória.')
        .bail()
        .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
        .withMessage('Informe a hora inicial no formato HH:MM.'),

    body('hora_fim')
        .notEmpty().withMessage('A hora final é obrigatória.')
        .bail()
        .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
        .withMessage('Informe a hora final no formato HH:MM.')
]

const validarIdDisponibilidade = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('O ID da disponibilidade deve ser um número inteiro positivo.')
]

module.exports = {
    validarDisponibilidade,
    validarIdDisponibilidade
}
