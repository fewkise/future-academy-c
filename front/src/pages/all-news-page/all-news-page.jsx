import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/header/header';
import styles from './all-news-page.module.css';
import Footer from '../../components/footer/footer';
import HelpWithChoice from '../../components/help-with-choice/help-with-choice';

const AllNewsPage = () => {
  const [newsList, setNewsList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/news')
      .then((res) => res.json())
      .then((data) => setNewsList(data))
      .catch((err) => console.error('Error fetching news:', err));
  }, []);

  const formatDate = (dateStr) => {
    const months = ['ноября', 'декабря', 'января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября'];
    const d = new Date(dateStr);
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.container}>
        <div className={styles.breadcrumbs}>Главная → Новости</div>
        <h1 className={styles.pageTitle}>Новости ХОД Future Academy</h1>

        <div className={styles.grid}>
          {newsList.map((item) => (
            <article 
              key={item.id} 
              className={styles.card}
              onClick={() => navigate(`/news/${item.id}`)} 
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.imgWrapper}>
                <img src={item.main_image_url || 'placeholder.jpg'} alt={item.title} className={styles.image} />
              </div>
              <div className={styles.content}>
                <span className={styles.date}>{formatDate(item.publication_date)}</span>
                <h2 className={styles.cardTitle}>{item.title}</h2>
                <p className={styles.intro}>{item.intro_text}</p>
                <button className={styles.linkBtn} type="button">
                  Подробнее <span className={styles.arrow}>➔</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        
      </div>
      <HelpWithChoice/>
      <Footer/>
    </div>
  );
};

export default AllNewsPage;