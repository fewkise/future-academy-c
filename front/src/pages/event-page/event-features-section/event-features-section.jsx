import React from 'react';
import styles from './event-features-section.module.css';

const EventFeaturesSection = ({ event }) => {
  const features = event.features_json || [];

  const renderIcon = (type) => {
    if (type === 'cross') return <img 
              src={ "http://localhost:5000/uploads/Vector (47).png"} 
              alt="Mascot Owl" 
            />
    if (type === 'circle') return <img 
              src={ "http://localhost:5000/uploads/Vector (48).png"} 
              alt="Mascot Owl" 
            />
    return <img 
              src={ "http://localhost:5000/uploads/Vector (49).png"} 
              alt="Mascot Owl" 
            />
  };

  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.owlBox}>
            
            <div className={styles.chatBubble}>
              {event.owl_text || 'Текст, призывающий записаться на мероприятие'}
            </div>
            <img 
              src={ "http://localhost:5000/uploads/owl.png"} 
              alt="Mascot Owl" 
              className={styles.owlPhoto} 
            />
          </div>

          <div className={styles.cardsGrid}>
            {features.map((feat, i) => (
              <div key={i} className={styles.featCard}>
                <div className={styles.iconHead}>{renderIcon(feat.type)}</div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventFeaturesSection;