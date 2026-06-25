import React from 'react';
import styles from './career-vacancies-section.module.css';

const CareerVacanciesSection = ({ vacancies, partners }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Примеры активных вакансий</h2>
        <div className={styles.vacanciesGrid}>
          {vacancies.map((v) => (
            <div key={v.id} className={styles.vCard} style={{ backgroundColor: v.bg_color }}>
              <h3 className={styles.vTitle}>{v.title}</h3>
              <p className={styles.vDesc}>{v.description}</p>
              <div className={styles.vSalary}>от {v.salary_from.toLocaleString('ru-RU')} ₽ в месяц</div>
            </div>
          ))}
        </div>

        <h2 className={styles.sectionTitle} style={{marginTop: '70px'}}>Компании где уже работают наши студенты</h2>
        <div className={styles.partnersGrid}>
          {[...partners, ...partners].slice(0, 12).map((p, idx) => (
            <div key={idx} className={styles.partnerCard}>
              <img src={p.logo_url} alt={p.name} className={styles.partnerLogo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerVacanciesSection;