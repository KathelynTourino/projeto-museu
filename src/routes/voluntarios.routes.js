
const express = require('express')
const router = express.Router()

const controller = require('../controllers/voluntarios.controller')
const { validarVoluntario } = require('../validators/voluntarios.validator')
const validarResultado = require('../middleware/validarResultado')
const habilidadesController = require('../controllers/voluntarioHabilidades.controller')
const {
    validarVinculo,
    validarIdsVinculo
} = require('../validators/habilidades.validator')


// Prefixo /api/voluntarios é definido no app.js

router.get('/', controller.listar)
router.get('/:id', controller.buscarPorId)
router.post('/', validarVoluntario, validarResultado, controller.criar)
router.put('/:id', validarVoluntario, validarResultado, controller.atualizar)
router.delete('/:id', controller.excluir)
router.get('/:id/habilidades', validarIdsVinculo.slice(0, 1), validarResultado, habilidadesController.listar)
router.post('/:id/habilidades', validarVinculo, validarResultado, habilidadesController.vincular)
router.delete('/:id/habilidades/:idHabilidade', validarIdsVinculo, validarResultado, habilidadesController.desvincular)


module.exports = router
