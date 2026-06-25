import React from 'react';
import styles from './about-hero-section.module.css';

const AboutHeroSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.heroBackground}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.mainTitle}>
              Образовательная платформа <br />
              <span className={styles.gradientText}>ХОД Future Academy</span>
            </h1>
            <p className={styles.heroDesc}>Актуальные знания для новичков и профессионалов</p>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src="http://localhost:5000/uploads/hero-girl.png" alt="Student" className={styles.heroGirl} />
          </div>
        </div>
      </div>

      <div className={styles.goalsContainer}>
        <div className={styles.owlCard}>
          <div className={styles.owlSpeech}>
            <strong>Приветствуем в Академии будущего ХОД!</strong>
            <p>Вам у нас понравится :)</p>
          </div>
          <img src="http://localhost:5000/uploads/owl1.png" alt="Owl" className={styles.owlImg} />
        </div>

        <div className={styles.goalsGrid}>
          <div className={styles.goalItem}>
            <img src="http://localhost:5000/uploads/Vector (47).png" alt="Icon" />
            <h4>Мы создали Академию</h4>
            <p>для детей, чтобы компьютер был не зависимостью и игрушкой, а другом на пути обучения и развития.</p>
          </div>
          <div className={styles.goalItem}>
            <img src="http://localhost:5000/uploads/Vector (48).png" alt="Icon" />
            <h4>Мы создали Академию</h4>
            <p>для подростков, чтобы «Кем я хочу стать?» больше не был самым сложным вопросом.</p>
          </div>
          <div className={styles.goalItem}>
            <img src="http://localhost:5000/uploads/Vector (49).png" alt="Icon" />
            <h4>Мы создали Академию</h4>
            <p>для взрослых, чтобы у них была возможность начать с чистого листа и создать лучшую версию себя в любом возрасте.</p>
          </div>
        </div>
      </div>

      <div className={styles.videoWrapper}>
        <div className={styles.videoCard}>
          <img src="http://localhost:5000/uploads/603123.png" alt="Video" className={styles.videoImg} />
          <button className={styles.playBtn} aria-label="Play video">▶</button>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;