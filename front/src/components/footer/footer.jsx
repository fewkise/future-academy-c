import React from 'react'
import styles from './footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.infoBlock}>
          <img src="http://localhost:5000/uploads/logo-white.png" alt="Logo" className={styles.logo} />
          <a href="tel:88009503398" className={styles.phone}>8 800 950-33-98</a>
          <p className={styles.address}>г. Москва, ул. Ленина, д. 50</p>
          <a href="mailto:info@hodfutureacademy.ru" className={styles.email}>info@hodfutureacademy.ru</a>
          
          <div className={styles.socials}>
            <a href="https://vk.com" target="_blank" rel="noreferrer">
              <img src="http://localhost:5000/uploads/vk.png" alt="VK" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <img src="http://localhost:5000/uploads/instagram.png" alt="Instagram" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <img src="http://localhost:5000/uploads/facebook.png" alt="Facebook" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <img src="http://localhost:5000/uploads/youtube.png" alt="YouTube" />
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer">
              <img src="http://localhost:5000/uploads/telegram.png" alt="Telegram" />
            </a>
          </div>
          
          <p className={styles.copy}>© ХОД, Future Academy</p>
        </div>
        
        <div className={styles.linksGrid}>
          <div className={styles.column}>
            <h3>Детям</h3>
            <a href="#/">Робототехника</a>
            <a href="#/">Создание игр</a>
            <a href="#/">Программирование</a>
            <a href="#/">Мультимедиа</a>
            <a href="#/">Soft skills</a>
          </div>
          <div className={styles.column}>
            <h3>Подросткам</h3>
            <a href="#/">Web-разработка</a>
            <a href="#/">Прикладное программирование</a>
            <a href="#/">Графическое моделирование</a>
            <a href="#/">Game Development</a>
            <a href="#/">Soft skills</a>
          </div>
          <div className={styles.column}>
            <h3>Взрослым</h3>
            <a href="#/">Разработчик игр на Unity</a>
            <a href="#/">Разработка ПО</a>
            <a href="#/">Графический Дизайн</a>
            <a href="#/">Тестировщик ПО</a>
            <a href="#/">Интернет Маркетинг</a>
          </div>
          <div className={styles.column}>
            <h3>Информация</h3>
            <a href="/about-academy">Об академии</a>
            <a href="#/">Мероприятия</a>
            <a href="#/">Новости</a>
            <a href="#/">База знаний</a>
            <a href="#/">Контакты</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer