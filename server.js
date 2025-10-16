const express = require('express');
const app = express();
const PORT = 8088;

app.use(express.json());

async function validarDados(pNome, pNotas) {
    try {
        if (!pNome) {
            throw new Error('O nome do aluno é obrigatório!');
        }

        if (!Array.isArray(pNotas) || pNotas.length === 0) {
            throw new Error('As notas devem ser enviadas em um array e não podem estar vazias!');
        }

        const notasNumericas = pNotas.map(Number);

        for (let i = 0; i < notasNumericas.length; i++) {
            if (isNaN(notasNumericas[i])) {
                throw new Error('Todas as notas devem ser numéricas!');
            }
        }
        return { nome: pNome, notas: notasNumericas };


    } catch (error) {
        throw new Error(error.message);
    }
}


function calcularMedia(pNotas) {
    try {
        let soma = 0;
        for (let i = 0; i < pNotas.length; i++) {
            soma += pNotas[i];
        }
        const media = soma / pNotas.length;
        return media;
    } catch (error) {
        throw new Error(`Erro ao calcular média: ${error.message}`);
    }
}


async function verificarSituacao(pMedia) {
    try {
        if (pMedia >= 6) {
            return "Aprovado";
        } else {
            return "Reprovado";
        }
    } catch (error) {
        throw new Error(`Erro ao solicitar situação do aluno ${error.message}`);

    }
}

app.post('/alunos', async (req, res) => {
    try {
        const { nome, notas } = req.body;
        const { nome: nomeValido, notas: notasValidas } = await validarDados(nome, notas);
        const media = await calcularMedia(notasValidas);
        const situacao = await verificarSituacao(media);

        return res.status(201).json({ nome: nome, media: parseFloat(media.toFixed(2)), situacao: situacao, message: `Média de ${nome} calculada com sucesso.` });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação', errorMessage: error.message });
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});