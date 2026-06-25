import React from 'react';
import styles from './course-hero-section.module.css';

const CourseHeroSection = ({ course }) => {
  const formattedPrice = new Intl.NumberFormat('ru-RU').format(course.price || 4350);

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.leftInfo}>
            <h1 className={styles.title}>{course.title}</h1>
            <p className={styles.subtitle}>{course.sub_title}</p>
            
            <div className={styles.specsRow}>
              <div>
                <span className={styles.label}>Срок обучения:</span>
                <span className={styles.val}>{course.duration}</span>
              </div>
              <div>
                <span className={styles.label}>Режим занятий:</span>
                <span className={styles.val}>{course.schedule_info}</span>
              </div>
            </div>

            <div className={styles.priceContainer}>
              <span className={styles.from}>от</span>
              <span className={styles.price}>{formattedPrice} ₽</span>
              <span className={styles.period}>в месяц</span>
            </div>

            <div className={styles.freeCard}>
              <h4>1 занятие бесплатное</h4>
              <p>Прежде чем начать обучение советуем записаться на пробное занятие</p>
            </div>

            <button className={styles.actionBtn}>Записаться на пробное занятие</button>
          </div>

          <div className={styles.rightVisual}>
            <img 
              src={course.hero_img_url || "http://localhost:5000/uploads/course-hero.png"} 
              alt={course.title} 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseHeroSection;