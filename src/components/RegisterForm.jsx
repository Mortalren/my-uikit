import { useState } from 'react';
import { Form } from './Form';
import { Input } from './Input';
import { Button } from './Button';
import { hashPassword } from '../utils/hash';

export const RegisterForm = ({ onRegister }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (password.length < 6) {
      setError('Пароль должен быть не короче 6 символов');
      return;
    }
    setError('');
    const passwordHash = await hashPassword(password);
    onRegister({ name, email, passwordHash });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input label="Имя" placeholder="Jason Todd" required value={name} onChange={(e) => setName(e.target.value)} />
      <Input label="Email" type="email" placeholder="jason@gotham.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <Input label="Пароль" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p><mark>{error}</mark></p>}
      <Button type="submit">Зарегистрироваться</Button>
    </Form>
  );
};