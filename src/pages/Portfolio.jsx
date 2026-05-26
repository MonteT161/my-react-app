import './Portfolio.css';
const projects = [
  { id: 1, title: 'Свадьба в усадьбе', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&auto=format&fit=crop&q=60' },
  { id: 2, title: 'Портреты в студии', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60' },
  { id: 3, title: 'Репортаж выставки', img: 'https://shr-tlt.ru/images/stories/novosti/vistavki/2024/toliatti_gorod_hudojnikov_14112024/1.jpg' },
  { id: 4, title: 'Коммерция: Одежда', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&auto=format&fit=crop&q=60' },
  { id: 5, title: 'Love Story в парке', img: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=400&auto=format&fit=crop&q=60' },
  { id: 6, title: 'Архитектура и свет', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=60' }
];

export default function Portfolio() {
  return (
    <div className="container portfolio">
      <h2>Портфолио</h2>
      <p className="portfolio__desc">Подборка избранных работ. Каждый проект — это уникальная история.</p>
      <div className="gallery">
        {projects.map(p => (
          <article key={p.id} className="gallery__item">
            <img src={p.img} alt={p.title} />
            <div className="gallery__caption"><h3>{p.title}</h3></div>
          </article>
        ))}
      </div>
    </div>
  );
}