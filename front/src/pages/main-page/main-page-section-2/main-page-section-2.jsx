import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './main-page-section-2.module.css'

const MainPageSection2 = () => {
  const navigate = useNavigate()

  return (
    <section className={styles.section}>
      <div className={styles.videoContainer}>
        <img src="http://localhost:5000/uploads/603123.png" alt="VR Video" className={styles.videoCover} />
        <button className={styles.playButton}>
          <div className={styles.playIconInner}></div>
        </button>
      </div>

      <div className={styles.statsWrapper}>
        <p className={styles.statsTitleText}>
          Актуальные знания от признанных экспертов рынка <br />
          для новичков и практикующих специалистов.
        </p>
        <div className={styles.statsGridRow}>
          <div className={styles.statBoxUnit}>
            <span className={`${styles.num} ${styles.cyanGradient}`}>600</span>
            <span className={styles.statBoxLabel}>Курсов</span>
          </div>
          <div className={styles.statBoxUnit}>
            <span className={`${styles.num} ${styles.orangeGradient}`}>82</span>
            <span className={styles.statBoxLabel}>Ведущих преподавателей</span>
          </div>
          <div className={styles.statBoxUnit}>
            <span className={`${styles.num} ${styles.blueGradient}`}>14 795</span>
            <span className={styles.statBoxLabel}>Выпускников</span>
          </div>
        </div>
      </div>

      <div className={styles.openDoorsBanner} onClick={() => navigate('/events/1')}>
        <div className={styles.bannerLeftInfo}>
          <div className={styles.dateBlockBadge}>
            <span className={styles.dateDayNumber}>25</span>
            <span className={styles.dateMonthName}>ноября</span>
          </div>
          <div className={styles.bannerTextMeta}>
            <h3 className={styles.bannerHeadingTitle}>День открытых дверей</h3>
            <p className={styles.bannerSubtextDesc}>Приглашаем всех желающих на бесплатную экскурсию в мир востребованных профессий и полезных навыков</p>
          </div>
        </div>
        <button className={styles.bannerActionBtn}>
          Записаться <span className={styles.arrowIconSymbol}>➔</span>
        </button>
      </div>

      <div className={styles.quadCardsGridStructure}>
        <div className={`${styles.quadCardBase} ${styles.blueCardBg}`} onClick={() => navigate('/courses')}>
          <div className={styles.quadCardHeaderIconArea}>
            <img src="http://localhost:5000/uploads/monitor.png" alt="" />
          </div>
          <h4 className={styles.quadCardHeadingText}>Программы обучения</h4>
          <p className={styles.quadCardParagraphDesc}>В списке наших курсов вы сможете найти профессию и занятие по душе, изучить новое и получить практические знания, которые помогут получить работу мечты.</p>
          <button className={styles.quadCardLinkActionBtn}>
            Подробнее <span className={styles.arrowIconSymbol}>➔</span>
          </button>
        </div>

        <div className={styles.rightCardsVerticalStack}>
          <div className={styles.rightCardsHorizontalRow}>
            <div className={`${styles.quadCardBase} ${styles.greenCardBg}`} onClick={() => navigate('/news')}>
              <div className={styles.quadCardHeaderIconArea}>
                <img src="http://localhost:5000/uploads/newspaper.png" alt="" />
              </div>
              <h4 className={styles.quadCardHeadingText}>Новости Академии</h4>
            </div>
            
            <div className={`${styles.quadCardBase} ${styles.pinkCardBg}`}>
              <div className={styles.quadCardHeaderIconArea}>
                <img src="http://localhost:5000/uploads/diagram.png" alt="" />
              </div>
              <h4 className={styles.quadCardHeadingText}>Мир IT</h4>
            </div>
          </div>

          <div className={`${styles.quadCardBase} ${styles.yellowCardBg} ${styles.wideBottomCardLayout}`}>
            <div className={styles.wideCardLeftFlex}>
              <div className={styles.quadCardHeaderIconArea}>
                <img src="http://localhost:5000/uploads/Group 837.png" alt="" />
              </div>
              <div className={styles.wideCardTextContentBlock}>
                <h4 className={styles.quadCardHeadingText}>Попробуй!</h4>
                <p className={styles.quadCardParagraphDesc}>Пройдите тест и узнайте свои способности в сфере информационных технологий</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MainPageSection2