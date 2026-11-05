const express = require('express');
const controller = require('../controllers/forum');

const router = express.Router();
const entities = ['users', 'posts', 'post-types', 'comments', 'reactions'];

// проверяем название сущности
router.param('entity', (req, res, next, entity) => {
    if (!entities.includes(entity)) {
        return res.status(404).json({ error: 'сущность не найдена' });
    }
    next();
});

// маршруты для работы с данными
router.get('/:entity', controller.getAll);
router.get('/:entity/:id', controller.getOne);
router.post('/:entity', controller.create);
router.put('/:entity/:id', controller.update);
router.delete('/:entity/:id', controller.remove);

module.exports = router;
