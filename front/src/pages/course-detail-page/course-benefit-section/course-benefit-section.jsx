import React from 'react';
import styles from './course-benefit-section.module.css';

const CourseBenefitsSection = ({ course }) => {
  if (!course.benefits || course.benefits.length === 0) return null;

  return (
    <section className={styles.benefits}>
      <div className={styles.container}>
        <div className={styles.benefitsRow}>
          {course.benefits.map((benefit, idx) => {
            const imageUrl = `http://localhost:5000/uploads/benefit${idx + 1}.png`;

            return (
              <div key={idx} className={styles.item}>
                <div className={styles.iconBox}>
                  <img src={imageUrl} alt={`benefit icon ${idx + 1}`} className={styles.benefitImg} />
                </div>
                <p className={styles.text}>{benefit}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.blueSplitBanner}>
        <div className={styles.squareBorder}></div>
        
        <div className={styles.container}>
          <div className={styles.bannerFlex}>
            <p>Шахматы могут помочь вам планировать наперед, не торопиться с решениями и взвешивать их плюсы и минусы.</p>
            <p>Шахматами можно наслаждаться в любом возрасте — в результате, тренировка мозга может укреплять ваше здоровье.</p>
          </div>
          <button className={styles.centerBtn}>Записаться на курс</button>
        </div>
      </div>
    </section>
  );
};

export default CourseBenefitsSection;