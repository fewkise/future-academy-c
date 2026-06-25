import React from 'react';
import styles from './about-team-section.module.css';

const AboutTeamSection = ({ team }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Наши люди</h2>
        <div className={styles.sliderTrack}>
          {team.map((member) => (
            <div key={member.id} className={styles.memberCard}>
              <div className={styles.avatarRing}>
                <img src={member.photo_url} alt={member.name} className={styles.avatar} />
              </div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <p className={styles.exp}>{member.experience}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeamSection;