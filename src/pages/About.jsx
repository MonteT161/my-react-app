import './About.css';
export default function About() {
  return (
    <div className="container about">
      <h2>Обо мне</h2>
      <div className="about__content">
        <img src="https://images.unsplash.com/photo-1552168324-d612d77725e3?w=400&auto=format&fit=crop&q=60" alt="Фотограф за работой" className="about__photo" />
        <div className="about__text">
          <p>Меня зовут Алексей Волков. Я занимаюсь коммерческой и художественной фотографией более 7 лет. Мой подход строится на поиске искренних эмоций и работе с естественным светом.</p>
          <p>Сотрудничал с локальными брендами, свадебными агентствами и частными клиентами. Верю, что каждый кадр должен быть не просто красивым, но и несущим смысл.</p>
          <ul className="about__list">
            <li>Образование: Школа фотографии «Импульс»</li>
            <li>Опыт: 300+ завершённых проектов</li>
            <li>Техника: Sony A7IV, набор объективов Zeiss</li>
          </ul>
        </div>
      </div>
    </div>
  );
}