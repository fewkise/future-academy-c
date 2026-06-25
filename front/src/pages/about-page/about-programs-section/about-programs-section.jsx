import React from 'react';
import styles from './about-programs-section.module.css';

const AboutProgramsSection = ({ stats, partners }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Наши программы</h2>
        <div className={styles.descRow}>
          <p>Предполагают пролонгированное обучение</p>
          <p>Составлены с учетом возрастных и индивидуальных особенностей детей</p>
          <p>Авторские и не имеют аналогов</p>
          <p>Составлены на основе деятельностного и компетентностного подходов</p>
          <p>Реализуются с помощью современных педагогических технологий</p>
          <p>Актуальны и фундаментальны</p>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statUnit}>
            <span className={styles.num}>{stats.courses}</span>
            <span className={styles.label}>Курсов</span>
          </div>
          <div className={styles.statUnit}>
            <span className={styles.num}>{stats.teachers}</span>
            <span className={styles.label}>Ведущих преподавателей</span>
          </div>
          <div className={styles.statUnit}>
            <span className={styles.num}>{stats.graduates.toLocaleString('ru-RU')}</span>
            <span className={styles.label}>Выпускников</span>
          </div>
        </div>

        <div className={styles.partnersBlock}>
          <h2 className={styles.title}>Наши партнеры</h2>
          <div className={styles.partnersGrid}>
            {[...partners, ...partners, ...partners].slice(0, 12).map((partner, index) => (
              <div key={index} className={styles.partnerCard}>
                <img src={partner.logo_url} alt={partner.name} className={styles.partnerLogo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutProgramsSection;