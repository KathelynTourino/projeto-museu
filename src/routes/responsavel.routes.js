
const express = require('express')
const router = express.Router()

const responsavelController = require('../controllers/responsavel.controller')

const {
    validarResponsavel,
    validarIdResponsavel
} = require('../validators/responsavel.validator')

const validarResultado = require('../middleware/validarResultado')

// LISTAR
router.get('/', responsavelController.listar)

// BUSCAR POR ID
router.get(
    '/:id',
    validarIdResponsavel,
    validarResultado,
    responsavelController.buscarPorId
)

// CRIAR
router.post(
    '/',
    validarResponsavel,
    validarResultado,
    responsavelController.criar
)

// ATUALIZAR
router.put(
    '/:id',
    validarIdResponsavel,
    validarResponsavel,
    validarResultado,
    responsavelController.atualizar
)

// EXCLUIR
router.delete(
    '/:id',
    validarIdResponsavel,
    validarResultado,
    responsavelController.excluir
)

module.exports = router
