-- Начальные пользователи форума.
INSERT INTO op_users (id, name) VALUES
    (1, 'Даня'), (2, 'Юля'), (3, 'Злата'), (4, 'Настя')
ON CONFLICT DO NOTHING;

-- Заполнение справочника разделов.
INSERT INTO ref_post_types (id, name) VALUES
    (1, 'Общение'), (2, 'Учёба'), (3, 'Вопросы')
ON CONFLICT DO NOTHING;

-- Демонстрационные посты, комментарии и реакции.
INSERT INTO op_posts (id, user_id, type_id, title, text) VALUES
    (1, 1, 1, 'Добро пожаловать на форум', 'Здесь можно делиться новостями, создавать темы и общаться.'),
    (2, 2, 2, 'Обсуждение учебного проекта', 'Кто уже приступил к выполнению работы?')
ON CONFLICT DO NOTHING;

INSERT INTO op_comments (id, post_id, user_id, text) VALUES
    (1, 1, 2, 'Привет всем!'), (2, 2, 3, 'Уже начали.')
ON CONFLICT DO NOTHING;

INSERT INTO op_reactions (id, post_id, user_id, type) VALUES
    (1, 1, 2, 'like')
ON CONFLICT DO NOTHING;

-- Синхронизация последовательностей после вставки записей с заданными ID.
SELECT setval('op_users_id_seq', COALESCE((SELECT MAX(id) FROM op_users), 1));
SELECT setval('ref_post_types_id_seq', COALESCE((SELECT MAX(id) FROM ref_post_types), 1));
SELECT setval('op_posts_id_seq', COALESCE((SELECT MAX(id) FROM op_posts), 1));
SELECT setval('op_comments_id_seq', COALESCE((SELECT MAX(id) FROM op_comments), 1));
SELECT setval('op_reactions_id_seq', COALESCE((SELECT MAX(id) FROM op_reactions), 1));
