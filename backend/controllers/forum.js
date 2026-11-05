const repository = require('../repositories/forum');

// проверяем поля запроса
function valid(entity, body) {
    return repository.tables[entity].fields.every(field => {
        if (field.endsWith('_id')) {
            return Number.isInteger(body[field]) && body[field] > 0;
        }

        return typeof body[field] === 'string' && body[field].trim() !== '';
    });
}

// получаем все записи
async function getAll(req, res, next) {
    try {
        res.json(await repository.getAll(req.params.entity));
    } catch (error) {
        next(error);
    }
}

// получаем запись по id
async function getOne(req, res, next) {
    try {
        const item = await repository.getOne(req.params.entity, req.params.id);
        if (!item) return res.status(404).json({ error: 'запись не найдена' });
        res.json(item);
    } catch (error) {
        next(error);
    }
}

// добавляем запись
async function create(req, res, next) {
    try {
        const entity = req.params.entity;
        if (!valid(entity, req.body || {})) {
            return res.status(400).json({ error: 'неверные данные' });
        }
        res.status(201).json(await repository.create(entity, req.body));
    } catch (error) {
        next(error);
    }
}

// меняем запись
async function update(req, res, next) {
    try {
        const entity = req.params.entity;
        if (!valid(entity, req.body || {})) {
            return res.status(400).json({ error: 'неверные данные' });
        }

        const item = await repository.update(entity, req.params.id, req.body);
        if (!item) return res.status(404).json({ error: 'запись не найдена' });
        res.json(item);
    } catch (error) {
        next(error);
    }
}

// удаляем запись
async function remove(req, res, next) {
    try {
        const count = await repository.remove(req.params.entity, req.params.id);
        if (!count) return res.status(404).json({ error: 'запись не найдена' });
        res.sendStatus(204);
    } catch (error) {
        next(error);
    }
}

module.exports = { getAll, getOne, create, update, remove };
