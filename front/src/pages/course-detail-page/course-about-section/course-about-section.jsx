import React from 'react';
import styles from './course-about-section.module.css';

const CourseAboutSection = ({ course }) => {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        
        <div className={styles.playerMock}>
          <img 
            src="http://localhost:5000/uploads/course-video.png" 
            alt={`О курсе ${course.title}`} 
            className={styles.videoPreview} 
          />
          <div className={styles.playBtn}>▶</div>
        </div>

        <div className={styles.textBlock}>
          <h2>О курсе «{course.title}»</h2>
          <p>{course.full_description || course.description}</p>
        </div>
      </div>
    </section>
  );
};

export default CourseAboutSection;