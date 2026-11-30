const { body, param } = require('express-validator')

const STATUS_VALIDOS = [
    'PENDENTE',
    'APROVADA',
    'RECUSADA',
    'CANCELADA'
]

// VALIDAR CRIAÇÃO
const validarCandidatura = [
    body('id_voluntario')
        .notEmpty()
        .withMessage('O ID do voluntário é obrigatório.')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O ID do voluntário deve ser um número inteiro positivo.'),

    body('id_oportunidade')
        .notEmpty()
        .withMessage('O ID da oportunidade é obrigatório.')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O ID da oportunidade deve ser um número inteiro positivo.'),

    body('status')
        .notEmpty()
        .withMessage('O status da candidatura é obrigatório.')
        .bail()
        .isIn(STATUS_VALIDOS)
        .withMessage(`O status deve ser um de: ${STATUS_VALIDOS.join(', ')}`),

    body('observacao')
        .optional({ nullable: true })
        .isString()
        .withMessage('A observação deve ser um texto.')
        .bail()
        .trim()
]

// VALIDAR ATUALIZAÇÃO
const validarAtualizacaoCandidatura = [
    body('status')
        .notEmpty()
        .withMessage('O status da candidatura é obrigatório.')
        .bail()
        .isIn(STATUS_VALIDOS)
        .withMessage(`O status deve ser um de: ${STATUS_VALIDOS.join(', ')}`),

    body('observacao')
        .optional({ nullable: true })
        .isString()
        .withMessage('A observação deve ser um texto.')
        .bail()
        .trim()
]

// VALIDAR ID
const validarIdCandidatura = [
    param('id')
        .isInt({ min: 1 })
        .withMessage('O ID da candidatura deve ser um número inteiro positivo.')
]

module.exports = {
    validarCandidatura,
    validarAtualizacaoCandidatura,
    validarIdCandidatura
}
