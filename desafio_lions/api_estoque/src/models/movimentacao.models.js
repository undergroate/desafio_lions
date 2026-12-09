import mongoose,{Types} from "mongoose";

const movimentacaoSchema = new mongoose.Schema(
    {
        produtoId: {
            type: Types.ObjectId,
            ref: 'Produto',
            required: true
        },
        usuarioId: {
            type: Types.ObjectId,
            ref: 'Usuario',
            required: true
        },
        tipo: {
            type: String,
            enum: ['entrada', 'saida'],
            required: true,
            lowercase: true,
            trim: true
        },
        quantidade: {
            type: Number,
            required: true,
            min: 1
        }

    },
    {timestamps: true}
);

const Movimentacao = mongoose.model('Movimentacao', movimentacaoSchema);
export default Movimentacao;
        