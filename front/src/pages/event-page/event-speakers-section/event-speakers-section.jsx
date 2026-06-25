import React from 'react';
import styles from './event-speakers-section.module.css';

const EventSpeakersSection = ({ speakers }) => {
  if (!speakers || speakers.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Мероприятие проводят</h2>
        <div className={styles.grid}>
          {speakers.map((sp) => (
            <div key={sp.id} className={styles.card}>
              <div className={styles.ring}>
                <img src={sp.photo_url || "placeholder.jpg"} alt={sp.name} className={styles.img} />
              </div>
              <h3 className={styles.name}>{sp.name}</h3>
              <p className={styles.uni}>{sp.university}</p>
              <p className={styles.exp}>{sp.experience}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventSpeakersSection;