
const express = require('express')
const router = express.Router()

const controller = require('../controllers/perfilUsuario.controller')
const autenticarToken = require('../middleware/autenticarToken')

// Todas as rotas exigem JWT
router.use(autenticarToken)

router.get('/', controller.listar)
router.get('/:id', controller.buscarPorId)
router.post('/', controller.criar)
router.put('/:id', controller.atualizar)
router.delete('/:id', controller.excluir)

module.exports = router
