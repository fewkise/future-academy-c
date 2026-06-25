import React from 'react'
import styles from './course-target-section.module.css'

const CourseTargetSection = ({ course }) => {
  const audience = course.target_audience ? course.target_audience.split(';') : []

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.block}>
          <h2 className={styles.sectionTitle}>Кому подойдёт этот курс</h2>
          <div className={styles.targetGrid}>
            {audience.map((item, idx) => (
              <div key={idx} className={styles.targetCard}>
                <span className={styles.cardNumber}>0{idx + 1}</span>
                <p className={styles.cardText}>{item.trim()}</p>
              </div>
            ))}
          </div>
        </div>

        {course.skills_gained && course.skills_gained.length > 0 && (
          <div className={styles.block}>
            <h2 className={styles.sectionTitle}>Чему вы научитесь</h2>
            <div className={styles.skillsGrid}>
              {course.skills_gained.map((skill, idx) => (
                <div key={idx} className={styles.skillItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span className={styles.skillText}>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default CourseTargetSection