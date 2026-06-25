import React, { useEffect, useState } from 'react';
import styles from './career-features-section.module.css';

const CareerFeaturesSection = () => {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/features')
      .then(res => res.json())
      .then(data => setFeatures(data))
      .catch(err => console.error('Error fetching features:', err));
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Помогаем с трудоустройством</h2>
        
        <div className={styles.grid}>
          {features.map((feat) => (
            <div key={feat.id} className={styles.featCard}>
              <div className={styles.iconWrapper}>
                <img 
                  src={`http://localhost:5000/uploads/${feat.icon_path}`} 
                  alt="" 
                  className={styles.featIconImg}
                />
              </div>
              <h4 className={styles.featTitle}>{feat.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerFeaturesSection;