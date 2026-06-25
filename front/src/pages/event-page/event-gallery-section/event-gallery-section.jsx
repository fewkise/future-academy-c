import React from 'react';
import styles from './event-gallery-section.module.css';

const EventGallerySection = ({ gallery }) => {
  if (!gallery || gallery.length === 0) return null;

  return (
    <section className={styles.gallerySect}>
      <div className={styles.container}>
        <h2 className={styles.title}>Фотографии с прошлых мероприятий</h2>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus.
        </p>
        
        <div className={styles.scrollWrapper}>
          <div className={styles.track}>
            {gallery.map((img) => (
              <div key={img.id} className={styles.imgCard}>
                <img src={img.image_url} alt="Past Event Snapshot" className={styles.photo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventGallerySection;