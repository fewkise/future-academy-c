import React, { useState } from 'react'
import styles from './course-gallery-section.module.css'

const CourseDetailGallerySection = ({ gallery }) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  if (!gallery || gallery.length === 0) return null

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % gallery.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
  }

  return (
    <section className={styles.sliderSection}>
      <h2 className={styles.sectionTitle}>Как проходит обучение и проекты студентов</h2>
      <div className={styles.sliderContainer}>
        <button className={`${styles.slideNavBtn} ${styles.prev}`} onClick={prevSlide}>‹</button>
        <div className={styles.sliderWindow}>
          <div 
            className={styles.sliderTrack} 
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {gallery.map((item) => (
              <div key={item.id} className={styles.slideCard}>
                <img src={`http://localhost:5000/uploads/${item.image_url}`} alt="Слайд курса" className={styles.slideImage} />
              </div>
            ))}
          </div>
        </div>
        <button className={`${styles.slideNavBtn} ${styles.next}`} onClick={nextSlide}>›</button>
      </div>
      <div className={styles.sliderDots}>
        {gallery.map((_, idx) => (
          <button 
            key={idx} 
            className={`${styles.dot} ${currentSlide === idx ? styles.activeDot : ''}`}
            onClick={() => setCurrentSlide(idx)}
          />
        ))}
      </div>
    </section>
  )
}

export default CourseDetailGallerySection