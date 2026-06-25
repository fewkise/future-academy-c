import React, { useState } from 'react';
import styles from './event-program-section.module.css';

const EventProgramSection = ({ event }) => {
  const [activeDay, setActiveDay] = useState(0);
  const days = event.days || [];

  return (
    <section className={styles.programSect}>
      <div className={styles.container}>
        <h2 className={styles.title}>Программа мероприятия</h2>
        <p className={styles.subText}>{event.full_program_text}</p>

        <div className={styles.accordion}>
          {days.map((day, index) => {
            const isOpened = activeDay === index;
            return (
              <div key={day.id} className={`${styles.row} ${isOpened ? styles.rowActive : ''}`}>
                <button className={styles.btnHeader} onClick={() => setActiveDay(isOpened ? null : index)}>
                  <span className={styles.dayLabel}>{day.day_title}</span>
                  <span className={styles.symbol}>{isOpened ? '✕' : '+'}</span>
                </button>
                <div className={`${styles.bodyWrapper} ${isOpened ? styles.visible : ''}`}>
                  <p className={styles.bodyContent}>{day.day_content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventProgramSection;