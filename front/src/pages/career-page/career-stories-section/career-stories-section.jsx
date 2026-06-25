import React from 'react';
import styles from './career-stories-section.module.css';

const CareerStoriesSection = ({ stories }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Истории успеха</h2>
        <div className={styles.carouselTrack}>
          {stories.map((story) => (
            <div key={story.id} className={styles.storyCard}>
              <div className={styles.authorRow}>
                <img src={story.avatar_url} alt="" className={styles.avatar} />
                <div>
                  <h4 className={styles.name}>{story.student_name}</h4>
                  <p className={styles.course}>Студент курса «{story.course_name}»</p>
                </div>
              </div>
              <p className={styles.text}>{story.review_text}</p>
              <div className={styles.rating}>⭐ {story.rating} / 5</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerStoriesSection;