import { useState } from 'react';
import './Contacts.css';
export default function Contacts() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Спасибо! Ваша заявка отправлена. Я свяжусь с вами в течение суток.');
    setForm({ name: '', email: '', message: '' });
  };
  return (
    <div className="container contacts">
      <h2>Контакты</h2>
      <div className="contacts__grid">
        <div className="contacts__info">
          <p><strong>Телефон:</strong> +7 (999) 123-45-67</p>
          <p><strong>Email:</strong> photo@lenslight.ru</p>
          <p><strong>Адрес студии:</strong> Москва, ул. Творческая, д. 12</p>
          <p className="contacts__note">Работаю по всей России. Выезд обсуждается индивидуально.</p>
        </div>
        <form className="contacts__form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Ваше имя" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input type="email" placeholder="Email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <textarea placeholder="Расскажите о проекте" rows="5" required value={form.message} onChange={e => setForm({...form, message: e.target.value})}></textarea>
          <button type="submit" className="btn">Отправить заявку</button>
        </form>
      </div>
    </div>
  );
}