import React from 'react';
import styles from './career-way-section.module.css';

const CareerWaySection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Ваш путь к трудоустройству</h2>
        
        <div className={styles.stepsGrid}>
          <div className={styles.step}>
            <div className={styles.stepIconBox}>
              <img src="http://localhost:5000/uploads/vect1.png" alt="✕" className={styles.stepIconImg} />
            </div>
            <p className={styles.stepText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.</p>
          </div>

          <div className={styles.step}>
            <div className={styles.stepIconBox}>
              <img src="http://localhost:5000/uploads/vect2.png" alt="●" className={styles.stepIconImg} />
            </div>
            <p className={styles.stepText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.</p>
          </div>

          <div className={styles.step}>
            <div className={styles.stepIconBox}>
              <img src="http://localhost:5000/uploads/vect3.png" alt="▲" className={styles.stepIconImg} />
            </div>
            <p className={styles.stepText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis tellus feugiat, posuere magna et.</p>
          </div>
        </div>

        <button className={styles.centerBtn}>Задать вопрос о трудоустройстве</button>
      </div>
    </section>
  );
};

export default CareerWaySection;