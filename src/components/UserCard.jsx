import { Avatar } from './Avatar';

export const UserCard = ({ avatar, name, email, role = 'Пользователь', isFavorite, onToggleFavorite, onAction }) => (
  <article>
    <div className="row">
      <Avatar src={avatar} name={name} />
      <div>
        <strong>{name}</strong>
        <div><small>{email}</small></div>
        <mark>{role}</mark>
      </div>
    </div>
    <div className="row">
      {onToggleFavorite && (
        <button className={isFavorite ? 'primary' : 'secondary'} onClick={onToggleFavorite}>
          {isFavorite ? '\u2665 В избранном' : '\u2661 В избранное'}
        </button>
      )}
      {onAction && (
        <button className="secondary" onClick={onAction}>Выйти</button>
      )}
    </div>
  </article>
);