const model = require('../models/produtos.model');

exports.listar = async(req, res, next) => {
    try {
        const produtos = await model.buscarTodos();
        res.json(produtos);
    } catch (err) {
        next(err);
    }
};

exports.criar = async (req, res, next) => {
    try{
        const {nome, descricao, valor} = req.body;
        console.log(req.body, "req.body");
        console.log({nome,descricao,valor}, 'nome, descricao e valor');
        const id = await model.criar({nome,descricao,valor});
        res.status(201).json({id, nome,descricao,valor});
    } catch(err) {
        next(err);
    }
};

exports.atualizar = async (req, res, next) => {
    try{
        const {nome, descricao, valor} = req.body;
        await model.atualizar(req.params.id, {nome, descricao, valor});
        res.json({mensagem:'Produto atualizado'});
        console.log('Produto atualizado')
    } catch(err) {
      next(err);
    }
};

exports.deletar = async (req, res, next) => {
    try{
        await model.deletar(req.params.id);
        res.json({mensagem: 'Produto removido'});
    } catch(err) {
        next(err);
    }
};

exports.buscarPorId = async(req, res, next) => {
    try{
        const produtos = await model.buscarPorId(req.params.id);
        if(!produtos) return res.status(404).json({erro: 'Produto não encontrado'});
        res.json(produtos);
    } catch(err) {
        next(err);
    }
};