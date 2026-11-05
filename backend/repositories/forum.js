const pool = require('./pool');

// таблицы и их поля
const tables = {
    users: { name: 'op_users', fields: ['name'] },
    'post-types': { name: 'ref_post_types', fields: ['name'] },
    posts: { name: 'op_posts', fields: ['user_id', 'type_id', 'title', 'text'] },
    comments: { name: 'op_comments', fields: ['post_id', 'user_id', 'text'] },
    reactions: { name: 'op_reactions', fields: ['post_id', 'user_id', 'type'] }
};

// получаем список записей
async function getAll(entity) {
    // для постов вызываем функцию из бд
    if (entity === 'posts') {
        const result = await pool.query('SELECT * FROM get_posts()');
        return result.rows;
    }

    const result = await pool.query('SELECT * FROM ' + tables[entity].name + ' ORDER BY id');
    return result.rows;
}

// ищем запись по id
async function getOne(entity, id) {
    const result = await pool.query('SELECT * FROM ' + tables[entity].name + ' WHERE id = $1', [id]);
    return result.rows[0];
}

// создаем запись
async function create(entity, body) {
    const table = tables[entity];
    const values = table.fields.map(field => body[field]);
    // готовим параметры для запроса
    const placeholders = table.fields.map((field, index) => '$' + (index + 1));

    if (entity === 'posts') {
        const result = await pool.query('SELECT * FROM create_post($1, $2, $3, $4)', values);
        return result.rows[0];
    }

    const sql = 'INSERT INTO ' + table.name + ' (' + table.fields.join(', ') +
        ') VALUES (' + placeholders.join(', ') + ') RETURNING *';
    const result = await pool.query(sql, values);
    return result.rows[0];
}

// обновляем поля записи
async function update(entity, id, body) {
    const table = tables[entity];
    const values = table.fields.map(field => body[field]);
    const fields = table.fields.map((field, index) => field + ' = $' + (index + 1));

    values.push(id);
    const sql = 'UPDATE ' + table.name + ' SET ' + fields.join(', ') +
        ' WHERE id = $' + values.length + ' RETURNING *';
    const result = await pool.query(sql, values);
    return result.rows[0];
}

// удаляем запись по id
async function remove(entity, id) {
    const result = await pool.query('DELETE FROM ' + tables[entity].name + ' WHERE id = $1', [id]);
    return result.rowCount;
}

module.exports = { tables, getAll, getOne, create, update, remove };
