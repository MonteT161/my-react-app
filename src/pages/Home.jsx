import { Link } from 'react-router-dom';
import './Home.css';
export default function Home() {
  return (
    <section className="home">
      <div className="container home__hero">
        <h1>Свет, который рассказывает историю</h1>
        <p className="home__subtitle">Профессиональная фотосъёмка в Москве: портреты, свадьбы, коммерция.</p>
        <Link to="/portfolio" className="btn">Смотреть работы</Link>
      </div>
      <div className="container home__features">
        <div className="feature"><h3> Студийный свет</h3><p>Контроль каждого блика и тени</p></div>
        <div className="feature"><h3> Оперативность</h3><p>Готовые фото за 3–5 дней</p></div>
        <div className="feature"><h3> Комфорт</h3><p>Естественная атмосфера на съёмке</p></div>
      </div>
    </section>
  );
}