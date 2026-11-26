import express from 'express';
// Importar a conexão do banco de dados
import conexao from './db.js'
 
const app = express();
const PORTA = 3000;
 
app.use(express.json())
 
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})
 

app.get("/produtos", async (req, res) =>{
    try {
        // executar a consulta SQL para selecionar todas as linhas da tabela produtos
        // a desestruturação [linhas] pega apenas o array de registros retornados pelo banco
        const [linhas] = await conexao.query('select * from produtos')
        // retorna os produtos encontrados em formato JSON
        res.json(linhas);
    } catch (erro) {
        // se ocorrer algum erro na consulta ou na conexao, retona status 500(Erro interno do servidor)
        res.status(500).json({
            mensagem: "Erro ao buscar produto"
        })
    }
})

app.post('/produtos', async (req, res) => {
    // capturar os dados enviados no corpo da requisição
    const {nome, preco} = req.body
    try {
        // comando SQL com '?' para evitar SQL Injection
        const SQL = 'insert into produtos (nome, preco) values (?,?)';
        // executa o INSERT passando os valores correspondente aos '?'
        const [resultado] = await conexao.query(SQL,[nome,preco])
        
        res.status(201).json({
            mensagem:'Produto cadastrado com sucesso',
            produto: {
                id: resultado.insertId,
                nome,
                preco
            }
        })
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar o produto'
        })
    }
})