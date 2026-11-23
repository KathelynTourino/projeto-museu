require('dotenv').config();

const app = require('./app');
const port = Number(process.env.PORT) || 3001;
const { testarConexao } = require('./config/database');

async function iniciarServidor() {
    try {
        await testarConexao();

        app.listen(port, () => {
            console.log(`Servidor REST rodando na porta ${port}`);
        });

    } catch (erro) {
        console.error('Erro ao conectar com o banco:', erro.message);
        process.exitCode = 1;
    }
}

iniciarServidor();