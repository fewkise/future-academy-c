import React, { useState } from 'react';
import styles from './about-interactive-section.module.css';

const AboutInteractiveSection = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, text: 'Я хочу, чтобы мой ребенок был успешным', color: '#bae6fd', img: 'playtime.png' },
    { id: 2, text: 'Я хочу больше зарабатывать', color: '#fef08a', img: 'budget.png' },
    { id: 3, text: 'Мой ребенок не выпускает гаджет из рук', color: '#ddd6fe', img: 'mobile-game.png' },
    { id: 4, text: 'Я хочу стать айтишником', color: '#bbf7d0', img: 'it.png' },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Нажми, если это о тебе</h2>
        <div className={styles.tabsGrid}>
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`${styles.tabCard} ${activeTab === tab.id ? styles.active : ''}`}
              style={{ '--target-color': tab.color }}
              onClick={() => setActiveTab(tab.id)}
            >
              <div className={styles.cardHeader}>
                <img 
                  src={`http://localhost:5000/uploads/${tab.img}`} 
                  alt={tab.text} 
                  className={styles.iconImg} 
                />
              </div>
              <p className={styles.cardText}>{tab.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutInteractiveSection;