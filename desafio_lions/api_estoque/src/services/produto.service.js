import produtoRepository from '../repositories/produto.repository.js';

async function cadastrar(produto) {
    
    
    const novoProduto ={
        nome: produto.nome,
        preco: produto.preco,
    };
    
    return await produtoRepository.cadastrar(novoProduto);

}
async function listar() {
    return await produtoRepository.consultar();
}


const produtoService = {
    cadastrar,
    listar
};


export default produtoService;