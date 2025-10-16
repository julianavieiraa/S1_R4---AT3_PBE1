const express = require('express');
const app = express();
const PORT = 8088;

app.use(express.json());

async function validaNumeros(numeros) {
    try {
        if (!Array.isArray(numeros) || numeros.length === 0) {
            throw new Error("Envie uma array que contenha numeros!!");
        }
        const invalidos = numeros.filter(num => isNaN(num));
        if (invalidos.length > 0) {
            throw new Error(`Valores invalidos: ${invalidos.join(", ")}`);
        }
        const numerosConvertidos = numeros.map(num => parseFloat(num));
        return numerosConvertidos;

    } catch (error) {
        throw new Error(error.message);
    }
}


async function somarNumeros(numeros) {
    try {
        const numerosValidados = await validaNumeros(numeros);

        const soma = numerosValidados.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
        return soma;
    } catch (error) {
        throw new Error(`Erro ao calcular a soma: ${error.message}`);
    }
}


app.post('/soma', async (req, res) => {
    try {
        const { numeros } = req.body;

        const resultado = await somarNumeros(numeros);
        res.status(201).json({ message: `A soma dos números ${numeros.join(", ")} é: `, resultado: resultado });
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação.', erro: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
});