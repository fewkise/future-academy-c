import React from 'react';
import styles from './event-hero-section.module.css';

const EventHeroSection = ({ event }) => {
  return (
    <section className={styles.hero}>
      <div className={styles.decorTriangle}>▲</div>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.textSide}>
            <h1 className={styles.title}>{event.title}</h1>
            <p className={styles.subTitle}>{event.sub_title}</p>
            
            <div className={styles.bulletsRow}>
              <div className={styles.bullet}>
                <span className={styles.lbl}>Узнайте самые востребованные профессии</span>
              </div>
              <div className={styles.bullet}>
                <span className={styles.lbl}>Выберите подходящую именно для вас</span>
              </div>
              <div className={styles.bullet}>
                <span className={styles.lbl}>Сделайте первые шаги с доходом</span>
              </div>
            </div>

            <div className={styles.ctaBox}>
              <h3>Запишись сейчас</h3>
              <button className={styles.orangeBtn}>Записаться на интенсив</button>
            </div>
          </div>

          <div className={styles.mediaSide}>
            <img 
              src={event.speaker_hero_url || "http://localhost:5000/uploads/event-hero.png"} 
              alt="Speaker" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventHeroSection;