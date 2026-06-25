import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './courses-page-section-1.module.css'

const CoursesPageSection1 = () => {
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  
  const [activeTab, setActiveTab] = useState('teens')
  const [activeDirection, setActiveDirection] = useState('Все')
  const [complexity, setComplexity] = useState('any')
  const [typeLearning, setTypeLearning] = useState('any')
  
  const [minDuration, setMinDuration] = useState(1)
  const [maxDuration, setMaxDuration] = useState(24)

  useEffect(() => {
    fetch('http://localhost:5000/api/courses')
      .then(res => res.json())
      .then(data => {
        setCourses(data)
        setFilteredCourses(data)
      })
      .catch(err => console.error(err))
  }, [])

  useEffect(() => {
    let result = courses

    result = result.filter(c => c.age_group_key === activeTab)

    if (activeDirection !== 'Все') {
      result = result.filter(c => c.direction_title === activeDirection)
    }
    if (complexity !== 'any') {
      result = result.filter(c => c.level_complexity === complexity)
    }

    if (typeLearning !== 'any') {
      result = result.filter(c => c.type_learning === typeLearning)
    }

    result = result.filter(c => {
      const months = parseInt(c.duration) || 0
      return months >= minDuration && months <= maxDuration
    })

    setFilteredCourses(result)
  }, [activeTab, activeDirection, complexity, typeLearning, minDuration, maxDuration, courses])

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxDuration - 1)
    setMinDuration(value)
  }

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minDuration + 1)
    setMaxDuration(value)
  }

  const directionsMap = {
    kids: ['Все', 'Робототехника', 'Создание игр', 'Шахматы'],
    teens: ['Все', 'Web-разработка', 'Английский язык', 'Блогинг', '3D-моделирование и дизайн', 'Мультимедиа', 'Soft skills'],
    adults: ['Все', 'Разработчик игр на Unity', 'Разработка ПО', 'Графический Дизайн', 'Тестировщик ПО', 'Интернет Маркетинг', 'Java-разработчик', 'Python-разработчик', 'iOS-разработчик']
  }

  return (
    <section className={styles.section}>
      <div className={styles.topHeaderRow}>
        <h1 className={styles.pageTitle}>Все программы обучения</h1>
        
        <div className={styles.tabsHeader}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'kids' ? styles.activeTab : ''}`} 
            onClick={() => { setActiveTab('kids'); setActiveDirection('Все'); }}
          >
            <span className={styles.tabTitle}>Дети</span>
            <span className={styles.tabAge}>8 — 14 лет</span>
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'teens' ? styles.activeTab : ''}`} 
            onClick={() => { setActiveTab('teens'); setActiveDirection('Все'); }}
          >
            <span className={styles.tabTitle}>Подростки</span>
            <span className={styles.tabAge}>14 — 18 лет</span>
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'adults' ? styles.activeTab : ''}`} 
            onClick={() => { setActiveTab('adults'); setActiveDirection('Все'); }}
          >
            <span className={styles.tabTitle}>Взрослые</span>
            <span className={styles.tabAge}>18 — ∞ лет</span>
          </button>
        </div>
      </div>

      <div className={styles.mainLayoutGrid}>
        <aside className={styles.sidebar}>
          <div className={styles.filterBlock}>
            <h4 className={styles.filterBlockTitle}>Уровень сложности</h4>
            {['any', 'beginner', 'user', 'professional', 'cheater'].map((level) => {
              const labels = { any: 'Любой', beginner: 'Новичок', user: 'Пользователь', professional: 'Профессионал', cheater: 'Читер' };
              return (
                <label key={level} className={styles.radioLabel}>
                  <input type="radio" name="complexity" checked={complexity === level} onChange={() => setComplexity(level)} />
                  <span className={styles.customRadio}></span>
                  <span className={styles.radioText}>{labels[level]}</span>
                </label>
              );
            })}
          </div>

          <div className={styles.filterBlock}>
            <h4 className={styles.filterBlockTitle}>Тип обучения</h4>
            {['any', 'profession', 'course'].map((type) => {
              const labels = { any: 'Любой', profession: 'Профессия', course: 'Курс' };
              return (
                <label key={type} className={styles.radioLabel}>
                  <input type="radio" name="type" checked={typeLearning === type} onChange={() => setTypeLearning(type)} />
                  <span className={styles.customRadio}></span>
                  <span className={styles.radioText}>{labels[type]}</span>
                </label>
              );
            })}
          </div>

          <div className={styles.filterBlock}>
            <h4 className={styles.filterBlockTitle}>Длительность</h4>
            <div className={styles.rangeInfo}>от {minDuration} до {maxDuration} месяцев</div>
            
            <div className={styles.dualRangeWrapper}>
              <div 
                className={styles.sliderTrackProgress} 
                style={{
                  left: `${((minDuration - 1) / 23) * 100}%`,
                  right: `${100 - ((maxDuration - 1) / 23) * 100}%`
                }}
              />
              <input 
                type="range" 
                min="1" 
                max="24" 
                value={minDuration} 
                onChange={handleMinChange}
                className={`${styles.rangeSlider} ${styles.minSlider}`}
              />
              <input 
                type="range" 
                min="1" 
                max="24" 
                value={maxDuration} 
                onChange={handleMaxChange}
                className={`${styles.rangeSlider} ${styles.maxSlider}`}
              />
            </div>
          </div>

          <div className={styles.bannerDummy}>
            <img src="http://localhost:5000/uploads/owl-banner.png" alt="Сова ХОД" className={styles.bannerImg} />
          </div>
        </aside>

        <div className={styles.contentArea}>
          <div className={styles.directionSectionTitle}>Направление</div>
          <div className={styles.directionsRow}>
            {directionsMap[activeTab].map(dir => (
              <button 
                key={dir} 
                className={`${styles.dirBadge} ${activeDirection === dir ? styles.activeDirBadge : ''}`}
                onClick={() => setActiveDirection(dir)}
              >
                {dir}
              </button>
            ))}
          </div>

          <div className={styles.coursesGrid}>
            {filteredCourses.length > 0 ? (
              filteredCourses.map(course => (
                <Link 
                  key={course.id} 
                  to={`/course/${course.id}`} 
                  className={`${styles.courseCard} ${styles[course.card_color + 'Card'] || styles.blueCard}`}
                >
                  {course.discount_badge && (
                    <span className={styles.discountBadge}>{course.discount_badge}</span>
                  )}
                  <span className={styles.cardMetaLabel}>Программа</span>
                  <h3 className={styles.courseTitle}>«{course.title}»</h3>
                  <p className={styles.courseDesc}>{course.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.courseDuration}>⏱ {course.duration}</span>
                  </div>
                </Link>
              ))
            ) : (
              <p className={styles.emptyText}>По выбранным критериям курсы не найдены.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CoursesPageSection1;