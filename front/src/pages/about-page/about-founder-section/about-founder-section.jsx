import React from 'react';
import styles from './about-founder-section.module.css';

const AboutFounderSection = ({ founder, values }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.founderBlock}>
          <div className={styles.imgArea}>
            <img src="http://localhost:5000/uploads/founder.png" alt={founder.name} className={styles.founderImg} />
            <h4 className={styles.founderName}>{founder.name}</h4>
            <p className={styles.founderTitle}>{founder.title}</p>
          </div>
          <div className={styles.quoteArea}>
            <p className={styles.quoteText}>«{founder.quote}»</p>
            <span className={styles.sourceLabel}>Из интервью с основателем Академии Будущего ХОД.</span>
          </div>
        </div>

        <div className={styles.valuesBlock}>
          <h2 className={styles.blockTitle}>Наши ценности</h2>
          <div className={styles.valuesGrid}>
            {values.map((v) => (
              <div key={v.id} className={styles.valueCard}>
                <div className={styles.iconBox}>
                  <img src={v.icon_url} alt="" className={styles.valIcon} />
                </div>
                <h4 className={styles.valTitle}>{v.title}</h4>
                <p className={styles.valDesc}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFounderSection;