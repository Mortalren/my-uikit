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
import { MapWidget } from './components/MapWidget';

const ShowcasePage = ({ email, onSaveEmail }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputVal, setInputVal] = useState(email);
  const [page, setPage] = useState(1);

  return (
    <div>
      <h1>UI Kit — Витрина на JS</h1>

      <section>
        <h2>1. Кнопки и иконки</h2>
        <div className="row">
          <Button variant="primary"><Icon name="Check" /> Подтвердить</Button>
          <Button variant="secondary"><Icon name="Settings" /> Настройки</Button>
        </div>
      </section>

      <section>
        <h2>2. Форма, инпут и модальное окно</h2>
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
        <h2>3. Вкладки (Tabs), Аккордеон и Слайдер</h2>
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
                    <div style={{ padding: '40px', background: '#f1f5f9', textAlign: 'center' }}>Слайд 1</div>,
                    <div style={{ padding: '40px', background: '#e2e8f0', textAlign: 'center' }}>Слайд 2</div>,
                  ]}
                />
              ),
            },
          ]}
        />
      </section>

      <section>
        <h2>4. Пагинация (Страница {page})</h2>
        <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
      </section>

      <section>
        <h2>5. Карта</h2>
        <MapWidget center={[55.0302, 82.9204]} markerText="Новосибирск" />
      </section>
    </div>
  );
};

export function App() {
  const [userEmail, setUserEmail] = useState('');

  return (
    <BrowserRouter>
      <nav className="row" style={{ marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid #cbd5e1' }}>
        <Link to="/">Витрина</Link>
        <Link to="/profile">Профиль ({userEmail || 'Гость'})</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ShowcasePage email={userEmail} onSaveEmail={setUserEmail} />} />
        <Route path="/profile" element={<div><h2>Профиль</h2><p>Сохраненный Email: {userEmail || 'пусто'}</p></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;