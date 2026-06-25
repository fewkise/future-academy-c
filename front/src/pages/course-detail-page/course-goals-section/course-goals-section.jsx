import React from 'react';
import styles from './course-goals-section.module.css';

const CourseGoalsSection = ({ course }) => {
  if (!course.goals || course.goals.length === 0) return null;

  return (
    <section className={styles.goals}>
      <div className={styles.decorTriangle}>▲</div>
      
      <div className={styles.container}>
        <div className={styles.layout}>
          
          {
}
          <div className={styles.owlWidget}>
            <div className={styles.owlImgContainer}>
              <img 
                src={"http://localhost:5000/uploads/owl.png"} 
                alt="Welcome Owl" 
                className={styles.owlImg}
              />
            </div>
            <div className={styles.bubble}>
              Вы полюбите шахматы, <br /> и вам этого будет не хватать всегда!
            </div>
          </div>

          {
}
          <div className={styles.cardsGrid}>
            {course.goals.slice(0, 4).map((goal, idx) => (
              <div key={idx} className={styles.card}>
                <div className={styles.iconWrapper}>
                  {course.goal_icons && course.goal_icons[idx] ? (
                    <img src={course.goal_icons[idx]} alt={`icon ${idx}`} className={styles.dbIcon} />
                  ) : (
                    <span className={styles.fallbackIcon}>♟</span>
                  )}
                </div>
                <h3>Цель {idx + 1}</h3>
                <p>{goal}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CourseGoalsSection;