import React, { useState, useEffect } from 'react'
import styles from './main-page-section-1.module.css'

const MainPageSection1 = () => {
  const [tabsData, setTabsData] = useState([])
  const [activeTab, setActiveTab] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/api/navigation/tabs')
      .then(res => res.json())
      .then(data => {
        setTabsData(data)
        if (data.length > 0) setActiveTab(data[0].key_name)
      })
      .catch(err => console.error(err))
  }, [])

  const currentTab = tabsData.find(t => t.key_name === activeTab)

  return (
    <section className={styles.section}>
      <div className={styles.heroBackground}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.mainTitle}>
              Образовательная платформа <br />
              <span className={styles.gradientText}>ХОД Future Academy</span>
            </h1>
            <p className={styles.heroDesc}>Актуальные знания для новичков и профессионалов</p>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src="http://localhost:5000/uploads/hero-girl.png" alt="Student" className={styles.heroGirl} />
          </div>
        </div>
      </div>

      <div className={styles.filterContainer}>
        <div className={styles.filterCard}>
          <div className={styles.filterBubble}>
            <h4>Кем вы хотите стать?</h4>
            <p>Пора найти себя и выбрать подходящий курс :)</p>
            <span className={styles.luckText}>Удачи!</span>
          </div>
          <div className={styles.owlWrapper}>
            <img src="http://localhost:5000/uploads/owl.png" alt="Owl" className={styles.owlImg} />
          </div>
        </div>

        <div className={styles.tabsWrapper}>
          <div className={styles.tabsHeader}>
            {tabsData.map(tab => (
              <button 
                key={tab.key_name}
                className={`${styles.tabBtn} ${activeTab === tab.key_name ? styles.activeTab : ''}`} 
                onClick={() => {
                  setActiveTab(tab.key_name)
                  setSelectedTag(null)
                }}
              >
                <img src={`http://localhost:5000/uploads/${tab.icon_path}`} alt="" className={styles.tabIcon} />
                <div className={styles.tabTextBtn}>
                  <span className={styles.tabTitle}>{tab.title}</span>
                  <span className={styles.tabAge}>{tab.age_range}</span>
                </div>
              </button>
            ))}
          </div>

          <div className={styles.tagsGrid}>
            {currentTab?.tags.map((tag, index) => (
              <button 
                key={index} 
                className={`${styles.tagItem} ${selectedTag === index ? styles.activeTagItem : ''}`}
                onClick={() => setSelectedTag(index)}
              >
                {tag.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MainPageSection1