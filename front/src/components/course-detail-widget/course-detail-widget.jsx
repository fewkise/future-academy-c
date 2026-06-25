import React from 'react'
import styles from './course-detail-widget.module.css'

const CourseDetailWidget = ({ course }) => {
  return (
    <div className={styles.stickyWidget}>
      <span className={styles.widgetMetaLabel}>Формат записи</span>
      <div className={styles.widgetFormat}>Онлайн-обучение на платформе</div>
      
      <div className={styles.widgetPriceBlock}>
        {course.discount_badge ? (
          <>
            <div className={styles.widgetCurrentPrice}>
              {Number(course.id === 2 ? 134100 : 119000).toLocaleString('ru-RU')} ₽
            </div>
            <div className={styles.widgetOldPrice}>
              {Number(course.id === 2 ? 149000 : 149000).toLocaleString('ru-RU')} ₽
            </div>
          </>
        ) : (
          <div className={styles.widgetCurrentPrice}>
            {Number(course.id === 1 ? 149000 : 45000).toLocaleString('ru-RU')} ₽
          </div>
        )}
      </div>

      <button className={styles.widgetSubmitBtn}>Оставить заявку</button>
      <p className={styles.widgetDisclaimer}>
        Наш менеджер свяжется с вами, поможет подобрать расписание группы и подробно расскажет о рассрочке.
      </p>
    </div>
  )
}

export default CourseDetailWidget