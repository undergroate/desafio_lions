function tratarErro(err, req, res, next) {
    res.status(err.status || 500).json({mensagem: err.message });
}

export default tratarErro;