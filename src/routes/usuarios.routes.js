
const express = require('express')
const router = express.Router()

const usuariosController = require('../controllers/usuarios.controller')
const { validarUsuario } = require('../validators/usuarios.validator')
const validarResultado = require('../middleware/validarResultado')
const autenticarToken = require('../middleware/autenticarToken')

// Cadastro público: não exige token
router.post('/', validarUsuario, validarResultado, usuariosController.criar)

// A partir daqui, todas as rotas exigem JWT
router.use(autenticarToken)

router.get('/', usuariosController.listar)
router.get('/:id', usuariosController.buscarPorId)
router.put('/:id', validarUsuario, validarResultado, usuariosController.atualizar)
router.delete('/:id', usuariosController.excluir)

module.exports = router
