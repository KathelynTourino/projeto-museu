
const express = require('express')
const router = express.Router()

const disponibilidadeController = require('../controllers/disponibilidade.controller')

const {
    validarDisponibilidade,
    validarIdDisponibilidade
} = require('../validators/disponibilidade.validator')

const validarResultado = require('../middleware/validarResultado')

// LISTAR
router.get('/', disponibilidadeController.listar)

// BUSCAR POR ID
router.get(
    '/:id',
    validarIdDisponibilidade,
    validarResultado,
    disponibilidadeController.buscarPorId
)

// CRIAR
router.post(
    '/',
    validarDisponibilidade,
    validarResultado,
    disponibilidadeController.criar
)

// ATUALIZAR
router.put(
    '/:id',
    validarIdDisponibilidade,
    validarDisponibilidade,
    validarResultado,
    disponibilidadeController.atualizar
)

// EXCLUIR
router.delete(
    '/:id',
    validarIdDisponibilidade,
    validarResultado,
    disponibilidadeController.excluir
)

module.exports = router
