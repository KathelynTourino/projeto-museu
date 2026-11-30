
const usuariosRepository = require('../repositories/usuarios.repository')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function login(req, res, next) {
    try {
        const { email, senha } = req.body

        // Busca o usuário pelo e-mail
        const usuario = await usuariosRepository.buscarPorEmail(email)

        if (!usuario) {
            return res.status(401).json({
                erro: 'E-mail ou senha inválidos'
            })
        }

        // Compara a senha enviada com o hash do banco
        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senha_hash
        )

        if (!senhaValida) {
            return res.status(401).json({
                erro: 'E-mail ou senha inválidos'
            })
        }

        // Gera o token JWT
        const token = jwt.sign(
            {
                id_usuario: usuario.id_usuario,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        )

        return res.json({
            mensagem: 'Login realizado com sucesso',
            token
        })

    } catch (erro) {
        next(erro)
    }
}

module.exports = {
    login
}
