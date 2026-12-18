import { useState } from 'react';
import { UserCard } from './UserCard';
import { Button } from './Button';

export const ProfileCarousel = ({ profiles, favorites = [], onToggleFavorite }) => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? profiles.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === profiles.length - 1 ? 0 : i + 1));

  const current = profiles[index];
  const isFav = favorites.some((f) => f.email === current.email);

  return (
    <div className="carousel-box">
      <Button variant="secondary" onClick={prev}>{'\u2039'}</Button>
      <div className="carousel-card">
        <UserCard
          avatar={current.avatar}
          name={current.name}
          email={current.email}
          role={current.role}
          isFavorite={isFav}
          onToggleFavorite={() => onToggleFavorite(current)}
        />
      </div>
      <Button variant="secondary" onClick={next}>{'\u203A'}</Button>
    </div>
  );
};