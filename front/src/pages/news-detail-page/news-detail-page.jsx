import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/header/header';
import styles from './news-detail-page.module.css';
import Footer from '../../components/footer/footer';
import HelpWithChoice from '../../components/help-with-choice/help-with-choice';

const NewsDetailPage = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`http://localhost:5000/api/news/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setNews(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className={styles.center}>Загрузка новости...</div>;
  if (!news) return <div className={styles.center}>Новость не найдена.</div>;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return `${d.getDate()} ноября ${d.getFullYear()}`; 
  };

  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.container}>
        <nav className={styles.breadcrumbs}>Главная → Новости</nav>
        <h1 className={styles.mainTitle}>{news.title}</h1>
        <span className={styles.dateMeta}>{formatDate(news.publication_date)}</span>

        <section className={styles.articleBody}>
          <p className={styles.paragraph}>{news.intro_text}</p>
          
          {
}
          <div className={styles.interactiveMediaContainer}>
            <div className={styles.shapeTriangle}>▲</div>
            <div className={styles.imageFrame}>
              <img src={news.main_image_url} alt={news.title} className={styles.heroImg} />
            </div>
            <div className={styles.shapeCross}>✕</div>
          </div>

          <p className={styles.paragraph}>{news.body_text_part1}</p>
          <p className={styles.paragraph}>{news.body_text_part2}</p>
        </section>

      </div>
      <HelpWithChoice/>
      <Footer/>
    </div>
  );
};

export default NewsDetailPage;