import mongoose from 'mongoose';

const produtoSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true
        },
        preco: {
            type: Number,
            required: true,
            min: 0
        },
        quantidade: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        }
    },
    {timestamps: true}
);


const Produto = mongoose.model('Produto', produtoSchema);
export default Produto;