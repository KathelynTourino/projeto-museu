
const express = require('express')
const router = express.Router()

const controller = require('../controllers/usuarioPerfil.controller')
const autenticarToken = require('../middleware/autenticarToken')

// Todas as rotas exigem JWT
router.use(autenticarToken)

// Listar perfis de um usuário
router.get('/:id/perfis', controller.listarPorUsuario)

// Associar perfil ao usuário
router.post('/:id/perfis', controller.vincular)

// Remover associação
router.delete('/:id/perfis/:idPerfil', controller.desvincular)

module.exports = router
