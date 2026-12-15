import express from 'express';
import autenticar from './middlewares/autenticacao.middlewares.js';
import tratarErro from './middlewares/erro.middleware.js';
import { criarErro } from './utils/criarerro.js';
import usuarioService from './services/usuario.service.js';
import authService from './services/auth.service.js';
import produtoService from './services/produto.service.js';
import movimentacaoService from './services/movimentacao.service.js';



const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send("bem vindo a api de estoque");
});

app.get('/teste-erro', (req, res) => {
  throw criarErro('Erro de teste', 400);
});





// rotas de usuários
app.post('/usuario', async (req, res, next) => {
  try {
    const dados = req.body;

    const usuario = await usuarioService.criarUsuario(dados);

    return res.status(201).json(usuario);

    
  } catch (error) {
  return next(error);
  }
});



//rota de login
app.post('/login', async (req, res, next) => {
  try {
   const dados = req.body;
   
   const resultado = await authService.login(dados.email, dados.senha); 

   return res.status(200).json(resultado);

  } catch (error) {
    return next(error);
  }
});

// rota de produtos
app.post('/produto',autenticar, async (req, res, next) => {
  try {
    const dados = req.body;

    const produto = await produtoService.cadastrar(dados);

    return res.status(201).json(produto);

  } catch (error) {
    console.log(error);
    return next(error);
  }
});

app.get('/produto', autenticar, async (req, res, next) => {
  try {
    const produtos = await produtoService.listar();

    return res.status(200).json(produtos);

 } catch (error) {
    return next(error);
  }
});

//rota de busca de produto por movimentação
app.get('/movimentacao/:id', autenticar, async (req, res, next) => {
  try {
    const id = req.query.nome;

    const movimentacao = await movimentacaoService.buscarPorNomeProduto(nome);

    return res.status(200).json(movimentacao);

  } catch (error) {
    return next(error);
  }
});





// rotas de movimentações de produtos
app.post('/movimentacao', autenticar, async (req, res, next) => {
  try {
    const dados = req.body;
    const usuarioId = req.usuario.id;

const movimentacao = await movimentacaoService.cadastrar(dados, usuarioId);

return res.status(201).json(movimentacao);
  }catch (error) {
    console.error(error);
    return next(error);
  }
});




app.use(tratarErro);

export default app;