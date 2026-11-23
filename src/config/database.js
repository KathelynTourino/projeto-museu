const mysql = require('mysql2/promise')
const path = require('path')

require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')
})

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dateStrings: true,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

async function testarConexao() {
    let conexao

    try {
        conexao = await pool.getConnection()
        await conexao.query('SELECT 1')

        console.log('Conexão com o MySQL estabelecida com sucesso!')

    } catch (erro) {
        console.error('Erro ao conectar com o banco:', erro.message)

    } finally {
        conexao?.release()
    }
}

module.exports = { pool, testarConexao }
