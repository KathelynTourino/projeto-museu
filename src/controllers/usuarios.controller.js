
const usuariosRepository = require('../repositories/usuarios.repository')
const bcrypt = require('bcrypt')

// ---------- LISTAR ----------

async function listar(req, res, next) {
    try {
        const usuarios = await usuariosRepository.listar()

        return res.json({
            total: usuarios.length,
            usuarios
        })
    } catch (erro) {
        next(erro)
    }
}

// ---------- BUSCAR POR ID ----------

async function buscarPorId(req, res, next) {
    try {
        const usuario = await usuariosRepository.buscarPorId(
            req.params.id
        )

        if (!usuario) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            })
        }

        return res.json(usuario)
    } catch (erro) {
        next(erro)
    }
}

// ---------- CADASTRAR ----------

async function criar(req, res, next) {
    try {
        const { nome, cpf, email, senha, telefone } = req.body

        const usuarioExistente = await usuariosRepository.buscarPorEmail(email)

        if (usuarioExistente) {
            return res.status(409).json({
                erro: 'Este e-mail já está cadastrado'
            })
        }

        if (cpf) {
            const cpfExistente = await usuariosRepository.buscarPorCpf(cpf)

            if (cpfExistente) {
                return res.status(409).json({
                    erro: 'Este CPF já está cadastrado'
                })
            }
        }

        const senha_hash = await bcrypt.hash(senha, 10)

        const novoUsuario = await usuariosRepository.criar({
            nome,
            cpf,
            email,
            senha_hash,
            telefone
        })

        return res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso',
            usuario: novoUsuario
        })
    } catch (erro) {
        next(erro)
    }
}

// ---------- ATUALIZAR ----------

async function atualizar(req, res, next) {
    try {
        const id = req.params.id
        const { nome, cpf, email, telefone } = req.body

        const usuarioExistente = await usuariosRepository.buscarPorId(id)

        if (!usuarioExistente) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            })
        }

        const emailExistente = await usuariosRepository.buscarPorEmail(email)

        if (emailExistente && emailExistente.id_usuario != id) {
            return res.status(409).json({
                erro: 'Este e-mail já está cadastrado'
            })
        }

        if (cpf) {
            const cpfExistente = await usuariosRepository.buscarPorCpf(cpf)

            if (cpfExistente && cpfExistente.id_usuario != id) {
                return res.status(409).json({
                    erro: 'Este CPF já está cadastrado'
                })
            }
        }

        const usuarioAtualizado = await usuariosRepository.atualizar(
            id,
            { nome, cpf, email, telefone }
        )

        return res.json({
            mensagem: 'Usuário atualizado com sucesso',
            usuario: usuarioAtualizado
        })
    } catch (erro) {
        next(erro)
    }
}

// ---------- EXCLUIR ----------

async function excluir(req, res, next) {
    try {
        const usuarioExcluido = await usuariosRepository.excluir(
            req.params.id
        )

        if (!usuarioExcluido) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            })
        }

        return res.json({
            mensagem: 'Usuário excluído com sucesso',
            usuario: usuarioExcluido
        })
    } catch (erro) {
        next(erro)
    }
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
}
