import jwt from 'jsonwebtoken';

import { criarErro } from '../utils/criarerro.js';

import { compareHashedPassword } from '../utils/hash-password.js';

import usuariorepository from '../repositories/usuario.repository.js';


function gerarToken(usuario) {

    if(!process.env.JWT_SECRET) {
        throw criarErro('JWT_SECRET não definido no arquivo .env', 500);
    }

    const dadosDoToken = {
        id: usuario._id.toString(),
        email: usuario.email
    };


    const opcoesDoToken = {
        expiresIn: '30m'
    };


    const token = jwt.sign(
        dadosDoToken,
        process.env.JWT_SECRET,
        opcoesDoToken       
    )

    return token;

}

async function login(email, senha) {
    const usuario = await usuariorepository.buscarPorEmail(email);
    
    if(!usuario) {
        throw criarErro('email ou senha incorretos', 404);
    }

    const senhaCorreta = await compareHashedPassword(senha, usuario.senhaHash);

    if(!senhaCorreta) {
        throw criarErro('email ou senha incorretos', 401);
    }

    return{
        token: gerarToken(usuario)
    };

}

const authService = {
    login
};

export default authService;
    