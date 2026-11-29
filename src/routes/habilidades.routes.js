
const express = require('express')
const router = express.Router()

const controller = require('../controllers/habilidades.controller')
const {
    validarHabilidade,
    validarId
} = require('../validators/habilidades.validator')

const validarResultado = require('../middleware/validarResultado')

router.get('/', controller.listar)
router.get('/:id', validarId, validarResultado, controller.buscarPorId)
router.post('/', validarHabilidade, validarResultado, controller.criar)
router.put('/:id', validarId, validarHabilidade, validarResultado, controller.atualizar)
router.delete('/:id', validarId, validarResultado, controller.excluir)

module.exports = router
