import React, { useEffect, useState } from 'react'
import ReviewCard from '../../../components/review-card/review-card'
import styles from './main-page-section-3.module.css'

const MainPageSection3 = ({ content }) => {
  const [features, setFeatures] = useState([])
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/features')
      .then(res => res.json())
      .then(data => setFeatures(data))
      .catch(err => console.error(err))

    fetch('http://localhost:5000/api/reviews')
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <section className={styles.section}>
      <div className={styles.topContainer}>
        <h2 className={styles.mainTitle}>
          {content?.section3_title || "Добро пожаловать в Академию будущего ХОД"}
        </h2>
        
        <div className={styles.featuresGrid}>
          {features.map((feat) => (
            <div key={feat.id} className={styles.featureItem}>
              <div className={styles.iconWrapper}>
                <img 
                  src={`http://localhost:5000/uploads/${feat.icon_path}`} 
                  alt="" 
                  className={styles.featIconImg}
                />
              </div>
              <p className={styles.featText}>{feat.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.reviewsBlock}>
        <div className={styles.reviewsInnerContainer}>
          <h2 className={styles.reviewsTitle}>
            {content?.reviews_title || "Отзывы наших студентов"}
          </h2>
          
          <div className={styles.sliderWrapper}>
            {reviews && reviews.length > 0 ? (
              reviews.map(review => (
                <ReviewCard 
                  key={review.id}
                  name={review.name}
                  role={review.role}
                  text={review.text}
                  rating={review.rating ? Number(review.rating) : null}
                  avatarUrl={review.avatar_url}
                />
              ))
            ) : (
              <p className={styles.loadingText}>Отзывы не найдены или загружаются...</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MainPageSection3