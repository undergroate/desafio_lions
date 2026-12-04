import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: [true, "o nome é obrigatório"],
            trim: true,
            minlength: [3, "o nome deve ter no mínimo 3 caracteres"]
        },
         email: {
        type: String,
        required: [true, "o email é obrigatório"],
        trim: true,
        unique: true,
        lowercase: true
         },
    senhaHash: {
        type: String,
        required: [true, "a senha é obrigatória"],
        //select: false
     }
    }

    
    , {
    timestamps: true
    }
);


const Usuario = mongoose.model('Usuario', usuarioSchema);
export default Usuario;