const express = require('express');
const app = express();
const PORT = 8088;

app.use(express.json());

async function validaNumeros(numeros) {
    try {
        if (!Array.isArray(numeros) || numeros.length === 0) {
            throw new Error("Envie uma array que contenha numeros!!");
        }
        const numerosValidos = numeros.map(num => parseFloat(num)).filter(num => !isNaN(num) && isFinite(num));
        if (numerosValidos.length === 0) {
            throw new Error("Nenhum número válido foi encontrado!");
        }
        return numerosValidos;
    } catch (error) {
        throw new Error(error.message);
    }
}


async function somarNumeros(numeros) {
    try {
        const numerosValidos = await validaNumeros(numeros);

        const soma = numerosValidos.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
        return { soma, numerosValidos };

    } catch (error) {
        throw new Error(`Erro ao calcular a soma: ${error.message}`);
    }
}


app.post('/soma', async (req, res) => {
    try {
        const { numeros } = req.body;
        const { soma, numerosValidos } = await somarNumeros(numeros);


        res.status(201).json({ message: `A soma dos números ${numerosValidos.join(", ")} é: `, resultado: soma });

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação.', erro: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
});