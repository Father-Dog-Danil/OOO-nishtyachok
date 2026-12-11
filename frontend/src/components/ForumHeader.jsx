import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function ForumHeader({ users, userId, onUserChange }) {
  return (
    <header>
      <div className="header-inner">
        <Link className="brand" to="/">Форум</Link>
        <nav aria-label="Разделы сайта">
          <NavLink to="/" end>Темы</NavLink>
          <NavLink to="/manage">Справочники</NavLink>
        </nav>
        <label className="user-select">
          Пользователь
          <select value={userId} onChange={event => onUserChange(Number(event.target.value))} disabled={!users.length}>
            {!users.length && <option value={0}>Нет пользователей</option>}
            {users.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
          </select>
        </label>
      </div>
    </header>
  );
}
