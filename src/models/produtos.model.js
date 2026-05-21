const db = require('../config/db');

exports.buscarTodos = async () => {
    const [rows] = await db.promise().query('SELECT * FROM produtos');
    return rows;
};

exports.criar = async ({nome, descricao, valor}) => {
    const [result] = await db.promise().query(
        'INSERT INTO produtos (nome, descricao, valor) VALUES (?, ?, ?)',
        [nome, descricao, valor]
    );
    return result.insertId;
};

exports.atualizar = async (id, {nome, descricao, valor}) => {
    await db.promise().query(
        'UPDATE produtos SET nome = ?, descricao = ?, valor = ? WHERE id = ?',
        [nome, descricao, valor, id]
    );
};

exports.deletar = async (id) => {
    await db.promise().query(
        'DELETE FROM produtos WHERE id = ?',
        [id]
    );
};

exports.buscarPorId = async (id) =>{
    const [rows] = await db.promise().query(
        'SELECT * FROM produtos WHERE id = ?',
        [id]
    );
    return rows[0];
};