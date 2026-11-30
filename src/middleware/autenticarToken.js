
const jwt = require('jsonwebtoken')

function autenticarToken(req, res, next) {
    // Obtém o cabeçalho Authorization
    const authHeader = req.headers.authorization

    // Verifica se o token foi enviado
    if (!authHeader) {
        return res.status(401).json({
            erro: 'Token não informado'
        })
    }

    // Separa Bearer do token
    const partes = authHeader.split(' ')

    if (partes.length !== 2 || partes[0] !== 'Bearer' || !partes[1]) {
        return res.status(401).json({
            erro: 'Formato do token inválido'
        })
    }

    const token = partes[1]

    // Verifica se o token é válido
    try {
        const dadosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        // Disponibiliza os dados do usuário na requisição
        req.usuario = dadosUsuario

        next()

    } catch (erro) {
        return res.status(401).json({
            erro: 'Token inválido ou expirado'
        })
    }
}

module.exports = autenticarToken
