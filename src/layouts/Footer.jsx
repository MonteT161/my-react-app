import './Footer.css';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} Lens & Light. Все права защищены.</p>
        <div className="footer__socials">
          <a href="#">Telegram</a> • <a href="#">Instagram</a> • <a href="#">Email</a>
        </div>
      </div>
    </footer>
  );
}