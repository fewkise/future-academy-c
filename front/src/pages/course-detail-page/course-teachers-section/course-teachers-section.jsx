import React from 'react';
import styles from './course-teachers-section.module.css';

const CourseTeachersSection = ({ teachers }) => {
  if (!teachers || teachers.length === 0) return null;

  return (
    <section className={styles.teachersSection}>
      {
}
      <div className={styles.decorCross}>✕</div>
      <div className={styles.decorTriangle}>▲</div>

      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Наши преподаватели</h2>
        
        <div className={styles.teachersGrid}>
          {teachers.map((teacher) => (
            <div key={teacher.id} className={styles.teacherCard}>
              <div className={styles.avatarWrapper}>
                <div className={styles.gradientRing}>
                  <img 
                    src={ "http://localhost:5000/uploads/speaker1.png"} 
                    alt={teacher.name} 
                    className={styles.avatarImg}
                  />
                </div>
              </div>
              <h3 className={styles.teacherName}>{teacher.name}</h3>
              <p className={styles.teacherUni}>{teacher.university}</p>
              <p className={styles.teacherExp}>{teacher.experience}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseTeachersSection;