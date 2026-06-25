import React from 'react'
import styles from './review-card.module.css'

const ReviewCard = ({ name, role, text, rating, avatarUrl }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardTopContent}>
        <div className={styles.header}>
          <img 
            src={`http://localhost:5000/uploads/${avatarUrl}`} 
            alt={name} 
            className={styles.avatar} 
          />
          <div className={styles.meta}>
            <h4 className={styles.name}>{name}</h4>
            <p className={styles.role}>{role}</p>
          </div>
        </div>
        <p className={styles.text}>{text}</p>
      </div>

      {rating !== null && rating !== undefined && (
        <div className={styles.footer}>
          <span className={styles.star}>★</span>
          <span className={styles.rating}>{rating} / 5</span>
        </div>
      )}
    </div>
  )
}

export default ReviewCard