import React, { useState, useEffect } from 'react';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import HelpWithChoice from '../../components/help-with-choice/help-with-choice';

import CareerHeroSection from './career-hero-section/career-hero-section';
import CareerWaySection from './career-way-section/career-way-section';
import CareerVacanciesSection from './career-vacancies-section/career-vacancies-section';
import CareerStoriesSection from './career-stories-section/career-stories-section';
import CareerFeaturesSection from './career-features-section/career-features-section';

import styles from './career-page.module.css';

const CareerPage = () => {
  const [careerData, setCareerData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/career-info')
      .then(res => res.json())
      .then(data => setCareerData(data))
      .catch(err => console.error('Error fetching career data:', err));
  }, []);

  if (!careerData) return <div className={styles.loader}>Загрузка Карьерного центра...</div>;

  const formContent = {
    bubble_title: 'Спросить о трудоустройстве',
    bubble_desc: 'Оставьте заявку и наши специалисты свяжутся с вами, ответят на все вопросы и зарегистрируют вас на обучение'
  };

  return (
    <div className={styles.careerWrapper}>
      <Header />
      <main>
        <CareerHeroSection stats={careerData.stats} />
        <CareerWaySection />
        <CareerVacanciesSection vacancies={careerData.vacancies} partners={careerData.partners} />
        <CareerStoriesSection stories={careerData.stories} />
        <CareerFeaturesSection />
        <HelpWithChoice content={formContent} />
      </main>
      <Footer />
    </div>
  );
};

export default CareerPage;