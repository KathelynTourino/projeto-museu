const { body } = require('express-validator')

const statusOportunidade = [
    'aberta',
    'encerrada',
    'cancelada'
]

const validarOportunidade = [

    body('id_responsavel')
        .exists()
        .withMessage('O responsável é obrigatório')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O ID do responsável deve ser um número inteiro positivo'),

    body('id_tipo_oportunidade')
        .exists()
        .withMessage('O tipo da oportunidade é obrigatório')
        .bail()
        .isInt({ min: 1 })
        .withMessage('O ID do tipo deve ser um número inteiro positivo'),

    body('id_instituicao')
        .optional({ nullable: true })
        .isInt({ min: 1 })
        .withMessage('O ID da instituição deve ser um número inteiro positivo'),

    body('titulo')
        .exists({ checkFalsy: true })
        .withMessage('O título da oportunidade é obrigatório')
        .bail()
        .trim()
        .isLength({ min: 3, max: 150 })
        .withMessage('O título deve ter entre 3 e 150 caracteres'),

    body('descricao')
        .exists({ checkFalsy: true })
        .withMessage('A descrição da oportunidade é obrigatória')
        .bail()
        .trim()
        .isLength({ min: 10 })
        .withMessage('A descrição deve ter pelo menos 10 caracteres'),

    body('data_inicio')
        .exists({ checkFalsy: true })
        .withMessage('A data de início é obrigatória')
        .bail()
        .isISO8601({ strict: true })
        .withMessage('A data de início deve estar no formato AAAA-MM-DD'),

    body('data_fim')
        .optional({ nullable: true })
        .isISO8601({ strict: true })
        .withMessage('A data de término deve estar no formato AAAA-MM-DD'),

    body('hora_inicio')
        .optional({ nullable: true })
        .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
        .withMessage('A hora de início deve estar no formato HH:MM ou HH:MM:SS'),

    body('hora_fim')
        .optional({ nullable: true })
        .matches(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/)
        .withMessage('A hora de término deve estar no formato HH:MM ou HH:MM:SS'),

    body('local')
        .exists({ checkFalsy: true })
        .withMessage('O local da oportunidade é obrigatório')
        .bail()
        .trim()
        .isLength({ min: 3, max: 200 })
        .withMessage('O local deve ter entre 3 e 200 caracteres'),

    body('quantidade_vagas')
        .exists()
        .withMessage('A quantidade de vagas é obrigatória')
        .bail()
        .isInt({ min: 1 })
        .withMessage('A quantidade de vagas deve ser um número inteiro maior que zero'),

    body('status')
        .optional()
        .isIn(statusOportunidade)
        .withMessage('O status deve ser aberta, encerrada ou cancelada')

]

module.exports = { validarOportunidade }
