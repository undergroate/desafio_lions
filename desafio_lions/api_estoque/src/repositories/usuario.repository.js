import Usuario from "../models/usuario.models.js";     

async function criar(dadosDoUsuario) {
    return await Usuario.create(dadosDoUsuario);
}

async function buscarPorId(id) {
    return await Usuario.findById(id);
}

async function buscarPorEmail(email) {
    const query = await Usuario.findOne({ email: email.trim().toLowerCase() });

    return query.isSelected('senhaHash');
}

const usuarioRepository = {
    criar,
    buscarPorId,
    buscarPorEmail
};

export default usuarioRepository;
