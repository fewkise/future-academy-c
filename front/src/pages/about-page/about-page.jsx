import React, { useState, useEffect } from 'react';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';

import AboutHeroSection from './about-hero-section/about-hero-section';
import AboutFounderSection from './about-founder-section/about-founder-section';
import AboutTeamSection from './about-team-section/about-team-section';
import AboutProgramsSection from './about-programs-section/about-programs-section';
import AboutInteractiveSection from './about-interactive-section/about-interactive-section';
import HelpWithChoice from '../../components/help-with-choice/help-with-choice';

import styles from './about-page.module.css';

const AboutPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/about-info')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error('Error fetching about data:', err));
  }, []);

  if (!data) return <div className={styles.loading}>Загрузка информации об академии...</div>;

  return (
    <div className={styles.pageWrapper}>
      <Header />
      <main>
        <AboutHeroSection />
        <AboutFounderSection founder={data.founder} values={data.values} />
        <AboutTeamSection team={data.team} />
        <AboutProgramsSection stats={data.stats} partners={data.partners} />
        <AboutInteractiveSection />
        <HelpWithChoice />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;