-- Пользователи форума.
CREATE TABLE IF NOT EXISTS op_users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Справочник типов постов.
CREATE TABLE IF NOT EXISTS ref_post_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Посты с указанием автора и типа.
CREATE TABLE IF NOT EXISTS op_posts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES op_users(id),
    type_id INTEGER NOT NULL REFERENCES ref_post_types(id),
    title VARCHAR(200) NOT NULL,
    text TEXT NOT NULL
);

-- Комментарии автоматически удаляются вместе с постом.
CREATE TABLE IF NOT EXISTS op_comments (
    id SERIAL PRIMARY KEY,
    post_id INTEGER NOT NULL REFERENCES op_posts(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES op_users(id),
    text TEXT NOT NULL
);

-- Уникальное ограничение допускает одну реакцию пользователя на пост.
CREATE TABLE IF NOT EXISTS op_reactions (
    id SERIAL PRIMARY KEY,
    post_id INTEGER NOT NULL REFERENCES op_posts(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES op_users(id),
    type VARCHAR(30) NOT NULL,
    UNIQUE (post_id, user_id)
);

-- Представление объединяет посты, пользователей и типы постов.
CREATE OR REPLACE VIEW v_posts AS
SELECT p.id, p.user_id, p.type_id, p.title, p.text,
       u.name AS author, t.name AS category
FROM op_posts p
JOIN op_users u ON u.id = p.user_id
JOIN ref_post_types t ON t.id = p.type_id;

-- Функция получения списка постов с информацией об авторе и типе.
CREATE OR REPLACE FUNCTION get_posts()
RETURNS SETOF v_posts
LANGUAGE SQL AS $$
    SELECT * FROM v_posts ORDER BY id DESC;
$$;

-- Функция добавления нового поста. Возвращает созданную запись.
CREATE OR REPLACE FUNCTION create_post(
    p_user_id INTEGER, p_type_id INTEGER, p_title VARCHAR, p_text TEXT
)
RETURNS SETOF op_posts
LANGUAGE SQL AS $$
    INSERT INTO op_posts (user_id, type_id, title, text)
    VALUES (p_user_id, p_type_id, p_title, p_text)
    RETURNING *;
$$;
