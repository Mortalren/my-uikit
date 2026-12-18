import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Form } from './components/Form';
import { Modal } from './components/Modal';
import { Pagination } from './components/Pagination';
import { Slider } from './components/Slider';
import { Accordion } from './components/Accordion';
import { Tabs } from './components/Tabs';
import { Icon } from './components/Icon';
import { Avatar } from './components/Avatar';
import { UserCard } from './components/UserCard';
import { RegisterForm } from './components/RegisterForm';
import { ProfileCarousel } from './components/ProfileCarousel';
import { ThemeToggle } from './components/ThemeToggle';
import jasonImg from './assets/Jason_Todd_Hush_vol.2.jpg';
import johnnyImg from './assets/Johnny_mk1.webp';

const characters = [
  { name: 'Jason Todd', email: 'redhood@gotham.com', role: 'Антигерой', avatar: jasonImg },
  { name: 'Johnny Cage', email: 'cage@hollywood.com', role: 'Боец MK', avatar: johnnyImg },
];

const ShowcasePage = ({ email, onSaveEmail, favorites, onToggleFavorite }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputVal, setInputVal] = useState(email);
  const [page, setPage] = useState(1);
  const [registeredUser, setRegisteredUser] = useState(null);

  return (
    <div>
      <h1>UIKit</h1>

      <section>
        <h2>Кнопки и иконки</h2>
        <div className="row">
          <Button variant="primary"><Icon name="Check" /> Подтвердить</Button>
          <Button variant="secondary"><Icon name="Settings" /> Настройки</Button>
        </div>
      </section>

      <section>
        <h2>Форма, инпут и модальное окно</h2>
        <p>Текущий Email: <strong>{email || 'не задан'}</strong></p>
        <Button onClick={() => setIsModalOpen(true)}>Открыть форму</Button>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ввод данных">
          <Form onSubmit={() => { onSaveEmail(inputVal); setIsModalOpen(false); }}>
            <Input
              label="Email"
              type="email"
              required
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <Button type="submit">Сохранить</Button>
          </Form>
        </Modal>
      </section>

      <section>
        <h2>Регистрация с SHA-256 хэшем и профиль</h2>
        {registeredUser ? (
          <div>
            <UserCard
              avatar={jasonImg}
              name={registeredUser.name}
              email={registeredUser.email}
              role="Новый участник"
              onAction={() => setRegisteredUser(null)}
            />
            <small>Хэш пароля: <code>{registeredUser.passwordHash.slice(0, 24)}...</code></small>
          </div>
        ) : (
          <RegisterForm onRegister={(user) => setRegisteredUser(user)} />
        )}
      </section>

      <section>
        <h2>Листание профилей</h2>
        <ProfileCarousel
          profiles={characters}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      </section>

      <section>
        <h2>Вкладки, Аккордеон и Слайдер</h2>
        <Tabs
          tabs={[
            {
              id: 'faq',
              label: 'Аккордеон',
              content: (
                <Accordion
                  items={[
                    { title: 'Вопрос 1', content: 'Ответ на первый вопрос.' },
                    { title: 'Вопрос 2', content: 'Ответ на второй вопрос.' },
                  ]}
                />
              ),
            },
            {
              id: 'slider',
              label: 'Слайдер',
              content: (
                <Slider
                  items={[
                    <div className="slide-card">Слайд 1</div>,
                    <div className="slide-card-alt">Слайд 2</div>,
                  ]}
                />
              ),
            },
          ]}
        />
      </section>

      <section>
        <h2>Аватарки персонажей</h2>
        <div className="row">
          <Avatar src={jasonImg} name="Jason Todd" />
          <Avatar src={johnnyImg} name="Johnny Cage" />
        </div>
      </section>

      <section>
        <h2>Пагинация ({page})</h2>
        <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
      </section>
    </div>
  );
};

export function App() {
  const [userEmail, setUserEmail] = useState('');
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (profile) => {
    setFavorites((prev) =>
      prev.some((item) => item.email === profile.email)
        ? prev.filter((item) => item.email !== profile.email)
        : [...prev, profile]
    );
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Главная страница</Link>
        <Link to="/profile">
          Профиль ({userEmail || 'Гость'}) Избранное: {favorites.length}
        </Link>
        <ThemeToggle />
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <ShowcasePage
              email={userEmail}
              onSaveEmail={setUserEmail}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <div>
              <h2>Профиль</h2>
              <p>Email: <strong>{userEmail || 'пусто'}</strong></p>

              <h3>Избранные персонажи ({favorites.length})</h3>
              {favorites.length === 0 ? (
                <p>Список пуст. Нажмите "В избранное" на главной странице.</p>
              ) : (
                favorites.map((fav) => (
                  <UserCard
                    key={fav.email}
                    avatar={fav.avatar}
                    name={fav.name}
                    email={fav.email}
                    role={fav.role}
                    isFavorite={true}
                    onToggleFavorite={() => toggleFavorite(fav)}
                  />
                ))
              )}
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;